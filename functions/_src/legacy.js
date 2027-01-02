// 153 KI17 (12061-12070): Live-Moderation Wort/Rate/Mute/
// Kick, Haupt-Admin nie (auch Alt-Mute/Kick/Wort/Rate),
// Wortfilter Doppelbuchstaben+Homoglyphen, Mute stoppt
// Gast/Mikro/Mod-Rechte, Unmute (minutes:0) echt.
// Snapshot 142 / KI10 (9691-9700, Integrator-Version
// 2027.01.02-138): geloeschte Bereiche ehrlich 410 -
// Rest-Aliase feeds/videochats/youtubes/socials, my-
// videos-app/video-upload-app/face-filters-app und
// Provider-Login-App waren direkt 503 statt 410, dito
// live/games/support/admin + feed/videochat/social/
// social-login/youtube/create-menu/captcha/turnstile
// (Segment-Regel liess Kern-Praefixe aus). Kern Dating/
// Chat/Live/Spiele/Wallet/News/Support-Bug-Reports und
// users/<name> (Profil) unveraendert, ohne DB 503.
// Snapshot 138 / KI7 (9261-9270): Bot-Anzeige genau 1x 🤖
// (Trigger-Ketten schrieben 🤖🤖🤖), Admin-Update Bot nie
// Fake-Moderator, Wallet-Adjust Diamanten-Bruch bis 0 +
// Ledger-Zeile, Premium-Inventar nur Katalog, Support-
// Aliase ehrlich, Admin-Listen sanitisiert + Bot-Zahlen
// getrennt. DB s. Migration138. S. AUDIT138-KI7.md.
// Snapshot 134 / KI7 (8861-8870): Version -130. Profil-
// zahlen ohne Bots, Premium-Abo/Shop nur Katalog+gueltiges
// Ablaufdatum+Menge ganzzahlig (Basis frei, echtes Geld
// aus), Bruch-Coins nie spendable (Migration rundet auf,
// alles bis 0 kein Schutz/Refill). S. AUDIT134-KI7.md.
// Snapshot 133 / KI8 (8771-8780): Version -129,
// mensch3d133 erlaubt. 50 Test-Dating-Profile (is_test_bot,
// klar TEST) nur Haupt-Admin: Discover/Likes/Nearby/
// Swipe/Match/Inbox/Chat nur fuer ihn, normale nie (auch
// per ID-Raten 404). Haupt-Admin darf Testprofil loeschen,
// normale Admins nicht. Gone-Aliase, Meldungen kurz.
// Seed legt Profile per DB an (Bot-Actor bleibt Dating-
// gesperrt, Support unveraendert).
// Snapshot 132 / KI8 (8671-8680): Gone auch mit Endung
// (feed.html), gesicht-filter, own-/my-videos, create-menu,
// captcha/turnstile/recaptcha/hcaptcha, signin-*/sign-in-
// with-* ehrlich 410 vor CSRF/DB statt 503. Kern (Live/
// Spiele/Support/Admin, users/<name>, dating/likes,
// matches/<id>/call) unveraendert, Bots nie Dating.
// Snapshot 130 / KI2 (8411-8420): Dating Swipe/Undo nur letzte
// Entscheidung+Match ohne Verlauf loeschen statt reaktivieren,
// Filter/Nearby ehrlich, Wer-mag-mich ohne Stadt/Entfernung +
// echte Anzahl/Pagination, Boost nur Katalog-Kategorie+Ablauf,
// Discover/Nearby Pagination ueber 200 hinaus, Undo-Stand in DB.
// Snapshot 130 / KI7 (8461-8470, Zielversion 2027.01.01-126):
// Profilzahlen distinct/ohne Selbst-Follow (Alt-DB ohne PK
// zaehlte doppelt), oeffentliche Zahlen ohne Blockierte,
// Freunde-Liste distinct, Wallet-Gutschriften overflow-sicher
// (Live-Geschenk/Abo Host-Diamanten, Schatztruhe Refund/Claim/
// Netto, Legacy-Admin-Adjust: nie ueber MAX_SAFE, nie negativ,
// alles bis 0, kein Floor). S. AUDIT130-KI7.md.
// Snapshot 129 / KI7 (8361-8370): Dating-Pagination ehrlich
// (Discover/Nearby/Inbox Offset+Limit+next_offset, Match-
// Text next_before_id), Standort-Setzen nullt ALLE exakten
// Alt-Koordinaten-Spalten (nicht nur latitude/longitude),
// Inbox zaehlt keine Fake-Voice mehr. S. AUDIT129-KI7.md.
// Snapshot 126 / KI9 (8081-8090, Version 2027.01.01-123):
// 410-Aliase wie Router auch direkt: Segment-Regel (me/feed,
// dating/create, upload/x, media, studio, kommentar,
// hochladen, erstellen, shortvideos, videoclips, repost,
// telefonat/facetime/zoom/skype/videotelefonie/anrufen/
// sprachanruf/audio-call, social/oauth/sso/openid/oidc/
// saml als Segment, like/likes/comment(s)/call(s) ausser
// dating/likes + matches/<id>/call, Live/Spiele/Support/
// Admin + profile/social-links + Namens-Segment bleiben),
// Provider twitter/twitch/spotify/telegram/linkedin/
// snapchat/reddit/steam/paypal/signal/whatsapp/zoom/skype
// in auth/<p>, <p>-login, login/<p>. Kern Dating/Chat/
// Live/Spiele/Profil/Wallet/Geschenke/Support/Admin/News,
// Bots nie Dating, Standort nur grob nur Dating unveraendert.
// Snapshot 125 / KI7 (7961-7970, Version 2027.01.01-121):
// 410-Aliase wie Router (Explore/Entdecken/For-You/Newsfeed/
// Timeline/Pinwand/Kurzvideos/Clips, Calls/Anruf, Social-
// Login-Anbieter/SSO, Likes, Ziffern-Suffixe, profile/videos,
// users/<n>/beitrag|kommentare), doppelte Menues/Aliase
// (chat/game/livestream/menu/nav/inbox, messages GET) auch
// direkt 410 statt DB-503, gone-Normalisierung mehrfach
// kodiert + Unterstrich (social_login/video_chat), Nutzer-
// name-Segment users/youtube|filter bleibt Profil (war 410),
// Voice whatsapp/message + dm/nachricht/tippen/typing oben
// voice_only. Kern Dating/Chat/Live/Spiele/Profil/Wallet/
// Geschenke/Support/Admin/News unveraendert.
// Snapshot 124 / KI9 (7881-7890, Version 2027.01.01-120):
// Hats: komplett loeschen YouTube/Gesichtsfilter/Vorlagen/
// Effekte/eigene Videos/alte Spiele/Beitraege/Highlights/Feed/
// Create-Menue/extra Videochat/Social-Login/Textchat ausserhalb
// Live/Spiele/doppelte Menues. Bleibt Dating/Chat/Live/Spiele/
// Profil/Wallet/Geschenke/Support/Admin/News. Social-Login-,
// Feed-, Video-/Beitrags-, Kommentar-, Studio-Code hier echt
// entfernt, Routen ehrlich 410 vor CSRF/DB. Token/Mail an
// Test-Bot/.invalid in Legacy-Register/Resend + sendEmail
// gestoppt (war: Konto+Token+Brevo-Mail an .invalid).
// Snapshot 123 / KI9 (7781-7790, Version 2027.01.01-119):
// activeEffectsFor gechunked (D1-Bind-Limit 100: >100 Nutzer
// in Discover/Nearby/Inbox/Live war 503 bzw. still keine
// Effekte), entfernte Aliase erstes Segment normalisiert
// ehrlich 410 (filterkamera/greenscreen/wallpaper/youtub3/
// filt3r/shortss u. a. war DB-503; Nutzername-Segmente und
// echte Routen unberuehrt).
// Snapshot 122 / KI9 (7681-7690, Version 2027.01.01-118):
// Dating-Flags wie app.js/chatrooms strictFlag - Bot 'yes'/2/
// 'enabled' war in Discover/Nearby/Swipe KEIN Bot (zeigte sich
// im Dating, Swipe ok), suspended 'off' schloss, Opt-in 'yes'
// unsichtbar. Jetzt JS+SQL einheitlich (flagSql122).
// Snapshot 120 / KI9 (7481-7490, Ziel-Version 2027.01.01-116):
// Voice-Text unter Freundschaft/Kontakte/Partner/Date/Swipe/
// Community/Forum/Pinwand/Gaestebuch/Fragen und Segmente
// Antwort/Beitrag/Kommentieren/Chatnachricht ehrlich voice_only
// statt 404/503 (Live/Spiele/Support/Admin Text bleibt), Dating-
// Antwort/Beitrag voice_only, fremder DB-Admin max Moderator
// wie app/moderation (war user). Kern: Haupt-Admin versteckt
// DB, Modus AUS sperrt Admin, Melder nie bestraft.
// Snapshot 119 / KI8 (7371-7380, Version 2027.01.01-115):
// Text-Ziffern-Suffix (chat/text2, messages/text2) ehrlich
// voice_only statt DB-503, entfernte Echtgeld-/Upload-
// Varianten mit Ziffern-Suffix (wallet/buy2, shop/checkout2,
// upload2, videos/upload2, topup2/paypal2) ehrlich 410/503
// statt DB-503 (nichts abgebucht/hochgeladen; echte Routen
// shop/catalog|purchase, wallet/transactions, videos/<id>
// unberuehrt). Kern unveraendert: Bots nie Dating/erkennbar,
// Haupt-Admin nie Ban, Melder nie bestraft, kein Suchtext/
// Koordinaten gespeichert.
// Snapshot 118 / KI9 (7281-7290): ytshorts2/filterapp (auch
// Segment) ehrlich 410 statt DB-503, Fehler ehrlich reason
// (=Code)+retryable direkt im json-Helfer (410/Upload/Social-
// aus retryable:false, temporaer 429/503 true, live/gifts/
// effects bleibt echt). Kern unveraendert: Bots nie Dating/
// erkennbar, Haupt-Admin nie Ban, Melder nie bestraft, kein
// Suchtext/Koordinaten gespeichert.
// Snapshot 117 / KI9 (7181-7190): YouTube/Filter-410 auch
// ytmusic2/you-tube2/ytube2/youtubevideos/myyoutube/youtu.be/
// youtube+music und ar-/skin-/camera-/kamera-/apply-filter/
// beauty(-mode)/face-beauty, Filter-Segment auch me|video/*
// (live/gifts/effects bleibt echt). Standort-Altrouten mit
// Ziffern-Suffix und Segment ueberall (users/5/location,
// dating/users/5/gps, me/position, distance/distanz/map/karte)
// ehrlich 410, dating/location + location-info + nearby echt,
// Stadt-Feld mit Kurz-Koordinaten (50.9 10.3)/Strassen-Kompo-
// situm (Hauptstrasse 5) wird nie gezeigt. Voice-Text auch
// sprachnachricht/audio/chat-/room-/group-/dating-voice +
// typing/tastatur/txt/texting ehrlich voice_only (Live-Text
// bleibt). Bots nie Dating/erkennbar, Melder nie bestraft,
// kein Suchtext, keine Koordinaten.
// Snapshot 116 / KI9 (7081-7090): Strike-Sperre im Legacy-
// Direktpfad echt (Session laedt suspended_until, requireUser
// blockiert Gesperrte; Melden/Me/Logout-All bleiben offen,
// Haupt-Admin nie). Feld-Split-CSAM in Live-Feldern permanent
// statt Warnung (moderateLiveFields moderiert Zusammengefuegtes).
// YouTube/Filter-410-Varianten (yt-music/youtubemusic/effekt/
// gesichts-filter/Ziffern/Segmente), Standort-Altrouten
// (standort/geo/latlng/latitude u. a.) ehrlich 410, Stadt-Feld
// mit Koordinaten/Adresse wird nie gezeigt, Junk-Koordinaten
// (leer/Text/ausserhalb) sind kein Standort/keine Distanz,
// Dating-Location nur mit Stadt-Opt-in, Junk-
// dating_profile_created_at wird beim Erstellen geheilt statt
// Fake-profile_created. Meldung: DE-/Video-/Spiel-Kontexte und
// Grund-Aliase echt gespeichert, zweite Meldung mit anderem
// Grund/Kontext (z. B. Minderjaehrig nach Spam) kein Fake-202
// mehr. Voice-Text-Varianten (send/senden/chat-message u. a.)
// ehrlich voice_only. Bots nie Dating/erkennbar, Melder nie
// bestraft, kein Suchtext, keine Koordinaten.
// Snapshot 115 / KI9 (6981-6990, Ziel 2027.01.01-111):
// YouTube komplett raus auch im Legacy-Direktpfad -
// youtube/saved-Handler (GET/POST/DELETE, Tabellenanlage)
// geloescht, jede youtube/yt-Route ehrlich 410 vor DB/CSRF
// statt 404/voice_only/Auth. Falsche 410-Texte korrigiert
// ('Suche/Link/Merken geht dort' war Fake, Bereich ist weg).
// Filter/Vorlagen weiter ehrlich 410 (live/gifts/effects
// bleibt Live-Geschenk, kein Filter). Haupt-Admin nie Ban,
// Bots nie Dating, Melder nie bestraft, kein Suchtext.
// Snapshot 114 / KI9 (6881-6890): Gruppenchat-Meldung echt -
// POST /report mit context group/room/group-chat/live/comment
// war generisches 202 ohne gespeicherte Meldung (Fake-Erfolg,
// Kontext-Enum kannte nur dating/chat/profile); jetzt als
// context='chat' mit [Gruppenchat]/[Live]/[Kommentar]-Praefix
// in den Melder-Details gespeichert. Gruppen-/Freunde-Voice-
// Meldung (group_voice/room_voice/friend_voice) war ebenso
// Fake-202 - jetzt Existenz/Autor in chatroom_/friend_voice_
// messages geprueft, Admin-Liste/Audio kennt room_/friend_voice.
// Alt-Routen ehrlich vor DB/CSRF: video/story/reels/shorts-
// Upload 503, games/<Altspiel> 410, shop/paypal|stripe,
// wallet/buy, coins/topup 410 (nichts abgebucht), Text unter
// group/chat/chat-rooms/inbox/friends/comments/messages/voice
// voice_only, (groups|dating|...)/(report|block) und
// (report|block)/(group|...) 410 mit echtem Ziel statt 503/404
// (echte Routen /report, /block, live/report|block unberuehrt).
// Haupt-Admin nie Ban, Bots nie Dating, Melder nie bestraft,
// kein Suchtext, Wallet ohne Floor.
// Snapshot 113 / KI9 (6781-6790): Live-Status ehrlich -
// Heartbeat/Teilnehmer als Instant (julianday) statt Text-
// vergleich (ISO-Offset/Zukunft/Junk hielt Raeume ewig live),
// ended_at/status-Junk beendet, Battle gegen beendetes Live
// nicht mehr aktiv, Moderator-IDs nur Berechtigte, Zaehler
// nie negativ. Live-Voice gleiche Magic-/Metadaten-Pruefung
// wie Kommentar-Voice (war schwaecher), Text-Varianten auch
// dm/private/thread/reply/write/schreib/tippen + kodierte
// Segmente ehrlich voice_only. Bot in Admin-/Profil-Anzeige
// nie dating_visible (Alt-Dating), Premium-Text ohne
// Filter-Versprechen (Kamera-Filter entfernt), entfernte
// Filter/Vorlagen auch kodiert/mit Punkt/Bindestrich und
// unter live/* ehrlich 410 (live/gifts/effects bleibt echt).
// Haupt-Admin in Admin-Antwort nie is_banned. Melder nie
// bestraft, Bots nie Dating, kein Suchtext, Wallet ohne Floor.
// Snapshot 112 / KI9 (6681-6690, Version 2027.01.01-108):
// Entfernte Funktionen auch oben ohne Praefix ehrlich 410 statt
// DB-503/404: filter(s)/effekte/effects/vorlage(n)/template(s)/
// sticker(s)/editor, create/video + videos/create + media/
// upload + videos/<id>/upload (Upload entfernt, 503 wie
// upload/*), shop/checkout + checkout + payment(s) + wallet/
// topup + coins/buy + buy-coins (Echtgeld 410, nichts
// abgebucht), gps/coordinates/koordinaten (410, Standort nur
// grob im Dating, nichts gespeichert/gezeigt), alte Spiele
// roulette/slot/bingo/poker/schach u. a. oben (410 mit ehrlicher
// Liste der 8 aktiven Spiele; live/games und studio bleiben
// echt). Text-Varianten unter rooms/groups/stories/posts/feed/
// videos/youtube/notifications/users/profile/me/channels/
// events/polls (*/text|message|comment|nachricht|schreiben)
// ehrlich voice_only statt 404; Live/Spiele/Support/Admin/
// Auth/Dating (Bot-Code dort) und GET-Listen bleiben echt.
// Haupt-Admin nie Ban, Bots nie Dating, Melder nie bestraft,
// kein Suchtext, Koordinaten/private Adresse nie, Wallet
// ohne Floor.
// Snapshot 111 / KI9 (6581-6590): Entfernte Funktionen ehrlich
// 410/503 statt generisch 404/DB-503: stats/*, profiles (jede
// Methode), location (jede Methode, location-info bleibt),
// upload/* + videos/upload, Shop-Topup/PayPal/Stripe/Payout-
// Varianten, youtube/templates|vorlagen|filter|effekte und
// templates/vorlagen oben. Dating-PATCH (profile/preferences/
// location) war 404 - jetzt echt wie PUT/POST inkl. Bot-Sperre
// (Bots nie Dating, Loeschen bleibt Aufraeumen). Text-Varianten
// unter chat/* und */voice/text ehrlich voice_only statt 404.
// Haupt-Admin nie Ban, Melder nie bestraft, kein Suchtext.
// Snapshot 110 / KI5 (6441-6450): Stadt fremd nur noch Dating-
// Swipe (Feed/Profil city=null, eigene bleibt), Dating-Profil
// nur echtes Erstell-Datum (Junk/'false' kein Profil, SQL+JS),
// Postfach unread_total zaehlt Voice mit, Text-Varianten
// (comments/messages/dating/friends/inbox .../text|message)
// ehrlich voice_only statt 404, interner Fehler ehrlich 503.
// Snapshot 110 / KI9 (6481-6490): Voice-only-Varianten ehrlich
// voice_only statt 404 (dating/messages/text, dating/chat,
// messages/send, comments/send, comments/<id>/text, videos/
// <id>/comments/text, messages/<id> und dating/messages/<id>
// per POST/PUT/PATCH; Bot im Dating bleibt test_bot_not_dating,
// Loeschen/GET unveraendert). Bot auch in eigener Ansicht
// erkennbar (selfUser/profileEditView is_test_bot, Dating fuer
// Bots weiter aus). Haupt-Admin nie Ban, Melder nie bestraft,
// Bots nie Dating, kein Suchtext gespeichert, Wallet ohne Floor.
// Snapshot 109 / KI9 (6381-6390): Voice-only-Varianten waren 404
// bzw. upload_disabled statt ehrlich voice_only (PUT/PATCH/DELETE
// messages/comments, messages/text, dating/messages, comments/
// text, videos/<id>/comments); Dating-Text ohne Dating-Profil war
// dating_profile_required statt voice_only, Code jetzt voice_only
// (dating_voice_only als Zusatzfeld). Bot bleibt test_bot_not_
// dating. Dating-Karten (Discover/Likes/Nearby) luden is_test_bot
// nicht (Flag immer false, Bots weiter per SQL ausgeschlossen).
// Toter loadWallet-user-Parameter weg. Haupt-Admin nie Ban,
// Melder nie bestraft, Wallet ohne Floor, kein Suchtext.
// Snapshot 108 / KI9 (6281-6290): Test-Bot konnte per PATCH
// me/profile dating_visible:true sein Alt-Dating wieder sichtbar
// schalten (Dating-Routen waren zu, Profil-Update offen) - jetzt
// 403 test_bot_not_dating, Anzeige fuer Bots immer aus, Aus/
// Loeschen bleibt. Haupt-Admin in Admin-Liste bei Alt-is_banned
// faelschlich als gesperrt gezeigt - jetzt nie gesperrt wie
// suspensionInfo96. Live-Voice kaputt war 500, andere Voice 404 -
// jetzt ehrlich 404 voice_not_found; Profil-Reload 503 statt 500.
// Haupt-Admin nie Ban, Melder nie bestraft, kein Suchtext.
// Snapshot 107 / KI9 (6181-6190): Bot mit Alt-Dating-Profil kam
// per GET dating/profile + GET dating/preferences noch an seine
// Dating-Daten (Schreiben/Discover/Swipe waren zu, Lesen offen) -
// jetzt 403 test_bot_not_dating, Loeschen bleibt moeglich.
// Legacy-youtube/saved POST ohne Titel merkte jede Video-ID
// ungeprueft (Moderation sah leere Felder = allow) - Titel ist
// Pflicht, ehrlich 400 statt Fake-Merke-Erfolg. Kein Vorlagen-/
// Filter-Pfad in Legacy-YouTube, Suche ohne Key ehrlich in
// moderation.js. Haupt-Admin nie gesperrt, Melder nie bestraft.
// Snapshot 106 / KI9 (6081-6090): Test-Bot als Actor kommt nicht
// mehr ins Dating (requireDatingOptIn/Dating-Profil/Standort/
// Filter: Bot konnte swipen/liken, nur als Ziel war er gefiltert),
// Alt-Swipe/Alt-Match mit Bot erzeugt kein Match mehr und steht
// nicht in Inbox/Nachrichten (myActiveMatch). Bot erkennbar auch
// in Feed-Videos, Kommentaren/Voice-Kommentaren, Benachrichti-
// gungen, Follow-Anfragen, Blockliste, Live-Events, Suche,
// Geschenken und Mitgliedschaften (is_test_bot fehlte dort).
// Support/Meldung nie gegen Melder: Meldungs-Details/-Nachricht
// im Admin-Panel als Report-Kontext lesbar (Zitat war als Chat
// versteckt), Auto-Dating-Pause zaehlt keine Test-Bot-Melder.
// Haupt-Admin nie gesperrt/Dating-pausiert, Wallet ohne Floor.
// Snapshot 105 / KI9 (5981-5990): Test-Bots werden auch fuer
// Testmeldungen nicht bestraft - Admin-Bann (update-user),
// Meldungs-Bann/Dating-Pause (reports/action), Auto-Dating-Pause
// nach 3 Minderjaehrig-Meldungen und Loeschen treffen Bots nicht
// mehr (403 test_bot_protected, Entbannung/Dismiss bleibt).
// Bot-Flag Alt-Text '1'/'true' in DB = erkennbar als Bot
// (Badge/Admin-Liste/Meldungsliste), wie notBotSql/Moderation.
// Haupt-Admin nie gesperrt, Wallet ohne Floor, kein Suchtext.
// Snapshot 104 / KI9 (5881-5890): Test-Bot-Namen reserviert
// (testbot/testbotN/flivantotestbotN, auch t.e.s.t.b.o.t.1) -
// echter Nutzer konnte TestBot1 registrieren (Seed haette das
// Konto uebernommen: Passwort/E-Mail/Bann zurueckgesetzt) oder
// sich als 'Test-Bot 1' ausgeben. Echter Bot behaelt seinen
// Anzeigenamen beim eigenen Username. Session laedt is_test_bot
// (Moderation: Inhalt blockiert, kein Strike fuer Bots, damit
// sie Fehler im Support melden koennen), Dating/Live-Meldung
// ehrlich ohne Fake-Warnung. Wallet ohne Floor/Auto-Auffuellen,
// Haupt-Admin nie gesperrt, kein Suchtext.
// Snapshot 103 / KI9 (5781-5790): Wallet weiter OHNE Floor/
// Schutz/Auto-Auffuellen (alles benutzbar bis 0, nie negativ,
// Spread ehrlich 10 fuer alle inkl. Haupt-Admin), spendable/
// exchangeable = voller Stand, protected/floor = 0. Kein toter
// Code neu, ehrliche Anzeige. Haupt-Admin nie gesperrt.
// Snapshot 102 / KI9 (5681-5690): Wallet weiter OHNE Floor/
// Schutz/Auto-Auffuellen (alles benutzbar bis 0, nie negativ,
// Spread ehrlich 10 fuer alle inkl. Haupt-Admin). Toter
// walletView-user-Parameter entfernt (Spread haengt an keinem
// Nutzer mehr), spendable/exchangeable = voller Stand.
// Haupt-Admin nie gesperrt, kein Suchtext.
// Snapshot 101 / KI9 (5581-5590): Wallet weiter OHNE Floor/
// Schutz/Auto-Auffuellen (alle Coins/Diamanten benutzbar bis 0,
// nie negativ). Ehrlich: exchange_spread_percent ist fuer alle
// 10 (Katalogpreise gelten auch fuer Haupt-Admin, war faelschlich
// 0 fuer ihn), tote COIN_WEIGHT/DIAMOND_WEIGHT entfernt.
// Haupt-Admin nie gesperrt, kein Suchtext.
// Snapshot 100 / KI9 (5481-5490): Wallet weiter OHNE Floor/
// Schutz/Auto-Auffuellen (alles benutzbar bis 0, nie negativ;
// walletView zeigt kaputten Negativ-Altbestand ehrlich als 0
// statt negativer Anzeige bei spendable=0). Toter, nie
// erreichbarer Gift-Send-Koerper entfernt (ehrlich 403 Live-
// only bleibt, kein Fake-Erfolg). Haupt-Admin nie gesperrt.
// Snapshot 99 / KI8 (5371-5380): Wallet OHNE Mindest-
// guthaben - ALLE Coins/Diamanten ausgeben/tauschen bis 0,
// nie negativ (Guards nur Stand>=Preis bzw. Stand+Delta>=0).
// Keine Heilung/Anhebung in loadWallet/Shop/Live/Admin mehr.
// Snapshot 98 (KI9, 5281-5290): Legacy-youtube/saved war das alte
// Schlupfloch (Titel/Autor ungeprueft gespeichert + roh zurueck-
// gegeben, DELETE Fake-ok) - jetzt wie moderation.js moderiert,
// verbotene Alt-Eintraege entfernt, deleted/already_deleted ehrlich.
// Firewall-Block in moderateLiveText ohne Verwarnungs-Anzeige,
// Dedup ohne Fake 0/2. Haupt-Admin nie gesperrt, Wallet nie gesenkt,
// kein Suchtext, keine Testpersonen.
// Snapshot 97 (KI9, 5181-5190): Haupt-Admin-Schutz wie
// moderation.js per Name MrFlammenfurz (nie gesperrt/geloescht/
// Dating-pausiert, Wallet-Floor nie gesenkt), Admin-Rechte weiter
// nur mit Flag/Rolle + Admin-Modus AN (AUS fail-closed). Dating-
// Bio-Meldung nennt echte Schwelle (schwer/Wiederholung 2 statt
// starr /3). Live-Felder nutzen classifyFields: Nachrichten-
// Prozess-Rahmung stuft CSAM-Titel auf Block statt Permanent,
// Doku-Feigenblatt waescht nichts rein. Kein Suchtext, keine
// Fake-Daten, Wallet nie gesenkt.
// Snapshot 96 (KI9, 5081-5090): Manueller Bann (update-user/
// Meldung) stuft CSAM-Permanent nicht mehr auf 'manual' herunter,
// Entbannung auch bei kaputter Strike-/Permanent-Art ohne
// suspended_until echt (Warnungen/Strikes/Einspruch widerrufen),
// Einspruch-Sitzung auch unverifiziert/deaktiviert+gesperrt
// (wurde geloescht/Reaktivierung), Strike-Sperre beim Login als
// appeal_only mit until, Admin-Nutzerliste zeigt aktive Sperre.
// Haupt-Admin nie gesperrt, Wallet nie gesenkt, kein Suchtext.
// Snapshot 95 (KI9, 4981-4990): Admin-Modus AUS auch als off/aus/
// no/nein/unbekannt fail-closed wie app.js (war hier AN, Admin-
// Routen offen), Haupt-Admin-Flags/Rolle Alt-Text (yes/ja/on/1.0,
// ' Admin ') erkannt (nie gesperrt, Wallet-Floor), Session-Ablauf
// als Instant (julianday/Offset), Admin-Bann setzt Grund/Art und
// loescht Sessions, Entbannung widerruft Warnungen/Strikes/
// Einspruch echt (nur wenn wirklich gesperrt), Meldungs-Bann auf
// geloeschtes Ziel ehrlich 404 statt Fake-Erfolg. Wallet nie
// gesenkt, kein Suchtext/Audio in Meldungen.
// Legacy Live/Freunde/Posteingang/Dating API, übernommen aus der bisherigen Flivanto-API.
// 100x/Pingelig (KI2-Fund): Live-Voice duration_ms bis 120000
// wie Frontend/Kommentar-/Dating-Voice (vorher 60000 abgelehnt),
// dazu Body-Kappe (262144 haette 120 s praktisch verhindert) und
// Byte-Kappe 1 MB wie andere Voice, Zeitanzeige m:ss statt 0:90.
// Snapshot 93 (KI9, 4781-4790): is_banned als Alt-Text ('false'/
// '0'/'' = nicht gesperrt, '1'/'true' und unbekannte Werte wie
// 2/'yes' = gesperrt, fail-closed wie moderation.js
// suspensionActive) wird jetzt ueberall gleich gelesen - vorher
// sperrte 'false' in requireUser/Login/Social/Verify (JS-truthy)
// und in eligibleTarget/Admin-Zaehlung (COALESCE(is_banned,0)=0
// falsch fuer Text), Haupt-Admin-Flags in SQL auch als 'true'.
// Voice-/Report-Gruende: Aliase (threats/violence/hate->harassment,
// csam/underage->underage_suspected, sexual->sexual_content,
// fraud->scam, fake->fake_profile) werden auf das Enum abgebildet
// statt still generisch 202 ohne Meldung (Fake-Erfolg); Voice-ID
// auch als message_id akzeptiert, Dedupe/Oracle unveraendert.
// Admin nur Haupt-Admin MrFlammenfurz, Modus aus DB (admin_mode),
// versteckt; Wallet nie gesenkt, kein Suchtext/Audio in Meldungen.
// Snapshot 92 (KI9, 4681-4690): Admin-Entbannung (update-user
// is_banned=false) loescht jetzt auch suspended_until/
// suspension_kind/ban_reason - vorher meldete sie Erfolg, die
// Strike-/Permanent-Sperre blieb aber aktiv (Fake-Erfolg).
// Alte Spielstaende bereinigt (beendete Live-Spiele >30 Tage,
// Lobby/Aktiv >7 Tage ohne Update), abgelaufene Abo-payment_token
// (Claim-Geheimnis) genullt. Audit: keine toten Funktionen/
// Doppel-Definitionen, keine Fake-Erfolge/Secrets gefunden;
// Admin-Modus AUS sperrt Admin-/Moderations-Routen (requireAdmin/
// requireModerator), Wallet nie gesenkt.
// Snapshot 91 (KI10, 4591-4600): Gesamt-Audit - Wallet-Floor wie
// app.js (Snapshot 90) auch bei NULL/Text-Altbestand nur MAX-
// anhebend repariert statt MAX(NULL/Text,Floor)=NULL/Text unter
// dem Floor; fehlende/kaputte Wallet ehrlich wallet_unavailable
// 148 (KI5 10241-10250): Live Fullscreen/Grid20/71 nur Live,
// Wortfilter Umlaut/Homoglyph/Leet/Wiederholung + Mute auch
// Frage/Geschenk-Text, Rate-429 aktionsspezifisch, Haupt-
// Admin nie Mute/Kick, Block stoppt Poll/Voice, Gastplaetze
// nur frische Gaeste, TURN-Credentials nie in Lobby, TURN
// fehlt weiter ehrlich. Kamera/Mic Hintergrund auch Lobby.
// 147 (KI5 10141-10150): Wortfilter normalisiert (Punkte/
// Leerzeichen/Leet/Umlaute umgingen ihn), Mod stummt keinen
// Mod (wie Kick), Kick meldet live_kicked sofort + Signale
// weg, TURN turns+udp ehrlich kein TURN, genau 1 Live je
// Nutzer (Beitritt/Start verlaesst andere, Host-Live endet).
// statt Fake-0. Sonst geprueft: 8 Spiele, 71 Geschenke FE=BE nur
// Live, keine Doppel-IDs/Secrets/Fake-Erfolge, Admin nur
// MrFlammenfurz versteckt, Voice-only ausser Live/Spiele.
// Snapshot 90 (KI9, 4481-4490): Voice-Meldungen echt (Kommentar-/
// Dating-/Live-Voice per report-Route + POST comments/voice/<id>/
// report, Ziel/Autor/Empfaenger bzw. Live-Teilnahme serverseitig
// geprueft, Dedupe pro Voice statt pro Person, generische 202 ohne
// Existenz-Oracle, kein Audio/Suchtext in der Meldung), Admin-
// Meldungsliste zeigt Voice-Typ/Dauer + Audio nur ueber moderierte
// admin/content/voice-audio-Route (Haupt-Admin-Inhalt nur er selbst,
// Audit), geloeschte Voice-Kommentare nicht mehr hide/restorebar.
// Haupt-Admin-Flags wie moderation.js ('1'/'true'/Leerzeichen,
// is_admin='false' ist kein Admin, admin_mode '0'/'false' = AUS).
// Toter Code: doppelter API-Fehler-Handler zu einem Helfer.
// Snapshot 43 (KI2): Dating-Bio wird serverseitig moderiert (moderation.js,
// Kontext 'dating') statt nur per Client-check-text - direkter API-Aufruf
// darf die Moderation nicht umgehen. moderation.js importiert nichts von
// hier, also kein Zyklus.
import { moderate, ensureModeration, classifyText, classifyFields } from './moderation.js'; // Snapshot 97: Felder wie moderation.js
// Snapshot 51 (KI4): Spiel-Engine in game-engine.js, geteilt mit den
// Spiele-Raeumen ohne Stream (app.js). Sitz-ID im Live = user_id.
import { GAMES as LIVE_GAMES, gameRandom as liveRandom, gamePlayer, gameInit as liveGameInit, gamePlay, gameView, parseState, normalizeState as liveNormalizeState } from './game-engine.js';
// Snapshot 57 (KI8): Allowlist auch im Live - NUR Mensch aergere
// dich nicht, Vier gewinnt und Tic-Tac-Toe, selbst wenn die Engine
// je wieder mehr kennt. Tic-Tac-Toe erst, wenn die Engine es kann.
// Snapshot 58 (KI8, 1272): Kniffel als 4. Spiel, gleiche Regel.
const LIVE_GAME_ALIASES={tictactoe:'tic-tac-toe',tic_tac_toe:'tic-tac-toe',maumau:'mau-mau',mau_mau:'mau-mau'};
const LIVE_GAME_ALLOWLIST=['ludo','vier-gewinnt','tic-tac-toe','kniffel','mau-mau','domino','memory','quiz']; // Snapshot 59: Mau-Mau 5.; 60 (KI8, 1472): Domino 6.; 61 (KI8, 1572): Memory 7.; 62 (KI4, 1631): Quiz 8. Spiel, erst spielbar wenn Engine es kann
function canonicalLiveGameType(raw){
 const canon=LIVE_GAME_ALIASES[String(raw||'').trim().toLowerCase()]||String(raw||'').trim().toLowerCase();
 if(!LIVE_GAME_ALLOWLIST.includes(canon))return null;
 if(LIVE_GAMES[canon])return canon;
 if(canon==='tic-tac-toe'&&LIVE_GAMES.tictactoe)return 'tictactoe';
 return null;
}
const availableLiveGames=()=>LIVE_GAME_ALLOWLIST.map(t=>canonicalLiveGameType(t)).filter(Boolean);
const liveGamesError=()=>'Dieses Spiel ist gerade nicht spielbar. Aktiv sind nur '+availableLiveGames().map(t=>LIVE_GAMES[t].title).join(', ')+'.'; // Snapshot 59: ehrliche Liste aus Allowlist+Engine
function responseHeaders(base,extraHeaders={}){const headers=new Headers(base);if(extraHeaders instanceof Headers){for(const [k,v] of extraHeaders.entries())headers.append(k,v)}else{for(const [k,v] of Object.entries(extraHeaders))headers.set(k,v)}return headers}
function json(data,status=200,extraHeaders={}){ // 118: ehrlich reason/retryable auch direkt; entfernt/aus = Retry hilft nie
 if(data&&data.ok===false){const code=data.code||data.reason||({400:'invalid_request',401:'unauthorized',402:'payment_required',403:'forbidden',404:'not_found',405:'method_not_allowed',409:'conflict',410:'gone',413:'body_too_large',415:'unsupported_media_type',429:'rate_limited',503:'temporarily_unavailable'}[status]||'request_failed');
  data={...data,code,reason:data.reason||code,retryable:typeof data.retryable==='boolean'?data.retryable:((status===429||status===408||status>=500)&&!/(?:_removed|_disabled|_not_activated|_not_enabled|_not_configured)$/.test(code))}}
 return new Response(JSON.stringify(data),{status,headers:responseHeaders({'content-type':'application/json; charset=utf-8','cache-control':'no-store','x-content-type-options':'nosniff','referrer-policy':'no-referrer'},extraHeaders)})}
function html(body,status=200,extraHeaders={}){return new Response(body,{status,headers:responseHeaders({'content-type':'text/html; charset=utf-8','cache-control':'no-store','referrer-policy':'no-referrer','x-content-type-options':'nosniff'},extraHeaders)})}
async function sha256(text){const b=await crypto.subtle.digest('SHA-256',new TextEncoder().encode(text));return [...new Uint8Array(b)].map(x=>x.toString(16).padStart(2,'0')).join('')}
function randomToken(){const a=new Uint8Array(32);crypto.getRandomValues(a);return [...a].map(x=>x.toString(16).padStart(2,'0')).join('')}
// --- Echte Server-Sessions (Runde 5) ---
// Token nur als HttpOnly-Cookie, in der DB steht nur der SHA-256-Hash.
// Identitaet kommt ausschliesslich aus der Session, nie aus Client-IDs.
const SESSION_COOKIE='__Host-flivanto_session';
const SESSION_MAX_AGE=30*24*60*60; // 30 Tage, passend zu expires_at

// 99 Zusatz Profil: Ensure-Sturm-Kur auch in Legacy (Profil-
// Zahlen luden kalt nicht): gesunde DB = 1 Probe-Query statt
// Dutzender sequenzieller CREATE/PRAGMA-Calls, Heilung gebatcht
// (batch = 1 Call), Ready-Stand je DB-Objekt statt global.

// Snapshot 104 Integrator: D1 lehnt pragma_table_info() UND
// PRAGMA-Statements ab (SQLITE_AUTH) - das war der Live-/Freunde-/
// Follow-/Beitraege-'Interner Fehler' und Profil-Zahlen-Fehler.
// Spalten stehen im CREATE-SQL in sqlite_master (ALTER ADD COLUMN
// aktualisiert es), Parsing in JS wie Router-Compat/Chatrooms.
function tableInfo104FromSql(sql) {
  const body = String(sql || '').replace(/--[^\n]*/g, '');
  const start = body.indexOf('('); if (start < 0) return [];
  let depth = 0, end = -1;
  for (let i = start; i < body.length; i++) {
    if (body[i] === '(') depth++;
    else if (body[i] === ')' && --depth === 0) { end = i; break; }
  }
  if (end < 0) return [];
  const parts = []; let cur = '', d = 0, q = null;
  for (const ch of body.slice(start + 1, end)) {
    if (q) { cur += ch; if (ch === q) q = null; continue; }
    if (ch === "'" || ch === '"') { q = ch; cur += ch; continue; }
    if (ch === '(') d++; else if (ch === ')') d--;
    if (ch === ',' && d === 0) { parts.push(cur); cur = ''; } else cur += ch;
  }
  if (cur.trim()) parts.push(cur);
  const out = [];
  for (const part of parts) {
    const m = part.trim().match(/^(?:"([^"]+)"|`([^`]+)`|\[([^\]]+)\]|([A-Za-z_][A-Za-z0-9_]*))/);
    if (!m) continue;
    const name = (m[1] || m[2] || m[3] || m[4] || '').toLowerCase();
    if (!name || ['constraint','primary','foreign','unique','check','key'].includes(name)) continue;
    const rest = part.slice(m[0].length);
    out.push({ name,
      notnull: /\bNOT\s+NULL\b/i.test(rest) ? 1 : 0,
      dflt_value: /\bDEFAULT\b/i.test(rest) ? 'x' : null,
      pk: /\bPRIMARY\s+KEY\b/i.test(rest) ? 1 : 0 });
  }
  return out;
}
async function tableInfo104(env, table) {
  if (!/^[A-Za-z_][A-Za-z0-9_]*$/.test(table)) return { results: [] };
  const row = await env.DB.prepare(
    "SELECT sql FROM sqlite_master WHERE type='table' AND name=?").bind(table).first();
  return { results: row ? tableInfo104FromSql(row.sql) : [] };
}

// 122/7689: exakt wie app.js strictFlag/chatrooms flagSql119 -
// 'yes'/'on'/'ja'/2/'2.0'/'+1'/'enabled' ist gesetzt,
// '0'/'false'/'off' nie. Vorher nur 1/'true': Alt-Bot 'yes'/2
// stand im Dating-Discover und konnte geswiped werden.
const strictFlag122=v=>v===true||(typeof v==='number'&&Number.isFinite(v)&&v>0)
  ||(typeof v==='string'&&(()=>{const t=v.trim().toLowerCase();
    return (/^[+]?\d+(\.\d+)?([eE][+-]?\d+)?$/.test(t)&&Number(t)>0)
      ||['true','yes','ja','on','an','enabled','aktiv','y','active','wahr','t'].includes(t);})());
const flagSql122=col=>{const t=`lower(trim(CAST(COALESCE(${col},'') AS TEXT)))`;
  return `((typeof(${col}) IN ('integer','real') AND ${col}>0)
    OR ${t} IN ('true','yes','ja','on','an','enabled','aktiv','y','active','wahr','t')
    OR ((${t} GLOB '[0-9]*' OR ${t} GLOB '+[0-9]*')
      AND ${t} NOT GLOB '*[^0-9.+eE-]*' AND ${t} NOT GLOB '*[0-9][+-]*'
      AND ${t} NOT GLOB '*.*.*'
      AND length(${t})-length(replace(${t},'e',''))<=1
      AND CAST(${col} AS REAL)>0))`;};
const strictBot104=strictFlag122;
// 138/9261: genau ein 🤖 fuer Bots, keins fuer echte Nutzer.
// Altbestand traegt 🤖🤖🤖 (Trigger-Ketten 133), Anzeige und
// Schreibpfade kanonisieren statt weiter zu stapeln.
const botName138=(name,username,bot)=>{
 const clean=String(safeProfileName(name,username)||username||'')
   .replace(/^(?:🤖\s*)+/,'').trim();
 if(!strictBot104(bot))return clean||safeUsername(username);
 return '🤖 '+(clean||'Test-Bot');};
/*153/11943: Bot-Identitaet wie chatrooms142 - Flag ODER
   reservierter TestBot-Name ODER .invalid-Mail ist nie
   Normal-Dating (Alt-Seed ohne Flag stand sonst in
   Discover/Likes/Daily/Events/Inbox). Alias = users. */
const botNameSql153=a=>`replace(replace(replace(replace(lower(COALESCE(${a}.username,'')),'.',''),'_',''),'-',''),' ','')`;
const notBotSql104=a=>`((NOT ${flagSql122(a+'.is_test_bot')})
  AND NOT (${botNameSql153(a)}='testbot'
    OR (${botNameSql153(a)} GLOB 'testbot[0-9]*'
      AND ${botNameSql153(a)} NOT GLOB 'testbot*[^0-9]*'))
  AND lower(trim(COALESCE(${a}.email,''))) NOT LIKE '%.invalid')`;
const isBotIdentity153=u=>!!u&&(strictBot104(u.is_test_bot)
  ||/^testbot\d*$/i.test(String(u.username||'').replace(/[._\- ]/g,''))
  ||/\.invalid\s*$/i.test(String(u.email||'')));
// 133: Test-Dating nur Haupt-Admin, sonst wie bisher nie.
const testDatingSql133=(user,a='u')=>notBotSql104(a); /*145/9921 Bots nie echtes Dating, auch Haupt-Admin+Modus nicht; 50 TEST nur eigene dating_test_*-Tabellen*/
const legacyEnsureByDb=new WeakMap();
function legacyEnsureState(env,key){
  let m=legacyEnsureByDb.get(env.DB);
  if(!m){m=new Map();legacyEnsureByDb.set(env.DB,m)}
  return m;
}
async function legacyEnsureOnce(env,key,fn){
  const m=legacyEnsureState(env,key);
  if(m.get(key)==='ready')return;
  if(m.get(key))return m.get(key);
  const p=fn().then(r=>{if(r===false)m.delete(key);else m.set(key,'ready')}).catch(e=>{m.delete(key);throw e});
  m.set(key,p);return p;
}
async function legacyProbe(env,tables,cols,indexes=[]){
  // 104 Integrator: pragma_table_info() wird von D1 abgelehnt
  // (SQLITE_AUTH) -> jede Legacy-Route (Live/Freunde/Follow/
  // Beitraege) endete live mit 'Interner Fehler'. Spalten aus
  // dem CREATE-SQL in sqlite_master parsen wie Router-Compat.
  const names=[...tables,...indexes];
  const {results}=await env.DB.prepare(
    `SELECT name,type,sql FROM sqlite_master WHERE type IN ('table','index') AND name IN (${names.map(n=>`'${n}'`).join(',')})`).all();
  const have=new Set();
  for(const r of results||[]){have.add('t:'+r.name);
    if(r.type==='table')for(const c of tableInfo104FromSql(r.sql))have.add(`c:${r.name}.${c.name}`);}
  return {have,
    tablesMissing:tables.filter(t=>!have.has('t:'+t)),
    indexMissing:indexes.filter(t=>!have.has('t:'+t)),
    colsMissing:cols.filter(([t,c])=>have.has('t:'+t)&&!have.has(`c:${t}.${c}`))};
}
async function legacyBatch(env,sqls){
  if(!sqls.length)return;
  if(env.DB.batch){try{await env.DB.batch(sqls.map(q=>env.DB.prepare(q)));return}
    catch(e){console.error('legacy ddl batch',e&&e.message)}}
  for(const q of sqls)await env.DB.prepare(q).run();
}
async function ensureSessionsTable(env){return legacyEnsureOnce(env,'sessions',async()=>{
  const st=await legacyProbe(env,['sessions','users'],[['users','is_test_bot','INTEGER NOT NULL DEFAULT 0']],['idx_sessions_user_id']);
  // 104: is_test_bot heilen, sonst Live/Chat/Dating-SELECTs in
  // Alt-DB ohne Spalte = Interner Fehler.
  for(const [t,c,ty] of st.colsMissing)
    await env.DB.prepare(`ALTER TABLE ${t} ADD COLUMN ${c} ${ty}`).run().catch(()=>{});
  if(!st.tablesMissing.filter(t=>t==='sessions').length&&!st.indexMissing.length)return;
  await legacyBatch(env,[
    'CREATE TABLE IF NOT EXISTS sessions (id INTEGER PRIMARY KEY AUTOINCREMENT,user_id INTEGER NOT NULL REFERENCES users(id) ON DELETE CASCADE,token_hash TEXT NOT NULL UNIQUE,expires_at TEXT NOT NULL,created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP)',
    'CREATE INDEX IF NOT EXISTS idx_sessions_user_id ON sessions(user_id)']);
})}
function sessionCookieName(url){return url.protocol==='https:'?SESSION_COOKIE:'flivanto_session'}
function cookieValue(request,name){const raw=request.headers.get('cookie')||'';for(const part of raw.split(';')){const i=part.indexOf('=');if(i>0&&part.slice(0,i).trim()===name)return part.slice(i+1).trim()}return null}
function isLocalhostUrl(url){return url.hostname==='localhost'||url.hostname==='127.0.0.1'||url.hostname==='[::1]'}
function sessionToken(request){
  // Runde 21 (P1-4): Auf HTTPS wird nur das __Host--Cookie akzeptiert.
  // Ein unpraefixiertes Cookie koennte eine Subdomain fuer die
  // Parent-Domain setzen (Session-Fixation). Plain-Name nur noch fuer
  // lokales HTTP-Dev auf localhost, nie in Produktion.
  let url;try{url=new URL(request.url)}catch(e){return null}
  const token=url.protocol==='https:'?cookieValue(request,SESSION_COOKIE)
    :(url.protocol==='http:'&&isLocalhostUrl(url)?cookieValue(request,'flivanto_session'):null);
  // Snapshot 49: echtes Token ist 43 (app.js) oder 64 (legacy) Zeichen
  // - Riesen-/Fremd-Cookies gar nicht erst hashen (wie app.js).
  return token&&/^[A-Za-z0-9_-]{20,100}$/.test(token)?token:null;
}
async function createSession(env,userId,request){
  // Defense-in-Depth (Runde 21, P1-8): createSession prueft selbst,
  // statt jedem Aufrufer zu vertrauen. Gesperrt, E-Mail unverifiziert
  // oder Alter ausserhalb 18-120 (Europe/Berlin, Altbestand ohne
  // gueltiges Geburtsdatum) bekommt keine Session - auch nicht ueber
  // einen kuenftigen Aufrufer ohne eigene Pruefung.
  let user=null;
  try{user=await env.DB.prepare('SELECT username,is_admin,role,is_main_admin,admin_mode,is_banned,email_verified_at,birthdate,deactivated_at FROM users WHERE id=?').bind(userId).first()}
  catch(e){user=await env.DB.prepare('SELECT username,is_banned,email_verified_at,NULL AS birthdate FROM users WHERE id=?').bind(userId).first()} // Snapshot 97: Username fuer Haupt-Admin-Schutz auch in Alt-DB
  const age=user?ageFromBirthdate(user.birthdate):null;
  const appealOnly96=!!user&&bannedFlag(user.is_banned)&&!isMainAdminName(user); // Snapshot 97: Haupt-Admin nie Einspruch-only
  // Snapshot 51: Haupt-Admin wird nie gesperrt (auch bei is_banned=1).
  // Snapshot 96: unverifiziert+gesperrt bekommt Einspruch-Sitzung
  // (moderation.js erlaubt den Einspruch, Login verweigerte sie).
  if(!user||(!user.email_verified_at&&!appealOnly96)||age===null||age<18){ // Snapshot 59 (1383): Gesperrte bekommen Einspruch-Sitzung, Gate/requireUser blockieren den Rest
    const err=new Error('session_not_eligible');err.code='session_not_eligible';throw err;
  }
  await ensureSessionsTable(env);await ensureSearchBuildTables(env);
  if(user.deactivated_at&&!appealOnly96)await env.DB.prepare('UPDATE users SET deactivated_at=NULL WHERE id=?').bind(userId).run(); // Snapshot 96: Einspruch-Login reaktiviert kein deaktiviertes gesperrtes Konto
  const token=randomToken();
  await env.DB.prepare("INSERT INTO sessions (user_id,token_hash,expires_at,user_agent,last_seen_at) VALUES (?,?,datetime('now','+30 days'),?,CURRENT_TIMESTAMP)").bind(userId,await sha256(token),request?String(request.headers.get('user-agent')||'').slice(0,300):null).run();
  // Snapshot 72 (KI8): wie app.js - Abgelaufene weg, max. 100 Sessions (Multi-Device bleibt).
  try{await env.DB.prepare("DELETE FROM sessions WHERE user_id=? AND julianday(expires_at)<=julianday('now')").bind(userId).run();
  await env.DB.prepare("DELETE FROM sessions WHERE user_id=? AND id NOT IN (SELECT id FROM sessions WHERE user_id=? ORDER BY id DESC LIMIT 100)").bind(userId,userId).run();}catch(e){}
  return token;
}
function sessionSetCookie(url,token){const secure=url.protocol==='https:'?'; Secure':'';return `${sessionCookieName(url)}=${token}; HttpOnly${secure}; SameSite=Lax; Path=/; Max-Age=${SESSION_MAX_AGE}`}
function sessionClearCookie(url){const secure=url.protocol==='https:'?'; Secure':'';return `${sessionCookieName(url)}=; HttpOnly${secure}; SameSite=Lax; Path=/; Max-Age=0`}
async function getSessionUser(request,env){
  const token=sessionToken(request);if(!token)return null;
  await ensureSessionsTable(env);
  const tokenHash=await sha256(token);
  let user=null;
  // Snapshot 89: admin_mode aus der DB mitladen (fehlte in 88, darum
  // sperrte AUS Legacy-Admin-Routen nicht). Fehlende Spalte in Alt-DB
  // = NULL = Modus an (Standard), nie LocalStorage.
  try{user=await env.DB.prepare(`SELECT u.id,u.username,u.display_name,u.email,u.city,u.is_admin,u.is_banned,u.email_verified_at,u.birthdate,u.role,u.is_main_admin,u.admin_mode,u.deactivated_at,u.is_test_bot,u.suspended_until,u.suspension_kind FROM sessions s JOIN users u ON u.id=s.user_id WHERE s.token_hash=? AND julianday(s.expires_at)>julianday('now')`).bind(tokenHash).first()} // 116: suspended_until fuer Strike-Gate im Direktpfad // Snapshot 104: is_test_bot fuer Moderation (kein Strike fuer Bots)
  catch(e){try{user=await env.DB.prepare(`SELECT u.id,u.username,u.display_name,u.email,u.city,u.is_admin,u.is_banned,u.email_verified_at,u.birthdate,u.role,u.is_main_admin,NULL AS admin_mode,u.deactivated_at,NULL AS is_test_bot,NULL AS suspended_until,NULL AS suspension_kind FROM sessions s JOIN users u ON u.id=s.user_id WHERE s.token_hash=? AND julianday(s.expires_at)>julianday('now')`).bind(tokenHash).first()}catch(e2){try{user=await env.DB.prepare(`SELECT u.id,u.username,u.display_name,u.email,u.city,u.is_admin,u.is_banned,u.email_verified_at,u.birthdate,NULL AS role,NULL AS is_main_admin,NULL AS admin_mode,NULL AS deactivated_at,NULL AS is_test_bot,NULL AS suspended_until,NULL AS suspension_kind FROM sessions s JOIN users u ON u.id=s.user_id WHERE s.token_hash=? AND julianday(s.expires_at)>julianday('now')`).bind(tokenHash).first()}catch(e3){user=await env.DB.prepare(`SELECT u.id,u.username,u.display_name,u.email,u.city,u.is_admin,u.is_banned,u.email_verified_at,NULL AS birthdate,NULL AS role,NULL AS is_main_admin,NULL AS admin_mode,NULL AS deactivated_at,NULL AS is_test_bot,NULL AS suspended_until,NULL AS suspension_kind FROM sessions s JOIN users u ON u.id=s.user_id WHERE s.token_hash=? AND julianday(s.expires_at)>julianday('now')`).bind(tokenHash).first()}}}
  if(!user)return null;
  // 130/8468: Freunde-einladen weg = DB-Stand je Konto (Tabelle
  // fehlt = nie weggeklickt = false, kein Fake).
  try{const pr130=await env.DB.prepare('SELECT friend_invite_dismissed FROM user_ui_preferences WHERE user_id=?').bind(user.id).first();user.friend_invite_dismissed=pr130?pr130.friend_invite_dismissed:0}catch(e){user.friend_invite_dismissed=0}
  if((!user.email_verified_at||user.deactivated_at)&&!(bannedFlag(user.is_banned)&&!isMainAdminName(user)))await env.DB.prepare('DELETE FROM sessions WHERE token_hash=?').bind(tokenHash).run(); // Snapshot 96: unverifiziert/deaktiviert+gesperrt behaelt Einspruch-Sitzung
  else{try{await ensureSearchBuildTables(env);await env.DB.prepare("UPDATE sessions SET last_seen_at=CURRENT_TIMESTAMP WHERE token_hash=? AND (last_seen_at IS NULL OR last_seen_at<=datetime('now','-5 minutes'))").bind(tokenHash).run()}catch(e){}}
  return user;
}
async function requireUser(request,env,opts={}){
  const user=await getSessionUser(request,env);
  if(!user)return {error:json({ok:false,code:'unauthorized',error:'Bitte zuerst anmelden'},401)};
  // 116 (7089): Strike-Sperre (suspended_until) blockiert den
  // Legacy-Direktpfad wie das Router-Gate - vorher kam ein
  // Strike-Gesperrter hier ueberall rein (nur is_banned geprueft).
  // Melden/Me-Anzeige/Logout-All bleiben offen (allowSuspended),
  // Haupt-Admin wird nie gesperrt.
  const susp116=!isMainAdminName(user)?suspensionInfo96(user):null;
  if(susp116&&!opts.allowSuspended)
    return {error:json({ok:false,code:susp116.permanent?'permanent_ban':'suspended',error:susp116.permanent?'🚫 Dieses Konto ist dauerhaft gesperrt. Einspruch ist in der App möglich.':`🚫 Konto gesperrt${susp116.until?` bis ${new Date(susp116.until).toLocaleString('de-DE')}`:''}. Einspruch ist in der App möglich.`,suspension:susp116},403)};
  if(!user.email_verified_at&&!opts.allowUnverified)return {error:json({ok:false,code:'email_not_verified',error:'Bitte bestätige zuerst deine E-Mail-Adresse.'},403)};
  if(user.deactivated_at&&!opts.allowUnverified)return {error:json({ok:false,code:'deactivated',error:'Dieses Konto ist deaktiviert.'},403)};
  return {user};
}
const flagTrue=v=>v===1||v===true||(typeof v==='string'&&['1','1.0','true','yes','ja','on','an','y','enabled','aktiv'].includes(v.trim().toLowerCase())); // Snapshot 95: Alt-Text wie Router (yes/ja/on war kein Flag -> Haupt-Admin ungeschuetzt)
// Snapshot 93: is_banned Alt-Text wie moderation.js suspensionActive:
// '0'/'false'/''/'null'/NULL = frei, alles andere (1/'1'/'true'/2/
// 'yes') = gesperrt (fail-closed). JS-truthy sperrte 'false' faelschlich.
const bannedFlag=v=>v!=null&&!(v===0||v===false||(typeof v==='string'&&['','0','false','null'].includes(v.trim().toLowerCase())));
const bannedSql=alias=>`lower(trim(CAST(COALESCE(${alias}.is_banned,'') AS TEXT))) NOT IN ('','0','false','null')`;
const flagSql=(alias,col)=>`lower(trim(CAST(COALESCE(${alias}.${col},'') AS TEXT))) IN ('1','1.0','true','yes','ja','on','an','y','enabled','aktiv')`;
// Snapshot 96: aktive Sperre wie moderation.js suspensionActive
// (Instant/Offset, Sentinel frei, unlesbar fail-closed, Haupt-
// Admin nie) fuer Login-Anzeige/Admin-Liste.
function suspensionInfo96(u){
 if(!u||isMainAdminName(u))return null; // Snapshot 97
 if(bannedFlag(u.is_banned))return{permanent:true,until:null,kind:String(u.suspension_kind||'permanent').trim().toLowerCase()||'permanent'};
 const raw=u.suspended_until==null?'':String(u.suspended_until).trim();
 if(!raw||['0','false','null'].includes(raw.toLowerCase()))return null;
 let norm=raw.replace(' ','T');
 if(/^\d{4}-\d{2}-\d{2}$/.test(norm))norm+='T00:00:00Z';
 else if(/^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}(:\d{2})?$/.test(norm))norm+='Z';
 const ms=Date.parse(norm);
 if(!Number.isFinite(ms))return{permanent:false,until:null,kind:'strike'};
 return ms>Date.now()?{permanent:false,until:new Date(ms).toISOString(),kind:String(u.suspension_kind||'strike').trim().toLowerCase()||'strike'}:null;
}
// Snapshot 95: wie app.js - NULL/leer=AN, Zahl<=0 AUS, bekannte
// AN-Werte AN, sonst (off/aus/no/nein/unbekannt) fail-closed AUS.
const adminModeOn=u=>{if(!u)return true;const v=u.admin_mode;if(v==null||v==='')return true;
 if(typeof v==='number')return v>0;if(typeof v==='boolean')return v;
 const t=String(v).trim().toLowerCase();if(!t)return true;
 if(/^-?\d+(\.\d+)?$/.test(t))return Number(t)>0;
 return['1','1.0','true','on','an','yes','ja','enabled','aktiv','y'].includes(t)};
const roleNorm95=u=>String((u&&u.role)||'').trim().toLowerCase();
async function requireAdmin(request,env){
  // Admin nur mit Admin-Rang UND wie alle anderen: Session, E-Mail
  // bestaetigt, nicht gesperrt und Alter 18-120 nach Europe/Berlin
  // (requireAdult/ageFromBirthdate, fail-closed bei fehlendem oder
  // ungueltigem Geburtstag). Kein Admin-Sonderweg am Alterscheck vorbei.
  const auth=await requireAdult(request,env);
  if(auth.error)return auth;
  // Snapshot 89: Admin-Routen nur Haupt-Admin MrFlammenfurz und nur
  // mit Admin-Modus AN (users.admin_mode in der DB, Session laedt ihn).
  if(!isMainAdmin(auth.user)||!adminModeOn(auth.user))return {error:json({ok:false,error:'Route nicht gefunden'},404)};
  return auth;
}
async function requireModerator(request,env){
  const auth=await requireAdult(request,env);
  if(auth.error)return auth;
  if(roleRank(effectiveRole(auth.user))<roleRank('moderator'))return {error:json({ok:false,error:'Route nicht gefunden'},404)};
  if(isMainAdmin(auth.user)&&!adminModeOn(auth.user))return {error:json({ok:false,error:'Route nicht gefunden'},404)}; // 89: Modus AUS sperrt auch Moderations-Routen fuer Haupt-Admin
  return auth;
}
function csrfOk(request,url,env){
  // Snapshot 54 (KI8): wie app.js - Origin muss eigene oder die
  // konfigurierte kanonische APP_ORIGIN sein; fehlt Origin, zaehlt
  // ein vorhandener Referer (fremde Herkunft = ablehnen). Dazu
  // Sec-Fetch-Site cross-site ablehnen; Session-Cookie ist SameSite=Lax.
  // Snapshot 58 (KI8, 1273): Custom-Header wie app.js/moderation.js/
  // chatrooms.js Pflicht - legacy war der einzige Mutations-Pfad ohne
  // ihn (einfache Cross-Site-Formulare konnten ihn nicht setzen, kamen
  // aber ohne Origin/Referer durch). Alle Frontend-Wrapper senden ihn;
  // Apple-Callback bleibt am Aufrufort ausgenommen.
  if(request.headers.get('x-flivanto-csrf')!=='1')return false;
  if(request.headers.get('sec-fetch-site')==='cross-site')return false;
  const allowed=new Set([url.origin]);
  const canonical=env?canonicalAppOrigin(env):null;
  if(canonical)allowed.add(canonical);
  const origin=request.headers.get('origin');
  if(origin)return allowed.has(origin.replace(/\/$/,''));
  const referer=request.headers.get('referer');
  if(referer){try{return allowed.has(new URL(referer).origin)}catch(e){return false}}
  return true;
}
// Haupt-Admin (Runde 22): MrFlammenfurz hat alle Admin-Rechte. Der Name
// allein vergibt nichts: is_admin kommt nur aus der DB (Betreiber-
// Migration migration-round22-account-shop.sql, nur fuer das bereits
// bestehende, E-Mail-bestaetigte Konto). Kein Auto-Admin bei Registrierung.
const MAIN_ADMIN_USERNAME='mrflammenfurz';
// Einheitlich mit app.js/moderation.js (Snapshot 42): Haupt-Admin ist
// is_main_admin=1 ODER (MrFlammenfurz UND Admin-Flag ODER Admin-Rang).
// Nur Flag zu pruefen liess einen Rang-Haupt-Admin am Wallet-Floor vorbei.
const mainNameKey110=u=>!!u&&typeof u.username==='string'?u.username.normalize('NFKC').replace(/[\u00ad\u061c\u180e\u200b-\u200f\u202a-\u202e\u2060\u2066-\u2069\ufeff]/g,'').trim().toLowerCase():''; // 110/6456 wie app.js
const isMainAdmin=u=>mainNameKey110(u)===MAIN_ADMIN_USERNAME&&(flagTrue(u.is_main_admin)||flagTrue(u.is_admin)||roleNorm95(u)==='admin'||roleNorm95(u)==='superadmin'); // 110/6456 NFKC/Zero-Width + DB-Flag/Rang
// Snapshot 97: Schutz != Rechte (wie moderation.js Snapshot 94/96):
// Name MrFlammenfurz schuetzt vor Sperre/Loeschung/Wallet-Senkung
// auch wenn Flag/Rolle in Alt-DB fehlen, Admin-Rechte gibt er nie.
const isMainAdminName=u=>mainNameKey110(u)===MAIN_ADMIN_USERNAME; // 110/6456
const ADMIN_ROLES=['user','moderator','admin','superadmin'];
function effectiveRole(u){
  if(isMainAdmin(u))return 'superadmin';
  // Snapshot 89: Alles ueber die Datenbank (role/is_admin/admin_mode),
  // kein LocalStorage. Admin nur Haupt-Admin MrFlammenfurz, andere
  // bekommen Admin nie: DB-'admin'/'superadmin'/is_admin=1 an fremdem
  // Konto zaehlt nicht, hoechstens Moderator per role='moderator'.
  return (['moderator','admin','superadmin'].includes(roleNorm95(u))||flagTrue(u&&u.is_admin)||flagTrue(u&&u.is_main_admin))?'moderator':'user'; // 120/7487 fremder DB-Admin max Moderator wie app/moderation/chatrooms (war user, inkonsistent); nie Admin
}
function roleRank(role){return Math.max(0,ADMIN_ROLES.indexOf(role))}
function selfUser(u){const rank=roleRank(effectiveRole(u));const modeOn=adminModeOn(u);return {id:u.id,username:u.username,display_name:botName138(u.display_name,u.username,u.is_test_bot), /* 138/9261 genau 1x 🤖 */email:u.email,city:safeCity(u.city),email_verified:!!(u.email_verified_at&&!['','0','false','null','no','off'].includes(String(u.email_verified_at).trim().toLowerCase())) /* 146/10006 echt aus DB, kein Fake-Haken; Haupt-Admin unverifiziert bleibt ehrlich false */,...(isMainAdmin(u)?{admin_mode:modeOn}:{}),is_test_bot:strictBot104(u.is_test_bot),friend_invite_dismissed:flagTrue(u.friend_invite_dismissed),capabilities:{moderation:rank>=1&&(rank<2||modeOn),admin_panel:rank>=2&&modeOn}}} // 89: nur eigenes Konto, kein Badge fuer andere
// Stadt-Sichtbarkeit (Runde 16): Opt-in ist nur der ausdruecklich gespeicherte
// Wert 1 (bzw. echtes true). NULL/fehlend/0/2/'1' heisst privat (Default AUS).
// selfUser geht nur an den Inhaber selbst (me/Login/Social-Complete)
// und enthaelt keine Rang-Flags, nur Capabilities fuer die UI. Rang
// erscheint nie in
// Profil/Feed/Dating/Chat anderer Nutzer und es gibt kein Admin-Badge;
// Fremde bekommen die Stadt nur ueber Feed/Dating/Nearby mit show_city=1.
const isOptIn=strictFlag122; // 122/7689 wie app/chatrooms
// Konfiguration (Runde 21, P1-4/P1-6): Secret-/Config-Werte werden
// getrimmt verwendet (ein Wert mit Leerzeichen aktiviert nichts halb).
// APP_ORIGIN ist die kanonische HTTPS-Origin der App; Social Login ist
// nur mit gesetzter APP_ORIGIN + E-Mail-Versand + Anbieter-Secrets aktiv,
// Redirect-URI und E-Mail-Links kommen dann nur aus dieser Origin,
// nie aus dem Request-Host (keine Token-Links auf Preview-Domains).
function envValue(env,name){const v=env?env[name]:null;return typeof v==='string'&&v.trim()?v.trim():null}
function emailConfigured(env){return !!((envValue(env,'RESEND_API_KEY')||envValue(env,'BREVO_API_KEY'))&&envValue(env,'EMAIL_FROM'))}
function canonicalAppOrigin(env){
  const raw=envValue(env,'APP_ORIGIN');if(!raw)return null;
  try{
    const u=new URL(raw);
    if(u.protocol!=='https:'||u.username||u.password||u.search||u.hash)return null;
    if(u.pathname!=='/'&&u.pathname!=='')return null;
    return u.origin;
  }catch(e){return null}
}
function emailLinkOrigin(env,url){return canonicalAppOrigin(env)||url.origin}

// --- Dating / Match / Chat (Runde 6, Session-Basis) ---
// Regeln: Actor immer aus der Session; Chat nur nach gegenseitigem Match;
// nur E-Mail-verifizierte ab 18; Dating nur mit Opt-in; Standort nur grob
// (0,05-Grad-Raster, ca. 5 km), exakte Koordinaten werden nie ausgegeben;
// Blockieren/Melden/Rate-Limits serverseitig; Shop bleibt deaktiviert.
let datingProfileColumns=new Set();
async function ensureDatingTables(env){return legacyEnsureOnce(env,'dating',async()=>{
  const creates=[
    'CREATE TABLE IF NOT EXISTS profiles (user_id INTEGER PRIMARY KEY REFERENCES users(id) ON DELETE CASCADE,looking_for TEXT,interests TEXT,is_visible INTEGER NOT NULL DEFAULT 0)',
    'CREATE TABLE IF NOT EXISTS swipes (from_user_id INTEGER NOT NULL REFERENCES users(id) ON DELETE CASCADE,to_user_id INTEGER NOT NULL REFERENCES users(id) ON DELETE CASCADE,liked INTEGER NOT NULL,created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP,PRIMARY KEY (from_user_id,to_user_id))',
    'CREATE TABLE IF NOT EXISTS matches (id INTEGER PRIMARY KEY AUTOINCREMENT,user_a_id INTEGER NOT NULL REFERENCES users(id) ON DELETE CASCADE,user_b_id INTEGER NOT NULL REFERENCES users(id) ON DELETE CASCADE,created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP,UNIQUE (user_a_id,user_b_id))',
    'CREATE TABLE IF NOT EXISTS messages (id INTEGER PRIMARY KEY AUTOINCREMENT,match_id INTEGER REFERENCES matches(id) ON DELETE CASCADE,sender_id INTEGER NOT NULL REFERENCES users(id) ON DELETE CASCADE,receiver_id INTEGER NOT NULL REFERENCES users(id) ON DELETE CASCADE,body TEXT NOT NULL,read_at TEXT,created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP)',
    `CREATE TABLE IF NOT EXISTS blocks (blocker_id INTEGER NOT NULL REFERENCES users(id) ON DELETE CASCADE,blocked_id INTEGER NOT NULL REFERENCES users(id) ON DELETE CASCADE,created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP,PRIMARY KEY (blocker_id,blocked_id),CHECK (blocker_id<>blocked_id))`,
    `CREATE TABLE IF NOT EXISTS reports (id INTEGER PRIMARY KEY AUTOINCREMENT,reporter_id INTEGER NOT NULL REFERENCES users(id) ON DELETE CASCADE,reported_id INTEGER NOT NULL REFERENCES users(id) ON DELETE CASCADE,context TEXT NOT NULL,reason TEXT NOT NULL,details TEXT,message_id INTEGER REFERENCES messages(id) ON DELETE SET NULL,status TEXT NOT NULL DEFAULT 'open',created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP,resolved_at TEXT,resolved_by INTEGER)`,
    `CREATE TABLE IF NOT EXISTS profile_media (user_id INTEGER NOT NULL REFERENCES users(id) ON DELETE CASCADE,kind TEXT NOT NULL CHECK(kind IN ('avatar','banner')),mime TEXT NOT NULL CHECK(mime IN ('image/jpeg','image/png','image/webp','image/gif')),data_base64 TEXT NOT NULL,byte_size INTEGER NOT NULL CHECK(byte_size BETWEEN 16 AND 614400),width INTEGER NOT NULL CHECK(width BETWEEN 1 AND 4096),height INTEGER NOT NULL CHECK(height BETWEEN 1 AND 4096),etag TEXT NOT NULL,updated_at TEXT NOT NULL DEFAULT (datetime('now')),PRIMARY KEY(user_id,kind))`, /*145/9928*/
    'CREATE TABLE IF NOT EXISTS rate_limit_counters (user_id INTEGER NOT NULL REFERENCES users(id) ON DELETE CASCADE,action TEXT NOT NULL,window_start TEXT NOT NULL,count INTEGER NOT NULL DEFAULT 0,PRIMARY KEY (user_id,action,window_start))',
    `CREATE TABLE IF NOT EXISTS dating_preferences (user_id INTEGER PRIMARY KEY REFERENCES users(id) ON DELETE CASCADE,looking_for_gender TEXT NOT NULL DEFAULT 'all',age_min INTEGER NOT NULL DEFAULT 18,age_max INTEGER NOT NULL DEFAULT 120,max_distance_km INTEGER NOT NULL DEFAULT 50,goal TEXT,interests TEXT,smoking TEXT,alcohol TEXT,children TEXT,updated_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP)`,
    // 146 Zusatz: Speed-Dating-Events echt in D1, nur echte
    // Termine/Teilnehmer, leer ehrlich, 18+ ueber Dating-Gate.
    `CREATE TABLE IF NOT EXISTS dating_events (id INTEGER PRIMARY KEY AUTOINCREMENT,host_id INTEGER NOT NULL REFERENCES users(id) ON DELETE CASCADE,title TEXT NOT NULL,city TEXT,starts_at TEXT NOT NULL,capacity INTEGER NOT NULL DEFAULT 20 CHECK(capacity BETWEEN 2 AND 50),created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP)`,
    `CREATE TABLE IF NOT EXISTS dating_event_participants (event_id INTEGER NOT NULL REFERENCES dating_events(id) ON DELETE CASCADE,user_id INTEGER NOT NULL REFERENCES users(id) ON DELETE CASCADE,joined_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP,PRIMARY KEY(event_id,user_id))`,
    // 147/10121: Daily-Wahl echt persistiert (1 Profil/Berliner
    // Tag). Deterministik allein wechselte die Wahl, sobald
    // jemand neu kam/pausierte (Pool-Laenge im Modulo).
    `CREATE TABLE IF NOT EXISTS dating_daily_picks147 (user_id INTEGER NOT NULL REFERENCES users(id) ON DELETE CASCADE,pick_date TEXT NOT NULL,to_user_id INTEGER NOT NULL REFERENCES users(id) ON DELETE CASCADE,created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP,PRIMARY KEY(user_id,pick_date),CHECK(user_id<>to_user_id))`
  ];
  const wanted={
    profiles:[['gender','TEXT'],['dating_visible','INTEGER NOT NULL DEFAULT 0'],['dating_suspended','INTEGER NOT NULL DEFAULT 0'],['account_visibility',"TEXT NOT NULL DEFAULT 'public' CHECK(account_visibility IN ('public','followers','private'))"],['show_city','INTEGER NOT NULL DEFAULT 0 CHECK(show_city IN (0,1))'],['show_distance','INTEGER NOT NULL DEFAULT 0 CHECK(show_distance IN (0,1))'],['coarse_lat','REAL'],['coarse_lon','REAL'],['last_active_at','TEXT'],['location_updated_at','TEXT'],['dating_profile_created_at','TEXT'],['dating_bio','TEXT'],['dating_photos','TEXT']],
    swipes:[['super_like','INTEGER NOT NULL DEFAULT 0'],['updated_at','TEXT']],
    matches:[['unmatched_at','TEXT'],['unmatched_by','INTEGER']],
    messages:[['client_msg_id','TEXT'],['bubble_design','TEXT']],
    profile_media:[['user_id','INTEGER'],['kind','TEXT'],['etag','TEXT']] /*145/9928 Alt-Tabelle*/
  };
  const indexes=[
    'CREATE INDEX IF NOT EXISTS idx_profiles_dating ON profiles(dating_profile_created_at,dating_visible,dating_suspended)',
    'CREATE INDEX IF NOT EXISTS idx_swipes_to ON swipes(to_user_id,liked)',
    'CREATE INDEX IF NOT EXISTS idx_swipes_from_updated130 ON swipes(from_user_id,updated_at,to_user_id)', /*130/8412*/
    'CREATE INDEX IF NOT EXISTS idx_messages_match ON messages(match_id,id)',
    'CREATE INDEX IF NOT EXISTS idx_reports_status ON reports(status,created_at)',
    'CREATE INDEX IF NOT EXISTS idx_reports_pair_status ON reports(reporter_id,reported_id,status)',
    'CREATE INDEX IF NOT EXISTS idx_reports_reported_reason ON reports(reported_id,reason,status,created_at)',
    'CREATE UNIQUE INDEX IF NOT EXISTS idx_msg_client ON messages(sender_id,client_msg_id) WHERE client_msg_id IS NOT NULL',
    'CREATE INDEX IF NOT EXISTS idx_dating_events_starts ON dating_events(starts_at,id)',
    'CREATE INDEX IF NOT EXISTS idx_dating_event_part_user ON dating_event_participants(user_id,event_id)',
    'CREATE INDEX IF NOT EXISTS idx_dating_daily_picks147_to ON dating_daily_picks147(to_user_id,pick_date)'
  ];
  // 99: gesund = 1 Probe, Heilung gebatcht statt ~26 Calls.
  const tables=['profiles','swipes','matches','messages','blocks','reports','rate_limit_counters','dating_preferences','profile_media','dating_events','dating_event_participants','dating_daily_picks147']; /*147/10121 Events+Daily in Probe (fehlten: gesund-Return ohne Heilung)*/ 
  const wantCols=Object.entries(wanted).flatMap(([t,cols])=>cols.map(([c,ty])=>[t,c,ty]));
  const idxNames=['idx_profiles_dating','idx_swipes_to','idx_swipes_from_updated130','idx_messages_match','idx_reports_status','idx_reports_pair_status','idx_reports_reported_reason','idx_msg_client','idx_dating_events_starts','idx_dating_event_part_user','idx_dating_daily_picks147_to'];
  let st=await legacyProbe(env,tables,wantCols,idxNames);
  datingProfileColumns=new Set([...st.have].filter(k=>k.startsWith('c:profiles.')).map(k=>k.slice(11)));
  if(!st.tablesMissing.length&&!st.colsMissing.length&&!st.indexMissing.length)return;
  await legacyBatch(env,creates);
  st=await legacyProbe(env,tables,wantCols,idxNames);
  await legacyBatch(env,st.colsMissing.map(([t,c,ty])=>`ALTER TABLE ${t} ADD COLUMN ${c} ${ty}`));
  await legacyBatch(env,indexes);
  datingProfileColumns=new Set([...wantCols.filter(([t])=>t==='profiles').map(([,c])=>c),
    ...[...st.have].filter(k=>k.startsWith('c:profiles.')).map(k=>k.slice(11))]);
})}
// --- Geburtstag / Alter 18-120 (Runde 11) ---
// Stichtag ist immer das Kalenderdatum in Europe/Berlin (CET/CEST), nie UTC
// und nie die Geraete-Zeitzone. 18 gilt ab 00:00 Berlin am 18. Geburtstag,
// 120 bis einschliesslich zum Tag vor dem 121. Geburtstag. Wer am 29.02.
// geboren ist, wird in Nicht-Schaltjahren am 01.03. ein Jahr aelter
// (28.02. noch nicht) - Server, Frontend und SQL-Fenster unten sind darin
// bewusst identisch.
function isLeapYear(year){return year%4===0&&(year%100!==0||year%400===0)}
function daysInMonth(year,month){
  return [31,isLeapYear(year)?29:28,31,30,31,30,31,31,30,31,30,31][month-1]||0;
}
function parseBirthdate(bd){
  // Strikt YYYY-MM-DD als String, echtes Kalenderdatum. Reine Integer-
  // Pruefung statt Date.UTC: kein Rollover (2000-02-30), keine Leerzeichen/
  // Suffixe, und Jahre 0000-0099 werden nicht als 19xx fehlgedeutet.
  if(typeof bd!=='string')return null;
  const m=/^(\d{4})-(\d{2})-(\d{2})$/.exec(bd);if(!m)return null;
  const year=+m[1],month=+m[2],day=+m[3];
  if(month<1||month>12||day<1||day>daysInMonth(year,month))return null;
  return {year,month,day,value:bd};
}
function berlinToday(now=new Date()){
  const parts={};
  new Intl.DateTimeFormat('de-DE',{timeZone:'Europe/Berlin',year:'numeric',month:'2-digit',day:'2-digit'})
    .formatToParts(now).forEach(p=>{if(p.type!=='literal')parts[p.type]=+p.value});
  return parts;
}
function rawAgeFromBirthdate(bd,now=new Date()){
  // Ungekapptes Alter (negativ bei Zukunft, >120 moeglich), null nur bei
  // ungueltigem Format/Kalenderdatum. Fuer Fehler-Klassifikation.
  const birth=parseBirthdate(bd);if(!birth)return null;
  const today=berlinToday(now);
  let age=today.year-birth.year;
  if(today.month<birth.month||(today.month===birth.month&&today.day<birth.day))age--;
  return age;
}
function ageFromBirthdate(bd,now=new Date()){
  const age=rawAgeFromBirthdate(bd,now);
  return age!==null&&age>=0&&age<=120?age:null;
}
function validateRegistrationBirthdate(bd,now=new Date()){
  const birth=parseBirthdate(bd);
  if(!birth)return {ok:false,status:400,code:'birthdate_invalid',error:'Bitte einen gültigen Geburtstag eingeben'};
  const age=rawAgeFromBirthdate(bd,now);
  // Strikt formatierte Daten lassen sich als String chronologisch vergleichen.
  if(bd>formatYmd(berlinToday(now)))
    return {ok:false,status:403,code:'birthdate_future',error:'Flivanto ist nur für Personen von 18 bis 120 Jahren'};
  if(age<18)return {ok:false,status:403,code:'under_18',error:'Flivanto ist nur für Personen von 18 bis 120 Jahren'};
  if(age>120)return {ok:false,status:403,code:'over_120',error:'Flivanto ist nur für Personen von 18 bis 120 Jahren'};
  return {ok:true,age,birthdate:birth.value};
}
async function requireAdult(request,env,opts={}){
  const auth=await requireUser(request,env,opts);if(auth.error)return auth;
  const age=ageFromBirthdate(auth.user.birthdate);
  if(age===null||age<18){
    // Altbestand (Runde 20): fehlendes/ungueltiges Geburtsdatum oder Alter
    // ausserhalb 18-120 (Europe/Berlin, ageFromBirthdate kappt >120 und
    // Zukunft auf null) bekommt keine gueltige Session. Die aktuelle
    // Session wird widerrufen und das Cookie geloescht, statt bis zu
    // 30 Tage als Zombie weiterzuleben; andere Sessions desselben Kontos
    // fallen bei ihrem ersten requireAdult-Aufruf genauso. Abmelden
    // (logout/logout-all) bleibt bewusst ohne Alterscheck moeglich.
    try{
      const token=sessionToken(request);
      if(token)await env.DB.prepare('DELETE FROM sessions WHERE token_hash=?').bind(await sha256(token)).run();
    }catch(e){/* Ablehnung bleibt fail-closed, auch wenn das Loeschen scheitert */}
    return {error:json({ok:false,code:'age_not_eligible',error:'Flivanto ist nur für Personen von 18 bis 120 Jahren. Mit diesem Konto ist keine Anmeldung möglich.'},403,{'set-cookie':sessionClearCookie(new URL(request.url))})};
  }
  return auth;
}
function formatYmd({year,month,day}){
  return String(year).padStart(4,'0')+'-'+String(month).padStart(2,'0')+'-'+String(day).padStart(2,'0');
}
function shiftYearsClamped(ymd,years){
  // 29.02. -> 28.02., wenn das Zieljahr kein Schaltjahr ist. Das ist fuer
  // die 18er-Grenze korrekt: geboren 2010-02-28 ist am 2028-02-29 schon 18,
  // geboren 2010-03-01 noch 17.
  const year=ymd.year+years;
  return {year,month:ymd.month,day:Math.min(ymd.day,daysInMonth(year,ymd.month))};
}
function addDaysYmd(ymd,days){
  const d=new Date(0);d.setUTCHours(0,0,0,0);
  d.setUTCFullYear(ymd.year,ymd.month-1,ymd.day);
  d.setUTCDate(d.getUTCDate()+days);
  return {year:d.getUTCFullYear(),month:d.getUTCMonth()+1,day:d.getUTCDate()};
}
function birthdateRangeBerlin(now=new Date()){
  // Erlaubtes Geburtsdatums-Fenster fuer Alter 18-120 am Berliner Stichtag:
  // latest = heute-18 Jahre, earliest = heute-121 Jahre + 1 Tag
  // (Bsp. heute 2026-12-30: 1905-12-31 ist 120, 1905-12-30 ist schon 121).
  const today=berlinToday(now);
  return {
    today:formatYmd(today),
    earliest:formatYmd(addDaysYmd(shiftYearsClamped(today,-121),1)),
    latest:formatYmd(shiftYearsClamped(today,-18))
  };
}
function birthdateWindowForAge(ageMin,ageMax,now=new Date()){
  const today=berlinToday(now);
  return {
    earliest:formatYmd(addDaysYmd(shiftYearsClamped(today,-(ageMax+1)),1)),
    latest:formatYmd(shiftYearsClamped(today,-ageMin))
  };
}
function eligibleTarget(alias='u',now=new Date()){
  // SQL-Gate fuer Zielpersonen (Feed/Dating/Swipe/Match/Nearby/Inbox/Chat/
  // Kommentare): nur echte, E-Mail-verifizierte, nicht gesperrte Nutzer mit
  // Alter 18-120 nach Europe/Berlin. Das Fenster wird hier aus dem Berliner
  // Datum berechnet, weil SQLite date('now') UTC ist und keine Zeitzonen
  // kennt; interpoliert werden nur selbst erzeugte, regex-gepruefte
  // Kalenderdaten (kein User-Input), der Alias ist eine feste Whitelist.
  // date(x)=x ist der SQLite-Kalender-Check: Rollover-/Junk-/Leerzeichen-
  // Werte aus Altbestand (2000-02-30, 1999-99-99, ' 1990-01-01', NULL)
  // fallen heraus, BETWEEN auf strikt formatierten Daten ist chronologisch.
  if(!['u','users','lu','fu','cu'].includes(alias))throw new Error('eligibleTarget: unbekannter Alias');
  const {earliest,latest}=birthdateRangeBerlin(now);
  if(!/^\d{4}-\d{2}-\d{2}$/.test(earliest)||!/^\d{4}-\d{2}-\d{2}$/.test(latest))
    throw new Error('eligibleTarget: ungueltiges Datumsfenster');
  // Snapshot 51+76: Haupt-Admin nie gesperrt/unsichtbar, Ausnahme
  // nur namensgebunden (fremdes Flag allein zaehlt nicht).
  const mainAdmin=`(lower(trim(${alias}.username))='mrflammenfurz' AND (${flagSql(alias,'is_main_admin')} OR ${flagSql(alias,'is_admin')} OR lower(trim(COALESCE(${alias}.role,''))) IN ('admin','superadmin')))`; // Snapshot 95: Flags/Rolle Alt-Text
  return `${alias}.email_verified_at IS NOT NULL
  AND trim(CAST(${alias}.email_verified_at AS TEXT)) NOT IN ('','0','false','FALSE','null','NULL')
  AND (NOT (${bannedSql(alias)}) OR ${mainAdmin}) /* Snapshot 93: is_banned='false' ist frei, unbekannt fail-closed */
  AND (${alias}.suspended_until IS NULL
    OR lower(trim(CAST(${alias}.suspended_until AS TEXT))) IN ('','0','false','null')
    OR (julianday(${alias}.suspended_until) IS NOT NULL
      AND julianday(${alias}.suspended_until)<=julianday('now'))
    OR ${mainAdmin}) /* 80: Zeitzonen-Offset ehrlich wie chatrooms */
  AND (${alias}.deactivated_at IS NULL OR ${alias}.deactivated_at='')
  AND ${alias}.birthdate IS NOT NULL AND date(${alias}.birthdate)=${alias}.birthdate
  AND ${alias}.birthdate BETWEEN '${earliest}' AND '${latest}'`;
}
async function myDatingProfile(env,meId){
  await env.DB.prepare('INSERT OR IGNORE INTO profiles (user_id,show_city,show_distance) VALUES (?,0,0)').bind(meId).run();
  return env.DB.prepare('SELECT p.*,u.city AS own_city FROM profiles p JOIN users u ON u.id=p.user_id WHERE p.user_id=?').bind(meId).first();
}
function hasDatingProfile(p){const v=p&&p.dating_profile_created_at;return typeof v==='string'&&/^\d{4}-\d{2}-\d{2}([ T]\d{2}:\d{2}(:\d{2})?)?$/.test(v.trim())&&v.trim()>='2000-01-01'&&!Number.isNaN(Date.parse(v.trim().replace(' ','T')))} // 110/6443 Junk/'false' ist kein selbst erstelltes Profil
// Snapshot 43 (KI2): users.city (automatisch ermittelt, in myDatingProfile
// als own_city) muss echt gefuellt sein - leer/NULL/nur Leerzeichen heisst
// keine Stadt, also kein Dating, auch wenn show_city=1 und grobe
// Koordinaten aus Altbestand vorhanden sind.
function hasDatingCity(p){return !!(p&&typeof p.own_city==='string'&&p.own_city.trim())}
const validCoarse116=(lat,lon)=>typeof lat==='number'&&typeof lon==='number'&&Number.isFinite(lat)&&Number.isFinite(lon)&&lat>=-90&&lat<=90&&lon>=-180&&lon<=180
 &&Math.abs(lat*20-Math.round(lat*20))<0.001&&Math.abs(lon*20-Math.round(lon*20))<0.001; // 116 Junk kein Standort; 120/7430: nur 0,05-Raster ist grob (wie app/chatrooms) - exakte Alt-Koordinaten in coarse_* gelten nicht mehr als Dating-Standort, neu setzen rundet ehrlich
function hasDatingLocation(p){return !!(p&&isOptIn(p.show_city)&&hasDatingCity(p)&&validCoarse116(p.coarse_lat,p.coarse_lon))}
function datingLocationRequiredError(){return json({ok:false,code:'dating_location_required',error:'Für Dating musst du Standort/Stadt aktivieren. Ohne aktivierte Stadt und groben Standort steht Dating nicht zur Verfügung.'},403)}
function datingProfileRequiredError(){return json({ok:false,code:'dating_profile_required',error:'Dating steht erst zur Verfügung, wenn du dein Dating-Profil selbst erstellt hast.'},403)}
function parseDatingPhotos(v){try{const a=JSON.parse(v||'[]');return Array.isArray(a)?a.filter(x=>isSafeMediaPath(x)).slice(0,6):[]}catch(e){return[]}}
async function requireDatingOptIn(request,env){
  const auth=await requireAdult(request,env);if(auth.error)return auth;
  // Snapshot 106 (6085): Bot als Actor nicht im Dating - vorher
  // nur als Ziel gefiltert, der Bot selbst konnte Discover/Swipe/
  // Likes/Inbox nutzen und echte Nutzer liken.
  if(isBotIdentity153(auth.user)) /*153/11943 auch ohne Flag*/
    return {error:json({ok:false,code:'test_bot_not_dating',error:'Test-Bots nehmen nicht am Dating teil.'},403)};
  await ensureDatingTables(env);
  const profile=await myDatingProfile(env,auth.user.id);
  if(!hasDatingProfile(profile))return {error:datingProfileRequiredError()};
  if(profile.account_visibility==='private')
    return {error:json({ok:false,code:'dating_private_account',error:'Mit einem privaten Konto ist Dating nicht nutzbar.'},403)};
  if(strictFlag122(profile.dating_suspended))
    return {error:json({ok:false,error:'Dein Dating ist gerade pausiert.',code:'dating_suspended'},403)};
  // users.city nicht leer (Snapshot 43): ohne echte Stadt kein Dating,
  // selbst mit show_city-Opt-in und grobem Standort.
  if(!hasDatingCity(profile))return {error:datingLocationRequiredError()};
  if(!hasDatingLocation(profile))return {error:datingLocationRequiredError()};
  if(!strictFlag122(profile.dating_visible))
    return {error:json({ok:false,error:'Aktiviere zuerst Dating in deinem Dating-Profil',code:'dating_not_active'},403)};
  return {user:auth.user,profile};
}
// Snapshot 43 (KI2): Dating-Bio serverseitig moderieren, gleiche Regeln/
// Verwarnungen wie moderation/check-text mit context='dating' (Client-
// Pruefung allein ist umgehbar). Rueckgabe null = erlaubt, sonst fertige
// 403-Antwort im selben Format wie check-text ({error,code,moderation}).
// Haupt-Admin: Inhalt blockiert, nie Verwarnung/Strike (moderation.js).
async function moderateDatingBio(env,user,bio,label='Die Dating-Bio'){
  await ensureModeration(env);
  const r=await moderate(env,user,bio,'dating');
  if(r.allowed)return null;
  const cat=r.cls&&r.cls.category==='extremismus'?'rechtsextreme Inhalte'
    :r.cls&&r.cls.category==='csam'?'schwer verbotene Inhalte':'pornografische Inhalte';
  let code='blocked',error=`🚫 Blockiert: ${cat} sind in Flivanto verboten. ${label} wurde nicht gespeichert.`;
  if(r.main_admin)error=`🚫 Blockiert: ${cat} sind in Flivanto verboten. ${label} wurde nicht gespeichert. (Haupt-Admin: keine Verwarnung, keine Sperre.)`;
  else if(r.test_bot)error=`🚫 Blockiert: ${cat} sind in Flivanto verboten. ${label} wurde nicht gespeichert. (Test-Bot: keine Verwarnung, kein Strike.)`; // Snapshot 104 ehrlich
  else if(r.permanent){code='permanent_ban';error=`🚫 Konto dauerhaft gesperrt: ${cat} sind in Flivanto verboten. Einspruch ist in der App möglich.`}
  else if(r.strike){code='strike';error=`🚫 Strike ${r.strike}: Konto gesperrt${r.days?` für ${r.days} Tag${r.days>1?'e':''}`:' dauerhaft'}${r.until?` (bis ${new Date(r.until).toLocaleString('de-DE')})`:''} – ${r.threshold||3} Verwarnungen wegen ${cat}. Einspruch ist in der App möglich.`} // Snapshot 97: echte Schwelle
  else if(r.warned){code='warning';const th97=r.threshold||3,left97=r.warnings_left??Math.max(th97-(r.warnings||0),0);error=r.deduped
    ?`⚠️ Blockiert: ${cat} sind in Flivanto verboten. ${label} wurde nicht gespeichert. Deine Verwarnung ${r.warnings}/${th97} gilt weiter – noch ${left97} Verwarnung${left97===1?'':'en'} bis zur Sperre (1 Tag, dann 7, dann 30, dann dauerhaft).`
    :`⚠️ Verwarnung ${r.warnings}/${th97}: ${cat} sind in Flivanto verboten. ${label} wurde nicht gespeichert. Noch ${left97} Verwarnung${left97===1?'':'en'} bis zur Sperre (1 Tag, dann 7, dann 30, dann dauerhaft).`}
  return json({ok:false,error,code,moderation:r},403);
}
function cleanText(v,max){
  if(typeof v!=='string')return '';
  return v.replace(/[\u0000-\u0008\u000B-\u001F\u007F]/g,'').trim().slice(0,max);
}
// Normalisierung (Runde 13): E-Mail/Benutzername werden getrimmt und
// kleingeschrieben gespeichert und verglichen (lower(...) auch fuer
// Altbestand), damit Max@Mail.de und max@mail.de dasselbe Konto
// sind. Anzeigename: Steuerzeichen raus, Leerzeichen zusammengefasst.
function normalizeEmail(v){return typeof v==='string'?v.trim().toLowerCase():''}
function normalizeUsername(v){return typeof v==='string'?v.trim().toLowerCase():''}
function normalizeDisplayName(v){return cleanText(v,50).replace(/\s+/g,' ')}
// Snapshot 66 (KI8, 2077): wie app.js - keine leeren Domain-/Local-
// Teile ('a@b..de'), keine Trenner am Rand/doppelt im Benutzernamen.
function isValidEmail(email){return email.length>=3&&email.length<=254&&/^[a-z0-9!#$%&'*+/=?^_`{|}~-]+(?:\.[a-z0-9!#$%&'*+/=?^_`{|}~-]+)*@[a-z0-9](?:[a-z0-9-]*[a-z0-9])?(?:\.[a-z0-9](?:[a-z0-9-]*[a-z0-9])?)*\.[a-z]{2,}$/.test(email)}
function isValidUsername(username){return username.length>=3&&username.length<=30&&/^[\p{L}\p{N}](?:[\p{L}\p{N}._-]*[\p{L}\p{N}])?$/u.test(username)&&!/[._-]{2}/.test(username)}
// Snapshot 58 (KI8, 1274): reservierte Namen wie app.js (Imitations-
// Schutz), gilt fuer Legacy-Register und Social-Neuanlage.
// Snapshot 66 (KI8, 2071): normalisiert wie app.js - 'admin.',
// 'a.d.m.i.n', 'support1', 'flivanto-support' und Anzeigenamen
// 'MrFlammenfurz'/'Flivanto Support' sind ebenfalls Imitation.
const RESERVED_USERNAMES=new Set(['admin','administrator','flivanto','support','system','moderator','superadmin','mrflammenfurz']);
const IDENTITY_LOOKALIKES={'\u0430':'a','\u0435':'e','\u043e':'o','\u0440':'p','\u0441':'c','\u0445':'x','\u0443':'y','\u0456':'i','\u0458':'j','\u0455':'s','\u04bb':'h','\u03b1':'a','\u03b5':'e','\u03bf':'o','\u03c1':'p','\u03c4':'t','\u03bd':'v','\u03ba':'k','\u03c7':'x','\u03b9':'i'};
const identityNorm=v=>String(v??'').normalize('NFKC').toLowerCase()
 .replace(/[\u0430\u0435\u043e\u0440\u0441\u0445\u0443\u0456\u0458\u0455\u04bb\u03b1\u03b5\u03bf\u03c1\u03c4\u03bd\u03ba\u03c7\u03b9]/g,c=>IDENTITY_LOOKALIKES[c]||c)
 .replace(/[^a-z0-9]/g,'');
const RESERVED_IDENTITY_NAMES=new Set([...RESERVED_USERNAMES,'flivantosupport','flivantoteam','flivantoofficial','flivantoadmin','flivantomoderator','officialflivanto','teamflivanto','supportflivanto','adminteam','supportteam','moderationsteam','flivantomoderation']);
function isImpersonatingName(name,username){const n=identityNorm(name);if(!n)return false;
 if(n===MAIN_ADMIN_USERNAME&&String(username||'').toLowerCase()===MAIN_ADMIN_USERNAME)return false;
 // Snapshot 104 (5886/5887): Test-Bot-Name nur beim eigenen Bot-
 // Username (Anzeige '🤖 Test-Bot 1' bei TestBot1 bleibt), sonst
 // reserviert - Registrierung/Social/Profil/Altbestand-Anzeige.
 if(/^testbot\d+$/.test(n)&&identityNorm(username)===n)return false;
 return RESERVED_IDENTITY_NAMES.has(n)||/^(admin|support|moderator|superadmin|administrator|system|flivanto|mrflammenfurz)\d+$/.test(n)||/^(testbot|flivantotestbot)\d*$/.test(n)}
const isReservedUsername=u=>isImpersonatingName(u);

// --- Profil bearbeiten (Runde 15) ---
// Nur eigenes Profil, Identitaet ausschliesslich aus der Session
// (requireAdult: eingeloggt, E-Mail-verifiziert, nicht gesperrt, 18-120
// nach Europe/Berlin). Strikte Allowlist: Stadt (automatisch ermittelt),
// Geburtstag, Benutzername, E-Mail, Rang und alle Fremdfelder werden mit
// 400 abgelehnt statt ignoriert, damit nichts mitgeschmuggelt werden kann.
// Texte werden als reiner Text gespeichert (Steuer-/Bidi-Zeichen raus bzw.
// abgelehnt) und im Frontend nur per textContent/.value ausgegeben (XSS).
// Profilbild: kein Upload (kein Media-Speicher), keine fremden URLs
// (Tracking) - nur eigener /api/media/-Pfad oder dieselbe Adresse als
// https-URL (wird auf den Pfad normalisiert), leer = kein Bild.
const PROFILE_EDITABLE=new Set(['display_name','bio','interests','gender','dating_visible','show_city','show_distance','avatar_url','friend_invite_dismissed']); // 130/8468
const codePoints=s=>[...s].length;
// Bidi-/Unsichtbar-Zeichen gegen Namens-Spoofing; U+200D (ZWJ, Emoji) bleibt erlaubt.
const BIDI_OR_INVISIBLE=/[\u200B\u200C\u200E\u200F\u202A-\u202E\u2066-\u2069\uFEFF]/;
function isSafeMediaPath(v){
  return typeof v==='string'&&v.length>=12&&v.length<=300
    &&/^\/api\/media\/[A-Za-z0-9][A-Za-z0-9._/-]*$/.test(v)
    &&!v.includes('//')&&!v.split('/').includes('..')&&!v.endsWith('/');
}
/*149/10316 Profilbild ueberall: profile_media ist Wahrheit,
  users.avatar_url-Kopie kann leer/veraltet sein. Endpunkte
  ohne ETag-Join lieferten avatar_url:null und das Frontend
  blockierte dann ehrlich den Username-Fallback (Initialen
  trotz Bild in Suche/Profil-Sheet/Freunde/Events).*/
const avatarUrl149=(etag,username,stored)=>etag&&/^[0-9a-f]{8,64}$/.test(etag)&&/^[A-Za-z0-9._-]+$/.test(username||'')?`/api/profile/avatar/${username}?v=${etag}`:safeStoredAvatarUrl(stored,username);
async function profileMediaReady149(env){
  try{await legacyEnsureOnce(env,'profile-media149',async()=>{
    const st=await legacyProbe(env,['profile_media'],[['profile_media','etag','TEXT']]);
    if(st.tablesMissing.includes('profile_media'))
      await env.DB.prepare(`CREATE TABLE IF NOT EXISTS profile_media (user_id INTEGER NOT NULL REFERENCES users(id) ON DELETE CASCADE,kind TEXT NOT NULL CHECK(kind IN ('avatar','banner')),mime TEXT NOT NULL CHECK(mime IN ('image/jpeg','image/png','image/webp','image/gif')),data_base64 TEXT NOT NULL,byte_size INTEGER NOT NULL CHECK(byte_size BETWEEN 16 AND 614400),width INTEGER NOT NULL CHECK(width BETWEEN 1 AND 4096),height INTEGER NOT NULL CHECK(height BETWEEN 1 AND 4096),etag TEXT NOT NULL,updated_at TEXT NOT NULL DEFAULT (datetime('now')),PRIMARY KEY(user_id,kind))`).run();
    else if(st.colsMissing.length)return false; /* Alt-Tabelle ohne etag: kein Join, ehrlich Fallback */
  });return true}catch(e){return false}
}
/*149/10317 Lupe/Suche echt: Umlaute falten (SQLite lower()
  kennt nur ASCII: 'MÜLLER' fand 'Müller' nie, 'mueller' auch
  nicht). JS + SQL falten identisch ae/oe/ue/ss + Akzente.*/
const foldSearch149=s=>String(s||'').toLowerCase()
  .replace(/ä/g,'ae').replace(/ö/g,'oe').replace(/ü/g,'ue')
  .replace(/ß/g,'ss').normalize('NFD').replace(/[\u0300-\u036f]/g,'');
const foldSql149=col=>`replace(replace(replace(replace(replace(replace(replace(replace(lower(COALESCE(${col},'')),'Ä','ae'),'Ö','oe'),'Ü','ue'),'ä','ae'),'ö','oe'),'ü','ue'),'ß','ss'),'é','e')`;
function safeStoredAvatarUrl(v,username){
  if(isSafeMediaPath(v))return v;
  // Eigener Profilbild-/Banner-Pfad aus app.js (Snapshot 53), strikt
  // Username + optionaler Hex-ETag, keine fremden URLs/Query-Tricks.
  // Snapshot 65 (KI8, 1972): Pfad nur mit eigenem Namen (Imitation).
  const m=typeof v==='string'&&/^\/api\/profile\/(?:avatar|banner)\/([A-Za-z0-9._-]+)(?:\?v=[0-9a-f]{8,64})?$/.exec(v);
  return m&&(!username||m[1]===username)?v:null;
}
// Snapshot 65 (KI8, 1971/1973): wie app.js - keine privaten/internen
// Link-Ziele und kein roher Altbestand-Name/Bio in Fremdansichten.
function isPrivateV4(a,b){
  return a===0||a===10||a===127||a>=224||(a===100&&b>=64&&b<=127)||(a===169&&b===254)
    ||(a===172&&b>=16&&b<=31)||(a===192&&(b===168||b===0||b===88))
    ||(a===198&&(b===18||b===19||b===51))||(a===203&&b===0);
}
function isPublicLinkHostname(hostname){
  // Snapshot 73 (KI8, 2775): identisch zu app.js - .arpa/local.gd/
  // nip.io/sslip.io/xip.io keine oeffentlichen Ziele, eingebettete
  // private IPv4 irgendwo im Namen, IPv6 per Hextets (nur 2000::/3
  // minus Spezialbereiche, 6to4-Embedding geprueft).
  const h=String(hostname||'').toLowerCase().replace(/\.$/,'');
  if(!h||h==='localhost'||/\.(localhost|local|internal|arpa|invalid|test|example|lan|corp|intranet|onion|localdomain|home)$/.test(h))return false;
  if(/(^|\.)(lvh\.me|localtest\.me|vcap\.me|local\.gd|nip\.io|sslip\.io|xip\.io)$/.test(h))return false;
  const labels=h.split('.');
  for(let i=0;i+3<labels.length;i++){
    const quad=labels.slice(i,i+4);
    if(quad.every(x=>/^\d{1,3}$/.test(x)&&Number(x)<=255)&&isPrivateV4(Number(quad[0]),Number(quad[1])))return false;
  }
  for(const label of labels){
    const emb=/(?:^|-)(\d{1,3})-(\d{1,3})-(\d{1,3})-(\d{1,3})(?:-|$)/.exec(label);
    if(emb&&[1,2,3,4].every(i=>Number(emb[i])<=255)&&isPrivateV4(Number(emb[1]),Number(emb[2])))return false;
  }
  if(h.startsWith('[')){
    const ip=h.slice(1,-1),halves=ip.split('::');
    if(halves.length>2)return false;
    const parsePart=part=>part===''?[]:part.split(':').map(x=>/^[0-9a-f]{1,4}$/.test(x)?parseInt(x,16):NaN);
    let hextets;
    if(halves.length===2){
      const left=parsePart(halves[0]),right=parsePart(halves[1]);
      if(left.length+right.length>7)return false;
      hextets=[...left,...Array(8-left.length-right.length).fill(0),...right];
    }else{
      hextets=parsePart(ip);
      if(hextets.length!==8)return false;
    }
    if(hextets.some(x=>!Number.isInteger(x)))return false;
    const[a,b]=hextets;
    if((a&0xe000)!==0x2000)return false;
    if(a===0x2001&&(b<=0x0005||(b>=0x0010&&b<=0x002f)||b===0x0db8))return false;
    if(a===0x3fff&&b<0x1000)return false;
    if(a===0x2002&&isPrivateV4(b>>8,b&0xff))return false;
    return true;
  }
  const m=/^(\d{1,3})\.(\d{1,3})\.(\d{1,3})\.(\d{1,3})$/.exec(h);
  if(m){
    if([1,2,3,4].some(i=>Number(m[i])>255))return false;
    return !isPrivateV4(Number(m[1]),Number(m[2]));
  }
  return h.includes('.');
}
function safeProfileName(name,username){
  name=String(name??'').replace(/^(\s*🤖)+\s*/,
    m=>m.includes('🤖')?'🤖 ':''); // 138/9261 🤖🤖🤖 -> 🤖
  const v=[...String(name??'').replace(/[\u0000-\u001f\u007f-\u009f\u200b-\u200f\u202a-\u202e\u2060-\u2064\ufeff]/g,'').replace(/\s+/g,' ').trim()].slice(0,50).join('').trim()||username||'';
  if(isImpersonatingName(v,username))return username||'🚫 Entfernter Name'; // Snapshot 66 (2071) Altbestand
  return ['warn','permanent'].includes(classifyText(v,'profile').action)?(username||'🚫 Entfernter Name'):v;
}
function safeProfileBio(bio){
  const v=[...String(bio??'').replace(/[\u0000-\u0008\u000b-\u001f\u007f-\u009f\u200b-\u200f\u202a-\u202e\u2060-\u2064\ufeff]/g,'').trim()].slice(0,200).join('').trim();
  return ['warn','permanent'].includes(classifyText(v,'profile').action)?'':v;
}
// Snapshot 67 (KI8, 2171-2173): Altbestand-Texte ausserhalb von
// Name/Bio (Video-/Live-Titel, Fragen, Nachrichten, Geschenk-Namen)
// gingen roh raus - Bidi/Zero-Width + aktuell Verbotenes verstecken,
// ohne Verwarnung beim Lesen (wie safeProfileName, Chatraeume).
function stripInvisible(v){
  return String(v??'').replace(/[\u0000-\u0008\u000b-\u001f\u007f-\u009f\u200b-\u200f\u202a-\u202e\u2060-\u2064\ufeff]/g,'');
}
function safePublicText(v,max=200,fallback='',context='chat'){
  const t=[...stripInvisible(v).trim()].slice(0,max).join('').trim();
  if(!t)return fallback;
  return ['warn','permanent'].includes(classifyText(t,context).action)?fallback:t;
}
function safeCity(v){
 const c=[...stripInvisible(v).replace(/\s+/g,' ').trim()].slice(0,80).join('').trim();
 if(!c)return null;
 // 116 (7086): Stadt-Feld mit Koordinaten/Adresse/PLZ-Strasse
 // aus Altbestand wird nie gezeigt (nur grobe Stadt im Swipe).
 if(/-?\d{1,3}[.,]\d+/.test(c)||/-?\d{1,3}\s*[,;]\s*-?\d{1,3}\b/.test(c)||/(?:strasse|straße|str\.?|weg|allee|platz|gasse|ring|damm|ufer|chaussee|promenade)\s*\d/i.test(c)||/^\d{4,5}\s+\S/.test(c)||/\b(?:lat|lng|lon|gps|koordinaten|latitude|longitude)\b/i.test(c)||/^[a-z0-9]{4,}\+[a-z0-9]{2,}$/i.test(c))return null; // 117: Kurz-Koordinaten/Hauptstrasse 5/Plus-Code nie als Stadt
 return ['warn','permanent'].includes(classifyText(c,'profile').action)?null:c;
}
function safeUsername(v){ // Snapshot 70 (KI8, 2476): Alt-Username nicht roh (Bidi/Verbotenes/Leerzeichen)
 // Snapshot 74 (KI8, 2874): nur der Registrierungs-Zeichensatz -
 // Altbestand wie 'evil<script>...' darf nie roh in JSON landen.
 const u=stripInvisible(v).trim().replace(/[^\p{L}\p{N}._-]/gu,'').slice(0,60);
 return !u||['warn','permanent'].includes(classifyText(u,'profile').action)?'entfernter-nutzer':u}
function parseStoredProfileLinks(v){
  // Links schreibt app.js (profile_links.links_json, nur https).
  // Altbestand/Handedit wird beim Lesen erneut geprueft, nie roh raus.
  try{const a=JSON.parse(v||'[]');if(!Array.isArray(a))return [];
    const out=[],seen=new Set();
    for(const item of a.slice(0,5)){
      const raw=item&&typeof item==='object'?item.url:null;
      if(typeof raw!=='string'||raw.length>300)continue;
      let u;try{u=new URL(raw)}catch(e){continue}
      if(u.protocol!=='https:'||u.port==='0'||u.username||u.password||!isPublicLinkHostname(u.hostname)||seen.has(u.href))continue; // Snapshot 77 (KI8, 3175)
      seen.add(u.href);
      const label=cleanText(typeof item.label==='string'?item.label:'',40).replace(/\s+/g,' ')||u.hostname.replace(/^www\./,'');
      if(!BIDI_OR_INVISIBLE.test(label))out.push({label,url:u.href});
    }
    return out}catch(e){return []}
}
async function loadProfileMediaView(env,userId,username){
  // Banner/Links aus den app.js-Tabellen (Snapshot 53) fuer Legacy-
  // Ansichten (me/profile, users/<name>). Fehlen die Tabellen noch
  // (kein Upload bisher), ehrlich leer statt 500.
  try{
    const row=await env.DB.prepare(`SELECT
      (SELECT etag FROM profile_media WHERE user_id=? AND kind='avatar') AS avatar_v,
      (SELECT etag FROM profile_media WHERE user_id=? AND kind='banner') AS banner_v,
      (SELECT links_json FROM profile_links WHERE user_id=?) AS links_json`).bind(userId,userId,userId).first();
    return {avatar_url:avatarUrl149(row&&row.avatar_v,username,null), /*149/10316*/
      banner_url:row&&row.banner_v&&/^[0-9a-f]{8,64}$/.test(row.banner_v)?`/api/profile/banner/${username}?v=${row.banner_v}`:null,
      links:parseStoredProfileLinks(row&&row.links_json)};
  }catch(e){return {avatar_url:null,banner_url:null,links:[]}}
}
function normalizeAvatarUrl(v,requestUrl,username){
  if(v===null||(typeof v==='string'&&v.trim()===''))return {ok:true,value:null};
  if(typeof v!=='string'||v.trim().length>300)return {ok:false};
  const raw=v.trim();
  // Snapshot 68 (KI8, 2279): fremder Profilbild-Pfad wurde
  // gespeichert (Imitation), nur die Anzeige filterte ihn weg.
  if(isSafeMediaPath(raw)||safeStoredAvatarUrl(raw,username)===raw)return {ok:true,value:raw};
  try{
    const u=new URL(raw);
    // Nur https auf derselben Adresse wie die App, ohne Zugangsdaten,
    // Query oder Fragment; gespeichert wird nur der eigene Media-Pfad.
    if(u.protocol==='https:'&&requestUrl&&u.host===requestUrl.host
      &&!u.username&&!u.password&&!u.search&&!u.hash&&isSafeMediaPath(u.pathname))
      return {ok:true,value:u.pathname};
  }catch(e){}
  return {ok:false};
}
function normalizeInterests(v){
  if(v===null)return {ok:true,value:null};
  if(typeof v!=='string'||codePoints(v.trim())>200)return {ok:false};
  const seen=new Set(),tags=[];
  for(const rawPart of v.split(',')){
    const rawTag=rawPart.trim();
    if(!rawTag)continue;
    if(codePoints(rawTag)>30)return {ok:false};
    const tag=cleanText(rawTag,30).replace(/\s+/g,' ');
    if(!tag||BIDI_OR_INVISIBLE.test(tag))return {ok:false};
    const key=tag.toLowerCase();
    if(!seen.has(key)){seen.add(key);tags.push(tag)}
  }
  if(tags.length>10)return {ok:false};
  return {ok:true,value:tags.length?tags.join(', '):null};
}
function profileError(code,error,status=400){return {error:json({ok:false,code,error},status)}}
function validateProfilePatch(body,current,requestUrl){
  if(!body||typeof body!=='object'||Array.isArray(body))
    return profileError('body_invalid','Ungültige Daten. Es wurde nichts gespeichert.');
  const keys=Object.keys(body);
  if(!keys.length)
    return profileError('no_changes','Keine Änderung angegeben. Es wurde nichts gespeichert.');
  const bad=keys.find(k=>!PROFILE_EDITABLE.has(k));
  if(bad)return profileError('field_not_editable',
    '„'+bad+'“ kann nicht geändert werden. Stadt, Geburtstag, Benutzername und E-Mail sind fest. Es wurde nichts gespeichert.');
  const next={...current};
  if('display_name' in body){
    // Laenge VOR cleanText pruefen: nichts still abschneiden.
    if(typeof body.display_name!=='string'||codePoints(body.display_name.trim())<1||codePoints(body.display_name.trim())>50)
      return profileError('display_name_invalid','Anzeigename: bitte 1 bis 50 Zeichen.');
    const name=normalizeDisplayName(body.display_name);
    if(!name||BIDI_OR_INVISIBLE.test(name))
      return profileError('display_name_invalid','Anzeigename: bitte 1 bis 50 Zeichen ohne versteckte Sonderzeichen.');
    next.display_name=name;
  }
  if('bio' in body){
    if(body.bio!==null&&(typeof body.bio!=='string'||codePoints(body.bio.trim())>200))
      return profileError('bio_invalid','Bio: bitte höchstens 200 Zeichen.');
    if(typeof body.bio==='string'&&BIDI_OR_INVISIBLE.test(body.bio))
      return profileError('bio_invalid','Bio: bitte ohne versteckte Sonderzeichen.');
    next.bio=body.bio===null?null:(cleanText(body.bio,200).replace(/\n{3,}/g,'\n\n')||null);
  }
  if('interests' in body){
    const r=normalizeInterests(body.interests);
    if(!r.ok)return profileError('interests_invalid',
      'Interessen: höchstens 10 Begriffe à 30 Zeichen, durch Komma getrennt (insgesamt 200 Zeichen).');
    next.interests=r.value;
  }
  if('gender' in body){
    if(body.gender!==null&&!['female','male','diverse'].includes(body.gender))
      return profileError('gender_invalid','Bitte ein gültiges Geschlecht fürs Dating wählen oder leer lassen.');
    next.gender=body.gender;
  }
  for(const field of ['dating_visible','show_city','show_distance','friend_invite_dismissed']){ // 130/8468 strikt boolean
    if(field in body){
      if(typeof body[field]!=='boolean') // kein !!-Coercion: "false" ist kein Opt-in
        return profileError(field+'_invalid','Sichtbarkeit muss an oder aus sein.');
      next[field]=body[field];
    }
  }
  if('avatar_url' in body){
    const r=normalizeAvatarUrl(body.avatar_url,requestUrl,current.username);
    if(!r.ok)return profileError('avatar_url_invalid',
      'Profilbild: Nur ein eigener Flivanto-Media-Pfad (/api/media/…) ist erlaubt, keine fremden Links. Leer lassen für kein Bild.');
    next.avatar_url=r.value;
  }
  if(next.dating_visible&&!current.dating_profile_created)
    return profileError('dating_profile_required','Erstelle zuerst dein Dating-Profil selbst. Erst danach kannst du Dating aktivieren.',403);
  if(next.show_city===false)next.dating_visible=false;
  if(next.dating_visible&&!(next.show_city===true&&current.has_dating_location))
    return profileError('dating_location_required','Für Dating musst du Standort/Stadt aktivieren. Ohne aktivierte Stadt und groben Standort bleibt Dating gesperrt.',403);
  if(next.dating_visible&&!next.gender)
    return profileError('gender_required','Bitte zuerst dein Geschlecht fürs Dating wählen oder Dating ausschalten.');
  if(body.dating_visible===true&&strictFlag122(current.dating_suspended))
    return profileError('dating_suspended','Dein Dating ist gerade pausiert und kann nicht eingeschaltet werden. Bitte wende dich an den Support.',403);
  return {next};
}
async function readProfileJson(request){
  // Strikt statt safeBody: kaputtes JSON ist kein leeres Update.
  // Snapshot 53: gestreamt gekappt (fehlendes Content-Length umging
  // die Kappe, text() lud erst alles in den Speicher).
  const capped=await readCappedBytes(request,8192);
  if(!capped.ok)return profileError('body_too_large','Anfrage zu groß. Es wurde nichts gespeichert.',413);
  // Snapshot 60 (KI8, 1475): ehrlich JSON wie app.js/chatrooms.js -
  // text/plain mit JSON-Inhalt ist kein gueltiger API-Body (415).
  if(capped.bytes.length&&(request.headers.get('content-type')||'').split(';')[0].trim().toLowerCase()!=='application/json')
    return profileError('unsupported_media_type','Bitte JSON senden. Es wurde nichts gespeichert.',415);
  const text=new TextDecoder().decode(capped.bytes);
  try{return {body:JSON.parse(text||'{}')}}
  catch(e){return profileError('body_invalid','Ungültige Daten. Es wurde nichts gespeichert.')}
}
function profileEditView(u,p,isBot108=false){
  return {username:u.username,email:u.email||null,display_name:botName138(u.display_name,u.username,isBot108),is_test_bot:!!isBot108, /* 138/9261 */ // 110: Bot erkennbar, dating_visible unten fuer Bots aus
    bio:u.bio||null,interests:p.interests||null,gender:p.gender||null,
    dating_profile_created:hasDatingProfile(p),dating_visible:!isBot108&&hasDatingProfile(p)&&strictFlag122(p.dating_visible),dating_suspended:strictFlag122(p.dating_suspended),
    show_city:isOptIn(p.show_city),show_distance:isOptIn(p.show_distance),account_visibility:['public','followers','private'].includes(p.account_visibility)?p.account_visibility:'public',
    city:safeCity(u.city),city_editable:false,birthdate_editable:false, // 116: keine Koordinaten/Adresse als Stadt
    username_editable:false,email_editable:false,
    avatar_url:safeStoredAvatarUrl(u.avatar_url,u.username),avatar_upload_enabled:true,
    banner_url:p.banner_url||null,banner_upload_enabled:true,
    friend_invite_dismissed:flagTrue(p.friend_invite_dismissed), // 130/8468
    links:p.links||[],profile_links:p.links||[],links_enabled:true};
}
async function loadOwnProfile(env,meId){
  const p=await myDatingProfile(env,meId);
  const u=await env.DB.prepare('SELECT username,email,display_name,bio,city,avatar_url FROM users WHERE id=?').bind(meId).first();
  if(u&&p){const media=await loadProfileMediaView(env,meId,u.username);p.banner_url=media.banner_url;p.links=media.links;
    try{const pr130=await env.DB.prepare('SELECT friend_invite_dismissed FROM user_ui_preferences WHERE user_id=?').bind(meId).first();p.friend_invite_dismissed=pr130?pr130.friend_invite_dismissed:0}catch(e){p.friend_invite_dismissed=0}} // 130/8468
  return u&&p?{u,p}:null;
}
// Upload (Runde 13): ehrlich deaktiviert, bis es eine echte, gepruefte
// Media-Speicherung gibt. Ein etwaiges MEDIA-Binding allein schaltet
// nichts scharf; erst Implementierung + Review duerfen das aendern.
const UPLOAD_ENABLED=false;
const UPLOAD_DISABLED_ERROR='Video-Upload wurde entfernt. Dating, Chat, Live und Spiele sind der Mittelpunkt.';
// Stadt (Runde 8): ausschliesslich serverseitig aus Cloudflare-Request-Daten
// (request.cf.city). Ein Client-Wert (body.city) wird nie gelesen/uebernommen,
// es gibt keinen festen Fallback. Fehlt die Stadt, wird kein Konto erstellt
// und kein Registrierungsversuch/Geraet verbraucht (erneut versuchbar).
const CITY_UNDETECTED_ERROR='Deine Stadt konnte nicht automatisch ermittelt werden. Es wurde kein Konto erstellt. Bitte prüfe deine Internetverbindung (ggf. VPN ausschalten) und versuche es erneut.';
function serverCity(request){
  const raw=request&&request.cf?request.cf.city:null;
  if(typeof raw!=='string')return null;
  const city=cleanText(raw,80).replace(/\s+/g,' ');
  return city||null;
}
// Snapshot 49: Body war unbegrenzt (request.json() ohne Limit =
// Speicher-DoS per Direkt-API) und Arrays galten als Body. Kappe in
// Bytes; ehrliches 413 gibt es im Router-Teil unten per
// Content-Length, hier faellt Uebergrosses auf {} (Validierung lehnt ab).
const MAX_BODY_BYTES=262144;
async function readCappedBytes(request,cap){
  // Snapshot 53 (KI7): Body gestreamt mit harter Byte-Kappe lesen.
  // Content-Length allein reicht nicht (chunked ohne Laenge lud
  // vorher unbegrenzt in den Speicher). Abbruch, sobald die Kappe
  // reisst - der Rest wird nicht mehr gelesen. Bild-Uploads laufen
  // ueber app.js mit eigenen Kappen (Avatar/Banner), nicht hier.
  const len=Number(request.headers.get('content-length')||0);
  if(len>cap)return {ok:false};
  if(!request.body||typeof request.body.getReader!=='function'){
    const buf=new Uint8Array(await request.arrayBuffer());
    return buf.length>cap?{ok:false}:{ok:true,bytes:buf};
  }
  const reader=request.body.getReader();const chunks=[];let total=0;
  for(;;){
    const {done,value}=await reader.read();
    if(done)break;
    total+=value.byteLength;
    if(total>cap){try{await reader.cancel()}catch(e){}return {ok:false}}
    chunks.push(value);
  }
  const bytes=new Uint8Array(total);let off=0;
  for(const c of chunks){bytes.set(c,off);off+=c.byteLength}
  return {ok:true,bytes};
}
async function safeBody(request,cap=MAX_BODY_BYTES){
  // Snapshot 55 (KI8): ehrlich statt still {} - ein uebergrosser
  // (chunked, ohne Content-Length) oder kaputter JSON-Body wurde
  // vorher als leeres Objekt behandelt und konnte Aktionen mit
  // Standardwerten ausloesen. Leerer Body bleibt {} (z. B. Logout).
  // Die Fehler-Codes mappt der aeussere Handler auf 413/400 JSON.
  const capped=await readCappedBytes(request,cap); // 89: Voice-Kommentar eigene Kappe
  if(!capped.ok){const e=new Error('body_too_large');e.code='body_too_large';throw e}
  if(!capped.bytes.length)return {};
  // Snapshot 60 (KI8, 1475): ehrlich JSON wie app.js/chatrooms.js
  // (415 statt text/plain-Junk als Body zu akzeptieren). Leerer
  // Body bleibt {} (z. B. Logout), Apple-Callback nutzt formData.
  if((request.headers.get('content-type')||'').split(';')[0].trim().toLowerCase()!=='application/json'){
    const e=new Error('unsupported_media_type');e.code='unsupported_media_type';throw e}
  let b;
  try{b=JSON.parse(new TextDecoder().decode(capped.bytes))}
  catch(e){const err=new Error('invalid_json');err.code='invalid_json';throw err}
  if(!b||typeof b!=='object'||Array.isArray(b)){const err=new Error('invalid_json');err.code='invalid_json';throw err}
  return b;
}
async function rateLimit(env,userId,action,limit,windowKind){
  // 99: Tabelle nicht voraussetzen (Shop/Profil-Edit auf frischer
  // DB gab 500 statt ehrlich zu arbeiten); gesund = 1 Probe.
  await legacyEnsureOnce(env,'rate_limit',async()=>{
    const st=await legacyProbe(env,['rate_limit_counters'],[]);
    if(st.tablesMissing.length)await legacyBatch(env,
      ['CREATE TABLE IF NOT EXISTS rate_limit_counters (user_id INTEGER NOT NULL REFERENCES users(id) ON DELETE CASCADE,action TEXT NOT NULL,window_start TEXT NOT NULL,count INTEGER NOT NULL DEFAULT 0,PRIMARY KEY (user_id,action,window_start))']);
  });
  const start=windowKind==='day'?new Date().toISOString().slice(0,10):new Date().toISOString().slice(0,16);
  const row=await env.DB.prepare(`INSERT INTO rate_limit_counters (user_id,action,window_start,count) VALUES (?,?,?,1)
    ON CONFLICT(user_id,action,window_start) DO UPDATE SET count=count+1 RETURNING count`).bind(userId,action,start).first();
  // 155/13373: keine/ungueltige Zeile war falsches 429 (DB-Fehler
  // als Limit, wie chatrooms 153/12368) - ehrlich werfen -> 503.
  if(!row||!Number.isFinite(Number(row.count)))throw new Error('rate_limit_unavailable');
  // Cleanup nur beim ersten Treffer statt Write bei jedem Request.
  if(Number(row.count)===1)await env.DB.prepare("DELETE FROM rate_limit_counters WHERE user_id=? AND action=? AND window_start<date('now','-2 days')").bind(userId,action).run().catch(()=>{});
  return Number(row.count)<=limit;
}
// 155/13373: echte Restzeit des festen UTC-Fensters (Minute/Tag)
// statt Router-erfundener 60 s bei Tageslimits.
const rateRetry155=(windowKind)=>{const n=new Date();
 return windowKind==='day'
  ?Math.max(1,86400-(n.getUTCHours()*3600+n.getUTCMinutes()*60+n.getUTCSeconds()))
  :Math.max(1,60-n.getUTCSeconds())};
const rate429155=(windowKind,error,extra={})=>{const r=rateRetry155(windowKind);
 return json({ok:false,code:'rate_limited',error,retry_after_seconds:r,retry_after:r,...extra},429,{'retry-after':String(r)})};

// --- Kommentar-Sprachnachrichten (Snapshot 89, Aufgaben 4361-4370) ---
// Kommentare gehen NUR als Sprachnachricht (Text bleibt voice_only).
// Vertrag: POST /api/comments/voice {target_type:'video',target_id,
// audio_base64,mime,duration_ms,client_msg_id?},
// GET /api/comments/voice?target_type=video&target_id=&before_id=,
// GET /api/comments/voice/<id>/audio, DELETE /api/comments/voice/<id>
// (nur eigene). Limits wie Dating-Voice (chatrooms.js): 0,5-120 s,
// max. 1 MB, MIME/Magic/Metadaten-Pruefung, Idempotenz per
// client_msg_id, Rate-Limits, Block + Moderation (hidden) serverseitig.
// Kein Admin-Badge/Rang in diesen oeffentlichen Antworten.
const COMMENT_VOICE_MIMES=['audio/webm','audio/ogg','audio/mp4'];
const COMMENT_VOICE_MAX_BYTES=1000000;
const COMMENT_VOICE_BODY_CAP=1450000; // 1 MB Audio als Base64 + Felder
function validateCommentVoiceAudio(input){
  const mime=typeof input.mime==='string'?input.mime.toLowerCase().split(';')[0].trim():'';
  if(!COMMENT_VOICE_MIMES.includes(mime))
    return {error:json({ok:false,code:'invalid_voice_type',error:'Nur Sprachnachrichten (WebM/Ogg/MP4) sind als Kommentar erlaubt.'},400)};
  const durationMs=input.duration_ms;
  if(!Number.isSafeInteger(durationMs)||durationMs<500||durationMs>120000)
    return {error:json({ok:false,code:'invalid_voice_duration',error:'Sprachnachricht: 0,5 bis 120 Sekunden.'},400)};
  const b64=typeof input.audio_base64==='string'?input.audio_base64:'';
  if(!b64||b64.length%4!==0||!/^[A-Za-z0-9+/]+={0,2}$/.test(b64))
    return {error:json({ok:false,code:'invalid_voice',error:'Ungültige Sprachnachricht.'},400)};
  let bin;try{bin=atob(b64)}catch(e){return {error:json({ok:false,code:'invalid_voice',error:'Ungültige Sprachnachricht.'},400)}}
  if(btoa(bin)!==b64||bin.length<512||bin.length>COMMENT_VOICE_MAX_BYTES||bin.length>16384+durationMs*40)
    return {error:json({ok:false,code:'voice_too_large',error:'Sprachnachricht zu groß. Bitte kürzer aufnehmen (max. 120 Sekunden).'},413)};
  const b=i=>bin.charCodeAt(i)&0xff;
  let magicOk=false,hasMetadata=false;
  if(mime==='audio/webm'){
    magicOk=b(0)===0x1a&&b(1)===0x45&&b(2)===0xdf&&b(3)===0xa3&&bin.slice(0,64).includes('webm');
    hasMetadata=bin.includes('\x12T\xc3g'); // WebM-Tags (Metadaten/GPS)
  }else if(mime==='audio/ogg'){
    magicOk=bin.slice(0,4)==='OggS';
    const ti=bin.indexOf('OpusTags');
    if(ti!==-1){
      const u32=i=>(b(i)|(b(i+1)<<8)|(b(i+2)<<16)|(b(i+3)<<24))>>>0;
      if(ti+12>bin.length)hasMetadata=true;
      else{const countAt=ti+12+u32(ti+8);if(countAt+4>bin.length||u32(countAt)!==0)hasMetadata=true}
    }
  }else{ // audio/mp4
    magicOk=bin.slice(4,8)==='ftyp';
    hasMetadata=bin.includes('\xa9xyz')||bin.includes('loci');
    let off=0;
    while(off+8<=bin.length){
      const size=((b(off)<<24)|(b(off+1)<<16)|(b(off+2)<<8)|b(off+3))>>>0;
      const type=bin.slice(off+4,off+8);
      if(size<8||off+size>bin.length||!['ftyp','moov','mdat','free','skip','wide'].includes(type)){hasMetadata=true;break}
      off+=size;
    }
    if(off!==bin.length)hasMetadata=true;
  }
  if(!magicOk)return {error:json({ok:false,code:'invalid_voice_type',error:'Die Datei ist keine gültige Sprachnachricht dieses Typs.'},400)};
  if(hasMetadata)return {error:json({ok:false,code:'voice_metadata',error:'Diese Sprachnachricht enthält Metadaten und wurde nicht gesendet. Bitte in der App aufnehmen.'},400)};
  return {audio:{mime,data_base64:b64,byte_size:bin.length,duration_ms:durationMs}};
}
const BUBBLE_DESIGN_PRESETS={
 standard:{label:'Standard',design:null},
 frog:{label:'Frosch',design:{preset:'frog',background:'#14532d',gradient_to:'#22c55e',text_color:'#052e16',border_color:'#16a34a',radius:18,tail:true,pattern:'dots',opacity:1,font_size:15}},
 capybara:{label:'Capybara',design:{preset:'capybara',background:'#8a5a2b',gradient_to:'#d9a066',text_color:'#2b1a0e',border_color:'#8a5a2b',radius:18,tail:true,pattern:'none',opacity:1,font_size:15}},
 fire:{label:'Feuer',design:{preset:'fire',background:'#7f1d1d',gradient_to:'#f97316',text_color:'#ffffff',border_color:'#ef4444',radius:18,tail:true,pattern:'flames',opacity:1,font_size:15}},
 heart:{label:'Herz',design:{preset:'heart',background:'#db2777',gradient_to:'#f472b6',text_color:'#ffffff',border_color:'#f9a8d4',radius:22,tail:true,pattern:'hearts',opacity:1,font_size:15}},
 neon:{label:'Neon',design:{preset:'neon',background:'#1b1035',gradient_to:'#7c3aed',text_color:'#ffffff',border_color:'#22d3ee',radius:18,tail:true,pattern:'none',opacity:0.92,font_size:15}},
 sunset:{label:'Sonnenuntergang',design:{preset:'sunset',background:'#f97316',gradient_to:'#ec4899',text_color:'#ffffff',border_color:null,radius:20,tail:true,pattern:'none',opacity:1,font_size:15}},
 ocean:{label:'Ozean',design:{preset:'ocean',background:'#0369a1',gradient_to:'#06b6d4',text_color:'#ffffff',border_color:null,radius:18,tail:true,pattern:'waves',opacity:1,font_size:15}},
 forest:{label:'Wald',design:{preset:'forest',background:'#14532d',gradient_to:'#22c55e',text_color:'#ffffff',border_color:null,radius:16,tail:true,pattern:'none',opacity:1,font_size:15}},
 candy:{label:'Candy',design:{preset:'candy',background:'#fbcfe8',gradient_to:'#f9a8d4',text_color:'#831843',border_color:'#ec4899',radius:22,tail:true,pattern:'hearts',opacity:1,font_size:15}},
 midnight:{label:'Mitternacht',design:{preset:'midnight',background:'#0f172a',gradient_to:'#334155',text_color:'#e2e8f0',border_color:'#475569',radius:14,tail:false,pattern:'stars',opacity:0.95,font_size:15}},
 gold:{label:'Gold',design:{preset:'gold',background:'#92400e',gradient_to:'#f59e0b',text_color:'#fffbeb',border_color:'#fbbf24',radius:18,tail:true,pattern:'none',opacity:1,font_size:15}},
 flame:{label:'Flamme',design:{preset:'flame',background:'#7f1d1d',gradient_to:'#f97316',text_color:'#ffffff',border_color:'#ef4444',radius:18,tail:true,pattern:'flames',opacity:1,font_size:15}},
};
const BUBBLE_DESIGN_FIELDS=new Set(['preset','background','gradient_to','text_color','border_color','radius','tail','pattern','opacity','font_size']);
const BUBBLE_DESIGN_PATTERNS=new Set(['none','dots','stars','hearts','flames','waves']);
const bubbleHex=v=>typeof v==='string'&&/^#[0-9a-fA-F]{6}$/.test(v)?v.toLowerCase():null;
// Eingabe -> {ok:true,design|null} (null=Standard) oder {ok:false,error}.
// Teilangaben werden ueber die Preset-Vorgaben gelegt; ohne Preset gilt
// 'custom' mit den Neon-Basiswerten als Ausgangspunkt.
function normalizeBubbleDesign(input){
 if(input===null||input==='standard')return {ok:true,design:null};
 if(typeof input==='string')input={preset:input};
 if(!input||typeof input!=='object'||Array.isArray(input))
  return {ok:false,error:'Bitte ein gültiges Nachrichtenblasen-Design wählen.'};
 const bad=Object.keys(input).find(k=>!BUBBLE_DESIGN_FIELDS.has(k));
 if(bad)return {ok:false,error:'„'+bad+'“ gehört nicht zum Nachrichtenblasen-Design.'};
 const preset=input.preset===undefined?'custom':input.preset;
 if(preset!=='custom'&&!Object.prototype.hasOwnProperty.call(BUBBLE_DESIGN_PRESETS,preset))
  return {ok:false,error:'Dieses Nachrichtenblasen-Design gibt es nicht.'};
 if(preset==='standard'){
  // Standard nur pur: Overrides wuerden sonst still verloren gehen.
  if(Object.keys(input).length>1)return {ok:false,error:'Standard hat keine eigenen Farben. Bitte ein anderes Design wählen oder Standard pur speichern.'};
  return {ok:true,design:null};
 }
 const base={...(BUBBLE_DESIGN_PRESETS[preset==='custom'?'neon':preset].design),preset};
 const d={...base,...input,preset};
 const background=bubbleHex(d.background),textColor=bubbleHex(d.text_color);
 const gradientTo=d.gradient_to===null?null:bubbleHex(d.gradient_to);
 const borderColor=d.border_color===null?null:bubbleHex(d.border_color);
 if(!background||!textColor||(d.gradient_to!==null&&!gradientTo)||(d.border_color!==null&&!borderColor))
  return {ok:false,error:'Farben bitte als Hex-Wert wie #7c3aed angeben.'};
 if(!Number.isInteger(d.radius)||d.radius<0||d.radius>28)
  return {ok:false,error:'Die Abrundung muss eine ganze Zahl von 0 bis 28 sein.'};
 if(typeof d.tail!=='boolean')
  return {ok:false,error:'Der Nachrichten-Zipfel muss an oder aus sein.'};
 if(!BUBBLE_DESIGN_PATTERNS.has(d.pattern))
  return {ok:false,error:'Dieses Blasen-Muster gibt es nicht.'};
 if(typeof d.opacity!=='number'||!Number.isFinite(d.opacity)||d.opacity<0.35||d.opacity>1)
  return {ok:false,error:'Die Deckkraft muss zwischen 0.35 und 1 liegen.'};
 if(!Number.isInteger(d.font_size)||d.font_size<12||d.font_size>20)
  return {ok:false,error:'Die Schriftgröße muss eine ganze Zahl von 12 bis 20 sein.'};
 // Feste Schluesselreihenfolge = kanonisches JSON in der DB.
 return {ok:true,design:{preset,background,gradient_to:gradientTo,text_color:textColor,
  border_color:borderColor,radius:d.radius,tail:d.tail,pattern:d.pattern,
  opacity:Math.round(d.opacity*100)/100,font_size:d.font_size}};
}
// Gespeichertes JSON -> Design-Objekt oder null (Standard/Altbestand/
// ungueltig). Nie rohes DB-JSON ans Frontend durchreichen.
function parseBubbleDesign(raw){
 if(!raw||typeof raw!=='string')return null;
 let parsed=null;try{parsed=JSON.parse(raw)}catch(e){return null}
 const n=normalizeBubbleDesign(parsed);
 return n.ok?n.design:null;
}
async function ensureBubbleDesignColumns(env){return legacyEnsureOnce(env,'bubble',async()=>{
 await env.DB.prepare('CREATE TABLE IF NOT EXISTS rate_limit_counters (user_id INTEGER NOT NULL REFERENCES users(id) ON DELETE CASCADE,action TEXT NOT NULL,window_start TEXT NOT NULL,count INTEGER NOT NULL DEFAULT 0,PRIMARY KEY (user_id, action, window_start))').run();
 let allPresent=true;
 for(const [table,col] of [['users','bubble_design'],['users','bubble_design_valid_from'],
   ['messages','bubble_design'],['live_messages','bubble_design']]){
  const info=await tableInfo104(env,table).catch(()=>({results:[]}));
  const cols=(info.results||[]).map(r=>r.name);
  if(!cols.length){allPresent=false;continue} // Tabelle entsteht spaeter (ensureDating/LiveTables), dann erneut pruefen
  if(!cols.includes(col))await env.DB.prepare(`ALTER TABLE ${table} ADD COLUMN ${col} TEXT`).run();
 }
 // Erst cachen, wenn alle vier Spalten wirklich da sind.
 return allPresent;
})}
async function bubbleDesignView(env,userId){
 const row=await env.DB.prepare('SELECT bubble_design,bubble_design_valid_from FROM users WHERE id=?').bind(userId).first();
 return {bubble_design:parseBubbleDesign(row?.bubble_design),
  bubble_design_valid_from:row?.bubble_design_valid_from||null,
  applies_to:'future_messages_only',
  designs:Object.entries(BUBBLE_DESIGN_PRESETS).map(([preset,v])=>({preset,label:v.label,design:v.design}))};
}

// --- Report-DoS-Schutz (Runde 23) ---
// Eine einzelne underage_suspected-Meldung ist nur ein Signal an die
// Moderation, keine Sanktion: Auto-Pause (dating_suspended) erst ab 3
// verschiedenen Meldern innerhalb von 7 Tagen, nie gegen Admin/
// Haupt-Admin (Rang aus der DB, nicht nur Benutzername) und nicht
// innerhalb von 30 Tagen nach einer verworfenen (dismissed) Meldung
// zum selben Verdacht (Admin-Entscheidung schlaegt Automatik).
// Antworten der Report-Route sind generisch (202, keine ID): ob das
// Ziel existiert, schon gemeldet wurde oder die Nachricht ungueltig
// war, ist von aussen nicht unterscheidbar (kein Existenz-Oracle).
function reportAccepted(){return json({ok:true,message:'Danke. Deine Meldung wird geprüft.'},202)}
// Snapshot 90 (4485): Voice-Meldungen. Gespeichert wird nur
// Kontext/Grund/Details (Melder-Text, max. 500) + Ziel-Typ/-ID,
// nie Audio und nie Suchtext. Existenz/Autor wird im INSERT selbst
// geprueft (kein Framing mit fremder/eigener Voice, kein Oracle:
// jede Antwort ist dieselbe generische 202).
const reportTargetReadyByDb=new WeakSet();
async function ensureReportTargetColumns(env){
  if(reportTargetReadyByDb.has(env.DB))return;
  await ensureDatingTables(env);
  const cols=await tableInfo104(env,'reports');
  const have=new Set((cols.results||[]).map(c=>c.name));
  for(const[name,def]of[['target_user_id','INTEGER'],['target_type','TEXT'],['target_id','TEXT']])
    if(!have.has(name))await env.DB.prepare(`ALTER TABLE reports ADD COLUMN ${name} ${def}`).run();
  // Dating-Voice-Tabelle wie chatrooms.js (idempotent), damit eine
  // Meldung auch vor dem ersten Dating-Voice-Aufruf nicht ins Leere
  // laeuft. Schema identisch, kein Drift bei CREATE IF NOT EXISTS.
  await env.DB.prepare(`CREATE TABLE IF NOT EXISTS dating_voice_messages (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    match_id INTEGER NOT NULL REFERENCES matches(id) ON DELETE CASCADE,
    sender_id INTEGER NOT NULL REFERENCES users(id) ON DELETE CASCADE,
    receiver_id INTEGER NOT NULL REFERENCES users(id) ON DELETE CASCADE,
    mime TEXT NOT NULL CHECK(mime IN ('audio/webm','audio/ogg','audio/mp4')),
    data_base64 TEXT NOT NULL DEFAULT '',
    byte_size INTEGER NOT NULL CHECK(byte_size BETWEEN 0 AND 1000000),
    duration_ms INTEGER NOT NULL CHECK(duration_ms BETWEEN 500 AND 120000),
    client_msg_id TEXT CHECK(client_msg_id IS NULL OR length(client_msg_id) BETWEEN 1 AND 64),
    audio_hash TEXT, read_at TEXT, deleted_at TEXT,
    created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP)`).run();
  // 114: Gruppen-/Freunde-Voice-Tabellen wie chatrooms.js, damit
  // eine Gruppen-Voice-Meldung nicht ins Leere laeuft (Fake-202).
  await env.DB.prepare(`CREATE TABLE IF NOT EXISTS chatroom_voice_messages (
     id INTEGER PRIMARY KEY AUTOINCREMENT,
     room_id INTEGER NOT NULL REFERENCES chat_rooms(id) ON DELETE CASCADE,
     sender_id INTEGER NOT NULL REFERENCES users(id) ON DELETE CASCADE,
     mime TEXT NOT NULL CHECK(mime IN ('audio/webm','audio/ogg','audio/mp4')),
     data_base64 TEXT NOT NULL DEFAULT '',
     byte_size INTEGER NOT NULL CHECK(byte_size BETWEEN 0 AND 1000000),
     duration_ms INTEGER NOT NULL CHECK(duration_ms BETWEEN 500 AND 120000),
     client_msg_id TEXT CHECK(client_msg_id IS NULL OR length(client_msg_id) BETWEEN 1 AND 64),
     audio_hash TEXT, deleted_at TEXT,
     deleted_by INTEGER REFERENCES users(id) ON DELETE SET NULL,
     created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP)`).run();
  await env.DB.prepare(`CREATE TABLE IF NOT EXISTS friend_voice_messages (
     id INTEGER PRIMARY KEY AUTOINCREMENT,
     sender_id INTEGER NOT NULL REFERENCES users(id) ON DELETE CASCADE,
     receiver_id INTEGER NOT NULL REFERENCES users(id) ON DELETE CASCADE,
     mime TEXT NOT NULL CHECK(mime IN ('audio/webm','audio/ogg','audio/mp4')),
     data_base64 TEXT NOT NULL DEFAULT '',
     byte_size INTEGER NOT NULL CHECK(byte_size BETWEEN 0 AND 1000000),
     duration_ms INTEGER NOT NULL CHECK(duration_ms BETWEEN 500 AND 120000),
     client_msg_id TEXT CHECK(client_msg_id IS NULL OR length(client_msg_id) BETWEEN 1 AND 64),
     audio_hash TEXT, read_at TEXT, deleted_at TEXT,
     created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP,
     CHECK(sender_id<>receiver_id))`).run();
  reportTargetReadyByDb.add(env.DB);
}
function voiceReportKind(v){
  return { // 124 Kommentar-Voice komplett entfernt
    'dating_voice':'dating_voice','dating-voice':'dating_voice','live_voice':'live_voice','live-voice':'live_voice','room_voice':'room_voice','room-voice':'room_voice','group_voice':'room_voice','group-voice':'room_voice','chatroom_voice':'room_voice','chatroom-voice':'room_voice','gruppen_voice':'room_voice','gruppen-voice':'room_voice','friend_voice':'friend_voice','friend-voice':'friend_voice'}[v]||null; // 114: Gruppen-/Freunde-Voice meldbar
}
async function insertVoiceReport(env,reporterId,targetId,voiceType,voiceId,reason,details){
  await ensureReportTargetColumns(env);
  await ensureLiveTables(env);
  const existsSql=voiceType==='dating_voice'
    ?`EXISTS (SELECT 1 FROM dating_voice_messages WHERE id=? AND sender_id=? AND receiver_id=? AND deleted_at IS NULL)`
    :voiceType==='room_voice' // 114: Gruppen-Voice, Autor=Ziel
    ?`EXISTS (SELECT 1 FROM chatroom_voice_messages WHERE id=? AND sender_id=? AND deleted_at IS NULL)`
    :voiceType==='friend_voice'
    ?`EXISTS (SELECT 1 FROM friend_voice_messages WHERE id=? AND sender_id=? AND receiver_id=? AND deleted_at IS NULL)`
    :`EXISTS (SELECT 1 FROM live_voice_messages v WHERE v.id=? AND v.user_id=?
        AND EXISTS (SELECT 1 FROM live_participants lp WHERE lp.room_id=v.room_id AND lp.user_id=?))`;
  const existsBinds=voiceType==='room_voice'?[voiceId,targetId]:[voiceId,targetId,reporterId];
  const r=await env.DB.prepare(`INSERT INTO reports
      (reporter_id,reported_id,context,reason,details,message_id,target_user_id,target_type,target_id)
    SELECT ?,?,?,?,?,NULL,?,?,?
    WHERE EXISTS (SELECT 1 FROM users WHERE id=?)
      AND ${existsSql}
      AND NOT EXISTS (SELECT 1 FROM reports WHERE reporter_id=? AND reported_id=?
        AND status IN ('open','reviewing') AND target_type=? AND target_id=? AND reason=?) /* 116: anderer Grund neue Meldung */`)
    .bind(reporterId,targetId,voiceType,reason,details,targetId,voiceType,String(voiceId),
      targetId,...existsBinds,reporterId,targetId,voiceType,String(voiceId),reason).run(); // 116
  return !!(r.meta&&r.meta.changes);
}
function isReportProtectedAdmin(user){
  return isMainAdminName(user)||roleRank(effectiveRole(user))>=roleRank('admin'); // Snapshot 97: Haupt-Admin nie Dating-pausiert
}
async function maybeAutoSuspendDatingForUnderageReports(env,targetId){
  let target=null;
  try{target=await env.DB.prepare('SELECT id,username,role,is_admin,is_main_admin,is_test_bot FROM users WHERE id=?').bind(targetId).first()}
  catch(e){target=await env.DB.prepare('SELECT id,username,NULL AS role,is_admin,NULL AS is_test_bot FROM users WHERE id=?').bind(targetId).first()}
  if(!target||isReportProtectedAdmin(target)||strictBot104(target.is_test_bot))return false; // 105: Test-Bot nie per Testmeldungen pausieren
  const dismissed=await env.DB.prepare(`SELECT 1 AS x FROM reports
    WHERE reported_id=? AND reason='underage_suspected' AND status='dismissed'
      AND COALESCE(resolved_at,created_at)>datetime('now','-30 days') LIMIT 1`).bind(targetId).first();
  if(dismissed)return false;
  // Snapshot 106 (6088): Test-Bot-Melder zaehlen nicht - drei
  // Testmeldungen pausierten sonst einen echten Nutzer.
  const c=await env.DB.prepare(`SELECT COUNT(DISTINCT r.reporter_id) AS n FROM reports r
    JOIN users ru ON ru.id=r.reporter_id
    WHERE r.reported_id=? AND r.reason='underage_suspected'
      AND r.status IN ('open','reviewing')
      AND r.created_at>datetime('now','-7 days') AND ${notBotSql104('ru')}`).bind(targetId).first();
  if(!c||c.n<3)return false;
  await env.DB.prepare('INSERT OR IGNORE INTO profiles (user_id,show_city,show_distance) VALUES (?,0,0)').bind(targetId).run();
  await env.DB.prepare('UPDATE profiles SET dating_suspended=1 WHERE user_id=?').bind(targetId).run();
  return true;
}
const coarseCoord=v=>Number((Math.round(v/0.05)*0.05).toFixed(2));
function distanceKm(aLat,aLon,bLat,bLon){
  if(!validCoarse116(aLat,aLon)||!validCoarse116(bLat,bLon))return null; // 116: Junk-Koordinaten keine Fake-Distanz
  const rad=d=>d*Math.PI/180,dLat=rad(bLat-aLat),dLon=rad(bLon-aLon);
  const h=Math.sin(dLat/2)**2+Math.cos(rad(aLat))*Math.cos(rad(bLat))*Math.sin(dLon/2)**2;
  return 6371*2*Math.asin(Math.min(1,Math.sqrt(h)));
}
function distanceBucket(km){
  if(km===null)return null;
  if(km<7)return 'Weniger als ca. 10 km';
  if(km<17)return 'ca. 10 km';
  if(km<37)return 'ca. 25 km';
  if(km<75)return 'ca. 50 km';
  return 'über 50 km';
}
function datingCard(row,myProfile){
  // Snapshot 87 (Hats): Nur Leute, die beim Swipen in Dating angezeigt
  // werden, sehen den Standort grob (Stadt + Entfernungs-Bucket, nur mit
  // Opt-in). Koordinaten stehen nie in der Antwort; _km wird vor dem
  // Senden entfernt. Alle anderen sehen keinen Standort.
  const km=myProfile?distanceKm(myProfile.coarse_lat,myProfile.coarse_lon,row.coarse_lat,row.coarse_lon):null; // Snapshot 72 (KI6): intern immer, Label nur Opt-in
  return {id:row.id,username:safeUsername(row.username),display_name:botName138(row.display_name,row.username,row.is_test_bot),is_test_profile:false /*145/9921 echte Karte ist nie TEST-Profil*/,age:ageFromBirthdate(row.birthdate),
    avatar_url:row._avatar_etag145&&/^[0-9a-f]{8,64}$/.test(row._avatar_etag145)&&/^[A-Za-z0-9._-]+$/.test(row.username||'')?`/api/profile/avatar/${row.username}?v=${row._avatar_etag145}`:safeStoredAvatarUrl(row.avatar_url,row.username), /*145/9928*/
    bio:safeProfileBio(row.dating_bio||row.bio||'')||null,photos:parseDatingPhotos(row.dating_photos),city:isOptIn(row.show_city)?safeCity(row.city):null,gender:['female','male','diverse'].includes(row.gender)?row.gender:null,
    looking_for:safePublicText(row.looking_for,60,null,'dating'),interests:safePublicText(row.interests,200,null,'dating'),
    distance_label:isOptIn(row.show_distance)?distanceBucket(km):null,/* 146/10006 kein Fake-Verifiziert-Feld an fremder Karte */
    premium:!!row.premium,is_test_bot:strictBot104(row.is_test_bot),profile_effects:row.profile_effects||[],_km:km,_boost:!!row._boost};
}
const NO_BLOCK_WITH_ME=`NOT EXISTS (SELECT 1 FROM blocks bl WHERE
  (bl.blocker_id=? AND bl.blocked_id=u.id) OR (bl.blocker_id=u.id AND bl.blocked_id=?))`;
async function myActiveMatch(env,meId,matchId,meUser=null){ // 133 Test-Match nur Haupt-Admin
  if(!Number.isInteger(matchId)||matchId<1)return null;
  return env.DB.prepare(`SELECT m.id AS match_id,
      CASE WHEN m.user_a_id=? THEN m.user_b_id ELSE m.user_a_id END AS other_id
    FROM matches m
    JOIN users u ON u.id=CASE WHEN m.user_a_id=? THEN m.user_b_id ELSE m.user_a_id END
    LEFT JOIN profiles p ON p.user_id=u.id
    LEFT JOIN profiles mp ON mp.user_id=?
    WHERE m.id=? AND m.unmatched_at IS NULL AND (m.user_a_id=? OR m.user_b_id=?)
      AND ${eligibleTarget()} AND ${testDatingSql133(meUser,'u')} AND (NOT ${flagSql122('p.dating_suspended')}) /* 133: Test-Match nur Haupt-Admin */
      AND (datetime(p.dating_profile_created_at) IS NOT NULL AND datetime(p.dating_profile_created_at)>='2000-01-01') AND (datetime(mp.dating_profile_created_at) IS NOT NULL AND datetime(mp.dating_profile_created_at)>='2000-01-01') AND ${flagSql122('p.show_city')} AND ${flagSql122('mp.show_city')} AND p.coarse_lat IS NOT NULL AND p.coarse_lon IS NOT NULL AND abs(p.coarse_lat*20-round(p.coarse_lat*20))<0.001 AND abs(p.coarse_lon*20-round(p.coarse_lon*20))<0.001 AND mp.coarse_lat IS NOT NULL AND mp.coarse_lon IS NOT NULL AND abs(mp.coarse_lat*20-round(mp.coarse_lat*20))<0.001 AND abs(mp.coarse_lon*20-round(mp.coarse_lon*20))<0.001 AND ${flagSql122('p.dating_visible')} AND ${flagSql122('mp.dating_visible')}
      AND COALESCE(p.account_visibility,'public')<>'private' AND COALESCE(mp.account_visibility,'public')<>'private'
      AND (NOT ${flagSql122('mp.dating_suspended')})
      AND NOT EXISTS (SELECT 1 FROM blocks bl WHERE
        (bl.blocker_id=? AND bl.blocked_id=u.id) OR (bl.blocker_id=u.id AND bl.blocked_id=?))`)
    .bind(meId,meId,meId,matchId,meId,meId,meId,meId).first();
}
// Kommentarbares Video (Runde 9): existiert wirklich, hat eine abspielbare
// URL und waere fuer mich im Feed sichtbar (verifizierter Erwachsener als
// Ersteller, nicht gesperrt/pausiert, keine Blockade in beide Richtungen).
// --- Sichtbarkeit Feed/Like/Follow/Kommentare (Runde 17) ---
// Kanonisch ist account_visibility (Default 'public' = kein Verhaltens-
// wechsel, es gibt noch keine UI dafuer und keine Follow-Anfragen).
// profiles.is_visible ist ein totes Alt-Feld mit Default 0 fuer ALLE
// (Runde-16-Migration setzte es auf 0); darauf zu gaten wuerde jeden
// Creator verstecken, deshalb wird es bewusst NICHT gelesen.
// dating_visible (Dating-Opt-in) gatet Feed/Follow NICHT: ein Creator
// muss nicht daten wollen. dating_suspended wirkt wie bisher global.
// Runde 27: Follow-Anfragen/privates Konto ehrlich hinter Flag AUS, bis
// UI+Teaser+Listen+Tests vollstaendig stehen (kein Fake-Erfolg, Routen
// antworten 503 visibility_not_activated). Bereits gesetzte
// followers/private-Konten werden nie still oeffentlich: die Lese-Gates
// unten (Feed/Geschenke/Dating) gelten sofort und senken nur Exposition.
const VISIBILITY_REQUESTS_ENABLED=true;
async function ensureVisibilityColumns(env){return legacyEnsureOnce(env,'visibility',async()=>{
  await ensureDatingTables(env);
  const creates=[
    `CREATE TABLE IF NOT EXISTS videos (id INTEGER PRIMARY KEY AUTOINCREMENT,
       user_id INTEGER NOT NULL REFERENCES users(id) ON DELETE CASCADE,title TEXT,
       description TEXT,video_url TEXT NOT NULL,thumbnail_url TEXT,
       views INTEGER NOT NULL DEFAULT 0,created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP,
       visibility TEXT NOT NULL DEFAULT 'public' CHECK(visibility IN ('public','followers','friends','private')))`,
    `CREATE TABLE IF NOT EXISTS follows (follower_id INTEGER NOT NULL REFERENCES users(id) ON DELETE CASCADE,
       following_id INTEGER NOT NULL REFERENCES users(id) ON DELETE CASCADE,
       created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP,
       PRIMARY KEY(follower_id,following_id),CHECK(follower_id<>following_id))`,
    `CREATE TABLE IF NOT EXISTS video_likes (user_id INTEGER NOT NULL REFERENCES users(id) ON DELETE CASCADE,
       video_id INTEGER NOT NULL REFERENCES videos(id) ON DELETE CASCADE,
       created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP,PRIMARY KEY(user_id,video_id))`,
    `CREATE TABLE IF NOT EXISTS comments (id INTEGER PRIMARY KEY AUTOINCREMENT,
       video_id INTEGER REFERENCES videos(id) ON DELETE CASCADE,live_session_id INTEGER,
       user_id INTEGER NOT NULL REFERENCES users(id) ON DELETE CASCADE,body TEXT NOT NULL,
       created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP)`,
    `CREATE TABLE IF NOT EXISTS follow_requests (requester_id INTEGER NOT NULL REFERENCES users(id) ON DELETE CASCADE,
       target_id INTEGER NOT NULL REFERENCES users(id) ON DELETE CASCADE,
       status TEXT NOT NULL DEFAULT 'pending' CHECK(status IN ('pending','declined')),
       created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP,decided_at TEXT,
       PRIMARY KEY(requester_id,target_id),CHECK(requester_id<>target_id))`,
    'CREATE INDEX IF NOT EXISTS idx_follow_requests_target ON follow_requests(target_id,status,created_at)',
    'CREATE INDEX IF NOT EXISTS idx_follows_following ON follows(following_id)',
    'CREATE INDEX IF NOT EXISTS idx_video_likes_video ON video_likes(video_id)'];
  const wantCols=[
    ['profiles','account_visibility',"TEXT NOT NULL DEFAULT 'public' CHECK(account_visibility IN ('public','followers','private'))"],
    ['videos','visibility',"TEXT NOT NULL DEFAULT 'public' CHECK(visibility IN ('public','followers','friends','private'))"],
    ['videos','moderation_status',"TEXT NOT NULL DEFAULT 'visible' CHECK(moderation_status IN ('visible','hidden'))"],
    ['comments','moderation_status',"TEXT NOT NULL DEFAULT 'visible' CHECK(moderation_status IN ('visible','hidden'))"]];
  const tables=['videos','follows','video_likes','comments','follow_requests','profiles'];
  const idxNames=['idx_follow_requests_target','idx_follows_following','idx_video_likes_video'];
  let st=await legacyProbe(env,tables,wantCols,idxNames);
  if(!st.tablesMissing.length&&!st.colsMissing.length&&!st.indexMissing.length)return;
  await legacyBatch(env,creates);
  st=await legacyProbe(env,tables,wantCols,idxNames);
  await legacyBatch(env,st.colsMissing.map(([t,c,ty])=>`ALTER TABLE ${t} ADD COLUMN ${c} ${ty}`));
})}
// Sichtbares Video fuer mich (7x "?" = meId, plus NO_BLOCK 2x): Creator echt/verifiziert/
// 18-120 Berlin/nicht gesperrt, nicht pausiert, kein Block in beide
// Richtungen, abspielbare URL, Konto-/Video-Sichtbarkeit. 'friends' =
// gegenseitiges Folgen. Eigenes Video ist fuer den Creator sichtbar.
function followableWhere(){
  return `${eligibleTarget()} AND (NOT ${flagSql122('p.dating_suspended')})
    AND COALESCE(p.account_visibility,'public')='public' AND ${NO_BLOCK_WITH_ME}`;
}
async function followableUser(env,meId,targetId){
  await ensureVisibilityColumns(env);
  return env.DB.prepare(`SELECT u.id FROM users u
    LEFT JOIN profiles p ON p.user_id=u.id
    WHERE u.id=? AND ${followableWhere()}`).bind(targetId,meId,meId).first();
}
// Zaehler nur von echt berechtigten Personen (Altlasten zaehlen nicht).
async function eligibleFollowerCount(env,targetId){
  // 130/8469: Duplikate/Selbst-Follow (Alt-DB) nicht doppelt.
  // 134/8868: Zahl nur echte Nutzer, Bots (🤖 Liste) zaehlen nicht.
  const r=await env.DB.prepare(`SELECT COUNT(DISTINCT fu.id) AS count FROM follows f
    JOIN users fu ON fu.id=f.follower_id WHERE f.following_id=? AND fu.id<>? AND ${eligibleTarget('fu')} AND ${notBotSql104('fu')}`)
    .bind(targetId,targetId).first();return r?r.count:0;
}
// Strikt: nur {<idField>,action}, echte Integer, Action-Enum. Fremde IDs
// (user_id/follower_id) werden abgelehnt, nie gelesen. Identitaet=Session.
async function readActionBody(request,idField,actions){
  // Snapshot 55 (KI8): Body-Kappe auch hier (request.json() lud
  // chunked Bodies unbegrenzt), Fehler ehrlich 413 statt 400/500.
  const capped=await readCappedBytes(request,MAX_BODY_BYTES);
  if(!capped.ok)return {error:json({ok:false,code:'body_too_large',error:'Anfrage zu groß.'},413)};
  if(capped.bytes.length&&(request.headers.get('content-type')||'').split(';')[0].trim().toLowerCase()!=='application/json')
    return {error:json({ok:false,code:'unsupported_media_type',error:'Bitte JSON senden.'},415)}; // Snapshot 60 (KI8, 1475)
  let body;try{body=JSON.parse(new TextDecoder().decode(capped.bytes))}catch(e){body=null}
  if(!body||typeof body!=='object'||Array.isArray(body)
     ||Object.keys(body).some(k=>k!==idField&&k!=='action')
     ||!actions.includes(body.action)
     ||!Number.isSafeInteger(body[idField])||body[idField]<1)
    return {error:json({ok:false,code:'body_invalid',error:'Ungültige Anfrage'},400)};
  return {body};
}
// Dating-Altersfilter strikt 18-120 (Runde 17): Altwerte normalisieren
// (99 war die alte Kappe, >120/Junk wird auf das erlaubte Fenster gebracht).
function normalizeAgePrefs(prefs){
  let ageMin=Number(prefs&&prefs.age_min),ageMax=Number(prefs&&prefs.age_max);
  ageMin=Number.isFinite(ageMin)?Math.min(120,Math.max(18,Math.trunc(ageMin))):18;
  ageMax=Number.isFinite(ageMax)?Math.min(120,Math.max(18,Math.trunc(ageMax))):120;
  if(ageMax<ageMin)ageMax=ageMin;
  return {...prefs,age_min:ageMin,age_max:ageMax};
}
// Dating-Opt-out (Runde 17): alle aktiven Matches sofort aufloesen
// (bestehendes Modell unmatched_at/unmatched_by wie Block/Unmatch).
// Chat/Inbox sind danach ueber myActiveMatch/Inbox-Gates zu; ein spaeteres
// Wieder-Einschalten belebt alte Matches nicht (UNIQUE-Paar bleibt).
function dissolveMatchesStmt(env,meId){
  return env.DB.prepare(`UPDATE matches SET unmatched_at=CURRENT_TIMESTAMP,unmatched_by=?
    WHERE unmatched_at IS NULL AND (user_a_id=? OR user_b_id=?)`).bind(meId,meId,meId);
}
async function getDatingPrefs(env,meId){
  // Keine automatische Dating-Einstellung: Zeile entsteht erst beim
  // ausdruecklichen Erstellen des Dating-Profils durch den Nutzer.
  const prefs=await env.DB.prepare('SELECT * FROM dating_preferences WHERE user_id=?').bind(meId).first();
  const p134=prefs||{looking_for_gender:'all',age_min:18,age_max:120,max_distance_km:50};p134.looking_for_gender={weiblich:'female','männlich':'male',divers:'diverse',female:'female',male:'male',diverse:'diverse',all:'all'}[p134.looking_for_gender]||'all';return normalizeAgePrefs(p134); // 134 DB weiblich/männlich/divers <-> UI female/male/diverse
}
// 130/8412: Undo-Stand aus DB (Reload verliert ihn nicht). Nur die
// letzte Entscheidung; Match mit Text/Voice/Anruf = nicht undo-faehig.
async function datingUndoState130(env,meId){
  try{
    const last=await env.DB.prepare(`SELECT to_user_id,liked,super_like
      FROM swipes WHERE from_user_id=?
      ORDER BY COALESCE(updated_at,created_at) DESC,rowid DESC LIMIT 1`) /*145/9925*/
      .bind(meId).first();
    if(!last)return {can_undo:false,last_swipe:null};
    const a=Math.min(meId,last.to_user_id),b=Math.max(meId,last.to_user_id);
    const match=await env.DB.prepare(`SELECT id FROM matches
      WHERE user_a_id=? AND user_b_id=? AND unmatched_at IS NULL`)
      .bind(a,b).first();
    let canUndo=true;
    if(match){
      const c=await env.DB.prepare(`SELECT
        (SELECT COUNT(*) FROM messages WHERE match_id=?) AS n`)
        .bind(match.id).first();
      if(Number(c&&c.n||0)>0)canUndo=false;
      if(canUndo){try{
        const v=await env.DB.prepare(`SELECT COUNT(*) AS n
          FROM dating_voice_messages WHERE match_id=?`).bind(match.id).first();
        if(Number(v&&v.n||0)>0)canUndo=false;
      }catch(e){if(!/no such table/i.test(String(e&&e.message||e)))canUndo=false}}
      if(canUndo){try{
        const v=await env.DB.prepare(`SELECT COUNT(*) AS n
          FROM dating_call_signals WHERE match_id=?`).bind(match.id).first();
        if(Number(v&&v.n||0)>0)canUndo=false;
      }catch(e){if(!/no such table/i.test(String(e&&e.message||e)))canUndo=false}}
    }
    return {can_undo:canUndo,last_swipe:{to_user_id:last.to_user_id,
      liked:strictFlag122(last.liked),super_like:strictFlag122(last.super_like)}}; /*147 Alt-Flag 'false' ist kein Like*/
  }catch(e){return {can_undo:false,last_swipe:null}}
}

// Snapshot 55 (KI8): ein Hash-Format in beiden Backends. Neue Hashes
// im pbkdf2$-Format von app.js (120k), Alt-Hashes (salt:hex, 100k)
// bleiben pruefbar - vorher konnte ein hier gesetztes Passwort im
// Router-Login (app.js) nie stimmen und umgekehrt. Vergleich immer
// timing-sicher, kaputter Hash kostet eine Dummy-PBKDF2-Runde.
const PBKDF2_ITER=120000;
const DUMMY_PASSWORD_HASH=`pbkdf2$${PBKDF2_ITER}$AAAAAAAAAAAAAAAAAAAAAA$AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA`;
const b64urlBytes=bytes=>{let bin='';for(const b of bytes)bin+=String.fromCharCode(b);return btoa(bin).replace(/\+/g,'-').replace(/\//g,'_').replace(/=+$/,'')};
const unb64urlBytes=s=>{s=s.replace(/-/g,'+').replace(/_/g,'/');while(s.length%4)s+='=';return Uint8Array.from(atob(s),c=>c.charCodeAt(0))};
async function pbkdf2Bits(password,saltBytes,iterations){const key=await crypto.subtle.importKey('raw',new TextEncoder().encode(password),'PBKDF2',false,['deriveBits']);return crypto.subtle.deriveBits({name:'PBKDF2',salt:saltBytes,iterations,hash:'SHA-256'},key,256)}
async function hashPassword(password){const salt=crypto.getRandomValues(new Uint8Array(16));const bits=await pbkdf2Bits(password,salt,PBKDF2_ITER);return `pbkdf2$${PBKDF2_ITER}$${b64urlBytes(salt)}$${b64urlBytes(new Uint8Array(bits))}`}
async function checkPassword(password,stored){
  // Snapshot 66 (KI8, 2076): wie app.js - >200 Zeichen kann nie
  // stimmen, Dummy-Runde statt PBKDF2 mit Riesen-Eingabe.
  if(typeof password!=='string'||password.length>200){
    try{await pbkdf2Bits('x',new Uint8Array(16),PBKDF2_ITER)}catch(_e){}
    return false}
  const pw=password;
  try{
    if(typeof stored==='string'&&stored.startsWith('pbkdf2$')){
      const [,iter,salt,hash]=stored.split('$');const iterations=Number(iter);
      if(!Number.isSafeInteger(iterations)||iterations<1000||iterations>1000000||!salt||!hash)throw new Error('bad_hash');
      const bits=await pbkdf2Bits(pw,unb64urlBytes(salt),iterations);
      return timingSafeEqual(b64urlBytes(new Uint8Array(bits)),hash);
    }
    if(typeof stored==='string'&&stored.includes(':')){
      const [salt,hash]=stored.split(':');
      if(!/^[A-Za-z0-9_-]{8,64}$/.test(salt||'')||!/^[0-9a-f]{64}$/.test(hash||''))throw new Error('bad_hash');
      const bits=await pbkdf2Bits(pw,new TextEncoder().encode(salt),100000);
      const hex=[...new Uint8Array(bits)].map(x=>x.toString(16).padStart(2,'0')).join('');
      return timingSafeEqual(hex,hash);
    }
    throw new Error('bad_hash');
  }catch(e){
    try{await pbkdf2Bits(pw,new Uint8Array(16),PBKDF2_ITER)}catch(_e){}
    return false;
  }
}
function escapeHtml(v){return String(v||'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]))}
async function sendEmail(env,email,name,subject,htmlBody){name=escapeHtml(name);
 if(/\.invalid\s*$/i.test(String(email||'')))return false; // 124: nie Mail an Test-Bot/.invalid
  const from=envValue(env,'EMAIL_FROM');
  try{
    const resendKey=envValue(env,'RESEND_API_KEY');
    if(resendKey&&from){
      const r=await fetch('https://api.resend.com/emails',{method:'POST',signal:AbortSignal.timeout(8000),headers:{authorization:`Bearer ${resendKey}`,'content-type':'application/json'},body:JSON.stringify({from,to:[email],subject,html:htmlBody})});
      return r.ok;
    }
    const brevoKey=envValue(env,'BREVO_API_KEY');
    if(brevoKey&&from){
      const r=await fetch('https://api.brevo.com/v3/smtp/email',{method:'POST',signal:AbortSignal.timeout(8000),headers:{'api-key':brevoKey,'content-type':'application/json'},body:JSON.stringify({sender:{name:'Flivanto',email:from},to:[{email,name}],subject,htmlContent:htmlBody})});
      return r.ok;
    }
  }catch(e){return false}
  return false;
}
async function sendVerificationEmail(env,email,name,link){
  return sendEmail(env,email,name,'Bitte bestätige deine Flivanto-Registrierung',`<h1>Willkommen bei Flivanto, ${escapeHtml(name)}!</h1><p>Bitte bestätige deine E-Mail-Adresse:</p><p><a href="${link}">E-Mail bestätigen</a></p><p>Öffne den Link auf einem beliebigen Gerät – danach bist du direkt in der App. Anmeldung ist auf mehreren Geräten erlaubt. Der Link ist 24 Stunden gültig und nur einmal nutzbar.</p><p>Diese E-Mail kann im Spam-Ordner landen. Warst du das nicht? Dann ignoriere sie.</p>`);
}
// --- Mehrere Geraete erlaubt (2026-12-31) ---
// 1 Geraet pro Account wurde entfernt: Anmeldung auf mehreren Geraeten
// ist erlaubt, keine Geraetewechsel-E-Mail, device_id ist nirgends
// Pflicht. Bestehende Sessions bleiben gueltig. Sicherheit bleibt:
// Session-Token nur als Hash, HttpOnly-Cookie, Login-Rate-Limit,
// "Ich bin kein Roboter", 18-120 (Europe/Berlin), E-Mail-Bestaetigung.
// Alte Geraetewechsel-Links aus frueheren E-Mails sind harmlos: Die
// Seite unten aendert nichts und widerruft keine Sessions.
// --- E-Mail-Bestaetigung Auto-Login ---
// GET aendert NICHTS (Mail-Scanner/Prefetch): nur Zwischenseite, die
// automatisch per POST bestaetigt. Kein Extra-Klick, kein Captcha,
// keine Checkbox (die gab es bei der Registrierung), keine Geraete-ID:
// Bestaetigung und Anmeldung gehen auf jedem Geraet.
function verifyEmailPage(token){
  return html(`<!doctype html><html lang="de"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><meta name="referrer" content="no-referrer"><title>Flivanto E-Mail bestätigen</title></head><body style="font-family:system-ui,sans-serif;max-width:480px;margin:40px auto;padding:0 16px;line-height:1.5">`+
  `<h1>E-Mail bestätigen</h1><p id="msg" aria-live="polite">Deine E-Mail-Adresse wird bestätigt …</p>`+
  `<p><button id="btn" style="padding:12px 20px;display:none">E-Mail bestätigen &amp; anmelden</button></p>`+
  `<script>const token=${JSON.stringify(token)};history.replaceState(null,'','/api/verify-email');`+
  `let done=false;async function go(){if(done)return;done=true;const msg=document.getElementById('msg'),btn=document.getElementById('btn');btn.style.display='none';msg.textContent='Deine E-Mail-Adresse wird bestätigt …';try{const r=await fetch('/api/verify-email',{method:'POST',credentials:'same-origin',headers:{'content-type':'application/json'},body:JSON.stringify({token})});const d=await r.json().catch(()=>({}));if(r.ok&&d.ok&&d.session){location.replace(d.redirect||'/?verified=1');return}msg.textContent=d.error||d.message||'Das hat nicht geklappt. Bitte melde dich an oder lasse dir eine neue Bestätigungs-E-Mail senden.';if(d.redirect){const a=document.createElement('a');a.href=d.redirect;a.textContent=' Jetzt anmelden';msg.appendChild(a)}}catch(e){msg.textContent='Verbindung fehlgeschlagen. Bitte erneut versuchen.';btn.style.display='';done=false}}`+
  `document.getElementById('btn').onclick=go;go();</script></body></html>`);
}
// 124: Social-Login-Code komplett entfernt (Hats). Alt-
// Artefakte raeumt revokeAccountArtifacts weiter auf.
async function revokeAccountArtifacts(env,targetId,includeIdentities){
  // P1-7: Sperre/Loeschung widerruft Social-Pending, Geraetewechsel-
  // und Bestaetigungs-Token explizit, unabhaengig von FK-Cascade im
  // Altbestand. Nur Tabellen/Spalten anfassen, die wirklich existieren,
  // damit eine Uralt-DB die Sperre nicht blockiert. Bei Loeschung
  // zusaetzlich Identitaeten + Geraetebindung (keine Waisen).
  const wanted=[
    ['social_pending_logins','existing_user_id','DELETE FROM social_pending_logins WHERE existing_user_id=?'],
    ['device_change_tokens','user_id','DELETE FROM device_change_tokens WHERE user_id=?'],
    ['email_verification_tokens','user_id','DELETE FROM email_verification_tokens WHERE user_id=?']
  ];
  if(includeIdentities)wanted.push(
    ['social_identities','user_id','DELETE FROM social_identities WHERE user_id=?'],
    ['social_link_events','user_id','DELETE FROM social_link_events WHERE user_id=?'],
    ['device_accounts','user_id','DELETE FROM device_accounts WHERE user_id=?']);
  const stmts=[];
  for(const [table,col,sql] of wanted){
    try{
      const cols=await tableColumns(env,table);
      if(cols&&cols.has(col))stmts.push(env.DB.prepare(sql).bind(targetId));
    }catch(e){}
  }
  return stmts;
}

// --- Shop / Konto-Guthaben ---
// Kauf nur mit vorhandenem Server-Guthaben (Coins oder Diamanten).
// Echtgeld-Aufladung ist ehrlich deaktiviert, bis PayPal/Stripe echt
// verbunden und per Webhook verifiziert sind: keine Fake-Zahlung.
// Kurse (Runde 27, Arbitrage-Fix): Wert 100 Coins = 1,49 EUR,
// 100 Diamanten = 1,00 EUR. Umtausch OHNE Mengenrabatt und mit Spread:
// Diamanten->Coins fair linear (149 Diamanten = 100 Coins, jedes Paket
// exakt grant*1,49), Coins->Diamanten schlechter als fair linear
// (75 Coins = 100 Diamanten statt fair 67,1; jedes Paket exakt
// grant*0,75). Ruecktausch gibt nie mehr als den Einsatz:
// 149 D -> 100 C -> 133,3 D bzw. 75 C -> 100 D -> 67,1 C (Produkt der
// Kurse 0,895 < 1, keine Paket-Kombination erzeugt Guthaben).
const COIN_EUR=0.0149,DIAMOND_EUR=0.01;
// 99: KEIN Mindestguthaben (auch nicht Haupt-Admin). Jeder
// Stand ist voll ausgebbar/tauschen bis exakt 0; Abbuchungen
// pruefen nur noch Stand>=Preis (nie negativ), Admin-Senkung
// nur Stand+Delta>=0. Keine Heilung/MAX-Anhebung irgendwo.
const SHOP_CATEGORIES=[
 {id:'coins',label:'Coins',icon:'🪙'} /* 120/7445: Pakete mit Diamanten bezahlt, kein Echtgeld-Aufladen */,
 {id:'diamonds',label:'Diamanten',icon:'💎'},
 {id:'gifts',label:'Geschenke',icon:'🎁'},
 {id:'premium',label:'Premium',icon:'⭐'},
 {id:'boosts',label:'Boosts',icon:'🚀'},
 {id:'profile_effects',label:'Profil-Effekte',icon:'✨'},
 {id:'live_effects',label:'Live-Effekte',icon:'🎥'}
];
const SHOP_CATALOG=[
 {id:'coins_100',category:'coins',name:'100 Coins',icon:'🪙',description:'Coins-Paket, bezahlt mit Diamanten.',price_diamonds:149,grant_type:'coins',grant_amount:100},
 {id:'coins_500',category:'coins',name:'500 Coins',icon:'🪙',description:'Coins-Paket, bezahlt mit Diamanten.',price_diamonds:745,grant_type:'coins',grant_amount:500},
 {id:'coins_1000',category:'coins',name:'1.000 Coins',icon:'🪙',description:'Coins-Paket, bezahlt mit Diamanten.',price_diamonds:1490,grant_type:'coins',grant_amount:1000},
 {id:'coins_5000',category:'coins',name:'5.000 Coins',icon:'🪙',description:'Coins-Paket, bezahlt mit Diamanten.',price_diamonds:7450,grant_type:'coins',grant_amount:5000},
 {id:'coins_10000',category:'coins',name:'10.000 Coins',icon:'🪙',description:'Coins-Paket, bezahlt mit Diamanten.',price_diamonds:14900,grant_type:'coins',grant_amount:10000},
 {id:'diamonds_100',category:'diamonds',name:'100 Diamanten',icon:'💎',description:'Diamanten-Paket, bezahlt mit Coins.',price_coins:75,grant_type:'diamonds',grant_amount:100},
 {id:'diamonds_500',category:'diamonds',name:'500 Diamanten',icon:'💎',description:'Diamanten-Paket, bezahlt mit Coins.',price_coins:375,grant_type:'diamonds',grant_amount:500},
 {id:'diamonds_1000',category:'diamonds',name:'1.000 Diamanten',icon:'💎',description:'Diamanten-Paket, bezahlt mit Coins.',price_coins:750,grant_type:'diamonds',grant_amount:1000},
 {id:'diamonds_5000',category:'diamonds',name:'5.000 Diamanten',icon:'💎',description:'Diamanten-Paket, bezahlt mit Coins.',price_coins:3750,grant_type:'diamonds',grant_amount:5000},
 {id:'diamonds_10000',category:'diamonds',name:'10.000 Diamanten',icon:'💎',description:'Diamanten-Paket, bezahlt mit Coins.',price_coins:7500,grant_type:'diamonds',grant_amount:10000},
 {id:'gift_rose',category:'gifts',name:'Rose',icon:'🌹',description:'Altes Geschenk aus früherer Version, nicht mehr versendbar und im Shop nicht kaufbar. Echte Geschenke gibt es nur im Live.',price_coins:1,price_diamonds:2,grant_type:'entitlement',grant_amount:1,purchasable:false,effect_status:'live_only'},
 {id:'gift_heart',category:'gifts',name:'Herz',icon:'❤️',description:'Altes Geschenk aus früherer Version, nicht mehr versendbar und im Shop nicht kaufbar. Echte Geschenke gibt es nur im Live.',price_coins:5,price_diamonds:8,grant_type:'entitlement',grant_amount:1,purchasable:false,effect_status:'live_only'},
 {id:'gift_fire',category:'gifts',name:'Feuer',icon:'🔥',description:'Altes Geschenk aus früherer Version, nicht mehr versendbar und im Shop nicht kaufbar. Echte Geschenke gibt es nur im Live.',price_coins:20,price_diamonds:30,grant_type:'entitlement',grant_amount:1,purchasable:false,effect_status:'live_only'},
 {id:'gift_crown',category:'gifts',name:'Stern',icon:'⭐',description:'Altes Geschenk aus früherer Version, nicht mehr versendbar und im Shop nicht kaufbar. Echte Geschenke gibt es nur im Live.',price_coins:100,price_diamonds:149,grant_type:'entitlement',grant_amount:1,purchasable:false,effect_status:'live_only'},
 {id:'gift_rocket',category:'gifts',name:'Rakete',icon:'🚀',description:'Altes Geschenk aus früherer Version, nicht mehr versendbar und im Shop nicht kaufbar. Echte Geschenke gibt es nur im Live.',price_coins:1000,price_diamonds:1490,grant_type:'entitlement',grant_amount:1,purchasable:false,effect_status:'live_only'},
 {id:'gift_castle',category:'gifts',name:'Schloss',icon:'🏰',description:'Altes Geschenk aus früherer Version, nicht mehr versendbar und im Shop nicht kaufbar. Echte Geschenke gibt es nur im Live.',price_coins:5000,price_diamonds:7450,grant_type:'entitlement',grant_amount:1,purchasable:false,effect_status:'live_only'},
 {id:'premium_7d',category:'premium',name:'Premium 7 Tage',icon:'⭐',description:'⭐ Premium-Zeichen am Namen in Dating, Profil und Live, bis zu 5 Super-Herzen pro Tag statt 1 und bis zu 50 Dating-Profile pro Laden statt 20 und im Dating siehst du, wer dich mag (Wer mag mich). Gilt 7 Tage ab Kauf; Wiederkauf verlängert die Premium-Zeit.',price_coins:700,price_diamonds:1043,grant_type:'entitlement',grant_amount:1,duration_days:7},
 {id:'premium_30d',category:'premium',name:'Premium 30 Tage',icon:'⭐',description:'⭐ Premium-Zeichen am Namen in Dating, Profil und Live, bis zu 5 Super-Herzen pro Tag statt 1 und bis zu 50 Dating-Profile pro Laden statt 20 und im Dating siehst du, wer dich mag (Wer mag mich). Gilt 30 Tage ab Kauf; Wiederkauf verlängert die Premium-Zeit.',price_coins:2000,price_diamonds:2980,grant_type:'entitlement',grant_amount:1,duration_days:30},
 {id:'premium_90d',category:'premium',name:'Premium 90 Tage',icon:'⭐',description:'⭐ Premium-Zeichen am Namen in Dating, Profil und Live, bis zu 5 Super-Herzen pro Tag statt 1 und bis zu 50 Dating-Profile pro Laden statt 20 und im Dating siehst du, wer dich mag (Wer mag mich). Gilt 90 Tage ab Kauf; Wiederkauf verlängert die Premium-Zeit.',price_coins:5000,price_diamonds:7450,grant_type:'entitlement',grant_amount:1,duration_days:90},
 {id:'boost_profile_24h',category:'boosts',name:'Profil-Boost 24 Stunden',icon:'🚀',description:'24 Stunden: Dein Profil wird in Dating-Entdecken und „In der Nähe“ innerhalb derselben Entfernungsstufe vor Profilen ohne Boost einsortiert.',price_coins:300,price_diamonds:447,grant_type:'entitlement',grant_amount:1,duration_days:1},
 {id:'boost_dating_7d',category:'boosts',name:'Dating-Boost 7 Tage',icon:'💘',description:'7 Tage: Dein Profil wird in Dating-Entdecken innerhalb derselben Entfernungsstufe vor Profilen ohne Boost einsortiert.',price_coins:800,price_diamonds:1192,grant_type:'entitlement',grant_amount:1,duration_days:7},
 {id:'highlight_profile_7d',category:'profile_effects',name:'Profil-Highlight 7 Tage',icon:'✨',description:'7 Tage: Dein Dating-Profil wird mit Highlight-Rahmen und ✨-Zeichen hervorgehoben. Nur Optik, keine garantierten Matches, Basis bleibt gratis.',price_coins:350,price_diamonds:522,grant_type:'entitlement',grant_amount:1,duration_days:7}, /*147/10153 Highlight-Extra echt auf Dating-Karte*/
 {id:'profile_frame_neon',category:'profile_effects',name:'Neon-Profilrahmen',icon:'✨',description:'30 Tage: ✨ Neon-Zeichen und Leucht-Effekt an deinem Namen in Dating, Profil und Live.',price_coins:250,price_diamonds:373,grant_type:'entitlement',grant_amount:1,duration_days:30},
 {id:'profile_name_flame',category:'profile_effects',name:'Flammen-Name',icon:'🔥',description:'30 Tage: 🔥 Flammen-Zeichen und Feuer-Farbe an deinem Namen in Dating, Profil und Live.',price_coins:400,price_diamonds:596,grant_type:'entitlement',grant_amount:1,duration_days:30},
 {id:'profile_badge_king',category:'profile_effects',name:'Stern-Abzeichen',icon:'🌟',description:'30 Tage: 🌟 Stern-Abzeichen an deinem Namen in Dating, Profil und Live.',price_coins:1000,price_diamonds:1490,grant_type:'entitlement',grant_amount:1,duration_days:30},
 {id:'live_hearts',category:'live_effects',name:'Herz-Regen Live-Effekt',icon:'💖',description:'30 Tage: Herz-Regen-Effekt in deinem echten Live.',price_coins:300,price_diamonds:447,grant_type:'entitlement',grant_amount:1,duration_days:30,effect_status:'active'},
 {id:'live_fire',category:'live_effects',name:'Feuer Live-Effekt',icon:'🔥',description:'30 Tage: Feuer-Effekt in deinem echten Live.',price_coins:500,price_diamonds:745,grant_type:'entitlement',grant_amount:1,duration_days:30,effect_status:'active'},
 {id:'live_crown',category:'live_effects',name:'Stern Live-Effekt',icon:'⭐',description:'30 Tage: Stern-Effekt in deinem echten Live.',price_coins:1500,price_diamonds:2235,grant_type:'entitlement',grant_amount:1,duration_days:30,effect_status:'active'}
];
// 147/10154: keine Echtgeld-Paketpreise mehr im Code/Katalog,
// solange Topup ehrlich aus ist (kein Fake-Kauf, keine Preis-
// versprechen). Anbieter nur als geplant/nicht aktiv.
async function ensureShopTables(env){return legacyEnsureOnce(env,'shop',async()=>{
 const creates=[
  'CREATE TABLE IF NOT EXISTS wallets (user_id INTEGER PRIMARY KEY REFERENCES users(id) ON DELETE CASCADE,coins INTEGER NOT NULL DEFAULT 0 CHECK(coins>=0),diamonds REAL NOT NULL DEFAULT 0 CHECK(diamonds>=0),updated_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP)',
  `CREATE TABLE IF NOT EXISTS shop_purchases (id INTEGER PRIMARY KEY AUTOINCREMENT,user_id INTEGER NOT NULL REFERENCES users(id) ON DELETE CASCADE,item_id TEXT NOT NULL,category TEXT NOT NULL,pay_currency TEXT NOT NULL CHECK(pay_currency IN ('coins','diamonds')),price_amount REAL NOT NULL CHECK(price_amount>0),grant_type TEXT NOT NULL,grant_amount REAL NOT NULL CHECK(grant_amount>0),idempotency_key TEXT NOT NULL,applied INTEGER NOT NULL DEFAULT 0 CHECK(applied IN (0,1)),created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP,UNIQUE(user_id,idempotency_key))`,
  'CREATE INDEX IF NOT EXISTS idx_shop_purchases_user_created ON shop_purchases(user_id,created_at)',
  `CREATE TABLE IF NOT EXISTS user_entitlements (user_id INTEGER NOT NULL REFERENCES users(id) ON DELETE CASCADE,item_id TEXT NOT NULL,category TEXT NOT NULL,quantity INTEGER NOT NULL DEFAULT 0 CHECK(quantity>=0),expires_at TEXT,updated_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP,PRIMARY KEY(user_id,item_id))`,
  // Runde 25: echter Geschenke-Versand. applied=0/1 macht Verbrauch
  // idempotent (Retry/Race verbraucht nie ein zweites Geschenk).
  `CREATE TABLE IF NOT EXISTS gift_events (id INTEGER PRIMARY KEY AUTOINCREMENT,sender_id INTEGER NOT NULL REFERENCES users(id) ON DELETE CASCADE,receiver_id INTEGER NOT NULL REFERENCES users(id) ON DELETE CASCADE,item_id TEXT NOT NULL,idempotency_key TEXT NOT NULL,applied INTEGER NOT NULL DEFAULT 0 CHECK(applied IN (0,1)),created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP,UNIQUE(sender_id,idempotency_key),CHECK(sender_id<>receiver_id))`,
  'CREATE INDEX IF NOT EXISTS idx_gift_events_receiver_created ON gift_events(receiver_id,created_at DESC,id DESC)',
  'CREATE INDEX IF NOT EXISTS idx_user_entitlements_expiry ON user_entitlements(expires_at)',
  // Snapshot 26: Claim-Tabellen fuer bezahlte Live-Extras und Admin-
  // Wallet-Adjustments. applied 0->2->1 + claim_token macht Abbuchung
  // und Wirkung atomar/idempotent (Retry bucht nie doppelt, Wirkung
  // gibt es nie ohne Abbuchung).
  `CREATE TABLE IF NOT EXISTS live_extra_charges (id INTEGER PRIMARY KEY AUTOINCREMENT,user_id INTEGER NOT NULL REFERENCES users(id) ON DELETE CASCADE,room_id TEXT NOT NULL,action TEXT NOT NULL CHECK(action IN ('boost','fog','hammer','time')),coins INTEGER NOT NULL CHECK(coins>0),idempotency_key TEXT NOT NULL,claim_token TEXT NOT NULL,applied INTEGER NOT NULL DEFAULT 0 CHECK(applied IN (0,1,2)),created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP,UNIQUE(user_id,idempotency_key))`,
  `CREATE TABLE IF NOT EXISTS wallet_transactions (id INTEGER PRIMARY KEY AUTOINCREMENT,user_id INTEGER NOT NULL REFERENCES users(id) ON DELETE CASCADE,kind TEXT NOT NULL,coins_delta INTEGER NOT NULL DEFAULT 0,diamonds_delta INTEGER NOT NULL DEFAULT 0,coins_after INTEGER,diamonds_after INTEGER,idempotency_key TEXT,meta TEXT NOT NULL DEFAULT '{}',created_at TEXT NOT NULL DEFAULT (datetime('now')))`,
  'CREATE UNIQUE INDEX IF NOT EXISTS idx_wallet_tx_idem ON wallet_transactions(user_id,idempotency_key) WHERE idempotency_key IS NOT NULL',
  `CREATE TABLE IF NOT EXISTS admin_wallet_adjustments (id INTEGER PRIMARY KEY AUTOINCREMENT,actor_id INTEGER NOT NULL,target_user_id INTEGER NOT NULL,currency TEXT NOT NULL CHECK(currency IN ('coins','diamonds')),delta INTEGER NOT NULL CHECK(delta<>0),idempotency_key TEXT NOT NULL,claim_token TEXT NOT NULL,applied INTEGER NOT NULL DEFAULT 0 CHECK(applied IN (0,1,2)),created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP,UNIQUE(actor_id,idempotency_key))`
 ];
 // 99: gesund = 1 Probe (applied/cancelled_at inklusive),
 // Heilung gebatcht statt ~14 sequenzieller Calls.
 const tables=['wallets','shop_purchases','user_entitlements','gift_events','live_extra_charges','wallet_transactions','admin_wallet_adjustments'];
 const wantCols=[['shop_purchases','applied','INTEGER NOT NULL DEFAULT 0 CHECK(applied IN (0,1))'],
   ['user_entitlements','cancelled_at','TEXT']];
 const idxNames=['idx_shop_purchases_user_created','idx_gift_events_receiver_created','idx_user_entitlements_expiry','idx_wallet_tx_idem'];
 let st=await legacyProbe(env,tables,wantCols,idxNames);
 // 147/10153: Alt-Trigger134 kennt Highlight nicht (Kauf 503) -
 // einmal je Isolate durch 147-Trigger ersetzen (Allowlist+
 // Highlight), Bestand unveraendert.
 const healEnt147=async()=>{try{await legacyBatch(env,[
   'DROP TRIGGER IF EXISTS trg_entitlements_guard134_ins',
   'DROP TRIGGER IF EXISTS trg_entitlements_guard134_upd',
   "CREATE TRIGGER IF NOT EXISTS trg_entitlements_guard147_ins\nBEFORE INSERT ON user_entitlements\nWHEN typeof(NEW.user_id)<>'integer' OR NEW.user_id<=0\n  OR NOT EXISTS(SELECT 1 FROM users u WHERE u.id=NEW.user_id)\n  OR NEW.category NOT IN ('premium','boosts','profile_effects','live_effects','gifts')\n  OR typeof(NEW.quantity) NOT IN ('integer','real')\n  OR NEW.quantity<0 OR NEW.quantity>9007199254740991\n  OR NEW.quantity<>CAST(NEW.quantity AS INTEGER)\n  OR (NEW.category='premium' AND NEW.quantity>0 AND NEW.item_id NOT IN ('premium_7d','premium_30d','premium_90d'))\n  OR (NEW.category='boosts' AND NEW.quantity>0 AND NEW.item_id NOT IN ('boost_profile_24h','boost_dating_7d'))\n  OR (NEW.category='profile_effects' AND NEW.quantity>0 AND NEW.item_id NOT IN ('profile_frame_neon','profile_name_flame','profile_badge_king','highlight_profile_7d'))\n  OR (NEW.category='live_effects' AND NEW.quantity>0 AND NEW.item_id NOT IN ('live_hearts','live_fire','live_crown'))\n  OR (NEW.category IN ('premium','boosts','profile_effects','live_effects') AND NEW.quantity>0 AND datetime(NEW.expires_at) IS NULL)\n  OR (NEW.cancelled_at IS NOT NULL AND datetime(NEW.cancelled_at) IS NULL)\nBEGIN SELECT RAISE(ABORT,'entitlement_invalid147'); END",
   "CREATE TRIGGER IF NOT EXISTS trg_entitlements_guard147_upd\nBEFORE UPDATE ON user_entitlements\nWHEN (NEW.user_id<>OLD.user_id AND NOT EXISTS(SELECT 1 FROM users u WHERE u.id=NEW.user_id))\n  OR NEW.category NOT IN ('premium','boosts','profile_effects','live_effects','gifts')\n  OR typeof(NEW.quantity) NOT IN ('integer','real')\n  OR NEW.quantity<0 OR NEW.quantity>9007199254740991\n  OR NEW.quantity<>CAST(NEW.quantity AS INTEGER)\n  OR (NEW.category='premium' AND NEW.quantity>0 AND NEW.item_id NOT IN ('premium_7d','premium_30d','premium_90d'))\n  OR (NEW.category='boosts' AND NEW.quantity>0 AND NEW.item_id NOT IN ('boost_profile_24h','boost_dating_7d'))\n  OR (NEW.category='profile_effects' AND NEW.quantity>0 AND NEW.item_id NOT IN ('profile_frame_neon','profile_name_flame','profile_badge_king','highlight_profile_7d'))\n  OR (NEW.category='live_effects' AND NEW.quantity>0 AND NEW.item_id NOT IN ('live_hearts','live_fire','live_crown'))\n  OR (NEW.category IN ('premium','boosts','profile_effects','live_effects') AND NEW.quantity>0 AND datetime(NEW.expires_at) IS NULL)\n  OR (NEW.cancelled_at IS NOT NULL AND datetime(NEW.cancelled_at) IS NULL)\nBEGIN SELECT RAISE(ABORT,'entitlement_invalid147'); END;"]);}catch(e){}};
 if(!st.tablesMissing.length&&!st.colsMissing.length&&!st.indexMissing.length){await healEnt147();return;}
 await legacyBatch(env,creates);
 st=await legacyProbe(env,tables,wantCols,idxNames);
 await legacyBatch(env,st.colsMissing.map(([t,c,ty])=>`ALTER TABLE ${t} ADD COLUMN ${c} ${ty}`));
 await healEnt147();
})}
// 153/KI25 (12141-12150): EINZIGE Quelle der Abo-Stufen in
// legacy.js (vorher 2 Kopien: Wallet + Shop-Katalog -
// Drift-Gefahr). Geplant, NICHT kaufbar: Echtgeld aus, es
// wird nichts abgebucht und keine Coins gutgeschrieben.
// Free ist die echte Basis; Plus/Premium/VIP nur geplant.
// 153/12151-12152 (KI26): status/granted_now ehrlich dazu,
// VIP aktuell kein eigenes kaufbares Produkt (s. walletView).
const PAYWALL_TIERS153 = Object.freeze([
  Object.freeze({ id: 'free', label: 'Free', price_eur_month: 0, coins_bonus: 0, boost: false, super_like_per_day: 1, verification_free: true, planned: false, purchasable: false, real_money_enabled: false, status: 'active_free', granted_now: true /*153/12151 KI26*/ }),
  Object.freeze({ id: 'plus', label: 'Plus', price_eur_month: 9.99, coins_bonus: 500, boost: true, super_like_per_day: 5, verification_free: true, planned: true, purchasable: false, real_money_enabled: false, status: 'planned_not_active', granted_now: false, coins_bonus_granted_now: 0 /*153/12151 KI26: geplant, nichts gewaehrt*/ }),
  Object.freeze({ id: 'premium', label: 'Premium', price_eur_month_min: 19.99, price_eur_month_max: 24.99, coins_bonus: 1500, boost: true, super_like_per_day: 10, verification_free: true, planned: true, purchasable: false, real_money_enabled: false, status: 'planned_not_active', granted_now: false, coins_bonus_granted_now: 0 /*153/12151 KI26: geplant, nichts gewaehrt*/ }),
  Object.freeze({ id: 'vip', label: 'VIP', price_eur_month_min: 39.99, price_eur_month_max: 49.99, coins_bonus: 4000, boost: true, super_like_per_day: 25, verification_free: true, planned: true, purchasable: false, real_money_enabled: false, status: 'planned_not_active', granted_now: false, coins_bonus_granted_now: 0 /*153/12151 KI26: geplant, nichts gewaehrt*/ }),
]);
function walletView(w,user){ // 110/6453: user nur fuer Spread wie Tausch-API
 // 110/6453: negativ/Hex/Text ist nie Fake-0/16 (Admin-Liste
 // rief walletView roh) - unbekannt=null, Stand unveraendert.
 // Alles benutzbar bis exakt 0, kein Schutz/Floor/Refill.
 const balOk=v=>(typeof v==='number'&&Number.isFinite(v))||(typeof v==='string'&&/^[+-]?(\d+(\.\d*)?|\.\d+)([eE][+-]?\d+)?$/.test(v.trim()));
 const okC=balOk(w?.coins)&&Number.isInteger(Number(w.coins))&&Number(w.coins)>=0&&Number(w.coins)<=Number.MAX_SAFE_INTEGER; // 134/8863 Bruch-Coins unbekannt, nie spendable
 const okD=balOk(w?.diamonds)&&Number(w.diamonds)>=0&&Number(w.diamonds)<=Number.MAX_SAFE_INTEGER;
 const coins=okC?Number(w.coins):null,diamonds=okD?Number(w.diamonds):null;
 const coinsEur=coins==null?null:Math.round(coins*COIN_EUR*100)/100,diamondsEur=diamonds==null?null:Math.round(diamonds*DIAMOND_EUR*100)/100;
 // 99: alles ausgebbar/tauschen bis 0, nichts geschuetzt.
 // Felder bleiben fuer Frontend-Kompatibilitaet, Werte ehrlich:
 // spendable/exchangeable = voller Stand (nie negativ angezeigt),
 // protected/floor = 0.
 const spendableCoins=coins,spendableDiamonds=diamonds;
 const totalEur=(coinsEur==null||diamondsEur==null)?null:Math.round((coinsEur+diamondsEur)*100)/100;
 return {coins,diamonds,coins_eur:coinsEur,diamonds_eur:diamondsEur,total_eur:totalEur,coin_eur_rate:COIN_EUR,diamonds_per_euro:100,real_money_topup_enabled:false,
  /* 145/9984: wie app.js walletView - Katalog-Wallet meldete
     die Premium-Kauf-Felder gar nicht, ein Leser musste
     'nicht kaufbar' raten. Extras per Coins/Diamanten kaufbar,
     Echtgeld aus, Basis gratis. */
  premium_purchase_enabled:true,premium_extras_purchase_enabled:true,
  premium_purchase_currency:'coins_or_diamonds',
  premium_real_money_purchase_enabled:false,
  premium_extras_only:true,premium_required_for_basic:false,
  vip_separate_product: false, vip_is_premium_alias: true, vip_planned_separate_tier: true, vip_currently_purchasable: false /*153/12152 VIP aktuell kein eigenes kaufbares Produkt, nur geplante Stufe*/, /*150 Abo-Stufen, Echtgeld aus*/
  paywall_tiers150: PAYWALL_TIERS153, /*153/KI25 einzige Quelle + KI26 Statusfelder*/
      paywall_real_money_enabled: false, verification_free: true,
  extras_available:['wer_mag_mich','super_herzen','boost','highlight'],
  spendable_coins:spendableCoins,spendable_diamonds:spendableDiamonds,
  protected_coins:0,protected_diamonds:0,
  exchangeable_coins:spendableCoins,exchangeable_diamonds:spendableDiamonds,
  floor_total_eur:0,protected_total_eur:0,
  spendable_total_eur:totalEur,
  // 110/6453: Spread wie app.js walletExchange (Haupt-Admin
  // fair 0, sonst 10) - Katalog widersprach der Tausch-API.
  exchange_spread_percent:isMainAdmin(user)?0:10};
}
async function loadWallet(env,userId,user){ // 110/6453: user nur Spread, Wallet ohne Floor fuer alle
 await ensureShopTables(env);
 await env.DB.prepare('INSERT OR IGNORE INTO wallets (user_id) VALUES (?)').bind(userId).run();
 // 99: keine Heilung/Anhebung - DB-Stand ist der Stand
 // (fehlende Zeile oben = ehrlich 0, nie ein Startguthaben).
 const w=await env.DB.prepare('SELECT coins,diamonds FROM wallets WHERE user_id=?').bind(userId).first();
 // Snapshot 91 (KI10): fehlende/kaputte Wallet nie als 0-Guthaben
 // melden (Fake-Senkung) - ehrlich Fehler wie app.js wallet_unavailable.
 /* 108/6253: negativ/kaputt/Hex-Text ist nie Fake-0 und nie
    Guthaben - ehrlich unavailable, Stand bleibt unveraendert.
    Alles bis exakt 0 geht, nie negativ (wie app.js). */
 const balOk108=v=>(typeof v==='number'&&Number.isFinite(v))
   ||(typeof v==='string'&&/^[+-]?(\d+(\.\d*)?|\.\d+)([eE][+-]?\d+)?$/.test(v.trim()));
 if(!w||!balOk108(w.coins)||!balOk108(w.diamonds)
   ||!Number.isInteger(Number(w.coins)) // 134/8863
   ||Number(w.coins)<0||Number(w.diamonds)<0
   ||Number(w.coins)>Number.MAX_SAFE_INTEGER
   ||Number(w.diamonds)>Number.MAX_SAFE_INTEGER)
   throw new Error('wallet_unavailable');
 return walletView(w,user);
}
// Wallet-Transaktionen/Belohnungen: nur echte, angewandte Buchungen
// des eigenen Kontos (Session). Keine erfundenen Belohnungen; normale
// Nutzer ohne Buchungen bekommen ehrlich 0 / leere Liste.
async function loadWalletTransactions(env,userId){
 await ensureShopTables(env);
 try{await ensureLiveTables(env)}catch(e){}
 const safe=async p=>{try{const r=await p;return r.results||[]}catch(e){return[]}};
 let [shop,liveIn,liveOut,giftIn,giftOut,ledger,extras,treasure]=await Promise.all([
  safe(env.DB.prepare('SELECT id,item_id,category,pay_currency,price_amount,grant_type,grant_amount,created_at FROM shop_purchases WHERE user_id=? AND applied=1 ORDER BY created_at DESC,id DESC LIMIT 101').bind(userId).all()),
  safe(env.DB.prepare('SELECT g.id,g.gift_name,g.coins,g.diamonds,g.created_at,u.username AS from_username FROM live_gift_events g LEFT JOIN users u ON u.id=g.sender_id WHERE g.host_id=? AND g.applied=1 ORDER BY g.created_at DESC,g.id DESC LIMIT 31').bind(userId).all()),
  safe(env.DB.prepare('SELECT g.id,g.gift_name,g.coins,g.diamonds,g.created_at,u.username AS to_username FROM live_gift_events g LEFT JOIN users u ON u.id=g.host_id WHERE g.sender_id=? AND g.applied=1 ORDER BY g.created_at DESC,g.id DESC LIMIT 31').bind(userId).all()),
  safe(env.DB.prepare('SELECT g.id,g.item_id,g.created_at,u.username AS from_username FROM gift_events g LEFT JOIN users u ON u.id=g.sender_id WHERE g.receiver_id=? AND g.applied=1 ORDER BY g.created_at DESC,g.id DESC LIMIT 31').bind(userId).all()),
  safe(env.DB.prepare('SELECT g.id,g.item_id,g.created_at,u.username AS to_username FROM gift_events g LEFT JOIN users u ON u.id=g.receiver_id WHERE g.sender_id=? AND g.applied=1 ORDER BY g.created_at DESC,g.id DESC LIMIT 31').bind(userId).all()),
  // Snapshot 42: Ledger (Tausch/Admin/Schatztruhe-Einsatz+Refund/Live-Abo
  // Host-Gutschrift) + Live-Extras + Truhen-Claims fehlten im Export.
  safe(env.DB.prepare('SELECT id,kind,coins_delta,diamonds_delta,created_at FROM wallet_transactions WHERE user_id=? ORDER BY id DESC LIMIT 201').bind(userId).all()),
  safe(env.DB.prepare('SELECT id,action,coins,created_at FROM live_extra_charges WHERE user_id=? AND applied=1 ORDER BY id DESC LIMIT 101').bind(userId).all()),
  safe(env.DB.prepare('SELECT coins,created_at FROM live_treasure_claims WHERE user_id=? AND applied=1 ORDER BY created_at DESC LIMIT 101').bind(userId).all())
 ]);
 // LIMIT+1-Probe: exakt am Limit ist NICHT gekuerzt.
 const sourceTruncated=shop.length>100||liveIn.length>30||liveOut.length>30||giftIn.length>30||giftOut.length>30||ledger.length>200||extras.length>100||treasure.length>100;
 shop=shop.slice(0,100);liveIn=liveIn.slice(0,30);liveOut=liveOut.slice(0,30);giftIn=giftIn.slice(0,30);giftOut=giftOut.slice(0,30);ledger=ledger.slice(0,200);extras=extras.slice(0,100);treasure=treasure.slice(0,100);
 const itemName=id=>(SHOP_CATALOG.find(x=>x.id===id)||{}).name||safePublicText(id,60,'Artikel','gift');
 const transactions=[];
 for(const r of shop){
  const t={id:'shop-'+r.id,kind:'shop',kind_group:(r.category==='premium'?'abo':r.category==='boosts'?'boost':'shop'),title:'Shop: '+itemName(r.item_id),detail:'Kauf im Flivanto Shop',coins_delta:0,diamonds_delta:0,created_at:r.created_at};
  if(r.pay_currency==='coins')t.coins_delta-=Number(r.price_amount||0);else t.diamonds_delta-=Number(r.price_amount||0);
  if(r.grant_type==='coins')t.coins_delta+=Number(r.grant_amount||0);
  if(r.grant_type==='diamonds')t.diamonds_delta+=Number(r.grant_amount||0);
  transactions.push(t);
 }
 for(const r of liveIn){transactions.push({id:'live-'+r.id,kind:'live_reward',kind_group:'live',title:'LIVE-Belohnung: '+safePublicText(r.gift_name,60,'Geschenk','gift'),detail:'Geschenk im Live'+(r.from_username?' von @'+safeUsername(r.from_username):''),coins_delta:0,diamonds_delta:Number(r.diamonds||0),created_at:r.created_at})}
 for(const r of liveOut)transactions.push({id:'live-'+r.id,kind:'live_gift_sent',kind_group:'live',title:'Geschenk im Live gesendet: '+safePublicText(r.gift_name,60,'Geschenk','gift'),detail:'Nur im Live'+(r.to_username?' an @'+safeUsername(r.to_username):''),coins_delta:-Number(r.coins||0),diamonds_delta:0,created_at:r.created_at});
 for(const r of giftIn)transactions.push({id:'gift-'+r.id,kind:'gift_received',kind_group:'live',title:'Geschenk erhalten: '+itemName(r.item_id),detail:r.from_username?'Von @'+safeUsername(r.from_username):'',coins_delta:0,diamonds_delta:0,created_at:r.created_at});
 for(const r of giftOut)transactions.push({id:'gift-'+r.id,kind:'gift_sent',kind_group:'live',title:'Geschenk gesendet: '+itemName(r.item_id),detail:r.to_username?'An @'+safeUsername(r.to_username):'',coins_delta:0,diamonds_delta:0,created_at:r.created_at});
 const ledgerTitle={exchange:'Tausch Coins/Diamanten',admin_adjust:'Admin-Anpassung',live_treasure_create:'Schatztruhe im Live erstellt',live_treasure_refund:'Schatztruhe-Rest zurück',live_subscription_received:'Live-Abo erhalten'};
 for(const r of ledger)transactions.push({id:'ledger-'+r.id,kind:r.kind,kind_group:'wallet',title:ledgerTitle[r.kind]||'Wallet-Buchung',detail:'',coins_delta:Number(r.coins_delta||0),diamonds_delta:Number(r.diamonds_delta||0),created_at:r.created_at});
 for(const r of extras)transactions.push({id:'extra-'+r.id,kind:'live_extra',kind_group:'live',title:'Live-Extra: '+safePublicText(r.action,60,'','gift'),detail:'',coins_delta:-Number(r.coins||0),diamonds_delta:0,created_at:r.created_at});
 for(const r of treasure)transactions.push({id:'treasure-'+r.created_at+'-'+r.coins,kind:'live_treasure',kind_group:'live',title:'Schatztruhe im Live',detail:'',coins_delta:Number(r.coins||0),diamonds_delta:0,created_at:r.created_at});
 // Zeitformate normalisieren (ISO-T vs. Leerzeichen), sonst falsche Ordnung.
 transactions.sort((x,y)=>String(y.created_at||'').replace(' ','T').localeCompare(String(x.created_at||'').replace(' ','T')));
 /* 149/10358: Rewards waren Summen/Zahlen nur der neuesten
    30 Zeilen, als Gesamt verkauft (Fake-Zahl ab 31 Geschenken),
    und bei fehlender Tabelle still 0. Jetzt echte Aggregate
    ueber alle angewandten Zeilen, unbekannt ehrlich null. */
 const agg149=async sql=>{try{const r=await env.DB.prepare(sql).bind(userId).first();
   const n=Number(r&&r.n),s=Number(r&&r.s);
   return Number.isSafeInteger(n)&&n>=0&&Number.isFinite(s)&&s>=0
     ?{n,s}:null}catch(e){return null}};
 const liveAgg149=await agg149("SELECT COUNT(*) AS n,COALESCE(SUM(CASE WHEN typeof(diamonds) IN ('integer','real') AND diamonds>=0 THEN diamonds ELSE 0 END),0) AS s FROM live_gift_events WHERE host_id=? AND applied=1");
 const giftAgg149=await agg149("SELECT COUNT(*) AS n,0 AS s FROM gift_events WHERE receiver_id=? AND applied=1");
 const rewards={received_diamonds:liveAgg149?Math.round(liveAgg149.s*100)/100:null,
  received_eur:liveAgg149?Math.round(liveAgg149.s*DIAMOND_EUR*100)/100:null,
  live_gifts_received:liveAgg149?liveAgg149.n:null,
  gifts_received:giftAgg149?giftAgg149.n:null};
 // Snapshot 47: Kappung ehrlich melden (Quelle am Limit oder >200 gesamt).
 const truncated=sourceTruncated||transactions.length>200;
 return {transactions:transactions.slice(0,200),truncated,rewards};
}
async function loadInventory(env,userId){
 await ensureShopTables(env);
 // 134/8864: Bruch-Menge/'Premium'-Kategorie nie aktiv.
 const rows=await env.DB.prepare("SELECT item_id,category,quantity,expires_at,updated_at,(typeof(quantity) IN ('integer','real') AND quantity>=1 AND quantity=CAST(quantity AS INTEGER) AND category IN ('premium','boosts','profile_effects','live_effects','gifts') AND (CASE WHEN category IN ('premium','boosts','profile_effects','live_effects') THEN datetime(expires_at) IS NOT NULL AND datetime(expires_at)>datetime('now') ELSE expires_at IS NULL OR (datetime(expires_at) IS NOT NULL AND datetime(expires_at)>datetime('now')) END)) AS active FROM user_entitlements WHERE user_id=? AND typeof(quantity) IN ('integer','real') AND quantity>0 ORDER BY active DESC,category,item_id").bind(userId).all();
 // 138/9267: aktiv nur echtes Katalog-Item mit passender
 // Kategorie (Premium-Item in 'gifts'/Unbekannt war aktiv),
 // Bruch-Menge wird gar nicht erst als Bestand gezeigt.
 return (rows.results||[])
  .filter(x=>Number.isInteger(Number(x.quantity))&&Number(x.quantity)>=1)
  .map(x=>({...x,quantity:Number(x.quantity),
    active:!!x.active&&SHOP_CATALOG.some(i=>i.id===x.item_id&&i.category===x.category)}));
}
// --- Runde 25: echte Berechtigungen (Premium/Effekte/Boosts) ---
// Aktiv nur mit quantity>0 und Ablauf in der Zukunft (oder ohne Ablauf
// bei Geschenken). Abgelaufene Zeilen wirken nie. Boosts werden nur
// intern zur Sortierung genutzt und nie oeffentlich gekennzeichnet;
// Premium/Effekte sind gekaufte Anzeige, kein Admin-/Rang-Zeichen.
async function activeEffectsFor(env,userIds){
 const ids=[...new Set((userIds||[]).filter(id=>Number.isInteger(id)&&id>0))];
 const out=new Map(ids.map(id=>[id,{premium:false,profile_effects:[],profile_boost:false,dating_boost:false,live_effects:[]}]));
 if(!ids.length)return out;
 await ensureShopTables(env);
 // 123/7785: D1-Bind-Limit 100 - Discover/Nearby/Inbox/Live mit
 // >100 Nutzern sprengten IN(...) (503 bzw. .catch ohne Effekte).
 const rows123=[];
 for(let i123=0;i123<ids.length;i123+=50){
  const chunk123=ids.slice(i123,i123+50);
  const part123=await env.DB.prepare(`SELECT user_id,item_id,category FROM user_entitlements
   WHERE user_id IN (${chunk123.map(()=>'?').join(',')}) AND typeof(quantity) IN ('integer','real') AND quantity>=1 AND quantity=CAST(quantity AS INTEGER) /* 134/8864 */
     AND (CASE WHEN category IN ('premium','boosts','profile_effects','live_effects') THEN datetime(expires_at) IS NOT NULL AND datetime(expires_at)>datetime('now') ELSE expires_at IS NULL OR (datetime(expires_at) IS NOT NULL AND datetime(expires_at)>datetime('now')) END)`).bind(...chunk123).all();
  rows123.push(...(part123.results||[]));
 }
 for(const r of rows123){
   const e=out.get(r.user_id);if(!e)continue;
   // Snapshot 68 (KI8, 2276): Effekt-IDs oeffentlich nur aus dem
   // Katalog - Altbestand-Item-IDs (Bidi/Verbotenes) nie roh raus.
   const known=SHOP_CATALOG.some(x=>x.id===r.item_id&&x.category===r.category);
   if(r.category==='premium'&&known)e.premium=true;
   else if(r.category==='profile_effects'&&known)e.profile_effects.push(r.item_id);
   else if(r.item_id==='boost_profile_24h'&&known)e.profile_boost=true; /*130/8416 Kategorie muss stimmen*/
   else if(r.item_id==='boost_dating_7d'&&known)e.dating_boost=true;
   else if(r.category==='live_effects'&&known)e.live_effects.push(r.item_id);
 }
 return out;
}
const effectView=e=>({premium:!!(e&&e.premium),profile_effects:(e&&e.profile_effects)||[],live_effects:(e&&e.live_effects)||[]});
async function hasActivePremium(env,userId){
 const m=await activeEffectsFor(env,[userId]);return !!(m.get(userId)&&m.get(userId).premium);
}
function shopItemView(item){
 return {id:item.id,category:item.category,name:item.name,icon:item.icon,description:item.description,
  price_coins:item.price_coins??null,price_diamonds:item.price_diamonds??null,
  grant_type:item.grant_type,grant_amount:item.grant_amount,duration_days:item.duration_days||null,
  purchasable:item.purchasable!==false,effect_status:item.effect_status||'active',real_money_purchasable:false,purchase_currency:'coins_or_diamonds',basis_required:false /*153/12158 Echtgeld aus, Basis frei*/};
}
async function handleShopPurchase(request,env,user){
 const body=await safeBody(request);
 // Snapshot 77 (KI8, 3174/3177): explizite Menge != 1 nicht still als
 // Einzelkauf buchen (quantity:5/'5' kaufte 1x und meldete ok).
 // Frontend sendet keine Menge; quantity:1 bleibt erlaubt.
 if(body.quantity!==undefined&&body.quantity!==1)return json({ok:false,code:'shop_quantity_invalid',error:'Artikel werden einzeln gekauft. Es wurde nichts abgebucht.'},400);
 // Snapshot 78 (KI8, 3274/3277): explizites amount/price wurde still
 // ignoriert und zum Serverpreis gekauft (amount:999 kaufte 1 Paket).
 // Frontend sendet keins; der Preis kommt nur aus dem Katalog.
 if(body.amount!==undefined||body.price!==undefined)return json({ok:false,code:'shop_amount_invalid',error:'Der Preis steht im Shop fest. Es wurde nichts abgebucht.'},400);
 // Snapshot 79 (KI8, 3374/3377): Mengen-/Waehrungs-Synonyme wurden
 // still ignoriert (qty:5/count:5 kaufte 1x, currency:'diamonds'
 // kaufte trotzdem mit Coins und meldete ok). Frontend sendet keins.
 if((body.qty!==undefined&&body.qty!==1)||(body.count!==undefined&&body.count!==1))
  return json({ok:false,code:'shop_quantity_invalid',error:'Artikel werden einzeln gekauft. Es wurde nichts abgebucht.'},400);
 if(body.currency!==undefined&&body.currency!==body.pay_currency)
  return json({ok:false,code:'shop_currency_invalid',error:'Bitte mit Coins oder Diamanten bezahlen. Es wurde nichts abgebucht.'},400);
 // Snapshot 81 (KI8, 3574/3577): Geschenk-/Empfaenger-/Dauer-Felder
 // wurden still ignoriert und fuer einen selbst zum Katalog-Standard
 // gekauft (gift_to_user_id=B meldete ok, B bekam nichts).
 if(['gift_to_user_id','recipient_id','recipient_user_id','to_user_id','duration_days','duration','expires_at'].some(f=>body[f]!==undefined&&body[f]!==null))
  return json({ok:false,code:'shop_recipient_unsupported',error:'Shop-Artikel gehen nur ans eigene Konto und haben ihre feste Laufzeit. Es wurde nichts abgebucht.'},400);
 // Snapshot 82 (KI8, 3674/3677): price_coins/coins/discount/coupon
 // wurden still ignoriert und zum vollen Katalogpreis gekauft
 // (coupon:'FREE'/discount_percent:90 meldeten ok zum Vollpreis).
 if(['price_coins','price_diamonds','coins','diamonds','discount','discount_percent','coupon','coupon_code','promo_code','voucher'].some(f=>body[f]!==undefined&&body[f]!==null&&body[f]!==''&&body[f]!==0))
  return json({ok:false,code:'shop_amount_invalid',error:'Der Preis steht im Shop fest; Rabatte oder Gutscheine gibt es nicht. Es wurde nichts abgebucht.'},400);
 /* 145/9983: unbekannte Angaben (eur/payment_method/free/
    premium/...) wurden still ignoriert und mit Coins gekauft.
    Nur bekannte Felder; die oben einzeln abgelehnten behalten
    ihre eigene Meldung. Frontend sendet nur die ersten drei. */
 if(Object.keys(body).some(k=>!['item_id','pay_currency',
   'idempotency_key','quantity','qty','count','currency','amount',
   'price','gift_to_user_id','recipient_id','recipient_user_id',
   'to_user_id','duration_days','duration','expires_at',
   'price_coins','price_diamonds','coins','diamonds','discount',
   'discount_percent','coupon','coupon_code','promo_code',
   'voucher'].includes(k)))
  return json({ok:false,code:'shop_field_unsupported',error:'Diese Angabe gibt es beim Kauf nicht. Es wurde nichts abgebucht.'},400);
 if(typeof body.item_id!=='string')return json({ok:false,code:'shop_item_invalid',error:'Ungültiger Artikel.'},400); // Snapshot 74 (KI8, 2879)
 const item=SHOP_CATALOG.find(x=>x.id===body.item_id);
 const currency=body.pay_currency;
 const idempotencyKey=typeof body.idempotency_key==='string'?body.idempotency_key.trim():'';
 if(!item)return json({ok:false,code:'shop_item_unknown',error:'Dieser Artikel existiert nicht.'},404);
 if(!['coins','diamonds'].includes(currency))return json({ok:false,code:'shop_currency_invalid',error:'Bitte mit Coins oder Diamanten bezahlen.'},400);
 const price=currency==='coins'?item.price_coins:item.price_diamonds;
 if(!Number.isFinite(price)||price<=0)return json({ok:false,code:'shop_currency_not_available',error:currency==='coins'?'Dieser Artikel kann nur mit Diamanten gekauft werden.':'Dieser Artikel kann nur mit Coins gekauft werden.'},400);
 if(item.purchasable===false)return json({ok:false,code:'gifts_live_only',error:item.name+' gibt es nur im Flivanto Live, nicht als Shop-Inventar. Es wurde nichts abgebucht.'},403);
 if(!/^[A-Za-z0-9_-]{8,100}$/.test(idempotencyKey))return json({ok:false,code:'idempotency_key_invalid',error:'Kauf konnte nicht sicher gestartet werden. Bitte erneut versuchen.'},400);
 await ensureShopTables(env);
 const existing=await env.DB.prepare('SELECT id,item_id,pay_currency,price_amount,applied FROM shop_purchases WHERE user_id=? AND idempotency_key=?').bind(user.id,idempotencyKey).first();
 if(existing){
   if(existing.item_id!==item.id||existing.pay_currency!==currency)return json({ok:false,code:'idempotency_conflict',error:'Dieser Kauf wurde bereits anders gestartet.'},409);
   if(!existing.applied)return json({ok:false,code:'purchase_incomplete',error:'Dieser Kauf wurde nicht abgeschlossen. Es wird nichts erneut abgebucht; bitte versuche es mit einem neuen Kauf erneut.'},409);
   return json({ok:true,already_purchased:true,purchase_id:existing.id,item:shopItemView(item),paid:{currency:existing.pay_currency,amount:existing.price_amount},wallet:await loadWallet(env,user.id,user),inventory:await loadInventory(env,user.id)}); // Snapshot 72: Duplicate-Echo
 }
 /* 145/9982: Rate-Limit erst NACH dem Duplicate-Echo (wie
    Tausch 100/5465) - ein Retry desselben Kaufs bekam nach
    30 Versuchen 429 statt 'schon gekauft', obwohl nichts
    neu gebucht wird. Neue Kaeufe bleiben gedrosselt. */
 if(!await rateLimit(env,user.id,'shop_purchase',30,'minute'))return json({ok:false,code:'rate_limited',error:'Zu viele Käufe in kurzer Zeit. Bitte kurz warten.'},429);
 const walletBefore=await loadWallet(env,user.id,user); // Wallet-Zeile (0 falls neu) vor der Pruefung
 // 120/7441: Gutschrift darf nie ueber Safe-Integer laufen
 // (sonst meldete loadWallet danach unavailable, Stand kaputt).
 // Ehrlich ablehnen, nichts abbuchen, Bestand unveraendert.
 if((item.grant_type==='coins'||item.grant_type==='diamonds')
   &&Number(walletBefore[item.grant_type])+Number(item.grant_amount)
     -(currency===item.grant_type?price:0)>Number.MAX_SAFE_INTEGER)
  return json({ok:false,code:'wallet_limit',error:'Guthaben-Limit erreicht. Es wurde nichts abgebucht, dein Guthaben bleibt unverändert.',wallet:walletBefore,balance_unchanged:true},400);
 // Atomarer Kauf in EINEM D1-Batch (Transaktion): Kaufdatensatz entsteht
 // nur bei genug Server-Guthaben, Abbuchung+Gutschrift/Inventar laufen nur
 // fuer den noch nicht angewendeten (applied=0) Datensatz dieses
 // Idempotency-Keys, danach applied=1. Kein Client-Betrag, nie negativ,
 // kein Doppelkauf bei Retry/Race, kein Teilzustand bei Fehler.
 // 99: Sperre nur, wenn der Stand der Zahlwaehrung unter dem
 // Preis liegt. Alles ausgebbar/tauschen bis 0, nie negativ.
 const affordable=`${currency}>=?`; /*153/12131 Preis=Stand geht bis exakt 0, kein Schutz/Floor, Guard auch im Abbuchungs-UPDATE selbst*/
 const pending=`EXISTS(SELECT 1 FROM shop_purchases WHERE user_id=? AND idempotency_key=? AND applied=0)`;
 const stmts=[
  env.DB.prepare(`INSERT OR IGNORE INTO shop_purchases (user_id,item_id,category,pay_currency,price_amount,grant_type,grant_amount,idempotency_key,applied)
    SELECT ?,?,?,?,?,?,?,?,0 WHERE EXISTS(SELECT 1 FROM wallets WHERE user_id=? AND ${affordable}${(item.grant_type==='coins'||item.grant_type==='diamonds')?` AND ${item.grant_type}+${Number(item.grant_amount)}${currency===item.grant_type?'-'+Number(price):''}<=${Number.MAX_SAFE_INTEGER}`:''})`) /* 120/7441 Overflow-Guard atomar */
    .bind(user.id,item.id,item.category,currency,price,item.grant_type,item.grant_amount,idempotencyKey,user.id,price)
 ];
 if(item.grant_type==='coins'||item.grant_type==='diamonds'){
   stmts.push(env.DB.prepare(`UPDATE wallets SET ${currency}=${currency}-?,${item.grant_type}=${item.grant_type}+?,updated_at=CURRENT_TIMESTAMP WHERE user_id=? AND ${affordable} AND ${pending}`)
     .bind(price,item.grant_amount,user.id,price,user.id,idempotencyKey));
 }else{
   stmts.push(env.DB.prepare(`UPDATE wallets SET ${currency}=${currency}-?,updated_at=CURRENT_TIMESTAMP WHERE user_id=? AND ${affordable} AND ${pending}`)
     .bind(price,user.id,price,user.id,idempotencyKey));
   const days=Number(item.duration_days||0);
   if(days>0){
     // Zeit-Artikel: quantity bleibt 1 (kein Zaehler), Ablauf verlaengert
     // sich. Premium stapelt ueber alle Premium-Pakete: Basis ist das
     // spaeteste noch aktive Premium-Ende, sonst jetzt.
     if(item.category==='premium'){
       stmts.push(env.DB.prepare(`INSERT INTO user_entitlements (user_id,item_id,category,quantity,expires_at)
         SELECT ?,?,?,1,datetime(COALESCE((SELECT MAX(expires_at) FROM user_entitlements WHERE user_id=? AND category='premium' AND item_id IN ('premium_7d','premium_30d','premium_90d') AND typeof(quantity) IN ('integer','real') AND quantity>0 AND datetime(expires_at) IS NOT NULL AND datetime(expires_at)>datetime('now')),datetime('now')),?) WHERE ${pending}
         ON CONFLICT(user_id,item_id) DO UPDATE SET quantity=1,category=excluded.category,cancelled_at=NULL,
         expires_at=excluded.expires_at,updated_at=CURRENT_TIMESTAMP`)
         .bind(user.id,item.id,item.category,user.id,`+${days} days`,user.id,idempotencyKey));
     }else{
       stmts.push(env.DB.prepare(`INSERT INTO user_entitlements (user_id,item_id,category,quantity,expires_at)
         SELECT ?,?,?,1,datetime('now',?) WHERE ${pending}
         ON CONFLICT(user_id,item_id) DO UPDATE SET quantity=1,category=excluded.category,cancelled_at=NULL,
         expires_at=CASE WHEN user_entitlements.expires_at IS NOT NULL AND user_entitlements.expires_at>datetime('now') THEN datetime(user_entitlements.expires_at,?) ELSE datetime('now',?) END,
         updated_at=CURRENT_TIMESTAMP`).bind(user.id,item.id,item.category,`+${days} days`,user.id,idempotencyKey,`+${days} days`,`+${days} days`));
     }
   }else{
     stmts.push(env.DB.prepare(`INSERT INTO user_entitlements (user_id,item_id,category,quantity,expires_at)
       SELECT ?,?,?,1,NULL WHERE ${pending}
       ON CONFLICT(user_id,item_id) DO UPDATE SET quantity=user_entitlements.quantity+1,category=excluded.category,cancelled_at=NULL,updated_at=CURRENT_TIMESTAMP`)
       .bind(user.id,item.id,item.category,user.id,idempotencyKey));
   }
 }
 stmts.push(env.DB.prepare('UPDATE shop_purchases SET applied=1 WHERE user_id=? AND idempotency_key=? AND applied=0').bind(user.id,idempotencyKey));
 const results=await env.DB.batch(stmts);
 if(!results[0].meta||results[0].meta.changes!==1){
   // Entweder zu wenig Guthaben oder paralleler Kauf mit gleichem Key.
   const again=await env.DB.prepare('SELECT id,item_id,pay_currency,price_amount FROM shop_purchases WHERE user_id=? AND idempotency_key=? AND applied=1').bind(user.id,idempotencyKey).first();
   if(again&&again.item_id===item.id&&again.pay_currency===currency)
     return json({ok:true,already_purchased:true,purchase_id:again.id,item:shopItemView(item),paid:{currency:again.pay_currency,amount:again.price_amount},wallet:await loadWallet(env,user.id,user),inventory:await loadInventory(env,user.id)});
   const wallet=await loadWallet(env,user.id,user);
   return json({ok:false,code:'insufficient_balance',error:currency==='coins'?'Nicht genug Coins. Es wurde nichts abgebucht. Du kannst mit Diamanten bezahlen oder im Wallet tauschen – Echtgeld-Aufladen ist deaktiviert.':'Nicht genug Diamanten. Es wurde nichts abgebucht. Du kannst mit Coins bezahlen oder im Wallet tauschen – Echtgeld-Aufladen ist deaktiviert.',wallet,balance_unchanged:true},402); /* 120/7443 ehrlich, kein Kauf-Versprechen */
 }
 const purchase=await env.DB.prepare('SELECT id FROM shop_purchases WHERE user_id=? AND idempotency_key=?').bind(user.id,idempotencyKey).first();
 return json({ok:true,purchase_id:purchase?.id||null,item:shopItemView(item),paid:{currency,amount:price},wallet:await loadWallet(env,user.id,user),inventory:await loadInventory(env,user.id)});
}

// --- Geschenke: NUR im Live (Runde 27) ---
// Solange es kein echtes Multi-User-Live gibt, ist Senden ehrlich
// deaktiviert (503, nichts verbraucht/abgebucht) - auch nicht ueber
// Feed/Dating/Naehe. Der Versand-Code unten bleibt fuer den Live-Start
// bestehen, inkl. Sichtbarkeits-Gate: nur oeffentliches Konto oder
// bestaetigter Follower eines followers-Kontos; private/Junk/Phantom/
// geblockt identisch 404 (kein Existenz-Oracle, auch nicht fuer Admins).
const GIFT_LIVE_ONLY={ok:false,code:'gifts_live_only',
  error:'Geschenke gibt es nur im Flivanto Live. Bitte öffne ein echtes Live und sende dort. Es wurde nichts verbraucht und nichts abgebucht.'};
async function handleGiftSend(request,env,user){
 // Snapshot 100: Geschenke nur im Live - ehrlich 403, nichts
 // verbraucht/abgebucht. Der fruehere, nie erreichbare Sende-
 // Koerper (hinter konstantem false) ist als toter Code weg.
 return json(GIFT_LIVE_ONLY,403);
}
async function handleGiftsReceived(env,user){
 await ensureDatingTables(env);await ensureShopTables(env);
 const rows=await env.DB.prepare(`SELECT g.id,g.item_id,g.created_at,u.id AS sender_id,u.username,u.display_name,u.is_test_bot
   FROM gift_events g JOIN users u ON u.id=g.sender_id
   WHERE g.receiver_id=? AND g.applied=1 AND ${eligibleTarget()}
     AND NOT EXISTS (SELECT 1 FROM blocks bl WHERE (bl.blocker_id=? AND bl.blocked_id=u.id) OR (bl.blocker_id=u.id AND bl.blocked_id=?))
   ORDER BY g.id DESC LIMIT 51`).bind(user.id,user.id,user.id).all();
 const gifts=(rows.results||[]).map(g=>{const item=SHOP_CATALOG.find(x=>x.id===g.item_id);
   return {id:g.id,item_id:g.item_id,name:item?item.name:safePublicText(g.item_id,60,'Geschenk','gift'),icon:item?item.icon:'🎁',
     from:{id:g.sender_id,username:safeUsername(g.username),display_name:botName138(g.display_name,g.username,g.is_test_bot),is_test_bot:strictBot104(g.is_test_bot)},created_at:g.created_at}}); // 106: Bot erkennbar
 // Snapshot 37: echte Live-Geschenke mit anzeigen (vorher nur Inventar).
 try{await ensureLiveTables(env);
  // Snapshot 67 (KI8, 2176): Live-Geschenke wie Inventar-Geschenke
  // oben - Blockierte/Unberechtigte nicht anzeigen, Name gesaeubert.
  const live=await env.DB.prepare(`SELECT g.id,g.gift_name,g.coins,g.diamonds,g.created_at,u.id AS sender_id,u.username,u.display_name,u.is_test_bot
    FROM live_gift_events g JOIN users u ON u.id=g.sender_id
    WHERE g.host_id=? AND g.applied=1 AND ${eligibleTarget()}
      AND NOT EXISTS (SELECT 1 FROM blocks bl WHERE (bl.blocker_id=? AND bl.blocked_id=u.id) OR (bl.blocker_id=u.id AND bl.blocked_id=?))
    ORDER BY g.id DESC LIMIT 51`).bind(user.id,user.id,user.id).all();
  for(const g of (live.results||[]))gifts.push({id:'live-'+g.id,item_id:'live_gift',name:safePublicText(g.gift_name,60,'Geschenk','gift'),icon:'🎁',
    coins:g.coins,diamonds:g.diamonds,
    from:{id:g.sender_id,username:safeUsername(g.username),display_name:botName138(g.display_name,g.username,g.is_test_bot),is_test_bot:strictBot104(g.is_test_bot)},created_at:g.created_at}); // 106: Bot erkennbar
  gifts.sort((a,b)=>String(b.created_at||'').replace(' ','T').localeCompare(String(a.created_at||'').replace(' ','T')));
 }catch(e){}
 // Snapshot 47: ehrlich melden, ob aeltere Geschenke fehlen (51er-Probe).
 return json({ok:true,gifts:gifts.slice(0,50),truncated:gifts.length>50});
}

// --- Admin-Panel: Rollen, Audit, Inhaltsmoderation ---
// Rollen user < moderator < admin < superadmin. is_admin bleibt als
// Kompatibilitaets-Flag fuer admin/superadmin synchron. Haupt-Admin
// MrFlammenfurz ist effektiv Superadmin und gegen Sperre/Degradierung/
// Loeschung geschuetzt; der Name allein vergibt keine Rechte (is_admin
// muss in der DB gesetzt sein).
async function ensureAdminPanelSchema(env){return legacyEnsureOnce(env,'admin_panel',async()=>{
  await ensureDatingTables(env);
  await ensureVisibilityColumns(env);
  await ensureShopTables(env);
  const userCols=await tableInfo104(env,'users');
  if(!(userCols.results||[]).some(r=>r.name==='is_main_admin'))
    await env.DB.prepare('ALTER TABLE users ADD COLUMN is_main_admin INTEGER NOT NULL DEFAULT 0').run();
  if(!(userCols.results||[]).some(r=>r.name==='role'))
    await env.DB.prepare("ALTER TABLE users ADD COLUMN role TEXT NOT NULL DEFAULT 'user' CHECK(role IN ('user','moderator','admin','superadmin'))").run();
  if(!(userCols.results||[]).some(r=>r.name==='admin_mode'))
    await env.DB.prepare('ALTER TABLE users ADD COLUMN admin_mode INTEGER NOT NULL DEFAULT 0').run(); // 89
  await env.DB.prepare(`CREATE TABLE IF NOT EXISTS admin_audit_log (
    id INTEGER PRIMARY KEY AUTOINCREMENT,admin_user_id INTEGER NOT NULL,
    action TEXT NOT NULL,target_user_id INTEGER,details TEXT,
    created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP)`).run();
  const auditCols=await tableInfo104(env,'admin_audit_log');
  if(!(auditCols.results||[]).some(r=>r.name==='details'))
    await env.DB.prepare('ALTER TABLE admin_audit_log ADD COLUMN details TEXT').run();
  // Snapshot 89: Admin-Eintrag in der DB nur Haupt-Admin
  // MrFlammenfurz. Andere bekommen Admin nie: Alt-Eintraege
  // (role admin/superadmin, is_admin/is_main_admin) werden bereinigt,
  // Moderation bleibt erhalten. Wallet nie angefasst/gesenkt.
  // 138/9269: Junk-Flags ('yes'/2/'1') fremder Konten heilen
  // (nur =1 wurde geraeumt, DB trug weiter Admin-Signal),
  // Haupt-Admin-Name getrimmt; Name allein vergibt nichts.
  const junk138=c=>`lower(trim(CAST(COALESCE(${c},'') AS TEXT))) IN ('1','1.0','true','yes','ja','on','an','enabled','aktiv','y','2','2.0')`;
  await env.DB.batch([
    env.DB.prepare(`UPDATE users SET role='superadmin',is_admin=1,is_main_admin=1 WHERE lower(trim(username))=? AND (${junk138('is_admin')} OR ${junk138('is_main_admin')} OR lower(trim(COALESCE(role,''))) IN ('admin','superadmin'))`).bind(MAIN_ADMIN_USERNAME),
    env.DB.prepare(`UPDATE users SET role=CASE WHEN lower(trim(COALESCE(role,''))) IN ('admin','superadmin') THEN 'moderator' ELSE role END,is_admin=0,is_main_admin=0 WHERE lower(trim(username))<>? AND (${junk138('is_admin')} OR ${junk138('is_main_admin')} OR lower(trim(COALESCE(role,''))) IN ('admin','superadmin'))`).bind(MAIN_ADMIN_USERNAME),
    env.DB.prepare("UPDATE users SET role='user',is_admin=0,is_main_admin=0,admin_mode=0 WHERE is_test_bot=1 AND (COALESCE(role,'')<>'user' OR COALESCE(is_admin,0)<>0 OR COALESCE(is_main_admin,0)<>0 OR COALESCE(admin_mode,0)<>0)"),
    env.DB.prepare('CREATE INDEX IF NOT EXISTS idx_admin_audit_created ON admin_audit_log(created_at DESC,id DESC)'),
    env.DB.prepare('CREATE INDEX IF NOT EXISTS idx_shop_purchases_created ON shop_purchases(created_at DESC,id DESC)'),
  ]);
})}
async function adminAudit(env,admin,action,targetId,details){
  try{
    await ensureAdminPanelSchema(env);
    const text=details===undefined?null:JSON.stringify(details).slice(0,1000);
    await env.DB.prepare('INSERT INTO admin_audit_log (admin_user_id,action,target_user_id,details) VALUES (?,?,?,?)')
      .bind(admin.id,action,targetId??null,text).run();
  }catch(e){console.error('admin audit failed',e)}
}
function adminLimit(url,fallback=50,max=200){
  const raw=Number(url.searchParams.get('limit')||fallback);
  return Number.isFinite(raw)?Math.min(max,Math.max(1,Math.trunc(raw))):fallback;
}
function adminOffset(url){
  const raw=Number(url.searchParams.get('offset')||0);
  return Number.isFinite(raw)?Math.max(0,Math.trunc(raw)):0;
}
function adminSearch(url){
  const q=typeof url.searchParams.get('q')==='string'?url.searchParams.get('q').trim().slice(0,80):'';
  return q?('%'+q.replace(/[%_\\]/g,'\\$&').toLowerCase()+'%'):null;
}
async function adminOverview(env,actor){
  await ensureAdminPanelSchema(env);
  // 153/12216: KPI echt ohne Bots auch auf Legacy admin/stats|system.
  // Vorher zaehlten users_total/verified/banned/reports/shop/coins/
  // sessions die 50 Test-Bots mit, is_test_bot='true' galt als echt
  // (<>1) und email_verified_at='0' als bestaetigt. Flag-SQL wie
  // app.js FLAG_SQL (Text/Zahl-Schreibweisen), Bots nur getrennt.
  const flag153=col=>`((typeof(${col}) IN ('integer','real') AND ${col}>0) OR lower(trim(CAST(COALESCE(${col},'') AS TEXT))) IN ('true','yes','ja','on','an','enabled','aktiv','y','active','wahr','t') OR ((lower(trim(CAST(COALESCE(${col},'') AS TEXT))) GLOB '[0-9]*' OR lower(trim(CAST(COALESCE(${col},'') AS TEXT))) GLOB '+[0-9]*') AND lower(trim(CAST(COALESCE(${col},'') AS TEXT))) NOT GLOB '*[^0-9.+eE-]*' AND CAST(${col} AS REAL)>0))`;
  const bot153=flag153('is_test_bot'), ubot153=flag153('u.is_test_bot');
  const ver153=`(email_verified_at IS NOT NULL AND lower(trim(CAST(email_verified_at AS TEXT))) NOT IN ('','0','false','null','no','nein','off','aus','disabled','never','-','none','unverified') AND NOT (lower(trim(CAST(email_verified_at AS TEXT))) NOT GLOB '*[^0-9.+eE-]*' AND lower(trim(CAST(email_verified_at AS TEXT))) GLOB '*[0-9]*' AND CAST(email_verified_at AS REAL)<=0))`;
  const main153=`(lower(trim(username))='mrflammenfurz' AND (${flag153('is_main_admin')} OR ${flag153('is_admin')} OR lower(trim(CAST(COALESCE(role,'') AS TEXT))) IN ('admin','superadmin','administrator','super_admin','super-admin')))`;
  const row=await env.DB.prepare(`SELECT
    (SELECT COUNT(*) FROM users WHERE NOT ${bot153}) AS users_total,
    (SELECT COUNT(*) FROM users) AS users_total_including_test_bots,
    (SELECT COUNT(*) FROM users WHERE NOT ${bot153} AND ${ver153}) AS users_verified,
    (SELECT COUNT(*) FROM users WHERE NOT ${bot153} AND ${flag153('is_banned')} AND NOT ${main153}) AS users_banned,
    (SELECT COUNT(*) FROM users WHERE NOT ${bot153} AND lower(trim(CAST(COALESCE(role,'') AS TEXT)))='moderator') AS moderators_total,
    (SELECT COUNT(*) FROM users WHERE ${main153}) AS admins_total,
    (SELECT COUNT(*) FROM users WHERE ${main153}) AS superadmins_total,
    (SELECT COUNT(*) FROM reports r JOIN users u ON u.id=r.reporter_id WHERE lower(trim(r.status)) IN ('open','offen','new','neu') AND NOT ${ubot153}) AS reports_open,
    (SELECT COUNT(*) FROM reports r JOIN users u ON u.id=r.reporter_id WHERE lower(trim(r.status)) IN ('reviewing','pending','in_progress','in-progress','in progress','in_review','in-review','in review','in_bearbeitung','in-bearbeitung','in bearbeitung') AND NOT ${ubot153}) AS reports_reviewing,
    (SELECT COUNT(*) FROM reports r JOIN users u ON u.id=r.reporter_id WHERE lower(trim(r.status)) IN ('open','offen','new','neu') AND r.context='dating' AND NOT ${ubot153}) AS dating_reports_open,
    (SELECT COUNT(*) FROM shop_purchases p JOIN users u ON u.id=p.user_id WHERE NOT ${ubot153}) AS shop_purchases_total,
    (SELECT COALESCE(SUM(w.coins),0) FROM wallets w JOIN users u ON u.id=w.user_id WHERE NOT ${ubot153}) AS coins_total,
    (SELECT COALESCE(SUM(w.diamonds),0) FROM wallets w JOIN users u ON u.id=w.user_id WHERE NOT ${ubot153}) AS diamonds_total,
    (SELECT COALESCE(SUM(w.coins),0) FROM wallets w JOIN users u ON u.id=w.user_id WHERE NOT ${ubot153} AND NOT (lower(trim(u.username))='mrflammenfurz' AND (${flag153('u.is_main_admin')} OR ${flag153('u.is_admin')} OR lower(trim(CAST(COALESCE(u.role,'') AS TEXT))) IN ('admin','superadmin','administrator','super_admin','super-admin')))) AS coins_total_excluding_main_admin,
    (SELECT COALESCE(SUM(w.diamonds),0) FROM wallets w JOIN users u ON u.id=w.user_id WHERE NOT ${ubot153} AND NOT (lower(trim(u.username))='mrflammenfurz' AND (${flag153('u.is_main_admin')} OR ${flag153('u.is_admin')} OR lower(trim(CAST(COALESCE(u.role,'') AS TEXT))) IN ('admin','superadmin','administrator','super_admin','super-admin')))) AS diamonds_total_excluding_main_admin,
    (SELECT COUNT(*) FROM users WHERE NOT ${bot153}) AS users_real_total,
    (SELECT COUNT(*) FROM users WHERE ${bot153}) AS test_bots_total,
    (SELECT COALESCE(SUM(w.coins),0) FROM wallets w JOIN users u ON u.id=w.user_id WHERE NOT ${ubot153}) AS coins_total_real_users,
    (SELECT COALESCE(SUM(w.diamonds),0) FROM wallets w JOIN users u ON u.id=w.user_id WHERE NOT ${ubot153}) AS diamonds_total_real_users,
    (SELECT COUNT(*) FROM sessions s JOIN users u ON u.id=s.user_id WHERE NOT ${ubot153} AND (julianday(s.expires_at)>julianday('now') OR (trim(CAST(s.expires_at AS TEXT)) GLOB '[0-9]*' AND trim(CAST(s.expires_at AS TEXT)) NOT GLOB '*[^0-9]*' AND ((CAST(s.expires_at AS INTEGER)>CAST(strftime('%s','now') AS INTEGER) AND CAST(s.expires_at AS INTEGER)<100000000000) OR CAST(s.expires_at AS INTEGER)/1000>CAST(strftime('%s','now') AS INTEGER))))) AS sessions_active,
    (SELECT COUNT(*) FROM users WHERE ${main153}) AS main_admin_present`).first();
  const stats={};
  for(const [k,v] of Object.entries(row||{}))stats[k]=Number(v||0);
  stats.test_bots_excluded=true; // 153: Bots nur test_bots_total
  const isSuper=actor&&effectiveRole(actor)==='superadmin';
  if(!isSuper){delete stats.coins_total;delete stats.diamonds_total;delete stats.main_admin_present}
  else{delete stats.coins_total_excluding_main_admin;delete stats.diamonds_total_excluding_main_admin}
  const emailProvider=envValue(env,'RESEND_API_KEY')?'Resend':(envValue(env,'BREVO_API_KEY')?'Brevo':null);
  return {
    ok:true,
    stats,
    system:{
      database:'connected',
      email:{configured:emailConfigured(env),provider:emailConfigured(env)?emailProvider:null,from_configured:!!envValue(env,'EMAIL_FROM')},
      social_login:[], // 124 Social-Login entfernt
      shop:{enabled:true,topup_enabled:false,topup_providers:[
        {id:'paypal',label:'PayPal',enabled:false},
        {id:'stripe',label:'Karte / Apple Pay / Google Pay',enabled:false}]},
      upload_enabled:false,
      ...(isSuper?{main_admin_present:stats.main_admin_present>0}:{}),
      effects_enabled:false,gift_sending_enabled:false,live_effects_enabled:true,video_boost_enabled:false
    },
    shop_enabled:true,topup_enabled:false,upload_enabled:false
  };
}



// --- Echtes Multi-User-Live (WebRTC-Mesh + D1-Signaling/Präsenz) ---
// Video/Audio laufen peer-to-peer zwischen Browsern. D1 trägt nur Räume,
// Präsenz, Signaling, Chat, Likes und Geschenke. STUN ist eingebaut;
// TURN ist optional per Env (TURN_URLS,TURN_USERNAME,TURN_CREDENTIAL),
// ohne TURN können manche Mobilfunk-/NAT-Verbindungen ehrlich scheitern.
const LIVE_GIFT_PRICES={"Ich liebe dich": 1, "Rose": 1, "Rosa": 10, "Schmetterling": 88, "Kuss": 1, "2027": 1, "Luftiges Herz": 1, "Schatztruhe": 500, "Weiße Rose": 5, "Flammenherz": 99, "Morgenblüte": 20, "Herzregen": 5, "Konfetti": 5, "Feuerwerk": 20, "Applaus": 1, "Luftballons": 10, "Seifenblasen": 5, "Sternenregen": 30, "Regenbogen": 15, "Disco-Kugel": 50, "Laser-Show": 80, "Nebelmaschine": 40, "Raketenstart": 100, "Teddybär": 25, "Glücksklee": 3, "Liebesbrief": 10, "Umarmung": 1, "Daumen hoch": 1, "High Five": 3, "Geburtstagstorte": 50, "Einhorn": 88, "Drache": 100, "Phoenix": 100, "Galaxie": 100, "Tanzlicht": 20, "Umfrage starten": 20, "Abstimmung Herz oder Feuer": 10, "Glücksrad": 30, "Tanz mit dem Host": 50, "Musikwunsch": 25, "Frage an den Host": 10, "Duett-Einladung": 200, "Emoji-Regen": 5, "Herz-Challenge": 15, "Countdown-Party": 20, "Spotlight für Gast": 80, "Sieger-Podium": 300, "Song: Flivanto Herzbeat": 199, "Song: Neon Nacht": 199, "Song: Flammenherz": 199, "Song: Tanz im Licht": 199, "Song: Sommerregen": 199, "Song: Mondschein": 199, "Song: Party Alarm": 199, "Song: Liebe laut": 199, "Song: Bass im Blut": 199, "Song: Sternenflug": 199, "Song: Gute Nacht": 199, "Song: Live Fest Hymne": 199, "Song: Rosa Wolken": 199, "Song: Mitternacht": 199, "Song: Herz an Herz": 199, "Song: Flivanto Beat": 199, "Diamant-Rose": 1000, "Goldener Phönix": 10000, "Flivanto Live-Fest-Paket": 2027, "Sternenschloss": 5000, "Regenbogen-Drache": 3000, "Mitternachts-Galaxie": 1500, "Flammenherz Deluxe": 888, "Ewige Rose": 777};

// --- Interaktive Live-Geschenke (Snapshot 44) ---
// Diese Geschenke sind nicht nur Animation: Der Server loest beim
// Buchen in derselben D1-Batch-Transaktion die echte Wirkung aus
// (Umfrage/Abstimmung oeffnen, Frage anlegen, Gluecksrad-Ergebnis
// serverseitig ziehen und speichern, Song/Musikwunsch in die
// Warteschlange). Kein Effekt ohne Buchung, keine Buchung ohne
// Effekt, UNIQUE(gift_event_id) verhindert Doppel-Effekte bei Retry.
// Gluecksrad vergibt bewusst keine Coins/Diamanten (kein Minting,
// kein Gluecksspiel um Guthaben), nur einen Show-Effekt.
const LIVE_GIFT_WHEEL_SEGMENTS=['Herzregen','Applaus','Konfetti','Tanzlicht','Feuerwerk','Spotlight','Luftballons','Sternenregen'];
function liveGiftEffectSpec(giftName,body){
 const b=body&&typeof body==='object'?body:{};
 const has=k=>Object.prototype.hasOwnProperty.call(b,k);
 if(giftName==='Umfrage starten'){
  const qIn=has('poll_question')?b.poll_question:has('question')?b.question:undefined;
  const oIn=has('poll_options')?b.poll_options:has('options')?b.options:undefined;
  if(qIn===undefined&&oIn===undefined)
   return {type:'poll',status:'active',payload:{question:'Abstimmung im Live: Ja oder Nein?',options:['Ja','Nein']}};
  const question=cleanText(qIn,120);
  const options=(Array.isArray(oIn)?oIn:[]).map(x=>cleanText(x,40)).filter(Boolean);
  if(question.length<3||options.length<2||options.length>4||new Set(options).size!==options.length)
   return {error:'Bitte Umfrage-Frage und 2 bis 4 verschiedene Antworten angeben. Es wurde nichts abgebucht.'};
  return {type:'poll',status:'active',payload:{question,options}};
 }
 if(giftName==='Abstimmung Herz oder Feuer')
  return {type:'vote',status:'active',payload:{question:'Herz oder Feuer?',options:['❤️ Herz','🔥 Feuer']}};
 if(giftName==='Frage an den Host'){
  const qIn=has('question')?b.question:has('body')?b.body:has('text')?b.text:undefined;
  if(qIn!==undefined&&!cleanText(qIn,300))
   return {error:'Bitte eine Frage angeben. Es wurde nichts abgebucht.'};
  return {type:'question',status:'active',payload:{question:cleanText(qIn,300)||'Frage an den Host'}};
 }
 if(giftName==='Glücksrad'){
  const segment_index=liveRandom(LIVE_GIFT_WHEEL_SEGMENTS.length);
  return {type:'wheel',status:'active',payload:{segments:LIVE_GIFT_WHEEL_SEGMENTS,segment_index,result:LIVE_GIFT_WHEEL_SEGMENTS[segment_index]}};
 }
 if(giftName.startsWith('Song: ')){
  const title=giftName.slice('Song: '.length).trim();
  return {type:'song',status:'queued',payload:{song:title,title}};
 }
 if(giftName==='Musikwunsch'){
  const wIn=has('song')?b.song:has('music_wish')?b.music_wish:has('wish')?b.wish:has('text')?b.text:undefined;
  if(wIn!==undefined&&!cleanText(wIn,120))
   return {error:'Bitte einen Musikwunsch angeben. Es wurde nichts abgebucht.'};
  return {type:'music_request',status:'queued',payload:{wish:cleanText(wIn,120)||'Musikwunsch an den Host'}};
 }
 return null;
}
// Nur die vom Sender gewaehlten Felder sind Idempotenz-Vergleichsbasis;
// das Gluecksrad-Ergebnis zieht der Server und darf bei einem Retry
// mit gleichem Key nicht als Konflikt zaehlen (gespeichert gilt).
function liveGiftEffectInput(spec){
 if(!spec)return null;
 if(spec.type==='wheel')return {};
 return spec.payload;
}
function liveGiftEffectAlert(spec,me){
 const name=me.display_name||me.username;
 if(spec.type==='poll')return '📊 Umfrage läuft: '+spec.payload.question;
 if(spec.type==='vote')return '🗳️ Abstimmung: Herz oder Feuer?';
 if(spec.type==='question')return '❓ Frage an den Host von '+name+': '+spec.payload.question;
 if(spec.type==='wheel')return '🎡 Glücksrad von '+name+': '+spec.payload.result+'!';
 if(spec.type==='song')return '🎵 Song in der Warteschlange: '+spec.payload.title+' (von '+name+')';
 return '🎶 Musikwunsch von '+name+': '+spec.payload.wish;
}
async function moderateLiveText(env,me,text,source='live-gift',suffix='Es wurde nichts abgebucht und nichts gestartet.'){
 // Snapshot 51 (KI9): Freitext (Geschenke/Umfragen/Fragen, Live-Titel/
 // -Chat/-Event, Kommentare, Direktnachrichten) geht serverseitig
 // durch dieselbe Moderation wie Dating-Bio - Direkt-API darf sie
 // nicht umgehen (vorher nur Frontend-check-text bei Live-Titel/DM,
 // Live-Chat/Kommentare gar nicht). Haupt-Admin wird blockiert aber
 // nie verwarnt/gesperrt. Ehrliche Verwarnungs-/Strike-Zahl statt
 // pauschal 'blocked'. Vor Buchung/Speichern aufrufen.
 if(!text||!String(text).trim())return null;
 await ensureModeration(env);
 const r=await moderate(env,me,text,source);
 if(r.allowed)return null;
 const cat=r.cls&&r.cls.category==='extremismus'?'rechtsextreme Inhalte'
  :r.cls&&r.cls.category==='csam'?'schwer verbotene Inhalte':'pornografische Inhalte';
 if(r.firewall)return json({ok:false,code:'firewall_block',error:`🚫 Blockiert: Diese Anfrage wurde von der Firewall abgelehnt. ${suffix} Das ist keine Verwarnung und kein Strike.`,moderation:r},403); // Snapshot 98
 if(r.main_admin)return json({ok:false,code:'blocked',error:`🚫 Blockiert: ${cat} sind in Flivanto verboten. ${suffix} (Haupt-Admin: keine Verwarnung, keine Sperre.)`,moderation:r},403);
 if(r.test_bot)return json({ok:false,code:'blocked',error:`🚫 Blockiert: ${cat} sind in Flivanto verboten. ${suffix} (Test-Bot: keine Verwarnung, kein Strike.)`,moderation:r},403); // Snapshot 104 ehrlich
 if(r.permanent)return json({ok:false,code:'permanent_ban',error:`🚫 Konto dauerhaft gesperrt: ${cat} sind in Flivanto verboten. Einspruch ist in der App möglich.`,moderation:r},403);
 const th=r.threshold||3,left=r.warnings_left??Math.max(th-(r.warnings||0),0); // Snapshot 57: echte Schwelle (schwer/Wiederholung = 2)
 if(r.strike)return json({ok:false,code:'strike',error:`🚫 Strike ${r.strike}: Konto gesperrt${r.days?` für ${r.days} Tag${r.days>1?'e':''}`:' dauerhaft'}${r.until?` (bis ${new Date(r.until).toLocaleString('de-DE')})`:''} – ${th} Verwarnungen wegen ${cat}. Einspruch ist in der App möglich.`,moderation:r},403);
 if(r.warned)return json({ok:false,code:'warning',error:r.deduped
  ?(r.warnings>0?`⚠️ Blockiert: ${cat} sind in Flivanto verboten. ${suffix} Deine Verwarnung ${r.warnings}/${th} gilt weiter – noch ${left} Verwarnung${left===1?'':'en'} bis zur Sperre (1 Tag, dann 7, dann 30, dann dauerhaft).`:`⚠️ Blockiert: ${cat} sind in Flivanto verboten. ${suffix} Keine neue Verwarnung – dieselbe Kategorie wurde kurz zuvor schon gezählt.`) // Snapshot 98: keine Fake-Anzeige 0/2
  :`⚠️ Verwarnung ${r.warnings}/${th}: ${cat} sind in Flivanto verboten. ${suffix} Noch ${left} Verwarnung${left===1?'':'en'} bis zur Sperre (1 Tag, dann 7, dann 30, dann dauerhaft).`,moderation:r},403);
 return json({ok:false,code:'blocked',error:`🚫 Blockiert: ${cat} sind in Flivanto verboten. ${suffix}`,moderation:r},403);
}
// Snapshot 52: Felder getrennt moderieren (Frage+Optionen/Songtitel):
// eine Option 'Doku' waescht eine verbotene Frage nicht rein, und
// Song-Geschenke (payload.title) waren gar nicht geprueft. Nur der
// schlimmste Teil wird moderiert = eine Verwarnung.
async function moderateLiveFields(env,me,fields,source='live-gift',suffix='Es wurde nichts abgebucht und nichts gestartet.'){
 const rank={allow:0,block:1,warn:2,permanent:3};let worst=null,worstCls={action:'allow'};
 for(const f of fields){if(!f||!String(f).trim())continue;const c=classifyText(f,source);
  if(rank[c.action]>rank[worstCls.action]){worst=f;worstCls=c}}
 if(!worst)return null;
 const fieldsCls=classifyFields(fields.filter(Boolean),source); // Snapshot 97: wie moderation.js (Nachrichten-Prozess Block statt Permanent)
 if(fieldsCls.action==='allow')return null;
 if(fieldsCls.action==='block'&&worstCls.action==='permanent')
  return json({ok:false,code:'blocked',error:`🚫 Blockiert: schwer verbotene Inhalte sind in Flivanto verboten. ${suffix}`,moderation:{allowed:false,cls:fieldsCls,blocked:true}},403);
 if(worstCls.action==='block'&&fieldsCls.action==='allow')return null;
 // 116 (7081): Feld-Split (kind + nackt bilder) ist zusammen
 // Permanent, das Einzelfeld nur Warnung - Zusammengefuegtes
 // moderieren, sonst kein CSAM-Permanent.
 if(rank[fieldsCls.action]>rank[worstCls.action])
  return moderateLiveText(env,me,fields.filter(Boolean).join(' '),source,suffix);
 return moderateLiveText(env,me,worst,source,suffix);
}
function liveGiftEffectView(row){
 if(!row)return null;
 let payload={};try{payload=JSON.parse(row.payload||'{}')}catch(e){}
 if(payload&&typeof payload==='object'&&!Array.isArray(payload)){
   for(const k of ['title','label','question','text','message'])
     if(typeof payload[k]==='string')payload[k]=safePublicText(payload[k],200,'','live-gift');
 }else payload={};
 return {id:row.id,gift_event_id:row.gift_event_id,room_id:row.room_id,
  sender_id:row.sender_id,host_id:row.host_id,gift_name:safePublicText(row.gift_name,60,'Geschenk','gift'),
  effect_type:row.effect_type,type:row.effect_type,status:row.status,payload,
  poll_id:row.poll_id||null,question_id:row.question_id||null,
  ref_id:row.poll_id||row.question_id||null,
  sender:row.sender_username?{user_id:row.sender_id,username:safeUsername(row.sender_username),display_name:botName138(row.sender_display_name,row.sender_username,row.sender_is_test_bot) /* 116 */,is_test_bot:strictBot104(row.sender_is_test_bot)}:null, // 106: Bot erkennbar
  created_at:row.created_at};
}
const LIVE_GIFT_EFFECT_SELECT=`SELECT e.*,u.username AS sender_username,u.display_name AS sender_display_name,u.is_test_bot AS sender_is_test_bot,
 (SELECT p.id FROM live_polls p WHERE p.gift_event_id=e.gift_event_id) AS poll_id,
 (SELECT q.id FROM live_questions q WHERE q.gift_event_id=e.gift_event_id) AS question_id
 FROM live_gift_effects e LEFT JOIN users u ON u.id=e.sender_id`;
async function loadLiveGiftEffect(env,giftEventId){
 const row=await env.DB.prepare(LIVE_GIFT_EFFECT_SELECT+' WHERE e.gift_event_id=?').bind(giftEventId).first().catch(()=>null);
 return liveGiftEffectView(row);
}
async function loadLiveGiftEffects(env,roomId,limit=20){
 const rows=await env.DB.prepare(LIVE_GIFT_EFFECT_SELECT+' WHERE e.room_id=? ORDER BY e.id DESC LIMIT ?')
  .bind(roomId,Math.max(1,Math.min(50,limit))).all().catch(()=>({results:[]}));
 return (rows.results||[]).map(liveGiftEffectView);
}
async function ensureLiveTables(env){return legacyEnsureOnce(env,'live',async()=>{
 const creates=[
  `CREATE TABLE IF NOT EXISTS live_rooms (id TEXT PRIMARY KEY,host_id INTEGER NOT NULL REFERENCES users(id) ON DELETE CASCADE,title TEXT NOT NULL DEFAULT 'Flivanto Live',status TEXT NOT NULL DEFAULT 'live' CHECK(status IN ('live','ended')),likes_count INTEGER NOT NULL DEFAULT 0,gift_coins INTEGER NOT NULL DEFAULT 0,created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP,heartbeat_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP,ended_at TEXT)`,
  `CREATE TABLE IF NOT EXISTS live_participants (room_id TEXT NOT NULL REFERENCES live_rooms(id) ON DELETE CASCADE,user_id INTEGER NOT NULL REFERENCES users(id) ON DELETE CASCADE,role TEXT NOT NULL DEFAULT 'viewer' CHECK(role IN ('host','guest','viewer')),publishing INTEGER NOT NULL DEFAULT 0,joined_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP,last_seen_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP,PRIMARY KEY(room_id,user_id))`,
  `CREATE TABLE IF NOT EXISTS live_signals (id INTEGER PRIMARY KEY AUTOINCREMENT,room_id TEXT NOT NULL REFERENCES live_rooms(id) ON DELETE CASCADE,sender_id INTEGER NOT NULL,recipient_id INTEGER NOT NULL,kind TEXT NOT NULL CHECK(kind IN ('offer','answer','ice')),payload TEXT NOT NULL,created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP)`,
  `CREATE TABLE IF NOT EXISTS live_messages (id INTEGER PRIMARY KEY AUTOINCREMENT,room_id TEXT NOT NULL REFERENCES live_rooms(id) ON DELETE CASCADE,user_id INTEGER NOT NULL,kind TEXT NOT NULL DEFAULT 'chat' CHECK(kind IN ('chat','like','gift','join')),body TEXT,gift_name TEXT,coins INTEGER NOT NULL DEFAULT 0,created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP)`,
  `CREATE TABLE IF NOT EXISTS live_gift_events (id INTEGER PRIMARY KEY AUTOINCREMENT,room_id TEXT NOT NULL,sender_id INTEGER NOT NULL,host_id INTEGER NOT NULL,gift_name TEXT NOT NULL,coins INTEGER NOT NULL,diamonds REAL NOT NULL,idempotency_key TEXT NOT NULL,applied INTEGER NOT NULL DEFAULT 0,created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP,UNIQUE(sender_id,idempotency_key))`,
  'CREATE INDEX IF NOT EXISTS idx_live_rooms_status ON live_rooms(status,heartbeat_at)',
  'CREATE INDEX IF NOT EXISTS idx_live_participants_seen ON live_participants(room_id,last_seen_at)',
  'CREATE INDEX IF NOT EXISTS idx_live_signals_recipient ON live_signals(room_id,recipient_id,id)',
  'CREATE INDEX IF NOT EXISTS idx_live_messages_room ON live_messages(room_id,id)',
  `CREATE TABLE IF NOT EXISTS live_room_settings (room_id TEXT PRIMARY KEY,goal_label TEXT NOT NULL DEFAULT '',goal_coins INTEGER NOT NULL DEFAULT 0,keywords TEXT NOT NULL DEFAULT '',pinned_message_id INTEGER,guest_mode TEXT NOT NULL DEFAULT 'request' CHECK(guest_mode IN ('request','open','followers','off')))`,
  `CREATE TABLE IF NOT EXISTS live_moderators (room_id TEXT NOT NULL,user_id INTEGER NOT NULL,created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP,PRIMARY KEY(room_id,user_id))`,
  `CREATE TABLE IF NOT EXISTS live_mutes (room_id TEXT NOT NULL,user_id INTEGER NOT NULL,until_at TEXT NOT NULL,PRIMARY KEY(room_id,user_id))`,
  `CREATE TABLE IF NOT EXISTS live_kicks (room_id TEXT NOT NULL,user_id INTEGER NOT NULL,created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP,PRIMARY KEY(room_id,user_id))`, /* 146 Kick: kein Wiederbeitritt in dieses Live */
  `CREATE TABLE IF NOT EXISTS live_admin_bans (user_id INTEGER PRIMARY KEY,until_at TEXT,reason TEXT NOT NULL DEFAULT '',created_by INTEGER,created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP)`, /* 146 Admin-Live-Sperre, until_at NULL=dauerhaft */
  `CREATE TABLE IF NOT EXISTS live_guest_requests (room_id TEXT NOT NULL,user_id INTEGER NOT NULL,status TEXT NOT NULL DEFAULT 'pending' CHECK(status IN ('pending','approved','declined')),created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP,PRIMARY KEY(room_id,user_id))`,
  `CREATE TABLE IF NOT EXISTS live_battles (id INTEGER PRIMARY KEY AUTOINCREMENT,room_id TEXT NOT NULL,opponent_room_id TEXT NOT NULL,mode TEXT NOT NULL DEFAULT 'solo',status TEXT NOT NULL DEFAULT 'pending' CHECK(status IN ('pending','active','ended','declined')),ends_at TEXT,created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP)`,
  `CREATE TABLE IF NOT EXISTS live_polls (id INTEGER PRIMARY KEY AUTOINCREMENT,room_id TEXT NOT NULL,question TEXT NOT NULL,options TEXT NOT NULL,status TEXT NOT NULL DEFAULT 'open',kind TEXT NOT NULL DEFAULT 'poll',gift_event_id INTEGER UNIQUE,created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP)`,
  `CREATE TABLE IF NOT EXISTS live_poll_votes (poll_id INTEGER NOT NULL,user_id INTEGER NOT NULL,choice INTEGER NOT NULL,PRIMARY KEY(poll_id,user_id))`,
  `CREATE TABLE IF NOT EXISTS live_questions (id INTEGER PRIMARY KEY AUTOINCREMENT,room_id TEXT NOT NULL,user_id INTEGER NOT NULL,body TEXT NOT NULL,answer TEXT,status TEXT NOT NULL DEFAULT 'open',gift_event_id INTEGER UNIQUE,created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP)`,
  `CREATE TABLE IF NOT EXISTS live_events (id INTEGER PRIMARY KEY AUTOINCREMENT,host_id INTEGER NOT NULL,title TEXT NOT NULL,starts_at TEXT NOT NULL,created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP)`,
  `CREATE TABLE IF NOT EXISTS live_event_reminders (event_id INTEGER NOT NULL,user_id INTEGER NOT NULL,PRIMARY KEY(event_id,user_id))`,
  `CREATE TABLE IF NOT EXISTS live_memberships (host_id INTEGER NOT NULL,user_id INTEGER NOT NULL,kind TEXT NOT NULL CHECK(kind IN ('fanclub','subscription')),expires_at TEXT,created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP,PRIMARY KEY(host_id,user_id,kind))`,
  `CREATE TABLE IF NOT EXISTS live_games (id INTEGER PRIMARY KEY AUTOINCREMENT,room_id TEXT NOT NULL,host_id INTEGER NOT NULL,type TEXT NOT NULL,status TEXT NOT NULL DEFAULT 'lobby' CHECK(status IN ('lobby','active','ended')),state TEXT NOT NULL,version INTEGER NOT NULL DEFAULT 1,created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP,updated_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP)`,
  `CREATE TABLE IF NOT EXISTS live_game_scores (room_id TEXT NOT NULL,user_id INTEGER NOT NULL,points INTEGER NOT NULL DEFAULT 0,wins INTEGER NOT NULL DEFAULT 0,updated_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP,PRIMARY KEY(room_id,user_id))`,
  'CREATE INDEX IF NOT EXISTS idx_live_games_room ON live_games(room_id,status,id)',
  `CREATE TABLE IF NOT EXISTS live_room_extras (room_id TEXT PRIMARY KEY,state TEXT NOT NULL DEFAULT '{}',updated_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP)`,
  `CREATE TABLE IF NOT EXISTS live_battle_scores (battle_id INTEGER NOT NULL,room_id TEXT NOT NULL,user_id INTEGER NOT NULL,points INTEGER NOT NULL DEFAULT 0,updated_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP,PRIMARY KEY(battle_id,room_id,user_id))`,
  `CREATE TABLE IF NOT EXISTS live_team_members (room_id TEXT NOT NULL,user_id INTEGER NOT NULL,team TEXT NOT NULL CHECK(team IN ('A','B')),PRIMARY KEY(room_id,user_id))`,
  `CREATE TABLE IF NOT EXISTS live_alerts (id INTEGER PRIMARY KEY AUTOINCREMENT,room_id TEXT NOT NULL,kind TEXT NOT NULL,body TEXT NOT NULL,created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP)`,
  `CREATE INDEX IF NOT EXISTS idx_live_alerts_room ON live_alerts(room_id,id)`,
  `CREATE TABLE IF NOT EXISTS live_treasure_claims (room_id TEXT NOT NULL,treasure_id TEXT NOT NULL,user_id INTEGER NOT NULL,coins INTEGER NOT NULL,created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP,PRIMARY KEY(room_id,treasure_id,user_id))`,
  // Snapshot 44: interaktive Live-Geschenke loesen serverseitig echte
  // Wirkungen aus. UNIQUE(gift_event_id) = genau ein Effekt pro
  // gebuchtem Geschenk (Retry/Race erzeugt nie einen zweiten).
  `CREATE TABLE IF NOT EXISTS live_gift_effects (id INTEGER PRIMARY KEY AUTOINCREMENT,gift_event_id INTEGER NOT NULL UNIQUE,room_id TEXT NOT NULL,sender_id INTEGER NOT NULL,host_id INTEGER NOT NULL,gift_name TEXT NOT NULL,effect_type TEXT NOT NULL CHECK(effect_type IN ('poll','vote','question','wheel','song','music_request')),payload TEXT NOT NULL DEFAULT '{}',status TEXT NOT NULL DEFAULT 'active' CHECK(status IN ('active','queued','done','closed')),created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP)`,
  'CREATE INDEX IF NOT EXISTS idx_live_gift_effects_room ON live_gift_effects(room_id,id DESC)',
  'CREATE INDEX IF NOT EXISTS idx_live_gift_effects_queue ON live_gift_effects(room_id,effect_type,status,id)',
  `CREATE TABLE IF NOT EXISTS live_voice_messages (id INTEGER PRIMARY KEY AUTOINCREMENT,room_id TEXT NOT NULL,user_id INTEGER NOT NULL,mime TEXT NOT NULL,data_base64 TEXT NOT NULL,byte_size INTEGER NOT NULL,duration_ms INTEGER NOT NULL,client_msg_id TEXT,created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP,UNIQUE(room_id,user_id,client_msg_id))`,
  `CREATE TABLE IF NOT EXISTS live_reports (id INTEGER PRIMARY KEY AUTOINCREMENT,room_id TEXT NOT NULL,reporter_id INTEGER NOT NULL,reported_user_id INTEGER,reason TEXT NOT NULL,created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP)`
 ];
 await legacyBatch(env,creates);
 const pc=await tableInfo104(env,'live_polls').catch(()=>({results:[]}));if(!(pc.results||[]).some(c=>c.name==='kind'))await env.DB.prepare("ALTER TABLE live_polls ADD COLUMN kind TEXT NOT NULL DEFAULT 'poll'").run().catch(()=>{});
 if(!(pc.results||[]).some(c=>c.name==='gift_event_id'))await env.DB.prepare('ALTER TABLE live_polls ADD COLUMN gift_event_id INTEGER').run().catch(()=>{});
 await env.DB.prepare('CREATE UNIQUE INDEX IF NOT EXISTS idx_live_polls_gift_event ON live_polls(gift_event_id) WHERE gift_event_id IS NOT NULL').run().catch(()=>{});
 const qc=await tableInfo104(env,'live_questions').catch(()=>({results:[]}));if((qc.results||[]).length&&!(qc.results||[]).some(c=>c.name==='gift_event_id'))await env.DB.prepare('ALTER TABLE live_questions ADD COLUMN gift_event_id INTEGER').run().catch(()=>{});
 await env.DB.prepare('CREATE UNIQUE INDEX IF NOT EXISTS idx_live_questions_gift_event ON live_questions(gift_event_id) WHERE gift_event_id IS NOT NULL').run().catch(()=>{});
 const mc=await tableInfo104(env,'live_memberships').catch(()=>({results:[]}));if((mc.results||[]).length&&!(mc.results||[]).some(c=>c.name==='cancelled_at'))await env.DB.prepare('ALTER TABLE live_memberships ADD COLUMN cancelled_at TEXT').run().catch(()=>{});
 if((mc.results||[]).length&&!(mc.results||[]).some(c=>c.name==='payment_token'))await env.DB.prepare('ALTER TABLE live_memberships ADD COLUMN payment_token TEXT').run().catch(()=>{});
 const tc=await tableInfo104(env,'live_treasure_claims').catch(()=>({results:[]}));if((tc.results||[]).length&&!(tc.results||[]).some(c=>c.name==='applied'))await env.DB.prepare('ALTER TABLE live_treasure_claims ADD COLUMN applied INTEGER NOT NULL DEFAULT 0').run().catch(()=>{});
 const bc=await tableInfo104(env,'live_messages').catch(()=>({results:[]}));if((bc.results||[]).length&&!(bc.results||[]).some(c=>c.name==='bubble_design'))await env.DB.prepare('ALTER TABLE live_messages ADD COLUMN bubble_design TEXT').run().catch(()=>{});
 if((bc.results||[]).length&&!(bc.results||[]).some(c=>c.name==='voice_id'))await env.DB.prepare('ALTER TABLE live_messages ADD COLUMN voice_id INTEGER').run().catch(()=>{});
 if((bc.results||[]).length&&!(bc.results||[]).some(c=>c.name==='voice_duration_ms'))await env.DB.prepare('ALTER TABLE live_messages ADD COLUMN voice_duration_ms INTEGER').run().catch(()=>{});
 // Snapshot 92: alte Spielstaende/Claim-Geheimnisse nicht ewig
 // liegen lassen. Beendetes Spiel bleibt 30 Tage sichtbar
 // (Gewinner/Revanche), verwaiste Lobby/Aktiv nach 7 Tagen weg,
 // abgelaufenes Abo-payment_token wird genullt (kein Geheimnis
 // im Altbestand; laufendes Abo behaelt seinen Token).
 try{
  await env.DB.prepare("DELETE FROM live_games WHERE (status='ended' AND (updated_at IS NULL OR updated_at<datetime('now','-30 days'))) OR (status IN ('lobby','active') AND updated_at<datetime('now','-7 days'))").run();
  await env.DB.prepare("UPDATE live_memberships SET payment_token=NULL WHERE payment_token IS NOT NULL AND expires_at IS NOT NULL AND expires_at<=datetime('now')").run();
 }catch(e){/* Aufraeumen darf Live nicht blockieren */}
})}
function liveIceServers(env,includeTurn148=true){ // 148 Lobby ohne Credentials
 const servers=[{urls:['stun:stun.cloudflare.com:3478','stun:stun.l.google.com:19302']}];
 // 145 (9945) TURN ehrlich: turn_configured nur bei wirklich
 // nutzbarer URL (Host/Port/Transport wie Client-Pruefung) +
 // Zugangsdaten ohne Steuerzeichen, gedeckelt/dedupliziert.
 // Vorher meldete turn:!!! oder Port 99999 TURN als aktiv,
 // RTCPeerConnection warf und Video scheiterte still.
 const urlOk145=u=>{const m=/^(turn|turns):(\[(?:[0-9a-fA-F:]+|::ffff:(?:\d{1,3}\.){3}\d{1,3})\]|[A-Za-z0-9](?:[A-Za-z0-9.-]*[A-Za-z0-9])?)(?::(\d{1,5}))?(\?transport=(?:udp|tcp))?$/i.exec(u);
  // 147 turns nur TCP. 148: IPv4-Oktette 0-255 (999.999.999.999
  // meldete TURN, Browser scheiterte), IPv6+IPv4 erlaubt.
  // 149: Hostname-Labels + IPv6-Gruppen echt pruefen wie Client
  // (a.-b.com, [1::2::3], [:::] meldeten TURN, RTC warf/DNS tot).
  if(!m)return false;
  const host148=m[2].replace(/^\[|\]$/g,'').replace(/^::ffff:/i,'');
  let hostOk149;
  if(m[2].startsWith('[')){
   const v6=m[2].slice(1,-1).toLowerCase();
   const v4tail=v6.startsWith('::ffff:')?v6.slice(7):'';
   if(v4tail)hostOk149=/^(?:\d{1,3}\.){3}\d{1,3}$/.test(v4tail)
    &&v4tail.split('.').every(o=>Number(o)<=255);
   else{
    const halves=v6.split('::');
    const groups=halves.flatMap(h=>h?h.split(':'):[]);
    hostOk149=halves.length<=2
     &&groups.every(g=>/^[0-9a-f]{1,4}$/.test(g))
     &&(halves.length===1?groups.length===8:groups.length<=7);
   }
  }else if(/^[0-9.]+$/.test(host148))
   hostOk149=/^(?:\d{1,3}\.){3}\d{1,3}$/.test(host148)
    &&host148.split('.').every(o=>Number(o)<=255);
  else hostOk149=host148.length<=253&&host148.split('.')
   .every(l=>l&&l.length<=63&&!l.startsWith('-')&&!l.endsWith('-'));
  return hostOk149&&(m[3]===undefined||(Number(m[3])>=1&&Number(m[3])<=65535))
   &&!(m[1].toLowerCase()==='turns'&&/transport=udp/i.test(m[4]||''))};
 const urls=[...new Set(String(env.TURN_URLS||'').split(',').map(x=>x.trim()).filter(urlOk145)
  .map(u=>u.replace(/^(turn|turns):([^?]+)(\?transport=(?:udp|tcp))?$/i,
   (a,s,h,tr)=>s.toLowerCase()+':'+h.toLowerCase()+(tr?tr.toLowerCase():''))))].slice(0,8);
 const username=typeof env.TURN_USERNAME==='string'?env.TURN_USERNAME:'';
 const credential=typeof env.TURN_CREDENTIAL==='string'?env.TURN_CREDENTIAL:'';
 const credOk145=s=>s.length>=1&&s.length<=512&&s===s.trim()&&!/[\u0000-\u001f\u007f]/.test(s); // 149 Rand-Leerzeichen = kaputt (Auth tot, Anzeige sagte eingerichtet)
 const turnConfigured148=urls.length>0&&credOk145(username)&&credOk145(credential);
 if(turnConfigured148&&includeTurn148)servers.push({urls,username,credential});
 // 148: Lobby meldet TURN ehrlich, gibt statische Credentials
 // aber nie an jeden Eingeloggten; volle ICE erst im Raum.
 return {ice_servers:servers,turn_configured:turnConfigured148,turn_credentials_in_room:turnConfigured148&&!includeTurn148};
}
async function liveCleanup(env){
 await ensureLiveTables(env);
 // 113 (6786): Frische als Instant (julianday kennt ISO-Offset),
 // Zukunft/Junk ist nicht frisch - Textvergleich hielt Raeume
 // mit heartbeat '2999-...' oder '...T...+02:00' ewig live und
 // Geister-Teilnehmer zaehlten als Zuschauer/Gastplaetze.
 await env.DB.prepare("DELETE FROM live_participants WHERE julianday(last_seen_at) IS NULL OR julianday(last_seen_at)<=julianday('now','-45 seconds') OR julianday(last_seen_at)>julianday('now','+60 seconds')").run();
 await env.DB.prepare("UPDATE live_rooms SET status='ended',ended_at=COALESCE(ended_at,CURRENT_TIMESTAMP) WHERE status='live' AND (ended_at IS NOT NULL AND trim(CAST(ended_at AS TEXT))<>'')").run();
 await env.DB.prepare("UPDATE live_rooms SET status='ended',ended_at=CURRENT_TIMESTAMP WHERE status='live' AND (julianday(heartbeat_at) IS NULL OR julianday(heartbeat_at)<=julianday('now','-60 seconds') OR julianday(heartbeat_at)>julianday('now','+60 seconds'))").run();
 // 135/8975: genau 1 Live je Host - aeltere Doppel-Raeume
 // (Race/Altbestand) beenden, neuester bleibt (wie Spiele).
 await env.DB.prepare("UPDATE live_rooms SET status='ended',ended_at=CURRENT_TIMESTAMP WHERE status='live' AND EXISTS (SELECT 1 FROM live_rooms r2 WHERE r2.host_id=live_rooms.host_id AND r2.status='live' AND (r2.created_at>live_rooms.created_at OR (r2.created_at=live_rooms.created_at AND r2.id>live_rooms.id)))").run();
 await env.DB.prepare("DELETE FROM live_signals WHERE julianday(created_at) IS NULL OR julianday(created_at)<=julianday('now','-10 minutes') OR julianday(created_at)>julianday('now','+60 seconds')").run();
}
async function liveRoomRow(env,roomId){
 await liveCleanup(env);
 return env.DB.prepare(`SELECT r.*,u.username AS host_username,u.display_name AS host_display_name,u.avatar_url AS host_avatar_url,u.is_test_bot AS host_is_test_bot
  FROM live_rooms r JOIN users u ON u.id=r.host_id WHERE r.id=? AND ${eligibleTarget('u')}`).bind(roomId).first();
}

async function liveExtras(env,roomId){await ensureLiveTables(env);const r=await env.DB.prepare('SELECT state FROM live_room_extras WHERE room_id=?').bind(roomId).first().catch(()=>null);try{return JSON.parse(r?.state||'{}')}catch(e){return{}}}
async function liveExtrasRaw(env,roomId){await ensureLiveTables(env);const r=await env.DB.prepare('SELECT state FROM live_room_extras WHERE room_id=?').bind(roomId).first().catch(()=>null);return r?.state||'{}'}
async function saveLiveExtras(env,roomId,st){await env.DB.prepare("INSERT INTO live_room_extras (room_id,state,updated_at) VALUES (?,?,CURRENT_TIMESTAMP) ON CONFLICT(room_id) DO UPDATE SET state=excluded.state,updated_at=CURRENT_TIMESTAMP").bind(roomId,JSON.stringify(st)).run()}
async function liveAlert(env,roomId,kind,body){await env.DB.prepare('INSERT INTO live_alerts (room_id,kind,body) VALUES (?,?,?)').bind(roomId,kind,String(body).slice(0,200)).run().catch(()=>{})}
function liveMultiplier(st){const now=Date.now();let m=1;
 // Snapshot 68 (KI8, 2277): Altbestand-Extras (speed_until Jahr
 // 2999, Phase 99) gaben dauerhaft Multiplikator.
 const active=v=>{const t=Date.parse(v||'');return t>now&&t<now+3600e3};
 if(active(st?.speed_until)&&[2,3].includes(st.speed_phase))m*=st.speed_phase;
 if(active(st?.boost_until))m*=2;return Math.min(6,m)}
async function addBattlePoints(env,roomId,userId,base){
 const b=await env.DB.prepare("SELECT * FROM live_battles WHERE (room_id=? OR opponent_room_id=?) AND status='active' AND (ends_at IS NULL OR ends_at>datetime('now')) ORDER BY id DESC LIMIT 1").bind(roomId,roomId).first().catch(()=>null);
 if(!b)return 0;const st=await liveExtras(env,roomId);const pts=Math.round(base*liveMultiplier(st));
 await env.DB.prepare("INSERT INTO live_battle_scores (battle_id,room_id,user_id,points,updated_at) VALUES (?,?,?,?,CURRENT_TIMESTAMP) ON CONFLICT(battle_id,room_id,user_id) DO UPDATE SET points=points+excluded.points,updated_at=CURRENT_TIMESTAMP").bind(b.id,roomId,userId,pts).run();
 if(b.mode==='team'){const tm=await env.DB.prepare('SELECT team FROM live_team_members WHERE room_id=? AND user_id=?').bind(roomId,userId).first().catch(()=>null);if(tm){st.team_scores=st.team_scores||{A:0,B:0};st.team_scores[tm.team]=(st.team_scores[tm.team]||0)+pts;await saveLiveExtras(env,roomId,st)}}
 return pts;
}
// Snapshot 46: toter debitLiveCoins entfernt (keine Caller; eine
// Abbuchung ohne Buchungszeile darf es nicht geben).
// Snapshot 68 (KI8, 2277): Live-Extras aus Altbestand nie roh
// (team_scores/treasure/speed_phase waren beliebige JSON-Werte,
// Poll-Optionen als String liessen live/room mit 500 crashen).
function safeExtrasView(extras){
 const num=v=>Number.isFinite(Number(v))?Math.max(0,Math.floor(Number(v))):0;
 const until=v=>{const t=typeof v==='string'?Date.parse(v):NaN;return(!Number.isNaN(t)&&t<Date.now()+366*86400e3)?v:null};
 const ts=extras&&typeof extras.team_scores==='object'&&extras.team_scores?extras.team_scores:{};
 const t=extras&&extras.treasure&&typeof extras.treasure==='object'?extras.treasure:null;
 return {multiplier:liveMultiplier(extras||{}),
  speed_until:until(extras?.speed_until),speed_phase:[2,3].includes(extras?.speed_phase)?extras.speed_phase:0,
  boost_until:until(extras?.boost_until),fog_until:until(extras?.fog_until),hammer_until:until(extras?.hammer_until),
  team_scores:{A:num(ts.A),B:num(ts.B)},
  treasure:t?{id:safeUsername(String(t.id||'')).slice(0,40),coins:num(t.coins),remaining:num(t.remaining),
   opens_at:until(t.opens_at),claimed:num(t.claimed)}:null};
}
async function liveRoomView(env,room,meId){
 // Blockierte (mit mir oder mit dem Host) tauchen in keiner
 // Live-Liste mehr auf; ich selbst bleibe immer sichtbar.
 const noBlock=`AND (u.id=? OR NOT EXISTS (SELECT 1 FROM blocks bl WHERE
   (bl.blocker_id=? AND bl.blocked_id=u.id) OR (bl.blocker_id=u.id AND bl.blocked_id=?)
   OR (bl.blocker_id=? AND bl.blocked_id=u.id) OR (bl.blocker_id=u.id AND bl.blocked_id=?)))`;
 const noBlockBinds=[meId,meId,meId,room.host_id,room.host_id];
 const parts=await env.DB.prepare(`SELECT p.user_id,p.role,p.publishing,u.username,u.display_name,u.avatar_url,u.is_test_bot,
  COALESCE((SELECT SUM(g.coins) FROM live_gift_events g WHERE g.room_id=p.room_id AND g.sender_id=p.user_id AND g.applied=1),0) AS gift_coins
  FROM live_participants p JOIN users u ON u.id=p.user_id
  WHERE p.room_id=? AND julianday(p.last_seen_at)>julianday('now','-45 seconds') AND julianday(p.last_seen_at)<=julianday('now','+60 seconds') AND ${eligibleTarget('u')} ${noBlock}
  ORDER BY CASE p.role WHEN 'host' THEN 0 WHEN 'guest' THEN 1 ELSE 2 END,p.joined_at`).bind(room.id,...noBlockBinds).all();
 const participants=(parts.results||[]).map(p=>({user_id:p.user_id,username:safeUsername(p.username),display_name:botName138(p.display_name,p.username,p.is_test_bot) /* 116: Alt-Username nie roh, Bot-Flag daneben */,avatar_url:safeStoredAvatarUrl(p.avatar_url,p.username),role:['host','guest','viewer'].includes(p.role)?p.role:'viewer',publishing:!!p.publishing,gift_coins:Math.max(0,Number(p.gift_coins)||0),is_test_bot:strictBot104(p.is_test_bot),is_me:p.user_id===meId}));
 const hostFollowingRow=room.host_id===meId?null:await env.DB.prepare('SELECT 1 x FROM follows WHERE follower_id=? AND following_id=?').bind(meId,room.host_id).first().catch(()=>null);
 const ranking=[...participants].filter(p=>p.gift_coins>0).sort((a,b)=>b.gift_coins-a.gift_coins).slice(0,10);
 const hostEffects=await activeEffectsFor(env,[room.host_id]);
 const set=await env.DB.prepare('SELECT * FROM live_room_settings WHERE room_id=?').bind(room.id).first().catch(()=>null);
 const mods=await env.DB.prepare(`SELECT m.user_id FROM live_moderators m JOIN users u ON u.id=m.user_id WHERE m.room_id=? AND ${eligibleTarget('u')}`).bind(room.id).all().catch(()=>({results:[]})); // 113: geloeschte/gesperrte Moderatoren nicht anzeigen
 const reqs=await env.DB.prepare(`SELECT r.user_id,r.status,u.username,u.display_name,u.is_test_bot FROM live_guest_requests r JOIN users u ON u.id=r.user_id JOIN live_participants lp148 ON lp148.room_id=r.room_id AND lp148.user_id=r.user_id AND julianday(lp148.last_seen_at)>julianday('now','-45 seconds') AND julianday(lp148.last_seen_at)<=julianday('now','+60 seconds') WHERE r.room_id=? AND r.status='pending' AND ${eligibleTarget('u')} ${noBlock} ORDER BY r.created_at LIMIT 20`).bind(room.id,...noBlockBinds).all().catch(()=>({results:[]}));
 // Snapshot 88 (KI2, 4215): Echtes Premium an Teilnehmern + Gast-Anfragen.
 const premiumEffects=await activeEffectsFor(env,[...participants.map(p=>p.user_id),...(reqs.results||[]).map(x=>x.user_id)]).catch(()=>new Map());
 participants.forEach(p=>{p.premium=!!(premiumEffects.get(p.user_id)&&premiumEffects.get(p.user_id).premium)});
 const extras=await liveExtras(env,room.id);
 const battle=await env.DB.prepare(`SELECT * FROM live_battles WHERE (room_id=? OR opponent_room_id=?) AND status IN ('pending','active') ORDER BY id DESC LIMIT 1`).bind(room.id,room.id).first().catch(()=>null);
 let battleView=null;
 if(battle){const otherId=battle.room_id===room.id?battle.opponent_room_id:battle.room_id;const other=await env.DB.prepare('SELECT r.gift_coins,r.likes_count,r.status,r.heartbeat_at,u.username,u.display_name,u.is_test_bot FROM live_rooms r JOIN users u ON u.id=r.host_id WHERE r.id=?').bind(otherId).first().catch(()=>null);const sc=await env.DB.prepare('SELECT room_id,COALESCE(SUM(points),0) points FROM live_battle_scores WHERE battle_id=? GROUP BY room_id').bind(battle.id).all().catch(()=>({results:[]}));const scoreFor=id=>Number((sc.results||[]).find(x=>x.room_id===id)?.points||0);const fog=extras.fog_until&&Date.parse(extras.fog_until)>Date.now();const endsMs=battle.ends_at?Date.parse(String(battle.ends_at).replace(' ','T')+'Z'):null;const otherLive113=!!other&&other.status==='live'&&Number.isFinite(Date.parse(String(other.heartbeat_at||'').replace(' ','T')+(String(other.heartbeat_at||'').includes('T')?'':'Z')))&&Date.parse(String(other.heartbeat_at||'').replace(' ','T')+(String(other.heartbeat_at||'').includes('T')?'':'Z'))>Date.now()-60000&&Date.parse(String(other.heartbeat_at||'').replace(' ','T')+(String(other.heartbeat_at||'').includes('T')?'':'Z'))<=Date.now()+60000;const phase=!otherLive113?'ended':battle.status==='pending'?'pending':(endsMs&&endsMs<=Date.now()?(endsMs+180000>Date.now()?'victory':'ended'):'active');const myPts=scoreFor(room.id),oppPts=scoreFor(otherId);const winner=phase==='victory'||phase==='ended'?(myPts>oppPts?'me':oppPts>myPts?'opponent':'tie'):null;const otherExtras=await liveExtras(env,otherId);battleView={id:battle.id,mode:battle.mode==='team'?'team':'solo',status:['pending','active'].includes(battle.status)?battle.status:'pending',phase,ends_at:battle.ends_at,victory_ends_at:endsMs?new Date(endsMs+180000).toISOString():null,winner,my_score:fog&&phase==='active'?null:myPts,opponent_score:fog&&phase==='active'?null:oppPts,fog:!!fog&&phase==='active',multiplier:liveMultiplier(extras),speed_until:safeExtrasView(extras).speed_until,speed_phase:safeExtrasView(extras).speed_phase,boost_until:safeExtrasView(extras).boost_until,team_scores:safeExtrasView(extras).team_scores,opponent:other?{username:other.username,display_name:botName138(other.display_name,other.username,other.is_test_bot),is_test_bot:strictBot104(other.is_test_bot)}:null,is_challenger:battle.room_id===room.id,victory_task:safePublicText(extras.victory_task||otherExtras.victory_task,200,null,'live-gift'),victory_task_response:safePublicText(extras.victory_task_response||otherExtras.victory_task_response,200,null,'live-gift'),can_rematch:phase==='victory'||phase==='ended'}}
 const poll=await env.DB.prepare("SELECT * FROM live_polls WHERE room_id=? AND status='open' ORDER BY id DESC LIMIT 1").bind(room.id).first().catch(()=>null);
 let pollView=null;
 if(poll){let opts=[];try{const parsed=JSON.parse(poll.options);opts=Array.isArray(parsed)?parsed.slice(0,4):[]}catch(e){}const votes=await env.DB.prepare('SELECT choice,COUNT(*) c FROM live_poll_votes WHERE poll_id=? GROUP BY choice').bind(poll.id).all().catch(()=>({results:[]}));pollView={id:poll.id,question:safePublicText(poll.question,200,'Umfrage','poll'),options:opts.map(o=>safePublicText(o,60,'','poll')),kind:['poll','gift','vote'].includes(poll.kind)?poll.kind:'poll',counts:opts.map((_,i)=>Number((votes.results||[]).find(v=>v.choice===i)?.c||0))};if(pollView.kind==='gift'){const gc=await env.DB.prepare('SELECT gift_name,COALESCE(SUM(coins),0) c FROM live_gift_events WHERE room_id=? AND applied=1 AND created_at>=? GROUP BY gift_name').bind(room.id,poll.created_at).all().catch(()=>({results:[]}));pollView.counts=opts.map(o=>Number((gc.results||[]).find(v=>v.gift_name===o)?.c||0))}}
 const qs=await env.DB.prepare(`SELECT q.id,q.body,q.answer,q.status,u.username,u.display_name,u.is_test_bot FROM live_questions q JOIN users u ON u.id=q.user_id WHERE q.room_id=? AND ${eligibleTarget('u')} ${noBlock} ORDER BY q.id DESC LIMIT 20`).bind(room.id,...noBlockBinds).all().catch(()=>({results:[]}));
 const pinned=set?.pinned_message_id?await env.DB.prepare(`SELECT m.body,m.bubble_design,u.username,u.display_name,u.is_test_bot FROM live_messages m JOIN users u ON u.id=m.user_id WHERE m.id=? AND m.room_id=?`).bind(set.pinned_message_id,room.id).first().catch(()=>null):null;
 const topComments=await env.DB.prepare(`SELECT m.user_id,u.username,u.display_name,u.is_test_bot,COUNT(*) comments FROM live_messages m JOIN users u ON u.id=m.user_id WHERE m.room_id=? AND m.kind='chat' AND ${eligibleTarget('u')} ${noBlock} GROUP BY m.user_id ORDER BY comments DESC LIMIT 5`).bind(room.id,...noBlockBinds).all().catch(()=>({results:[]}));
 const members=await env.DB.prepare("SELECT kind,COUNT(*) c FROM live_memberships WHERE host_id=? AND (expires_at IS NULL OR expires_at>datetime('now')) GROUP BY kind").bind(room.host_id).all().catch(()=>({results:[]}));
 let gameRow=await liveCurrentGame(env,room.id);gameRow=await liveGameTick(env,gameRow);
 const gameRanking=await env.DB.prepare(`SELECT s.user_id,s.points,s.wins,u.username,u.display_name,u.is_test_bot FROM live_game_scores s JOIN users u ON u.id=s.user_id WHERE s.room_id=? AND ${eligibleTarget('u')} ${noBlock} ORDER BY s.points DESC,s.wins DESC LIMIT 10`).bind(room.id,...noBlockBinds).all().catch(()=>({results:[]}));
 const leagueRow=await env.DB.prepare('SELECT COALESCE(SUM(points),0) points,COALESCE(SUM(wins),0) wins FROM live_game_scores WHERE user_id=?').bind(room.host_id).first().catch(()=>null);
 const leaguePoints=Number(leagueRow?.points||0);
 const mine=await env.DB.prepare("SELECT kind FROM live_memberships WHERE host_id=? AND user_id=? AND (expires_at IS NULL OR expires_at>datetime('now'))").bind(room.host_id,meId).all().catch(()=>({results:[]}));
 const gallery=await env.DB.prepare('SELECT gift_name,COUNT(*) count,COALESCE(SUM(coins),0) coins FROM live_gift_events WHERE room_id=? AND applied=1 GROUP BY gift_name ORDER BY coins DESC LIMIT 30').bind(room.id).all().catch(()=>({results:[]}));
 const alerts=await env.DB.prepare('SELECT id,kind,body,created_at FROM live_alerts WHERE room_id=? ORDER BY id DESC LIMIT 10').bind(room.id).all().catch(()=>({results:[]}));
 const myTeam=await env.DB.prepare('SELECT team FROM live_team_members WHERE room_id=? AND user_id=?').bind(room.id,meId).first().catch(()=>null);
 await ensureSearchBuildTables(env);
 const wishRows=await env.DB.prepare("SELECT id,label,gift_name,points,status,created_at,fulfilled_at FROM live_wishes WHERE room_id=? AND status IN ('open','fulfilled') ORDER BY CASE status WHEN 'open' THEN 0 ELSE 1 END,points DESC,id LIMIT 12").bind(room.id).all().catch(()=>({results:[]}));
 const wishes=(wishRows.results||[]).map(w=>({id:w.id,label:safePublicText(w.label,120,'','live-gift'),gift_name:safePublicText(w.gift_name,60,'Geschenk','gift'),gift_coins:LIVE_GIFT_PRICES[w.gift_name]||null,points:Number(w.points||0),status:['open','fulfilled'].includes(w.status)?w.status:'open',fulfilled_at:w.fulfilled_at||null}));
 const queueRows=await env.DB.prepare(`SELECT q.user_id,q.status,q.created_at,u.username,u.display_name,u.is_test_bot,COALESCE((SELECT SUM(g.coins) FROM live_gift_events g WHERE g.room_id=q.room_id AND g.sender_id=q.user_id AND g.applied=1),0) AS contribution FROM live_play_queue q JOIN users u ON u.id=q.user_id WHERE q.room_id=? AND q.status IN ('waiting','invited') AND ${eligibleTarget('u')} ${noBlock} ORDER BY q.created_at LIMIT 50`).bind(room.id,...noBlockBinds).all().catch(()=>({results:[]}));
 const isHostOrMod=room.host_id===meId||(mods.results||[]).some(x=>x.user_id===meId);
 const playQueueAll=(queueRows.results||[]).map((q,i)=>({position:i+1,user_id:q.user_id,username:safeUsername(q.username),display_name:botName138(q.display_name,q.username,q.is_test_bot),is_test_bot:strictBot104(q.is_test_bot),status:q.status,created_at:q.created_at,contribution:Number(q.contribution||0),is_me:q.user_id===meId}));
 const playQueue=isHostOrMod?playQueueAll:playQueueAll.filter(q=>q.is_me);
 // Kein gesetztes Ziel ist goal:null, kein Standard-Ziel. Nur eine
 // gespeicherte Zeile mit Name und Coins > 0 ist ein echtes Ziel -
 // auch wenn der Host es selbst "Creator-Ziel" genannt hat. Die
 // ''/0-Werte sind der "kein Ziel"-Zustand (s. live/settings, live/pin).
 const giftEffects=await loadLiveGiftEffects(env,room.id,20);
 const songQueue=giftEffects.filter(e=>(e.effect_type==='song'||e.effect_type==='music_request')&&e.status==='queued').reverse();
 const goalLabel=String(set?.goal_label||'').trim(),goalCoins=Number(set?.goal_coins||0);
 const goalView=goalLabel&&goalCoins>0?{label:safePublicText(goalLabel,120,'Ziel','live-title'),coins:goalCoins,progress:Number(room.gift_coins||0)}:null;
 const extraView={...safeExtrasView(extras),my_team:['A','B'].includes(myTeam?.team)?myTeam.team:null,guess:null /* Snapshot 56: Ratespiel entfernt */};
 return {id:room.id,host_id:room.host_id,host_premium:!!(hostEffects.get(room.host_id)&&hostEffects.get(room.host_id).premium),wishes,gift_effects:giftEffects,song_queue:songQueue,play_queue:playQueue,play_queue_count:playQueueAll.filter(q=>q.status==='waiting').length,extras:extraView,gift_gallery:(gallery.results||[]).map(g=>({gift_name:safePublicText(g.gift_name,60,'Geschenk','gift'),count:Number(g.count),coins:Number(g.coins)})),alerts:(alerts.results||[]).reverse().map(a=>({id:a.id,kind:safeUsername(String(a.kind||'')).slice(0,30),created_at:a.created_at,body:safePublicText(a.body,200,'','live-chat')})),host_live_effects:(hostEffects.get(room.host_id)||{}).live_effects||[],host_username:room.host_username,host_display_name:botName138(room.host_display_name,room.host_username,room.host_is_test_bot),host_is_test_bot:strictBot104(room.host_is_test_bot),host_avatar_url:safeStoredAvatarUrl(room.host_avatar_url,room.host_username),host_following_by_me:room.host_id===meId?null:!!hostFollowingRow,title:safePublicText(room.title,80,'Flivanto Live','live-title'),status:room.status==='live'?'live':'ended',likes_count:Math.max(0,Number(room.likes_count)||0),gift_coins:Math.max(0,Number(room.gift_coins)||0),viewer_count:participants.filter(p=>p.role==='viewer').length,participant_count:participants.length,my_guest_status:(await env.DB.prepare('SELECT status FROM live_guest_requests WHERE room_id=? AND user_id=?').bind(room.id,meId).first().catch(()=>null))?.status||null,participants,ranking,created_at:room.created_at,
  goal:goalView,guest_mode:['request','open','followers','off'].includes(set?.guest_mode)?set.guest_mode:'request',keywords:room.host_id===meId?stripInvisible(set?.keywords||'').slice(0,1000):'',moderator_ids:(mods.results||[]).map(x=>x.user_id),muted_ids:isHostOrMod?await liveMutedIds153(env,room):[],my_muted:room.host_id!==meId&&!isMainAdminName(participants.find(x=>x.is_me))&&await liveMuted148(env,room.id,meId),is_moderator:(mods.results||[]).some(x=>x.user_id===meId),guest_requests:room.host_id===meId?(reqs.results||[]).map(x=>({...x,is_test_bot:strictBot104(x.is_test_bot),username:safeUsername(x.username),display_name:botName138(x.display_name,x.username,x.is_test_bot),premium:!!(premiumEffects.get(x.user_id)&&premiumEffects.get(x.user_id).premium)})):[],battle:battleView,poll:pollView,questions:(qs.results||[]).map(q=>({id:q.id,body:safePublicText(q.body,300,'','live-chat'),answer:q.answer?safePublicText(q.answer,300,'','live-chat'):null,status:['open','answered'].includes(q.status)?q.status:'open',username:safeUsername(q.username),display_name:botName138(q.display_name,q.username,q.is_test_bot),is_test_bot:strictBot104(q.is_test_bot)})),pinned:pinned?{body:safePublicText(pinned.body,300,'','live-chat'),username:safeUsername(pinned.username),display_name:botName138(pinned.display_name,pinned.username,pinned.is_test_bot),is_test_bot:strictBot104(pinned.is_test_bot),bubble_design:parseBubbleDesign(pinned.bubble_design)}:null,membership_counts:Object.fromEntries((members.results||[]).filter(x=>['fanclub','subscription'].includes(x.kind)).map(x=>[x.kind,Number(x.c)])),my_memberships:(mine.results||[]).map(x=>x.kind).filter(k=>['fanclub','subscription'].includes(k)),top_commenters:(topComments.results||[]).map(x=>({user_id:x.user_id,username:safeUsername(x.username),display_name:botName138(x.display_name,x.username,x.is_test_bot),is_test_bot:strictBot104(x.is_test_bot),comments:Number(x.comments||0)})),reward_tier:Math.max(0,Number(room.gift_coins)||0)>=1000?'gold':Number(room.gift_coins||0)>=500?'silver':Number(room.gift_coins||0)>=100?'bronze':'start',voice_seats:20,max_people:20,max_guests:19,
  game:liveGameView(gameRow,meId),game_ranking:(gameRanking.results||[]).map(x=>({user_id:x.user_id,username:safeUsername(x.username),display_name:botName138(x.display_name,x.username,x.is_test_bot),is_test_bot:strictBot104(x.is_test_bot),points:Number(x.points||0),wins:Number(x.wins||0)})),
  league:{points:leaguePoints,wins:Number(leagueRow?.wins||0),label:leaguePoints>=500?'Liga Gold':leaguePoints>=200?'Liga Silber':leaguePoints>=50?'Liga Bronze':'Liga Start'},
  creator_rank:Math.max(0,Number(room.gift_coins)||0)>=1000?'Creator-Rang Gold':Number(room.gift_coins||0)>=500?'Creator-Rang Silber':Number(room.gift_coins||0)>=100?'Creator-Rang Bronze':'Creator-Rang Start'};
}
async function liveParticipant(env,roomId,userId){
 return env.DB.prepare("SELECT * FROM live_participants WHERE room_id=? AND user_id=? AND julianday(last_seen_at)>julianday('now','-45 seconds') AND julianday(last_seen_at)<=julianday('now','+60 seconds')").bind(roomId,userId).first(); // 113: Geist/Zukunft kein Teilnehmer
}
async function liveGuestApproved(env,room,userId){
 if(room.host_id===userId)return true;
 const set=await env.DB.prepare('SELECT guest_mode FROM live_room_settings WHERE room_id=?').bind(room.id).first().catch(()=>null);
 const mode=set?.guest_mode||'request';
 if(mode==='open')return true;
 if(mode==='off')return false;
 if(mode==='followers'){
  const f=await env.DB.prepare('SELECT 1 x FROM follows WHERE follower_id=? AND following_id=?').bind(userId,room.host_id).first().catch(()=>null);
  if(f)return true;
 }
 const r=await env.DB.prepare("SELECT 1 x FROM live_guest_requests WHERE room_id=? AND user_id=? AND status='approved'").bind(room.id,userId).first().catch(()=>null);
 return !!r;
}
async function liveRate(env,me,action,limit){
 if(isMainAdminName(me))return null; // 153 Haupt-Admin nie Rate (wie app.js)
 if(await rateLimit(env,me.id,'live_'+action,limit,'minute'))return null;
 // 148: aktionsspezifisch mit echter Restzeit + Scope, Client
 // pausiert dafuer nicht global Poll/Heartbeat (Firewall schon).
 const retry148=Math.max(1,Math.ceil((60000-(Date.now()%60000))/1000)); // 155 exakte Restzeit
 return json({ok:false,code:'rate_limited',rate_scope:'live_action',retry_after_seconds:retry148,retry_after:retry148,error:`Zu viele Aktionen. Bitte ${retry148} Sekunden warten.`},429,{'retry-after':String(retry148)});
}
// 147 Wortfilter normalisiert; 148: Umlaut-Ersatz symmetrisch
// (ae/a, oe/o, ue/u), Homoglyphen, mehr Leet, Wiederholung
// ab 3 auf 1 (spaaam=spam). Host bleibt frei.
function liveKeywordNorm147(v){
 const homo148={'æ':'a','œ':'o','ø':'o','đ':'d','ð':'d','þ':'th','ł':'l','ŋ':'n','ħ':'h','ŧ':'t','ƒ':'f','ƈ':'c','ſ':'s','ĸ':'k','η':'n','π':'n','σ':'o','φ':'o','п':'n','я':'r','з':'e','ɑ':'a','ꜱ':'s','ƨ':'s','ʃ':'s','ʂ':'s','ɩ':'i','ı':'i','ℓ':'l','ɵ':'o','ə':'e','ɛ':'e','ɣ':'y','ʏ':'y','ɴ':'n','ᴍ':'m','ᴘ':'p','ʀ':'r','ᴛ':'t','ᴜ':'u','ᴡ':'w','ʙ':'b','ᴄ':'c','ᴅ':'d','ᴇ':'e','ꜰ':'f','ɢ':'g','ʜ':'h','ɪ':'i','ᴊ':'j','ᴋ':'k','ʟ':'l','ᴏ':'o','а':'a','е':'e','о':'o','р':'p','с':'c','х':'x','у':'y','і':'i','ї':'i','ј':'j','ѕ':'s','һ':'h','к':'k','м':'m','н':'h','т':'t','в':'b','α':'a','ε':'e','ο':'o','ρ':'p','τ':'t','υ':'u','χ':'x','ι':'i','κ':'k','ν':'v','μ':'u','β':'b','ω':'w'};
 return String(v??'').toLowerCase()
  .replace(/[æœøđðþłŋħŧƒƈſĸηπσφпязеɑꜱƨʃʂɩıℓɵəɛɣʏɴᴍᴘʀᴛᴜᴡʙᴄᴅᴇꜰɢʜɪᴊᴋʟᴏаеорсхуіїјѕһкмнтвαεορτυχικνμβω]/g,c=>homo148[c]||c)
  .replace(/ä/g,'a').replace(/ö/g,'o').replace(/ü/g,'u').replace(/ß/g,'ss')
  .normalize('NFKD').replace(/[\u0300-\u036f]/g,'')
  .replace(/ae/g,'a').replace(/oe/g,'o').replace(/ue/g,'u')
  .replace(/(?<=[a-z])!(?=[a-z])/g,'i').replace(/(?<=[a-z])\+(?=[a-z])/g,'t').replace(/(?<=[a-z])\|(?=[a-z])/g,'l')
  .replace(/0/g,'o').replace(/1/g,'i').replace(/2/g,'z').replace(/3/g,'e').replace(/4/g,'a').replace(/5/g,'s').replace(/6/g,'g').replace(/7/g,'t').replace(/8/g,'b').replace(/9/g,'g').replace(/@/g,'a').replace(/\$/g,'s').replace(/€/g,'e')
  .replace(/[^a-z0-9]/g,'').replace(/(.)\1{2,}/g,'$1');
}
function liveKeywordHit147(keywords,text){
 const hay=liveKeywordNorm147(text);
 if(!hay)return false;
 // 149: Altbestand mit 1-Zeichen-Stichwort ("a") blockierte
 // fast jede Nachricht, obwohl Settings das laengst ablehnt;
 // >50 Stichworte deckeln (Pruefung je Nachricht, Rate/Perf).
 const hayC153=hay.replace(/(.)\1+/g,'$1'); // 153 spaam/helllo umgingen Filter
 return String(keywords||'').split(/[,;\n]/).slice(0,50)
  .map(liveKeywordNorm147)
  .filter(w=>w.length>=2&&w.replace(/(.)\1+/g,'$1').length>=2) // 153 Alt-"aa" inert
  .some(w=>{const wC=w.replace(/(.)\1+/g,'$1');
   return hay.includes(w)||(wC.length>=3&&hayC153.includes(wC))});
}
async function liveMuted148(env,roomId,userId){
 // 148: nur plausibles Fenster (max 1440 Min ab jetzt) aktiv;
 // Junk/fern Zukunft mutet nie ewig.
 const row=await env.DB.prepare('SELECT until_at FROM live_mutes WHERE room_id=? AND user_id=?').bind(roomId,userId).first().catch(()=>null);
 if(!row?.until_at)return false;
 const raw=String(row.until_at).trim();
 const t=Date.parse(raw.includes('T')?raw:raw.replace(' ','T')+'Z');
 return Number.isFinite(t)&&t>Date.now()&&t<=Date.now()+1441*60000;
}
async function liveKeywordBlocked148(env,room,me,texts){
 if(!room||room.host_id===me.id||isMainAdminName(me))return false; // 153 Haupt-Admin nie Wortfilter
 const list=(Array.isArray(texts)?texts:[texts]).filter(x=>typeof x==='string'&&x.trim());
 if(!list.length)return false;
 const set=await env.DB.prepare('SELECT keywords FROM live_room_settings WHERE room_id=?').bind(room.id).first().catch(()=>null);
 return !!set?.keywords&&list.some(x=>liveKeywordHit147(set.keywords,x));
}
// 153: Alt-Mute/Kick-Zeilen wirken nie gegen Haupt-Admin
// (Erstellen war schon geschuetzt, Durchsetzen nicht).
async function liveMutedFor153(env,room,me){
 if(!room||room.host_id===me.id||isMainAdminName(me))return false;
 return liveMuted148(env,room.id,me.id);
}
async function liveMutedIds153(env,room){
 const rows=await env.DB.prepare("SELECT m.user_id,u.username FROM live_mutes m JOIN users u ON u.id=m.user_id WHERE m.room_id=? AND datetime(m.until_at)>datetime('now') AND datetime(m.until_at)<=datetime('now','+1441 minutes')").bind(room.id).all().catch(()=>({results:[]}));
 // 155: Alt-Mute-Zeilen gegen Host/Haupt-Admin nie anzeigen
 // (wirken nicht, s. liveMutedFor153 - Anzeige war Fake-Stumm).
 return (rows.results||[]).filter(x=>x.user_id!==room.host_id&&!isMainAdminName(x)).map(x=>x.user_id);
}
async function liveKicked153(env,roomId,me){
 if(isMainAdminName(me))return false;
 return !!(await env.DB.prepare('SELECT 1 x FROM live_kicks WHERE room_id=? AND user_id=?').bind(roomId,me.id).first().catch(()=>null));
}
// 147 (10150) Genau 1 Live je Nutzer: Beitritt/Start in ein
// anderes Live verlaesst alle anderen (eigenes Host-Live
// endet, Gast-Sitz im Live-Spiel geht an Bot/Logik wie Leave).
async function liveLeaveOthers147(env,me,exceptRoomId){
 const rows=await env.DB.prepare(
  `SELECT r.id,r.host_id FROM live_rooms r
   LEFT JOIN live_participants p ON p.room_id=r.id AND p.user_id=?
   WHERE r.status='live' AND r.id<>?
     AND (p.user_id IS NOT NULL OR r.host_id=?)`)
  .bind(me.id,exceptRoomId||'',me.id).all().catch(()=>({results:[]}));
 for(const other of rows.results||[]){
  await liveGamePlayerLeft(env,other.id,me.id).catch(()=>{});
  await env.DB.prepare('DELETE FROM live_participants WHERE room_id=? AND user_id=?')
   .bind(other.id,me.id).run().catch(()=>{});
  await env.DB.prepare('DELETE FROM live_signals WHERE room_id=? AND (sender_id=? OR recipient_id=?)')
   .bind(other.id,me.id,me.id).run().catch(()=>{});
  if(other.host_id===me.id)
   await env.DB.prepare("UPDATE live_rooms SET status='ended',ended_at=CURRENT_TIMESTAMP WHERE id=?")
    .bind(other.id).run().catch(()=>{});
 }
}
async function liveBlocked(env,a,b){
 try{const r=await env.DB.prepare('SELECT 1 AS x FROM blocks WHERE (blocker_id=? AND blocked_id=?) OR (blocker_id=? AND blocked_id=?) LIMIT 1').bind(a,b,b,a).first();return !!r}catch(e){return false}
}
// 146 Zusatz Admin-Live-Sperren echt: Start/Beitritt geprueft,
// Haupt-Admin nie gesperrt, abgelaufene Sperre wirkt nicht.
async function liveAdminBanned146(env,user){
 if(!user||isMainAdminName(user))return false;
 try{await env.DB.prepare('CREATE TABLE IF NOT EXISTS live_admin_bans (user_id INTEGER PRIMARY KEY,until_at TEXT,reason TEXT NOT NULL DEFAULT \'\',created_by INTEGER,created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP)').run();
  const r=await env.DB.prepare("SELECT 1 x FROM live_admin_bans WHERE user_id=? AND (until_at IS NULL OR julianday(until_at)>julianday('now'))").bind(user.id).first();
  return !!r}catch(e){return false}
}

// --- Live-Spiele: Engine in game-engine.js (Snapshot 51, KI4) ---
// Gleiche Engine wie Spiele-Raeume ohne Stream; hier nur DB-Anbindung
// (live_games/live_game_scores) und Live-Ansicht. Sitz = user_id.
function liveGamePlayer(u,i){return gamePlayer({seat:String(u.id),user_id:u.id,username:u.username,display_name:botName138(u.display_name,u.username,u.is_test_bot),is_test_bot:u.is_test_bot},i)} // 104: Flag an Engine
function liveGameState(row){return parseState(row.state)}
function liveGameView(row,meId){
 if(!row)return null;const st=liveGameState(row);
 const view=gameView(st,String(meId),row.status,row.host_id===meId);
 view.id=row.id;view.room_id=row.room_id;view.host_id=row.host_id;view.version=row.version;
 view.is_invited=(st.invited||[]).includes(meId);
 return view;
}
async function liveCurrentGame(env,roomId){
 // Snapshot 63: beendetes Spiel bleibt sichtbar (Gewinner/Revanche),
 // bis Host es schliesst (closed) oder ein neues startet.
 const rows=await env.DB.prepare("SELECT * FROM live_games WHERE room_id=? AND status IN ('lobby','active','ended') ORDER BY id DESC LIMIT 5").bind(roomId).all().catch(()=>({results:[]}));
 for(const row of rows.results||[]){try{if(!JSON.parse(row.state||'{}').closed)return row}catch(e){return row}}
 return null;
}
// Snapshot 65 (KI4): Gewinner-Name aus display_name (vorher .name = undefined in der Meldung).
function liveGameCleanLeave(st,playerIdx){
 const pl=st.players[playerIdx];if(!pl||pl.left)return st.game_over?'ended':'active';
 // Snapshot 121 (KI4, 7531-7540): Nur left markieren und die
 // Engine normalisieren lassen. Die alten Hand-Resets hier
 // liefen auch, wenn jemand ging, der NICHT am Zug war: Mensch-
 // Wuerfel/Pflichtwurf (Blitz-Strafe umgangen, neuer Wurf),
 // Kniffel-Wurf und Mau-Mau-Strafziehen (pending_draw) des
 // Spielers am Zug wurden geloescht. Normalize kennt dagegen
 // jeden Fall echt: Nicht-Zug-Leave laesst den offenen Zug
 // stehen, Zug-Leave gibt frisch an den Naechsten weiter
 // (inkl. 10-s-Deadline, Domino-Eroeffner, Memory-Karte),
 // unter 2 Aktiven endet das Spiel mit Sieger/Nachricht.
 pl.left=true;
 liveNormalizeState(st);
 return st.game_over?'ended':'active';
}
async function liveGameTick(env,row){
 if(!row||row.status!=='active')return row;
 const st=liveGameState(row);
 if((st.type!=='quiz'&&st.type!=='ludo')||st.game_over)return row;
 const awards=[];const before=JSON.stringify(st);
 const r=gamePlay(st,String(row.host_id),true,'tick',{},awards);
 if(r?.error)return row;
 const status=r?.status||row.status;
 if(JSON.stringify(st)===before&&status===row.status)return row;
 if(await liveSaveGame(env,row,st,status)){
  for(const [seat,pts,win] of awards){const uid=Number(seat);if(uid>0)await liveAwardGame(env,row.room_id,uid,pts,win)}
  return await env.DB.prepare('SELECT * FROM live_games WHERE id=?').bind(row.id).first().catch(()=>row);
 }
 return row;
}
async function liveGamePlayerLeft(env,roomId,userId){
 const row=await liveCurrentGame(env,roomId);
 if(!row||row.status==='ended')return;
 const st=liveGameState(row);
 const idx=st.players.findIndex(p=>p.user_id===userId);
 if(idx<0)return;
 let status=row.status;
 if(row.status==='lobby'){st.players.splice(idx,1)}
 else status=liveGameCleanLeave(st,idx);
 if(status==='active'&&(st.type==='quiz'||st.type==='ludo')){
  const awards=[];const r=gamePlay(st,String(row.host_id),true,'tick',{},awards);
  if(!r?.error&&r?.status)status=r.status;
  if(await liveSaveGame(env,row,st,status)){
   for(const [seat,pts,win] of awards){const uid=Number(seat);if(uid>0)await liveAwardGame(env,roomId,uid,pts,win)}
  }
  return;
 }
 await liveSaveGame(env,row,st,status);
}
async function liveSaveGame(env,row,st,status){
 const r=await env.DB.prepare('UPDATE live_games SET state=?,status=?,version=version+1,updated_at=CURRENT_TIMESTAMP WHERE id=? AND version=?').bind(JSON.stringify(st),status||row.status,row.id,row.version).run();
 return !!r.meta?.changes;
}
async function liveAwardGame(env,roomId,userId,points,win){
 if(!userId||(!points&&!win))return;
 await env.DB.prepare(`INSERT INTO live_game_scores (room_id,user_id,points,wins) VALUES (?,?,?,?)
  ON CONFLICT(room_id,user_id) DO UPDATE SET points=points+excluded.points,wins=wins+excluded.wins,updated_at=CURRENT_TIMESTAMP`).bind(roomId,userId,points||0,win?1:0).run();
}

// --- Suche-Bau: Feed/Profile/Sicherheit/Abos/Live-Wuensche (lokal) ---
// Alle Tabellen idempotent; Migration: migration-search-build.sql.
// Keine Fake-Daten: Zaehler/Listen kommen nur aus echten Zeilen.
async function ensureSearchBuildTables(env){return legacyEnsureOnce(env,'search',async()=>{
 const creates=[ // 124: Video/Feed-Tabellen werden nicht mehr angelegt
  `CREATE TABLE IF NOT EXISTS live_wishes (id INTEGER PRIMARY KEY AUTOINCREMENT,room_id TEXT NOT NULL,host_id INTEGER NOT NULL,label TEXT NOT NULL,gift_name TEXT NOT NULL,points INTEGER NOT NULL DEFAULT 0,status TEXT NOT NULL DEFAULT 'open' CHECK(status IN ('open','fulfilled','closed')),created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP,fulfilled_at TEXT)`,
  'CREATE INDEX IF NOT EXISTS idx_live_wishes_room ON live_wishes(room_id,status,id)',
  `CREATE TABLE IF NOT EXISTS live_play_queue (room_id TEXT NOT NULL,user_id INTEGER NOT NULL REFERENCES users(id) ON DELETE CASCADE,status TEXT NOT NULL DEFAULT 'waiting' CHECK(status IN ('waiting','invited','declined','left')),created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP,PRIMARY KEY(room_id,user_id))`,
  'CREATE INDEX IF NOT EXISTS idx_live_play_queue_room ON live_play_queue(room_id,status,created_at)'
 ];
 const cols=[ // 124: kein videos.pinned_at/comments.client_msg_id mehr
  ['users','deactivated_at','TEXT'],
  ['profiles','activity_read_at','TEXT'],
  ['sessions','user_agent','TEXT'],
  ['sessions','last_seen_at','TEXT'],
  ['live_memberships','cancelled_at','TEXT'],
 ];
 // 99: gesund = 1 Probe. Optionale Tabellen (live_memberships/
 // comments/videos/profiles/sessions/users) nur heilen, wenn sie
 // existieren; fehlt eine, bleibt sie Sache ihres eigenen ensure
 // (wie bisher, kein Fake-Ready fuer spaeter entstehende Spalten:
 // Probe laeuft je Isolate/DB erneut, sobald Ready nicht gesetzt
 // ist - hier bewusst Ready trotz optional fehlender Tabelle,
 // weil deren ensure die Spalte beim Anlegen mitbringt bzw.
 // Router-Compat sie nachzieht).
 const tables=['live_wishes','live_play_queue',
   'users','profiles','sessions','live_memberships'];
 const idxNames=['idx_live_wishes_room','idx_live_play_queue_room'];
 let st=await legacyProbe(env,tables,cols,idxNames);
 const coreMissing=st.tablesMissing.filter(t=>!['users','profiles','sessions','live_memberships'].includes(t));
 if(!coreMissing.length&&!st.colsMissing.length&&!st.indexMissing.length)return;
 await legacyBatch(env,creates);
 st=await legacyProbe(env,tables,cols,idxNames);
 await legacyBatch(env,st.colsMissing.map(([t,c,ty])=>`ALTER TABLE ${t} ADD COLUMN ${c} ${ty}`));
})}
function deviceLabelFromUa(ua){
 const s=String(ua||'');
 const os=/Android/i.test(s)?'Android':/iPhone|iPad|iOS/i.test(s)?'iPhone/iPad':/Windows/i.test(s)?'Windows':/Macintosh|Mac OS/i.test(s)?'Mac':/Linux/i.test(s)?'Linux':'Gerät';
 const browser=/Edg\//i.test(s)?'Edge':/Firefox\//i.test(s)?'Firefox':/Chrome\//i.test(s)?'Chrome':/Safari\//i.test(s)?'Safari':'Browser';
 return os+' · '+browser;
}
async function handleSearchBuild(request,env,url,path){
 const isNew=path==='me/password'||path==='me/sessions'||path==='me/sessions/revoke'||path==='me/blocks'||path==='me/blocks/unblock'||path==='me/export'||path==='me/deactivate'||path==='me/delete'||path==='me/subscriptions'||path==='me/subscriptions/cancel'||path==='me/activity/read'||path==='wallet/transactions'||path.startsWith('users/');
 if(!isNew)return null;
 const auth=await requireAdult(request,env);if(auth.error)return auth.error;
 const me=auth.user;
 await ensureSearchBuildTables(env);await ensureVisibilityColumns(env);
 const body=request.method==='POST'||request.method==='DELETE'||request.method==='PATCH'?await safeBody(request):{};
 if(request.method==='POST'&&path==='me/password'){
  if(!await rateLimit(env,me.id,'password_change',5,'minute'))
   return json({ok:false,code:'rate_limited',error:'Bitte kurz warten und erneut versuchen.'},429);
  const current=typeof body.current_password==='string'?body.current_password:'';
  const next=typeof body.new_password==='string'?body.new_password:'';
  // Snapshot 58 (KI8, 1279): Kappe wie app.js/Register (vorher bis
  // 256-KB-Body als Passwort hashbar) und falsches Passwort ehrlich
  // 401 statt 403 (wie app.js).
  if(next.length<8||next.length>200)return json({ok:false,code:'weak_password',error:'Passwort muss 8 bis 200 Zeichen haben.'},400);
  if(next===current)return json({ok:false,error:'Das neue Passwort muss anders sein als das aktuelle.'},400);
  const row=await env.DB.prepare('SELECT password_hash,email,display_name FROM users WHERE id=?').bind(me.id).first();
  if(!row||!row.password_hash)return json({ok:false,error:'Für dieses Konto ist kein Passwort gesetzt. Melde dich über dein verknüpftes Netzwerk an.'},400);
  if(!await checkPassword(current,row.password_hash))
   return json({ok:false,code:'invalid_password',error:'Das aktuelle Passwort stimmt nicht.'},401);
  await env.DB.prepare('UPDATE users SET password_hash=? WHERE id=?').bind(await hashPassword(next),me.id).run();
  const token=sessionToken(request);
  let revoked=0;
  if(token){
   const r=await env.DB.prepare('DELETE FROM sessions WHERE user_id=? AND token_hash<>?').bind(me.id,await sha256(token)).run();
   revoked=r.meta?.changes||0;
  }
  if(row.email)await sendEmail(env,row.email,row.display_name,'Flivanto: Passwort geändert',`<h1>Passwort geändert, ${escapeHtml(row.display_name)}!</h1><p>Dein Flivanto-Passwort wurde gerade geändert. Alle anderen Geräte wurden abgemeldet.</p><p>Warst du das nicht? Ändere dein Passwort sofort erneut und melde dich beim Support.</p>`);
  return json({ok:true,message:'Passwort geändert. Alle anderen Geräte wurden abgemeldet.',other_sessions_revoked:revoked});
 }
 if(request.method==='GET'&&path==='me/sessions'){
  await ensureSessionsTable(env);
  const token=sessionToken(request);const currentHash=token?await sha256(token):'';
  const rows=await env.DB.prepare(`SELECT id,created_at,expires_at,last_seen_at,user_agent,(token_hash=?) AS is_current FROM sessions WHERE user_id=? AND julianday(expires_at)>julianday('now') ORDER BY is_current DESC,created_at DESC`).bind(currentHash,me.id).all();
  return json({ok:true,sessions:(rows.results||[]).map(s=>({id:s.id,device:deviceLabelFromUa(s.user_agent),created_at:s.created_at,last_seen_at:s.last_seen_at||s.created_at,expires_at:s.expires_at,is_current:!!s.is_current}))});
 }
 if(request.method==='POST'&&path==='me/sessions/revoke'){
  await ensureSessionsTable(env);
  const token=sessionToken(request);const currentHash=token?await sha256(token):'';
  if(body.all_other===true){
   const r=await env.DB.prepare('DELETE FROM sessions WHERE user_id=? AND token_hash<>?').bind(me.id,currentHash).run();
   return json({ok:true,revoked:r.meta?.changes||0,message:'Alle anderen Geräte wurden abgemeldet.'});
  }
  const id=body.session_id; // Snapshot 73 (KI8): strikt, kein "1"/[1]/true
  if(!Number.isSafeInteger(id)||id<1)return json({ok:false,error:'Sitzung fehlt.'},400);
  const row=await env.DB.prepare('SELECT token_hash FROM sessions WHERE id=? AND user_id=?').bind(id,me.id).first();
  if(!row)return json({ok:false,error:'Sitzung nicht gefunden.'},404);
  await env.DB.prepare('DELETE FROM sessions WHERE id=? AND user_id=?').bind(id,me.id).run();
  const wasCurrent=row.token_hash===currentHash;
  return json({ok:true,revoked:1,was_current:wasCurrent,message:wasCurrent?'Dieses Gerät wurde abgemeldet.':'Gerät wurde abgemeldet.'},200,wasCurrent?{'set-cookie':sessionClearCookie(url)}:{});
 }
 if(request.method==='GET'&&path==='me/blocks'){
  await ensureDatingTables(env);
  const rows=await env.DB.prepare(`SELECT b.blocked_id AS user_id,u.username,u.display_name,u.is_test_bot,b.created_at FROM blocks b JOIN users u ON u.id=b.blocked_id WHERE b.blocker_id=? ORDER BY b.created_at DESC LIMIT 201`).bind(me.id).all();
  const blocks=(rows.results||[]).map(x=>({...x,is_test_bot:strictBot104(x.is_test_bot),username:safeUsername(x.username),display_name:botName138(x.display_name,x.username,x.is_test_bot)})); // 106: Bot erkennbar
  return json({ok:true,blocks:blocks.slice(0,200),truncated:blocks.length>200});
 }
 if(request.method==='POST'&&path==='me/blocks/unblock'){
  // Snapshot 61 (KI8, 1576): Entblocken wie Blockieren drosseln
  // (block hat 60/Min., unblock war ungedrosselt).
  if(!await rateLimit(env,me.id,'unblock',60,'minute'))
   return json({ok:false,code:'rate_limited',error:'Zu viele Aktionen in kurzer Zeit. Bitte kurz warten.'},429);
  const targetId=body.target_user_id; // Snapshot 73 (KI8): strikt
  if(!Number.isSafeInteger(targetId)||targetId<1)return json({ok:false,error:'Ungültiger Nutzer'},400);
  // Snapshot 85 (KI8, 3974/3977): follow/restore_match/message
  // wurden still ignoriert - nur entblockt, kein Follow/Match,
  // keine Nachricht (Antwort sagte das sogar, ok:true trotzdem).
  if(body.follow===true||body.follow_back===true||body.restore_match===true||body.restore_matches===true
     ||(body.message!==undefined&&body.message!==null&&body.message!=='')||body.notify===true)
   return json({ok:false,code:'unblock_unsupported',error:'Entblocken stellt kein Folgen und kein Match wieder her und sendet keine Nachricht. Bitte getrennt folgen. Es wurde niemand entblockt.'},400);
  const r=await env.DB.prepare('DELETE FROM blocks WHERE blocker_id=? AND blocked_id=?').bind(me.id,targetId).run();
  // Snapshot 47: kein Fake-Erfolg, wenn gar keine Blockierung bestand.
  if(!r.meta?.changes)return json({ok:false,code:'not_blocked',error:'Diese Person war nicht (mehr) blockiert.'},404);
  return json({ok:true,unblocked:true,message:'Entblockt. Folgen und Matches werden nicht automatisch wiederhergestellt.'});
 }
 if(request.method==='GET'&&path==='me/export'){
  // 153/12262: format/since/until wurden hier still ignoriert
  // (app.js lehnte sie ab, Router schickt aber hierher).
  const fmt153=url.searchParams.get('format');
  if((fmt153&&fmt153!=='json')||url.searchParams.has('since')||url.searchParams.has('until'))
   return json({ok:false,code:'export_unsupported',error:'Der Export ist immer vollständig als JSON; ein anderes Format oder ein Zeitraum gibt es hier nicht.'},400);
  // Snapshot 61 (KI8, 1576): Export war im Legacy-Pfad ungedrosselt
  // (Router schickt me/export hierher, nicht an app.js mit Limit).
  // Schwerer Voll-Export aller Personendaten: 30/Tag reicht ehrlich.
  if(!await rateLimit(env,me.id,'data_export',30,'day'))
   return rate429155('day','Zu viele Exporte. Bitte später erneut.'); // 155/13373
  await ensureDatingTables(env);await ensureShopTables(env);await ensureBubbleDesignColumns(env);
  // 146/10006 DSGVO: fehlende/fehlerhafte Bereiche ehrlich
  // ausweisen statt 'Vollstaendig' zu faken (Tabelle weg =
  // Bereich fehlt im Export, wird unten benannt).
  const fehlend146=[];
  const safe=async(p,label)=>{try{const r=await p;return r.results||[]}catch(e){if(label)fehlend146.push(label);return[]}};
  const one=async(p,label)=>{try{return await p}catch(e){if(label)fehlend146.push(label);return null}};
  // Snapshot 47: Export-Kappungen ehrlich ausweisen (LIMIT+1-Probe).
  const kommentareAlle=await safe(env.DB.prepare('SELECT id,video_id,body,created_at FROM comments WHERE user_id=? ORDER BY created_at DESC LIMIT 1001').bind(me.id).all());
  const nachrichtenAlle=await safe(env.DB.prepare('SELECT id,match_id,sender_id,receiver_id,body,read_at,created_at,bubble_design FROM messages WHERE sender_id=? OR receiver_id=? ORDER BY created_at LIMIT 2001').bind(me.id,me.id).all());
  const walletTx=await loadWalletTransactions(env,me.id);
  // Snapshot 74 (KI8, 2873): uebrige Listen waren unbegrenzt (1005
  // Videos = 1005 Zeilen + falsches 'Vollstaendig'). Jetzt je
  // 1001er-Probe, Kappung auf 1000 und ehrlicher Hinweis.
  const capped=async(label,sql,...binds)=>{
   const rows=await safe(env.DB.prepare(sql+' LIMIT 1001').bind(...binds).all(),label);
   if(rows.length>1000)gekuerzt.push(label+' (nur 1000)');
   return rows.slice(0,1000)};
  const gekuerzt=[];
  if(kommentareAlle.length>1000)gekuerzt.push('kommentare (nur neueste 1000)');
  if(nachrichtenAlle.length>2000)gekuerzt.push('nachrichten (nur aelteste 2000)');
  if(walletTx.truncated)gekuerzt.push('transaktionen (nur neueste 200)');
  const eigeneVideos=await capped('eigene_videos','SELECT id,title,description,video_url,thumbnail_url,views,visibility,created_at,pinned_at FROM videos WHERE user_id=? ORDER BY created_at DESC',me.id);
  const gelikteVideos=await capped('gelikte_videos','SELECT video_id,created_at FROM video_likes WHERE user_id=?',me.id);
  const gemerkteVideos=await capped('gemerkte_videos','SELECT video_id,created_at FROM video_saves WHERE user_id=?',me.id);
  const empfohleneVideos=await capped('empfohlene_videos','SELECT video_id,created_at FROM video_reposts WHERE user_id=?',me.id);
  const folgeIch=await capped('folge_ich','SELECT following_id AS user_id,created_at FROM follows WHERE follower_id=?',me.id);
  const follower=await capped('follower','SELECT follower_id AS user_id,created_at FROM follows WHERE following_id=?',me.id);
  const blockiert=await capped('blockiert','SELECT blocked_id AS user_id,created_at FROM blocks WHERE blocker_id=?',me.id);
  const meineMeldungen=await capped('meine_meldungen','SELECT id,reported_id,context,reason,details,status,created_at FROM reports WHERE reporter_id=?',me.id);
  const matches=await capped('matches','SELECT id,user_a_id,user_b_id,created_at,unmatched_at FROM matches WHERE user_a_id=? OR user_b_id=?',me.id,me.id);
  const sitzungen=await capped('sitzungen','SELECT id,created_at,expires_at,last_seen_at,user_agent FROM sessions WHERE user_id=?',me.id); /*153/12261 Geraete-Angabe ist eigene Angabe*/
  // 146 Zusatz DSGVO: Support/Invite/Privacy/Refund/Chat/Live/
  // Profilbilder (nur Metadaten, keine Passwoerter/Token-Hashes).
  const supportMeldungen=await capped('support_meldungen','SELECT id,category,title,description,status,app_version,platform,created_at FROM support_bug_reports WHERE user_id=? ORDER BY id DESC',me.id);
  const raumNachrichten=await capped('raum_nachrichten','SELECT id,room_id,body,created_at FROM chat_room_messages WHERE sender_id=? ORDER BY id DESC',me.id);
  const freundeNachrichten=await capped('freunde_nachrichten','SELECT id,sender_id,receiver_id,body,created_at FROM friend_text_messages WHERE sender_id=? OR receiver_id=? ORDER BY id DESC',me.id,me.id);
  const liveNachrichten=await capped('live_nachrichten','SELECT id,room_id,kind,body,coins,created_at FROM live_messages WHERE user_id=? ORDER BY id DESC',me.id);
  const kaeufe=await capped('kaeufe','SELECT id,item_id,category,pay_currency,price_amount,created_at FROM shop_purchases WHERE user_id=? ORDER BY id DESC',me.id);
  const profilbilder=await capped('profilbilder','SELECT kind,mime,byte_size,width,height,updated_at FROM profile_media WHERE user_id=?',me.id);
  const inviteAlsEinlader=await capped('invite_eingeladen','SELECT invitee_id,status,reward_coins,created_at,rewarded_at FROM referrals146 WHERE inviter_id=?',me.id);
  const inviteAlsEingeladener=await capped('invite_einladung','SELECT inviter_id,status,reward_coins,created_at,rewarded_at FROM referrals146 WHERE invitee_id=?',me.id);
  const coinErstattungen=await capped('coin_erstattungen','SELECT purchase_id,coins,status,created_at,completed_at FROM coin_refunds146 WHERE user_id=?',me.id);
  // 147: profile_links hat links_json (kein label/url) - Export
  // meldete den Bereich immer als fehlend, Links fehlten.
  const profilLinksRow=await one(env.DB.prepare('SELECT links_json,updated_at FROM profile_links WHERE user_id=?').bind(me.id).first(),'profil_links');
  let profilLinks=[];try{const parsed147=JSON.parse(profilLinksRow?.links_json||'[]');if(Array.isArray(parsed147))profilLinks=parsed147.slice(0,100).map(x=>({label:typeof x?.label==='string'?x.label.slice(0,80):null,url:typeof x?.url==='string'?x.url.slice(0,500):null}))}catch(e){fehlend146.push('profil_links_json')}
  const inviteCode147=await one(env.DB.prepare('SELECT code,created_at FROM invite_codes146 WHERE user_id=?').bind(me.id).first(),'invite_code');
  const privacy147=await one(env.DB.prepare('SELECT discreet_mode,updated_at FROM user_privacy146 WHERE user_id=?').bind(me.id).first(),'datenschutz_einstellungen');
  const thumbs147=await capped('profilbild_thumbnails','SELECT kind,mime,byte_size,width,height,updated_at FROM profile_thumbs146 WHERE user_id=?',me.id);
  const geschenke147=await capped('geschenke','SELECT id,sender_id,receiver_id,item_id,applied,created_at FROM gift_events /* 147 echte Spalten */ WHERE sender_id=? OR receiver_id=? ORDER BY id DESC',me.id,me.id);
  // Voice nur Metadaten (kein Audio-Base64 im Export), ehrlich benannt.
  const voiceMeta147={};
  for(const [label147,sql147,binds147] of [
   ['dating','SELECT id,match_id,sender_id,receiver_id,mime,byte_size,duration_ms,created_at FROM dating_voice_messages WHERE sender_id=? OR receiver_id=? ORDER BY id DESC',[me.id,me.id]],
   ['raum','SELECT id,room_id,sender_id,mime,byte_size,duration_ms,created_at FROM chatroom_voice_messages WHERE sender_id=? ORDER BY id DESC',[me.id]],
   ['freunde','SELECT id,sender_id,receiver_id,mime,byte_size,duration_ms,created_at FROM friend_voice_messages WHERE sender_id=? OR receiver_id=? ORDER BY id DESC',[me.id,me.id]],
   ['live','SELECT id,room_id,user_id,mime,byte_size,duration_ms,created_at FROM live_voice_messages WHERE user_id=? ORDER BY id DESC',[me.id]],
   ['spiele','SELECT id,room_id,sender_id,mime,byte_size,duration_ms,created_at FROM game_voice_messages WHERE sender_id=? ORDER BY id DESC',[me.id]]]){
   voiceMeta147[label147]=await capped('voice_'+label147,sql147,...binds147);}
  const chatRaeume147=await capped('chat_raeume','SELECT room_id,role,joined_at FROM chat_room_members WHERE user_id=?',me.id);
  const spielRaeume147=await capped('spiel_raeume','SELECT room_id,role,joined_at FROM game_room_members WHERE user_id=?',me.id);
  const liveRaeume147=await capped('live_raeume','SELECT id,title,status,gift_coins,created_at,ended_at FROM live_rooms WHERE host_id=? ORDER BY created_at DESC',me.id);
  const events147=await capped('dating_events','SELECT event_id,joined_at FROM dating_event_participants WHERE user_id=?',me.id);
  const swipes146=await capped('swipes','SELECT to_user_id,liked,created_at FROM swipes WHERE from_user_id=?',me.id);
  const einstellungen146=await one(env.DB.prepare('SELECT friend_invite_dismissed,updated_at FROM user_ui_preferences WHERE user_id=?').bind(me.id).first(),'einstellungen');
  // 148/10228: Bereiche fehlten komplett im Export, obwohl
  // 'Vollstaendig' behauptet wurde (Anfragen, Moderation,
  // Premium-Extras/Abos, Daily-Pick, Spiele-Chat).
  const followAnfragen148=await capped('follow_anfragen','SELECT requester_id,target_id,status,created_at FROM follow_requests WHERE requester_id=? OR target_id=?',me.id,me.id);
  const verwarnungen148=await capped('verwarnungen','SELECT id,category,severity,source,status,seen_at,created_at,expires_at FROM moderation_warnings WHERE user_id=? ORDER BY id DESC',me.id);
  const sperren148=await capped('sperren','SELECT id,category,severity,days,permanent,until,revoked_at,created_at FROM moderation_strikes WHERE user_id=? ORDER BY id DESC',me.id);
  const einsprueche148=await capped('einsprueche','SELECT id,text,status,created_at,decided_at FROM moderation_appeals WHERE user_id=? ORDER BY id DESC',me.id);
  const extras148=await capped('premium_extras','SELECT item_id,category,quantity,expires_at,cancelled_at,updated_at FROM user_entitlements WHERE user_id=?',me.id);
  const liveAbos148=await capped('live_abos','SELECT host_id,kind,expires_at,cancelled_at,created_at FROM live_memberships WHERE user_id=?',me.id);
  const daily148=await capped('dating_daily','SELECT pick_date,to_user_id,created_at FROM dating_daily_picks147 WHERE user_id=? ORDER BY pick_date DESC',me.id);
  const spielChat148=await capped('spiele_chat','SELECT id,room_id,kind,body,created_at FROM game_room_messages WHERE user_id=? ORDER BY id DESC',me.id);
  // 149/10366: Entwuerfe/Geraet/Likes/Interessen/Live-
  // Geschenke/Meldungen fehlten, Export sagte 'Vollstaendig'.
  // Geraete-Hash + Token-Hashes nie (nur Zeiten).
  const entwuerfe149=await capped('chat_entwuerfe','SELECT chat_kind,target_id,body,updated_at FROM chat_drafts WHERE user_id=? ORDER BY updated_at DESC',me.id);
  const geraet149=await one(env.DB.prepare('SELECT created_at,last_seen_at FROM device_accounts WHERE user_id=?').bind(me.id).first(),'geraete_konto');
  const likes149=await capped('likes','SELECT video_id,created_at FROM likes WHERE user_id=?',me.id);
  const interessen149=await capped('studio_interessen','SELECT kind,created_at FROM studio_interests WHERE user_id=?',me.id);
  const liveGeschenke149=await capped('live_geschenke','SELECT id,room_id,sender_id,host_id,gift_name,coins,diamonds,created_at FROM live_gift_events WHERE sender_id=? OR host_id=? ORDER BY id DESC',me.id,me.id);
  const meldungenGegen149=await capped('meldungen_gegen_mich','SELECT id,context,reason,status,created_at FROM reports WHERE reported_id=? OR target_user_id=? ORDER BY id DESC',me.id,me.id);
  const voiceMeldungen149=await capped('voice_meldungen','SELECT id,context,status,created_at FROM voice_reports WHERE reporter_id=? OR reported_user_id=? ORDER BY id DESC',me.id,me.id);
  const chatEinladungen149=await capped('chat_einladungen','SELECT room_id,user_id,invited_by,created_at FROM chat_room_invites WHERE user_id=? OR invited_by=?',me.id,me.id);
  // 153/12261: eigene Bereiche fehlten, Export sagte trotzdem
  // 'Vollstaendig' (eigene Raeume, Dating-Events/Anrufe nur
  // Metadaten, Social nur Anbieter ohne Fremd-ID/Token,
  // Live-Teilnahme/Mod/Mute/Kick, Raum-Bann/Anfrage/Meldung,
  // Kommentar-Voice nur Metadaten, Moderations-Ereignisse).
  const eigeneChatRaeume153=await capped('eigene_chat_raeume','SELECT id,name,description,visibility,created_at FROM chat_rooms WHERE creator_id=? ORDER BY id DESC',me.id);
  const eigeneSpielRaeume153=await capped('eigene_spiel_raeume','SELECT id,game_type,title,visibility,status,max_players,created_at,ended_at FROM game_rooms WHERE host_id=? ORDER BY id DESC',me.id);
  const datingEvents153=await capped('dating_events_eigene','SELECT id,title,city,starts_at,capacity FROM dating_events WHERE host_id=? ORDER BY starts_at DESC',me.id);
  const datingAnrufe153=await capped('dating_anrufe_metadaten','SELECT id,match_id,caller_id,callee_id,status,created_at,ended_at FROM dating_calls WHERE caller_id=? OR callee_id=? ORDER BY id DESC',me.id,me.id);
  const social153=await capped('social_verknuepfungen','SELECT provider,email_at_link,created_at,last_login_at FROM social_identities WHERE user_id=?',me.id);
  const liveTeilnahme153=await capped('live_teilnahmen','SELECT room_id,role,publishing,joined_at,last_seen_at FROM live_participants WHERE user_id=?',me.id);
  const liveMod153=await capped('live_moderator','SELECT room_id,created_at FROM live_moderators WHERE user_id=?',me.id);
  const liveMute153=await capped('live_stumm','SELECT room_id,until_at FROM live_mutes WHERE user_id=?',me.id);
  const liveKick153=await capped('live_kicks','SELECT room_id,created_at FROM live_kicks WHERE user_id=?',me.id);
  const raumBann153=await capped('chat_raum_banns','SELECT room_id,banned_by,created_at FROM chat_room_bans WHERE user_id=?',me.id);
  const raumAnfragen153=await capped('chat_raum_anfragen','SELECT room_id,created_at FROM chat_room_join_requests WHERE user_id=?',me.id);
  const raumMeldungen153=await capped('chat_raum_meldungen','SELECT id,room_id,reporter_id,reported_user_id,reason,status,created_at FROM chat_room_reports WHERE reporter_id=? OR reported_user_id=? ORDER BY id DESC',me.id,me.id);
  const kommentarVoice153=await capped('voice_kommentare','SELECT id,target_type,target_id,mime,byte_size,duration_ms,moderation_status,deleted_at,created_at FROM comment_voice_messages WHERE user_id=? ORDER BY id DESC',me.id);
  const modEreignisse153=await capped('moderations_ereignisse','SELECT id,category,action,source,created_at FROM moderation_events WHERE user_id=? ORDER BY id DESC',me.id);
  const feedFeedback153=await capped('feed_feedback','SELECT creator_id,video_id,kind,created_at FROM feed_feedback WHERE user_id=?',me.id);
  const followEreignisse153=await capped('follow_ereignisse','SELECT follower_id,following_id,delta,created_at FROM follow_events WHERE follower_id=? OR following_id=? ORDER BY id DESC',me.id,me.id);
  // 153/12261: grober Dating-Standort als eigene Angabe
  // (Stadt/Raster/Zeit/Opt-ins) - Werte nie, Router entfernt
  // Koordinaten-Schluessel aus jeder Antwort (Schutz bleibt).
  const raster153=await one(env.DB.prepare('SELECT show_city,show_distance,location_updated_at,(coarse_lat IS NOT NULL AND coarse_lon IS NOT NULL) AS raster_gesetzt FROM profiles WHERE user_id=?').bind(me.id).first(),'dating_raster');
  const data={
   vollstaendigkeit:(gekuerzt.length||fehlend146.length)
     ?('Nicht vollstaendig: '+[...gekuerzt.map(x=>'gekuerzt '+x),
        ...fehlend146.map(x=>'Bereich fehlt '+x)].join(', '))
     :'Vollstaendig, nichts gekuerzt.',
   gekuerzt,fehlende_bereiche:fehlend146,
   exportiert_am:new Date().toISOString(),app:'Flivanto',
   konto:await one(env.DB.prepare('SELECT id,username,display_name,email,city,bio,avatar_url,birthdate,email_verified_at,terms_accepted_at,created_at,deactivated_at,bubble_design,bubble_design_valid_from FROM users WHERE id=?').bind(me.id).first())
     ||await one(env.DB.prepare('SELECT id,username,display_name,email,city,bio,birthdate,email_verified_at,created_at,deactivated_at,bubble_design,bubble_design_valid_from FROM users WHERE id=?').bind(me.id).first(),'konto'),
   profil:await one(env.DB.prepare('SELECT interests,gender,looking_for,account_visibility,show_city,show_distance,dating_visible,dating_suspended,dating_profile_created_at,dating_bio,dating_photos,location_updated_at,last_active_at FROM profiles WHERE user_id=?') /*153/12261 looking_for/Fotos/Suspendierung fehlten*/.bind(me.id).first(),'profil'),
   dating_einstellungen:await one(env.DB.prepare('SELECT looking_for_gender,age_min,age_max,max_distance_km,goal,interests,smoking,alcohol,children,updated_at FROM dating_preferences WHERE user_id=?').bind(me.id).first(),'dating_einstellungen'),
   eigene_videos:eigeneVideos,
   kommentare:kommentareAlle.slice(0,1000),
   gelikte_videos:gelikteVideos,
   gemerkte_videos:gemerkteVideos,
   empfohlene_videos:empfohleneVideos,
   folge_ich:folgeIch,
   follower,
   blockiert,
   meine_meldungen:meineMeldungen,
   matches,
   nachrichten:nachrichtenAlle.slice(0,2000),
   wallet:await loadWallet(env,me.id,me),
   transaktionen:walletTx.transactions,
   inventar:await loadInventory(env,me.id),
   sitzungen,
   support_meldungen:supportMeldungen,
   raum_nachrichten:raumNachrichten,
   freunde_nachrichten:freundeNachrichten,
   live_nachrichten:liveNachrichten,
   kaeufe,
   profilbilder_metadaten:profilbilder,
   invite_eingeladen:inviteAlsEinlader,
   invite_einladung:inviteAlsEingeladener,
   coin_erstattungen:coinErstattungen,
   profil_links:profilLinks,
   invite_code:inviteCode147,
   datenschutz_einstellungen:privacy147,
   profilbild_thumbnails_metadaten:thumbs147,
   geschenke:geschenke147,
   voice_metadaten:voiceMeta147,
   voice_hinweis:'Sprachnachrichten stehen nur mit Metadaten im Export, ohne Audio-Datei.',
   chat_raeume:chatRaeume147,
   spiel_raeume:spielRaeume147,
   live_raeume_eigene:liveRaeume147,
   dating_event_teilnahmen:events147,
   swipes:swipes146,
   einstellungen:einstellungen146,
   follow_anfragen:followAnfragen148,
   verwarnungen:verwarnungen148,
   sperren:sperren148,
   einsprueche:einsprueche148,
   premium_extras:extras148,
   live_abos:liveAbos148,
   dating_daily:daily148,
   spiele_chat:spielChat148,
   chat_entwuerfe:entwuerfe149,
   geraete_konto:geraet149,
   likes:likes149,
   studio_interessen:interessen149,
   live_geschenke:liveGeschenke149,
   meldungen_gegen_mich:meldungenGegen149,
   voice_meldungen:voiceMeldungen149,
   chat_einladungen:chatEinladungen149,
   eigene_chat_raeume:eigeneChatRaeume153,eigene_spiel_raeume:eigeneSpielRaeume153,
   dating_events_eigene:datingEvents153,dating_anrufe_metadaten:datingAnrufe153,
   social_verknuepfungen:social153,live_teilnahmen:liveTeilnahme153,
   live_moderator:liveMod153,live_stumm:liveMute153,live_kicks:liveKick153,
   chat_raum_banns:raumBann153,chat_raum_anfragen:raumAnfragen153,
   chat_raum_meldungen:raumMeldungen153,voice_kommentare_metadaten:kommentarVoice153,
   moderations_ereignisse:modEreignisse153,feed_feedback:feedFeedback153,
   follow_ereignisse:followEreignisse153,
   dating_raster:raster153?{stadt_anzeigen:!!raster153.show_city,
     entfernung_anzeigen:!!raster153.show_distance,
     raster_gesetzt:!!raster153.raster_gesetzt,raster_grad:0.05,
     aktualisiert_am:raster153.location_updated_at||null,
     hinweis:'Nur grobes 0,05-Grad-Raster fuer Dating-Swipe, nie exakte Koordinaten; Werte stehen aus Standortschutz nicht im Export. Loeschen: Dating-Standort entfernen (beendet Matches).'}:null,
   datenschutz:{
     download:'Dieser Export ist deine Datenkopie (JSON).',
     loeschen:'Konto loeschen geht in den Einstellungen mit Passwort + LÖSCHEN; danach sind Konto und Sitzungen weg.',
     loeschfristen:[
       'Abgelaufene Sitzungen: 7 Tage nach Ablauf',
       'Verbrauchte/abgelaufene E-Mail-Links: 30 Tage',
       'Rate-Limit-Zaehler: 7 Tage',
       'Live-Signaling: 7 Tage',
       'Offene Invite-Zuordnung ohne Bestaetigung: 180 Tage',
       'Konto-Daten: bis du das Konto loeschst','Fristen laufen nicht automatisch: ein Admin fuehrt sie in der App aus (Loeschfristen), danach sind faellige Zeilen weg'],
     creator:'Creator-Auszahlung/KYC/Steuern/Rechnungen sind nicht aktiv, kein Echtgeld.'}
  };
  return new Response(JSON.stringify(data,null,2),{status:200,headers:{'content-type':'application/json; charset=utf-8','content-disposition':'attachment; filename="flivanto-meine-daten.json"','cache-control':'no-store','x-content-type-options':'nosniff','referrer-policy':'no-referrer'}});
 }
 if(request.method==='POST'&&(path==='me/deactivate'||path==='me/delete')){
  // 153/12264: Dieser Legacy-Pfad loeschte nur ~38 Tabellen
  // (Chat/Dating/Spiele/Voice/Meldungen blieben als Waisen)
  // und verlangte beim Deaktivieren confirm:true statt
  // DEAKTIVIEREN. Router schickt me/delete+deactivate an
  // app.js (volles Cleanup, Passwort+Bestaetigungswort).
  // Fail-closed statt Teil-Loeschung, falls Routing kippt.
  return json({ok:false,code:'account_remove_via_app',error:'Deaktivieren/Löschen läuft über den App-Pfad im Profil (Passwort + Bestätigungswort). Hier wurde nichts geändert.'},503);
  const isDelete=path==='me/delete';
  if(isMainAdminName(me))return json({ok:false,error:'Das Haupt-Admin-Konto kann hier nicht deaktiviert oder gelöscht werden, damit der Haupt-Admin-Zugang erhalten bleibt.'},403);
  if(!await rateLimit(env,me.id,isDelete?'account_delete':'account_deactivate',5,'minute'))
   return json({ok:false,code:'rate_limited',error:'Bitte kurz warten und erneut versuchen.'},429);
  const row=await env.DB.prepare('SELECT password_hash FROM users WHERE id=?').bind(me.id).first();
  // Snapshot 73 (KI8): ["passwort"] wurde per String() zum Passwort.
  if(typeof body.password!=='string'||!row||!row.password_hash||!await checkPassword(body.password,row.password_hash))
   return json({ok:false,code:'invalid_password',error:'Das Passwort stimmt nicht.'},401);
  if(isDelete&&(typeof body.confirm!=='string'||body.confirm.trim().toUpperCase()!=='LÖSCHEN'))
   return json({ok:false,error:'Bitte zur Bestätigung LÖSCHEN eingeben.'},400);
  if(!isDelete&&body.confirm!==true)
   return json({ok:false,error:'Bitte die Deaktivierung bestätigen.'},400);
  if(!isDelete){
   await ensureDatingTables(env);
   await env.DB.batch([
    env.DB.prepare('UPDATE users SET deactivated_at=CURRENT_TIMESTAMP WHERE id=?').bind(me.id),
    env.DB.prepare('UPDATE profiles SET dating_visible=0 WHERE user_id=?').bind(me.id),
    dissolveMatchesStmt(env,me.id),
    env.DB.prepare('DELETE FROM sessions WHERE user_id=?').bind(me.id)
   ]);
   return json({ok:true,deactivated:true,message:'Konto deaktiviert. Dein Profil ist versteckt. Durch erneute Anmeldung wird es wieder aktiviert.'},200,{'set-cookie':sessionClearCookie(url)});
  }
  const cleanup=[
   'DELETE FROM live_play_queue WHERE user_id=?',
   'DELETE FROM live_wishes WHERE host_id=?',
   'DELETE FROM live_messages WHERE user_id=?',
   'DELETE FROM live_gift_events WHERE sender_id=? OR host_id=?',
   'DELETE FROM live_gift_effects WHERE sender_id=? OR host_id=?',
   'DELETE FROM live_memberships WHERE user_id=? OR host_id=?',
   'DELETE FROM live_moderators WHERE user_id=?',
   'DELETE FROM live_mutes WHERE user_id=?',
   'DELETE FROM live_guest_requests WHERE user_id=?',
   'DELETE FROM live_questions WHERE user_id=?',
   'DELETE FROM live_poll_votes WHERE user_id=?',
   'DELETE FROM live_team_members WHERE user_id=?',
   'DELETE FROM live_game_scores WHERE user_id=?',
   'DELETE FROM live_battle_scores WHERE user_id=?',
   'DELETE FROM live_treasure_claims WHERE user_id=?',
   'DELETE FROM live_reports WHERE reporter_id=? OR reported_user_id=?',
   'DELETE FROM live_events WHERE host_id=?',
   'DELETE FROM live_event_reminders WHERE user_id=?',
   'DELETE FROM video_saves WHERE user_id=?',
   'DELETE FROM video_reposts WHERE user_id=?',
   'DELETE FROM video_shares WHERE user_id=?',
   'DELETE FROM feed_feedback WHERE user_id=? OR creator_id=?',
   // 146 Zusatz: Sitzungen/Tokens/Wallet/Profil + neue Tabellen
   'DELETE FROM sessions WHERE user_id=?',
   'DELETE FROM email_tokens WHERE user_id=?',
   'DELETE FROM email_verification_tokens WHERE user_id=?',
   'DELETE FROM wallet_transactions WHERE user_id=?',
   'DELETE FROM wallets WHERE user_id=?',
   'DELETE FROM profiles WHERE user_id=?',
   'DELETE FROM profile_media WHERE user_id=?',
   'DELETE FROM profile_links WHERE user_id=?',
   'DELETE FROM profile_thumbs146 WHERE user_id=?',
   'DELETE FROM support_bug_idempotency WHERE user_id=?',
   'DELETE FROM support_bug_reports WHERE user_id=?',
   'DELETE FROM invite_codes146 WHERE user_id=?',
   'DELETE FROM referrals146 WHERE invitee_id=? OR inviter_id=?',
   'DELETE FROM user_privacy146 WHERE user_id=?',
   'DELETE FROM coin_refunds146 WHERE user_id=?',
   'DELETE FROM shop_purchases WHERE user_id=?',
   'DELETE FROM user_entitlements WHERE user_id=?'
  ];
  for(const sql of cleanup){
   try{
    const n=(sql.match(/\?/g)||[]).length;
    await env.DB.prepare(sql).bind(...Array(n).fill(me.id)).run();
   }catch(e){}
  }
  await env.DB.prepare('DELETE FROM users WHERE id=?').bind(me.id).run();
  return json({ok:true,deleted:true,message:'Dein Konto und deine Daten wurden gelöscht.'},200,{'set-cookie':sessionClearCookie(url)});
 }
 if(request.method==='GET'&&path==='me/subscriptions'){
  await ensureShopTables(env);try{await ensureLiveTables(env)}catch(e){}
  await ensureSearchBuildTables(env);
  // 134/8865: nur Katalog-Premium, Menge ganzzahlig, Ablauf
  // echt (NULL/Junk war 'aktiv fuer immer'). Basis frei.
  const premium=await env.DB.prepare(`SELECT item_id,expires_at,cancelled_at,updated_at,(datetime(expires_at) IS NOT NULL AND datetime(expires_at)>datetime('now')) AS active FROM user_entitlements WHERE user_id=? AND category='premium' AND item_id IN ('premium_7d','premium_30d','premium_90d') AND typeof(quantity) IN ('integer','real') AND quantity>=1 AND quantity=CAST(quantity AS INTEGER) AND datetime(expires_at) IS NOT NULL ORDER BY expires_at DESC`).bind(me.id).all().catch(()=>({results:[]}));
  const memberships=await env.DB.prepare(`SELECT m.host_id,m.kind,m.expires_at,m.cancelled_at,m.created_at,u.username,u.display_name,u.is_test_bot FROM live_memberships m JOIN users u ON u.id=m.host_id WHERE m.user_id=? ORDER BY m.created_at DESC`).bind(me.id).all().catch(()=>({results:[]}));
  return json({ok:true,
   premium:(premium.results||[]).map(x=>({item_id:x.item_id,expires_at:x.expires_at,cancelled_at:x.cancelled_at||null,active:!!x.active,auto_renew:false})), // 138/9267 Kuendigung sichtbar, bezahlte Zeit laeuft
   memberships:(memberships.results||[]).filter(x=>['fanclub','subscription'].includes(x.kind)).map(x=>({host_id:x.host_id,host_username:safeUsername(x.username),host_display_name:botName138(x.display_name,x.username,x.is_test_bot),host_is_test_bot:strictBot104(x.is_test_bot),kind:x.kind,expires_at:x.expires_at,cancelled_at:x.cancelled_at||null,active:x.kind==='fanclub'?true:(!!x.expires_at&&Number.isFinite(Date.parse(String(x.expires_at).replace(' ','T')+'Z'))&&Date.parse(String(x.expires_at).replace(' ','T')+'Z')>Date.now()),auto_renew:false /* 138/9267 Abo ohne Ablauf ist nicht aktiv */}))});
 }
 if(request.method==='POST'&&path==='me/subscriptions/cancel'){
  // Snapshot 62 (KI8, 1673): Kuendigen war ungedrosselt.
  if(!await rateLimit(env,me.id,'subscriptions_cancel',20,'minute'))
   return json({ok:false,code:'rate_limited',error:'Bitte kurz warten.'},429);
  const kind=typeof body.kind==='string'?body.kind:''; // Snapshot 73 (KI8): strikt
  // Snapshot 80 (KI8, 3474/3477): refund/immediate still ignoriert
  // (keine Rueckbuchung, bezahlte Zeit laeuft weiter).
  if(body.refund===true||body.immediate===true||body.refund_coins!==undefined)
   return json({ok:false,code:'cancel_refund_unsupported',error:'Kündigung ohne Rückbuchung; bezahlte Zeit läuft bis zum Ablauf weiter. Es wurde nichts gekündigt.'},400);
  // Snapshot 70 (KI8, 2473): Wiederholungs-Kuendigung war Fake-Erfolg
  // (Premium ohne Marker, Abo per COALESCE), host_id wurde koerziert.
  if(kind==='premium'){
   await ensureShopTables(env);
   const active=await env.DB.prepare(`SELECT cancelled_at FROM user_entitlements WHERE user_id=? AND category='premium' AND item_id IN ('premium_7d','premium_30d','premium_90d') AND typeof(quantity) IN ('integer','real') AND quantity>=1 AND quantity=CAST(quantity AS INTEGER) AND datetime(expires_at) IS NOT NULL AND datetime(expires_at)>datetime('now')`).bind(me.id).all(); // 134/8865
   if(!(active.results||[]).length)return json({ok:false,error:'Kein aktives Premium gefunden.'},404);
   if((active.results||[]).every(x=>x.cancelled_at))return json({ok:false,code:'already_cancelled',error:'Premium ist schon gekündigt. Deine bezahlte Zeit läuft bis zum Ablaufdatum weiter.'},409);
   await env.DB.prepare(`UPDATE user_entitlements SET cancelled_at=COALESCE(cancelled_at,CURRENT_TIMESTAMP),updated_at=CURRENT_TIMESTAMP WHERE user_id=? AND category='premium' AND item_id IN ('premium_7d','premium_30d','premium_90d') AND typeof(quantity) IN ('integer','real') AND quantity>=1 AND quantity=CAST(quantity AS INTEGER) AND datetime(expires_at) IS NOT NULL AND datetime(expires_at)>datetime('now')`).bind(me.id).run(); // 134/8865 bezahlte Zeit laeuft weiter
   return json({ok:true,message:'Premium verlängert sich nicht automatisch. Deine bezahlte Zeit läuft bis zum Ablaufdatum weiter.'});
  }
  if(kind==='fanclub'||kind==='subscription'){
   const hostId=body.host_id;
   if(!Number.isSafeInteger(hostId)||hostId<1)return json({ok:false,error:'Host fehlt.'},400);
   if(kind==='fanclub'){
    const r=await env.DB.prepare('DELETE FROM live_memberships WHERE host_id=? AND user_id=? AND kind=?').bind(hostId,me.id,kind).run();
    if(!r.meta?.changes)return json({ok:false,error:'Keine Fanclub-Mitgliedschaft gefunden.'},404);
    return json({ok:true,message:'Fanclub-Mitgliedschaft beendet.'});
   }
   const cur=await env.DB.prepare(`SELECT cancelled_at FROM live_memberships WHERE host_id=? AND user_id=? AND kind='subscription' AND expires_at>datetime('now')`).bind(hostId,me.id).first();
   if(!cur)return json({ok:false,error:'Kein aktives Abo bei diesem Host gefunden.'},404);
   if(cur.cancelled_at)return json({ok:false,code:'already_cancelled',error:'Dieses Abo ist schon gekündigt. Deine bezahlte Zeit läuft bis zum Ablaufdatum weiter.'},409);
   await env.DB.prepare(`UPDATE live_memberships SET cancelled_at=CURRENT_TIMESTAMP WHERE host_id=? AND user_id=? AND kind='subscription' AND cancelled_at IS NULL`).bind(hostId,me.id).run();
   return json({ok:true,message:'Abo gekündigt. Es verlängert sich nicht; deine bezahlte Zeit läuft bis zum Ablaufdatum weiter. Kein Geld wird zurückgebucht.'});
  }
  return json({ok:false,error:'Unbekanntes Abo.'},400);
 }
 if(request.method==='POST'&&path==='me/activity/read'){
  // Snapshot 83 (KI8, 3774/3777): delete/clear/mark_unread wurden
  // still ignoriert - Aktivitaet blieb, nur gelesen markiert.
  if(body.delete===true||body.clear===true||body.mark_unread===true)
   return json({ok:false,code:'activity_read_unsupported',error:'Aktivität wird hier nur als gelesen markiert, nicht gelöscht oder ungelesen. Es wurde nichts geändert.'},400);
  // Snapshot 62 (KI8, 1673): Lesestand-Schreiben war ungedrosselt.
  if(!await rateLimit(env,me.id,'activity_read',60,'minute'))
   return json({ok:false,code:'rate_limited',error:'Bitte kurz warten.'},429);
  await env.DB.prepare(`INSERT INTO profiles (user_id,activity_read_at) VALUES (?,CURRENT_TIMESTAMP) ON CONFLICT(user_id) DO UPDATE SET activity_read_at=CURRENT_TIMESTAMP`).bind(me.id).run();
  return json({ok:true,unread:0});
 }
 if(request.method==='GET'&&path==='wallet/transactions'){
  const filter=String(url.searchParams.get('filter')||'all');
  const data=await loadWalletTransactions(env,me.id);
  let txs=data.transactions;
  if(filter!=='all')txs=txs.filter(t=>t.kind_group===filter||t.kind===filter);
  if(url.searchParams.get('format')==='csv'){
   const esc=v=>'"'+String(v??'').replace(/"/g,'""')+'"';
   const lines=[['Beleg','Datum','Art','Titel','Details','Coins','Diamanten'].join(';')];
   for(const t of txs)lines.push([t.id||'',t.created_at||'',t.kind_group||t.kind||'',t.title||'',t.detail||'',t.coins_delta||0,t.diamonds_delta||0].map(esc).join(';'));
   return new Response('\ufeff'+lines.join('\n'),{status:200,headers:{'content-type':'text/csv; charset=utf-8','content-disposition':'attachment; filename="flivanto-transaktionen.csv"','cache-control':'no-store','x-content-type-options':'nosniff','referrer-policy':'no-referrer'}});
  }
  return json({ok:true,filter,transactions:txs,truncated:!!data.truncated,rewards:data.rewards}); /*149/10358 Kappung ehrlich*/
 }
 if(request.method==='GET'&&path.startsWith('users/')){
  const rest=path.slice('users/'.length);
  const parts=rest.split('/');
  // Snapshot 74 (KI8, 2874): kaputte Prozent-Kodierung (%E0%A4%A)
  // warf URIError -> 500; Extra-Segmente (users/x/videos/extra)
  // lieferten Videos statt ehrlich 404.
  let decodedName='';try{decodedName=decodeURIComponent(parts[0]||'')}catch(e){return json({ok:false,error:'Profil nicht gefunden.'},404)}
  if(parts.length>1)return json({ok:false,error:'Profil nicht gefunden.'},404); // 124 keine Profil-Videos/Highlights
  const username=normalizeUsername(decodedName);
  if(!username)return json({ok:false,error:'Profil nicht gefunden.'},404);
  const target=await env.DB.prepare(`SELECT u.id,u.username,u.display_name,u.bio,u.avatar_url,u.city,u.is_test_bot,COALESCE(p.account_visibility,'public') AS account_visibility,COALESCE(p.show_city,0) AS show_city,p.interests FROM users u LEFT JOIN profiles p ON p.user_id=u.id WHERE lower(u.username)=? AND ${eligibleTarget('u')} AND (NOT ${flagSql122('p.dating_suspended')}) AND ${NO_BLOCK_WITH_ME}`)
   .bind(username,me.id,me.id).first();
  if(!target)return json({ok:false,error:'Profil nicht gefunden.'},404);
  const isSelf=target.id===me.id;
  const following=!!await env.DB.prepare('SELECT 1 AS x FROM follows WHERE follower_id=? AND following_id=?').bind(me.id,target.id).first();
  const requested=!!await env.DB.prepare("SELECT 1 AS x FROM follow_requests WHERE requester_id=? AND target_id=? AND status='pending'").bind(me.id,target.id).first();
  // Snapshot 66 (KI8, 2072): 'private' hiess hier ploetzlich
  // Follower-sichtbar (app.js/Banner/Videos: niemand) und die Stadt
  // wurde bei show_city auch Nicht-Followern gezeigt.
  const canSee=isSelf||target.account_visibility==='public'
    ||(target.account_visibility==='followers'&&following);
  // 130/8469: distinct, kein Selbst-Follow, Blockierte (beide
  // Richtungen zum Ziel) zaehlen nicht - wie eigene Zahlen.
  const counts=canSee?await env.DB.prepare(`SELECT (SELECT COUNT(DISTINCT fu.id) FROM follows f JOIN users fu ON fu.id=f.following_id WHERE f.follower_id=? AND fu.id<>? AND ${eligibleTarget('fu')} AND ${notBotSql104('fu')} AND NOT EXISTS (SELECT 1 FROM blocks bl WHERE (bl.blocker_id=? AND bl.blocked_id=fu.id) OR (bl.blocker_id=fu.id AND bl.blocked_id=?))) AS following,(SELECT COUNT(DISTINCT fu.id) FROM follows f JOIN users fu ON fu.id=f.follower_id WHERE f.following_id=? AND fu.id<>? AND ${eligibleTarget('fu')} AND ${notBotSql104('fu')} AND NOT EXISTS (SELECT 1 FROM blocks bl WHERE (bl.blocker_id=? AND bl.blocked_id=fu.id) OR (bl.blocker_id=fu.id AND bl.blocked_id=?))) AS followers`).bind(target.id,target.id,target.id,target.id,target.id,target.id,target.id,target.id).first():null; // 124 kein Video-Like-Zaehler
  const media=canSee?await loadProfileMediaView(env,target.id,target.username):{avatar_url:null,banner_url:null,links:[]}; /*149*/
  const effects=await activeEffectsFor(env,[target.id]);
  return json({ok:true,profile:{user_id:target.id,username:safeUsername(target.username),display_name:botName138(target.display_name,target.username,target.is_test_bot),is_test_bot:strictBot104(target.is_test_bot),bio:canSee?safeProfileBio(target.bio||''):null,interests:canSee?safeProfileBio(target.interests||''):null,avatar_url:media.avatar_url||safeStoredAvatarUrl(target.avatar_url,target.username),banner_url:media.banner_url /*149/10316 ETag frisch statt Alt-Kopie*/,links:media.links,profile_links:media.links,city:isSelf?safeCity(target.city):null /* 110/6444 Stadt nur Dating-Swipe, nie Profil */,account_visibility:target.account_visibility,is_self:isSelf,following_by_me:following,requested_by_me:requested,restricted:!canSee,stats:counts?{following:counts.following||0,followers:counts.followers||0}:null,...effectView(effects.get(target.id))}});
 }
 return json({ok:false,error:'Route nicht gefunden'},404);
}

async function handleLive(request,env,url,path){
 const auth=await requireAdult(request,env);if(auth.error)return auth.error;
 const me=auth.user;await liveCleanup(env);await ensureBubbleDesignColumns(env);
 if(request.method==='GET'&&path==='live'){
  {const rl=await liveRate(env,me,'lobby',120);if(rl)return rl} // 149 Lobby-Poll 12/min normal, Spam ehrlich 429
  const rows=await env.DB.prepare(`SELECT r.*,u.username AS host_username,u.display_name AS host_display_name,u.avatar_url AS host_avatar_url,u.is_test_bot AS host_is_test_bot FROM live_rooms r JOIN users u ON u.id=r.host_id WHERE r.status='live' AND julianday(r.heartbeat_at)>julianday('now','-60 seconds') AND julianday(r.heartbeat_at)<=julianday('now','+60 seconds') AND ${eligibleTarget('u')} ORDER BY r.created_at DESC LIMIT 30`).all();
  const live=[];const seenHost135=new Set();for(const room of rows.results||[]){if(seenHost135.has(room.host_id))continue;seenHost135.add(room.host_id);if(await liveKicked153(env,room.id,me))continue; /*153 Haupt-Admin nie ausgesperrt*/ if(await liveAdminBanned146(env,{id:room.host_id,username:room.host_username}))continue;if(!(await liveBlocked(env,me.id,room.host_id)))live.push(await liveRoomView(env,room,me.id))} // 135 genau 1 je Host + 146 Kick/Admin-Sperre nicht listen
  const mine=live.find(r=>r.participants.some(p=>p.is_me))||null;
  return json({ok:true,live,current_live:mine,live_enabled:true,preview_only:false,likes_enabled:true,gift_sending_enabled:true,live_gift_sending_enabled:true,gifts_live_only:true,transport:'webrtc-mesh',...liveIceServers(env,false),empty_reason:live.length?null:'no_live'});
 }
 const body=request.method==='POST'?await safeBody(request,path==='live/voice'?COMMENT_VOICE_BODY_CAP:MAX_BODY_BYTES):{}; // 100x: Live-Voice 120 s braucht Voice-Body-Kappe
 // Snapshot 75 (KI8, 2971): room_id/live_session_id strikt Text -
 // String([roomId]) wirkte echt im Raum (Chat/Join/Geschenk).
 if(path.startsWith('live/')&&((body.room_id!==undefined&&body.room_id!==null&&typeof body.room_id!=='string')
   ||(body.live_session_id!==undefined&&body.live_session_id!==null&&typeof body.live_session_id!=='string')))
  return json({ok:false,code:'invalid_room_id',error:'Ungültiges Live.'},400);
 const roomId=(typeof body.room_id==='string'&&body.room_id?body.room_id
   :typeof body.live_session_id==='string'&&body.live_session_id?body.live_session_id
   :url.searchParams.get('room_id')||'').slice(0,80);
 if(path==='youtube/saved'||path.startsWith('youtube/')||path==='youtube')
  return json({ok:false,code:'youtube_removed',error:'YouTube entfernt.'},410);

 if(request.method==='POST'&&path==='live/start'){
  {const rl=await liveRate(env,me,'start',10);if(rl)return rl}
  if(await liveAdminBanned146(env,me))return json({ok:false,code:'live_banned',error:'Du bist für Live gesperrt. Ein Live wurde nicht gestartet.'},403); // 146
  // Snapshot 75 (KI8, 2971): Titel/force_new strikt - Array-Titel
  // startete echt, Objekt wurde '[object Object]'.
  if((body.title!==undefined&&body.title!==null&&typeof body.title!=='string')
     ||(body.force_new!==undefined&&typeof body.force_new!=='boolean'))
   return json({ok:false,error:'Titel bitte als Text.'},400);
  // Snapshot 79 (KI8, 3374/3377): visibility:'private'/is_private/
  // password wurden still ignoriert - das Live startete oeffentlich
  // und stand in der Live-Liste. Private Lives gibt es nicht, also
  // ehrlich ablehnen statt oeffentlich zu starten. Frontend sendet
  // nur title/force_new.
  if((body.visibility!==undefined&&body.visibility!=='public')
     ||(body.is_private!==undefined&&body.is_private!==false)
     ||(body.password!==undefined&&body.password!==null&&body.password!=='')
     ||(body.access_code!==undefined&&body.access_code!==null&&body.access_code!=='')
     // Snapshot 82 (KI8, 3674/3677): private/audience/access/
     // followers_only/subscribers_only/scheduled_at/Preis/Record/
     // max_viewers wurden still ignoriert - das Live startete
     // sofort oeffentlich und kostenlos statt privat/geplant.
     ||(body.private!==undefined&&body.private!==false)
     ||(body.audience!==undefined&&body.audience!=='public'&&body.audience!=='all')
     ||(body.access!==undefined&&body.access!=='public'&&body.access!=='all')
     ||body.followers_only===true||body.subscribers_only===true
     ||body.record===true||body.recording===true
     ||['scheduled_at','starts_at','price','price_coins','ticket_price','max_viewers','viewer_limit'].some(f=>body[f]!==undefined&&body[f]!==null&&body[f]!==0))
   return json({ok:false,code:'live_visibility_invalid',error:'Private, geplante oder bezahlte Lives gibt es in Flivanto nicht; ein Live startet sofort öffentlich. Das Live wurde nicht gestartet.'},400);
  const title=stripInvisible(typeof body.title==='string'&&body.title?body.title:'Flivanto Live').trim().slice(0,80)||'Flivanto Live';
  {const modErr=await moderateLiveText(env,me,title,'live-title','Das Live wurde nicht gestartet.');if(modErr)return modErr}
  const existing=await env.DB.prepare("SELECT id FROM live_rooms WHERE host_id=? AND status='live' ORDER BY created_at DESC LIMIT 1").bind(me.id).first().catch(()=>null);
  if(existing&&body.force_new!==true){const er=await liveRoomRow(env,existing.id);return json({ok:false,code:'already_live',error:'Du hast schon ein Live laufen.',room:er?await liveRoomView(env,er,me.id):null},409)}
  await liveLeaveOthers147(env,me,null); // 147 genau 1 Live
  await env.DB.prepare("UPDATE live_rooms SET status='ended',ended_at=CURRENT_TIMESTAMP WHERE host_id=? AND status='live'").bind(me.id).run();
  const id=randomToken().slice(0,24);
  await env.DB.batch([
   env.DB.prepare('INSERT INTO live_rooms (id,host_id,title) VALUES (?,?,?)').bind(id,me.id,title),
   env.DB.prepare("INSERT INTO live_participants (room_id,user_id,role,publishing) VALUES (?,?,'host',1)").bind(id,me.id),
   env.DB.prepare("INSERT INTO live_messages (room_id,user_id,kind,body) VALUES (?,?,'join','ist live gegangen')").bind(id,me.id)
  ]);
  const room=await liveRoomRow(env,id);
  return json({ok:true,live_enabled:true,room:await liveRoomView(env,room,me.id),...liveIceServers(env)});
 }

 if(request.method==='GET'&&path==='live/events'){
  {const rl=await liveRate(env,me,'events',60);if(rl)return rl} // 149
  // Snapshot 68 (KI8, 2275): Events blockierter/unberechtigter
  // Hosts standen in der Liste (Live-Liste filtert laengst).
  /*153/12286: Merker-Zahl nur echte Berechtigte (keine Bots/
    Gesperrten/Geloeschten/Blockierten, Host zaehlt sich nicht
    selbst als Teilnehmer); Kappung ehrlich als truncated.*/
  const rows=await env.DB.prepare(`SELECT e.id,e.host_id,e.title,e.starts_at,e.created_at,u.username,u.display_name,u.is_test_bot,(SELECT COUNT(*) FROM live_event_reminders r JOIN users u ON u.id=r.user_id WHERE r.event_id=e.id AND r.user_id<>e.host_id AND ${eligibleTarget('u')} AND ${notBotSql104('u')} AND NOT EXISTS (SELECT 1 FROM blocks bl WHERE (bl.blocker_id=? AND bl.blocked_id=u.id) OR (bl.blocker_id=u.id AND bl.blocked_id=?))) reminders,
   EXISTS(SELECT 1 FROM live_event_reminders r WHERE r.event_id=e.id AND r.user_id=?) reminded
   FROM live_events e JOIN users u ON u.id=e.host_id
   WHERE datetime(e.starts_at)>datetime('now','-1 hour') /*147/10158 ISO-T*/ AND ${eligibleTarget('u')}
     AND NOT EXISTS (SELECT 1 FROM blocks bl WHERE (bl.blocker_id=? AND bl.blocked_id=u.id) OR (bl.blocker_id=u.id AND bl.blocked_id=?))
   ORDER BY e.starts_at,e.id LIMIT 31`).bind(me.id,me.id,me.id,me.id,me.id).all().catch(()=>({results:[]}));
  const evRows153=rows.results||[];
  return json({ok:true,truncated:evRows153.length>30,events:evRows153.slice(0,30).map(e=>({...e,reminders:Number.isSafeInteger(Number(e.reminders))&&Number(e.reminders)>=0?Number(e.reminders):null,is_test_bot:strictBot104(e.is_test_bot),username:safeUsername(e.username), /* 106: Bot erkennbar */ title:safePublicText(e.title,80,'Flivanto Live Event','live-title'),display_name:botName138(e.display_name,e.username,e.is_test_bot),reminded:!!e.reminded}))});
 }
 if(request.method==='POST'&&path==='live/events/create'){
  {const rl=await liveRate(env,me,'event_create',10);if(rl)return rl} // Snapshot 62 (KI8, 1674)
  // Snapshot 80 (KI8, 3474/3477): Preis/Ticket/privat still
  // ignoriert - Event entstand oeffentlich und kostenlos.
  if((body.visibility!==undefined&&body.visibility!=='public')
     ||(body.is_private!==undefined&&body.is_private!==false)
     ||(body.password!==undefined&&body.password!==''&&body.password!==null)
     ||['price','price_coins','ticket_price','amount','coins'].some(f=>body[f]!==undefined&&body[f]!==0&&body[f]!==null)
     // Snapshot 83 (KI8, 3774/3777): Dauer/Audience/privat/Record/
     // Zuschauerlimit ebenso still ignoriert (oeffentlich, ohne Dauer).
     ||(body.private!==undefined&&body.private!==false)
     ||(body.audience!==undefined&&body.audience!=='public'&&body.audience!=='all')
     ||body.followers_only===true||body.record===true||body.recording===true
     ||['duration','duration_minutes','duration_hours','max_viewers','viewer_limit'].some(f=>body[f]!==undefined&&body[f]!==null&&body[f]!==0))
   return json({ok:false,code:'event_unsupported',error:'Events sind öffentlich und kostenlos; Preis/privat gibt es nicht. Es wurde kein Event erstellt.'},400);
  /*153/12286: fremde Angaben (participant_count/host_id/...)
    nie still ignorieren; Start nur echtes ISO-Datum.*/
  if(Object.keys(body).some(k=>!['title','starts_at','visibility','is_private','password','price','price_coins','ticket_price','amount','coins','private','audience','followers_only','record','recording','duration','duration_minutes','duration_hours','max_viewers','viewer_limit'].includes(k)))
   return json({ok:false,code:'event_field_unsupported',error:'Diese Angabe gibt es beim Live-Event nicht. Es wurde kein Event erstellt.'},400);
  const title=typeof body.title==='string'?stripInvisible(body.title).trim():'',starts=typeof body.starts_at==='string'?body.starts_at.slice(0,30):'';
  const startsMs=/^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}(:\d{2}(\.\d{1,3})?)?(Z|[+-]\d{2}:?\d{2})?$/.test(starts)?Date.parse(starts):NaN;
  // Snapshot 68 (KI8, 2275): Events in der Vergangenheit/Jahr 2999.
  if(!title||[...title].length>80||!starts||Number.isNaN(startsMs)
     ||startsMs<Date.now()-5*60000||startsMs>Date.now()+366*86400e3)
   return json({ok:false,error:'Titel (max. 80 Zeichen) und Startzeit in der Zukunft (max. 1 Jahr) nötig.'},400);
  {const modErr=await moderateLiveText(env,me,title,'live-title','Das Event wurde nicht erstellt.');if(modErr)return modErr}
  // Snapshot 71 (KI8, 2576): identische Wiederholung (Zurueck/
  // Reload) erstellt kein Doppel-Event.
  const startsIso=new Date(starts).toISOString();
  const dupEv=await env.DB.prepare('SELECT id FROM live_events WHERE host_id=? AND title=? AND starts_at=?').bind(me.id,title,startsIso).first().catch(()=>null);
  if(dupEv)return json({ok:true,duplicate:true,event_id:dupEv.id});
  const r=await env.DB.prepare('INSERT INTO live_events (host_id,title,starts_at) VALUES (?,?,?)').bind(me.id,title,startsIso).run();
  return json({ok:true,duplicate:false,event_id:r.meta?.last_row_id});
 }
 if(request.method==='POST'&&path==='live/events/remind'){
  {const rl=await liveRate(env,me,'event_remind',30);if(rl)return rl} // Snapshot 62 (KI8, 1674)
  // Snapshot 62 (KI8, 1675): erfundenes Event ehrlich 404 statt
  // ok:true + Junk-Zeile (kein FK auf live_event_reminders).
  // Snapshot 83 (KI8, 3774/3777): Erinnerungs-Zeitpunkt/Kanal/
  // Empfaenger wurden still ignoriert - nur ein Flag wurde gesetzt.
  if(['remind_before_minutes','remind_before','notify_at','remind_at','channel','recipient_id','recipient_user_id'].some(f=>body[f]!==undefined&&body[f]!==null))
   return json({ok:false,code:'event_remind_unsupported',error:'Erinnerung gibt es nur als Merken für dich selbst, ohne Zeitpunkt oder Kanal. Es wurde nichts gemerkt.'},400);
  const eventId=body.event_id; // Snapshot 75 (KI8, 2972): strikt, kein Number('1'/[1]/true)
  if(!Number.isSafeInteger(eventId)||eventId<1)return json({ok:false,error:'Event fehlt.'},400);
  const ev=await env.DB.prepare(`SELECT e.id FROM live_events e JOIN users u ON u.id=e.host_id
    WHERE e.id=? AND datetime(e.starts_at)>datetime('now','-1 hour') /*147/10158*/ AND ${eligibleTarget('u')}
      AND NOT EXISTS (SELECT 1 FROM blocks bl WHERE (bl.blocker_id=? AND bl.blocked_id=u.id) OR (bl.blocker_id=u.id AND bl.blocked_id=?))`)
    .bind(eventId,me.id,me.id).first().catch(()=>null);
  if(!ev)return json({ok:false,error:'Event nicht gefunden.'},404);
  if(Object.keys(body).some(k=>k!=='event_id'&&!['remind_before_minutes','remind_before','notify_at','remind_at','channel','recipient_id','recipient_user_id'].includes(k)))
   return json({ok:false,code:'event_field_unsupported',error:'Diese Angabe gibt es hier nicht. Es wurde nichts gemerkt.'},400); /*153*/
  const had153=await env.DB.prepare('SELECT 1 AS x FROM live_event_reminders WHERE event_id=? AND user_id=?').bind(eventId,me.id).first().catch(()=>null);
  await env.DB.prepare('INSERT OR IGNORE INTO live_event_reminders (event_id,user_id) VALUES (?,?)').bind(eventId,me.id).run();
  return json({ok:true,event_id:eventId,reminded:true,duplicate:!!had153}); /*153 Echo+Duplikat ehrlich*/
 }
 if(request.method==='GET'&&path==='live/voice-audio'){
  // Snapshot 88 (Hats): Live Text ODER Sprachnachricht. Audio nur
  // fuer Teilnehmer dieses Lives, nie oeffentlich.
  const vid=Number(url.searchParams.get('voice_id'));
  if(!Number.isSafeInteger(vid)||vid<1||!roomId)return json({ok:false,error:'Sprachnachricht nicht gefunden.'},404);
  const part=await liveParticipant(env,roomId,me.id).catch(()=>null);
  if(!part)return json({ok:false,error:'Sprachnachricht nicht gefunden.'},404);
  // 148: Block/Kick stoppt auch Voice-Abruf sofort (war Leck).
  const vaRoom148=await liveRoomRow(env,roomId).catch(()=>null);
  if(!vaRoom148||vaRoom148.status!=='live'||(vaRoom148.host_id!==me.id&&(await liveBlocked(env,me.id,vaRoom148.host_id)||await liveKicked153(env,roomId,me))))
   return json({ok:false,error:'Sprachnachricht nicht gefunden.'},404);
  {const rl=await liveRate(env,me,'voice_audio',120);if(rl)return rl}
  const row=await env.DB.prepare('SELECT mime,data_base64,byte_size FROM live_voice_messages WHERE id=? AND room_id=?').bind(vid,roomId).first().catch(()=>null);
  if(!row||!['audio/webm','audio/ogg','audio/mp4'].includes(row.mime))return json({ok:false,error:'Sprachnachricht nicht gefunden.'},404);
  let bin;try{bin=atob(row.data_base64)}catch(e){return json({ok:false,code:'voice_not_found',error:'Sprachnachricht nicht gefunden.'},404)}
  if(bin.length!==row.byte_size)return json({ok:false,code:'voice_not_found',error:'Sprachnachricht nicht gefunden.'},404);
  const bytes=new Uint8Array(bin.length);for(let i=0;i<bin.length;i++)bytes[i]=bin.charCodeAt(i);
  return new Response(bytes,{status:200,headers:{'content-type':row.mime,'content-length':String(bytes.length),'cache-control':'private, no-store','x-content-type-options':'nosniff','content-security-policy':"default-src 'none'; sandbox",'content-disposition':'inline'}});
 }
 if(request.method==='GET'&&path==='live/room'){
  {const rl=await liveRate(env,me,'room_poll',180);if(rl)return rl} // 149 Poll 30/min normal, Aktions-429 pausiert nur Poll (Client)
  const room=await liveRoomRow(env,roomId);
  if(!room||room.status!=='live')return json({ok:false,code:'live_ended',error:'Dieses Live ist beendet.'},404);
  const part=await liveParticipant(env,roomId,me.id);
  // 148: Block stoppt auch Poll sofort (war Leck: Nachrichten/
  // Signale weiter lesbar, solange Teilnehmerzeile frisch).
  if(part&&room.host_id!==me.id&&await liveBlocked(env,me.id,room.host_id))
   return json({ok:false,code:'live_unavailable',error:'Dieses Live ist nicht verfügbar.'},404);
  if(!part){
   // 147 (10144): Kick sofort ehrlich statt not_in_live -
   // Client versuchte Recover/Rejoin, Kamera blieb an.
   if(room.host_id!==me.id&&await liveKicked153(env,roomId,me))
    return json({ok:false,code:'live_kicked',error:'Du wurdest aus diesem Live geworfen.'},403);
   return json({ok:false,code:'not_in_live',error:'Du bist nicht in diesem Live.'},403);}
  await env.DB.prepare('UPDATE live_participants SET last_seen_at=CURRENT_TIMESTAMP WHERE room_id=? AND user_id=?').bind(roomId,me.id).run();
  if(room.host_id===me.id)await env.DB.prepare('UPDATE live_rooms SET heartbeat_at=CURRENT_TIMESTAMP WHERE id=?').bind(roomId).run();
  const afterSignal=Math.max(0,Number(url.searchParams.get('after_signal')||0));
  const afterMessage=Math.max(0,Number(url.searchParams.get('after_message')||0));
  const signals=await env.DB.prepare('SELECT id,sender_id,kind,payload,created_at FROM live_signals WHERE room_id=? AND recipient_id=? AND id>? ORDER BY id LIMIT 100').bind(roomId,me.id,afterSignal).all();
  // Snapshot 70 (KI8, 2478): Block galt nur gegen den Host -
  // blockierte Teilnehmer-Nachrichten waren weiter sichtbar.
  const messages=await env.DB.prepare(`SELECT m.id,m.user_id,m.kind,m.body,m.gift_name,m.coins,m.created_at,m.bubble_design,m.voice_id,m.voice_duration_ms,u.username,u.display_name,u.avatar_url,u.is_test_bot FROM live_messages m JOIN users u ON u.id=m.user_id WHERE m.room_id=? AND m.id>? AND m.kind<>'like' AND (m.user_id=? OR m.user_id=? OR NOT EXISTS (SELECT 1 FROM blocks bl WHERE (bl.blocker_id=? AND bl.blocked_id=m.user_id) OR (bl.blocker_id=m.user_id AND bl.blocked_id=?))) ORDER BY m.id LIMIT 100`).bind(roomId,afterMessage,me.id,room.host_id,me.id,me.id).all().catch(async()=>env.DB.prepare(`SELECT m.id,m.user_id,m.kind,m.body,m.gift_name,m.coins,m.created_at,m.bubble_design,u.username,u.display_name,u.avatar_url,u.is_test_bot FROM live_messages m JOIN users u ON u.id=m.user_id WHERE m.room_id=? AND m.id>? AND m.kind<>'like' ORDER BY m.id LIMIT 100`).bind(roomId,afterMessage).all());
  return json({ok:true,room:await liveRoomView(env,room,me.id),signals:signals.results||[],messages:(messages.results||[]).map(m=>({...m,is_test_bot:strictBot104(m.is_test_bot),username:safeUsername(m.username),kind:['chat','gift','join'].includes(m.kind)?m.kind:'chat',body:m.body?safePublicText(m.body,300,'','live-chat'):m.body,gift_name:m.gift_name?safePublicText(m.gift_name,60,'Geschenk','gift'):m.gift_name,display_name:botName138(m.display_name,m.username,m.is_test_bot),avatar_url:safeStoredAvatarUrl(m.avatar_url,m.username),bubble_design:m.kind==='chat'?parseBubbleDesign(m.bubble_design):null,voice_id:Number.isSafeInteger(m.voice_id)?m.voice_id:null,voice_duration_ms:Number.isSafeInteger(m.voice_duration_ms)?m.voice_duration_ms:null})),...liveIceServers(env)});
 }
 // Alle folgenden Aktionen brauchen einen aktiven Raum.
 const room=roomId?await liveRoomRow(env,roomId):null;
 if(request.method==='POST'&&path==='live/join'){
  {const rl=await liveRate(env,me,'join',30);if(rl)return rl}
  if(!room||room.status!=='live')return json({ok:false,code:'live_ended',error:'Dieses Live ist beendet.'},404);
  if(room.host_id!==me.id&&await liveAdminBanned146(env,me))return json({ok:false,code:'live_banned',error:'Du bist für Live gesperrt.'},403); // 146
  if(room.host_id!==me.id&&await liveKicked153(env,roomId,me))
   return json({ok:false,code:'live_kicked',error:'Du wurdest aus diesem Live geworfen und kannst ihm nicht wieder beitreten.'},403); // 146 Kick echt
  if(await liveBlocked(env,me.id,room.host_id))return json({ok:false,code:'live_unavailable',error:'Dieses Live ist nicht verfügbar.'},404);
  // Snapshot 83 (KI8, 3774/3777): anonymous/invisible/ghost/
  // password und Rollen moderator/cohost/host (Nicht-Host) wurden
  // still ignoriert - man war sichtbar als Zuschauer im Live.
  if(body.anonymous===true||body.invisible===true||body.ghost===true
     ||(body.password!==undefined&&body.password!==null&&body.password!=='')
     ||(room.host_id!==me.id&&['moderator','cohost','co_host','host','admin'].includes(body.role)))
   return json({ok:false,code:'live_join_unsupported',error:'Beitritt ist sichtbar als Zuschauer oder freigegebener Gast; anonym, Passwort oder Moderator-/Co-Host-Rolle gibt es hier nicht. Du bist nicht beigetreten.'},400);
  // Gastrolle entscheidet nur der Server (Host-Freigabe/Gast-Modus), nie der Client.
  let role='viewer';
  if(room.host_id===me.id)role='host';
  else if(body.role==='guest'&&!await liveMutedFor153(env,room,me)&&await liveGuestApproved(env,room,me.id)){ // 155 Mute kein Gast-Rejoin
   const guests=await env.DB.prepare("SELECT COUNT(*) AS c FROM live_participants WHERE room_id=? AND role='guest' AND publishing=1 AND julianday(last_seen_at)>julianday('now','-45 seconds') AND julianday(last_seen_at)<=julianday('now','+60 seconds') AND user_id<>?").bind(roomId,me.id).first();
   if(Number(guests?.c||0)<19)role='guest';
  }
  await liveLeaveOthers147(env,me,roomId); // 147 genau 1 Live
  const existingPart=await env.DB.prepare('SELECT 1 x FROM live_participants WHERE room_id=? AND user_id=?').bind(roomId,me.id).first();
  // Snapshot 72 (KI2): Gast-Beitritt atomar gegen 19er-Cap, sonst Zuschauer.
  const joinUpd=await env.DB.prepare(`INSERT INTO live_participants (room_id,user_id,role,publishing)
   SELECT ?,?,?,? WHERE ?<>'guest' OR (SELECT COUNT(*) FROM live_participants WHERE room_id=? AND role='guest' AND publishing=1 AND julianday(last_seen_at)>julianday('now','-45 seconds') AND julianday(last_seen_at)<=julianday('now','+60 seconds') AND user_id<>?)<19
   ON CONFLICT(room_id,user_id) DO UPDATE SET role=excluded.role,publishing=excluded.publishing,last_seen_at=CURRENT_TIMESTAMP
   WHERE excluded.role<>'guest'
     OR (live_participants.role='guest' AND live_participants.publishing=1 AND julianday(live_participants.last_seen_at)>julianday('now','-45 seconds') AND julianday(live_participants.last_seen_at)<=julianday('now','+60 seconds'))
     OR (SELECT COUNT(*) FROM live_participants WHERE room_id=? AND role='guest' AND publishing=1 AND julianday(last_seen_at)>julianday('now','-45 seconds') AND julianday(last_seen_at)<=julianday('now','+60 seconds') AND user_id<>?)<19`)
   .bind(roomId,me.id,role,role==='viewer'?0:1,role,roomId,me.id,roomId,me.id).run().catch(()=>null);
  if(role==='guest'&&!joinUpd?.meta?.changes){
   role='viewer';
   // 149: Fallback muss stale Gast echt zum Zuschauer machen -
   // nur last_seen erneuern machte ihn frisch publizierend als
   // 20. Gast (21 Personen), Antwort sagte trotzdem viewer.
   await env.DB.prepare(`INSERT INTO live_participants (room_id,user_id,role,publishing) VALUES (?,?,?,0)
    ON CONFLICT(room_id,user_id) DO UPDATE SET role='viewer',publishing=0,last_seen_at=CURRENT_TIMESTAMP`).bind(roomId,me.id,role).run();
  }
  // Rejoin/Recover ist kein neuer Beitritt: keine Chat-Flut.
  if(!existingPart)await env.DB.prepare("INSERT INTO live_messages (room_id,user_id,kind,body) VALUES (?,?,'join','ist beigetreten')").bind(roomId,me.id).run();
  return json({ok:true,role,room:await liveRoomView(env,room,me.id),...liveIceServers(env)});
 }
 // Leave ist idempotent: auch wenn das Live schon beendet ist oder der
 // Teilnehmer-Eintrag abgelaufen ist, ist Aufraeumen immer ok (kein 404,
 // den der Client als Verbindungsfehler missversteht).
 if(request.method==='POST'&&path==='live/leave'){
  // Snapshot 84 (KI8, 3874/3877): delete_messages/block_host/
  // transfer_host_to wurden still ignoriert - man ging nur.
  if(body.delete_messages===true||body.block_host===true||body.block===true
     ||['transfer_host_to','new_host_id','host_id'].some(f=>body[f]!==undefined&&body[f]!==null&&body[f]!==room?.host_id))
   return json({ok:false,code:'live_leave_unsupported',error:'Verlassen löscht keine Nachrichten, blockiert niemanden und übergibt das Live nicht. Du bist noch im Live.'},400);
  await liveGamePlayerLeft(env,roomId,me.id).catch(()=>{});
  await env.DB.prepare('DELETE FROM live_participants WHERE room_id=? AND user_id=?').bind(roomId,me.id).run();
  if(room&&room.host_id===me.id)await env.DB.prepare("UPDATE live_rooms SET status='ended',ended_at=CURRENT_TIMESTAMP WHERE id=?").bind(roomId).run();
  return json({ok:true});
 }
 if(!room||room.status!=='live')return json({ok:false,code:'live_ended',error:'Dieses Live ist beendet.'},404);
 const part=await liveParticipant(env,roomId,me.id);
 if(!part){
  if(room.host_id!==me.id&&await liveKicked153(env,roomId,me))
   return json({ok:false,code:'live_kicked',error:'Du wurdest aus diesem Live geworfen.'},403); // 147
  return json({ok:false,code:'not_in_live',error:'Du bist nicht in diesem Live.'},403);}
 // Snapshot 68 (KI8, 2271): Block wirkte nur beim Beitreten - wer
 // schon im Raum war, chattete/likte weiter. Jetzt: Zuschauer mit
 // Block-Verhaeltnis zum Host keine Aktionen mehr (Leave geht oben).
 if(room.host_id!==me.id&&await liveBlocked(env,me.id,room.host_id))
  return json({ok:false,code:'live_unavailable',error:'Dieses Live ist nicht verfügbar.'},404);
 if(request.method==='POST'&&path==='live/end'){
  if(room.host_id!==me.id)return json({ok:false,error:'Nur der Host kann das Live beenden.'},403);
  // Snapshot 84 (KI8, 3874/3877): geplantes Ende/Record-Loeschen/
  // Benachrichtigen wurden still ignoriert - sofort beendet.
  if(['scheduled_at','ends_at','duration','duration_minutes'].some(f=>body[f]!==undefined&&body[f]!==null)
     ||body.delete_recording===true||body.notify_followers===true||body.notify===true)
   return json({ok:false,code:'live_end_unsupported',error:'Ein Live endet sofort; geplantes Ende, Aufnahme-Löschen oder Benachrichtigen gibt es hier nicht. Das Live läuft weiter.'},400);
  await env.DB.batch([
   env.DB.prepare("UPDATE live_rooms SET status='ended',ended_at=CURRENT_TIMESTAMP WHERE id=?").bind(roomId),
   env.DB.prepare('DELETE FROM live_participants WHERE room_id=?').bind(roomId),
   env.DB.prepare('DELETE FROM live_signals WHERE room_id=?').bind(roomId)
  ]);
  return json({ok:true});
 }
 if(request.method==='POST'&&path==='live/heartbeat'){
  {const rl=await liveRate(env,me,'heartbeat',180);if(rl)return rl} // 148
  // Snapshot 84 (KI8, 3874/3877): invisible/anonymous und fremde
  // Rollen (host/moderator/cohost) wurden still ignoriert - man
  // blieb sichtbar in der eigenen Rolle im Live.
  if(body.invisible===true||body.anonymous===true||body.ghost===true
     ||(room.host_id!==me.id&&['host','moderator','cohost','co_host','admin'].includes(body.role)))
   return json({ok:false,code:'live_heartbeat_unsupported',error:'Im Live bist du sichtbar in deiner echten Rolle; unsichtbar oder Host-/Moderator-Rolle per Angabe gibt es nicht. Es wurde nichts geändert.'},400);
  if(body.publishing!==undefined&&typeof body.publishing!=='boolean')
   return json({ok:false,error:'Bitte Kamera an oder aus wählen.'},400);
  let publishing=body.publishing===undefined?part.publishing:(body.publishing?1:0);
  let role=part.role;
  if(room.host_id===me.id){role='host';publishing=1}
  else if(publishing){
   // 153: Mute stoppt auch Gast-Mikro/Kamera (war nur Text/Voice).
   if(await liveMutedFor153(env,room,me)){
    await env.DB.prepare("UPDATE live_participants SET role='viewer',publishing=0,last_seen_at=CURRENT_TIMESTAMP WHERE room_id=? AND user_id=?").bind(roomId,me.id).run();
    await liveGamePlayerLeft(env,roomId,me.id).catch(()=>{});
    return json({ok:false,code:'live_muted',error:'Du bist in diesem Live stummgeschaltet. Kamera und Mikrofon sind aus.'},403);
   }
   // Freigabe wird bei JEDEM Heartbeat serverseitig geprueft: entzogene
   // Freigabe / guest_mode-Wechsel beendet Publizieren sofort.
   if(!(await liveGuestApproved(env,room,me.id))){
    await env.DB.prepare("UPDATE live_participants SET role='viewer',publishing=0,last_seen_at=CURRENT_TIMESTAMP WHERE room_id=? AND user_id=?").bind(roomId,me.id).run();
    await liveGamePlayerLeft(env,roomId,me.id).catch(()=>{});
    return json({ok:false,code:'guest_not_approved',error:'Der Host muss dich erst als Gast freigeben.'},403);
   }
   if(role==='viewer'){
   const guests=await env.DB.prepare("SELECT COUNT(*) AS c FROM live_participants WHERE room_id=? AND role='guest' AND publishing=1 AND julianday(last_seen_at)>julianday('now','-45 seconds') AND julianday(last_seen_at)<=julianday('now','+60 seconds') AND user_id<>?").bind(roomId,me.id).first();
   if(Number(guests?.c||0)>=19)return json({ok:false,code:'guest_slots_full',error:'Alle 19 Gästeplätze sind belegt (maximal 20 Personen mit Host).'},409);
   role='guest';
   }
  }else if(!publishing&&role==='guest')role='viewer';
  // Snapshot 72 (KI2): Gast-Uebergang atomar gegen 19er-Cap.
  const hbUpd=await env.DB.prepare(`UPDATE live_participants SET role=?,publishing=?,last_seen_at=CURRENT_TIMESTAMP WHERE room_id=? AND user_id=?
   AND (?<>'guest' OR (role='guest' AND publishing=1 AND julianday(last_seen_at)>julianday('now','-45 seconds') AND julianday(last_seen_at)<=julianday('now','+60 seconds')) OR (SELECT COUNT(*) FROM live_participants WHERE room_id=? AND role='guest' AND publishing=1 AND julianday(last_seen_at)>julianday('now','-45 seconds') AND julianday(last_seen_at)<=julianday('now','+60 seconds') AND user_id<>?)<19)`)
   .bind(role,publishing,roomId,me.id,role,roomId,me.id).run();
  if(!hbUpd.meta?.changes&&role==='guest')
   return json({ok:false,code:'guest_slots_full',error:'Alle 19 Gästeplätze sind belegt (maximal 20 Personen mit Host).'},409);
  if(part.role==='guest'&&role==='viewer')
   await liveGamePlayerLeft(env,roomId,me.id).catch(()=>{});
  if(room.host_id===me.id)await env.DB.prepare('UPDATE live_rooms SET heartbeat_at=CURRENT_TIMESTAMP WHERE id=?').bind(roomId).run();
  const fresh=await liveRoomRow(env,roomId);
  return json({ok:true,role,publishing:!!publishing,room:await liveRoomView(env,fresh,me.id)});
 }
 if(request.method==='POST'&&path==='live/signal'){
  {const rl=await liveRate(env,me,'signal',600);if(rl)return rl}
  const recipientId=body.recipient_id,kind=typeof body.kind==='string'?body.kind:'',payload=typeof body.payload==='string'?body.payload:''; // Snapshot 75 (KI8, 2973): strikt
  let parsed=null;try{parsed=JSON.parse(payload)}catch(e){}
  const validPayload=parsed&&((kind==='ice'&&typeof parsed.candidate==='string'&&parsed.candidate.length<=4096)||((kind==='offer'||kind==='answer')&&parsed.type===kind&&typeof parsed.sdp==='string'&&parsed.sdp.length<=60000));
  if(!Number.isSafeInteger(recipientId)||recipientId<1||recipientId===me.id||!['offer','answer','ice'].includes(kind)||payload.length>65536||!validPayload)
   return json({ok:false,error:'Ungültiges Live-Signal.'},400);
  if(!(await liveParticipant(env,roomId,recipientId)))return json({ok:false,error:'Empfänger ist nicht mehr im Live.'},404);
  // Offer = Publizieren: nur Host/freigegebener Gast mit Kamera an.
  // Zuschauer duerfen nur answer/ice zurueckschicken.
  if(kind==='offer'&&!(part.publishing&&(part.role==='host'||part.role==='guest')))
   return json({ok:false,code:'guest_not_approved',error:'Nur Host und freigegebene Gäste können Video senden.'},403);
  if(kind==='offer'&&await liveMutedFor153(env,room,me)) // 153 Mute kein Offer (Alt-publishing)
   return json({ok:false,code:'live_muted',error:'Du bist in diesem Live stummgeschaltet.'},403);
  const r=await env.DB.prepare('INSERT INTO live_signals (room_id,sender_id,recipient_id,kind,payload) VALUES (?,?,?,?,?)').bind(roomId,me.id,recipientId,kind,payload).run();
  return json({ok:true,id:r.meta?.last_row_id||null});
 }
 if(request.method==='POST'&&path==='live/chat'){
  // Snapshot 81 (KI8, 3574/3577): pinned/reply/scheduled/Preis/
  // Empfaenger (Fluestern!) wurden still ignoriert und die Nachricht
  // sofort oeffentlich fuer alle gesendet. Ehrlich 400, nichts senden.
  if(['pinned','reply_to_id','scheduled_at','price_coins','price','recipient_id','recipient_user_id','anonymous','disappearing_seconds','expires_at'].some(f=>body[f]!==undefined&&body[f]!==null&&body[f]!==false))
   return json({ok:false,code:'live_chat_unsupported',error:'Live-Chat kennt kein Anpinnen, Antworten, Planen, Flüstern oder Bezahlen. Die Nachricht wurde nicht gesendet.'},400);
  // 148: Dedupe vor Rate - sicherer Retry derselben Nachricht
  // bekommt Duplicate-Erfolg statt 429.
  const text=typeof body.body==='string'?stripInvisible(body.body).trim():'';
  if(!text||[...text].length>300)return json({ok:false,error:'Nachricht bitte 1 bis 300 Zeichen.'},400);
  if(body.client_msg_id!==undefined&&body.client_msg_id!==null&&body.client_msg_id!==''
     &&(typeof body.client_msg_id!=='string'||!/^[A-Za-z0-9_-]{8,80}$/.test(body.client_msg_id)))
   return json({ok:false,error:'Ungültige Nachrichten-ID.'},400);
  const cmid=typeof body.client_msg_id==='string'&&body.client_msg_id?body.client_msg_id:null;
  if(cmid){const dup=await env.DB.prepare('SELECT id,bubble_design FROM live_messages WHERE room_id=? AND user_id=? AND client_msg_id=?').bind(roomId,me.id,cmid).first().catch(()=>null);
   if(dup)return json({ok:true,duplicate:true,id:dup.id,bubble_design:parseBubbleDesign(dup.bubble_design)})}
  if(await liveMutedFor153(env,room,me))return json({ok:false,code:'live_muted',error:'Du bist in diesem Live stummgeschaltet.'},403); // 153 Mute/Wort vor Rate (kein 429 statt Grund, kein Quota-Verbrauch)
  if(await liveKeywordBlocked148(env,room,me,text))return json({ok:false,code:'live_keyword',error:'Diese Nachricht wurde durch einen Stichwort-Filter gestoppt.'},403);
  {const rl=await liveRate(env,me,'chat',30);if(rl)return rl}
  {const modErr=await moderateLiveText(env,me,text,'live-chat','Die Nachricht wurde nicht gesendet.');if(modErr)return modErr}
  let r;try{r=await env.DB.prepare("INSERT INTO live_messages (room_id,user_id,kind,body,bubble_design,client_msg_id) VALUES (?,?,'chat',?,(SELECT bubble_design FROM users WHERE id=?),?)").bind(roomId,me.id,text,me.id,cmid).run()}
  catch(e){r=await env.DB.prepare("INSERT INTO live_messages (room_id,user_id,kind,body,bubble_design) VALUES (?,?,'chat',?,(SELECT bubble_design FROM users WHERE id=?))").bind(roomId,me.id,text,me.id).run()}
  const saved=r.meta?.last_row_id?await env.DB.prepare('SELECT bubble_design FROM live_messages WHERE id=?').bind(r.meta.last_row_id).first().catch(()=>null):null;
  return json({ok:true,id:r.meta?.last_row_id||null,bubble_design:parseBubbleDesign(saved?.bubble_design)});
 }
 if(request.method==='POST'&&path==='live/voice'){
  // Snapshot 88 (Hats): Im Live aussuchen Text oder Sprachnachricht.
  // 148: Dedupe vor Rate/Mute (Retry = Duplicate statt 429).
  const a=body.audio;
  if(!a||typeof a!=='object'||Array.isArray(a))return json({ok:false,code:'invalid_voice',error:'Ungültige Sprachnachricht.'},400);
  // 113 (6787): gleiche Magic-/Metadaten-Pruefung wie Kommentar-
  // Voice (Live war schwaecher: WebM nur 2 Bytes, keine Tags/
  // GPS-Metadaten-Pruefung, MP4-Boxen ungeprueft).
  const vv113=validateCommentVoiceAudio({mime:a.mime,duration_ms:a.duration_ms,audio_base64:a.data_base64});
  if(vv113.error)return vv113.error;
  const mime=vv113.audio.mime,dur=vv113.audio.duration_ms,b64=vv113.audio.data_base64,bin={length:vv113.audio.byte_size};
  if(body.client_msg_id!==undefined&&body.client_msg_id!==null&&body.client_msg_id!==''&&(typeof body.client_msg_id!=='string'||!/^[A-Za-z0-9_-]{8,80}$/.test(body.client_msg_id)))return json({ok:false,error:'Ungültige Nachrichten-ID.'},400);
  const cmid=typeof body.client_msg_id==='string'&&body.client_msg_id?body.client_msg_id:null;
  if(cmid){const dup=await env.DB.prepare('SELECT id FROM live_voice_messages WHERE room_id=? AND user_id=? AND client_msg_id=?').bind(roomId,me.id,cmid).first().catch(()=>null);
   if(dup)return json({ok:true,duplicate:true,voice_id:dup.id})}
  if(await liveMutedFor153(env,room,me))return json({ok:false,code:'live_muted',error:'Du bist in diesem Live stummgeschaltet.'},403); // 153 vor Rate
  {const rl=await liveRate(env,me,'voice',10);if(rl)return rl}
  const vr=await env.DB.prepare('INSERT INTO live_voice_messages (room_id,user_id,mime,data_base64,byte_size,duration_ms,client_msg_id) VALUES (?,?,?,?,?,?,?)').bind(roomId,me.id,mime,b64,bin.length,dur,cmid).run();
  const voiceId=vr.meta?.last_row_id;
  const secs=Math.max(1,Math.round(dur/1000));
  const mr=await env.DB.prepare("INSERT INTO live_messages (room_id,user_id,kind,body,voice_id,voice_duration_ms) VALUES (?,?,'chat',?,?,?)").bind(roomId,me.id,'🎙️ Sprachnachricht · '+Math.floor(secs/60)+':'+String(secs%60).padStart(2,'0'),voiceId,dur).run().catch(async()=>env.DB.prepare("INSERT INTO live_messages (room_id,user_id,kind,body) VALUES (?,?,'chat',?)").bind(roomId,me.id,'🎙️ Sprachnachricht').run());
  return json({ok:true,id:mr.meta?.last_row_id||null,voice_id:voiceId,duration_ms:dur});
 }
 if(request.method==='POST'&&path==='live/like'){
  {const rl=await liveRate(env,me,'like',120);if(rl)return rl}
  const count=body.count===undefined?1:body.count;
  // Snapshot 81 (KI8, 3574): amount/quantity-Synonyme wurden still
  // ignoriert (amount:50 gab 1 Herz). Abweichung ehrlich 400.
  if((body.amount!==undefined&&body.amount!==count)||(body.quantity!==undefined&&body.quantity!==count))
   return json({ok:false,code:'like_count_invalid',error:'Bitte 1 bis 20 Herzen senden.'},400);
  // Snapshot 84 (KI8, 3874/3877): anonymous/Empfaenger wurden still
  // ignoriert - Herzen gingen offen an den Host (Battle-Punkte).
  if(body.anonymous===true
     ||['recipient_id','recipient_user_id','target_user_id','to_user_id'].some(f=>body[f]!==undefined&&body[f]!==room.host_id))
   return json({ok:false,code:'live_like_unsupported',error:'Herzen gehen offen an den Host dieses Lives; anonym oder an eine andere Person gibt es nicht. Es wurden keine Herzen gesendet.'},400);
  if(!Number.isSafeInteger(count)||count<1||count>20)
   return json({ok:false,error:'Bitte 1 bis 20 Herzen senden.'},400);
  // Host kann das eigene Live nicht liken (sonst Battle-Punkte-Farming).
  if(room.host_id!==me.id){await env.DB.prepare('UPDATE live_rooms SET likes_count=likes_count+? WHERE id=?').bind(count,roomId).run();await addBattlePoints(env,roomId,me.id,count*3)}
  const fresh=await liveRoomRow(env,roomId);
  return json({ok:true,likes_count:Number(fresh.likes_count||0)});
 }
 if(request.method==='POST'&&(path==='live/gifts/send'||path==='live/send-gift')){
  // Geschenke nur im Live: handleLive verlangt vorher aktiven Raum +
  // Teilnehmer (not_in_live/live_ended), Host kann sich selbst nichts
  // senden, Block = 404. Ausserhalb (gifts/send) bleibt es 403/404.
  // Snapshot 75 (KI8, 2974): gift_name/idempotency_key strikt Text -
  // ['Rose']/['key'] buchten echt ab.
  // Snapshot 77 (KI8, 3174/3177): explizites count != 1 nicht still als
  // 1 Geschenk buchen (count:99 sandte 1 Rose und meldete ok).
  if(body.count!==undefined&&body.count!==1)return json({ok:false,code:'gift_count_invalid',error:'Geschenke werden einzeln gesendet. Es wurde nichts abgebucht.'},400);
 // Snapshot 79 (KI8, 3374/3377): quantity:99 sandte still 1 Rose.
 if(body.quantity!==undefined&&body.quantity!==1)return json({ok:false,code:'gift_count_invalid',error:'Geschenke werden einzeln gesendet. Es wurde nichts abgebucht.'},400);
  // Snapshot 78 (KI8, 3274/3277): explizites amount != 1 bzw. ein
  // receiver_id != Host wurde still ignoriert (amount:999 sandte
  // 1 Rose an den Host und meldete ok). Frontend sendet keins.
  if(body.amount!==undefined&&body.amount!==1)return json({ok:false,code:'gift_amount_invalid',error:'Geschenke werden einzeln gesendet. Es wurde nichts abgebucht.'},400);
  if(body.receiver_id!==undefined&&body.receiver_id!==room.host_id)return json({ok:false,code:'gift_receiver_invalid',error:'Geschenke im Live gehen an den Host. Es wurde nichts abgebucht.'},400);
  // Snapshot 82 (KI8, 3674/3677): Empfaenger-Synonyme
  // (recipient_id/gift_to_user_id/target_user_id/host_id != Host),
  // anonymous, qty/repeat != 1 und Preis-Angaben wurden still
  // ignoriert - gebucht wurde 1 Geschenk offen an den Host.
  if(['recipient_id','recipient_user_id','gift_to_user_id','to_user_id','target_user_id','host_id'].some(f=>body[f]!==undefined&&body[f]!==room.host_id)
     ||body.anonymous===true
     ||(body.qty!==undefined&&body.qty!==1)||(body.repeat!==undefined&&body.repeat!==1)
     ||['price','price_coins','coins','amount_coins'].some(f=>body[f]!==undefined&&body[f]!==null))
   return json({ok:false,code:'gift_receiver_invalid',error:'Geschenke im Live gehen einzeln, offen und zum festen Preis an den Host. Es wurde nichts abgebucht.'},400);
  // 153/KI27 12161-12163: Bundle/Undo/Drop-Felder ehrlich
  // benennen statt generisch - es gibt sie nicht, nichts buchen.
  if(['bundle','bundles','bundle_id','pack','gift_pack'].some(f=>body[f]!==undefined&&body[f]!==null&&body[f]!==false))
   return json({ok:false,code:'gift_bundle_unsupported',error:'Gift-Bundles gibt es nicht. Geschenke im Live gehen nur einzeln an den Host. Es wurde nichts abgebucht.'},400);
  if(['undo','refund','cancel','gift_undo','undo_gift'].some(f=>body[f]!==undefined&&body[f]!==null&&body[f]!==false))
   return json({ok:false,code:'gift_undo_unsupported',error:'GiftUndo gibt es nicht: Ein gesendetes Live-Geschenk kann nicht rueckgaengig gemacht oder erstattet werden. Es wurde nichts abgebucht und nichts erstattet.'},400);
  if(['drop','coin_drop','coindrop','coin_drops'].some(f=>body[f]!==undefined&&body[f]!==null&&body[f]!==false))
   return json({ok:false,code:'coin_drop_unsupported',error:'Gratis-CoinDrops gibt es nicht. Es wurden keine Coins gutgeschrieben oder abgebucht.'},400);
  // 147/10159: unbekannte Angaben (eur/free/payment/...) nie
  // still ignorieren und trotzdem abbuchen; Raum muss stimmen.
  if(Object.keys(body).some(k=>!['gift_name','gift','room_id','idempotency_key','count','quantity','amount','receiver_id','recipient_id','recipient_user_id','gift_to_user_id','to_user_id','target_user_id','host_id','anonymous','qty','repeat','price','price_coins','coins','amount_coins','poll_question','question','poll_options','options','body','text','song','music_wish','wish'].includes(k)))
   return json({ok:false,code:'gift_field_unsupported',error:'Diese Angabe gibt es beim Geschenk nicht. Es wurde nichts abgebucht.'},400);
  if(body.room_id!==undefined&&body.room_id!==roomId)
   return json({ok:false,code:'gift_room_invalid',error:'Geschenk geht nur in dieses Live. Es wurde nichts abgebucht.'},400);
  // 153/12051: gift+gift_name widerspruechlich nie still eines
  // waehlen; Key >100 nie abschneiden (Kollision fremder Keys).
  if(body.gift_name!==undefined&&body.gift!==undefined&&body.gift_name!==body.gift)
   return json({ok:false,code:'gift_name_invalid',error:'Geschenk-Angaben widersprechen sich. Es wurde nichts abgebucht.'},400);
  const giftName=typeof body.gift_name==='string'?body.gift_name:typeof body.gift==='string'?body.gift:'';
  const price=Object.prototype.hasOwnProperty.call(LIVE_GIFT_PRICES,giftName)?LIVE_GIFT_PRICES[giftName]:undefined;
  const idem=typeof body.idempotency_key==='string'?body.idempotency_key:'';
  if(!price||!/^[A-Za-z0-9_-]{8,100}$/.test(idem))return json({ok:false,error:'Geschenk oder Idempotency-Key fehlt.'},400);
  if(room.host_id===me.id)return json({ok:false,error:'Du kannst dir im eigenen Live kein Geschenk senden.'},400);
  if(await liveBlocked(env,me.id,room.host_id))return json({ok:false,error:'Dieses Live ist nicht verfügbar.'},404);
  // Interaktive Wirkung zuerst validieren: ungültige Angaben kosten
  // nichts und starten nichts.
  const spec=liveGiftEffectSpec(giftName,body);
  if(spec&&spec.error)return json({ok:false,code:'gift_effect_invalid',error:spec.error},400);
  await ensureShopTables(env);await loadWallet(env,me.id,me);
  const diamonds=Math.round(price*0.745*100)/100;
  // 153/12052: Erst Bestand lesen (Retry applied=1 umgeht Rate/
  // Mute/Moderation), dann pruefen, erst dann Event anlegen.
  // Vorher hinterliessen 429/Mute/Wortfilter/Moderation eine
  // applied=0-Waise, die spaeter mit anderen Angaben buchen konnte.
  let event=await env.DB.prepare('SELECT * FROM live_gift_events WHERE sender_id=? AND idempotency_key=?').bind(me.id,idem).first();
  if(event&&(event.room_id!==roomId||event.host_id!==room.host_id||event.gift_name!==giftName))
   return json({ok:false,code:'idempotency_conflict',error:'Dieser Idempotency-Key wurde schon für ein anderes Geschenk benutzt.'},409);
  if(event&&event.applied===1){
   // Retry: nie doppelt buchen, nie zweiten Effekt starten; der
   // gespeicherte Effekt (inkl. Glücksrad-Ergebnis) wird zurückgegeben.
   const effect=spec?await loadLiveGiftEffect(env,event.id):null;
   if(spec&&effect&&JSON.stringify(liveGiftEffectInput(spec))!==JSON.stringify(Object.fromEntries(Object.keys(liveGiftEffectInput(spec)).map(k=>[k,effect.payload[k]]))))
    return json({ok:false,code:'idempotency_conflict',error:'Dieser Idempotency-Key wurde schon mit anderen Angaben benutzt. Es wurde nichts erneut abgebucht.'},409);
   return json({ok:true,duplicate:true,gift_event_id:event.id,gift_name:giftName,coins:price,effect,wallet:await loadWallet(env,me.id,me)});
  }
  if(event&&event.applied===2)
   // 153/12053: kein Fake-Refund/Undo - ehrlich in Arbeit melden,
   // Client behaelt Key+Angaben und fragt denselben Vorgang ab.
   return json({ok:false,code:'gift_in_progress',retry_after_seconds:3,error:'Dieses Geschenk wird gerade gebucht. Bitte mit demselben Idempotency-Key erneut abfragen, nicht neu senden.'},409);
  // 153/12051 (nach Duplicate-Check, Retry bleibt idempotent): Effekt-Felder nur beim passenden Geschenk - Rose mit
  // poll_question wurde still als reine Rose gebucht (Fake-Umfrage).
  const effectFields153=['poll_question','question','poll_options','options','body','text','song','music_wish','wish']
   .filter(k=>body[k]!==undefined&&body[k]!==null&&body[k]!=='');
  const effectFieldsOk153=giftName==='Umfrage starten'?['poll_question','question','poll_options','options']
   :giftName==='Frage an den Host'?['question','body','text']
   :giftName==='Musikwunsch'?['song','music_wish','wish','text']
   :giftName.startsWith('Song: ')?['song']:[];
  if(effectFields153.some(k=>!effectFieldsOk153.includes(k)))
   return json({ok:false,code:'gift_effect_invalid',error:'Diese Angabe passt nicht zu diesem Geschenk. Es wurde nichts abgebucht und nichts gestartet.'},400);
  // 148: Mute/Wortfilter auch fuer Geschenk-Text (Frage/Umfrage/
  // Musikwunsch/Song) vor Buchung - nichts abbuchen/starten.
  // Nur selbst geschriebene Felder, keine Standardtexte.
  const giftText148=['poll_question','question','body','text','song','music_wish','wish'].map(f=>body[f]).filter(x=>typeof x==='string'&&x.trim())
   .concat(['poll_options','options'].flatMap(f=>Array.isArray(body[f])?body[f].filter(x=>typeof x==='string'&&x.trim()):[]));
  if(giftText148.length&&await liveMutedFor153(env,room,me))
   return json({ok:false,code:'live_muted',error:'Du bist in diesem Live stummgeschaltet. Es wurde nichts abgebucht und nichts gestartet.'},403);
  if(await liveKeywordBlocked148(env,room,me,giftText148))
   return json({ok:false,code:'live_keyword',error:'Dieser Text wurde durch einen Stichwort-Filter gestoppt. Es wurde nichts abgebucht und nichts gestartet.'},403);
  {const rl=await liveRate(env,me,'gift',60);if(rl)return rl}
  if(spec){
   const modFields=spec.type==='poll'?[spec.payload.question,...spec.payload.options]
    :spec.type==='question'?[spec.payload.question]
    :spec.type==='music_request'?[spec.payload.wish]
    :spec.type==='song'?[spec.payload.title]:[];
   const modErr=await moderateLiveFields(env,me,modFields);if(modErr)return modErr;
  }
  await ensureSearchBuildTables(env); // 153/12054 live_wishes vor Batch
  if(!event){
   await env.DB.prepare('INSERT OR IGNORE INTO live_gift_events (room_id,sender_id,host_id,gift_name,coins,diamonds,idempotency_key) VALUES (?,?,?,?,?,?,?)')
    .bind(roomId,me.id,room.host_id,giftName,price,diamonds,idem).run();
   event=await env.DB.prepare('SELECT * FROM live_gift_events WHERE sender_id=? AND idempotency_key=?').bind(me.id,idem).first();
   if(!event||event.room_id!==roomId||event.host_id!==room.host_id||event.gift_name!==giftName)
    return json({ok:false,code:'idempotency_conflict',error:'Dieser Idempotency-Key wurde schon für ein anderes Geschenk benutzt.'},409);
   if(event.applied===1)
    return json({ok:true,duplicate:true,gift_event_id:event.id,gift_name:giftName,coins:price,effect:spec?await loadLiveGiftEffect(env,event.id):null,wallet:await loadWallet(env,me.id,me)});
   if(event.applied===2)
    return json({ok:false,code:'gift_in_progress',retry_after_seconds:3,error:'Dieses Geschenk wird gerade gebucht. Bitte mit demselben Idempotency-Key erneut abfragen, nicht neu senden.'},409);
  }
  // Atomar in einer D1-Batch-Transaktion: Claim (0->2) nur bei genug
  // Coins (99: alles bis 0, nie negativ), Abbuchung/Gutschrift/
  // Nachricht/Effekt nur mit Claim, dann applied=1. Gleichzeitige
  // Duplikate verlieren den Claim und buchen/starten nichts.
  const claim=`EXISTS(SELECT 1 FROM live_gift_events WHERE id=? AND applied=2)`;
  const effectStmts=[];
  if(spec){
   effectStmts.push(env.DB.prepare(`INSERT OR IGNORE INTO live_gift_effects
     (gift_event_id,room_id,sender_id,host_id,gift_name,effect_type,payload,status)
     SELECT ?,?,?,?,?,?,?,? WHERE ${claim}`)
     .bind(event.id,roomId,me.id,room.host_id,giftName,spec.type,JSON.stringify(spec.payload),spec.status,event.id));
   if(spec.type==='poll'||spec.type==='vote'){
    // Neue Umfrage/Abstimmung ersetzt die offene (wie Host-Umfrage).
    effectStmts.push(env.DB.prepare(`UPDATE live_polls SET status='closed'
      WHERE room_id=? AND status='open' AND ${claim}`).bind(roomId,event.id));
    effectStmts.push(env.DB.prepare(`INSERT OR IGNORE INTO live_polls
      (room_id,question,options,kind,gift_event_id) SELECT ?,?,?,?,? WHERE ${claim}`)
      .bind(roomId,spec.payload.question,JSON.stringify(spec.payload.options),spec.type,event.id,event.id));
   }
   if(spec.type==='question')
    effectStmts.push(env.DB.prepare(`INSERT OR IGNORE INTO live_questions
      (room_id,user_id,body,gift_event_id) SELECT ?,?,?,? WHERE ${claim}`)
      .bind(roomId,me.id,spec.payload.question,event.id,event.id));
   effectStmts.push(env.DB.prepare(`INSERT INTO live_alerts (room_id,kind,body)
     SELECT ?,?,? WHERE ${claim}`)
     .bind(roomId,spec.type,liveGiftEffectAlert(spec,me).slice(0,200),event.id));
  }
  const batch=await env.DB.batch([
   env.DB.prepare('INSERT OR IGNORE INTO wallets (user_id) VALUES (?)').bind(room.host_id),
   // 130/8467: Host-Gutschrift nie ueber MAX_SAFE (Trigger129
   // haette die ganze Batch abgebrochen = 503 statt ehrlich).
   env.DB.prepare(`UPDATE live_gift_events SET applied=2 WHERE id=? AND applied=0
     AND EXISTS(SELECT 1 FROM wallets WHERE user_id=? AND coins>=?
       AND typeof(coins) IN ('integer','real') AND coins<=9007199254740991)
     AND EXISTS(SELECT 1 FROM wallets WHERE user_id=? AND typeof(diamonds) IN ('integer','real')
       AND diamonds>=0 AND diamonds+?<=9007199254740991)
     AND EXISTS(SELECT 1 FROM live_rooms WHERE id=? AND status='live' AND host_id=?)
     AND EXISTS(SELECT 1 FROM live_participants WHERE room_id=? AND user_id=? AND julianday(last_seen_at)>julianday('now','-45 seconds') AND julianday(last_seen_at)<=julianday('now','+60 seconds'))
     ${giftText148.length&&!isMainAdminName(me)?`AND NOT EXISTS(SELECT 1 FROM live_mutes WHERE room_id=? AND user_id=? AND datetime(until_at)>datetime('now') AND datetime(until_at)<=datetime('now','+1441 minutes'))`:''}
     ${isMainAdminName(me)?'':'AND NOT EXISTS(SELECT 1 FROM live_kicks WHERE room_id=? AND user_id=?)'}
     AND NOT EXISTS(SELECT 1 FROM blocks WHERE (blocker_id=? AND blocked_id=?) OR (blocker_id=? AND blocked_id=?))`).bind(event.id,me.id,price,room.host_id,diamonds,roomId,room.host_id,roomId,me.id,...(giftText148.length&&!isMainAdminName(me)?[roomId,me.id]:[]),...(isMainAdminName(me)?[]:[roomId,me.id]),me.id,room.host_id,room.host_id,me.id), /*148/10264 + 149 frischer Teilnehmer + Mute bei Geschenk-Text atomar im Claim*/
   env.DB.prepare(`UPDATE wallets SET coins=coins-?,updated_at=CURRENT_TIMESTAMP WHERE user_id=? AND coins>=? /*153/12132 bis 0, nie negativ*/
     AND ${claim}`).bind(price,me.id,price,event.id),
   env.DB.prepare(`UPDATE wallets SET diamonds=diamonds+?,updated_at=CURRENT_TIMESTAMP WHERE user_id=?
     AND ${claim}`).bind(diamonds,room.host_id,event.id),
   env.DB.prepare(`UPDATE live_rooms SET gift_coins=gift_coins+? WHERE id=?
     AND ${claim}`).bind(price,roomId,event.id),
   env.DB.prepare(`INSERT INTO live_messages (room_id,user_id,kind,body,gift_name,coins)
     SELECT ?,?,'gift',?,?,? WHERE ${claim}`)
     .bind(roomId,me.id,'hat '+giftName+' gesendet',giftName,price,event.id),
   ...effectStmts,
   // 153/12054: Wunsch-Punkte + Alert atomar mit Buchung statt
   // danach still .catch - Retry/Duplicate zaehlt nie doppelt.
   env.DB.prepare(`UPDATE live_wishes SET points=points+? WHERE room_id=? AND gift_name=? AND status='open' AND ${claim}`)
    .bind(price,roomId,giftName,event.id),
   ...(spec?[]:[env.DB.prepare(`INSERT INTO live_alerts (room_id,kind,body) SELECT ?,?,? WHERE ${claim}`)
    .bind(roomId,'gift',('🎁 '+(me.display_name||me.username)+' sendet '+giftName+' ('+price+' Coins)').slice(0,200),event.id)]),
   env.DB.prepare('UPDATE live_gift_events SET applied=1 WHERE id=? AND applied=2').bind(event.id)
  ]);
  if(!batch[1].meta?.changes){
   const again=await env.DB.prepare('SELECT applied FROM live_gift_events WHERE id=?').bind(event.id).first();
   if(again?.applied===1)return json({ok:true,duplicate:true,gift_event_id:event.id,gift_name:giftName,coins:price,effect:spec?await loadLiveGiftEffect(env,event.id):null,wallet:await loadWallet(env,me.id,me)});
   if(again?.applied===2)return json({ok:false,code:'gift_in_progress',retry_after_seconds:3,error:'Dieses Geschenk wird gerade gebucht. Bitte mit demselben Idempotency-Key erneut abfragen, nicht neu senden.'},409);
   await env.DB.prepare('DELETE FROM live_gift_events WHERE id=? AND applied=0').bind(event.id).run();
   const roomNow148=await env.DB.prepare('SELECT status,host_id FROM live_rooms WHERE id=?').bind(roomId).first().catch(()=>null);
   if(!roomNow148||roomNow148.status!=='live'||roomNow148.host_id!==room.host_id)
    return json({ok:false,code:'live_ended',error:'Dieses Live ist beendet. Es wurde nichts abgebucht und nichts gestartet.',wallet:await loadWallet(env,me.id,me),balance_unchanged:true},404); /*148/10264*/
   if(await liveKicked153(env,roomId,me))
    return json({ok:false,code:'live_kicked',error:'Du wurdest aus diesem Live geworfen. Es wurde nichts abgebucht.',wallet:await loadWallet(env,me.id,me),balance_unchanged:true},403);
   // 130/8467: Host-Limit ehrlich von zu wenig Coins trennen.
   const hostW130=await env.DB.prepare('SELECT diamonds FROM wallets WHERE user_id=?').bind(room.host_id).first().catch(()=>null);
   if(hostW130&&Number(hostW130.diamonds)+diamonds>Number.MAX_SAFE_INTEGER)
    return json({ok:false,code:'wallet_limit',error:'Guthaben-Limit des Hosts erreicht. Es wurde nichts abgebucht und nichts gestartet.',wallet:await loadWallet(env,me.id,me),balance_unchanged:true},400);
   return json({ok:false,code:'insufficient_coins',error:'Nicht genug Coins. Es wurde nichts abgebucht und nichts gestartet.',wallet:await loadWallet(env,me.id,me)},402);
  }
  // 153/12054: Buchung ist committet - Battle-Fehler darf nie als
  // 500 (Client unsicher) oder Fake-0-Punkte rausgehen.
  let battle_points=null,battle_pending153=false;
  try{battle_points=await addBattlePoints(env,roomId,me.id,price)}
  catch(e){battle_pending153=true}
  const effect=spec?await loadLiveGiftEffect(env,event.id):null;
  return json({ok:true,gift_event_id:event.id,gift_name:giftName,coins:price,battle_points,battle_pending:battle_pending153,host_diamonds:diamonds,effect,
   poll_id:effect?.poll_id||null,question_id:effect?.question_id||null,wallet:await loadWallet(env,me.id,me)});
 }
 // Interaktive Geschenk-Effekte lesen/abschliessen (nur Teilnehmer des
 // aktiven Live; Abschliessen nur Host/Raum-Moderator, idempotent).
 if((request.method==='GET'||request.method==='POST')&&path==='live/gifts/effects'){
  {const rl=await liveRate(env,me,'gift_effects',120);if(rl)return rl} // 148
  const effects=await loadLiveGiftEffects(env,roomId,20);
  return json({ok:true,effects,song_queue:effects.filter(e=>(e.effect_type==='song'||e.effect_type==='music_request')&&e.status==='queued').reverse()});
 }
 if(request.method==='POST'&&path==='live/gifts/effects/complete'){
  {const rl=await liveRate(env,me,'gift_effect_complete',60);if(rl)return rl} // Snapshot 62 (KI8, 1674)
  const modRow=await env.DB.prepare('SELECT 1 x FROM live_moderators WHERE room_id=? AND user_id=?').bind(roomId,me.id).first().catch(()=>null);
  if(room.host_id!==me.id&&!modRow)return json({ok:false,error:'Nur Host oder Moderator schliesst Geschenk-Effekte ab.'},403);
  if(room.host_id!==me.id&&await liveMutedFor153(env,room,me))return json({ok:false,code:'live_muted',error:'Du bist stummgeschaltet und kannst gerade nicht moderieren.'},403); // 153
  const effectId=body.effect_id; // Snapshot 75 (KI8, 2975): strikt
  if(!Number.isSafeInteger(effectId)||effectId<1)return json({ok:false,error:'Effekt fehlt.'},400);
  // Snapshot 85 (KI8, 3974/3977): refund/cancel/skip/delete wurden
  // still ignoriert - der Effekt wurde als erledigt abgeschlossen,
  // keine Rueckbuchung.
  if(body.refund===true||body.cancel===true||body.skip===true||body.delete===true
     ||body.replay===true||body.restart===true||body.refund_coins!==undefined)
   return json({ok:false,code:'effect_complete_unsupported',error:'Hier wird ein Effekt nur als erledigt abgeschlossen; Rückbuchung, Abbrechen oder Wiederholen gibt es nicht. Der Effekt bleibt offen.'},400);
  // 153/12057: unbekannte Angaben nie still ignorieren+abschliessen.
  if(Object.keys(body).some(k=>!['room_id','effect_id'].includes(k)))
   return json({ok:false,code:'effect_complete_unsupported',error:'Diese Angabe gibt es hier nicht. Der Effekt bleibt offen.'},400);
  const row=await env.DB.prepare('SELECT * FROM live_gift_effects WHERE id=? AND room_id=?').bind(effectId,roomId).first().catch(()=>null);
  if(!row)return json({ok:false,error:'Effekt nicht gefunden.'},404);
  if(row.status==='done'||row.status==='closed')
   return json({ok:true,already_done:true,effect:await loadLiveGiftEffect(env,row.gift_event_id)});
  if(row.effect_type==='question')
   return json({ok:false,error:'Fragen werden über live/question/answer beantwortet.'},400);
  const stmts=[env.DB.prepare("UPDATE live_gift_effects SET status='done' WHERE id=? AND room_id=? AND status IN ('active','queued')").bind(effectId,roomId)];
  if(row.effect_type==='poll'||row.effect_type==='vote')
   stmts.push(env.DB.prepare("UPDATE live_polls SET status='closed' WHERE gift_event_id=? AND room_id=? AND status='open'").bind(row.gift_event_id,roomId));
  const done153=await env.DB.batch(stmts);
  // 153/12057: Race zweier Mods - Verlierer ehrlich already_done.
  return json({ok:true,already_done:!done153[0].meta?.changes,effect:await loadLiveGiftEffect(env,row.gift_event_id)});
 }

 // Flivanto Live-Tools: Battle, Gäste, Moderation, Umfrage, Q&A, Events, Fanclub/Abo.
 const isHost=room.host_id===me.id;
 const modRow=await env.DB.prepare('SELECT 1 x FROM live_moderators WHERE room_id=? AND user_id=?').bind(roomId,me.id).first().catch(()=>null);
 const canMod=isHost||!!modRow;
 if(request.method==='POST'&&path==='live/guest/request'){
  // Snapshot 84 (KI8, 3874/3877): Begleit-Nachricht/anonym/Kamera-
  // oder Mikro-aus/Dauer wurden still ignoriert - Anfrage stand
  // ohne diese Angaben beim Host.
  if(['message','note','duration','duration_minutes','expires_at'].some(f=>body[f]!==undefined&&body[f]!==null&&body[f]!=='')
     ||body.anonymous===true||body.camera_off===true||body.mic_off===true||body.audio_only===true)
   return json({ok:false,code:'guest_request_unsupported',error:'Eine Gast-Anfrage geht ohne Nachricht, offen und ohne Kamera-/Mikro-Bedingung oder Dauer. Es wurde keine Anfrage gesendet.'},400);
  if(await liveMutedFor153(env,room,me))return json({ok:false,code:'live_muted',error:'Du bist in diesem Live stummgeschaltet und kannst nicht Gast werden.'},403); // 153
  {const rl=await liveRate(env,me,'guest_request',10);if(rl)return rl}
  if(isHost)return json({ok:false,error:'Du bist der Host.'},400);
  if(part.role==='guest')return json({ok:true,status:'approved',already:true});
  // Snapshot 69 (KI8, 2380): Anfrage ging auch bei guest_mode='off'
  // und sofort wieder nach Host-Ablehnung (pending ueberschrieb declined).
  const set=await env.DB.prepare('SELECT guest_mode FROM live_room_settings WHERE room_id=?').bind(roomId).first().catch(()=>null);
  if(set?.guest_mode==='off')
   return json({ok:false,code:'guest_off',error:'Der Host hat Gäste in diesem Live ausgeschaltet.'},403);
  const existing=await env.DB.prepare('SELECT status FROM live_guest_requests WHERE room_id=? AND user_id=?').bind(roomId,me.id).first().catch(()=>null);
  if(existing?.status==='declined')
   return json({ok:false,code:'guest_declined',error:'Der Host hat deine Gast-Anfrage in diesem Live abgelehnt.'},409);
  if(existing?.status==='approved')return json({ok:true,status:'approved',already:true});
  await env.DB.prepare("INSERT INTO live_guest_requests (room_id,user_id,status) VALUES (?,?,'pending') ON CONFLICT(room_id,user_id) DO UPDATE SET status='pending',created_at=CURRENT_TIMESTAMP WHERE live_guest_requests.status='pending'").bind(roomId,me.id).run();
  return json({ok:true,status:'pending'});
 }
 if(request.method==='POST'&&path==='live/guest/cancel'){
  // Snapshot 85 (KI8, 3974/3977): message/block_host/leave wurden
  // still ignoriert - nur die Anfrage wurde zurueckgezogen.
  if((body.message!==undefined&&body.message!==null&&body.message!=='')
     ||(body.note!==undefined&&body.note!==null&&body.note!=='')
     ||body.block_host===true||body.block===true||body.leave===true||body.delete_messages===true)
   return json({ok:false,code:'guest_cancel_unsupported',error:'Abbrechen zieht nur die Gast-Anfrage zurück, ohne Nachricht, Block oder Verlassen. Die Anfrage bleibt offen.'},400);
  {const rl=await liveRate(env,me,'guest_cancel',30);if(rl)return rl} // Snapshot 62 (KI8, 1674)
  const del=await env.DB.prepare("DELETE FROM live_guest_requests WHERE room_id=? AND user_id=? AND status='pending'").bind(roomId,me.id).run();
  if(!del.meta?.changes)return json({ok:false,error:'Keine offene Gast-Anfrage zum Abbrechen.'},404); // Snapshot 69 (2379) kein Fake-Erfolg
  return json({ok:true});
 }
 if(request.method==='POST'&&path==='live/guest/decide'){
  if(!isHost)return json({ok:false,error:'Nur der Host entscheidet über Gäste.'},403);
  {const rl=await liveRate(env,me,'guest_decide',60);if(rl)return rl}
  const uid=body.user_id;
  // Snapshot 68 (KI8, 2272): approve:"false" genehmigte den Gast.
  if(!Number.isSafeInteger(uid)||uid<1||typeof body.approve!=='boolean')
   return json({ok:false,error:'Bitte Gast-Anfrage annehmen oder ablehnen.'},400);
  // Snapshot 83 (KI8, 3774/3777): Gast-Dauer wurde still ignoriert -
  // Freigabe galt fuer das ganze Live statt der angegebenen Zeit.
  if(['duration','duration_minutes','duration_hours','expires_at','until_at'].some(f=>body[f]!==undefined&&body[f]!==null))
   return json({ok:false,code:'guest_duration_unsupported',error:'Gast-Freigabe gilt für dieses Live ohne Zeitlimit. Es wurde nichts geändert.'},400);
  // Snapshot 84 (KI8, 3874/3877): Rolle cohost/moderator, Kamera-aus,
  // Stumm oder nur Audio wurden still ignoriert - Freigabe war ein
  // voller Gast mit Kamera und Mikro.
  if((body.role!==undefined&&body.role!=='guest')
     ||body.camera_off===true||body.mic_off===true||body.mute===true||body.audio_only===true)
   return json({ok:false,code:'guest_decide_unsupported',error:'Freigegeben wird ein normaler Gast mit Kamera und Mikro; Co-Host-/Moderator-Rolle oder Einschränkungen gibt es hier nicht. Es wurde nichts geändert.'},400);
  const ok=body.approve;
  if(!ok){
   const existingReq=await env.DB.prepare("SELECT status FROM live_guest_requests WHERE room_id=? AND user_id=? AND status IN ('pending','approved')").bind(roomId,uid).first();
   if(!existingReq)return json({ok:false,error:'Keine offene Gast-Anfrage von dieser Person.'},404);
  }
  if(ok){
   const guestTarget153=await env.DB.prepare('SELECT username FROM users WHERE id=?').bind(uid).first().catch(()=>null);
   if(await liveMutedFor153(env,room,{id:uid,username:guestTarget153?.username})) // 153 Gemuteten nicht als Gast freigeben
    return json({ok:false,code:'live_muted',error:'Diese Person ist stummgeschaltet und kann nicht Gast werden. Erst Stummschaltung aufheben.'},409);
   const pending=await env.DB.prepare("SELECT 1 x FROM live_guest_requests WHERE room_id=? AND user_id=? AND status='pending'").bind(roomId,uid).first();
   if(!pending)return json({ok:false,error:'Keine offene Gast-Anfrage von dieser Person.'},404);
   const appr=await env.DB.prepare(`UPDATE live_guest_requests SET status='approved'
     WHERE room_id=? AND user_id=? AND status='pending'
     AND ((SELECT COUNT(*) FROM live_participants WHERE room_id=? AND role='guest' AND publishing=1 AND julianday(last_seen_at)>julianday('now','-45 seconds') AND julianday(last_seen_at)<=julianday('now','+60 seconds'))
       +(SELECT COUNT(*) FROM live_guest_requests gr WHERE gr.room_id=? AND gr.status='approved' AND gr.user_id<>?
         AND EXISTS(SELECT 1 FROM live_participants lp148 WHERE lp148.room_id=gr.room_id AND lp148.user_id=gr.user_id AND julianday(lp148.last_seen_at)>julianday('now','-45 seconds') AND julianday(lp148.last_seen_at)<=julianday('now','+60 seconds'))
         AND NOT EXISTS(SELECT 1 FROM live_participants lp WHERE lp.room_id=gr.room_id AND lp.user_id=gr.user_id AND lp.role='guest' AND lp.publishing=1)))<19`)
     .bind(roomId,uid,roomId,roomId,uid).run();
   if(!appr.meta?.changes)return json({ok:false,code:'guest_slots_full',error:'Alle 19 Gästeplätze sind belegt.'},409);
   return json({ok:true});
  }
  await env.DB.prepare('UPDATE live_guest_requests SET status=? WHERE room_id=? AND user_id=?').bind('declined',roomId,uid).run();
  if(!ok){await liveGamePlayerLeft(env,roomId,uid).catch(()=>{});await env.DB.prepare("UPDATE live_participants SET role='viewer',publishing=0 WHERE room_id=? AND user_id=?").bind(roomId,uid).run()}
  return json({ok:true});
 }
 if(request.method==='POST'&&path==='live/moderator'){
  if(!isHost)return json({ok:false,error:'Nur der Host ernennt Moderatoren.'},403);
  {const rl=await liveRate(env,me,'moderator',30);if(rl)return rl} // Snapshot 62 (KI8, 1674)
  const uid=body.user_id;if(!Number.isSafeInteger(uid)||uid<1||uid===me.id||(body.remove!==undefined&&typeof body.remove!=='boolean'))return json({ok:false,error:'Ungültiger Nutzer.'},400);
  // Snapshot 80 (KI8, 3474/3477): duration_hours wurde still
  // ignoriert - Moderator blieb dauerhaft ernannt.
  if(['duration','duration_hours','duration_days','expires_at','until','until_at'].some(f=>body[f]!==undefined&&body[f]!==null))
   return json({ok:false,code:'moderator_duration_unsupported',error:'Moderatoren gelten für dieses Live ohne Zeitlimit. Es wurde nichts geändert.'},400);
  // Snapshot 84 (KI8, 3874/3877): Rolle admin/cohost und Rechte-
  // Listen wurden still ignoriert - ernannt wurde ein voller
  // Moderator statt der angegebenen (eingeschränkten) Rolle.
  if((body.role!==undefined&&body.role!=='moderator')
     ||body.permissions!==undefined||body.can_mute!==undefined||body.can_kick!==undefined||body.can_pin!==undefined)
   return json({ok:false,code:'moderator_role_unsupported',error:'Ernannt wird ein normaler Moderator mit allen Mod-Rechten; Admin-/Co-Host-Rolle oder Rechte-Auswahl gibt es hier nicht. Es wurde nichts geändert.'},400);
  // Snapshot 62 (KI8, 1675): nur echte Teilnehmer ernennen - sonst
  // ok:true fuer erfundene IDs + vorab vergebene Mod-Rechte.
  // Entfernen bleibt immer erlaubt (Aufraeumen).
  if(!body.remove&&!(await liveParticipant(env,roomId,uid)))
   return json({ok:false,error:'Diese Person ist nicht in diesem Live.'},404);
  // Snapshot 69 (2379): Ernennen/Entfernen ohne Aenderung war ok:true.
  if(body.remove){
   const del=await env.DB.prepare('DELETE FROM live_moderators WHERE room_id=? AND user_id=?').bind(roomId,uid).run();
   if(!del.meta?.changes)return json({ok:false,error:'Diese Person ist kein Moderator in diesem Live.'},404);
  }else{
   const ins=await env.DB.prepare('INSERT OR IGNORE INTO live_moderators (room_id,user_id) VALUES (?,?)').bind(roomId,uid).run();
   if(!ins.meta?.changes)return json({ok:false,error:'Diese Person ist schon Moderator.'},409);
  }
  return json({ok:true});
 }
 if(request.method==='POST'&&path==='live/settings'){
  if(!canMod)return json({ok:false,error:'Nur Host oder Moderator.'},403);
  if(!isHost&&await liveMutedFor153(env,room,me))return json({ok:false,code:'live_muted',error:'Du bist stummgeschaltet und kannst gerade nicht moderieren.'},403); // 153
  // Snapshot 80 (KI8, 3474/3477): visibility:'private'/is_private/
  // password/chat_enabled:false/slow_mode/title wurden still
  // ignoriert (ok:true) - Live blieb oeffentlich/unveraendert.
  if((body.visibility!==undefined&&body.visibility!=='public')
     ||(body.is_private!==undefined&&body.is_private!==false)
     ||(body.password!==undefined&&body.password!==''&&body.password!==null)
     // Snapshot 82 (KI8, 3674/3677): Synonyme wie beim Live-Start
     // (private/audience/followers_only/record/max_viewers) meldeten
     // ok:true, das Live blieb oeffentlich/unveraendert.
     ||(body.private!==undefined&&body.private!==false)
     ||(body.audience!==undefined&&body.audience!=='public'&&body.audience!=='all')
     ||(body.access!==undefined&&body.access!=='public'&&body.access!=='all')
     ||body.followers_only===true||body.subscribers_only===true
     ||body.record===true||body.recording===true
     ||['price','price_coins','ticket_price','max_viewers','viewer_limit','scheduled_at'].some(f=>body[f]!==undefined&&body[f]!==null&&body[f]!==0)
     ||body.chat_enabled===false||body.comments_enabled===false
     ||(body.slow_mode_seconds!==undefined&&body.slow_mode_seconds!==0)
     ||(body.slow_mode!==undefined&&body.slow_mode!==false&&body.slow_mode!==0)
     ||(body.title!==undefined&&body.title!==room.title))
   return json({ok:false,code:'live_settings_unsupported',error:'Diese Live-Einstellung gibt es nicht (kein privates/passwortgeschütztes Live, kein Slow-Mode, Titel hier nicht änderbar). Es wurde nichts geändert.'},400);
  // Snapshot 84 (KI8, 3874/3877): Moderator-Keywords/Gast-Modus
  // wurden still ignoriert und ok:true gemeldet (nur Host setzt
  // sie) - ehrlich 400 statt Fake-Erfolg.
  if(!isHost&&(body.keywords!==undefined||body.guest_mode!==undefined))
   return json({ok:false,code:'live_settings_host_only',error:'Stichworte und Gast-Modus setzt nur der Host. Es wurde nichts geändert.'},400);
  {const rl=await liveRate(env,me,'settings',30);if(rl)return rl} // Snapshot 62 (KI8, 1674)
  // Snapshot 69 (KI8, 2373): Objekt-Keywords wurden '[object Object]',
  // goal_coins 1.5 wurde gespeichert, 'abc' loeschte das Ziel still,
  // falscher guest_mode wurde still ignoriert.
  if(isHost&&body.keywords!==undefined&&(typeof body.keywords!=='string'||[...body.keywords].length>1000))
   return json({ok:false,error:'Stichworte bitte als Text (höchstens 1000 Zeichen).'},400);
  // 148: leere/1-Zeichen-Stichworte ehrlich ablehnen statt
  // Fake-Erfolg (!!! filterte nichts, a blockierte fast alles).
  if(isHost&&typeof body.keywords==='string'&&body.keywords.trim()
     &&body.keywords.split(/[,;\n]+/).map(x=>x.trim()).filter(Boolean).some(x=>liveKeywordNorm147(x).replace(/(.)\1+/g,'$1').length<2)) // 153 aa inert
   return json({ok:false,code:'live_keyword_invalid',error:'Jedes Stichwort braucht mindestens 2 Buchstaben/Zahlen. Es wurde nichts geändert.'},400);
  // 149: hoechstens 50 Stichworte ehrlich statt stiller Rest wirkungslos.
  if(isHost&&typeof body.keywords==='string'
     &&body.keywords.split(/[,;\n]+/).map(x=>x.trim()).filter(Boolean).length>50)
   return json({ok:false,code:'live_keyword_invalid',error:'Höchstens 50 Stichworte. Es wurde nichts geändert.'},400);
  if(isHost&&body.guest_mode!==undefined&&!['request','open','followers','off'].includes(body.guest_mode))
   return json({ok:false,error:'Ungültiger Gast-Modus.'},400);
  if(body.goal_label!==undefined&&body.goal_label!==null&&(typeof body.goal_label!=='string'||[...stripInvisible(body.goal_label).trim()].length>60))
   return json({ok:false,error:'Ziel-Name bitte als Text (höchstens 60 Zeichen).'},400);
  if(body.goal_coins!==undefined&&(!Number.isSafeInteger(body.goal_coins)||body.goal_coins<0||body.goal_coins>1000000))
   return json({ok:false,error:'Ziel bitte als ganze Coin-Zahl (0 löscht das Ziel).'},400);
  const keywords=isHost&&body.keywords!==undefined?stripInvisible(body.keywords):null;
  // Gast-Modus entscheidet nur der Host; Moderatoren aendern ihn nicht.
  const currentSet=await env.DB.prepare('SELECT guest_mode,goal_label,goal_coins FROM live_room_settings WHERE room_id=?').bind(roomId).first().catch(()=>null);
  // Ein Ziel entsteht nur durch ausdrueckliche Ziel-Angabe. Fehlen
  // goal_label/goal_coins (z. B. nur Gast-Modus/Keywords aendern),
  // bleibt ein gesetztes Ziel stehen und es wird keins erfunden.
  // Ausdruecklich leerer Name oder Coins <= 0 loescht das Ziel (''/0).
  const hasGoalInput=!!body&&typeof body==='object'&&('goal_label' in body||'goal_coins' in body);
  const clearGoal=hasGoalInput&&(('goal_label' in body&&!stripInvisible(body.goal_label??'').trim())||('goal_coins' in body&&body.goal_coins===0));
  const goalLabel=clearGoal?'':hasGoalInput?(stripInvisible(body.goal_label||'').trim()||stripInvisible(currentSet?.goal_label||'').trim()||'Creator-Ziel'):stripInvisible(currentSet?.goal_label||'').trim();
  const goalCoins=clearGoal?0:hasGoalInput?(body.goal_coins===undefined?(Number.isSafeInteger(currentSet?.goal_coins)&&currentSet.goal_coins>0?currentSet.goal_coins:500):body.goal_coins):(Number.isSafeInteger(currentSet?.goal_coins)?currentSet.goal_coins:0);
  const guestMode=isHost&&['request','open','followers','off'].includes(body.guest_mode)?body.guest_mode:(currentSet?.guest_mode||'request');
  // 149: Ziel-Text eines gemuteten Moderators = Textflaeche wie Chat.
  if(hasGoalInput&&goalLabel&&await liveMutedFor153(env,room,me))
   return json({ok:false,code:'live_muted',error:'Du bist in diesem Live stummgeschaltet. Das Ziel wurde nicht gespeichert.'},403);
  if(hasGoalInput&&goalLabel&&await liveKeywordBlocked148(env,room,me,goalLabel))
   return json({ok:false,code:'live_keyword',error:'Dieses Ziel wurde durch einen Stichwort-Filter gestoppt.'},403);
  if(hasGoalInput&&goalLabel){const modErr=await moderateLiveText(env,me,goalLabel,'live-title','Das Ziel wurde nicht gespeichert.');if(modErr)return modErr}
  await env.DB.prepare(`INSERT INTO live_room_settings (room_id,goal_label,goal_coins,keywords,guest_mode) VALUES (?,?,?,?,?)
   ON CONFLICT(room_id) DO UPDATE SET goal_label=excluded.goal_label,goal_coins=excluded.goal_coins,keywords=COALESCE(?,live_room_settings.keywords),guest_mode=excluded.guest_mode`)
   .bind(roomId,goalLabel,goalCoins,keywords||'',guestMode,keywords).run();
  if(isHost&&guestMode==='off'){
   const formerGuests=await env.DB.prepare("SELECT user_id FROM live_participants WHERE room_id=? AND role='guest'").bind(roomId).all().catch(()=>({results:[]}));
   await env.DB.prepare("UPDATE live_participants SET role='viewer',publishing=0 WHERE room_id=? AND role='guest'").bind(roomId).run();
   for(const g of formerGuests.results||[])await liveGamePlayerLeft(env,roomId,g.user_id).catch(()=>{}); // Snapshot 72 (KI2): Sitz raeumen
  }
  return json({ok:true,guest_mode:guestMode});
 }
 if(request.method==='POST'&&path==='live/pin'){
  if(!canMod)return json({ok:false,error:'Nur Host oder Moderator.'},403);
  if(!isHost&&await liveMutedFor153(env,room,me))return json({ok:false,code:'live_muted',error:'Du bist stummgeschaltet und kannst gerade nicht moderieren.'},403); // 153
  {const rl=await liveRate(env,me,'pin',60);if(rl)return rl} // Snapshot 62 (KI8, 1674)
  // Snapshot 69 (2379): message_id:'abc' wurde null und loeste still
  // den Pin; Losloesen ohne Pin war Fake-Erfolg.
  if(body.message_id!==null&&body.message_id!==undefined&&(!Number.isSafeInteger(body.message_id)||body.message_id<1))
   return json({ok:false,error:'Ungültige Nachricht.'},400);
  // Snapshot 83 (KI8, 3774/3777): Pin-Dauer wurde still ignoriert.
  if(['duration','duration_minutes','duration_hours','expires_at','until_at'].some(f=>body[f]!==undefined&&body[f]!==null))
   return json({ok:false,code:'live_pin_unsupported',error:'Anpinnen gilt ohne Zeitlimit, bis es gelöst wird. Es wurde nichts geändert.'},400);
  // Snapshot 85 (KI8, 3974/3977): eigener Pin-Text wurde still
  // ignoriert - angepinnt wurde die vorhandene Nachricht.
  if(['text','message','body','custom_text'].some(f=>body[f]!==undefined&&body[f]!==null&&body[f]!=='')
     ||body.anonymous===true)
   return json({ok:false,code:'live_pin_unsupported',error:'Angepinnt wird eine vorhandene Nachricht ohne eigenen Text. Es wurde nichts geändert.'},400);
  const pinId=body.message_id??null;
  if(!pinId){
   const cur=await env.DB.prepare('SELECT pinned_message_id FROM live_room_settings WHERE room_id=?').bind(roomId).first().catch(()=>null);
   if(!cur?.pinned_message_id)return json({ok:false,error:'Es ist keine Nachricht angepinnt.'},404);
  }
  if(pinId){
   const msg=await env.DB.prepare('SELECT 1 x FROM live_messages WHERE id=? AND room_id=?').bind(pinId,roomId).first();
   if(!msg)return json({ok:false,error:'Nachricht gehört nicht zu diesem Live.'},404);
  }
  // Anpinnen allein setzt kein Ziel: ''/0 statt Tabellen-Default
  // schreiben; ein schon gesetztes Ziel bleibt per ON CONFLICT stehen.
  await env.DB.prepare('INSERT INTO live_room_settings (room_id,pinned_message_id,goal_label,goal_coins) VALUES (?,?,?,?) ON CONFLICT(room_id) DO UPDATE SET pinned_message_id=excluded.pinned_message_id').bind(roomId,pinId,'',0).run();
  return json({ok:true});
 }
 if(request.method==='POST'&&path==='live/mute'){
  if(!canMod)return json({ok:false,error:'Nur Host oder Moderator.'},403);
  if(!isHost&&await liveMutedFor153(env,room,me))return json({ok:false,code:'live_muted',error:'Du bist stummgeschaltet und kannst gerade nicht moderieren.'},403); // 153
  {const rl=await liveRate(env,me,'mute',30);if(rl)return rl} // Snapshot 62 (KI8, 1674)
  const uid=body.user_id;if(!Number.isSafeInteger(uid)||uid<1||uid===room.host_id||uid===me.id)return json({ok:false,error:'Host und du selbst können nicht stummgeschaltet werden.'},400); // 146
  // Snapshot 62 (KI8, 1675): nur echte Teilnehmer stummschalten.
  if(!(await liveParticipant(env,roomId,uid)))
   return json({ok:false,error:'Diese Person ist nicht in diesem Live.'},404);
  // 148: Haupt-Admin nie stummschalten (nie ausgesperrt).
  const muteTarget148=await env.DB.prepare('SELECT username FROM users WHERE id=?').bind(uid).first().catch(()=>null);
  if(isMainAdminName(muteTarget148))return json({ok:false,code:'main_admin_protected',error:'Diese Person kann nicht stummgeschaltet werden.'},403);
  // 147 (10144): Moderator stummt keinen anderen Moderator
  // (Kick hatte den Schutz, Mute nicht - Mod-Krieg).
  if(!isHost&&await env.DB.prepare('SELECT 1 x FROM live_moderators WHERE room_id=? AND user_id=?').bind(roomId,uid).first().catch(()=>null))
   return json({ok:false,error:'Moderatoren kann nur der Host stummschalten.'},403);
  // Snapshot 81 (KI8, 3574): duration_minutes wurde still ignoriert
  // (5 gewuenscht, 10 verhaengt). Synonym jetzt geehrt; Konflikt mit
  // minutes oder Sekunden-/Stunden-Angaben ehrlich 400.
  if(['duration_seconds','duration_hours','duration','expires_at','until_at'].some(f=>body[f]!==undefined&&body[f]!==null))
   return json({ok:false,code:'mute_duration_invalid',error:'Stummschalten bitte in Minuten angeben (1 bis 1440). Es wurde niemand stummgeschaltet.'},400);
  // Snapshot 84 (KI8, 3874/3877): ban/kick/delete_messages wurden
  // still ignoriert - die Person wurde nur stummgeschaltet.
  if(body.ban===true||body.kick===true||body.delete_messages===true||body.block===true)
   return json({ok:false,code:'mute_unsupported',error:'Stummschalten ist nur Stummschalten; Bannen, Rauswerfen oder Nachrichten löschen geht getrennt. Es wurde niemand stummgeschaltet.'},400);
  if(body.duration_minutes!==undefined&&body.minutes!==undefined&&body.duration_minutes!==body.minutes)
   return json({ok:false,code:'mute_duration_invalid',error:'Stummschalten bitte nur eine Minutenangabe senden. Es wurde niemand stummgeschaltet.'},400);
  const mins=body.minutes!==undefined?body.minutes:(body.duration_minutes!==undefined?body.duration_minutes:10);
  if(!Number.isSafeInteger(mins)||mins<0||mins>1440)
   return json({ok:false,error:'Stummschalten bitte 1 bis 1440 Minuten (0 hebt die Stummschaltung auf).'},400);
  if(mins===0){ // 153 Unmute echt statt Sackgasse bis 1440 Min.
   const delMute153=await env.DB.prepare('DELETE FROM live_mutes WHERE room_id=? AND user_id=?').bind(roomId,uid).run();
   if(!delMute153.meta?.changes)return json({ok:false,error:'Diese Person ist nicht stummgeschaltet.'},404);
   return json({ok:true,minutes:0,unmuted:true,user_id:uid});
  }
  // 149: Kuerzeres Re-Mute (Mod 1 Min.) verkuerzt ein laufendes
  // plausibles Mute (Host 1440) nicht; Junk/fern Zukunft zaehlt nicht.
  await liveGamePlayerLeft(env,roomId,uid).catch(()=>{}); // 155 Mute = Spiel-Sitz weg wie Heartbeat-Pfad
  await env.DB.batch([
   env.DB.prepare(`INSERT INTO live_mutes (room_id,user_id,until_at) VALUES (?,?,datetime('now',?))
   ON CONFLICT(room_id,user_id) DO UPDATE SET until_at=CASE
    WHEN datetime(live_mutes.until_at)>datetime('now')
     AND datetime(live_mutes.until_at)<=datetime('now','+1441 minutes')
     AND datetime(live_mutes.until_at)>datetime(excluded.until_at)
    THEN live_mutes.until_at ELSE excluded.until_at END`).bind(roomId,uid,'+'+mins+' minutes'),
   // 155: Gast sofort Zuschauer ohne Publishing (vorher publizierte
   // er bis zum naechsten Heartbeat weiter, Kamera/Mikro an).
   env.DB.prepare("UPDATE live_participants SET role='viewer',publishing=0 WHERE room_id=? AND user_id=? AND role='guest'").bind(roomId,uid),
   env.DB.prepare('DELETE FROM live_signals WHERE room_id=? AND (sender_id=? OR recipient_id=?)').bind(roomId,uid,uid),
  ]);
  return json({ok:true,minutes:mins,user_id:uid});
 }
 if(request.method==='POST'&&path==='live/kick'){ // 146 Zusatz Kick echt Host/Mod
  if(!canMod)return json({ok:false,error:'Nur Host oder Moderator.'},403);
  if(!isHost&&await liveMutedFor153(env,room,me))return json({ok:false,code:'live_muted',error:'Du bist stummgeschaltet und kannst gerade nicht moderieren.'},403); // 153
  {const rl=await liveRate(env,me,'kick',30);if(rl)return rl}
  const uid=body.user_id;
  if(!Number.isSafeInteger(uid)||uid<1||uid===room.host_id||uid===me.id)
   return json({ok:false,error:'Host und du selbst können nicht rausgeworfen werden.'},400);
  if(body.ban===true||body.block===true||body.delete_messages===true)
   return json({ok:false,code:'kick_unsupported',error:'Rauswerfen gilt nur für dieses Live; Bannen/Blockieren geht getrennt. Es wurde niemand rausgeworfen.'},400);
  if(!(await liveParticipant(env,roomId,uid)))
   return json({ok:false,error:'Diese Person ist nicht in diesem Live.'},404);
  // 148: Haupt-Admin nie rauswerfen (nie ausgesperrt).
  const kickTarget148=await env.DB.prepare('SELECT username FROM users WHERE id=?').bind(uid).first().catch(()=>null);
  if(isMainAdminName(kickTarget148))return json({ok:false,code:'main_admin_protected',error:'Diese Person kann nicht rausgeworfen werden.'},403);
  // Moderator wirft keinen anderen Moderator raus (nur Host).
  if(!isHost&&await env.DB.prepare('SELECT 1 x FROM live_moderators WHERE room_id=? AND user_id=?').bind(roomId,uid).first().catch(()=>null))
   return json({ok:false,error:'Moderatoren kann nur der Host rauswerfen.'},403);
  await liveGamePlayerLeft(env,roomId,uid).catch(()=>{});
  await env.DB.batch([
   env.DB.prepare('INSERT OR IGNORE INTO live_kicks (room_id,user_id) VALUES (?,?)').bind(roomId,uid),
   env.DB.prepare('DELETE FROM live_participants WHERE room_id=? AND user_id=?').bind(roomId,uid),
   env.DB.prepare('DELETE FROM live_guest_requests WHERE room_id=? AND user_id=?').bind(roomId,uid),
   env.DB.prepare('DELETE FROM live_play_queue WHERE room_id=? AND user_id=?').bind(roomId,uid),
   env.DB.prepare('DELETE FROM live_moderators WHERE room_id=? AND user_id=?').bind(roomId,uid),
   env.DB.prepare('DELETE FROM live_signals WHERE room_id=? AND (sender_id=? OR recipient_id=?)').bind(roomId,uid,uid), // 147 keine Alt-Signale an/von Gekicktem
   env.DB.prepare('DELETE FROM live_mutes WHERE room_id=? AND user_id=?').bind(roomId,uid), // 148
   env.DB.prepare('DELETE FROM live_team_members WHERE room_id=? AND user_id=?').bind(roomId,uid), // 148
   // 149: Stimme/offene Frage des Gekickten zaehlt/steht nicht weiter
   // (bezahlter Geschenk-Effekt bleibt als Buchung bestehen).
   env.DB.prepare('DELETE FROM live_poll_votes WHERE user_id=? AND poll_id IN (SELECT id FROM live_polls WHERE room_id=?)').bind(uid,roomId),
   env.DB.prepare("DELETE FROM live_questions WHERE room_id=? AND user_id=? AND status='open' AND gift_event_id IS NULL").bind(roomId,uid),
   // 155: Pin auf Nachricht des Gekickten + seine offenen
   // Geschenk-Effekte (Song/Frage/Umfrage) stehen nicht weiter.
   env.DB.prepare('UPDATE live_room_settings SET pinned_message_id=NULL WHERE room_id=? AND pinned_message_id IN (SELECT id FROM live_messages WHERE room_id=? AND user_id=?)').bind(roomId,roomId,uid),
   env.DB.prepare("UPDATE live_gift_effects SET status='closed' WHERE room_id=? AND sender_id=? AND status IN ('active','queued')").bind(roomId,uid),
  ]);
  return json({ok:true,kicked:true,user_id:uid});
 }
 if(request.method==='POST'&&path==='live/message/delete'){
  if(!canMod)return json({ok:false,error:'Nur Host oder Moderator.'},403);
  if(!isHost&&await liveMutedFor153(env,room,me))return json({ok:false,code:'live_muted',error:'Du bist stummgeschaltet und kannst gerade nicht moderieren.'},403); // 153
  {const rl=await liveRate(env,me,'message_delete',60);if(rl)return rl} // Snapshot 62 (KI8, 1674)
  // Snapshot 62 (KI8, 1675): ehrlich 404, wenn nichts geloescht wurde.
  if(!Number.isSafeInteger(body.message_id)||body.message_id<1)return json({ok:false,error:'Ungültige Nachricht.'},400); // Snapshot 75 (KI8, 2976): true loeschte Nachricht 1
  // Snapshot 84 (KI8, 3874/3877): ban_user/delete_all/mute_user
  // wurden still ignoriert - nur die eine Nachricht wurde gelöscht.
  if(body.ban_user===true||body.delete_all===true||body.mute_user===true||body.kick_user===true)
   return json({ok:false,code:'message_delete_unsupported',error:'Gelöscht wird nur diese eine Nachricht; Bannen, Stummschalten oder alles löschen geht getrennt. Es wurde nichts gelöscht.'},400);
  const delMsg155=await env.DB.prepare('SELECT m.user_id,u.username FROM live_messages m JOIN users u ON u.id=m.user_id WHERE m.room_id=? AND m.id=?').bind(roomId,body.message_id).first().catch(()=>null);
  if(!delMsg155)return json({ok:false,error:'Nachricht nicht gefunden.'},404);
  // 155: Haupt-Admin-Nachricht loescht nur er selbst, Host-
  // Nachricht nur Host/Haupt-Admin (Mod loeschte beide).
  if(isMainAdminName(delMsg155)&&delMsg155.user_id!==me.id)
   return json({ok:false,code:'main_admin_protected',error:'Diese Nachricht kann nicht gelöscht werden.'},403);
  if(delMsg155.user_id===room.host_id&&!isHost&&!isMainAdminName(me))
   return json({ok:false,error:'Host-Nachrichten kann nur der Host löschen.'},403);
  const del=await env.DB.prepare('DELETE FROM live_messages WHERE room_id=? AND id=?').bind(roomId,body.message_id).run();
  if(!del.meta?.changes)return json({ok:false,error:'Nachricht nicht gefunden.'},404);
  return json({ok:true});
 }
 if(request.method==='POST'&&path==='live/report'){
  {const rl=await liveRate(env,me,'report',10);if(rl)return rl}
  // Snapshot 68 (KI8, 2271): erfundene IDs/Objekt-Grund erzeugten
  // Junk-Meldungen ("[object Object]"). Nur echte Teilnehmer/Host.
  // Snapshot 83 (KI8, 3774/3777): block_target/anonymous wie beim
  // normalen Report still ignoriert (Meldung ohne Block).
  if(body.block_target===true||body.block===true||body.anonymous===true)
   return json({ok:false,code:'live_report_unsupported',error:'Eine Meldung blockiert niemanden und ist nicht anonym gegenüber dem Team. Bitte getrennt blockieren. Es wurde keine Meldung gesendet.'},400);
  const uid=body.user_id===undefined?room.host_id:body.user_id;
  if(!Number.isSafeInteger(uid)||uid<1||uid===me.id)
   return json({ok:false,error:'Ungültiger Nutzer.'},400);
  if(uid!==room.host_id&&!(await liveParticipant(env,roomId,uid)))
   return json({ok:false,error:'Diese Person ist nicht in diesem Live.'},404);
  // Snapshot 78 (KI8, 3274): Grund mit falschem Typ wurde still
  // durch 'Live gemeldet' ersetzt statt ehrlich abgelehnt.
  if(body.reason!==undefined&&body.reason!==null&&typeof body.reason!=='string')
   return json({ok:false,error:'Meldegrund bitte als Text.'},400);
  const reason=typeof body.reason==='string'?stripInvisible(body.reason).trim().slice(0,300):'';
  // Snapshot 71 (KI8, 2578): Wiederholung derselben Meldung im
  // selben Live erstellt keine zweite Meldungs-Zeile.
  const insReport=await env.DB.prepare(`INSERT INTO live_reports (room_id,reporter_id,reported_user_id,reason)
    SELECT ?,?,?,? WHERE NOT EXISTS(SELECT 1 FROM live_reports WHERE room_id=? AND reporter_id=? AND reported_user_id=?)`)
    .bind(roomId,me.id,uid,reason||'Live gemeldet',roomId,me.id,uid).run();
  return json({ok:true,duplicate:!insReport.meta?.changes});
 }
 if(request.method==='POST'&&path==='live/block'){
  {const rl=await liveRate(env,me,'block',20);if(rl)return rl}
  // Snapshot 68 (KI8, 2271): Block im Live war nur eine Zeile -
  // Blockierter blieb im Raum, Follow/Match blieben bestehen und
  // erfundene IDs bekamen ok:true. Jetzt wie der normale Block.
  // Snapshot 83 (KI8, 3774/3777): Dauer/mute_only wie beim normalen
  // Block still ignoriert - kompletter Dauer-Block statt 1 Tag/stumm.
  if(['duration','duration_days','duration_hours','expires_at','until','until_at'].some(f=>body[f]!==undefined&&body[f]!==null)
     ||body.mute_only===true||body.mute===true||body.only_mute===true)
   return json({ok:false,code:'live_block_unsupported',error:'Blockieren gilt dauerhaft und trennt komplett; Dauer oder nur Stummschalten gibt es hier nicht. Es wurde niemand blockiert.'},400);
  const uid=body.user_id===undefined?room.host_id:body.user_id;
  if(!Number.isSafeInteger(uid)||uid<1||uid===me.id)
   return json({ok:false,error:'Du kannst dich nicht selbst blockieren.'},400);
  if(uid!==room.host_id&&!(await liveParticipant(env,roomId,uid)))
   return json({ok:false,error:'Diese Person ist nicht in diesem Live.'},404);
  const a=Math.min(me.id,uid),b=Math.max(me.id,uid);
  await ensureVisibilityColumns(env);
  await liveGamePlayerLeft(env,roomId,uid===room.host_id?me.id:uid).catch(()=>{}); // Snapshot 72 (KI2)
  await env.DB.batch([
   env.DB.prepare('INSERT OR IGNORE INTO blocks (blocker_id,blocked_id) VALUES (?,?)').bind(me.id,uid),
   env.DB.prepare('UPDATE matches SET unmatched_at=CURRENT_TIMESTAMP,unmatched_by=? WHERE user_a_id=? AND user_b_id=? AND unmatched_at IS NULL').bind(me.id,a,b),
   env.DB.prepare('DELETE FROM follows WHERE (follower_id=? AND following_id=?) OR (follower_id=? AND following_id=?)').bind(me.id,uid,uid,me.id),
   env.DB.prepare('DELETE FROM follow_requests WHERE (requester_id=? AND target_id=?) OR (requester_id=? AND target_id=?)').bind(me.id,uid,uid,me.id),
   // Blockierter raus aus dem Raum; blockiere ich den Host, gehe ich.
   env.DB.prepare('DELETE FROM live_participants WHERE room_id=? AND user_id=?').bind(roomId,uid===room.host_id?me.id:uid),
   env.DB.prepare('DELETE FROM live_guest_requests WHERE room_id=? AND user_id=?').bind(roomId,uid),
   env.DB.prepare('DELETE FROM live_play_queue WHERE room_id=? AND user_id=?').bind(roomId,uid),
  ]).catch(async()=>{
   // Alt-DB ohne einzelne Tabellen: Block selbst muss stehen.
   await env.DB.prepare('INSERT OR IGNORE INTO blocks (blocker_id,blocked_id) VALUES (?,?)').bind(me.id,uid).run();
  });
  // Snapshot 79 (Koordinator, KI6 3353 nachgezogen): Swipes,
  // Raum-Einladungen und Beitrittsanfragen enden mit dem Block,
  // sonst lebten sie nach Entblocken wieder auf. Best-effort je
  // Tabelle (Alt-DB kann sie nicht haben).
  for(const [sql,binds] of [
   ['DELETE FROM swipes WHERE (from_user_id=? AND to_user_id=?) OR (from_user_id=? AND to_user_id=?)',[me.id,uid,uid,me.id]],
   ['DELETE FROM chat_room_invites WHERE (user_id=? AND invited_by=?) OR (user_id=? AND invited_by=?)',[me.id,uid,uid,me.id]],
   ['DELETE FROM chat_room_join_requests WHERE (user_id=? AND room_id IN (SELECT id FROM chat_rooms WHERE creator_id=?)) OR (user_id=? AND room_id IN (SELECT id FROM chat_rooms WHERE creator_id=?))',[me.id,uid,uid,me.id]],
  ]){try{await env.DB.prepare(sql).bind(...binds).run()}catch(e){}}
  return json({ok:true});
 }
 if(request.method==='POST'&&path==='live/battle/challenge'){
  {const rl=await liveRate(env,me,'battle',30);if(rl)return rl} // Snapshot 62 (KI8, 1674)
  if(!isHost)return json({ok:false,error:'Nur der Host startet ein Battle.'},403);
  // Snapshot 75 (KI8, 2977): opponent/mode strikt - Array-Gegner
  // startete echt, Tippfehler-Modus wurde still 'solo'.
  if(typeof body.opponent_room_id!=='string'||(body.mode!==undefined&&!['solo','team'].includes(body.mode)))
   return json({ok:false,error:'Gegner-Live oder Battle-Modus ungültig.'},400);
  // Snapshot 82 (KI8, 3674/3677): Einsatz/Preis/Dauer wurden still
  // ignoriert - Battle startete ohne Einsatz zur festen Dauer.
  if(['wager','wager_coins','stake','stake_coins','price','price_coins','duration','duration_seconds','duration_minutes','ends_at'].some(f=>body[f]!==undefined&&body[f]!==null&&body[f]!==0))
   return json({ok:false,code:'battle_unsupported',error:'Battles laufen ohne Einsatz und mit fester Dauer. Es wurde kein Battle gestartet und nichts abgebucht.'},400);
  const opp=body.opponent_room_id.slice(0,80);
  const other=await liveRoomRow(env,opp);
  if(!other||other.status!=='live'||opp===roomId)return json({ok:false,error:'Gegner-Live nicht gefunden.'},404);
  const runningBattle=await env.DB.prepare("SELECT id FROM live_battles WHERE (room_id IN (?,?) OR opponent_room_id IN (?,?)) AND (status='pending' OR (status='active' AND ends_at>datetime('now'))) LIMIT 1").bind(roomId,opp,roomId,opp).first();
  if(runningBattle)return json({ok:false,error:'Es läuft schon ein Battle oder eine Anfrage.'},409);
  const r=await env.DB.prepare('INSERT INTO live_battles (room_id,opponent_room_id,mode) VALUES (?,?,?)').bind(roomId,opp,body.mode==='team'?'team':'solo').run();
  return json({ok:true,battle_id:r.meta?.last_row_id});
 }
 if(request.method==='POST'&&path==='live/battle/decide'){
  {const rl=await liveRate(env,me,'battle',30);if(rl)return rl} // Snapshot 62 (KI8, 1674)
  if(!isHost)return json({ok:false,error:'Nur der Host entscheidet.'},403);
  if(!Number.isSafeInteger(body.battle_id)||body.battle_id<1)return json({ok:false,error:'Ungültiges Battle.'},400); // Snapshot 75 (KI8, 2977)
  const b=await env.DB.prepare("SELECT * FROM live_battles WHERE id=? AND opponent_room_id=? AND status='pending'").bind(body.battle_id,roomId).first();
  if(!b)return json({ok:false,error:'Battle-Anfrage nicht gefunden.'},404);
  // Snapshot 68 (KI8, 2272): accept:"false" startete das Battle.
  if(typeof body.accept!=='boolean')return json({ok:false,error:'Bitte Battle annehmen oder ablehnen.'},400);
  // Snapshot 84 (KI8, 3874/3877): Einsatz/Dauer/abweichender Modus
  // bei der Annahme wurden still ignoriert - Battle startete ohne
  // Einsatz zur festen Dauer im angefragten Modus.
  if(['wager','wager_coins','stake','stake_coins','price','price_coins','duration','duration_seconds','duration_minutes','ends_at'].some(f=>body[f]!==undefined&&body[f]!==null&&body[f]!==0)
     ||(body.mode!==undefined&&body.mode!==b.mode))
   return json({ok:false,code:'battle_decide_unsupported',error:'Battles laufen ohne Einsatz, mit fester Dauer und im angefragten Modus. Es wurde nichts gestartet und nichts abgebucht.'},400);
  if(body.accept){const challenger=await liveRoomRow(env,b.room_id);if(!challenger||challenger.status!=='live')return json({ok:false,error:'Das andere Live ist nicht mehr aktiv.'},404)}
  if(body.accept)await env.DB.prepare("UPDATE live_battles SET status='active',ends_at=datetime('now','+5 minutes') WHERE id=?").bind(b.id).run();
  else await env.DB.prepare("UPDATE live_battles SET status='declined' WHERE id=?").bind(b.id).run();
  return json({ok:true});
 }
 if(request.method==='POST'&&path==='live/battle/rematch'){
  {const rl=await liveRate(env,me,'battle',30);if(rl)return rl} // Snapshot 62 (KI8, 1674)
  if(!isHost)return json({ok:false,error:'Nur der Host startet die Revanche.'},403);
  if(!Number.isSafeInteger(body.battle_id)||body.battle_id<1)return json({ok:false,error:'Ungültiges Battle.'},400); // Snapshot 75 (KI8, 2977)
  const prev=await env.DB.prepare('SELECT * FROM live_battles WHERE id=? AND (room_id=? OR opponent_room_id=?)').bind(body.battle_id,roomId,roomId).first();
  if(!prev)return json({ok:false,error:'Battle nicht gefunden.'},404);
  if(prev.status==='pending')return json({ok:false,error:'Diese Battle-Anfrage läuft noch.'},409);
  const prevEnds=prev.ends_at?Date.parse(String(prev.ends_at).replace(' ','T')+'Z'):0;
  if(prev.status==='active'&&prevEnds>Date.now())return json({ok:false,error:'Das Battle läuft noch.'},409);
  // Snapshot 84 (KI8, 3874/3877): Einsatz/Dauer/abweichender Modus
  // bei der Revanche wurden still ignoriert - angefragt wurde der
  // alte Modus ohne Einsatz.
  if(['wager','wager_coins','stake','stake_coins','price','price_coins','duration','duration_seconds','duration_minutes','ends_at'].some(f=>body[f]!==undefined&&body[f]!==null&&body[f]!==0)
     ||(body.mode!==undefined&&body.mode!==prev.mode))
   return json({ok:false,code:'battle_rematch_unsupported',error:'Revanche läuft ohne Einsatz, mit fester Dauer und im bisherigen Modus. Es wurde keine Revanche angefragt und nichts abgebucht.'},400);
  const otherId=prev.room_id===roomId?prev.opponent_room_id:prev.room_id;
  const other=await liveRoomRow(env,otherId);
  if(!other||other.status!=='live')return json({ok:false,error:'Das andere Live ist nicht mehr aktiv.'},404);
  const running=await env.DB.prepare("SELECT id FROM live_battles WHERE ((room_id=? AND opponent_room_id=?) OR (room_id=? AND opponent_room_id=?)) AND (status='pending' OR (status='active' AND ends_at>datetime('now'))) LIMIT 1").bind(roomId,otherId,otherId,roomId).first();
  if(running)return json({ok:false,error:'Es läuft schon ein Battle oder eine Anfrage.'},409);
  const r=await env.DB.prepare('INSERT INTO live_battles (room_id,opponent_room_id,mode) VALUES (?,?,?)').bind(roomId,otherId,prev.mode==='team'?'team':'solo').run();
  await liveAlert(env,otherId,'battle','⚔️ Revanche-Anfrage von '+(me.display_name||me.username)+'!');
  return json({ok:true,battle_id:r.meta?.last_row_id,message:'Revanche angefragt. Der andere Host entscheidet.'});
 }
 if(request.method==='POST'&&path==='live/poll/create'){
  if(!isHost)return json({ok:false,error:'Nur der Host startet eine Umfrage.'},403);
  {const rl=await liveRate(env,me,'poll_create',10);if(rl)return rl} // Snapshot 62 (KI8, 1674)
  // Snapshot 80 (KI8, 3474/3477): Preis/Dauer/anonym/Mehrfachwahl
  // still ignoriert - Umfrage lief kostenlos und ohne Zeitlimit.
  if(['price','price_coins','amount','coins','duration','duration_seconds','closes_at'].some(f=>body[f]!==undefined&&body[f]!==0&&body[f]!==null)
     ||body.anonymous===true||body.multiple_choice===true||body.multi_choice===true)
   return json({ok:false,code:'poll_unsupported',error:'Umfragen sind kostenlos, ohne Zeitlimit und mit einer Antwort. Es wurde keine Umfrage gestartet.'},400);
  const q=typeof body.question==='string'?stripInvisible(body.question).trim():'',opts=(Array.isArray(body.options)&&body.options.length>=2&&body.options.length<=4&&body.options.every(x=>typeof x==='string'&&stripInvisible(x).trim()))?body.options.map(x=>stripInvisible(x).trim()):[]; // Snapshot 69 (2380): Nicht-Text/>4 Optionen wurden still verworfen
  if([...q].length>120||opts.some(o=>[...o].length>40)||new Set(opts.map(o=>o.toLowerCase())).size!==opts.length)return json({ok:false,error:'Frage höchstens 120, Antworten höchstens 40 Zeichen und alle verschieden.'},400);
  if(!q||opts.length<2)return json({ok:false,error:'Frage und mindestens 2 Antworten nötig.'},400);
  const modErr=await moderateLiveFields(env,me,[q,...opts],'live-gift','Die Umfrage wurde nicht gestartet.');if(modErr)return modErr;
  // Snapshot 71 (KI8, 2576): identische offene Umfrage wiederholt
  // gestartet schloss sie und loeschte faktisch die Stimmen.
  const dupPoll=await env.DB.prepare("SELECT id FROM live_polls WHERE room_id=? AND question=? AND options=? AND status='open' AND COALESCE(kind,'poll')='poll'").bind(roomId,q,JSON.stringify(opts)).first().catch(()=>null);
  if(dupPoll)return json({ok:true,duplicate:true,poll_id:dupPoll.id});
  await env.DB.prepare("UPDATE live_polls SET status='closed' WHERE room_id=? AND status='open'").bind(roomId).run();
  const r=await env.DB.prepare('INSERT INTO live_polls (room_id,question,options) VALUES (?,?,?)').bind(roomId,q,JSON.stringify(opts)).run();
  return json({ok:true,duplicate:false,poll_id:r.meta?.last_row_id});
 }
 if(request.method==='POST'&&path==='live/poll/vote'){
  {const rl=await liveRate(env,me,'poll_vote',60);if(rl)return rl}
  if(!Number.isSafeInteger(body.poll_id)||body.poll_id<1)
   return json({ok:false,error:'Umfrage ist geschlossen.'},404);
  const poll=await env.DB.prepare("SELECT * FROM live_polls WHERE id=? AND room_id=? AND status='open'").bind(body.poll_id,roomId).first();
  if(!poll)return json({ok:false,error:'Umfrage ist geschlossen.'},404);
  if(poll.kind==='gift')return json({ok:false,error:'Abstimmen geht hier nur mit einem Geschenk.'},409); // Snapshot 72 (KI2)
  let pollOpts=[];try{const parsed=JSON.parse(poll.options);pollOpts=Array.isArray(parsed)?parsed:[]}catch(e){}
  // Snapshot 82 (KI8, 3674/3677): weight/quantity/Preis/anonymous/
  // choices (Mehrfachwahl) wurden still ignoriert - gezaehlt wurde
  // 1 offene Stimme, obwohl z. B. 10 bezahlte Stimmen gemeint waren.
  if(['weight','quantity','count','amount'].some(f=>body[f]!==undefined&&body[f]!==1)
     ||['price','price_coins','coins'].some(f=>body[f]!==undefined&&body[f]!==null&&body[f]!==0)
     ||body.anonymous===true||body.choices!==undefined)
   return json({ok:false,code:'poll_vote_unsupported',error:'Abstimmen geht mit genau einer offenen Stimme pro Person, ohne Bezahlung. Es wurde keine Stimme gezählt.'},400);
  const choice=body.choice;
  if(!Number.isSafeInteger(choice)||choice<0||choice>=Math.max(1,pollOpts.length))
   return json({ok:false,error:'Bitte eine gültige Antwort wählen.'},400);
  await env.DB.prepare('INSERT INTO live_poll_votes (poll_id,user_id,choice) VALUES (?,?,?) ON CONFLICT(poll_id,user_id) DO UPDATE SET choice=excluded.choice').bind(poll.id,me.id,choice).run();
  return json({ok:true,poll_id:poll.id,choice});
 }
 if(request.method==='POST'&&path==='live/question'){
  // Snapshot 81 (KI8, 3574/3577): price_coins & Co. wurden still
  // ignoriert und die Frage kostenlos/oeffentlich gestellt.
  if(['price_coins','price','pinned','anonymous','scheduled_at','recipient_id'].some(f=>body[f]!==undefined&&body[f]!==null&&body[f]!==false))
   return json({ok:false,code:'question_unsupported',error:'Live-Fragen sind kostenlos und öffentlich; Bezahlen, Anpinnen oder Planen gibt es nicht. Die Frage wurde nicht gesendet.'},400);
  const text=typeof body.body==='string'?stripInvisible(body.body).trim():'';if(!text||[...text].length>300)return json({ok:false,error:'Frage bitte 1 bis 300 Zeichen.'},400);
  // 148: Dedupe vor Rate; Mute/Wortfilter auch fuer Fragen.
  const dupQ=await env.DB.prepare("SELECT id FROM live_questions WHERE room_id=? AND user_id=? AND body=? AND status='open'").bind(roomId,me.id,text).first().catch(()=>null);
  if(dupQ)return json({ok:true,duplicate:true,id:dupQ.id});
  if(await liveMutedFor153(env,room,me))return json({ok:false,code:'live_muted',error:'Du bist in diesem Live stummgeschaltet.'},403); // 153 vor Rate
  if(await liveKeywordBlocked148(env,room,me,text))return json({ok:false,code:'live_keyword',error:'Diese Frage wurde durch einen Stichwort-Filter gestoppt.'},403);
  {const rl=await liveRate(env,me,'question',20);if(rl)return rl}
  const modErr=await moderateLiveText(env,me,text,'live-gift','Die Frage wurde nicht gesendet.');if(modErr)return modErr;
  const r=await env.DB.prepare('INSERT INTO live_questions (room_id,user_id,body) VALUES (?,?,?)').bind(roomId,me.id,text).run();
  return json({ok:true,duplicate:false,id:r.meta?.last_row_id});
 }
 if(request.method==='POST'&&path==='live/question/answer'){
  if(!canMod)return json({ok:false,error:'Nur Host oder Moderator.'},403);
  // Snapshot 84 (KI8, 3874/3877): private/anonymous/pinned/
  // Empfaenger wurden still ignoriert - Antwort war oeffentlich.
  if(body.private===true||body.anonymous===true||body.pinned===true
     ||['recipient_id','recipient_user_id'].some(f=>body[f]!==undefined&&body[f]!==null))
   return json({ok:false,code:'question_answer_unsupported',error:'Antworten sind öffentlich; privat, anonym, angepinnt oder nur an eine Person gibt es nicht. Die Antwort wurde nicht gespeichert.'},400);
  // Snapshot 62 (KI8, 1675): leere Antwort ehrlich 400, erfundene
  // Frage ehrlich 404 statt ok:true ohne Treffer.
  const answer=typeof body.answer==='string'?stripInvisible(body.answer).trim():'';
  if(!answer||[...answer].length>300)return json({ok:false,error:'Antwort bitte 1 bis 300 Zeichen.'},400);
  // 149: Gemuteter Moderator umging Mute/Wortfilter per Antwort.
  if(await liveMutedFor153(env,room,me))return json({ok:false,code:'live_muted',error:'Du bist in diesem Live stummgeschaltet. Die Antwort wurde nicht gespeichert.'},403);
  if(await liveKeywordBlocked148(env,room,me,answer))return json({ok:false,code:'live_keyword',error:'Diese Antwort wurde durch einen Stichwort-Filter gestoppt.'},403);
  {const rl=await liveRate(env,me,'question_answer',30);if(rl)return rl} // 153 Mute/Wort vor Rate
  {const modErr=await moderateLiveText(env,me,answer,'chat','Die Antwort wurde nicht gespeichert.');if(modErr)return modErr}
  // Snapshot 71 (KI8, 2577): gleiche Antwort wiederholt = duplicate,
  // andere Antwort ueberschreibt die gegebene nicht mehr still.
  if(!Number.isSafeInteger(body.question_id)||body.question_id<1)return json({ok:false,error:'Ungültige Frage.'},400); // Snapshot 75 (KI8, 2978)
  const existingQ=await env.DB.prepare('SELECT answer,status FROM live_questions WHERE room_id=? AND id=?').bind(roomId,body.question_id).first().catch(()=>null);
  if(!existingQ)return json({ok:false,error:'Frage nicht gefunden.'},404);
  if(existingQ.status==='answered'||existingQ.answer){
   if(existingQ.answer===answer)return json({ok:true,duplicate:true});
   return json({ok:false,code:'already_answered',error:'Diese Frage ist schon beantwortet.'},409);
  }
  const upd=await env.DB.prepare("UPDATE live_questions SET answer=?,status='answered' WHERE room_id=? AND id=? AND status='open'").bind(answer,roomId,body.question_id).run();
  if(!upd.meta?.changes)return json({ok:false,error:'Frage nicht gefunden.'},404);
  return json({ok:true,duplicate:false});
 }

 // Live-Spiele: Host startet, Gäste treten bei/eingeladen, Server würfelt und prüft.
 if(request.method==='POST'&&path.startsWith('live/game/')){
  const action=path.slice('live/game/'.length);
  // 155: Gemuteter spielt nicht weiter (Quiz-Antwort war
  // ungefilterte Textflaeche), Verlassen bleibt immer moeglich.
  if(action!=='leave'&&await liveMutedFor153(env,room,me))
   return json({ok:false,code:'live_muted',error:'Du bist in diesem Live stummgeschaltet.'},403);
  const gameText155=['text','answer','antwort'].map(f=>body[f]).filter(x=>typeof x==='string'&&x.trim());
  if(gameText155.length&&await liveKeywordBlocked148(env,room,me,gameText155))
   return json({ok:false,code:'live_keyword',error:'Dieser Text wurde durch einen Stichwort-Filter gestoppt.'},403);
  {const rl=await liveRate(env,me,'game',300);if(rl)return rl}
  if(action==='start'){
   if(!isHost)return json({ok:false,error:'Nur der Host startet ein Spiel.'},403);
   const type=canonicalLiveGameType(body.type);if(!type)return json({ok:false,code:'game_rebuilding',error:liveGamesError()},410);
   const st={type,title:LIVE_GAMES[type].title,players:[liveGamePlayer(me,0)],invited:[],scores:{},winner_seat:null,message:'Warte auf Mitspieler – Einladen oder Beitreten'};
   const r=await env.DB.prepare(`INSERT INTO live_games (room_id,host_id,type,status,state)
     SELECT ?,?,?,'lobby',? WHERE NOT EXISTS(SELECT 1 FROM live_games WHERE room_id=? AND status IN ('lobby','active'))`)
     .bind(roomId,me.id,type,JSON.stringify(st),roomId).run();
   if(!r.meta?.changes)return json({ok:false,error:'Ein Spiel läuft schon. Erst beenden/schließen, dann ein neues wählen.'},409);
   await env.DB.prepare("INSERT INTO live_messages (room_id,user_id,kind,body) VALUES (?,?,'chat',?)").bind(roomId,me.id,'🎲 Spiel gestartet: '+st.title+' – tritt bei!').run();
   const row=await env.DB.prepare('SELECT * FROM live_games WHERE id=?').bind(r.meta?.last_row_id).first();
   return json({ok:true,game:liveGameView(row,me.id)});
  }
  let row=await liveCurrentGame(env,roomId);row=await liveGameTick(env,row);
  if(!row)return json({ok:false,error:'Gerade läuft kein Spiel.'},404);
  // Bei gleichzeitigen Aktionen (z. B. Herz-Tippen) kurz erneut versuchen.
  for(let attempt=0;attempt<4;attempt++){
   row=attempt?await liveCurrentGame(env,roomId):row;if(!row)break;
   const st=liveGameState(row),meta=LIVE_GAMES[canonicalLiveGameType(st.type)||''];
   // Alt-Spiel (geloescht): kein Fake-Erfolg, nur Host-Ende/Verlassen.
   if(!meta&&action!=='end'&&action!=='leave')return json({ok:false,code:'game_rebuilding',error:liveGamesError()},410);
   const playerIdx=st.players.findIndex(p=>p.user_id===me.id),isPlayer=playerIdx>=0;
   let status=row.status,awards=[];
   const fail=(msg,code=400)=>({error:json({ok:false,error:msg},code)});
   let result=null;
   if(action==='join'){
    const myPart=await liveParticipant(env,roomId,me.id);
    if(!isHost&&myPart?.role!=='guest')result=fail('Nur Host und Gäste im Live spielen mit. Werde erst Gast.',403);
    else if(isPlayer&&st.players[playerIdx]?.left&&row.status==='active')result=fail('Du hast dieses Spiel verlassen – beim nächsten Spiel bist du wieder dabei.',409); // 121: kein Fake-already fuer toten Sitz
    else if(isPlayer)result={ok:true,already:true};
    else if(row.status==='active'&&LIVE_GAME_ALLOWLIST.includes(st.type))result=fail('Spiel läuft schon – beim nächsten Spiel bist du dabei.',409);
    else if(st.players.length>=meta.max)result=fail('Alle Spielplätze sind belegt.',409);
    else{st.players.push(liveGamePlayer(me,st.players.length));st.invited=(st.invited||[]).filter(x=>x!==me.id);st.message=(me.display_name||me.username)+' ist im Spiel';result={ok:true}}
   }else if(action==='invite'){
    if(!isHost)result=fail('Nur der Host lädt ein.',403);
    else if(!Number.isSafeInteger(body.user_id)||body.user_id<1)result=fail('Ungültiger Nutzer.',400); // Snapshot 75 (KI8, 2978)
    else{const uid=body.user_id;const target=await liveParticipant(env,roomId,uid);
     if(!target||uid===me.id||target.role!=='guest')result=fail('Nur Gäste im Live können ins Spiel eingeladen werden.',404);
     else if(st.players.some(p=>p.user_id===uid))result={ok:true,already:true};
     else if(row.status!=='lobby')result=fail('Spiel läuft schon – Einladung geht nur vorher.',409); // Snapshot 72 (KI2)
     else if(st.players.length+(st.invited||[]).filter(x=>x!==uid).length>=meta.max)result=fail('Alle Spielplätze sind belegt.',409);
     else{st.invited=[...new Set([...(st.invited||[]),uid])];st.message='Einladung gesendet';
      await env.DB.prepare("INSERT INTO live_messages (room_id,user_id,kind,body) VALUES (?,?,'chat',?)").bind(roomId,me.id,'🎲 Einladung zum Spiel '+st.title).run();result={ok:true}}}
   }else if(action==='begin'){
    if(!isHost)result=fail('Nur der Host startet die Runde.',403);
    else if(row.status!=='lobby')result=fail('Spiel läuft schon.',409);
    else{
     const parts=await env.DB.prepare("SELECT user_id,role FROM live_participants WHERE room_id=? AND julianday(last_seen_at)>julianday('now','-45 seconds') AND julianday(last_seen_at)<=julianday('now','+60 seconds')").bind(roomId).all();
     const present=new Set((parts.results||[]).filter(x=>x.role==='host'||x.role==='guest').map(x=>x.user_id));
     st.players=st.players.filter(p=>p.user_id===me.id||present.has(p.user_id));
     if(st.players.length<meta.min){
      await liveSaveGame(env,row,st,'lobby');
      result=fail('Noch zu wenige Mitspieler: mindestens '+meta.min+'.',409);
     }else{liveGameInit(st);status='active';result={ok:true}}
    }
   }else if(action==='close'){
    if(!isHost)result=fail('Nur der Host schließt das Spiel.',403);
    else{st.closed=true;status='ended';result={ok:true,closed:true}}
   }else if(action==='rematch'){
    if(!isHost)result=fail('Nur der Host startet die Revanche.',403);
    else if(row.status!=='ended')result=fail('Revanche geht erst nach Spielende.',409);
    else{
     const parts=await env.DB.prepare("SELECT user_id,role FROM live_participants WHERE room_id=? AND julianday(last_seen_at)>julianday('now','-45 seconds') AND julianday(last_seen_at)<=julianday('now','+60 seconds')").bind(roomId).all();
     const present=new Set((parts.results||[]).filter(x=>x.role==='host'||x.role==='guest').map(x=>x.user_id));
     const keep=st.players.filter(p=>!p.left&&(p.user_id===me.id||present.has(p.user_id)));
     st.players=keep.length?keep:[liveGamePlayer(me,0)];st.scores={};st.winner_seat=null;st.draw=false;st.game_over=false;st.closed=false;st.invited=[];st.message='Revanche – Warte auf Mitspieler';status='lobby';result={ok:true,rematch:true}
    }
   }else if(action==='end'){
    if(!isHost)result=fail('Nur der Host beendet das Spiel.',403);
    else if(row.status==='active'){result=gamePlay(st,String(me.id),true,'finish',{},awards);if(result?.status)status=result.status;if(result?.error)result={error:json({ok:false,error:result.error.error,code:result.error.code},result.error.status)}}
    else{status='ended';st.game_over=true;st.phase='ended';st.message='Spiel beendet';result={ok:true}}
   }else if(action==='leave'){
    if(!isPlayer)result={ok:true};
    else if(row.status==='lobby'){st.players.splice(playerIdx,1);result={ok:true}}
    else{status=liveGameCleanLeave(st,playerIdx);
     if(status==='active'&&(st.type==='quiz'||st.type==='ludo')){const r=gamePlay(st,String(row.host_id),true,'tick',{},awards);if(!r?.error&&r?.status)status=r.status}
     result={ok:true}}
   }else if(row.status!=='active'){
    result=fail('Spiel ist noch nicht gestartet.',409);
   }else if(!isPlayer&&action!=='finish'){
    result=fail('Tritt erst dem Spiel bei.',403);
   }else if(!isHost&&action!=='finish'&&(await liveParticipant(env,roomId,me.id))?.role!=='guest'){
    result=fail('Nur Host und Gäste im Live spielen mit. Werde erst Gast.',403); // Snapshot 72 (KI2): Zuschauer spielt nicht weiter
   }else{
    // Alle Spielzuege (inkl. finish/Ludo/Wuerfel/RPS/...) laufen ueber
    // die gemeinsame Engine (game-engine.js), wie in den Spiele-Raeumen.
    result=gamePlay(st,playerIdx>=0?st.players[playerIdx].seat:String(me.id),isHost,action,body,awards);
    if(result?.status)status=result.status;
    if(result?.error)result={error:json({ok:false,error:result.error.error,code:result.error.code},result.error.status)};
   }
   if(result?.error)return result.error;
   if(await liveSaveGame(env,row,st,status)){
    for(const [seat,pts,win] of awards){const uid=Number(seat);if(uid>0)await liveAwardGame(env,roomId,uid,pts,win)}
    const fresh=await env.DB.prepare('SELECT * FROM live_games WHERE id=?').bind(row.id).first();
    return json({...result,game:liveGameView(fresh,me.id)});
   }
  }
  return json({ok:false,error:'Spielstand hat sich geändert – bitte nochmal tippen.'},409);
 }

 if(request.method==='POST'&&path==='live/extra'){
  {const rl=await liveRate(env,me,'extra',120);if(rl)return rl}
  if(typeof body.action!=='string')return json({ok:false,error:'Ungültige Live-Funktion.'},400); // Snapshot 75 (KI8, 2979): strikt
  const action=body.action;const st=await liveExtras(env,roomId);const now=Date.now();
  // Snapshot 85 (KI8, 3974/3977): Preis/Dauer/Anzahl bei Speed,
  // Verlaengern und Team wurden still ignoriert (Speed fest 30 s,
  // Verlaengern fest +30 s, Team kostenlos).
  if(['speed','extend','team'].includes(action)
     &&(['price','price_coins','amount','coins'].some(f=>body[f]!==undefined&&body[f]!==null&&body[f]!==0)
        ||(body.quantity!==undefined&&body.quantity!==1)||(body.count!==undefined&&body.count!==1)
        ||['duration','duration_seconds','duration_minutes','expires_at'].some(f=>body[f]!==undefined&&body[f]!==null)
        ||(action==='extend'&&body.seconds!==undefined&&body.seconds!==30)
        ||(action==='team'&&body.anonymous===true)))
   return json({ok:false,code:'extra_unsupported',error:'Speed läuft fest 30 Sekunden, Verlängern sind fest +30 Sekunden, Team ist kostenlos und offen. Es wurde nichts geändert und nichts abgebucht.'},400);
  const battle=await env.DB.prepare("SELECT * FROM live_battles WHERE (room_id=? OR opponent_room_id=?) AND status='active' ORDER BY id DESC LIMIT 1").bind(roomId,roomId).first().catch(()=>null);
  if(action==='speed'){if(!isHost)return json({ok:false,error:'Nur der Host startet die Speed-Challenge.'},403);if(!battle)return json({ok:false,error:'Speed-Challenge geht nur im aktiven Battle.'},409);if(body.phase!==undefined&&![2,3].includes(body.phase))return json({ok:false,error:'Speed-Phase bitte x2 oder x3 wählen.'},400);st.speed_phase=body.phase===3?3:2;/*Snapshot70-2474*/st.speed_until=new Date(now+30000).toISOString();await saveLiveExtras(env,roomId,st);await liveAlert(env,roomId,'speed','⚡ Speed-Challenge x'+st.speed_phase+' für 30 Sekunden!');return json({ok:true,multiplier:liveMultiplier(st)})}
  if(action==='boost'||action==='fog'||action==='hammer'||action==='time'){
   const price=action==='hammer'?5:10;
   if(action==='time'&&!battle)return json({ok:false,error:'Zeitmacher geht nur im aktiven Battle.'},409);
   await ensureShopTables(env);await loadWallet(env,me.id,me);
    // Snapshot 26: Idempotenz-Key optional (Frontend darf ihn senden).
   // Ohne Key erzeugt der Server einen einmaligen Claim; mit Key ist
   // ein Retry ein Duplikat (keine zweite Abbuchung/Wirkung), gleicher
   // Key mit anderer Aktion/Raum ist ein Konflikt.
   // Snapshot 78 (KI8, 3274/3278): Key mit falschem Typ (12345678)
   // wurde still durch einen Server-Key ersetzt - der Client hielt
   // den Retry fuer idempotent, gebucht wurde erneut. Explizites
   // amount wird ebenso nicht still ignoriert.
   if(body.amount!==undefined)return json({ok:false,code:'extra_amount_invalid',error:'Der Preis steht fest. Es wurde nichts abgebucht.'},400);
   // Snapshot 81 (KI8, 3574/3577): quantity:5/duration_seconds:600
   // wurden still ignoriert und 1x zur Standarddauer gebucht.
   if((body.quantity!==undefined&&body.quantity!==1)||(body.count!==undefined&&body.count!==1)
      ||['duration_seconds','duration_minutes','duration','expires_at'].some(f=>body[f]!==undefined&&body[f]!==null))
    return json({ok:false,code:'extra_quantity_invalid',error:'Live-Funktionen werden einzeln zur festen Dauer gebucht. Es wurde nichts abgebucht.'},400);
   // Snapshot 82 (KI8, 3674/3677): Empfaenger-Felder wurden still
   // ignoriert und die Funktion fuer einen selbst gebucht.
   if(['recipient_id','recipient_user_id','gift_to_user_id','to_user_id','target_user_id'].some(f=>body[f]!==undefined&&body[f]!==me.id))
    return json({ok:false,code:'extra_recipient_invalid',error:'Live-Funktionen gelten für dich selbst in diesem Live. Es wurde nichts abgebucht.'},400);
   if(body.idempotency_key!==undefined&&typeof body.idempotency_key!=='string')return json({ok:false,code:'idempotency_key_invalid',error:'Aktion konnte nicht sicher gestartet werden. Bitte erneut versuchen.'},400);
   const clientKey=typeof body.idempotency_key==='string'?body.idempotency_key.trim():'';
   if(clientKey&&!/^[A-Za-z0-9_-]{8,100}$/.test(clientKey))return json({ok:false,code:'idempotency_key_invalid',error:'Aktion konnte nicht sicher gestartet werden. Bitte erneut versuchen.'},400);
   const idem=clientKey||('srv-'+randomToken().slice(0,32));
   const claimToken=randomToken();
   const existingCharge=await env.DB.prepare('SELECT room_id,action,coins,applied FROM live_extra_charges WHERE user_id=? AND idempotency_key=?').bind(me.id,idem).first().catch(()=>null);
   if(existingCharge){
    if(existingCharge.room_id!==roomId||existingCharge.action!==action)
     return json({ok:false,code:'idempotency_conflict',error:'Dieser Idempotency-Key wurde schon für eine andere Aktion benutzt.'},409);
    if(existingCharge.applied===1)
     return json({ok:true,duplicate:true,price:existingCharge.coins,multiplier:liveMultiplier(st),wallet:await loadWallet(env,me.id,me)});
    return json({ok:false,code:'charge_incomplete',error:'Diese Aktion wurde nicht abgeschlossen. Es wird nichts erneut abgebucht.'},409);
   }
   // Laufender Effekt wird nicht erneut verkauft: Wiederkauf wuerde
   // die Restzeit nicht verlaengern (Ende = jetzt+30s/5s), also waere
   // eine zweite Abbuchung reiner Verlust (Doppel-Tipp/Retry).
   const untilField=action==='boost'?'boost_until':action==='fog'?'fog_until':action==='hammer'?'hammer_until':null;
   if(untilField&&Date.parse(st[untilField]||'')>now)
    return json({ok:true,already_active:true,price:0,multiplier:liveMultiplier(st),wallet:await loadWallet(env,me.id,me)});
   // Snapshot 71 (KI8, 2579): 'time' ist das einzige wiederholbar
   // bezahlte Extra ohne already_active-Schutz - ohne Client-Key
   // buchte Zurueck/Reload/Doppel-Tipp sofort ein zweites Mal ab
   // und verlaengerte doppelt. Kurzes Dedupe-Fenster ohne Key;
   // mit echtem Idempotency-Key gilt exakt der Key (oben), ein
   // neuer Kauf mit neuem Key bleibt sofort moeglich.
   if(action==='time'&&!clientKey){
    const recent=await env.DB.prepare("SELECT id FROM live_extra_charges WHERE user_id=? AND room_id=? AND action='time' AND applied=1 AND created_at>datetime('now','-5 seconds') ORDER BY id DESC LIMIT 1").bind(me.id,roomId).first().catch(()=>null);
    if(recent)return json({ok:true,duplicate:true,price:0,multiplier:liveMultiplier(st),wallet:await loadWallet(env,me.id,me),message:'Zeitmacher wurde gerade schon gebucht – keine zweite Abbuchung.'});
   }
   if(action==='time'){
    // Atomar ueber Claim: Claim entsteht nur bei Guthaben (inkl.
    // 99: kein Mindestguthaben) und aktivem Battle; Abbuchung und
    // Battle-Verlaengerung laufen nur mit diesem Claim (applied=2).
    // Vorher verlaengerte das Battle auch bei 402 kostenlos, weil die
    // zweite Anweisung nur die Existenz der Wallet-Zeile pruefte.
    const batch=await env.DB.batch([
     env.DB.prepare(`INSERT OR IGNORE INTO live_extra_charges (user_id,room_id,action,coins,idempotency_key,claim_token,applied)
       SELECT ?,?,?,?,?,?,0 WHERE EXISTS(SELECT 1 FROM wallets WHERE user_id=? AND coins>=?)
         AND EXISTS(SELECT 1 FROM live_battles WHERE id=? AND status='active')`)
       .bind(me.id,roomId,action,price,idem,claimToken,me.id,price,battle.id),
     env.DB.prepare('UPDATE live_extra_charges SET applied=2 WHERE user_id=? AND idempotency_key=? AND claim_token=? AND applied=0').bind(me.id,idem,claimToken),
     env.DB.prepare(`UPDATE wallets SET coins=coins-?,updated_at=CURRENT_TIMESTAMP WHERE user_id=? AND coins>=? /*153/12133 bis 0*/
       AND EXISTS(SELECT 1 FROM live_extra_charges WHERE user_id=? AND idempotency_key=? AND claim_token=? AND applied=2)`)
       .bind(price,me.id,price,me.id,idem,claimToken),
     env.DB.prepare(`UPDATE live_battles SET ends_at=datetime(COALESCE(ends_at,datetime('now')),'+10 seconds') WHERE id=? AND status='active'
       AND EXISTS(SELECT 1 FROM live_extra_charges WHERE user_id=? AND idempotency_key=? AND claim_token=? AND applied=2)`)
       .bind(battle.id,me.id,idem,claimToken),
     env.DB.prepare('UPDATE live_extra_charges SET applied=1 WHERE user_id=? AND idempotency_key=? AND claim_token=? AND applied=2').bind(me.id,idem,claimToken)
    ]);
    if(!batch[1].meta?.changes){
     const again=await env.DB.prepare('SELECT room_id,action,applied FROM live_extra_charges WHERE user_id=? AND idempotency_key=?').bind(me.id,idem).first().catch(()=>null);
     if(again&&again.applied===1&&again.room_id===roomId&&again.action===action)
      return json({ok:true,duplicate:true,price,multiplier:liveMultiplier(st),wallet:await loadWallet(env,me.id,me)});
     return json({ok:false,code:'insufficient_coins',error:'Nicht genug Coins. Es wurde nichts abgebucht und nichts verlängert.',wallet:await loadWallet(env,me.id,me)},402);
    }
    await liveAlert(env,roomId,'time','⏰ Zeitmacher: +10 Sekunden Battle!');
    return json({ok:true,price,multiplier:liveMultiplier(st),wallet:await loadWallet(env,me.id,me)});
   }
   const oldRaw=await liveExtrasRaw(env,roomId);let cur={};try{cur=JSON.parse(oldRaw)}catch(e){}
   if(action==='boost')cur.boost_until=new Date(now+30000).toISOString();
   if(action==='fog')cur.fog_until=new Date(now+30000).toISOString();
   if(action==='hammer')cur.hammer_until=new Date(now+5000).toISOString();
   const newRaw=JSON.stringify(cur);
   // Atomar: Claim nur bei Guthaben UND unveraendertem State, State-
   // Wechsel und Abbuchung nur mit Claim. Kein Effekt ohne Abbuchung,
   // keine Abbuchung ohne Effekt, kein Doppelkauf bei Retry/Race.
   const batch=await env.DB.batch([
    env.DB.prepare("INSERT OR IGNORE INTO live_room_extras (room_id,state) VALUES (?,'{}')").bind(roomId),
    env.DB.prepare(`INSERT OR IGNORE INTO live_extra_charges (user_id,room_id,action,coins,idempotency_key,claim_token,applied)
      SELECT ?,?,?,?,?,?,0 WHERE EXISTS(SELECT 1 FROM wallets WHERE user_id=? AND coins>=?)
        AND EXISTS(SELECT 1 FROM live_room_extras WHERE room_id=? AND state=?)`)
      .bind(me.id,roomId,action,price,idem,claimToken,me.id,price,roomId,oldRaw),
    env.DB.prepare('UPDATE live_extra_charges SET applied=2 WHERE user_id=? AND idempotency_key=? AND claim_token=? AND applied=0').bind(me.id,idem,claimToken),
    env.DB.prepare(`UPDATE live_room_extras SET state=?,updated_at=CURRENT_TIMESTAMP WHERE room_id=? AND state=?
      AND EXISTS(SELECT 1 FROM live_extra_charges WHERE user_id=? AND idempotency_key=? AND claim_token=? AND applied=2)`)
      .bind(newRaw,roomId,oldRaw,me.id,idem,claimToken),
    env.DB.prepare(`UPDATE wallets SET coins=coins-?,updated_at=CURRENT_TIMESTAMP WHERE user_id=? AND coins>=? /*153/12134 bis 0*/
      AND EXISTS(SELECT 1 FROM live_extra_charges WHERE user_id=? AND idempotency_key=? AND claim_token=? AND applied=2)`)
      .bind(price,me.id,price,me.id,idem,claimToken),
    env.DB.prepare('UPDATE live_extra_charges SET applied=1 WHERE user_id=? AND idempotency_key=? AND claim_token=? AND applied=2').bind(me.id,idem,claimToken)
   ]);
   if(!batch[2].meta?.changes){
    const again=await env.DB.prepare('SELECT room_id,action,applied FROM live_extra_charges WHERE user_id=? AND idempotency_key=?').bind(me.id,idem).first().catch(()=>null);
    if(again&&again.applied===1&&again.room_id===roomId&&again.action===action)
     return json({ok:true,duplicate:true,price,multiplier:liveMultiplier(cur),wallet:await loadWallet(env,me.id,me)});
    const wallet=await loadWallet(env,me.id,me);
    if(Number(wallet.coins||0)<price)
     return json({ok:false,code:'insufficient_coins',error:'Nicht genug Coins. Es wurde nichts abgebucht.',wallet},402);
    return json({ok:false,code:'state_changed',error:'Live-Stand hat sich geändert – bitte nochmal tippen. Es wurde nichts abgebucht.',wallet},409);
   }
   if(action==='boost')await liveAlert(env,roomId,'boost','🧤 Boost-Handschuh: Punkte x2 für 30 Sekunden!');
   if(action==='fog')await liveAlert(env,roomId,'fog','🌫️ Nebel: Battle-Punkte sind 30 Sekunden versteckt!');
   if(action==='hammer')await liveAlert(env,roomId,'hammer','🔨 Hammer-Effekt!');
   return json({ok:true,price,multiplier:liveMultiplier(cur),wallet:await loadWallet(env,me.id,me)});
  }
  if(action==='extend'){if(!isHost)return json({ok:false,error:'Nur der Host verlängert.'},403);if(!battle)return json({ok:false,error:'Kein aktives Battle.'},409);
   // Snapshot 68 (KI8, 2280): Verlaengern war endlos (120/Min.).
   const endsMs=battle.ends_at?Date.parse(String(battle.ends_at).replace(' ','T')+'Z'):0;
   if(endsMs&&endsMs>now+10*60000)return json({ok:false,error:'Das Battle ist schon maximal verlängert.'},409);await env.DB.prepare("UPDATE live_battles SET ends_at=datetime(COALESCE(ends_at,datetime('now')),'+30 seconds') WHERE id=?").bind(battle.id).run();await liveAlert(env,roomId,'time','⏳ Countdown um 30 Sekunden verlängert!');return json({ok:true})}
  if(action==='team'){if(!['A','B'].includes(body.team))return json({ok:false,error:'Bitte Team A oder B wählen.'},400);const team=body.team;/*Snapshot70-2474*/await env.DB.prepare('INSERT INTO live_team_members (room_id,user_id,team) VALUES (?,?,?) ON CONFLICT(room_id,user_id) DO UPDATE SET team=excluded.team').bind(roomId,me.id,team).run();return json({ok:true,team})}
  if(action==='guess_start'||action==='guess'){return json({ok:false,error:'Ratespiel entfernt – Spiele sind Mensch ärgere dich nicht, Vier gewinnt, Tic-Tac-Toe, Kniffel, Mau-Mau, Domino, Memory und Quiz.'},410)}
    if(action==='treasure_create'||action==='treasure_refund'){
   if(!isHost)return json({ok:false,error:'Nur der Host erstellt eine Schatztruhe.'},403);
   // Snapshot 80 (KI8, 3474/3477): quantity:5 erstellte still
   // 1 Truhe, currency:'diamonds' buchte still Coins.
   if(action==='treasure_create'&&(['quantity','qty','count'].some(f=>body[f]!==undefined&&body[f]!==1)
      ||(body.currency!==undefined&&body.currency!=='coins')))
    return json({ok:false,code:'treasure_unsupported',error:'Genau eine Schatztruhe in Coins. Es wurde nichts gebucht.'},400);
   await ensureShopTables(env);await loadWallet(env,me.id,me);
   const oldRaw=await liveExtrasRaw(env,roomId);let cur={};try{cur=JSON.parse(oldRaw)}catch(e){}
    // Snapshot 26: Nicht abgeholte Coins bleiben nicht ewig gesperrt.
   // 30 Minuten nach dem Oeffnen darf der Host den Rest zurueckholen
   // (treasure_refund) oder eine neue Truhe erstellen; der Rest wird
   // dann atomar mit verrechnet (Netto-Abbuchung bis 0).
   const oldTreasure=cur.treasure&&Number(cur.treasure.remaining)>0?cur.treasure:null;
   const refundable=oldTreasure&&Date.parse(oldTreasure.opens_at||'')<now-30*60000
     ?Math.floor(Number(oldTreasure.remaining)):0;
   if(action==='treasure_refund'){
    if(!oldTreasure)return json({ok:false,error:'Keine Schatztruhe offen.'},409);
    if(!refundable)return json({ok:false,error:'Die Schatztruhe kann erst 30 Minuten nach dem Öffnen zurückgeholt werden.'},409);
    // Einmaliges Token im neuen State: parallele Refunds erzeugen
    // verschiedene newRaw, sonst koennte der Verlierer ueber den
    // identischen State des Gewinners ein zweites Mal gutschreiben.
    delete cur.treasure;cur.treasure_refund_token=randomToken().slice(0,16);const newRaw=JSON.stringify(cur);
    const batch=await env.DB.batch([
     // 130/8467: Refund-Gutschrift nie ueber MAX_SAFE.
     env.DB.prepare(`UPDATE live_room_extras SET state=?,updated_at=CURRENT_TIMESTAMP WHERE room_id=? AND state=?
       AND EXISTS(SELECT 1 FROM wallets WHERE user_id=? AND typeof(coins) IN ('integer','real')
         AND coins>=0 AND coins+?<=9007199254740991)`).bind(newRaw,roomId,oldRaw,me.id,refundable),
     env.DB.prepare(`UPDATE wallets SET coins=coins+?,updated_at=CURRENT_TIMESTAMP WHERE user_id=?
       AND EXISTS(SELECT 1 FROM live_room_extras WHERE room_id=? AND state=?)`).bind(refundable,me.id,roomId,newRaw),
     env.DB.prepare(`INSERT INTO live_alerts (room_id,kind,body) SELECT ?,'treasure',?
       WHERE EXISTS(SELECT 1 FROM live_room_extras WHERE room_id=? AND state=?)`)
       .bind(roomId,'🧰 Nicht abgeholte '+refundable+' Coins aus der Schatztruhe gehen an den Host zurück.',roomId,newRaw),
     // Snapshot 42: Refund als echte Buchung im Wallet-Verlauf.
     env.DB.prepare(`INSERT OR IGNORE INTO wallet_transactions(user_id,kind,coins_delta,diamonds_delta,coins_after,diamonds_after,idempotency_key,meta)
       SELECT ?, 'live_treasure_refund', ?, 0, w.coins, w.diamonds, ?, '{}' FROM wallets w
       WHERE w.user_id=? AND EXISTS(SELECT 1 FROM live_room_extras WHERE room_id=? AND state=?)`)
       .bind(me.id,refundable,'treasure-refund-'+cur.treasure_refund_token,me.id,roomId,newRaw)
    ]);
    if(!batch[0].meta?.changes){
     const w130=await loadWallet(env,me.id,me).catch(()=>null);
     if(w130&&Number(w130.coins)+refundable>Number.MAX_SAFE_INTEGER)
      return json({ok:false,code:'wallet_limit',error:'Guthaben-Limit erreicht. Es wurde nichts gutgeschrieben, die Schatztruhe bleibt offen.',wallet:w130,balance_unchanged:true},400); // 130/8467
     return json({ok:false,error:'Live-Stand hat sich geändert – bitte nochmal tippen. Es wurde nichts gutgeschrieben.'},409);}
    return json({ok:true,refunded:refundable,wallet:await loadWallet(env,me.id,me)});
   }
   // Snapshot 68 (KI8, 2280): fehlende Coins buchten still 10 ab.
   const coins=body.coins;
   if(!Number.isSafeInteger(coins)||coins<10||coins>100000)
    return json({ok:false,error:'Schatztruhe bitte 10 bis 100.000 Coins angeben. Es wurde nichts abgebucht.'},400);
   if(oldTreasure&&!refundable)return json({ok:false,error:'Es ist noch eine Schatztruhe offen.'},409);
   cur.treasure={id:Date.now().toString(36)+randomToken().slice(0,6),coins,remaining:coins,claimed:0,opens_at:new Date(now+60000).toISOString()};
   const newRaw=JSON.stringify(cur),net=coins-refundable;
   // Atomar: State-CAS nur bei Guthaben fuer die Netto-Abbuchung
   // (neue Truhe minus Rueckerstattung der alten), Buchung nur mit
   // neuem State. Retry trifft auf die offene Truhe (409), bucht nie
   // doppelt.
   const batch=await env.DB.batch([
    env.DB.prepare("INSERT OR IGNORE INTO live_room_extras (room_id,state) VALUES (?,'{}')").bind(roomId),
    env.DB.prepare(`UPDATE live_room_extras SET state=?,updated_at=CURRENT_TIMESTAMP WHERE room_id=? AND state=?
      AND EXISTS(SELECT 1 FROM wallets WHERE user_id=? AND coins>=?
        AND typeof(coins) IN ('integer','real') AND coins-?<=9007199254740991)`).bind(newRaw,roomId,oldRaw,me.id,net,net), // 130/8467 Netto-Refund
    env.DB.prepare(`UPDATE wallets SET coins=coins-?,updated_at=CURRENT_TIMESTAMP WHERE user_id=? AND coins>=? AND coins-?<=9007199254740991 /*153/12135 Netto bis 0, nie negativ/Overflow*/
      AND EXISTS(SELECT 1 FROM live_room_extras WHERE room_id=? AND state=?)`).bind(net,me.id,net,net,roomId,newRaw),
    env.DB.prepare(`INSERT INTO live_alerts (room_id,kind,body) SELECT ?,'treasure',?
      WHERE EXISTS(SELECT 1 FROM live_room_extras WHERE room_id=? AND state=?)`)
      .bind(roomId,'🧰 Schatztruhe mit '+coins+' Coins vom Host – öffnet in 60 Sekunden!',roomId,newRaw),
    // Snapshot 42: Netto-Einsatz (neue Truhe minus Refund der alten)
    // als echte Buchung; bei Netto 0 keine Null-Buchung.
    env.DB.prepare(`INSERT OR IGNORE INTO wallet_transactions(user_id,kind,coins_delta,diamonds_delta,coins_after,diamonds_after,idempotency_key,meta)
      SELECT ?, 'live_treasure_create', ?, 0, w.coins, w.diamonds, ?, ? FROM wallets w
      WHERE w.user_id=? AND ?<>0 AND EXISTS(SELECT 1 FROM live_room_extras WHERE room_id=? AND state=?)`)
      .bind(me.id,-net,'treasure-create-'+cur.treasure.id,JSON.stringify({coins,refunded:refundable}),me.id,net,roomId,newRaw)
   ]);
   if(!batch[1].meta?.changes){
    const w130=await loadWallet(env,me.id,me).catch(()=>null);
    if(w130&&net<0&&Number(w130.coins)-net>Number.MAX_SAFE_INTEGER)
     return json({ok:false,code:'wallet_limit',error:'Guthaben-Limit erreicht. Es wurde nichts abgebucht.',wallet:w130,balance_unchanged:true},400); // 130/8467
    return json({ok:false,error:'Nicht genug Coins. Es wurde nichts abgebucht.',wallet:await loadWallet(env,me.id,me)},402);}
   return json({ok:true,treasure:cur.treasure,refunded:refundable,wallet:await loadWallet(env,me.id,me)});
  }
  if(action==='treasure_claim'){
   // 149/10353: Host konnte die eigene Truhe selbst leeren
   // (Anteil fuer Zuschauer), Rest-Refund danach kleiner.
   if(isHost)return json({ok:false,code:'treasure_host_claim',error:'Die eigene Schatztruhe ist fuer Zuschauer. Es wurde nichts gutgeschrieben.'},403);
   await ensureShopTables(env);await loadWallet(env,me.id,me);
   for(let attempt=0;attempt<5;attempt++){
    const oldRaw=await liveExtrasRaw(env,roomId);let cur={};try{cur=JSON.parse(oldRaw)}catch(e){}
    const t=cur.treasure;
    if(!t||t.remaining<=0)return json({ok:false,error:'Keine Schatztruhe offen.'},409);
    if(Date.parse(t.opens_at)>now)return json({ok:false,error:'Schatztruhe öffnet noch nicht.'},409);
    const already=await env.DB.prepare('SELECT coins,applied FROM live_treasure_claims WHERE room_id=? AND treasure_id=? AND user_id=?').bind(roomId,t.id,me.id).first().catch(()=>null);
    if(already?.applied===1)return json({ok:true,already:true,coins:already.coins});
    // 149/10353: Bruch-/Junk-State (remaining 0,5) gab 1 Coin
    // bei Rest -0,5 bzw. Bruch-Coins ins Wallet.
    if(!Number.isSafeInteger(t.coins)||!Number.isSafeInteger(t.remaining)
       ||t.coins<1||t.remaining<1)
     return json({ok:false,error:'Schatztruhe gerade nicht verfuegbar. Es wurde nichts gutgeschrieben.'},409);
    const share=Math.max(1,Math.min(t.remaining,Math.ceil(t.coins/10)));
    t.remaining-=share;t.claimed=(t.claimed||0)+1;const newRaw=JSON.stringify(cur);
    // Atomar: Claim 0->2 nur bei unveraendertem State, dann State-CAS,
    // Gutschrift nur mit Claim, dann applied=1. Kein Doppel-Claim.
    const batch=await env.DB.batch([
     env.DB.prepare('INSERT OR IGNORE INTO wallets (user_id) VALUES (?)').bind(me.id),
     env.DB.prepare('INSERT OR IGNORE INTO live_treasure_claims (room_id,treasure_id,user_id,coins,applied) VALUES (?,?,?,?,0)').bind(roomId,t.id,me.id,share),
     env.DB.prepare(`UPDATE live_treasure_claims SET applied=2,coins=? WHERE room_id=? AND treasure_id=? AND user_id=? AND applied=0
       AND EXISTS(SELECT 1 FROM live_room_extras WHERE room_id=? AND state=?)
       AND EXISTS(SELECT 1 FROM wallets WHERE user_id=? AND typeof(coins) IN ('integer','real')
         AND coins>=0 AND coins+?<=9007199254740991)`).bind(share,roomId,t.id,me.id,roomId,oldRaw,me.id,share), // 130/8467
     env.DB.prepare(`UPDATE live_room_extras SET state=?,updated_at=CURRENT_TIMESTAMP WHERE room_id=? AND state=?
       AND EXISTS(SELECT 1 FROM live_treasure_claims WHERE room_id=? AND treasure_id=? AND user_id=? AND applied=2)`)
       .bind(newRaw,roomId,oldRaw,roomId,t.id,me.id),
     env.DB.prepare(`UPDATE wallets SET coins=coins+?,updated_at=CURRENT_TIMESTAMP WHERE user_id=?
       AND EXISTS(SELECT 1 FROM live_treasure_claims WHERE room_id=? AND treasure_id=? AND user_id=? AND applied=2)`)
       .bind(share,me.id,roomId,t.id,me.id),
     env.DB.prepare('UPDATE live_treasure_claims SET applied=1 WHERE room_id=? AND treasure_id=? AND user_id=? AND applied=2').bind(roomId,t.id,me.id)
    ]);
    if(batch[2].meta?.changes){
     await liveAlert(env,roomId,'treasure','🪙 '+(me.display_name||me.username)+' bekommt '+share+' Coins aus der Schatztruhe!');
     return json({ok:true,coins:share,wallet:await loadWallet(env,me.id,me)});
    }
    const again=await env.DB.prepare('SELECT coins,applied FROM live_treasure_claims WHERE room_id=? AND treasure_id=? AND user_id=?').bind(roomId,t.id,me.id).first().catch(()=>null);
    if(again?.applied===1)return json({ok:true,already:true,coins:again.coins});
    // 130/8467: Limit ehrlich statt 5x Retry + generisch 409.
    const w130=await loadWallet(env,me.id,me).catch(()=>null);
    if(w130&&Number(w130.coins)+share>Number.MAX_SAFE_INTEGER)
     return json({ok:false,code:'wallet_limit',error:'Guthaben-Limit erreicht. Es wurde nichts gutgeschrieben.',wallet:w130,balance_unchanged:true},400);
    // State hat sich geaendert (anderer Claim zuerst): neu lesen und erneut versuchen.
   }
   return json({ok:false,error:'Schatztruhe gerade stark gefragt – bitte nochmal tippen.'},409);
  }
  if(action==='gift_poll'){if(!isHost)return json({ok:false,error:'Nur der Host startet die Geschenk-Abstimmung.'},403);
   // Snapshot 70 (KI8, 2474): Objekt-Frage wurde "[object Object]",
   // Nicht-Geschenke/Duplikate wurden still verworfen.
   const question=body.question===undefined?'Welches Geschenk gewinnt?':(typeof body.question==='string'?stripInvisible(body.question).trim():'');
   const opts=Array.isArray(body.options)?body.options:[];
   if(!question||[...question].length>120||opts.length<2||opts.length>4||opts.some(x=>typeof x!=='string'||!LIVE_GIFT_PRICES[x])||new Set(opts).size!==opts.length)
    return json({ok:false,error:'Frage (max. 120 Zeichen) und 2 bis 4 verschiedene echte Live-Geschenke wählen.'},400);
   {const modErr=await moderateLiveText(env,me,question,'live-gift','Die Abstimmung wurde nicht gestartet.');if(modErr)return modErr}
   // Snapshot 71 (KI8, 2576): wie live/poll/create - identische
   // offene Geschenk-Abstimmung nicht schliessen/neu erstellen.
   const dupGiftPoll=await env.DB.prepare("SELECT id FROM live_polls WHERE room_id=? AND question=? AND options=? AND status='open' AND kind='gift'").bind(roomId,question,JSON.stringify(opts)).first().catch(()=>null);
   if(dupGiftPoll)return json({ok:true,duplicate:true,poll_id:dupGiftPoll.id});
   await env.DB.prepare("UPDATE live_polls SET status='closed' WHERE room_id=? AND status='open'").bind(roomId).run();
   const r=await env.DB.prepare("INSERT INTO live_polls (room_id,question,options,kind) VALUES (?,?,?,'gift')").bind(roomId,question,JSON.stringify(opts)).run();
   await liveAlert(env,roomId,'poll','🎁 Geschenk-Abstimmung läuft: '+opts.join(' gegen '));return json({ok:true,duplicate:false,poll_id:r.meta?.last_row_id})}
  if(action==='wish_create'||action==='wish_fulfill'||action==='wish_close'||action==='play_join'||action==='play_leave'||action==='play_invite'||action==='play_decline'||action==='victory_task'||action==='victory_task_response'){
   await ensureSearchBuildTables(env);
   if(action==='wish_create'){
    if(!isHost)return json({ok:false,error:'Nur der Host legt Zuschauer-Wünsche an.'},403);
    const label=cleanText(body.label,80),giftName=typeof body.gift_name==='string'?body.gift_name:''; // Snapshot 75 (KI8, 2979)
    if(!label||!LIVE_GIFT_PRICES[giftName])return json({ok:false,error:'Bitte Wunsch und ein echtes Live-Geschenk wählen.'},400);
    {const modErr=await moderateLiveText(env,me,label,'live-title','Der Wunsch wurde nicht angelegt.');if(modErr)return modErr}
    // Snapshot 71 (KI8, 2577): identischer offener Wunsch
    // wiederholt angelegt = kein Doppel (auch kein Doppel-Alert).
    const dupWish=await env.DB.prepare("SELECT id FROM live_wishes WHERE room_id=? AND host_id=? AND label=? AND gift_name=? AND status='open'").bind(roomId,me.id,label,giftName).first().catch(()=>null);
    if(dupWish)return json({ok:true,duplicate:true,wish_id:dupWish.id});
    const c=await env.DB.prepare("SELECT COUNT(*) AS c FROM live_wishes WHERE room_id=? AND status='open'").bind(roomId).first();
    if(Number(c?.c||0)>=6)return json({ok:false,error:'Höchstens 6 offene Wünsche gleichzeitig. Erfülle oder schließe zuerst einen.'},409);
    const r=await env.DB.prepare('INSERT INTO live_wishes (room_id,host_id,label,gift_name) VALUES (?,?,?,?)').bind(roomId,me.id,label,giftName).run();
    await liveAlert(env,roomId,'wish','💜 Neuer Zuschauer-Wunsch: '+label+' (Geschenk: '+giftName+')');
    return json({ok:true,duplicate:false,wish_id:r.meta?.last_row_id});
   }
   if(action==='wish_fulfill'||action==='wish_close'){
    if(!isHost)return json({ok:false,error:'Nur der Host entscheidet über Wünsche.'},403);
    if(!Number.isSafeInteger(body.wish_id)||body.wish_id<1)return json({ok:false,error:'Ungültiger Wunsch.'},400); // Snapshot 75 (KI8, 2979)
    const wish=await env.DB.prepare('SELECT * FROM live_wishes WHERE id=? AND room_id=?').bind(body.wish_id,roomId).first();
    if(!wish)return json({ok:false,error:'Wunsch nicht gefunden.'},404);
    // Snapshot 68 (KI8, 2280): geschlossener Wunsch wurde noch
    // "erfuellt" (+ Alert), erfuellter erneut geschlossen.
    if(wish.status!=='open')return json({ok:false,error:'Dieser Wunsch ist schon abgeschlossen.'},409);
    if(action==='wish_fulfill'){
     await env.DB.prepare("UPDATE live_wishes SET status='fulfilled',fulfilled_at=CURRENT_TIMESTAMP WHERE id=? AND status='open'").bind(wish.id).run();
     await liveAlert(env,roomId,'wish','✅ Wunsch erfüllt: '+wish.label);
     return json({ok:true,fulfilled:true});
    }
    await env.DB.prepare("UPDATE live_wishes SET status='closed' WHERE id=? AND status='open'").bind(wish.id).run();
    return json({ok:true,closed:true});
   }
   if(action==='play_join'){
    if(isHost)return json({ok:false,error:'Du bist der Host.'},400);
    if(await liveMutedFor153(env,room,me))return json({ok:false,code:'live_muted',error:'Du bist stummgeschaltet und kannst nicht Gast werden.'},403); // 155 wie guest/request
    if(part.role==='guest')return json({ok:false,error:'Du bist schon Gast im Live.'},409);
    // Snapshot 70 (KI8, 2475): erneutes Beitreten setzte die
    // Wartezeit zurueck (Platz verloren) statt ehrlich already.
    const queued=await env.DB.prepare("SELECT status FROM live_play_queue WHERE room_id=? AND user_id=?").bind(roomId,me.id).first();
    if(queued?.status==='waiting')return json({ok:true,status:'waiting',already:true,message:'Du stehst schon auf der Mitspielen-Warteliste.'});
    if(queued?.status==='invited')return json({ok:true,status:'invited',already:true,message:'Du bist schon eingeladen. Schalte deine Gast-Kamera ein.'});
    await env.DB.prepare("INSERT INTO live_play_queue (room_id,user_id,status) VALUES (?,?,'waiting') ON CONFLICT(room_id,user_id) DO UPDATE SET status='waiting',created_at=CURRENT_TIMESTAMP").bind(roomId,me.id).run();
    return json({ok:true,status:'waiting',message:'Du stehst auf der Mitspielen-Warteliste.'});
   }
   if(action==='play_leave'){
    const del=await env.DB.prepare("DELETE FROM live_play_queue WHERE room_id=? AND user_id=? AND status IN ('waiting','invited')").bind(roomId,me.id).run();
    if(!del.meta?.changes)return json({ok:false,error:'Du stehst nicht auf der Mitspielen-Warteliste.'},404); // Snapshot 70 (2475) kein Fake-Erfolg
    return json({ok:true,left:true});
   }
   if(action==='play_invite'||action==='play_decline'){
    if(!isHost)return json({ok:false,error:'Nur der Host holt Personen von der Warteliste.'},403);
    const uid=body.user_id; // Snapshot 70 (2475): String-ID nicht koerzieren
    if(!Number.isSafeInteger(uid)||uid<1)return json({ok:false,error:'Person steht nicht auf der Warteliste.'},404);
    const queued=await env.DB.prepare("SELECT * FROM live_play_queue WHERE room_id=? AND user_id=? AND status IN ('waiting','invited')").bind(roomId,uid).first();
    if(!queued)return json({ok:false,error:'Person steht nicht auf der Warteliste.'},404);
    {const playTarget155=await env.DB.prepare('SELECT username FROM users WHERE id=?').bind(uid).first().catch(()=>null);
     if(await liveMutedFor153(env,room,{id:uid,username:playTarget155?.username})) // 155 wie guest/decide
      return json({ok:false,code:'live_muted',error:'Diese Person ist stummgeschaltet und kann nicht Gast werden. Erst Stummschaltung aufheben.'},409);}
    if(action==='play_decline'){
     await env.DB.prepare("UPDATE live_play_queue SET status='declined' WHERE room_id=? AND user_id=?").bind(roomId,uid).run();
     return json({ok:true,declined:true});
    }
    if(queued.status==='invited')return json({ok:true,invited:true,already:true,message:'Die Person ist schon eingeladen.'}); // Snapshot 70 (2475) kein Doppel-Alert
    const guests=await env.DB.prepare(`SELECT (SELECT COUNT(*) FROM live_participants WHERE room_id=? AND role='guest' AND publishing=1 AND julianday(last_seen_at)>julianday('now','-45 seconds') AND julianday(last_seen_at)<=julianday('now','+60 seconds'))+(SELECT COUNT(*) FROM live_guest_requests gr WHERE gr.room_id=? AND gr.status='approved' AND gr.user_id<>? AND EXISTS(SELECT 1 FROM live_participants lp148 WHERE lp148.room_id=gr.room_id AND lp148.user_id=gr.user_id AND julianday(lp148.last_seen_at)>julianday('now','-45 seconds') AND julianday(lp148.last_seen_at)<=julianday('now','+60 seconds')) AND NOT EXISTS(SELECT 1 FROM live_participants lp WHERE lp.room_id=gr.room_id AND lp.user_id=gr.user_id AND lp.role='guest' AND lp.publishing=1)) AS c`).bind(roomId,roomId,uid).first(); // 148 nur frische Genehmigte reservieren
    if(Number(guests?.c||0)>=19)return json({ok:false,code:'guest_slots_full',error:'Alle 19 Gästeplätze sind belegt (maximal 20 Personen mit Host).'},409);
    await env.DB.batch([
     env.DB.prepare("UPDATE live_play_queue SET status='invited' WHERE room_id=? AND user_id=?").bind(roomId,uid),
     env.DB.prepare("INSERT INTO live_guest_requests (room_id,user_id,status) VALUES (?,?,'approved') ON CONFLICT(room_id,user_id) DO UPDATE SET status='approved'").bind(roomId,uid)
    ]);
    await liveAlert(env,roomId,'play','🎮 Der Host holt eine Person von der Warteliste als Gast dazu.');
    return json({ok:true,invited:true,message:'Eingeladen. Die Person kann jetzt ihre Gast-Kamera einschalten.'});
   }
   if(action==='victory_task'||action==='victory_task_response'){
    const b=await env.DB.prepare("SELECT * FROM live_battles WHERE (room_id=? OR opponent_room_id=?) AND status='active' AND ends_at<=datetime('now') AND ends_at>datetime('now','-3 minutes') ORDER BY id DESC LIMIT 1").bind(roomId,roomId).first();
    if(!b)return json({ok:false,error:'Gerade läuft keine Siegesrunde.'},409);
    const sc=await env.DB.prepare('SELECT room_id,COALESCE(SUM(points),0) points FROM live_battle_scores WHERE battle_id=? GROUP BY room_id').bind(b.id).all();
    const scoreFor=id=>Number((sc.results||[]).find(x=>x.room_id===id)?.points||0);
    const otherId=b.room_id===roomId?b.opponent_room_id:b.room_id;
    const iWon=scoreFor(roomId)>scoreFor(otherId);
    if(action==='victory_task'){
     if(!isHost||!iWon)return json({ok:false,error:'Nur der Gewinner-Host darf eine freiwillige Aufgabe vorschlagen.'},403);
     const task=cleanText(body.task,120);
     if(!task)return json({ok:false,error:'Bitte eine leichte, freiwillige Aufgabe eingeben.'},400);
     // Snapshot 64 (KI8, 1878): Siegesrunden-Aufgabe wird oeffentlich
     // ausgespielt - serverseitig moderieren wie Live-Titel/Chat.
     {const modErr=await moderateLiveText(env,me,task,'live-gift','Die Aufgabe wurde nicht gesendet.');if(modErr)return modErr}
     st.victory_task=task;st.victory_task_response=null;await saveLiveExtras(env,roomId,st);
     await liveAlert(env,otherId,'battle','🏆 Siegesrunde-Aufgabe (freiwillig): '+task);
     return json({ok:true,task});
    }
    if(!isHost||iWon)return json({ok:false,error:'Nur der andere Host antwortet auf die Aufgabe.'},403);
    if(!['accept','decline'].includes(body.response))return json({ok:false,error:'Bitte Aufgabe annehmen oder ablehnen.'},400);
    const response=body.response;
    // Snapshot 70 (KI8, 2475): Antwort ging auch ohne Aufgabe und
    // liess sich beliebig ueberschreiben. Aufgabe steht in den
    // Extras des Gewinner-Raums, dort wird die Antwort festgehalten.
    const winnerSt=await liveExtras(env,otherId);
    if(!winnerSt.victory_task)return json({ok:false,error:'Es wurde noch keine Siegesrunden-Aufgabe vorgeschlagen.'},409);
    if(winnerSt.victory_task_response)return json({ok:false,code:'already_responded',error:'Du hast schon auf die Aufgabe geantwortet.'},409);
    winnerSt.victory_task_response=response;await saveLiveExtras(env,otherId,winnerSt);
    st.victory_task_response=response;await saveLiveExtras(env,roomId,st);
    return json({ok:true,response,message:response==='accept'?'Aufgabe angenommen. Viel Spaß!':'Aufgabe abgelehnt – alles gut, sie ist freiwillig.'});
   }
  }
  return json({ok:false,error:'Live-Funktion nicht gefunden.'},404);
 }
 if(request.method==='POST'&&path==='live/membership'){
  {const rl=await liveRate(env,me,'membership',20);if(rl)return rl}
  // Snapshot 68 (KI8, 2272): Tippfehler bei kind/action kaufte
  // still ein Abo bzw. trat dem Fanclub bei statt zu kuendigen.
  if(!['fanclub','subscription'].includes(body.kind))
   return json({ok:false,error:'Bitte Fanclub oder Abo wählen.'},400);
  if(body.action!==undefined&&!['join','cancel'].includes(body.action))
   return json({ok:false,error:'Bitte beitreten oder kündigen wählen.'},400);
  // Snapshot 78 (KI8, 3274/3277): explizite Laufzeit (months:12 /
  // duration_days != 30) wurde still ignoriert und nur 30 Tage
  // gebucht. Frontend sendet keine Laufzeit.
  if((body.months!==undefined&&body.months!==1)
     ||(body.duration_days!==undefined&&body.duration_days!==30))
   return json({ok:false,code:'membership_duration_invalid',error:'Das Abo läuft immer 30 Tage. Es wurde nichts abgebucht.'},400);
  // Snapshot 79 (KI8, 3374/3377): price:1/amount/currency:'diamonds'
  // buchten still 500 Coins, auto_renew:true meldete ok obwohl es
  // keine Verlaengerung gibt (Ansicht: auto_renew:false).
  if(body.price!==undefined||body.amount!==undefined
     ||(body.currency!==undefined&&body.currency!=='coins')
     ||(body.auto_renew!==undefined&&body.auto_renew!==false))
   return json({ok:false,code:'membership_price_invalid',error:'Der Preis steht fest (500 Coins, keine automatische Verlängerung). Es wurde nichts abgebucht.'},400);
  // Snapshot 82 (KI8, 3674/3677): Geschenk-Empfaenger wurde still
  // ignoriert und das Abo fuer einen selbst gebucht (500 Coins).
  if(['recipient_id','recipient_user_id','gift_to_user_id','to_user_id','target_user_id','host_id'].some(f=>body[f]!==undefined&&body[f]!==room.host_id))
   return json({ok:false,code:'membership_recipient_invalid',error:'Fanclub/Abo geht nur für dich selbst beim Host dieses Lives. Es wurde nichts abgebucht.'},400);
  // Snapshot 85 (KI8, 3974/3977): anonymous/hide_badge wurden
  // still ignoriert (Mitgliedschaft offen), refund/immediate beim
  // Kuendigen ebenso (keine Rueckbuchung, Zeit laeuft weiter).
  if(body.anonymous===true||body.hide_badge===true||body.private===true||body.is_private===true)
   return json({ok:false,code:'membership_unsupported',error:'Fanclub/Abo ist offen sichtbar; anonym oder verstecktes Abzeichen gibt es nicht. Es wurde nichts gebucht.'},400);
  if(body.action==='cancel'&&(body.refund===true||body.immediate===true||body.refund_coins!==undefined))
   return json({ok:false,code:'membership_cancel_unsupported',error:'Kündigung ohne Rückbuchung; bezahlte Zeit läuft bis zum Ablauf weiter. Es wurde nichts gekündigt.'},400);
  const kind=body.kind;
  if(isHost)return json({ok:false,error:'Eigenes Live.'},400);
  await ensureSearchBuildTables(env);
  if(body.action==='cancel'){
   // Snapshot 70 (KI8, 2473): wie me/subscriptions/cancel ehrlich.
   if(kind==='fanclub'){
    const r=await env.DB.prepare('DELETE FROM live_memberships WHERE host_id=? AND user_id=? AND kind=?').bind(room.host_id,me.id,kind).run();
    if(!r.meta?.changes)return json({ok:false,error:'Keine Fanclub-Mitgliedschaft gefunden.'},404);
    return json({ok:true,cancelled:true,message:'Fanclub-Mitgliedschaft beendet.'});
   }
   const cur=await env.DB.prepare(`SELECT cancelled_at FROM live_memberships WHERE host_id=? AND user_id=? AND kind='subscription' AND expires_at>datetime('now')`).bind(room.host_id,me.id).first();
   if(!cur)return json({ok:false,error:'Kein aktives Abo gefunden.'},404);
   if(cur.cancelled_at)return json({ok:false,code:'already_cancelled',error:'Dieses Abo ist schon gekündigt. Deine bezahlte Zeit läuft bis zum Ablaufdatum weiter.'},409);
   await env.DB.prepare(`UPDATE live_memberships SET cancelled_at=CURRENT_TIMESTAMP WHERE host_id=? AND user_id=? AND kind='subscription' AND cancelled_at IS NULL`).bind(room.host_id,me.id).run();
   return json({ok:true,cancelled:true,message:'Abo gekündigt. Deine bezahlte Zeit läuft bis zum Ablaufdatum weiter.'});
  }
  if(kind==='subscription'){
   await ensureShopTables(env);await loadWallet(env,me.id,me);
   const price=500,diamonds=Math.round(price*0.745*100)/100;
   const existing=await env.DB.prepare("SELECT 1 x FROM live_memberships WHERE host_id=? AND user_id=? AND kind='subscription' AND expires_at>datetime('now')").bind(room.host_id,me.id).first();
   if(existing){await env.DB.prepare('UPDATE live_memberships SET cancelled_at=NULL WHERE host_id=? AND user_id=? AND kind=?').bind(room.host_id,me.id,'subscription').run(); // 88/4267: Fehler nicht schlucken
    const chk=await env.DB.prepare("SELECT cancelled_at FROM live_memberships WHERE host_id=? AND user_id=? AND kind='subscription' AND expires_at>datetime('now')").bind(room.host_id,me.id).first();
    if(!chk||chk.cancelled_at)return json({ok:false,code:'subscription_state_changed',error:'Abo-Stand hat sich geändert. Bitte erneut versuchen. Es wurde nichts abgebucht.'},409);
    return json({ok:true,already:true})}
   // Atomar: Mitgliedschaft mit einmaligem Zahlungs-Token nur bei Guthaben
   // und ohne aktives Abo anlegen/verlaengern; Abbuchung, Host-Gutschrift
   // und Kaufbeleg nur mit diesem Token. Parallele Klicks buchen einmal.
   const token=randomToken();
   const batch=await env.DB.batch([
    env.DB.prepare('INSERT OR IGNORE INTO wallets (user_id) VALUES (?)').bind(room.host_id),
    env.DB.prepare(`INSERT INTO live_memberships (host_id,user_id,kind,expires_at,cancelled_at,payment_token)
      SELECT ?,?,'subscription',datetime('now','+30 days'),NULL,?
      WHERE EXISTS(SELECT 1 FROM wallets WHERE user_id=? AND coins>=?
        AND typeof(coins) IN ('integer','real') AND coins<=9007199254740991)
        AND EXISTS(SELECT 1 FROM wallets WHERE user_id=? AND typeof(diamonds) IN ('integer','real')
          AND diamonds>=0 AND diamonds+?<=9007199254740991)
        AND EXISTS(SELECT 1 FROM live_rooms WHERE id=? AND status='live' AND host_id=?)
        AND EXISTS(SELECT 1 FROM live_participants WHERE room_id=? AND user_id=?)
      ON CONFLICT(host_id,user_id,kind) DO UPDATE SET expires_at=excluded.expires_at,cancelled_at=NULL,payment_token=excluded.payment_token
      WHERE live_memberships.expires_at IS NULL OR live_memberships.expires_at<=datetime('now')`)
      .bind(room.host_id,me.id,token,me.id,price,room.host_id,diamonds,roomId,room.host_id,roomId,me.id), // 130/8467 + 148/10264 Raum atomar
    env.DB.prepare(`UPDATE wallets SET coins=coins-?,updated_at=CURRENT_TIMESTAMP WHERE user_id=? AND coins>=? /*153/12136 bis 0*/
      AND EXISTS(SELECT 1 FROM live_memberships WHERE host_id=? AND user_id=? AND kind='subscription' AND payment_token=?)`)
      .bind(price,me.id,price,room.host_id,me.id,token),
    env.DB.prepare(`UPDATE wallets SET diamonds=diamonds+?,updated_at=CURRENT_TIMESTAMP WHERE user_id=?
      AND EXISTS(SELECT 1 FROM live_memberships WHERE host_id=? AND user_id=? AND kind='subscription' AND payment_token=?)`)
      .bind(diamonds,room.host_id,room.host_id,me.id,token),
    env.DB.prepare(`INSERT OR IGNORE INTO shop_purchases (user_id,item_id,category,pay_currency,price_amount,grant_type,grant_amount,idempotency_key,applied)
      SELECT ?,'live_subscription','subscription','coins',?,'entitlement',1,?,1
      WHERE EXISTS(SELECT 1 FROM live_memberships WHERE host_id=? AND user_id=? AND kind='subscription' AND payment_token=?)`)
      .bind(me.id,price,'live-sub-'+token,room.host_id,me.id,token),
    // Snapshot 42: Host-Gutschrift als echte Buchung (Kaeufer hat den
    // shop_purchases-Beleg, der Host hatte bisher keine Zeile).
    env.DB.prepare(`INSERT OR IGNORE INTO wallet_transactions(user_id,kind,coins_delta,diamonds_delta,coins_after,diamonds_after,idempotency_key,meta)
      SELECT ?, 'live_subscription_received', 0, ?, w.coins, w.diamonds, ?, '{}' FROM wallets w
      WHERE w.user_id=? AND EXISTS(SELECT 1 FROM live_memberships WHERE host_id=? AND user_id=? AND kind='subscription' AND payment_token=?)`)
      .bind(room.host_id,diamonds,'live-sub-host-'+token,room.host_id,room.host_id,me.id,token)
   ]);
   if(!batch[1].meta?.changes){
    const again=await env.DB.prepare("SELECT 1 x FROM live_memberships WHERE host_id=? AND user_id=? AND kind='subscription' AND expires_at>datetime('now')").bind(room.host_id,me.id).first();
    if(again)return json({ok:true,already:true});
    const hostW130=await env.DB.prepare('SELECT diamonds FROM wallets WHERE user_id=?').bind(room.host_id).first().catch(()=>null);
    if(hostW130&&Number(hostW130.diamonds)+diamonds>Number.MAX_SAFE_INTEGER)
     return json({ok:false,code:'wallet_limit',error:'Guthaben-Limit des Hosts erreicht. Es wurde nichts abgebucht.',balance_unchanged:true},400); // 130/8467
    return json({ok:false,error:'Nicht genug Coins. Es wurde nichts abgebucht.'},402);
   }
   return json({ok:true,kind});
  }
  await env.DB.prepare(`INSERT INTO live_memberships (host_id,user_id,kind,expires_at) VALUES (?,?,?,CASE WHEN ?='subscription' THEN datetime('now','+30 days') ELSE NULL END)
   ON CONFLICT(host_id,user_id,kind) DO UPDATE SET expires_at=excluded.expires_at`).bind(room.host_id,me.id,kind,kind).run();
  return json({ok:true,kind});
 }
 return json({ok:false,error:'Live-Aktion nicht gefunden.'},404);
}

async function handleApiRequest(context){
 const {request,env}=context;const url=new URL(request.url);
 // Snapshot 49: doppelte Slashes/Trailing-Slash wie im Router
 // normalisieren, sonst 404 fuer /api//live bzw. /api/live/.
 let path=url.pathname.replace(/^\/api\/?/,'').replace(/\/{2,}/g,'/').replace(/^\/+|\/+$/g,'');
 // 126 TEXT+DATING: Match-Text-Aliase kanonisch auf messages,
 // Dating-Undo/Boost sind Kern-Routen (unten echt).
 if(['messages/text','messages/send','dating/messages','dating/messages/text','dating/chat'].includes(path))path='messages';
 // Snapshot 49: ehrlich 413 statt still {} bei Riesen-Body (Apple-
 // Callback ist ein Formular des Anbieters, kein JSON von uns).
 if(request.method!=='GET'
    &&Number(request.headers.get('content-length')||0)>(request.method==='POST'&&path==='live/voice'?COMMENT_VOICE_BODY_CAP:MAX_BODY_BYTES)) // 124/89 Voice 120 s
   return json({ok:false,code:'body_too_large',error:'Anfrage zu groß.'},413);
 // Alte Echtgeld-/Payout-Routen bleiben blockiert. Der neue Shop verkauft
 // nur mit vorhandenem Coins-/Diamanten-Guthaben ueber /shop/purchase;
 // Echtgeld-Aufladung ist bis PayPal/Stripe-Webhooks ehrlich deaktiviert.
 // Snapshot 60 (KI8, 1477): OPTIONS ehrlich 405 statt 403 csrf
 // (keine CORS-API, Same-Origin-App; wie app.js/chatrooms.js).
 if(request.method==='OPTIONS')return json({ok:false,code:'method_not_allowed',error:'Methode nicht erlaubt.'},405);
 const SHOP_ROUTES=new Set(['create-paypal-order','paypal-return','create-checkout-session','stripe-webhook','request-payout','admin/payouts']);
 if(SHOP_ROUTES.has(path))return json({ok:false,code:'topup_not_activated',error:'Echtgeld-Aufladung ist noch nicht aktiviert. Kaufen geht aktuell mit Coins oder Diamanten im Shop.'},410);
 // 111 (6589): Varianten entfernter Funktionen ehrlich 410/503
 // statt generisch 404 oder DB-503 (Router macht es kodiert
 // schon, Legacy direkt jetzt gleich). Echte Routen (shop/
 // catalog|purchase, location-info, dating/location, me/stats,
 // admin/stats, live/gifts/effects) bleiben unberuehrt.
 let gone111=path.toLowerCase();
 // 125/7968: mehrfach kodiert + Unterstrich wie Router
 // (social_login/video_chat/%252f waren DB-503 statt 410).
 for(let i=0;i<8;i++){try{const d=decodeURIComponent(gone111);
   if(d===gone111)break;gone111=d}catch(e){break}}
 gone111=gone111.replace(/\\/g,'/').replace(/_/g,'-')
   .replace(/\/{2,}/g,'/').replace(/^\/+|\/+$/g,'')
   .split('/').map(seg=>{let y132=seg.split(';')[0];
     // 132/8676: feed.html/feed.html.html/feed.js wie feed.
     for(let i132=0;i132<4;i132++){const z132=y132.replace(/\.+$/,'')
       .replace(/\.(?:html?|json|php\d?|aspx?|jsp|xml|txt|js|css|map)$/,'');
       if(z132===y132)break;y132=z132}
     return y132.replace(/\.+$/,'')})
   .filter(Boolean).join('/');
 // 124: komplett geloeschte Funktionen ehrlich 410 vor CSRF/DB
 // (Hats). Kern Dating/Chat/Live/Spiele/Profil/Wallet/Geschenke/
 // Support/Admin/News bleibt; users/<name> bleibt Profil.
 if(/^(auth\/social|social-login|sociallogin|social|oauth|oauth2|sso|openid|oidc|saml|feed|videos?|comments?|kommentare?|like|likes|upload|media|studio|create|highlights?|posts?|beitraege|beitrag|stories|story|reels?|shorts|shortvideos|kurzvideos?|clips?|videoclips|video-clips|explore|entdecken|foryou|for-you|newsfeed|timeline|pinwand|videochat|video-chat|videocall|video-call|calls?|anruf|videoanruf|hochladen|videoupload|uploadvideo|erstellen|reposts?|telefonat|facetime|face-time|zoom|skype|videotelefonie|videotelefonat|anrufen|sprachanruf|telefonanruf|audiocall|audio-call|google-meet|creators?|confirm-device-change|profile-videos|own-videos|my-videos|ownvideos|myvideos|video-upload|upload-video|create-menu|captcha|turnstile|recaptcha|hcaptcha|gesicht-filter|signin|sign-in|oauth2callback|sso-login|openid-connect)\d*(\/|$)/.test(gone111) // 125/7962 + 132/8676
   ||/^auth\/(social|social-login|oauth|oauth2|sso|openid|google|facebook|apple|tiktok|instagram|microsoft|github|discord|x|twitter|twitch|spotify|telegram|linkedin|snapchat|reddit|steam|paypal|signal|whatsapp|zoom|skype)(\/|$)/.test(gone111)
   ||/^(google|facebook|apple|tiktok|instagram|microsoft|github|discord|twitter|twitch|spotify|telegram|linkedin|snapchat|reddit|steam|paypal|signal|whatsapp|zoom|skype|x)-login(\/|$)/.test(gone111)
   ||/^login\/(google|facebook|apple|tiktok|instagram|microsoft|github|discord|x|twitter|twitch|spotify|telegram|linkedin|snapchat|reddit|steam|paypal|signal|whatsapp|zoom|skype)(\/|$)/.test(gone111)
   ||/^(signin|sign-in)(-with)?-(google|facebook|apple|tiktok|instagram|microsoft|github|discord|x|twitter|twitch|spotify|telegram|linkedin|snapchat|reddit|steam|paypal|signal|whatsapp|zoom|skype)(\/|$)/.test(gone111) // 132/8676
 ||/^(login|auth)-(google|facebook|apple|tiktok|instagram|microsoft|github|discord|x|twitter|twitch|spotify|telegram|linkedin|snapchat|reddit|steam|paypal|signal|whatsapp|zoom|skype)(\/|$)/.test(gone111) // 133
 ||/^(loginwith|signinwith)(google|facebook|apple|tiktok|instagram|microsoft|github|discord|x)(\/|$)/.test(gone111) // 133
   ||/^(google|facebook|apple|tiktok|instagram|microsoft|github|discord|twitter|twitch|spotify|telegram|linkedin|snapchat|reddit|steam|paypal|signal|whatsapp|zoom|skype|x)-(signin|sign-in)(\/|$)/.test(gone111) // 132/8676
   ||/^me\/(videos|profile-videos|highlights)(\/|$)/.test(gone111)
   ||/^profile\/(videos|video|highlights|posts|beitrag|kommentare)(\/|$)/.test(gone111) // 125 profile/videos war 503
   ||(/^admin\/content(\/|$)/.test(gone111)&&gone111!=='admin/content/voice-audio')
   ||/^users\/[^/]+\/(videos|video|highlights|posts|beitrag|kommentare)(\/|$)/.test(gone111))
  return json({ok:false,code:'feature_removed',error:'Entfernt.'},410);
 // 142/9699: Rest-Aliase + geloeschtes Segment unter
 // Kern-Praefix ehrlich 410 vor CSRF/DB (war 503).
 if(/^(feeds|videochats|youtubes|socials|my-videos-app|video-upload-app|upload-video-app|face-filters-app|google-login-app|login-google-app)(\/|$)/.test(gone111)
   ||/^(google|facebook|apple|tiktok|instagram|microsoft|github|discord|twitter|twitch|spotify|telegram|linkedin|snapchat|reddit|steam|paypal|signal|whatsapp|zoom|skype|x)-(login|signin|sign-in)-(app|beta|alpha|pro|plus|new|test|dev)(\/|$)/.test(gone111)
   ||/^(login|auth|signin|sign-in)-(google|facebook|apple|tiktok|instagram|microsoft|github|discord|twitter|twitch|spotify|telegram|linkedin|snapchat|reddit|steam|paypal|signal|whatsapp|zoom|skype|x)-(app|beta|alpha|pro|plus|new|test|dev)(\/|$)/.test(gone111)
   ||/^(live|games|game-rooms|support|admin)\/(feed|videochat|video-chat|social|social-login|youtube|create-menu|captcha|turnstile)(\/|$)/.test(gone111))
  return json({ok:false,code:'feature_removed',error:'Entfernt.'},410);
 // 126/8082: Segment-Aliase wie Router (me/feed, dating/
 // create, me/social, upload/x, media, telefonat u. a.
 // waren direkt 503 statt 410). Kern-Ausnahmen wie Router.
 {const segs126=gone111.split('/').filter(Boolean);
  const GONE126=new Set(['highlights','highlight','stories','story',
   'posts','post','beitraege','beiträge','reels','reel','beitrag',
   'kommentare','kommentar','videos','video','feed','create',
   'explore','entdecken','foryou','for-you','newsfeed','timeline',
   'pinwand','studio','upload','media','videochat','video-chat',
   'videocall','video-call','anruf','videoanruf','social','oauth',
   'oauth2','sso','social-login','sociallogin','openid','oidc',
   'saml','shortvideos','kurzvideo','kurzvideos','clip','clips',
   'videoclips','video-clips','hochladen','videoupload',
   'uploadvideo','erstellen','meine-videos','meine-beitraege',
   'profilvideos','profil-videos','repost','reposts','telefonat',
   'facetime','face-time','zoom','skype','videotelefonie',
   'my-feed','news-feed','discover-feed','fyp','creator-studio','zoom-meeting','teams','teams-call','microsoft-teams','webex','gotomeeting','shorts-app','create-menu', // 135/8972
   'videotelefonat','anrufen','sprachanruf','telefonanruf',
   'audiocall','audio-call','google-meet','creator','creators','meet','telefonieren','voicechat','voice-chat','sprachchat','audiochat','audio-chat','auth']);
  const name126=i=>(segs126[0]==='users'&&i===1)
   ||(segs126[0]==='profile'&&['avatar','banner'].includes(segs126[1])&&i===2);
  if(!['live','games','game-rooms','support','admin'].includes(segs126[0])
   &&segs126.some((seg,i)=>!name126(i)&&!(segs126[0]==='me'&&segs126[1]==='creator')&&(GONE126.has(seg) /*147/10155*/
     ||((seg==='like'||seg==='likes')&&gone111!=='dating/likes')
     ||seg==='comment'||seg==='comments'
     ||((seg==='call'||seg==='calls')
       &&!/^(dating\/)?matches\/\d+\//.test(gone111))
     ||/^(video-?hochladen|beitrag-?erstellen|neuer-?beitrag|video-?erstellen|create-?video|video-?create)$/.test(seg)
     ||/^(google|facebook|apple|tiktok|instagram|microsoft|github|discord|twitter|twitch|spotify|telegram|linkedin|snapchat|reddit|steam|paypal|signal|whatsapp|zoom|skype|x)-login\d*$/.test(seg) // 135
     ||/^(oauth|sso|openid)-(google|facebook|apple|tiktok|instagram|microsoft|github|discord|x)\d*$/.test(seg)) // 135 oauth-google
     &&!(segs126[0]==='profile'
       &&['social','oauth','oauth2','sso'].includes(seg))))
   return json({ok:false,code:'feature_removed',error:'Entfernt.'},410);}
 if(gone111==='stats'||gone111.startsWith('stats/'))
  return json({ok:false,code:'stats_removed',error:'Diese Statistik gibt es nicht mehr. Eigene Zahlen stehen unter Mein Profil.',redirect:'/api/me/stats'},410);
 if(gone111==='profiles'||gone111.startsWith('profiles/'))
  return json({ok:false,code:'profiles_removed',error:'Bitte Dating-Entdecken verwenden.',redirect:'/api/dating/discover'},410);
 if(gone111==='location'||gone111.startsWith('location/'))
  return json({ok:false,code:'dating_location_only',error:'Standort nur grob im Dating.',redirect:'/api/dating/location'},410);
 if(/^(upload\d*|videos\/upload\d*)(\/|$)/.test(gone111)) // 119/7379 upload2/videos/upload2
  return json({ok:false,code:'upload_disabled',error:UPLOAD_DISABLED_ERROR},503);
 if(/^(topup\d*|shop\/topup\d*)(\/|$)/.test(gone111) // 119/7379 topup2
   ||/^(paypal|stripe|payout|payouts|create-paypal-order|paypal-return|create-checkout-session|stripe-webhook|request-payout)\d*(\/|$)/.test(gone111)
   ||gone111==='admin/payouts'||gone111.startsWith('admin/payouts/'))
  return json({ok:false,code:'topup_not_activated',error:'Echtgeld-Aufladung ist noch nicht aktiviert. Kaufen geht aktuell mit Coins oder Diamanten im Shop. Es wurde nichts abgebucht und nichts gutgeschrieben.'},410);
 if(/^(templates|vorlagen)(\/|$)/.test(gone111)
   ||(gone111.startsWith('youtube/')&&gone111.split('/').slice(1).some(seg=>/(template|vorlage|filter|effect|effekt|sticker|gesichts|facefilter|beauty|overlay|transition|uebergang)/.test(seg.replace(/\.[a-z0-9]+$/,'').replace(/[-_+.]/g,'')))))
  return json({ok:false,code:'youtube_templates_removed',error:'Filter/Vorlagen entfernt.'},410);
 // 112 (6689): siehe Kopf. Vor CSRF/DB wie gone111, damit die
 // ehrliche Antwort auch ohne DB/Session kommt; echte Routen
 // (live/*, games-Engine ueber Live, studio, shop/catalog|
 // purchase, dating/location, support/*, admin/*) unberuehrt.
 if(/^(filters?|filterapp|effektapp|beautyapp|effekte?|effects?|vorlagen?|templates?|stickers?|editor)\d*(\/|$|\.|[-_])/.test(gone111) // 118: filterapp
   ||/^(?:live|youtube|create|studio|profile|dating|chat|games?)\/(?:face[-_]?filters?|beauty[-_]?filters?|gesichts?[-_]?filters?|filters?|effekte?|effects?|vorlagen?|templates?|stickers?|overlays?|transitions?|uebergaenge|uebergang)\d*(\/|$|\.|[-_])/.test(gone111)
   ||/^(?:face[-_]?filters?|beauty[-_]?filters?|gesichts?[-_]?filters?|overlays?|transitions?|uebergaenge|uebergang)\d*(\/|$|\.|[-_])/.test(gone111)
   // 125/7968: Nutzername-Segment bleibt Profil (users/filter
   // war 410), skin plain wie beauty.
   ||gone111.split('/').some((seg,i)=>!((gone111.split('/')[0]==='users'&&i===1)
      ||(gone111.split('/')[0]==='profile'
        &&['avatar','banner'].includes(gone111.split('/')[1])&&i===2))
     &&/^(?:filters?|filterapp|effektapp|beautyapp|face[-_]?filters?|beauty[-_]?filters?|gesichts?[-_]?filters?|effekte?|vorlagen?|templates?|stickers?|ar[-_]?filters?|skin[-_]?filters?|camera[-_]?filters?|kamera[-_]?filters?|apply[-_]?filters?|beauty|beauty[-_]?mode|face[-_]?beauty|skin|skin[-_]?mode)\d*$/.test(seg))) // 118 filterapp-Segment // 117/116 (live/gifts/effects bleibt echt)
  return json({ok:false,code:'youtube_templates_removed',error:'Filter/Vorlagen entfernt.'},410); // 113: auch kodiert/Punkt/live/* (live/gifts/effects bleibt echt)
 if(/^(create\/video|videos\/create|media\/upload|videos\/[1-9]\d*\/upload)(\/|$)/.test(gone111))
  return json({ok:false,code:'upload_disabled',error:UPLOAD_DISABLED_ERROR},503);
 if(/^(shop\/checkout|checkout|payments?|wallet\/topup|coins\/buy|buy-coins|diamonds\/buy|buy-diamonds)\d*(\/|$)/.test(gone111)) // 119/7379 checkout2
  return json({ok:false,code:'topup_not_activated',error:'Echtgeld-Aufladung ist noch nicht aktiviert. Kaufen geht aktuell mit Coins oder Diamanten im Shop. Es wurde nichts abgebucht und nichts gutgeschrieben.'},410);
 if(gone111!=='dating/location'&&(/^(nearby[-_]?(users?|people|persons?|profiles?|members?|leute|nutzer|personen)|(users?|people|persons?|profiles?|members?|leute|nutzer|personen)[-_]nearby|in[-_]?der[-_]?naehe|umkreis|suchradius|radius|gps|coordinates?|koordinaten|geolocation|standort|standort-live|live-location|geo|latlng|lat-lng|latitude|longitude|position|meine-position|my-location|user-location|profile-location|location|distance|distanz|entfernung|map|karte)\d*(\/|$|[-_.])/.test(gone111)||gone111.split('/').some((seg,i)=>!(gone111.split('/').length===2&&gone111.split('/')[0]==='users'&&i===1)
     &&/^(?:nearby[-_]?(users?|people|persons?|profiles?|members?|leute|nutzer|personen)|(users?|people|persons?|profiles?|members?|leute|nutzer|personen)[-_]nearby|in[-_]?der[-_]?naehe|umkreis|suchradius|radius|location|gps|coordinates?|koordinaten|geolocation|latlng|lat-lng|latitude|longitude|standort|position|distance|distanz|entfernung|map|karte)\d*$/.test(seg)))) // 117/116 + 125 users/location=Nutzername
  return json({ok:false,code:'dating_location_only',error:'Standort nur grob im Dating.',redirect:'/api/dating/location'},410);
 if(/^(roulette|slot|slots|bingo|poker|schach|chess|blackjack|wuerfelspiel|ratespiel|guess-game)(\/|$)/.test(gone111))
  return json({ok:false,code:'game_rebuilding',error:liveGamesError()},410);
  // 114 (6889): Alt-Routen-Varianten ehrlich statt DB-503/404.
  if(/^(video|story|stories|reel|reels|short|shorts|live|profile|avatar)\/upload(\/|$)/.test(gone111)
    ||/^(reels|shorts)(\/create)?$/.test(gone111))
    return json({ok:false,code:'upload_disabled',error:UPLOAD_DISABLED_ERROR},503);
  if(/^(games|game)\/(roulette|slot|slots|bingo|poker|schach|chess|blackjack|wuerfelspiel|ratespiel|guess-game)(\/|$)/.test(gone111))
    return json({ok:false,code:'game_rebuilding',error:liveGamesError()},410);
  if(/^(shop\/(paypal|stripe|checkout|topup|buy|coins|diamonds)|wallet\/(buy|topup|checkout|paypal|stripe)|coins\/(buy|topup|checkout)|diamonds\/(buy|topup)|buy\/(coins|diamonds))\d*(\/|$)/.test(gone111)) // 119/7379 wallet/buy2
    return json({ok:false,code:'topup_not_activated',error:'Echtgeld-Aufladung ist noch nicht aktiviert. Kaufen geht aktuell mit Coins oder Diamanten im Shop. Es wurde nichts abgebucht und nichts gutgeschrieben.'},410);
  if(/^(groups|group|rooms|room|chat-rooms|chatroom|gruppenchat|groupchat|dating)\/(report|block)$/.test(gone111)
    ||/^(report|block)\/(group|groups|room|rooms|chat|dating|user)$/.test(gone111)){
    const isBlock114=gone111.includes('block');
    return json({ok:false,code:'route_moved',error:isBlock114?'Blockieren geht direkt über Blockieren am Profil. Hier wurde niemand blockiert.':'Melden geht direkt über Melden am Profil oder im Raum. Hier wurde keine Meldung gesendet.',redirect:isBlock114?'/api/block':'/api/report'},410);
  }
 // 115 (6986): YouTube komplett raus - jede Variante ehrlich
 // 410 vor Auth/CSRF/DB statt 404/voice_only (Filter/Vorlagen
 // oben schon youtube_templates_removed).
 if(/^(youtube|yt|youtu-be|youtube-app|you-tube|yt-app|youtubeapp|ytube|youtube\d|youtube-music|youtube-musik|yt-music|ytmusik|ytmusic|youtubemusic|youtubeshorts|ytshorts|yt-shorts|youtube-shorts|yt-premium|youtube-premium)(\/|$|[-_.+])/.test(gone111)
   ||/^(ytmusic|you-tube|ytube|youtubevideos|ytvideos|myyoutube|youtu\.be|ytshorts|yt-shorts)\d*(\/|$|[-_.+])/.test(gone111) // 118: ytshorts2
   // 125/7968: users/youtube bleibt Profil wie im Router.
   ||gone111.split('/').some((seg,i)=>!((gone111.split('/')[0]==='users'&&i===1)
      ||(gone111.split('/')[0]==='profile'
        &&['avatar','banner'].includes(gone111.split('/')[1])&&i===2))
     &&(/(?:youtube|youtu\.be)/.test(seg)||/^(?:yt|ytmusic|ytube|ytvideos|ytshorts)\d*$/.test(seg)))) // 118 ytshorts-Segment // 117/116
  return json({ok:false,code:'youtube_removed',error:'YouTube entfernt.'},410);
 // 123/7786: entferntes erstes Segment normalisiert (Trenner raus,
 // Leet 0/1/3/4, Ziffern-Suffix raus) ehrlich 410 statt DB-503:
 // filterkamera/filtergesicht/greenscreen/chromakey/wallpaper/
 // hintergrund/backgrounds/beautymode/youtub3/filt3r/vorlag3n/
 // eff3kt/shortss/filterr/templatee. Nur erstes Segment, damit
 // Nutzername-Segmente (users/filterkamera) Profil bleiben.
 {const seg123=(gone111.split('/')[0]||'').replace(/[-_.+]/g,'')
   .replace(/0/g,'o').replace(/1/g,'i').replace(/3/g,'e').replace(/4/g,'a')
   .replace(/\d+$/,'');
  if(['youtube','yt','shorts','shortss','filter','filters','filterr',
      'filterkamera','filtercamera','filtergesicht','filterface',
      'vorlage','vorlagen','template','templates','templatee',
      'effekt','effekte','effect','effects','sticker','stickers',
      'overlay','overlays','transition','transitions','uebergang',
      'uebergaenge','beautymode','greenscreen','chromakey','chroma',
      'wallpaper','wallpapers','hintergrund','hintergruende',
      'background','backgrounds','gesichtsfilter','facefilter',
      'beautyfilter'].includes(seg123))
   return json({ok:false,code:'youtube_templates_removed',error:'Filter/Vorlagen entfernt.'},410);}
 // 112 (6683): Text ausserhalb Live/Spiele ehrlich voice_only
 // auch unter den uebrigen Alt-Praefixen (war 404 nach Auth).
 // Nur Mutationen mit Text-Segment; GET, Voice, Live, Spiele,
 // Support (Meldung ans Team), Admin, Auth und Dating (dort
 // Bot-/Profil-Codes) bleiben wie sie sind.
 if(request.method!=='GET'&&/^(rooms|groups|group|gruppen|chat|chat-rooms|chatroom|gruppenchat|groupchat|inbox|postfach|friends|freunde|freund|freundschaft|freundschaften|kontakte|kontakt|partner|date|dates|swipe|likes|followers|following|follower|community|forum|board|wall|pinwand|gaestebuch|guestbook|fragen|qna|bekannte|match|matches|kommentare|nachrichten|comments|messages|voice|friend-voice|match-voice|stories|posts|feed|videos|youtube|notifications|users|profile|me|channels|events|polls|dm|direct|private|privat|conversation|conversations|thread|threads|reply|replies|antwort|antworten)\//.test(gone111) // 120/7488 Freundschaft/Kontakte/Forum/Pinwand/Gaestebuch/Fragen-Text ehrlich voice_only statt 404/503 // 116/114: Text-Varianten ehrlich voice_only
    &&gone111.split('/').slice(1).some(seg=>['text','message','messages','comment','comments','kommentar','kommentare','nachricht','nachrichten','textnachricht','textnachrichten','schreiben','send','senden','abschicken','send-text','text-message','message-text','chat-message','direct-message','private-message','dm-text','texten','chatten','write','schreib','tippen','keyboard','chat-text','text-chat','sms','typing','tastatur','txt','texting','schreibnachricht','send-message','message-send','nachricht-senden','eingabe','chatnachricht','privatnachricht','direktnachricht','kurznachricht','beitrag','textbeitrag','chatbeitrag','posten','kommentieren','reply','replies','antwort','antworten'].includes(seg.replace(/\.[a-z0-9]+$/,'').replace(/\d+$/,'')))) // 120/7488 Antwort/Beitrag/Kommentieren-Text voice_only // 119/7378 text2
  return json({ok:false,code:'voice_only',error:'Hier geht nur Sprachnachricht. Text wurde nicht gesendet.'},400);
 // 117 (7186): Text unter Voice-Praefix (sprachnachricht/audio/
 // chat-/room-/group-/dating-voice) ehrlich voice_only statt
 // CSRF/404; Senden der Sprachnachricht selbst (send/voice)
 // und Live-Text bleiben unberuehrt.
 if(request.method!=='GET'&&/^(sprachnachricht|sprachnachrichten|audio|audionachricht|chat-voice|room-voice|group-voice|dating-voice|voice-message|voice-messages)\//.test(gone111)
    &&gone111.split('/').slice(1).some(seg=>['text','message','messages','nachricht','nachrichten','textnachricht','txt','typing','tastatur','keyboard','schreiben','tippen','texten','chatten','sms'].includes(seg.replace(/\.[a-z0-9]+$/,'').replace(/\d+$/,'')))) // 119/7378 text2
  return json({ok:false,code:'voice_only',error:'Hier geht nur Sprachnachricht. Text wurde nicht gesendet.'},400);
 if(request.method!=='GET'&&(/^dating\/(messages|chat)\/(text|antwort|antworten|reply|replies|chatnachricht|privatnachricht|direktnachricht|kurznachricht|beitrag|kommentieren|posten|nachricht|textnachricht)\d*$/.test(gone111)||/^dating\/(antwort|antworten|reply|replies|chatnachricht|privatnachricht|direktnachricht|kurznachricht|beitrag|kommentieren|posten|nachricht|textnachricht)\d*(\/|$)/.test(gone111))) // 120/7488 Dating-Antwort/Beitrag voice_only // 119/7378
  return json({ok:false,code:'voice_only',dating_voice_only:true,error:'Im Dating geht nur Sprachnachricht. Text wurde nicht gesendet.'},400);
 // 125/7964: whatsapp/message + dm/nachricht/tippen/typing
 // oben voice_only statt DB-503 (Live/Spiele/Support/Admin
 // Text bleibt, deren Praefixe stehen hier nicht).
 if(request.method!=='GET'
    &&(/^(whatsapp|dm|private-message)\/(message|messages|chat|dm|nachricht|nachrichten|beitrag|antwort|reply|typing|schreiben|schriftlich|chatten|texten|kurzmitteilung|tippen|text|note|notiz|text-message|send-text)\d*$/.test(gone111)
      ||/^(dm|nachricht|nachrichten|tippen|typing|tastatur|private-message|direktnachricht|kurznachricht|textnachricht)\d*$/.test(gone111)))
  return json({ok:false,code:'voice_only',error:'Hier geht nur Sprachnachricht. Text wurde nicht gesendet.'},400);
 // 125/7968: doppelte Menues/Aliase auch direkt 410 statt
 // DB-503 (Router tat es schon; messages nur GET, Text-
 // Mutationen oben voice_only, chat-rooms/games/live echt).
 // 126/8087 Kern-Fix: GET inbox + GET messages?match_id +
 // POST messages/read sind Frontend-Match-Chat (Handler
 // unten), waren seit 124/125 faelschlich 410/voice_only.
 if(/^(chat|chats|chatroom|chatrooms|game|spiel|spiele|game-room|spielraum|livestream|livestreams|live-rooms|stream|streams|dating-app|menu|menue|navigation|nav)(\/|$)/.test(gone111)
    ||['home/menu','me/menu','profile/menu'].includes(gone111)
    ||/^chat-rooms\/(chatliste|inbox|threads)(\/|$)/.test(gone111)
    ||gone111==='chat-rooms/whatsapp/group')
  return json({ok:false,code:'feature_removed',error:'Entfernt.'},410);
 // 135/8980: Support/Bug-Report lebt in app.js (Fehler-
 // protokoll Admin, idempotent/Rate-Limit) - direkt hier
 // ehrlich dorthin statt DB-503/404, nichts gespeichert.
 if(/^(support|admin\/support)\/(bug-reports?|report|fehlerdatei|fehlerliste)(\/|$)/.test(gone111)
    ||/^(bug-reports?|fehlerdatei|fehlerliste)(\/|$)/.test(gone111))
  return json({ok:false,code:'route_moved',error:'Bitte Support in der App nutzen.',redirect:gone111.startsWith('admin/')?'/api/admin/support/bug-reports':'/api/support/bug-reports'},404); // 138/9263 Singular/Alias + Admin-Ziel ehrlich
 if(request.method!=='GET'&&!csrfOk(request,url,env))return json({ok:false,code:'csrf',error:'Ungültige Herkunft'},403);
 // location-info braucht keine DB: nur die eigene Cloudflare-Stadt des Aufrufers.
 if(request.method==='GET'&&path==='location-info'){const city=serverCity(request);return json(city?{ok:true,city,city_detected:true}:{ok:true,city:null,city_detected:false,message:CITY_UNDETECTED_ERROR})}
 if(!env.DB)return json({ok:false,code:'temporarily_unavailable',error:'Gerade nicht möglich. Bitte gleich noch einmal versuchen.' /* 88/4262 */},503);
 try{
  // Snapshot 54 (KI8): Health ehrlich - echte DB-Probe statt hart
  // 'connected', bei DB-Ausfall 503 (Router schickt /api/health an
  // app.js, dies ist die direkte Legacy-Variante). media_storage
  // ehrlich wie upload_enabled (Video-Upload entfernt).
  if(request.method==='GET'&&(path===''||path==='health')){
    // Snapshot 57 (KI8): wie app.js - Kern-Tabellen pruefen und
    // E-Mail nur melden, wenn sie mit gueltiger APP_ORIGIN (https
    // oder lokales Dev) wirklich Bestaetigungslinks senden kann.
    const checks={users:false,sessions:false,profiles:false,wallets:false,email_tokens:false,rate_limits:false};
    try{const rows=(await env.DB.prepare("SELECT name FROM sqlite_master WHERE type='table' AND name IN ('users','sessions','profiles','wallets','email_tokens','rate_limits')").all()).results||[];
     for(const r of rows)if(r.name in checks)checks[r.name]=true;
     if(checks.users)await env.DB.prepare('SELECT 1 AS c FROM users LIMIT 1').first();
    }catch(e){for(const k of Object.keys(checks))checks[k]=false}
    const db=Object.values(checks).every(Boolean);
    let emailReady=false;try{const u=new URL(String(envValue(env,'APP_ORIGIN')||'').replace(/\/$/,''));emailReady=emailConfigured(env)&&(u.protocol==='https:'||u.hostname==='localhost'||u.hostname==='127.0.0.1')}catch(e){}
    return json({ok:db,app:'Flivanto',db,checks,database:db?'connected':'unavailable',shop_enabled:true,topup_enabled:false,effects_enabled:true,gift_sending_enabled:false,live_enabled:true,live_gift_sending_enabled:true,gifts_live_only:true,visibility_requests_enabled:VISIBILITY_REQUESTS_ENABLED,live_effects_enabled:true,video_boost_enabled:false,upload_enabled:false,media_storage:false,profile_image_upload_enabled:true,email_verification:emailReady,games:availableLiveGames(),captcha:false,human_checkbox_only:true,age_min:18,age_max:120,multi_device:true,social_login:[]},db?200:503)}
  await ensureSearchBuildTables(env);
  if(request.method==='GET'&&path==='profiles'){return json({ok:false,error:'Bitte Dating-Entdecken verwenden'},410)}
  if(request.method==='GET'&&path==='me'){
    // Altbestand ohne gueltiges Geburtsdatum ist nicht eingeloggt
    // (Runde 20): requireAdult statt requireUser, sonst bekaeme eine
    // alte Session weiter E-Mail/Stadt/Daten ueber selfUser.
    const auth=await requireAdult(request,env,{allowSuspended:true});if(auth.error)return auth.error; // 116: Sperr-Anzeige bleibt offen
    return json({ok:true,user:selfUser(auth.user)});
  }
  {const sb=await handleSearchBuild(request,env,url,path);if(sb)return sb}
  if(path==='me/profile'){
    // Eigenes Profil echt laden/speichern (Runde 15). Identitaet nur aus
    // der Session; CSRF greift global fuer Nicht-GET. Antwort enthaelt
    // immer die kanonisch gespeicherten Werte aus der DB.
    if(request.method!=='GET'&&request.method!=='PATCH')
      return json({ok:false,code:'method_not_allowed',error:'Diese Aktion ist für das Profil nicht erlaubt.'},405);
    const auth=await requireAdult(request,env);if(auth.error)return auth.error;
    await ensureDatingTables(env);
    const me=auth.user.id;
    if(request.method==='GET'){
      const loaded=await loadOwnProfile(env,me);
      if(!loaded)return json({ok:false,error:'Profil nicht gefunden'},404);
      return json({ok:true,can_see_dating_test_profiles:isMainAdmin(auth.user)&&adminModeOn(auth.user)&&!strictBot104(auth.user.is_test_bot) /*153/11941*/,profile:profileEditView(loaded.u,loaded.p,strictBot104(auth.user.is_test_bot))}); /*144 Shell-Nav TEST nur Haupt-Admin+Modus*/
    }
    if(!await rateLimit(env,me,'profile_edit',20,'minute'))
      return json({ok:false,code:'rate_limited',error:'Zu viele Änderungen in kurzer Zeit. Bitte kurz warten.'},429);
    const parsed=await readProfileJson(request);if(parsed.error)return parsed.error;
    if(parsed.body&&parsed.body.dating_visible===true&&strictBot104(auth.user.is_test_bot))
      return json({ok:false,code:'test_bot_not_dating',error:'Test-Bots nehmen nicht am Dating teil. Es wurde nichts gespeichert.'},403);
    const loaded=await loadOwnProfile(env,me);
    if(!loaded)return json({ok:false,error:'Profil nicht gefunden'},404);
    const checked=validateProfilePatch(parsed.body,{
      username:loaded.u.username,
      display_name:loaded.u.display_name,bio:loaded.u.bio||null,
      interests:loaded.p.interests||null,gender:loaded.p.gender||null,
      dating_visible:!strictBot104(auth.user.is_test_bot)&&hasDatingProfile(loaded.p)&&hasDatingLocation(loaded.p)&&strictFlag122(loaded.p.dating_visible),dating_profile_created:hasDatingProfile(loaded.p),has_dating_location:hasDatingLocation(loaded.p),
      show_city:isOptIn(loaded.p.show_city),
      show_distance:isOptIn(loaded.p.show_distance),
      friend_invite_dismissed:flagTrue(loaded.p.friend_invite_dismissed), // 130/8468
      avatar_url:safeStoredAvatarUrl(loaded.u.avatar_url,loaded.u.username),
      dating_suspended:!!loaded.p.dating_suspended},url);
    if(checked.error)return checked.error; // atomar: bei Fehler wird NICHTS gespeichert
    const n=checked.next;
    // 120/7462: Test-Bot bleibt 🤖-erkennbar, auch nach
    // eigenem Umbenennen (nie als echter Mensch auftreten).
    if('display_name' in parsed.body) // 138/9261 genau 1x/0x 🤖
      n.display_name=[...botName138(n.display_name,
        loaded.u.username,auth.user.is_test_bot)].slice(0,50).join('');
    if('display_name' in parsed.body&&isImpersonatingName(n.display_name,loaded.u.username)&&!isMainAdminName(auth.user))
      return json({ok:false,code:'name_reserved',error:'Dieser Name ist reserviert. Bitte wähle einen anderen. Es wurde nichts gespeichert.'},400);
    // Snapshot 51: Name/Bio/Interessen serverseitig moderieren.
    {const modText=[('display_name' in parsed.body?n.display_name:''),('bio' in parsed.body?(n.bio||''):''),('interests' in parsed.body?(n.interests||''):'' )].filter(Boolean).join(' ');
     const modErr=await moderateLiveText(env,auth.user,modText,'profile','Das Profil wurde nicht gespeichert.');if(modErr)return modErr}
    // 130/8468: Wegklicken im selben atomaren Batch in DB.
    if('friend_invite_dismissed' in parsed.body)
      await env.DB.prepare(`CREATE TABLE IF NOT EXISTS user_ui_preferences (
        user_id INTEGER PRIMARY KEY REFERENCES users(id) ON DELETE CASCADE,
        friend_invite_dismissed INTEGER NOT NULL DEFAULT 0 CHECK(friend_invite_dismissed IN (0,1)),
        updated_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP)`).run();
    const batchResults=await env.DB.batch([
      env.DB.prepare('UPDATE users SET display_name=?,bio=?,avatar_url=? WHERE id=?')
        .bind(n.display_name,n.bio,n.avatar_url,me),
      env.DB.prepare(`INSERT INTO profiles (user_id,interests,gender,dating_visible,show_city,show_distance,last_active_at)
          VALUES (?,?,?,?,?,?,CURRENT_TIMESTAMP)
          ON CONFLICT(user_id) DO UPDATE SET interests=excluded.interests,
            gender=excluded.gender,dating_visible=excluded.dating_visible,
            show_city=excluded.show_city,show_distance=excluded.show_distance,
            last_active_at=CURRENT_TIMESTAMP`)
        .bind(me,n.interests,n.gender,n.dating_visible?1:0,n.show_city?1:0,n.show_distance?1:0),
      // Dating aus = Matches/Chats sofort aufloesen (auch Altbestand,
      // falls Dating schon aus war und noch aktive Matches existieren).
      ...(n.dating_visible?[]:[dissolveMatchesStmt(env,me)]),
      ...('friend_invite_dismissed' in parsed.body?[env.DB.prepare(
        `INSERT INTO user_ui_preferences (user_id,friend_invite_dismissed,updated_at)
         VALUES (?,?,CURRENT_TIMESTAMP)
         ON CONFLICT(user_id) DO UPDATE SET
           friend_invite_dismissed=excluded.friend_invite_dismissed,
           updated_at=CURRENT_TIMESTAMP`).bind(me,n.friend_invite_dismissed?1:0)]:[]),
    ]);
    const matchesDissolved=n.dating_visible?0:((batchResults[2]&&batchResults[2].meta&&batchResults[2].meta.changes)||0);
    // Alt-Felder synchron halten, damit kein Leser (app.js-Fallback)
    // einen veralteten Stadt-/Distanz-Stand sieht.
    try{await env.DB.prepare('UPDATE users SET show_city=?,show_distance=? WHERE id=?').bind(n.show_city?1:0,n.show_distance?1:0,me).run()}catch(e){}
    const after=await loadOwnProfile(env,me);
    if(!after)return json({ok:false,code:'temporarily_unavailable',error:'Profil gerade nicht verfügbar. Bitte gleich noch einmal versuchen.'},503);
    // 130/8468: Erfolg nur, wenn DB-Stand echt der gewuenschte ist.
    if('friend_invite_dismissed' in parsed.body
       &&flagTrue(after.p.friend_invite_dismissed)!==n.friend_invite_dismissed)
      return json({ok:false,code:'preference_not_saved',error:'Einstellung konnte nicht gespeichert werden. Bitte erneut versuchen.'},409);
    return json({ok:true,profile:profileEditView(after.u,after.p,strictBot104(auth.user.is_test_bot)),matches_dissolved:matchesDissolved});
  }
  if(path==='me/bubble-design'||path==='me/message-bubble-design'){
    // Eigenes Nachrichtenblasen-Design fuer alle Chats (Snapshot 22).
    // Nur Session-Identitaet, 18+ wie ueberall; CSRF greift global.
    // Speichern wirkt nur auf danach gesendete Nachrichten (Snapshot
    // an der Nachricht), alte Nachrichten bleiben unveraendert.
    const auth=await requireAdult(request,env);if(auth.error)return auth.error;
    await ensureBubbleDesignColumns(env);const me=auth.user.id;
    if(request.method==='GET')return json({ok:true,...await bubbleDesignView(env,me)});
    if(request.method!=='PUT'&&request.method!=='PATCH'&&request.method!=='POST')
      return json({ok:false,code:'method_not_allowed',error:'Diese Aktion ist für das Nachrichtenblasen-Design nicht erlaubt.'},405);
    if(!await rateLimit(env,me,'bubble_design',20,'minute'))
      return json({ok:false,code:'rate_limited',error:'Zu viele Änderungen in kurzer Zeit. Bitte kurz warten.'},429);
    const body=await safeBody(request);
    if(!body||typeof body!=='object'||Array.isArray(body))
      return json({ok:false,code:'bubble_design_invalid',error:'Bitte ein gültiges Nachrichtenblasen-Design wählen.'},400);
    // Snapshot 84 (KI8, 3874/3877): Wrapper-Felder apply_to_old/
    // Dauer/Empfaenger wurden still ignoriert - Design galt nur
    // fuer neue Nachrichten, dauerhaft, nur fuer mich.
    if(['apply_to_old','apply_to_existing','duration','duration_days','expires_at','recipient_id','recipient_user_id'].some(f=>body[f]!==undefined&&body[f]!==null&&body[f]!==false))
      return json({ok:false,code:'bubble_design_unsupported',error:'Das Design gilt nur für danach gesendete Nachrichten, ohne Dauer und nur für dich. Es wurde nichts gespeichert.'},400);
    const input=Object.prototype.hasOwnProperty.call(body,'bubble_design')?body.bubble_design
      :Object.prototype.hasOwnProperty.call(body,'design')?body.design:body;
    const checked=normalizeBubbleDesign(input);
    if(!checked.ok)return json({ok:false,code:'bubble_design_invalid',error:checked.error},400);
    const stored=checked.design?JSON.stringify(checked.design):null;
    // Design + Gueltig-ab atomar in einem UPDATE: Nachrichten vor diesem
    // Zeitpunkt tragen ihre alte Kopie, danach gesendete die neue.
    await env.DB.prepare("UPDATE users SET bubble_design=?,bubble_design_valid_from=CURRENT_TIMESTAMP WHERE id=?").bind(stored,me).run();
    return json({ok:true,...await bubbleDesignView(env,me)});
  }
  if(path==='me/visibility'){
    const auth=await requireAdult(request,env);if(auth.error)return auth.error;
    await ensureVisibilityColumns(env);const me=auth.user.id;
    if(request.method==='GET'){const r=await env.DB.prepare('SELECT account_visibility FROM profiles WHERE user_id=?').bind(me).first();let v=r?.account_visibility;if(!v){try{const u=await env.DB.prepare('SELECT visibility FROM users WHERE id=?').bind(me).first();if(['public','followers','private'].includes(u?.visibility))v=u.visibility}catch(e){}}return json({ok:true,account_visibility:v||'public',visibility_requests_enabled:true})}
    if(request.method!=='PATCH'&&request.method!=='POST')return json({ok:false,error:'Methode nicht erlaubt'},405);
    // Snapshot 60 (KI8, 1476): Sichtbarkeits-Wechsel war ungedrosselt
    // (public loest Auto-Accept aller Follow-Anfragen aus).
    if(!await rateLimit(env,me,'visibility',20,'minute'))
      return json({ok:false,code:'rate_limited',error:'Zu viele Änderungen in kurzer Zeit. Bitte kurz warten.'},429);
    const body=await safeBody(request);const v=body.account_visibility;
    // Snapshot 83 (KI8, 3774/3777): Sichtbarkeits-Dauer/Termin wurde
    // still ignoriert - Einstellung galt dauerhaft statt befristet.
    if(['duration','duration_days','duration_hours','expires_at','until_at','scheduled_at'].some(f=>body[f]!==undefined&&body[f]!==null))
     return json({ok:false,code:'visibility_duration_unsupported',error:'Sichtbarkeit gilt, bis du sie selbst änderst; eine Dauer gibt es nicht. Es wurde nichts geändert.'},400);
    if(!['public','followers','private'].includes(v))return json({ok:false,error:'Bitte öffentlich, nur Follower oder privat wählen.'},400);
    // 148/10227: Dezent an = privat; hier oeffentlich stellen
    // umging den Dezent-Modus (Dating/Suche sichtbar, Schalter an).
    if(v!=='private'){const priv148=await env.DB.prepare('SELECT discreet_mode FROM user_privacy146 WHERE user_id=?').bind(me).first().catch(()=>null);
     if(priv148&&(priv148.discreet_mode===1||priv148.discreet_mode===true))
      return json({ok:false,code:'discreet_active',error:'Dezent-Modus ist an (Profil privat). Bitte erst den Dezent-Modus ausschalten. Es wurde nichts geändert.'},409)}
    await env.DB.prepare(`INSERT INTO profiles (user_id,account_visibility,last_active_at) VALUES (?,?,CURRENT_TIMESTAMP) ON CONFLICT(user_id) DO UPDATE SET account_visibility=excluded.account_visibility,last_active_at=CURRENT_TIMESTAMP`).bind(me,v).run();
    try{await env.DB.prepare('UPDATE users SET visibility=? WHERE id=?').bind(v,me).run()}catch(e){}
    if(v==='public'){// Snapshot 67 (KI8, 2174): Auto-Accept nicht fuer Blockierte
    // (Chatraum-Block loescht Anfragen nicht) / Unberechtigte.
    const reqs=await env.DB.prepare(`SELECT fr.requester_id FROM follow_requests fr JOIN users u ON u.id=fr.requester_id WHERE fr.target_id=? AND fr.status='pending' AND ${eligibleTarget('u')} AND ${NO_BLOCK_WITH_ME.replaceAll('u.id','fr.requester_id')}`).bind(me,me,me).all();for(const r of reqs.results||[]){await env.DB.prepare('INSERT OR IGNORE INTO follows (follower_id,following_id) VALUES (?,?)').bind(r.requester_id,me).run();await env.DB.prepare("DELETE FROM follow_requests WHERE requester_id=? AND target_id=? AND status='pending'").bind(r.requester_id,me).run()}} // Snapshot 69 (2372): blanket-DELETE loeschte auch 'declined' -> 7-Tage-Ablehn-Schutz per public/private-Wechsel umgehbar
    return json({ok:true,account_visibility:v,visibility_requests_enabled:true});
  }
  if(path==='follow-requests'||path.startsWith('follow-requests/')){
    const auth=await requireAdult(request,env);if(auth.error)return auth.error;
    await ensureVisibilityColumns(env);const me=auth.user.id;
    if(request.method==='GET'){
      const incoming=await env.DB.prepare(`SELECT fr.requester_id AS user_id,u.username,u.display_name,u.avatar_url,u.is_test_bot,fr.created_at FROM follow_requests fr JOIN users u ON u.id=fr.requester_id WHERE fr.target_id=? AND fr.status='pending' AND ${eligibleTarget('u')} AND ${NO_BLOCK_WITH_ME.replaceAll('u.id','fr.requester_id')} ORDER BY fr.created_at DESC LIMIT 101`).bind(me,me,me).all();
      const outgoing=await env.DB.prepare(`SELECT fr.target_id AS user_id,u.username,u.display_name,u.avatar_url,u.is_test_bot,fr.created_at FROM follow_requests fr JOIN users u ON u.id=fr.target_id WHERE fr.requester_id=? AND fr.status='pending' AND ${eligibleTarget('u')} AND ${NO_BLOCK_WITH_ME.replaceAll('u.id','fr.target_id')} ORDER BY fr.created_at DESC LIMIT 101`).bind(me,me,me).all();
      const reqMap=rows=>(rows.results||[]).slice(0,100).map(x=>({...x,is_test_bot:strictBot104(x.is_test_bot),username:safeUsername(x.username),display_name:botName138(x.display_name,x.username,x.is_test_bot),avatar_url:safeStoredAvatarUrl(x.avatar_url,x.username)})); // 106: Bot erkennbar
      const inTrunc=(incoming.results||[]).length>100,outTrunc=(outgoing.results||[]).length>100;
      return json({ok:true,incoming:reqMap(incoming),outgoing:reqMap(outgoing),incoming_truncated:inTrunc,outgoing_truncated:outTrunc,truncated:inTrunc||outTrunc});
    }
    if(request.method!=='POST')return json({ok:false,error:'Methode nicht erlaubt'},405);
    // Snapshot 60 (KI8, 1476): Follow-Anfragen entscheiden war als
    // einzige Follow-Mutation ungedrosselt (follow selbst: 60/Min).
    if(!await rateLimit(env,me,'follow_requests',60,'minute'))
      return json({ok:false,code:'rate_limited',error:'Bitte kurz warten'},429);
    const body=await safeBody(request);const other=body.user_id,action=body.action;
    // Snapshot 83 (KI8, 3774/3777): follow_back/block wurden still
    // ignoriert - nur einseitig angenommen bzw. nicht blockiert.
    if(body.follow_back===true||body.block===true||body.block_target===true)
     return json({ok:false,code:'follow_request_unsupported',error:'Annehmen folgt nicht automatisch zurück und blockiert niemanden. Bitte getrennt folgen/blockieren. Es wurde nichts geändert.'},400);
    // Snapshot 85 (KI8, 3974/3977): message/mute/report wurden
    // still ignoriert - nur angenommen/abgelehnt, keine Nachricht,
    // kein Stumm, keine Meldung.
    if((body.message!==undefined&&body.message!==null&&body.message!=='')
       ||body.mute===true||body.report===true||body.notify===false)
     return json({ok:false,code:'follow_request_unsupported',error:'Entscheiden sendet keine Nachricht, schaltet niemanden stumm und meldet niemanden. Es wurde nichts geändert.'},400);
    if(!Number.isSafeInteger(other)||other<1||other===me||!['accept','decline','cancel'].includes(action))return json({ok:false,error:'Ungültige Follow-Anfrage.'},400);
    if(action==='cancel'){const del=await env.DB.prepare('DELETE FROM follow_requests WHERE requester_id=? AND target_id=?').bind(me,other).run();
     if(!del.meta?.changes)return json({ok:false,error:'Follow-Anfrage nicht gefunden.'},404);
     return json({ok:true,cancelled:true})}
    const req=await env.DB.prepare("SELECT requester_id FROM follow_requests WHERE requester_id=? AND target_id=? AND status='pending'").bind(other,me).first();
    if(!req)return json({ok:false,error:'Follow-Anfrage nicht gefunden.'},404);
    // Snapshot 67 (KI8, 2174): Annehmen trotz Block (Chatraum-Block
    // loescht die Anfrage nicht, Liste blendet sie nur aus) erzeugte
    // ein Follow des Blockierten. Blockiert/Unberechtigt = weg damit.
    if(action==='accept'){
      const okReq=await env.DB.prepare(`SELECT u.id FROM users u WHERE u.id=? AND ${eligibleTarget('u')} AND ${NO_BLOCK_WITH_ME}`).bind(other,me,me).first();
      if(!okReq){await env.DB.prepare('DELETE FROM follow_requests WHERE requester_id=? AND target_id=?').bind(other,me).run();
        return json({ok:false,error:'Follow-Anfrage nicht gefunden.'},404)}
    }
    if(action==='accept')await env.DB.batch([env.DB.prepare('INSERT OR IGNORE INTO follows (follower_id,following_id) VALUES (?,?)').bind(other,me),env.DB.prepare('DELETE FROM follow_requests WHERE requester_id=? AND target_id=?').bind(other,me)]);
    else await env.DB.prepare("UPDATE follow_requests SET status='declined',decided_at=CURRENT_TIMESTAMP WHERE requester_id=? AND target_id=?").bind(other,me).run();
    return json({ok:true,action});
  }
  if(request.method==='GET'&&path==='friends'){
    const auth=await requireAdult(request,env);if(auth.error)return auth.error;await ensureVisibilityColumns(env);const me=auth.user.id;
    const pm149=await profileMediaReady149(env); /*149/10316*/
    const pmJoin149=pm149?"LEFT JOIN profile_media pm149 ON pm149.user_id=u.id AND pm149.kind='avatar'":"";
    const pmCol149=pm149?"pm149.etag AS _avatar_etag149,":"NULL AS _avatar_etag149,";
    const following=await env.DB.prepare(`SELECT u.id AS user_id,u.username,u.display_name,u.avatar_url,u.is_test_bot,${pmCol149}EXISTS(SELECT 1 FROM follows b WHERE b.follower_id=u.id AND b.following_id=?) AS mutual FROM follows f JOIN users u ON u.id=f.following_id ${pmJoin149} WHERE f.follower_id=? AND u.id<>? AND ${eligibleTarget('u')} AND ${NO_BLOCK_WITH_ME} GROUP BY u.id ORDER BY u.display_name LIMIT 201`).bind(me,me,me,me,me).all(); // 130/8469 distinct
    const followers=await env.DB.prepare(`SELECT u.id AS user_id,u.username,u.display_name,u.avatar_url,u.is_test_bot,${pmCol149}EXISTS(SELECT 1 FROM follows b WHERE b.follower_id=? AND b.following_id=u.id) AS mutual FROM follows f JOIN users u ON u.id=f.follower_id ${pmJoin149} WHERE f.following_id=? AND u.id<>? AND ${eligibleTarget('u')} AND ${NO_BLOCK_WITH_ME} GROUP BY u.id ORDER BY u.display_name LIMIT 201`).bind(me,me,me,me,me).all(); // 130/8469 distinct
    const map=rows=>(rows.results||[]).map(x=>{const {_avatar_etag149,...rest}=x;return {...rest,is_test_bot:strictBot104(x.is_test_bot),username:safeUsername(x.username),display_name:botName138(x.display_name,x.username,x.is_test_bot),avatar_url:avatarUrl149(_avatar_etag149,x.username,x.avatar_url),mutual:!!x.mutual}});
    const followingRows=(following.results||[]).slice(0,200),followerRows=(followers.results||[]).slice(0,200);
    return json({ok:true,following:map({results:followingRows}),followers:map({results:followerRows}),friends:map({results:followingRows}).filter(x=>x.mutual),truncated:(following.results||[]).length>200||(followers.results||[]).length>200}); // Snapshot 72 (KI6)
  }
  if(request.method==='GET'&&path==='me/activity'){
    const auth=await requireAdult(request,env);if(auth.error)return auth.error;await ensureVisibilityColumns(env);await ensureShopTables(env);await ensureSearchBuildTables(env);const me=auth.user.id;const items=[];
    const typeFilter=String(url.searchParams.get('type')||'all');
    const follows=await env.DB.prepare(`SELECT u.id AS user_id,u.username,u.display_name,u.avatar_url,u.is_test_bot,f.created_at FROM follows f JOIN users u ON u.id=f.follower_id WHERE f.following_id=? AND ${eligibleTarget('u')} AND ${NO_BLOCK_WITH_ME} ORDER BY f.created_at DESC LIMIT 30`).bind(me,me,me).all();
    for(const x of follows.results||[])items.push({type:'follow',user_id:x.user_id,username:safeUsername(x.username),display_name:botName138(x.display_name,x.username,x.is_test_bot),avatar_url:safeStoredAvatarUrl(x.avatar_url,x.username),is_test_bot:strictBot104(x.is_test_bot),text:botName138(x.display_name,x.username,x.is_test_bot)+' folgt dir jetzt.',created_at:x.created_at});
    const gifts=await env.DB.prepare(`SELECT u.id AS user_id,u.username,u.display_name,u.avatar_url,u.is_test_bot,g.item_id,g.created_at FROM gift_events g JOIN users u ON u.id=g.sender_id WHERE g.receiver_id=? AND g.applied=1 AND ${eligibleTarget('u')} AND ${NO_BLOCK_WITH_ME} ORDER BY g.created_at DESC LIMIT 30`).bind(me,me,me).all().catch(()=>({results:[]}));
    for(const x of gifts.results||[])items.push({type:'gift',user_id:x.user_id,username:safeUsername(x.username),display_name:botName138(x.display_name,x.username,x.is_test_bot),avatar_url:safeStoredAvatarUrl(x.avatar_url,x.username),is_test_bot:strictBot104(x.is_test_bot),text:botName138(x.display_name,x.username,x.is_test_bot)+' hat dir ein Geschenk im Live gesendet.',created_at:x.created_at});
    const reqs=await env.DB.prepare(`SELECT u.id AS user_id,u.username,u.display_name,u.avatar_url,u.is_test_bot,fr.created_at FROM follow_requests fr JOIN users u ON u.id=fr.requester_id WHERE fr.target_id=? AND fr.status='pending' AND ${eligibleTarget('u')} AND ${NO_BLOCK_WITH_ME} ORDER BY fr.created_at DESC LIMIT 30`).bind(me,me,me).all().catch(()=>({results:[]}));
    for(const x of reqs.results||[])items.push({type:'follow_request',user_id:x.user_id,username:safeUsername(x.username),display_name:botName138(x.display_name,x.username,x.is_test_bot),avatar_url:safeStoredAvatarUrl(x.avatar_url,x.username),is_test_bot:strictBot104(x.is_test_bot),text:botName138(x.display_name,x.username,x.is_test_bot)+' möchte dir folgen.',created_at:x.created_at});
    items.sort((a,b)=>String(b.created_at||'').localeCompare(String(a.created_at||'')));
    const readRow=await env.DB.prepare('SELECT activity_read_at FROM profiles WHERE user_id=?').bind(me).first().catch(()=>null);
    const readAt=readRow?.activity_read_at||null;
    let unread=readAt?items.filter(x=>String(x.created_at||'')>String(readAt)).length:items.length;
    // Snapshot 72 (KI6): Ungelesene echt zaehlen, nicht aus gekappten 30er-Listen.
    try{const since=readAt||'';
     const cnt=async(sql,...binds)=>{const r=await env.DB.prepare(sql).bind(...binds).first().catch(()=>null);return Number(r?.n||0)};
     const total=await cnt(`SELECT COUNT(*) AS n FROM follows f JOIN users u ON u.id=f.follower_id WHERE f.following_id=? AND f.created_at>? AND ${eligibleTarget('u')} AND ${NO_BLOCK_WITH_ME}`,me,since,me,me)
      +await cnt(`SELECT COUNT(*) AS n FROM gift_events g JOIN users u ON u.id=g.sender_id WHERE g.receiver_id=? AND g.applied=1 AND g.created_at>? AND ${eligibleTarget('u')} AND ${NO_BLOCK_WITH_ME}`,me,since,me,me)
      +await cnt(`SELECT COUNT(*) AS n FROM follow_requests fr JOIN users u ON u.id=fr.requester_id WHERE fr.target_id=? AND fr.status='pending' AND fr.created_at>? AND ${eligibleTarget('u')} AND ${NO_BLOCK_WITH_ME}`,me,since,me,me);
     unread=Math.max(unread,total);}catch(e){}
    const filtered=typeFilter==='all'?items:items.filter(x=>x.type===typeFilter||(typeFilter==='follow'&&x.type==='follow_request'));
    return json({ok:true,activity:filtered.slice(0,100),unread,truncated:filtered.length>100||unread>filtered.length,read_at:readAt});
  }
  if(path==='live'||path.startsWith('live/'))return handleLive(request,env,url,path);
  if(request.method==='GET'&&path==='search'){
    const auth=await requireAdult(request,env);if(auth.error)return auth.error;await ensureVisibilityColumns(env);const me=auth.user.id;
    const q=[...String(url.searchParams.get('q')||'').trim()].slice(0,80).join('');if([...q].length<2) /*149 Codepoints*/return json({ok:true,users:[],results:[],empty_reason:'query_too_short'});
    // Snapshot 59 (KI9, 1386): globale Suche war die letzte unmoderierte
    // Suche (Raum-/YouTube-Suche pruefen schon) und ungedrosselt.
    // Porno/Rechtsextrem = Block+Verwarnung/Strike, Doku/Hardtekk frei,
    // Haupt-Admin nur blockiert, kein Suchtext gespeichert.
    if(!await rateLimit(env,auth.user.id,'search',60,'minute'))return json({ok:false,code:'rate_limited',error:'Zu viele Suchen. Bitte kurz warten.'},429);
    {const modErr=await moderateLiveText(env,auth.user,q,'search','Die Suche wurde nicht ausgeführt.');if(modErr)return modErr}
    /*149/10317: @ weg, Umlaute falten, Avatar-ETag echt,
      truncated ehrlich per LIMIT 31 (Frontend riet >=30).
      Nur echt registrierte, verifizierte Erwachsene;
      TEST-Dating-Profile sind keine Nutzer und nie hier,
      Test-Bots bleiben 🤖 erkennbar (kein Fake).*/
    const qClean149=q.replace(/^@+/,'').trim();
    if([...qClean149].length<2)return json({ok:true,users:[],results:[],truncated:false,has_more:false,empty_reason:'query_too_short'});
    const like='%'+foldSearch149(qClean149).replace(/[%_\\]/g,'\\$&')+'%';
    const pm149=await profileMediaReady149(env);
    const users=await env.DB.prepare(`SELECT u.id AS user_id,u.username,u.display_name,u.avatar_url,u.is_test_bot,${pm149?"pm149.etag AS _avatar_etag149,":"NULL AS _avatar_etag149,"}COALESCE(p.account_visibility,'public') AS account_visibility,EXISTS(SELECT 1 FROM follows f WHERE f.follower_id=? AND f.following_id=u.id) AS following_by_me,EXISTS(SELECT 1 FROM follow_requests fr WHERE fr.requester_id=? AND fr.target_id=u.id AND fr.status='pending') AS requested_by_me FROM users u LEFT JOIN profiles p ON p.user_id=u.id ${pm149?"LEFT JOIN profile_media pm149 ON pm149.user_id=u.id AND pm149.kind='avatar'":""} WHERE u.id<>? AND ${eligibleTarget('u')} AND (NOT ${flagSql122('p.dating_suspended')}) AND ${NO_BLOCK_WITH_ME} AND (${foldSql149('u.username')} LIKE ? ESCAPE '\\' OR ${foldSql149('u.display_name')} LIKE ? ESCAPE '\\') ORDER BY u.display_name,u.id LIMIT 31`).bind(me,me,me,me,me,like,like).all();
    const rows149=users.results||[];
    const userList=rows149.slice(0,30).map(x=>{const {_avatar_etag149,...rest}=x;return {...rest,is_test_bot:strictBot104(x.is_test_bot),username:safeUsername(x.username),display_name:botName138(x.display_name,x.username,x.is_test_bot),avatar_url:avatarUrl149(_avatar_etag149,x.username,x.avatar_url),following_by_me:!!x.following_by_me,requested_by_me:!!x.requested_by_me}});
    return json({ok:true,users:userList,results:userList,truncated:rows149.length>30,has_more:rows149.length>30,empty_reason:userList.length?null:'no_results'}); // 124+149 Suche nur echte Nutzer
  }
  if(request.method==='GET'&&path==='wallet'){
    const auth=await requireAdult(request,env);if(auth.error)return auth.error;
    return json({ok:true,...await loadWallet(env,auth.user.id,auth.user),shop_enabled:true,topup_enabled:false,effects_enabled:false,gift_sending_enabled:false,live_effects_enabled:true,video_boost_enabled:false,inventory:await loadInventory(env,auth.user.id),...await loadWalletTransactions(env,auth.user.id)});
  }
  if(request.method==='GET'&&path==='shop/catalog'){
    const auth=await requireAdult(request,env);if(auth.error)return auth.error;
    return json({ok:true,effects_enabled:false,gift_sending_enabled:false,live_effects_enabled:true,video_boost_enabled:false,categories:SHOP_CATEGORIES,items:SHOP_CATALOG.map(shopItemView),paywall:{real_money_enabled:false,planned:true,purchasable:false,verification_free:true,tiers:PAYWALL_TIERS153,note:'Echtgeld aus ehrlich: Abo-Stufen geplant, noch nicht kaufbar, nichts wird abgebucht, keine Coins gutgeschrieben. Verifizierung (E-Mail) kostenlos. Nur Premium-Extras/Boost gibt es im Shop mit Coins/Diamanten.'},
      wallet:await loadWallet(env,auth.user.id,auth.user),inventory:await loadInventory(env,auth.user.id),
      topup:{enabled:false,providers:[{id:'paypal',label:'PayPal',enabled:false},{id:'stripe',label:'Karte / Apple Pay / Google Pay',enabled:false}],
      packs:[],message:'Aufladung mit echtem Geld ist aus, bis PayPal/Stripe echt verbunden und per Webhook verifiziert sind. Es gibt keine Echtgeld-Pakete und keinen Kauf-Knopf; kaufen geht mit Coins oder Diamanten.'}}); /*147/10154*/
  }
  if(request.method==='POST'&&path==='shop/purchase'){
    const auth=await requireAdult(request,env);if(auth.error)return auth.error;
    return await handleShopPurchase(request,env,auth.user);
  }
  if(request.method==='POST'&&path==='shop/topup'){
    const auth=await requireAdult(request,env);if(auth.error)return auth.error;
    return json({ok:false,code:'topup_not_activated',error:'Aufladung mit echtem Geld ist noch nicht aktiviert, bis PayPal/Stripe echt verbunden sind. Es wurde nichts abgebucht und nichts gutgeschrieben.'},503);
  }
  if(request.method==='POST'&&(path==='gifts/send'||path==='send-gift')){
    const auth=await requireAdult(request,env);if(auth.error)return auth.error;
    return await handleGiftSend(request,env,auth.user);
  }
  if(request.method==='GET'&&path==='gifts/received'){
    const auth=await requireAdult(request,env);if(auth.error)return auth.error;
    return await handleGiftsReceived(env,auth.user);
  }
  if(request.method==='GET'&&path==='me/stats'){
    const auth=await requireAdult(request,env);if(auth.error)return auth.error;
    await ensureVisibilityColumns(env);
    const me=auth.user.id;
    const row=await env.DB.prepare(`SELECT
      (SELECT COUNT(DISTINCT fu.id) FROM follows f JOIN users fu ON fu.id=f.following_id WHERE f.follower_id=? AND fu.id<>? AND ${eligibleTarget('fu')} AND ${notBotSql104('fu')} AND NOT EXISTS (SELECT 1 FROM blocks bl WHERE (bl.blocker_id=? AND bl.blocked_id=fu.id) OR (bl.blocker_id=fu.id AND bl.blocked_id=?))) AS following,
      (SELECT COUNT(DISTINCT fu.id) FROM follows f JOIN users fu ON fu.id=f.follower_id WHERE f.following_id=? AND fu.id<>? AND ${eligibleTarget('fu')} AND ${notBotSql104('fu')} AND NOT EXISTS (SELECT 1 FROM blocks bl WHERE (bl.blocker_id=? AND bl.blocked_id=fu.id) OR (bl.blocker_id=fu.id AND bl.blocked_id=?))) AS followers`).bind(me,me,me,me,me,me,me,me).first(); // 124 keine Video-Zaehler, 130/8469 distinct
    return json({ok:true,stats:{following:row?.following||0,followers:row?.followers||0}});
  }
  if(request.method==='POST'&&path==='resend-verification'){
    const body=await safeBody(request);const email=normalizeEmail(body.email);
    // Immer generisch antworten, keine Enumeration.
    try{
      if(email){
        await env.DB.prepare('CREATE TABLE IF NOT EXISTS registration_attempts (id INTEGER PRIMARY KEY AUTOINCREMENT,ip_hash TEXT,email TEXT,created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP)').run();
        const ipHash=await sha256(request.headers.get('CF-Connecting-IP')||'unknown');
        const attempts=await env.DB.prepare("SELECT COUNT(*) AS count FROM registration_attempts WHERE (ip_hash=? OR email=?) AND created_at>datetime('now','-1 hour')").bind(ipHash,email).first();
        if(!attempts||attempts.count<5){
          await env.DB.prepare('INSERT INTO registration_attempts (ip_hash,email) VALUES (?,?)').bind(ipHash,email).run();
          const user=await env.DB.prepare('SELECT id,display_name,email,email_verified_at,is_test_bot FROM users WHERE lower(email)=?').bind(email).first();
          // 124: kein Token/Mail an Test-Bot/.invalid (generisch 202)
          if(user&&!user.email_verified_at&&!strictBot104(user.is_test_bot)&&!/\.invalid$/i.test(user.email||'')){
            await env.DB.prepare('CREATE TABLE IF NOT EXISTS email_verification_tokens (id INTEGER PRIMARY KEY AUTOINCREMENT,user_id INTEGER NOT NULL REFERENCES users(id) ON DELETE CASCADE,token_hash TEXT NOT NULL,expires_at TEXT NOT NULL,used_at TEXT,created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP)').run();
            await env.DB.prepare("UPDATE email_verification_tokens SET used_at=CURRENT_TIMESTAMP WHERE user_id=? AND used_at IS NULL").bind(user.id).run();
            const token=randomToken();
            await env.DB.prepare("INSERT INTO email_verification_tokens (user_id,token_hash,expires_at) VALUES (?,?,datetime('now','+24 hours'))").bind(user.id,await sha256(token)).run();
            await sendVerificationEmail(env,user.email,user.display_name,`${emailLinkOrigin(env,url)}/api/verify-email?token=${token}`);
          }
        }
      }
    }catch(e){}
    return json({ok:true,message:'Wenn ein unverifiziertes Konto mit dieser E-Mail-Adresse existiert, senden wir eine neue Bestätigungs-E-Mail. Bitte prüfe auch deinen Spam-Ordner.'},202);
  }
  if(request.method==='POST'&&path==='logout'){
    const token=sessionToken(request);
    if(token){await ensureSessionsTable(env);await env.DB.prepare('DELETE FROM sessions WHERE token_hash=?').bind(await sha256(token)).run()}
    return json({ok:true},200,{'set-cookie':sessionClearCookie(url)});
  }
  if(request.method==='POST'&&path==='logout-all'){
    const auth=await requireUser(request,env,{allowSuspended:true,allowUnverified:true});if(auth.error)return auth.error; // 116: Abmelden geht immer
    await env.DB.prepare('DELETE FROM sessions WHERE user_id=?').bind(auth.user.id).run();
    return json({ok:true},200,{'set-cookie':sessionClearCookie(url)});
  }
  if(request.method==='POST'&&path==='register'){
    const body=await safeBody(request);
    // body.city wird bewusst ignoriert (nicht Pflichtfeld, keine Quelle):
    // die Stadt kommt unten nur aus serverCity(request) / Cloudflare.
    const username=normalizeUsername(body.username);
    const displayName=normalizeDisplayName(body.display_name);
    const email=normalizeEmail(body.email);
    if(!username||!displayName||!email||!body.password||!body.birthdate)return json({ok:false,error:'Benutzername, Name, E-Mail, Geburtstag und Passwort sind Pflicht'},400);
    const birthdateCheck=validateRegistrationBirthdate(body.birthdate);
    if(!birthdateCheck.ok)return json({ok:false,error:birthdateCheck.error,code:birthdateCheck.code},birthdateCheck.status);
    if(!isValidUsername(username))return json({ok:false,code:'username_invalid',error:'Benutzername: bitte 3 bis 30 Zeichen, nur Buchstaben, Zahlen, Punkt, Unterstrich oder Bindestrich (keine Leerzeichen).'},400);
    if(isReservedUsername(username)||isImpersonatingName(displayName,username))return json({ok:false,code:'username_reserved',error:'Dieser Name ist reserviert. Bitte wähle einen anderen.'},400);
    if(!isValidEmail(email)||/\.invalid$/i.test(email))return json({ok:false,code:'email_invalid',error:'Bitte eine gültige E-Mail-Adresse eingeben. Ausgedachte .invalid-Adressen gehen nicht; es wurde kein Konto angelegt und keine E-Mail gesendet.'},400); // 124 Token/Mail an Bot/.invalid war moeglich
    if(typeof body.display_name==='string'&&body.display_name.trim().length>50)return json({ok:false,code:'display_name_invalid',error:'Anzeigename: bitte höchstens 50 Zeichen.'},400);
    if(typeof body.password!=='string'||body.password.length<8||body.password.length>200)return json({ok:false,error:'Passwort muss 8 bis 200 Zeichen haben'},400); // Snapshot 55: Kappe wie app.js
    if(body.bio!==undefined&&body.bio!==null&&typeof body.bio!=='string')return json({ok:false,code:'bio_invalid',error:'Bio: bitte Text eingeben.'},400); // Snapshot 73 (KI8)
    // Snapshot 51: kein rechtsextremer/pornografischer/CSAM-Name/Bio.
    if(classifyText(username+' '+displayName+' '+cleanText(body.bio,200),'profile').action!=='allow')
      return json({ok:false,code:'name_not_allowed',error:'Dieser Name ist in Flivanto nicht erlaubt. Bitte wähle einen anderen Namen.'},400);
    if(body.website!==undefined&&body.website!=='')return json({ok:false,error:'Registrierung abgelehnt'},400); // Snapshot 73 (KI8): Honeypot strikt
    // Snapshot 54 (KI8): kein Timing-Gate - nur "Ich bin kein Roboter"
    // (+ unsichtbares Honeypot oben), kein Captcha/Turnstile.
    if(body.human_check!==true)return json({ok:false,code:'human_required',error:'Bitte „Ich bin kein Roboter“ anhaken'},403);
    const city=serverCity(request);
    if(!city)return json({ok:false,error:CITY_UNDETECTED_ERROR,code:'city_not_detected'},503);
    const ipHash=await sha256(request.headers.get('CF-Connecting-IP')||'unknown');
    const attempts=await env.DB.prepare("SELECT COUNT(*) AS count FROM registration_attempts WHERE (ip_hash=? OR email=?) AND created_at>datetime('now','-1 hour')").bind(ipHash,email).first();
    if(attempts.count>=5)return json({ok:false,error:'Zu viele Versuche. Bitte später erneut versuchen.'},429);
    await env.DB.prepare('INSERT INTO registration_attempts (ip_hash,email) VALUES (?,?)').bind(ipHash,email).run();
    // Ein Konto pro Person (Benutzername/E-Mail eindeutig), nicht pro
    // Geraet: Registrierung/Anmeldung auf mehreren Geraeten erlaubt.
    const existingUser=await env.DB.prepare('SELECT id FROM users WHERE lower(username)=? OR lower(email)=?').bind(username,email).first();
    if(existingUser)return json({ok:false,code:'account_exists',error:'Benutzername oder E-Mail ist schon registriert. Bitte melde dich an oder lasse dir unten eine neue Bestätigungs-E-Mail senden.'},409);
    await ensureDatingTables(env); await ensureAdminPanelSchema(env); // 154 admin_mode-Spalte sicher da
    const passwordHash=await hashPassword(body.password);
    let result;
    try{
      result=await env.DB.prepare('INSERT INTO users (username,display_name,email,password_hash,bio,city,birthdate,admin_mode) VALUES (?,?,?,?,?,?,?,0)' /*154 nie Admin-Modus per Default*/).bind(username,displayName,email,passwordHash,cleanText(body.bio,200)||null,city,birthdateCheck.birthdate).run();
    }catch(e){
      if(e&&/unique|constraint/i.test(String(e.message||e)))return json({ok:false,code:'account_exists',error:'Benutzername oder E-Mail ist schon registriert. Bitte melde dich an oder lasse dir unten eine neue Bestätigungs-E-Mail senden.'},409);
      throw e;
    }
    const userId=result.meta.last_row_id;const token=randomToken();const tokenHash=await sha256(token);
    try{
      // Profil, Wallet und Token atomar in einem Batch. Schlaegt er
      // fehl, wird das gerade erstellte, noch unverifizierte Konto
      // unten entfernt, damit Username/E-Mail nicht durch eine Waise
      // blockiert bleiben.
      await env.DB.batch([
        env.DB.prepare('INSERT OR IGNORE INTO profiles (user_id,show_city,show_distance) VALUES (?,0,0)').bind(userId),
        env.DB.prepare('INSERT OR IGNORE INTO wallets (user_id) VALUES (?)').bind(userId),
        env.DB.prepare("INSERT INTO email_verification_tokens (user_id,token_hash,expires_at) VALUES (?,?,datetime('now','+24 hours'))").bind(userId,tokenHash)
      ]);
    }catch(e){
      try{await env.DB.prepare('DELETE FROM users WHERE id=? AND email_verified_at IS NULL').bind(userId).run()}catch(_e){}
      if(e&&/unique|constraint/i.test(String(e.message||e)))return json({ok:false,code:'account_exists',error:'Benutzername oder E-Mail ist schon registriert. Bitte melde dich an oder lasse dir unten eine neue Bestätigungs-E-Mail senden.'},409);
      throw e;
    }
    const link=`${emailLinkOrigin(env,url)}/api/verify-email?token=${token}`;
    const sent=await sendVerificationEmail(env,email,displayName,link);
    return json({ok:true,id:userId,city,email_sent:sent,message:sent?'Bitte prüfe dein E-Mail-Postfach und klicke auf den Bestätigungslink – danach bist du direkt in der App angemeldet. Die E-Mail kann auch im Spam-Ordner landen, bitte dort nachsehen. Keine Mail bekommen? Im Anmeldebereich kannst du sie erneut senden lassen.':'Konto erstellt, aber die Bestätigungs-E-Mail konnte nicht gesendet werden. Bitte lasse sie dir im Anmeldebereich erneut senden.'},201);
  }
  if(request.method==='GET'&&path==='verify-email'){
    // Nur Zwischenseite, NICHTS aendern, kein DB-Lookup (Scanner/Prefetch).
    // Die Seite bestaetigt automatisch per POST (jedes Geraet).
    const token=url.searchParams.get('token')||'';
    if(!/^[a-f0-9]{64}$/.test(token))
      return html('<h1>Link ungültig oder abgelaufen</h1><p>Bitte melde dich an oder fordere im Anmeldebereich eine neue Bestätigungs-E-Mail an.</p>',400);
    return verifyEmailPage(token);
  }
  if(request.method==='POST'&&path==='verify-email'){
    // Bestaetigung auf jedem Geraet (Mehrgeraete-Anmeldung): Mail-
    // Besitz ist der Beweis, keine Geraete-ID noetig, keine Bindung.
    // Gesperrt/Alter ausserhalb 18-120 (Berlin): Token verbraucht,
    // keine Verifizierung, keine Session. Bestehende Sessions auf
    // anderen Geraeten bleiben gueltig.
    const body=await safeBody(request);
    const token=typeof body.token==='string'?body.token:'';
    const invalid=()=>json({ok:false,code:'verify_invalid',error:'Dieser Link ist ungültig, abgelaufen oder wurde schon benutzt. Falls du dich schon registriert hast, melde dich einfach an – oder lasse dir im Anmeldebereich eine neue Bestätigungs-E-Mail senden.'},400);
    if(!/^[a-f0-9]{64}$/.test(token))return invalid();
    await env.DB.prepare('CREATE TABLE IF NOT EXISTS email_verification_tokens (id INTEGER PRIMARY KEY AUTOINCREMENT,user_id INTEGER NOT NULL REFERENCES users(id) ON DELETE CASCADE,token_hash TEXT NOT NULL,expires_at TEXT NOT NULL,used_at TEXT,created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP)').run();
    let row=null;
    try{row=await env.DB.prepare("SELECT t.id,t.user_id,u.username,u.is_admin,u.role,u.is_main_admin,u.is_banned,u.birthdate,u.deactivated_at FROM email_verification_tokens t JOIN users u ON u.id=t.user_id WHERE t.token_hash=? AND t.used_at IS NULL AND t.expires_at>datetime('now')").bind(await sha256(token)).first()}
    catch(e){row=await env.DB.prepare("SELECT t.id,t.user_id,u.username,u.is_admin,u.is_banned,u.birthdate FROM email_verification_tokens t JOIN users u ON u.id=t.user_id WHERE t.token_hash=? AND t.used_at IS NULL AND t.expires_at>datetime('now')").bind(await sha256(token)).first()}
    if(!row){
      // Snapshot 73 (KI8, 2773): Reload/Zurueck nach Erfolg wie app.js -
      // nur mit eigener gueltiger Session duplicate-ok, sonst bleibt
      // der verbrauchte Link tot (kein wiederverwendbarer Login-Link).
      try{
        const used=await env.DB.prepare('SELECT user_id FROM email_verification_tokens WHERE token_hash=? AND used_at IS NOT NULL').bind(await sha256(token)).first();
        const me=used?await getSessionUser(request,env):null;
        if(used&&me&&me.id===used.user_id&&me.email_verified_at)
          return json({ok:true,verified:true,duplicate:true,session:true,redirect:'/?verified=1'});
      }catch(e){}
      return invalid();
    }
    // Snapshot 54 (KI8): erst Berechtigung pruefen, dann Token
    // verbrauchen (wie app.js) - sonst verbrannte ein gesperrtes/
    // deaktiviertes Konto seinen Link. Haupt-Admin nie gesperrt.
    if(bannedFlag(row.is_banned)&&!isMainAdminName(row))
      return json({ok:false,code:'account_banned',error:'Dieses Konto ist gesperrt. Es wurde keine Anmeldung erstellt.'},403);
    if(row.deactivated_at)
      return json({ok:false,code:'deactivated',error:'Dieses Konto ist deaktiviert. Es wurde keine Anmeldung erstellt.'},403);
    const age=ageFromBirthdate(row.birthdate);
    if(age===null||age<18)
      return json({ok:false,code:'age_not_eligible',error:'Flivanto ist nur für Personen von 18 bis 120 Jahren. Es wurde keine Anmeldung erstellt.'},403);
    // Token atomar beanspruchen: genau ein Erfolg, kein Replay.
    const usedAt=new Date().toISOString().replace('T',' ').slice(0,19);
    const claim=await env.DB.prepare("UPDATE email_verification_tokens SET used_at=? WHERE id=? AND used_at IS NULL AND expires_at>datetime('now')").bind(usedAt,row.id).run();
    if(!claim.meta||!claim.meta.changes)return invalid();
    try{
      await env.DB.prepare("UPDATE users SET email_verified_at=COALESCE(email_verified_at,CURRENT_TIMESTAMP) WHERE id=?").bind(row.user_id).run();
      // Frische Session fuer dieses Geraet; andere Sessions bleiben.
      await ensureSessionsTable(env);
      const sessionTokenValue=await createSession(env,row.user_id,request);
      // Kein zweiter gueltiger Link (App-/Legacy-Tabelle) bleibt uebrig.
      try{await env.DB.prepare('DELETE FROM email_verification_tokens WHERE user_id=? AND used_at IS NULL').bind(row.user_id).run()}catch(e){}
      try{await env.DB.prepare("DELETE FROM email_tokens WHERE user_id=? AND purpose='verify' AND used_at IS NULL").bind(row.user_id).run()}catch(e){}
      return json({ok:true,verified:true,session:true,redirect:'/?verified=1'},200,{'set-cookie':sessionSetCookie(url,sessionTokenValue)});
    }catch(e){
      // Snapshot 73 (KI8): Fehler nach Verbrauch gibt den Link frei.
      try{await env.DB.prepare('UPDATE email_verification_tokens SET used_at=NULL WHERE id=? AND used_at=?').bind(row.id,usedAt).run()}catch(_e){}
      throw e;
    }
  }
  if(request.method==='POST'&&path==='login'){
    const body=await safeBody(request);
    if(body.human_check!==true)return json({ok:false,code:'human_required',error:'Bitte „Ich bin kein Roboter“ anhaken'},403);
    await env.DB.prepare('CREATE TABLE IF NOT EXISTS login_attempts (id INTEGER PRIMARY KEY AUTOINCREMENT,ip_hash TEXT,login_hash TEXT,created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP)').run();
    const loginIpHash=await sha256(request.headers.get('CF-Connecting-IP')||'unknown');const login=typeof body.login==='string'?body.login.trim().toLowerCase():'';const loginHash=await sha256(login);
    const loginAttempts=await env.DB.prepare("SELECT COUNT(*) AS count FROM login_attempts WHERE (ip_hash=? OR login_hash=?) AND created_at>datetime('now','-15 minutes')").bind(loginIpHash,loginHash).first();
    if(loginAttempts&&loginAttempts.count>=10)return json({ok:false,error:'Zu viele Login-Versuche. Bitte später erneut versuchen.'},429,{'retry-after':'900'});
    await env.DB.prepare('INSERT INTO login_attempts (ip_hash,login_hash) VALUES (?,?)').bind(loginIpHash,loginHash).run();
    // Login darf Benutzername ODER E-Mail sein. Frontend sendet zusaetzlich
    // username/email getrennt, damit ein noch ausgefuelltes anderes Feld
    // (z. B. Benutzername aus der Registrierung) den Login mit E-Mail
    // nicht blockiert. Passwort entscheidet, welcher Kandidat passt.
    const loginCandidates=[...new Set([login,normalizeUsername(body.username),normalizeEmail(body.email)].filter(Boolean))];
    // Snapshot 73 (KI8): Login/Passwort mit falschem Typ generisch 401
    // statt stiller Kandidaten-/Leer-Coercion.
    if((body.login!==undefined&&typeof body.login!=='string')||typeof body.password!=='string')
      return json({ok:false,code:'invalid_login',error:'Login oder Passwort falsch'},401);
    const loginPassword=body.password;
    let user=null,passwordOk=false;
    for(const candidate of loginCandidates){
      // birthdate mitladen fuer den Altbestand-Alterscheck unten; fehlt
      // die Spalte in einer Uralt-DB, ist birthdate NULL und der Check
      // lehnt fail-closed ab statt mit 500 zu enden (wie getSessionUser).
      let found=null;
      try{found=await env.DB.prepare('SELECT id,username,display_name,email,city,password_hash,email_verified_at,is_admin,is_banned,birthdate,role,is_main_admin,admin_mode,suspended_until,suspension_kind FROM users WHERE lower(username)=? OR lower(email)=?').bind(candidate,candidate).first()}
      catch(e){try{found=await env.DB.prepare('SELECT id,username,display_name,email,city,password_hash,email_verified_at,is_admin,is_banned,birthdate,role,is_main_admin,NULL AS admin_mode,NULL AS suspended_until,NULL AS suspension_kind FROM users WHERE lower(username)=? OR lower(email)=?').bind(candidate,candidate).first()}catch(e2){found=await env.DB.prepare('SELECT id,username,display_name,email,city,password_hash,email_verified_at,is_admin,is_banned,NULL AS birthdate,NULL AS admin_mode,NULL AS suspended_until,NULL AS suspension_kind FROM users WHERE lower(username)=? OR lower(email)=?').bind(candidate,candidate).first()}}
      if(found&&await checkPassword(loginPassword,found.password_hash)){user=found;passwordOk=true;break}
      if(found&&!user)user=found;
    }
    // Snapshot 55 (KI8): keine Timing-Enumeration - unbekanntes Konto
    // kostet dieselbe PBKDF2-Zeit wie ein falsches Passwort (Dummy-
    // Hash wie app.js), und das Passwort wird nicht doppelt geprueft.
    if(!user)await checkPassword(loginPassword,DUMMY_PASSWORD_HASH);
    if(!user||!passwordOk)return json({ok:false,code:'invalid_login',error:'Login oder Passwort falsch'},401);
    // Alt-Hash nach erfolgreichem Login auf pbkdf2$ anheben.
    if(!String(user.password_hash||'').startsWith(`pbkdf2$${PBKDF2_ITER}$`)){
      try{await env.DB.prepare('UPDATE users SET password_hash=? WHERE id=?').bind(await hashPassword(loginPassword),user.id).run()}catch(e){}
    }
    // Snapshot 59 (1383): kein 403 ohne Session mehr - Einspruch braucht eine (Gate laesst nur Moderation zu). Haupt-Admin nie gesperrt.
    const susp96=suspensionInfo96(user); // Snapshot 96: auch Strike-Sperre ist appeal_only (vorher nur is_banned)
    const appealOnly=!!susp96;
    if(!user.email_verified_at&&!appealOnly)return json({ok:false,code:'email_not_verified',error:'Bitte bestätige zuerst deine E-Mail-Adresse. Keine Mail bekommen? Lasse dir unten eine neue Bestätigungs-E-Mail senden.'},403); // 96: unverifiziert+gesperrt -> Einspruch-Sitzung
    // Altbestand (Runde 20): ohne gueltiges Geburtsdatum mit Alter 18-120
    // nach Europe/Berlin (fehlend/ungueltig/<18/>120/Zukunft) keine
    // Session. Steht bewusst nach Passwort/Sperre/Verifizierung
    // (falsches Passwort bleibt generisch 401, keine Enumeration).
    // Ein Geburtsdatum aus dem Request wird nie akzeptiert (nicht
    // aenderbar, keine Selbst-Reparatur); Meldung neutral ohne Grund.
    const loginAge=ageFromBirthdate(user.birthdate);
    if(loginAge===null||loginAge<18)
      return json({ok:false,code:'age_not_eligible',error:'Flivanto ist nur für Personen von 18 bis 120 Jahren. Mit diesem Konto ist keine Anmeldung möglich.'},403);
    // Mehrere Geraete erlaubt: keine Geraete-ID, keine Bindung,
    // keine Geraetewechsel-E-Mail. Jede Anmeldung bekommt eine eigene
    // Session (HttpOnly-Cookie), bestehende bleiben gueltig.
    const sessionTokenValue=await createSession(env,user.id,request);
    return json({ok:true,user:selfUser(user),session:{expires_in:SESSION_MAX_AGE},...(appealOnly?{appeal_only:true,suspension:susp96,message:susp96.permanent?'🚫 Dieses Konto ist dauerhaft gesperrt. Du kannst in der App Einspruch einlegen.':`🚫 Konto gesperrt${susp96.until?` bis ${new Date(susp96.until).toLocaleString('de-DE')}`:''}. Du kannst in der App Einspruch einlegen.`}:{})},200,{'set-cookie':sessionSetCookie(url,sessionTokenValue)});
  }
  if(request.method==='POST'&&path==='follow'){
    // Actor: Session+verifiziert+nicht gesperrt+18-120 Berlin (auch Admin).
    // Ziel nur sichtbar/eligible/nicht blockiert, sonst generisch 404
    // (Phantom-IDs verraten nichts). Unfollow geht immer (Aufraeumen),
    // verraet aber keinen Zaehler fuer unsichtbare Ziele (null).
    const auth=await requireAdult(request,env);if(auth.error)return auth.error;
    const me=auth.user;await ensureVisibilityColumns(env);
    const parsed=await readActionBody(request,'following_id',['follow','unfollow']);
    if(parsed.error)return parsed.error;
    const targetId=parsed.body.following_id;
    if(targetId===me.id&&parsed.body.action==='follow')
      return json({ok:false,code:'self_follow',error:'Du kannst dir nicht selbst folgen'},400);
    if(!await rateLimit(env,me.id,'follow',60,'minute'))
      return json({ok:false,code:'rate_limited',error:'Bitte kurz warten'},429);
    if(parsed.body.action==='unfollow'){
      await env.DB.batch([
        env.DB.prepare('DELETE FROM follows WHERE follower_id=? AND following_id=?').bind(me.id,targetId),
        env.DB.prepare('DELETE FROM follow_requests WHERE requester_id=? AND target_id=?').bind(me.id,targetId)]);
      const visible=targetId!==me.id&&await followableUser(env,me.id,targetId);
      return json({ok:true,following:false,
        followers:visible?await eligibleFollowerCount(env,targetId):null});
    }
    const target=await env.DB.prepare(`SELECT u.id,COALESCE(p.account_visibility,'public') AS account_visibility FROM users u LEFT JOIN profiles p ON p.user_id=u.id WHERE u.id=? AND ${eligibleTarget('u')} AND (NOT ${flagSql122('p.dating_suspended')}) AND ${NO_BLOCK_WITH_ME}`).bind(targetId,me.id,me.id).first();
    if(!target)return json({ok:false,code:'target_not_found',error:'Nutzer nicht gefunden'},404);
    if(target.account_visibility!=='public'){
      const already=await env.DB.prepare('SELECT 1 AS x FROM follows WHERE follower_id=? AND following_id=?').bind(me.id,targetId).first();
      if(already)return json({ok:true,following:true,requested:false,followers:await eligibleFollowerCount(env,targetId)});
      const ins=await env.DB.prepare(`INSERT INTO follow_requests (requester_id,target_id,status,created_at,decided_at) VALUES (?,?,'pending',CURRENT_TIMESTAMP,NULL) ON CONFLICT(requester_id,target_id) DO UPDATE SET status='pending',created_at=CURRENT_TIMESTAMP,decided_at=NULL WHERE follow_requests.status='declined' AND follow_requests.decided_at<=datetime('now','-7 days')`).bind(me.id,targetId).run();
      // Snapshot 68 (KI8, 2274): kuerzlich abgelehnt = Fake-Erfolg
      // "Anfrage gesendet", obwohl der Status declined blieb.
      if(!ins.meta?.changes){
       const cur=await env.DB.prepare('SELECT status FROM follow_requests WHERE requester_id=? AND target_id=?').bind(me.id,targetId).first();
       if(cur?.status==='pending')
        return json({ok:true,following:false,requested:true,followers:null,message:'Follow-Anfrage gesendet.'});
       return json({ok:false,code:'follow_declined_recently',error:'Diese Follow-Anfrage wurde abgelehnt. Bitte versuche es in ein paar Tagen erneut.'},409);
      }
      return json({ok:true,following:false,requested:true,followers:null,message:'Follow-Anfrage gesendet.'});
    }
    await env.DB.prepare(`INSERT OR IGNORE INTO follows (follower_id,following_id)
      SELECT ?,u.id FROM users u LEFT JOIN profiles p ON p.user_id=u.id
      WHERE u.id=? AND ${followableWhere()}`).bind(me.id,targetId,me.id,me.id).run();
    if(!await followableUser(env,me.id,targetId))
      return json({ok:false,code:'target_not_found',error:'Nutzer nicht gefunden'},404);
    return json({ok:true,following:true,requested:false,followers:await eligibleFollowerCount(env,targetId)});
  }
  if(request.method==='POST'&&path==='location'){return json({ok:false,error:'Bitte den groben Dating-Standort verwenden'},410)}
  // Snapshot 109 (6386): Text-Varianten ehrlich voice_only statt
  // 404 (Methode/Unterpfad). Bot im Dating bleibt test_bot_not_dating.
  if(request.method!=='GET'&&((path==='comments'&&['PUT','PATCH','DELETE'].includes(request.method))||path==='comments/text'||path==='comments/send'||/^comments\/[1-9]\d*\/text$/.test(path)||/^videos\/[1-9]\d*\/comments\/text$/.test(path))){ // 110: Text-Varianten ehrlich voice_only statt 404
    const auth=await requireAdult(request,env);if(auth.error)return auth.error;
    return json({ok:false,code:'voice_only',error:'Hier geht nur Sprachnachricht. Text-Kommentar wurde nicht gesendet.'},400);
  }
  if(request.method!=='GET'&&((path==='messages'&&['PUT','PATCH','DELETE'].includes(request.method))||(['POST','PUT','PATCH'].includes(request.method)&&(/^(?:dating\/)?messages\/[1-9]\d*$/.test(path))))){
    const auth=await requireAdult(request,env);if(auth.error)return auth.error;
    if(isBotIdentity153(auth.user))return json({ok:false,code:'test_bot_not_dating' /*153/11943*/,error:'Test-Bots nehmen nicht am Dating teil.'},403);
    return json({ok:false,code:'method_not_allowed',error:'Text senden geht per POST an den Match-Chat. Es wurde nichts gesendet.'},405);
  }
  // 110/6441: Text-Varianten unter comments/messages/dating/
  // friends/inbox (z. B. comments/5/text, dating/text,
  // friends/message, inbox/text) ehrlich voice_only statt
  // generisch 404. Alt-Listen (GET) und Voice-Routen bleiben.
  if(request.method!=='GET'&&path.toLowerCase()!=='messages/read'&&/^(comments|messages|dating|friends|inbox|chat|dm|direct|private|conversation|conversations|thread|threads|reply|replies|antwort|antworten)\//.test(path.toLowerCase()) // 113: Synonyme + Case, 126/8087 messages/read Kern
     &&path.toLowerCase().split('/').some(seg=>{try{seg=decodeURIComponent(seg)}catch(e){}return['text','message','messages','comment','comments','kommentar','kommentare','nachricht','nachrichten','textnachricht','textnachrichten','schreiben','send','senden','abschicken','send-text','text-message','message-text','chat-message','direct-message','private-message','dm-text','texten','chatten','write','schreib','tippen','keyboard','chat-text','text-chat','sms','typing','tastatur','txt','texting','schreibnachricht','send-message','message-send','nachricht-senden','eingabe'].includes(seg.replace(/\.[a-z0-9]+$/,''))})){ // 117/116/113: kodierte Segmente + typing/txt
    const auth=await requireAdult(request,env);if(auth.error)return auth.error;
    if(path.startsWith('dating/')&&isBotIdentity153(auth.user)) /*153/11943*/
      return json({ok:false,code:'test_bot_not_dating',error:'Test-Bots nehmen nicht am Dating teil.'},403);
    return json({ok:false,code:'unsupported_content',error:'Das geht hier nicht. Text oder Sprachnachricht kannst du im Chat senden. Es wurde nichts gesendet.'},400);
  }
  // --- Dating/Match/Chat-Routen (Runde 6) ---
  if(path.startsWith('dating/')||path==='inbox'||path==='messages'||path==='messages/read'||path==='block'||path==='unmatch'||path==='report'||path==='nearby'){
    await ensureDatingTables(env);await ensureBubbleDesignColumns(env);
    if(request.method==='GET'&&path==='dating/profile'){
      const auth=await requireAdult(request,env);if(auth.error)return auth.error;
      if(isBotIdentity153(auth.user))return json({ok:false,code:'test_bot_not_dating' /*153/11943*/,error:'Test-Bots nehmen nicht am Dating teil.'},403); // 107: Alt-Profil auch nicht lesbar (Loeschen bleibt)
      const p=await myDatingProfile(env,auth.user.id);
      if(!hasDatingProfile(p)){
        // Nichts vom Dating zeigen: keine Altwerte, keine Profile, keine
        // Matches. Nur der Erstellen-Hinweis ist im Frontend sichtbar.
        return json({ok:true,can_see_dating_test_profiles:isMainAdmin(auth.user)&&adminModeOn(auth.user)&&!strictBot104(auth.user.is_test_bot) /*153/11941*/ /*143/9711 kein Username/'false'-Flag*/,profile:{profile_created:false,dating_visible:false,
          dating_suspended:strictFlag122(p.dating_suspended),show_city:false,show_distance:false,
          city:safeCity(p.own_city),has_location:false,photos:[]}});
      }
      const prefs=await getDatingPrefs(env,auth.user.id);
      return json({ok:true,can_see_dating_test_profiles:isMainAdmin(auth.user)&&adminModeOn(auth.user)&&!strictBot104(auth.user.is_test_bot) /*153/11941*/ /*143/9711 kein Username/'false'-Flag*/,profile:{profile_created:true,gender:p.gender||null,
        looking_for:p.looking_for||null,bio:p.dating_bio||null,photos:parseDatingPhotos(p.dating_photos),
        interests:p.interests||null,dating_visible:strictFlag122(p.dating_visible),
        dating_suspended:strictFlag122(p.dating_suspended),show_city:isOptIn(p.show_city),
        show_distance:isOptIn(p.show_distance),city:safeCity(p.own_city),
        has_location:validCoarse116(p.coarse_lat,p.coarse_lon), // 116: Junk ist kein Standort
        preferences:{looking_for_gender:prefs.looking_for_gender,age_min:prefs.age_min,
          age_max:prefs.age_max,max_distance_km:prefs.max_distance_km,goal:prefs.goal||null}}});
    }
    if((request.method==='PUT'||request.method==='POST'||request.method==='PATCH')&&path==='dating/profile'){ // 111: PATCH echt statt 404, Bot-Sperre unten
      // Dating-Profil entsteht nur durch ausdrueckliches Erstellen mit
      // eigenen Angaben. Registrierung/Profilzeile allein reicht nicht.
      // Stadt/Geburtstag sind keine Felder und werden nie uebernommen.
      const auth=await requireAdult(request,env);if(auth.error)return auth.error;const me=auth.user;
      if(isBotIdentity153(me))return json({ok:false,code:'test_bot_not_dating' /*153/11943*/,error:'Test-Bots nehmen nicht am Dating teil. Es wurde kein Dating-Profil erstellt.'},403); // 106: Bot nicht Dating (Loeschen bleibt)
      // Snapshot 62 (KI8, 1671): Dating-Profil-Schreiben (Moderation
      // + DB) war ungedrosselt, me/profile hat 20/Min.
      if(!await rateLimit(env,me.id,'dating_profile',20,'minute'))
        return json({ok:false,code:'rate_limited',error:'Bitte kurz warten.'},429);
      const parsed=await readProfileJson(request);if(parsed.error)return parsed.error;
      const body=parsed.body;
      if(!body||typeof body!=='object'||Array.isArray(body))
        return json({ok:false,code:'body_invalid',error:'Ungültige Daten. Es wurde nichts gespeichert.'},400);
      const allowed=new Set(['gender','bio','photos','interests','looking_for','looking_for_gender','age_min','age_max','max_distance_km','dating_visible','show_city','show_distance']);
      const bad=Object.keys(body).find(k=>!allowed.has(k));
      if(bad)return json({ok:false,code:'field_not_editable',error:'„'+bad+'“ kann im Dating-Profil nicht geändert werden. Stadt und Geburtstag sind fest.'},400);
      const p=await myDatingProfile(env,me.id);
      const creating=!hasDatingProfile(p);
      // Kein Auto-Anlegen von Dating-Filtern vor dem Erstellen:
      const currentPrefs=creating
        ?{looking_for_gender:null,age_min:null,age_max:null,max_distance_km:null}
        :await getDatingPrefs(env,me.id);
      let gender=creating?null:(p.gender||null);
      if(body.gender!==undefined){gender=body.gender;
        if(gender!==null&&!['female','male','diverse'].includes(gender))
          return json({ok:false,code:'gender_invalid',error:'Bitte ein gültiges Geschlecht fürs Dating wählen.'},400)}
      for(const field of ['dating_visible','show_city','show_distance']){
        if(body[field]!==undefined&&typeof body[field]!=='boolean')
          return json({ok:false,code:field+'_invalid',error:'Sichtbarkeit muss an oder aus sein.'},400);
      }
      // Sichtbar nur mit ausdruecklichem Opt-in (dating_visible:true im
      // Erstellen-/Speichern-Schritt); ohne Angabe bleibt es beim
      // bisherigen Zustand, beim Erstellen also unsichtbar.
      let visible=creating?false:(body.dating_visible===undefined?strictFlag122(p.dating_visible):body.dating_visible);
      if(visible&&p.account_visibility==='private')
        return json({ok:false,code:'dating_private_account',error:'Mit einem privaten Konto ist Dating nicht nutzbar.'},403);
      if(body.dating_visible===true&&strictFlag122(p.dating_suspended))return json({ok:false,code:'dating_suspended',error:'Dein Dating ist gerade pausiert und kann nicht eingeschaltet werden. Bitte wende dich an den Support.'},403);
      let bio=creating?null:(p.dating_bio||null);
      if(body.bio!==undefined){
        if(body.bio!==null&&(typeof body.bio!=='string'||codePoints(body.bio.trim())>300||BIDI_OR_INVISIBLE.test(body.bio)))
          return json({ok:false,code:'bio_invalid',error:'Dating-Bio: bitte höchstens 300 Zeichen ohne versteckte Sonderzeichen.'},400);
        bio=body.bio===null?null:(cleanText(body.bio,300).replace(/\n{3,}/g,'\n\n')||null);
      }
      let photos=creating?[]:parseDatingPhotos(p.dating_photos);
      if(body.photos!==undefined){
        if(!Array.isArray(body.photos)||body.photos.length>6)
          return json({ok:false,code:'photos_invalid',error:'Fotos: höchstens 6 eigene Flivanto-Media-Pfade.'},400);
        photos=[];
        for(const photo of body.photos){const r=normalizeAvatarUrl(photo,url);
          if(!r.ok||!r.value)return json({ok:false,code:'photos_invalid',error:'Fotos: Nur eigene Flivanto-Media-Pfade (/api/media/…) sind erlaubt, keine fremden Links.'},400);
          if(!photos.includes(r.value))photos.push(r.value);}
      }
      let interests=creating?null:(p.interests||null);
      if(body.interests!==undefined){
        const r=normalizeInterests(body.interests);
        if(!r.ok)return json({ok:false,code:'interests_invalid',error:'Interessen: höchstens 10 Begriffe à 30 Zeichen, durch Komma getrennt (insgesamt 200 Zeichen).'},400);
        interests=r.value;
      }
      let lookingFor=creating?null:(p.looking_for||null);
      if(body.looking_for!==undefined){
        if(body.looking_for!==null&&(typeof body.looking_for!=='string'||codePoints(body.looking_for.trim())>60||BIDI_OR_INVISIBLE.test(body.looking_for)))
          return json({ok:false,code:'looking_for_invalid',error:'„Ich suche“: bitte höchstens 60 Zeichen ohne versteckte Sonderzeichen.'},400);
        lookingFor=body.looking_for===null?null:(cleanText(body.looking_for,60).replace(/\s+/g,' ')||null);
      }
      const lookingForGender=body.looking_for_gender===undefined?(creating?null:currentPrefs.looking_for_gender):body.looking_for_gender;
      // Snapshot 69 (KI8, 2371): Validierung nur bei creating/visible -
      // unsichtbares Profil mit age_min>age_max endete im DB-CHECK (500),
      // falsches looking_for_gender/Entfernung wurde still ersetzt.
      if((creating||visible||body.looking_for_gender!==undefined)&&!['female','male','diverse','all'].includes(lookingForGender))
        return json({ok:false,code:'looking_for_gender_invalid',error:'Bitte wählen, wen du suchst.'},400);
      const ageMin=body.age_min===undefined?(creating?null:currentPrefs.age_min):body.age_min;
      const ageMax=body.age_max===undefined?(creating?null:currentPrefs.age_max):body.age_max;
      if((creating||visible||body.age_min!==undefined||body.age_max!==undefined)&&(!Number.isSafeInteger(ageMin)||!Number.isSafeInteger(ageMax)||ageMin<18||ageMin>120||ageMax<18||ageMax>120||ageMax<ageMin))
        return json({ok:false,code:'age_range_invalid',error:'Alter bitte von 18 bis 120 Jahren angeben (von ≤ bis). Es wurde nichts gespeichert.'},400);
      const maxDistance=body.max_distance_km===undefined?(creating?null:currentPrefs.max_distance_km):body.max_distance_km;
      if((creating||visible||body.max_distance_km!==undefined)&&![0,5,10,25,50,100].includes(maxDistance))
        return json({ok:false,code:'distance_invalid',error:'Entfernung bitte 5, 10, 25, 50, 100 km oder überall wählen.'},400);
      // Pflichtfelder beim Erstellen und solange sichtbar; Deaktivieren
      // (dating_visible:false) geht immer, auch bei Altbestand-Luecken.
      if((creating||visible)&&(!gender||!bio||!interests||!lookingFor))
        return json({ok:false,code:'dating_profile_incomplete',error:'Bitte Dating-Profil vollständig ausfüllen: Geschlecht, Bio, Interessen und „Ich suche“. Fotos sind optional, solange der Upload nicht aktiviert ist.'},400);
      const nextShowCity=body.show_city===undefined?(creating?false:isOptIn(p.show_city)):body.show_city;
      const nextShowDistance=body.show_distance===undefined?(creating?false:isOptIn(p.show_distance)):body.show_distance;
      if(!nextShowCity)visible=false; // Snapshot 72 (KI6): Stadt aus = Dating aus, kein 403
      if(visible&&!hasDatingLocation({...p,show_city:nextShowCity?1:0}))
        return datingLocationRequiredError();
      // Bio-Moderation serverseitig (Snapshot 43), als letzte Pruefung
      // vor dem Schreiben: nur wenn die Bio in dieser Anfrage mitkommt
      // (Erstellen/Bearbeiten/Formular-Speichern), nicht beim blossen
      // Ein-/Ausschalten ohne Bio - Deaktivieren geht immer. Bei Block/
      // Verwarnung wird NICHTS gespeichert (kein Teil-Update).
      {const modText=[(body.bio!==undefined&&bio?bio:''),(body.interests!==undefined?(interests||''):''),(body.looking_for!==undefined?(lookingFor||''):'' )].filter(Boolean).join(' ');
       if(modText){
        const bioError=await moderateDatingBio(env,me,modText,body.bio!==undefined?'Die Dating-Bio':'Das Dating-Profil');
        if(bioError)return bioError;
       }}
      const batchResults=await env.DB.batch([
        // Snapshot 88 (4248): Standort nur fuer Dating und nur solange
        // Dating an ist. Aus (oder Stadt aus) loescht den groben
        // Standort; Wiedereinschalten fragt ihn neu ab (nur Klick).
        env.DB.prepare(`UPDATE profiles SET gender=?,looking_for=?,dating_bio=?,dating_photos=?,interests=?,dating_visible=?,
          show_city=?,show_distance=?,dating_profile_created_at=CASE WHEN ?=1 THEN CURRENT_TIMESTAMP ELSE dating_profile_created_at END, /* 116: Junk heilen statt Fake-profile_created */
          coarse_lat=CASE WHEN ?=1 THEN coarse_lat ELSE NULL END,
          coarse_lon=CASE WHEN ?=1 THEN coarse_lon ELSE NULL END,
          location_updated_at=CASE WHEN ?=1 THEN location_updated_at ELSE NULL END,
          last_active_at=CURRENT_TIMESTAMP WHERE user_id=?`)
        .bind(gender,lookingFor,bio,JSON.stringify(photos),interests,visible?1:0,
          nextShowCity?1:0,nextShowDistance?1:0,creating?1:0,
          visible?1:0,visible?1:0,visible?1:0,
          me.id),
        env.DB.prepare(`INSERT INTO dating_preferences
          (user_id,looking_for_gender,age_min,age_max,max_distance_km,goal,updated_at)
          VALUES (?,?,?,?,?,?,CURRENT_TIMESTAMP)
          ON CONFLICT(user_id) DO UPDATE SET looking_for_gender=excluded.looking_for_gender,
            age_min=excluded.age_min,age_max=excluded.age_max,
            max_distance_km=excluded.max_distance_km,goal=excluded.goal,updated_at=CURRENT_TIMESTAMP`)
        .bind(me.id,{female:'weiblich',male:'männlich',diverse:'divers',all:'all'}[lookingForGender]||'all', // 134 Schema-Werte
          Number.isSafeInteger(ageMin)&&Number.isSafeInteger(ageMax)&&ageMin>=18&&ageMax<=120&&ageMax>=ageMin?ageMin:18,
          Number.isSafeInteger(ageMin)&&Number.isSafeInteger(ageMax)&&ageMin>=18&&ageMax<=120&&ageMax>=ageMin?ageMax:120,
          [0,5,10,25,50,100].includes(maxDistance)?maxDistance:50,lookingFor),
        ...(visible?[]:[dissolveMatchesStmt(env,me.id)]),
      ]);
      const matchesDissolved=visible?0:((batchResults[2]&&batchResults[2].meta&&batchResults[2].meta.changes)||0);
      return json({ok:true,profile_created:true,created:creating,dating_visible:visible,matches_dissolved:matchesDissolved});
    }
    if(request.method==='DELETE'&&path==='dating/profile'){
      // Snapshot 85 (KI8, 3974/3977): keep_matches/scheduled_at/
      // export_first wurden still ignoriert - Profil und Matches
      // wurden sofort geloescht/beendet.
      {const delBody=await safeBody(request);
       if(delBody.keep_matches===true||delBody.keep_data===true||delBody.export_first===true
          ||(delBody.scheduled_at!==undefined&&delBody.scheduled_at!==null))
        return json({ok:false,code:'dating_delete_unsupported',error:'Dating-Profil löschen wirkt sofort und beendet Matches; Behalten, Planen oder Export vorher gibt es hier nicht. Es wurde nichts gelöscht.'},400);}
      // Dating-Profil loeschen: danach ist Dating wieder komplett
      // gesperrt, bis der Nutzer es selbst neu erstellt. Matches/Chats
      // werden beendet (unmatched_at), Swipes/Filter/grober Standort und
      // Dating-Angaben geloescht. Blockierungen, Meldungen und eine
      // Dating-Pause (dating_suspended) bleiben bestehen (kein
      // Umgehen der Moderation durch Loeschen + Neuerstellen).
      // Geschlecht/Interessen bleiben im allgemeinen Profil erhalten.
      const auth=await requireAdult(request,env);if(auth.error)return auth.error;const me=auth.user;
      // Snapshot 62 (KI8, 1671): Loeschen teilt das Schreib-Limit.
      if(!await rateLimit(env,me.id,'dating_profile',20,'minute'))
        return json({ok:false,code:'rate_limited',error:'Bitte kurz warten.'},429);
      const p=await myDatingProfile(env,me.id);
      if(!hasDatingProfile(p))return datingProfileRequiredError();
      const batchResults=await env.DB.batch([
        dissolveMatchesStmt(env,me.id),
        env.DB.prepare('DELETE FROM swipes WHERE from_user_id=? OR to_user_id=?').bind(me.id,me.id),
        env.DB.prepare('DELETE FROM dating_preferences WHERE user_id=?').bind(me.id),
        /*153/11939 Daily-Wahl beider Seiten mit loeschen:
          sonst kam sie nach Neuerstellen am selben Tag
          zurueck, obwohl Swipes/Filter geloescht waren. */
        env.DB.prepare('DELETE FROM dating_daily_picks147 WHERE user_id=? OR to_user_id=?').bind(me.id,me.id),
        env.DB.prepare(`UPDATE profiles SET dating_profile_created_at=NULL,dating_visible=0,
          looking_for=NULL,dating_bio=NULL,dating_photos=NULL,show_city=0,show_distance=0,
          coarse_lat=NULL,coarse_lon=NULL,location_updated_at=NULL,
          last_active_at=CURRENT_TIMESTAMP WHERE user_id=?`).bind(me.id),
      ]);
      const matchesDissolved=(batchResults[0]&&batchResults[0].meta&&batchResults[0].meta.changes)||0;
      return json({ok:true,profile_created:false,dating_visible:false,matches_dissolved:matchesDissolved});
    }
    if(request.method==='GET'&&path==='dating/preferences'){
      const auth=await requireAdult(request,env);if(auth.error)return auth.error;
      if(isBotIdentity153(auth.user))return json({ok:false,code:'test_bot_not_dating' /*153/11943*/,error:'Test-Bots nehmen nicht am Dating teil.'},403); // 107
      if(!hasDatingProfile(await myDatingProfile(env,auth.user.id)))return datingProfileRequiredError();
      const prefs=await getDatingPrefs(env,auth.user.id);
      return json({ok:true,preferences:{looking_for_gender:prefs.looking_for_gender,age_min:prefs.age_min,
        age_max:prefs.age_max,max_distance_km:prefs.max_distance_km,goal:prefs.goal,interests:prefs.interests,
        smoking:prefs.smoking,alcohol:prefs.alcohol,children:prefs.children}});
    }
    if((request.method==='PUT'||request.method==='POST'||request.method==='PATCH')&&path==='dating/preferences'){ // 111
      const auth=await requireAdult(request,env);if(auth.error)return auth.error;
      if(isBotIdentity153(auth.user))return json({ok:false,code:'test_bot_not_dating' /*153/11943*/,error:'Test-Bots nehmen nicht am Dating teil.'},403); // 106
      if(!hasDatingProfile(await myDatingProfile(env,auth.user.id)))return datingProfileRequiredError();
      // Snapshot 62 (KI8, 1672): Filter-Schreiben war ungedrosselt.
      if(!await rateLimit(env,auth.user.id,'dating_preferences',20,'minute'))
        return json({ok:false,code:'rate_limited',error:'Bitte kurz warten.'},429);
      const body=await safeBody(request);
      // Snapshot 62 (KI8, 1677): mitgesendete ungueltige Werte ehrlich
      // 400 statt still 'all'/50 km zu speichern (fehlend = Default).
      if(body.looking_for_gender!==undefined&&!['female','male','diverse','all'].includes(body.looking_for_gender))
        return json({ok:false,code:'looking_for_gender_invalid',error:'Bitte wählen, wen du suchst. Es wurde nichts gespeichert.'},400);
      // Snapshot 80 (KI8, 3474): Synonyme min_age/max_age/
      // distance_km/gender wurden still ignoriert (alter Filter
      // blieb), statt ehrlich auf die echten Felder zu zeigen.
      if(['min_age','max_age','distance_km','max_distance','gender'].some(f=>body[f]!==undefined))
        return json({ok:false,code:'preference_field_invalid',error:'Bitte age_min, age_max, max_distance_km und looking_for_gender verwenden. Es wurde nichts gespeichert.'},400);
      // Snapshot 70 (KI8, 2471): Teil-Update setzte alle anderen
      // Filter auf Default/null zurueck, String-Entfernung und
      // Objekt-Freitexte wurden still koerziert/geloescht.
      /*153/11935 Unbekannte Filter (verified_only/online_only
        u. a.) ehrlich ablehnen statt ok ohne Wirkung. */
      if(Object.keys(body).some(k=>!['looking_for_gender','age_min','age_max','max_distance_km','goal','interests','smoking','alcohol','children'].includes(k)))
        return json({ok:false,code:'preference_field_invalid',error:'Diesen Filter gibt es nicht. Es wurde nichts gespeichert.'},400);
      if(body.max_distance_km!==undefined&&![0,5,10,25,50,100].includes(body.max_distance_km))
        return json({ok:false,code:'distance_invalid',error:'Entfernung bitte 5, 10, 25, 50, 100 km oder überall wählen. Es wurde nichts gespeichert.'},400);
      const textCaps={goal:60,interests:200,smoking:40,alcohol:40,children:40};
      for(const [field,cap] of Object.entries(textCaps)){
        const v=body[field];
        if(v!==undefined&&v!==null&&(typeof v!=='string'||[...stripInvisible(v).trim()].length>cap))
          return json({ok:false,code:'preference_invalid',error:'Bitte Filter als Text eingeben (max. '+cap+' Zeichen). Es wurde nichts gespeichert.'},400);
      }
      const curPrefs=await getDatingPrefs(env,auth.user.id);
      const gender=body.looking_for_gender===undefined
        ?(['female','male','diverse','all'].includes(curPrefs.looking_for_gender)?curPrefs.looking_for_gender:'all')
        :body.looking_for_gender;
      // Altersfilter strikt 18-120: keine stille Kappung mehr (99 war die
      // alte Kappe), ungueltige Werte werden ehrlich abgelehnt.
      const ageMin=body.age_min===undefined?curPrefs.age_min:body.age_min;
      const ageMax=body.age_max===undefined?curPrefs.age_max:body.age_max;
      if(!Number.isSafeInteger(ageMin)||!Number.isSafeInteger(ageMax)
         ||ageMin<18||ageMin>120||ageMax<18||ageMax>120||ageMax<ageMin)
        return json({ok:false,code:'age_range_invalid',error:'Alter bitte von 18 bis 120 Jahren angeben (von ≤ bis). Es wurde nichts gespeichert.'},400);
      /*153/11936 Alt-Entfernung ausserhalb der Liste (z. B.
        30 km, Entdecken ehrte sie) bei Teil-Update nicht
        still auf 50 km erweitern: ehrlich Wahl verlangen. */
      if(body.max_distance_km===undefined&&
         ![0,5,10,25,50,100].includes(curPrefs.max_distance_km))
        return json({ok:false,code:'distance_invalid',error:'Bitte Entfernung neu wählen (5, 10, 25, 50, 100 km oder überall). Es wurde nichts gespeichert.'},400);
      const dist=body.max_distance_km===undefined
        ?curPrefs.max_distance_km
        :body.max_distance_km;
      const prefText=field=>body[field]===undefined
        ?(typeof curPrefs[field]==='string'?cleanText(curPrefs[field],textCaps[field])||null:null)
        :(body[field]===null?null:cleanText(body[field],textCaps[field])||null);
      // Snapshot 64 (KI8, 1877): Dating-Filter-Freitexte (Ziel/
      // Interessen/Rauchen/Alkohol/Kinder) waren unmoderiert speicher-
      // bar - wie Dating-Bio pruefen, bei Block nichts speichern.
      {const modText=[body.goal,body.interests,body.smoking,body.alcohol,body.children]
        .map(v=>cleanText(v,200)).filter(Boolean).join(' ');
       if(modText){const modErr=await moderateLiveText(env,auth.user,modText,'dating','Die Dating-Filter wurden nicht gespeichert.');if(modErr)return modErr}}
      await env.DB.prepare(`INSERT INTO dating_preferences
          (user_id,looking_for_gender,age_min,age_max,max_distance_km,goal,interests,smoking,alcohol,children,updated_at)
          VALUES (?,?,?,?,?,?,?,?,?,?,CURRENT_TIMESTAMP)
          ON CONFLICT(user_id) DO UPDATE SET looking_for_gender=excluded.looking_for_gender,
            age_min=excluded.age_min,age_max=excluded.age_max,max_distance_km=excluded.max_distance_km,
            goal=excluded.goal,interests=excluded.interests,smoking=excluded.smoking,
            alcohol=excluded.alcohol,children=excluded.children,updated_at=CURRENT_TIMESTAMP`)
        .bind(auth.user.id,{female:'weiblich',male:'männlich',diverse:'divers',all:'all'}[gender]||'all',ageMin,ageMax,dist, // 134 Schema-Werte
          prefText('goal'),prefText('interests'),
          prefText('smoking'),prefText('alcohol'),
          prefText('children')).run();
      return json({ok:true,preferences:{looking_for_gender:gender,age_min:ageMin,age_max:ageMax,max_distance_km:dist,goal:prefText('goal'),interests:prefText('interests'),smoking:prefText('smoking'),alcohol:prefText('alcohol'),children:prefText('children')}}); /*130/8413 voller Stand*/
    }
    // 146 Zusatz Events/Speed-Dating echt: nur echte
    // Termine + echte Teilnehmer aus D1, leer = leere Liste,
    // 18+/Dating-Profil/Stadt/grob ueber requireDatingOptIn,
    // Bots nie, Blockierte nie, Stadt nur Host-Stadt (grob,
    // nie Adresse/Koordinaten), kein Preis/Echtgeld.
    if(request.method==='GET'&&path==='dating/events'){
      const auth=await requireDatingOptIn(request,env);if(auth.error)return auth.error;
      const me=auth.user;
      if(!await rateLimit(env,me.id,'dating_events',60,'minute'))return json({ok:false,error:'Bitte kurz warten'},429);
      const rows=await env.DB.prepare(`SELECT e.id,e.host_id,e.title,e.city,e.starts_at,e.capacity,
          u.username AS host_username,u.display_name AS host_display_name,u.avatar_url AS host_avatar_url,u.is_test_bot AS host_is_test_bot,pm149.etag AS host_avatar_etag149, /*149/10316*/
          (SELECT COUNT(*) FROM dating_event_participants dp JOIN users u ON u.id=dp.user_id WHERE dp.event_id=e.id AND ${eligibleTarget('u')} AND ${notBotSql104('u')}) AS participant_count, /*148/10268 nur echte berechtigte Teilnehmer zaehlen, keine Bots/Gesperrten*/
          EXISTS(SELECT 1 FROM dating_event_participants dp WHERE dp.event_id=e.id AND dp.user_id=?) AS joined
        FROM dating_events e JOIN users u ON u.id=e.host_id JOIN profiles p ON p.user_id=u.id LEFT JOIN profile_media pm149 ON pm149.user_id=u.id AND pm149.kind='avatar'
        WHERE datetime(e.starts_at)>datetime('now','-1 hour') AND datetime(e.starts_at)<datetime('now','+91 days') /*147/10158 ISO-T vs SQLite-Format*/
          AND ${eligibleTarget('u')} AND ${testDatingSql133(me,'u')}
          AND ${flagSql122('p.dating_visible')} AND (NOT ${flagSql122('p.dating_suspended')})
          AND COALESCE(p.account_visibility,'public')<>'private' /*153/12265 Dezent-Host war mit Stadt sichtbar*/
          AND NOT EXISTS (SELECT 1 FROM blocks bl WHERE (bl.blocker_id=? AND bl.blocked_id=u.id) OR (bl.blocker_id=u.id AND bl.blocked_id=?))
        ORDER BY e.starts_at,e.id LIMIT 31`).bind(me.id,me.id,me.id).all(); /*149/10357 Kappung ehrlich*/
      const evRows149=rows.results||[];
      return json({ok:true,truncated:evRows149.length>30,
        events:evRows149.slice(0,30).map(e=>({
        id:e.id,host_id:e.host_id,
        title:safePublicText(e.title,80,'Speed-Dating','dating'),
        city:typeof e.city==='string'&&e.city.trim().length<=80?e.city.trim():null,
        starts_at:e.starts_at,
        // 149/10357: Junk-Kapazitaet (Text/Bruch) nie als Zahl
        capacity:Number.isSafeInteger(Number(e.capacity))
          &&Number(e.capacity)>=2&&Number(e.capacity)<=50
          ?Number(e.capacity):null,
        participant_count:Number.isSafeInteger(Number(e.participant_count))
          &&Number(e.participant_count)>=0
          ?Number(e.participant_count):null,
        joined:!!e.joined,is_host:e.host_id===me.id,
        host_username:safeUsername(e.host_username),
        host_display_name:botName138(e.host_display_name,e.host_username,e.host_is_test_bot),
        host_avatar_url:avatarUrl149(e.host_avatar_etag149,e.host_username,e.host_avatar_url)}))}); /*149*/
    }
    if(request.method==='POST'&&path==='dating/events'){
      const auth=await requireDatingOptIn(request,env);if(auth.error)return auth.error;
      const me=auth.user,body=await safeBody(request);
      if(!await rateLimit(env,me.id,'dating_event_create',10,'day'))return rate429155('day','Heute keine weiteren Events. Bitte später erneut.'); // 155/13373
      if(['price','price_coins','ticket_price','amount','coins','address','street','latitude','longitude','lat','lon'].some(f=>body[f]!==undefined&&body[f]!==null&&body[f]!==0&&body[f]!==''))
        return json({ok:false,code:'event_unsupported',error:'Speed-Dating ist kostenlos, nur Stadt (keine Adresse/Koordinaten). Es wurde nichts erstellt.'},400);
      // 147/10158: fremde Angaben (host_id/city/participant_count/
      // fake-Zahlen) nie still ignorieren.
      if(Object.keys(body).some(k=>!['title','starts_at','capacity','price','price_coins','ticket_price','amount','coins','address','street','latitude','longitude','lat','lon'].includes(k)))
        return json({ok:false,code:'event_field_unsupported',error:'Diese Angabe gibt es beim Speed-Dating nicht. Es wurde nichts erstellt.'},400);
      const title=cleanText(body.title,80);
      const startsMs=typeof body.starts_at==='string'?Date.parse(body.starts_at):NaN;
      const capacity=body.capacity===undefined?20:body.capacity;
      if(!title||[...title].length>80||Number.isNaN(startsMs)
         ||startsMs<Date.now()+5*60000||startsMs>Date.now()+90*86400e3
         ||!Number.isSafeInteger(capacity)||capacity<2||capacity>50)
        return json({ok:false,error:'Titel, Start in der Zukunft (max. 90 Tage) und 2–50 Plätze nötig.'},400);
      const modErr=await moderateDatingBio(env,me,title,'Das Event');if(modErr)return modErr;
      // Lokaler Launch ehrlich: Stadt = echte Profil-Stadt des
      // Creators, nie Wunsch-/Fake-Stadt aus dem Request.
      const city=(auth.profile&&auth.profile.own_city)||null;
      const startsIso=new Date(startsMs).toISOString();
      // 149/10357: Duplicate-Check war nicht atomar (zwei
      // gleichzeitige Creates = zwei gleiche Events). Insert
      // nur, wenn kein gleiches Event existiert; Teilnahme
      // nur, wenn genau dieses Event angelegt wurde. ID-
      // Kollision ehrlich mit neuer ID wiederholen.
      for(let attempt149=0;attempt149<3;attempt149++){
        const eventId=parseInt(randomToken().slice(0,13),16)||1;
        let res149;
        try{
          res149=await env.DB.batch([
            env.DB.prepare(`INSERT INTO dating_events
              (id,host_id,title,city,starts_at,capacity)
              SELECT ?,?,?,?,?,? WHERE NOT EXISTS(
                SELECT 1 FROM dating_events
                WHERE host_id=? AND title=? AND starts_at=?)`)
              .bind(eventId,me.id,title,city,startsIso,capacity,
                me.id,title,startsIso),
            env.DB.prepare(`INSERT INTO dating_event_participants
              (event_id,user_id) SELECT ?,?
              WHERE EXISTS(SELECT 1 FROM dating_events WHERE id=?)`)
              .bind(eventId,me.id,eventId)]);
        }catch(e149){
          if(/unique|constraint/i.test(String(e149&&e149.message||''))
             &&attempt149<2)continue;
          throw e149;
        }
        if(res149[0].meta?.changes)
          return json({ok:true,duplicate:false,event_id:eventId,participant_count:1,joined:true});
        const dup=await env.DB.prepare('SELECT id FROM dating_events WHERE host_id=? AND title=? AND starts_at=?')
          .bind(me.id,title,startsIso).first();
        if(dup)return json({ok:true,duplicate:true,event_id:dup.id});
      }
      return json({ok:false,error:'Event konnte gerade nicht erstellt werden. Es wurde nichts erstellt.'},503);
    }
    if(request.method==='POST'&&(path==='dating/events/join'||path==='dating/events/leave')){
      const auth=await requireDatingOptIn(request,env);if(auth.error)return auth.error;
      const me=auth.user,body=await safeBody(request);
      if(!await rateLimit(env,me.id,'dating_event_join',60,'minute'))return json({ok:false,error:'Bitte kurz warten'},429);
      if(Object.keys(body).some(k=>k!=='event_id'))
        return json({ok:false,code:'event_field_unsupported',error:'Diese Angabe gibt es hier nicht. Es wurde nichts gebucht.'},400); /*147/10158*/
      const eventId=body.event_id;
      if(!Number.isSafeInteger(eventId)||eventId<1)return json({ok:false,error:'Event fehlt.'},400);
      const ev=await env.DB.prepare(`SELECT e.id,e.host_id,e.capacity,e.starts_at,COALESCE(p.account_visibility,'public') AS host_visibility153, /*153/12265*/
          (SELECT COUNT(*) FROM dating_event_participants dp JOIN users u ON u.id=dp.user_id WHERE dp.event_id=e.id AND ${eligibleTarget('u')} AND ${notBotSql104('u')}) AS participant_count
        FROM dating_events e JOIN users u ON u.id=e.host_id JOIN profiles p ON p.user_id=u.id
        WHERE e.id=? AND datetime(e.starts_at)>datetime('now','-1 hour') /*147/10158*/
          AND ${eligibleTarget('u')} AND ${testDatingSql133(me,'u')}
          AND ${flagSql122('p.dating_visible')} AND (NOT ${flagSql122('p.dating_suspended')})
          AND NOT EXISTS (SELECT 1 FROM blocks bl WHERE (bl.blocker_id=? AND bl.blocked_id=u.id) OR (bl.blocker_id=u.id AND bl.blocked_id=?))`)
        .bind(eventId,me.id,me.id).first();
      if(!ev)return json({ok:false,error:'Event nicht gefunden.'},404);
      // 153/12265: Beitreten bei Dezent/privatem Host ehrlich
      // 404 wie unsichtbar; Verlassen bleibt immer moeglich.
      if(path==='dating/events/join'&&ev.host_id!==me.id&&ev.host_visibility153==='private')
        return json({ok:false,error:'Event nicht gefunden.'},404);
      if(path==='dating/events/leave'){
        if(ev.host_id===me.id){
          await env.DB.batch([
            env.DB.prepare('DELETE FROM dating_event_participants WHERE event_id=?').bind(eventId),
            env.DB.prepare('DELETE FROM dating_events WHERE id=? AND host_id=?').bind(eventId,me.id)]); /*147/10158 keine Waisen*/
          return json({ok:true,event_id:eventId,joined:false,cancelled:true,participant_count:0});
        }
        const del153=await env.DB.prepare('DELETE FROM dating_event_participants WHERE event_id=? AND user_id=?')
          .bind(eventId,me.id).run();
        const c=await env.DB.prepare(`SELECT COUNT(*) AS n FROM dating_event_participants dp JOIN users u ON u.id=dp.user_id WHERE dp.event_id=? AND ${eligibleTarget('u')} AND ${notBotSql104('u')}`)
          .bind(eventId).first(); /*148/10268*/
        /*153/12287: gar nicht dabei gewesen = duplicate ehrlich,
          kein vorgetaeuschtes Abmelden; Zahl unbekannt nie 0.*/
        return json({ok:true,event_id:eventId,joined:false,
          duplicate:!(del153.meta?.changes),
          participant_count:Number.isSafeInteger(Number(c?.n))&&c?.n!=null?Number(c.n):null});
      }
      const already=await env.DB.prepare('SELECT 1 AS x FROM dating_event_participants WHERE event_id=? AND user_id=?')
        .bind(eventId,me.id).first();
      // 147/10158: Kapazitaet atomar im INSERT pruefen (zwei
      // gleichzeitige Joins konnten sonst ueber capacity gehen).
      const ins147=await env.DB.prepare(`INSERT OR IGNORE INTO dating_event_participants (event_id,user_id)
        SELECT ?,? WHERE EXISTS(SELECT 1 FROM dating_events e WHERE e.id=?
          AND datetime(e.starts_at)>datetime('now','-1 hour')
          AND typeof(e.capacity) IN ('integer','real')
          AND e.capacity=CAST(e.capacity AS INTEGER)
          AND e.capacity BETWEEN 2 AND 50
          AND (SELECT COUNT(*) FROM dating_event_participants dp JOIN users u ON u.id=dp.user_id WHERE dp.event_id=e.id AND ${eligibleTarget('u')} AND ${notBotSql104('u')})<e.capacity)`) /*149/10357 Text-Kapazitaet war unbegrenzt (INTEGER<TEXT)*/
        .bind(eventId,me.id,eventId).run(); /*148/10268 Kapazitaet wie Anzeige: nur Berechtigte, Event noch aktuell*/
      if(!already&&!ins147.meta?.changes)
        return json({ok:false,code:'event_full',error:'Dieses Speed-Dating ist voll. Es wurde nichts gebucht.'},409);
      const c2=await env.DB.prepare(`SELECT COUNT(*) AS n FROM dating_event_participants dp JOIN users u ON u.id=dp.user_id WHERE dp.event_id=? AND ${eligibleTarget('u')} AND ${notBotSql104('u')}`)
        .bind(eventId).first(); /*148/10268*/
      return json({ok:true,event_id:eventId,joined:true,duplicate:!!already,participant_count:Number.isSafeInteger(Number(c2?.n))&&c2?.n!=null?Number(c2.n):null}); /*153 unbekannt nie 0*/
    }
    if(request.method==='GET'&&path==='dating/likes'){
      // 130/8415+8418: Premium "Wer mag mich". Ohne Premium nur
      // echte Anzahl, keine Namen/Bilder/Stadt/Entfernung. Mit
      // Premium Profile OHNE Stadt/Entfernung (Standort nur auf
      // Swipe-Karten), echte Gesamtzahl + Offset/Limit (vorher
      // count max. 51 und alles ab 51 unerreichbar). Bots nie.
      const auth=await requireDatingOptIn(request,env);if(auth.error)return auth.error;
      const me=auth.user,myProfile=auth.profile;
      if(!await rateLimit(env,me.id,'dating_likes',60,'minute'))return json({ok:false,error:'Bitte kurz warten'},429);
      const lOffRaw=url.searchParams.get('offset');
      const lLimRaw=url.searchParams.get('limit');
      if((lOffRaw!==null&&!/^\d{1,6}$/.test(lOffRaw))
         ||(lLimRaw!==null&&!/^[1-9]\d{0,5}$/.test(lLimRaw)))
        return json({ok:false,code:'invalid_pagination',error:'Limit/Offset bitte als ganze Zahlen angeben.'},400);
      const lLimit=Math.min(50,Number(lLimRaw)||50);
      const lOffset=Math.min(10000,Number(lOffRaw)||0);
      const premium=await hasActivePremium(env,me.id);
      const likesAgeWin144=birthdateWindowForAge(18,120); /*144 Count=Zeilen, sonst Pagination wiederholt/ueberspringt*/
      const likesWhere=`sw.to_user_id=? AND sw.liked=1 AND u.id<>? AND u.birthdate BETWEEN ? AND ? AND ${eligibleTarget()} AND ${testDatingSql133(me,'u')}
          AND (datetime(p.dating_profile_created_at) IS NOT NULL AND datetime(p.dating_profile_created_at)>='2000-01-01') AND ${flagSql122('p.show_city')} AND u.city IS NOT NULL AND trim(u.city)<>'' AND p.coarse_lat IS NOT NULL AND p.coarse_lon IS NOT NULL AND abs(p.coarse_lat*20-round(p.coarse_lat*20))<0.001 AND abs(p.coarse_lon*20-round(p.coarse_lon*20))<0.001 AND ${flagSql122('p.dating_visible')} AND (NOT ${flagSql122('p.dating_suspended')})
          AND COALESCE(p.account_visibility,'public') IN ('public','followers')
          AND NOT EXISTS (SELECT 1 FROM swipes mine WHERE mine.from_user_id=? AND mine.to_user_id=u.id)
          AND ${NO_BLOCK_WITH_ME}`;
      const countRow=await env.DB.prepare(`SELECT COUNT(*) AS n
        FROM swipes sw JOIN users u ON u.id=sw.from_user_id
        JOIN profiles p ON p.user_id=u.id WHERE ${likesWhere}`)
        .bind(me.id,me.id,likesAgeWin144.earliest,likesAgeWin144.latest,me.id,me.id,me.id).first(); /*144*/
      const totalLikes=Number(countRow&&countRow.n||0);
      /*147/10127 Ohne Premium nur echte Anzahl: has_more/
        truncated waren total>50 (feste 50 statt Limit/Offset)
        und suggerierten eine ladbare Folgeseite, die es ohne
        Premium nicht gibt. Ehrlich: keine Seite, kein Next. */
      if(!premium)return json({ok:true,premium:false,premium_extra:'wer_mag_mich',basis_free:true,note:'Ohne Premium nur die echte Anzahl, keine Namen/Bilder. Basis-Dating bleibt gratis.',count:totalLikes, /*153/12156*/
        truncated:false,profiles:[],limit:lLimit,offset:lOffset,
        has_more:false,next_offset:null});
      const {results}=await env.DB.prepare(`SELECT u.id,u.username,u.display_name,u.bio,u.is_test_bot,u.birthdate,u.avatar_url,
          pm145.etag AS _avatar_etag145,p.gender,p.looking_for,p.dating_bio,p.dating_photos,p.interests,p.show_city,p.show_distance,p.last_active_at,
          sw.super_like AS liked_super,sw.created_at AS liked_at
        FROM swipes sw JOIN users u ON u.id=sw.from_user_id JOIN profiles p ON p.user_id=u.id LEFT JOIN profile_media pm145 ON pm145.user_id=u.id AND pm145.kind='avatar' /*145/9928*/
        WHERE ${likesWhere}
        ORDER BY sw.super_like DESC,sw.created_at DESC,sw.from_user_id DESC LIMIT ? OFFSET ?`)
        .bind(me.id,me.id,likesAgeWin144.earliest,likesAgeWin144.latest,me.id,me.id,me.id,lLimit,lOffset).all(); /*144*/
      const rows=results||[]; /*145/9926 SQL-Altersfenster kanonisch, Count=Zeilen*/
      const effects=await activeEffectsFor(env,rows.map(r=>r.id));
      const profiles=rows.map(r=>{const e=effects.get(r.id);
        r.premium=!!(e&&e.premium);r.profile_effects=(e&&e.profile_effects)||[];r._boost=false;
        r.city=null;r.coarse_lat=null;r.coarse_lon=null;
        const {_km,_boost,...card}=datingCard(r,myProfile);
        return {...card,city:null,distance_label:null,
          super_like:!!r.liked_super,liked_at:r.liked_at||null}});
      const hasMoreLikes=totalLikes>lOffset+profiles.length;
      return json({ok:true,premium:true,premium_extra:'wer_mag_mich',basis_free:true,count:totalLikes, /*153/12156*/
        truncated:hasMoreLikes,has_more:hasMoreLikes,profiles,
        limit:lLimit,offset:lOffset,
        next_offset:hasMoreLikes?lOffset+profiles.length:null});
    }
    if(request.method==='GET'&&path==='dating/daily-match'){
      /*147/10121 Daily Match echt + stabil: genau ein echtes
        Profil pro Berliner Tag, Wahl in dating_daily_picks147
        persistiert. Vorher: Hash%Pool-Laenge - die Wahl
        wechselte am selben Tag, sobald jemand neu kam,
        pausierte oder Filter/Pool sich aenderte (auch nach
        schon getroffener Entscheidung). Jetzt: gespeicherte
        Wahl bleibt den ganzen Tag; wird sie unverfuegbar
        (Pause/Block/privat/Bot), ehrlich leer statt still
        ein anderes Profil. Filter wirken auf die erste Wahl
        des Tages; spaeterer Filterwechsel wuerfelt nicht neu
        (gilt fuer Entdecken + morgen). Keine Match-%/Fake.
        Standort nur grob auf dieser Swipe-Karte. */
      const auth=await requireDatingOptIn(request,env);if(auth.error)return auth.error;
      const me=auth.user,myProfile=auth.profile;
      if(!await rateLimit(env,me.id,'dating_daily_match',60,'minute'))
        return json({ok:false,code:'rate_limited',error:'Bitte kurz warten.'},429);
      const prefs=await getDatingPrefs(env,me.id);
      const ageWin=birthdateWindowForAge(prefs.age_min,prefs.age_max);
      const date146=formatYmd(berlinToday());
      const undo146=await datingUndoState130(env,me.id);
      const dailyCols147=`u.id,u.username,u.display_name,u.bio,u.is_test_bot,CASE WHEN ${flagSql122('p.show_city')} THEN u.city ELSE NULL END AS city,u.birthdate,u.avatar_url,
            pm145.etag AS _avatar_etag145,p.gender,p.looking_for,p.dating_bio,p.dating_photos,p.interests,p.show_city,p.show_distance,p.coarse_lat AS coarse_lat,p.coarse_lon AS coarse_lon,p.last_active_at`;
      const dailyWhere147=`u.id<>? AND ${eligibleTarget()} AND ${testDatingSql133(me,'u')}
            AND (datetime(p.dating_profile_created_at) IS NOT NULL AND datetime(p.dating_profile_created_at)>='2000-01-01') AND ${flagSql122('p.show_city')} AND u.city IS NOT NULL AND trim(u.city)<>'' AND p.coarse_lat IS NOT NULL AND p.coarse_lon IS NOT NULL AND abs(p.coarse_lat*20-round(p.coarse_lat*20))<0.001 AND abs(p.coarse_lon*20-round(p.coarse_lon*20))<0.001 AND ${flagSql122('p.dating_visible')} AND (NOT ${flagSql122('p.dating_suspended')})
            AND COALESCE(p.account_visibility,'public') IN ('public','followers')
            AND ${NO_BLOCK_WITH_ME}`;
      const dailyRow147=async(id147)=>env.DB.prepare(`SELECT ${dailyCols147}
          FROM users u JOIN profiles p ON p.user_id=u.id LEFT JOIN profile_media pm145 ON pm145.user_id=u.id AND pm145.kind='avatar'
          WHERE u.id=? AND ${dailyWhere147}`)
          .bind(id147,me.id,me.id,me.id).first();
      let pick147=null,stored147=null,poolTruncated153=false; /*153/11940*/
      try{stored147=await env.DB.prepare(
        'SELECT to_user_id FROM dating_daily_picks147 WHERE user_id=? AND pick_date=?')
        .bind(me.id,date146).first()}catch(e){stored147=null}
      if(stored147&&Number.isSafeInteger(stored147.to_user_id)){
        pick147=await dailyRow147(stored147.to_user_id);
        if(pick147){
          const c147=datingCard(pick147,myProfile);
          if(c147.age===null)pick147=null;else pick147._card146=c147;
        }
        if(!pick147)
          return json({ok:true,date:date146,profile:null,
            reason:'daily_unavailable',
            note:'Dein Daily Match von heute ist gerade nicht verfügbar. Morgen gibt es ein neues – heute wird kein anderes Profil ausgewürfelt.',
            can_undo:undo146.can_undo,last_swipe:undo146.last_swipe});
      }else{
        let pool146=[],scanned146=0,exhausted146=false;
        while(scanned146<5000&&!exhausted146){
          const batch146=Math.min(201,5000-scanned146);
          const q146=await env.DB.prepare(`SELECT ${dailyCols147}
            FROM users u JOIN profiles p ON p.user_id=u.id LEFT JOIN profile_media pm145 ON pm145.user_id=u.id AND pm145.kind='avatar'
            WHERE ${dailyWhere147}
              AND NOT EXISTS(SELECT 1 FROM swipes s152 WHERE s152.from_user_id=? AND s152.to_user_id=u.id) /*152 Daily nie schon geswiped*/
              AND (?='all' OR p.gender=?)
              AND u.birthdate BETWEEN ? AND ?
            ORDER BY u.id ASC LIMIT ? OFFSET ?`)
            .bind(me.id,me.id,me.id,me.id,prefs.looking_for_gender,prefs.looking_for_gender,ageWin.earliest,ageWin.latest,batch146,scanned146).all();
          const rows146=q146.results||[];
          scanned146+=rows146.length;
          if(rows146.length<batch146)exhausted146=true;
          for(const r of rows146){
            const c=datingCard(r,myProfile);
            if(c.age===null||c.age<prefs.age_min||c.age>prefs.age_max)continue;
            if(prefs.max_distance_km>0&&(c._km===null||c._km>prefs.max_distance_km))continue;
            r._card146=c;pool146.push(r);
          }
        }
        poolTruncated153=!exhausted146; /*153/11940 Deckel ehrlich*/
        if(!pool146.length)
          return json({ok:true,date:date146,profile:null,
            pool_truncated:poolTruncated153,
            reason:'no_profile_for_filters',
            note:'Heute kein echtes Profil zu deinen Filtern. Filter ändern oder morgen erneut prüfen.',
            can_undo:undo146.can_undo,last_swipe:undo146.last_swipe});
        let hash146=2166136261;
        const seed146=me.id+':'+date146;
        for(let i=0;i<seed146.length;i++){
          hash146^=seed146.charCodeAt(i);
          hash146=Math.imul(hash146,16777619)>>>0;
        }
        pick147=pool146[hash146%pool146.length];
        /* Wahl festhalten; paralleler Request gewinnt, dann
           dessen Wahl laden statt eigener (kein Wechsel). */
        try{
          await env.DB.prepare(`INSERT OR IGNORE INTO dating_daily_picks147(user_id,pick_date,to_user_id) VALUES(?,?,?)`)
            .bind(me.id,date146,pick147.id).run();
          const won147=await env.DB.prepare(
            'SELECT to_user_id FROM dating_daily_picks147 WHERE user_id=? AND pick_date=?')
            .bind(me.id,date146).first();
          if(won147&&won147.to_user_id!==pick147.id){
            const other147=await dailyRow147(won147.to_user_id);
            /*153/11938 Parallel-Gewinner ohne gueltiges Alter
              (18-120) ehrlich unavailable statt Karte mit
              age:null (Frontend-Fehler + Retry-Schleife). */
            if(other147)other147._card146=datingCard(other147,myProfile);
            if(!other147||other147._card146.age===null)
              return json({ok:true,date:date146,profile:null,
                reason:'daily_unavailable',
                note:'Dein Daily Match von heute ist gerade nicht verfügbar. Morgen gibt es ein neues.',
                can_undo:undo146.can_undo,last_swipe:undo146.last_swipe});
            pick147=other147;
          }
        }catch(e){/* Tabelle heilt ensureDatingTables; Wahl bleibt deterministisch */}
      }
      const eff146=(await activeEffectsFor(env,[pick147.id])).get(pick147.id);
      pick147._card146.premium=!!(eff146&&eff146.premium);
      pick147._card146.profile_effects=(eff146&&eff146.profile_effects)||[];
      const {_km,_boost,...card146}=pick147._card146;
      const swipe146=await env.DB.prepare(
        'SELECT liked,super_like FROM swipes WHERE from_user_id=? AND to_user_id=?')
        .bind(me.id,pick147.id).first();
      let match146=null;
      if(swipe146&&strictFlag122(swipe146.liked)){
        const a146=Math.min(me.id,pick147.id),b146=Math.max(me.id,pick147.id);
        match146=await env.DB.prepare(
          'SELECT id FROM matches WHERE user_a_id=? AND user_b_id=? AND unmatched_at IS NULL')
          .bind(a146,b146).first();
      }
      return json({ok:true,date:date146,profile:card146,
        pool_truncated:poolTruncated153, /*153/11940*/
        already_decided:!!swipe146,
        liked:swipe146?!!strictFlag122(swipe146.liked):null,
        super_like:swipe146?!!strictFlag122(swipe146.super_like):null,
        matched:!!match146,match_id:match146?match146.id:null,
        note:'Ein echtes Profil für heute (Europe/Berlin). Die Wahl bleibt heute gleich, auch bei Filterwechsel. Keine Prozent-Angabe.',
        can_undo:undo146.can_undo,last_swipe:undo146.last_swipe});
    }
    if(request.method==='GET'&&path==='dating/discover'){
      const auth=await requireDatingOptIn(request,env);if(auth.error)return auth.error;
      const me=auth.user,myProfile=auth.profile;
      if(!await rateLimit(env,me.id,'discover',60,'minute'))return json({ok:false,error:'Bitte kurz warten'},429);
      // 130/8413: Pagination erst pruefen (vorher erst 201 laden,
      // dann offset - alles ab 200 unerreichbar, has_more ohne Ende).
      const dOffRaw=url.searchParams.get('offset');
      const dLimRaw=url.searchParams.get('limit');
      if((dOffRaw!==null&&!/^\d{1,6}$/.test(dOffRaw))
         ||(dLimRaw!==null&&!/^[1-9]\d{0,5}$/.test(dLimRaw)))
        return json({ok:false,code:'invalid_pagination',error:'Limit/Offset bitte als ganze Zahlen angeben.'},400);
      const dOffset=Math.min(10000,Number(dOffRaw)||0);
      await env.DB.prepare('UPDATE profiles SET last_active_at=CURRENT_TIMESTAMP WHERE user_id=?').bind(me.id).run();
      const prefs=await getDatingPrefs(env,me.id);
      const ageWin=birthdateWindowForAge(prefs.age_min,prefs.age_max);
      const myPremium=await hasActivePremium(env,me.id);
      const dLimit=Math.min(myPremium?50:20,Number(dLimRaw)||(myPremium?50:20));
      const bucketRank=km=>km===null?9:km<7?0:km<17?1:km<37?2:km<75?3:4;
      /*147/10122 Ganzen Bestand (Deckel 5000) scannen, DANN
        nach Distanz/Boost sortieren + paginieren. Vorher nur
        erste Seite+1 nach last_active gesammelt und diese
        Teilmenge sortiert: naehere Profile dahinter fehlten
        auf Seite 1, Seiten wiederholten/uebersprangen. */
      await ensureShopTables(env); /*149/10311 Boost-EXISTS unten*/
      let results=[],scanned130=0,exhausted130=false;
      while(scanned130<5000&&!exhausted130){
        const batch130=Math.min(1001,5000-scanned130); /*149/10311 5 statt 25 Queries, kein Endlos-Laden*/
        const q130=await env.DB.prepare(`SELECT u.id,u.username,u.display_name,u.bio,u.is_test_bot,CASE WHEN ${flagSql122('p.show_city')} THEN u.city ELSE NULL END AS city,u.birthdate,u.avatar_url,
            pm145.etag AS _avatar_etag145,p.gender,p.looking_for,p.dating_bio,p.dating_photos,p.interests,p.show_city,p.show_distance,p.coarse_lat AS coarse_lat,p.coarse_lon AS coarse_lon,p.last_active_at,
            EXISTS(SELECT 1 FROM user_entitlements ue149 WHERE ue149.user_id=u.id AND ue149.category='boosts' AND ue149.item_id IN ('boost_profile_24h','boost_dating_7d') AND typeof(ue149.quantity) IN ('integer','real') AND ue149.quantity>=1 AND ue149.quantity=CAST(ue149.quantity AS INTEGER) AND datetime(ue149.expires_at) IS NOT NULL AND datetime(ue149.expires_at)>datetime('now')) AS _boost149
          FROM users u JOIN profiles p ON p.user_id=u.id LEFT JOIN profile_media pm145 ON pm145.user_id=u.id AND pm145.kind='avatar' /*145/9928*/
          WHERE u.id<>? AND ${eligibleTarget()} AND ${testDatingSql133(me,'u')} /*133 Test nur Haupt-Admin*/
            AND (datetime(p.dating_profile_created_at) IS NOT NULL AND datetime(p.dating_profile_created_at)>='2000-01-01') AND ${flagSql122('p.show_city')} AND u.city IS NOT NULL AND trim(u.city)<>'' AND p.coarse_lat IS NOT NULL AND p.coarse_lon IS NOT NULL AND abs(p.coarse_lat*20-round(p.coarse_lat*20))<0.001 AND abs(p.coarse_lon*20-round(p.coarse_lon*20))<0.001 AND ${flagSql122('p.dating_visible')} AND (NOT ${flagSql122('p.dating_suspended')})
            AND COALESCE(p.account_visibility,'public') IN ('public','followers')
            AND (?='all' OR p.gender=?)
            AND u.birthdate BETWEEN ? AND ?
            AND NOT EXISTS (SELECT 1 FROM swipes sw WHERE sw.from_user_id=? AND sw.to_user_id=u.id)
            AND ${NO_BLOCK_WITH_ME}
          ORDER BY COALESCE(p.last_active_at,'') DESC,u.id DESC LIMIT ? OFFSET ?`)
          .bind(me.id,prefs.looking_for_gender,prefs.looking_for_gender,ageWin.earliest,ageWin.latest,me.id,me.id,me.id,batch130,scanned130).all();
        const rows130=q130.results||[];
        scanned130+=rows130.length;
        if(rows130.length<batch130)exhausted130=true;
        for(const r of rows130){
          const c=datingCard(r,myProfile);
          if(c.age===null||c.age<prefs.age_min||c.age>prefs.age_max)continue;
          if(prefs.max_distance_km>0&&(c._km===null||c._km>prefs.max_distance_km))continue;
          r._card130=c;results.push(r);
        }
      }
      /*149/10311: Effects frueher fuer bis 5000 IDs = 100
        sequentielle Queries (Endlos-Laden). Boost kommt jetzt
        per EXISTS aus der Haupt-Query, Premium/Effekte nur
        fuer die ausgelieferte Seite (max. 50).*/
      for(const r of results)r._card130._boost=!!r._boost149;
      const filteredCards=results.map(r=>r._card130)
        .sort((a,b)=>bucketRank(a._km)-bucketRank(b._km)
          ||(b._boost?1:0)-(a._boost?1:0)
          ||((a._km??1e9)-(b._km??1e9))||b.id-a.id); /*130/8416 km+id Tiebreak*/
      const page149=filteredCards.slice(dOffset,dOffset+dLimit);
      const discoverEffects=await activeEffectsFor(env,page149.map(c=>c.id));
      for(const c of page149){const e=discoverEffects.get(c.id);
        c.premium=!!(e&&e.premium);c.profile_effects=(e&&e.profile_effects)||[];}
      const cards=page149.map(({_km,_boost,...c})=>c);
      const hasMore76=filteredCards.length>dOffset+cards.length
        ||(!exhausted130&&scanned130>=5000);
      const undo130=await datingUndoState130(env,me.id);
      return json({ok:true,profiles:cards,truncated:hasMore76,
        has_more:hasMore76,limit:dLimit,offset:dOffset,
        next_offset:hasMore76&&cards.length?dOffset+cards.length:null, /*145/9927 kein Endlos*/
        can_undo:undo130.can_undo,last_swipe:undo130.last_swipe});
    }
    if(request.method==='POST'&&path==='dating/swipe'){
      const auth=await requireDatingOptIn(request,env);if(auth.error)return auth.error;const me=auth.user;
      const body=await safeBody(request);
      const toId=body.to_user_id;
      // Snapshot 68 (KI8, 2272): liked:"false" zaehlte als Like.
      if(typeof body.liked!=='boolean'||(body.super_like!==undefined&&typeof body.super_like!=='boolean'))
        return json({ok:false,error:'Bitte Like oder Nein wählen.'},400);
      // Snapshot 81 (KI8, 3574/3577): price_coins wurde still
      // ignoriert (Super-Herz kostenlos trotz Preisangabe).
      // Snapshot 83 (KI8, 3774/3777): Begleit-Nachricht wurde still
      // ignoriert - Like ohne Nachricht, Chat erst nach Match.
      if((body.message!==undefined&&body.message!==null&&body.message!=='')
         ||(body.comment!==undefined&&body.comment!==null&&body.comment!==''))
        return json({ok:false,code:'swipe_message_unsupported',error:'Eine Nachricht geht erst nach einem Match. Es wurde nichts gespeichert.'},400);
      if(['price_coins','price','amount'].some(f=>body[f]!==undefined&&body[f]!==null))
        return json({ok:false,code:'swipe_price_unsupported',error:'Swipes kosten keine Coins. Es wurde nichts gespeichert und nichts abgebucht.'},400);
      if(!body.liked&&body.super_like===true)
        return json({ok:false,code:'super_like_requires_like',error:'Super-Like geht nur mit Ja. Es wurde nichts gespeichert.'},400); /*130/8411*/
      if(Object.keys(body).some(k=>!['to_user_id','liked','super_like','message','comment','price_coins','price','amount'].includes(k)&&body[k]!==undefined&&body[k]!==null&&body[k]!==false&&body[k]!==''))
        return json({ok:false,code:'swipe_field_unsupported',error:'Diese Angabe gibt es beim Wischen nicht. Es wurde nichts gespeichert.'},400);
      const liked=body.liked?1:0,superLike=liked&&body.super_like?1:0;
      if(!Number.isSafeInteger(toId)||toId<1||toId===me.id)return json({ok:false,error:'Ungültiges Profil'},400);
      const prev=await env.DB.prepare('SELECT liked,super_like FROM swipes WHERE from_user_id=? AND to_user_id=?').bind(me.id,toId).first();
      if(prev&&(strictFlag122(prev.liked)?1:0)!==liked)return json({ok:false,error:'Deine Entscheidung steht schon'},409); /*145/9925 Alt-Flag*/
      // Snapshot 71 (KI8, 2580): Super-Herz nachtraeglich auf einen
      // normalen Like war Fake-Erfolg (ok, aber super_like blieb 0
      // und kein Limit verbraucht). Ehrlich 409; Wiederholung
      // derselben Entscheidung (inkl. schon Super) bleibt ok.
      if(prev&&superLike&&!strictFlag122(prev.super_like)) /*145/9925*/
        return json({ok:false,code:'decision_already_made',error:'Deine Entscheidung steht schon – ein Super-Herz kann nicht nachträglich gesetzt werden.'},409);
      /*149/10313: umgekehrt auch ehrlich - Wiederholung als
        normaler Like meldete super_like:false, DB blieb Super
        (Undo/Limit-Anzeige falsch). Entscheidung steht. */
      if(prev&&!superLike&&strictFlag122(prev.super_like))
        return json({ok:false,code:'decision_already_made',error:'Deine Entscheidung steht schon – dein Super-Herz bleibt. Erst rückgängig machen.'},409);
      /*144/9816 Wiederholung auf inzwischen Bot (normaler
        Nutzer)/blockiert/privat/pausiert/ohne Dating-Profil
        war Fake-ok matched:false statt ehrlich 404.
        Haupt-Admin+Modus TEST bleibt erlaubt (testDatingSql). */
      /*147/10123 Ziel-Verfuegbarkeit VOR Rate-Limits pruefen:
        vorher zaehlten Swipe/Like/Super-Like (1/Tag!) auch
        bei 404 auf ein inzwischen unverfuegbares Profil -
        Super-Herz war weg, ohne dass etwas gespeichert wurde.
        INSERT unten bleibt zusaetzlich SQL-gegatet (Race). */
      {
        const still144=await env.DB.prepare(`SELECT u.id FROM users u JOIN profiles p ON p.user_id=u.id
          WHERE u.id=? AND ${testDatingSql133(me,'u')} AND (datetime(p.dating_profile_created_at) IS NOT NULL AND datetime(p.dating_profile_created_at)>='2000-01-01') AND ${flagSql122('p.show_city')} AND u.city IS NOT NULL AND trim(u.city)<>'' AND p.coarse_lat IS NOT NULL AND p.coarse_lon IS NOT NULL AND abs(p.coarse_lat*20-round(p.coarse_lat*20))<0.001 AND abs(p.coarse_lon*20-round(p.coarse_lon*20))<0.001 AND ${flagSql122('p.dating_visible')} AND (NOT ${flagSql122('p.dating_suspended')}) /*144 Stadt echt wie Discover*/
            AND COALESCE(p.account_visibility,'public') IN ('public','followers')
            AND ${eligibleTarget()} AND ${NO_BLOCK_WITH_ME}`)
          .bind(toId,me.id,me.id).first();
        if(!still144)return json({ok:false,code:'profile_unavailable',error:prev?'Profil nicht verfügbar. Deine alte Entscheidung kannst du zurücknehmen.':'Profil nicht verfügbar. Es wurde nichts gespeichert.'},404);
      }
      let insertedNew130=false;
      if(!prev){
        // 155/13374: Minuten-Limit VOR Tages-Limit - vorher
        // verbrannte jeder Minuten-429 trotzdem Tagesquota
        // (300/Tag ohne einen einzigen gespeicherten Swipe).
        if(!await rateLimit(env,me.id,'swipe_min',60,'minute'))
          return rate429155('minute','Swipe-Limit erreicht. Bitte kurz warten.');
        if(!await rateLimit(env,me.id,'swipe',300,'day'))
          return rate429155('day','Swipe-Limit für heute erreicht. Bitte später erneut versuchen.');
        if(liked&&!await rateLimit(env,me.id,'like',100,'day'))
          return rate429155('day','Like-Limit für heute erreicht');
        const prem153=superLike?await hasActivePremium(env,me.id):false; /*153/12155*/
        if(superLike&&!await rateLimit(env,me.id,'super_like',prem153?5:1,'day'))
          return rate429155('day','Super-Herz-Limit für heute erreicht (ohne Premium 1, mit Premium 5 pro Tag). Normales Ja/Nein bleibt gratis.',{code:'super_like_daily_limit',premium:prem153,super_like_per_day:prem153?5:1,basis_free:true});
        const ins=await env.DB.prepare(`INSERT INTO swipes (from_user_id,to_user_id,liked,super_like,updated_at)
          SELECT ?,u.id,?,?,CURRENT_TIMESTAMP FROM users u JOIN profiles p ON p.user_id=u.id
          WHERE u.id=? AND ${testDatingSql133(me,'u')} AND (datetime(p.dating_profile_created_at) IS NOT NULL AND datetime(p.dating_profile_created_at)>='2000-01-01') AND ${flagSql122('p.show_city')} AND u.city IS NOT NULL AND trim(u.city)<>'' AND p.coarse_lat IS NOT NULL AND p.coarse_lon IS NOT NULL AND abs(p.coarse_lat*20-round(p.coarse_lat*20))<0.001 AND abs(p.coarse_lon*20-round(p.coarse_lon*20))<0.001 AND ${flagSql122('p.dating_visible')} AND (NOT ${flagSql122('p.dating_suspended')})
            AND COALESCE(p.account_visibility,'public') IN ('public','followers')
            AND ${eligibleTarget()} AND ${NO_BLOCK_WITH_ME}
          ON CONFLICT(from_user_id,to_user_id) DO NOTHING`)
          .bind(me.id,liked,superLike,toId,me.id,me.id).run();
        if(!ins.meta.changes)return json({ok:false,error:'Profil nicht verfügbar'},404);
        insertedNew130=true;
      }
      let match=null;
      if(liked){
        const other=await env.DB.prepare(`SELECT u.id,u.is_test_bot FROM users u JOIN profiles p ON p.user_id=u.id
          WHERE u.id=? AND ${eligibleTarget()} AND ${testDatingSql133(me,'u')} AND (NOT ${flagSql122('p.dating_suspended')}) /* 106: Alt-Swipe auf Bot kein Match */
            AND COALESCE(p.account_visibility,'public')<>'private'
            AND (datetime(p.dating_profile_created_at) IS NOT NULL AND datetime(p.dating_profile_created_at)>='2000-01-01') AND ${flagSql122('p.show_city')} AND p.coarse_lat IS NOT NULL AND p.coarse_lon IS NOT NULL AND abs(p.coarse_lat*20-round(p.coarse_lat*20))<0.001 AND abs(p.coarse_lon*20-round(p.coarse_lon*20))<0.001 AND ${flagSql122('p.dating_visible')}`).bind(toId).first();
        if(other){
          const a=Math.min(me.id,toId),b=Math.max(me.id,toId);
          // 130/8414: Beendetes Match (Unmatch/Block/Pause) wird
          // durch Wiederholen desselben Likes NIE wiederbelebt.
          // Nur frischer Swipe nach eigenem Undo (Alt-Rest ohne
          // Verlauf, unmatched_by=ich) darf neu matchen.
          if(insertedNew130){
            try{await env.DB.prepare(`DELETE FROM matches
              WHERE user_a_id=? AND user_b_id=? AND unmatched_at IS NOT NULL
                AND unmatched_by=?
                AND NOT EXISTS (SELECT 1 FROM messages WHERE match_id=matches.id)
                AND NOT EXISTS (SELECT 1 FROM dating_voice_messages WHERE match_id=matches.id)`)
              .bind(a,b,me.id).run()}
            catch(e){if(/no such table/i.test(String(e&&e.message||e))){
              await env.DB.prepare(`DELETE FROM matches
                WHERE user_a_id=? AND user_b_id=? AND unmatched_at IS NOT NULL
                  AND unmatched_by=?
                  AND NOT EXISTS (SELECT 1 FROM messages WHERE match_id=matches.id)`)
                .bind(a,b,me.id).run().catch(()=>null)}}
          }
          const testMatch133=false; /*145/9922 kein Bot-Auto-Match, TEST nur dating_test_matches*/
          const likedFlag149=flagSql122('liked'); /*149/10312 Alt-Flag*/
          await env.DB.prepare(`INSERT INTO matches (user_a_id,user_b_id)
            SELECT ?,? WHERE ${testMatch133?'1=1':'EXISTS (SELECT 1 FROM swipes WHERE from_user_id=? AND to_user_id=? AND '+likedFlag149+')'}
              AND EXISTS (SELECT 1 FROM profiles WHERE user_id=? AND (datetime(dating_profile_created_at) IS NOT NULL AND datetime(dating_profile_created_at)>='2000-01-01') AND ${flagSql122('show_city')} AND coarse_lat IS NOT NULL AND coarse_lon IS NOT NULL AND abs(coarse_lat*20-round(coarse_lat*20))<0.001 AND abs(coarse_lon*20-round(coarse_lon*20))<0.001 AND ${flagSql122('dating_visible')} AND (NOT ${flagSql122('dating_suspended')}) AND COALESCE(account_visibility,'public')<>'private')
              AND EXISTS (SELECT 1 FROM profiles WHERE user_id=? AND (datetime(dating_profile_created_at) IS NOT NULL AND datetime(dating_profile_created_at)>='2000-01-01') AND ${flagSql122('show_city')} AND coarse_lat IS NOT NULL AND coarse_lon IS NOT NULL AND abs(coarse_lat*20-round(coarse_lat*20))<0.001 AND abs(coarse_lon*20-round(coarse_lon*20))<0.001 AND ${flagSql122('dating_visible')} AND (NOT ${flagSql122('dating_suspended')}) AND COALESCE(account_visibility,'public')<>'private')
              AND NOT EXISTS (SELECT 1 FROM blocks bl WHERE
                (bl.blocker_id=? AND bl.blocked_id=?) OR (bl.blocker_id=? AND bl.blocked_id=?))
              ${testMatch133?'':`AND NOT EXISTS (SELECT 1 FROM users bu WHERE bu.id IN (?,?) AND ${flagSql122('bu.is_test_bot')})`} /* 133: Bot-Match nur Haupt-Admin-Test */
            ON CONFLICT(user_a_id,user_b_id) DO NOTHING`) /*130/8414 kein Revival*/
            .bind(...(testMatch133?[a,b,me.id,toId,me.id,toId,toId,me.id]:[a,b,toId,me.id,me.id,toId,me.id,toId,toId,me.id,me.id,toId])).run();
          match=await env.DB.prepare('SELECT id FROM matches WHERE user_a_id=? AND user_b_id=? AND unmatched_at IS NULL').bind(a,b).first();
        }
      }
      return json({ok:true,to_user_id:toId,liked:!!liked,super_like:!!superLike,matched:!!match,match_id:match?match.id:null}); /*130/8411 Bestaetigung*/
    }
    if(request.method==='POST'&&(path==='dating/swipe/undo'||path==='dating/undo')){
      // 130/8412: Undo nur letzte Entscheidung (vorher jede alte
      // per to_user_id). Match ohne Text/Voice/Anruf wird geloescht
      // (nicht unmatched, sonst Revival-Frage), Swipe+Match in
      // einem Batch. Super-Like-Limit wird nicht erstattet.
      const auth=await requireDatingOptIn(request,env);if(auth.error)return auth.error;const me=auth.user;
      const body=await safeBody(request);
      /*153/11934 refund_super_like o. ae. ehrlich ablehnen
        statt ok ohne Erstattung (Limit bleibt verbraucht). */
      if(Object.keys(body).some(k=>k!=='to_user_id'))
        return json({ok:false,code:'undo_field_unsupported',error:'Diese Angabe gibt es beim Zurücknehmen nicht. Es wurde nichts geändert.'},400);
      if(!await rateLimit(env,me.id,'swipe_undo',60,'minute'))
        return json({ok:false,error:'Bitte kurz warten'},429);
      let toId=body.to_user_id;
      if(toId!==undefined&&toId!==null&&(!Number.isSafeInteger(toId)||toId<1||toId===me.id))
        return json({ok:false,error:'Ungültiges Profil'},400);
      const prev=await env.DB.prepare('SELECT to_user_id,liked,super_like,created_at FROM swipes WHERE from_user_id=? ORDER BY COALESCE(updated_at,created_at) DESC,rowid DESC LIMIT 1') /*145/9925*/.bind(me.id).first();
      if(!prev)return json({ok:false,code:'nothing_to_undo',error:'Keine Entscheidung zum Zurücknehmen.'},404);
      if(toId&&toId!==prev.to_user_id)
        return json({ok:false,code:'undo_not_last',error:'Zurück geht nur für deine letzte Entscheidung. Es wurde nichts geändert.'},409);
      toId=prev.to_user_id;
      const a=Math.min(me.id,toId),b=Math.max(me.id,toId);
      const match=await env.DB.prepare('SELECT id FROM matches WHERE user_a_id=? AND user_b_id=? AND unmatched_at IS NULL').bind(a,b).first();
      if(match){
        let started130=0;
        const mc=await env.DB.prepare('SELECT COUNT(*) AS n FROM messages WHERE match_id=?')
          .bind(match.id).first().catch(()=>({n:1}));
        started130+=Number(mc&&mc.n||0);
        for(const tbl130 of ['dating_voice_messages','dating_call_signals']){
          try{const vc=await env.DB.prepare(`SELECT COUNT(*) AS n FROM ${tbl130} WHERE match_id=?`)
            .bind(match.id).first();started130+=Number(vc&&vc.n||0)}
          catch(e){if(!/no such table/i.test(String(e&&e.message||e)))started130+=1}
        }
        if(started130>0)
          return json({ok:false,code:'undo_match_started',error:'Zurück geht nicht mehr: Ihr habt schon Nachrichten geschrieben oder telefoniert. Du kannst das Match im Chat beenden oder blockieren.'},409);
      }
      /*147/10123: Match nur loeschen, wenn die zurueck-
        genommene Entscheidung ein Like war (Altbestand
        Nein+Match loeschte sonst ein fremdes Match), und
        Swipe nur loeschen, wenn er noch die letzte
        Entscheidung ist (paralleler Swipe dazwischen). */
      const prevLiked147=strictFlag122(prev.liked);
      const stmts130=[env.DB.prepare(`DELETE FROM swipes WHERE from_user_id=? AND to_user_id=?
        AND rowid=(SELECT rowid FROM swipes WHERE from_user_id=?
          ORDER BY COALESCE(updated_at,created_at) DESC,rowid DESC LIMIT 1)`)
        .bind(me.id,toId,me.id)];
      const batch130=await env.DB.batch(stmts130);
      if(!(batch130[0]&&batch130[0].meta&&batch130[0].meta.changes))
        return json({ok:false,code:'undo_not_last',error:'Zurück geht nur für deine letzte Entscheidung. Es wurde nichts geändert.'},409);
      /* Match erst nach bestaetigtem Swipe-Delete (Batch
         haette es auch bei fehlgeschlagenem Undo geloescht). */
      let unmatched=false,matchKeptStarted153=false;
      if(match&&prevLiked147){
        /*153/11933 Race: Nachricht/Voice/Anruf zwischen
          Start-Pruefung und Loeschen darf nie mit dem Match
          geloescht werden. Guard im DELETE selbst; bleibt
          das Match, ehrlich melden statt Fake-unmatched. */
        const guard153=[
          `DELETE FROM matches WHERE id=? AND unmatched_at IS NULL
            AND NOT EXISTS (SELECT 1 FROM messages WHERE match_id=matches.id)
            AND NOT EXISTS (SELECT 1 FROM dating_voice_messages WHERE match_id=matches.id)
            AND NOT EXISTS (SELECT 1 FROM dating_call_signals WHERE match_id=matches.id)`,
          `DELETE FROM matches WHERE id=? AND unmatched_at IS NULL
            AND NOT EXISTS (SELECT 1 FROM messages WHERE match_id=matches.id)
            AND NOT EXISTS (SELECT 1 FROM dating_voice_messages WHERE match_id=matches.id)`,
          `DELETE FROM matches WHERE id=? AND unmatched_at IS NULL
            AND NOT EXISTS (SELECT 1 FROM messages WHERE match_id=matches.id)
            AND NOT EXISTS (SELECT 1 FROM dating_call_signals WHERE match_id=matches.id)`,
          `DELETE FROM matches WHERE id=? AND unmatched_at IS NULL
            AND NOT EXISTS (SELECT 1 FROM messages WHERE match_id=matches.id)`];
        for(const sql153 of guard153){
          try{
            const dm147=await env.DB.prepare(sql153).bind(match.id).run();
            unmatched=!!(dm147.meta&&dm147.meta.changes);
            break;
          }catch(e153){
            if(!/no such table/i.test(String(e153&&e153.message||e153)))throw e153;
          }
        }
        matchKeptStarted153=!unmatched;
      }
      return json({ok:true,undone:true,to_user_id:toId,liked:prevLiked147,super_like:strictFlag122(prev.super_like),unmatched,match_kept_started:matchKeptStarted153,super_like_refunded:false});
    }
    if(request.method==='GET'&&path==='dating/boost'){
      // 126 DATING: Boost ehrlich - echter Entitlement-Stand,
      // Kauf nur mit Coins/Diamanten im Shop, Echtgeld aus.
      const auth=await requireDatingOptIn(request,env);if(auth.error)return auth.error;const me=auth.user;
      if(!await rateLimit(env,me.id,'dating_boost',60,'minute'))return json({ok:false,error:'Bitte kurz warten'},429); /*130/8416*/
      const eff=(await activeEffectsFor(env,[me.id])).get(me.id)||{};
      let boostUntil130={profile_boost_until:null,dating_boost_until:null};
      try{const br=await env.DB.prepare(`SELECT item_id,MAX(expires_at) AS until
        FROM user_entitlements WHERE user_id=? AND category='boosts'
          AND typeof(quantity) IN ('integer','real') AND quantity>=1 AND quantity=CAST(quantity AS INTEGER)
          AND item_id IN ('boost_profile_24h','boost_dating_7d')
          AND datetime(expires_at) IS NOT NULL AND datetime(expires_at)>datetime('now') /*147/10153 wie activeEffectsFor*/
        GROUP BY item_id`).bind(me.id).all();
        for(const r of br.results||[]){
          if(r.item_id==='boost_profile_24h')boostUntil130.profile_boost_until=r.until||null;
          if(r.item_id==='boost_dating_7d')boostUntil130.dating_boost_until=r.until||null;
        }}catch(e){/* Ablauf optional, Aktiv-Stand bleibt echt */}
      const items=SHOP_CATALOG.filter(x=>['boost_profile_24h','boost_dating_7d'].includes(x.id)).map(shopItemView);
      return json({ok:true,boost_active:!!(eff.profile_boost||eff.dating_boost),
        profile_boost:!!eff.profile_boost,dating_boost:!!eff.dating_boost,
        premium:!!eff.premium,premium_includes_boost:false,basis_free:true,topup_enabled:false,...boostUntil130, /*153/12154*/
        note:'Profil-Boost sortiert in Entdecken und In der Nähe, Dating-Boost nur in Entdecken, jeweils innerhalb derselben Entfernungsstufe nach vorne. Boost ist ein eigenes Shop-Extra und nicht in Premium enthalten. Kauf geht mit Coins oder Diamanten im Shop – Echtgeld-Aufladung ist aus, es wird nichts abgebucht. Keine garantierten Matches.',
        items});
    }
    if((request.method==='POST'||request.method==='PUT'||request.method==='PATCH')&&path==='dating/location'){ // 111: PUT/PATCH echt statt 404, Bot-Sperre unten
      const auth=await requireAdult(request,env);if(auth.error)return auth.error;
      if(isBotIdentity153(auth.user))return json({ok:false,code:'test_bot_not_dating' /*153/11943*/,error:'Test-Bots nehmen nicht am Dating teil.'},403); // 106
      if(!hasDatingProfile(await myDatingProfile(env,auth.user.id)))return datingProfileRequiredError();
      const body=await safeBody(request);
      // Snapshot 68 (KI8, 2278): null/"" wurden 0,0 (Golf von Guinea).
      // Snapshot 83 (KI8, 3774/3777): share_exact/exact wurde still
      // ignoriert - gespeichert wurde nur grob, nie exakt geteilt.
      if(body.share_exact===true||body.exact===true||body.show_exact===true||body.shareExact===true||body.exact_location===true||body.show_exact_location===true||body.precise===true
         ||(body.precision!==undefined&&body.precision!=='coarse'&&body.precision!=='approx'&&body.precision!==null)) // 116: Exact-Varianten ehrlich
        return json({ok:false,code:'location_exact_unsupported',error:'Standort wird nur grob gespeichert und nie exakt geteilt. Es wurde nichts gespeichert.'},400);
      const lat=body.latitude,lon=body.longitude;
      if(typeof lat!=='number'||typeof lon!=='number'||!Number.isFinite(lat)||!Number.isFinite(lon)||lat<-90||lat>90||lon<-180||lon>180)
        return json({ok:false,error:'Ungültiger Standort'},400);
      // 116 (7086): Standort nur mit Stadt-Opt-in im Dating-Profil -
      // Stadt/Dating Aus loescht ihn, ein POST danach speicherte
      // ihn sonst wieder still ohne Opt-in (nur Dating-Swipe).
      const locProfile116=await myDatingProfile(env,auth.user.id);
      // 153/12267: Bei privat/Dezent wurde der grobe Standort
      // trotzdem gespeichert, obwohl Dating versteckt ist.
      if(locProfile116.account_visibility==='private')
        return json({ok:false,code:'dating_private_account',error:'Mit privatem Konto/Dezent-Modus wird kein Standort gespeichert. Es wurde nichts gespeichert.'},403);
      if(!isOptIn(locProfile116.show_city))
        return json({ok:false,code:'dating_not_active',error:'Standort wird nur mit aktivierter Stadt-Anzeige im Dating-Profil gespeichert. Es wurde nichts gespeichert.'},403);
      if(!await rateLimit(env,auth.user.id,'location',5,'day'))
        return rate429155('day','Standort kann heute nicht öfter aktualisiert werden'); // 155/13373
      // 129/8362: ALLE exakten Alt-Spalten nullen (exact_lat,
      // gps_lon, lat, lng u. a. blieben sonst in der DB stehen).
      const clearExact=['latitude','longitude','lat','lon','lng',
        'exact_lat','exact_lon','exact_latitude','exact_longitude',
        'gps_lat','gps_lon','gps_latitude','gps_longitude',
        'coords','coordinates','latlng','geohash','plus_code']
        .filter(c=>datingProfileColumns.has(c))
        .map(c=>c+'=NULL,').join('');
      await env.DB.prepare(`UPDATE profiles SET coarse_lat=?,coarse_lon=?,${clearExact}location_updated_at=CURRENT_TIMESTAMP WHERE user_id=?`)
        .bind(coarseCoord(lat),coarseCoord(lon),auth.user.id).run();
      return json({ok:true});
    }
    if(request.method==='DELETE'&&path==='dating/location'){
      const auth=await requireAdult(request,env);if(auth.error)return auth.error;
      if(!hasDatingProfile(await myDatingProfile(env,auth.user.id)))return datingProfileRequiredError();
      // Snapshot 62 (KI8, 1672): Standort-Loeschen war ungedrosselt
      // (Setzen hat 5/Tag).
      if(!await rateLimit(env,auth.user.id,'dating_location_delete',20,'minute'))
        return json({ok:false,code:'rate_limited',error:'Bitte kurz warten.'},429);
      await env.DB.batch([
        env.DB.prepare('UPDATE profiles SET coarse_lat=NULL,coarse_lon=NULL,location_updated_at=NULL,show_city=0,show_distance=0,dating_visible=0 WHERE user_id=?').bind(auth.user.id),
        dissolveMatchesStmt(env,auth.user.id)]);
      return json({ok:true,dating_visible:false});
    }
    if(request.method==='GET'&&path==='nearby'){
      const auth=await requireDatingOptIn(request,env);if(auth.error)return auth.error;
      const me=auth.user,myProfile=auth.profile;
      if(!await rateLimit(env,me.id,'nearby',60,'minute'))return json({ok:false,error:'Bitte kurz warten'},429);
      const nOffRaw=url.searchParams.get('offset');
      const nLimRaw=url.searchParams.get('limit');
      if((nOffRaw!==null&&!/^\d{1,6}$/.test(nOffRaw))
         ||(nLimRaw!==null&&!/^[1-9]\d{0,5}$/.test(nLimRaw)))
        return json({ok:false,code:'invalid_pagination',error:'Limit/Offset bitte als ganze Zahlen angeben.'},400);
      const nLimit=Math.min(50,Number(nLimRaw)||50);
      const nOffset=Math.min(10000,Number(nOffRaw)||0);
      /*153/11937 Ungueltiger Radius ehrlich 400 statt still
        50 km (Filter wirkte anders als angegeben). */
      const radiusRaw153=url.searchParams.get('radius');
      if(radiusRaw153!==null&&!/^(5|10|25|50|100)$/.test(radiusRaw153))
        return json({ok:false,code:'radius_invalid',error:'Radius bitte 5, 10, 25, 50 oder 100 km wählen.'},400);
      const radiusReq=radiusRaw153===null?50:Number(radiusRaw153);
      if(!validCoarse116(myProfile.coarse_lat,myProfile.coarse_lon))
        return json({ok:true,people:[],needs_location:true,hint:'Teile zuerst grob deinen Standort, um Leute in deiner Nähe zu sehen.'});
      const prefs=await getDatingPrefs(env,me.id);
      // 130/8413: gespeicherte Filter-Entfernung wirkt auch in
      // "In der Nähe" (vorher nur Radius-Knopf, Filter wirkungslos).
      const radius=prefs.max_distance_km>0
        ?Math.min(radiusReq,prefs.max_distance_km):radiusReq;
      const ageWin=birthdateWindowForAge(prefs.age_min,prefs.age_max);
      const bucketRank=km=>km===null?9:km<7?0:km<17?1:km<37?2:km<75?3:4;
      /*147/10122 wie Discover: erst ganzer Bestand (5000),
        dann Distanz-Sortierung + Pagination. */
      await ensureShopTables(env); /*149/10311*/
      let results=[],scanned130=0,exhausted130=false;
      while(scanned130<5000&&!exhausted130){
        const batch130=Math.min(1001,5000-scanned130); /*149/10311 5 statt 25 Queries, kein Endlos-Laden*/
        const q130=await env.DB.prepare(`SELECT u.id,u.username,u.display_name,u.bio,u.is_test_bot,CASE WHEN ${flagSql122('p.show_city')} THEN u.city ELSE NULL END AS city,u.birthdate,u.avatar_url,
            pm145.etag AS _avatar_etag145,p.gender,p.looking_for,p.dating_bio,p.dating_photos,p.interests,p.show_city,p.show_distance,p.coarse_lat AS coarse_lat,p.coarse_lon AS coarse_lon,p.last_active_at,
            EXISTS(SELECT 1 FROM user_entitlements ue149 WHERE ue149.user_id=u.id AND ue149.category='boosts' AND ue149.item_id='boost_profile_24h' AND typeof(ue149.quantity) IN ('integer','real') AND ue149.quantity>=1 AND ue149.quantity=CAST(ue149.quantity AS INTEGER) AND datetime(ue149.expires_at) IS NOT NULL AND datetime(ue149.expires_at)>datetime('now')) AS _boost149
          FROM users u JOIN profiles p ON p.user_id=u.id LEFT JOIN profile_media pm145 ON pm145.user_id=u.id AND pm145.kind='avatar' /*145/9928*/
          WHERE u.id<>? AND ${eligibleTarget()} AND ${testDatingSql133(me,'u')} /*133 Test nur Haupt-Admin*/
            AND (datetime(p.dating_profile_created_at) IS NOT NULL AND datetime(p.dating_profile_created_at)>='2000-01-01') AND ${flagSql122('p.show_city')} AND u.city IS NOT NULL AND trim(u.city)<>'' AND p.coarse_lat IS NOT NULL AND p.coarse_lon IS NOT NULL AND abs(p.coarse_lat*20-round(p.coarse_lat*20))<0.001 AND abs(p.coarse_lon*20-round(p.coarse_lon*20))<0.001 AND ${flagSql122('p.dating_visible')} AND (NOT ${flagSql122('p.dating_suspended')})
            AND COALESCE(p.account_visibility,'public') IN ('public','followers')
            AND (?='all' OR p.gender=?)
            AND u.birthdate BETWEEN ? AND ?
            AND NOT EXISTS (SELECT 1 FROM swipes sw WHERE sw.from_user_id=? AND sw.to_user_id=u.id)
            AND ${NO_BLOCK_WITH_ME}
          ORDER BY COALESCE(p.last_active_at,'') DESC,u.id DESC LIMIT ? OFFSET ?`)
          .bind(me.id,prefs.looking_for_gender,prefs.looking_for_gender,ageWin.earliest,ageWin.latest,me.id,me.id,me.id,batch130,scanned130).all();
        const rows130=q130.results||[];
        scanned130+=rows130.length;
        if(rows130.length<batch130)exhausted130=true;
        for(const r of rows130){
          const c=datingCard(r,myProfile);
          if(c.age===null||c.age<prefs.age_min||c.age>prefs.age_max)continue;
          if(c._km===null||c._km>radius)continue;
          r._card130=c;results.push(r);
        }
      }
      for(const r of results)r._card130._boost=!!r._boost149; /*149 Dating-Boost nur Entdecken (Katalog)*/
      const filteredPeople=results.map(r=>r._card130)
        .sort((a,b)=>bucketRank(a._km)-bucketRank(b._km)
          ||(b._boost?1:0)-(a._boost?1:0)
          ||((a._km??1e9)-(b._km??1e9))||b.id-a.id);
      const page149=filteredPeople.slice(nOffset,nOffset+nLimit);
      const nearbyEffects=await activeEffectsFor(env,page149.map(c=>c.id)); /*149 nur Seite*/
      for(const c of page149){const e=nearbyEffects.get(c.id);
        c.premium=!!(e&&e.premium);c.profile_effects=(e&&e.profile_effects)||[];}
      const people=page149.map(({_km,_boost,...c})=>c);
      const hasMore76=filteredPeople.length>nOffset+people.length
        ||(!exhausted130&&scanned130>=5000);
      const undo130=await datingUndoState130(env,me.id);
      return json({ok:true,people,truncated:hasMore76,
        has_more:hasMore76,limit:nLimit,offset:nOffset,
        radius_km:radius,requested_radius_km:radiusReq,
        next_offset:hasMore76&&people.length?nOffset+people.length:null, /*145/9927*/
        can_undo:undo130.can_undo,last_swipe:undo130.last_swipe});
    }
    if(request.method==='GET'&&path==='inbox'){
      const auth=await requireDatingOptIn(request,env);if(auth.error)return auth.error;const me=auth.user;
      /*143/9717 Pagination vor DB/Rate: ungueltig = 400 ohne
        schwere Query; Fenster echt per SQL statt fix 501
        (Offset>500 war trotz next_offset unerreichbar).*/
      const iOffRaw=url.searchParams.get('offset');
      const iLimRaw=url.searchParams.get('limit');
      if((iOffRaw!==null&&!/^\d{1,6}$/.test(iOffRaw))
         ||(iLimRaw!==null&&!/^[1-9]\d{0,5}$/.test(iLimRaw)))
        return json({ok:false,code:'invalid_pagination',error:'Limit/Offset bitte als ganze Zahlen angeben.'},400);
      const iLimit=Math.min(100,Number(iLimRaw)||100);
      const iOffset=Math.min(10000,Number(iOffRaw)||0);
      if(!await rateLimit(env,me.id,'inbox',120,'minute'))return json({ok:false,error:'Bitte kurz warten'},429);
      /*153/11931 Sortierung nach letzter Aktivitaet inkl.
        gueltiger Voice: sonst fiel ein Match mit frischer
        Sprachnachricht, aber altem Text, aus Seite 1.
        Fehlt die Voice-Tabelle (Alt-DB), ehrlich Text-Ordnung. */
      const inboxQuery153=async(orderVoice153)=>{
        const order153=orderVoice153
          ?`MAX(COALESCE(last_at,''),COALESCE((SELECT MAX(created_at) FROM dating_voice_messages v153 WHERE v153.match_id=m.id AND v153.deleted_at IS NULL AND v153.mime IN ('audio/webm','audio/ogg','audio/mp4') AND v153.duration_ms BETWEEN 500 AND 120000 AND v153.byte_size BETWEEN 512 AND 1000000 AND length(v153.data_base64)>0),''),COALESCE(m.created_at,'')) DESC,m.id DESC`
          :'COALESCE(last_at,m.created_at) DESC,m.id DESC';
        return env.DB.prepare(`SELECT m.id AS match_id,m.created_at AS matched_at,
          u.id,u.username,u.display_name,u.avatar_url,u.is_test_bot,p.interests AS dating_interests146,pm145.etag AS _avatar_etag145, /*145+146 Eisbrecher echte Interessen*/
          (SELECT body FROM messages WHERE match_id=m.id ORDER BY id DESC LIMIT 1) AS last_body,
          (SELECT created_at FROM messages WHERE match_id=m.id ORDER BY id DESC LIMIT 1) AS last_at,
          (SELECT sender_id FROM messages WHERE match_id=m.id ORDER BY id DESC LIMIT 1) AS last_sender_id,
          (SELECT bubble_design FROM messages WHERE match_id=m.id ORDER BY id DESC LIMIT 1) AS last_bubble_design,
          (SELECT COUNT(*) FROM messages WHERE match_id=m.id AND receiver_id=? AND read_at IS NULL) AS unread
        FROM matches m
        JOIN users u ON u.id=CASE WHEN m.user_a_id=? THEN m.user_b_id ELSE m.user_a_id END
        LEFT JOIN profiles p ON p.user_id=u.id
        LEFT JOIN profiles mp ON mp.user_id=?
        LEFT JOIN profile_media pm145 ON pm145.user_id=u.id AND pm145.kind='avatar' /*145/9928*/
        WHERE (m.user_a_id=? OR m.user_b_id=?) AND m.unmatched_at IS NULL
          AND ${eligibleTarget()} AND ${testDatingSql133(me,'u')} AND (NOT ${flagSql122('p.dating_suspended')}) /* 133 Test-Inbox nur Haupt-Admin */
          AND (datetime(p.dating_profile_created_at) IS NOT NULL AND datetime(p.dating_profile_created_at)>='2000-01-01') AND (datetime(mp.dating_profile_created_at) IS NOT NULL AND datetime(mp.dating_profile_created_at)>='2000-01-01') AND ${flagSql122('p.show_city')} AND ${flagSql122('mp.show_city')} AND p.coarse_lat IS NOT NULL AND p.coarse_lon IS NOT NULL AND abs(p.coarse_lat*20-round(p.coarse_lat*20))<0.001 AND abs(p.coarse_lon*20-round(p.coarse_lon*20))<0.001 AND mp.coarse_lat IS NOT NULL AND mp.coarse_lon IS NOT NULL AND abs(mp.coarse_lat*20-round(mp.coarse_lat*20))<0.001 AND abs(mp.coarse_lon*20-round(mp.coarse_lon*20))<0.001 AND ${flagSql122('p.dating_visible')} AND ${flagSql122('mp.dating_visible')}
          AND COALESCE(p.account_visibility,'public')<>'private' AND COALESCE(mp.account_visibility,'public')<>'private'
          AND (NOT ${flagSql122('mp.dating_suspended')})
          AND ${NO_BLOCK_WITH_ME}
        ORDER BY ${order153} LIMIT ? OFFSET ?`)
        .bind(me.id,me.id,me.id,me.id,me.id,me.id,me.id,iLimit+1,iOffset).all(); /*143/9717 +1 = has_more-Beweis*/
      };
      let results;
      try{({results}=await inboxQuery153(true))}
      catch(e153){
        if(!/no such (table|column)/i.test(String(e153&&e153.message||e153)))throw e153;
        ({results}=await inboxQuery153(false));
      }
      const inboxEffects=await activeEffectsFor(env,results.map(r=>r.id));
      const conversations=results.map(r=>({match_id:r.match_id,matched_at:r.matched_at,
        user:{id:r.id,username:safeUsername(r.username),display_name:botName138(r.display_name,r.username,r.is_test_bot),is_test_bot:strictBot104(r.is_test_bot),is_test_profile:false /*145/9921*/,
          avatar_url:r._avatar_etag145&&/^[0-9a-f]{8,64}$/.test(r._avatar_etag145)&&/^[A-Za-z0-9._-]+$/.test(r.username||'')?`/api/profile/avatar/${r.username}?v=${r._avatar_etag145}`:safeStoredAvatarUrl(r.avatar_url,r.username),interests:safePublicText(r.dating_interests146,200,null,'dating'),...effectView(inboxEffects.get(r.id))}, /*145+146*/
        last_body:r.last_body?safePublicText(r.last_body,200,'','chat'):r.last_body,last_kind:r.last_body?'text':null,preview_text:r.last_body?safePublicText(r.last_body,80,'','chat'):null,last_at:r.last_at,last_sender_id:r.last_sender_id??null,last_bubble_design:parseBubbleDesign(r.last_bubble_design),unread:r.unread}));
      // Snapshot 87: Dating-Voice in Inbox mitzaehlen (Badge/Vorschau).
      // Tabelle legt chatrooms.js an; fehlt sie, bleibt Alt-Text ehrlich.
      try{
        const vq=await env.DB.prepare(`SELECT match_id,COUNT(*) AS unread_voice,
          (SELECT created_at FROM dating_voice_messages v2 WHERE v2.match_id=v.match_id AND v2.deleted_at IS NULL AND v2.mime IN ('audio/webm','audio/ogg','audio/mp4') AND v2.duration_ms BETWEEN 500 AND 120000 AND v2.byte_size BETWEEN 512 AND 1000000 AND length(v2.data_base64)>0 ORDER BY v2.id DESC LIMIT 1) AS voice_at,
          (SELECT sender_id FROM dating_voice_messages v3 WHERE v3.match_id=v.match_id AND v3.deleted_at IS NULL AND v3.mime IN ('audio/webm','audio/ogg','audio/mp4') AND v3.duration_ms BETWEEN 500 AND 120000 AND v3.byte_size BETWEEN 512 AND 1000000 AND length(v3.data_base64)>0 ORDER BY v3.id DESC LIMIT 1) AS voice_sender
          FROM dating_voice_messages v WHERE v.receiver_id=? AND v.read_at IS NULL AND v.deleted_at IS NULL AND v.mime IN ('audio/webm','audio/ogg','audio/mp4') AND v.duration_ms BETWEEN 500 AND 120000 AND v.byte_size BETWEEN 512 AND 1000000 AND length(v.data_base64)>0
          GROUP BY v.match_id`).bind(me.id).all();
        const vmap=new Map((vq.results||[]).map(r=>[r.match_id,r]));
        // Auch Matches ohne ungelesene Voice: letzte Voice fuer Vorschau.
        const vq2=await env.DB.prepare(`SELECT match_id,
          (SELECT created_at FROM dating_voice_messages v2 WHERE v2.match_id=v.match_id AND v2.deleted_at IS NULL AND v2.mime IN ('audio/webm','audio/ogg','audio/mp4') AND v2.duration_ms BETWEEN 500 AND 120000 AND v2.byte_size BETWEEN 512 AND 1000000 AND length(v2.data_base64)>0 ORDER BY v2.id DESC LIMIT 1) AS voice_at,
          (SELECT sender_id FROM dating_voice_messages v3 WHERE v3.match_id=v.match_id AND v3.deleted_at IS NULL AND v3.mime IN ('audio/webm','audio/ogg','audio/mp4') AND v3.duration_ms BETWEEN 500 AND 120000 AND v3.byte_size BETWEEN 512 AND 1000000 AND length(v3.data_base64)>0 ORDER BY v3.id DESC LIMIT 1) AS voice_sender
          FROM dating_voice_messages v WHERE (v.sender_id=? OR v.receiver_id=?) AND v.deleted_at IS NULL
          GROUP BY v.match_id`).bind(me.id,me.id).all();
        for(const r of (vq2.results||[])){const e=vmap.get(r.match_id)||{};e.voice_at=r.voice_at;e.voice_sender=r.voice_sender;vmap.set(r.match_id,e)}
        for(const c of conversations){const v=vmap.get(c.match_id);if(!v)continue;
          c.unread=(c.unread||0)+Number(v.unread_voice||0);
          if(v.voice_at&&(!c.last_at||String(v.voice_at)>=String(c.last_at))){
            c.last_at=v.voice_at;c.last_sender_id=v.voice_sender??c.last_sender_id;
            c.last_kind='voice';c.last_voice=true;c.last_body=null;c.preview_text='🎙️ Sprachnachricht'}}
        conversations.sort((a,b)=>String(b.last_at||b.matched_at||'').localeCompare(String(a.last_at||a.matched_at||'')));
      }catch(e){}
      // Snapshot 72 (KI6): unread_total ueber alle Matches, truncated ehrlich.
      let unreadTotal=conversations.reduce((n,c)=>n+c.unread,0),totalConv=iOffset+conversations.length,totalsExact153=false; /*143/9717 Fenster-Fallback, 153/11932*/
      try{const agg=await env.DB.prepare(`SELECT COUNT(*) AS conv,COALESCE(SUM((SELECT COUNT(*) FROM messages WHERE match_id=m.id AND receiver_id=? AND read_at IS NULL)+(SELECT COUNT(*) FROM dating_voice_messages WHERE match_id=m.id AND receiver_id=? AND read_at IS NULL AND deleted_at IS NULL AND mime IN ('audio/webm','audio/ogg','audio/mp4') AND duration_ms BETWEEN 500 AND 120000 AND byte_size BETWEEN 512 AND 1000000 AND length(data_base64)>0)),0) AS unread /* 110/6447 Voice-Ungelesene in Badge */
        FROM matches m JOIN users u ON u.id=CASE WHEN m.user_a_id=? THEN m.user_b_id ELSE m.user_a_id END
        LEFT JOIN profiles p ON p.user_id=u.id LEFT JOIN profiles mp ON mp.user_id=?
        WHERE (m.user_a_id=? OR m.user_b_id=?) AND m.unmatched_at IS NULL
          AND ${eligibleTarget()} AND ${testDatingSql133(me,'u')} AND (NOT ${flagSql122('p.dating_suspended')}) /* 133 */
          AND (datetime(p.dating_profile_created_at) IS NOT NULL AND datetime(p.dating_profile_created_at)>='2000-01-01') AND (datetime(mp.dating_profile_created_at) IS NOT NULL AND datetime(mp.dating_profile_created_at)>='2000-01-01') AND ${flagSql122('p.show_city')} AND ${flagSql122('mp.show_city')} AND p.coarse_lat IS NOT NULL AND p.coarse_lon IS NOT NULL AND abs(p.coarse_lat*20-round(p.coarse_lat*20))<0.001 AND abs(p.coarse_lon*20-round(p.coarse_lon*20))<0.001 AND mp.coarse_lat IS NOT NULL AND mp.coarse_lon IS NOT NULL AND abs(mp.coarse_lat*20-round(mp.coarse_lat*20))<0.001 AND abs(mp.coarse_lon*20-round(mp.coarse_lon*20))<0.001 AND ${flagSql122('p.dating_visible')} AND ${flagSql122('mp.dating_visible')}
          AND COALESCE(p.account_visibility,'public')<>'private' AND COALESCE(mp.account_visibility,'public')<>'private'
          AND (NOT ${flagSql122('mp.dating_suspended')}) AND ${NO_BLOCK_WITH_ME}`)
        .bind(me.id,me.id,me.id,me.id,me.id,me.id,me.id,me.id).first(); /* 110/6447 +Voice-Bind */
       if(agg){unreadTotal=Number(agg.unread||0);totalConv=Number(agg.conv||0);totalsExact153=true}}catch(e){} /*153/11932 Aggregat=exakt, Fallback=Seite*/
      // 143/9717: Seite ist schon das SQL-Fenster (limit+1).
      const iPage=conversations.slice(0,iLimit);
      const iHasMore=totalConv>iOffset+iPage.length
        ||conversations.length>iLimit;
      return json({ok:true,conversations:iPage,unread_total:unreadTotal,
        unread_total_exact:totalsExact153,total_conversations_exact:totalsExact153, /*153/11932*/
        truncated:iHasMore,has_more:iHasMore,limit:iLimit,offset:iOffset,
        next_offset:iHasMore?iOffset+iPage.length:null,
        total_conversations:totalConv});
    }
    if(request.method==='GET'&&path==='messages'){
      const auth=await requireDatingOptIn(request,env);if(auth.error)return auth.error;const me=auth.user;
      if(!await rateLimit(env,me.id,'messages_read_list',120,'minute'))return json({ok:false,error:'Bitte kurz warten'},429);
      const matchId=Number(url.searchParams.get('match_id'));
      const match=await myActiveMatch(env,me.id,matchId,me);
      if(!match)return json({ok:false,error:'Chat nicht gefunden'},404);
      const beforeRaw=url.searchParams.get('before_id');
      if(beforeRaw!==null&&!/^[1-9]\d*$/.test(beforeRaw))
        return json({ok:false,code:'invalid_before_id',error:'Ungültiger Nachrichten-Cursor.'},400);
      const beforeId=beforeRaw===null?null:Number(beforeRaw);
      const {results}=await env.DB.prepare(`SELECT id,sender_id,body,created_at,read_at,edited_at,bubble_design FROM messages /*155/13128*/
        WHERE match_id=? AND trim(body)<>'' AND (? IS NULL OR id<?) ORDER BY id DESC LIMIT 51`)
        .bind(matchId,beforeId,beforeId).all();
      const hasMore=results.length>50;
      const messages=results.slice(0,50).reverse().map(m=>({id:m.id,body:safePublicText(m.body,1000,'🚫 Entfernte Nachricht','chat'),created_at:m.created_at,
        read_at:m.read_at,edited_at:m.edited_at||null,edited:!!m.edited_at,mine:m.sender_id===me.id,sender_id:m.sender_id,
        bubble_design:parseBubbleDesign(m.bubble_design)}));
      return json({ok:true,messages,has_more:hasMore,next_before_id:messages.length?messages[0].id:null,next_after_id:messages.length?messages[messages.length-1].id:null,other_user_id:match.other_id});
    }
    if(request.method==='POST'&&path==='messages'){
      // 126 TEXT: Match-Text echt wie WhatsApp (Text+Voice).
      // Gate wie Lesen: aktives Dating beidseitig, echtes Match,
      // kein Block, Bots nie. Limit 1000, Moderation echt
      // (Melder nie bestraft, CSAM permanent), Idempotenz.
      const auth=await requireDatingOptIn(request,env);if(auth.error)return auth.error;
      const me=auth.user;
      const body=await safeBody(request);
      if(Object.keys(body).some(k=>!['match_id','body','text','message','client_msg_id'].includes(k)&&body[k]!==undefined&&body[k]!==null&&body[k]!==false&&body[k]!==''))
        return json({ok:false,code:'text_option_unsupported',error:'Diese Option gibt es bei Textnachrichten nicht (nur Text oder Sprachnachricht). Es wurde nichts gesendet.'},400);
      const matchId=body.match_id;
      if(!Number.isSafeInteger(matchId)||matchId<1)
        return json({ok:false,code:'invalid_match',error:'Chat nicht gefunden. Text geht nur nach einem Match.'},400);
      const vals=['body','text','message'].map(f=>body[f]).filter(v=>v!==undefined&&v!==null&&v!=='');
      if(!vals.length||vals.some(v=>typeof v!=='string')||new Set(vals.map(v=>v.trim())).size>1)
        return json({ok:false,code:'invalid_text',error:'Bitte eine Nachricht schreiben. Es wurde nichts gesendet.'},400);
      const raw=vals[0].replace(/[\u0000-\u0008\u000B-\u001F\u007F-\u009F\u200B\u200E\u200F\u202A-\u202E\u2060-\u2064\u2066-\u2069\uFEFF]/g,'').trim();
      if(!raw)return json({ok:false,code:'invalid_text',error:'Bitte eine Nachricht schreiben. Es wurde nichts gesendet.'},400);
      if([...raw].length>1000)return json({ok:false,code:'text_too_long',error:'Nachricht zu lang: maximal 1000 Zeichen. Es wurde nichts gesendet.'},400);
      const clientMsgId=body.client_msg_id??null;
      if(clientMsgId!==null&&(typeof clientMsgId!=='string'||!/^[A-Za-z0-9._:-]{1,64}$/.test(clientMsgId)))
        return json({ok:false,code:'invalid_client_msg_id',error:'Ungültige client_msg_id. Es wurde nichts gesendet.'},400);
      const match=await myActiveMatch(env,me.id,matchId,me);
      if(!match)return json({ok:false,code:'match_not_found',error:'Chat nicht gefunden. Text geht nur nach einem Match.'},404);
      const stored=(safePublicText(raw,1000,'','chat')||raw)
        .replace(/-?(?:[0-8]?\d|90)[.,]\d{2,}\s*[,;/]\s*-?(?:1[0-7]\d|\d{1,2}|180)[.,]\d{2,}/g,'[Standort entfernt]')
        .replace(/\b(?:lat(?:itude)?|lon|lng|longitude|breitengrad|längengrad)\s*[:=]?\s*-?\d{1,3}(?:[.,]\d+)?/gi,'[Standort entfernt]'); // 126 Koordinaten nie speichern
      if(clientMsgId){
        const dup=await env.DB.prepare('SELECT id,match_id,body,created_at,read_at FROM messages WHERE sender_id=? AND client_msg_id=?').bind(me.id,clientMsgId).first().catch(()=>null);
        if(dup){
          if(dup.match_id!==matchId||dup.body!==stored)
            return json({ok:false,code:'client_msg_conflict',error:'Diese Nachricht wurde mit anderem Inhalt schon gesendet.'},409);
          return json({ok:true,id:dup.id,duplicate:true,match_id:matchId,
            message:{id:dup.id,kind:'text',match_id:matchId,sender_id:me.id,receiver_id:match.other_id,mine:true,body:dup.body,created_at:dup.created_at,read_at:dup.read_at||null}});
        }
      }
      const modErr=await moderateLiveText(env,me,raw,'dating','Die Nachricht wurde nicht gesendet.');
      if(modErr)return modErr;
      if(!await rateLimit(env,me.id,'text_send',30,'minute')||!await rateLimit(env,me.id,'text_send_day',1000,'day'))
        return json({ok:false,code:'rate_limited',error:'Zu viele Nachrichten in kurzer Zeit. Bitte kurz warten.'},429);
      const ins=await env.DB.prepare(`INSERT OR IGNORE INTO messages (match_id,sender_id,receiver_id,body,client_msg_id,created_at) VALUES (?,?,?,?,?,strftime('%Y-%m-%d %H:%M:%f','now'))`) // 130/8407 ms-Vorschau-Tie
        .bind(matchId,me.id,match.other_id,stored,clientMsgId).run();
      if(!(ins.meta&&ins.meta.changes)){
        if(clientMsgId){
          const dup2=await env.DB.prepare('SELECT id,body,created_at,read_at FROM messages WHERE sender_id=? AND client_msg_id=?').bind(me.id,clientMsgId).first().catch(()=>null);
          if(dup2&&dup2.body===stored)return json({ok:true,id:dup2.id,duplicate:true,match_id:matchId,
            message:{id:dup2.id,kind:'text',match_id:matchId,sender_id:me.id,receiver_id:match.other_id,mine:true,body:dup2.body,created_at:dup2.created_at,read_at:dup2.read_at||null}});
        }
        return json({ok:false,code:'match_not_found',error:'Chat nicht gefunden. Text geht nur nach einem Match.'},404);
      }
      const saved=await env.DB.prepare('SELECT id,body,created_at,read_at FROM messages WHERE id=?').bind(ins.meta.last_row_id).first();
      return json({ok:true,id:saved.id,duplicate:false,match_id:matchId,
        message:{id:saved.id,kind:'text',match_id:matchId,sender_id:me.id,receiver_id:match.other_id,mine:true,body:saved.body,created_at:saved.created_at,read_at:saved.read_at||null}},201);
    }
    if(request.method==='POST'&&path==='messages/read'){
      const auth=await requireDatingOptIn(request,env);if(auth.error)return auth.error;const me=auth.user;
      // Snapshot 62 (KI8, 1673): Lesestand war ungedrosselt (grosszuegig,
      // Chat-Oeffnen darf nie treffen).
      if(!await rateLimit(env,me.id,'messages_read',120,'minute'))
        return json({ok:false,code:'rate_limited',error:'Bitte kurz warten.'},429);
      const body=await safeBody(request);const matchId=body.match_id; // Snapshot 74 (KI8, 2878): strikt
      // Snapshot 83 (KI8, 3774/3777): hide_read_receipt/delete_after/
      // mark_unread wurden still ignoriert - offen als gelesen markiert.
      if(body.hide_read_receipt===true||body.delete_after_read===true||body.mark_unread===true||body.silent===true)
        return json({ok:false,code:'messages_read_unsupported',error:'Lesen wird offen als gelesen markiert; versteckte Lesebestätigung oder Löschen danach gibt es nicht. Es wurde nichts geändert.'},400);
      if(!Number.isSafeInteger(matchId)||matchId<1)return json({ok:false,error:'Chat nicht gefunden'},400);
      const match=await myActiveMatch(env,me.id,matchId,me);
      if(!match)return json({ok:false,error:'Chat nicht gefunden'},404);
      const readUpd=await env.DB.prepare('UPDATE messages SET read_at=CURRENT_TIMESTAMP WHERE match_id=? AND receiver_id=? AND read_at IS NULL')
        .bind(matchId,me.id).run();
      return json({ok:true,marked_read:readUpd.meta?.changes||0});
    }
    if(request.method==='POST'&&path==='block'){
      const auth=await requireAdult(request,env);if(auth.error)return auth.error;const me=auth.user;
      if(!await rateLimit(env,me.id,'block',60,'minute'))return json({ok:false,code:'rate_limited',error:'Zu viele Aktionen in kurzer Zeit. Bitte kurz warten.'},429);
      const body=await safeBody(request);const targetId=body.target_user_id; // Snapshot 74 (KI8, 2877): strikt, true blockierte Nutzer 1
      if(!Number.isSafeInteger(targetId)||targetId<1||targetId===me.id)return json({ok:false,error:'Ungültiger Nutzer'},400);
      // Snapshot 80 (KI8, 3474/3477): duration_days:1 blockierte
      // still dauerhaft statt 1 Tag.
      if(['duration','duration_days','duration_hours','expires_at','until','until_at'].some(f=>body[f]!==undefined&&body[f]!==null))
       return json({ok:false,code:'block_duration_unsupported',error:'Blockieren gilt dauerhaft, bis du es selbst aufhebst; eine Dauer gibt es nicht. Es wurde niemand blockiert.'},400);
      // Snapshot 81 (KI8, 3574/3577): mute_only:true blockierte still
      // komplett (inkl. Match-/Follow-Loeschung) statt nur stumm.
      if(body.mute_only===true||body.mute===true||body.only_mute===true)
       return json({ok:false,code:'block_mute_unsupported',error:'Nur stummschalten gibt es hier nicht; Blockieren trennt komplett. Es wurde niemand blockiert.'},400);
      const target=await env.DB.prepare('SELECT id FROM users WHERE id=?').bind(targetId).first();
      if(!target)return json({ok:false,error:'Nutzer nicht gefunden'},404);
      const a=Math.min(me.id,targetId),b=Math.max(me.id,targetId);
      const alreadyBlocked=await env.DB.prepare('SELECT 1 AS x FROM blocks WHERE blocker_id=? AND blocked_id=?').bind(me.id,targetId).first();
      await ensureVisibilityColumns(env);
      await env.DB.batch([
        env.DB.prepare('INSERT OR IGNORE INTO blocks (blocker_id,blocked_id) VALUES (?,?)').bind(me.id,targetId),
        env.DB.prepare('UPDATE matches SET unmatched_at=CURRENT_TIMESTAMP,unmatched_by=? WHERE user_a_id=? AND user_b_id=? AND unmatched_at IS NULL').bind(me.id,a,b),
        env.DB.prepare('DELETE FROM follows WHERE (follower_id=? AND following_id=?) OR (follower_id=? AND following_id=?)').bind(me.id,targetId,targetId,me.id),
        env.DB.prepare('DELETE FROM follow_requests WHERE (requester_id=? AND target_id=?) OR (requester_id=? AND target_id=?)').bind(me.id,targetId,targetId,me.id),
        env.DB.prepare('DELETE FROM video_likes WHERE (user_id=? AND video_id IN (SELECT id FROM videos WHERE user_id=?)) OR (user_id=? AND video_id IN (SELECT id FROM videos WHERE user_id=?))').bind(me.id,targetId,targetId,me.id)
      ]);
  // Snapshot 79 (Koordinator, KI6 3353 nachgezogen): Swipes,
      // Raum-Einladungen und Beitrittsanfragen enden mit dem Block,
      // sonst lebten sie nach Entblocken wieder auf. Best-effort je
      // Tabelle (Alt-DB kann sie nicht haben).
      for(const [sql,binds] of [
       ['DELETE FROM swipes WHERE (from_user_id=? AND to_user_id=?) OR (from_user_id=? AND to_user_id=?)',[me.id,targetId,targetId,me.id]],
       ['DELETE FROM chat_room_invites WHERE (user_id=? AND invited_by=?) OR (user_id=? AND invited_by=?)',[me.id,targetId,targetId,me.id]],
       ['DELETE FROM chat_room_join_requests WHERE (user_id=? AND room_id IN (SELECT id FROM chat_rooms WHERE creator_id=?)) OR (user_id=? AND room_id IN (SELECT id FROM chat_rooms WHERE creator_id=?))',[me.id,targetId,targetId,me.id]],
      ]){try{await env.DB.prepare(sql).bind(...binds).run()}catch(e){}}
      return json({ok:true,already_blocked:!!alreadyBlocked});
    }
    if(request.method==='DELETE'&&path==='block'){
      const auth=await requireAdult(request,env);if(auth.error)return auth.error;
      if(!await rateLimit(env,auth.user.id,'block',60,'minute'))return json({ok:false,code:'rate_limited',error:'Zu viele Aktionen in kurzer Zeit. Bitte kurz warten.'},429);
      const body=await safeBody(request);const targetId=body.target_user_id;
      if(!Number.isSafeInteger(targetId)||targetId<1)return json({ok:false,error:'Ungültiger Nutzer'},400);
      // Snapshot 85 (KI8, 3974/3977): wie me/blocks/unblock.
      if(body.follow===true||body.follow_back===true||body.restore_match===true||body.restore_matches===true
         ||(body.message!==undefined&&body.message!==null&&body.message!=='')||body.notify===true)
       return json({ok:false,code:'unblock_unsupported',error:'Entblocken stellt kein Folgen und kein Match wieder her und sendet keine Nachricht. Bitte getrennt folgen. Es wurde niemand entblockt.'},400);
      const del=await env.DB.prepare('DELETE FROM blocks WHERE blocker_id=? AND blocked_id=?').bind(auth.user.id,targetId).run();
      // Snapshot 68 (KI8, 2274): Entblocken ohne Block = Fake-Erfolg
      // (me/blocks/unblock meldet das seit Snapshot 47 ehrlich).
      if(!del.meta?.changes)return json({ok:false,code:'not_blocked',error:'Diese Person war nicht (mehr) blockiert.'},404);
      return json({ok:true});
    }
    if(request.method==='POST'&&path==='unmatch'){
      const auth=await requireAdult(request,env);if(auth.error)return auth.error;const me=auth.user;
      if(isBotIdentity153(me))return json({ok:false,code:'test_bot_not_dating' /*153/11943*/,error:'Test-Bots nehmen nicht am Dating teil.'},403); // 110/6464 wie alle Dating-Routen
      if(!await rateLimit(env,me.id,'unmatch',60,'minute'))return json({ok:false,code:'rate_limited',error:'Zu viele Aktionen in kurzer Zeit. Bitte kurz warten.'},429);
      const body=await safeBody(request);const matchId=body.match_id; // Snapshot 74 (KI8, 2877): strikt
      if(!Number.isSafeInteger(matchId)||matchId<1)return json({ok:false,error:'Match fehlt'},400);
      // Snapshot 82 (KI8, 3674/3677): block/delete_messages wurden
      // still ignoriert - Match war weg, niemand blockiert, Verlauf
      // blieb. Ehrlich ablehnen statt halb ausfuehren.
      if(body.block===true||body.block_target===true||body.delete_messages===true||body.delete_history===true)
       return json({ok:false,code:'unmatch_unsupported',error:'Match aufheben blockiert niemanden und löscht keinen Verlauf. Bitte getrennt blockieren. Es wurde nichts geändert.'},400);
      const r=await env.DB.prepare(`UPDATE matches SET unmatched_at=CURRENT_TIMESTAMP,unmatched_by=?
        WHERE id=? AND unmatched_at IS NULL AND (user_a_id=? OR user_b_id=?)`)
        .bind(me.id,matchId,me.id,me.id).run();
      if(!r.meta.changes)return json({ok:false,error:'Match nicht gefunden'},404);
      return json({ok:true});
    }
    if(request.method==='POST'&&path==='report'){
      const auth=await requireAdult(request,env,{allowSuspended:true,allowUnverified:true});if(auth.error)return auth.error;const me=auth.user; // 116: Melder nie ausgesperrt/bestraft
      const body=await safeBody(request);const targetId=body.target_user_id; // Snapshot 74 (KI8, 2877): strikt
      // Snapshot 82 (KI8, 3674/3677): block_target/anonymous wurden
      // still ignoriert (202, niemand blockiert). Feld-Pruefung vor
      // jedem Ziel-Lookup, verratet nichts ueber das Ziel.
      if(body.block_target===true||body.block===true||body.anonymous===true)
       return json({ok:false,code:'report_unsupported',error:'Eine Meldung blockiert niemanden und ist nicht anonym gegenüber dem Team. Bitte getrennt blockieren. Es wurde keine Meldung gesendet.'},400);
      // Snapshot 85 (KI8, 3974/3977): urgent/priority/escalate
      // wurden still ignoriert - Meldung lag normal in der Liste.
      if(body.urgent===true||body.escalate===true
         ||(body.priority!==undefined&&body.priority!==null&&body.priority!=='normal'))
       return json({ok:false,code:'report_priority_unsupported',error:'Meldungen werden in Reihenfolge geprüft; Dringend/Eskalation gibt es hier nicht. Es wurde keine Meldung gesendet.'},400);
      const voiceType=voiceReportKind(body.voice_type)||voiceReportKind(body.context);
      // 114 (6885): Gruppenchat-/Live-/Kommentar-Meldung echt
      // speichern statt Fake-202: Kontext-Enum bleibt 'chat'
      // (DB-CHECK), Herkunft als Praefix in den Melder-Details.
      const ctx114=typeof body.context==='string'?body.context.trim().toLowerCase().replace(/[\s_]+/g,'-'):null;
      const ctxLabel114={'group':'[Gruppenchat] ','groups':'[Gruppenchat] ','room':'[Gruppenchat] ','rooms':'[Gruppenchat] ','group-chat':'[Gruppenchat] ','gruppenchat':'[Gruppenchat] ','groupchat':'[Gruppenchat] ','chat-room':'[Gruppenchat] ','chatroom':'[Gruppenchat] ','gruppe':'[Gruppenchat] ','raum':'[Gruppenchat] ','live':'[Live] ','live-chat':'[Live] ','comment':'[Kommentar] ','comments':'[Kommentar] ','kommentar':'[Kommentar] ','kommentare':'[Kommentar] ','video':'[Video] ','videos':'[Video] ','story':'[Story] ','stories':'[Story] ','gift':'[Geschenk] ','geschenk':'[Geschenk] ','game':'[Spiel] ','games':'[Spiel] ','spiel':'[Spiel] ','spiele':'[Spiel] ','live-game':'[Spiel] ','quiz':'[Quiz] ','event':'[Event] ','channel':'[Kanal] ','kanal':'[Kanal] ','friend':'[Freunde] ','friends':'[Freunde] ','freund':'[Freunde] ','freunde':'[Freunde] ','inbox':'[Postfach] ','postfach':'[Postfach] ','match':'[Match] ','match-chat':'[Match] ','dm':'[Chat] ','direct':'[Chat] ','private':'[Chat] ','thread':'[Chat] ','reply':'[Chat] ','antwort':'[Chat] ','message':'[Chat] ','messages':'[Chat] ','nachricht':'[Chat] '}[ctx114]||''; // 116: DE-/Video-/Spiel-Kontexte echt statt Fake-202
      const context=voiceType||(['dating','chat','profile'].includes(ctx114)?ctx114:{'profil':'profile','dating-chat':'dating','match-chat':'dating'}[ctx114]||(ctxLabel114?'chat':null)); // 116/90
      // Snapshot 93: Grund-Aliase aufs Enum abbilden statt still
      // generisch 202 ohne Meldung (Voice-Drohung = harassment,
      // CSAM-Verdacht = underage_suspected). Unbekannt bleibt null.
      const reasonAlias={threat:'harassment',threats:'harassment',violence:'harassment',hate:'harassment',hate_speech:'harassment',csam:'underage_suspected',underage:'underage_suspected',minor:'underage_suspected',sexual:'sexual_content',fraud:'scam',fake:'fake_profile',child_safety:'underage_suspected',kinderschutz:'underage_suspected',minderjaehrig:'underage_suspected','minderjährig':'underage_suspected',kind:'underage_suspected',porn:'sexual_content',porno:'sexual_content',nackt:'sexual_content',sexuell:'sexual_content',sexualisiert:'sexual_content',belaestigung:'harassment','belästigung':'harassment',mobbing:'harassment',beleidigung:'harassment',drohung:'harassment',hassrede:'harassment',gewalt:'harassment',extremismus:'harassment',extremist:'harassment',nazi:'harassment',terror:'harassment',betrug:'scam',abzocke:'scam',phishing:'scam',scamming:'scam',fakeprofil:'fake_profile',falsches_profil:'fake_profile',impersonation:'fake_profile',spam_werbung:'spam',werbung:'spam',sonstiges:'other',anderes:'other',other_reason:'other'}; // 116: Grund-Aliase echt statt Fake-202
      const reasonRaw=typeof body.reason==='string'?body.reason.trim().toLowerCase().replace(/[\s-]+/g,'_'):null; // 116
      const reason=['spam','harassment','fake_profile','underage_suspected','sexual_content','scam','other'].includes(reasonRaw)?reasonRaw:(reasonAlias[reasonRaw]||null);
      // Rate-Limit VOR jedem Ziel-/Nachrichten-/Dedupe-Lookup: auch
      // Probes auf nicht existierende IDs zaehlen mit (3/Minute, 10/Tag).
      // 155/13374: getrennt, damit Wartezeit zum Fenster passt.
      if(!await rateLimit(env,me.id,'report_min',3,'minute'))
        return rate429155('minute','Melde-Limit erreicht. Bitte kurz warten.');
      if(!await rateLimit(env,me.id,'report',10,'day'))
        return rate429155('day','Melde-Limit für heute erreicht. Bitte später erneut versuchen.');
      if(!Number.isSafeInteger(targetId)||targetId<1||targetId===me.id||!context||!reason)
        return reportAccepted();
      if(voiceType){ // Snapshot 90 (4485): Voice-Meldung, Ziel = Voice-Autor
        const voiceId=body.voice_id??body.message_id; // Snapshot 93: Voice-ID auch als message_id
        if(!Number.isSafeInteger(voiceId)||voiceId<1)return reportAccepted();
        const details=(typeof body.details==='string'?stripInvisible(body.details).trim().slice(0,500):'')||null;
        const inserted=await insertVoiceReport(env,me.id,targetId,voiceType,voiceId,reason,details).catch(()=>false);
        if(inserted&&reason==='underage_suspected')await maybeAutoSuspendDatingForUnderageReports(env,targetId);
        return reportAccepted();
      }
      let messageId=null;
      if(body.message_id!==undefined&&body.message_id!==null){
        messageId=body.message_id; // Snapshot 74 (KI8, 2877): strikt
        if(!Number.isSafeInteger(messageId)||messageId<1)return reportAccepted();
      }
      // Atomare Dedupe in einem Statement (kein SELECT-dann-INSERT-Race,
      // keine Vervielfachung ueber Kontexte): eingefuegt wird nur, wenn
      // das Ziel existiert, keine offene Meldung von mir gegen diese
      // Person laeuft und eine angegebene Nachricht wirklich vom
      // Gemeldeten an mich ist (kein Framing mit eigener Nachricht).
      // Jeder andere Fall endet in derselben generischen Antwort.
      const r=await env.DB.prepare(`INSERT INTO reports (reporter_id,reported_id,context,reason,details,message_id)
        SELECT ?,?,?,?,?,?
        WHERE EXISTS (SELECT 1 FROM users WHERE id=?)
          AND NOT EXISTS (SELECT 1 FROM reports WHERE reporter_id=? AND reported_id=?
            AND status IN ('open','reviewing') AND context=? AND reason=?) /* 116: anderer Grund/Kontext (Minderjaehrig nach Spam) ist neue Meldung, kein Fake-202 */
          AND (? IS NULL OR EXISTS (SELECT 1 FROM messages
            WHERE id=? AND sender_id=? AND receiver_id=?))`)
        .bind(me.id,targetId,context,reason,(ctxLabel114+(typeof body.details==='string'?stripInvisible(body.details).trim().slice(0,500-ctxLabel114.length):''))||null,messageId, // 114 Herkunfts-Praefix
          targetId,me.id,targetId,context,reason,messageId,messageId,targetId,me.id).run(); // 116 Dedupe-Binds
      if(r.meta&&r.meta.changes){
        // Snapshot 45: Ziel-Felder fuellen, die die Admin-Meldungsliste
        // (app.js moderation/reports) liest - sonst steht dort kein
        // gemeldeter Nutzer, nur "user". Wie in chatrooms.js, Fehler
        // (Spalten fehlen in Alt-DB) duerfen die Meldung nicht kippen.
        await env.DB.prepare(`UPDATE reports SET target_user_id=?,target_type='user',target_id=?
          WHERE id=?`).bind(targetId,String(targetId),r.meta.last_row_id).run().catch(()=>{});
        if(reason==='underage_suspected')
          await maybeAutoSuspendDatingForUnderageReports(env,targetId);
      }
      return reportAccepted();
    }
    return json({ok:false,error:'Route nicht gefunden'},404);
  }
  if(path.startsWith('admin/')){
    // Moderatoren duerfen nur Meldungen/Inhalte moderieren. Uebersicht,
    // Nutzer, Rollen, Guthaben, Kaeufe, Audit und System nur ab Admin.
    // Alle Wege: echte Session + E-Mail bestaetigt + nicht gesperrt +
    // Alter 18-120 Europe/Berlin (requireAdult in beiden Guards).
    const moderationRoute=['admin/reports','admin/reports/action','admin/content/voice-audio'].includes(path); // 124 Content-Liste/Aktion (Videos/Kommentare) entfernt // Snapshot 90 (4486)
    const auth=moderationRoute?await requireModerator(request,env):await requireAdmin(request,env);
    if(auth.error)return auth.error;
    const admin=auth.user;
    const actorRole=effectiveRole(admin),actorRank=roleRank(actorRole);
    await ensureAdminPanelSchema(env);await ensureModeration(env); // Snapshot 95: Sperr-Spalten/Tabellen in Alt-DB sicher
    const audit=(action,targetId,details)=>adminAudit(env,admin,action,targetId,details);

    if(request.method==='GET'&&['admin/stats','admin/overview','admin/system'].includes(path)){
      return json(await adminOverview(env,admin));
    }

    if(request.method==='POST'&&path==='admin/live-ban'){ // 146 Zusatz Admin-Live-Sperre echt
      const body=await safeBody(request);
      const targetId=body?.user_id;
      if(!Number.isSafeInteger(targetId)||targetId<1||(body.remove!==undefined&&typeof body.remove!=='boolean')
         ||(body.minutes!==undefined&&body.minutes!==null&&(!Number.isSafeInteger(body.minutes)||body.minutes<1||body.minutes>43200)))
       return json({ok:false,error:'Ungültige Live-Sperre (Nutzer, optional 1 bis 43200 Minuten oder dauerhaft).'},400);
      const target=await env.DB.prepare('SELECT id,username,is_main_admin,is_test_bot FROM users WHERE id=?').bind(targetId).first().catch(()=>null);
      if(!target)return json({ok:false,error:'Nutzer nicht gefunden'},404);
      if(isMainAdminName(target)||targetId===admin.id)
       return json({ok:false,code:'main_admin_protected',error:'Haupt-Admin und du selbst können nicht für Live gesperrt werden.'},403);
      await ensureLiveTables(env);
      if(body.remove){
       const del=await env.DB.prepare('DELETE FROM live_admin_bans WHERE user_id=?').bind(targetId).run();
       if(!del.meta?.changes)return json({ok:false,error:'Keine Live-Sperre für diesen Nutzer.'},404);
       await audit('live_ban_remove',targetId,'');
       return json({ok:true,removed:true,user_id:targetId});
      }
      const reason=typeof body.reason==='string'?stripInvisible(body.reason).trim().slice(0,300):'';
      await env.DB.prepare(`INSERT INTO live_admin_bans (user_id,until_at,reason,created_by)
        VALUES (?,${body.minutes?"datetime('now',?)" :'NULL'},?,?)
        ON CONFLICT(user_id) DO UPDATE SET until_at=excluded.until_at,reason=excluded.reason,created_by=excluded.created_by`)
       .bind(...(body.minutes?[targetId,'+'+body.minutes+' minutes',reason,admin.id]:[targetId,reason,admin.id])).run();
      // Echt wirksam sofort: eigenes Live endet, Teilnahme endet.
      const hosted=await env.DB.prepare("SELECT id FROM live_rooms WHERE host_id=? AND status='live'").bind(targetId).all().catch(()=>({results:[]}));
      for(const r of hosted.results||[])
       await env.DB.batch([
        env.DB.prepare("UPDATE live_rooms SET status='ended',ended_at=CURRENT_TIMESTAMP WHERE id=?").bind(r.id),
        env.DB.prepare('DELETE FROM live_participants WHERE room_id=?').bind(r.id),
        env.DB.prepare('DELETE FROM live_signals WHERE room_id=?').bind(r.id)]).catch(()=>{});
      await env.DB.prepare('DELETE FROM live_participants WHERE user_id=?').bind(targetId).run().catch(()=>{});
      await audit('live_ban',targetId,reason);
      return json({ok:true,banned:true,user_id:targetId,minutes:body.minutes||null,ended_lives:(hosted.results||[]).length});
    }
    if(request.method==='POST'&&path==='admin/live-end'){ // 146 Admin beendet Live echt
      const body=await safeBody(request);
      const roomId146=typeof body?.room_id==='string'?body.room_id.slice(0,80):'';
      if(!roomId146)return json({ok:false,error:'Live fehlt.'},400);
      await ensureLiveTables(env);
      const room146=await env.DB.prepare("SELECT id FROM live_rooms WHERE id=? AND status='live'").bind(roomId146).first().catch(()=>null);
      if(!room146)return json({ok:false,error:'Live nicht gefunden oder schon beendet.'},404);
      await env.DB.batch([
       env.DB.prepare("UPDATE live_rooms SET status='ended',ended_at=CURRENT_TIMESTAMP WHERE id=?").bind(roomId146),
       env.DB.prepare('DELETE FROM live_participants WHERE room_id=?').bind(roomId146),
       env.DB.prepare('DELETE FROM live_signals WHERE room_id=?').bind(roomId146)]);
      await audit('live_end',null,roomId146);
      return json({ok:true,ended:true,room_id:roomId146});
    }
    if(request.method==='GET'&&path==='admin/users'){
      const limit=adminLimit(url,100),offset=adminOffset(url),like=adminSearch(url);
      const canSearchEmail=actorRole==='superadmin';
      const where=like?(canSearchEmail?"WHERE lower(u.username) LIKE ? ESCAPE '\\' OR lower(u.display_name) LIKE ? ESCAPE '\\' OR lower(COALESCE(u.email,'')) LIKE ? ESCAPE '\\'":"WHERE lower(u.username) LIKE ? ESCAPE '\\' OR lower(u.display_name) LIKE ? ESCAPE '\\'"):'';
      const stmt=env.DB.prepare(`SELECT u.id,u.username,u.display_name,u.role,u.is_admin,u.is_main_admin,u.is_banned,u.suspended_until,u.suspension_kind,u.created_at,u.is_test_bot,
          CASE WHEN u.email_verified_at IS NOT NULL THEN 1 ELSE 0 END AS email_verified,
          CASE WHEN (datetime(p.dating_profile_created_at) IS NOT NULL AND datetime(p.dating_profile_created_at)>='2000-01-01') THEN COALESCE(p.dating_visible,0) ELSE 0 END AS dating_visible,COALESCE(p.dating_suspended,0) AS dating_suspended,
          COALESCE(w.coins,0) AS coins,COALESCE(w.diamonds,0) AS diamonds
        FROM users u LEFT JOIN profiles p ON p.user_id=u.id
        LEFT JOIN wallets w ON w.user_id=u.id ${where}
        ORDER BY u.id DESC LIMIT ? OFFSET ?`);
      const rows=like?(canSearchEmail?await stmt.bind(like,like,like,limit,offset).all():await stmt.bind(like,like,limit,offset).all()):await stmt.bind(limit,offset).all();
      const users=(rows.results||[]).map(u=>{
        const role=effectiveRole(u),wallet=walletView(u,u); // 110/6453
        const maySeeWallet=u.id===admin.id||roleRank(role)<actorRank;
        return {id:u.id,username:u.username,display_name:botName138(u.display_name,u.username,u.is_test_bot),role, // 138/9261
          is_moderator:roleRank(role)>=1,is_admin:roleRank(role)>=2,is_superadmin:role==='superadmin',
          ...(actorRole==='superadmin'?{is_main_admin:isMainAdmin(u)}:{}),
          is_banned:!isMainAdminName(u)&&bannedFlag(u.is_banned),is_suspended:!!suspensionInfo96(u),suspension:suspensionInfo96(u),email_verified:!!u.email_verified, // Snapshot 96: Strike-Sperre war in der Liste unsichtbar
          dating_visible:!strictBot104(u.is_test_bot)&&!!u.dating_visible,dating_suspended:!!u.dating_suspended,is_test_bot:strictBot104(u.is_test_bot), // 113: Bot nie Dating-sichtbar, erkennbar
          ...(maySeeWallet?{coins:wallet.coins,diamonds:wallet.diamonds,coins_eur:wallet.coins_eur,
            diamonds_eur:wallet.diamonds_eur,total_eur:wallet.total_eur}:{wallet_hidden:true}),
          created_at:u.created_at};
      });
      return json({ok:true,users});
    }

    if(request.method==='POST'&&path==='admin/update-user'){
      const body=await safeBody(request);
      // E-Mail-Bestaetigung, E-Mail, Stadt und Geburtstag bleiben fuer
      // Admins unantastbar. Guthaben nur ueber admin/wallet-adjust.
      const fields=new Set(['target_user_id','user_id','display_name','role','is_admin','is_banned']);
      if(!body||typeof body!=='object'||Array.isArray(body)||Object.keys(body).some(k=>!fields.has(k)))
        return json({ok:false,code:'admin_field_not_allowed',error:'Dieses Feld kann ein Admin nicht ändern. Die E-Mail-Bestätigung geht nur über den Bestätigungslink.'},400);
      const targetId=body.target_user_id??body.user_id; // Snapshot 73 (KI8): strikt, true ist nicht Nutzer 1
      const target=Number.isSafeInteger(targetId)&&targetId>0
        ?await env.DB.prepare('SELECT id,username,display_name,role,is_admin,is_main_admin,is_banned,suspended_until,suspension_kind,is_test_bot FROM users WHERE id=?').bind(targetId).first():null; // Snapshot 95: Sperr-Art fuer echte Entbannung
      if(!target)return json({ok:false,error:'Nutzer nicht gefunden'},404);
      const targetRole=effectiveRole(target),targetRank=roleRank(targetRole);
      let nextRole=targetRole;
      if(body.role!==undefined){
        // Snapshot 89: Admin nur Haupt-Admin MrFlammenfurz, andere
        // bekommen Admin nie. Setzbar nur user/moderator.
        if(!['user','moderator','admin'].includes(body.role)&&!(isMainAdmin(target)&&body.role==='superadmin'))return json({ok:false,error:'Ungültiger Rang'},400);
        if(body.role==='admin'&&!isMainAdmin(target))
          return json({ok:false,code:'admin_only_main_admin',error:'Admin ist nur Haupt-Admin MrFlammenfurz. Andere bekommen keinen Admin-Rang. Es wurde nichts geändert.'},403);
        nextRole=body.role;
      }else if(body.is_admin!==undefined){
        // Snapshot 73 (KI8): "false" ist kein Admin-Opt-in (truthy!).
        if(typeof body.is_admin!=='boolean')return json({ok:false,error:'Ungültiger Rang'},400);
        if(body.is_admin&&!isMainAdmin(target))
          return json({ok:false,code:'admin_only_main_admin',error:'Admin ist nur Haupt-Admin MrFlammenfurz. Andere bekommen keinen Admin-Rang. Es wurde nichts geändert.'},403); // 89
        nextRole=body.is_admin?'superadmin':'user';
      }
      // 138/9261: Bot bleibt immer role=user (DB-Trigger cappt,
      // Antwort meldete vorher Fake-'moderator'). Ehrlich 403.
      if(strictBot104(target.is_test_bot)&&nextRole!=='user')
        return json({ok:false,code:'test_bot_role_fixed',error:'Test-Bots bleiben normale Nutzer ohne Rang. Es wurde nichts geändert.'},403);
      const nextRank=roleRank(nextRole);
      if(body.is_banned!==undefined&&typeof body.is_banned!=='boolean')return json({ok:false,error:'Ungültige Sperr-Angabe'},400); // Snapshot 73 (KI8): "false" sperrte
      const isBanned=body.is_banned===undefined?null:(body.is_banned?1:0);
      // Snapshot 58 (KI8, 1280): Admin-Anzeigename strikt wie Profil
      // (kein stilles Abschneiden, keine Steuer-/Bidi-Zeichen) und
      // moderiert - vorher konnte ein Admin ungeprueft jeden Text als
      // fremden Anzeigenamen setzen.
      let displayName=null;
      if(body.display_name!==undefined){
        if(typeof body.display_name!=='string'||!body.display_name.trim()
          ||[...body.display_name.trim()].length>50||BIDI_OR_INVISIBLE.test(body.display_name)
          ||/[\u0000-\u001f\u007f]/.test(body.display_name))
          return json({ok:false,code:'display_name_invalid',error:'Anzeigename: bitte 1 bis 50 Zeichen ohne versteckte Sonderzeichen.'},400);
        displayName=[...botName138(body.display_name.trim(),target.username,target.is_test_bot)].slice(0,50).join(''); // 138/9261 genau 1x/0x 🤖
        if(classifyText(displayName,'profile').action!=='allow')
          return json({ok:false,code:'name_not_allowed',error:'Dieser Name ist in Flivanto nicht erlaubt.'},400);
      }
      if(isMainAdminName(target)){ // Snapshot 97: nie sperren/degradieren, Rechte weiter Flag/Rolle
        if((isMainAdmin(target)&&nextRole!=='superadmin')||isBanned===1)
          return json({ok:false,code:'main_admin_protected',error:'Der Haupt-Admin kann nicht gesperrt oder degradiert werden'},403);
        if(targetId!==admin.id)
          return json({ok:false,code:'main_admin_protected',error:'Der Haupt-Admin kann von anderen Admins nicht geändert werden'},403);
      }
      if(isBanned===1&&strictBot104(target.is_test_bot))return json({ok:false,code:'test_bot_protected',error:'Test-Bots werden nicht gesperrt (Testmeldungen). Entbannung bleibt möglich.'},403); // 105
      if(targetId===admin.id&&(nextRank<actorRank||isBanned===1))
        return json({ok:false,error:'Du kannst dich nicht selbst sperren oder degradieren'},400);
      if(targetId!==admin.id&&targetRank>=actorRank)
        return json({ok:false,error:'Du kannst nur Nutzer mit niedrigerem Rang ändern'},403);
      // 89: toter Letzter-Superadmin-/Admin-Vergabe-Code entfernt (nur Haupt-Admin, oben geschuetzt).
      const stmts=[env.DB.prepare('UPDATE users SET display_name=COALESCE(?,display_name),role=?,is_admin=?,is_banned=COALESCE(?,is_banned) WHERE id=?')
        .bind(displayName,nextRole,nextRank>=2?1:0,isBanned,targetId)];
      if(isBanned===1){await ensureModeration(env);
        // Snapshot 95: manueller Bann mit Grund/Art (Moderation-
        // Revoke erkennt manuell vs. permanent), Sessions weg.
        stmts.push(env.DB.prepare("UPDATE users SET suspended_until=NULL,suspension_kind=CASE WHEN lower(trim(COALESCE(suspension_kind,'')))='permanent' THEN suspension_kind ELSE 'manual' END,ban_reason=CASE WHEN lower(trim(COALESCE(suspension_kind,'')))='permanent' THEN ban_reason ELSE 'Manuelle Sperre (Admin)' END WHERE id=?").bind(targetId)); // Snapshot 96: CSAM-Permanent nicht auf manual herunterstufen
        stmts.push(env.DB.prepare('DELETE FROM sessions WHERE user_id=?').bind(targetId));stmts.push(...await revokeAccountArtifacts(env,targetId,false))}
      // Snapshot 92/95: Entbannung hebt die Sperre echt auf und
      // widerruft Warnungen/Strikes/offenen Einspruch wie
      // moderation/revoke - sonst blieb Schwelle 2/Strike-Historie
      // und der Einspruch fuer immer offen. Nur wenn wirklich
      // gesperrt (is_banned=false bei freiem Konto loescht nichts).
      if(isBanned===0&&(bannedFlag(target.is_banned)||target.suspended_until||['strike','permanent','manual'].includes(String(target.suspension_kind||'').trim().toLowerCase()))){await ensureModeration(env); // Snapshot 96: kaputte Art ohne until war Fake-Entbannung
        stmts.push(env.DB.prepare('UPDATE users SET suspended_until=NULL,suspension_kind=NULL,ban_reason=NULL WHERE id=?').bind(targetId));
        stmts.push(env.DB.prepare("UPDATE moderation_warnings SET status='revoked' WHERE user_id=? AND status IN ('active','consumed')").bind(targetId));
        stmts.push(env.DB.prepare('UPDATE moderation_strikes SET revoked_at=CURRENT_TIMESTAMP WHERE user_id=? AND revoked_at IS NULL').bind(targetId));
        stmts.push(env.DB.prepare("UPDATE moderation_appeals SET status='overturned',decided_at=CURRENT_TIMESTAMP WHERE user_id=? AND status='open'").bind(targetId))}
      await env.DB.batch(stmts);
      await audit('update-user',targetId,{from_role:targetRole,to_role:nextRole,is_banned:isBanned,display_name_changed:!!displayName});
      return json({ok:true,user:{id:targetId,username:target.username,role:nextRole,is_admin:nextRank>=2,is_banned:isMainAdminName(target)?false:(isBanned===null?bannedFlag(target.is_banned):!!isBanned),is_suspended:isBanned===0?false:!!suspensionInfo96({...target,is_banned:isBanned===null?target.is_banned:isBanned})}});
    }

    if(request.method==='POST'&&path==='admin/wallet-adjust'){
      const body=await safeBody(request);
      const fields=new Set(['target_user_id','user_id','currency','delta','reason','idempotency_key']);
      if(!body||typeof body!=='object'||Array.isArray(body)||Object.keys(body).some(k=>!fields.has(k)))
        return json({ok:false,error:'Ungültige Guthaben-Änderung'},400);
      const targetId=body.target_user_id??body.user_id; // Snapshot 73 (KI8): strikt
      const currency=['coins','diamonds'].includes(body.currency)?body.currency:null;
      // 138/9265: Coins ganzzahlig, Diamanten duerfen Bruch
      // sein (Rest 0,5 muss bis exakt 0 senkbar sein, war 400).
      const deltaRaw=body.delta; // strikt: "-100"/[-100]/true kein Betrag
      const delta=currency==='diamonds'&&typeof deltaRaw==='number'
        ?Math.round(deltaRaw*1000000)/1000000:deltaRaw;
       if(!Number.isInteger(targetId)||targetId<1||!currency||typeof delta!=='number'||!Number.isFinite(delta)||delta===0||Math.abs(delta)>1000000000000
         ||(currency==='coins'&&!Number.isSafeInteger(delta))
         ||(currency==='diamonds'&&Math.abs(deltaRaw-delta)>1e-9))
        return json({ok:false,error:'Bitte Nutzer, Währung und einen gültigen Betrag angeben'},400);
      // Snapshot 26: Idempotency-Key optional, aber wenn gesendet,
      // bucht ein Retry nie doppelt (vorher fehlte der Schutz hier).
      const clientKey=typeof body.idempotency_key==='string'?body.idempotency_key.trim():'';
      if(clientKey&&!/^[A-Za-z0-9_-]{8,100}$/.test(clientKey))
        return json({ok:false,code:'idempotency_key_invalid',error:'Bitte gültigen Idempotency-Key angeben.'},400);
      const target=await env.DB.prepare('SELECT id,username,role,is_admin,is_main_admin FROM users WHERE id=?').bind(targetId).first();
      if(!target)return json({ok:false,error:'Nutzer nicht gefunden'},404);
      if(isMainAdminName(target)&&targetId!==admin.id) // Snapshot 97
        return json({ok:false,code:'main_admin_protected',error:'Das Guthaben des Haupt-Admins kann nur er selbst ändern'},403);
      if(targetId!==admin.id&&roleRank(effectiveRole(target))>=actorRank)
        return json({ok:false,error:'Du kannst das Guthaben nur bei niedrigerem Rang ändern'},403);
      if(!await rateLimit(env,admin.id,'admin_wallet_adjust',30,'minute'))return json({ok:false,code:'rate_limited',error:'Zu viele Änderungen in kurzer Zeit.'},429);
      await loadWallet(env,targetId,target); // Wallet-Zeile (0 falls neu) vor Abzug
      const idem=clientKey||('srv-'+randomToken().slice(0,32));
      const claimToken=randomToken();
      const existingAdj=await env.DB.prepare('SELECT target_user_id,currency,delta,applied FROM admin_wallet_adjustments WHERE actor_id=? AND idempotency_key=?').bind(admin.id,idem).first().catch(()=>null);
      if(existingAdj){
        if(existingAdj.target_user_id!==targetId||existingAdj.currency!==currency||Number(existingAdj.delta)!==delta)
          return json({ok:false,code:'idempotency_conflict',error:'Dieser Idempotency-Key wurde schon für eine andere Änderung benutzt.'},409);
        if(existingAdj.applied===1)
          return json({ok:true,duplicate:true,user:{id:targetId,username:target.username},wallet:await loadWallet(env,targetId,target)});
        return json({ok:false,code:'adjustment_incomplete',error:'Diese Änderung wurde nicht abgeschlossen. Es wird nichts erneut gebucht.'},409);
      }
      const auditDetails=JSON.stringify({currency,delta,reason:typeof body.reason==='string'?body.reason.trim().slice(0,200):null}).slice(0,1000);
      // Atomar: Claim nur, wenn die Waehrung nicht negativ wird
      // (99: Senkung bis exakt 0 erlaubt); Buchung und
      // Audit nur mit Claim (applied=2).
      const batch=await env.DB.batch([
        env.DB.prepare(`INSERT OR IGNORE INTO admin_wallet_adjustments (actor_id,target_user_id,currency,delta,idempotency_key,claim_token,applied)
          SELECT ?,?,?,?,?,?,0 WHERE EXISTS(SELECT 1 FROM wallets WHERE user_id=?
            AND typeof(${currency}) IN ('integer','real')
            AND ${currency}+? BETWEEN 0 AND 9007199254740991)`)
          .bind(admin.id,targetId,currency,delta,idem,claimToken,targetId,delta), // 130/8467 nie negativ/Overflow, bis 0
        env.DB.prepare('UPDATE admin_wallet_adjustments SET applied=2 WHERE actor_id=? AND idempotency_key=? AND claim_token=? AND applied=0').bind(admin.id,idem,claimToken),
        env.DB.prepare(`UPDATE wallets SET ${currency}=${currency}+?,updated_at=CURRENT_TIMESTAMP WHERE user_id=? AND ${currency}+? BETWEEN 0 AND 9007199254740991 /*153/12137 Senkung bis exakt 0*/
          AND EXISTS(SELECT 1 FROM admin_wallet_adjustments WHERE actor_id=? AND idempotency_key=? AND claim_token=? AND applied=2)`)
          .bind(delta,targetId,delta,admin.id,idem,claimToken),
        // 138/9265: Ledger-Zeile atomar mit (Verlauf zeigte
        // Admin-Adjust aus Legacy gar nicht, nur Audit).
        env.DB.prepare(`INSERT OR IGNORE INTO wallet_transactions (user_id,kind,coins_delta,diamonds_delta,coins_after,diamonds_after,idempotency_key,meta)
          SELECT w.user_id,'admin_adjust',?,?,w.coins,w.diamonds,?,'{}' FROM wallets w
          WHERE w.user_id=? AND EXISTS(SELECT 1 FROM admin_wallet_adjustments WHERE actor_id=? AND idempotency_key=? AND claim_token=? AND applied=2)`)
          .bind(currency==='coins'?delta:0,currency==='diamonds'?delta:0,'admin-adjust-'+admin.id+'-'+idem,targetId,admin.id,idem,claimToken),
        env.DB.prepare(`INSERT INTO admin_audit_log (admin_user_id,action,target_user_id,details)
          SELECT ?,'wallet-adjust',?,? WHERE EXISTS(SELECT 1 FROM admin_wallet_adjustments WHERE actor_id=? AND idempotency_key=? AND claim_token=? AND applied=2)`)
          .bind(admin.id,targetId,auditDetails,admin.id,idem,claimToken),
        env.DB.prepare('UPDATE admin_wallet_adjustments SET applied=1 WHERE actor_id=? AND idempotency_key=? AND claim_token=? AND applied=2').bind(admin.id,idem,claimToken)
      ]);
      if(!batch[1].meta?.changes){
        const again=await env.DB.prepare('SELECT target_user_id,currency,delta,applied FROM admin_wallet_adjustments WHERE actor_id=? AND idempotency_key=?').bind(admin.id,idem).first().catch(()=>null);
        if(again&&again.applied===1&&again.target_user_id===targetId&&again.currency===currency&&Number(again.delta)===delta)
          return json({ok:true,duplicate:true,user:{id:targetId,username:target.username},wallet:await loadWallet(env,targetId,target)});
        const curWallet=await loadWallet(env,targetId,target);
        if(delta>0&&Number(curWallet[currency])+delta>Number.MAX_SAFE_INTEGER)
          return json({ok:false,code:'wallet_limit',error:'Guthaben-Limit erreicht. Es wurde nichts gebucht.',wallet:curWallet,balance_unchanged:true},400); // 130/8467
        return json({ok:false,code:'insufficient_balance',error:'Nicht genug Guthaben für diese Abziehung',wallet:curWallet},402);
      }
      const wallet=await loadWallet(env,targetId,target);
      return json({ok:true,user:{id:targetId,username:target.username},wallet});
    }

    if(request.method==='GET'&&path==='admin/shop-purchases'){
      const limit=adminLimit(url,50),offset=adminOffset(url),like=adminSearch(url);
      const userId=Number(url.searchParams.get('user_id')||0);
      const clauses=[],binds=[];
      if(Number.isInteger(userId)&&userId>0){clauses.push('sp.user_id=?');binds.push(userId)}
      if(like){clauses.push("(lower(u.username) LIKE ? ESCAPE '\\' OR lower(sp.item_id) LIKE ? ESCAPE '\\' OR lower(sp.category) LIKE ? ESCAPE '\\')");binds.push(like,like,like)}
      if(actorRole!=='superadmin'){clauses.push("NOT (lower(u.username)=? AND (COALESCE(u.is_main_admin,0)=1 OR u.is_admin=1 OR u.role IN ('admin','superadmin')))");binds.push(MAIN_ADMIN_USERNAME)}
      const where=clauses.length?'WHERE '+clauses.join(' AND '):'';
      const rows=await env.DB.prepare(`SELECT sp.id,sp.user_id,u.username,u.display_name,u.is_test_bot,sp.item_id,sp.category,
          sp.pay_currency,sp.price_amount,sp.grant_type,sp.grant_amount,sp.applied,sp.created_at
        FROM shop_purchases sp JOIN users u ON u.id=sp.user_id ${where}
        ORDER BY sp.created_at DESC,sp.id DESC LIMIT ? OFFSET ?`).bind(...binds,limit,offset).all();
      return json({ok:true,purchases:(rows.results||[]).map(r=>({...r,username:safeUsername(r.username),display_name:botName138(r.display_name,r.username,r.is_test_bot),is_test_bot:strictBot104(r.is_test_bot),item_id:safePublicText(r.item_id,60,'Artikel','gift'),category:safePublicText(r.category,30,'','gift')}))}); // 138/9269 nie roh
    }

    if(request.method==='GET'&&path==='admin/audit'){
      const limit=adminLimit(url,50),offset=adminOffset(url);
      const rows=await env.DB.prepare(`SELECT a.id,a.action,a.details,a.created_at,
          a.admin_user_id,au.username AS admin_username,au.display_name AS admin_name,
          a.target_user_id,tu.username AS target_username,tu.display_name AS target_name,tu.is_admin AS target_is_admin,tu.role AS target_role,tu.is_main_admin AS target_is_main_admin
        FROM admin_audit_log a
        LEFT JOIN users au ON au.id=a.admin_user_id
        LEFT JOIN users tu ON tu.id=a.target_user_id
        ORDER BY a.created_at DESC,a.id DESC LIMIT ? OFFSET ?`).bind(limit,offset).all();
      const auditRows=(rows.results||[]).map(a=>{const {target_is_admin,target_role,target_is_main_admin,...rest}=a;
        // 138/9269: Alt-Namen/Details nie roh ins Panel.
        rest.admin_username=rest.admin_username?safeUsername(rest.admin_username):null;
        rest.admin_name=rest.admin_name?safeProfileName(rest.admin_name,rest.admin_username):null;
        rest.target_username=rest.target_username?safeUsername(rest.target_username):null;
        rest.target_name=rest.target_name?safeProfileName(rest.target_name,rest.target_username):null;
        rest.action=safePublicText(rest.action,60,'','report');
        if(rest.details)rest.details=safePublicText(rest.details,1000,'','report').replace(/[<>]/g,'');
        if(actorRole!=='superadmin'&&isMainAdmin({username:a.target_username,is_admin:target_is_admin,role:target_role,is_main_admin:target_is_main_admin}))rest.details=null;
        return rest});
      return json({ok:true,audit:auditRows});
    }

    if(request.method==='POST'&&path==='admin/delete-user'){
      const body=await safeBody(request);const targetId=body.target_user_id??body.user_id; // Snapshot 73 (KI8): strikt
      if(!Number.isSafeInteger(targetId)||targetId<1||targetId===admin.id)return json({ok:false,error:'Ungültiger Nutzer'},400);
      const target=await env.DB.prepare('SELECT id,username,role,is_admin,is_main_admin,is_test_bot FROM users WHERE id=?').bind(targetId).first();
      if(!target)return json({ok:false,error:'Nutzer nicht gefunden'},404);
      if(isMainAdminName(target))return json({ok:false,code:'main_admin_protected',error:'Der Haupt-Admin kann nicht gelöscht werden'},403); // Snapshot 97
      if(strictBot104(target.is_test_bot)&&!isMainAdmin(admin))return json({ok:false,code:'test_bot_protected',error:'Testprofile löscht nur der Haupt-Admin.'},403); // 133 loeschbar nur Haupt-Admin
      if(roleRank(effectiveRole(target))>=actorRank)return json({ok:false,error:'Du kannst nur Nutzer mit niedrigerem Rang löschen'},403);
      if(effectiveRole(target)==='superadmin'){
        const c=await env.DB.prepare("SELECT COUNT(*) AS count FROM users WHERE role='superadmin' AND lower(trim(CAST(COALESCE(is_banned,'') AS TEXT))) IN ('','0','false','null')").first();
        if(c.count<=1)return json({ok:false,error:'Der letzte Superadmin kann nicht gelöscht werden'},400);
      }
      await env.DB.batch([env.DB.prepare('DELETE FROM sessions WHERE user_id=?').bind(targetId),...await revokeAccountArtifacts(env,targetId,true),env.DB.prepare('DELETE FROM users WHERE id=?').bind(targetId)]);
      await audit('delete-user',targetId,{username:target.username,role:effectiveRole(target)});
      return json({ok:true});
    }

    if(request.method==='GET'&&path==='admin/reports'){
      const status=['open','reviewing','actioned','dismissed'].includes(url.searchParams.get('status'))?url.searchParams.get('status'):'open';
      const context=['dating','chat','profile','dating_voice','live_voice','room_voice','friend_voice'].includes(url.searchParams.get('context'))?url.searchParams.get('context'):null; // 114 Gruppen-/Freunde-Voice // Snapshot 90 (4485)
      await ensureReportTargetColumns(env);await ensureLiveTables(env);
      const limit=adminLimit(url,100),offset=adminOffset(url);
      const stmt=env.DB.prepare(`SELECT r.id,r.context,r.reason,r.details,r.status,r.created_at,
          r.reporter_id,ru.username AS reporter_username,ru.display_name AS reporter_name,
          r.reported_id,tu.username AS reported_username,tu.display_name AS reported_name,
          tu.role AS reported_role,tu.is_admin AS reported_is_admin,tu.is_main_admin AS reported_is_main_admin_flag,tu.is_test_bot AS reported_is_test_bot,ru.is_test_bot AS reporter_is_test_bot,
          msg.body AS reported_message, r.target_type, r.target_id,
          dv.duration_ms AS dating_voice_duration, dv.mime AS dating_voice_mime, dv.deleted_at AS dating_voice_deleted,
          lv.duration_ms AS live_voice_duration, lv.mime AS live_voice_mime,
          rv.duration_ms AS room_voice_duration, rv.mime AS room_voice_mime, rv.deleted_at AS room_voice_deleted,
          fv.duration_ms AS friend_voice_duration, fv.mime AS friend_voice_mime, fv.deleted_at AS friend_voice_deleted
        FROM reports r
        JOIN users ru ON ru.id=r.reporter_id JOIN users tu ON tu.id=r.reported_id
        LEFT JOIN messages msg ON msg.id=r.message_id
        LEFT JOIN dating_voice_messages dv ON r.target_type='dating_voice' AND dv.id=CAST(r.target_id AS INTEGER)
        LEFT JOIN live_voice_messages lv ON r.target_type='live_voice' AND lv.id=CAST(r.target_id AS INTEGER)
        LEFT JOIN chatroom_voice_messages rv ON r.target_type='room_voice' AND rv.id=CAST(r.target_id AS INTEGER)
        LEFT JOIN friend_voice_messages fv ON r.target_type='friend_voice' AND fv.id=CAST(r.target_id AS INTEGER)
        WHERE r.status=? ${context?'AND r.context=?':''}
        ORDER BY r.created_at ASC,r.id ASC LIMIT ? OFFSET ?`);
      const rows=context?await stmt.bind(status,context,limit,offset).all():await stmt.bind(status,limit,offset).all();
      const canSeeRoles=actorRank>=roleRank('admin');
      // Snapshot 74 (KI8, 2880): Alt-Text/Namen nicht roh ins Panel
      // (Bidi/HTML aus Altbestand, wie app.js moderation/reports).
      const reports=(rows.results||[]).map(r=>({
        id:r.id,context:['dating','chat','profile','dating_voice','live_voice','room_voice','friend_voice'].includes(r.context)?r.context:'profile',
        voice:['dating_voice','live_voice','room_voice','friend_voice'].includes(r.target_type)&&/^[1-9]\d*$/.test(String(r.target_id||''))
          ?{type:r.target_type,id:Number(r.target_id),
            duration_ms:r.target_type==='dating_voice'?r.dating_voice_duration:r.target_type==='room_voice'?r.room_voice_duration:r.target_type==='friend_voice'?r.friend_voice_duration:r.live_voice_duration,
            mime:r.target_type==='dating_voice'?r.dating_voice_mime:r.target_type==='room_voice'?r.room_voice_mime:r.target_type==='friend_voice'?r.friend_voice_mime:r.live_voice_mime,
            deleted:!!(r.target_type==='dating_voice'?r.dating_voice_deleted:r.target_type==='room_voice'?r.room_voice_deleted:r.target_type==='friend_voice'?r.friend_voice_deleted:false),
            audio_url:`/api/admin/content/voice-audio?type=${r.target_type}&id=${Number(r.target_id)}`}:null,
        reason:['spam','harassment','fake_profile','underage_suspected','sexual_content','scam','other'].includes(r.reason)?r.reason:'other',
        details:r.details?safePublicText(r.details,500,'','report').replace(/[<>]/g,''):r.details, // 106: Melder-Zitat fuer Team lesbar, nicht als Chat versteckt
        status:['open','reviewing','actioned','dismissed'].includes(r.status)?r.status:'open',created_at:r.created_at,
        reporter_id:r.reporter_id,reporter_username:safeUsername(r.reporter_username),reporter_name:botName138(r.reporter_name,r.reporter_username,r.reporter_is_test_bot),reporter_is_test_bot:strictBot104(r.reporter_is_test_bot),reported_is_test_bot:strictBot104(r.reported_is_test_bot), // 105: Bot in Meldungsliste erkennbar
        reported_id:r.reported_id,reported_username:safeUsername(r.reported_username),reported_name:botName138(r.reported_name,r.reported_username,r.reported_is_test_bot),
        reported_message:r.reported_message?safePublicText(r.reported_message,1000,'🚫 Entfernte Nachricht','report').replace(/[<>]/g,''):r.reported_message, // 106: Beweis-Nachricht im Panel lesbar (nur Moderation, <> raus)
        ...(canSeeRoles?{reported_role:effectiveRole({username:r.reported_username,role:r.reported_role,is_admin:r.reported_is_admin})}:{}),
        ...(actorRole==='superadmin'?{reported_is_main_admin:isMainAdmin({username:r.reported_username,is_admin:r.reported_is_admin,role:r.reported_role,is_main_admin:r.reported_is_main_admin_flag})}:{})
      }));
      return json({ok:true,reports});
    }

    if(request.method==='POST'&&path==='admin/reports/action'){
      const body=await safeBody(request);const reportId=body.id; // Snapshot 73 (KI8): strikt
      const action=['dismiss','reviewing','dating_suspend','dating_unsuspend','ban'].includes(body.action)?body.action:null;
      if(!Number.isSafeInteger(reportId)||reportId<1||!action)return json({ok:false,error:'Ungültige Aktion'},400);
      const report=await env.DB.prepare('SELECT id,reported_id,context,reason FROM reports WHERE id=?').bind(reportId).first();
      if(!report)return json({ok:false,error:'Meldung nicht gefunden'},404);
      const targetId=report.reported_id;
      const target=await env.DB.prepare('SELECT id,username,role,is_admin,is_main_admin,is_test_bot FROM users WHERE id=?').bind(targetId).first();
      if(!target)return json({ok:false,error:'Nutzer nicht gefunden'},404); // Snapshot 95: geloeschtes Ziel war Fake-Erfolg (Meldung actioned, nichts gesperrt)
      if((action==='ban'||action==='dating_suspend')&&strictBot104(target.is_test_bot))return json({ok:false,code:'test_bot_protected',error:'Test-Bots werden für Testmeldungen nicht gesperrt oder pausiert. Verwerfen bleibt möglich.'},403); // 105
      if((action==='ban'||action==='dating_suspend')&&isMainAdminName(target)) // Snapshot 97
        return actorRank<roleRank('admin')
          ?json({ok:false,code:'action_not_allowed',error:'Diese Aktion ist für dieses Konto nicht möglich.'},403)
          :json({ok:false,code:'main_admin_protected',error:'Der Haupt-Admin kann nicht gesperrt oder pausiert werden'},403);
      // dating_suspend auch manuell nie gegen Admin-Rang (Runde 23):
      // weder Moderator gegen Admin noch Admin gegen Superadmin.
      // Wiederherstellung (dating_unsuspend) bleibt erlaubt.
      if(action==='dating_suspend'&&isReportProtectedAdmin(target))
        return actorRank<roleRank('admin')
          ?json({ok:false,code:'action_not_allowed',error:'Diese Aktion ist für dieses Konto nicht möglich.'},403)
          :json({ok:false,code:'admin_protected',error:'Das Dating eines Admins kann hier nicht pausiert werden'},403);
      if(action==='ban'){
        if(targetId===admin.id)return json({ok:false,error:'Du kannst dich nicht selbst sperren'},400);
        if(target&&roleRank(effectiveRole(target))>=actorRank)
          return actorRank<roleRank('admin')
            ?json({ok:false,code:'action_not_allowed',error:'Diese Aktion ist für dieses Konto nicht möglich.'},403)
            :json({ok:false,error:'Du kannst nur Nutzer mit niedrigerem Rang sperren'},403);
        if(target&&effectiveRole(target)==='superadmin'){
          const c=await env.DB.prepare("SELECT COUNT(*) AS count FROM users WHERE role='superadmin' AND lower(trim(CAST(COALESCE(is_banned,'') AS TEXT))) IN ('','0','false','null')").first();
          if(c.count<=1)return json({ok:false,error:'Der letzte Superadmin kann nicht gesperrt werden'},400);
        }
        await ensureModeration(env); // Snapshot 95: Grund/Art-Spalten sicher
        await env.DB.batch([
          env.DB.prepare("UPDATE users SET is_banned=1,suspended_until=NULL,suspension_kind=CASE WHEN lower(trim(COALESCE(suspension_kind,'')))='permanent' THEN suspension_kind ELSE 'manual' END,ban_reason=CASE WHEN lower(trim(COALESCE(suspension_kind,'')))='permanent' THEN ban_reason ELSE 'Manuelle Sperre (Meldung)' END WHERE id=?").bind(targetId), // Snapshot 96: Permanent bleibt permanent
          env.DB.prepare('DELETE FROM sessions WHERE user_id=?').bind(targetId),
          ...await revokeAccountArtifacts(env,targetId,false)
        ]);
      }
      if(action==='dating_suspend'||action==='dating_unsuspend'){
        await env.DB.prepare('INSERT OR IGNORE INTO profiles (user_id,show_city,show_distance) VALUES (?,0,0)').bind(targetId).run();
        await env.DB.prepare('UPDATE profiles SET dating_suspended=? WHERE user_id=?')
          .bind(action==='dating_suspend'?1:0,targetId).run();
      }
      const newStatus=action==='dismiss'?'dismissed':action==='reviewing'?'reviewing':'actioned';
      await env.DB.prepare(`UPDATE reports SET status=?,resolved_by=?,
          resolved_at=CASE WHEN ?='reviewing' THEN NULL ELSE CURRENT_TIMESTAMP END WHERE id=?`)
        .bind(newStatus,admin.id,newStatus,reportId).run();
      await audit('report-'+action,targetId,{report_id:reportId,context:report.context,reason:report.reason});
      return json({ok:true,status:newStatus});
    }

    if(request.method==='GET'&&path==='admin/content/voice-audio'){ // Snapshot 90 (4486): Voice-Meldung anhoeren, kein Audio in Listen
      const type=voiceReportKind(url.searchParams.get('type'));
      const rawId=url.searchParams.get('id');
      if(!type||!rawId||!/^[1-9]\d*$/.test(rawId)||!Number.isSafeInteger(Number(rawId)))
        return json({ok:false,error:'Sprachnachricht nicht gefunden.'},404);
      await ensureLiveTables(env);await ensureReportTargetColumns(env);
      const table=type==='dating_voice'?'dating_voice_messages':type==='room_voice'?'chatroom_voice_messages':type==='friend_voice'?'friend_voice_messages':'live_voice_messages'; // 124 kein Kommentar-Voice
      const ownerCol=type==='live_voice'?'user_id':'sender_id';
      const row=await env.DB.prepare(`SELECT x.id,x.${ownerCol} AS user_id,x.mime,x.data_base64,x.byte_size,x.duration_ms,${type==='live_voice'?'NULL':"x.deleted_at"} AS deleted_at,u.username,u.role,u.is_admin,u.is_main_admin
        FROM ${table} x JOIN users u ON u.id=x.${ownerCol} WHERE x.id=?`).bind(Number(rawId)).first().catch(()=>null);
      if(!row||row.deleted_at)return json({ok:false,error:'Sprachnachricht nicht gefunden.'},404);
      if(isMainAdminName(row)&&row.user_id!==admin.id) // Snapshot 97
        return actorRank<roleRank('admin')
          ?json({ok:false,code:'action_not_allowed',error:'Diese Aktion ist für dieses Konto nicht möglich.'},403)
          :json({ok:false,code:'main_admin_protected',error:'Inhalte des Haupt-Admins kann nur er selbst moderieren'},403);
      if(row.user_id!==admin.id&&roleRank(effectiveRole(row))>actorRank)
        return json({ok:false,code:'action_not_allowed',error:'Diese Aktion ist für dieses Konto nicht möglich.'},403);
      const recheck=validateCommentVoiceAudio({mime:row.mime,audio_base64:row.data_base64,duration_ms:row.duration_ms});
      if(recheck.error||recheck.audio.byte_size!==row.byte_size)
        return json({ok:false,error:'Sprachnachricht nicht gefunden.'},404);
      let bin;try{bin=atob(row.data_base64)}catch(e){return json({ok:false,error:'Sprachnachricht nicht gefunden.'},404)}
      const bytes=new Uint8Array(bin.length);
      for(let i=0;i<bin.length;i++)bytes[i]=bin.charCodeAt(i);
      await audit('voice-audio-view',row.user_id,{type,content_id:row.id});
      return new Response(bytes,{status:200,headers:{'content-type':row.mime,'content-length':String(bytes.length),'cache-control':'private, no-store','x-content-type-options':'nosniff','content-security-policy':"default-src 'none'; sandbox",'content-disposition':'inline'}});
    }

    return json({ok:false,error:'Route nicht gefunden'},404);
  }
  if(request.method==='POST'&&path==='users'){return json({ok:false,error:'Bitte /api/register verwenden'},400)}
  return json({ok:false,error:'Route nicht gefunden'},404);
  }catch(error){return apiErrorResponse(error)} // Snapshot 90 (4490): ein Helfer statt Kopie
 }

// Robuster JSON-Error-Handler: Auch Fehler vor dem inneren try (CSRF,
// Social-Config, fehlende Migration/Tabelle, unerwartete Exceptions)
// duerfen niemals als leere/HTML-Antwort beim Frontend landen.
// Snapshot 55/60/90: Body-Fehler ehrlich 413/400/415 JSON statt 500,
// Social-Schema ehrlich 503. Ein Helfer fuer beide Catch-Wege (4490).
function apiErrorResponse(error){
  if(error&&error.code==='body_too_large')return json({ok:false,code:'body_too_large',error:'Anfrage zu groß.'},413);
  if(error&&error.code==='invalid_json')return json({ok:false,code:'invalid_json',error:'Ungültige Anfrage.'},400);
  if(error&&error.code==='unsupported_media_type')return json({ok:false,code:'unsupported_media_type',error:'Bitte JSON senden.'},415);
  console.error(error);return json({ok:false,code:'temporarily_unavailable',error:'Gerade ist etwas schiefgelaufen. Bitte erst prüfen, ob es schon geklappt hat, dann erneut versuchen.'},503) /* 110/6446 nie Interner Fehler */;
}
export async function onRequest(context){
  try{
    const response=await handleApiRequest(context);
    if(response instanceof Response)return response;
    console.error('API handler returned no Response');
    return json({ok:false,code:'temporarily_unavailable',error:'Gerade ist etwas schiefgelaufen. Bitte erst prüfen, ob es schon geklappt hat, dann erneut versuchen.'},503) /* 110/6446 nie Interner Fehler */;
  }catch(error){return apiErrorResponse(error)}
}
