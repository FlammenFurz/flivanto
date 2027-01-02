// Flivanto backend core: registration, login, security, wallet, admin.
// Runtime-agnostic: Cloudflare Pages Functions + D1 in production,
// Node dev-server with node:sqlite locally. env.DB must offer the D1
// interface: prepare(sql).bind(...).first()/.all()/.run(), batch([...]).
//
// Rules baked in (owner requirements):
// - Only "Ich bin kein Roboter" checkbox, no captcha/Turnstile.
// - Birthday required, age 18-120 (Europe/Berlin calendar date).
// - City is server-detected only (request.cf.city), never client input,
//   not changeable, private unless show_city=1 opt-in.
// - Email confirmation link signs the user straight into the app;
//   the GET link itself consumes nothing (mail-scanner safe), the
//   landing page POSTs the token once.
// - Login by username OR email, multi-device sessions allowed.
// - Only email-verified, adult, non-banned users are visible/usable.
// - Admins are publicly unrecognizable (no role/badge in public payloads).
// - Main admin (is_main_admin, operator-set) cannot be banned/demoted/
//   deleted via API. Snapshot 99: NO wallet floor/minimum for anyone -
//   ALL coins/diamonds are usable down to 0, never negative, and no
//   balance is ever healed/topped up by reading it.
// - No fake money: real-money top-up is not implemented here and the
//   API says so honestly (503) until a payment provider is connected.
// Snapshot 149 (KI7, 10361-10370), Zielversion 2027.01.02-145:
// Fehlerdatei automatisch (fetch+XHR) ohne Passwoerter/private
// Inhalte (Client+Server-Scrub gleich, normaler Support
// Geheimnisse raus), 50 Bots 🤖 Support-Reports, DSGVO
// Download/Loechen vollstaendiger, Admin versteckt, KPI echt
// (Referrals/Reports/Overview ohne Bots, Status-Altformen).
// Snapshot 146 (KI1, 10001-10010), Zielversion 2027.01.02-144
// Snapshot 147 (KI1, 10101-10110), Zielversion 2027.01.02-144
// Snapshot 148 (KI1, 10201-10210), Zielversion 2027.01.02-144
// (Version/News: Integrator): Schema-Ende vervollstaendigt,
// Login-Identitaet reihenfolgeunabhaengig (Trenner+exakt),
// Bidi-/Soft-Hyphen in Namen ehrlich abgelehnt, Leerzeichen-
// Passwort abgelehnt, Verify-Doppelklick duplicate statt 400,
// Cookie-Dublette: gueltiges Token gewinnt, Gate-Logo 1x.
// Snapshot 146 (KI1, 10001-10010), Zielversion 2027.01.02-143
// Snapshot 147 (KI1, 10101-10110), Zielversion 2027.01.02-143
// (Version/News: Integrator): Register-Race gegen Schema-
// Trigger login_identity_taken137 ehrlich 409 statt 503-
// Retry, Resend/Reset im lokalen Dev-Modus (nur localhost,
// kein Mail-Anbieter) mit dev_token wie Register statt
// generischem 202 ohne je einen Link (Produktion weiter
// generisch, kein Konto-Leak). Frontend: fehlendes </form>
// fLogin, Chips-Sperre nach busy, Staerke-Meter-Reset.
// Snapshot 147 (KI5, 10141-10150), Version 2027.01.02-145:
// Spiele-Raum genau 1 je Nutzer auch per API (Beitritt/
// Erstellen verlaesst andere Raeume, s. Helper unten).
// Snapshot 147 (KI7, 10161-10170), Version 2027.01.02-145:
// Fehlerdatei-Scrub (api key/Passphrase/Recovery/TOTP/otp ist/
// DM/Name/Stadt/Raum-ID, Client+Server), Plattform-Punktform
// ehrlich erkannt, Bot-Seed terms_accepted_at, KPI Support/
// Reports/Live ohne Test-Bots (Bot-Zahlen getrennt), Feature-
// Flags nur bekannte (unbekannt 400, Beschreibung nur Default
// an Nutzer), Admin-Live stale+Bot-Teilnehmer getrennt,
// DSGVO-Loeschen Voice/Mitgliedschaften/eigene Raeume mit.
// Snapshot 146 (KI1, 10001-10010), Zielversion 2027.01.02-142
// (Version/News: Integrator): Register Interessen-Chips echt in
// profiles.interests + AGB-Zustimmung echt in
// users.terms_accepted_at (Auto-Heal+Migration), Query-Params
// an Auth ehrlich 400, Login/Verify/Reset-Rate zaehlt nur
// Fehlversuche (richtiges Passwort/gueltiger Link nie
// ausgesperrt, Multi-Device), DSGVO-Export/Loeschen ehrlich.
// Snapshot 145 (KI1, 9901-9910), Version 2027.01.02-141:
// Typ-strenge Auth-Felder (email:Zahl/Login-Feld:Zahl,
// logout all:"true", pwchange keep_other:"true" u. a. wurden
// still ignoriert = Fake-Erfolg), Alt-E-Mail-Schreibweise
// wird vor Versand normalisiert (zustellbar), Reset/PW-
// Wechsel invalidiert alle alten Mail-Links, display_name:""
// ehrlich 400 statt still Username, News-Repariert sichtbar.
// Snapshot 144 (KI1, 9801-9810), Version 2027.01.02-140:
// App-Script tot (3x const VERSION in index.html), Register-
// Race gleiche E-Mail, Multi-Device-Alt-Sessions (Unix/DE)
// beim Login geloescht, Mail-dropOthers rollte Konto zurueck,
// Resend/Reset-Feldwiderspruch, Verify auto_login-Typ,
// Haupt-Admin-Login nur exakte Identitaet (kein Trenner).
// Snapshot 143 (KI1, 9701-9710), Version 2027.01.02-139:
// Login/DB/Registrierung pingelig: Extra-UNIQUE-Spalte mit
// Default + Cache nach Schema-Aenderung, Register-Race
// Trenner-Variante, Token-Orphan bei kaputter APP_ORIGIN,
// Logout/Passwortwechsel/Sessions-Liste+Revoke bei Alt-
// Session id NULL (per token_hash/rowid statt id).
// Snapshot 143 (KI6, 9751-9760): Wallet bis 0/Premium nur
// Extras/Echtgeld aus/Admin nur MrFlammenfurz versteckt DB-
// Modus/50 Bots/Support geprueft ok; Fehlerdatei-Kategorie
// wird serverseitig als zweite Linie von Passwort/Token/
// Bearer/Basic/E-Mail bereinigt (Client fehler.js zuerst),
// Frontends senden jetzt echt category=fehlerdatei statt bug.
// Snapshot 142 (KI7, 9661-9670): Reports-/Wallet-Ledger-Drop
// heilt statt dauerhaft 503/partial, Geburtsdatum Offset
// +14:01/Jahr<100 ehrlich, Token-Kopie mit Rand-Whitespace,
// Bot-Name nie fremde Bot-Nummer, Support Seed-/Fake-🤖-Titel
// (Surrogat-Regex 🤖? + Unicode-Varianten) ehrlich 400 statt
// DB-503/Fake-Bot, TEST-Sichtbarkeit nur Modus an, Normale nie
// 🤖 im Anzeigenamen, Premium buy-/shop-premium ehrlich,
// Haupt-Admin Soft-Hyphen in Router-Compat (s. router.js).
// Snapshot 141 (KI7, 9561-9570): Doppelte JSON-Schluessel
// (auch \u-escaped/verschachtelt) ehrlich 400 statt still
// letzter Wert gewinnt (Login als zweites Konto, Seed/
// Delete count 1->50, Match-Text/Voice/Signal, Support,
// 50 TEST; Nicht-Admin weiter 404 vor Body-Parse, Klammern
// in Strings kein Fehlalarm). Wallet-Drop-nach-Ready heilt
// (getWallet/applyWalletDelta/Exchange/Seed/Health Force-
// Reheal+Retry statt dauerhaft 503). Fehlerdatei-Bereinigung
// in fehler.js (Passwort ist/lautet, Telefon mit Punkten,
// Komma-Koordinaten). Migration 141 nur Datei + schema.sql.
// Snapshot 140 (KI7, 9461-9470): DB-Auto-Heal auch nach
// Drop-nach-Ready (Support immer Probe, Dating112/Test/
// Profil Force-Reheal+Retry, messages-Tabelle im Dating-
// Ensure, Gate-DB-Fehler nicht mehr als 404 geschluckt),
// Query-Parameter auf Login/Status/Dating-Match/50-TEST/
// Bot-Routen ehrlich 400 statt still ignoriert (Seed/Delete
// ?count=1 seedete/loeschte 50, doppeltes gender= Fake-
// Filter). 50 TEST/Bots nur Haupt-Admin+Modus unveraendert.
// Snapshot 139 (KI7, 9361-9370): fehlerdatei-Support echt
// (Kategorie/Filter/Alias, 138-Integratorhinweis), Bot-Name
// genau 1x 🤖 (Anzeige/Rename/Liste/Support, Fake-🤖 weg),
// Wallet Bruch-Coins ehrlich 400 statt DB-503, Klein-Diamanten
// bis exakt 0 tauschbar (mind. 1 Coin), Dating-Test slot+id
// konsistent erlaubt, Admin-Suche search= echt statt still
// ungefiltert, Status-Counts nie null. Migration 139 nur Datei.
// Snapshot 138 (KI1, 9201-9210), Zielversion 2027.01.02-134
// (globale Version-Dateien: Integrator): View statt Kern-Tabelle
// blockierte Login/Register dauerhaft 503, Junk-Index (nicht
// unique/falsche Spalten) taeuschte Heilung vor (rate_limits
// ON CONFLICT scheiterte), Generated-/Unique-/CHECK-Extra-
// Spalten + WITHOUT-ROWID-id kippten Insert, Vollbreite-gross/
// Tab-Login 401, Dubletten-Limit-20 waehlte Unbestaetigte,
// Drop-nach-Ready ohne Force-Heal bei Register/Verify/Rate.
// Snapshot 137 (KI1, 9101-9110): Login/DB Auto-Heal idempotent:
// fehlende users-Tabelle wird angelegt (Login/Register/Health
// waren auf leerer DB dauerhaft 503), dating_test-ALTER echt in
// der Probe, Login zieht Haupt-Admin nicht mehr bei jedem Login
// als Kandidat (falscher Name+Haupt-Passwort loggte als Haupt-
// Admin ein), Trenner-/Vollbreite-Schreibweisen in DB gefunden,
// Session/Mail-Token/Register mit Extra-NOT-NULL + Alt-id ohne
// PK, Force-Reheal nach DB-Fehler statt Ready-Cache fuer immer.
// Snapshot 137 (KI3, 8921-8930): 50 🤖 TEST-Dating nur
// Haupt-Admin+Modus (sonst 404), eigene Tabellen, nie echtes
// Dating/Test-Bots. Laden haengt nicht: kein Ensure-Probe je
// Lesen (nur bei fehlender Tabelle), 1 Query Liste/Status,
// Doppel-Auth je Request weg, 10s-Timeout ehrlich 503+Retry.
// Seed/Loeschen idempotent, Voice nur echt, Name kanonisch TEST.
// Snapshot 134 (KI5, 8841-8850), Zielversion 2027.01.02-133
// (Version/News/Logo/APK: Integrator): Dating-Match-Insert
// spiegelt Haupt-Admin-Gate (Bann-Flag sperrt Haupt-Admin nie:
// Lesen ging, Senden war 404), 50 TEST-Dating treu wie echt
// (Entscheidung aendern/Undo-nicht-letzte/gestartet = 409,
// Richtung/Liked-Konflikt 400, Filter-Geschlecht female/male/
// diverse + 0 km = ueberall, Seed exakt count + Support-Dedupe,
// Match-Chat neueste 200 + after_id, Voice-Base64 echt).
// Snapshot 134 (KI7, 8861-8870), Zielversion 2027.01.02-133
// (Version/News/Logo/APK: Integrator): Bot-Flag exakt nur
// TestBot1..50+.invalid, Support-Seed-Titel auch 🤖-/Klein-
// Variante reserviert, Bruch-Coins nie spendable (Migration
// rundet auf, Stand sinkt nie, alles bis 0 kein Schutz/
// Refill), Premium-Kategorie/Item kanonisch nur Extras,
// Admin nur MrFlammenfurz superadmin DB, Profilzahlen ohne
// Bots/versteckte Videos. Migration nur Datei, NICHT live.
// Snapshot 133 (KI7, 8761-8770), Zielversion 2027.01.02-133
// (Version/News/Logo/APK: Integrator): Dating-Match-Gate auch
// eigene Sperre/Verifizierung/Alter frisch aus DB, Fake-🤖 nur
// echte Bots (Register/Profil/Ausgabe), Support-Seed-Titel
// strictFlag, Wallet-Dedupe behaelt Max je Waehrung (nie
// senken, alles bis 0, kein Schutz), Geburtsdatum-Uhrzeit
// echt geprueft (18-120), Status Bot-Alter Berlin-Fenster
// 18-120 statt UTC-120-Jahre, Snapshot 133/-129. Schema/
// Migration 8761-8770: Swipe/Undo-Filter/Matches kanonisch,
// Standort nur 0,05-Raster nur Dating + Bots nie, Premium nur
// Extras/Basis frei, Admin-Aliase gedeckelt. Migration nur
// Datei, NICHT ausfuehren/veroeffentlichen.
// Snapshot 130 (KI7, 8461-8470), Zielversion 2027.01.01-128
// (Version/News/Logo/APK: Integrator): Freunde-einladen
// serverseitig wegmachbar (user_ui_preferences, /me/preferences
// + /me/profile-Feld, bleibt weg auf jedem Geraet), Profilzahlen
// distinct/ohne Selbst-/Suspendiert-Doppelzaehlung, Support
// Alt-Spalten geheilt + Idempotency-Key (Retry kein Duplikat),
// Bot-Seed-Meldung genau 1 je Bot (Dubletten weg), Orphan-Bot-
// Meldung bleibt 🤖 erkennbar, Bot-Loeschung raeumt Prefs/
// Idempotenz/Chat-Entwuerfe. 50 Bots echt DB/bestaetigt
// .invalid/Zufallspasswort je Seed nur Haupt-Admin seed/loeschbar,
// Wallet alles bis 0 kein Floor nie negativ/Overflow.
// Snapshot 126 (KI9, 8081-8090), Version 2027.01.01-123:
// Routenmatrix: Version/Status -122/Snapshot 126, Vorlagen/
// Filter-Aliase (filters/effects/effekte/stickers/overlays/
// transitions/uebergang/facefilter/beautyfilter/
// gesichtsfilter/greenscreen/chromakey/wallpaper/beauty/
// skin/makeup) direkt 410 wie Router, Match-Text-Aliase
// dm/kommentar(e)/comment(s)/chatten/texten/schriftlich/
// kurzmitteilung/note/notiz voice_only. Kern Dating/Chat
// (WhatsApp/Match-Voice/Anruf WebRTC-STUN, TURN ehrlich
// false)/Live/Spiele/Profil/Wallet/Geschenke/Support/
// Admin versteckt DB/Modus/News, Bots nie Dating,
// Standort nur grob nur Dating unveraendert geprueft.
// Snapshot 125 (KI6, 7951-7960), Version 2027.01.01-121:
// Dating-Poll-ETag konto-gebunden (user.id) + has_more im
// ETag, If-None-Match '*' gibt nie 304 (wie Chatliste 124),
// schwach/unquotiert/Gross anerkannt; Status-ETag ebenso.
// Dating-429 mit retry_after_seconds. Chatliste kompakt/
// Pagination/Read-Race in chatrooms.js. Bots nie Dating,
// Voice-only, Anruf nur Match (WebRTC/STUN, TURN ehrlich
// false), Standort nur grob nur Dating, Support/Bots nur
// Haupt-Admin seed/loeschbar unveraendert geprueft.
// Snapshot 124 (KI9, 7881-7890), Zielversion 2027.01.01-120:
// Kern nur Dating/Chat/Live/Spiele/Profil/Wallet/Geschenke/
// Support/Admin/News. Seed-Erfolg geht nie verloren: scheitert
// ein Schritt NACH der Passwort-Rotation, stehen die Einmal-
// Passwoerter trotzdem in der 503-Antwort an den Haupt-Admin
// (no-store) statt nur als Hash in der DB. Bot-Loeschung raeumt
// auch Bot-Raeume ohne echte Mitglieder, Chat-Bilder, Video-
// Abhaengige VOR dem Video und *_by-/Audit-Referenzen. Kein
// Mail-Token/Mail an Test-Bot/.invalid zentral in mailTokenLink
// + sendEmail (Defense in Depth). Status Snapshot 124/-120.
// 50 Bots echt DB/bestaetigt .invalid/Zufallspasswort je Seed,
// nie Dating, Wallet alles bis 0 nie negativ, Admin versteckt.
// Snapshot 122 (KI7, 7661-7670), Zielversion 2027.01.01-118
// (Versions-/News-/Logo-/APK-Bump macht der Integrator):
// Bot-Flag Spiel strict, Bot-Standort/Sichtbarkeit/Dating-
// Anzeige ehrlich, Seed Trenner-Imitatoren 409 + Bio/Avatar/
// Links/Media-Reset + Support-Dubletten aktuell, Bot-Loeschung
// Trim/Trenner-Dubletten + volle Orphan-Liste, Bot loescht
// sich nie selbst, Wallet-Race ohne Batch kein Doppelbuchen +
// Float-No-op ehrlich, Support Query-Allowlist/Unicode/kein
// Fake-🤖, Admin-Uebersicht ohne Bots getrennt, Bot nie
// Moderator, Audit-Echo bei Duplicate echt geprueft, Status
// 122/-118. 50 Bots echt DB/bestaetigt .invalid/Zufalls-
// passwort je Seed, nie Dating/Anruf, Wallet alles bis 0.
// Snapshot 121 (KI7, 7561-7570), Zielversion 2027.01.01-117
// (Versions-/News-/Logo-/APK-Bump macht der Integrator):
// Bot 🤖 auch eigenes Profil/Spiel-Chat/-Start, Seed kanonisch
// (Username-Schreibweise/Dubletten 409/Profil-Standort-Reset),
// Rotation loescht auch Mail-Token/Social-Login, kein Mail an
// Bot/.invalid, Wallet-Verifizierung numerisch + Verlauf
// sauber, Premium-Kaufweg ehrlich klassifiziert, Admin-Listen
// mit is_test_bot + Bot-Zaehler, Dating-Voice verschachtelte
// Text-/Standort-Felder + Alt-Signale gefiltert, show_city/
// distance fremd nie, Bot nie Standort-Opt-in, Status 121/
// ready nur mit Hash+Modus aus. 50 Bots echt DB/bestaetigt
// .invalid/Zufallspasswort je Seed, nie Dating, Wallet bis 0.
// Snapshot 120 (KI7, 7461-7470), Zielversion 2027.01.01-116
// (Versions-/News-/Logo-Bump macht der Integrator): Seed-
// Antwort liefert is_test_bot:true (Frontend-Vertrag, sonst
// warf die UI den Erfolg weg und die Einmal-Passwoerter waren
// verloren), Bot-Anzeigename bleibt beim Aendern 🤖, Support-
// Filter kennt Alt-Schreibweisen mit Leerzeichen/Bindestrich
// wie die Zaehler, Support-Listen mit before_id-Cursor (Admin
// erreicht auch Meldungen jenseits der neuesten 200), Bot-
// Loeschen raeumt Voice/Anruf/Dating/Spiel/Chat-Orphans mit,
// kein Mail-Token an Test-Bots/.invalid (Reset/Resend bleibt
// generisch), Seed-Meldung ehrlich nur fuer die geseedeten
// Bots. 50 Bots echt DB/bestaetigt .invalid/Zufallspasswort
// je Seed nur Hash+einmal Antwort, nie Dating/Anruf.
// Snapshot 120 (KI9, 7481-7490), Ziel-Version 2027.01.01-116:
// Dating-Match-Text-Varianten (antwort/reply/nachricht/beitrag/
// kommentieren/schreiben/tippen/sms/txt u. a.) ehrlich voice_only
// statt 404 (Route+Handler); Live/Spiele Text-oder-Voice bleibt,
// Admin versteckt DB/Modus nur eigenes Konto/AUS sperrt, fremder
// DB-Admin max Moderator unveraendert geprueft.
// Snapshot 119 (KI7, 7361-7370), Version 2027.01.01-115:
// Bot-Flag-Schreibweisen ('yes'/'on'/2) in chatrooms wie hier
// (🤖 + nie Dating, SQL-Spiegel), Support-Anzeige erzwingt 🤖
// (display_name), Bot-Meldung beim Re-Seed auf echte Version/
// Kategorie/Plattform gebracht (Status bleibt, kein Reopen),
// Bot-Liste exakt in SQL (kein LIMIT-201-Verdrängen), Seed
// verifiziert Wallet nie negativ, Status zaehlt Bots distinct,
// ETag auch schwach (W/) in Status+WhatsApp, WhatsApp-Read
// zaehlt nur gueltige Voice, Dating-Unread/letzte Voice nur
// Match-Teilnehmer, Gruppen-Race client_room_id = duplicate
// statt 503. 50 Bots echt DB/bestaetigt .invalid/Zufalls-
// passwort je Seed nur Hash+einmal Antwort, nie Dating.
// Snapshot 118 (KI7, 7261-7270), Version 2027.01.01-114:
// Dating-Anruf meldet ehrlich STUN (wie Live/Chat-Frontend,
// oeffentliche STUN-Server, kein Secret) + weiter kein TURN
// (turn_available:false). Bot-Liste erzwingt 🤖, Seed-ID-
// Fallback per DB-Username (Batch-Meta kann fehlen), Support-
// Meldung mit echter App-Version. Premium-Felder ehrlich:
// Extras per Coins/Diamanten im Shop kaufbar, Echtgeld aus
// (premium_real_money_purchase_enabled:false statt pauschal
// premium_purchase_enabled:false). Auto-Status Snapshot 118.
// 50 Bots echt DB/bestaetigt .invalid/Zufallspasswort je Seed
// nur Hash+einmal Antwort, Support je Bot, nur Haupt-Admin
// seed/loeschbar, nie Dating, Chatliste chatrooms.js,
// Wallet alles bis 0 nie negativ, Admin versteckt Modus DB,
// Registrierung ehrlich. Migration 7201-7300 nur Datei.
// Snapshot 117 (KI7, 7161-7170), Version 2027.01.01-113:
// Auto-Status zaehlt nur exakte TestBot1..50 (Name+Mail-
// Nummer gleich, 🤖/18+/user/bestaetigt/nicht gesperrt/
// deaktiviert/suspendiert/Admin, Support-Titel exakt) -
// fremde is_test_bot-Flag-Konten machten ready sonst wahr.
// Seed-Erfolg nur mit exakter Mail je Bot, Passwort-Hash,
// Profil+Wallet-Zeile in DB. Bot-/Support-Admin-Funktionen
// pruefen Haupt-Admin+Modus selbst (Defense in Depth, 404).
// Dating-Gate (app) auch Suspendierung beider Seiten.
// Wallet: sequenzieller Claim wird bei Buchungsfehler
// entfernt (Retry nie Fake-Duplicate). Chatliste s.
// chatrooms.js (Dating-Gate vor Limit, Offset, Mitglieder
// je Raum, Ungelesen = Gate). Wallet alles bis 0, nie
// negativ. Migration 7101-7200 nur Datei, nicht ausfuehren.
// Snapshot 115 (KI7, 6961-6970), Version 2027.01.01-111:
// Audit-P1 aus 114 gefixt: Bot-Passwort NICHT mehr aus der
// Bot-Nummer/Code ableitbar. Jeder Seed erzeugt je Bot ein
// neues Zufallspasswort (crypto.getRandomValues, 24 Byte,
// Praefix nur erkennbar), zeigt es dem Haupt-Admin genau
// einmal in der Seed-Antwort (no-store), speichert nur den
// PBKDF2-Hash und loescht alle Bot-Sessions (Rotation: alte
// Passwoerter/Sessions gelten nie weiter, auch das alte
// deterministische aus <=114). Kein Secret im Code/Env
// noetig; Liste gibt nie ein Passwort heraus. WhatsApp-
// Chatliste wie 114 (chatrooms.js), Dating-Anruf-Signal mit
// media=audio|video, ehrlich kein TURN/STUN vom Server
// (turn_available:false, ice_servers:[]). 50 Bots echt DB/
// bestaetigt .invalid/🤖/Support, nur Haupt-Admin seed/
// loeschbar, nie Dating. Wallet alles bis 0. Migration
// 6901-7000 nur Datei, nicht ausfuehren/veroeffentlichen.
// Snapshot 114 (KI7, 6861-6870), Version 2027.01.01-110:
// WhatsApp-Chatliste Backend in src/chatrooms.js (Gruppen+
// Einzel+Dating-Match, Typ/letzte Voice/Zeit/ungelesen/
// Mitglieder, Gruppe erstellen, Read, ETag-Polling), Text
// ehrlich voice_only, Dating Voice+Anruf-Signalisierung nur
// nach Match (Bots nie), 50 Test-Bots echt DB/bestaetigt
// .invalid/Passwort + 🤖, Support nur Haupt-Admin seed/
// loeschbar, Wallet alles bis 0 nie negativ, Admin-Modus DB
// versteckt, Auto-Live-Polling /api/status + /api/live-
// status leicht mit ETag/304 + HEAD, Registrierung 18-120
// nur Ich-bin-kein-Roboter, Bestaetigungslink direkt
// eingeloggt. Migration 6801-6900 nur Datei, nicht ausfuehren.
// Snapshot 113 (KI7, 6761-6770), Version 2027.01.01-109:
// 50 Test-Bots echt DB/bestaetigt .invalid/Passwort + 🤖-
// Anzeigename (Ausgabe erzwingt 🤖 auch nach Umbenennen),
// Login/alles testen, jeder Bot eine Support-Meldung (Seed
// meldet Erfolg nur mit Meldung + 🤖/18+/Rolle user in DB),
// Seed/Liste/Loeschen nur Haupt-Admin (Modus an, sonst 404),
// Bots nie Dating. NEU 6763: GET /api/status + /api/live-
// status = leichter Auto-Live-Check (Version + nur Bot-
// Counts, keine Nutzerzahl/Namen/Mails, read-only, kein
// Ensure/DDL, max. 2 Queries; DB-Fehler ehrlich 503 mit
// Version). Haupt-Admin nie ausgesperrt, Wallet alles bis 0
// kein Floor, nie negativ. Migration 6701-6800 nur Datei.
// Snapshot 112 (KI7, 6661-6670), Version 2027.01.01-108:
// 50 Test-Bots echt DB/bestaetigt .invalid/Passwort erkennbar/
// Login/Support, nur Haupt-Admin seed/loeschen, nie Dating;
// Support Admin-Liste/Status/Kategorie/Zaehler; Wallet alles
// bis 0 kein Schutz/Floor, Bestand unveraendert, nie negativ,
// Ueberziehung ehrlich 402 balance_unchanged; Admin ueber DB
// versteckt, Modus nur Haupt-Admin, fremder DB-Admin max.
// Moderator, Haupt-Admin nie ausgesperrt/Strike/Ban; Dating-
// Match-Chat (Voice-only) + Anruf-Signalisierung nur bei Match,
// Bots nie, Standort grob nur Swipe, Koordinaten nie in
// Antworten; YouTube-Routen ehrlich entfernt 410 (inkl.
// Vorlagen/Filter), Registrierung ehrlicher Grund+Retry,
// Bestaetigung direkt eingeloggt, nur Ich-bin-kein-Roboter,
// 18-120, Multi-Device; Fehler reason/retryable, ehrlich 503
// statt Interner Fehler. Migration 6601-6700 nur Datei.
// Snapshot 111 (KI7, 6561-6570): JEDE Fehlerantwort ehrlich mit
// reason (= echter Grund/Code) + retryable (429/503=true, sonst
// false; explizite Werte wie email_not_configured=false gewinnen)
// statt nur code/error - Login ohne Checkbox, fehlende/fremde
// Felder, Support-/Wallet-/Bot-Fehler hatten das nicht. Support-
// Create meldet Erfolg auch, wenn nur das Zuruecklesen scheitert
// (Meldung steht schon, kein Duplikat-Retry), Support-/Bot-
// Loeschen meldet nur wirklich geloeschte IDs (Race ehrlich).
// 50 Bots DB/bestaetigt .invalid/Passwort erkennbar/Login/
// Support, nie Dating, Wallet alles bis 0, Admin nur
// MrFlammenfurz versteckt Modus DB, nie ausgesperrt.
// Snapshot 109 (KI7, 6361-6370): Registrierungs-Erfolg ehrlich
// mit Spam-Ordner-Hinweis, Bots nie Dating (Seed loescht Alt-
// Dating-Profil, eigenes Profil meldet nie dating_visible),
// alle 503 ehrlich retryable/retry_after (Topup/Premium ehrlich
// retryable:false), Health-503 ebenso. Wallet bis 0, Admin nur
// MrFlammenfurz Modus DB, 50 Bots, Support, 1 Schema-Probe.
// Snapshot 108 (KI7, 6261-6270): 50 Test-Bots echt DB/bestaetigt
// .invalid, Login+alle Kern-Endpunkte, Support-Loeschen nur
// Haupt-Admin, Registrierung echter Grund+Retry (Stadt max. 80
// wie Schema-CHECK, sonst falscher DB-Retry-Grund), Firewall
// stark (Angriffsmuster auch Haupt-Admin-Session 403 statt
// 503 durch verbrauchten Body), Haupt-Admin richtiges Passwort
// nie ausgesperrt (auch Scanner-UA), Wallet alles bis 0.
// Snapshot 107 (KI7, 6161-6170): Registrierung meldet den
// ECHTEN Grund (reason: Stadt/Mail-Anbieter-Auth/Ablehnung/
// voruebergehend/DB) + retryable/retry_after_seconds/
// account_created statt pauschal 'Server nicht erreichbar';
// Mail-Retry nur transient, Rollback-Fehlschlag ehrlich
// register_uncertain. Login-DB-Fehler ehrlich 503 statt 401/500.
// Bot-Seed uebernimmt nie ein Nicht-Bot-Konto, setzt Sperre
// zurueck und verifiziert 50 Bots aus der DB zurueck. Support-
// Loeschen/-Schreiben DB-Fehler ehrlich retryable. Wallet-
// Buchung auch ohne DB.batch (sequenziell, nie negativ, bis 0).
// Firewall: Block/Crash sperrt Haupt-Admin mit korrektem
// Passwort bzw. gueltiger Haupt-Admin-Session nie aus.
// Snapshot 106 (KI7, 6061-6070): Support-Meldungen loeschbar
// (einzeln+Bulk) NUR Haupt-Admin mit Modus an, sonst versteckt
// 404 - auch eigene Meldungen kann kein normaler Nutzer loeschen.
// Registrierung 'Server nicht erreichbar': Frontend zeigt das bei
// jedem HTTP>=500, Register gab aber 503 fuer Stadt/Mail/DB. Jetzt
// Stadt-Fallback cf.region/country (weiter nur server-erkannt),
// Mail-Versand 1 Retry bei transientem Fehler, DB-Fehler ehrlich
// 503 retryable+account_created:false statt 500. 50 Test-Bots
// echt DB/bestaetigt .invalid/Login, Wallet alles bis 0, Admin
// nur MrFlammenfurz Modus DB, Firewall Haupt-Admin nie ausgesperrt.
// Snapshot 105 (KI7, 5961-5970): 'Interner Fehler' Live/Freunde/
// Profil Backend-Ursache: ensure* feuerte je kaltem Request
// dutzende Queries+Heal-Writes (WeakMap-Cache trifft Produktion
// nicht sicher) -> D1-/Subrequest-Limit. Jetzt 1 Schema-Probe,
// gesund 0 Writes, Heilung nur Fehlendes als Batch (app+
// firewall). Parser liefert Typ (numerische NOT-NULL-Spalten
// 0 statt ''), ''-Escapes. 50 Test-Bots loeschbar+Liste (nur
// Haupt-Admin), Wallet bis 0 kein Floor, Admin nur
// MrFlammenfurz Modus DB, Firewall Haupt-Admin nie ausgesperrt.
// Snapshot 101 (KI7, 5561-5570): Haupt-Admin richtiges Passwort
// nie ausgesperrt (Verifizierung/Alter/Session/Rate), Wallet-
// Kleinstbetraege alles tauschen bis 0, Profil/Wallet Alt-Schema
// (NOT-NULL-Spalten, rate_limits ohne bucket) selbst heilen,
// Handler awaiten (DB-Fehler = ehrlich 503 statt Interner Fehler).
// Snapshot 100 (KI7, 5461-5470): Login-Schreibweisen auch bei
// Mehrfachfeldern/E-Mail-Leerzeichen/NBSP in der DB, Haupt-Admin
// per E-Mail nie Firewall-/Rate-ausgesperrt, Wallet-Bruchteile
// (Diamanten REAL) all_in exakt bis 0, Tausch-Kurs exakt per
// BigInt, Duplicate-Retry ohne Rate-Limit, Premium-Synonyme.
// Snapshot 98 (KI7, 5261-5270): eigene Firewall (src/firewall.js)
// vor allen Routen, Haupt-Admin richtiges Passwort nie rate-
// ausgesperrt (Fehlversuche verzoegert), Health weist Firewall-
// Tabellen ehrlich aus. Admin nur MrFlammenfurz.
// Snapshot 99 (KI7 Wallet, User ausdruecklich): Floor/Mindest-
// guthaben/Gesamtwert-Erhalt komplett entfernt. ALLE Coins und
// Diamanten benutzbar: Tausch/Ausgaben/Admin-Abzug bis auf 0,
// nie negativ, atomar/idempotent, all_in = voller Stand, Haupt-
// Admin weiter fair ohne Spread. Kein MAX-Heilen/Auffuellen mehr,
// bestehender Stand bleibt exakt wie er ist (nur Schutz faellt weg).
// Snapshot 99 (KI7 Profil): GET /me/profile + /me/stats auch hier
// selbstheilend (fehlende Tabellen/Spalten), keine pauschalen 503.
// Snapshot 97 (KI7, 5161-5170): Login jede Schreibweise auch in
// der DB (Vollbreite/Zero-Width/Trenner), Flags '+2'/'2e0' und
// Rang '02'/'+2'/'.admin.' nie auf 0 loeschen, Zeitstempel
// '0.00'/'-1' nie verifiziert, Premium-Plural/Synonyme ehrlich
// 503, Health heilt Kern-Tabellen statt falschem DB-Fehler,
// Wallet-Textbruch nie absenken (CAST REAL), DB-Fehler ehrlich
// 503 statt 500. Admin nur MrFlammenfurz. (Floor Snapshot 99 entfernt.)
// Snapshot 96 (KI7, 5061-5070): Login/Register jede Schreibweise
// (NFKC/Vollbreite/Zero-Width/E-Mail-Punkt), DB-Flags/Rang/Modus
// active/wahr/t/haupt-admin/'2.0', Negativ-Zeitstempel nie
// verifiziert, Geburtsdatum DE/ISO-Varianten kanonisch 18-120,
// Premium-Synonyme ehrlich 503, Wallet-Alt-Tabellen heilen +
// ehrlich 503 statt 500, Admin-Rang-Synonyme, Koordinaten/
// Standort im Router breiter, Ablauf Unix/DE-Datum echt parsen.
// Snapshot 95 (KI7, 4961-4970): Login findet Alt-Dubletten per
// Passwort statt exakter Schreibweise, leere Login-Felder blockieren
// nicht, korrupte Ablaufdaten gelten nie als gueltig, DB-Flags/
// Modus/Rang in weiteren Schreibweisen, Premium-Synonyme ehrlich 503.
// Snapshot 93 (KI7, 4761-4770): Admin-Bereich auch vor CSRF/Auth
// versteckt (404 statt 401/403-Oracle), Modus/Flags/Rang aus der DB
// fail-closed normalisiert, Wallet-Overflow ehrlich statt 500 nach
// Buchung, Audit nach Commit best-effort mit audit_logged-Echo,
// Premium/Topup immer ehrlich 503, Feld-Allowlists auch Auth/Report.
// Snapshot 92 (KI7, 4661-4670): DB-Textvarianten (Rang/Flags/
// Modus/Zeitstempel '0'/'false'/'off') ehrlich normalisieren,
// Feld-Allowlists statt still ignorierter Angaben, Wallet-
// Ueberschuss ausweisbar, Koordinaten-Scrubber (Router) breiter.
// Snapshot 91 (KI7, 4568-4570): Alt-Text-Flags ('0'/'false')
// machen Stadt/Distanz/Verifiziert/Bann nie wahr (strictFlag),
// Admin-Modus wird aus der DB zurueckgelesen statt Fake-Echo,
// Spiele-Text lehnt Audio/Bild ehrlich ab (Voice eigene Route,
// Text+Voice-Wahl in Spielen bleibt), Health meldet Voice-only.
// Snapshot 50 (KI7): Spielraeume ohne Live (Warteraum/Code/Chat/
// Zuschauer/KI-Fueller klar als KI markiert, Staerke Standard
// "normal" = normales Spielerniveau, keine ueberstarke KI).
import { moderate, classifyText } from './moderation.js';
// Snapshot 98 (KI7, 5261-5270): eigene Firewall vor allen Routen
// (src/firewall.js). Router (KI8) bindet sie zentral ein; app.js
// ruft sie selbst auf, falls ein Pfad direkt hier landet - der
// Guard erkennt denselben Request wieder und zaehlt nie doppelt.
import { firewallGuard, ensureFirewallTables, firewallStatus } from './firewall.js';
// Snapshot 51 (KI4): Spiel-Engine an Spiele-Raeume ohne Stream
// angebunden - gleiche Engine wie im Live (legacy.js). Aktiv nur
// Mensch aergere dich nicht + Vier gewinnt (Snapshot 56, KI4).
import { GAMES as ENGINE_GAMES, BOT_NAMES, gamePlayer, gameInit, gamePlay, gameView, runBots, parseState } from './game-engine.js';

// Snapshot 99: kein Floor mehr. Exporte bleiben nur als 0-Compat
// fuer Alt-Importeure - sie schuetzen/heilen nichts mehr.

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
  const inner = body.slice(start + 1, end);
  for (let i = 0; i < inner.length; i++) {
    const ch = inner[i];
    // 105: '' / "" / `` sind Escapes, kein String-Ende - sonst
    // zerlegte ein DEFAULT 'a,''b' die Spaltenliste falsch.
    if (q) { cur += ch;
      if (ch === q) { if (inner[i + 1] === q) { cur += inner[++i]; } else q = null; }
      continue; }
    if (ch === "'" || ch === '"' || ch === '`') { q = ch; cur += ch; continue; }
    if (ch === '[') { q = ']'; cur += ch; continue; }
    if (ch === '(') d++; else if (ch === ')') d--;
    if (ch === ',' && d === 0) { parts.push(cur); cur = ''; } else cur += ch;
  }
  if (cur.trim()) parts.push(cur);
  const out = [];
  for (const part of parts) {
    const m = part.trim().match(/^(?:"((?:[^"]|"")*)"|`((?:[^`]|``)*)`|\[([^\]]+)\]|([A-Za-z_][A-Za-z0-9_]*))/);
    if (!m) continue;
    const name = (m[1] || m[2] || m[3] || m[4] || '')
      .replace(/""/g, '"').replace(/``/g, '`').toLowerCase();
    if (!name || ['constraint','primary','foreign','unique','check','key'].includes(name)) continue;
    const restRaw = part.trim().slice(m[0].length);
    // 105: String-Literale raus, bevor NOT NULL/DEFAULT/PK gesucht
    // wird (DEFAULT 'NOT NULL' ist kein Constraint); Typ echt
    // liefern - extraNotNullCols bekam vorher nie einen Typ und
    // fuellte numerische NOT-NULL-Spalten mit '' statt 0.
    const rest = restRaw.replace(/'(?:[^']|'')*'/g, "''");
    const typeM = rest.trim().match(/^([A-Za-z]+(?:\s+[A-Za-z]+)?(?:\s*\(\s*\d+(?:\s*,\s*\d+)?\s*\))?)/);
    // 138/9204: Generated-Spalte darf nie INSERT-Ziel sein;
    // CHECK(x IN ('a',..))/CHECK(x='a') liefert den Fill-Wert,
    // sonst scheiterte Register/Login an Extra-NOT-NULL.
    const checkIn138 = new RegExp('\\bCHECK\\s*\\(\\s*"?'+name+'"?\\s+IN\\s*\\(([^)]*)\\)','i').exec(restRaw)
      || new RegExp('\\bCHECK\\s*\\(\\s*"?'+name+'"?\\s*=\\s*('+"'(?:[^']|'')*'"+'|-?\\d+(?:\\.\\d+)?)','i').exec(restRaw);
    const checkVals138 = checkIn138 ? [...checkIn138[1].matchAll(/'((?:[^']|'')*)'|-?\d+(?:\.\d+)?/g)]
      .map((x) => x[1] !== undefined ? x[1].replace(/''/g, "'") : Number(x[0])) : null;
    out.push({ name,
      type: typeM && !/^(not|default|primary|unique|check|references|collate|generated|constraint)$/i.test(typeM[1].trim())
        ? typeM[1].trim().toUpperCase() : '',
      notnull: /\bNOT\s+NULL\b/i.test(rest) ? 1 : 0,
      dflt_value: /\bDEFAULT\b/i.test(rest) ? 'x' : null,
      generated: /\bGENERATED\s+ALWAYS\b/i.test(rest) ? 1 : 0,
      checkVals: checkVals138 && checkVals138.length ? checkVals138 : null,
      // 143/9701: Inline-UNIQUE erkennen (Extra-Spalte mit
      // DEFAULT '' + UNIQUE liess jeden Register/Login an
      // ''-Dublette scheitern, ehrlich falsch als 409).
      unique: /\bUNIQUE\b/i.test(rest) ? 1 : 0,
      pk: /\bPRIMARY\s+KEY\b/i.test(rest) ? 1 : 0 });
  }
  return out;
}
async function tableInfo104(env, table) {
  if (!/^[A-Za-z_][A-Za-z0-9_]*$/.test(table)) return { results: [] };
  const row = await env.DB.prepare(
    "SELECT sql FROM sqlite_master WHERE type='table' AND name=?").bind(table).first();
  const results = row ? tableInfo104FromSql(row.sql) : [];
  // 143/9701: Unique-Index-Spalten (einspaltig) markieren -
  // Extra-Spalte DEFAULT ''/0 + UNIQUE-Index war fuer
  // extraNotNullCols unsichtbar (Default vorhanden), der
  // zweite Insert kollidierte auf dem Default-Wert.
  try {
    const idx = (await env.DB.prepare(
      "SELECT sql FROM sqlite_master WHERE type='index' AND tbl_name=?")
      .bind(table).all()).results || [];
    for (const r of idx) {
      const info = indexInfo138(r.sql);
      if (info.unique && info.cols.length === 1 && !info.where) {
        const c = results.find((x) => x.name === info.cols[0]);
        if (c) c.unique = 1;
      }
    }
  } catch { /* Index-Probe darf nie kippen */ }
  return { results,
    withoutRowid: !!row && /\bWITHOUT\s+ROWID\b/i.test(String(row.sql || '')) }; // 138/9204
}

// Snapshot 105 (KI7 5961): 'Interner Fehler' Live/Freunde/Profil,
// Backend-Ursache: jede ensure*-Funktion feuerte bei kaltem
// Request dutzende Einzel-Queries + unbedingte Heal-Writes
// (CREATE/ALTER/DELETE-Dedupe je Aufruf). Der WeakMap-Cache je
// env.DB-Objekt trifft in Produktion nicht sicher (Binding-
// Objekt je Request), Tests mit gleichem env sahen das nie.
// Zusammen mit Router/Legacy/Chatrooms sprengte das D1-/
// Subrequest-Limits und schrieb bei jedem Lesen. Jetzt: EINE
// Schema-Probe (alle Tabellen+Indizes in einem Statement),
// gesund = 0 Writes, Heilung nur fuer echt Fehlendes als
// 1 Batch. Gleiches Muster in firewall.js.
// 138/9203: Index-Name allein ist keine Heilung - ein Junk-Index
// (nicht unique/falsche Spalten) mit Heilungs-Namen liess
// rate_limits-ON-CONFLICT dauerhaft scheitern (Login/Register
// 503). Unique+Spalten(+Partial-WHERE) echt pruefen.
function indexInfo138(sql) {
  const m = /^\s*CREATE\s+(UNIQUE\s+)?INDEX\s+(?:IF\s+NOT\s+EXISTS\s+)?(?:"[^"]+"|`[^`]+`|\[[^\]]+\]|[A-Za-z_][A-Za-z0-9_]*)\s+ON\s+(?:"([^"]+)"|`([^`]+)`|\[([^\]]+)\]|([A-Za-z_][A-Za-z0-9_]*))\s*\(([^)]*)\)\s*(WHERE\s+[\s\S]+)?$/i
    .exec(String(sql || ''));
  if (!m) return { unique: false, table: '', cols: [], where: '' };
  return { unique: !!m[1], table: (m[2] || m[3] || m[4] || m[5] || '').toLowerCase(),
    cols: m[6].split(',').map((c) => c.trim().replace(/["`\[\]]/g, '')
      .replace(/\s+(ASC|DESC)$/i, '').toLowerCase()),
    where: (m[7] || '').replace(/\s+/g, ' ').trim().toLowerCase() };
}
const goodIndex138 = (probe, name, table, cols) => {
  const i = probe.indexInfo?.get(name);
  return !!i && i.unique && i.table === table
    && i.cols.length === cols.length && i.cols.every((c, k) => c === cols[k]);
};
// Heilungs-Index sicherstellen: guter Index (Original- oder
// _138-Name) = nichts tun; Junk-Index/View gleichen Namens
// droppen (keine Daten), Tabelle gleichen Namens nie droppen
// (dann _138-Name). Gibt DDL-Entries fuer Dedupe+Create zurueck.
function healIndex138(probe, name, table, cols, dedupeSqls) {
  if (goodIndex138(probe, name, table, cols)
      || goodIndex138(probe, name + '_138', table, cols)) return [];
  const ddl = [];
  let use = name;
  if (probe.tables.has(name)) use = name + '_138';
  else if (probe.views?.has(name)) ddl.push({ sql: `DROP VIEW IF EXISTS ${name}` });
  else if (probe.indexes.has(name)) ddl.push({ sql: `DROP INDEX IF EXISTS ${name}` });
  if (use !== name && probe.views?.has(use)) ddl.push({ sql: `DROP VIEW IF EXISTS ${use}` });
  else if (use !== name && probe.indexes.has(use)
      && !goodIndex138(probe, use, table, cols))
    ddl.push({ sql: `DROP INDEX IF EXISTS ${use}` });
  for (const sql of dedupeSqls) ddl.push({ optional: true, sql });
  ddl.push({ optional: true,
    sql: `CREATE UNIQUE INDEX IF NOT EXISTS ${use} ON ${table}(${cols.join(',')})` });
  return ddl;
}
async function schemaProbe105(env, names) {
  const clean = [...new Set(names.filter((n) => /^[A-Za-z_][A-Za-z0-9_]*$/.test(n)))];
  const tables = new Map(), indexes = new Set(), views = new Set(), indexInfo = new Map();
  if (!clean.length) return { tables, indexes, views, indexInfo };
  const rows = (await env.DB.prepare(
    `SELECT type,name,sql FROM sqlite_master WHERE name IN (${clean.map(() => '?').join(',')})`)
    .bind(...clean).all()).results || [];
  for (const r of rows) {
    if (r.type === 'table') tables.set(String(r.name).toLowerCase(), tableInfo104FromSql(r.sql));
    else if (r.type === 'view') views.add(String(r.name).toLowerCase()); // 138/9202
    else if (r.type === 'index') { const n = String(r.name).toLowerCase();
      indexes.add(n); indexInfo.set(n, indexInfo138(r.sql)); }
  }
  return { tables, indexes, views, indexInfo };
}
const colNames105 = (probe, table) =>
  new Set((probe.tables.get(table) || []).map((c) => c.name));
// DDL als 1 Batch (1 Subrequest); optional=true (Dedupe/Index)
// darf scheitern wie bisher healUniqueIndex, CREATE/ALTER nicht.
async function runDdl105(env, entries) {
  const list = entries.filter(Boolean);
  if (!list.length) return;
  if (typeof env.DB.batch === 'function') {
    try { await env.DB.batch(list.map((e) => env.DB.prepare(e.sql))); return; }
    catch { /* unten sequenziell, optionale Fehler schlucken */ }
  }
  let firstErr = null;
  for (const e of list) {
    try { await env.DB.prepare(e.sql).run(); }
    catch (err) { if (/duplicate column|already exists/i.test(String(err&&err.message||''))) continue; // 137/9110 idempotent
      if (!e.optional && !firstErr) firstErr = err; }
  }
  if (firstErr) throw firstErr;
}
// Fehlende Spalten einer existierenden Tabelle als ALTER-Eintraege.
function alterMissing105(probe, table, cols) {
  if (!probe.tables.has(table)) return [];
  const have = colNames105(probe, table);
  return cols.filter(([n]) => !have.has(n))
    .map(([n, d]) => ({ sql: `ALTER TABLE ${table} ADD COLUMN ${n} ${d}` }));
}

export const WALLET_FLOOR = { coins: 0, diamonds: 0 };
export const WALLET_FLOOR_TOTAL_UNITS = 0;
const APP_VERSION_113 = '2027.01.02-151'; // 149/KI6 10351-10360 // 145/KI1 9901 // 143/KI10 Health+Status (Name historisch)
// 118/7264: STUN wie Live (legacy.js)/Chat-Frontend - oeffentlich,
// kein Secret noetig. TURN gibt es weiter nicht (ehrlich false),
// symmetrisches NAT kann den direkten Anruf weiter scheitern lassen.
const DATING_ICE_SERVERS_118 = [{ urls: ['stun:stun.cloudflare.com:3478',
  'stun:stun.l.google.com:19302'] }];
const datingWebrtc118 = () => ({ signaling_only: true,
  turn_available: false, stun_available: true,
  ice_servers: DATING_ICE_SERVERS_118,
  note: 'STUN ist da, aber kein TURN-Server: Anruf geht als direkte Verbindung und kann in manchen Netzen (symmetrisches NAT/Firewall) scheitern.' });
const ROLES = { user: 0, moderator: 1, admin: 2, superadmin: 3 };
// Haupt-Admin-Identitaet einheitlich in beiden Backends (Snapshot 24):
// is_main_admin=1 ODER (MrFlammenfurz UND Admin-Flag/Rang in der DB).
// Der Name allein vergibt nichts; aber keine der beiden Schreibweisen
// darf am Floor/Schutz vorbeifuehren, nur weil das andere Flag fehlt.
const MAIN_ADMIN_USERNAME = 'mrflammenfurz';
// Snapshot 90 (KI7, 4461): DB-Flags wie in chatrooms.js lesen -
// Alt-Text '1'/'true' zaehlt als gesetzt, alles andere nicht
// (kein !!-Coercion: '0'/'false' darf nie Admin machen).
const flagText = (v) => (typeof v === 'string' ? v.trim().toLowerCase() : null);
// 92/4661: ' 1 '/'TRUE' ist gesetzt, '0'/'false' nie (kein !!).
// 93/4761: Alt-DB-Schreibweisen 'yes'/'ja'/'on'/'an'/'1.0' und
// positive Zahlen zaehlen ebenso als gesetzt - sonst verlor
// MrFlammenfurz Schutz/Floor (is_admin='yes') bzw. ein Bann
// (is_banned='on') wirkte nicht. '0'/'false'/'off' bleibt nie wahr.
const strictFlag = (v) => v === true
  || (typeof v === 'number' && Number.isFinite(v) && v > 0)
  // 95/4964: '01'/'+1'/'2.0'/'enabled'/'aktiv'/'y' sind gesetzt wie
  // in adminModeOn; '0'/'false'/'off'/'disabled' bleibt nie wahr.
  || (/^[+]?\d+(\.\d+)?([eE][+-]?\d+)?$/.test(flagText(v) || '') && Number(flagText(v)) > 0)
  || ['true', 'yes', 'ja', 'on', 'an', 'enabled', 'aktiv', 'y', 'active', 'wahr', 't'].includes(flagText(v)); // 96/5063
// 92/4661: Rang aus der DB auch als ' Admin '/'SUPERADMIN' lesen,
// sonst verlor MrFlammenfurz Schutz/Floor an einer Schreibweise.
// 93/4762: 'super-admin'/'super_admin'/'administrator'/'mod' und
// Zahlen-Raenge (1/2/3) ebenso; fremde Admin-Raenge deckelt
// roleOf() weiter auf Moderator, vergeben wird Admin nie.
const ROLE_ALIASES = { mod: 'moderator', administrator: 'admin',
  super_admin: 'superadmin', 'super-admin': 'superadmin',
  'super admin': 'superadmin', hauptadmin: 'superadmin',
  'haupt-admin': 'superadmin', haupt_admin: 'superadmin',
  mainadmin: 'superadmin', main_admin: 'superadmin', 'main-admin': 'superadmin' }; // 96/5063
const roleNorm = (u) => {
  const raw = u?.role;
  if (typeof raw === 'number' && Number.isInteger(raw))
    return ['user', 'moderator', 'admin', 'superadmin'][raw] || null;
  const r = (flagText(raw) || '').replace(/^[._-]+|[._-]+$/g, ''); // 95/4964+96: '.admin'/'admin.'
  if (!r) return null;
  if (r in ROLES) return r;
  if (ROLE_ALIASES[r]) return ROLE_ALIASES[r];
  return /^[+]?\d+(\.0+)?$/.test(r) && Number(r) <= 3
    ? ['user', 'moderator', 'admin', 'superadmin'][Number(r)] : null; // 96/5063 '2.0'/'+2'
};
function isMainAdmin(u) {
  // Snapshot 72 (KI7): Admin nur MrFlammenfurz - Flag an fremdem Namen
  // gibt weder Admin noch Haupt-Admin-Schutz.
  if (!u || typeof u.username !== 'string') return false;
  // 95/4964: jede Schreibweise (Vollbreite/Zero-Width/Leerzeichen),
  // aber keine Lookalikes - NFKC faltet nur echte Zeichenformen.
  /* 108/6257: Admin nur exakt MrFlammenfurz (Gross-/Klein,
     Vollbreite, Zero-Width, Rand-Leerzeichen egal) + DB-Flag/
     Rang. Trenner-Variante (mr_flammenfurz/mr.flammenfurz) ist
     ein anderes Konto und bekommt nie Admin - wie Profil/
     chatrooms/legacy, sonst Panel versteckt aber API offen. */
  return u.username.normalize('NFKC').replace(/[\u00ad\u061c\u180e\u200b-\u200f\u202a-\u202e\u2060\u2066-\u2069\ufeff]/g, '')
      .trim().toLowerCase() === MAIN_ADMIN_USERNAME
    && (strictFlag(u.is_main_admin) || strictFlag(u.is_admin)
      || ROLES[roleNorm(u)] >= ROLES.admin);
}
// 153/12204: Schutz != Rechte wie moderation/legacy - der Name
// allein schuetzt vor Sperre/Loeschung (nie Ban), Admin-Rechte
// gibt er nie (isMainAdmin oben bleibt Flag/Rolle-pflichtig).
const isMainAdminName = (u) => !!u && typeof u.username === 'string'
  && u.username.normalize('NFKC').replace(/[\u00ad\u061c\u180e\u200b-\u200f\u202a-\u202e\u2060\u2066-\u2069\ufeff]/g, '')
      .trim().toLowerCase() === MAIN_ADMIN_USERNAME;
// 92/4662: Alt-Text-Zeitstempel '0'/'false'/'null'/'' sind KEIN
// Zeitpunkt (vorher galt email_verified_at='0' als bestaetigt und
// suspended_until='false' lexikografisch als Sperre fuer immer).
const presentTs = (v) => {
  // 97/5163: '0.00'/'00'/'+0'/'-1' und negative Zahlen sind KEIN
  // Zeitpunkt (vorher galt email_verified_at='0.00' als bestaetigt
  // und deactivated_at='-1' als deaktiviert). Positive Alt-Zahl
  // (Unix/Flag '1') bleibt ein Zeitpunkt.
  if (typeof v === 'number') return Number.isFinite(v) && v > 0;
  if (typeof v === 'boolean') return v;
  if (typeof v !== 'string') return !!v;
  const t = v.trim().toLowerCase();
  if (['', 'false', 'null', 'no', 'nein', 'off', 'aus',
      'disabled', 'never', '-', 'none', 'unverified'].includes(t)) return false;
  if (/^[+-]?(\d+(\.\d*)?|\.\d+)([eE][+-]?\d+)?$/.test(t)) return Number(t) > 0;
  return true;
};
// 97/5163: SQL-Spiegel von presentTs (keine kopierten Listen mehr,
// die '0.00'/'-1' vergessen). ISO-Datum enthaelt T/Z/':' und ist
// damit nie "numerisch"; '2026-01-01' castet auf 2026 > 0.
const TS_ABSENT_SQL = (col) => {
  const t = `lower(trim(CAST(COALESCE(${col},'') AS TEXT)))`;
  return `(${col} IS NULL OR ${t} IN ('','false','null','no','nein','off','aus','disabled','never','-','none','unverified')
    OR (${t} NOT GLOB '*[^0-9.+eE-]*' AND ${t} GLOB '*[0-9]*' AND CAST(${col} AS REAL) <= 0))`;
};
const VERIFIED_SQL = (col) => `(NOT ${TS_ABSENT_SQL(col)})`;
// 96/5070: Ablauf/Sperre auch Unix-Sekunden/-Millisekunden und
// DE-Datum (01.01.2028) echt parsen - vorher galt Unix-Sperre als
// keine Sperre und Unix-Session wurde als korrupt geloescht.
function parseTsMs(v) {
  if (typeof v === 'number') return Number.isFinite(v) && v > 0
    ? (v < 1e11 ? v * 1000 : v) : NaN;
  const raw = String(v ?? '').trim();
  if (!raw) return NaN;
  if (/^[+]?\d{9,13}(\.\d+)?$/.test(raw)) { const n = Number(raw); return n < 1e11 ? n * 1000 : n; } // 97/5170
  const de = /^(\d{1,2})\.(\d{1,2})\.(\d{4})(?:[T ](\d{1,2}):(\d{2})(?::(\d{2}))?)?$/.exec(raw);
  if (de) {
    if (+de[2] < 1 || +de[2] > 12 || +de[1] < 1 || +de[1] > 31
        || +(de[4] || 0) > 23 || +(de[5] || 0) > 59 || +(de[6] || 0) > 59) return NaN; // 97/5170 Sek. 99 rollte sonst gueltig
    const ms = Date.UTC(+de[3], +de[2] - 1, +de[1], +(de[4] || 0), +(de[5] || 0), +(de[6] || 0));
    const p = new Date(ms); // 31.02. rollt sonst auf Maerz = korrupt gueltig
    return p.getUTCDate() === +de[1] && p.getUTCMonth() === +de[2] - 1
      && p.getUTCHours() === +(de[4] || 0) ? ms : NaN;
  }
  const isoDate = /^(\d{4})-(\d{2})-(\d{2})/.exec(raw);
  if (isoDate) {
    const p = new Date(Date.UTC(+isoDate[1], +isoDate[2] - 1, +isoDate[3]));
    if (p.getUTCDate() !== +isoDate[3] || p.getUTCMonth() !== +isoDate[2] - 1) return NaN;
  }
  const iso = raw.replace(' ', 'T');
  return Date.parse(/(Z|[+-]\d{2}:?\d{2})$/.test(iso) ? iso : iso + 'Z');
}
const verifiedAt = (u) => presentTs(u?.email_verified_at);
function activeSuspensionUntil(u) {
  if (!presentTs(u?.suspended_until)) return null;
  const ms = parseTsMs(u.suspended_until); // 96/5070
  return Number.isFinite(ms) && ms > Date.now() ? new Date(ms).toISOString() : null;
}
/* Snapshot 88: Admin-Modus-Schalter nur MrFlammenfurz. Standard AN
   (fehlend/NULL = an, Altbestand). AUS sperrt Admin-Bereich und
   Admin-Aktionen, aber NIE den Schutz des Haupt-Admins und nie
   den Schalter selbst. Wallet hat keinen Floor (Snapshot 99).
   Snapshot 90 (KI7, 4461): Alt-Text '0'/'false' ist AUS wie in
   chatrooms.js - vorher blieb der Modus in app.js faelschlich AN. */
function adminModeOn(u) {
  if (!u) return true;
  const v = u.admin_mode;
  // Fehlend/NULL/leer = AN (Altbestand, Spalte legt Router an).
  if (v == null || v === '') return true;
  if (typeof v === 'number') return v > 0; // 93/4761: -1 ist AUS
  if (typeof v === 'boolean') return v;
  const t = flagText(v);
  if (t === '') return true;
  if (/^[+-]?(\d+(\.\d*)?|\.\d+)([eE][+-]?\d+)?$/.test(t)) return Number(t) > 0; // 97/5162 '+2'/'2e0' AN wie strictFlag
  if (['1', '1.0', 'true', 'on', 'an', 'yes', 'ja', 'enabled', 'aktiv', 'y', 'active', 'wahr', 't'].includes(t)) return true; // 95/4965+96/5063
  // 92/4661 + 93/4761: 'off'/'aus'/'disabled'/'hidden'/'versteckt'
  // ist AUS. Unbekannter Text ist fail-closed AUS (Admin versteckt),
  // der Schalter selbst bleibt erreichbar und schreibt sauber 1/0.
  return false;
}
function roleOf(u) {
  if (isMainAdmin(u)) return 'superadmin';
  // Snapshot 89/90 (KI7, 4462): Alles ueber die Datenbank
  // (role/is_admin/admin_mode), kein LocalStorage. Admin ist NUR
  // Haupt-Admin MrFlammenfurz - ein fremdes DB-'admin'/'superadmin'
  // oder is_admin/is_main_admin-Flag wird wie in chatrooms.js und
  // schema.sql auf hoechstens Moderator gedeckelt, nie Admin.
  if (u && (ROLES[roleNorm(u)] >= ROLES.moderator
      || strictFlag(u.is_admin) || strictFlag(u.is_main_admin))) return 'moderator';
  return 'user';
}
const SESSION_DAYS = 30;
const TOKEN_HOURS = 24;
const PBKDF2_ITER = 120000;
// Snapshot 48: Dummy-Hash, damit Login bei unbekanntem Konto dieselbe
// PBKDF2-Zeit kostet wie bei falschem Passwort (keine Timing-Enumeration).
const DUMMY_PASSWORD_HASH = `pbkdf2$${PBKDF2_ITER}$AAAAAAAAAAAAAAAAAAAAAA$AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA`;
const isStr = (v) => typeof v === 'string';
// Snapshot 51 (KI9): einheitliche Moderations-Antwort mit ehrlicher
// Verwarnungs-/Strike-Zahl statt pauschal 'blocked' (Spielraeume,
// Profil). Haupt-Admin: Inhalt blockiert, nie Verwarnung/Sperre.
function moderationFail(mod) {
  const cat = mod.cls?.category === 'extremismus' ? 'rechtsextreme Inhalte'
    : mod.cls?.category === 'csam' ? 'schwer verbotene Inhalte' : 'pornografische Inhalte';
  if (mod.main_admin) return fail(403, 'blocked', `🚫 Blockiert: ${cat} sind in Flivanto verboten. (Haupt-Admin: keine Verwarnung, keine Sperre.)`);
  if (mod.permanent) return fail(403, 'permanent_ban', `🚫 Konto dauerhaft gesperrt: ${cat} sind in Flivanto verboten. Einspruch ist in der App möglich.`);
  if (mod.strike) return fail(403, 'strike', `🚫 Strike ${mod.strike}: Konto gesperrt${mod.days ? ` für ${mod.days} Tag${mod.days > 1 ? 'e' : ''}` : ' dauerhaft'}${mod.until ? ` (bis ${new Date(mod.until).toLocaleString('de-DE')})` : ''} – 3 Verwarnungen wegen ${cat}. Einspruch ist in der App möglich.`);
  if (mod.warned) return fail(403, 'warning', mod.deduped
    ? `⚠️ Blockiert: ${cat} sind in Flivanto verboten. Deine Verwarnung ${mod.warnings}/3 gilt weiter – bei 3 Verwarnungen gibt es eine Sperre (1 Tag, dann 7, dann 30, dann dauerhaft).`
    : `⚠️ Verwarnung ${mod.warnings}/3: ${cat} sind in Flivanto verboten. Bei 3 Verwarnungen gibt es eine Sperre (1 Tag, dann 7, dann 30, dann dauerhaft).`);
  return fail(403, 'blocked', `🚫 Blockiert: ${cat} sind in Flivanto verboten.`);
}
const MAX_BODY = 32768;

// ---------- small helpers ----------
const enc = new TextEncoder();
const nowIso = () => new Date().toISOString();
const addMs = (ms) => new Date(Date.now() + ms).toISOString();
// 96/5061: jede Schreibweise - NFKC (Vollbreite), Zero-Width raus,
// E-Mail mit Leerzeichen um @/Punkt und Punkt am Domain-Ende.
// Keine Lookalikes (Kyrillisch bleibt fremd, NFKC faltet es nicht).
const norm = (s) => {
  let v = String(s ?? '').normalize('NFKC')
    .replace(/[\u00ad\u061c\u180e\u200b-\u200f\u202a-\u202e\u2060\u2066-\u2069\ufeff]/g, '').trim().toLowerCase(); // 102/5661 Soft-Hyphen/Bidi
  // 100/5461: Leerzeichen (auch NBSP) in E-Mail ueberall raus -
  // 'chef @ example . de' und 'ch ef@example.de' sind dieselbe
  // Schreibweise, E-Mails enthalten nie echte Leerzeichen.
  if (v.includes('@')) v = v.replace(/\s+/g, '').replace(/\.+$/, '');
  return v;
};
// Snapshot 66 (KI8, 2077): 'a@b..de'/'a..b@x.de' und '.name'/'name.'/
// 'na..me' gingen durch (unzustellbar bzw. Identitaets-Verwechslung).
const isEmail = (s) => { // 153/11908 Local<=64, Label<=63 (sonst Mail-Provider-Rollback)
  if (typeof s !== 'string' || s.length > 254) return false;
  const parts = s.split('@');
  return parts.length === 2 && parts[0].length <= 64
    && parts[1].split('.').every((x) => x.length >= 1 && x.length <= 63)
    && /^[a-z0-9!#$%&'*+/=?^_`{|}~-]+(?:\.[a-z0-9!#$%&'*+/=?^_`{|}~-]+)*@[a-z0-9](?:[a-z0-9-]*[a-z0-9])?(?:\.[a-z0-9](?:[a-z0-9-]*[a-z0-9])?)*\.[a-z]{2,}$/.test(s);
};
const isUsername = (s) => /^[a-z0-9](?:[a-z0-9._-]*[a-z0-9])?$/.test(s)
  && s.length >= 3 && s.length <= 30 && !/[._-]{2}/.test(s);
// Snapshot 58 (KI8, 1274): reservierte Namen gegen Amts-/Haupt-Admin-
// Imitation - 'admin'/'flivanto'/'mrflammenfurz' darf sich niemand neu
// registrieren (bestehende Konten unberuehrt, Login bleibt moeglich).
const RESERVED_USERNAMES = new Set(['admin', 'administrator', 'flivanto',
  'support', 'system', 'moderator', 'superadmin', 'mrflammenfurz']);
// Snapshot 66 (KI8, 2071): Reservierung galt nur exakt - 'admin.',
// '_admin', 'a.d.m.i.n', 'support1', 'flivanto-support' und der
// Anzeigename 'MrFlammenfurz'/'Flivanto Support' gingen als
// Imitation durch. Normalisiert (NFKC, Lookalikes, ohne Trenner)
// pruefen; legitime Namen wie 'Admin Fan'/'Supporter' bleiben frei.
const IDENTITY_LOOKALIKES = { '\u0430':'a','\u0435':'e','\u043e':'o','\u0440':'p','\u0441':'c','\u0445':'x','\u0443':'y','\u0456':'i','\u0458':'j','\u0455':'s','\u04bb':'h','\u03b1':'a','\u03b5':'e','\u03bf':'o','\u03c1':'p','\u03c4':'t','\u03bd':'v','\u03ba':'k','\u03c7':'x','\u03b9':'i' };
const identityNorm = (v) => String(v ?? '').normalize('NFKC').toLowerCase()
  .replace(/[\u0430\u0435\u043e\u0440\u0441\u0445\u0443\u0456\u0458\u0455\u04bb\u03b1\u03b5\u03bf\u03c1\u03c4\u03bd\u03ba\u03c7\u03b9]/g, (c) => IDENTITY_LOOKALIKES[c] || c)
  .replace(/[^a-z0-9]/g, '');
const RESERVED_IDENTITY_NAMES = new Set([...RESERVED_USERNAMES,
  'flivantosupport','flivantoteam','flivantoofficial','flivantoadmin',
  'flivantomoderator','officialflivanto','teamflivanto','supportflivanto',
  'adminteam','supportteam','moderationsteam','flivantomoderation']);
function isImpersonatingName(name, username) {
  const n = identityNorm(name);
  if (!n) return false;
  if (n === MAIN_ADMIN_USERNAME
      && String(username || '').toLowerCase() === MAIN_ADMIN_USERNAME) return false;
  return RESERVED_IDENTITY_NAMES.has(n)
    || /^(admin|support|moderator|superadmin|administrator|system|flivanto|mrflammenfurz)\d+$/.test(n);
}
// Snapshot 52 (KI7): keine Steuer-/Bidi-/Zero-Width-Zeichen in Namen,
// Bio und Raumtiteln (Spoofing/unsichtbare Zeichen in Listen/Chats).
const hasControlChars = (s) => /[\u0000-\u001f\u007f-\u009f\u00ad\u034f\u061c\u115f\u1160\u17b4\u17b5\u180b-\u180f\u200b-\u200f\u202a-\u202e\u2060-\u206f\u2800\u3164\ufeff\uffa0\ufffc\u{e0000}-\u{e007f}]/u.test(s); // 148/10202 + 149/10301 Hangul-/Braille-Filler, Tag-Zeichen, Objekt-Ersatz fehlten (unsichtbarer Name ging durch)
// 149/10301: Name nur aus Kombinations-/Variationszeichen
// (z. B. U+0301, U+FE0F) ist sichtbar leer, obwohl kein
// Steuerzeichen darin ist. Echtes Basiszeichen muss bleiben;
// Emoji mit Variationszeichen (Herz) bleibt erlaubt.
const hasVisibleBase149 = (s) => typeof s === 'string'
  && s.replace(/[\s\u0000-\u001f\u007f-\u009f\u00ad\u034f\u061c\u115f\u1160\u17b4\u17b5\u180b-\u180f\u200b-\u200f\u202a-\u202e\u2060-\u206f\u2800\u3164\ufe00-\ufe0f\ufeff\uffa0\ufffc\p{M}\u{e0000}-\u{e007f}\u{e0100}-\u{e01ef}]/gu, '').length > 0;
// 148/10202: neues Passwort nie nur Leerzeichen/Steuerzeichen
// ('        ' ging als 8-Zeichen-Passwort durch). Bestand-
// Login unveraendert, nur Register/Reset/Wechsel pruefen neu.
// 149/10302: auch nur unsichtbar (ZWSP/Soft-Hyphen/Variation/
// Filler) oder C1-Steuerzeichen (U+0085) ging durch - nie
// tippbar, Meter sagte trotzdem 'okay'. Sichtbares Zeichen
// ist Pflicht, Passphrase mit Leerzeichen bleibt erlaubt.
const newPasswordBad148 = (pw) => typeof pw !== 'string'
  || pw.length < 8 || pw.length > 200 || !hasVisibleBase149(pw)
  || /[\u0000-\u001f\u007f-\u009f]/.test(pw);

function b64url(bytes) {
  let bin = '';
  for (const b of bytes) bin += String.fromCharCode(b);
  return btoa(bin).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
}
function unb64url(s) {
  s = s.replace(/-/g, '+').replace(/_/g, '/');
  while (s.length % 4) s += '=';
  const bin = atob(s);
  return Uint8Array.from(bin, (c) => c.charCodeAt(0));
}
const randomToken = (n = 32) => b64url(crypto.getRandomValues(new Uint8Array(n)));

async function sha256hex(text) {
  const buf = await crypto.subtle.digest('SHA-256', enc.encode(text));
  return [...new Uint8Array(buf)].map((b) => b.toString(16).padStart(2, '0')).join('');
}
function timingSafeEqual(a, b) {
  const x = enc.encode(String(a)), y = enc.encode(String(b));
  if (x.length !== y.length) return false;
  let diff = 0;
  for (let i = 0; i < x.length; i++) diff |= x[i] ^ y[i];
  return diff === 0;
}

async function hashPassword(password) {
  const salt = crypto.getRandomValues(new Uint8Array(16));
  const key = await crypto.subtle.importKey('raw', enc.encode(password), 'PBKDF2', false, ['deriveBits']);
  const bits = await crypto.subtle.deriveBits(
    { name: 'PBKDF2', hash: 'SHA-256', salt, iterations: PBKDF2_ITER }, key, 256);
  return `pbkdf2$${PBKDF2_ITER}$${b64url(salt)}$${b64url(new Uint8Array(bits))}`;
}
async function pbkdf2Bits(password, saltBytes, iterations) {
  const key = await crypto.subtle.importKey('raw', enc.encode(password), 'PBKDF2', false, ['deriveBits']);
  return crypto.subtle.deriveBits(
    { name: 'PBKDF2', hash: 'SHA-256', salt: saltBytes, iterations }, key, 256);
}
async function verifyPassword(password, stored) {
  // Snapshot 66 (KI8, 2076): Passwoerter sind max. 200 Zeichen -
  // ein 30-KB-Passwort im Login darf keine PBKDF2-Arbeit mit
  // Riesen-Eingabe ausloesen; Dummy-Runde haelt die Zeit gleich.
  if (typeof password !== 'string' || password.length > 200) {
    try { await pbkdf2Bits('x', new Uint8Array(16), PBKDF2_ITER); } catch { /* egal */ }
    return false;
  }
  // Snapshot 55 (KI8): Alt-Hashes aus legacy.js (salt:hex, 100k
  // Iterationen, Salt als Text) muessen hier auch gelten - sonst
  // kaeme ein aelteres Konto ueber den Router-Login nie herein und
  // waere obendrein per Timing (sofort falsch statt PBKDF2-Zeit)
  // von einem unbekannten Konto unterscheidbar. Nach erfolgreichem
  // Login wird auf das pbkdf2$-Format umgehasht (s. login()).
  if (typeof stored === 'string' && !stored.includes('$')) {
    const [salt, hash] = stored.split(':');
    if (salt && /^[A-Za-z0-9_-]{8,64}$/.test(salt) && /^[0-9a-f]{64}$/.test(hash || '')) {
      try {
        const bits = await pbkdf2Bits(password, enc.encode(salt), 100000);
        const hex = [...new Uint8Array(bits)].map((b) => b.toString(16).padStart(2, '0')).join('');
        return timingSafeEqual(hex, hash);
      } catch { return false; }
    }
  }
  const [scheme, iter, salt, hash] = String(stored ?? '').split('$');
  // Snapshot 47: kaputter/Alt-Hash darf nie 500 oder Endlos-PBKDF2
  // ausloesen - ehrlich "falsch" statt Fehler (Iterationen begrenzt).
  // Snapshot 55: kaputter Hash kostet trotzdem eine Dummy-PBKDF2-
  // Runde, damit die Antwortzeit nichts ueber das Konto verraet.
  const iterations = Number(iter);
  if (scheme !== 'pbkdf2' || !Number.isSafeInteger(iterations)
      || iterations < 1000 || iterations > 1000000 || !salt || !hash) {
    try { await pbkdf2Bits(password, new Uint8Array(16), PBKDF2_ITER); } catch { /* egal */ }
    return false;
  }
  try {
    const bits = await pbkdf2Bits(password, unb64url(salt), iterations);
    return timingSafeEqual(b64url(new Uint8Array(bits)), hash);
  } catch {
    try { await pbkdf2Bits(password, new Uint8Array(16), PBKDF2_ITER); } catch { /* egal */ }
    return false;
  }
}

// Age by Europe/Berlin calendar date; strict YYYY-MM-DD real date.
export function berlinToday(date = new Date()) {
  const parts = new Intl.DateTimeFormat('en-CA', {
    timeZone: 'Europe/Berlin', year: 'numeric', month: '2-digit', day: '2-digit',
  }).formatToParts(date);
  const get = (t) => Number(parts.find((p) => p.type === t).value);
  return { y: get('year'), m: get('month'), d: get('day') };
}
// 96/5064: Geburtsdatum ISO (auch 1990-1-1, 1990/01/01, mit
// Uhrzeit) und DE (01.01.1990) - nur das Kalenderdatum zaehlt,
// Muell/unmoegliche Daten bleiben null. Registrierung speichert
// kanonisch YYYY-MM-DD (Schema-CHECK), nie die Roh-Schreibweise.
function parseBirthdate(birthdate) {
  if (typeof birthdate !== 'string') return null;
  const s = birthdate.trim();
  let m = /^(\d{4})[-\/](\d{1,2})[-\/](\d{1,2})(?:[T ](\d{1,2}):(\d{2})(?::(\d{2})(?:\.\d+)?)?(?:Z|[+-](\d{2}):?(\d{2}))?)?$/.exec(s);
  // 133/8770: Uhrzeit 99:99 / Offset +99:99 war gueltiges
  // Geburtsdatum (nur Datum zaehlt, Junk bleibt trotzdem Junk).
  // 142/9662: Offset +14:01..+14:59/-12:01.. ist kein echter
  // Zeitzonen-Offset (max +14:00, min -12:00) - Junk-Datum.
  const off142 = m && m[7] !== undefined
    ? (s.includes('-', 11) && /-\d{2}:?\d{2}$/.test(s) ? -1 : 1)
      * (+m[7] * 60 + +m[8]) : 0;
  if (m && ((m[4] !== undefined && +m[4] > 23) || (m[5] !== undefined && +m[5] > 59)
      || (m[6] !== undefined && +m[6] > 59)
      || (m[8] !== undefined && +m[8] > 59) /*152 Offset-Minuten*/ || off142 > 14 * 60 || off142 < -12 * 60)) return null;
  let y, mo, d;
  if (m) [y, mo, d] = [Number(m[1]), Number(m[2]), Number(m[3])];
  else {
    m = /^(\d{1,2})\.(\d{1,2})\.(\d{4})(?:[T ](\d{1,2}):(\d{2})(?::(\d{2}))?)?$/.exec(s);
    if (!m) return null;
    if ((m[4] !== undefined && +m[4] > 23) || (m[5] !== undefined && +m[5] > 59)
        || (m[6] !== undefined && +m[6] > 59)) return null; // 133/8770
    [d, mo, y] = [Number(m[1]), Number(m[2]), Number(m[3])];
  }
  // 142/9662: Date.UTC(1,..) meint 1901 - Jahr 0001-0099 war
  // 'ungueltig' statt ehrlich Alter>120. Echtes Jahr setzen.
  const probe = new Date(Date.UTC(2000, mo - 1, d));
  probe.setUTCFullYear(y);
  if (probe.getUTCFullYear() !== y || probe.getUTCMonth() !== mo - 1 || probe.getUTCDate() !== d) return null;
  return { y, mo, d, iso: `${String(y).padStart(4, '0')}-${String(mo).padStart(2, '0')}-${String(d).padStart(2, '0')}` };
}
export function ageFromBirthdate(birthdate, today = berlinToday()) {
  const p = parseBirthdate(birthdate);
  if (!p) return null;
  let age = today.y - p.y;
  if (today.m < p.mo || (today.m === p.mo && today.d < p.d)) age--;
  return age;
}
const adultOk = (birthdate) => { const a = ageFromBirthdate(birthdate); return a !== null && a >= 18 && a <= 120; };

function json(status, obj, extraHeaders = {}) {
  return new Response(JSON.stringify(obj), {
    status,
    headers: {
      'content-type': 'application/json; charset=utf-8',
      'cache-control': 'no-store',
      'x-content-type-options': 'nosniff',
      'referrer-policy': 'no-referrer',
      ...extraHeaders,
    },
  });
}
// 111/6566: ehrlicher Grund + Retry-Info an JEDER Fehlerantwort.
// reason = Code (echter Grund), retryable nur bei 429/503 true;
// explizite extra-Werte gewinnen immer (z. B. 503
// email_not_configured/topup_not_enabled mit retryable:false,
// register mit account_created). Kein erfundenes retry_after.
const fail = (status, code, error, extra) => json(status, {
  ok: false, code, error, reason: code,
  retryable: status === 429 || status >= 503, ...(extra || {}) },
  // 153/11907: Wartezeit auch als HTTP-Header, nicht nur im Body.
  Number.isFinite(Number(extra?.retry_after_seconds))
    && Number(extra.retry_after_seconds) > 0
    ? { 'retry-after': String(Math.ceil(Number(extra.retry_after_seconds))) } : {});
// 125/7954: If-None-Match einheitlich - schwach W/, unquotiert
// und Grossbuchstaben zaehlen, '*' gibt NIE 304 (konto-gebundene
// Antworten duerfen ohne echten ETag nicht leer bestaetigt werden).
const inmMatches125 = (header, etag) => String(header || '')
  .split(',').map((x) => { const t = x.trim().replace(/^W\//i, '');
    return /^"[0-9a-f]{32}"$/i.test(t) ? t.toLowerCase()
      : (/^[0-9a-f]{32}$/i.test(t) ? '"' + t.toLowerCase() + '"' : t); })
  .includes(etag);

// ---------- DB helpers ----------
const first = (env, sql, ...bind) => env.DB.prepare(sql).bind(...bind).first();
const all = async (env, sql, ...bind) => (await env.DB.prepare(sql).bind(...bind).all()).results ?? [];
const run = (env, sql, ...bind) => env.DB.prepare(sql).bind(...bind).run();

// 101/5564+Zusatz: Alt-Tabellen (Migrationen nicht ausgefuehrt)
// mit zusaetzlichen NOT-NULL-Spalten ohne Default liessen
// INSERT OR IGNORE profiles/wallets still ins Leere laufen
// (Wallet 'gerade nicht verfuegbar', Profil ohne Zeile) und
// wallet_transactions/rate_limits hart scheitern ('Gerade nicht
// moeglich'). Zusatzspalten mit Typ-Default mitfuellen.
const USER_KNOWN_COLS105 = ['id', 'username', 'display_name', 'email',
  'password_hash', 'birthdate', 'city', 'email_verified_at', 'role',
  'is_admin', 'is_main_admin', 'admin_mode', 'is_banned', 'deactivated_at',
  'suspended_until', 'suspension_kind', 'bio', 'avatar_url', 'visibility',
  'show_city', 'show_distance', 'updated_at', 'created_at', 'is_test_bot',
  'terms_accepted_at']; // 146 AGB-Zustimmung (terms, kanonisch)
const extraColsByDb = new WeakMap();
async function extraNotNullCols(env, table, known) {
  let perDb = extraColsByDb.get(env.DB);
  if (!perDb) { perDb = new Map(); extraColsByDb.set(env.DB, perDb); }
  if (perDb.has(table)) return perDb.get(table);
  let cols = [];
  try {
    const have = await tableInfo104(env, table);
    cols = (have.results || [])
      // 138/9204: Generated nie fuellen; PK nur bei WITHOUT
      // ROWID (dort NOT NULL ohne Rowid-Alias, Insert ohne id
      // scheiterte), sonst fuellt SQLite PK/Rowid selbst.
      .filter((c) => !known.includes(c.name) && !c.generated
        // 143/9701: UNIQUE-Extra-Spalte auch MIT Default fuellen
        // (Default ''/0 kollidiert sonst ab der zweiten Zeile).
        && ((c.notnull && c.dflt_value == null) || c.unique
          || (c.pk && have.withoutRowid))
        && (!c.pk || have.withoutRowid)
        && /^[A-Za-z_][A-Za-z0-9_]*$/.test(c.name))
      .map((c) => ({ name: c.name, checkVals: c.checkVals || null,
        // 143/9701: UNIQUE-Spalte gleich zufaellig fuellen,
        // nicht erst per Retry (Datum/''/0 kollidiert sicher).
        value: c.checkVals?.length ? c.checkVals[0]
          : c.unique && /INT|REAL|NUM|DEC|DOUB|FLOA/i.test(c.type || '')
            ? 1 + Math.floor(Math.random() * 1e9)
          : c.unique ? 'x' + randomToken(12)
          : /DATE|TIME/i.test(c.type || '') ? '2000-01-01T00:00:00Z'
          : /UUID|GUID/i.test(c.type || '') ? randomToken(16)
          : /INT|REAL|NUM|DEC|DOUB|FLOA|BOOL/i.test(c.type || '') ? 0 : '' }));
  } catch { cols = []; }
  perDb.set(table, cols);
  return cols;
}
async function insertRowWithDefaults(env, table, knownCols, knownVals) {
  return insertRow137(env, table, knownCols, knownVals, knownCols, true); // 137
}
const ensureProfileRow = (env, userId) =>
  insertRowWithDefaults(env, 'profiles', ['user_id'], [userId]);
// 137/9104-9107: Alt-Tabelle mit id-Spalte ohne PK (per ALTER
// geheilt): INSERT ohne id liess id NULL (Session/User/Token
// danach unauffindbar). Dann id=max+1 mitschreiben, Retry 1x.
const manualIdByDb = new WeakMap();
async function manualId137(env, table) {
  let perDb = manualIdByDb.get(env.DB);
  if (!perDb) { perDb = new Map(); manualIdByDb.set(env.DB, perDb); }
  if (perDb.has(table)) return perDb.get(table);
  let manual = false;
  try { const info = await tableInfo104(env, table);
    const c = info.results.find((x) => x.name === 'id');
    // 138/9204: WITHOUT ROWID id-PK ist kein Rowid-Alias.
    manual = !!c && !c.generated && c.dflt_value == null
      && (!c.pk || info.withoutRowid); } catch { /* nein */ }
  perDb.set(table, manual); return manual;
}
async function insertRow137(env, table, cols, vals, known = cols, orIgnore = false) {
  const attempt143 = async (extra, manual, randomFill) => {
    const allCols = [...cols, ...extra.map((c) => c.name)];
    const fill = (c) => !randomFill || c.checkVals?.length ? c.value
      : typeof c.value === 'number' ? 1 + Math.floor(Math.random() * 1e9)
      : 'x' + randomToken(12);
    const allVals = [...vals, ...extra.map(fill)];
    const sql = `INSERT ${orIgnore ? 'OR IGNORE ' : ''}INTO ${table}(${manual ? 'id,' : ''}${allCols.join(',')}) VALUES(${manual ? `(SELECT COALESCE(MAX(id),0)+1 FROM ${table}),` : ''}${allCols.map((_, i) => '?' + (i + 1)).join(',')})`;
    return run(env, sql, ...allVals);
  };
  let extra = await extraNotNullCols(env, table, known);
  let manual = ![...cols, ...extra.map((c) => c.name)].includes('id')
    && await manualId137(env, table);
  try { return await attempt143(extra, manual, false); }
  catch (e) {
    // 138/9204: Unique-/CHECK-Extra-Spalte (device UNIQUE,
    // level>0, length(kind)>0) - 1 Retry mit Zufalls-Fill statt
    // dauerhaft 503 bei jedem zweiten Login/Register.
    // 143/9707: Schema kann sich NACH dem Cache-Fuellen geaendert
    // haben (Migration: Extra-UNIQUE-Spalte mit DEFAULT '') -
    // Cache verwerfen, frisch proben, dann erst Retry. Echte
    // Duplikate (Username/E-Mail) scheitern auch im Retry ehrlich.
    if (!/unique|check constraint|not null/i.test(String(e?.message || '')))
      throw e;
    extraColsByDb.get(env.DB)?.delete(table);
    manualIdByDb.get(env.DB)?.delete(table);
    const freshExtra = await extraNotNullCols(env, table, known);
    const freshManual = ![...cols, ...freshExtra.map((c) => c.name)].includes('id')
      && await manualId137(env, table);
    if (!freshManual && !freshExtra.length && !manual && !extra.length) throw e;
    return attempt143(freshExtra, freshManual, true);
  }
}

async function rateLimit(env, bucket, limit, windowSec) {
  // 101 Zusatz: Kern-Tabellen/Spalten (rate_limits.bucket) erst
  // heilen - sonst scheiterte Profil-PATCH/Wallet-Tausch an
  // Alt-DB mit 'has no column named bucket' als Interner Fehler.
  try { await ensureAuthTables(env); } catch { /* Insert unten ehrlich */ }
  const windowStart = Math.floor(Date.now() / 1000 / windowSec) * windowSec;
  const key = `${bucket}`;
  const attempt138 = async () => {
    const extra = await extraNotNullCols(env, 'rate_limits', ['bucket', 'window_start', 'count']);
    try {
      await run(env,
        `INSERT INTO rate_limits(bucket, window_start, count${extra.map((c) => ',' + c.name).join('')})
         VALUES(?1,?2,1${extra.map((_, i) => ',?' + (i + 3)).join('')})
         ON CONFLICT(bucket, window_start) DO UPDATE SET count = count + 1`,
        key, windowStart, ...extra.map((c) => c.value));
    } catch (e) {
      // 138/9203: Alt-UNIQUE(bucket) o. ae. - ON CONFLICT passt
      // nicht / zweites Fenster kollidiert. Manuell upserten,
      // abgelaufenes Fenster desselben Buckets raeumen.
      if (!/on conflict|unique/i.test(String(e?.message || ''))) throw e;
      const upd = await run(env,
        'UPDATE rate_limits SET count=count+1 WHERE bucket=?1 AND window_start=?2',
        key, windowStart);
      if (!upd.meta?.changes) {
        await run(env, 'DELETE FROM rate_limits WHERE bucket=?1 AND window_start<>?2',
          key, windowStart).catch(() => {});
        await run(env,
          `INSERT INTO rate_limits(bucket, window_start, count${extra.map((c) => ',' + c.name).join('')})
           VALUES(?1,?2,1${extra.map((_, i) => ',?' + (i + 3)).join('')})`,
          key, windowStart, ...extra.map((c) => c.value));
      }
    }
    return first(env, 'SELECT count FROM rate_limits WHERE bucket=?1 AND window_start=?2', key, windowStart);
  };
  let row;
  try { row = await attempt138(); }
  catch (e) { // 138/9206: Tabelle nach Ready-Cache weg -> Force-Heal+Retry
    await ensureAuthTables(env, true); row = await attempt138(); }
  // Snapshot 48: alte Sekunden-Fenster (>2 Tage) weg, sonst waechst die
  // Tabelle mit jedem IP-/E-Mail-Hash ewig. window_start>1e9 schont die
  // Minuten-Fenster der Moderation (gleiche Tabelle, andere Einheit).
  // 155/13372: keine/ungueltige Zaehler-Zeile war count=0 =
  // fail-open ohne Limit (DB-Fehler als 'alles ok'). Ehrlich
  // werfen -> Router 503 statt ungedrosselt weiterlaufen.
  if (!row || !Number.isFinite(Number(row.count)))
    throw new Error('rate_limit_unavailable');
  // Cleanup nur beim ersten Treffer im Fenster (wie chatrooms
  // 98/5246) statt globalem DELETE-Write bei JEDEM Request.
  if (Number(row.count) === 1) try {
    await run(env, 'DELETE FROM rate_limits WHERE window_start>?1 AND window_start<?2',
      1e9, Math.floor(Date.now() / 1000) - 2 * 86400);
  } catch { /* Aufraeumen darf nie den Request kippen */ }
  return Number(row.count) <= limit;
}
// Snapshot 48: X-Forwarded-For ist faelschbar - nur Cloudflares
// cf-connecting-ip zaehlt, XFF nur lokal im Dev-Modus.
const ipOf = (env, req) => req.headers.get('cf-connecting-ip')
  || (env.DEV_MODE === '1' ? req.headers.get('x-forwarded-for')?.split(',')[0]?.trim() : '')
  || 'local';
async function limitBy(env, req, name, subject, limit, windowSec) {
  const h = await sha256hex(`${name}:${ipOf(env, req)}:${subject}`);
  return rateLimit(env, `${name}:${h}`, limit, windowSec);
}
// 153/11907: festes Fenster - echte Restzeit bis Fensterende
// statt pauschal 3600/900 (kurz vor Fensterwechsel fast 0).
const retryAfterWindow153 = (windowSec) =>
  Math.max(1, windowSec - (Math.floor(Date.now() / 1000) % windowSec));
// 101/5562: Haupt-Admin sperrt sich nie selbst per Rate-Limit aus
// (Wallet-Tausch/Admin/Schalter); alle anderen bleiben gedrosselt.
const rateOk = (env, user, bucket, limit, windowSec) =>
  isMainAdmin(user) ? Promise.resolve(true) : rateLimit(env, bucket, limit, windowSec);

// ---------- sessions ----------
function cookieName(req) {
  return new URL(req.url).protocol === 'https:' ? '__Host-flivanto_session' : 'flivanto_session';
}
function sessionCookie(req, token, maxAgeSec) {
  const secure = new URL(req.url).protocol === 'https:' ? '; Secure' : '';
  return `${cookieName(req)}=${token}; Path=/; HttpOnly; SameSite=Lax; Max-Age=${maxAgeSec}${secure}`;
}
function readCookie(req) {
  // HTTPS: nur __Host- (Subdomain kann es nicht setzen/ueberschreiben).
  // Plain-Name nur lokales HTTP-Dev, nie Produktion.
  const url = new URL(req.url);
  const wanted = url.protocol === 'https:' ? '__Host-flivanto_session'
    : (url.protocol === 'http:' && ['localhost', '127.0.0.1', '[::1]'].includes(url.hostname) ? 'flivanto_session' : null);
  if (!wanted) return null;
  const raw = req.headers.get('cookie') || '';
  for (const part of raw.split(';')) {
    const [k, ...v] = part.trim().split('=');
    if (k === wanted) {
      const token = v.join('=');
      // Snapshot 48: echtes Token ist 43 Zeichen base64url - alles
      // andere gar nicht erst hashen/vergleichen.
      // 148/10208: Cookie-Dublette (Alt-Pfad) - kaputter erster
      // Wert verdeckte die gueltige zweite Session (401 trotz
      // Login). Erster gueltiger Wert gewinnt.
      if (/^[A-Za-z0-9_-]{20,100}$/.test(token)) return token;
    }
  }
  return null;
}
async function createSession(env, req, userId) {
  // Snapshot 48: abgelaufene Sitzungen des Kontos gleich mit raeumen.
  // 144/9803: lexikalisch loeschte das gueltige Alt-Sessions mit
  // Unix-/DE-Ablauf ('1893...'/'01.01.2099' < '2027...') beim Login
  // eines anderen Geraets (Multi-Device kaputt). Nur echt parsebar
  // abgelaufene ISO-Zeiten raeumen; Rest entscheidet currentUser.
  try { await run(env, "DELETE FROM sessions WHERE user_id=?1 AND julianday(replace(expires_at,' ','T')) IS NOT NULL AND julianday(replace(expires_at,' ','T'))<=julianday('now')", userId); } catch { /* egal */ }
  const token = randomToken();
  const tokenHash = await sha256hex(token);
  try {
    // 137/9104: Extra-NOT-NULL-Spalten + Alt-id ohne PK mitfuellen.
    await insertRow137(env, 'sessions',
      ['user_id', 'token_hash', 'user_agent', 'expires_at', 'last_seen_at'],
      [userId, tokenHash, [...(req.headers.get('user-agent') || '')].slice(0, 200).join('') /*149/10310 Codepoints, kein halbes Surrogat in Geraete-Liste*/,
        addMs(SESSION_DAYS * 86400e3), nowIso()],
      ['id', 'user_id', 'token_hash', 'user_agent', 'expires_at', 'last_seen_at', 'created_at']);
  } catch (e) {
    // 93: Alt-Sessions ohne user_agent/last_seen_at darf Login nicht kippen.
    // 138/9206: sessions nach Ready-Cache gedroppt (Verify-Link
    // verbrannte sonst bei jedem Versuch) -> Force-Heal+Retry.
    const missingCol = /no such column/i.test(String(e && e.message || ''));
    await ensureAuthTables(env, true);
    await insertRow137(env, 'sessions',
      missingCol ? ['user_id', 'token_hash', 'expires_at']
        : ['user_id', 'token_hash', 'user_agent', 'expires_at', 'last_seen_at'],
      missingCol ? [userId, tokenHash, addMs(SESSION_DAYS * 86400e3)]
        : [userId, tokenHash, [...(req.headers.get('user-agent') || '')].slice(0, 200).join('') /*149/10310 Codepoints, kein halbes Surrogat in Geraete-Liste*/,
          addMs(SESSION_DAYS * 86400e3), nowIso()],
      ['id', 'user_id', 'token_hash', 'user_agent', 'expires_at', 'last_seen_at', 'created_at']);
  }
  // Snapshot 50: Multi-Device bleibt, aber kein unbegrenztes
  // Session-Wachstum per Login-Schleife (aelteste ueber 100 weg).
  try { // 138/9207: id NULL (Alt) machte NOT-IN wirkungslos
    await run(env, `DELETE FROM sessions WHERE user_id=?1 AND rowid NOT IN
      (SELECT rowid FROM sessions WHERE user_id=?1 ORDER BY rowid DESC LIMIT 100)`, userId);
  } catch { try {
    await run(env, `DELETE FROM sessions WHERE user_id=?1 AND id NOT IN
      (SELECT id FROM sessions WHERE user_id=?1 ORDER BY id DESC LIMIT 100)`, userId);
  } catch { /* egal */ } }
  return token;
}
const currentUserByReq135 = new WeakMap(); // 135/8929
async function currentUser(env, req) {
  const token = readCookie(req);
  if (!token) return null; // anonym: keine DB-Abfrage (Admin versteckt)
  if (req && typeof req === 'object') {
    const hit135 = currentUserByReq135.get(req);
    // 137/9105: Cache nur fuer gleiches Token+gleiche DB.
    if (hit135 && hit135.token === token && hit135.db === env.DB) return hit135.row;
  }
  // 93/100x: Alt-Sitzung (Legacy) + sessions ohne last_seen_at/
  // profiles-Tabelle kippten sonst jede Route inkl. /api/me mit 500,
  // bis ein Login heilte. Cache je DB, Fehler meldet Query ehrlich.
  try { await ensureAuthTables(env); } catch { /* Query unten ehrlich */ }
  const tokenHash137 = await sha256hex(token);
  // 138/9207: Hash-Dubletten (Alt ohne Unique) deterministisch:
  // neueste gueltige Zeile gewinnt, abgelaufene Dublette darf
  // die gueltige nicht verdecken. rowid nur wenn vorhanden
  // (WITHOUT ROWID faellt auf id zurueck).
  const sessionQuery138 = (withRowid) => all(env,
    `SELECT u.*, s.id AS session_id, ${withRowid ? 's.rowid AS session_rowid,' : 'NULL AS session_rowid,'} s.expires_at AS session_expires_at, s.last_seen_at AS session_last_seen_at, p.account_visibility AS account_visibility,
            p.show_city AS profile_show_city, p.show_distance AS profile_show_distance,
            ui.friend_invite_dismissed AS friend_invite_dismissed
     FROM sessions s JOIN users u ON u.id = s.user_id
     LEFT JOIN profiles p ON p.user_id = u.id
     LEFT JOIN user_ui_preferences ui ON ui.user_id = u.id
     WHERE s.token_hash = ?1
     ORDER BY ${withRowid ? 's.rowid' : 's.id'} DESC LIMIT 20`, tokenHash137);
  let rows138;
  try { rows138 = await sessionQuery138(true); }
  catch (e) {
    if (/no such column: s\.rowid|has no column named rowid/i.test(String(e?.message || '')))
      rows138 = await sessionQuery138(false);
    else { await ensureAuthTables(env, true); // 137/9105 Force-Heal
      try { rows138 = await sessionQuery138(true); }
      catch { rows138 = await sessionQuery138(false); } }
  }
  if (!rows138.length) return null;
  const row = rows138.find((r) => { const ms = parseTsMs(r.session_expires_at);
    return Number.isFinite(ms) && ms > Date.now(); }) || rows138[0];
  const sessWhere138 = row.session_rowid != null
    ? ['rowid=?1', row.session_rowid] : ['id=?1', row.session_id];
  // 95/4968: korruptes expires_at ('false'/'9999-99-99') sortiert
  // lexikografisch nach "jetzt" und galt ewig - echt parsen.
  const expMs = parseTsMs(row.session_expires_at); // 96/5070
  if (!Number.isFinite(expMs) || expMs <= Date.now()) {
    try { await run(env, `DELETE FROM sessions WHERE ${sessWhere138[0]}`, sessWhere138[1]); } catch { /* egal */ }
    return null;
  }
  // Snapshot 51: Haupt-Admin wird nie gesperrt (auch bei gesetztem
  // is_banned/suspended_until). Gesperrte behalten ihre Sitzung fuer
  // den Einspruch (Snapshot 50) - sie hier zu loeschen machte den
  // Einspruch unerreichbar, sobald irgendeine App-Route lief.
  // Snapshot 58 (KI8, 1277): Gebannte wie Strike-Gesperrte zurueck-
  // geben statt null (vorher 401 auf /api/me, Einspruch-Anzeige tot);
  // das Banned-Gate im Router-Handler unten blockiert alles ausser
  // /api/me, Logout und Profilbild-GET ehrlich mit 403.
  // 101/5562: Haupt-Admin-Session wird nie geloescht/ausgesperrt
  // (fehlende Verifizierung/Alter/Deaktivierung in Alt-DB).
  if (!isMainAdmin(row) && ((presentTs(row.deactivated_at) && !strictFlag(row.is_banned) && !activeSuspensionUntil(row)) || !verifiedAt(row) || !adultOk(row.birthdate))) { // Snapshot 59: Einspruch-Sitzung nicht loeschen
    await run(env, `DELETE FROM sessions WHERE ${sessWhere138[0]}`, sessWhere138[1]);
    return null;
  }
  // Snapshot 48: last_seen_at ehrlich fortschreiben (gedrosselt auf
  // 1x/Stunde), sonst zeigte die Geraete-Liste immer die Anmeldezeit.
  const seenMs = parseTsMs(row.session_last_seen_at) || 0; // 96/5070
  if (!seenMs || Date.now() - seenMs > 3600e3) {
    try { await run(env, `UPDATE sessions SET last_seen_at=?1 WHERE ${sessWhere138[0].replace('?1', '?2')}`, nowIso(), sessWhere138[1]); } catch { /* egal */ }
  }
  if (req && typeof req === 'object') currentUserByReq135.set(req, { token, db: env.DB, row }); // 137
  return row;
}
function requireRole(user, minRole) {
  return user && ROLES[roleOf(user)] >= ROLES[minRole];
}

// Snapshot 53 (KI2): Profilbild/Banner/Links. Bilddaten liegen wie
// Chat-Bilder als Base64 in einer eigenen Tabelle (profile_media),
// NICHT in der User-Zeile und NICHT als data:-URL im JSON - sonst
// wuerde jede /api/me-/Listen-Antwort hunderte KB mitschleppen und
// das Frontend (safeImgUrl) data:-URLs ohnehin ablehnen. Geliefert
// wird eine versionierte eigene GET-URL (?v=<etag>): Browser-Cache
// immutable, Server nur bei neuer Version. attachProfileMedia()
// haengt Versionen + Links an die Zeile, publicUser baut die URLs.
const PROFILE_LINK_MAX = 5;
function cleanLinkLabel(raw, hostname) {
  // Saeubern statt ablehnen: Steuer-/Bidi-/Zero-Width raus,
  // Whitespace kollabieren, 40 Zeichen; leer -> Hostname ohne www.
  const v = String(raw ?? '')
    .replace(/[\u0000-\u001f\u007f-\u009f\u200b-\u200f\u202a-\u202e\u2060-\u2064\ufeff]/g, '')
    .replace(/\s+/g, ' ').trim();
  const label = [...v].slice(0, 40).join('').trim();
  return label || String(hostname || '').replace(/^www\./, '').slice(0, 40);
}
// Snapshot 65 (KI8, 1971): Profil-Links nur auf oeffentliche Ziele.
// Vorher gingen https://127.0.0.1, 192.168.x.x, 10.x, 169.254.169.254
// (Cloud-Metadaten) und *.local/*.internal als Profil-Link durch und
// wurden jedem Besucher als klickbares Ziel angeboten (internes Netz
// des Besuchers, Router-/Intranet-Seiten). URL-Parser normalisiert
// Dezimal-/Hex-IPs schon auf Dotted-Quad, hier zaehlt der Bereich.
function isPrivateV4(a, b) {
  return a === 0 || a === 10 || a === 127 || a >= 224
    || (a === 100 && b >= 64 && b <= 127) || (a === 169 && b === 254)
    || (a === 172 && b >= 16 && b <= 31) || (a === 192 && (b === 168 || b === 0 || b === 88))
    || (a === 198 && (b === 18 || b === 19 || b === 51)) || (a === 203 && b === 0);
}
function isPublicLinkHostname(hostname) {
  const h = String(hostname || '').toLowerCase().replace(/\.$/, '');
  // Snapshot 73 (KI8, 2775): .arpa (inkl. in-addr/ip6) ist Infrastruktur,
  // kein oeffentliches Web-Ziel; local.gd loest wie lvh.me auf 127.0.0.1
  // auf, nip.io/sslip.io/xip.io betten die Ziel-IP in den Namen ein.
  if (!h || h === 'localhost'
      || /\.(localhost|local|internal|arpa|invalid|test|example|lan|corp|intranet|onion|localdomain|home)$/.test(h)) return false;
  if (/(^|\.)(lvh\.me|localtest\.me|vcap\.me|local\.gd|nip\.io|sslip\.io|xip\.io)$/.test(h)) return false;
  // Snapshot 82 (KI8, 3675): metadata.google.com loest auf Cloud-
  // VMs auf die Metadaten-IP 169.254.169.254 auf, *.traefik.me auf
  // 127.0.0.1 - beide gingen als Profil-Link durch.
  if (h === 'metadata.google.com' || /(^|\.)traefik\.me$/.test(h)) return false;
  // Snapshot 83 (KI8, 3775): localho.st/localhost.direct loesen wie
  // lvh.me auf 127.0.0.1 auf und gingen als Profil-Link durch.
  if (/(^|\.)(localho\.st|localhost\.direct)$/.test(h)) return false;
  // Kodierte IPv4 als EIN Label (2130706433.*, 0x7f000001.*,
  // 017700000001.*, 7f000001.*): Wildcard-DNS-Dienste lesen die
  // Ziel-IP aus dem Namen, wie bei der Quad-Form unten.
  for (const label of h.split('.')) {
    let n = null;
    if (/^0x[0-9a-f]{1,8}$/.test(label)) n = parseInt(label, 16);
    else if (/^0[0-7]{8,11}$/.test(label)) n = parseInt(label, 8);
    else if (/^\d{8,10}$/.test(label)) n = Number(label);
    else if (/^[0-9a-f]{8}$/.test(label) && /[a-f]/.test(label)) n = parseInt(label, 16);
    // Snapshot 83 (KI8, 3775): kodierte IP mit Praefix/Suffix im
    // Label (x2130706433.*, 2130706433-x.*) umging die Anker oben.
    if (n === null) { const emb2 = /(?:^|-)(\d{8,10})(?:-|$)/.exec(label) || /^x(\d{8,10})$/.exec(label);
      if (emb2) n = Number(emb2[1]); }
    // Snapshot 84 (KI8, 3875): Hex-Zahl mit Praefix/Suffix
    // (x7f000001.*, 7f000001x.*, ip-7f000001.*) und Dezimal-Zahl
    // mit Buchstaben-Suffix (2130706433x.*) gingen durch.
    if (n === null) { const emb3 = /(?:^|[-x])([0-9a-f]{8})(?:[-x]|$)/.exec(label);
      if (emb3 && /[a-f]/.test(emb3[1])) n = parseInt(emb3[1], 16); }
    if (n === null) { const emb4 = /^(\d{8,10})[a-z]$/.exec(label);
      if (emb4) n = Number(emb4[1]); }
    // Snapshot 85 (KI8, 3975): kodierte IP mit Underscore oder
    // ip-Praefix ohne Trenner (_2130706433.*, 2130706433_.*,
    // _7f000001.*, ip7f000001.*, ip2130706433.*) ging durch.
    if (n === null) { const emb5 = /(?:^|[-_]|ip)([0-9a-f]{8})(?:[-_]|$)/.exec(label);
      if (emb5 && /[a-f]/.test(emb5[1])) n = parseInt(emb5[1], 16); }
    if (n === null) { const emb6 = /(?:^|[-_]|ip)(\d{8,10})(?:[-_]|$)/.exec(label);
      if (emb6) n = Number(emb6[1]); }
    if (n !== null && n <= 0xffffffff && isPrivateV4(n >>> 24, (n >>> 16) & 0xff)) return false;
  }
  // Eingebettete private IPv4 IRGENDWO im Namen (nicht nur am Anfang:
  // foo.127.0.0.1.*, x.192.168.1.1.*, foo-192-168-1-1.* loesen auf das
  // private Ziel auf, wenn der DNS-Anbieter die IP aus dem Namen liest).
  const labels = h.split('.');
  for (let i = 0; i + 3 < labels.length; i++) {
    const quad = labels.slice(i, i + 4);
    if (quad.every((x) => /^\d{1,3}$/.test(x) && Number(x) <= 255)
        && isPrivateV4(Number(quad[0]), Number(quad[1]))) return false;
  }
  // Snapshot 83 (KI8, 3775): Hex-/Null-Oktal-Quad als Subdomain
  // (7f.0.0.1.*, 0x7f.0.0.1.*) - Wildcard-DNS liest 127.0.0.1 daraus,
  // der Dezimal-Quad-Check oben sah nur 7 bzw. gar keine Zahl.
  for (let i = 0; i + 3 < labels.length; i++) {
    const quad = labels.slice(i, i + 4);
    const vals = quad.map((x) => /^0x[0-9a-f]{1,2}$/.test(x) ? parseInt(x, 16)
      : /^[0-9a-f]{1,2}$/.test(x) && /[a-f]/.test(x) ? parseInt(x, 16)
      : /^\d{1,3}$/.test(x) && Number(x) <= 255 ? Number(x) : null);
    if (/^(0x)?[0-9a-f]{1,2}$/.test(quad[0]) && /[a-f]/.test(quad[0])
        && vals.every((v) => v !== null) && isPrivateV4(vals[0], vals[1])) return false;
  }
  for (const label of labels) {
    const emb = /(?:^|-)(\d{1,3})-(\d{1,3})-(\d{1,3})-(\d{1,3})(?:-|$)/.exec(label);
    if (emb && [1, 2, 3, 4].every((i) => Number(emb[i]) <= 255)
        && isPrivateV4(Number(emb[1]), Number(emb[2]))) return false;
  }
  // Snapshot 84 (KI8, 3875): Oktal-Quad als Subdomain
  // (0177.0.0.1.* = 127.0.0.1, fuehrende Null), Dash-Quad in
  // Hex/Oktal (7f-0-0-1.*, 0177-0-0-1.*, 0x7f-0-0-1.*) und
  // Underscore-Quad (127_0_0_1.*) gingen als Profil-Link durch.
  const quadVal = (x) => /^0x[0-9a-f]{1,2}$/.test(x) ? parseInt(x, 16)
    : /^0[0-7]{1,3}$/.test(x) ? parseInt(x, 8)
    : /^[0-9a-f]{1,2}$/.test(x) && /[a-f]/.test(x) ? parseInt(x, 16)
    : /^\d{1,3}$/.test(x) && Number(x) <= 255 ? Number(x) : null;
  for (let i = 0; i + 3 < labels.length; i++) {
    const quad = labels.slice(i, i + 4), vals = quad.map(quadVal);
    if (/^0[0-7]+$/.test(quad[0]) && vals.every((v) => v !== null && v <= 255)
        && isPrivateV4(vals[0], vals[1])) return false;
  }
  for (const label of labels) {
    const emb = /(?:^|[-_])((?:0x)?[0-9a-f]{1,4})[-_]((?:0x)?[0-9a-f]{1,4})[-_]((?:0x)?[0-9a-f]{1,4})[-_]((?:0x)?[0-9a-f]{1,4})(?:[-_]|$)/.exec(label);
    if (!emb) continue;
    const vals = [1, 2, 3, 4].map((i) => quadVal(emb[i]));
    if (vals.every((v) => v !== null && v <= 255)
        && (/[a-f_]/.test(emb[0]) || /^0[0-7]/.test(emb[1]))
        && isPrivateV4(vals[0], vals[1])) return false;
  }
  if (h.startsWith('[')) { // IPv6-Literal: Hextets parsen statt Praefix-Raten
    const ip = h.slice(1, -1);
    const halves = ip.split('::');
    if (halves.length > 2) return false;
    const parsePart = (part) => part === '' ? [] : part.split(':').map((x) => (/^[0-9a-f]{1,4}$/.test(x) ? parseInt(x, 16) : NaN));
    let hextets;
    if (halves.length === 2) {
      const left = parsePart(halves[0]), right = parsePart(halves[1]);
      if (left.length + right.length > 7) return false;
      hextets = [...left, ...Array(8 - left.length - right.length).fill(0), ...right];
    } else {
      hextets = parsePart(ip);
      if (hextets.length !== 8) return false;
    }
    if (hextets.some((x) => !Number.isInteger(x))) return false;
    const [a, b, c] = hextets;
    // Nur Global Unicast 2000::/3 ist oeffentlich (blockt ::1, ::ffff:,
    // ::127.0.0.1, fc00::/7, fe80::/10, fec0::/10, ff00::/8, 64:ff9b::,
    // 100::, 5f00::/16 SRv6 u. a. in einem Schritt).
    if ((a & 0xe000) !== 0x2000) return false;
    // Spezialbereiche innerhalb 2000::/3: Teredo 2001::/32 (komprimiert
    // "2001::1" rutschte am alten Praefix-Regex vorbei), Port-Control/
    // Benchmark/AMT/AS112/EID 2001:1:: bis 2001:5::, ORCHID 2001:10::/28
    // + 2001:20::/28, Doku 2001:db8::/32 und 3fff::/20.
    if (a === 0x2001 && (b <= 0x0005 || (b >= 0x0010 && b <= 0x002f) || b === 0x0db8)) return false;
    if (a === 0x3fff && b < 0x1000) return false;
    // 6to4 2002::/16 bettet die IPv4 in Hextet 2+3 ein (2002:7f00:1::).
    if (a === 0x2002 && isPrivateV4(b >> 8, b & 0xff)) return false;
    return true;
  }
  // Snapshot 85 (KI8, 3975): Kurzformen als Subdomain (127.1.* =
  // 127.0.0.1, 192.168.1.* = 192.168.0.1, 169.254.43518.* =
  // 169.254.169.254, 7f.1.*) gingen durch - inet_aton-/Wildcard-
  // DNS-Lesart wie bei der Quad-Form oben. Oeffentliche Kurzformen
  // (8.8.1.*) bleiben erlaubt.
  for (let i = 0; i < labels.length; i++) {
    const aLab = labels[i];
    const a = /^0x[0-9a-f]{1,2}$/.test(aLab) ? parseInt(aLab, 16)
      : /^0[0-7]{2,3}$/.test(aLab) ? parseInt(aLab, 8)
      : /^[0-9a-f]{2}$/.test(aLab) && /[a-f]/.test(aLab) ? parseInt(aLab, 16)
      : /^\d{1,3}$/.test(aLab) && Number(aLab) <= 255 ? Number(aLab) : null;
    if (a === null || a > 255) continue;
    // a.b.c[.rest]: c packt die letzten beiden Oktette.
    if (i + 2 < labels.length) {
      const b = quadVal(labels[i + 1]);
      const c = /^\d{1,5}$/.test(labels[i + 2]) ? Number(labels[i + 2]) : null;
      if (b !== null && b <= 255 && c !== null && c <= 65535
          && isPrivateV4(a, b)) return false;
    }
    // a.b.rest: b packt die letzten drei Oktette.
    if (i + 2 < labels.length && /^\d{1,8}$/.test(labels[i + 1])) {
      const b = Number(labels[i + 1]);
      if (b <= 16777215 && isPrivateV4(a, (b >> 16) & 0xff)) return false;
    }
  }
  const m = /^(\d{1,3})\.(\d{1,3})\.(\d{1,3})\.(\d{1,3})$/.exec(h);
  if (m) {
    if ([1, 2, 3, 4].some((i) => Number(m[i]) > 255)) return false;
    return !isPrivateV4(Number(m[1]), Number(m[2]));
  }
  return h.includes('.');
}
function parseProfileLinks(jsonText) {
  // Ausgabe immer neu validieren (Alt-/Hand-Daten in der DB duerfen
  // nie ungeprueft raus): nur https ohne Zugangsdaten, max. 5,
  // Label gesaeubert, aktuell verbotene Inhalte gefiltert (ohne
  // Verwarnung beim Lesen - die gab es ggf. beim Schreiben).
  let raw;
  try { raw = JSON.parse(jsonText || '[]'); } catch { return []; }
  if (!Array.isArray(raw)) return [];
  const out = [], seen = new Set();
  for (const item of raw) {
    if (out.length >= PROFILE_LINK_MAX) break;
    if (!item || typeof item !== 'object' || typeof item.url !== 'string') continue;
    let url;
    try { url = new URL(item.url.trim()); } catch { continue; }
    if (url.protocol !== 'https:' || url.port === '0' || url.username || url.password || !isPublicLinkHostname(url.hostname)) continue; // Snapshot 77 (KI8, 3175): Port 0 auch aus Altbestand nie raus
    if (seen.has(url.href)) continue;
    const label = cleanLinkLabel(item.label, url.hostname);
    if (classifyText(`${label} ${url.href}`, 'profile').action !== 'allow') continue;
    seen.add(url.href);
    out.push({ label, url: url.href });
  }
  return out;
}
function safeOwnAvatarUrl(u) {
  // Alt-Bestand aus users.avatar_url nur als eigener Pfad (Legacy-
  // Regel: keine fremden URLs/Tracking, kein data:).
  // Snapshot 65 (KI8, 1972): /api/profile/avatar/<fremder-name> ist
  // Identitaets-Imitation (Alt-/Hand-Daten) - nur der eigene Name.
  const v = typeof u.avatar_url === 'string' ? u.avatar_url : '';
  if (!/^\/api\/(media|profile\/avatar)\/[A-Za-z0-9][A-Za-z0-9._/-]*(\?v=[a-f0-9]{8,64})?$/.test(v)
      || v.includes('//') || v.split('/').includes('..')) return null;
  const own = /^\/api\/profile\/avatar\/([A-Za-z0-9._-]+)(\?v=[a-f0-9]{8,64})?$/.exec(v);
  if (v.startsWith('/api/profile/avatar/') && (!own || own[1] !== u.username)) return null;
  return v;
}
/*153/11952 profile_media ist Wahrheit: frischer ETag schlaegt
  die users.avatar_url-Kopie (Sync-Fehler/Altstand zeigte sonst
  in Spiele-Liste/Raum das alte Bild aus dem Immutable-Cache
  unter der alten ?v=-URL oder gar keins). Nur route-sicherer
  eigener Name + echter Hex-ETag, sonst ehrlich Alt-Pfad. */
function avatarUrlFromMedia153(username, etag, stored) {
  if (/^[A-Za-z0-9._-]+$/.test(String(username || ''))
      && /^[a-f0-9]{8,64}$/.test(String(etag || '')))
    return `/api/profile/avatar/${username}?v=${etag}`;
  return safeOwnAvatarUrl({ username, avatar_url: stored });
}
// Snapshot 65 (KI8, 1973): Altbestand-Anzeigename/Bio (vor der
// Moderation gesetzt) nicht roh ausgeben - Steuer-/Bidi-/Zero-Width
// raus, Laenge kappen, aktuell Verbotenes verstecken (keine
// Verwarnung beim Lesen). Schreiben moderiert schon seit Snapshot 51.
function safeDisplayName(u) {
  const v = String(u?.display_name ?? '')
    .replace(/[\u0000-\u001f\u007f-\u009f\u200b-\u200f\u202a-\u202e\u2060-\u2064\ufeff]/g, '')
    .replace(/\s+/g, ' ').trim();
  const name = [...v].slice(0, 50).join('').trim() || u?.username || '';
  // Snapshot 66 (KI8, 2071): Altbestand-Imitation ('MrFlammenfurz'
  // als Anzeigename eines fremden Kontos) nicht weiter anzeigen.
  if (isImpersonatingName(name, u?.username)) return u?.username || '🚫 Entfernter Name';
  const shown = ['warn', 'permanent'].includes(classifyText(name, 'profile').action)
    ? (u?.username || '🚫 Entfernter Name') : name;
  // 113/6761: Test-Bots bleiben 🤖-erkennbar, auch wenn der
  // Anzeigename spaeter geaendert wurde (Seed setzt 🤖, die
  // Ausgabe erzwingt es; Username/is_test_bot bleiben ebenso).
  // 133/8765: 🤖 ist Bot-Erkennungszeichen - Nicht-Bot mit
  // 🤖-Alt-Namen taeuschte einen Test-Bot vor (Support-Liste
  // strippte schon, Profil/Suche/Chat nicht).
  // 139/9366: Altbestand 🤖🤖🤖 (138-Trigger-Ketten) kollabiert
  // auf genau 1x 🤖 bei Bots, Fake-🤖 bei Echten ganz weg -
  // vorher strippte app.js nur das erste Zeichen.
  const rest139 = shown.replace(/^(?:🤖[\s️]*)+/, '').trim();
  if (!strictFlag(u?.is_test_bot))
    return rest139 || u?.username || '🚫 Entfernter Name';
  return '🤖 ' + [...(rest139 || u?.username || 'Test-Bot')].slice(0, 47).join('');
}
// Snapshot 66 (KI8, 2074): Altbestand-Raumtitel (Bidi/Verbotenes)
// nicht roh in Liste/Ansicht - wie safeDisplayName, ohne Verwarnung.
function safeRoomTitle(title) {
  const v = [...String(title ?? '')
    .replace(/[\u0000-\u001f\u007f-\u009f\u200b-\u200f\u202a-\u202e\u2060-\u2064\ufeff]/g, '')
    .replace(/\s+/g, ' ').trim()].slice(0, 80).join('').trim();
  return ['warn', 'permanent'].includes(classifyText(v, 'room').action) ? '' : v;
}
function safeCity(v) {
  const c = [...String(v ?? '')
    .replace(/[\u0000-\u001f\u007f-\u009f\u200b-\u200f\u202a-\u202e\u2060-\u2064\ufeff]/g, '')
    .replace(/\s+/g, ' ').trim()].slice(0, 80).join('').trim();
  if (!c) return null;
  return ['warn', 'permanent'].includes(classifyText(c, 'profile').action) ? null : c;
}
function safeBio(u) {
  const v = String(u?.bio ?? '')
    .replace(/[\u0000-\u0008\u000b-\u001f\u007f-\u009f\u200b-\u200f\u202a-\u202e\u2060-\u2064\ufeff]/g, '')
    .trim();
  const bio = [...v].slice(0, 200).join('').trim();
  return ['warn', 'permanent'].includes(classifyText(bio, 'profile').action) ? '' : bio;
}

// Snapshot 67 (KI8, 2177): Wallet-Verlauf-Details (Geschenk-Name/
// Artikel/Action aus Altbestand) nicht roh - Bidi/Verbotenes raus.
function safeTxDetail(v) {
  const d = [...String(v ?? '')
    .replace(/[\u0000-\u001f\u007f-\u009f\u200b-\u200f\u202a-\u202e\u2060-\u2064\ufeff]/g, '')
    .trim()].slice(0, 80).join('').trim();
  if (!d) return d;
  return ['warn', 'permanent'].includes(classifyText(d, 'gift').action) ? 'Geschenk' : d;
}

// Snapshot 69 (KI8, 2375): Altbestand in eigenen/Admin-Ansichten
// (Session-UA, Wallet-Kind, Report-/Audit-Felder, Spielraum-Chat)
// ging noch roh raus (Bidi/Verbotenes). Saeubern/Allowlist wie
// ueberall, ohne Verwarnung beim Lesen.
function safeAltText(v, max = 200, fallback = '', ctx = 'chat') {
  const t = [...String(v ?? '')
    .replace(/[\u0000-\u001f\u007f-\u009f\u200b-\u200f\u202a-\u202e\u2060-\u2064\ufeff]/g, '')
    .trim()].slice(0, max).join('').trim();
  if (!t) return fallback;
  return ['warn', 'permanent'].includes(classifyText(t, ctx).action) ? fallback : t;
}
const safeAltUsername = (v) => safeAltText(v, 60, '', 'profile').replace(/[^\p{L}\p{N}._-]/gu, ''); // Snapshot 74 (KI8, 2874): nur Registrierungs-Zeichensatz
const safeAltKind = (v) => (/^[a-z][a-z0-9_]{0,40}$/.test(String(v ?? '')) ? String(v) : 'other');
function safeAuditDetails(v) {
  try {
    const o = JSON.parse(String(v ?? '{}'));
    if (o && typeof o === 'object' && !Array.isArray(o)) {
      const out = {};
      for (const [k, val] of Object.entries(o).slice(0, 20))
        out[safeAltKind(k)] = typeof val === 'string' ? safeAltText(val, 200, '', 'profile')
          : (typeof val === 'number' || typeof val === 'boolean' || val === null) ? val : null;
      return JSON.stringify(out);
    }
  } catch { /* Alt-Text unten saeubern */ }
  return safeAltText(v, 500, '{}', 'profile');
}

// Public payload: never role / is_main_admin / email / birthdate / exact city.
function publicUser(u, { self = false, canSee = null } = {}) {
  // Kanonisch ist profiles.account_visibility/show_city (Einstellungen
  // schreiben dorthin); users.visibility/show_city sind Alt-Felder.
  const visibility = ['public', 'followers', 'private'].includes(u.account_visibility)
    ? u.account_visibility
    : (['public', 'followers', 'private'].includes(u.visibility) ? u.visibility : 'public');
  // 91/4568: strictFlag - Alt-Text '0'/'false' ist truthy und
  // zeigte die Stadt trotz Opt-out (Standort nur Dating grob).
  const showCity = u.profile_show_city != null
    ? strictFlag(u.profile_show_city) : strictFlag(u.show_city);
  const showDistance = u.profile_show_distance != null
    ? strictFlag(u.profile_show_distance) : strictFlag(u.show_distance);
  const visible = self || (canSee != null ? canSee : visibility === 'public');
  // Avatar = Identitaet (wie in Suche/Freunden/Live auch bei privatem
  // Profil sichtbar); Banner + Links = Profilinhalt, nur wenn sichtbar.
  /* 145/9987: Bild-URL nur mit Route-sicherem Namen + echtem
     ETag - Alt-Username mit Leerzeichen/Unicode oder Alt-ETag
     mit Zeichen ergab eine kaputte URL (GET 404, kaputtes Bild
     statt Buchstaben). Sonst ehrlich Alt-Pfad/kein Bild. */
  const mediaName145 = /^[A-Za-z0-9._-]+$/.test(String(u.username || ''))
    ? u.username : null;
  const mediaVer145 = (v) => /^[a-f0-9]{8,64}$/.test(String(v || '')) ? v : null;
  const avatarUrl = mediaName145 && mediaVer145(u._avatar_version)
    ? `/api/profile/avatar/${mediaName145}?v=${mediaVer145(u._avatar_version)}`
    : safeOwnAvatarUrl(u);
  const base = {
    id: u.id, username: safeAltUsername(u.username) || 'entfernter-nutzer', display_name: safeDisplayName(u), // Snapshot 70 (2476)
    bio: visible ? safeBio(u) : '',
    avatar_url: avatarUrl,
    banner_url: visible && mediaName145 && mediaVer145(u._banner_version)
      ? `/api/profile/banner/${mediaName145}?v=${mediaVer145(u._banner_version)}` : null,
    profile_links: visible ? parseProfileLinks(u._profile_links_json) : [],
    visibility,
    // 103: Test-Bots sind oeffentlich als Bot erkennbar.
    is_test_bot: strictFlag(u.is_test_bot),
    // Snapshot 68 (KI8, 2276): Stadt aus Altbestand nicht roh.
    city: self ? safeCity(u.city) : null, /* 110/6444 Stadt fremd nur Dating-Swipe, nie Profil/Suche/Feed */
    // 121/7568: Standort-Opt-in ist selbst eine Standort-Info -
    // fremd nie (grob nur Dating-Swipe), eigenes Konto echt.
    // 122/7661: Bot auch im eigenen /me nie Standort-Opt-in
    // (Alt-Stand 1 zeigte sonst Bot-Stadt-Opt-in als echt).
    show_city: self && !strictFlag(u.is_test_bot) ? showCity : false,
    show_distance: self && !strictFlag(u.is_test_bot) ? showDistance : false,
    created_at: u.created_at,
  };
  if (self) {
    // 90/4463+4470: Rang einmal rechnen, nur fuer das eigene Konto -
    // fremde Payloads enthalten nie role/can_admin/admin_mode,
    // Admin ist oeffentlich nicht erkennbar.
    const role = roleOf(u), rank = ROLES[role], modeOn = adminModeOn(u);
    Object.assign(base, {
      email: u.email, birthdate: u.birthdate,
      email_verified: verifiedAt(u), // 92/4662 echt aus DB, kein Fake-Haken
      terms_accepted_at: presentTs(u.terms_accepted_at) ? u.terms_accepted_at : null, // 146/10002 nur eigenes Konto
      can_moderate: rank >= ROLES.moderator && (rank < ROLES.admin || modeOn), // 89: Modus-Aus sperrt nur Haupt-Admin, nicht Moderatoren
      can_admin: rank >= ROLES.admin && modeOn, // Snapshot 88: Admin aus DB + Modus an
      // 95/Zusatz: Chat-Contract (chatrooms.js/chat.js lesen diese
      // Namen) - Haupt-Admin darf auch in der Moderations-Ansicht
      // eines Raums (z. B. Allgemein, nicht "joined") senden/
      // aufnehmen; Aufnehmen darf dafuer nicht grau sein. Nur
      // eigenes Konto, fremde Payloads bleiben ohne Rang/Admin.
      can_moderate_global: rank >= ROLES.moderator && (rank < ROLES.admin || modeOn),
      can_admin_global: rank >= ROLES.admin && modeOn,
      can_send_chat_room_voice: true,
      admin_can_send_without_joining: isMainAdmin(u) && modeOn,
      // 110/6456: admin_mode nur Haupt-Admin (DB) - kein
      // false-Feld an alle, das wie ein Schalter-Stand aussieht.
      ...(isMainAdmin(u) ? { admin_mode: modeOn } : {}),
      role, // Snapshot 42: eigener Rang nur fuer das eigene Konto
      // 93/4766: Premium nur Extra, Basis gratis, Echtgeld ehrlich aus.
      premium_extras_only: true, premium_required_for_basic: false,
      real_money_topup_enabled: false,
      // 130/8468: nur eigenes Konto (fremd nie), DB-Stand.
      friend_invite_dismissed: strictFlag(u.friend_invite_dismissed),
    });
  }
  return base;
}

// ---------- email ----------
const envTrim = (env, name) => (typeof env?.[name] === 'string' ? env[name].trim() : '');
// Snapshot 58 (KI8, 1275): APP_ORIGIN strikt als Origin (https oder
// http nur lokal, keine Zugangsdaten/Pfad/Query/Hash) - vorher galt
// z. B. https://user:pass@host/pfad als bereit, der Mail-Link zeigte
// dann auf einen falschen Pfad und CSRF passte nie zur Origin.
function canonicalAppOrigin(env) {
  const raw = envTrim(env, 'APP_ORIGIN').replace(/\/+$/, '');
  if (!raw) return null;
  try {
    const u = new URL(raw);
    const local = ['localhost', '127.0.0.1', '[::1]'].includes(u.hostname);
    if (u.username || u.password || u.search || u.hash) return null;
    if (u.pathname !== '/' && u.pathname !== '') return null;
    if (u.protocol !== 'https:' && !(u.protocol === 'http:' && local)) return null;
    return u.origin;
  } catch { return null; }
}
function emailConfigured(env) {
  return !!(envTrim(env, 'BREVO_API_KEY') || envTrim(env, 'RESEND_API_KEY'))
    && isEmail(norm(envTrim(env, 'EMAIL_FROM'))); // 145/9904
}
// Snapshot 54 (KI8): ehrliche E-Mail-Bereitschaft fuer Health - ohne
// gueltige APP_ORIGIN (https oder lokales Dev) wuerde die Registrierung
// mit 503 enden, Health darf dann nicht email_verification:true melden.
function emailReady(env) {
  return emailConfigured(env) && !!canonicalAppOrigin(env);
}
async function sendEmail(env, to, subject, html, text) { // 147/KI9 Text-Teil
  // 124/7885: nie Mail an ausgedachte .invalid-Adressen (Test-
  // Bots) - unzustellbar, Brevo-Bounce/Kontingent, keine private
  // Adresse in Mails. Aufrufer melden ehrlich/ generisch.
  // 145/9904: Alt-DB-E-Mail mit Leerzeichen/Grossbuchstaben/
  // Punkt am Ende (' Chef @Example.DE. ') fand Resend/Reset
  // per NORM_SQL, ging aber roh an Brevo = unzustellbar,
  // Konto nie bestaetigbar. Kanonisch senden wie Register.
  to = norm(to);
  if (/\.invalid$/i.test(to)) {
    const e = new Error('email_rejected');
    e.reason107 = 'email_rejected'; e.retryable107 = false; throw e;
  }
  // Snapshot 58 (KI8, 1276): Timeout wie legacy.js - ein haengender
  // Mail-Anbieter darf Registrierung/Reset nicht endlos blockieren.
  // 106: EIN Retry bei transientem Fehler (Netz/Timeout/429/5xx),
  // sonst wurde aus einem Brevo-Schluckauf 'Server nicht
  // erreichbar' + Konto-Rollback. 4xx (Key/Absender falsch) ist
  // nicht transient: sofort ehrlich fehlschlagen, kein Retry.
  // 6 s je Versuch haelt die Gesamtzeit unter Frontend-Timeouts.
  const brevoKey = envTrim(env, 'BREVO_API_KEY'), resendKey = envTrim(env, 'RESEND_API_KEY');
  const from = norm(envTrim(env, 'EMAIL_FROM')); // 145/9904
  const attempt = brevoKey
    ? () => fetch('https://api.brevo.com/v3/smtp/email', {
        method: 'POST', signal: AbortSignal.timeout(6000),
        headers: { 'api-key': brevoKey, 'content-type': 'application/json' },
        body: JSON.stringify({ sender: { email: from, name: 'Flivanto' }, to: [{ email: to }], subject, htmlContent: html, ...(text ? { textContent: text } : {}) }), // 147/KI9
      })
    : resendKey
      ? () => fetch('https://api.resend.com/emails', {
          method: 'POST', signal: AbortSignal.timeout(6000),
          headers: { authorization: `Bearer ${resendKey}`, 'content-type': 'application/json' },
          body: JSON.stringify({ from, to, subject, html, ...(text ? { text } : {}) }), // 147/KI9
        })
      : null;
  if (!attempt) { const e = new Error('email_not_configured');
    e.reason107 = 'email_not_configured'; e.retryable107 = false; throw e; }
  let lastErr = null;
  for (let i = 0; i < 2; i++) {
    try {
      const r = await attempt();
      if (r.ok) return;
      // 107/6161: echten Grund klassifizieren statt pauschal
      // 'Server nicht erreichbar' - 401/403 = Anbieter-Key/
      // Berechtigung (Retry sinnlos), andere 4xx = Absender/
      // Empfaenger abgelehnt (Retry sinnlos), 429/5xx transient.
      lastErr = new Error(brevoKey ? 'brevo_failed' : 'resend_failed');
      lastErr.status107 = r.status;
      lastErr.reason107 = (r.status === 401 || r.status === 403)
        ? 'email_provider_auth'
        : (r.status === 429 || r.status >= 500)
          ? 'email_temporarily_unavailable' : 'email_rejected';
      lastErr.retryable107 = r.status === 429 || r.status >= 500;
      if (!lastErr.retryable107) throw lastErr;
    } catch (e) {
      if (e === lastErr) throw e; // nicht-transientes 4xx
      lastErr = e; // Netz/Timeout: transient
      lastErr.reason107 = 'email_temporarily_unavailable';
      lastErr.retryable107 = true;
    }
    if (i === 0) await new Promise((res) => setTimeout(res, 350));
  }
  throw lastErr || new Error('email_failed');
}
const escapeHtml = (s) => String(s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
// Snapshot 50: JSON in <script> muss </script> im Wert entschaerfen -
// JSON.stringify allein liess ?token=</script><script>... als
// reflektiertes XSS auf der App-Origin durch (beide Mail-Seiten).
const scriptJson = (v) => JSON.stringify(v).replace(/[<>&\u2028\u2029]/g,
  (c) => '\\u' + c.charCodeAt(0).toString(16).padStart(4, '0'));
const LANDING_CSP = "default-src 'none'; script-src 'unsafe-inline'; style-src 'unsafe-inline'; connect-src 'self'; frame-ancestors 'none'; base-uri 'none'; form-action 'self'";

async function issueEmailToken(env, user, purpose) {
  const token = randomToken();
  const tokenHash = await sha256hex(token);
  const insertToken138 = () => insertRow137(env, 'email_tokens',
    ['user_id', 'purpose', 'token_hash', 'expires_at'],
    [user.id, purpose, tokenHash, addMs(TOKEN_HOURS * 3600e3)],
    ['id', 'user_id', 'purpose', 'token_hash', 'expires_at', 'used_at', 'created_at']); // 137/9107
  let res;
  try { res = await insertToken138(); }
  catch { await ensureAuthTables(env, true); // 138/9206 Drop-nach-Ready
    res = await insertToken138(); }
  const row = await first(env, 'SELECT id FROM email_tokens WHERE token_hash=?1', tokenHash)
    .catch(() => null);
  return { token, id: row?.id ?? res.meta?.last_row_id, tokenHash };
}
async function mailTokenLink(env, user, purpose) {
  // 124/7885: kein Mail-Token an Test-Bots/.invalid, auch wenn
  // ein kuenftiger Aufrufer den Guard vergisst (Reset/Resend
  // pruefen schon; Bot-Zugang nur per Seed-Rotation).
  if (strictFlag(user?.is_test_bot)
      || /\.invalid$/i.test(norm(user?.email))) { // 145/9904
    const e = new Error('email_rejected');
    e.reason107 = 'email_rejected'; e.retryable107 = false; throw e;
  }
  // Snapshot 49: alten Link erst nach erfolgreichem Versand entwerten.
  // Vorher loeschte issueEmailToken ihn sofort - schlug der Versand
  // fehl, war der alte Link tot und der neue nie angekommen.
  const { token, id, tokenHash } = await issueEmailToken(env, user, purpose);
  // 138/9207: id NULL (Alt) machte id<>? wirkungslos, alte
  // Links blieben gueltig - per Hash abgrenzen.
  const dropOthers = () => run(env,
    'DELETE FROM email_tokens WHERE user_id=?1 AND purpose=?2 AND used_at IS NULL AND token_hash<>?3',
    user.id, purpose, tokenHash);
  // 144/9804: Aufraeumen alter Links darf nie den schon erfolgten
  // Versand/Dev-Token kippen (Register rollte das Konto zurueck,
  // obwohl die Mail raus war). Heal+Retry, dann ehrlich weiter -
  // ein alter Link laeuft spaetestens nach TOKEN_HOURS ab.
  const dropOthersSafe144 = async () => { try { await dropOthers(); }
    catch { try { await ensureAuthTables(env, true); await dropOthers(); } catch { /* alter Link bleibt bis Ablauf */ } } };
  if (env.DEV_MODE === '1' && !emailConfigured(env)) { await dropOthersSafe144(); return token; } // local dev: no mail sent
  // Snapshot 50/58: ohne strikt gueltige APP_ORIGIN (canonicalAppOrigin)
  // waere der Mail-Link relativ/falsch - ehrlich fehlschlagen (alter
  // Link bleibt, s. u.) statt ein nie bestaetigbares Konto zu erzeugen.
  const origin = canonicalAppOrigin(env);
  if (!origin) { const e = new Error('app_origin_not_configured');
    e.reason107 = 'email_not_configured'; e.retryable107 = false;
    // 143/9703: nie angekommener Token darf nicht als Orphan
    // stehen bleiben (recentMailToken sperrte den Haupt-Admin
    // sonst 10 Min. fuer einen Link, den niemand bekam).
    try { await run(env, 'DELETE FROM email_tokens WHERE token_hash=?1', tokenHash); } catch { /* egal */ }
    throw e; } // 107/6161
  const path = purpose === 'verify' ? '/api/verify-email' : '/api/password-reset/confirm-page';
  const link = `${origin}${path}?token=${encodeURIComponent(token)}`;
  const subject = purpose === 'verify'
    ? 'Flivanto – Bitte bestätige deine E-Mail-Adresse'
    : 'Flivanto – Passwort zurücksetzen';
  const text = purpose === 'verify'
    ? 'Bestätige deine E-Mail-Adresse, danach bist du direkt in der App angemeldet:'
    : 'Setze dein Passwort zurück – danach bist du auf diesem Gerät direkt angemeldet, alle anderen Geräte werden abgemeldet:';
  // 147/KI9: Name kann leer sein ('Hallo ,'), Fremd-Anforderung
  // ehrlich ignorierbar, Text-Teil fuer Mail-Clients ohne HTML.
  // No postal address in outgoing mail (owner privacy rule).
  const greet147 = String(user.display_name || '').trim();
  const ignore147 = purpose === 'verify'
    ? 'Wenn du dich nicht bei Flivanto registriert hast, ignoriere diese Mail einfach – ohne Klick passiert nichts.'
    : 'Wenn du kein neues Passwort angefordert hast, ignoriere diese Mail – dein Passwort bleibt unverändert.';
  try {
    await sendEmail(env, user.email, subject,
      `<p>Hallo${greet147 ? ' ' + escapeHtml(greet147) : ''},</p><p>${text}</p><p><a href="${link}">${link}</a></p><p>Der Link gilt ${TOKEN_HOURS} Stunden und funktioniert nur einmal.</p><p>${ignore147}</p><p>Flivanto Beta (18+) · flivanto.pages.dev – noch keine eigene Domain.</p>`,
      `Hallo${greet147 ? ' ' + greet147 : ''},\n\n${text}\n${link}\n\nDer Link gilt ${TOKEN_HOURS} Stunden und funktioniert nur einmal.\n${ignore147}\n\nFlivanto Beta (18+) · flivanto.pages.dev – noch keine eigene Domain.`);
  } catch (e) {
    // Neuer Token ist nie angekommen: weg damit, alter Link bleibt.
    try { await run(env, 'DELETE FROM email_tokens WHERE token_hash=?1', tokenHash); } catch { /* egal */ }
    throw e;
  }
  await dropOthersSafe144(); // 144/9804 s. oben
  return token;
}

// 147/KI9: Willkommens-Mail erst nach echter Bestaetigung (einmalig,
// Aufrufer nur bei vorher unbestaetigt), nie an Bots/.invalid
// (sendEmail-Guard), keine private Adresse, ehrlich Beta/18+/
// keine eigene Domain/Push gibt es noch nicht. Fehler nie fatal:
// Bestaetigung+Login duerfen an Brevo nicht scheitern.
async function sendWelcomeMail147(env, user) {
  if (!user || strictFlag(user.is_test_bot) || !emailConfigured(env)) return;
  const greet = String(user.display_name || '').trim();
  const origin = canonicalAppOrigin(env) || 'https://flivanto.pages.dev';
  await sendEmail(env, user.email, 'Willkommen bei Flivanto',
    `<p>Hallo${greet ? ' ' + escapeHtml(greet) : ''},</p><p>Willkommen bei Flivanto – deine E-Mail ist bestätigt und du bist direkt in der App angemeldet.</p><p>Flivanto ist eine Beta nur für Erwachsene (18+): Dating, Chat, Live und Spiele. Android: APK auf der Startseite. iOS: Safari → Teilen → Zum Home-Bildschirm. Noch keine eigene Domain: <a href="${origin}">${origin.replace('https://', '')}</a>. Push-Benachrichtigungen gibt es noch nicht.</p><p>Gib Passwörter und Codes nie an andere weiter – Flivanto fragt im Chat nie danach.</p>`,
    `Hallo${greet ? ' ' + greet : ''},\n\nWillkommen bei Flivanto – deine E-Mail ist bestätigt und du bist direkt in der App angemeldet.\n\nFlivanto ist eine Beta nur für Erwachsene (18+): Dating, Chat, Live und Spiele. Android: APK auf der Startseite. iOS: Safari -> Teilen -> Zum Home-Bildschirm. Noch keine eigene Domain: ${origin}. Push-Benachrichtigungen gibt es noch nicht.\n\nGib Passwörter und Codes nie an andere weiter – Flivanto fragt im Chat nie danach.`);
}

// ---------- request parsing / CSRF ----------
// Snapshot 53 (KI2): groessere Kappe nur fuer die zwei Profilbild-
// POSTs (Base64), alle anderen Routen bleiben bei MAX_BODY.
// 141/9561: JSON.parse laesst bei doppelten Schluesseln still
// den letzten Wert gewinnen ({"login":"Alice","login":"Bob"}
// loggte als Bob ein, {"count":1,"count":50} seedete/loeschte
// 50). Scanner laeuft erst auf gueltigem JSON, kennt Strings/
// Escapes (Klammern im Text kein Fehlalarm) und dekodiert
// Schluessel (log\u0069n = login), auch verschachtelt.
function hasDupJsonKeys141(text) {
  const stack = []; let i = 0;
  while (i < text.length) {
    const ch = text[i];
    if (ch === '"') {
      let j = i + 1;
      while (j < text.length && text[j] !== '"') { if (text[j] === '\\') j++; j++; }
      const top = stack[stack.length - 1];
      if (top && top.obj && top.expectKey) {
        let key; try { key = JSON.parse(text.slice(i, j + 1)); } catch { key = text.slice(i, j + 1); }
        if (top.keys.has(key)) return true;
        top.keys.add(key); top.expectKey = false;
      }
      i = j + 1; continue;
    }
    if (ch === '{') stack.push({ obj: true, keys: new Set(), expectKey: true });
    else if (ch === '[') stack.push({ obj: false });
    else if (ch === '}' || ch === ']') stack.pop();
    else if (ch === ',') { const top = stack[stack.length - 1];
      if (top && top.obj) top.expectKey = true; }
    i++;
  }
  return false;
}
async function readBody(req, maxBody = MAX_BODY) {
  const len = Number(req.headers.get('content-length') || 0);
  if (len > maxBody) return { error: fail(413, 'body_too_large', 'Anfrage zu groß.') };
  // Snapshot 52 (KI7): Body gestreamt mit harter Kappe lesen - vorher
  // lud req.text() einen Body ohne Content-Length erst komplett in
  // den Speicher und pruefte die Groesse erst danach.
  let text = '';
  if (req.body && typeof req.body.getReader === 'function') {
    const reader = req.body.getReader();
    const chunks = []; let total = 0;
    for (;;) {
      const { done, value } = await reader.read();
      if (done) break;
      total += value.byteLength;
      if (total > maxBody) { try { await reader.cancel(); } catch { /* egal */ }
        return { error: fail(413, 'body_too_large', 'Anfrage zu groß.') }; }
      chunks.push(value);
    }
    const buf = new Uint8Array(total); let off = 0;
    for (const c of chunks) { buf.set(c, off); off += c.byteLength; }
    text = new TextDecoder().decode(buf);
  } else {
    text = await req.text();
    if (enc.encode(text).length > maxBody) return { error: fail(413, 'body_too_large', 'Anfrage zu groß.') };
  }
  if (!text) return { body: {} };
  // Snapshot 48: Body muss ehrlich JSON sein (leerer Body bleibt ok,
  // z. B. Logout ohne Payload).
  const ctype = (req.headers.get('content-type') || '').split(';')[0].trim().toLowerCase();
  if (ctype !== 'application/json') return { error: fail(415, 'unsupported_media_type', 'Bitte JSON senden.') };
  try {
    const body = JSON.parse(text);
    // Snapshot 45: null/Array/Zahl sind kein gueltiger Body - ehrlich
    // 400 statt 500 durch body.<feld> auf null.
    if (!body || typeof body !== 'object' || Array.isArray(body)) {
      return { error: fail(400, 'invalid_json', 'Ungültige Anfrage.') };
    }
    // 141/9561: doppelte Angabe ehrlich 400, nichts passiert
    // (kein Login/Seed/Delete/Senden mit dem letzten Wert).
    if (hasDupJsonKeys141(text))
      return { error: fail(400, 'invalid_json', 'Ungültige Anfrage: eine Angabe steht doppelt. Es wurde nichts ausgeführt.') };
    return { body };
  } catch { return { error: fail(400, 'invalid_json', 'Ungültige Anfrage.') }; }
}
function csrfOk(req, env) {
  // Mutations need a custom header (simple cross-site forms cannot set it)
  // and, when an Origin is present, it must match APP_ORIGIN / own origin.
  if (req.headers.get('x-flivanto-csrf') !== '1') return false;
  // Snapshot 49: wie legacy/chatrooms - cross-site Fetch-Metadata
  // ablehnen, auch wenn ein Origin-Header fehlt/uneindeutig ist.
  if (req.headers.get('sec-fetch-site') === 'cross-site') return false;
  const allowed = new Set([new URL(req.url).origin]);
  const canonical = canonicalAppOrigin(env);
  if (canonical) allowed.add(canonical);
  const origin = req.headers.get('origin');
  if (origin) return allowed.has(origin.replace(/\/$/, ''));
  // Snapshot 55 (KI8): ohne Origin zaehlt ein vorhandener Referer
  // (wie legacy.js) - fremde Herkunft wird abgelehnt statt ignoriert.
  const referer = req.headers.get('referer');
  if (referer) {
    try { return allowed.has(new URL(referer).origin); } catch { return false; }
  }
  return true;
}
// Snapshot 73 (KI8, 2772): Honeypot strikt leer - website:0/false/null
// ist ein ausgefuelltes Feld mit falschem Typ, kein leeres Honeypot.
const humanOk = (body) => body.human === true
  // 95/4970: Honeypot nur mit Leerzeichen (Autofill) ist leer, kein
  // falsches "Ich bin kein Roboter"; echter Inhalt bleibt Bot-Signal.
  && (body.website === undefined || (typeof body.website === 'string' && body.website.trim() === ''));
// 93/4768: Feld-Allowlist statt still ignorierter Angaben
// (admin/premium/captcha_token/...): Fake-Erfolg fuer eine Angabe,
// die es nicht gibt, ist verboten - ehrlich 400, nichts passiert.
const hasForeignField = (body, allowed) =>
  Object.keys(body).some((k) => !allowed.includes(k));
// 140/9465-9468: Query wie Body-Felder - unbekannt/doppelt
// ehrlich 400 statt still ignoriert (Fake-Filter, Seed/
// Delete ?count=1 wirkte als 50, Cursor doppelt = erster).
function queryBad140(url, allowed = []) {
  if (!url?.searchParams) return false;
  const seen = new Set();
  for (const k of url.searchParams.keys()) {
    if (seen.has(k) || !allowed.includes(k)) return true;
    seen.add(k);
  }
  return false;
}
// 96/5063+97/5162: SQL-Spiegel von strictFlag - auch '+2'/'2e0'/
// '1.00' ist gesetzt (vorher loeschte die Router-Normalisierung
// solche Flags auf 0: Admin/Floor weg, Bann aufgehoben).
const FLAG_SQL = (col) => {
  const t = `lower(trim(CAST(COALESCE(${col},'') AS TEXT)))`;
  return `((typeof(${col}) IN ('integer','real') AND ${col}>0)
  OR ${t} IN ('true','yes','ja','on','an','enabled','aktiv','y','active','wahr','t')
  OR ((${t} GLOB '[0-9]*' OR ${t} GLOB '+[0-9]*')
    AND ${t} NOT GLOB '*[^0-9.+eE-]*' AND ${t} NOT GLOB '*[0-9][+-]*'
    AND ${t} NOT GLOB '*.*.*'
    AND length(${t})-length(replace(${t},'e',''))<=1
    AND CAST(${col} AS REAL)>0))`;
};
// 97/5161: DB-Schreibweisen normalisieren (Vollbreite, Zero-Width,
// Leerzeichen) - Login fand sonst ein Alt-Konto mit Vollbreite-
// Username/E-Mail nie, obwohl die Eingabe normalisiert war.
const NORM_SQL = (col) => {
  let e = `CAST(COALESCE(${col},'') AS TEXT)`;
  // 100/5461: auch NBSP/Unicode-Leerzeichen in Alt-DB (JS-\s
  // kennt sie, SQL-trim/replace(' ') nicht) - Login fand sonst
  // 'mr\u00a0flammenfurz' nie.
  for (const cp of [173, 1564, 6158, 8203, 8204, 8205, 8206, 8207, 8288, 65279,
    160, 8194, 8195, 8196, 8197, 8198, 8199, 8200, 8201, 8202, 8239, 8287, 12288,
    8234, 8235, 8236, 8237, 8238, 8294, 8295, 8296, 8297]) // 102/5661
    e = `replace(${e},char(${cp}),'')`;
  const fw = (from, to) => { e = `replace(${e},'${from}','${to}')`; };
  for (let i = 0; i < 26; i++) {
    fw(String.fromCharCode(0xff41 + i), String.fromCharCode(97 + i));
    fw(String.fromCharCode(0xff21 + i), String.fromCharCode(97 + i));
  }
  for (let i = 0; i < 10; i++) fw(String.fromCharCode(0xff10 + i), String(i));
  fw('＠', '@'); fw('．', '.'); fw('＿', '_'); fw('－', '-');
  // 138/9205: SQLite lower() faltet nur ASCII - Alt-Username/
  // E-Mail mit Ä/Ö/Ü/À..Þ wurde nie gefunden (JS norm faltet).
  for (let cp = 0xc0; cp <= 0xde; cp++) { if (cp === 0xd7) continue;
    fw(String.fromCharCode(cp), String.fromCharCode(cp + 32)); }
  return `rtrim(lower(trim(replace(replace(${e},' ',''),char(9),''))),'.')`; // 102/5661 DB-E-Mail 'chef@example.de.' = Eingabe ohne Punkt
};
// Trenner-frei fuer Username-Vergleiche (mr_flammenfurz = mrflammenfurz).
const USERNAME_KEY_SQL = (col) =>
  `replace(replace(replace(${NORM_SQL(col)},'.',''),'_',''),'-','')`;
const usernameKey = (v) => norm(v).replace(/[._\-\s]/g, '');
// 97/5162: Rang auch '02'/'+2'/'2.00'/'.admin.' (roleNorm-Spiegel).
const ROLE_TEXT_SQL = (col) => `trim(lower(trim(COALESCE(${col},''))),'._- ')`;
const ROLE_NUM_SQL = (col, n) => {
  const t = ROLE_TEXT_SQL(col);
  return `((${t} GLOB '[0-9]*' OR ${t} GLOB '+[0-9]*')
    AND ${t} NOT GLOB '*[^0-9.+]*' AND ${t} NOT GLOB '*.*.*'
    AND CAST(${col} AS REAL)=${n})`;
};
/* 108/6257: SQL-Spiegel exakt MrFlammenfurz, keine Trenner. */
const MAIN_NAME_SQL = (col) => {
  let e = `CAST(COALESCE(${col},'') AS TEXT)`;
  for (const cp of [173, 1564, 6158, 8203, 8204, 8205, 8206, 8207,
    8288, 65279]) e = `replace(${e},char(${cp}),'')`;
  for (const ch of 'mrflaenuz') {
    const i = ch.charCodeAt(0) - 97;
    e = `replace(${e},'${String.fromCharCode(0xff41 + i)}','${ch}')`;
    e = `replace(${e},'${String.fromCharCode(0xff21 + i)}','${ch}')`;
  }
  return `lower(trim(${e}))`;
};
const MAIN_SQL = (alias) => `(${MAIN_NAME_SQL(`${alias}.username`)}='mrflammenfurz'
  AND (${FLAG_SQL(`${alias}.is_main_admin`)} OR ${FLAG_SQL(`${alias}.is_admin`)}
  OR ${ROLE_TEXT_SQL(`${alias}.role`)} IN
  ('admin','superadmin','super-admin','super_admin','super admin','administrator','hauptadmin','haupt-admin','haupt_admin','mainadmin','main_admin','main-admin')
  OR ${ROLE_NUM_SQL(`${alias}.role`, 2)} OR ${ROLE_NUM_SQL(`${alias}.role`, 3)}))`;

// ---------- auth ----------
// 146/10001-10002: Interessen-Chips (Vorlage) echt speichern -
// nur diese Begriffe, max. 10, in profiles.interests (Feld
// existiert, Profil/Dating lesen es). Kein Freitext/Fake.
const REGISTER_INTERESTS146 = ['Musik', 'Gaming', 'Sport', 'Reisen',
  'Filme', 'Kochen', 'Natur', 'Fotografie', 'Bücher', 'Technik',
  'Tiere', 'Tanzen'];
function parseRegisterInterests146(v) {
  if (v === undefined || v === null || v === '') return { ok: true, list: [] };
  const raw = Array.isArray(v) ? v
    : typeof v === 'string' ? v.split(',') : null;
  // 153/11910: Duplikate zaehlen einmal (11x Musik = 1 Interesse),
  // Roh-Cap 50 gegen Missbrauch, Limit gilt fuer eindeutige.
  if (!raw || raw.length > 50) return { ok: false };
  const list = [];
  for (const item of raw) {
    if (typeof item !== 'string') return { ok: false };
    const hit = REGISTER_INTERESTS146.find(
      (x) => x.toLowerCase() === item.trim().toLowerCase());
    if (!hit) return { ok: false };
    if (!list.includes(hit)) list.push(hit);
  }
  if (list.length > 10) return { ok: false };
  return { ok: true, list };
}
async function register(env, req, body) {
  // 146/10003: ?foo=1 wurde still ignoriert (Login gab ehrlich
  // 400) - Query-Angaben an Auth nie Fake-Erfolg.
  try { if (queryBad140(new URL(req.url)))
    return fail(400, 'register_field_unsupported', 'Diese Angabe gibt es bei der Registrierung nicht. Es wurde kein Konto angelegt.', { reason: 'register_field_unsupported', retryable: false, account_created: false }); } catch { /* URL kaputt: unten ehrlich */ }
  if (!humanOk(body)) return fail(403, 'human_required', 'Bitte bestätige: Ich bin kein Roboter.', { reason: 'human_required', retryable: false, account_created: false }); // 110/6466
  // Snapshot 86 (KI6, 4051): Stadt/Rang/Admin/Wallet/Verifizierung
  // sind Server-Sache - mitgesendete Werte wurden still ignoriert
  // und das Konto trotzdem angelegt (Fake-Erfolg fuer die Angabe).
  // Snapshot 90 (KI7, 4464): Premium/Admin-Modus ebenso - Premium
  // ist nur ein gekauftes Extra, nie Registrierungs-Angabe, und die
  // Basis bleibt gratis; still ignoriert waere ein Fake-Erfolg.
  // 92/4663: Allowlist statt Denylist - JEDE nicht vorgesehene
  // Angabe (admin/superadmin/premium_plan/plan/lat/lon/gps/age/
  // captcha_token/...) ehrlich ablehnen statt still zu ignorieren
  // und das Konto trotzdem anzulegen (Fake-Erfolg fuer die Angabe).
  // Nur "Ich bin kein Roboter" (human) + Honeypot, kein Captcha.
  if (Object.keys(body).some((k) => !['username', 'email', 'password',
    'display_name', 'birthdate', 'human', 'website', 'interests',
    'terms', 'referral_code'].includes(k))) // 146 terms+Invite echt
    return fail(400, 'register_field_unsupported', 'Stadt wird automatisch ermittelt; Rang, Admin, Premium, Standort und Guthaben kann man bei der Registrierung nicht setzen. Es wurde kein Konto angelegt.', { reason: 'register_field_unsupported', retryable: false, account_created: false }); // 110/6466
  // 146: AGB/Datenschutz echt - Zustimmung ist Pflicht
  // (18-120 prueft das Geburtsdatum unten), wird als
  // users.terms_accepted_at gespeichert, nie still
  // ignoriert. Kanonisch nur terms:true (Frontend+Backend
  // gleich, kein agb/terms_accepted-Alias). Invite nur
  // referral_code echt (KI7, Belohnung erst nach Mail-
  // Bestaetigung), fremde Angabe oben ehrlich 400.
  if (body.terms !== true)
    return fail(400, 'terms_required', 'Bitte AGB und Datenschutz lesen und zustimmen. Es wurde kein Konto angelegt.', { reason: 'terms_required', retryable: false, account_created: false });
  const interests146 = parseRegisterInterests146(body.interests);
  if (!interests146.ok)
    return fail(400, 'interests_invalid', 'Interessen: bitte nur die angebotenen Begriffe wählen (max. 10). Es wurde kein Konto angelegt.', { reason: 'interests_invalid', retryable: false, account_created: false });
  // Snapshot 48: strikt wie Profil-PATCH - keine Typ-Coercion
  // ({} wurde "[object Object]", Zahl-Passwort wurde Text) und kein
  // stilles Abschneiden ueberlanger Namen.
  if (!isStr(body.username) || !isStr(body.email) || !isStr(body.password)
      || (body.display_name !== undefined && !isStr(body.display_name)) || !isStr(body.birthdate)) { // 145/9906 null ist kein Name
    return fail(400, 'invalid_fields', 'Bitte alle Felder als Text eingeben. Es wurde kein Konto angelegt.', { reason: 'invalid_fields', retryable: false, account_created: false }); // 110/6466
  }
  const username = norm(body.username), email = norm(body.email);
  // 145/9906: display_name:"" wurde still zum Username, "   "
  // ehrlich 400 - inkonsistent/Fake. Weggelassen = Username
  // (API-Bestand), angegeben leer = invalid_name unten.
  const displayName = (body.display_name === undefined
    ? username : body.display_name).trim();
  const password = body.password;
  // 146 Zusatz Invite: Code optional, aber wenn angegeben echt
  // pruefen (kein stilles Ignorieren, keine Belohnung ohne
  // bestaetigte Registrierung - s. rewardReferral146).
  const refVals146 = [body.referral_code]
    .filter((v) => v !== undefined && v !== null && v !== '')
    .map((v) => (isStr(v) ? v.trim().toUpperCase() : null));
  if (refVals146[0] === null
      || (refVals146[0] && !/^[A-Z0-9-]{4,32}$/.test(refVals146[0])))
    return fail(400, 'referral_code_invalid', 'Invite-Code bitte als Text eingeben. Es wurde kein Konto angelegt.', { reason: 'referral_code_invalid', retryable: false, account_created: false });
  const referralCode146 = refVals146[0] || null;
  if (!isUsername(username)) return fail(400, 'invalid_username', 'Benutzername: 3-30 Zeichen, Buchstaben/Zahlen/._-', { reason: 'invalid_username', retryable: false, account_created: false }); // 110/6466
  if (isImpersonatingName(username) || isImpersonatingName(displayName, username)) return fail(400, 'username_reserved', 'Dieser Name ist reserviert. Bitte wähle einen anderen.', { reason: 'username_reserved', retryable: false, account_created: false }); // 110/6466
  if (!isEmail(email)) return fail(400, 'invalid_email', 'Bitte gültige E-Mail-Adresse eingeben.', { reason: 'invalid_email', retryable: false, account_created: false }); // 110/6466
  // 103: Test-Bot-Namen/-Domain nur fuer echte Test-Bots (Seed
  // durch Haupt-Admin), oeffentlich nicht registrierbar.
  // 110/6466: Bot-Name und .invalid-Mail getrennt ehrlich melden
  // (vorher meldete eine .invalid-Mail faelschlich 'Name reserviert').
  if (/^testbot\d*$/i.test(username.replace(/[._\- ]/g, '')))
    return fail(400, 'username_reserved', 'Dieser Name ist reserviert. Bitte wähle einen anderen.',
      { reason: 'username_reserved', retryable: false, account_created: false });
  if (/\.invalid$/i.test(email))
    return fail(400, 'invalid_email', 'Ausgedachte .invalid-Adressen sind nur für Test-Bots. Bitte eine echte E-Mail-Adresse eingeben. Es wurde kein Konto angelegt.',
      { reason: 'invalid_email', retryable: false, account_created: false });
  if (!displayName || [...displayName].length > 50 || hasControlChars(displayName) || !hasVisibleBase149(displayName)) return fail(400, 'invalid_name', 'Name: bitte 1 bis 50 sichtbare Zeichen.', { reason: 'invalid_name', retryable: false, account_created: false }); // 110/6466
  // 133/8765: 🤖 nur echte Test-Bots/Test-Profile, nie Registrierung.
  // 142/9667: auch 'x🤖 Bot' - Normale nie als Bot erkennbar.
  if (displayName.includes('🤖')) return fail(400, 'invalid_name', '🤖 nur für Test-Bots.', { reason: 'invalid_name', retryable: false, account_created: false });
  // Snapshot 51: kein rechtsextremer/pornografischer/CSAM-Name bei der
  // Registrierung (nur ablehnen - noch kein Konto, keine Verwarnung).
  if (classifyText(username + ' ' + displayName, 'profile').action !== 'allow')
    return fail(400, 'name_not_allowed', 'Dieser Name ist in Flivanto nicht erlaubt. Bitte wähle einen anderen Namen.', { reason: 'name_not_allowed', retryable: false, account_created: false }); // 110/6466
  if (newPasswordBad148(password)) return fail(400, 'weak_password', 'Passwort mindestens 8 Zeichen und nicht nur Leerzeichen.', { reason: 'weak_password', retryable: false, account_created: false }); // 110/6466 + 148/10202
  const age = ageFromBirthdate(body.birthdate);
  if (age === null) return fail(400, 'invalid_birthdate', 'Bitte gültiges Geburtsdatum eingeben.', { reason: 'invalid_birthdate', retryable: false, account_created: false }); // 110/6466
  if (age < 18 || age > 120) return fail(403, 'age_not_eligible', 'Flivanto ist nur für Personen von 18 bis 120 Jahren.', { reason: 'age_not_eligible', retryable: false, account_created: false }); // 110/6466
  // City: server-side only. Body city is ignored on purpose.
  const devHost = ['localhost', '127.0.0.1', '[::1]'].includes(new URL(req.url).hostname);
  // Snapshot 52 (KI7): DEV_CITY nur lokal im Dev-Modus - eine falsch
  // gesetzte Produktions-Variable darf die Auto-Stadt nicht ersetzen.
  // 106: cf.city fehlt auf manchen Netzen/Geraeten, obwohl der
  // Server Region/Land kennt - das gab 503 und im Frontend
  // 'Server nicht erreichbar', Registrierung war unmoeglich.
  // Fallback bleibt rein server-erkannt (nie Client-Angabe) und
  // privat wie die Stadt (Opt-in-Anzeige unveraendert).
  const city = [...String(req.cf?.city || req.cf?.region || req.cf?.country
    || (env.DEV_MODE === '1' && devHost ? env.DEV_CITY : '') || '').trim()].slice(0, 80).join(''); // 108/6266 + 148/10201 Codepoints, kein halbes Surrogat
  if (!city) return fail(503, 'city_not_detected', 'Deine Stadt konnte nicht automatisch ermittelt werden. Es wurde kein Konto angelegt, bitte gleich noch einmal versuchen.',
    { reason: 'city_not_detected', retryable: true, retry_after_seconds: 30, account_created: false }); // 107/6161
  try { await ensureAuthTables(env); await ensureWalletTables(env); } catch { /* ehrlicher Fehler unten */ }
  // 106: DB-/Limit-Fehler ehrlich 503 retryable statt 500
  // 'Interner Fehler' (Frontend: 'Server nicht erreichbar').
  let existing;
  try {
    if (!(await limitBy(env, req, 'register', email, 5, 3600))) return fail(429, 'rate_limited', 'Zu viele Versuche. Bitte später erneut.', { reason: 'rate_limited', retryable: true, retry_after_seconds: retryAfterWindow153(3600), account_created: false }); // 107/6161
    if (!(await limitBy(env, req, 'register-ip', '', 20, 3600))) return fail(429, 'rate_limited', 'Zu viele Versuche. Bitte später erneut.', { reason: 'rate_limited', retryable: true, retry_after_seconds: retryAfterWindow153(3600), account_created: false });
    const existingQuery138 = () => first(env, `SELECT id FROM users WHERE ${USERNAME_KEY_SQL('username')}=?1 OR ${NORM_SQL('email')}=?2`, usernameKey(username), email); // 93+97/5161
    try { existing = await existingQuery138(); }
    catch { await ensureAuthTables(env, true); await ensureWalletTables(env, true);
      existing = await existingQuery138(); } // 138/9206 Drop-nach-Ready
  } catch (e) {
    console.error('register db', e && e.message);
    return fail(503, 'temporarily_unavailable', 'Registrierung gerade nicht möglich (Datenbank). Es wurde kein Konto angelegt, bitte gleich noch einmal versuchen.',
      { reason: 'database_unavailable', retryable: true, retry_after_seconds: 30, account_created: false }); // 107/6161
  }
  const devMode = env.DEV_MODE === '1';
  // Snapshot 55 (KI8): ungueltige APP_ORIGIN (z. B. http ohne
  // localhost) ehrlich VOR dem Anlegen als 503 melden statt erst
  // nach dem Insert am Mail-Versand zu scheitern (email_failed).
  // 110/6466: Duplikat zuerst ehrlich melden - sonst bekam ein
  // bereits registrierter Name bei deaktivierter Mail den falschen
  // Grund email_not_configured und erst nach Mail-Aktivierung 409.
  if (existing) return fail(409, 'already_registered', 'Benutzername oder E-Mail ist bereits registriert.', { reason: 'already_registered', retryable: false, account_created: false }); // 107/6161
  if ((!emailConfigured(env) && !devMode) || (emailConfigured(env) && !emailReady(env)))
    return fail(503, 'email_not_configured', 'E-Mail-Bestätigung ist noch nicht aktiviert. Es wurde kein Konto angelegt.',
      { reason: 'email_not_configured', retryable: false, account_created: false }); // 107/6161
  let inviter146 = null;
  if (referralCode146) {
    try {
      await ensureZusatz146(env);
      inviter146 = await first(env,
        `SELECT u.* FROM invite_codes146 c JOIN users u ON u.id=c.user_id
         WHERE c.code=?1`, referralCode146);
    } catch { inviter146 = null; }
    if (!inviter146 || strictFlag(inviter146.is_test_bot)
        || !verifiedAt(inviter146)
        || (strictFlag(inviter146.is_banned) && !isMainAdminName(inviter146)) /*153/12204 Hauptadmin geschuetzt*/
        || (activeSuspensionUntil(inviter146) && !isMainAdminName(inviter146)) /*153/12285*/
        || presentTs(inviter146.deactivated_at))
      return fail(400, 'referral_code_invalid', 'Dieser Invite-Code ist nicht gueltig. Es wurde kein Konto angelegt.', { reason: 'referral_code_invalid', retryable: false, account_created: false });
  }
  const passwordHash = await hashPassword(password);
  let user;
  try {
    // 105: fremde NOT-NULL-Spalten der Alt-users mit Typ-Default
    // fuellen (wie profiles/wallets), sonst Register/Seed 503.
    const termsAt146 = nowIso();
    const insertUser138 = () => insertRow137(env, 'users',
      ['username', 'display_name', 'email', 'password_hash', 'birthdate', 'city', 'terms_accepted_at'],
      [username, displayName, email, passwordHash, parseBirthdate(body.birthdate).iso, city, termsAt146],
      USER_KNOWN_COLS105); // 137/9106 Extra-NOT-NULL + Alt-id ohne PK
    let res;
    try { res = await insertUser138(); }
    // 147/10101: Schema-Trigger meldet die Race als
    // login_identity_taken137, nicht als UNIQUE - sonst
    // Heal+Retry und am Ende 503 'Datenbank' statt 409.
    catch (e0) { if (/unique|login_identity_taken/i.test(String(e0?.message || ''))) throw e0;
      await ensureAuthTables(env, true); res = await insertUser138(); } // 138/9206
    const id = res.meta?.last_row_id;
    try {
      user = await first(env,
        'SELECT * FROM users WHERE username=?1 AND email=?2 ORDER BY id DESC LIMIT 1',
        username, email) || await first(env, 'SELECT * FROM users WHERE id=?1', id);
      if (!user?.id) throw new Error('user_missing_after_register');
      // 143/9702: Race zweier Registrierungen mit Trenner-
      // Variante (race-user + raceuser) - Vorab-Check sah noch
      // kein Konto, Unique-Index kennt nur die exakte Schreib-
      // weise, beide Konten entstanden. Nach dem Insert gilt:
      // aeltere Zeile (kleinere id) gewinnt, die eigene wird
      // ehrlich zurueckgenommen (409 unten per unique).
      // 144/9802: gleiche Race ueber die E-Mail (Alt-users ohne
      // UNIQUE(email)): zwei Registrierungen, verschiedene Namen,
      // gleiche E-Mail entstanden beide (201/201). Aeltere Zeile
      // gewinnt auch hier, Verlierer nimmt sich zurueck (409).
      const dup143 = await first(env,
        `SELECT id FROM users WHERE (${USERNAME_KEY_SQL('username')}=?1
          OR ${NORM_SQL('email')}=?3)
          AND id IS NOT NULL AND id<?2 LIMIT 1`,
        usernameKey(username), user.id, email).catch(() => null);
      if (dup143) {
        await run(env, 'DELETE FROM referrals146 WHERE invitee_id=?1', user.id).catch(() => {});
        await run(env, 'DELETE FROM users WHERE id=?1', user.id).catch(() => {});
        throw new Error('unique username_key race143');
      }
      try { await insertRowWithDefaults(env, 'wallets',
        ['user_id', 'coins', 'diamonds'], [user.id, 0, 0]); }
      catch (e3) { await ensureWalletTables(env, true); // 137 Force-Heal+Retry
        await insertRowWithDefaults(env, 'wallets',
          ['user_id', 'coins', 'diamonds'], [user.id, 0, 0]); }
      // 146/10002: Interessen echt in profiles.interests -
      // scheitert das Speichern, wird das Konto unten ehrlich
      // zurueckgenommen statt Erfolg zu faken.
      if (interests146.list.length) {
        const saveInterests146 = async () => {
          try {
            await insertRow137(env, 'profiles', ['user_id', 'interests'],
              [user.id, interests146.list.join(', ')],
              ['user_id', 'interests', 'looking_for', 'gender',
               'dating_visible', 'dating_suspended', 'account_visibility',
               'show_city', 'show_distance', 'is_visible', 'coarse_lat',
               'coarse_lon', 'last_active_at', 'location_updated_at',
               'dating_profile_created_at', 'dating_bio', 'dating_photos',
               'activity_read_at']);
          } catch (e4) {
            if (!/unique/i.test(String(e4?.message || ''))) throw e4;
            await run(env, 'UPDATE profiles SET interests=?1 WHERE user_id=?2',
              interests146.list.join(', '), user.id);
          }
          const saved146 = await first(env,
            'SELECT interests FROM profiles WHERE user_id=?1', user.id);
          if (!saved146 || saved146.interests !== interests146.list.join(', '))
            throw new Error('interests_not_saved146');
        };
        try { await saveInterests146(); }
        catch { await ensureAuthTables(env, true); await saveInterests146(); }
      }
      if (inviter146 && inviter146.id !== user.id)
        await run(env,
          `INSERT OR IGNORE INTO referrals146(invitee_id,inviter_id,code,status)
           VALUES(?1,?2,?3,'pending')`, user.id, inviter146.id, referralCode146);
    } catch (e2) {
      // Snapshot 52 (KI7): kein verwaistes, nie bestaetigbares Konto
      // (Retry waere sonst fuer immer 409 already_registered).
      // 146: keine Orphans (Profil/Interessen/Wallet/Invite).
      for (const t146 of ['profiles', 'wallets', 'email_tokens', 'referrals146'])
        try { await run(env, `DELETE FROM ${t146} WHERE ${t146 === 'referrals146' ? 'invitee_id' : 'user_id'}=?1`, user?.id ?? id); } catch { /* egal */ }
      try { await run(env, 'DELETE FROM users WHERE id=?1', user?.id ?? id); } catch { /* egal */ }
      throw e2;
    }
  } catch (e) {
    if (/unique|login_identity_taken/i.test(String(e?.message || ''))) return fail(409, 'already_registered', 'Benutzername oder E-Mail ist bereits registriert.', { reason: 'already_registered', retryable: false, account_created: false }); // 107/6161
    // 106: ehrlich 503 retryable statt 500 (s. oben).
    console.error('register insert', e && e.message);
    return fail(503, 'temporarily_unavailable', 'Registrierung gerade nicht möglich (Datenbank). Es wurde kein Konto angelegt, bitte gleich noch einmal versuchen.',
      { reason: 'database_unavailable', retryable: true, retry_after_seconds: 30, account_created: false }); // 107/6161
  }
  let devToken = null;
  try {
    const token = await mailTokenLink(env, user, 'verify');
    // Snapshot 50: Dev-Token nie an eine fremde Origin herausgeben,
    // selbst wenn DEV_MODE in Produktion falsch gesetzt waere.
    const host = new URL(req.url).hostname;
    if (devMode && !emailConfigured(env) && ['localhost', '127.0.0.1', '[::1]'].includes(host)) devToken = token;
  } catch (e) {
    // Roll back: no orphan unverified account the user can never
    // confirm. 106: Retry-Versand lief schon in sendEmail; hier
    // ehrlich sagen, dass KEIN Konto angelegt wurde und ein
    // erneuter Versuch mit denselben Daten geht (kein 409).
    // 107/6161: echten Grund melden (Anbieter-Auth/Ablehnung ist
    // kein 'Server nicht erreichbar' und Retry hilft nicht;
    // transient wurde schon 1x wiederholt, spaeter erneut geht).
    let rolledBack = false;
    for (const t146 of ['profiles', 'wallets', 'email_tokens', 'referrals146'])
      try { await run(env, `DELETE FROM ${t146} WHERE ${t146 === 'referrals146' ? 'invitee_id' : 'user_id'}=?1`, user.id); } catch { /* egal */ }
    try { const d = await run(env, 'DELETE FROM users WHERE id=?1', user.id);
      rolledBack = (Number(d.meta?.changes) || 0) > 0; } catch { /* unten ehrlich */ }
    const reason = e?.reason107 || 'email_temporarily_unavailable';
    if (!rolledBack)
      return fail(503, 'register_uncertain', 'Die Bestätigungs-E-Mail konnte nicht gesendet werden und das Konto konnte nicht sicher zurückgenommen werden. Bitte nicht neu registrieren, sondern über „Bestätigungs-E-Mail erneut senden“ fortfahren.',
        { reason, retryable: false, account_created: true }); // 107/6161 kein Fake-'kein Konto'
    const retryable = e?.retryable107 !== false;
    return fail(503, 'email_failed',
      reason === 'email_provider_auth'
        ? 'Der E-Mail-Versanddienst lehnt den Versand ab (Berechtigung). Es wurde kein Konto angelegt – bitte später erneut versuchen, ein sofortiger Retry hilft nicht.'
        : reason === 'email_rejected'
          ? 'Der E-Mail-Versanddienst hat die Bestätigungs-E-Mail abgelehnt. Es wurde kein Konto angelegt – bitte E-Mail-Adresse prüfen oder später erneut versuchen.'
          : reason === 'email_not_configured'
            ? 'E-Mail-Bestätigung ist noch nicht aktiviert. Es wurde kein Konto angelegt.'
            : 'Bestätigungs-E-Mail konnte gerade nicht gesendet werden (Versanddienst vorübergehend nicht erreichbar, schon wiederholt versucht). Es wurde kein Konto angelegt – bitte gleich noch einmal versuchen.',
      { reason, retryable, ...(retryable ? { retry_after_seconds: 60 } : {}), account_created: false });
  }
  // 109/6361: ehrlich sagen, dass die Mail im Spam-Ordner landen
  // kann (sonst wartet man vergeblich im Posteingang).
  return json(201, { ok: true, account_created: true,
    email_sent: !devToken, interests: interests146.list,
    terms_accepted: true,
    message: 'Bitte bestätige deine E-Mail-Adresse. Der Link meldet dich direkt in der App an. Keine Mail da? Bitte auch im Spam-Ordner nachsehen.',
    ...(devToken ? { dev_token: devToken } : {}) });
}

// 149/10304-10305: Mail-Seiten im Register-Glass-Neon-Konzept
// (wie Gate-Karte, nur Inline-CSS wegen LANDING_CSP, kein
// externes Bild/CDN, kein Blur auf Scroll-Flaechen).
const LANDING_GLASS149 = `<style>
*{box-sizing:border-box}body{font-family:system-ui,sans-serif;margin:0;min-height:100dvh;display:flex;align-items:center;justify-content:center;padding:24px 14px;color:#fff;background:radial-gradient(60% 50% at 20% 0,rgba(255,46,136,.55),transparent),radial-gradient(60% 50% at 90% 100%,rgba(34,85,255,.55),transparent),#07031a}
.card{width:min(420px,100%);text-align:center;padding:26px 20px;border-radius:26px;border:1px solid rgba(190,210,255,.34);background:linear-gradient(165deg,rgba(255,255,255,.14),rgba(255,255,255,.04) 42%,rgba(10,8,36,.55)),linear-gradient(150deg,rgba(255,46,136,.16),rgba(123,43,255,.14) 55%,rgba(34,200,255,.14)),rgba(16,10,44,.88);box-shadow:inset 0 1px 0 rgba(255,255,255,.38),0 28px 60px rgba(0,0,0,.58),0 0 42px rgba(139,61,255,.38)}
h1{margin:0 0 8px;font-size:40px;font-weight:900;background:linear-gradient(90deg,#ff2e93,#9d4edd,#22c8ff);-webkit-background-clip:text;background-clip:text;color:transparent}
p{line-height:1.45}.age{display:inline-block;padding:5px 12px;border-radius:999px;border:1px solid #ff2e93;background:rgba(255,46,147,.18);font-weight:800;font-size:13px}
form{display:flex;flex-direction:column;gap:12px;text-align:left}
input[type=password]{min-height:50px;padding:12px 14px;border-radius:16px;border:1px solid rgba(170,195,255,.3);background:linear-gradient(180deg,rgba(6,3,24,.72),rgba(20,14,54,.58));color:#fff;font-size:16px;width:100%}
input[type=password]:focus{outline:2px solid #22c8ff;outline-offset:0}
label.human{display:flex;align-items:center;gap:10px;min-height:48px;padding:10px 14px;border-radius:16px;border:1px solid rgba(170,195,255,.26);background:linear-gradient(160deg,rgba(255,255,255,.12),rgba(255,255,255,.04));font-weight:800;cursor:pointer}
label.human:has(>input:checked){border-color:rgba(48,209,88,.65);box-shadow:0 0 20px rgba(48,209,88,.38)}
label.human input{width:22px;height:22px;accent-color:#30d158;flex:0 0 auto}
button{min-height:50px;border:0;border-radius:18px;padding:12px 16px;font-weight:800;font-size:16px;cursor:pointer;background:linear-gradient(90deg,#ff2e93,#8b5cf6,#22d3ee);color:#fff;box-shadow:0 14px 30px rgba(255,46,136,.4),0 0 24px rgba(123,43,255,.4)}
button:disabled{opacity:.55;cursor:default}
a{color:#7dd3fc;font-weight:800}
:focus-visible{outline:3px solid #22d3ee;outline-offset:2px}
@media(prefers-reduced-transparency:reduce){.card{background:#1a0f42}}
@media(forced-colors:active){.card,label.human{border:1px solid ButtonText}h1{color:ButtonText;background:none}}
</style>`;
function verifyLandingPage(token) {
  // Scanner-safe: GET changes nothing; page POSTs once and lands in the app.
  const html = `<!doctype html><html lang="de"><meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<title>Flivanto – E-Mail bestätigen</title>${LANDING_GLASS149}
<body><main class="card"><h1>Flivanto</h1><p><span class="age">18+ · Nur für Erwachsene (18–120)</span></p><p id="s" role="status" aria-live="polite">E-Mail wird bestätigt …</p><p id="retry149" hidden><button type="button" id="retryBtn149">Erneut versuchen</button></p></main>
<script>
try{history.replaceState(null,'','/api/verify-email')}catch(e){} // Snapshot 72 (KI8): Token nicht in History
const s149=document.getElementById('s'),r149=document.getElementById('retry149');
let busy149=false;
async function go149(){if(busy149)return;busy149=true;r149.hidden=true;s149.textContent='E-Mail wird bestätigt …';
 try{const r=await fetch('/api/verify-email',{method:'POST',credentials:'same-origin',headers:{'content-type':'application/json','x-flivanto-csrf':'1'},body:JSON.stringify({token:${scriptJson(token)}})}); /*153/11913 Cookie sicher mitnehmen*/
  const d=await r.json().catch(()=>null);
  if(d&&d.ok&&d.session&&d.user&&typeof d.user.username==='string'&&d.user.username){location.href=d.redirect||'/';return} /*153/11902+11913 nur mit echter Session und echtem User direkt rein*/
  if(d&&d.ok){s149.textContent='E-Mail bestätigt. Bitte melde dich an.';const a=document.createElement('a');a.href='/';a.textContent=' Jetzt anmelden';s149.appendChild(a);return}
  if(d&&d.error){s149.textContent=d.error;const a=document.createElement('a');a.href='/';a.textContent='Zur Anmeldung – dort kannst du eine neue Bestätigungs-E-Mail anfordern';s149.append(document.createElement('br'),document.createElement('br'),a);return}
  throw new Error('bad149');
 }catch(e){/* 149/10304: Netzfehler - Token steht nicht mehr in der URL (replaceState), Retry nutzt die Closure statt 'Link erneut oeffnen'. */
  s149.textContent='Verbindung fehlgeschlagen. Der Link bleibt gültig – bitte erneut versuchen.';r149.hidden=false}
 finally{busy149=false}}
document.getElementById('retryBtn149').onclick=go149;go149();
</script></body></html>`;
  return new Response(html, { headers: { 'content-type': 'text/html; charset=utf-8', 'cache-control': 'no-store', 'x-content-type-options': 'nosniff', 'referrer-policy': 'no-referrer', 'content-security-policy': LANDING_CSP } });
}

// Snapshot 48: erst ansehen + Berechtigung pruefen, dann verbrauchen -
// sonst verbrannte ein gesperrtes/deaktiviertes Konto seinen Link und
// kam nach Entsperrung/Reaktivierung nie mehr rein.
async function peekEmailToken(env, token, purpose) {
  // 142/9663: kopierter Link mit Rand-Whitespace/Newline ist
  // derselbe Token (innen bleibt exakt, Gross/Klein zaehlt).
  if (typeof token === 'string') token = token.trim();
  if (!token || typeof token !== 'string' || token.length > 200) return null;
  const hash = await sha256hex(token);
  // 138/9207: Hash-Dubletten (Alt ohne Unique): aelteste gueltige
  // Zeile gewinnt (wie Migration), abgelaufene verdeckt nichts.
  const query138 = (withRowid) => all(env,
    `SELECT t.*, ${withRowid ? 't.rowid AS token_rowid,' : 'NULL AS token_rowid,'} u.username, u.is_admin, u.is_main_admin, u.role, u.is_banned, u.birthdate, u.deactivated_at, u.email_verified_at, u.suspended_until FROM email_tokens t /*153/11917*/
     JOIN users u ON u.id=t.user_id
     WHERE t.token_hash=?1 AND t.purpose=?2 AND t.used_at IS NULL
     ORDER BY ${withRowid ? 't.rowid' : 't.id'} ASC LIMIT 20`,
    hash, purpose);
  let rows;
  try { rows = await query138(true); }
  catch (e) {
    if (/no such column: t\.rowid|has no column named rowid/i.test(String(e?.message || '')))
      rows = await query138(false);
    else { await ensureAuthTables(env, true); // 138/9206 Drop-nach-Ready
      try { rows = await query138(true); } catch { rows = await query138(false); } }
  }
  // 95/4968: korruptes expires_at ('false') galt lexikografisch als
  // gueltig - Ablauf echt parsen, sonst Link ehrlich ungueltig.
  return rows.find((r) => { const ms = parseTsMs(r.expires_at);
    return Number.isFinite(ms) && ms > Date.now(); }) || null;
}
// 138/9207: Token-Zeile auch bei id NULL/WITHOUT ROWID treffen.
const tokenWhere138 = (row, n) => row.token_rowid != null
  ? [`rowid=?${n}`, row.token_rowid]
  : row.id != null ? [`id=?${n}`, row.id]
  : [`token_hash=?${n} AND purpose=?${n + 1} AND user_id=?${n + 2}`,
     row.token_hash, row.purpose, row.user_id];
async function consumeEmailToken(env, row) {
  // Atomic single use: only the request that flips used_at wins.
  // Snapshot 57 (KI8): Zeitstempel zurueckgeben, damit ein Fehler
  // NACH dem Verbrauch (Session/Update) den Link ehrlich wieder
  // freigeben kann statt ihn verbrannt zu lassen.
  const usedAt = nowIso();
  const [where138, ...bind138] = tokenWhere138(row, 2);
  const res = await run(env,
    `UPDATE email_tokens SET used_at=?1 WHERE ${where138} AND used_at IS NULL`,
    usedAt, ...bind138);
  return res.meta?.changes ? usedAt : null;
}
async function unconsumeEmailToken(env, row, usedAt) {
  try { const [where138, ...bind138] = tokenWhere138(row, 2);
    await run(env, `UPDATE email_tokens SET used_at=NULL WHERE ${where138} AND used_at=?1`,
      usedAt, ...bind138); } catch { /* best effort */ }
}

// Snapshot 73 (KI8, 2773): Social-Neuanlage/-Verknuepfung mit
// unverifizierter Provider-E-Mail (legacy.js) stellt den
// Bestaetigungslink in email_verification_tokens aus, der Router
// schickt /api/verify-email aber hierher (email_tokens) - der Link
// war tot ("ungueltig"), das Konto nie bestaetigbar. Legacy-Token
// (Hex-64) hier mit denselben Regeln einloesen: erst Berechtigung,
// dann atomar verbrauchen, direkt eingeloggt, Replay nur duplicate
// mit eigener Session. Fehlende Tabelle = kein Legacy-Token.
async function peekLegacyVerifyToken(env, token) {
  if (isStr(token)) token = token.trim(); // 142/9663 s. oben
  if (!isStr(token) || !/^[a-f0-9]{64}$/.test(token)) return null;
  try {
    const hash = await sha256hex(token);
    const query138 = (withRowid) => all(env,
      `SELECT t.id, ${withRowid ? 't.rowid AS token_rowid,' : 'NULL AS token_rowid,'} t.token_hash, 'verify' AS purpose, t.user_id, t.expires_at, u.username, u.is_admin, u.is_main_admin, u.role,
              u.is_banned, u.birthdate, u.deactivated_at, u.email_verified_at, u.suspended_until
       FROM email_verification_tokens /*153/11917*/ t JOIN users u ON u.id=t.user_id
       WHERE t.token_hash=?1 AND t.used_at IS NULL
       ORDER BY ${withRowid ? 't.rowid' : 't.id'} ASC LIMIT 20`, hash);
    let rows;
    try { rows = await query138(true); }
    catch { rows = await query138(false); }
    return rows.find((r) => parseTsMs(r.expires_at) > Date.now()) || null; // 138/9207
  } catch { return null; }
}
async function dropOtherVerifyTokens(env, userId) {
  // Nach erfolgreicher Bestaetigung darf kein zweiter, noch gueltiger
  // Link (App- oder Legacy-Tabelle) als Login-Link uebrig bleiben.
  try { await run(env, "DELETE FROM email_tokens WHERE user_id=?1 AND purpose='verify' AND used_at IS NULL", userId); } catch { /* egal */ }
  try { await run(env, 'DELETE FROM email_verification_tokens WHERE user_id=?1 AND used_at IS NULL', userId); } catch { /* Tabelle fehlt */ }
}

// 138/9206: updated_at/email_verified_at nach Ready-Cache weg
// -> Force-Heal+Retry statt Link bei jedem Versuch verbrennen.
async function markVerified138(env, userId) {
  const upd = () => run(env, `UPDATE users SET email_verified_at=CASE WHEN ${TS_ABSENT_SQL('email_verified_at')} THEN ?1 ELSE email_verified_at END, updated_at=?1 WHERE id=?2`, nowIso(), userId);
  try { await upd(); }
  catch { await ensureAuthTables(env, true); await upd(); }
}
// 148/10205: Doppelklick/zwei Tabs auf dem Bestaetigungslink -
// der Verlierer der Token-Race sah 'Link ungueltig', obwohl der
// Gewinner schon eingeloggt hatte (Cookie im selben Browser).
// Nur mit eigener Session desselben Kontos duplicate, sonst tot.
async function verifyDuplicate148(env, req, body) {
  if (!isStr(body.token) || body.token.trim().length > 200) return null;
  const tokenHash = await sha256hex(body.token.trim());
  const used = await first(env,
    `SELECT user_id FROM email_tokens WHERE token_hash=?1 AND purpose='verify' AND used_at IS NOT NULL`,
    tokenHash).catch(() => null)
    || await first(env,
      'SELECT user_id FROM email_verification_tokens WHERE token_hash=?1 AND used_at IS NOT NULL',
      tokenHash).catch(() => null);
  const me = used ? await currentUser(env, req).catch(() => null) : null;
  if (!used || !me || me.id !== used.user_id || !verifiedAt(me)) return null;
  await rewardReferral146(env, me.id).catch(() => {});
  await attachProfileMedia(env, me);
  return json(200, { ok: true, duplicate: true, session: true, redirect: '/', ...appealInfo153(me), user: publicUser(me, { self: true }) }); // 153/11913+11915
}
// 153/11915: Sperr-Info wie Login (appeal_only), Haupt-Admin nie.
const appealInfo153 = (u) => {
  const until = !isMainAdmin(u) ? activeSuspensionUntil(u) : null;
  const appeal = !isMainAdmin(u) && (strictFlag(u?.is_banned) || !!until);
  return appeal ? { appeal_only: true,
    suspension: { permanent: strictFlag(u.is_banned),
      until: strictFlag(u.is_banned) ? null : until } } : {};
};
// 153/11914: Reset-Doppelklick/zwei Tabs - Verlierer der Race
// sah 'Link ungueltig', obwohl Gewinner schon direkt eingeloggt
// war. Nur mit eigener Session desselben Kontos duplicate
// (Passwort wird NICHT erneut gesetzt), sonst bleibt Link tot.
async function resetDuplicate153(env, req, body) {
  if (!isStr(body.token) || body.token.trim().length > 200) return null;
  const tokenHash = await sha256hex(body.token.trim());
  const used = await first(env,
    `SELECT user_id FROM email_tokens WHERE token_hash=?1 AND purpose='password_reset' AND used_at IS NOT NULL`,
    tokenHash).catch(() => null);
  const me = used ? await currentUser(env, req).catch(() => null) : null;
  if (!used || !me || me.id !== used.user_id || !verifiedAt(me)) return null;
  await attachProfileMedia(env, me);
  return json(200, { ok: true, duplicate: true, session: true, redirect: '/',
    message: 'Passwort bereits geändert – du bist direkt angemeldet.',
    ...appealInfo153(me), user: publicUser(me, { self: true }) });
}
async function verifyEmail(env, req, body) {
  // 146/10003: Query-Angaben ehrlich 400 statt still ignoriert.
  try { if (queryBad140(new URL(req.url)))
    return fail(400, 'verify_field_unsupported', 'Diese Angabe gibt es hier nicht. Es wurde nichts ausgeführt, ein Link bleibt gültig.'); } catch { /* URL kaputt: unten ehrlich */ }
  // Snapshot 86 (KI6, 4053): Passwort setzen / auto_login:false
  // wurden still ignoriert - bestaetigt UND eingeloggt wurde
  // trotzdem. Vor dem Token-Verbrauch ablehnen, Link bleibt gueltig.
  if (hasForeignField(body, ['token', 'password', 'new_password', 'auto_login', 'login']))
    return fail(400, 'verify_field_unsupported', 'Dieser Link bestätigt nur die E-Mail und meldet dich direkt an. Der Link bleibt gültig.');
  // 144/9806: auto_login:"false"/0 wurde still ignoriert und
  // trotzdem eingeloggt - nur echtes true ist die Angabe, die
  // dieser Link ohnehin tut, alles andere ehrlich 400.
  if ((body.password !== undefined && body.password !== null)
      || (body.new_password !== undefined && body.new_password !== null)
      || (body.auto_login !== undefined && body.auto_login !== true)
      || (body.login !== undefined && body.login !== true))
    return fail(400, 'verify_field_unsupported', 'Dieser Link bestätigt nur die E-Mail und meldet dich direkt an; ein Passwort wird hier nicht gesetzt. Der Link bleibt gültig.');
  // Snapshot 49: Token-Endpunkte waren ungedrosselt (Token-Raten/
  // Session-Erzeugung per Direkt-API). Grosszuegig pro IP, echte
  // Mail-Klicks treffen das nie.
  try { await ensureAuthTables(env); } catch { /* ehrlicher Fehler unten */ }
  // 146/10005: Rate zaehlt nur ungueltige Token (Raten) - ein
  // gueltiger Link (auch Haupt-Admin, auch geteiltes NAT) wird
  // nie per IP-Quote ausgesperrt und nicht mitgezaehlt.
  const row = await peekEmailToken(env, body.token, 'verify');
  if (!row) {
    const legacyRow = await peekLegacyVerifyToken(env, body.token);
    if (legacyRow) {
      // 102/5662: Haupt-Admin nie ausgesperrt (Bann/Deaktivierung/Alter in Alt-DB egal).
      if (!isMainAdmin(legacyRow) && (strictFlag(legacyRow.is_banned) || presentTs(legacyRow.deactivated_at) || !adultOk(legacyRow.birthdate)))
        return fail(403, 'not_eligible', 'Konto kann nicht aktiviert werden.'); // Haupt-Admin nie gesperrt, Token bleibt
      const usedAt = nowIso().replace('T', ' ').slice(0, 19);
      const [lWhere138, ...lBind138] = tokenWhere138(legacyRow, 2);
      const claim = await run(env,
        `UPDATE email_verification_tokens SET used_at=?1 WHERE ${lWhere138} AND used_at IS NULL`,
        usedAt, ...lBind138).catch(() => null); // 138/9207
      if (!claim?.meta?.changes) return await verifyDuplicate148(env, req, body) || fail(400, 'invalid_token', 'Link ungültig oder abgelaufen.'); // 148/10205
      try {
        await markVerified138(env, legacyRow.user_id); // 97/5163 + 138/9206
        const user = await first(env, 'SELECT * FROM users WHERE id=?1', legacyRow.user_id);
        if (!user) throw new Error('user_missing_after_verify');
        const token = await createSession(env, req, user.id); // straight into the app, signed in
        if (!presentTs(legacyRow.email_verified_at))
          await rewardReferral146(env, user.id).catch((e) =>
            console.error('referral reward', e && e.message));
        if (!presentTs(legacyRow.email_verified_at))
          await sendWelcomeMail147(env, user).catch(() => {}); // 147/KI9
        await dropOtherVerifyTokens(env, user.id);
        await attachProfileMedia(env, user);
        return json(200, { ok: true, session: true, redirect: '/', ...appealInfo153(user), user: publicUser(user, { self: true }) }, // 153/11913
          { 'set-cookie': sessionCookie(req, token, SESSION_DAYS * 86400) });
      } catch (e) {
        try { const [uWhere138, ...uBind138] = tokenWhere138(legacyRow, 2);
          await run(env, `UPDATE email_verification_tokens SET used_at=NULL WHERE ${uWhere138} AND used_at=?1`, usedAt, ...uBind138); } catch { /* best effort */ }
        throw e;
      }
    }
    // Snapshot 71 (KI8, 2571): Zurueck/Reload auf dem Bestaetigungs-
    // link zeigte "Link ungueltig", obwohl die erste Bestaetigung
    // schon eingeloggt hatte. Nur mit gueltiger Session DESSELBEN
    // Kontos ist die Wiederholung ehrlich ok (duplicate, keine neue
    // Session) - ohne/fremde Session bleibt der verbrauchte Link
    // tot, er wird kein wiederverwendbarer Login-Link.
    const dup148 = await verifyDuplicate148(env, req, body); // 148/10205
    if (dup148) return dup148;
    if (!(await limitBy(env, req, 'verify-email', '', 30, 3600)))
      return fail(429, 'rate_limited', 'Zu viele Versuche. Bitte später erneut.');
    return fail(400, 'invalid_token', 'Link ungültig oder abgelaufen.');
  }
  if (!isMainAdmin(row) && (strictFlag(row.is_banned) || presentTs(row.deactivated_at) || !adultOk(row.birthdate))) return fail(403, 'not_eligible', 'Konto kann nicht aktiviert werden.'); // 102/5662 Haupt-Admin nie ausgesperrt
  const usedAt = await consumeEmailToken(env, row);
  if (!usedAt) return await verifyDuplicate148(env, req, body) // 148/10205 Race-Verlierer
    || fail(400, 'invalid_token', 'Link ungültig oder abgelaufen.');
  try {
    await markVerified138(env, row.user_id); // 97/5163 + 138/9206
    const user = await first(env, 'SELECT * FROM users WHERE id=?1', row.user_id);
    if (!user) throw new Error('user_missing_after_verify');
    const token = await createSession(env, req, user.id); // straight into the app, signed in
    if (!presentTs(row.email_verified_at))
      await rewardReferral146(env, user.id).catch((e) =>
        console.error('referral reward', e && e.message));
    if (!presentTs(row.email_verified_at))
      await sendWelcomeMail147(env, user).catch(() => {}); // 147/KI9
    await dropOtherVerifyTokens(env, user.id);
    await attachProfileMedia(env, user);
    return json(200, { ok: true, session: true, redirect: '/', ...appealInfo153(user), user: publicUser(user, { self: true }) }, // 153/11913
      { 'set-cookie': sessionCookie(req, token, SESSION_DAYS * 86400) });
  } catch (e) { await unconsumeEmailToken(env, row, usedAt); throw e; }
}

// 102/5662: Haupt-Admin-Mail ohne Quota-Aussperrung, aber kein
// Spam: liegt ein frischer (<10 Min.) unbenutzter Link schon in
// seinem Postfach, wird kein zweiter gesendet (der gilt weiter).
async function recentMailToken(env, userId, purpose) {
  try {
    const rows = await all(env,
      'SELECT expires_at FROM email_tokens WHERE user_id=?1 AND purpose=?2 AND used_at IS NULL',
      userId, purpose);
    return rows.some((r) => parseTsMs(r.expires_at)
      > Date.now() + (TOKEN_HOURS * 3600 - 600) * 1000);
  } catch { return false; }
}
// 147/10102: lokaler Dev-Modus ohne Mail-Anbieter - Register
// gab dev_token (nur localhost), Resend/Reset gaben aber
// generisches 202 und legten nie einen Link an (mailTokenLink-
// Dev-Pfad war durch emailConfigured-Gate unerreichbar).
// Produktion (kein DEV_MODE oder fremde Origin): unveraendert
// generisch, kein Token, kein Konto-Leak.
const devMailTokenOk147 = (env, req) => env.DEV_MODE === '1'
  && !emailConfigured(env)
  && ['localhost', '127.0.0.1', '[::1]'].includes(
    (() => { try { return new URL(req.url).hostname; } catch { return ''; } })());
async function resendVerification(env, req, body) {
  // 146/10003: Query-Angaben ehrlich 400 statt still ignoriert.
  try { if (queryBad140(new URL(req.url)))
    return fail(400, 'field_unsupported', 'Diese Angabe gibt es hier nicht. Es wurde nichts ausgeführt, ein Link bleibt gültig.'); } catch { /* URL kaputt: unten ehrlich */ }
  // Snapshot 57 (KI8): Checkbox ist auch hier echt (Frontend sendet
  // human:true), kein Captcha/Turnstile - nur "Ich bin kein Roboter".
  if (!humanOk(body)) return fail(403, 'human_required', 'Bitte bestätige: Ich bin kein Roboter.');
  if (hasForeignField(body, ['email', 'username', 'login', 'human', 'website']))
    return fail(400, 'field_unsupported', 'Diese Angabe gibt es hier nicht (kein Captcha, nur „Ich bin kein Roboter“). Es wurde nichts gesendet.');
  // Snapshot 86 (KI6, 4054): nur Benutzername statt E-Mail wurde
  // mit der generischen Erfolgsmeldung beantwortet, obwohl gar
  // nichts gesendet werden konnte (Formfehler, kein Konto-Leak).
  // 145/9902: email/username/login mit falschem Typ (Zahl/
  // Objekt/true) bekam generisches 202 bzw. wurde neben einer
  // gueltigen E-Mail still ignoriert (Fake-Erfolg, nichts
  // gesendet). Formfehler ehrlich 400, kein Konto-Leak.
  if (['email', 'username', 'login'].some((f) =>
      body[f] !== undefined && !isStr(body[f])))
    return fail(400, 'field_unsupported', 'Bitte die E-Mail-Adresse als Text eingeben. Es wurde nichts gesendet.');
  if (!isStr(body.email) && (isStr(body.username) || isStr(body.login)))
    return fail(400, 'email_required', 'Bitte deine E-Mail-Adresse eingeben; mit dem Benutzernamen allein kann kein Link gesendet werden.');
  // 144/9805: E-Mail + fremder Benutzername wurde still auf die
  // E-Mail reduziert (Fake-Erfolg fuer die zweite Angabe).
  if (isStr(body.email) && norm(body.email) && ((isStr(body.username) && norm(body.username)) || (isStr(body.login) && norm(body.login))))
    return fail(400, 'field_unsupported', 'Bitte nur die E-Mail-Adresse angeben. Es wurde nichts gesendet.');
  const email = isStr(body.email) ? norm(body.email) : ''; // Snapshot 72 (KI8)
  const generic = json(202, { ok: true, message: 'Wenn ein Konto existiert, wurde ein neuer Link gesendet. Bitte auch im Spam-Ordner nachsehen.' }); // 109/6361
  if (!isEmail(email)) return generic;
  // Snapshot 50: auch pro IP, sonst Mail-Bombing vieler Adressen /
  // Brevo-Kontingent per Direkt-API (Antwort bleibt generisch).
  try { await ensureAuthTables(env); } catch { return generic; }
  // 95/4962: Alt-Dublette gleicher E-Mail (exakt klein, aber schon
  // bestaetigt/gesperrt) blockierte den Link fuer das echte Konto.
  let cands; // 138/9206 Drop-nach-Ready: Force-Heal+Retry
  try { cands = await all(env, `SELECT * FROM users WHERE ${NORM_SQL('email')}=?1 ORDER BY id ASC`, email); }
  catch { await ensureAuthTables(env, true);
    cands = await all(env, `SELECT * FROM users WHERE ${NORM_SQL('email')}=?1 ORDER BY id ASC`, email); }
  const user = cands.find((u) => !verifiedAt(u) && (!strictFlag(u.is_banned) || isMainAdmin(u))) || null;
  // 102/5662: Haupt-Admin nie per Mail-Quota ausgesperrt (Recent-
  // Token-Schutz gegen Spam s. recentMailToken), alle anderen wie bisher.
  if (!(user && isMainAdmin(user))) {
    if (!(await limitBy(env, req, 'resend-ip', '', 10, 3600))) return generic;
    if (!(await limitBy(env, req, 'resend', email, 3, 3600))) return generic;
  }
  // 120/7466: nie Mail-Token an Test-Bot/.invalid (unzustellbar,
  // Bot-Zugang nur per Seed-Rotation durch Haupt-Admin).
  if (user) await healUserId138(env, user); // 138/9207
  let devToken147 = null; // 147 s. devMailTokenOk147
  if (user && !strictFlag(user.is_test_bot) && !/\.invalid$/i.test(email)
      && !verifiedAt(user) && (!strictFlag(user.is_banned) || isMainAdmin(user))
      && (emailConfigured(env) || devMailTokenOk147(env, req))
      && !(isMainAdmin(user) && await recentMailToken(env, user.id, 'verify'))) {
    try { const t147 = await mailTokenLink(env, user, 'verify');
      if (devMailTokenOk147(env, req)) devToken147 = t147;
    } catch { /* generic answer */ } }
  return devToken147 ? json(202, { ok: true,
    message: 'Wenn ein Konto existiert, wurde ein neuer Link gesendet. Bitte auch im Spam-Ordner nachsehen.',
    dev_token: devToken147 }) : generic;
}

const authTablesByDb = new WeakMap();
// 101 Zusatz: Alt-Tabellen ohne PK/Unique liessen ON CONFLICT
// (rate_limits) hart scheitern und INSERT OR IGNORE
// (wallets/profiles) Duplikate anlegen. Dedupe + Unique-Index.
async function ensureAuthTables(env, force137 = false) {
  if (!env?.DB) throw new Error('db_unavailable'); // 97/5165 WeakMap.set(undefined) crashte Health ohne DB
  const st = authTablesByDb.get(env.DB);
  if (st?.promise) {
    if (!force137) return st.promise;
    // 138/9208: Force-Heal darf nicht die alte, vor dem Drop
    // gestartete Promise zurueckgeben - warten, dann echt heilen.
    await st.promise.catch(() => {});
    return ensureAuthTables(env, true);
  }
  if (st?.ready && !force137) return;
  if (force137) { authTablesByDb.delete(env.DB);
    extraColsByDb.delete(env.DB); manualIdByDb.delete(env.DB); } // 137/9110
  const promise = (async () => {
    // 105: 1 Probe statt ~19 Einzel-Queries + Heal-Writes je
    // kaltem Request (s. schemaProbe105). Gesund = fertig.
    const probe = await schemaProbe105(env, ['users', 'sessions', 'profiles',
      'rate_limits', 'reports', 'admin_audit', 'email_tokens', 'user_ui_preferences',
      'dating_test_profiles', 'dating_test_swipes', 'dating_test_matches',
      'dating_test_messages', 'dating_test_call_signals', // 137/9102 Probe fehlte, ALTER war tot
      'idx_rate_limits_bucket_window', 'idx_rate_limits_bucket_window_138',
      'idx_profiles_user_unique', 'idx_profiles_user_unique_138']); // 138/9203
    const ddl = [];
    const creates = {
      // 137/9101: leere DB ohne users war dauerhaft 503 (nie
      // geheilt). Frische Tabelle mit allen Kern-Spalten, idempotent.
      users: "CREATE TABLE IF NOT EXISTS users(id INTEGER PRIMARY KEY AUTOINCREMENT,username TEXT NOT NULL UNIQUE,display_name TEXT NOT NULL DEFAULT '',email TEXT UNIQUE,password_hash TEXT,birthdate TEXT,city TEXT,email_verified_at TEXT,role TEXT NOT NULL DEFAULT 'user',is_admin INTEGER NOT NULL DEFAULT 0,is_main_admin INTEGER NOT NULL DEFAULT 0,admin_mode INTEGER NOT NULL DEFAULT 0,is_banned INTEGER NOT NULL DEFAULT 0,deactivated_at TEXT,suspended_until TEXT,suspension_kind TEXT,ban_reason TEXT,bio TEXT,avatar_url TEXT,visibility TEXT,show_city INTEGER NOT NULL DEFAULT 0,show_distance INTEGER NOT NULL DEFAULT 0,is_test_bot INTEGER NOT NULL DEFAULT 0,created_at TEXT,updated_at TEXT,terms_accepted_at TEXT)", // 146/10002
      rate_limits: 'CREATE TABLE IF NOT EXISTS rate_limits(bucket TEXT NOT NULL,window_start INTEGER NOT NULL,count INTEGER NOT NULL DEFAULT 0,PRIMARY KEY(bucket,window_start))',
      sessions: "CREATE TABLE IF NOT EXISTS sessions(id INTEGER PRIMARY KEY AUTOINCREMENT,user_id INTEGER NOT NULL,token_hash TEXT NOT NULL UNIQUE,expires_at TEXT NOT NULL,user_agent TEXT NOT NULL DEFAULT '',last_seen_at TEXT,created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP)",
      // profiles fehlt -> currentUser-JOIN kippt jede Route inkl. /api/me.
      profiles: 'CREATE TABLE IF NOT EXISTS profiles(user_id INTEGER PRIMARY KEY,account_visibility TEXT,show_city INTEGER,show_distance INTEGER,interests TEXT)', // 146/10002
      reports: "CREATE TABLE IF NOT EXISTS reports(id INTEGER PRIMARY KEY AUTOINCREMENT,reporter_id INTEGER,reported_id INTEGER,context TEXT,reason TEXT,details TEXT,message_id INTEGER,status TEXT NOT NULL DEFAULT 'open',created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP,resolved_at TEXT,resolved_by INTEGER,target_user_id INTEGER,target_type TEXT,target_id TEXT)",
      admin_audit: "CREATE TABLE IF NOT EXISTS admin_audit(id INTEGER PRIMARY KEY AUTOINCREMENT,actor_id INTEGER NOT NULL,action TEXT NOT NULL,target_user_id INTEGER,details TEXT,created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP)",
      email_tokens: "CREATE TABLE IF NOT EXISTS email_tokens(id INTEGER PRIMARY KEY AUTOINCREMENT,user_id INTEGER NOT NULL,purpose TEXT NOT NULL,token_hash TEXT NOT NULL UNIQUE,expires_at TEXT NOT NULL,used_at TEXT,created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP)",
      // 130/8468: Freunde-einladen serverseitig weg (je Konto,
      // nicht nur localStorage auf einem Geraet).
      user_ui_preferences: "CREATE TABLE IF NOT EXISTS user_ui_preferences(user_id INTEGER PRIMARY KEY REFERENCES users(id) ON DELETE CASCADE,friend_invite_dismissed INTEGER NOT NULL DEFAULT 0 CHECK(friend_invite_dismissed IN (0,1)),updated_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP)", 
    };
    for (const [t, sql] of Object.entries(creates))
      if (!probe.tables.has(t)) {
        // 137/9108: Index gleichen Namens blockiert CREATE TABLE
        // (SQLite-Namensraum) - Junk-Index droppen, keine Daten weg.
        // 138/9202: View gleichen Namens ebenso (View haelt keine
        // Daten, blockierte Login/Register dauerhaft mit 503).
        if (probe.views?.has(t)) ddl.push({ sql: `DROP VIEW IF EXISTS ${t}` });
        else if (probe.indexes.has(t)) ddl.push({ optional: true, sql: `DROP INDEX IF EXISTS ${t}` });
        ddl.push({ sql }); }
    // Kern-Spalten an Alt-users heilen (nur wenn Tabelle existiert,
    // nie eine Fake-users-Tabelle anlegen). is_test_bot inklusive
    // (Live/Chat/Spiele/Dating lesen die Spalte).
    // 105: username/email/created_at mitheilen - Seed/Register
    // INSERTen created_at, Alt-users ohne Spalte gab 503.
    ddl.push(...alterMissing105(probe, 'users', [['id', 'INTEGER'], ['username', 'TEXT'], ['email', 'TEXT'], // 137/9102
      ['created_at', 'TEXT'], ['display_name', "TEXT NOT NULL DEFAULT ''"],
      ['password_hash', 'TEXT'], ['birthdate', 'TEXT'], ['email_verified_at', 'TEXT'],
      ['role', "TEXT NOT NULL DEFAULT 'user'"], ['is_admin', 'INTEGER NOT NULL DEFAULT 0'],
      ['is_main_admin', 'INTEGER NOT NULL DEFAULT 0'], ['admin_mode', 'INTEGER NOT NULL DEFAULT 0'],
      ['is_banned', 'INTEGER NOT NULL DEFAULT 0'], ['deactivated_at', 'TEXT'],
      ['suspended_until', 'TEXT'], ['city', 'TEXT'], ['bio', 'TEXT'], ['avatar_url', 'TEXT'],
      ['visibility', 'TEXT'], ['show_city', 'INTEGER NOT NULL DEFAULT 0'],
      ['show_distance', 'INTEGER NOT NULL DEFAULT 0'], ['updated_at', 'TEXT'],
      ['is_test_bot', 'INTEGER NOT NULL DEFAULT 0'], ['ban_reason', 'TEXT'],
      ['suspension_kind', 'TEXT'], ['terms_accepted_at', 'TEXT']])); // 122/7662 + 146 AGB-Zeitstempel heilen
    for (const [table, cols] of [['sessions', [['id', 'INTEGER'], ['user_id', 'INTEGER'], ['token_hash', 'TEXT'],
        ['expires_at', 'TEXT'], ['user_agent', "TEXT NOT NULL DEFAULT ''"], ['last_seen_at', 'TEXT'], ['created_at', 'TEXT']]], // 137
      ['rate_limits', [['bucket', 'TEXT'], ['window_start', 'INTEGER NOT NULL DEFAULT 0'],
        ['count', 'INTEGER NOT NULL DEFAULT 0']]],
      ['profiles', [['user_id', 'INTEGER'], ['account_visibility', 'TEXT'],
        ['show_city', 'INTEGER'], ['show_distance', 'INTEGER'],
        ['interests', 'TEXT']]], // 146/10002
      ['email_tokens', [['id', 'INTEGER'], ['user_id', 'INTEGER'], ['purpose', 'TEXT'], ['token_hash', 'TEXT'],
        ['expires_at', 'TEXT'], ['used_at', 'TEXT'], ['created_at', 'TEXT']]],
      ['reports', [['id', 'INTEGER'], ['status', "TEXT NOT NULL DEFAULT 'open'"], ['target_user_id', 'INTEGER'],
        ['target_type', 'TEXT'], ['target_id', 'TEXT'], ['context', 'TEXT'],
        ['reason', 'TEXT'], ['details', 'TEXT'], ['reporter_id', 'INTEGER'],
        ['reported_id', 'INTEGER'], ['message_id', 'INTEGER'], ['created_at', 'TEXT']]],
      ['admin_audit', [['id', 'INTEGER'], ['actor_id', 'INTEGER'], ['action', 'TEXT'],
        ['target_user_id', 'INTEGER'], ['details', 'TEXT'], ['created_at', 'TEXT']]],
      ['user_ui_preferences', [['user_id', 'INTEGER'],
        ['friend_invite_dismissed', 'INTEGER NOT NULL DEFAULT 0'],
        ['updated_at', 'TEXT']]]])
      ddl.push(...alterMissing105(probe, table, cols));
    // Unique-Indizes + Dedupe NUR wenn Index echt fehlt (vorher
    // DELETE-Writes bei jedem kalten Request). Frisch angelegte
    // Tabellen haben PK/Unique schon im CREATE.
    // 138/9203: Junk-Index (nicht unique/falsche Spalten) zaehlt
    // nicht als geheilt - droppen, dedupen, korrekt anlegen.
    if (probe.tables.has('rate_limits'))
      ddl.push(...healIndex138(probe, 'idx_rate_limits_bucket_window',
        'rate_limits', ['bucket', 'window_start'],
        [`DELETE FROM rate_limits WHERE bucket IS NOT NULL AND window_start IS NOT NULL AND EXISTS(SELECT 1 FROM rate_limits o
           WHERE o.bucket=rate_limits.bucket AND o.window_start=rate_limits.window_start
             AND (o.count>rate_limits.count
               OR (o.count=rate_limits.count AND o.rowid>rate_limits.rowid)))`]));
    if (probe.tables.has('profiles'))
      ddl.push(...healIndex138(probe, 'idx_profiles_user_unique',
        'profiles', ['user_id'],
        [`DELETE FROM profiles WHERE user_id IS NOT NULL AND EXISTS(
         SELECT 1 FROM profiles o WHERE o.user_id=profiles.user_id
           AND o.rowid<profiles.rowid)`]));
    // 134/8812: Alt-Tabellen ohne Spalten heilen (sonst 500).
    ddl.push(...alterMissing105(probe, 'dating_test_profiles',
      [['slot', 'INTEGER'], ['display_name', "TEXT NOT NULL DEFAULT '🤖 TEST'"],
       ['initials', "TEXT NOT NULL DEFAULT 'T'"], ['avatar_hue', 'INTEGER NOT NULL DEFAULT 320'],
       ['age', 'INTEGER NOT NULL DEFAULT 30'], ['gender', "TEXT NOT NULL DEFAULT 'divers'"],
       ['city', "TEXT NOT NULL DEFAULT 'Test-Stadt'"],
       ['distance_km', 'INTEGER NOT NULL DEFAULT 5'],
       ['bio', "TEXT NOT NULL DEFAULT '🤖 TEST'"],
       ['interests', "TEXT NOT NULL DEFAULT 'TEST'"], ['updated_at', 'TEXT']]),
      ...alterMissing105(probe, 'dating_test_swipes',
      [['liked', 'INTEGER NOT NULL DEFAULT 0'],
       ['super_like', 'INTEGER NOT NULL DEFAULT 0'], ['updated_at', 'TEXT']]),
      ...alterMissing105(probe, 'dating_test_matches', [['unmatched_at', 'TEXT']]),
      ...alterMissing105(probe, 'dating_test_messages',
      [['kind', "TEXT NOT NULL DEFAULT 'text'"], ['body', "TEXT NOT NULL DEFAULT ''"],
       ['mime', 'TEXT'], ['data_base64', 'TEXT'], ['duration_ms', 'INTEGER'],
       ['read_at', 'TEXT']]),
      ...alterMissing105(probe, 'dating_test_call_signals',
      [['payload', 'TEXT'], ['media', "TEXT NOT NULL DEFAULT 'audio'"]]));
    await runDdl105(env, ddl);
  })().then(() => authTablesByDb.set(env.DB, { ready: true }))
    .catch((e) => { authTablesByDb.delete(env.DB); throw e; });
  authTablesByDb.set(env.DB, { promise });
  return promise;
}

// 138/9207: Alt-user mit id NULL (id-Spalte per ALTER geheilt,
// Bestandszeile blieb NULL) - Login fand ihn, Session-Insert
// scheiterte an user_id NULL (503 fuer immer). Echte id vergeben.
async function healUserId138(env, user) {
  if (!user || user.id != null || user._rowid138 == null) return user;
  for (let i = 0; i < 2; i++) {
    try {
      await run(env, `UPDATE users SET id=(SELECT COALESCE(MAX(id),0)+1 FROM users)
        WHERE rowid=?1 AND id IS NULL`, user._rowid138);
      const row = await first(env, 'SELECT id FROM users WHERE rowid=?1', user._rowid138);
      if (row?.id != null) { user.id = row.id; return user; }
    } catch { /* Unique-Race/FK-Mismatch: unten Kopie */ }
  }
  // FK-Mismatch (Alt-users.id kein PK, Kind-Tabellen referen-
  // zieren users(id)): id-Update ist DB-seitig unmoeglich.
  // Konto als Kopie mit echter id retten, Alt-Zeile entwerten
  // (unbestaetigt), damit Login die Kopie waehlt. Kein Konto
  // geht verloren, Passwort/Profil-Daten bleiben gleich.
  try {
    const cols = Object.keys(user).filter((c) => c !== 'id'
      && c !== '_rowid138' && /^[A-Za-z_][A-Za-z0-9_]*$/.test(c));
    const res = await insertRow137(env, 'users', cols,
      cols.map((c) => user[c]), cols);
    const row = await first(env,
      'SELECT id FROM users WHERE username=?1 AND email IS ?2 ORDER BY id DESC LIMIT 1',
      user.username, user.email ?? null);
    const newId = row?.id ?? res.meta?.last_row_id;
    if (newId != null) {
      await run(env, 'UPDATE users SET email_verified_at=NULL WHERE rowid=?1',
        user._rowid138).catch(() => {});
      user.id = newId;
    }
  } catch { /* ehrlich 503 im Aufrufer statt Fake-Login */ }
  return user;
}
async function login(env, req, body) {
  // 140/9468: ?foo=1 wurde still ignoriert (Login trotzdem ok).
  try { if (queryBad140(new URL(req.url)))
    return fail(400, 'login_field_unsupported', 'Diese Angabe gibt es bei der Anmeldung nicht. Du wurdest nicht angemeldet.'); } catch { /* URL kaputt: unten ehrlich */ }
  if (!humanOk(body)) return fail(403, 'human_required', 'Bitte bestätige: Ich bin kein Roboter.');
  // Snapshot 85 (KI8, 3974/3977): remember_me:false/session_days:1
  // wurden still ignoriert - die Sitzung lief trotzdem 30 Tage.
  if (body.remember_me === false || body.remember === false
      || (body.session_days !== undefined && body.session_days !== SESSION_DAYS)
      || (body.session_duration_days !== undefined && body.session_duration_days !== SESSION_DAYS))
    return fail(400, 'login_session_unsupported', 'Die Anmeldung gilt immer 30 Tage; kürzer oder ohne Merken gibt es hier nicht. Du wurdest nicht angemeldet.');
  // Snapshot 86 (KI6, 4052): widerspruechliche Login-Felder wurden
  // still auf das erste reduziert, ein OTP/2FA-Code still ignoriert
  // (Anmeldung ohne den behaupteten zweiten Faktor).
  // 100/5461: dieselbe Identitaet in anderer Schreibweise in
  // mehreren Feldern (mr_flammenfurz + MrFlammenfurz, E-Mail mit
  // Leerzeichen) ist kein Widerspruch - kanonisch vergleichen.
  // 145/9902: login:123 neben gueltigem username wurde still
  // ignoriert und eingeloggt, email:null ebenso. Falscher Typ
  // ehrlich 400; leeres Textfeld bleibt Bestand (95/4961).
  if (['login', 'email', 'username'].some((f) =>
      body[f] !== undefined && !isStr(body[f])))
    return fail(400, 'login_field_unsupported', 'Bitte Login als Text eingeben. Du wurdest nicht angemeldet.');
  const loginIds = ['login', 'email', 'username']
    .filter((f) => isStr(body[f]) && norm(body[f]))
    .map((f) => { const n = norm(body[f]); return n.includes('@') ? n : usernameKey(n); });
  if (new Set(loginIds).size > 1
      || ['otp', 'totp', 'two_factor_code', 'mfa_code']
        .some((f) => body[f] !== undefined && body[f] !== null && body[f] !== ''))
    return fail(400, 'login_field_unsupported', 'Bitte nur einen Login angeben; einen Zwei-Faktor-Code gibt es hier nicht. Du wurdest nicht angemeldet.');
  // 92/4664: unbekannte Angaben (captcha_token/device_id/plan/...)
  // ehrlich ablehnen statt still zu ignorieren; nur Checkbox.
  if (Object.keys(body).some((k) => !['login', 'email', 'username',
    'password', 'human', 'website'].includes(k)))
    return fail(400, 'login_field_unsupported', 'Diese Angabe gibt es bei der Anmeldung nicht (kein Captcha, nur „Ich bin kein Roboter“). Du wurdest nicht angemeldet.');
  // 95/4961: leeres login:'' blockierte ein gueltiges username-Feld
  // (?? greift nur bei null) - erstes nicht-leeres Feld zaehlt.
  const loginRaw = [body.login, body.email, body.username]
    .find((v) => isStr(v) && norm(v)) ?? body.login ?? body.email ?? body.username;
  if (!isStr(loginRaw) || !isStr(body.password)) return fail(400, 'missing_fields', 'Bitte Login und Passwort eingeben.');
  const loginId = norm(loginRaw);
  const password = body.password;
  if (!loginId || !password) return fail(400, 'missing_fields', 'Bitte Login und Passwort eingeben.');
  // 93 Login-Prioritaet: Kern-Tabellen selbst heilen, falls Router-
  // Compat scheiterte (Health ok, Anmeldung 'Gerade nicht moeglich').
  try { await ensureAuthTables(env); } catch { /* Handler unten meldet echten DB-Fehler ehrlich */ }
  // Snapshot 98 (KI7): Rate-Limits erst nach der Kandidaten-Suche
  // unten - das RICHTIGE Passwort des Haupt-Admins darf nie an
  // einem Limit scheitern (nie ausgesperrt), falsche Versuche
  // gegen ihn werden gezaehlt und verzoegert statt ihn zu sperren.
  const loginRateLimited = async () => {
    if (!(await limitBy(env, req, 'login-ip', '', 50, 900))) return true;
    return !(await limitBy(env, req, 'login', loginIds[0] || loginId, 10, 900)); // 148/10206 Trenner/exakt gleicher Zaehler
  };
  // 95/4961: Alt-Dubletten (MrFlammenfurz + mrflammenfurz, Leer-
  // zeichen in der DB): exakte Schreibweise waehlte das falsche
  // Konto und meldete trotz richtigem Passwort "falsch". Alle
  // Treffer (gedeckelt) per Passwort pruefen; bei Gleichstand
  // Haupt-Admin, dann bestaetigtes, dann aeltestes Konto.
  // 96/5070: Haupt-Admin/bestaetigte Dubletten zuerst, sonst fiel
  // das echte Konto bei >5 Alt-Dubletten aus dem LIMIT-5-Fenster.
  let cands;
  // 137/9103: Identitaet muss treffen. Vorher zog die Query den
  // Haupt-Admin bei JEDEM Login mit und der Filter behielt ihn:
  // falscher Name + Haupt-Passwort loggte als Haupt-Admin ein,
  // jeder Fehlversuch zaehlte global als Haupt-Admin-Fehlversuch.
  // Trenner-/Leerzeichen-/Zero-Width-/Vollbreite-Schreibweisen in
  // der DB wieder gefunden (kleine Replace-Kette statt NORM-Riese),
  // Haupt-Admin/Bestaetigte zuerst statt LIMIT-20 nach id.
  // 138/9205: kleine 137-Kette fand Vollbreite-GROSS, gemischte
  // Vollbreite, ＿-Trenner und Tab im DB-Namen nicht (401 trotz
  // richtigem Passwort) - NORM_SQL wie Register/Resend nutzen.
  // Sortierung: echter Haupt-Admin + echt Bestaetigte zuerst
  // ('0'/'' ist nicht bestaetigt, verdrängte sonst bei >20
  // Dubletten das echte Konto aus dem LIMIT-20-Fenster).
  const loginQuery137 = (withRowid = true) => all(env,
    `SELECT *${withRowid ? ', rowid AS _rowid138' : ''} FROM users WHERE ${USERNAME_KEY_SQL('username')}=?2
       OR ${NORM_SQL('email')}=?1
     ORDER BY (${MAIN_SQL('users')}) DESC,
       (${VERIFIED_SQL('email_verified_at')}) DESC, id ASC LIMIT 20`,
    loginId, usernameKey(loginId));
  const loginCands138 = async () => {
    try { return await loginQuery137(true); }
    catch (e) { if (/no such column: rowid|has no column named rowid/i.test(String(e?.message || '')))
      return loginQuery137(false); throw e; }
  };
  // 144/9807: Haupt-Admin nur mit exakter Identitaet (Name
  // exakt MrFlammenfurz oder seine E-Mail) - Trenner-Variante
  // mr_flammenfurz + Admin-Passwort loggte als Superadmin ein,
    // obwohl isMainAdmin Trenner-Namen nie Admin gibt. Normale
  // Konten behalten die Trenner-Schreibweise fuer sich selbst.
  // 148/10206: alle angegebenen Schreibweisen zaehlen, nicht
  // nur die erste - login:'mr_flammenfurz' + username:
  // 'MrFlammenfurz' gab 401, umgekehrte Reihenfolge 200.
  // Haupt-Admin weiter nur exakt (eine Angabe muss exakt sein),
  // Trenner allein bleibt 401, fremder Name+Admin-PW 401.
  const loginNorms148 = ['login', 'email', 'username']
    .filter((f) => isStr(body[f]) && norm(body[f])).map((f) => norm(body[f]));
  const candOk144 = (u) => isMainAdmin(u)
    ? loginNorms148.some((v) => norm(u.username) === v || norm(u.email) === v)
    : loginNorms148.some((v) => usernameKey(u.username) === usernameKey(v) || norm(u.email) === v);
  try { cands = (await loginCands138()).filter(candOk144); }
  catch (e) {
    try { await ensureAuthTables(env, true); // 137 Force-Heal statt Ready-Cache
      cands = (await loginCands138()).filter(candOk144); // 144/9807
    } catch (e2) { e = e2;
    console.error('login db', e && e.message);
    return fail(503, 'temporarily_unavailable', 'Anmeldung gerade nicht möglich (Datenbank). Du wurdest nicht angemeldet, bitte gleich noch einmal versuchen.',
      { reason: 'database_unavailable', retryable: true, retry_after_seconds: 30 });
    }
  }
  let user = null;
  const pickUser = async () => {
    for (const c of cands) {
      if (await verifyPassword(password, c.password_hash)) {
        if (!user || (isMainAdmin(c) && !isMainAdmin(user))
            || (isMainAdmin(c) === isMainAdmin(user) && verifiedAt(c) && !verifiedAt(user))) user = c;
      }
    }
  };
  // 146/10004: Passwort zuerst fuer ALLE (wie Haupt-Admin/Bots
  // bisher) - richtiges Passwort zaehlt nie als Versuch und
  // sperrt nie aus (Multi-Device: 11. Geraet/erneutes Anmelden
  // in 15 Min. gab vorher 429 trotz richtigem Passwort).
  // Gezaehlt werden nur Fehlversuche je IP+Login bzw. IP;
  // Raten bleibt gedrosselt, Aussperren des echten Kontos
  // durch fremde Fehlversuche von anderer IP unmoeglich.
  await pickUser();
  if (!cands.length) await verifyPassword(password, DUMMY_PASSWORD_HASH); // Timing wie falsches Passwort
  if (!user) {
    if (cands.some((c) => isMainAdmin(c))) {
      // Falsche Versuche gegen Haupt-Admin: gezaehlt+verzoegert,
      // richtiges Passwort kommt oben immer durch.
      let failuresOk = true;
      try { failuresOk = await rateLimit(env, 'login-main-fail', 10, 900); } catch { /* 401 bleibt ehrlich */ }
      if (!failuresOk) {
        await new Promise((r) => setTimeout(r, 1500));
        const wait153 = retryAfterWindow153(900); // 153/11907
        return json(429, { ok: false, code: 'rate_limited', error: `Zu viele Anmeldeversuche. Bitte ${Math.ceil(wait153 / 60)} Min. warten.`, reason: 'rate_limited', retryable: true, retry_after_seconds: wait153 }, { 'retry-after': String(wait153) });
      }
      return fail(401, 'invalid_login', 'Login oder Passwort falsch.', { reason: 'invalid_credentials', retryable: false });
    }
    if (await loginRateLimited()) {
      const wait153 = retryAfterWindow153(900); // 153/11907
      return json(429, { ok: false, code: 'rate_limited', error: `Zu viele Anmeldeversuche. Bitte ${Math.ceil(wait153 / 60)} Min. warten.`, reason: 'rate_limited', retryable: true, retry_after_seconds: wait153 }, { 'retry-after': String(wait153) });
    }
    return fail(401, 'invalid_login', 'Login oder Passwort falsch.', { reason: 'invalid_credentials', retryable: false });
  }
  // 101/5562: richtiges Passwort des Haupt-Admins sperrt nie aus
  // (Verifizierung/Alter in Alt-DB verloren = trotzdem rein).
  if (!isMainAdmin(user) && !verifiedAt(user)) return fail(403, 'email_not_verified', 'Bitte zuerst deine E-Mail-Adresse bestätigen.', { reason: 'email_not_verified', retryable: false }); // 110/6467
  // Snapshot 59 (KI9, 1383): Gesperrte (Strike/permanent) bekommen
  // eine Einspruch-Sitzung statt 403 ohne Session - Strike loescht
  // alle Sessions, danach war der Einspruch unerreichbar. Das
  // Router-Gate + Handler-Gate lassen damit nur /api/me, Logout
  // und me/moderation(/appeal) zu, alles andere bleibt 403.
  // Haupt-Admin wird nie gesperrt (appealOnly bleibt false).
  const suspendedUntil = !isMainAdminName(user) ? activeSuspensionUntil(user) : null; // 92/4662+153/12204 Name nie gesperrt
  const appealOnly = !isMainAdminName(user) && (strictFlag(user.is_banned) || !!suspendedUntil);
  if (!isMainAdmin(user) && !adultOk(user.birthdate)) return fail(403, 'age_not_eligible', 'Flivanto ist nur für Personen von 18 bis 120 Jahren.', { reason: 'age_not_eligible', retryable: false }); // 90/4467 + 110/6467: ehrlich auch die Obergrenze
  // Snapshot 49: Deaktivieren verspricht "durch erneute Anmeldung
  // wieder aktiviert" (legacy createSession tut das), der App-Login
  // blockierte aber fuer immer. Nach Passwort+allen Checks oben
  // reaktivieren; Dating bleibt aus, Matches bleiben beendet.
  await healUserId138(env, user); // 138/9207 vor jeder id-Nutzung
  if (presentTs(user.deactivated_at) && !appealOnly) { // Snapshot 59: Sperre reaktiviert nichts
    await run(env, 'UPDATE users SET deactivated_at=NULL, updated_at=?1 WHERE id=?2', nowIso(), user.id);
    user.deactivated_at = null;
  }
  // Snapshot 55 (KI8): Alt-Hash (legacy salt:hex oder weniger
  // Iterationen) nach erfolgreichem Login still auf das aktuelle
  // pbkdf2$-Format anheben; Fehler dabei kippen den Login nicht.
  if (!String(user.password_hash || '').startsWith(`pbkdf2$${PBKDF2_ITER}$`)) {
    try {
      await run(env, 'UPDATE users SET password_hash=?1, updated_at=?2 WHERE id=?3',
        await hashPassword(password), nowIso(), user.id);
    } catch { /* naechster Login versucht es erneut */ }
  }
  let token;
  try { token = await createSession(env, req, user.id); } // multi-device: old sessions stay valid
  catch (e) {
    try { await ensureAuthTables(env, true); // 137/9104 Force-Heal+1 Retry
      token = await createSession(env, req, user.id); }
    catch (e2) { e = e2; // 107/6162 ehrlich 503 statt 500
    console.error('login session', e && e.message);
    return fail(503, 'temporarily_unavailable', 'Anmeldung gerade nicht möglich (Sitzung konnte nicht angelegt werden). Bitte gleich noch einmal versuchen.',
      { reason: 'database_unavailable', retryable: true, retry_after_seconds: 30 });
    }
  }
  // 147/10156: Invite-Belohnung idempotent nachholen, falls sie
  // bei der Bestaetigung nicht ging (Flag aus/Einlader gesperrt/
  // Wallet-Fehler) - sonst blieb sie fuer immer offen. Nur
  // bestaetigte echte Registrierung, Ledger-Key verhindert Doppel.
  if (!appealOnly && verifiedAt(user))
    await rewardReferral146(env, user.id).catch(() => {});
  await attachProfileMedia(env, user);
  return json(200, { ok: true, user: publicUser(user, { self: true }),
    ...(appealOnly ? { appeal_only: true,
      suspension: { permanent: strictFlag(user.is_banned), until: strictFlag(user.is_banned) ? null : suspendedUntil },
      message: strictFlag(user.is_banned)
        ? '🚫 Dieses Konto ist dauerhaft gesperrt. Du kannst in der App Einspruch einlegen.'
        : `🚫 Konto gesperrt bis ${new Date(suspendedUntil).toLocaleString('de-DE')}. Du kannst in der App Einspruch einlegen.` } : {}) },
    { 'set-cookie': sessionCookie(req, token, SESSION_DAYS * 86400) });
}

async function passwordResetRequest(env, req, body) {
  // 146/10003: Query-Angaben ehrlich 400 statt still ignoriert.
  try { if (queryBad140(new URL(req.url)))
    return fail(400, 'field_unsupported', 'Diese Angabe gibt es hier nicht. Es wurde nichts ausgeführt, ein Link bleibt gültig.'); } catch { /* URL kaputt: unten ehrlich */ }
  if (!humanOk(body)) return fail(403, 'human_required', 'Bitte bestätige: Ich bin kein Roboter.');
  if (hasForeignField(body, ['email', 'username', 'login', 'human', 'website']))
    return fail(400, 'field_unsupported', 'Diese Angabe gibt es hier nicht (kein Captcha, nur „Ich bin kein Roboter“). Es wurde nichts gesendet.');
  // Snapshot 86 (KI6, 4054): wie Resend - Benutzername allein
  // bekam die generische Meldung, ohne dass etwas gesendet wurde.
  // 145/9902: email/username/login mit falschem Typ (Zahl/
  // Objekt/true) bekam generisches 202 bzw. wurde neben einer
  // gueltigen E-Mail still ignoriert (Fake-Erfolg, nichts
  // gesendet). Formfehler ehrlich 400, kein Konto-Leak.
  if (['email', 'username', 'login'].some((f) =>
      body[f] !== undefined && !isStr(body[f])))
    return fail(400, 'field_unsupported', 'Bitte die E-Mail-Adresse als Text eingeben. Es wurde nichts gesendet.');
  if (!isStr(body.email) && (isStr(body.username) || isStr(body.login)))
    return fail(400, 'email_required', 'Bitte deine E-Mail-Adresse eingeben; mit dem Benutzernamen allein kann kein Link gesendet werden.');
  if (isStr(body.email) && norm(body.email) && ((isStr(body.username) && norm(body.username)) || (isStr(body.login) && norm(body.login))))
    return fail(400, 'field_unsupported', 'Bitte nur die E-Mail-Adresse angeben. Es wurde nichts gesendet.'); // 144/9805
  const email = isStr(body.email) ? norm(body.email) : ''; // Snapshot 72 (KI8)
  const generic = json(202, { ok: true, message: 'Wenn ein Konto existiert, wurde ein Link gesendet.' });
  if (!isEmail(email)) return generic;
  try { await ensureAuthTables(env); } catch { return generic; }
  let cands; // 138/9206 Drop-nach-Ready: Force-Heal+Retry
  try { cands = await all(env, `SELECT * FROM users WHERE ${NORM_SQL('email')}=?1 ORDER BY id ASC`, email); }
  catch { await ensureAuthTables(env, true);
    cands = await all(env, `SELECT * FROM users WHERE ${NORM_SQL('email')}=?1 ORDER BY id ASC`, email); }
  // 102/5662: Haupt-Admin bekommt den Reset-Link auch bei verlorener
  // Verifizierung (Mail an seine eigene Adresse beweist den Besitz)
  // und nie per Quota ausgesperrt; alle anderen nur bestaetigt+Quota.
  const mainCand = cands.find((u) => isMainAdmin(u)) || null;
  const user = mainCand || cands.find((u) => verifiedAt(u)) || null;
  if (!mainCand) {
    if (!(await limitBy(env, req, 'pwreset-ip', '', 10, 3600))) return generic;
    if (!(await limitBy(env, req, 'pwreset', email, 3, 3600))) return generic;
  }
  if (user) await healUserId138(env, user); // 138/9207
  let devToken147 = null; // 147 s. devMailTokenOk147
  if (user && !strictFlag(user.is_test_bot) && !/\.invalid$/i.test(email)
      && (verifiedAt(user) || isMainAdmin(user))
      && (emailConfigured(env) || devMailTokenOk147(env, req)) // 120/7466 + 147 Dev
      && !(isMainAdmin(user) && await recentMailToken(env, user.id, 'password_reset'))) {
    try { const t147 = await mailTokenLink(env, user, 'password_reset');
      if (devMailTokenOk147(env, req)) devToken147 = t147;
    } catch { /* generic */ } } // Snapshot 59: auch Gesperrte (Einspruch nach Reset+Login)
  return devToken147 ? json(202, { ok: true,
    message: 'Wenn ein Konto existiert, wurde ein Link gesendet.',
    dev_token: devToken147 }) : generic;
}
async function passwordResetConfirm(env, req, body) {
  // 146/10003: Query-Angaben ehrlich 400 statt still ignoriert.
  try { if (queryBad140(new URL(req.url)))
    return fail(400, 'field_unsupported', 'Diese Angabe gibt es hier nicht. Es wurde nichts ausgeführt, ein Link bleibt gültig.'); } catch { /* URL kaputt: unten ehrlich */ }
  // Snapshot 50: Die Checkbox auf der Reset-Seite war Dekoration
  // (wurde nicht gesendet/geprueft) - jetzt echt wie Login/Register.
  if (!humanOk(body)) return fail(403, 'human_required', 'Bitte bestätige: Ich bin kein Roboter.');
  // Snapshot 85 (KI8, 3974/3977): keep_sessions/logout_all:false
  // wurden still ignoriert und alle Sitzungen geloescht. Vor dem
  // Token-Verbrauch ablehnen, der Link bleibt gueltig.
  // 144/9806: keep_sessions:"true" wurde still ignoriert.
  // 153/11911+11919: direkt eingeloggt ist der einzige Weg -
  // auto_login/login:false ehrlich 400 vor Verbrauch, Link gilt.
  if ((body.auto_login !== undefined && body.auto_login !== true)
      || (body.login !== undefined && body.login !== true))
    return fail(400, 'password_reset_unsupported', 'Nach dem Zurücksetzen bist du auf diesem Gerät direkt angemeldet; ohne Anmeldung gibt es hier nicht. Das Passwort wurde nicht geändert, der Link bleibt gültig.');
  if ((body.keep_sessions !== undefined && body.keep_sessions !== false)
      || (body.keep_other_sessions !== undefined && body.keep_other_sessions !== false)
      || (body.logout_all !== undefined && body.logout_all !== true))
    return fail(400, 'password_reset_unsupported', 'Nach dem Zurücksetzen werden alle anderen Geräte abgemeldet und dieses direkt angemeldet; andere Sitzungen behalten gibt es nicht. Das Passwort wurde nicht geändert.');
  if (hasForeignField(body, ['token', 'password', 'human', 'website',
    'keep_sessions', 'keep_other_sessions', 'logout_all', 'auto_login', 'login']))
    return fail(400, 'field_unsupported', 'Diese Angabe gibt es hier nicht. Das Passwort wurde nicht geändert, der Link bleibt gültig.');
  const password = isStr(body.password) ? body.password : '';
  if (newPasswordBad148(password)) return fail(400, 'weak_password', 'Passwort mindestens 8 Zeichen und nicht nur Leerzeichen.'); // 148/10202
  try { await ensureAuthTables(env); } catch { /* 153/11917 suspended_until heilen, Fehler ehrlich unten */ }
  const row = await peekEmailToken(env, body.token, 'password_reset');
  // 146/10005: nur ungueltige Token zaehlen (Raten), gueltiger
  // Link nie 429 (Haupt-Admin wie alle, geteiltes NAT).
  if (!row) { const dup153 = await resetDuplicate153(env, req, body); // 153/11914
    if (dup153) return dup153;
    return !(await limitBy(env, req, 'pwreset-confirm', '', 30, 3600))
    ? fail(429, 'rate_limited', 'Zu viele Versuche. Bitte später erneut.')
    : fail(400, 'invalid_token', 'Link ungültig oder abgelaufen.'); }
  // Snapshot 48: Reset nur fuer verifizierte, erwachsene, aktive Konten
  // (vorher wechselte auch ein gesperrtes/deaktiviertes Konto sein
  // Passwort) - und der Link bleibt bei Ablehnung gueltig.
  if (!isMainAdmin(row) && (!verifiedAt(row) || !adultOk(row.birthdate))) { // 102/5662 Haupt-Admin nie ausgesperrt; Snapshot 59: Sperre/Deaktivierung blockiert Reset nicht
    return fail(403, 'not_eligible', 'Konto kann so nicht wiederhergestellt werden.');
  }
  const usedAt = await consumeEmailToken(env, row);
  if (!usedAt) return await resetDuplicate153(env, req, body) // 153/11914 Race
    || fail(400, 'invalid_token', 'Link ungültig oder abgelaufen.');
  try {
    const newHash138 = await hashPassword(password);
    const applyReset138 = async () => {
      await run(env, 'UPDATE users SET password_hash=?1, updated_at=?2 WHERE id=?3', newHash138, nowIso(), row.user_id);
      // 153/11915: wie Login - Deaktivierung endet mit dem
      // Mail-Beweis, ausser Sperre (nur Einspruch-Sitzung).
      if (!appealInfo153(row).appeal_only && presentTs(row.deactivated_at))
        await run(env, 'UPDATE users SET deactivated_at=NULL, updated_at=?1 WHERE id=?2', nowIso(), row.user_id);
      await run(env, 'DELETE FROM sessions WHERE user_id=?1', row.user_id);
      // 145/9905: alte Mail-Links sterben mit dem Reset -
      // ein Leftover-Verify-Link loggte sonst nach dem Reset
      // direkt ein (Sessions weg, Link lebte), ein zweiter
      // Reset-Link setzte das Passwort erneut. Nur unbenutzte
      // (Duplicate-Reload-Semantik bleibt), Legacy ebenso.
      await run(env, 'DELETE FROM email_tokens WHERE user_id=?1 AND used_at IS NULL', row.user_id);
      try { await run(env, 'DELETE FROM email_verification_tokens WHERE user_id=?1 AND used_at IS NULL', row.user_id); } catch { /* Tabelle fehlt */ } };
    try { await applyReset138(); }
    catch { await ensureAuthTables(env, true); await applyReset138(); } // 138/9206
  } catch (e) { await unconsumeEmailToken(env, row, usedAt); throw e; }
  // 153/11911: direkt eingeloggt - frische Session NACH dem
  // Loeschen aller alten (andere Geraete bleiben abgemeldet).
  // 153/11916: Session-Fehler hier darf den Link nicht wieder
  // beleben (Passwort ist schon geaendert) - ehrlich session:
  // false + manuell anmelden statt Fake-Direktlogin.
  const user = await first(env, 'SELECT * FROM users WHERE id=?1', row.user_id)
    .catch(() => null);
  if (!user) return json(200, { ok: true, session: false,
    message: 'Passwort geändert. Bitte melde dich mit dem neuen Passwort an.' });
  let token153;
  try { token153 = await createSession(env, req, user.id); }
  catch { try { await ensureAuthTables(env, true);
      token153 = await createSession(env, req, user.id); }
    catch { return json(200, { ok: true, session: false,
      message: 'Passwort geändert. Bitte melde dich mit dem neuen Passwort an.' }); } }
  await attachProfileMedia(env, user);
  return json(200, { ok: true, session: true, redirect: '/',
    message: 'Passwort geändert – du bist direkt angemeldet. Andere Geräte wurden abgemeldet.',
    ...appealInfo153(user), user: publicUser(user, { self: true }) },
    { 'set-cookie': sessionCookie(req, token153, SESSION_DAYS * 86400) });
}

// ---------- account ----------
async function patchProfile(env, req, user, body) {
  // Snapshot 54 (KI8): Profil-PATCH war ungedrosselt (Moderation +
  // DB-Schreibzugriff pro Aufruf) - grosszuegig 60/Minute je Konto.
  // 102/5662: Haupt-Admin nie per Rate-Limit ausgesperrt (rateOk).
  if (!(await rateOk(env, user, `profile-patch:${user.id}`, 60, 60))) return fail(429, 'rate_limited', 'Zu viele Änderungen in kurzer Zeit. Bitte kurz warten.');
  const allowed = ['display_name', 'bio', 'show_city', 'show_distance', 'visibility', 'friend_invite_dismissed']; // 130/8468
  const keys = Object.keys(body);
  const foreign = keys.filter((k) => !allowed.includes(k));
  if (foreign.length) return fail(400, 'field_not_changeable', `Nicht änderbar: ${foreign.slice(0, 5).map((k) => k.slice(0, 40)).join(', ')}`);
  // 121/7568: Test-Bots nie Dating/Standort - Opt-in ehrlich
  // ablehnen statt Bot-Stadt/Distanz irgendwo sichtbar zu machen.
  if (strictFlag(user.is_test_bot)
      && (body.show_city === true || body.show_distance === true))
    return fail(400, 'dating_location_only', 'Test-Bots haben kein Dating und keinen Standort. Es wurde nichts geändert.',
      { reason: 'dating_location_only', retryable: false });
  // 122/7661: Test-Bot bleibt oeffentlich erkennbar - privat/
  // followers versteckte den Bot wie einen echten Menschen.
  if (strictFlag(user.is_test_bot) && 'visibility' in body
      && body.visibility !== 'public')
    return fail(400, 'test_bot_public_only', 'Test-Bots bleiben öffentlich als Bot erkennbar. Es wurde nichts geändert.');
  const sets = [], vals = [];
  let i = 1;
  // Snapshot 47: strikt wie Legacy-Validierung - keine Typ-Coercion
  // ("false" ist kein Stadt-Opt-in, {} wird nicht "[object Object]")
  // und kein stilles Abschneiden ueberlanger Werte.
  if ('display_name' in body) {
    if (typeof body.display_name !== 'string') return fail(400, 'invalid_name', 'Bitte Namen eingeben.');
    const v = body.display_name.trim();
    if (!v || [...v].length > 50 || hasControlChars(v) || !hasVisibleBase149(v)) return fail(400, 'invalid_name', 'Anzeigename: bitte 1 bis 50 sichtbare Zeichen.'); // 149/10301
    if (isImpersonatingName(v, user.username) && !isMainAdmin(user)) return fail(400, 'name_reserved', 'Dieser Name ist reserviert. Bitte wähle einen anderen.');
    // 133/8765: 🤖 nur echte Test-Bots, kein Fake-Bot per Umbenennen.
    // 142/9667: auch 'x🤖' bei Normalen nie.
    if (!strictFlag(user.is_test_bot) && v.includes('🤖'))
      return fail(400, 'invalid_name', '🤖 nur für Test-Bots.');
    // 142/9664: Bot darf sich nicht als andere Bot-Nummer/
    // TEST-Profil ausgeben (TestBot1 hiess '🤖 Test-Bot 99').
    if (strictFlag(user.is_test_bot)) {
      const own142 = /^testbot([1-9]|[1-4]\d|50)$/i
        .exec(String(user.username || '').trim());
      const claim142 = /(?:test[\s._-]*bot|test\s+profil)\s*0*(\d{1,3})/i
        .exec(v.normalize('NFKC'));
      if (claim142 && (!own142 || Number(claim142[1]) !== Number(own142[1])))
        return fail(400, 'invalid_name',
          'Test-Bot darf nur seine eigene Bot-Nummer im Namen tragen. Es wurde nichts geändert.');
    }
    // 120/7462: Test-Bot bleibt 🤖-erkennbar, auch nach
    // eigenem Umbenennen (nie als echter Mensch auftreten).
    // 139/9366: Schreibpfad kanonisch - 🤖🤖🤖 Anna wird
    // als 🤖 Anna gespeichert, nicht gestapelt.
    const vBot = strictFlag(user.is_test_bot)
      ? [...('🤖 ' + (v.replace(/^(?:🤖[\s️]*)+/, '').trim()
          || user.username))].slice(0, 50).join('') : v;
    sets.push(`display_name=?${i++}`); vals.push(vBot);
  }
  if ('bio' in body) {
    if (body.bio !== null && typeof body.bio !== 'string') return fail(400, 'invalid_bio', 'Bio: bitte Text eingeben.');
    const v = body.bio === null ? '' : body.bio.trim();
    if ([...v].length > 200 || hasControlChars(v.replace(/\n/g, ''))) return fail(400, 'invalid_bio', 'Bio: bitte höchstens 200 Zeichen.');
    sets.push(`bio=?${i++}`); vals.push(v);
  }
  for (const field of ['show_city', 'show_distance']) {
    if (field in body) {
      if (typeof body[field] !== 'boolean') return fail(400, 'invalid_visibility', 'Sichtbarkeit muss an oder aus sein.');
      sets.push(`${field}=?${i++}`); vals.push(body[field] ? 1 : 0);
    }
  }
  if ('visibility' in body) {
    if (!['public', 'followers', 'private'].includes(body.visibility)) return fail(400, 'invalid_visibility', 'Ungültige Sichtbarkeit.');
    /*148/10227: Dezent an = privat; Sichtbarkeit daneben
      auf oeffentlich zu stellen umging den Dezent-Modus
      (Dating/Suche wieder sichtbar, Schalter sagte an). */
    if (body.visibility !== 'private') {
      const priv148 = await first(env,
        'SELECT discreet_mode FROM user_privacy146 WHERE user_id=?1', user.id)
        .catch(() => null);
      if (strictFlag(priv148?.discreet_mode))
        return fail(409, 'discreet_active',
          'Dezent-Modus ist an (Profil privat). Bitte erst den Dezent-Modus ausschalten. Es wurde nichts geändert.');
    }
    sets.push(`visibility=?${i++}`); vals.push(body.visibility);
  }
  if ('friend_invite_dismissed' in body
      && typeof body.friend_invite_dismissed !== 'boolean')
    return fail(400, 'invalid_preference', 'Freunde-einladen bitte an oder aus wählen. Es wurde nichts geändert.');
  if (!sets.length && !('friend_invite_dismissed' in body))
    return fail(400, 'nothing_to_change', 'Nichts zu ändern.');
  // Snapshot 51: Anzeigename/Bio serverseitig moderieren (Direkt-API
  // ging vorher ungeprueft durch). Nur mitgesendete Felder, bei Block
  // wird nichts gespeichert; Verwarnung/Strike wie ueberall.
  const modText = [('display_name' in body ? body.display_name.trim() : ''),
    ('bio' in body && body.bio ? body.bio.trim() : '')].filter(Boolean).join(' ');
  if (modText) {
    const mod = await moderate(env, user, modText, 'profile');
    if (!mod.allowed) return moderationFail(mod);
  }
  sets.push(`updated_at=?${i++}`); vals.push(nowIso(), user.id);
  const patchUpd = await run(env, `UPDATE users SET ${sets.join(',')} WHERE id=?${i}`, ...vals);
  if (!patchUpd.meta?.changes) return fail(409, 'account_gone', 'Konto nicht mehr vorhanden. Es wurde nichts geändert.'); // 90/4469
  // Kanonisch ist profiles.* (Einstellungen/legacy schreiben dorthin):
  // Alt-Feld-Schreibzugriff darf keinen veralteten Stand hinterlassen.
  try {
    await ensureProfileRow(env, user.id); // 101 Zusatz Alt-Schema
    if ('friend_invite_dismissed' in body)
      await setFriendInviteDismissed130(env, user.id, body.friend_invite_dismissed);
    if ('visibility' in body) await run(env, 'UPDATE profiles SET account_visibility=?1 WHERE user_id=?2', body.visibility, user.id);
    if ('show_city' in body) await run(env, 'UPDATE profiles SET show_city=?1 WHERE user_id=?2', body.show_city ? 1 : 0, user.id);
    if ('show_distance' in body) await run(env, 'UPDATE profiles SET show_distance=?1 WHERE user_id=?2', body.show_distance ? 1 : 0, user.id);
  } catch { /* profiles-Tabelle legt der Router an; users-Stand bleibt */ }
  const fresh = await first(env,
    `SELECT u.*, p.account_visibility AS account_visibility,
            p.show_city AS profile_show_city, p.show_distance AS profile_show_distance,
            ui.friend_invite_dismissed AS friend_invite_dismissed
     FROM users u LEFT JOIN profiles p ON p.user_id = u.id
     LEFT JOIN user_ui_preferences ui ON ui.user_id = u.id WHERE u.id = ?1`, user.id);
  if (!fresh) return fail(409, 'account_gone', 'Konto nicht mehr vorhanden.'); // 90/4469
  // 130/8468: Prefs-Schreibfehler oben wird geschluckt
  // (profiles-Heilung) - Erfolg nur bei echtem DB-Stand.
  if ('friend_invite_dismissed' in body
      && strictFlag(fresh.friend_invite_dismissed) !== body.friend_invite_dismissed)
    return fail(409, 'preference_not_saved',
      'Freunde-einladen-Einstellung konnte nicht gespeichert werden. Bitte über /api/me/preferences erneut versuchen.');
  await attachProfileMedia(env, fresh);
  return json(200, { ok: true, user: publicUser(fresh, { self: true }) });
}

// ---------- Profil lesen (Snapshot 99, KI7 Zusatz) ----------
// 'Profil Zahlen/Details konnten nicht geladen': /me lief (app.js),
// /me/profile + /me/stats liefen nur in legacy.js und fielen bei
// fehlenden Tabellen/Spalten (Migrationen nicht ausgefuehrt) oder
// Compat-Fehler pauschal auf 503. Hier dieselben Endpunkte
// selbstheilend in app.js: fehlende Tabellen/Spalten werden
// angelegt, echte Zahlen aus der DB, kein Fake-0 bei Fehler.
const profileReadByDb = new WeakMap();
async function ensureProfileReadTables(env, force140 = false) {
  if (!env?.DB) throw new Error('db_unavailable');
  const st = profileReadByDb.get(env.DB);
  if (st?.promise) {
    if (!force140) return st.promise;
    await st.promise.catch(() => {}); // 140/9461 wie Auth 138
    return ensureProfileReadTables(env, true);
  }
  if (st?.ready && !force140) return;
  if (force140) profileReadByDb.delete(env.DB);
  const promise = (async () => {
    await ensureAuthTables(env);
    // 105: 1 Probe statt 6 CREATE + 6 tableInfo je kaltem
    // Profil-Request; gesund = 0 Writes (Profil-'Interner Fehler').
    const creates = {
      profiles: `CREATE TABLE IF NOT EXISTS profiles(user_id INTEGER PRIMARY KEY,
         looking_for TEXT, interests TEXT, is_visible INTEGER NOT NULL DEFAULT 0,
         gender TEXT, dating_visible INTEGER NOT NULL DEFAULT 0,
         dating_suspended INTEGER NOT NULL DEFAULT 0,
         account_visibility TEXT NOT NULL DEFAULT 'public',
         show_city INTEGER NOT NULL DEFAULT 0,
         show_distance INTEGER NOT NULL DEFAULT 0,
         coarse_lat REAL, coarse_lon REAL, last_active_at TEXT,
         location_updated_at TEXT, dating_profile_created_at TEXT,
         dating_bio TEXT, dating_photos TEXT)`,
      follows: `CREATE TABLE IF NOT EXISTS follows(follower_id INTEGER NOT NULL,
         following_id INTEGER NOT NULL,
         created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP,
         PRIMARY KEY(follower_id,following_id))`,
      blocks: `CREATE TABLE IF NOT EXISTS blocks(blocker_id INTEGER NOT NULL,
         blocked_id INTEGER NOT NULL,
         created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP,
         PRIMARY KEY(blocker_id,blocked_id))`,
      videos: `CREATE TABLE IF NOT EXISTS videos(id INTEGER PRIMARY KEY AUTOINCREMENT,
         user_id INTEGER NOT NULL, title TEXT, description TEXT,
         video_url TEXT, thumbnail_url TEXT,
         views INTEGER NOT NULL DEFAULT 0,
         created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP,
         visibility TEXT NOT NULL DEFAULT 'public',
         moderation_status TEXT NOT NULL DEFAULT 'visible')`,
      video_likes: `CREATE TABLE IF NOT EXISTS video_likes(user_id INTEGER NOT NULL,
         video_id INTEGER NOT NULL,
         created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP,
         PRIMARY KEY(user_id,video_id))`,
      comments: `CREATE TABLE IF NOT EXISTS comments(id INTEGER PRIMARY KEY AUTOINCREMENT,
         video_id INTEGER, live_session_id INTEGER, user_id INTEGER NOT NULL,
         body TEXT, moderation_status TEXT NOT NULL DEFAULT 'visible',
         created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP)`,
    };
    const wanted = {
      profiles: [['looking_for', 'TEXT'], ['interests', 'TEXT'],
        ['is_visible', 'INTEGER NOT NULL DEFAULT 0'], ['gender', 'TEXT'],
        ['dating_visible', 'INTEGER NOT NULL DEFAULT 0'],
        ['dating_suspended', 'INTEGER NOT NULL DEFAULT 0'],
        ['account_visibility', "TEXT NOT NULL DEFAULT 'public'"],
        ['show_city', 'INTEGER NOT NULL DEFAULT 0'],
        ['show_distance', 'INTEGER NOT NULL DEFAULT 0'],
        ['coarse_lat', 'REAL'], ['coarse_lon', 'REAL'],
        ['last_active_at', 'TEXT'], ['location_updated_at', 'TEXT'],
        ['dating_profile_created_at', 'TEXT'], ['dating_bio', 'TEXT'],
        ['dating_photos', 'TEXT']],
      follows: [['follower_id', 'INTEGER'], ['following_id', 'INTEGER'],
        ['created_at', 'TEXT']],
      blocks: [['blocker_id', 'INTEGER'], ['blocked_id', 'INTEGER'],
        ['created_at', 'TEXT']],
      videos: [['user_id', 'INTEGER'], ['title', 'TEXT'],
        ['visibility', "TEXT NOT NULL DEFAULT 'public'"],
        ['moderation_status', "TEXT NOT NULL DEFAULT 'visible'"]],
      video_likes: [['user_id', 'INTEGER'], ['video_id', 'INTEGER']],
      comments: [['video_id', 'INTEGER'], ['user_id', 'INTEGER'],
        ['body', 'TEXT'],
        ['moderation_status', "TEXT NOT NULL DEFAULT 'visible'"]],
    };
    const probe = await schemaProbe105(env, Object.keys(creates));
    const ddl = [];
    for (const [t, sql] of Object.entries(creates))
      if (!probe.tables.has(t)) ddl.push({ sql });
    for (const [table, cols] of Object.entries(wanted))
      ddl.push(...alterMissing105(probe, table, cols));
    await runDdl105(env, ddl);
  })().then(() => profileReadByDb.set(env.DB, { ready: true }))
    .catch((e) => { profileReadByDb.delete(env.DB); throw e; });
  profileReadByDb.set(env.DB, { promise });
  return promise;
}
// 130/8468: Freunde-einladen wegmachbar und bleibt weg -
// serverseitig je Konto (user_ui_preferences), nicht nur
// localStorage/Cookie auf einem Geraet. Explizites Wieder-
// Oeffnen (false) geht nur ueber diese Einstellung selbst.
async function setFriendInviteDismissed130(env, userId, dismissed) {
  await ensureAuthTables(env);
  await run(env,
    `INSERT INTO user_ui_preferences(user_id,friend_invite_dismissed,updated_at)
     VALUES(?1,?2,?3)
     ON CONFLICT(user_id) DO UPDATE SET
       friend_invite_dismissed=excluded.friend_invite_dismissed,
       updated_at=excluded.updated_at`,
    userId, dismissed ? 1 : 0, nowIso());
  const row = await first(env,
    'SELECT friend_invite_dismissed FROM user_ui_preferences WHERE user_id=?1',
    userId);
  return strictFlag(row?.friend_invite_dismissed);
}
async function ownPreferences130(env, user, method, body) {
  if (method === 'GET') {
    await ensureAuthTables(env);
    const row = await first(env,
      'SELECT friend_invite_dismissed FROM user_ui_preferences WHERE user_id=?1',
      user.id).catch(() => null);
    return json(200, { ok: true, preferences: {
      friend_invite_dismissed: strictFlag(row?.friend_invite_dismissed) } });
  }
  if (hasForeignField(body, ['friend_invite_dismissed'])
      || typeof body.friend_invite_dismissed !== 'boolean')
    return fail(400, 'invalid_preference',
      'Bitte nur friend_invite_dismissed als true oder false senden. Es wurde nichts geändert.');
  if (!(await rateOk(env, user, `preferences:${user.id}`, 60, 60)))
    return fail(429, 'rate_limited', 'Zu viele Änderungen in kurzer Zeit. Bitte kurz warten.');
  let saved;
  try { saved = await setFriendInviteDismissed130(env, user.id, body.friend_invite_dismissed); }
  catch (e) {
    console.error('preferences', e && e.message);
    return fail(503, 'temporarily_unavailable',
      'Einstellung konnte gerade nicht gespeichert werden. Bitte gleich erneut versuchen.',
      { reason: 'database_unavailable', retryable: true, retry_after_seconds: 30 });
  }
  if (saved !== body.friend_invite_dismissed)
    return fail(409, 'preference_not_saved', 'Einstellung konnte nicht bestätigt werden. Bitte erneut versuchen.');
  return json(200, { ok: true, preferences: { friend_invite_dismissed: saved },
    friend_invite_dismissed: saved });
}
async function ownProfile(env, user) {
  await ensureProfileReadTables(env);
  await ensureProfileRow(env, user.id); // 101 Zusatz Alt-Schema
  const row = await first(env,
    `SELECT u.username, u.email, u.display_name, u.bio, u.city, u.avatar_url,
            u.is_test_bot,
            p.interests, p.gender, p.dating_visible, p.dating_suspended,
            p.account_visibility, p.show_city, p.show_distance,
            p.dating_profile_created_at,
            ui.friend_invite_dismissed AS friend_invite_dismissed
     FROM users u LEFT JOIN profiles p ON p.user_id = u.id
     LEFT JOIN user_ui_preferences ui ON ui.user_id = u.id WHERE u.id = ?1`, user.id);
  if (!row) return fail(404, 'profile_not_found', 'Profil nicht gefunden.');
  const mediaUser = { id: user.id, username: row.username, avatar_url: row.avatar_url };
  await attachProfileMedia(env, mediaUser);
  // 109/6363: Test-Bots nie Dating - auch ein Alt-Dating-Profil
  // an einem Bot wird nie als erstellt/sichtbar gemeldet.
  const datingCreated = !strictFlag(user.is_test_bot)
    && presentTs(row.dating_profile_created_at);
  const links = parseProfileLinks(mediaUser._profile_links_json);
  return json(200, { ok: true,
    can_see_dating_test_profiles: isMainAdmin(user) && adminModeOn(user) && !strictFlag(user.is_test_bot), /*144+153/11941*/
    profile: {
    username: safeAltUsername(row.username) || 'entfernter-nutzer',
    email: typeof row.email === 'string' ? row.email : null,
    // 121/7561: is_test_bot mitlesen - sonst verlor das eigene
    // Bot-Profil 🤖, wenn der Anzeigename geaendert wurde.
    display_name: safeDisplayName(row), is_test_bot: strictFlag(row.is_test_bot),
    bio: safeBio(row) || null,
    interests: typeof row.interests === 'string' ? row.interests.slice(0, 500) : null,
    gender: typeof row.gender === 'string' ? row.gender.slice(0, 50) : null,
    dating_profile_created: datingCreated,
    dating_visible: datingCreated && strictFlag(row.dating_visible),
    dating_suspended: datingCreated && strictFlag(row.dating_suspended), // 122/7661 Bot nie Dating-Status
    show_city: !strictFlag(row.is_test_bot) && strictFlag(row.show_city), // 121/7568
    show_distance: !strictFlag(row.is_test_bot) && strictFlag(row.show_distance),
    account_visibility: ['public', 'followers', 'private'].includes(row.account_visibility)
      ? row.account_visibility : 'public',
    city: safeCity(row.city), city_editable: false, birthdate_editable: false,
    username_editable: false, email_editable: false,
    avatar_url: /^[A-Za-z0-9._-]+$/.test(String(row.username || ''))
        && /^[a-f0-9]{8,64}$/.test(String(mediaUser._avatar_version || ''))
      ? `/api/profile/avatar/${row.username}?v=${mediaUser._avatar_version}`
      : safeOwnAvatarUrl(mediaUser), /* 145/9987 wie publicUser */
    avatar_upload_enabled: true,
    banner_url: /^[A-Za-z0-9._-]+$/.test(String(row.username || ''))
        && /^[a-f0-9]{8,64}$/.test(String(mediaUser._banner_version || ''))
      ? `/api/profile/banner/${row.username}?v=${mediaUser._banner_version}` : null,
    banner_upload_enabled: true,
    links, profile_links: links, links_enabled: true,
    friend_invite_dismissed: strictFlag(row.friend_invite_dismissed), // 130/8468
  } });
}
async function ownStats(env, user) {
  await ensureProfileReadTables(env);
  const me = user.id;
  // Wie legacy me/stats: nur verifizierte Erwachsene, nicht
  // gesperrt (Haupt-Admin nie), Blockaden beidseitig raus.
  // Altersfenster 18-120 nach Europe/Berlin als Datumsbereich.
  const t = berlinToday();
  const ymd = (y, m, d) => `${y}-${String(m).padStart(2, '0')}-${String(d).padStart(2, '0')}`;
  const latest = ymd(t.y - 18, t.m, t.d);
  const earliestDate = new Date(Date.UTC(t.y - 121, t.m - 1, t.d) + 86400e3);
  const earliest = ymd(earliestDate.getUTCFullYear(),
    earliestDate.getUTCMonth() + 1, earliestDate.getUTCDate());
  // 130/8469: wie legacy eligibleTarget - Suspendierte und
  // Junk-Geburtsdaten (1990-02-30) zaehlen nicht mit, sonst
  // widersprach die Profilzahl der Freunde-Liste.
  // 134/8868: Profilzahlen nur echte Nutzer - 50 Test-Bots
  // (🤖 erkennbar, Freunde-Liste zeigt sie) blaehen keine
  // Follower/Like/Kommentar-Zahl auf.
  const eligible = (a) => `NOT ${FLAG_SQL(`${a}.is_test_bot`)}
    AND ${VERIFIED_SQL(`${a}.email_verified_at`)}
    AND (NOT ${FLAG_SQL(`${a}.is_banned`)} OR ${MAIN_SQL(a)})
    AND (${TS_ABSENT_SQL(`${a}.suspended_until`)}
      OR (julianday(${a}.suspended_until) IS NOT NULL
        AND julianday(${a}.suspended_until) <= julianday('now'))
      OR ${MAIN_SQL(a)})
    AND ${TS_ABSENT_SQL(`${a}.deactivated_at`)}
    AND date(${a}.birthdate) = ${a}.birthdate
    AND ${a}.birthdate BETWEEN '${earliest}' AND '${latest}'`;
  const notBlocked = (a) => `NOT EXISTS (SELECT 1 FROM blocks bl
    WHERE (bl.blocker_id=?1 AND bl.blocked_id=${a}.id)
       OR (bl.blocker_id=${a}.id AND bl.blocked_id=?1))`;
  const count = async (sql) => {
    const r = await first(env, sql, me);
    const n = Number(r?.n);
    if (!Number.isSafeInteger(n) || n < 0) throw new Error('profile_stats_unavailable');
    return n;
  };
  const stats = {
    // 130/8469: Alt-DB ohne PK/CHECK - Duplikate und Selbst-
    // Follow zaehlten mehrfach (Probe: 3/4 statt 1/1).
    following: await count(`SELECT COUNT(DISTINCT fu.id) AS n FROM follows f
      JOIN users fu ON fu.id = f.following_id
      WHERE f.follower_id = ?1 AND fu.id <> ?1
        AND ${eligible('fu')} AND ${notBlocked('fu')}`),
    followers: await count(`SELECT COUNT(DISTINCT fu.id) AS n FROM follows f
      JOIN users fu ON fu.id = f.follower_id
      WHERE f.following_id = ?1 AND fu.id <> ?1
        AND ${eligible('fu')} AND ${notBlocked('fu')}`),
    /* 145/9986: keine Video-/Like-/Kommentar-Zahlen mehr -
       eigene Videos/Feed sind komplett geloescht, die Profil-
       Anzeige zeigt nur Follower/Gefolgt. Die drei Queries
       liessen zudem alle Profilzahlen kippen, sobald die
       Alt-Tabellen beim Cleanup fallen. */
  };
  return json(200, { ok: true, stats });
}

// ---------- Profilbild / Banner / Links (Snapshot 53, KI2) ----------
// Vertrag: POST/DELETE /api/profile/avatar, POST/DELETE
// /api/profile/banner (je {data_url}), PUT /api/profile/links
// ({links:[{label,url}]}), GET /api/profile/(avatar|banner)/:username
// liefert die Bildbytes. Komprimiert wird im Frontend (Canvas-
// Zuschnitt), der Server transkodiert nicht, sondern erzwingt die
// Kappen nach Kompression: Avatar 300 KB, Banner 600 KB (roh).
const PROFILE_IMAGE_CAPS = { avatar: 300 * 1024, banner: 600 * 1024 };
// Base64 + JSON, mit Puffer ueber der Validierungskappe, damit ein
// maessig zu grosses Bild die ehrliche image_too_large-Meldung
// bekommt statt body_too_large; hart begrenzt bleibt es trotzdem.
const PROFILE_IMAGE_BODY_MAX = { avatar: 600000, banner: 1100000 };
const profileTablesByDb = new WeakMap();
/*153/11955 Thumb-Tabelle einmal je DB-Isolate sichern statt
  8 Zusatz-DDL (ensureZusatz146) bei jedem Thumb-GET/Upload -
  das bremste jede Listen-Anzeige und fraß D1-Schreibbudget.
  Fehler loescht den Cache-Eintrag (naechster Versuch heilt). */
const profileThumbByDb153 = new WeakMap();
async function ensureProfileThumb153(env) {
  if (!env?.DB) throw new Error('db_unavailable');
  let p = profileThumbByDb153.get(env.DB);
  if (!p) {
    /*155/12991 main_etag bindet das Thumbnail ans Hauptbild,
      zu dem es erzeugt wurde. Ohne Bindung konnte ein altes
      Thumb (Orphan nach Delete/fehlgeschlagenem Thumb-Write)
      unter der NEUEN ?v=<Haupt-ETag>-URL immutable gecacht
      werden - Listen zeigten dauerhaft das alte Bild. */
    p = (async () => {
      await run(env, `CREATE TABLE IF NOT EXISTS profile_thumbs146(
       user_id INTEGER NOT NULL, kind TEXT NOT NULL
         CHECK(kind IN ('avatar','banner')),
       mime TEXT NOT NULL, data_base64 TEXT NOT NULL,
       byte_size INTEGER NOT NULL, width INTEGER NOT NULL,
       height INTEGER NOT NULL, etag TEXT NOT NULL,
       main_etag TEXT,
       updated_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP,
       PRIMARY KEY(user_id,kind))`);
      try {
        await run(env,
          'ALTER TABLE profile_thumbs146 ADD COLUMN main_etag TEXT');
      } catch (e) {
        if (!/duplicate column/i.test(String(e && e.message || '')))
          throw e; /* Spalte da = gut, alles andere ehrlich Fehler */
      }
    })().catch((e) => { profileThumbByDb153.delete(env.DB); throw e; });
    profileThumbByDb153.set(env.DB, p);
  }
  return p;
}
async function ensureProfileTables(env, force140 = false) {
  if (!env?.DB) throw new Error('db_unavailable'); // 97/5165 WeakMap.set(undefined) crashte Health ohne DB
  const st = profileTablesByDb.get(env.DB);
  if (st?.promise) {
    if (!force140) return st.promise;
    await st.promise.catch(() => {}); // 140/9461 Drop-nach-Ready
    return ensureProfileTables(env, true);
  }
  if (st?.ready && !force140) return;
  if (force140) profileTablesByDb.delete(env.DB);
  const promise = ensureProfileTablesOnce(env)
    .then(() => profileTablesByDb.set(env.DB, { ready: true }))
    .catch((e) => { profileTablesByDb.delete(env.DB); throw e; });
  profileTablesByDb.set(env.DB, { promise });
  return promise;
}
async function ensureProfileTablesOnce(env) {
  // 105: 1 Probe statt 2 CREATE + tableInfo je kaltem Request.
  const probe = await schemaProbe105(env, ['profile_media', 'profile_links', 'users']);
  const ddl = [];
  if (!probe.tables.has('profile_media')) ddl.push({ sql:
    `CREATE TABLE IF NOT EXISTS profile_media (
       user_id INTEGER NOT NULL REFERENCES users(id) ON DELETE CASCADE,
       kind TEXT NOT NULL CHECK(kind IN ('avatar','banner')),
       mime TEXT NOT NULL CHECK(mime IN ('image/jpeg','image/png','image/webp','image/gif')),
       data_base64 TEXT NOT NULL,
       byte_size INTEGER NOT NULL CHECK(byte_size BETWEEN 16 AND 614400),
       width INTEGER NOT NULL CHECK(width BETWEEN 1 AND 4096),
       height INTEGER NOT NULL CHECK(height BETWEEN 1 AND 4096),
       etag TEXT NOT NULL,
       updated_at TEXT NOT NULL DEFAULT (datetime('now')),
       PRIMARY KEY(user_id, kind))` });
  if (!probe.tables.has('profile_links')) ddl.push({ sql:
    `CREATE TABLE IF NOT EXISTS profile_links (
       user_id INTEGER PRIMARY KEY REFERENCES users(id) ON DELETE CASCADE,
       links_json TEXT NOT NULL DEFAULT '[]' CHECK(length(links_json) <= 4096),
       updated_at TEXT NOT NULL DEFAULT (datetime('now')))` });
  ddl.push(...alterMissing105(probe, 'users', [['avatar_url', 'TEXT']]));
  await runDdl105(env, ddl);
}
async function attachProfileMedia(env, u) {
  // Eine Query, keine Bilddaten: nur Versionen (ETag) + Links-JSON.
  // Fehler degradiert ehrlich auf Alt-Feld/leer statt /api/me zu kippen.
  try {
    await ensureProfileTables(env);
    let row;
    try { row = await first(env,
      `SELECT (SELECT etag FROM profile_media WHERE user_id=?1 AND kind='avatar') AS avatar_v,
              (SELECT etag FROM profile_media WHERE user_id=?1 AND kind='banner') AS banner_v,
              (SELECT links_json FROM profile_links WHERE user_id=?1) AS links_json`, u.id);
    } catch (e) { // 140/9461: Drop-nach-Ready heilen statt Avatar/Links fuer immer leer
      if (!/no such (table|column)|has no column/i.test(String(e && e.message || ''))) throw e;
      await ensureProfileTables(env, true);
      row = await first(env,
        `SELECT (SELECT etag FROM profile_media WHERE user_id=?1 AND kind='avatar') AS avatar_v,
              (SELECT etag FROM profile_media WHERE user_id=?1 AND kind='banner') AS banner_v,
              (SELECT links_json FROM profile_links WHERE user_id=?1) AS links_json`, u.id);
    }
    u._avatar_version = row?.avatar_v || null;
    u._banner_version = row?.banner_v || null;
    u._profile_links_json = row?.links_json || '[]';
  } catch {
    if (u._avatar_version === undefined) u._avatar_version = null;
    if (u._banner_version === undefined) u._banner_version = null;
    if (u._profile_links_json === undefined) u._profile_links_json = '[]';
  }
  return u;
}
function imageDimensions(mime, b) {
  const be16 = (i) => (b[i] << 8) | b[i + 1];
  const be32 = (i) => b[i] * 16777216 + (b[i + 1] << 16) + (b[i + 2] << 8) + b[i + 3];
  const le16 = (i) => b[i] | (b[i + 1] << 8);
  const le24 = (i) => b[i] | (b[i + 1] << 8) | (b[i + 2] << 16);
  const ascii = (i, n) => String.fromCharCode(...b.slice(i, i + n));
  if (mime === 'image/png') {
    if (b.length < 33 || ascii(12, 4) !== 'IHDR') return null;
    return { width: be32(16), height: be32(20) };
  }
  if (mime === 'image/gif') return { width: le16(6), height: le16(8) };
  if (mime === 'image/webp') {
    const chunk = ascii(12, 4);
    if (chunk === 'VP8X' && b.length >= 30) return { width: 1 + le24(24), height: 1 + le24(27) };
    if (chunk === 'VP8L' && b.length >= 25 && b[20] === 0x2f) {
      return { width: 1 + (((b[22] & 0x3f) << 8) | b[21]),
        height: 1 + (((b[24] & 0x0f) << 10) | (b[23] << 2) | ((b[22] & 0xc0) >> 6)) };
    }
    if (chunk === 'VP8 ' && b.length >= 30 && b[23] === 0x9d && b[24] === 0x01 && b[25] === 0x2a) {
      return { width: le16(26) & 0x3fff, height: le16(28) & 0x3fff };
    }
    return null;
  }
  // JPEG: Marker bis zum ersten SOF0/1/2 scannen, SOS davor = kaputt.
  let i = 2;
  while (i + 4 <= b.length) {
    if (b[i] !== 0xff) return null;
    let marker = b[i + 1];
    while (marker === 0xff && i + 2 < b.length) { i++; marker = b[i + 1]; }
    if (marker === 0xda || marker === 0xd9) return null;
    if (marker >= 0xd0 && marker <= 0xd8) { i += 2; continue; }
    const segLen = be16(i + 2);
    if (segLen < 2 || i + 2 + segLen > b.length) return null;
    if ([0xc0, 0xc1, 0xc2].includes(marker)) {
      if (segLen < 7) return null;
      return { height: be16(i + 5), width: be16(i + 7) };
    }
    i += 2 + segLen;
  }
  return null;
}
// Snapshot 64 (KI7, 1865): Profilbild/Banner wie Chat-Bilder ohne
// Standort-/Kamera-Metadaten. Die App komprimiert per Canvas (ohne
// EXIF), Direkt-API-Uploads mit EXIF/XMP/Text-Kommentaren koennen
// GPS enthalten und werden ehrlich abgelehnt statt an alle
// Angemeldeten ausgeliefert. Gilt auch fuer Altbestand beim GET.
function profileImageHasMetadata(mime, b) {
  const ascii = (i, n) => String.fromCharCode(...b.slice(i, i + n));
  const be16 = (i) => (b[i] << 8) | b[i + 1];
  const be32 = (i) => b[i] * 16777216 + (b[i + 1] << 16) + (b[i + 2] << 8) + b[i + 3];
  const le32 = (i) => (b[i] | (b[i + 1] << 8) | (b[i + 2] << 16) | (b[i + 3] << 24)) >>> 0;
  if (mime === 'image/jpeg') {
    let i = 2;
    while (i + 4 <= b.length) {
      if (b[i] !== 0xff) return false;
      let marker = b[i + 1];
      while (marker === 0xff && i + 2 < b.length) { i++; marker = b[i + 1]; }
      if (marker === 0xda) { // SOS: EOI muss am Dateiende stehen (kein Anhaengsel)
        for (let j = i + 2; j + 1 < b.length; j++)
          if (b[j] === 0xff && b[j + 1] === 0xd9) return j !== b.length - 2;
        return false;
      }
      if (marker === 0xd9) return i + 2 !== b.length; // Anhaengsel hinter EOI
      if (marker >= 0xd0 && marker <= 0xd8) { i += 2; continue; }
      const segLen = be16(i + 2);
      if (segLen < 2 || i + 2 + segLen > b.length) return false;
      // Snapshot 72 (KI6): Allowlist - nur APP0 (JFIF) frei, jedes
      // andere APPn/COM kann GPS/Text tragen (APP2 ging durch).
      if ((marker >= 0xe1 && marker <= 0xef) || marker === 0xfe
          || (marker === 0xe0 && !(segLen === 16 && ascii(i + 4, 5) === 'JFIF\0'))) return true;
      i += 2 + segLen;
    }
    return false;
  }
  if (mime === 'image/png') {
    let off = 8;
    while (off + 12 <= b.length) {
      const len = be32(off), type = ascii(off + 4, 4);
      if (len > b.length || off + 12 + len > b.length) return false;
      // Snapshot 72 (KI6): Allowlist statt Blocklist, Anhaengsel verboten.
      if (!['IHDR', 'PLTE', 'tRNS', 'IDAT', 'IEND'].includes(type)) return true;
      if (type === 'IEND') return off + 12 + len !== b.length;
      off += 12 + len;
    }
    return false;
  }
  if (mime === 'image/webp') {
    let off = 12;
    while (off + 8 <= b.length) {
      const type = ascii(off, 4), len = le32(off + 4), data = off + 8;
      if (len > b.length || data + len > b.length) return false;
      /*153/12338: ANIM/ANMF raus wie im Chat-Validator -
        ANMF-Sub-Chunks wurden hier nicht geparst und konnten
        EXIF/Text verstecken. Canvas liefert nie animiertes
        WebP; VP8X-Flags ICC/EXIF/XMP/Anim (0x2e) ebenso.*/
      if (!['VP8 ', 'VP8L', 'VP8X', 'ALPH'].includes(type)) return true; // Snapshot 72: ICCP/EXIF/XMP raus
      if (type === 'VP8X' && len >= 1 && (b[data] & 0x2e)) return true;
      off = data + len + (len % 2);
    }
    return false;
  }
  if (mime === 'image/gif') {
    // Bloecke echt parsen (Kommentar-/App-/Text-Erweiterung), damit
    // zufaellige Bytes in Bilddaten kein Fehlalarm sind.
    if (b.length < 13) return false;
    let i = 13;
    if (b[10] & 0x80) i += 3 * (2 << (b[10] & 0x07));
    const subBlocks = () => {
      while (i < b.length) { const n = b[i++]; if (!n) return true; i += n; }
      return false;
    };
    while (i < b.length) {
      const tag = b[i++];
      if (tag === 0x3b) return i !== b.length; // Anhaengsel hinter GIF-Ende
      if (tag === 0x21) {
        const label = b[i++];
        if ([0xfe, 0xff, 0x01].includes(label)) return true;
        if (!subBlocks()) return false;
      } else if (tag === 0x2c) {
        if (i + 9 > b.length) return false;
        const packed = b[i + 8]; i += 9;
        if (packed & 0x80) i += 3 * (2 << (packed & 0x07));
        i++; // LZW-Mindestcodegroesse
        if (!subBlocks()) return false;
      } else return false;
    }
    return false;
  }
  return false;
}
function validateProfileImage(kind, dataUrl) {
  const capKb = Math.round(PROFILE_IMAGE_CAPS[kind] / 1024);
  const label = kind === 'avatar' ? 'Profilbild' : 'Banner';
  if (!isStr(dataUrl)) return { error: fail(400, 'invalid_image', 'Bitte ein Bild senden.') };
  const m = /^data:(image\/(?:jpeg|png|webp|gif));base64,([A-Za-z0-9+/]+={0,2})$/.exec(dataUrl.trim());
  if (!m) return { error: fail(400, 'invalid_image_type', 'Nur JPEG-, PNG-, WebP- oder GIF-Bilder sind erlaubt.') };
  const mime = m[1], b64 = m[2];
  if (b64.length % 4 !== 0) return { error: fail(400, 'invalid_image', 'Ungültiges Bild.') };
  let bin;
  try { bin = atob(b64); } catch { return { error: fail(400, 'invalid_image', 'Ungültiges Bild.') }; }
  if (bin.length < 16) return { error: fail(400, 'invalid_image', 'Ungültiges Bild.') };
  if (bin.length > PROFILE_IMAGE_CAPS[kind]) {
    return { error: fail(413, 'image_too_large',
      `${label} zu groß. Bitte ein kleineres Bild wählen (max. ${capKb} KB nach Komprimierung).`) };
  }
  const b = Uint8Array.from(bin, (c) => c.charCodeAt(0));
  const ascii = (i, n) => bin.slice(i, i + n);
  // Magic Bytes muessen zum behaupteten MIME passen, Trailer muss
  // stimmen (kein Polyglot/Anhaengsel hinter dem eigentlichen Bild).
  const magicOk =
    (mime === 'image/jpeg' && b[0] === 0xff && b[1] === 0xd8 && b[2] === 0xff
      && b[b.length - 2] === 0xff && b[b.length - 1] === 0xd9) ||
    (mime === 'image/png' && b[0] === 0x89 && ascii(1, 3) === 'PNG'
      && b[4] === 0x0d && b[5] === 0x0a && b[6] === 0x1a && b[7] === 0x0a
      && ascii(b.length - 8, 4) === 'IEND') ||
    (mime === 'image/webp' && ascii(0, 4) === 'RIFF' && ascii(8, 4) === 'WEBP'
      && (b[4] | (b[5] << 8) | (b[6] << 16) | (b[7] << 24)) === b.length - 8) ||
    (mime === 'image/gif' && (ascii(0, 6) === 'GIF87a' || ascii(0, 6) === 'GIF89a')
      && b[b.length - 1] === 0x3b);
  if (!magicOk) return { error: fail(400, 'invalid_image_type', 'Die Datei ist kein gültiges Bild dieses Typs.') };
  const dim = imageDimensions(mime, b);
  if (!dim || dim.width < 1 || dim.height < 1 || dim.width > 4096 || dim.height > 4096) {
    return { error: fail(400, 'invalid_image', 'Ungültige Bildgröße (max. 4096×4096).') };
  }
  if (profileImageHasMetadata(mime, b)) {
    return { error: fail(400, 'image_metadata',
      'Dieses Bild enthält Standort-/Kamera-Metadaten (EXIF) und wurde nicht gespeichert. Bitte lade es über die App hoch – dort wird es ohne Metadaten verkleinert.') };
  }
  /*153/12337: Bytes mitgeben, Ausliefern dekodiert nicht
     ein zweites Mal (wird nie serialisiert, nur Felder).*/
  return { image: { mime, data_base64: b64, byte_size: bin.length, width: dim.width, height: dim.height, bytes: b } };
}
async function setProfileImage(env, user, kind, body) {
  await ensureProfileTables(env);
  /*147/10124 Erst validieren, dann Rate-Limit zaehlen:
    kaputte/zu grosse Uploads frassen vorher das Stunden-
    Limit, bis auch ein gueltiges Bild 429 bekam. Thumb
    wird mitvalidiert: kaputtes Thumb loeschte vorher still
    das alte Thumbnail und meldete ok. */
  const foreign = Object.keys(body).filter((k) =>
    !['data_url', 'thumb_data_url'].includes(k)); // 146 Thumbnail
  if (foreign.length) return fail(400, 'field_not_changeable', `Nicht änderbar: ${foreign.slice(0, 5).map((k) => k.slice(0, 40)).join(', ')}`);
  const v = validateProfileImage(kind, body.data_url);
  if (v.error) return v.error;
  let thumb147 = null;
  if (body.thumb_data_url !== undefined && body.thumb_data_url !== null
      && body.thumb_data_url !== '') {
    const tv147 = validateProfileImage(kind, body.thumb_data_url);
    if (tv147.error || tv147.image.byte_size > 65536
        || tv147.image.width > 512 || tv147.image.height > 512)
      return fail(400, 'invalid_thumbnail',
        'Thumbnail ungültig. Es wurde nichts gespeichert.');
    thumb147 = tv147.image;
    /*155/12994 Thumb muss zum Hauptbild passen (Seitenver-
     haeltnis, nicht groesser als Hauptbild, Banner-Thumb
      mind. 320px breit wie beim Ausliefern geprueft). Ein
      unpassendes/zu kleines Thumb wird ehrlich verworfen
      (thumbnail_saved:false, Hauptbild wird gespeichert,
      Listen laden dann das Hauptbild) statt gespeichert
      und nie/als Matsch ausgeliefert zu werden. Alt-Clients
      mit 96px-Banner-Thumb scheitern so nicht am Upload. */
    const aspectOk155 = Math.abs(
      thumb147.width * v.image.height
      - v.image.width * thumb147.height)
      <= Math.max(v.image.width, v.image.height);
    if (!aspectOk155 || thumb147.width > v.image.width
        || thumb147.height > v.image.height
        || (kind === 'banner' && thumb147.width < 320))
      thumb147 = null;
  }
  // 155/13372: getrennte Fenster = ehrliche Wartezeit je Limit
  // (Tageslimit meldete vorher Router-60 und lud zum Sofort-Retry).
  if (!(await rateOk(env, user, `profile-${kind}:${user.id}`, 15, 3600)))
    return fail(429, 'rate_limited', 'Zu viele Uploads. Bitte später erneut.', { retry_after_seconds: retryAfterWindow153(3600) });
  if (!(await rateOk(env, user, `profile-${kind}-day:${user.id}`, 60, 86400)))
    return fail(429, 'rate_limited', 'Zu viele Uploads heute. Bitte später erneut.', { retry_after_seconds: retryAfterWindow153(86400) });
  const etag = (await sha256hex(v.image.data_base64)).slice(0, 32);
  /*153/11953 Hauptbild + Thumb + users.avatar_url-Sync atomar
    in EINER Batch: vorher konnte der Sync (Chat/Live/Spiele
    lesen die Kopie) still fehlschlagen - Profil zeigte neu,
    ueberall sonst blieb das alte Bild (Immutable-Cache unter
    alter ?v=-URL) oder keins. Batch-Fehler = nichts geaendert,
    ehrlicher Fehler statt Halbstand. Ohne DB.batch (lokaler
    Shim) sequenziell wie bisher, Sync mit einem Retry. */
  /*155/12992 Thumb-Tabelle nicht sicherbar = ehrlich 503
    VOR dem Speichern. Vorher ging das Hauptbild durch und
    ein altes Thumb blieb stehen - unter neuer Version
    immutable als altes Bild in allen Listen. Nichts
    gespeichert, Retry kann echt klappen. */
  try { await ensureProfileThumb153(env); }
  catch {
    return fail(503, 'image_store_unavailable',
      'Bild konnte gerade nicht gespeichert werden. Bitte gleich erneut versuchen.',
      { retry_after_seconds: 5 });
  }
  const thumbEtag153 = thumb147
    ? (await sha256hex(thumb147.data_base64)).slice(0, 32) : null;
  if (kind === 'avatar')
    user.avatar_url = `/api/profile/avatar/${user.username}?v=${etag}`;
  /*155/12992 Reihenfolge auch fuer den sequenziellen
    Fallback (ohne DB.batch): altes Thumb ZUERST weg - schlaegt
    das fehl, ist noch nichts geaendert. Hauptbild danach,
    neues Thumb zuletzt (schlaegt nur das fehl, gibt es ehrlich
    kein Thumb und Listen laden das Hauptbild). */
  const stmts153 = [
    ['DELETE FROM profile_thumbs146 WHERE user_id=?1 AND kind=?2',
      [user.id, kind]],
    [`INSERT INTO profile_media(user_id, kind, mime, data_base64, byte_size, width, height, etag, updated_at)
     VALUES(?1,?2,?3,?4,?5,?6,?7,?8,?9)
     ON CONFLICT(user_id, kind) DO UPDATE SET mime=excluded.mime, data_base64=excluded.data_base64,
       byte_size=excluded.byte_size, width=excluded.width, height=excluded.height,
       etag=excluded.etag, updated_at=excluded.updated_at`,
    [user.id, kind, v.image.mime, v.image.data_base64, v.image.byte_size,
     v.image.width, v.image.height, etag, nowIso()]],
  ];
  if (thumb147) stmts153.push(
    [`INSERT INTO profile_thumbs146(user_id,kind,mime,data_base64,byte_size,width,height,etag,main_etag,updated_at)
       VALUES(?1,?2,?3,?4,?5,?6,?7,?8,?9,?10)
       ON CONFLICT(user_id,kind) DO UPDATE SET mime=excluded.mime,
         data_base64=excluded.data_base64, byte_size=excluded.byte_size,
         width=excluded.width, height=excluded.height,
         etag=excluded.etag, main_etag=excluded.main_etag,
         updated_at=excluded.updated_at`,
     [user.id, kind, thumb147.mime, thumb147.data_base64,
      thumb147.byte_size, thumb147.width, thumb147.height,
      thumbEtag153, etag, nowIso()]]);
  if (kind === 'avatar')
    stmts153.push(['UPDATE users SET avatar_url=?1 WHERE id=?2',
      [user.avatar_url, user.id]]);
  let thumbSaved155 = false;
  if (typeof env.DB.batch === 'function') {
    await env.DB.batch(stmts153.map(([sql, bind]) =>
      env.DB.prepare(sql).bind(...bind)));
    thumbSaved155 = !!thumb147;
  } else {
    for (const [sql, bind] of stmts153) {
      try {
        await run(env, sql, ...bind);
        if (sql.startsWith('INSERT INTO profile_thumbs146'))
          thumbSaved155 = true;
      } catch (e) {
        /*155/12992 nur Thumb-INSERT darf ausfallen (dann
          Hauptbild in Listen); Thumb-DELETE steht vor dem
          Hauptbild und muss echt klappen, sonst Alt-Thumb. */
        if (sql.startsWith('INSERT INTO profile_thumbs146')) continue;
        if (sql.startsWith('UPDATE users SET avatar_url')) {
          try { await run(env, sql, ...bind); continue; } catch { /* Media zaehlt */ }
          continue;
        }
        throw e;
      }
    }
  }
  /*155/12993 Echo aus dem gerade gespeicherten ETag sichern:
    attachProfileMedia darf degradieren (Alt-DB), dann war
    banner_url im Echo null und das Frontend meldete einen
    echt gespeicherten Banner als 'NICHT gespeichert'.
    attach ueberschreibt nur mit frischem DB-Stand; bei
    Fehler bleibt der hier gesetzte echte Wert stehen. */
  if (kind === 'avatar') user._avatar_version = etag;
  else user._banner_version = etag;
  await attachProfileMedia(env, user);
  if (kind === 'avatar' && !user._avatar_version)
    user._avatar_version = etag;
  if (kind === 'banner' && !user._banner_version)
    user._banner_version = etag;
  const view = publicUser(user, { self: true });
  return json(200, { ok: true, avatar_url: view.avatar_url, banner_url: view.banner_url,
    image_etag: etag, thumbnail_saved: thumbSaved155,
    profile_links: view.profile_links, user: view });
}
async function deleteProfileImage(env, user, kind) {
  await ensureProfileTables(env);
  if (!(await rateOk(env, user, `profile-${kind}-delete:${user.id}`, 30, 3600))) {
    return fail(429, 'rate_limited', 'Zu viele Versuche. Bitte später erneut.', { retry_after_seconds: retryAfterWindow153(3600) }); // 155/13372
  }
  /*153/11954 Entfernen atomar: Media + Thumb + users-Kopie in
    einer Batch. Vorher blieb bei Sync-Fehler die alte
    avatar_url stehen (Chat/Spiele zeigten ein Bild, das 404
    laedt) bzw. Delete meldete 404 trotz sichtbarem Altbild.
    Batch-Ergebnisse zaehlen ehrlich: kein Fake-Erfolg. */
  let thumbOk153 = false;
  try { await ensureProfileThumb153(env); thumbOk153 = true; }
  catch { /* Thumb weg mit Hauptbild, Alt-DB egal */ }
  const delStmts153 = [
    ['DELETE FROM profile_media WHERE user_id=?1 AND kind=?2', [user.id, kind]],
  ];
  if (thumbOk153) delStmts153.push(
    ['DELETE FROM profile_thumbs146 WHERE user_id=?1 AND kind=?2', [user.id, kind]]);
  if (kind === 'avatar') delStmts153.push(
    ["UPDATE users SET avatar_url=NULL WHERE id=?1 AND avatar_url IS NOT NULL AND trim(avatar_url)<>''",
     [user.id]]);
  let delChanges153 = 0, clearedLegacy = 0;
  if (typeof env.DB.batch === 'function') {
    const res153 = await env.DB.batch(delStmts153.map(([sql, bind]) =>
      env.DB.prepare(sql).bind(...bind)));
    delChanges153 = res153?.[0]?.meta?.changes || 0;
    if (kind === 'avatar')
      clearedLegacy = res153?.[res153.length - 1]?.meta?.changes || 0;
  } else {
    for (let i153 = 0; i153 < delStmts153.length; i153++) {
      const [sql, bind] = delStmts153[i153];
      try {
        const r153 = await run(env, sql, ...bind);
        if (i153 === 0) delChanges153 = r153.meta?.changes || 0;
        if (kind === 'avatar' && i153 === delStmts153.length - 1)
          clearedLegacy = r153.meta?.changes || 0;
      } catch (e) {
        if (sql.startsWith('DELETE FROM profile_thumbs146')) continue;
        throw e;
      }
    }
  }
  if (clearedLegacy) user.avatar_url = null;
  // Snapshot 65 (KI8, 1974): kein Fake-Erfolg ohne vorhandenes Bild.
  if (!delChanges153 && !clearedLegacy)
    return fail(404, 'image_not_found', kind === 'avatar' ? 'Kein Profilbild vorhanden.' : 'Kein Banner vorhanden.');
  await attachProfileMedia(env, user);
  const view = publicUser(user, { self: true });
  return json(200, { ok: true, avatar_url: view.avatar_url, banner_url: view.banner_url,
    profile_links: view.profile_links, user: view });
}
async function putProfileLinks(env, user, body) {
  await ensureProfileTables(env);
  if (!(await rateOk(env, user, `profile-links:${user.id}`, 30, 3600))) {
    return fail(429, 'rate_limited', 'Zu viele Versuche. Bitte später erneut.', { retry_after_seconds: retryAfterWindow153(3600) }); // 155/13372
  }
  const foreign = Object.keys(body).filter((k) => k !== 'links');
  if (foreign.length) return fail(400, 'field_not_changeable', `Nicht änderbar: ${foreign.slice(0, 5).map((k) => k.slice(0, 40)).join(', ')}`);
  if (!Array.isArray(body.links)) return fail(400, 'invalid_links', 'Bitte eine Link-Liste senden.');
  if (body.links.length > PROFILE_LINK_MAX) {
    return fail(400, 'too_many_links', `Maximal ${PROFILE_LINK_MAX} Links sind erlaubt.`);
  }
  const links = [], seen = new Set();
  for (const item of body.links) {
    if (!item || typeof item !== 'object' || Array.isArray(item)) {
      return fail(400, 'invalid_links', 'Jeder Link braucht Label und URL.');
    }
    const extra = Object.keys(item).filter((k) => !['label', 'url'].includes(k));
    if (extra.length) return fail(400, 'invalid_links', 'Jeder Link darf nur Label und URL haben.');
    if (!isStr(item.url) || (item.label != null && !isStr(item.label))) {
      return fail(400, 'invalid_links', 'Jeder Link braucht Label und URL als Text.');
    }
    const raw = item.url.trim();
    if (!raw || raw.length > 300 || hasControlChars(raw) || /\s/.test(raw)) {
      return fail(400, 'invalid_link_url', 'Bitte gültige https-Links ohne Leerzeichen eingeben.');
    }
    let url;
    try { url = new URL(raw); } catch { return fail(400, 'invalid_link_url', 'Bitte gültige https-Links eingeben.'); }
    if (url.protocol !== 'https:') return fail(400, 'invalid_link_url', 'Nur https-Links sind erlaubt.');
    // Snapshot 77 (KI8, 3175): Port 0 ist kein gueltiges Ziel (URL-Parser
    // laesst https://example.com:0/ durch, Browser koennen nicht verbinden).
    if (url.port === '0' || url.username || url.password || !isPublicLinkHostname(url.hostname)) {
      return fail(400, 'invalid_link_url', 'Bitte gültige öffentliche https-Links ohne Zugangsdaten eingeben (keine lokalen/internen Adressen).');
    }
    if (seen.has(url.href)) continue; // Duplikate still zusammenfuehren
    seen.add(url.href);
    links.push({ label: cleanLinkLabel(item.label, url.hostname), url: url.href });
  }
  if (links.length) {
    // Labels + URLs (prozent-dekodiert, sonst versteckt %XX Woerter)
    // durch dieselbe Moderation wie Name/Bio; bei Block nichts speichern.
    const modText = links.map((l) => {
      let decoded = l.url;
      try { decoded = decodeURIComponent(l.url); } catch { /* Rohform pruefen */ }
      return `${l.label} ${decoded}`;
    }).join(' ');
    const mod = await moderate(env, user, modText, 'profile');
    if (!mod.allowed) return moderationFail(mod);
  }
  await run(env,
    `INSERT INTO profile_links(user_id, links_json, updated_at) VALUES(?1,?2,?3)
     ON CONFLICT(user_id) DO UPDATE SET links_json=excluded.links_json, updated_at=excluded.updated_at`,
    user.id, JSON.stringify(links), nowIso());
  await attachProfileMedia(env, user);
  const view = publicUser(user, { self: true });
  return json(200, { ok: true, profile_links: view.profile_links, user: view });
}
async function serveProfileImage(env, req, user, kind, username, url) {
  await ensureProfileTables(env);
  const row = await first(env,
    `SELECT u.id, u.username, u.is_admin, u.is_main_admin, u.role, u.is_banned,
            u.birthdate, u.deactivated_at, u.email_verified_at,
            p.account_visibility AS account_visibility,
            m.mime AS mime, m.data_base64 AS data_base64, m.etag AS etag
     FROM users u
     JOIN profile_media m ON m.user_id = u.id AND m.kind = ?2
     LEFT JOIN profiles p ON p.user_id = u.id
     WHERE u.username = ?1`, username, kind); /*145/9930 exakt, kein Case-Zwilling*/
  // Nur echte, verifizierte, erwachsene, aktive Konten (Haupt-Admin
  // nie gesperrt) - sonst 404 wie ein nicht existierendes Profil.
  if (!row || ((row.id !== user.id && !isMainAdmin(row)) &&
      (!verifiedAt(row) || presentTs(row.deactivated_at) || !adultOk(row.birthdate)))
      || (strictFlag(row.is_banned) && !isMainAdminName(row))) { /*136 Profilbild*/
    return fail(404, 'image_not_found', 'Bild nicht gefunden.');
  }
  // Snapshot 70 (KI8, 2479): Block umging die Bild-Sichtbarkeit -
  // blockierte Personen holten Avatar/Banner direkt per URL.
  if (row.id !== user.id) {
    try {
      const blocked = await first(env,
        `SELECT 1 AS x FROM blocks WHERE (blocker_id=?1 AND blocked_id=?2)
           OR (blocker_id=?2 AND blocked_id=?1)`, user.id, row.id);
      if (blocked) return fail(404, 'image_not_found', 'Bild nicht gefunden.');
    } catch { /* blocks-Tabelle fehlt in Alt-DB: wie bisher */ }
  }
  if (kind === 'banner' && row.id !== user.id) {
    // Banner folgt der Profil-Sichtbarkeit (wie banner_url im JSON).
    const visibility = ['public', 'followers', 'private'].includes(row.account_visibility)
      ? row.account_visibility : 'public';
    let canSee = visibility === 'public';
    if (!canSee && visibility === 'followers') {
      try {
        canSee = !!(await first(env,
          'SELECT 1 AS x FROM follows WHERE follower_id=?1 AND following_id=?2', user.id, row.id));
      } catch { canSee = false; }
    }
    if (!canSee) return fail(404, 'image_not_found', 'Bild nicht gefunden.');
  }
  // Snapshot 64 (KI7, 1865): Altbestand mit EXIF/GPS nie ausliefern
  // (auch kein 304) - ehrlich 404 wie ein nicht vorhandenes Bild,
  // bis ein sauberes Bild hochgeladen wird.
  // Snapshot 65 (KI8, 1975): Altbestand voll validieren wie Upload
  // (MIME/Magic/Trailer/Groesse/Masse/Metadaten) - vorher wurden
  // Skript-/HTML-Bytes mit image/png-MIME als 200 ausgeliefert.
  // ETag wird aus den Bytes neu berechnet: ein falscher Alt-ETag
  // darf keinen immutable-Cache auf fremden Inhalt festnageln.
  const checked = validateProfileImage(kind, `data:${row.mime};base64,${row.data_base64}`);
  if (checked.error) return fail(404, 'image_not_found', 'Bild nicht gefunden.');
  // 146: ?thumb=1 liefert das echte kleine Thumbnail, wenn es
  // eines gibt (sonst ehrlich das Hauptbild, nie ein Fake).
  /*153/12337: Haupt-Hash genau einmal (vorher 2x sha256
     ueber bis 292KB je Bildabruf, auch bei 304).*/
  const mainEtag148 = (await sha256hex(checked.image.data_base64)).slice(0, 32);
  let freshEtag = mainEtag148;
  let outBytes153 = checked.image.bytes;
  let legacyThumb155 = false; /*155/12991 s. unten*/
  if (url.searchParams.get('thumb') === '1') {
    try {
      await ensureProfileThumb153(env); /*153/11955 kein DDL-Sturm je GET*/
      const thumb = await first(env,
        'SELECT mime,data_base64,width,main_etag FROM profile_thumbs146 WHERE user_id=?1 AND kind=?2',
        row.id, kind);
      /*153/12334: Alt-Banner-Thumb war nur 96px breit -
        als Banner-Zeile (~400px) Matsch. Dann ehrlich
        Hauptbild, bis neu hochgeladen (480px-Thumb).*/
      /*155/12991 Thumb nur, wenn es zum aktuellen Hauptbild
        gehoert (main_etag). Alt-Thumb ohne Bindung (NULL,
        vor Snapshot155) darf noch laden, aber nie immutable
        (s. versioned unten) - sonst friert ein moegliches
        Altbild ein Jahr im Browser-Cache ein. */
      const thumbBound155 = !!thumb
        && typeof thumb.main_etag === 'string'
        && thumb.main_etag === mainEtag148;
      const thumbLegacy155 = !!thumb && !thumb.main_etag;
      const thumbOk153 = thumb && (thumbBound155 || thumbLegacy155)
        && !(kind === 'banner' && !(Number(thumb.width) >= 320));
      if (thumbOk153 && thumbLegacy155) legacyThumb155 = true;
      const tv153 = thumbOk153 ? validateProfileImage(kind,
        `data:${thumb.mime};base64,${thumb.data_base64}`) : null;
      if (tv153 && !tv153.error) {
        row.mime = thumb.mime; row.data_base64 = thumb.data_base64;
        outBytes153 = tv153.image.bytes;
        freshEtag = (await sha256hex(thumb.data_base64)).slice(0, 32);
      }
    } catch { /* Hauptbild unten */ }
  }
  const etag = `"${freshEtag}"`;
  /*147/10124 Thumb-URL traegt ?v=<Hauptbild-ETag>&thumb=1.
    148/10223: v muss der ECHTE Haupt- oder Thumb-ETag sein -
    vorher machte irgendein Hex-v die Antwort immutable,
    obwohl sie den NEUEN Thumb unter einer ALTEN/fremden
    Version auslieferte (Cache-Vergiftung). Bust-/Retry-URLs
    sind Einmal-URLs und werden nie immutable gecacht. */
  const versioned = !legacyThumb155
    && !url.searchParams.has('flvbust')
    && !url.searchParams.has('flvretry')
    && (url.searchParams.get('v') === freshEtag
      || url.searchParams.get('v') === mainEtag148);
  const headers = {
    'content-type': row.mime,
    etag,
    // Versionierte URL = Inhalt fixiert -> lange immutable cachen;
    /*155/12998 ohne Version (Username-Fallback, Bust/Retry,
      Alt-Thumb) private,no-cache: per ETag revalidieren statt
      5 Min. altes/geloeschtes Bild aus dem Cache zu zeigen.
      304 spart weiter die Bildbytes. */
    'cache-control': versioned
      ? 'private, max-age=31536000, immutable' : 'private, no-cache',
    'x-content-type-options': 'nosniff',
    'content-security-policy': "default-src 'none'; sandbox",
    'content-disposition': 'inline',
    'referrer-policy': 'no-referrer',
  };
  /*147 Schwache Validatoren W/"..." + * wie sonst anerkennen. */
  if (inmMatches125(req.headers.get('if-none-match'), etag)) {
    return new Response(null, { status: 304, headers });
  }
  const bytes = outBytes153; /*153/12337 schon validiert/dekodiert*/
  /*155/12997 HEAD wie GET, nur ohne Body (Content-Length
    bleibt die echte Bildgroesse). */
  return new Response(req.method === 'HEAD' ? null : bytes,
    { status: 200, headers: { ...headers, 'content-length': String(bytes.length) } });
}

async function changePassword(env, req, user, body) {
  // Snapshot 84 (KI8, 3874/3877): keep_other_sessions/logout_all:
  // false/geplanter Wechsel wurden still ignoriert - Passwort
  // wurde sofort geaendert und andere Geraete abgemeldet.
  // Snapshot 86 (KI6, 4055): notify_email:false (Mail ging trotzdem
  // raus) und logout_current:true (Sitzung blieb, nur rotiert)
  // wurden still ignoriert.
  // 145/9903: String-"true"/"false" u. a. Typen wurden still
  // ignoriert (keep_other_sessions:"true" meldete trotzdem
  // alle anderen Geraete ab). Nur der echte Bool, der dem
  // tatsaechlichen Verhalten entspricht, ist erlaubt.
  if ((body.notify_email !== undefined && body.notify_email !== true)
      || (body.email_notification !== undefined && body.email_notification !== true)
      || (body.logout_current !== undefined && body.logout_current !== false)
      || (body.keep_current !== undefined && body.keep_current !== true))
    return fail(400, 'password_change_unsupported', 'Die Benachrichtigungs-E-Mail kann hier nicht abgeschaltet werden und dieses Gerät bleibt angemeldet. Das Passwort wurde nicht geändert.');
  if ((body.keep_other_sessions !== undefined && body.keep_other_sessions !== false)
      || (body.logout_all !== undefined && body.logout_all !== true)
      || body.scheduled_at !== undefined && body.scheduled_at !== null)
    return fail(400, 'password_change_unsupported', 'Passwortwechsel wirkt sofort und meldet andere Geräte ab; Behalten oder Planen gibt es nicht. Das Passwort wurde nicht geändert.');
  if (hasForeignField(body, ['current_password', 'new_password',
    'notify_email', 'email_notification', 'logout_current', 'keep_current',
    'keep_other_sessions', 'logout_all', 'scheduled_at']))
    return fail(400, 'field_unsupported', 'Diese Angabe gibt es hier nicht. Das Passwort wurde nicht geändert.');
  if (!(await rateOk(env, user, `pwchange:${user.id}`, 10, 900))) return fail(429, 'rate_limited', 'Zu viele Versuche. Bitte später erneut.', { retry_after_seconds: retryAfterWindow153(900) }); // 155/13372 echte Wartezeit statt Router-60
  if (!(await verifyPassword(isStr(body.current_password) ? body.current_password : '', user.password_hash))) {
    return fail(401, 'invalid_password', 'Aktuelles Passwort falsch.');
  }
  const password = isStr(body.new_password) ? body.new_password : '';
  if (newPasswordBad148(password)) return fail(400, 'weak_password', 'Passwort mindestens 8 Zeichen und nicht nur Leerzeichen.'); // 148/10202
  // Snapshot 68 (KI8, 2279): gleiches Passwort wie bisher wurde
  // "geaendert" (Legacy-Pfad lehnt das laengst ab).
  if (password === body.current_password) return fail(400, 'same_password', 'Das neue Passwort muss anders sein als das aktuelle.');
  // Snapshot 88 (KI7, 4263): 0 Zeilen = kein Fake-"Passwort geändert".
  const pwUpd = await run(env, 'UPDATE users SET password_hash=?1, updated_at=?2 WHERE id=?3', await hashPassword(password), nowIso(), user.id);
  if (!pwUpd.meta?.changes) return fail(409, 'account_gone', 'Konto nicht mehr vorhanden. Es wurde nichts geändert.');
  // 143/9704: per token_hash statt session_id - Alt-Session
  // mit id NULL: id<>NULL loeschte KEIN anderes Geraet und
  // die Rotation traf 0 Zeilen (Passwort geaendert, altes
  // Cookie + alle Geraete blieben gueltig, ehrlich 409).
  const curToken143 = readCookie(req);
  const curHash143 = curToken143 ? await sha256hex(curToken143) : '';
  await run(env, 'DELETE FROM sessions WHERE user_id=?1 AND token_hash<>?2', user.id, curHash143);
  // Snapshot 50: auch die eigene Sitzung rotieren - ein vorher
  // abgegriffenes Cookie wird mit dem Passwortwechsel wertlos.
  const freshToken = randomToken();
  const rotated = await run(env, 'UPDATE sessions SET token_hash=?1, last_seen_at=?2 WHERE user_id=?3 AND token_hash=?4',
    await sha256hex(freshToken), nowIso(), user.id, curHash143);
  if (!rotated.meta?.changes) return fail(409, 'session_gone', 'Passwort geändert, aber diese Sitzung ist nicht mehr gültig. Bitte neu anmelden.'); // 88/4263 kein ok ohne Cookie
  // 145/9905: Mail-Links von vor dem Wechsel sterben mit
  // (Reset-Link haette das neue Passwort gleich ersetzt).
  try { await run(env, 'DELETE FROM email_tokens WHERE user_id=?1 AND used_at IS NULL', user.id); } catch { /* best effort */ }
  try { await run(env, 'DELETE FROM email_verification_tokens WHERE user_id=?1 AND used_at IS NULL', user.id); } catch { /* Tabelle fehlt */ }
  // 121/7563: nie Mail an Test-Bot/.invalid (unzustellbar,
  // Brevo-Kontingent) - wie Reset/Resend seit 120/7466.
  if (emailConfigured(env) && !strictFlag(user.is_test_bot)
      && !/\.invalid$/i.test(String(user.email || ''))) {
    try { await sendEmail(env, user.email, 'Flivanto – Passwort geändert', '<p>Dein Flivanto-Passwort wurde geändert. Andere Geräte wurden abgemeldet. Warst du das nicht, setze dein Passwort über „Passwort vergessen?“ neu und melde dich über Support in der App.</p>', 'Dein Flivanto-Passwort wurde geändert. Andere Geräte wurden abgemeldet. Warst du das nicht, setze dein Passwort über „Passwort vergessen?“ neu und melde dich über Support in der App.'); } catch { /* non-fatal */ } // 147/KI9
  }
  return json(200, { ok: true, message: 'Passwort geändert, andere Geräte abgemeldet.' },
    rotated.meta?.changes ? { 'set-cookie': sessionCookie(req, freshToken, SESSION_DAYS * 86400) } : {});
}

async function exportData(env, user, url) {
  // Snapshot 86 (KI6, 4056): format=csv/pdf und since/until wurden
  // still ignoriert und der volle JSON-Export geliefert.
  const fmt = url?.searchParams.get('format');
  if ((fmt && fmt !== 'json') || url?.searchParams.has('since') || url?.searchParams.has('until'))
    return fail(400, 'export_unsupported', 'Der Export ist immer vollständig als JSON; ein anderes Format oder ein Zeitraum gibt es hier nicht.');
  // Snapshot 54 (KI8): Export liest viele Tabellen - 30/Stunde reichen.
  if (!(await rateOk(env, user, `export:${user.id}`, 30, 3600))) return fail(429, 'rate_limited', 'Zu viele Exporte. Bitte später erneut.', { retry_after_seconds: retryAfterWindow153(3600) }); // 155/13372
  await attachProfileMedia(env, user);
  const w = await getWallet(env, user); const wallet = { coins: w.coins, diamonds: w.diamonds };
  const tx = await all(env, 'SELECT kind, coins_delta, diamonds_delta, created_at FROM wallet_transactions WHERE user_id=?1 ORDER BY id DESC LIMIT 1001', user.id);
  // Snapshot 47: Kappung ehrlich melden statt still abschneiden.
  const truncated = tx.length > 1000;
  // 153/12262: Router schickt me/export an legacy.js (voller
  // Export). Dieser Pfad war ein stiller Teil-Export ohne
  // konto-Echo - Profil lehnte ihn ab bzw. er wirkte komplett.
  // Ehrlich als nicht vollstaendig benennen, Bereiche nennen.
  return json(200, { ok: true, export: {
    vollstaendigkeit: 'Nicht vollstaendig: nur Konto/Wallet/Transaktionen (voller Export laeuft ueber den Legacy-Pfad).',
    gekuerzt: truncated ? ['transaktionen (nur neueste 1000)'] : [],
    fehlende_bereiche: ['chat', 'dating', 'live', 'spiele', 'support', 'meldungen'],
    exportiert_am: new Date().toISOString(), app: 'Flivanto',
    konto: { id: user.id, username: user.username,
      display_name: user.display_name, email: user.email,
      city: user.city || null },
    profile: publicUser(user, { self: true }), wallet,
    transactions: tx.slice(0, 1000), transactions_truncated: truncated } });
}

async function deactivateOrDelete(env, req, user, body, mode) {
  if (isMainAdminName(user)) return fail(403, 'main_admin_protected', 'Das Haupt-Admin-Konto kann so nicht entfernt werden.'); // 153/12204
  // 122/7663: Test-Bots loescht nur der Haupt-Admin (Seed/
  // Loeschen nur Haupt-Admin) - Bot loeschte sich sonst selbst
  // und der Bestand war ohne Re-Seed unvollstaendig.
  if (mode === 'delete' && strictFlag(user.is_test_bot))
    return fail(403, 'test_bot_delete_main_admin_only', 'Test-Bots kann nur der Haupt-Admin löschen. Es wurde nichts gelöscht.');
  // Snapshot 84 (KI8, 3874/3877): geplanter/befristeter Vorgang,
  // Matches/Daten behalten oder Export vorher wurden still
  // ignoriert - Konto wurde sofort deaktiviert/geloescht.
  if ((body.scheduled_at !== undefined && body.scheduled_at !== null)
      || (body.duration_days !== undefined && body.duration_days !== null)
      || (body.keep_matches !== undefined && body.keep_matches !== false) // 145/9903 Typ-streng
      || (body.keep_data !== undefined && body.keep_data !== false)
      || (body.export_first !== undefined && body.export_first !== false))
    return fail(400, 'account_remove_unsupported', 'Deaktivieren/Löschen wirkt sofort und vollständig; Planen, Befristen, Behalten oder Export vorher gibt es hier nicht. Es wurde nichts geändert.');
  if (hasForeignField(body, ['password', 'confirm', 'scheduled_at',
    'duration_days', 'keep_matches', 'keep_data', 'export_first']))
    return fail(400, 'field_unsupported', 'Diese Angabe gibt es hier nicht. Es wurde nichts geändert.');
  if (!(await rateLimit(env, `account-remove:${user.id}`, 10, 900))) return fail(429, 'rate_limited', 'Zu viele Versuche. Bitte später erneut.', { retry_after_seconds: retryAfterWindow153(900) }); // 155/13372
  if (!(await verifyPassword(isStr(body.password) ? body.password : '', user.password_hash))) return fail(401, 'invalid_password', 'Passwort falsch.');
  // Snapshot 47: Bestaetigungswort auch serverseitig erzwingen (wie
  // Legacy-Pfad), nicht nur im Profil-Formular.
  const word = mode === 'deactivate' ? 'DEAKTIVIEREN' : 'LÖSCHEN';
  if ((isStr(body.confirm) ? body.confirm : '').trim().toUpperCase() !== word) {
    return fail(400, 'confirm_required', `Bitte zur Bestätigung ${word} eingeben.`);
  }
  if (mode === 'deactivate') {
    const deact = await run(env, 'UPDATE users SET deactivated_at=?1 WHERE id=?2', nowIso(), user.id); // 88/4264
    if (!deact.meta?.changes) return fail(409, 'account_gone', 'Konto nicht mehr vorhanden. Es wurde nichts geändert.');
    // Wie UI versprochen: Dating aus, Matches/Chats beenden (legacy-Pfad
    // tat das, dieser hier nicht). Fehlende Tabellen ehrlich ueberspringen.
    for (const sql of [
      'UPDATE profiles SET dating_visible=0 WHERE user_id=?1',
      `UPDATE matches SET unmatched_at=datetime('now'), unmatched_by=?1
       WHERE unmatched_at IS NULL AND (user_a_id=?1 OR user_b_id=?1)`,
    ]) { try { await run(env, sql, user.id); } catch { /* Tabelle fehlt */ } }
    await run(env, 'DELETE FROM sessions WHERE user_id=?1', user.id);
  } else {
    // Tabellen ohne FK auf users (Live/Moderation/YouTube) wuerden sonst
    // verwaiste Zeilen mit der geloeschten user_id behalten.
    const cleanup = [
      'DELETE FROM live_play_queue WHERE user_id=?1',
      'DELETE FROM live_wishes WHERE host_id=?1',
      'DELETE FROM live_messages WHERE user_id=?1',
      'DELETE FROM live_gift_events WHERE sender_id=?1 OR host_id=?1',
      'DELETE FROM live_gift_effects WHERE sender_id=?1 OR host_id=?1',
      'DELETE FROM live_memberships WHERE user_id=?1 OR host_id=?1',
      'DELETE FROM live_moderators WHERE user_id=?1',
      'DELETE FROM live_mutes WHERE user_id=?1',
      'DELETE FROM live_guest_requests WHERE user_id=?1',
      'DELETE FROM live_questions WHERE user_id=?1',
      'DELETE FROM live_poll_votes WHERE user_id=?1',
      'DELETE FROM live_team_members WHERE user_id=?1',
      'DELETE FROM live_game_scores WHERE user_id=?1',
      'DELETE FROM live_battle_scores WHERE user_id=?1',
      'DELETE FROM live_treasure_claims WHERE user_id=?1',
      'DELETE FROM live_reports WHERE reporter_id=?1 OR reported_user_id=?1',
      'DELETE FROM live_events WHERE host_id=?1',
      'DELETE FROM live_event_reminders WHERE user_id=?1',
      'DELETE FROM live_participants WHERE user_id=?1',
      'DELETE FROM live_signals WHERE sender_id=?1 OR recipient_id=?1',
      'DELETE FROM live_games WHERE host_id=?1',
      'DELETE FROM live_extra_charges WHERE user_id=?1',
      'DELETE FROM video_saves WHERE user_id=?1',
      'DELETE FROM video_reposts WHERE user_id=?1',
      'DELETE FROM video_shares WHERE user_id=?1',
      'DELETE FROM video_view_events WHERE viewer_id=?1',
      'DELETE FROM feed_feedback WHERE user_id=?1 OR creator_id=?1',
      'DELETE FROM follow_events WHERE follower_id=?1 OR following_id=?1',
      'DELETE FROM moderation_warnings WHERE user_id=?1',
      'DELETE FROM moderation_strikes WHERE user_id=?1',
      'DELETE FROM moderation_appeals WHERE user_id=?1',
      'DELETE FROM profile_media WHERE user_id=?1',
      'DELETE FROM profile_links WHERE user_id=?1',
      // 122/7663: Orphans wie Bot-Loeschung (FK-Cascade auf D1
      // nicht vorausgesetzt) - Social/Chat/Dating/Live/Mod.
      'DELETE FROM social_identities WHERE user_id=?1',
      'DELETE FROM social_link_events WHERE user_id=?1',
      'DELETE FROM social_pending_logins WHERE existing_user_id=?1',
      'DELETE FROM device_change_tokens WHERE user_id=?1',
      'DELETE FROM chat_room_bans WHERE user_id=?1',
      'DELETE FROM chat_room_invites WHERE user_id=?1 OR invited_by=?1',
      'DELETE FROM chat_room_join_requests WHERE user_id=?1',
      'DELETE FROM chat_room_messages WHERE sender_id=?1',
      'DELETE FROM friend_text_messages WHERE sender_id=?1 OR receiver_id=?1', // 127 Integrator KI7
      'DELETE FROM chat_room_reports WHERE reporter_id=?1 OR reported_user_id=?1',
      'DELETE FROM messages WHERE sender_id=?1 OR receiver_id=?1',
      'DELETE FROM gift_events WHERE sender_id=?1 OR receiver_id=?1',
      'DELETE FROM moderation_events WHERE user_id=?1',
      'DELETE FROM rate_limit_counters WHERE user_id=?1',
      'DELETE FROM comments WHERE video_id IN (SELECT id FROM videos WHERE user_id=?1)',
      'DELETE FROM video_likes WHERE video_id IN (SELECT id FROM videos WHERE user_id=?1)',
      'DELETE FROM video_reposts WHERE video_id IN (SELECT id FROM videos WHERE user_id=?1)',
      'DELETE FROM video_saves WHERE video_id IN (SELECT id FROM videos WHERE user_id=?1)',
      'DELETE FROM video_shares WHERE video_id IN (SELECT id FROM videos WHERE user_id=?1)',
      'DELETE FROM video_view_events WHERE video_id IN (SELECT id FROM videos WHERE user_id=?1)',
      'DELETE FROM videos WHERE user_id=?1',
      // 130/8468+8465: Prefs/Idempotenz/Entwuerfe/Support-
      // Meldungen des geloeschten Kontos nicht verwaisen lassen.
      'DELETE FROM user_ui_preferences WHERE user_id=?1',
      'DELETE FROM support_bug_idempotency WHERE user_id=?1',
      'DELETE FROM support_bug_reports WHERE user_id=?1',
      'DELETE FROM chat_drafts WHERE user_id=?1',
      // 146 DSGVO: FK-Cascade nie voraussetzen (Alt-Tabellen
      // ohne FK) - alles explizit mitloeschen, inkl. neuer
      // Tabellen (Invite/Privacy/Flags-Refund/Thumbs).
      'DELETE FROM profiles WHERE user_id=?1',
      'DELETE FROM wallets WHERE user_id=?1',
      'DELETE FROM sessions WHERE user_id=?1',
      'DELETE FROM email_tokens WHERE user_id=?1',
      'DELETE FROM email_verification_tokens WHERE user_id=?1',
      'DELETE FROM matches WHERE user_a_id=?1 OR user_b_id=?1',
      'DELETE FROM follows WHERE follower_id=?1 OR following_id=?1',
      'DELETE FROM follow_requests WHERE requester_id=?1 OR target_id=?1',
      'DELETE FROM blocks WHERE blocker_id=?1 OR blocked_id=?1',
      'DELETE FROM swipes WHERE from_user_id=?1 OR to_user_id=?1',
      'DELETE FROM dating_preferences WHERE user_id=?1',
      'DELETE FROM wallet_transactions WHERE user_id=?1',
      'DELETE FROM user_entitlements WHERE user_id=?1',
      'DELETE FROM reports WHERE reporter_id=?1 OR reported_id=?1 OR target_user_id=?1',
      'DELETE FROM shop_purchases WHERE user_id=?1',
      'DELETE FROM invite_codes146 WHERE user_id=?1',
      'DELETE FROM referrals146 WHERE invitee_id=?1 OR inviter_id=?1',
      'DELETE FROM user_privacy146 WHERE user_id=?1',
      'DELETE FROM coin_refunds146 WHERE user_id=?1',
      'DELETE FROM profile_thumbs146 WHERE user_id=?1',
      // 147 DSGVO: Voice-Audio/Mitgliedschaften/eigene Raeume
      // fehlten - ohne FK-Cascade blieb Audio des geloeschten
      // Kontos in der DB. Bilder vor Nachrichten (message_id).
      'DELETE FROM chat_room_message_images WHERE message_id IN (SELECT id FROM chat_room_messages WHERE sender_id=?1)',
      'DELETE FROM dating_voice_messages WHERE sender_id=?1 OR receiver_id=?1',
      'DELETE FROM chatroom_voice_messages WHERE sender_id=?1',
      'DELETE FROM friend_voice_messages WHERE sender_id=?1 OR receiver_id=?1',
      'DELETE FROM live_voice_messages WHERE user_id=?1',
      'DELETE FROM game_voice_messages WHERE sender_id=?1',
      'DELETE FROM comment_voice_messages WHERE user_id=?1',
      'DELETE FROM dating_call_signals WHERE sender_id=?1 OR receiver_id=?1',
      'DELETE FROM dating_calls WHERE caller_id=?1 OR callee_id=?1',
      'DELETE FROM chat_room_members WHERE user_id=?1',
      'DELETE FROM game_room_members WHERE user_id=?1',
      'DELETE FROM game_room_messages WHERE user_id=?1',
      'DELETE FROM dating_event_participants WHERE user_id=?1',
      'DELETE FROM dating_events WHERE host_id=?1',
      'DELETE FROM device_accounts WHERE user_id=?1',
      'DELETE FROM live_kicks WHERE user_id=?1',
      'DELETE FROM live_admin_bans WHERE user_id=?1',
      // Eigene Raeume mit Abhaengigen (Host/Ersteller weg =
      // Raum weg, sonst verwaister Raum mit fremden Inhalten).
      'DELETE FROM live_alerts WHERE room_id IN (SELECT id FROM live_rooms WHERE host_id=?1)',
      'DELETE FROM live_battles WHERE room_id IN (SELECT id FROM live_rooms WHERE host_id=?1) OR opponent_room_id IN (SELECT id FROM live_rooms WHERE host_id=?1)',
      'DELETE FROM live_polls WHERE room_id IN (SELECT id FROM live_rooms WHERE host_id=?1)',
      'DELETE FROM live_room_settings WHERE room_id IN (SELECT id FROM live_rooms WHERE host_id=?1)',
      'DELETE FROM live_room_extras WHERE room_id IN (SELECT id FROM live_rooms WHERE host_id=?1)',
      'DELETE FROM live_participants WHERE room_id IN (SELECT id FROM live_rooms WHERE host_id=?1)',
      'DELETE FROM live_signals WHERE room_id IN (SELECT id FROM live_rooms WHERE host_id=?1)',
      'DELETE FROM live_messages WHERE room_id IN (SELECT id FROM live_rooms WHERE host_id=?1)',
      'DELETE FROM live_rooms WHERE host_id=?1',
      'DELETE FROM chat_room_members WHERE room_id IN (SELECT id FROM chat_rooms WHERE creator_id=?1)',
      'DELETE FROM chat_room_messages WHERE room_id IN (SELECT id FROM chat_rooms WHERE creator_id=?1)',
      'DELETE FROM chatroom_voice_messages WHERE room_id IN (SELECT id FROM chat_rooms WHERE creator_id=?1)',
      'DELETE FROM chat_rooms WHERE creator_id=?1',
      'DELETE FROM game_room_members WHERE room_id IN (SELECT id FROM game_rooms WHERE host_id=?1)',
      'DELETE FROM game_room_messages WHERE room_id IN (SELECT id FROM game_rooms WHERE host_id=?1)',
      'DELETE FROM game_voice_messages WHERE room_id IN (SELECT id FROM game_rooms WHERE host_id=?1)',
      'DELETE FROM game_room_state WHERE room_id IN (SELECT id FROM game_rooms WHERE host_id=?1)',
      'DELETE FROM game_rooms WHERE host_id=?1',
      // 148/10229: Daily-Pick (147), Raum-Abhaengige eigener
      // Live-Raeume, Voice-Meldungen, Alt-Live-Sessions und
      // Admin-Wallet-Ziel blieben als Waisen zurueck.
      'DELETE FROM dating_daily_picks147 WHERE user_id=?1 OR to_user_id=?1',
      'DELETE FROM voice_report_audit WHERE actor_id=?1 OR report_id IN (SELECT id FROM voice_reports WHERE reporter_id=?1 OR reported_user_id=?1)',
      'DELETE FROM voice_reports WHERE reporter_id=?1 OR reported_user_id=?1',
      'DELETE FROM live_sessions WHERE user_id=?1',
      'DELETE FROM admin_wallet_adjustments WHERE target_user_id=?1',
      'DELETE FROM dating_test_call_signals WHERE match_id IN (SELECT id FROM dating_test_matches WHERE admin_id=?1)',
      'DELETE FROM dating_test_messages WHERE match_id IN (SELECT id FROM dating_test_matches WHERE admin_id=?1)',
      'DELETE FROM dating_test_matches WHERE admin_id=?1',
      'DELETE FROM dating_test_swipes WHERE admin_id=?1',
      // 149/10367: ohne FK-Cascade (D1) blieben eigene
      // Kommentare/Likes/Interessen/Refund-Marker/Audit stehen.
      'DELETE FROM comments WHERE user_id=?1',
      'DELETE FROM video_likes WHERE user_id=?1',
      'DELETE FROM likes WHERE user_id=?1',
      'DELETE FROM studio_interests WHERE user_id=?1',
      'DELETE FROM coin_refund_revokes148 WHERE user_id=?1',
      'DELETE FROM admin_audit WHERE actor_id=?1 OR target_user_id=?1',
      'DELETE FROM admin_audit_log WHERE admin_user_id=?1 OR target_user_id=?1',
      'DELETE FROM chat_room_bans WHERE banned_by=?1',
    ];
    for (const sql of cleanup) { try { await run(env, sql, user.id); } catch { /* Tabelle fehlt */ } }
    try { await run(env,
      'UPDATE feature_flags146 SET updated_by=NULL WHERE updated_by=?1',
      user.id); } catch { /* Tabelle fehlt */ } // 149/10367
    // 153/12263: rate_limits-Buckets enden auf :<user_id>
    // (export:/pwchange:/profile-... ) und blieben als
    // Konto-Bezug stehen. Exaktes Suffix, kein LIKE-Treffer
    // auf fremde IDs (substr-Vergleich statt Muster).
    try { await run(env,
      `DELETE FROM rate_limits
       WHERE substr(bucket, length(bucket) - length(?1)) = ?1`,
      ':' + user.id); } catch { /* Tabelle fehlt */ }
    /*148/10229: Versuchs-Zaehler mit eigener E-Mail bzw.
      Login-Hash (Benutzername/E-Mail) sind Personendaten
      und gehoeren mit weg; IP-Hashes bleiben (kein Konto-Bezug). */
    try {
      if (typeof user.email === 'string' && user.email.trim())
        await run(env, 'DELETE FROM registration_attempts WHERE lower(email)=?1',
          user.email.trim().toLowerCase());
      for (const login148 of [user.username, user.email]) {
        if (typeof login148 === 'string' && login148.trim())
          await run(env, 'DELETE FROM login_attempts WHERE login_hash=?1',
            await sha256hex(login148.trim().toLowerCase()));
      }
    } catch { /* Tabellen fehlen in Alt-DB */ }
    const delUser = await run(env, 'DELETE FROM users WHERE id=?1', user.id); // cascades wallet/sessions/tokens
    if (!delUser.meta?.changes) return fail(409, 'account_gone', 'Konto nicht mehr vorhanden.'); // 88/4264
  }
  return json(200, { ok: true }, { 'set-cookie': sessionCookie(req, '', 0) });
}

// ---------- wallet ----------
const COIN_EUR = 0.0149, DIAMOND_EUR = 0.01; // 100 coins = 1.49 EUR, 100 diamonds = 1 EUR
// Snapshot 99 (KI7 Wallet): KEIN Floor/Mindestguthaben mehr -
// spendable/exchangeable ist fuer JEDEN (auch Haupt-Admin) der
// volle Stand, protected/floor sind ehrlich 0. Felder bleiben
// fuer Frontend-Compat, zeigen aber keinen Schutz mehr an.
// 153/KI25 (12141-12150): EINZIGE Quelle der Abo-Stufen in
// app.js (vorher 3 Kopien: Wallet, Status-GET, 503-POST -
// Drift-Gefahr). Geplant, NICHT kaufbar: Echtgeld aus, es
// wird nichts abgebucht und keine Coins gutgeschrieben.
// Free ist die echte Basis; Plus/Premium/VIP nur geplant.
const PAYWALL_TIERS153 = Object.freeze([
  Object.freeze({ id: 'free', label: 'Free', price_eur_month: 0, coins_bonus: 0, boost: false, super_like_per_day: 1, verification_free: true, planned: false, purchasable: false, real_money_enabled: false, status: 'active_free', granted_now: true }),
  Object.freeze({ id: 'plus', label: 'Plus', price_eur_month: 9.99, coins_bonus: 500, boost: true, super_like_per_day: 5, verification_free: true, planned: true, purchasable: false, real_money_enabled: false, status: 'planned_not_active', granted_now: false, coins_bonus_granted_now: 0 }),
  Object.freeze({ id: 'premium', label: 'Premium', price_eur_month_min: 19.99, price_eur_month_max: 24.99, coins_bonus: 1500, boost: true, super_like_per_day: 10, verification_free: true, planned: true, purchasable: false, real_money_enabled: false, status: 'planned_not_active', granted_now: false, coins_bonus_granted_now: 0 }),
  Object.freeze({ id: 'vip', label: 'VIP', price_eur_month_min: 39.99, price_eur_month_max: 49.99, coins_bonus: 4000, boost: true, super_like_per_day: 25, verification_free: true, planned: true, purchasable: false, real_money_enabled: false, status: 'planned_not_active', granted_now: false, coins_bonus_granted_now: 0 }),
]);
function walletView(w, user) {
  const coinsEur = w.coins * COIN_EUR, diamondsEur = w.diamonds * DIAMOND_EUR;
  const totalEur = Math.round((coinsEur + diamondsEur) * 100) / 100;
  const main = isMainAdmin(user);
  return {
    coins: w.coins, diamonds: w.diamonds,
    spendable_coins: w.coins,
    spendable_diamonds: w.diamonds,
    protected_coins: 0,
    protected_diamonds: 0,
    exchangeable_coins: w.coins, exchangeable_diamonds: w.diamonds,
    floor_total_eur: 0,
    protected_total_eur: 0,
    spendable_total_eur: totalEur,
    exchange_spread_percent: main ? 0 : 10,
    coins_eur: Math.round(coinsEur * 100) / 100,
    diamonds_eur: Math.round(diamondsEur * 100) / 100,
    total_eur: totalEur,
    real_money_topup_enabled: false, // honest until PayPal/Stripe connected
    // 118/7267: Premium-Extras sind im Shop per Coins/Diamanten
    // kaufbar (legacy Shop), nur Echtgeld geht nicht - pauschal
    // false war falsch (Audit117 P2).
    premium_purchase_enabled: true,
    premium_extras_purchase_enabled: true,
    premium_purchase_currency: 'coins_or_diamonds',
    premium_real_money_purchase_enabled: false,
    premium_extras_only: true, premium_required_for_basic: false, // 92/4667
    // 153/KI25+KI26: VIP aktuell kein eigenes kaufbares Produkt
    // (Premium-Alias), nur GEPLANTE eigene Stufe. Basis frei.
    vip_separate_product: false, vip_is_premium_alias: true, vip_planned_separate_tier: true, vip_currently_purchasable: false,
    paywall_tiers150: PAYWALL_TIERS153,
    paywall_real_money_enabled: false, verification_free: true,
    extras_available: ['wer_mag_mich', 'super_herzen', 'boost', 'highlight'],
  };
}
const walletTablesByDb = new WeakMap();
async function ensureWalletTables(env, force137 = false) {
  if (!env?.DB) throw new Error('db_unavailable'); // 97/5165 WeakMap.set(undefined) crashte Health ohne DB
  const st = walletTablesByDb.get(env.DB);
  if (st?.promise) {
    if (!force137) return st.promise;
    await st.promise.catch(() => {}); // 138/9208 s. ensureAuthTables
    return ensureWalletTables(env, true);
  }
  if (st?.ready && !force137) return;
  if (force137) { walletTablesByDb.delete(env.DB);
    extraColsByDb.delete(env.DB); manualIdByDb.delete(env.DB); } // 137
  const promise = (async () => {
    // 105: 1 Probe statt CREATE+tableInfo+Dedupe-Writes je
    // kaltem Request; Wallet-Stand wird nie angefasst/geheilt.
    const probe = await schemaProbe105(env, ['wallets', 'wallet_transactions',
      'idx_wallets_user_unique', 'idx_wallets_user_unique_138',
      'idx_wallet_tx_user_key_unique', 'idx_wallet_tx_user_key_unique_138']);
    const ddl = [];
    // 138/9202: View statt Wallet-Tabelle droppen (keine Daten).
    for (const t of ['wallets', 'wallet_transactions'])
      if (!probe.tables.has(t) && probe.views?.has(t))
        ddl.push({ sql: `DROP VIEW IF EXISTS ${t}` });
      else if (!probe.tables.has(t) && probe.indexes.has(t))
        ddl.push({ optional: true, sql: `DROP INDEX IF EXISTS ${t}` });
    if (!probe.tables.has('wallets')) ddl.push({ sql:
      'CREATE TABLE IF NOT EXISTS wallets(user_id INTEGER PRIMARY KEY,coins INTEGER NOT NULL DEFAULT 0 CHECK(coins>=0),diamonds REAL NOT NULL DEFAULT 0 CHECK(diamonds>=0),updated_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP)' /* 120/7444 nie negativ auch frische DB, Bestand unveraendert */ });
    if (!probe.tables.has('wallet_transactions')) ddl.push({ sql:
      'CREATE TABLE IF NOT EXISTS wallet_transactions(id INTEGER PRIMARY KEY AUTOINCREMENT,user_id INTEGER NOT NULL,kind TEXT NOT NULL,coins_delta INTEGER NOT NULL DEFAULT 0,diamonds_delta INTEGER NOT NULL DEFAULT 0,coins_after INTEGER,diamonds_after INTEGER,idempotency_key TEXT,meta TEXT,created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP,UNIQUE(user_id,idempotency_key))' });
    ddl.push(...alterMissing105(probe, 'wallets',
      [['user_id', 'INTEGER'], ['coins', 'INTEGER NOT NULL DEFAULT 0'],
       ['diamonds', 'REAL NOT NULL DEFAULT 0'], ['updated_at', 'TEXT']]));
    ddl.push(...alterMissing105(probe, 'wallet_transactions',
      [['user_id', 'INTEGER'], ['kind', "TEXT NOT NULL DEFAULT 'other'"],
       ['coins_delta', 'INTEGER NOT NULL DEFAULT 0'],
       ['diamonds_delta', 'INTEGER NOT NULL DEFAULT 0'],
       ['coins_after', 'INTEGER'], ['diamonds_after', 'INTEGER'],
       ['idempotency_key', 'TEXT'], ['meta', 'TEXT'], ['created_at', 'TEXT']]));
    // Duplikat-Wallets nie senken: Max je Waehrung - aber nur
    // noch, wenn der Unique-Index echt fehlt/falsch ist (138/9203
    // Junk-Index zaehlt nicht). Keeper (kleinste rowid) erst auf
    // Max je Waehrung heben (133/8767), dann Dubletten weg.
    if (probe.tables.has('wallets'))
      ddl.push(...healIndex138(probe, 'idx_wallets_user_unique',
        'wallets', ['user_id'],
        [`UPDATE wallets SET
           coins=COALESCE((SELECT MAX(o.coins) FROM wallets o
             WHERE o.user_id=wallets.user_id
               AND typeof(o.coins) IN ('integer','real')),coins),
           diamonds=COALESCE((SELECT MAX(o.diamonds) FROM wallets o
             WHERE o.user_id=wallets.user_id
               AND typeof(o.diamonds) IN ('integer','real')),diamonds)
         WHERE user_id IS NOT NULL AND rowid=(SELECT MIN(o2.rowid)
           FROM wallets o2 WHERE o2.user_id=wallets.user_id)`,
         `DELETE FROM wallets WHERE user_id IS NOT NULL AND EXISTS(
         SELECT 1 FROM wallets o WHERE o.user_id=wallets.user_id
           AND o.rowid<wallets.rowid)`]));
    if (probe.tables.has('wallet_transactions'))
      ddl.push(...healIndex138(probe, 'idx_wallet_tx_user_key_unique',
        'wallet_transactions', ['user_id', 'idempotency_key'],
        [`DELETE FROM wallet_transactions WHERE idempotency_key IS NOT NULL
           AND EXISTS(SELECT 1 FROM wallet_transactions o
             WHERE o.user_id=wallet_transactions.user_id
               AND o.idempotency_key=wallet_transactions.idempotency_key
               AND o.rowid<wallet_transactions.rowid)`,
         // WITHOUT ROWID: rowid-Dedupe oben scheitert optional,
         // id-Dedupe heilt dann (138/9203).
         `DELETE FROM wallet_transactions WHERE idempotency_key IS NOT NULL
           AND id IS NOT NULL AND EXISTS(SELECT 1 FROM wallet_transactions o
             WHERE o.user_id=wallet_transactions.user_id
               AND o.idempotency_key=wallet_transactions.idempotency_key
               AND o.id<wallet_transactions.id)`]));
    await runDdl105(env, ddl);
  })().then(() => walletTablesByDb.set(env.DB, { ready: true }))
    .catch((e) => { walletTablesByDb.delete(env.DB); throw e; });
  walletTablesByDb.set(env.DB, { promise });
  return promise;
}
async function getWallet(env, user) {
  await ensureWalletTables(env); // 93/100x: fehlende Tabelle heilen statt 500
  // Nur fehlende Zeile = neues leeres Wallet (0/0). Ein BESTEHENDER
  // Stand wird nie erhoeht/gesenkt/geheilt (Snapshot 99: kein
  // MAX, kein Auffuellen auf irgendeinen Wert, fuer niemanden).
  // 141/9562: wallets nach Ready-Cache gedroppt = Wallet/Profil
  // dauerhaft 503. Force-Reheal + 1 Retry (Insert war wirkungslos).
  const loadWallet141 = async () => {
    await insertRowWithDefaults(env, 'wallets', ['user_id'], [user.id]); // 101 Zusatz
    return first(env, 'SELECT * FROM wallets WHERE user_id=?1', user.id);
  };
  let wallet;
  try {
    try { wallet = await loadWallet141(); }
    catch (e0) {
      if (!/no such (table|column)|has no column/i.test(String(e0?.message || ''))) throw e0;
      await ensureWalletTables(env, true); wallet = await loadWallet141();
    }
  } catch (e) {
    // Kaputter Int64-Riesenstand: ehrlich unavailable statt 500,
    // der Stand wird dabei nie gesenkt/veraendert.
    if (/too large to be represented/i.test(String(e && e.message || '')))
      throw new Error('wallet_unavailable');
    throw e;
  }
  // Snapshot 88 (KI7, 4266): fehlende/kaputte Wallet nie als
  // 0-Guthaben melden, nie walletView(null)-500. Kaputt (NULL/
  // Text ohne Zahl/negativ/unsicher gross) ehrlich unavailable
  // statt still auf 0 oder einen Mindestwert zu "heilen".
  // 100/5465: Text-Stand nur echtes Zahlenformat - '0x10' meldete
  // Number() als 16 spendable, SQLite rechnete damit aber 0 und
  // der Tausch scheiterte ehrlich-unehrlich mit insufficient.
  const numOk = (v) => (typeof v === 'number' && Number.isFinite(v))
    || (typeof v === 'string'
      && /^[+-]?(\d+(\.\d*)?|\.\d+)([eE][+-]?\d+)?$/.test(v.trim()));
  if (!wallet || !numOk(wallet.coins) || !numOk(wallet.diamonds))
    throw new Error('wallet_unavailable');
  wallet.coins = Number(wallet.coins); wallet.diamonds = Number(wallet.diamonds);
  // 134/8863: Bruch-Coins (1.5) nie als spendable melden -
  // Migration rundet auf ganze Coins (Stand sinkt nie),
  // bis dahin ehrlich unavailable statt Rest unbrauchbar.
  if (wallet.coins < 0 || wallet.diamonds < 0
      || !Number.isInteger(wallet.coins)
      || wallet.coins > Number.MAX_SAFE_INTEGER
      || wallet.diamonds > Number.MAX_SAFE_INTEGER)
    throw new Error('wallet_unavailable');
  return wallet;
}
const idemKeyOk = (k) => typeof k === 'string' && /^[A-Za-z0-9_-]{8,100}$/.test(k);
// Atomic balance change in ONE D1 batch (transaction): the
// ledger row is the claim - inserted only if each post-delta
// currency stays >= 0 (bis auf 0 erlaubt, nie negativ, KEIN
// Floor/Mindeststand fuer niemanden, Snapshot 99) and the
// idempotency key is new; the wallet update runs only if that
// claim row exists. Retry same key+amount = duplicate, same
// key+different amount/kind = conflict, insufficient = null.
// No partial state.
async function applyWalletDelta(env, user, coinsDelta, diamondsDelta, kind, idempotencyKey, meta = {}) {
  // 100/5464: Bruchteile echt (Diamanten sind REAL, Geschenk-
  // Anteile) - all_in muss auch 10.5 bis exakt 0 abbuchen.
  // Endlich + Safe-Bereich bleibt Pflicht, nie negativ unten.
  if (!Number.isFinite(coinsDelta) || !Number.isFinite(diamondsDelta)
      || Math.abs(coinsDelta) > Number.MAX_SAFE_INTEGER
      || Math.abs(diamondsDelta) > Number.MAX_SAFE_INTEGER
      || (!coinsDelta && !diamondsDelta)) return null;
  // 139/9367: Coins sind ganzzahlig (DB-Guard 134), Diamanten
  // duerfen Bruch sein. Bruch-Coins warfen wallet_tx_invalid134
  // als ehrlich-falsches 503 - jetzt ehrlich invalid (400 oben).
  if (!Number.isSafeInteger(coinsDelta)) return { invalid_coins: true };
  const key = idempotencyKey || `sys-${randomToken(16)}`;
  await ensureWalletTables(env);
  // 141/9562: Ledger nach Ready gedroppt heilen statt 503 fuer immer.
  let existing;
  try { existing = await first(env,
    'SELECT * FROM wallet_transactions WHERE user_id=?1 AND idempotency_key=?2', user.id, key); }
  catch (e0) {
    if (!/no such (table|column)|has no column/i.test(String(e0?.message || ''))) throw e0;
    await ensureWalletTables(env, true);
    existing = await first(env,
      'SELECT * FROM wallet_transactions WHERE user_id=?1 AND idempotency_key=?2', user.id, key);
  }
  if (existing) {
    // 93/4763: gleicher Key, gleicher Betrag, aber anderer Akteur
    // (Admin-Adjust meta.by) ist kein Duplicate des eigenen Vorgangs.
    let existingBy = null;
    try { existingBy = JSON.parse(existing.meta || '{}').by || null; } catch { /* Alt-Meta */ }
    const same = existing.kind === kind
      && Number(existing.coins_delta) === coinsDelta
      && Number(existing.diamonds_delta) === diamondsDelta
      && (!meta.by || !existingBy || existingBy === meta.by);
    return same
      ? { duplicate: true, tx: existing, wallet: await getWallet(env, user) }
      : { conflict: true, tx: existing, wallet: await getWallet(env, user) };
  }
  const before = await getWallet(env, user); // row exists, stand unveraendert
  // 122/7664: Float-No-op (winziges Delta an Riesenstand) war
  // Fake-Erfolg mit Ledger-Zeile, Stand bewegte sich nie.
  // Nur wenn JEDES Delta wirkungslos ist (all_in-Quelle leert
  // echt auf 0 und bleibt erlaubt, nie negativ).
  if ((coinsDelta === 0 || before.coins + coinsDelta === before.coins)
      && (diamondsDelta === 0 || before.diamonds + diamondsDelta === before.diamonds))
    return { too_small: true, wallet: before };
  // 93/4763: Ueberlauf ehrlich VOR der Buchung ablehnen - sonst
  // buchte die DB und getWallet() meldete danach unavailable.
  if (before.coins + coinsDelta > Number.MAX_SAFE_INTEGER
      || before.diamonds + diamondsDelta > Number.MAX_SAFE_INTEGER)
    return { overflow: true, wallet: before };
  // 101 Zusatz: Alt-Ledger mit NOT-NULL-Zusatzspalten fuellen,
  // sonst scheiterte jeder Tausch mit 'Gerade nicht moeglich'.
  const txExtra = await extraNotNullCols(env, 'wallet_transactions',
    ['id', 'user_id', 'kind', 'coins_delta', 'diamonds_delta',
     'coins_after', 'diamonds_after', 'idempotency_key', 'meta', 'created_at']);
  const claim150 = randomToken(16); // 150: nur eigener Claim darf buchen
  const walletStmts = [
    env.DB.prepare(
      `INSERT INTO wallet_transactions(user_id, kind, coins_delta, diamonds_delta, coins_after, diamonds_after, idempotency_key, meta${txExtra.map((c) => ',' + c.name).join('')})
       SELECT ?1,?2,?3,?4,w.coins+?3,w.diamonds+?4,?5,?6${txExtra.map((_, i) => ',?' + (i + 8)).join('')} FROM wallets w
       WHERE w.user_id=?1 AND w.coins+?3>=0 AND w.diamonds+?4>=0
         AND w.coins+?3<=?7 AND w.diamonds+?4<=?7
         AND NOT EXISTS(SELECT 1 FROM wallet_transactions t WHERE t.user_id=?1 AND t.idempotency_key=?5)`)
      .bind(user.id, kind, coinsDelta, diamondsDelta, key, JSON.stringify({ ...meta, _claim150: claim150 }), Number.MAX_SAFE_INTEGER,
        ...txExtra.map((c) => c.value)),
    env.DB.prepare(
      `UPDATE wallets SET coins=coins+?1, diamonds=diamonds+?2, updated_at=?3
       WHERE user_id=?4 AND coins+?1>=0 AND diamonds+?2>=0
         AND coins+?1<=?5 AND diamonds+?2<=?5
         AND EXISTS(SELECT 1 FROM wallet_transactions t WHERE t.user_id=?4 AND t.idempotency_key=?6 AND t.meta LIKE ?7)`)
      .bind(coinsDelta, diamondsDelta, nowIso(), user.id, Number.MAX_SAFE_INTEGER, key, '%"_claim150":"' + claim150 + '"%'),
  ];
  // 107/6165: ohne DB.batch (lokaler Shim) sequenziell mit
  // denselben >=0-Guards (bis 0, nie negativ) statt 500;
  // Claim-ohne-Buchung raeumt die Pruefung unten weg.
  let results;
  try {
    if (typeof env.DB.batch === 'function') results = await env.DB.batch(walletStmts);
    else {
      // 122/7664: ohne Batch Claim ZUERST allein - lief die
      // Buchung auch bei verlorenem Idempotenz-Race (Claim
      // changes=0, UPDATE sah den fremden Claim per EXISTS),
      // wurde derselbe Vorgang doppelt gebucht.
      const claim122 = await walletStmts[0].run();
      results = [claim122, claim122.meta?.changes
        ? await walletStmts[1].run() : { meta: { changes: 0 } }];
    }
  } catch (e) {
    // 117/7167: Ohne Batch ist Claim+Buchung nicht atomar.
    // Wirft die Buchung nach dem Claim, Claim entfernen,
    // sonst meldet der Retry duplicate ohne je gebucht zu
    // haben (Guthaben unveraendert, ehrlich 503 oben).
    if (typeof env.DB.batch !== 'function') {
      try { await run(env, 'DELETE FROM wallet_transactions WHERE user_id=?1 AND idempotency_key=?2', user.id, key); } catch { /* egal */ }
    }
    throw e;
  }
  if (results[0].meta?.changes && !results[1].meta?.changes) {
    // Snapshot 52 (KI7): Ledger-Claim ohne Wallet-Buchung darf nicht
    // stehen bleiben - ein Retry saehe sonst 'duplicate', ohne dass
    // je gebucht wurde. Claim loeschen, ehrlich als Fehlschlag melden.
    try { await run(env, 'DELETE FROM wallet_transactions WHERE user_id=?1 AND idempotency_key=?2', user.id, key); } catch { /* egal */ }
    return null;
  }
  if (!results[0].meta?.changes) {
    // Lost an idempotency race, or insufficient: tell them apart.
    const raced = await first(env,
      'SELECT * FROM wallet_transactions WHERE user_id=?1 AND idempotency_key=?2', user.id, key);
    if (raced) {
      let racedBy = null;
      try { racedBy = JSON.parse(raced.meta || '{}').by || null; } catch { /* Alt-Meta */ }
      const same = raced.kind === kind && Number(raced.coins_delta) === coinsDelta
        && Number(raced.diamonds_delta) === diamondsDelta
        && (!meta.by || !racedBy || racedBy === meta.by);
      return same
        ? { duplicate: true, tx: raced, wallet: await getWallet(env, user) }
        : { conflict: true, tx: raced, wallet: await getWallet(env, user) };
    }
    return null;
  }
  return { duplicate: false, wallet: await getWallet(env, user) };
}

async function walletExchange(env, req, user, body) {
  // Snapshot 48: Betrag strikt als Zahl ("100"/true/[100] sind kein Betrag).
  // 96/5066: Richtung jede Schreibweise (Coins->Diamonds,
  // coins-diamonds, coin_to_diamond) auf kanonisch abbilden.
  const dirRaw = isStr(body.direction) ? body.direction.trim().toLowerCase()
    .replace(/\s+/g, '').replace(/->/g, '_to_').replace(/-/g, '_') : body.direction;
  const direction = { coins_to_diamonds: 'coins_to_diamonds', coin_to_diamond: 'coins_to_diamonds',
    coins_to_diamond: 'coins_to_diamonds', coin_to_diamonds: 'coins_to_diamonds',
    coins_diamonds: 'coins_to_diamonds', diamonds_to_coins: 'diamonds_to_coins',
    diamond_to_coin: 'diamonds_to_coins', diamonds_to_coin: 'diamonds_to_coins',
    diamond_to_coins: 'diamonds_to_coins', diamonds_coins: 'diamonds_to_coins' }[dirRaw] || dirRaw;
  if (!['coins_to_diamonds', 'diamonds_to_coins'].includes(direction)) return fail(400, 'invalid_direction', 'Ungültige Richtung.');
  // Alles-Tausch ist echt - all_in / use_all_balance /
  // all_balance:true tauscht den vollen Serverstand der
  // Quellwaehrung (Snapshot 99: es gibt keinen geschuetzten
  // Teil mehr), amount darf fehlen. Euro ehrlich abgelehnt.
  const allFlags = ['all_in', 'use_all_balance', 'all_balance']
    .filter((f) => body[f] !== undefined);
  if (allFlags.some((f) => typeof body[f] !== 'boolean')
      || (allFlags.some((f) => body[f] === true) && allFlags.some((f) => body[f] === false)))
    return fail(400, 'exchange_amount_invalid', 'Bitte eindeutig angeben, ob alles getauscht werden soll. Es wurde nichts getauscht.');
  const allIn = allFlags.some((f) => body[f] === true);
  if ((body.amount_eur !== undefined && body.amount_eur !== null)
      || (body.eur_amount !== undefined && body.eur_amount !== null))
    return fail(400, 'exchange_amount_invalid', 'Bitte einen Betrag in Coins oder Diamanten angeben; Euro-Tausch gibt es nicht. Es wurde nichts getauscht.');
  let amount = typeof body.amount === 'number' ? body.amount : NaN;
  const amountGiven = body.amount !== undefined;
  // Snapshot 99: keine 1e12-Kappe mehr - der volle Stand (auch
  // > 1e12) ist tauschbar, nur Safe-Integer/positiv bleibt Pflicht.
  if ((!allIn || amountGiven)
      && (!Number.isFinite(amount) || amount <= 0
        || amount > Number.MAX_SAFE_INTEGER))
    return fail(400, 'invalid_amount', 'Ungültiger Betrag.'); // 100/5464 Bruchteil ok
  // 139/9367: Coins-Quelle ganzzahlig (0,5 Coins war DB-503),
  // Diamanten-Quelle darf Bruch sein (bis exakt 0).
  if (direction === 'coins_to_diamonds' && amountGiven
      && !Number.isSafeInteger(amount))
    return fail(400, 'invalid_amount', 'Coins bitte als ganze Zahl tauschen. Es wurde nichts getauscht.');
  const key = typeof body.idempotency_key === 'string' ? body.idempotency_key.trim() : '';
  if (!idemKeyOk(key)) return fail(400, 'idempotency_key_invalid', 'Tausch konnte nicht sicher gestartet werden. Bitte erneut versuchen.');
  // Snapshot 80 (KI8, 3474/3477): Waehrungs-/Kurs-/Zielbetrag-
  // Synonyme wurden still ignoriert und zum Serverkurs gebucht
  // (currency:'diamonds' tauschte Coins, to_amount war erfunden).
  const srcCur = direction === 'coins_to_diamonds' ? 'coins' : 'diamonds';
  const dstCur = direction === 'coins_to_diamonds' ? 'diamonds' : 'coins';
  if ((body.currency !== undefined && body.currency !== srcCur)
      || (body.from_currency !== undefined && body.from_currency !== srcCur)
      || (body.to_currency !== undefined && body.to_currency !== dstCur))
    return fail(400, 'exchange_currency_invalid', 'Währung passt nicht zur Tauschrichtung. Es wurde nichts getauscht.');
  if (body.rate !== undefined || body.exchange_rate !== undefined)
    return fail(400, 'exchange_rate_invalid', 'Der Kurs wird vom Server festgelegt. Es wurde nichts getauscht.');
  // Snapshot 82 (KI8, 3674/3677): from/to widersprachen der
  // direction und wurden still ignoriert (from:'diamonds' tauschte
  // trotzdem Coins), fee/discount ebenso (voller Spread gebucht).
  if ((body.from !== undefined && body.from !== srcCur)
      || (body.to !== undefined && body.to !== dstCur)
      || ['fee', 'fee_percent', 'discount', 'discount_percent', 'spread'].some(
        (f) => body[f] !== undefined && body[f] !== null))
    return fail(400, 'exchange_currency_invalid', 'Währung passt nicht zur Tauschrichtung; Gebühr/Rabatt gibt es nicht. Es wurde nichts getauscht.');
  // Snapshot 81 (KI8, 3574/3577): Empfaenger-Felder wurden still
  // ignoriert und ins EIGENE Wallet getauscht (recipient_id=B
  // meldete ok, B bekam nichts). Tausch geht nur ins eigene Wallet.
  for (const f of ['recipient_id', 'recipient_user_id', 'gift_to_user_id', 'to_user_id', 'user_id']) {
    if (body[f] !== undefined && body[f] !== user.id)
      return fail(400, 'exchange_recipient_invalid', 'Tauschen geht nur ins eigene Wallet. Es wurde nichts getauscht.');
  }
  // Snapshot 85 (KI8, 3974/3977): scheduled_at/recurring wurden
  // still ignoriert und sofort einmalig getauscht.
  if ((body.scheduled_at !== undefined && body.scheduled_at !== null)
      || body.recurring === true || body.repeat === true
      || (body.interval !== undefined && body.interval !== null))
    return fail(400, 'exchange_schedule_unsupported', 'Tauschen wirkt sofort und einmalig; Planen oder Wiederholen gibt es nicht. Es wurde nichts getauscht.');
  // 92/4668: jede weitere Angabe (bonus/premium/gift/...) ehrlich
  // ablehnen statt still zum Serverkurs zu tauschen.
  if (Object.keys(body).some((k) => !['direction', 'amount',
    'idempotency_key', 'currency', 'from_currency', 'to_currency',
    'from', 'to', 'to_amount', 'expected_amount', 'expected_coins',
    'expected_diamonds', 'receive_amount', 'recipient_id',
    'recipient_user_id', 'gift_to_user_id', 'to_user_id', 'user_id',
    'all_in', 'use_all_balance', 'all_balance'].includes(k)))
    return fail(400, 'exchange_field_unsupported', 'Diese Angabe gibt es beim Tauschen nicht. Es wurde nichts getauscht.');
  // Haupt-Admin tauscht fair ohne Spread per BigInt, aber
  // 148/10261 nie aufgerundet: Aufrunden war per Split Mint
  // (2 Coins -> 3 Diamanten -> 3x 1 Diamant -> 3 Coins).
  // Abrunden verliert <1 Zieleinheit, erzeugt nie Guthaben;
  // Mindest-1-Coin nur fuer den vollen Rest (unten).
  const main = isMainAdmin(user);
  // 100/5465: Kurs exakt rational per BigInt fuer ALLE (Float
  // rundete bei Riesenbetraegen falsch und konnte Zielbetrag
  // erfinden). Coins->Diamanten 149/100, rueckwaerts 100/149,
  // Nicht-Haupt-Admin je 10% Spread (x9/10) abgerundet.
  const convert = (amt) => {
    if (Number.isSafeInteger(amt)) {
      const a = BigInt(amt);
      return direction === 'coins_to_diamonds'
        ? Number(main ? (a * 149n) / 100n : (a * 1341n) / 1000n)
        : Number(main ? (a * 100n) / 149n : (a * 90n) / 149n);
    }
    return direction === 'coins_to_diamonds'
      ? Math.floor(amt * (main ? 149 / 100 : 1341 / 1000))
      : Math.floor(amt * (main ? 100 / 149 : 90 / 149));
  };
  const expectedFail = (gotAmount) => {
    for (const f of ['to_amount', 'expected_amount', 'expected_coins', 'expected_diamonds', 'receive_amount']) {
      if (body[f] !== undefined && body[f] !== gotAmount)
        return fail(400, 'exchange_amount_invalid', 'Erwarteter Zielbetrag stimmt nicht mit dem Serverkurs überein. Es wurde nichts getauscht.');
    }
    return null;
  };
  if (allIn) {
    // Idempotenz vor der Stand-Aufloesung: ein Retry desselben
    // Alles-Tauschs findet die Quellwaehrung schon leer vor und
    // muss das Original als duplicate melden, nicht "zu wenig".
    await ensureWalletTables(env);
    // 141/9562: Drop-nach-Ready Force-Reheal (s. applyWalletDelta).
    let existing;
    try { existing = await first(env,
      'SELECT * FROM wallet_transactions WHERE user_id=?1 AND idempotency_key=?2', user.id, key); }
    catch (e0) {
      if (!/no such (table|column)|has no column/i.test(String(e0?.message || ''))) throw e0;
      await ensureWalletTables(env, true);
      existing = await first(env,
        'SELECT * FROM wallet_transactions WHERE user_id=?1 AND idempotency_key=?2', user.id, key);
    }
    if (existing) {
      let existingDirection = null;
      try { existingDirection = JSON.parse(existing.meta || '{}').direction || null; } catch { /* Alt-Meta */ }
      const exAmount = direction === 'coins_to_diamonds'
        ? -Number(existing.coins_delta) : -Number(existing.diamonds_delta);
      const exGot = direction === 'coins_to_diamonds'
        ? Number(existing.diamonds_delta) : Number(existing.coins_delta);
      if (existing.kind !== 'exchange'
          || (existingDirection && existingDirection !== direction)
          || !(exAmount > 0) || !(exGot > 0)
          || (amountGiven && amount !== exAmount))
        return fail(409, 'idempotency_conflict', 'Dieser Tausch wurde bereits anders gestartet.');
      const expFail = expectedFail(exGot);
      if (expFail) return expFail;
      // 100/5465: Duplicate-Retry ist kein neuer Tausch und darf
      // nie am Rate-Limit scheitern (Idempotenz ehrlich).
      return json(200, { ok: true, duplicate: true, direction, amount: exAmount, all_in: true,
        coins_delta: Number(existing.coins_delta), diamonds_delta: Number(existing.diamonds_delta),
        wallet: walletView(await getWallet(env, user), user) });
    }
    // Voller Serverstand der Quellwaehrung, exakt wie er ist
    // (kein Heilen/Auffuellen, keine Kappe - Snapshot 99).
    const wallet = await getWallet(env, user);
    const balance = srcCur === 'coins' ? wallet.coins : wallet.diamonds;
    const fullAmount = balance; // 100/5464: exakt bis 0, auch 10.5
    if (amountGiven && amount !== fullAmount)
      return fail(400, 'exchange_amount_invalid', 'Der Betrag passt nicht zum vollen Guthaben. Es wurde nichts getauscht.');
    amount = fullAmount;
    if (!Number.isFinite(amount) || amount > Number.MAX_SAFE_INTEGER)
      return fail(400, 'invalid_amount', 'Ungültiger Betrag.');
    if (amount <= 0)
      return fail(402, 'insufficient_balance', 'Nicht genug Guthaben. Es wurde nichts getauscht.',
        { reason: 'insufficient_balance', retryable: false, balance_unchanged: true }); // 112/6663
  }
  let gotAmount = convert(amount);
  // 101/5564: Kleinstbetrag (1 Diamant / 0,5 Coins) rundete auf
  // 0 und war gar nicht tauschbar - Quelle wurde nie 0. Dann
  // exakt bruchteilig gutschreiben (Diamanten/Coins REAL),
  // alles tauschen bis 0 geht immer, nie negativ.
  if (gotAmount <= 0) {
    // 147/10151: Mindest-1-Coin fuer Kleinst-Diamanten war
    // splittbar (0,01 D -> 1 C, beliebig oft = Guthaben
    // erzeugen). Nur der volle Rest (all_in bzw. Betrag =
    // ganzer Stand) darf so auf exakt 0 gehen; Teilbetraege
    // unter 1 Coin ehrlich ablehnen, nichts abbuchen.
    if (direction === 'diamonds_to_coins' && !allIn) {
      const w147 = await getWallet(env, user);
      if (amount !== w147.diamonds)
        return fail(400, 'amount_too_small',
          'Betrag zu klein fuer 1 Coin. Bitte mehr Diamanten tauschen oder mit Max den vollen Rest tauschen (dann exakt 0). Es wurde nichts getauscht.',
          { reason: 'amount_too_small', retryable: false, balance_unchanged: true });
    }
    // 149/10351: Mindest-1-Coin fuer <1 Diamant war ein
    // Geschenk-Kreislauf (1 Coin Geschenk -> 0,75 Diamanten
    // Host -> voller Rest -> 1 Coin -> wieder Geschenk ...,
    // Wallet nie leer, Ranking/Gift-Coins endlos farmbar).
    // Unter 1 Diamant ehrlich zu klein, nichts abbuchen;
    // Rest erst auf >=1 auffuellen, dann Max bis exakt 0.
    if (direction === 'diamonds_to_coins' && amount < 1)
      return fail(400, 'amount_too_small',
        'Rest unter 1 Diamant ist zu klein fuer 1 Coin. Bitte erst auf mindestens 1 Diamant auffuellen (z. B. 1 Coin tauschen), dann mit Max den vollen Rest tauschen (danach exakt 0). Es wurde nichts getauscht.',
        { reason: 'amount_too_small', retryable: false, balance_unchanged: true });
    // 139/9367: Klein-Diamanten (0,5) gaben Bruch-Coins und
    // scheiterten am DB-Guard (503, Quelle nie 0). Coins sind
    // ganzzahlig: mind. 1 Coin, Quelle wird exakt 0. Diamanten-
    // Ziel darf weiter exakt bruchteilig sein.
    gotAmount = direction === 'coins_to_diamonds'
      ? amount * (main ? 149 / 100 : 1341 / 1000)
      : 1;
  }
  if (!Number.isFinite(gotAmount) || gotAmount > Number.MAX_SAFE_INTEGER)
    return fail(400, 'wallet_limit', 'Guthaben-Limit erreicht. Es wurde nichts getauscht, dein Guthaben bleibt unverändert.');
  if (!(gotAmount > 0)) return fail(400, 'amount_too_small', 'Betrag zu klein.');
  let coinsDelta = direction === 'coins_to_diamonds' ? -amount : gotAmount;
  let diamondsDelta = direction === 'coins_to_diamonds' ? gotAmount : -amount;
  const expFail = expectedFail(gotAmount);
  if (expFail) return expFail;
  // 100/5465: Retry desselben Tauschs = duplicate ohne Rate-
  // Limit (vorher 429 statt Idempotenz-Echo nach 30 Versuchen).
  if (!allIn) {
    await ensureWalletTables(env);
    // 141/9562: .catch(null) schluckte den Drop (Duplicate-Check
    // still weg, Tausch dann 503) - Force-Reheal + Retry.
    let existing;
    try { existing = await first(env,
      'SELECT * FROM wallet_transactions WHERE user_id=?1 AND idempotency_key=?2',
      user.id, key); }
    catch (e0) {
      if (!/no such (table|column)|has no column/i.test(String(e0?.message || ''))) throw e0;
      await ensureWalletTables(env, true);
      existing = await first(env,
        'SELECT * FROM wallet_transactions WHERE user_id=?1 AND idempotency_key=?2',
        user.id, key);
    }
    if (existing) {
      let exDir = null;
      try { exDir = JSON.parse(existing.meta || '{}').direction || null; } catch { /* Alt-Meta */ }
      if (existing.kind !== 'exchange' || (exDir && exDir !== direction)
          || Number(existing.coins_delta) !== coinsDelta
          || Number(existing.diamonds_delta) !== diamondsDelta)
        return fail(409, 'idempotency_conflict', 'Dieser Tausch wurde bereits anders gestartet.');
      return json(200, { ok: true, duplicate: true, direction, amount, all_in: false,
        coins_delta: coinsDelta, diamonds_delta: diamondsDelta,
        wallet: walletView(await getWallet(env, user), user) });
    }
  }
  if (!(await rateOk(env, user, `wallet-exchange:${user.id}`, 30, 60))) return fail(429, 'rate_limited', 'Zu viele Tausche in kurzer Zeit. Bitte kurz warten.');
  let result = await applyWalletDelta(env, user, coinsDelta, diamondsDelta, 'exchange', key, { direction });
  /* 153/12138: Alles-Tausch ohne festen Betrag ist atomar bis 0:
     aendert eine parallele Buchung den Stand zwischen Lesen und
     Batch, scheiterte der Tausch ehrlich-aber-falsch mit 402,
     obwohl 'alles' den neuen Vollstand meint. Nur dann (kein
     amount, kein erwarteter Zielbetrag - Bestaetigung gilt fuer
     'alles', nicht fuer eine Zahl) mit demselben Key neu lesen
     und den neuen vollen Stand in einem atomaren Batch tauschen.
     Mit festem Betrag bleibt es beim ehrlichen Nein. */
  for (let retry153 = 0; !result && allIn && !amountGiven && retry153 < 3
      && !['to_amount','expected_amount','expected_coins','expected_diamonds','receive_amount']
        .some((f) => body[f] !== undefined); retry153++) {
    const w153 = await getWallet(env, user);
    const bal153 = srcCur === 'coins' ? w153.coins : w153.diamonds;
    if (!(bal153 > 0) || bal153 === amount) break;
    if (direction === 'diamonds_to_coins' && bal153 < 1)
      return fail(400, 'amount_too_small',
        'Rest unter 1 Diamant ist zu klein fuer 1 Coin. Es wurde nichts getauscht.',
        { reason: 'amount_too_small', retryable: false, balance_unchanged: true });
    amount = bal153;
    gotAmount = convert(amount);
    if (gotAmount <= 0) gotAmount = direction === 'coins_to_diamonds'
      ? amount * (main ? 149 / 100 : 1341 / 1000) : 1;
    if (!(gotAmount > 0) || gotAmount > Number.MAX_SAFE_INTEGER) break;
    coinsDelta = direction === 'coins_to_diamonds' ? -amount : gotAmount;
    diamondsDelta = direction === 'coins_to_diamonds' ? gotAmount : -amount;
    result = await applyWalletDelta(env, user, coinsDelta, diamondsDelta, 'exchange', key, { direction });
  }
  if (result?.conflict) return fail(409, 'idempotency_conflict', 'Dieser Tausch wurde bereits anders gestartet.');
  if (result?.overflow) return fail(400, 'wallet_limit', 'Guthaben-Limit erreicht. Es wurde nichts getauscht, dein Guthaben bleibt unverändert.');
  if (result?.too_small) return fail(400, 'amount_too_small', 'Betrag zu klein für diesen Guthabenstand. Es wurde nichts getauscht.'); // 122/7664
  if (result?.invalid_coins) return fail(400, 'invalid_amount', 'Coins bitte als ganze Zahl tauschen. Es wurde nichts getauscht.'); // 139/9367 Alt-Bruchstand
  // Kein Floor blockiert den Tausch (Snapshot 99) - Fehlschlag
  // heisst nur: echter Stand reicht nicht (z. B. paralleler
  // Tausch war schneller), nie negativ.
  if (!result) return fail(402, 'insufficient_balance', 'Nicht genug Guthaben. Es wurde nichts getauscht.',
    { reason: 'insufficient_balance', retryable: false, balance_unchanged: true }); // 112/6663 Ueberziehung ehrlich, nie negativ
  return json(200, { ok: true, duplicate: result.duplicate, direction, amount, all_in: allIn, coins_delta: coinsDelta, diamonds_delta: diamondsDelta, wallet: walletView(result.wallet, user) }); // Snapshot 72: volles Echo
}

// ---------- reports / moderation / admin ----------
async function createReport(env, req, user, body) {
  if (hasForeignField(body, ['reason', 'details', 'target_username',
    'target_type', 'target_id', 'context', 'block_target', 'block',
    'anonymous', 'urgent', 'escalate', 'priority']))
    return fail(400, 'report_field_unsupported', 'Diese Angabe gibt es bei einer Meldung nicht. Es wurde keine Meldung gesendet.');
  // Snapshot 82 (KI8, 3674/3677): block_target/anonymous wie im
  // Legacy-Report ehrlich ablehnen statt still zu ignorieren.
  if (body.block_target === true || body.block === true || body.anonymous === true)
    return fail(400, 'report_unsupported', 'Eine Meldung blockiert niemanden und ist nicht anonym gegenüber dem Team. Bitte getrennt blockieren. Es wurde keine Meldung gesendet.');
  // Snapshot 85 (KI8, 3974/3977): urgent/priority/escalate wurden
  // still ignoriert - die Meldung lag normal in der Liste.
  if (body.urgent === true || body.escalate === true
      || (body.priority !== undefined && body.priority !== null && body.priority !== 'normal'))
    return fail(400, 'report_priority_unsupported', 'Meldungen werden in Reihenfolge geprüft; Dringend/Eskalation gibt es hier nicht. Es wurde keine Meldung gesendet.');
  // Snapshot 48: strikt statt Coercion/Kappen ({} wurde "[object Object]"
  // als Meldungsgrund, target_type war freier Text in der Admin-Liste).
  if (!isStr(body.reason) || (body.details != null && !isStr(body.details))
      || (body.target_username != null && !isStr(body.target_username))) {
    return fail(400, 'invalid_report', 'Bitte Meldung als Text eingeben.');
  }
  const reason = body.reason.replace(/[\u0000-\u001f\u007f-\u009f\u200b-\u200f\u202a-\u202e\u2060-\u2064\ufeff]/g, '').trim();
  if (!reason) return fail(400, 'reason_required', 'Bitte Grund angeben.');
  if ([...reason].length > 60) return fail(400, 'reason_too_long', 'Grund: bitte höchstens 60 Zeichen.');
  const details = (body.details || '').replace(/[\u0000-\u0008\u000b-\u001f\u007f-\u009f\u200b-\u200f\u202a-\u202e\u2060-\u2064\ufeff]/g, '').trim();
  if ([...details].length > 1000) return fail(400, 'details_too_long', 'Details: bitte höchstens 1000 Zeichen.');
  const targetType = body.target_type == null ? 'user' : body.target_type;
  // Snapshot 68 (KI8, 2279): freier target_type + Bidi in Grund/Details.
  if (!['user', 'video', 'comment', 'live', 'profile', 'chat'].includes(targetType)) return fail(400, 'invalid_target_type', 'Ungültiges Meldeziel.');
  if (body.target_id != null && !isStr(body.target_id) && !Number.isSafeInteger(body.target_id)) {
    return fail(400, 'invalid_target', 'Ungültiges Meldeziel.');
  }
  const context = body.context == null ? 'profile' : body.context;
  if (!['dating', 'chat', 'profile'].includes(context)) return fail(400, 'invalid_context', 'Ungültiger Melde-Kontext.');
  if (!body.target_username) return fail(400, 'target_required', 'Bitte gemeldeten Nutzer angeben.');
  if (!(await limitBy(env, req, 'report', String(user.id), 20, 3600))) return fail(429, 'rate_limited', 'Zu viele Meldungen.', { retry_after_seconds: retryAfterWindow153(3600) }); // 155/13372
  let targetId = null;
  if (body.target_username) {
    const t = await first(env, `SELECT id FROM users WHERE ${USERNAME_KEY_SQL('username')}=?1`, usernameKey(body.target_username)); // 93+97/5161
    if (!t || t.id === user.id) return json(202, { ok: true }); // generic, no leak
    targetId = t.id;
  }
  // 142/9661: reports nach Ready gedroppt = jede Meldung
  // dauerhaft 503 (kein Heal im Handler). Force-Reheal+Retry.
  const insertReport142 = () => run(env,
    `INSERT INTO reports(reporter_id, reported_id, context, target_user_id, target_type, target_id, reason, details)
     VALUES(?1,?2,?3,?2,?4,?5,?6,?7)`,
    user.id, targetId, context, targetType,
    body.target_id != null ? String(body.target_id).replace(/[^A-Za-z0-9_-]/g, '').slice(0, 100) || null : null,
    reason, details);
  try { await insertReport142(); } catch (e) {
    if (String(e?.message || '').includes('UNIQUE')) { /* duplicate open report: silently ok */ }
    else if (/no such (table|column)|has no column/i.test(String(e?.message || ''))) {
      await ensureAuthTables(env, true);
      try { await insertReport142(); } catch (e2) {
        if (!String(e2?.message || '').includes('UNIQUE')) throw e2;
      }
    } else throw e;
  }
  return json(202, { ok: true, message: 'Meldung erhalten.' });
}

async function audit(env, actor, action, targetId, details = {}) {
  // 93/100x: Audit-Tabelle heilen, damit audit_logged echt true wird.
  await run(env, "CREATE TABLE IF NOT EXISTS admin_audit(id INTEGER PRIMARY KEY AUTOINCREMENT,actor_id INTEGER NOT NULL,action TEXT NOT NULL,target_user_id INTEGER,details TEXT,created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP)");
  await run(env, 'INSERT INTO admin_audit(actor_id, action, target_user_id, details) VALUES(?1,?2,?3,?4)',
    actor.id, action, targetId ?? null, JSON.stringify(details));
}
// 93/4764: Audit laeuft NACH dem Commit (Ban/Rang/Buchung/Resolve).
// Fehlende/kaputte Audit-Tabelle darf daraus keinen 500 machen
// (falscher DB-Fehler nach Erfolg, Retry saehe already_banned /
// duplicate). Ehrlich als audit_logged:false im Echo melden.
async function auditSafe(env, actor, action, targetId, details = {}) {
  try { await audit(env, actor, action, targetId, details); return true; }
  catch { return false; }
}
// 122/7667: Duplicate-Echo meldete audit_logged:true pauschal,
// auch wenn das Original-Audit fehlschlug. Echt nachsehen.
async function walletAdjustAuditLogged122(env, actor, targetId, coinsDelta, diamondsDelta) {
  try {
    const row = await first(env,
      `SELECT id FROM admin_audit WHERE actor_id=?1 AND action='wallet_adjust'
       AND target_user_id=?2 AND details=?3 LIMIT 1`,
      actor.id, targetId, JSON.stringify({ coinsDelta, diamondsDelta }));
    return !!row;
  } catch { return false; }
}
// ---------- Snapshot146 KI7 Zusatz ----------
// Invite/Referral, DSGVO/Privacy/Dezent, Profil-Tipps, Creator
// (ehrlich nicht aktiv), Coin-Refund, Feature-Flags/AB, Admin-KPI/
// Live/Retention/Fehler-Monitoring. Nur echte DB-Zahlen, kein
// Echtgeld, keine Fake-Erfolge.
const REFERRAL_REWARD_COINS146 = 100;
const FLAG_DEFAULTS146 = {
  referral_reward: { enabled: true, rollout_percent: 100,
    description: 'Invite-Belohnung nach bestaetigter Registrierung' },
  profile_tips: { enabled: true, rollout_percent: 100,
    description: 'Profil-Optimierungs-Tipps aus echten Feldern' },
  discreet_mode: { enabled: true, rollout_percent: 100,
    description: 'Dezent-Modus (Profil privat, Stadt/Distanz aus)' },
};
const RETENTION146 = [
  { data: 'Abgelaufene Sitzungen', days: 7,
    rule: 'Faellig 7 Tage nach Ablauf; geloescht wird beim Admin-Loeschfristen-Lauf in der App (nicht automatisch).' },
  { data: 'E-Mail-Links (bestaetigen/zuruecksetzen)', days: 30,
    rule: 'Faellig 30 Tage nach Verbrauch/Ablauf; geloescht wird beim Admin-Loeschfristen-Lauf (nicht automatisch).' },
  { data: 'Rate-Limit-Zaehler', days: 7,
    rule: 'Faellig nach 7 Tagen; geloescht wird beim Admin-Loeschfristen-Lauf (nicht automatisch).' },
  { data: 'Live-Signaling (WebRTC)', days: 7,
    rule: 'Faellig nach 7 Tagen; geloescht wird beim Admin-Loeschfristen-Lauf, alte Signale raeumt die App zusaetzlich laufend weg.' },
  { data: 'Offene Invite-Zuordnung ohne Bestaetigung', days: 180,
    rule: 'Faellig nach 180 Tagen; geloescht wird beim Admin-Loeschfristen-Lauf (nicht automatisch).' },
  { data: 'Konto-Daten', days: null,
    rule: 'Bleiben, bis du das Konto loeschst (Passwort + LÖSCHEN). Dann werden Konto, Sitzungen und eigene Inhalte geloescht.' },
  { data: 'Fehlerdatei auf dem Geraet', days: null,
    rule: 'Nur lokal auf deinem Geraet, max. 100 Eintraege, jederzeit in der App loeschbar. Gesendet wird nur per Knopf an den Support.' },
];
async function ensureZusatz146(env) {
  const ddl = [
    `CREATE TABLE IF NOT EXISTS invite_codes146(
       user_id INTEGER PRIMARY KEY, code TEXT NOT NULL UNIQUE,
       created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP)`,
    `CREATE TABLE IF NOT EXISTS referrals146(
       invitee_id INTEGER PRIMARY KEY, inviter_id INTEGER NOT NULL,
       code TEXT NOT NULL, status TEXT NOT NULL DEFAULT 'pending'
         CHECK(status IN ('pending','rewarded')),
       reward_coins INTEGER NOT NULL DEFAULT 0,
       created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP,
       rewarded_at TEXT)`,
    `CREATE INDEX IF NOT EXISTS idx_referrals146_inviter
       ON referrals146(inviter_id,status)`,
    `CREATE TABLE IF NOT EXISTS user_privacy146(
       user_id INTEGER PRIMARY KEY,
       discreet_mode INTEGER NOT NULL DEFAULT 0 CHECK(discreet_mode IN (0,1)),
       prev_visibility TEXT,
       updated_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP)`,
    `CREATE TABLE IF NOT EXISTS feature_flags146(
       key TEXT PRIMARY KEY, enabled INTEGER NOT NULL DEFAULT 1
         CHECK(enabled IN (0,1)),
       rollout_percent INTEGER NOT NULL DEFAULT 100
         CHECK(rollout_percent BETWEEN 0 AND 100),
       description TEXT NOT NULL DEFAULT '',
       updated_by INTEGER,
       updated_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP)`,
    `CREATE TABLE IF NOT EXISTS coin_refunds146(
       purchase_id INTEGER PRIMARY KEY, user_id INTEGER NOT NULL,
       coins INTEGER NOT NULL CHECK(coins>0),
       status TEXT NOT NULL DEFAULT 'pending'
         CHECK(status IN ('pending','completed')),
       created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP,
       completed_at TEXT)`,
    // 148/10262: Refund-Revoke-Marker (atomar mit Entzug +
    // Ledger + Wallet in einer Batch, cap_at = neues Ablauf-
    // Ende nach Abzug der gekauften Dauer, s. coinRefund146).
    `CREATE TABLE IF NOT EXISTS coin_refund_revokes148(
       purchase_id INTEGER PRIMARY KEY, user_id INTEGER NOT NULL,
       token TEXT NOT NULL, cap_at TEXT,
       created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP)`,
    `CREATE TABLE IF NOT EXISTS profile_thumbs146(
       user_id INTEGER NOT NULL, kind TEXT NOT NULL
         CHECK(kind IN ('avatar','banner')),
       mime TEXT NOT NULL, data_base64 TEXT NOT NULL,
       byte_size INTEGER NOT NULL, width INTEGER NOT NULL,
       height INTEGER NOT NULL, etag TEXT NOT NULL,
       main_etag TEXT, /*155/12991*/
       updated_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP,
       PRIMARY KEY(user_id,kind))`,
  ];
  for (const sql of ddl) await run(env, sql);
}
async function flagRow146(env, key) {
  await ensureZusatz146(env);
  const row = await first(env, // 150 fail-closed: DB-Fehler = Fehler, nie Default AN
    'SELECT * FROM feature_flags146 WHERE key=?1', key);
  const def = FLAG_DEFAULTS146[key];
  if (row) return { key, enabled: strictFlag(row.enabled),
    rollout_percent: Math.max(0, Math.min(100,
      Number(row.rollout_percent) || 0)),
    description: String(row.description || def?.description || ''),
    source: 'db', updated_at: row.updated_at || null };
  if (def) return { key, ...def, source: 'default', updated_at: null };
  return null;
}
async function flagForUser146(env, userId, key) {
  const flag = await flagRow146(env, key);
  if (!flag) return null;
  const bucket = parseInt((await sha256hex(`${key}:${userId}`)).slice(0, 8), 16) % 100;
  const active = flag.enabled && bucket < flag.rollout_percent;
  return { ...flag, bucket, variant: active ? 'B' : 'A', active };
}
async function ownFeatureFlags146(env, user) {
  await ensureZusatz146(env);
  // 147: Nur wirklich eingebaute Flags zeigen. Unbekannte
  // DB-Keys (Altbestand/Admin-Tippfehler) waren als aktive
  // Variante B sichtbar, obwohl nichts dahinter steckt.
  const keys = Object.keys(FLAG_DEFAULTS146).sort();
  const flags = [];
  for (const key of keys) {
    const f = await flagForUser146(env, user.id, key);
    // Admin-Beschreibung ist interne Notiz, nie an Nutzer.
    if (f) flags.push({ ...f,
      description: FLAG_DEFAULTS146[key].description });
  }
  return json(200, { ok: true, flags,
    note: 'Variante B = aktiv im Rollout, A = Kontrolle/aus. Zuordnung ist stabil pro Konto.' });
}
async function referralCodeFor146(env, user) {
  await ensureZusatz146(env);
  const existing = await first(env,
    'SELECT code FROM invite_codes146 WHERE user_id=?1', user.id);
  if (existing?.code && /^[A-Z0-9-]{4,32}$/.test(existing.code))
    return existing.code;
  /*153/12285: Junk-Code (Altbestand) ist bei Registrierung
    ungueltig - ehrlich durch neuen echten Code ersetzen
    statt unbrauchbaren Code zu teilen. Update nur, wenn
    die Zeile noch den Junk-Wert traegt (Race-sicher).*/
  for (let i = 0; i < 8; i++) {
    const code = ('FLV-' + randomToken(9).replace(/[^A-Za-z0-9]/g, '')
      .toUpperCase().slice(0, 8)).slice(0, 12);
    if (code.length < 8) continue;
    const ins = existing?.code
      ? await run(env,
        'UPDATE invite_codes146 SET code=?2 WHERE user_id=?1 AND code=?3',
        user.id, code, existing.code).catch(() => null)
      : await run(env,
        'INSERT OR IGNORE INTO invite_codes146(user_id,code) VALUES(?1,?2)',
        user.id, code).catch(() => null);
    if (ins?.meta?.changes) return code;
    const again = await first(env,
      'SELECT code FROM invite_codes146 WHERE user_id=?1', user.id)
      .catch(() => null);
    if (again?.code && /^[A-Z0-9-]{4,32}$/.test(again.code))
      return again.code;
  }
  throw new Error('referral_code_unavailable');
}
async function referralView146(env, user) {
  if (strictFlag(user.is_test_bot))
    return fail(403, 'test_bot_no_referral',
      'Test-Bots bekommen keine Invite-Belohnung.');
  /*153/12285: Registrierung lehnt Code von unverifizierten/
    gesperrten/deaktivierten Einladern ab - solchen Code gar
    nicht erst als teilbar ausgeben (Fake-Einladung).*/
  if (!verifiedAt(user) || presentTs(user.deactivated_at)
      || ((strictFlag(user.is_banned) || activeSuspensionUntil(user))
        && !isMainAdmin(user)))
    return fail(403, 'referral_not_available',
      'Einladen geht erst mit bestätigter E-Mail und aktivem Konto.');
  const code = await referralCodeFor146(env, user);
  await ensureWalletTables(env); // 149/10355 Ledger echt lesbar
  // 149/10355: Wallet-Buchung und Status-Flip sind zwei
  // Schritte (Ledger-Key macht sie idempotent). Stand die
  // Buchung schon, der Flip aber noch nicht, meldete die
  // Ansicht pending/0 Coins, obwohl die Coins echt da
  // waren. Gezaehlt wird deshalb der echte Ledger-Stand:
  // gebucht = rewarded, egal ob der Flip schon steht.
  /*153/12285: Offen nur echte, noch belohnbare Eingeladene
    (existiert, kein Bot, nicht gesperrt/deaktiviert);
    Verdient nie ueber der echten Belohnung pro Konto -
    Junk-reward_coins/Ledger blaest keine Fake-Coins auf.*/
  const counts = await first(env,
    `SELECT
       SUM(CASE WHEN r.status='pending' AND t.id IS NULL
             AND iu.id IS NOT NULL
             AND NOT ((typeof(iu.is_test_bot) IN ('integer','real') AND iu.is_test_bot>0) OR lower(trim(CAST(COALESCE(iu.is_test_bot,'') AS TEXT))) IN ('1','true','yes','ja','on','an','enabled','aktiv','y','active','wahr','t'))
             AND NOT ((typeof(iu.is_banned) IN ('integer','real') AND iu.is_banned>0) OR lower(trim(CAST(COALESCE(iu.is_banned,'') AS TEXT))) IN ('1','true','yes','ja','on','an','enabled','aktiv','y','active','wahr','t'))
             AND (iu.deactivated_at IS NULL OR iu.deactivated_at='')
             THEN 1 ELSE 0 END) AS pending,
       SUM(CASE WHEN r.status='rewarded' OR t.id IS NOT NULL
             THEN 1 ELSE 0 END) AS rewarded,
       COALESCE(SUM(CASE WHEN r.status='rewarded' OR t.id IS NOT NULL
             THEN MIN(MAX(COALESCE(t.coins_delta, r.reward_coins, 0),0),
                      ${REFERRAL_REWARD_COINS146})
             ELSE 0 END),0) AS coins_earned
     FROM referrals146 r
     LEFT JOIN users iu ON iu.id=r.invitee_id
     LEFT JOIN wallet_transactions t
       ON t.user_id=r.inviter_id AND t.kind='referral_reward'
      AND t.idempotency_key='referral146-' || r.invitee_id
     WHERE r.inviter_id=?1`, user.id);
  const flag = await flagForUser146(env, user.id, 'referral_reward');
  return json(200, { ok: true, code,
    invite_link: `https://flivanto.pages.dev/?ref=${encodeURIComponent(code)}`,
    reward_coins: REFERRAL_REWARD_COINS146,
    reward_active: !!flag?.active,
    pending: Number(counts?.pending) || 0,
    rewarded: Number(counts?.rewarded) || 0,
    coins_earned: Number(counts?.coins_earned) || 0,
    reward_only_after_verified_registration: true, // 147/10156
    share_text: 'Komm zu Flivanto: '
      + `https://flivanto.pages.dev/?ref=${encodeURIComponent(code)}`
      + ` (Code ${code})`,
    rule: 'Belohnung gibt es erst, wenn die eingeladene Person sich echt registriert UND ihre E-Mail bestaetigt hat. Pro eingeladenem Konto genau einmal.' });
}
// Nur nach echter Bestaetigung aufrufen. Wallet-Buchung ist per
// Ledger-Key referral146-<invitee> atomar/idempotent (kein Doppel),
// Status-Flip danach; Retry/Duplicate-Verify schliesst offen ab.
async function rewardReferral146(env, inviteeId) {
  await ensureZusatz146(env);
  const ref = await first(env,
    'SELECT * FROM referrals146 WHERE invitee_id=?1', inviteeId)
    .catch(() => null);
  if (!ref || ref.status === 'rewarded') return { rewarded: false };
  const [invitee, inviter] = await Promise.all([
    first(env, 'SELECT * FROM users WHERE id=?1', inviteeId),
    first(env, 'SELECT * FROM users WHERE id=?1', ref.inviter_id),
  ]);
  if (!invitee || !inviter || invitee.id === inviter.id
      || strictFlag(invitee.is_test_bot) || strictFlag(inviter.is_test_bot)
      || !verifiedAt(invitee) || !verifiedAt(inviter)
      /*153/12285: gesperrter/deaktivierter Eingeladener oder
        Einlader erzeugt keine Belohnung (Fake-Teilnehmer);
        153/12204: Hauptadmin per Name nie gesperrt.*/
      || (strictFlag(invitee.is_banned) && !isMainAdminName(invitee))
      || (strictFlag(inviter.is_banned) && !isMainAdminName(inviter))
      || presentTs(invitee.deactivated_at)
      || presentTs(inviter.deactivated_at)
      || (activeSuspensionUntil(invitee) && !isMainAdminName(invitee))
      || (activeSuspensionUntil(inviter) && !isMainAdminName(inviter)))
    return { rewarded: false };
  const flag = await flagForUser146(env, inviter.id, 'referral_reward');
  if (!flag?.active) return { rewarded: false, flag_off: true };
  const result = await applyWalletDelta(env, inviter,
    REFERRAL_REWARD_COINS146, 0, 'referral_reward',
    `referral146-${inviteeId}`, { invitee_id: inviteeId });
  if (!result || result.conflict || result.overflow || result.too_small)
    return { rewarded: false, pending: true };
  await run(env,
    `UPDATE referrals146 SET status='rewarded', reward_coins=?1,
       rewarded_at=?2 WHERE invitee_id=?3 AND status='pending'`,
    REFERRAL_REWARD_COINS146, nowIso(), inviteeId);
  return { rewarded: true, duplicate: !!result.duplicate };
}
function creatorStatus146() {
  // 147/10155: ehrlich vorbereitet, nichts aktiv, keine
  // sensiblen Daten einsammeln (keine IBAN/Ausweis/Steuer-ID),
  // solange Auszahlung/KYC/Steuern/Rechnungen nicht stehen.
  return { payout_active: false, kyc_active: false, tax_active: false,
    invoices_active: false, real_money_active: false,
    collect_sensitive_data: false,
    status: 'nicht aktiv',
    prepared_steps: [
      { step: 'Auszahlungs-Anbieter (PayPal Business/Stripe) echt verbinden', done: false },
      { step: 'KYC/Identitaetspruefung ueber den Anbieter aktivieren', done: false },
      { step: 'Steuerliche Erfassung und Rechnungen/Gutschriften klaeren', done: false },
      { step: 'Creator-Bedingungen und Mindest-Auszahlung veroeffentlichen', done: false },
    ],
    message: 'Creator-Auszahlung, KYC, Steuern und Rechnungen sind nicht aktiv und nur vorbereitet. Es gibt kein Echtgeld und keine Auszahlung; Coins/Diamanten sind nur App-Guthaben. Bitte keine IBAN, Ausweis- oder Steuerdaten senden.' };
}
async function privacyView146(env, user) {
  await ensureZusatz146(env);
  const row = await first(env,
    'SELECT discreet_mode FROM user_privacy146 WHERE user_id=?1', user.id)
    .catch(() => null);
  const flag = await flagForUser146(env, user.id, 'discreet_mode');
  return json(200, { ok: true,
    discreet_mode: strictFlag(row?.discreet_mode),
    discreet_available: !!flag?.active,
    data_download: '/api/me/export',
    account_delete: '/api/me/delete',
    delete_rule: 'Loeschen braucht dein Passwort und das Wort LÖSCHEN. Danach sind Konto und Sitzungen weg.',
    retention: RETENTION146,
    creator: creatorStatus146() });
}
async function setPrivacy146(env, user, body) {
  if (hasForeignField(body, ['discreet_mode'])
      || typeof body.discreet_mode !== 'boolean')
    return fail(400, 'invalid_privacy',
      'Bitte Dezent-Modus an oder aus waehlen. Es wurde nichts geaendert.');
  const flag = await flagForUser146(env, user.id, 'discreet_mode');
  if (!flag?.active && body.discreet_mode)
    return fail(503, 'discreet_not_active',
      'Dezent-Modus ist gerade nicht aktiv. Es wurde nichts geaendert.',
      { retryable: false });
  await ensureZusatz146(env);
  const want = body.discreet_mode ? 1 : 0;
  const cur = await first(env,
    'SELECT * FROM user_privacy146 WHERE user_id=?1', user.id).catch(() => null);
  let prevVisibility = cur?.prev_visibility || null;
  const wasDiscreet148 = strictFlag(cur?.discreet_mode);
  // Echte Wirkung: Dezent an = Profil privat (Suche/Fremdprofil
  // folgen account_visibility), aus = vorherige Sichtbarkeit zurueck.
  /*148/10227: manuell privat + Dezent an/aus machte das
    Profil oeffentlich (prev war null -> 'public'); und ein
    fehlgeschlagenes Visibility-Update meldete trotzdem
    'Profil privat, Dating versteckt'. Jetzt: vorherige
    Sichtbarkeit ehrlich merken (auch 'private') und den
    DB-Stand verifizieren, sonst ehrlich 503, nichts gesetzt. */
  try {
    await run(env, 'INSERT OR IGNORE INTO profiles(user_id) VALUES(?1)', user.id);
    const prof = await first(env,
      'SELECT account_visibility FROM profiles WHERE user_id=?1', user.id)
      .catch(() => null);
    if (want && !wasDiscreet148)
      prevVisibility = ['public', 'followers', 'private']
        .includes(prof?.account_visibility) ? prof.account_visibility : 'public';
    const targetVis148 = want ? 'private' : (prevVisibility || 'public');
    await run(env,
      'UPDATE profiles SET account_visibility=?1 WHERE user_id=?2',
      targetVis148, user.id);
    const check148 = await first(env,
      'SELECT account_visibility FROM profiles WHERE user_id=?1', user.id);
    if (check148?.account_visibility !== targetVis148)
      throw new Error('visibility_not_saved');
    if (!want) prevVisibility = null;
  } catch {
    return fail(503, 'discreet_not_saved',
      'Dezent-Modus konnte gerade nicht sicher gespeichert werden. Es wurde nichts geändert.',
      { retryable: true });
  }
  // 153/12266: Reihenfolge war beim Ausschalten unsicher -
  // Sichtbarkeit wurde oeffentlich, bevor discreet_mode=0
  // stand; scheiterte der zweite Schreibvorgang, war das
  // Profil oeffentlich bei Dezent=an. Jetzt verifizieren
  // und bei Fehler Sichtbarkeit auf privat zurueckrollen.
  try {
    await run(env,
      `INSERT INTO user_privacy146(user_id,discreet_mode,prev_visibility,updated_at)
       VALUES(?1,?2,?3,?4)
       ON CONFLICT(user_id) DO UPDATE SET discreet_mode=excluded.discreet_mode,
         prev_visibility=excluded.prev_visibility, updated_at=excluded.updated_at`,
      user.id, want, prevVisibility, nowIso());
    const verify153 = await first(env,
      'SELECT discreet_mode FROM user_privacy146 WHERE user_id=?1', user.id);
    if (strictFlag(verify153?.discreet_mode) !== !!want)
      throw new Error('privacy_not_saved');
  } catch {
    try { await run(env,
      "UPDATE profiles SET account_visibility='private' WHERE user_id=?1",
      user.id); } catch { /* best effort, nie oeffentlich lassen */ }
    return fail(503, 'discreet_not_saved',
      'Dezent-Modus konnte gerade nicht sicher gespeichert werden. Dein Profil bleibt privat, bitte erneut versuchen.',
      { retryable: true });
  }
  return json(200, { ok: true, discreet_mode: !!want,
    /*147/10125 Wirkung ehrlich: Dating versteckt + Matches
      pausiert (nicht geloescht), Aus stellt Sichtbarkeit
      wieder her. Dating endgueltig pausieren ist getrennt
      im Dating (Matches enden dann). */
    message: want
      ? 'Dezent-Modus an: Profil privat, im Dating versteckt, Matches pausiert (nicht gelöscht), Stadt/Distanz versteckt.'
      : 'Dezent-Modus aus: Deine vorherige Profil-Sichtbarkeit gilt wieder.' });
}
async function profileTips146(env, user) {
  const flag = await flagForUser146(env, user.id, 'profile_tips');
  if (!flag?.active)
    return json(200, { ok: true, enabled: false, tips: [],
      message: 'Profil-Tipps sind gerade nicht aktiv.' });
  await ensureZusatz146(env);
  let row = null;
  try {
    row = await first(env,
      `SELECT u.display_name, u.bio, u.avatar_url, p.interests,
              p.dating_profile_created_at, p.dating_visible,
              (SELECT COUNT(*) FROM profile_media m
                WHERE m.user_id=u.id AND m.kind='avatar') AS has_avatar,
              (SELECT COUNT(*) FROM profile_media m
                WHERE m.user_id=u.id AND m.kind='banner') AS has_banner,
              (SELECT links_json FROM profile_links l
                WHERE l.user_id=u.id) AS links_json
       FROM users u LEFT JOIN profiles p ON p.user_id=u.id
       WHERE u.id=?1`, user.id);
  } catch { row = null; }
  const src = row || user;
  let links = [];
  try { links = JSON.parse(src.links_json || '[]'); } catch { links = []; }
  const checks = [
    ['display_name', 'Anzeigename', !!String(src.display_name || '').trim(),
      'Gib dir einen klaren Anzeigenamen.'],
    /*147/10126 Nur echtes eigenes Bild zaehlt: irgendein
      avatar_url-Text (fremd/kaputt/entfernt) machte den
      Tipp faelschlich 'da'. Eigener Pfad oder Media-Zeile. */
    ['avatar', 'Profilbild',
      Number(src.has_avatar) > 0
        || /^\/api\/profile\/avatar\/[A-Za-z0-9._-]+(\?v=[a-f0-9]{8,64})?$/
          .test(String(src.avatar_url || '').trim()),
      'Lade ein Profilbild hoch – Profile mit Bild werden eher angesehen.'],
    ['banner', 'Banner', Number(src.has_banner) > 0,
      'Ein Banner macht dein Profil persoenlicher.'],
    ['bio', 'Bio', !!String(src.bio || '').trim(),
      'Schreib 1–2 Saetze ueber dich in die Bio.'],
    ['interests', 'Interessen', !!String(src.interests || '').trim(),
      'Trage Interessen ein, damit andere Gespraechsstoff finden.'],
    ['links', 'Links', Array.isArray(links) && links.length > 0,
      'Optional: verlinke ein oeffentliches Profil von dir.'],
    /*147 Junk-Zeitstempel ist kein selbst erstelltes
      Dating-Profil (wie hasDatingProfile im Dating-Gate). */
    ['dating', 'Dating-Profil',
      typeof src.dating_profile_created_at === 'string'
        && /^\d{4}-\d{2}-\d{2}([ T]\d{2}:\d{2}(:\d{2})?)?$/
          .test(src.dating_profile_created_at.trim())
        && src.dating_profile_created_at.trim() >= '2000-01-01',
      'Erstelle ein Dating-Profil, wenn du im Dating sichtbar sein willst.'],
  ];
  const done = checks.filter((c) => c[2]).length;
  /*147 Ehrlich regelbasiert, keine KI: nur echte Felder. */
  return json(200, { ok: true, enabled: true,
    source: 'rules', ai: false,
    note: 'Regelbasierte Tipps aus deinen echten Profilfeldern – keine KI, nichts erfunden.',
    completeness_percent: Math.round(done * 100 / checks.length),
    fields: checks.map((c) => ({ key: c[0], label: c[1], done: c[2] })),
    tips: checks.filter((c) => !c[2]).map((c) => c[3]) });
}
// 148/10262-10265: Coin-Erstattung atomar + ehrlich.
// - Nur echte Zeit-Entitlements (Premium/Boost/Effekt) sind
//   erstattbar; Coin-/Diamanten-Pakete + Live-Abo nicht (Host-
//   Diamanten sind schon gutgeschrieben, Rueckbuchung wuerde
//   Guthaben erzeugen oder den Host ins Minus ziehen).
// - Abgelaufene/verbrauchte Leistung: keine Erstattung.
// - Stapelung: Erstattung zieht genau die gekaufte Dauer vom
//   Gesamt-Ende ab (cap_at im Marker), nicht das ganze Paket
//   (30d+7d gestapelt, 30d erstattet = 7d bleiben, nicht 37d;
//   gleiches Paket 2x, 1x erstattet = halbe Zeit bleibt).
// - Entzug + Ledger-Claim + Wallet-Gutschrift + Abschluss in
//   EINER D1-Batch (Marker-Token): parallele Refunds koennen
//   nie Coins gutgeschrieben bekommen, bevor der Entzug steht.
const REFUND_DAYS148 = {
  premium_7d: 7, premium_30d: 30, premium_90d: 90,
  boost_profile_24h: 1, boost_dating_7d: 7,
  highlight_profile_7d: 7, profile_frame_neon: 30,
  profile_name_flame: 30, profile_badge_king: 30,
  live_hearts: 30, live_fire: 30, live_crown: 30,
};
const REFUND_CATS148 = ['premium', 'boosts', 'profile_effects', 'live_effects'];
// 149/10352: Item und Kategorie muessen zusammenpassen
// (premium_7d in 'boosts' zeigte Erstattung, Server lehnte
// dann ab bzw. suchte das Entitlement in der falschen Art).
const REFUND_ITEM_CAT149 = {
  premium_7d: 'premium', premium_30d: 'premium', premium_90d: 'premium',
  boost_profile_24h: 'boosts', boost_dating_7d: 'boosts',
  highlight_profile_7d: 'profile_effects',
  profile_frame_neon: 'profile_effects',
  profile_name_flame: 'profile_effects',
  profile_badge_king: 'profile_effects',
  live_hearts: 'live_effects', live_fire: 'live_effects',
  live_crown: 'live_effects',
};
async function coinRefund146(env, user, body) {
  if (hasForeignField(body, ['purchase_id'])
      || !Number.isSafeInteger(body.purchase_id) || body.purchase_id < 1)
    return fail(400, 'invalid_purchase',
      'Bitte einen echten Kauf waehlen. Es wurde nichts erstattet.');
  await ensureZusatz146(env);
  const purchase = await first(env,
    'SELECT * FROM shop_purchases WHERE id=?1 AND user_id=?2',
    body.purchase_id, user.id).catch(() => null);
  if (!purchase)
    return fail(404, 'purchase_not_found', 'Kauf nicht gefunden.');
  if (purchase.pay_currency !== 'coins'
      || !Number.isSafeInteger(Number(purchase.price_amount))
      || Number(purchase.price_amount) < 1 || !strictFlag(purchase.applied))
    return fail(409, 'refund_coins_only',
      'Erstattung geht nur fuer abgeschlossene Coin-Kaeufe, nie Echtgeld. Es wurde nichts erstattet.');
  const days148 = REFUND_DAYS148[purchase.item_id];
  if (!days148 || REFUND_ITEM_CAT149[purchase.item_id] !== purchase.category
      || purchase.grant_type !== 'entitlement')
    return fail(409, 'refund_not_supported',
      'Dieser Kauf ist nicht erstattbar (nur Premium/Boost/Effekt mit Coin-Preis). Es wurde nichts erstattet und nichts veraendert.');
  const coins = Number(purchase.price_amount);
  const createdRaw = String(purchase.created_at || '');
  const createdMs = Date.parse(createdRaw.replace(' ', 'T')
    + (/Z$/.test(createdRaw) ? '' : 'Z'));
  // 149/10352: Kaufdatum in der Zukunft (Alt-/Junk-Zeile)
  // war ewig innerhalb der 14 Tage erstattbar.
  if (!Number.isFinite(createdMs) || createdMs > Date.now() + 300000
      || Date.now() - createdMs > 14 * 86400e3)
    return fail(409, 'refund_window_closed',
      'Coin-Erstattung geht nur innerhalb von 14 Tagen nach dem Kauf. Es wurde nichts erstattet.');
  const existing = await first(env,
    'SELECT * FROM coin_refunds146 WHERE purchase_id=?1', purchase.id)
    .catch(() => null);
  if (existing && existing.user_id !== user.id)
    return fail(404, 'purchase_not_found', 'Kauf nicht gefunden.');
  if (existing?.status === 'completed')
    return json(200, { ok: true, duplicate: true, refunded_coins: coins,
      wallet: walletView(await getWallet(env, user), user) });
  // Alt-Ablauf (vor 148): Ledger steht schon, Abschluss fehlt -
  // nur noch ehrlich abschliessen, nie doppelt gutschreiben.
  const ledgerKey148 = `refund146-${purchase.id}`;
  const ledger148 = await first(env,
    `SELECT * FROM wallet_transactions
      WHERE user_id=?1 AND idempotency_key=?2`, user.id, ledgerKey148)
    .catch(() => null);
  if (ledger148) {
    if (ledger148.kind !== 'coin_refund'
        || Number(ledger148.coins_delta) !== coins)
      return fail(409, 'idempotency_conflict',
        'Dieser Kauf wurde bereits anders erstattet. Es wurde nichts veraendert.');
    await run(env,
      `INSERT OR IGNORE INTO coin_refunds146(purchase_id,user_id,coins,status,completed_at)
       VALUES(?1,?2,?3,'completed',?4)`,
      purchase.id, user.id, coins, nowIso()).catch(() => {});
    await run(env,
      `UPDATE coin_refunds146 SET status='completed', completed_at=?1
        WHERE purchase_id=?2 AND user_id=?3`,
      nowIso(), purchase.id, user.id).catch(() => {});
    return json(200, { ok: true, duplicate: true, refunded_coins: coins,
      wallet: walletView(await getWallet(env, user), user) });
  }
  // Marker steht = Entzug ist schon atomar passiert, nur die
  // Gutschrift fehlt (z. B. Wallet-Limit): idempotent nachholen.
  const marker148 = await first(env,
    'SELECT purchase_id FROM coin_refund_revokes148 WHERE purchase_id=?1',
    purchase.id).catch(() => null);
  if (marker148) {
    const result = await applyWalletDelta(env, user, coins, 0, 'coin_refund',
      ledgerKey148, { purchase_id: purchase.id });
    if (!result || result.conflict || result.overflow || result.too_small)
      return fail(503, 'refund_pending',
        'Erstattung ist vorgemerkt, Buchung gerade nicht moeglich. Bitte erneut versuchen – doppelt gibt es nichts.',
        { retryable: true });
    await run(env,
      `UPDATE coin_refunds146 SET status='completed', completed_at=?1
        WHERE purchase_id=?2 AND user_id=?3`,
      nowIso(), purchase.id, user.id).catch(() => {});
    return json(200, { ok: true, duplicate: !!result.duplicate,
      refunded_coins: coins, real_money: false,
      wallet: walletView(result.wallet, user) });
  }
  // Wallet-Limit ehrlich VOR dem Entzug (nichts entziehen,
  // wenn die Gutschrift gar nicht passen wuerde).
  const wallet148 = await getWallet(env, user);
  if (wallet148.coins + coins > Number.MAX_SAFE_INTEGER)
    return fail(409, 'wallet_limit',
      'Guthaben-Limit erreicht. Es wurde nichts erstattet und nichts entzogen.');
  const token148 = randomToken();
  const isPremium148 = purchase.category === 'premium';
  // cap_at: Gesamt-Ende minus gekaufte Dauer (Premium ueber
  // alle Pakete, sonst das eigene Item-Ende). Nur ?-Parameter
  // in exakter Reihenfolge (Luecken in ?N-Nummerierung werfen
  // in SQLite/D1 'column index out of range').
  const capSql148 = isPremium148
    ? `datetime((SELECT MAX(expires_at) FROM user_entitlements
         WHERE user_id=? AND category='premium' AND quantity>=1
           AND datetime(expires_at)>datetime('now')), '-${days148} days')`
    : `datetime((SELECT expires_at FROM user_entitlements
         WHERE user_id=? AND item_id=? AND category=?
           AND quantity>=1 AND datetime(expires_at)>datetime('now')),
         '-${days148} days')`;
  const capBind148 = isPremium148
    ? [user.id] : [user.id, purchase.item_id, purchase.category];
  const activeSql148 = isPremium148
    ? `EXISTS(SELECT 1 FROM user_entitlements WHERE user_id=?
         AND category='premium' AND quantity>=1
         AND datetime(expires_at)>datetime('now'))`
    : `EXISTS(SELECT 1 FROM user_entitlements WHERE user_id=?
         AND item_id=? AND category=? AND quantity>=1
         AND datetime(expires_at)>datetime('now'))`;
  const stmts148 = [
    env.DB.prepare(
      `INSERT OR IGNORE INTO coin_refunds146(purchase_id,user_id,coins,status)
       VALUES(?,?,?,'pending')`)
      .bind(purchase.id, user.id, coins),
    env.DB.prepare(
      `INSERT OR IGNORE INTO coin_refund_revokes148(purchase_id,user_id,token,cap_at)
       SELECT ?,?,?,${capSql148}
        WHERE EXISTS(SELECT 1 FROM coin_refunds146
                WHERE purchase_id=? AND user_id=? AND status='pending')
          AND ${activeSql148}`)
      .bind(purchase.id, user.id, token148, ...capBind148,
        purchase.id, user.id, ...capBind148),
    env.DB.prepare(isPremium148
      ? `UPDATE user_entitlements
           SET expires_at=(SELECT cap_at FROM coin_refund_revokes148
                             WHERE purchase_id=? AND token=?),
               cancelled_at=COALESCE(cancelled_at,CURRENT_TIMESTAMP),
               updated_at=CURRENT_TIMESTAMP
          WHERE user_id=? AND category='premium' AND quantity>=1
            AND datetime(expires_at)>datetime('now')
            AND datetime(expires_at)>(SELECT cap_at
                  FROM coin_refund_revokes148
                  WHERE purchase_id=? AND token=?)
            AND EXISTS(SELECT 1 FROM coin_refund_revokes148
                  WHERE purchase_id=? AND token=?)`
      : `UPDATE user_entitlements
           SET expires_at=(SELECT cap_at FROM coin_refund_revokes148
                             WHERE purchase_id=? AND token=?),
               cancelled_at=COALESCE(cancelled_at,CURRENT_TIMESTAMP),
               updated_at=CURRENT_TIMESTAMP
          WHERE user_id=? AND item_id=? AND category=?
            AND quantity>=1 AND datetime(expires_at)>datetime('now')
            AND EXISTS(SELECT 1 FROM coin_refund_revokes148
                  WHERE purchase_id=? AND token=?)`)
      .bind(...(isPremium148
        ? [purchase.id, token148, user.id,
           purchase.id, token148, purchase.id, token148]
        : [purchase.id, token148, user.id,
           purchase.item_id, purchase.category,
           purchase.id, token148])),
    env.DB.prepare(
      `INSERT OR IGNORE INTO wallet_transactions
         (user_id,kind,coins_delta,diamonds_delta,coins_after,
          diamonds_after,idempotency_key,meta)
       SELECT ?,'coin_refund',?,0,w.coins+?,w.diamonds,?,?
         FROM wallets w
        WHERE w.user_id=? AND w.coins+?<=?
          AND EXISTS(SELECT 1 FROM coin_refund_revokes148
                WHERE purchase_id=? AND token=?)`)
      .bind(user.id, coins, coins, ledgerKey148,
        JSON.stringify({ purchase_id: purchase.id }),
        user.id, coins, Number.MAX_SAFE_INTEGER,
        purchase.id, token148),
    env.DB.prepare(
      `UPDATE wallets SET coins=coins+?, updated_at=?
        WHERE user_id=? AND coins+?<=?
          AND EXISTS(SELECT 1 FROM coin_refund_revokes148
                WHERE purchase_id=? AND token=?)
          AND EXISTS(SELECT 1 FROM wallet_transactions
                WHERE user_id=? AND idempotency_key=?)`)
      .bind(coins, nowIso(), user.id, coins,
        Number.MAX_SAFE_INTEGER, purchase.id, token148,
        user.id, ledgerKey148),
    env.DB.prepare(
      `UPDATE coin_refunds146 SET status='completed', completed_at=?
        WHERE purchase_id=? AND user_id=?
          AND EXISTS(SELECT 1 FROM coin_refund_revokes148
                WHERE purchase_id=? AND token=?)
          AND EXISTS(SELECT 1 FROM wallet_transactions
                WHERE user_id=? AND idempotency_key=?)`)
      .bind(nowIso(), purchase.id, user.id,
        purchase.id, token148, user.id, ledgerKey148),
  ];
  let results148;
  if (typeof env.DB.batch === 'function') {
    results148 = await env.DB.batch(stmts148);
  } else {
    results148 = [];
    for (const stmt148 of stmts148) results148.push(await stmt148.run());
  }
  if (!results148[1].meta?.changes) {
    // Kein Marker: paralleler Refund war schneller (dann steht
    // Marker/Abschluss) oder Leistung ist verbraucht/abgelaufen.
    const again148 = await first(env,
      'SELECT * FROM coin_refunds146 WHERE purchase_id=?1', purchase.id)
      .catch(() => null);
    if (again148?.status === 'completed' && again148.user_id === user.id)
      return json(200, { ok: true, duplicate: true, refunded_coins: coins,
        wallet: walletView(await getWallet(env, user), user) });
    const markerAgain148 = await first(env,
      'SELECT purchase_id FROM coin_refund_revokes148 WHERE purchase_id=?1',
      purchase.id).catch(() => null);
    if (markerAgain148)
      return fail(503, 'refund_pending',
        'Erstattung laeuft gerade. Bitte gleich erneut versuchen – doppelt gibt es nichts.',
        { retryable: true });
    await run(env,
      `DELETE FROM coin_refunds146 WHERE purchase_id=?1 AND user_id=?2
         AND status='pending'
         AND NOT EXISTS(SELECT 1 FROM coin_refund_revokes148
                          WHERE purchase_id=?1)`,
      purchase.id, user.id).catch(() => {});
    return fail(409, 'refund_already_used',
      'Dieser Kauf ist schon verbraucht oder abgelaufen. Es wurde nichts erstattet.');
  }
  if (!results148[3].meta?.changes)
    return fail(503, 'refund_pending',
      'Erstattung ist vorgemerkt, Buchung gerade nicht moeglich. Bitte erneut versuchen – doppelt gibt es nichts.',
      { retryable: true });
  return json(200, { ok: true, duplicate: false,
    refunded_coins: coins, real_money: false,
    wallet: walletView(await getWallet(env, user), user) });
}
async function refundList146(env, user) {
  await ensureZusatz146(env);
  // 149/10352: Liste = Server-Wahrheit. Vorher Knopf auch
  // fuer abgelaufene Leistung, falsche Kategorie zum Item,
  // Zukunfts-Kaufdatum und Bruch-/Junk-Preis (Server lehnte
  // dann ab), und bei DB-Fehler ehrlich-falsch leer.
  let rows;
  try {
    rows = await all(env,
      `SELECT p.id,p.item_id,p.category,p.pay_currency,p.price_amount,
              p.grant_type,p.created_at, r.status AS refund_status,
              EXISTS(SELECT 1 FROM user_entitlements e
                WHERE e.user_id=p.user_id
                  AND typeof(e.quantity) IN ('integer','real')
                  AND e.quantity>=1
                  AND e.quantity=CAST(e.quantity AS INTEGER)
                  AND datetime(e.expires_at) IS NOT NULL
                  AND datetime(e.expires_at)>datetime('now')
                  AND ((p.category='premium' AND e.category='premium'
                        AND e.item_id IN
                          ('premium_7d','premium_30d','premium_90d'))
                       OR (p.category<>'premium'
                           AND e.item_id=p.item_id
                           AND e.category=p.category)))
                AS entitlement_active
       FROM shop_purchases p
       LEFT JOIN coin_refunds146 r ON r.purchase_id=p.id
       WHERE p.user_id=?1 AND p.applied=1
       ORDER BY p.id DESC LIMIT 101`, user.id);
  } catch {
    return fail(503, 'refunds_unavailable',
      'Erstattungs-Liste gerade nicht verfuegbar. Es wurde nichts veraendert.',
      { retryable: true });
  }
  const createdMs149 = (v) => {
    const s = String(v || '');
    const ms = Date.parse(s.replace(' ', 'T')
      + (/Z$/.test(s) ? '' : 'Z'));
    return Number.isFinite(ms) ? ms : null;
  };
  return json(200, { ok: true, truncated: rows.length > 100,
    purchases: rows.slice(0, 100).map((p) => {
      const ms = createdMs149(p.created_at);
      const price = Number(p.price_amount);
      return {
        id: p.id, item_id: String(p.item_id || ''),
        category: String(p.category || ''),
        pay_currency: p.pay_currency,
        price_amount: Number.isFinite(price) ? price : null,
        created_at: p.created_at,
        refund_status: p.refund_status || null,
        // 148/10265 + 149/10352: Knopf nur, wenn der Server
        // die Erstattung auch echt machen wuerde.
        refundable: p.pay_currency === 'coins' && !p.refund_status
          && p.grant_type === 'entitlement'
          && REFUND_ITEM_CAT149[String(p.item_id || '')]
             === String(p.category || '')
          && Number.isSafeInteger(price) && price >= 1
          && !!Number(p.entitlement_active)
          && ms !== null && ms <= Date.now() + 300000
          && Date.now() - ms <= 14 * 86400e3,
      };
    }),
    note: 'Erstattung nur Coins fuer Premium/Boost/Effekt, nur innerhalb von 14 Tagen und nur, wenn die Leistung noch laeuft; die gekaufte Dauer wird dann abgezogen. Pakete und Live-Abo sind nicht erstattbar. Kein Echtgeld.' });
}
async function safeCount146(env, sql, ...bind) {
  try {
    const row = await first(env, sql, ...bind);
    const n = Number(row?.n);
    return Number.isSafeInteger(n) && n >= 0 ? n : null;
  } catch { return null; }
}
const rate146 = (num, den) => (num === null || den === null || den === 0
  || num < 0 || den < 0 || num > den) // 155/12926 >100% ist Widerspruch, kein Fake-Wert
  ? null : Math.round(num * 1000 / den) / 10;


/* 155/KI49 Aufgaben 13381-13390: Support-BugCluster mit
   Fingerprint + Occurrences. Vorher clusterten offene Meldungen
   nur grob nach Kategorie+Version: derselbe Fehler von vielen
   Nutzern war nicht als ein Cluster erkennbar, verschiedene
   Fehler derselben Version wurden vermischt, und es gab keine
   Occurrences/Reporter/First-/Last-Seen-Zahlen.
   Fingerprint = SHA-256 ueber eine normalisierte Signatur
   (Kategorie + normalisierter Titel + technische Signatur aus
   API-Route/HTTP-Status/Fehlertyp/App-Datei, sonst normalisierte
   Beschreibung). Version/Plattform/Geraet/Datum/Zahlen/IDs/
   Namen/Mails/Links/Zitate gehen NICHT in die Signatur ein
   (Versionen/Plattformen werden im Cluster getrennt gezaehlt),
   damit derselbe Fehler ueber Versionen/Geraete hinweg ein
   Cluster bleibt. Kein Titel/Inhalt verlaesst den Server im
   Cluster-Endpunkt, nur Fingerprint + echte Zaehler.
   Bewusst exakt-normalisiert, kein Fuzzy-/KI-Matching: stark
   anders formulierte Titel bleiben ehrlich getrennte Cluster. */
const BUG_STOP155 = new Set(('der die das den dem des ein eine einen einem einer '
  + 'und oder aber ist sind war waren wird werden ich du er sie es wir ihr '
  + 'mein meine meinen meiner dein deine sein seine ihre unser euer '
  + 'im in am an auf bei von zu zur zum mit fuer durch als auch noch nur '
  + 'so da dann wenn man sich mir mich dir dich uns euch ihm ihn ihnen '
  + 'the a an and or is are was were i you he she it we they my your '
  + 'this that with for from at on of to').split(' '));
const bugNorm155 = (v) => String(v ?? '')
  .normalize('NFKC').toLowerCase()
  .replace(/ä/g, 'ae').replace(/ö/g, 'oe')
  .replace(/ü/g, 'ue').replace(/ß/g, 'ss')
  .replace(/[\u200b-\u200f\u202a-\u202e\u2060-\u2064\ufeff\u00ad]/g, '')
  .replace(/[\w.+-]+@[\w-]+(?:\.[\w-]+)+/g, ' email ')
  .replace(/https?:\/\/\S+|www\.\S+/g, ' link ')
  .replace(/@[a-z0-9_.-]{2,}/g, ' name ')
  .replace(/"[^"\n]*"|„[^“\n]*“|«[^»\n]*»/g, ' zitat ')
  .replace(/\b[0-9a-f]{8}-[0-9a-f-]{27,}\b/g, ' token ')
  .replace(/\b\d{4}-\d{2}-\d{2}(?:[ t]\d{2}:\d{2}(?::\d{2})?)?\b/g, ' datum ')
  .replace(/\b\d{1,2}\.\d{1,2}\.\d{4}\b/g, ' datum ')
  .replace(/\b\d{1,2}:\d{2}(?::\d{2})?\b/g, ' zeit ')
  .replace(/\b(?:v|version\s*)?\d{4}\.\d{2}\.\d{2}-\d{1,4}\b/g, ' version ')
  .replace(/\bprofil-v\d+\b/g, ' version ')
  .replace(/\bv?\d+(?:\.\d+){1,3}(?:-\d{1,4})?\b/g, ' version ')
  .replace(/\b\d{2,5}x\d{2,5}\b/g, ' display ')
  .replace(/\b[0-9a-f]{16,}\b/g, ' token ')
  .replace(/[a-z0-9+/=_-]{24,}/g,
    (m) => /^[a-z]+$/.test(m) ? m : ' token ')
  .replace(/\b\d+(?:[.,]\d+)?\b/g, ' # ')
  .replace(/[^\p{L}\p{N}#]+/gu, ' ')
  .split(/\s+/)
  .filter((w) => w && !BUG_STOP155.has(w))
  .join(' ').trim().slice(0, 300);
/* Fehlerdatei-Kopf (Version/Geraet/Erstellt) und Eintrags-Kopf
   ([Datum] Bereich · Art · Version · Geraet · Nx) sind kein
   Fehlerinhalt und wuerden denselben Fehler je Geraet/Version
   splitten. Nx wird getrennt als gemeldete Occurrences gezaehlt. */
const bugDescCore155 = (v) => String(v ?? '').split(/\r?\n/)
  .filter((line) => !/^\s*(flivanto fehlerdatei|version:|gerät:|geraet:|erstellt:|keine passwörter|keine passwoerter)/i
    .test(line))
  .filter((line) => !/^\s*\[[^\]]+\]\s+\S+\s+·\s+\S+\s+·\s+version\s/i
    .test(line))
  .join('\n').trim();
const bugReportedOcc155 = (v) => {
  let sum = 0, found = false;
  for (const m of String(v ?? '').matchAll(/·\s*(\d{1,4})x\s*(?:\n|$)/gi)) {
    found = true;
    sum += Math.min(9999, Math.max(1, Number(m[1]) || 1));
  }
  return found ? Math.min(99999, sum) : null;
};
const bugTech155 = (text) => {
  const t = String(text ?? '');
  const out = new Set();
  for (const m of t.matchAll(/\/api\/[a-z0-9._~/-]{1,80}/gi)) {
    const route = m[0].toLowerCase().replace(/\/+$/, '')
      .split('/').map((seg, i, a) => {
        if (!seg || seg === 'api') return seg;
        if (/^\d+$/.test(seg) || seg.includes('@')
            || /^[0-9a-f-]{16,}$/.test(seg)) return '[id]';
        const prev = a[i - 1] || '';
        if (['users', 'user', 'profile', 'avatar', 'banner']
            .includes(prev)
            && !['me', 'self', 'avatar', 'banner'].includes(seg))
          return '[name]';
        return seg;
      }).join('/');
    if (route.length > 5) out.add('route:' + route);
  }
  for (const m of t.matchAll(/\b(?:http|status|fehlercode|error[ -]?code|code)\s*[:#]?\s*([1-5]\d\d|\d{1,5})\b/gi))
    out.add('code:' + m[1]);
  for (const m of t.matchAll(/\b(400|401|403|404|409|410|422|429|500|502|503|504)\b/g))
    out.add('http:' + m[1]);
  for (const m of t.matchAll(/\b(TypeError|ReferenceError|SyntaxError|RangeError|URIError|EvalError|AggregateError|DOMException|AbortError|NetworkError|ChunkLoadError|QuotaExceededError|NotAllowedError|NotFoundError|InvalidStateError|SecurityError|DataError|EncodingError)\b/g))
    out.add('err:' + m[1].toLowerCase());
  for (const m of t.matchAll(/\b(chat|profile|live|games|fehler|ui\d+|mensch3d\d+|assistant|index|sw)\.(js|css|html)\b/gi))
    out.add('file:' + m[0].toLowerCase());
  const csp = /\bcsp:\s*([a-z-]{1,40})/i.exec(t);
  if (csp) out.add('csp:' + csp[1].toLowerCase());
  if (/keine verbindung|zeitüberschreitung|zeitueberschreitung|offline/i.test(t))
    out.add('netz:offline');
  return [...out].sort().slice(0, 12);
};
export function bugSignature155(row) {
  const category = isFehlerdatei145(row?.category, row?.title,
      row?.description)
    ? 'fehlerdatei' : (supportCatKey(row?.category) || 'unknown');
  const title = bugNorm155(scrubSupportSecrets149(row?.title));
  const core = bugDescCore155(row?.description);
  const tech = bugTech155(String(row?.title || '') + '\n' + core);
  const desc = bugNorm155(scrubSupportSecrets149(core));
  /* Mit technischer Signatur entscheidet sie (Prosa-Unterschiede
     splitten nicht), ohne sie die normalisierte Beschreibung,
     damit generische Titel ("Geht nicht") nicht alles vermischen. */
  return { category,
    signature: 'v1|' + category + '|' + (title || 'ohne-titel')
      + '|' + (tech.length ? tech.join(',') : desc.slice(0, 240)) };
}
export async function bugFingerprint155(row) {
  const { category, signature } = bugSignature155(row);
  return { category,
    fingerprint: 'fp_' + (await sha256hex(signature)).slice(0, 16) };
}
const bugDateMs155 = (v) => {
  const t = String(v ?? '').trim();
  if (!t) return null;
  const ms = Date.parse(/^\d{4}-\d{2}-\d{2} \d{2}:\d{2}/.test(t)
    ? t.replace(' ', 'T') + 'Z' : t);
  return Number.isFinite(ms) ? ms : null;
};
/* rows: offene Meldungen (id,user_id,reporter_id,is_test_bot,
   category,title,description,app_version,platform,status,
   created_at). Rueckgabe: Cluster, groesste zuerst. Alle Zahlen
   echt aus den Zeilen, null wo nicht bestimmbar, nie Fake-0. */
export async function bugClusters155(rows, nowMs = Date.now()) {
  const byFp = new Map();
  for (const r of Array.isArray(rows) ? rows : []) {
    const { category, fingerprint } = await bugFingerprint155(r);
    let c = byFp.get(fingerprint);
    if (!c) {
      c = { fingerprint, category, occurrences: 0, open: 0,
        reviewing: 0, test_bots: 0, orphan_occurrences: 0,
        reportersReal: new Set(), reportersBots: new Set(),
        versions: new Map(), platforms: new Map(),
        firstMs: null, lastMs: null, datesUnknown: 0,
        occ24h: 0, occ7d: 0, reportedOcc: 0, reportedKnown: false,
        sampleIds: [] };
      byFp.set(fingerprint, c);
    }
    c.occurrences += 1;
    const status = supportStatusKey(r.status) || 'unknown';
    if (status === 'reviewing') c.reviewing += 1; else c.open += 1;
    const orphanBot = !r.reporter_id
      ? /^Test-Bot ([1-9]|[1-4]\d|50) Meldung: Support-Funktion prüfen$/
          .exec(String(r.title || '')) : null;
    const bot = strictFlag(r.is_test_bot) || !!orphanBot;
    const uid = Number(r.user_id);
    if (bot) {
      c.test_bots += 1;
      /* Orphan-Bot: Identitaet steht im Seed-Titel (TestBot N),
         geloeschte user_id allein waere kein Reporter-Beweis. */
      if (orphanBot) c.reportersBots.add('seed:' + orphanBot[1]);
      else if (Number.isSafeInteger(uid) && uid > 0)
        c.reportersBots.add(uid);
    } else if (r.reporter_id != null
        && Number.isSafeInteger(uid) && uid > 0) {
      c.reportersReal.add(uid);
    } else c.orphan_occurrences += 1;
    const version = supportAppVersion145(r.app_version) || 'unbekannt';
    c.versions.set(version, (c.versions.get(version) || 0) + 1);
    const platform = supportPlatform145(r.platform) || 'unbekannt';
    c.platforms.set(platform, (c.platforms.get(platform) || 0) + 1);
    const ms = bugDateMs155(r.created_at);
    if (ms === null) c.datesUnknown += 1;
    else {
      if (c.firstMs === null || ms < c.firstMs) c.firstMs = ms;
      if (c.lastMs === null || ms > c.lastMs) c.lastMs = ms;
      if (nowMs - ms <= 86400e3 && ms <= nowMs + 300e3) c.occ24h += 1;
      if (nowMs - ms <= 7 * 86400e3 && ms <= nowMs + 300e3) c.occ7d += 1;
    }
    const rep = bugReportedOcc155(r.description);
    if (rep !== null) { c.reportedKnown = true; c.reportedOcc += rep; }
    const id = Number(r.id);
    if (Number.isSafeInteger(id) && id > 0 && c.sampleIds.length < 3)
      c.sampleIds.push(id);
  }
  const topCounts = (map, cap) => [...map.entries()]
    .sort((a, b) => b[1] - a[1] || String(a[0]).localeCompare(String(b[0])))
    .slice(0, cap)
    .map(([value, count]) => ({ value, count }));
  return [...byFp.values()]
    .sort((a, b) => b.occurrences - a.occurrences
      || b.reportersReal.size - a.reportersReal.size
      || (b.lastMs || 0) - (a.lastMs || 0))
    .slice(0, 20)
    .map((c) => {
      const versions = topCounts(c.versions, 5);
      const iso = (ms) => ms === null ? null
        : new Date(ms).toISOString();
      return { fingerprint: c.fingerprint, category: c.category,
        /* Rueckwaerts-kompatibel zu 154 (category/app_version/
           open/test_bots/oldest_at), app_version = haeufigste. */
        app_version: versions[0]?.value || 'unbekannt',
        open: c.open + c.reviewing, test_bots: c.test_bots,
        oldest_at: iso(c.firstMs),
        occurrences: c.occurrences,
        status_open: c.open, status_reviewing: c.reviewing,
        reporters_real: c.reportersReal.size,
        reporters_bots: c.reportersBots.size,
        orphan_occurrences: c.orphan_occurrences,
        first_seen_at: iso(c.firstMs), last_seen_at: iso(c.lastMs),
        dates_unknown: c.datesUnknown,
        occurrences_24h: c.occ24h, occurrences_7d: c.occ7d,
        error_occurrences_reported: c.reportedKnown
          ? c.reportedOcc : null,
        versions, versions_total: c.versions.size,
        multi_version: c.versions.size > 1,
        platforms: topCounts(c.platforms, 4),
        sample_report_ids: c.sampleIds };
    });
}

/* 154 Admin: Moderation/Sicherheit/Audit/Kennzahlen/BugCluster/
   Meta/Echtgeld - nur echte DB-Zahlen, null = nicht verfuegbar
   (nie Fake-0), Test-Bots getrennt, keine Inhalte/IPs/Adressen.
   Echtgeld bleibt ehrlich AUS (kein Zahlungsanbieter verbunden). */
async function adminSecurity154(env, user) {
  const real = `NOT ${FLAG_SQL('u.is_test_bot')}`;
  const openSt = (col) => `lower(trim(COALESCE(${col},''))) IN ('open','offen','new','neu','reviewing')`;
  const C = (sql) => safeCount146(env, sql);
  const [
    reportsOpen, roomReportsOpen, liveReports7d, warningsActive,
    warnings30d, strikesActive, appealsOpen, banned, suspended,
    supportOpen, unverified, deactivated, moderators,
    foreignAdmin, foreignMode, login24h, sessionsActive,
    auditTotal, audit24h, audit7d, usersReal, verifiedReal,
    liveNow, matchesActive, testBots,
  ] = await Promise.all([
    C(`SELECT COUNT(*) n FROM reports r JOIN users u ON u.id=r.reporter_id
       WHERE ${real} AND ${openSt('r.status')}`),
    C(`SELECT COUNT(*) n FROM chat_room_reports r JOIN users u ON u.id=r.reporter_id
       WHERE ${real} AND ${openSt('r.status')}`),
    C(`SELECT COUNT(*) n FROM live_reports r JOIN users u ON u.id=r.reporter_id
       WHERE ${real} AND julianday(r.created_at)>=julianday('now','-7 days')`),
    C(`SELECT COUNT(*) n FROM moderation_warnings w JOIN users u ON u.id=w.user_id
       WHERE ${real} AND lower(trim(w.status))='active'
         AND julianday(w.expires_at)>julianday('now')`),
    C(`SELECT COUNT(*) n FROM moderation_warnings w JOIN users u ON u.id=w.user_id
       WHERE ${real} AND julianday(w.created_at)>=julianday('now','-30 days')`),
    C(`SELECT COUNT(*) n FROM moderation_strikes s JOIN users u ON u.id=s.user_id
       WHERE ${real} AND s.revoked_at IS NULL
         AND (${FLAG_SQL('s.permanent')} OR julianday(s.until)>julianday('now'))`),
    C(`SELECT COUNT(*) n FROM moderation_appeals a JOIN users u ON u.id=a.user_id
       WHERE ${real} AND ${openSt('a.status')}`),
    C(`SELECT COUNT(*) n FROM users u WHERE ${real} AND ${FLAG_SQL('u.is_banned')}`),
    C(`SELECT COUNT(*) n FROM users u WHERE ${real}
         AND julianday(u.suspended_until)>julianday('now')`),
    C(`SELECT COUNT(*) n FROM support_bug_reports b
       LEFT JOIN users u ON u.id=b.user_id
       WHERE ${openSt('b.status')}
         AND (u.id IS NULL OR ${real})
         AND b.title NOT LIKE 'Test-Bot % Meldung:%'`),
    C(`SELECT COUNT(*) n FROM users u WHERE ${real}
         AND NOT ${VERIFIED_SQL('u.email_verified_at')}`),
    C(`SELECT COUNT(*) n FROM users u WHERE ${real}
         AND u.deactivated_at IS NOT NULL`),
    C(`SELECT COUNT(*) n FROM users u WHERE ${real}
         AND lower(trim(COALESCE(u.role,'')))='moderator'`),
    C(`SELECT COUNT(*) n FROM users u
       WHERE lower(trim(u.username))<>'mrflammenfurz'
         AND (${FLAG_SQL('u.is_admin')} OR ${FLAG_SQL('u.is_main_admin')}
           OR lower(trim(COALESCE(u.role,''))) IN ('admin','superadmin'))`),
    C(`SELECT COUNT(*) n FROM users u
       WHERE lower(trim(u.username))<>'mrflammenfurz'
         AND ${FLAG_SQL('u.admin_mode')}`),
    C(`SELECT COUNT(*) n FROM login_attempts
       WHERE julianday(created_at)>=julianday('now','-1 day')`),
    C(`SELECT COUNT(*) n FROM sessions s JOIN users u ON u.id=s.user_id
       WHERE ${real} AND julianday(s.expires_at)>julianday('now')`),
    C(`SELECT COUNT(*) n FROM admin_audit`),
    C(`SELECT COUNT(*) n FROM admin_audit
       WHERE julianday(created_at)>=julianday('now','-1 day')`),
    C(`SELECT COUNT(*) n FROM admin_audit
       WHERE julianday(created_at)>=julianday('now','-7 days')`),
    C(`SELECT COUNT(*) n FROM users u WHERE ${real}`),
    C(`SELECT COUNT(*) n FROM users u WHERE ${real}
         AND ${VERIFIED_SQL('u.email_verified_at')}`),
    C(`SELECT COUNT(*) n FROM live_rooms r JOIN users u ON u.id=r.host_id
       WHERE ${real} AND r.status='live'
         AND julianday(r.heartbeat_at)>=julianday('now','-2 minutes')`),
    C(`SELECT COUNT(*) n FROM matches m
       JOIN users a ON a.id=m.user_a_id JOIN users b ON b.id=m.user_b_id
       WHERE m.unmatched_at IS NULL
         AND NOT ${FLAG_SQL('a.is_test_bot')}
         AND NOT ${FLAG_SQL('b.is_test_bot')}`),
    C(`SELECT COUNT(*) n FROM users u WHERE ${FLAG_SQL('u.is_test_bot')}`),
  ]);
  // 155/KI49: BugCluster per Fingerprint (s. bugClusters155).
  // Gebundener Scan der neuesten offenen Meldungen; Titel/Text
  // bleiben serverseitig, raus gehen nur Fingerprint+Zaehler.
  // truncated ehrlich melden statt Teilzahlen als Gesamt zu
  // verkaufen. Fehler -> null (UI zeigt "nicht verfuegbar").
  let bugClusters = null, bugClusterScan = null;
  try {
    const LIMIT155 = 2000;
    const rows = await all(env,
      `SELECT b.id,b.user_id,u.id AS reporter_id,u.is_test_bot,
              b.category,b.title,
              substr(COALESCE(b.description,''),1,1200) AS description,
              b.app_version,b.platform,b.status,b.created_at
       FROM support_bug_reports b LEFT JOIN users u ON u.id=b.user_id
       WHERE ${openSt('b.status')}
       ORDER BY b.id DESC LIMIT ${LIMIT155 + 1}`);
    const truncated = rows.length > LIMIT155;
    const scanned = truncated ? rows.slice(0, LIMIT155) : rows;
    bugClusters = await bugClusters155(scanned);
    bugClusterScan = { scanned: scanned.length, limit: LIMIT155,
      truncated,
      note: truncated
        ? 'Nur die neuesten ' + LIMIT155 + ' offenen Meldungen gescannt, Cluster-Zahlen sind ein Ausschnitt.'
        : 'Alle offenen Meldungen gescannt.' };
  } catch { bugClusters = null; bugClusterScan = null; }
  let auditByAction = null, auditLastAt = null;
  try {
    const rows = await all(env,
      `SELECT action, COUNT(*) AS n, MAX(created_at) AS last_at
       FROM admin_audit
       WHERE julianday(created_at)>=julianday('now','-7 days')
       GROUP BY action ORDER BY n DESC LIMIT 8`);
    auditByAction = rows.map((r) => ({ action: safeAltKind(r.action),
      count_7d: Number.isSafeInteger(Number(r.n)) ? Number(r.n) : null,
      last_at: r.last_at || null }));
    const last = await first(env,
      'SELECT MAX(created_at) AS last_at FROM admin_audit');
    auditLastAt = last?.last_at || null;
  } catch { auditByAction = null; }
  const firewall = await firewallStatus(env).catch(() => null);
  return json(200, { ok: true, source: 'database',
    generated_at: nowIso(),
    note: 'Nur echte DB-Zahlen. null = nicht verfuegbar, keine erfundene 0. Test-Bots getrennt, keine Inhalte/IPs/Adressen.',
    moderation: { reports_open: reportsOpen,
      chat_room_reports_open: roomReportsOpen,
      live_reports_7d: liveReports7d,
      warnings_active: warningsActive, warnings_30d: warnings30d,
      strikes_active: strikesActive, appeals_open: appealsOpen,
      banned_real: banned, suspended_real: suspended,
      support_open: supportOpen },
    security: { unverified_real: unverified,
      deactivated_real: deactivated, moderators,
      foreign_admin_flags: foreignAdmin,
      foreign_admin_mode_on: foreignMode,
      login_attempts_24h: login24h,
      active_sessions_real: sessionsActive,
      admin_add_possible: false,
      admin_note: 'Admin hinzufuegen geht nicht: nur Haupt-Admin MrFlammenfurz. Moderator hinzufuegen/entfernen geht ueber Nutzer verwalten (Rang user/moderator).',
      firewall },
    audit: { total: auditTotal, last_24h: audit24h, last_7d: audit7d,
      last_at: auditLastAt, by_action_7d: auditByAction },
    kennzahlen: { users_real: usersReal, verified_real: verifiedReal,
      test_bots: testBots, live_now: liveNow,
      matches_active: matchesActive },
    bug_clusters: bugClusters,
    bug_cluster_scan: bugClusterScan, /* 155/KI49 */
    meta: { app_version: firewall?.app_version || null,
      email_verification_ready: emailReady(env),
      real_money: { enabled: false, topup_enabled: false,
        payout_enabled: false, provider_connected: false,
        note: 'Echtgeld ist AUS: kein Zahlungsanbieter verbunden, keine Aufladung, keine Auszahlung. Coins/Diamanten sind nur App-Guthaben.' },
      premium_extras_only: true, premium_required_for_basic: false },
  });
}
async function adminKpi146(env) {
  await ensureZusatz146(env);
  const real = `NOT ${FLAG_SQL('u.is_test_bot')}`;
  const verified = `${VERIFIED_SQL('u.email_verified_at')}`;
  const [registered, verifiedN, datingProfiles, withAvatar, matchesTotal,
    matchesActive, likes, superLikes, messagesTotal, chatSenders7,
    chatSenders30, roomMessages, purchasers, premiumActive,
    referralPending, referralRewarded, cohort7, retained7, liveNow,
    supportOpen, reportsOpen, supportOpenBots, liveNowBots,
    testBots] = await Promise.all([
    safeCount146(env, `SELECT COUNT(*) n FROM users u WHERE ${real}`),
    safeCount146(env, `SELECT COUNT(*) n FROM users u WHERE ${real} AND ${verified}`),
    safeCount146(env, `SELECT COUNT(*) n FROM profiles p JOIN users u ON u.id=p.user_id
      WHERE ${real}
        AND datetime(p.dating_profile_created_at)>='2000-01-01'
        AND datetime(p.dating_profile_created_at)<=datetime('now','+5 minutes')`), /*155/12924 'true'/Muell/Zukunft ist kein Dating-Profil*/
    safeCount146(env, `SELECT COUNT(DISTINCT m.user_id) n FROM profile_media m
      JOIN users u ON u.id=m.user_id WHERE ${real}
        AND lower(trim(m.kind))='avatar'
        AND length(trim(COALESCE(m.data_base64,'')))>=16`), /*155/12925 leere/Alt-Avatar-Zeile zaehlt nicht*/
    safeCount146(env, `SELECT COUNT(*) n FROM matches m
      JOIN users a ON a.id=m.user_a_id JOIN users b ON b.id=m.user_b_id
      WHERE NOT ${FLAG_SQL('a.is_test_bot')} AND NOT ${FLAG_SQL('b.is_test_bot')}`),
    safeCount146(env, `SELECT COUNT(*) n FROM matches m
      JOIN users a ON a.id=m.user_a_id JOIN users b ON b.id=m.user_b_id
      WHERE ${TS_ABSENT_SQL('m.unmatched_at')}
        AND NOT ${FLAG_SQL('a.is_test_bot')} AND NOT ${FLAG_SQL('b.is_test_bot')}`), /*155/12930 ''/'false' ist kein Unmatch*/
    // 153/12213: Like an Bot/TEST-Ziel ist keine echte KPI,
    // beide Seiten echt (wie Matches). Match-Nachricht ebenso
    // Absender UND Empfaenger echt, sonst zaehlte Bot-Chat mit.
    safeCount146(env, `SELECT COUNT(*) n FROM swipes s
      JOIN users u ON u.id=s.from_user_id
      JOIN users t ON t.id=s.to_user_id
      WHERE ${real} AND NOT ${FLAG_SQL('t.is_test_bot')}
        AND ${FLAG_SQL('s.liked')}`),
    safeCount146(env, `SELECT COUNT(*) n FROM swipes s
      JOIN users u ON u.id=s.from_user_id
      JOIN users t ON t.id=s.to_user_id
      WHERE ${real} AND NOT ${FLAG_SQL('t.is_test_bot')}
        AND ${FLAG_SQL('s.liked')} AND ${FLAG_SQL('s.super_like')}`), /*155/12930 Super-Likes getrennt, beide Seiten echt*/
    safeCount146(env, `SELECT COUNT(*) n FROM messages m
      JOIN users u ON u.id=m.sender_id
      JOIN users r ON r.id=m.receiver_id
      WHERE ${real} AND NOT ${FLAG_SQL('r.is_test_bot')}`),
    // 155/12921: Sender nur an Bot war 'aktiver echter Sender';
    // Zukunfts-Nachrichten zaehlen nicht in 7/30 Tage.
    safeCount146(env, `SELECT COUNT(DISTINCT m.sender_id) n FROM messages m
      JOIN users u ON u.id=m.sender_id
      JOIN users r ON r.id=m.receiver_id
      WHERE ${real} AND NOT ${FLAG_SQL('r.is_test_bot')}
        AND julianday(m.created_at)>=julianday('now','-7 days')
        AND julianday(m.created_at)<=julianday('now','+5 minutes')`),
    safeCount146(env, `SELECT COUNT(DISTINCT m.sender_id) n FROM messages m
      JOIN users u ON u.id=m.sender_id
      JOIN users r ON r.id=m.receiver_id
      WHERE ${real} AND NOT ${FLAG_SQL('r.is_test_bot')}
        AND julianday(m.created_at)>=julianday('now','-30 days')
        AND julianday(m.created_at)<=julianday('now','+5 minutes')`),
    safeCount146(env, `SELECT COUNT(*) n FROM chat_room_messages m
      JOIN users u ON u.id=m.sender_id WHERE ${real}
        AND ${TS_ABSENT_SQL('m.deleted_at')}`), /*155/12921 geloeschte Raumnachrichten zaehlen nicht*/
    safeCount146(env, `SELECT COUNT(DISTINCT p.user_id) n FROM shop_purchases p
      JOIN users u ON u.id=p.user_id WHERE ${real}
        AND ${FLAG_SQL('p.applied')}`), /*155/12923 applied='true' echt, '0' nie*/
    safeCount146(env, `SELECT COUNT(DISTINCT e.user_id) n FROM user_entitlements e
      JOIN users u ON u.id=e.user_id WHERE ${real}
        AND lower(trim(e.category))='premium'
        AND ${FLAG_SQL('e.quantity')}
        AND datetime(e.expires_at)>datetime('now')`), /*155/12923 quantity='0' (Text) war >=1 in SQLite*/
    // 149/10369: Referrals ohne Bot-Seiten (Alt-Bot-Zeile
    // machte pending echt, obwohl Bots nie Referral geben).
    safeCount146(env, `SELECT COUNT(*) n FROM referrals146 r
      JOIN users a ON a.id=r.invitee_id JOIN users b ON b.id=r.inviter_id
      WHERE lower(trim(r.status))='pending' AND NOT ${FLAG_SQL('a.is_test_bot')}
        AND NOT ${FLAG_SQL('b.is_test_bot')}`),
    safeCount146(env, `SELECT COUNT(*) n FROM referrals146 r
      JOIN users a ON a.id=r.invitee_id JOIN users b ON b.id=r.inviter_id
      WHERE lower(trim(r.status))='rewarded' AND NOT ${FLAG_SQL('a.is_test_bot')}
        AND NOT ${FLAG_SQL('b.is_test_bot')}`),
    safeCount146(env, `SELECT COUNT(*) n FROM users u WHERE ${real} AND ${verified}
      AND julianday(u.created_at)<=julianday('now','-7 days')`),
    safeCount146(env, `SELECT COUNT(DISTINCT u.id) n FROM users u
      JOIN sessions s ON s.user_id=u.id WHERE ${real} AND ${verified}
        AND julianday(u.created_at)<=julianday('now','-7 days')
        AND julianday(s.last_seen_at)>=julianday('now','-7 days')
        AND julianday(s.last_seen_at)<=julianday('now','+5 minutes')`), /*155/12926 Zukunfts-Sitzung ist keine Retention*/
    // 147: test_bots_excluded galt nicht fuer Support/Reports/
    // Live - 50 Bot-Seed-Meldungen machten support_open=52.
    safeCount146(env, `SELECT COUNT(*) n FROM live_rooms r
      JOIN users u ON u.id=r.host_id WHERE ${real}
        AND r.status='live'
        AND julianday(r.heartbeat_at)>=julianday('now','-2 minutes')
        AND julianday(r.heartbeat_at)<=julianday('now','+2 minutes')`), /*155/12926 Zukunfts-Heartbeat nicht live*/
    safeCount146(env, `SELECT COUNT(*) n FROM support_bug_reports b
      LEFT JOIN users u ON u.id=b.user_id
      WHERE lower(trim(b.status)) IN ('open','offen','new','neu','reviewing')
        AND (u.id IS NULL OR NOT ${FLAG_SQL('u.is_test_bot')})
        AND trim(b.title) NOT LIKE 'Test-Bot % Meldung:%'`), /*155/12922 reviewing offen wie /admin/security, Bot-Titel getrimmt*/
    safeCount146(env, `SELECT COUNT(*) n FROM reports r
      JOIN users u ON u.id=r.reporter_id WHERE ${real}
        AND lower(trim(r.status)) IN ('open','offen','new','neu','reviewing')`), /*149+155/12922*/
    safeCount146(env, `SELECT COUNT(*) n FROM support_bug_reports b
      LEFT JOIN users u ON u.id=b.user_id
      WHERE lower(trim(b.status)) IN ('open','offen','new','neu','reviewing')
        AND ((u.id IS NOT NULL AND ${FLAG_SQL('u.is_test_bot')})
          OR trim(b.title) LIKE 'Test-Bot % Meldung:%')`), /*155/12922*/
    safeCount146(env, `SELECT COUNT(*) n FROM live_rooms r
      JOIN users u ON u.id=r.host_id
      WHERE ${FLAG_SQL('u.is_test_bot')} AND r.status='live'
        AND julianday(r.heartbeat_at)>=julianday('now','-2 minutes')
        AND julianday(r.heartbeat_at)<=julianday('now','+2 minutes')`),
    safeCount146(env, `SELECT COUNT(*) n FROM users u
      WHERE ${FLAG_SQL('u.is_test_bot')}`), /*155/12928 Bots gesamt getrennt*/
  ]);
  return json(200, { ok: true, source: 'database', test_bots_excluded: true,
    generated_at: nowIso(), /*155/12928 Stand ehrlich*/
    real_money: { enabled: false, topup_enabled: false,
      payout_enabled: false, provider_connected: false,
      note: 'Echtgeld ist AUS: kein Zahlungsanbieter verbunden.' },
    note: 'Nur echte DB-Zahlen. null = Tabelle/Wert nicht verfuegbar, keine erfundene 0. Prozent = null bei Nenner 0.',
    onboarding: { registered, verified: verifiedN,
      dating_profiles: datingProfiles, with_avatar: withAvatar,
      verified_percent: rate146(verifiedN, registered),
      dating_percent_of_verified: rate146(datingProfiles, verifiedN),
      test_bots: testBots },
    match: { matches_total: matchesTotal, matches_active: matchesActive,
      likes, super_likes: superLikes },
    chat: { match_messages: messagesTotal, room_messages: roomMessages,
      active_senders_7d: chatSenders7, active_senders_30d: chatSenders30 },
    retention: { cohort_registered_7d_ago: cohort7,
      active_last_7d: retained7,
      retention_7d_percent: rate146(retained7, cohort7),
      definition: 'Bestaetigte echte Konten, mind. 7 Tage alt, mit Sitzung (last_seen) in den letzten 7 Tagen.' },
    conversion: { purchasers, premium_active: premiumActive,
      purchaser_percent_of_verified: rate146(purchasers, verifiedN),
      premium_percent_of_verified: rate146(premiumActive, verifiedN),
      referrals_pending: referralPending,
      referrals_rewarded: referralRewarded },
    live: { live_now: liveNow, live_now_test_bots: liveNowBots },
    support: { support_open: supportOpen, reports_open: reportsOpen,
      support_open_test_bots: supportOpenBots } });
}
async function adminLive146(env, user, method, path, body) {
  if (path === '/api/admin/live' && method === 'GET') {
    let rows = null;
    try {
      rows = await all(env,
        `SELECT r.id,r.title,r.status,r.gift_coins,r.created_at,
                r.heartbeat_at,u.username AS host,
                u.is_test_bot AS host_is_test_bot,
                (julianday(r.heartbeat_at)<julianday('now','-2 minutes'))
                  AS stale,
                (SELECT COUNT(*) FROM live_participants p
                  JOIN users pu ON pu.id=p.user_id
                  WHERE p.room_id=r.id
                    AND NOT ${FLAG_SQL('pu.is_test_bot')})
                  AS participants,
                (SELECT COUNT(*) FROM live_participants p
                  JOIN users pu ON pu.id=p.user_id
                  WHERE p.room_id=r.id
                    AND ${FLAG_SQL('pu.is_test_bot')})
                  AS participants_test_bots
         FROM live_rooms r JOIN users u ON u.id=r.host_id
         WHERE r.status='live' ORDER BY r.heartbeat_at DESC LIMIT 101`);
    } catch { rows = null; }
    if (rows === null)
      return json(200, { ok: true, live_unavailable: true, rooms: [] });
    return json(200, { ok: true, truncated: rows.length > 100,
      rooms: rows.slice(0, 100).map((r) => ({ id: String(r.id),
        title: safeAltText(r.title, 120, 'Flivanto Live', 'profile'),
        host: safeAltUsername(r.host),
        host_is_test_bot: strictFlag(r.host_is_test_bot),
        // 147: Alt-Raum ohne Heartbeat ist nicht 'live jetzt'.
        stale: Number(r.stale) === 1,
        gift_coins: Math.max(0, Number(r.gift_coins) || 0),
        participants: Number(r.participants) || 0,
        participants_test_bots: Number(r.participants_test_bots) || 0,
        created_at: r.created_at, heartbeat_at: r.heartbeat_at })) });
  }
  const endMatch = /^\/api\/admin\/live\/([A-Za-z0-9_-]{1,80})\/end$/.exec(path);
  if (endMatch && method === 'POST') {
    if (hasForeignField(body, ['reason']))
      return fail(400, 'field_unsupported', 'Diese Angabe gibt es hier nicht. Live laeuft weiter.');
    let upd;
    try {
      upd = await run(env,
        `UPDATE live_rooms SET status='ended', ended_at=datetime('now')
         WHERE id=?1 AND status='live'`, endMatch[1]);
    } catch {
      return fail(503, 'live_unavailable', 'Live gerade nicht verfuegbar.',
        { retryable: true });
    }
    if (!upd.meta?.changes)
      return fail(409, 'live_not_running', 'Dieses Live laeuft nicht (mehr).');
    try { await run(env,
      'UPDATE live_participants SET publishing=0 WHERE room_id=?1',
      endMatch[1]); } catch { /* Raum ist beendet */ }
    const auditLogged = await auditSafe(env, user, 'admin_live_end', null,
      { room_id: endMatch[1] });
    return json(200, { ok: true, ended: true, audit_logged: auditLogged });
  }
  return fail(404, 'not_found', 'Nicht gefunden.');
}
async function adminFlags146(env, user, method, body) {
  await ensureZusatz146(env);
  if (method === 'GET') {
    // 147: nur eingebaute Flags (s. ownFeatureFlags146).
    const keys = Object.keys(FLAG_DEFAULTS146).sort();
    const flags = [];
    const userIds = await all(env,
      `SELECT u.id FROM users u WHERE NOT ${FLAG_SQL('u.is_test_bot')}
         AND ${VERIFIED_SQL('u.email_verified_at')}`).catch(() => []);
    for (const key of keys) {
      const flag = await flagRow146(env, key);
      let assignedB = 0;
      for (const u of userIds) {
        const bucket = parseInt(
          (await sha256hex(`${key}:${u.id}`)).slice(0, 8), 16) % 100;
        if (flag.enabled && bucket < flag.rollout_percent) assignedB++;
      }
      flags.push({ ...flag, assigned_b: assignedB,
        assigned_a: userIds.length - assignedB,
        assigned_total: userIds.length });
    }
    return json(200, { ok: true, flags,
      note: 'assigned_a/b sind echte bestaetigte Konten ohne Test-Bots, stabil per Hash zugeordnet.' });
  }
  if (method === 'POST') {
    if (hasForeignField(body, ['key', 'enabled', 'rollout_percent', 'description'])
        || !isStr(body.key) || !/^[a-z][a-z0-9_]{1,60}$/.test(body.key)
        || typeof body.enabled !== 'boolean'
        || !Number.isSafeInteger(body.rollout_percent)
        || body.rollout_percent < 0 || body.rollout_percent > 100
        || (body.description !== undefined && !isStr(body.description)))
      return fail(400, 'invalid_flag',
        'Flag braucht key, enabled (an/aus) und rollout_percent 0–100. Es wurde nichts geaendert.');
    // 147: Unbekanntes Flag wuerde Nutzern als aktiv gezeigt,
    // obwohl keine Funktion dahinter steckt - ehrlich 400.
    if (!FLAG_DEFAULTS146[body.key])
      return fail(400, 'unknown_flag',
        'Dieses Feature gibt es nicht. Eingebaute Flags: '
        + Object.keys(FLAG_DEFAULTS146).sort().join(', ')
        + '. Es wurde nichts geaendert.');
    await run(env,
      `INSERT INTO feature_flags146(key,enabled,rollout_percent,description,updated_by,updated_at)
       VALUES(?1,?2,?3,?4,?5,?6)
       ON CONFLICT(key) DO UPDATE SET enabled=excluded.enabled,
         rollout_percent=excluded.rollout_percent,
         description=excluded.description, updated_by=excluded.updated_by,
         updated_at=excluded.updated_at`,
      body.key, body.enabled ? 1 : 0, body.rollout_percent,
      String(body.description || '').slice(0, 200), user.id, nowIso());
    const auditLogged = await auditSafe(env, user, 'feature_flag_set', null,
      { key: body.key, enabled: body.enabled,
        rollout_percent: body.rollout_percent });
    return json(200, { ok: true, audit_logged: auditLogged,
      flag: await flagRow146(env, body.key) });
  }
  return fail(404, 'not_found', 'Nicht gefunden.');
}
async function retentionRun146(env, user) {
  await ensureZusatz146(env);
  const jobs = [
    ['sessions_expired_7d',
      `DELETE FROM sessions WHERE julianday(expires_at) IS NOT NULL
         AND julianday(expires_at)<julianday('now','-7 days')`],
    ['email_tokens_30d',
      `DELETE FROM email_tokens
        WHERE (used_at IS NOT NULL AND julianday(used_at)<julianday('now','-30 days'))
           OR (julianday(expires_at) IS NOT NULL
               AND julianday(expires_at)<julianday('now','-30 days'))`],
    ['rate_limits_7d',
      `DELETE FROM rate_limits WHERE window_start>1000000000
         AND window_start<CAST(strftime('%s','now') AS INTEGER)-604800`],
    ['live_signals_7d',
      `DELETE FROM live_signals
        WHERE julianday(created_at)<julianday('now','-7 days')`],
    ['referrals_pending_180d',
      `DELETE FROM referrals146 WHERE status='pending'
         AND julianday(created_at)<julianday('now','-180 days')`],
    // 153/12268: fehlten im Lauf, obwohl Fristen versprochen
    // waren (Bestaetigungs-Links, Legacy-Zaehler).
    ['email_verification_tokens_30d',
      `DELETE FROM email_verification_tokens
        WHERE (used_at IS NOT NULL AND julianday(used_at)<julianday('now','-30 days'))
           OR (julianday(expires_at) IS NOT NULL
               AND julianday(expires_at)<julianday('now','-30 days'))`],
    ['rate_limit_counters_7d',
      `DELETE FROM rate_limit_counters
        WHERE julianday(window_start) IS NOT NULL
          AND julianday(window_start)<julianday('now','-7 days')`],
  ];
  const deleted = {}, unavailable = [];
  for (const [name, sql] of jobs) {
    try {
      const r = await run(env, sql);
      deleted[name] = Number(r.meta?.changes) || 0;
    } catch { deleted[name] = null; unavailable.push(name); }
  }
  const auditLogged = user
    ? await auditSafe(env, user, 'retention_run', null, { deleted }) : false;
  return json(200, { ok: true, deleted, unavailable,
    retention: RETENTION146, audit_logged: auditLogged });
}
async function adminErrorMonitoring146(env) {
  await ensureSupportTables(env);
  // 149/10361: Alias-Kategorien/Titel/Kopf wie Support-Filter
  // (fehler_liste & Co. fehlten), Status kanonisch (offen=open),
  // Bot-Meldungen getrennt + 🤖-Flag, keine Inhalte.
  const where149 = `(lower(trim(b.category)) IN
      ('fehlerdatei','fehlerliste','fehler_datei','fehler_liste',
       'fehler-liste','fehler-datei','fehler datei','fehler liste',
       'errorlog','error_log','error-log','fehlerlog','fehler_log',
       'fehler-log')
     OR lower(trim(b.title)) LIKE 'fehlerdatei%'
     OR lower(trim(b.title)) LIKE 'fehlerliste%'
     OR lower(trim(b.title)) LIKE 'flivanto fehlerdatei%'
     OR lower(trim(b.description)) LIKE 'flivanto fehlerdatei%')`;
  const rows149 = await all(env,
    `SELECT b.id,b.status,b.category,b.app_version,b.platform,
            b.created_at,u.is_test_bot
     FROM support_bug_reports b LEFT JOIN users u ON u.id=b.user_id
     WHERE ${where149} ORDER BY b.id DESC LIMIT 1001`).catch(() => null);
  if (rows149 === null)
    return json(200, { ok: true, source: 'support_bug_reports',
      fehlerdatei_total: null, by_status: {}, latest: [],
      note: 'Fehler-Monitoring gerade nicht verfuegbar, keine erfundene 0.' });
  const byStatus = {};
  let botTotal149 = 0;
  for (const r of rows149) {
    const k = supportStatusKey(r.status) || 'unknown';
    byStatus[k] = (byStatus[k] || 0) + 1;
    if (strictFlag(r.is_test_bot)) botTotal149++;
  }
  return json(200, { ok: true, source: 'support_bug_reports',
    fehlerdatei_total: rows149.length > 1000 ? null : rows149.length,
    fehlerdatei_truncated: rows149.length > 1000,
    fehlerdatei_test_bots: botTotal149,
    by_status: byStatus,
    latest: rows149.slice(0, 20).map((r) => ({ id: r.id,
      status: supportStatusKey(r.status) || 'unknown',
      is_test_bot: strictFlag(r.is_test_bot),
      app_version: supportAppVersion145(r.app_version),
      platform: supportPlatform145(r.platform),
      created_at: r.created_at })),
    note: 'Nur Zaehlung/Metadaten, keine privaten Inhalte. Fehlerdatei entsteht lokal auf dem Geraet und wird nur per Knopf an den Support gesendet.' });
}

function adminUserView(u, actor) {
  // Admin list: no email/city/birthdate/wallet sums of others by default.
  // Snapshot 26: is_main_admin only for superadmins (like legacy), so a
  // plain admin cannot single out the main admin from the user list.
  return {
    id: u.id, username: safeAltUsername(u.username) || 'entfernter-nutzer',
    display_name: safeDisplayName(u), role: roleOf(u),
    is_test_bot: strictFlag(u.is_test_bot), // 121/7566 nur Admin-Liste
    ...(actor && roleOf(actor) === 'superadmin' ? { is_main_admin: isMainAdmin(u) } : {}),
    // 91/4568: '0'/'false' ist weder Bann noch Verifiziert.
    is_banned: strictFlag(u.is_banned),
    email_verified: verifiedAt(u),
    created_at: u.created_at,
  };
}
async function adminTarget(env, actor, id) {
  if (!Number.isSafeInteger(Number(id)) || Number(id) <= 0)
    return { error: fail(404, 'not_found', 'Nutzer nicht gefunden.') };
  const target = await first(env, 'SELECT * FROM users WHERE id=?1', Number(id));
  if (!target) return { error: fail(404, 'not_found', 'Nutzer nicht gefunden.') };
  if (isMainAdminName(target) && actor.id !== target.id) return { error: fail(403, 'main_admin_protected', 'Haupt-Admin ist geschützt.') }; // 153/12204 nie Ban, auch ohne Flag/Rolle
  if (actor.id !== target.id && ROLES[roleOf(actor)] <= ROLES[roleOf(target)]) {
    return { error: fail(403, 'rank_too_low', 'Nur gegen niedrigere Ränge möglich.') };
  }
  return { target };
}


// ---------- Spielraeume ohne Live (Snapshot 50 KI7 + 51 KI4) ----------
// Warteraum + Beitritt per Raum/Code + Zuschauer + Spiel-Chat +
// KI-Fueller + Spiel-Engine (game-engine.js, nur Mensch aergere dich
// nicht + Vier gewinnt 'vier-gewinnt' + Tic-Tac-Toe 'tic-tac-toe',
// je 2 Spieler, Zug = Spalte 0-6 bzw. Feld Reihe/Spalte 0-2):
// Spielzuege/Punkte/Runden/Gewinner serverseitig, Bots Tim/Lisa
// (Standard normal = normaler Spieler) ziehen selbst, ein Mensch
// kann einen Bot-Platz mitten im Spiel uebernehmen (Sitz-Zustand
// inkl. Punkte/Hand/Zug bleibt), Chat + Spiel-Texte moderiert.
// KI-Fueller sind KEINE Fake-Menschen: keine user_id, kein Profil,
// in jeder Antwort is_ai:true + "Bot Tim (Computer)" usw.
// Kommt ein Mensch dazu, ersetzt er einen KI-Platz (auch mitten im
// Spiel): ai_fillers-1, Raumstatus/Chat/Mitglieder bleiben, der
// uebernommene Platz steht als ai_slot am Mitglied (Zustand/Punkte
// des Platzes bleiben damit zuordenbar, sobald die Spiel-Engine
// an diese Raeume angebunden ist).
// KI-Staerke: Standard "normal" = normales Spielerniveau wie jeder
// andere Spieler; erlaubt nur leicht|normal, keine ueberstarke KI.
const AI_STRENGTHS = ['leicht', 'normal'];
// Snapshot 51 (KI5, 541-550): Katalog-Grenzen auch serverseitig.
// Vorher nahm die API jedes game_type-Muster an (z. B. "gibtsnicht")
// und z. B. Schach mit max_players=20/19 Bots, obwohl das Spiel nur
// zu zweit geht. Aktiv: Mensch aergere dich nicht (Snapshot 55) und
// Vier gewinnt (Snapshot 56) und Tic-Tac-Toe (Snapshot 57, KI4,
// Aufgaben 1131-1140, genau 2 Spieler: Mensch+Mensch oder
// Mensch+Bot Tim/Lisa, Bot-Platz uebernehmbar, Punkte serverseitig).
const GAME_ROOM_CATALOG = {
  // Snapshot 57 (KI8): Allowlist der Spielraeume - NUR Mensch
  // aergere dich nicht, Vier gewinnt und Tic-Tac-Toe. Alles andere
  // (auch wenn die Engine es je wieder kennt) wird ehrlich
  // abgelehnt. Tic-Tac-Toe geht erst, wenn die Engine es wirklich
  // kann (canonicalGameType prueft ENGINE_GAMES) - kein Warteraum,
  // der nie startet.
  // Snapshot 58 (KI8, 1271): Kniffel als 4. Spiel (2-4 wie Engine),
  // gleiche Regel: erst spielbar, wenn ENGINE_GAMES es wirklich kann.
  ludo:[2,4],
  'vier-gewinnt':[2,2],
  'tic-tac-toe':[2,2],
  kniffel:[2,4],
  // Snapshot 59 (KI9, 1381): Mau-Mau als 5. Spiel in der Allowlist.
  // Spielergrenzen kommen unten aus der Engine (gameBounds), der
  // Katalogwert ist nur Fallback, falls die Engine keine nennt.
  'mau-mau':[2,4],
  // Snapshot 60 (KI8, 1471): Domino als 6. Spiel in der Allowlist.
  // Gleiche Regel: erst spielbar, wenn ENGINE_GAMES es wirklich
  // kann (canonicalGameType) - kein Fake-Warteraum ohne Engine.
  domino:[2,4],
  // Snapshot 61 (KI8, 1571): Memory als 7. Spiel in der Allowlist.
  // Gleiche Regel: erst spielbar, wenn ENGINE_GAMES es wirklich
  // kann (canonicalGameType) - kein Fake-Warteraum ohne Engine.
  // Grenzen kommen aus der Engine (gameBounds), [2,4] nur Fallback.
  memory:[2,4],
  // Snapshot 62 (KI4, 1631): Quiz als 8. Spiel in der Allowlist.
  // Gleiche Regel: erst spielbar, wenn ENGINE_GAMES es wirklich
  // kann (canonicalGameType) - kein Fake-Warteraum ohne Engine.
  // Grenzen kommen aus der Engine (gameBounds), [2,4] nur Fallback.
  quiz:[2,4],
};
const GAME_TYPE_ALIASES = { tictactoe: 'tic-tac-toe', tic_tac_toe: 'tic-tac-toe',
  maumau: 'mau-mau', mau_mau: 'mau-mau' };
// Engine-Grenzen gewinnen ueber den Katalog-Fallback, damit ein
// neues Spiel (Mau-Mau) nicht an einer veralteten Zahl scheitert.
function gameBounds(gameType) {
  const canon = GAME_TYPE_ALIASES[gameType] || gameType;
  const meta = ENGINE_GAMES[gameType] || ENGINE_GAMES[canon] || {};
  const cat = GAME_ROOM_CATALOG[canon] || [2, 4];
  const min = Number.isSafeInteger(meta.min) ? meta.min : cat[0];
  const max = Number.isSafeInteger(meta.max) ? meta.max : cat[1];
  return [Math.min(min, max), Math.max(min, max)];
}
function canonicalGameType(raw) {
  if (!isStr(raw)) return null;
  const canon = GAME_TYPE_ALIASES[raw.trim().toLowerCase()] || raw.trim().toLowerCase();
  if (!GAME_ROOM_CATALOG[canon]) return null;
  if (ENGINE_GAMES[canon]) return canon;
  // Engine darf Tic-Tac-Toe auch ohne Bindestriche fuehren.
  if (canon === 'tic-tac-toe' && ENGINE_GAMES.tictactoe) return 'tictactoe';
  return null;
}
const availableGameTypes = () => Object.keys(GAME_ROOM_CATALOG)
  .map((t) => canonicalGameType(t)).filter(Boolean);
const invalidGameFail = () => fail(400, 'invalid_game',
  'Dieses Spiel ist gerade nicht spielbar. Aktiv sind nur: '
  + availableGameTypes().map((t) => ENGINE_GAMES[t].title).join(', ') + '.');
// 109/6367: client_room_id/client_msg_id gleich im CREATE -
// frische Tabelle ohne sie + Heilung nur bei Alt-Tabelle gab
// beim allerersten Spielraum ehrlich-aber-falsch 503.
const GAME_ROOM_DDL = [
  `CREATE TABLE IF NOT EXISTS game_rooms(id INTEGER PRIMARY KEY AUTOINCREMENT,host_id INTEGER NOT NULL REFERENCES users(id) ON DELETE CASCADE,game_type TEXT NOT NULL,title TEXT NOT NULL DEFAULT '',visibility TEXT NOT NULL DEFAULT 'code' CHECK(visibility IN ('public','code')),join_code TEXT NOT NULL UNIQUE,status TEXT NOT NULL DEFAULT 'waiting' CHECK(status IN ('waiting','playing','ended')),max_players INTEGER NOT NULL DEFAULT 4,ai_fillers INTEGER NOT NULL DEFAULT 0,ai_strength TEXT NOT NULL DEFAULT 'normal' CHECK(ai_strength IN ('leicht','normal')),created_at TEXT NOT NULL DEFAULT (datetime('now')),updated_at TEXT NOT NULL DEFAULT (datetime('now')),started_at TEXT,ended_at TEXT,client_room_id TEXT)`,
  `CREATE TABLE IF NOT EXISTS game_room_members(room_id INTEGER NOT NULL REFERENCES game_rooms(id) ON DELETE CASCADE,user_id INTEGER NOT NULL REFERENCES users(id) ON DELETE CASCADE,role TEXT NOT NULL DEFAULT 'player' CHECK(role IN ('player','spectator')),ai_slot INTEGER,joined_at TEXT NOT NULL DEFAULT (datetime('now')),PRIMARY KEY(room_id,user_id))`,
  `CREATE TABLE IF NOT EXISTS game_room_messages(id INTEGER PRIMARY KEY AUTOINCREMENT,room_id INTEGER NOT NULL REFERENCES game_rooms(id) ON DELETE CASCADE,user_id INTEGER REFERENCES users(id) ON DELETE CASCADE,kind TEXT NOT NULL DEFAULT 'chat' CHECK(kind IN ('chat','system')),body TEXT NOT NULL,created_at TEXT NOT NULL DEFAULT (datetime('now')),client_msg_id TEXT)`,
  `CREATE INDEX IF NOT EXISTS idx_game_room_messages_room ON game_room_messages(room_id,id)`,
  `CREATE INDEX IF NOT EXISTS idx_game_rooms_status ON game_rooms(status,visibility,id)`,
  // Snapshot 51: Engine-Zustand je Raum (Sitze/Punkte/Runde/Gewinner),
  // version fuer optimistisches Sperren bei gleichzeitigen Zuegen.
  `CREATE TABLE IF NOT EXISTS game_room_state(room_id INTEGER PRIMARY KEY REFERENCES game_rooms(id) ON DELETE CASCADE,state TEXT NOT NULL,version INTEGER NOT NULL DEFAULT 1,updated_at TEXT NOT NULL DEFAULT (datetime('now')))`,
];
// Snapshot 52 (KI7): wie Router-Compat je DB-Objekt statt global.
const gameTablesByDb = new WeakMap();
function ensureGameTables(env) {
  if (!env?.DB) throw new Error('db_unavailable'); // 97/5165
  let gameTablesReady = gameTablesByDb.get(env.DB);
  if (!gameTablesReady) {
    gameTablesReady = (async () => {
      // 105: 1 Probe; GAME_ROOM_DDL nur fuer echt Fehlendes,
      // gesund 0 Writes statt ~10 DDL je kaltem Request.
      const probe = await schemaProbe105(env, ['game_rooms', 'game_room_members',
        'game_room_messages', 'game_room_state', 'idx_game_room_messages_room',
        'idx_game_rooms_status', 'idx_game_rooms_client', 'idx_game_room_msg_client',
        'idx_game_rooms_one_active_host130']);
      const ddl = [];
      for (const sql of GAME_ROOM_DDL) {
        const m = /CREATE (?:UNIQUE )?INDEX IF NOT EXISTS (\w+)|CREATE TABLE IF NOT EXISTS (\w+)/.exec(sql);
        const name = (m && (m[1] || m[2]) || '').toLowerCase();
        const exists = m && m[1] ? probe.indexes.has(name) : probe.tables.has(name);
        if (!exists) ddl.push({ sql, optional: !!(m && m[1]) });
      }
      await runDdl105(env, ddl);
      // Altbestand: game_room_messages.user_id war NOT NULL und ohne
      // kind - fuer System-Nachrichten (user_id NULL) einmal umbauen.
      const cols = probe.tables.get('game_room_messages') || [];
      const uid = cols.find((c) => c.name === 'user_id');
      if (uid && uid.notnull) {
        await run(env, 'ALTER TABLE game_room_messages RENAME TO game_room_messages_old51');
        await run(env, `CREATE TABLE game_room_messages(id INTEGER PRIMARY KEY AUTOINCREMENT,room_id INTEGER NOT NULL REFERENCES game_rooms(id) ON DELETE CASCADE,user_id INTEGER REFERENCES users(id) ON DELETE CASCADE,kind TEXT NOT NULL DEFAULT 'chat' CHECK(kind IN ('chat','system')),body TEXT NOT NULL,created_at TEXT NOT NULL DEFAULT (datetime('now')),client_msg_id TEXT)`);
        await run(env, `INSERT INTO game_room_messages(id,room_id,user_id,kind,body,created_at)
          SELECT id,room_id,user_id,'chat',body,created_at FROM game_room_messages_old51`);
        await run(env, 'DROP TABLE game_room_messages_old51');
        await run(env, 'CREATE INDEX IF NOT EXISTS idx_game_room_messages_room ON game_room_messages(room_id,id)');
      }
      const heal = [];
      if (probe.tables.has('game_room_messages') && !(uid && uid.notnull)
          && !cols.some((c) => c.name === 'kind'))
        heal.push({ sql: "ALTER TABLE game_room_messages ADD COLUMN kind TEXT NOT NULL DEFAULT 'chat'" });
      const roomCols = probe.tables.get('game_rooms') || [];
      if (probe.tables.has('game_rooms') && !roomCols.some((c) => c.name === 'client_room_id'))
        heal.push({ sql: 'ALTER TABLE game_rooms ADD COLUMN client_room_id TEXT' });
      if (!probe.indexes.has('idx_game_rooms_client'))
        heal.push({ optional: true, sql: `CREATE UNIQUE INDEX IF NOT EXISTS idx_game_rooms_client
        ON game_rooms(host_id, client_room_id) WHERE client_room_id IS NOT NULL` });
      if (probe.tables.has('game_room_messages') && !cols.some((c) => c.name === 'client_msg_id'))
        heal.push({ sql: 'ALTER TABLE game_room_messages ADD COLUMN client_msg_id TEXT' });
      if (!probe.indexes.has('idx_game_room_msg_client'))
        heal.push({ optional: true, sql: `CREATE UNIQUE INDEX IF NOT EXISTS idx_game_room_msg_client
        ON game_room_messages(room_id, user_id, client_msg_id) WHERE client_msg_id IS NOT NULL` });
      // 130/KI6 (8451): genau 1 aktiver Host-Raum, auch bei
      // parallelem Erstellen (2 Tabs/Geraete). Optional: bei
      // Alt-Duplikaten mit anderen Spielern schlaegt der Index
      // fehl, Create raeumt dann erst eigene Nur-Host-Raeume weg
      // und meldet sonst ehrlich 409 statt eines zweiten Raums.
      if (!probe.indexes.has('idx_game_rooms_one_active_host130'))
        heal.push({ optional: true, sql: `CREATE UNIQUE INDEX IF NOT EXISTS idx_game_rooms_one_active_host130
        ON game_rooms(host_id) WHERE status IN ('waiting','playing')` });
      await runDdl105(env, heal);
    })()
      .catch((e) => { gameTablesByDb.delete(env.DB); throw e; });
    gameTablesByDb.set(env.DB, gameTablesReady);
  }
  return gameTablesReady;
}
const joinCode = () => {
  const alphabet = 'ABCDEFGHJKMNPQRSTUVWXYZ23456789'; // ohne 0/O/1/I/L
  // Snapshot 52 (KI7): Rejection-Sampling statt Modulo-Bias.
  const limit = 256 - (256 % alphabet.length); let out = '';
  while (out.length < 6) {
    for (const b of crypto.getRandomValues(new Uint8Array(12))) {
      if (b < limit && out.length < 6) out += alphabet[b % alphabet.length];
    }
  }
  return out;
};
function aiStrengthOf(body, fallback = 'normal') {
  const v = body.ai_strength == null ? fallback : body.ai_strength;
  return AI_STRENGTHS.includes(v) ? v : null; // 'stark' ehrlich abgelehnt
}

// ----- Engine-Anbindung (Snapshot 51, KI4) -----
async function loadGameState(env, roomId) {
  const row = await first(env, 'SELECT state,version FROM game_room_state WHERE room_id=?1', roomId);
  return row ? { st: parseState(row.state), version: row.version } : null;
}
async function systemMessage(env, roomId, body) {
  try {
    await run(env, `INSERT INTO game_room_messages(room_id,user_id,kind,body) VALUES(?1,NULL,'system',?2)`, roomId, body);
  } catch { /* System-Nachricht darf nie einen Zug kippen */ }
}
const seatOfUser = (st, userId) => st?.players.find((x) => !x.is_ai && x.user_id === userId) || null;
// Host darf Runden weiterklicken; ist der Host kein Spieler (Zuschauer),
// darf es ein sitzender Mensch, damit das Spiel nicht haengt.
function canAdvance(room, st, user) {
  if (room.host_id === user.id) return true;
  return !!seatOfUser(st, user.id) && !st.players.some((x) => !x.is_ai && x.user_id === room.host_id);
}
// Zustand versioniert speichern; Raumstatus bei Spielende mitziehen.
// Gibt false bei Versionskonflikt (Aufrufer laedt neu und versucht es).
async function saveGameState(env, room, st, version, ended) {
  const res = await run(env,
    `UPDATE game_room_state SET state=?1,version=version+1,updated_at=?2 WHERE room_id=?3 AND version=?4`,
    JSON.stringify(st), nowIso(), room.id, version);
  if (!res.meta?.changes) return false;
  const bots = st.players.filter((x) => x.is_ai && !x.left).length;
  if (ended) {
    await run(env, `UPDATE game_rooms SET status='ended',ended_at=?1,updated_at=?1,ai_fillers=?2 WHERE id=?3 AND status='playing'`,
      nowIso(), bots, room.id);
    const w = st.players.find((x) => x.seat === st.winner_seat);
    await systemMessage(env, room.id, w
      ? `🏆 Spiel beendet – Gewinner: ${w.display_name || w.username}${w.is_ai ? ' (KI)' : ''} mit ${st.scores?.[w.seat] || 0} Punkten.`
      : '🏁 Spiel beendet.');
  } else {
    await run(env, 'UPDATE game_rooms SET ai_fillers=?1,updated_at=?2 WHERE id=?3', bots, nowIso(), room.id);
  }
  return true;
}
// Mutation mit Retry: laden -> fn(st) -> Bots ziehen -> versioniert
// speichern. fn gibt {error:{status,code,error}} oder {result,ended}.
async function mutateGameState(env, room, fn, expectedVersion = null) {
  for (let attempt = 0; attempt < 4; attempt++) {
    const loaded = await loadGameState(env, room.id);
    if (!loaded) return { error: { status: 409, code: 'game_not_started', error: 'Das Spiel wurde noch nicht gestartet.' } };
    // Snapshot 71 (KI8, 2574): Zug mit erwarteter Version (Reload/
    // Zurueck sendet denselben Zug erneut) wird bei veraendertem
    // Stand ehrlich 409 statt doppelt zu ziehen/wuerfeln.
    if (expectedVersion !== null && loaded.version !== expectedVersion)
      return { error: { status: 409, code: 'state_conflict', error: 'Spielstand hat sich geändert – dieser Zug wurde schon ausgeführt oder ist veraltet. Bitte Stand aktualisieren.' } };
    const out = fn(loaded.st);
    if (out?.error) return out;
    let ended = out?.ended || out?.result?.status === 'ended';
    let botMoves = [];
    if (!ended) {
      const bots = runBots(loaded.st, room.ai_strength || 'normal');
      botMoves = bots.moves;
      if (bots.status === 'ended') ended = true;
    }
    if (out?.tickOnly && !botMoves.length && !ended) {
      return { ...out, ended, bot_moves: botMoves, st: loaded.st }; // kein Schreiben ohne Bot-Zug
    }
    if (await saveGameState(env, room, loaded.st, loaded.version, ended)) {
      return { ...out, ended, bot_moves: botMoves, st: loaded.st };
    }
  }
  return { error: { status: 409, code: 'state_conflict', error: 'Spielstand hat sich geändert – bitte nochmal tippen.' } };
}

async function gameRoomView(env, room, viewer) {
  /*153/11952 Mitglieder/Host: profile_media-ETag frisch dazu
    (users-Kopie kann alt/fehlen); Alt-DB ohne Tabelle faellt
    ehrlich auf die Kopie zurueck statt Raum zu kippen. */
  const members = await all(env,
    `SELECT m.user_id,m.role,m.ai_slot,m.joined_at,u.username,u.display_name,u.avatar_url,u.is_test_bot,pm153.etag AS _avatar_etag153
     FROM game_room_members m JOIN users u ON u.id=m.user_id
     LEFT JOIN profile_media pm153 ON pm153.user_id=u.id AND pm153.kind='avatar'
     WHERE m.room_id=?1 ORDER BY CASE m.role WHEN 'player' THEN 0 ELSE 1 END, m.joined_at, m.user_id`,
    room.id).catch(() => all(env,
    `SELECT m.user_id,m.role,m.ai_slot,m.joined_at,u.username,u.display_name,u.avatar_url,u.is_test_bot,NULL AS _avatar_etag153
     FROM game_room_members m JOIN users u ON u.id=m.user_id
     WHERE m.room_id=?1 ORDER BY CASE m.role WHEN 'player' THEN 0 ELSE 1 END, m.joined_at, m.user_id`,
    room.id));
  const mine = members.find((m) => m.user_id === viewer.id) || null;
  // Snapshot 69 (KI8, 2374): Block galt nur gegen den Host - ein von
  // mir blockierter Mitspieler/Zuschauer stand weiter in der Liste.
  let blockedIds = new Set();
  try {
    const bl = await all(env,
      `SELECT blocked_id AS id FROM blocks WHERE blocker_id=?1
       UNION SELECT blocker_id AS id FROM blocks WHERE blocked_id=?1`, viewer.id);
    blockedIds = new Set(bl.map((x) => x.id));
  } catch { /* ohne Block-Tabelle keine Filterung */ }
  const visibleMembers = members.filter((m) =>
    m.user_id === viewer.id || m.user_id === room.host_id || !blockedIds.has(m.user_id));
  const players = members.filter((m) => m.role === 'player').length;
  const loaded = room.status === 'waiting' ? null : await loadGameState(env, room.id);
  const st = loaded?.st || null;
  const mySeat = st ? seatOfUser(st, viewer.id) : null;
  const stateView = st ? gameView(st, mySeat?.seat ?? '', room.status, canAdvance(room, st, viewer)) : null;
  // Bots: im Spiel echte Sitze aus dem Engine-Zustand (Punkte inklusive),
  // im Warteraum die geplanten KI-Fueller (Bot Tim, Bot Lisa, ...).
  const ai = st
    ? st.players.filter((x) => x.is_ai).map((x) => ({
        user_id: null, username: null, display_name: `${x.display_name} (Computer)`,
        role: 'player', is_ai: true, is_test_bot: false, ai_strength: room.ai_strength, is_host: false,
        seat: x.seat, score: Number(st.scores?.[x.seat] || 0), left: !!x.left,
      }))
    : Array.from({ length: room.ai_fillers }, (_, i) => ({
        user_id: null, username: null, display_name: `${BOT_NAMES[i] || `Bot ${i + 1}`} (Computer)`,
        role: 'player', is_ai: true, is_test_bot: false, ai_strength: room.ai_strength, is_host: false,
        seat: `ai-${i + 1}`, score: null,
      }));
  return {
    id: room.id, game_type: room.game_type, title: safeRoomTitle(room.title),
    visibility: room.visibility, status: room.status,
    waiting_room: room.status === 'waiting',
    max_players: room.max_players, players, spectators: members.length - players,
    ai_fillers: room.ai_fillers, ai_strength: room.ai_strength,
    host_id: room.host_id, is_host: room.host_id === viewer.id,
    host_avatar_url: (() => { const h153 = members.find((m) => m.user_id === room.host_id) || {};
      return avatarUrlFromMedia153(h153.username, h153._avatar_etag153, h153.avatar_url); })(), /*153/11952*/
    my_role: mine ? mine.role : null, my_user_id: viewer.id,
    // Code nur fuer Mitglieder (zum Weitergeben), nie in Listen/oeffentlich.
    ...(mine ? { join_code: room.join_code } : {}),
    members: visibleMembers.map((m) => {
      const seat = st ? seatOfUser(st, m.user_id) : null;
      return {
        user_id: m.user_id, username: safeAltUsername(m.username), display_name: safeDisplayName(m), avatar_url: avatarUrlFromMedia153(m.username, m._avatar_etag153, m.avatar_url), /*153/11952*/
        role: m.role, is_ai: false, is_test_bot: strictFlag(m.is_test_bot), is_host: m.user_id === room.host_id, // 128
        ai_slot: m.ai_slot ?? null, joined_at: m.joined_at,
        seat: seat?.seat ?? null, score: seat ? Number(st.scores?.[seat.seat] || 0) : null,
      };
    }).concat(ai),
    // Engine-Stand: Zuege (actions), Punkte, Runde, Gewinner, Rangliste.
    game: canonicalGameType(room.game_type)
      ? { type: canonicalGameType(room.game_type), ...ENGINE_GAMES[canonicalGameType(room.game_type)] }
      : { type: room.game_type },
    state: stateView,
    // Snapshot 71 (2574): Version fuer expected_version beim Zug.
    state_version: loaded?.version ?? null,
    round: stateView?.round ?? null,
    scores: stateView?.scores ?? null,
    ranking: stateView?.ranking ?? null,
    winner: stateView?.winner ?? null,
    my_seat: mySeat?.seat ?? null,
    created_at: room.created_at, started_at: room.started_at, ended_at: room.ended_at,
  };
}
async function loadGameRoom(env, id) {
  await ensureGameTables(env);
  // Verlassene Warteraeume ehrlich beenden statt ewig "offen" zeigen.
  try {
    await run(env, `UPDATE game_rooms SET status='ended',ended_at=?1
      WHERE status='waiting' AND replace(created_at,' ','T')<?2`,
      nowIso(), new Date(Date.now() - 24 * 3600e3).toISOString());
  } catch { /* egal */ }
  return first(env, 'SELECT * FROM game_rooms WHERE id=?1', id);
}
// Mensch ersetzt einen Bot-Platz mitten im Spiel: Der Sitz (Punkte,
// Hand, Zugreihenfolge, Spielstand) bleibt, nur die Identitaet
// wechselt von Bot zu Mensch. seat=null nimmt den ersten Bot-Platz.
async function takeoverBotSeat(env, user, room, seat) {
  let taken = null;
  const out = await mutateGameState(env, room, (st) => {
    if (seatOfUser(st, user.id)) return { error: { status: 409, code: 'already_seated', error: 'Du hast schon einen Spielplatz.' } };
    const target = seat
      ? st.players.find((x) => x.seat === seat)
      : st.players.find((x) => x.is_ai && !x.left);
    if (!target || !target.is_ai || target.left) {
      return { error: { status: 409, code: 'seat_taken', error: 'Dieser Bot-Platz ist nicht (mehr) frei.' } };
    }
    taken = { seat: target.seat, botName: target.display_name };
    target.is_ai = false;
    target.is_test_bot = strictFlag(user.is_test_bot); // 122/7661 // 104: Bot-Platz-Uebernahme behaelt Markierung
    target.user_id = user.id;
    target.username = user.username;
    target.display_name = user.display_name;
    st.message = `${user.display_name || user.username} hat den Platz von ${taken.botName} übernommen`;
    return { result: { ok: true } };
  });
  if (out.error) return out;
  const slot = Number(String(taken.seat).replace('seat-', '')) + 1;
  try {
    await run(env, `INSERT INTO game_room_members(room_id,user_id,role,ai_slot) VALUES(?1,?2,'player',?3)
      ON CONFLICT(room_id,user_id) DO UPDATE SET role='player',ai_slot=excluded.ai_slot`,
      room.id, user.id, Number.isSafeInteger(slot) ? slot : null);
  } catch (e) {
    // Snapshot 55 (KI8): Sitz ohne Mitgliedschaft waere eine Sackgasse
    // (Raum unsichtbar, Retry meldet already_seated). Sitz ehrlich an
    // den Bot zurueckgeben, dann den Fehler melden.
    try {
      await mutateGameState(env, room, (st) => {
        const seat = seatOfUser(st, user.id);
        if (seat) {
          seat.is_ai = true; seat.is_test_bot = false; seat.user_id = null; seat.username = null;
          seat.display_name = taken.botName; seat.left = false;
        }
        return { result: { ok: true } };
      });
    } catch { /* Rueckgabe best effort */ }
    throw e;
  }
  await systemMessage(env, room.id,
    `🙋 ${user.display_name || user.username} hat den Platz von ${taken.botName} (KI) übernommen – Punkte und Spielstand bleiben.`);
  return { ok: true, seat: taken.seat, replaced_bot: taken.botName, bot_moves: out.bot_moves };
}
// Sitz eines gehenden Menschen wird Bot-Platz, Spiel laeuft weiter.
async function seatToBot(env, user, room) {
  let botName = null;
  const out = await mutateGameState(env, room, (st) => {
    const seat = seatOfUser(st, user.id);
    if (!seat) return { result: { ok: true } };
    const used = new Set(st.players.filter((x) => x.is_ai).map((x) => x.display_name));
    botName = BOT_NAMES.find((n) => !used.has(n)) || 'Bot Tim';
    seat.is_ai = true; seat.is_test_bot = false; seat.user_id = null; seat.username = null;
    seat.display_name = botName; seat.left = false;
    st.message = `${botName} (KI) spielt für ${user.display_name || user.username} weiter`;
    return { result: { ok: true } };
  });
  if (!out.error && botName) {
    await systemMessage(env, room.id, `🤖 ${botName} (KI) hat den Platz von ${user.display_name || user.username} übernommen.`);
  }
  return out;
}
// Snapshot 66 (KI8, 2073): Block galt in Live/Chat/Dating, aber
// nicht in Spielraeumen - Blockierte konnten dem Host beitreten,
// zusehen und chatten. Wie Chatraeume: Block mit dem Host sperrt.
async function blockedWithHost(env, userId, hostId) {
  if (!userId || !hostId || userId === hostId) return false;
  try {
    return !!(await first(env,
      `SELECT 1 AS x FROM blocks WHERE (blocker_id=?1 AND blocked_id=?2)
        OR (blocker_id=?2 AND blocked_id=?1)`, userId, hostId));
  } catch { return false; }
}
// 147 (10150) Genau 1 Spiele-Raum je Nutzer, auch wenn der
// Client das Verlassen des alten Raums auslaesst (2. Geraet/
// API direkt): andere aktive Raeume verlassen wie Leave -
// Host-Raum endet, Gast-Sitz im laufenden Spiel an Bot.
// Erstellen: Host-Raeume bleiben der 130-Logik (409 mit
// Gaesten/frisch, Solo weg), nur Gast-Raeume gehen hier.
async function leaveOtherGameRooms147(env, user, exceptId, includeHost) {
  const rows = await all(env,
    `SELECT r.id,r.host_id,r.status,r.ai_strength,m.role
       FROM game_rooms r
       LEFT JOIN game_room_members m
         ON m.room_id=r.id AND m.user_id=?1
      WHERE r.id<>?2 AND r.status IN ('waiting','playing')
        AND (m.user_id IS NOT NULL OR r.host_id=?1)`,
    user.id, exceptId || 0).catch(() => []);
  for (const other of rows || []) {
    const isHost147 = other.host_id === user.id;
    if (isHost147 && !includeHost) continue;
    if (!isHost147 && other.status === 'playing' && other.role === 'player')
      await seatToBot(env, user, other).catch(() => {});
    await run(env, 'DELETE FROM game_room_members WHERE room_id=?1 AND user_id=?2',
      other.id, user.id).catch(() => {});
    if (isHost147)
      await run(env, `UPDATE game_rooms SET status='ended',ended_at=?1,updated_at=?1 WHERE id=?2`,
        nowIso(), other.id).catch(() => {});
  }
}
async function joinGameRoom(env, user, room, mode, replaceAi = false) {
  if (await blockedWithHost(env, user.id, room.host_id))
    return fail(403, 'blocked', 'Beitritt nicht möglich: Zwischen dir und dem Host besteht eine Blockierung.');
  if (room.status === 'ended') return fail(409, 'room_ended', 'Dieser Spielraum ist beendet.');
  // Alt-Raeume nicht erlaubter Spiele: kein Beitritt mehr (Host
  // kann sie noch beenden, Mitglieder koennen gehen).
  if (!canonicalGameType(room.game_type)) return invalidGameFail();
  // 153/KI23: andere Raeume erst NACH gelungenem Beitritt
  // verlassen - vorher verlor ein fehlgeschlagener Beitritt
  // (voll/kein Bot-Platz/Start-Race) auch den alten Raum.
  const mine = await first(env, 'SELECT role,ai_slot FROM game_room_members WHERE room_id=?1 AND user_id=?2', room.id, user.id);
  // Mitten im Spiel als Spieler rein: nur ueber einen Bot-Platz.
  if (mode === 'player' && room.status === 'playing' && mine?.role !== 'player') {
    const out = await takeoverBotSeat(env, user, room, null);
    if (out.error) return fail(out.error.status, out.error.code, out.error.error);
    await leaveOtherGameRooms147(env, user, room.id, true); // 153 genau 1
    return json(200, { ok: true, replaced_ai: true, seat: out.seat, ai_slot: Number(String(out.seat).replace('seat-','')) + 1, replaced_bot: out.replaced_bot,
      room: await gameRoomView(env, await loadGameRoom(env, room.id), user) });
  }
  // Spieler wird Zuschauer mitten im Spiel: Sitz geht an einen Bot.
  if (mode === 'spectator' && room.status === 'playing' && mine?.role === 'player') {
    await seatToBot(env, user, room);
    await run(env, `UPDATE game_room_members SET role='spectator',ai_slot=NULL WHERE room_id=?1 AND user_id=?2`, room.id, user.id);
    await leaveOtherGameRooms147(env, user, room.id, true); // 153 genau 1
    return json(200, { ok: true, replaced_ai: false, room: await gameRoomView(env, await loadGameRoom(env, room.id), user) });
  }
  let replacedAiSlot = mine?.ai_slot ?? null; let aiDecremented = false;
  if (mode === 'player' && (!mine || mine.role !== 'player')) {
    const row = await first(env, `SELECT COUNT(*) AS c FROM game_room_members WHERE room_id=?1 AND role='player'`, room.id);
    const humans = row?.c ?? 0;
    if (humans >= room.max_players) return fail(409, 'room_full', 'Dieser Spielraum ist voll.');
    const mustReplace = humans + room.ai_fillers >= room.max_players;
    // Snapshot 55 (KI8): replace_ai ohne vorhandene Bots ist kein
    // Fehler, solange ein freier Platz da ist - vorher kam ehrlich
    // falsch "room_full", obwohl der Warteraum Platz hatte.
    if (mustReplace || (replaceAi && room.ai_fillers > 0)) {
      if (room.ai_fillers <= 0) return fail(409, 'room_full', 'Dieser Spielraum ist voll.');
      // Nur im Warteraum dekrementieren: startet das Spiel parallel,
      // darf die Bot-Zahl des laufenden Spiels nicht mehr sinken.
      const dec = await run(env,
        "UPDATE game_rooms SET ai_fillers=ai_fillers-1,updated_at=?1 WHERE id=?2 AND ai_fillers>0 AND status='waiting'",
        nowIso(), room.id);
      if (!dec.meta?.changes) return fail(409, 'room_full', 'Dieser Spielraum ist voll oder startet gerade. Bitte erneut versuchen.');
      replacedAiSlot = room.ai_fillers; aiDecremented = true;
      room = await loadGameRoom(env, room.id);
    }
  } else if (mode === 'spectator' && !mine) {
    const row = await first(env, `SELECT COUNT(*) AS c FROM game_room_members WHERE room_id=?1 AND role='spectator'`, room.id);
    if ((row?.c ?? 0) >= 100) return fail(409, 'room_full', 'Zuschauer-Plätze sind voll.');
  }
  // Snapshot 52 (KI7): Kapazitaet atomar im INSERT pruefen - Zaehlen
  // + Einfuegen als zwei Schritte liess parallele Beitritte den Raum
  // ueber max_players/Zuschauer-Kappe fuellen. Mitglieder duerfen
  // ihre Rolle weiter wechseln (EXISTS-Zweig).
  const cap = mode === 'player' ? room.max_players : 100;
  // Snapshot 55 (KI8): Status atomar mitpruefen - ein neuer Spieler
  // kommt nur in einen noch wartenden Raum (oder ist schon Spieler).
  // Startet der Host parallel, landet sonst ein Spieler ohne Sitz
  // im laufenden Spiel; der Retry laeuft dann ueber die Bot-Uebernahme.
  const ins = await run(env, `INSERT INTO game_room_members(room_id,user_id,role,ai_slot)
    SELECT ?1,?2,?3,?4 WHERE (EXISTS(SELECT 1 FROM game_room_members WHERE room_id=?1 AND user_id=?2 AND role=?3)
      OR (SELECT COUNT(*) FROM game_room_members WHERE room_id=?1 AND role=?3) < ?5)
      AND (?3='spectator'
        OR EXISTS(SELECT 1 FROM game_rooms WHERE id=?1 AND status='waiting')
        OR EXISTS(SELECT 1 FROM game_room_members WHERE room_id=?1 AND user_id=?2 AND role='player'))
    ON CONFLICT(room_id,user_id) DO UPDATE SET role=excluded.role,ai_slot=excluded.ai_slot`,
    room.id, user.id, mode, mode === 'player' ? replacedAiSlot : null, cap);
  if (!ins.meta?.changes) {
    // Bot-Platz zurueckgeben, wenn der Beitritt doch nicht stattfand
    // (nur solange der Raum noch wartet, sonst zaehlt der Spielstand).
    if (aiDecremented) { try { await run(env, "UPDATE game_rooms SET ai_fillers=ai_fillers+1,updated_at=?1 WHERE id=?2 AND status='waiting'", nowIso(), room.id); } catch { /* egal */ } }
    const fresh = await loadGameRoom(env, room.id);
    if (mode === 'player' && fresh?.status === 'playing')
      return fail(409, 'game_already_started', 'Das Spiel startet gerade. Bitte erneut beitreten – du übernimmst dann einen Bot-Platz.');
    return fail(409, 'room_full', 'Dieser Spielraum ist voll.');
  }
  await leaveOtherGameRooms147(env, user, room.id, true); // 153 genau 1
  return json(200, { ok: true, replaced_ai: replacedAiSlot != null && mode === 'player',
    ai_slot: mode === 'player' ? replacedAiSlot : null,
    room: await gameRoomView(env, room, user) });
}
async function gameRooms(env, req, user, body, path, method, url) {
  await ensureGameTables(env);
  if (path === '/api/game-rooms' && method === 'GET') {
    await loadGameRoom(env, -1); // Ablauf-Aufraeumen wie beim Laden
    const rows = await all(env,
      `SELECT r.*,u.username AS host_username,u.avatar_url AS host_avatar_url,pm153.etag AS host_avatar_etag153,
        (SELECT COUNT(*) FROM game_room_members m WHERE m.room_id=r.id AND m.role='player') AS players,
        (SELECT COUNT(*) FROM game_room_members m WHERE m.room_id=r.id AND m.role='spectator') AS spectators
       FROM game_rooms r JOIN users u ON u.id=r.host_id
       LEFT JOIN profile_media pm153 ON pm153.user_id=u.id AND pm153.kind='avatar' /*153/11952*/
       WHERE r.visibility='public' AND r.status IN ('waiting','playing')
         AND r.game_type IN ('ludo','vier-gewinnt','tic-tac-toe','tictactoe','kniffel','mau-mau','domino','memory','quiz')
         AND NOT EXISTS (SELECT 1 FROM blocks bl WHERE (bl.blocker_id=?1 AND bl.blocked_id=r.host_id)
           OR (bl.blocker_id=r.host_id AND bl.blocked_id=?1))
       ORDER BY r.id DESC LIMIT 51`, user.id).catch(async () => all(env,
      `SELECT r.*,u.username AS host_username,u.avatar_url AS host_avatar_url,NULL AS host_avatar_etag153,
        (SELECT COUNT(*) FROM game_room_members m WHERE m.room_id=r.id AND m.role='player') AS players,
        (SELECT COUNT(*) FROM game_room_members m WHERE m.room_id=r.id AND m.role='spectator') AS spectators
       FROM game_rooms r JOIN users u ON u.id=r.host_id
       WHERE r.visibility='public' AND r.status IN ('waiting','playing')
         AND r.game_type IN ('ludo','vier-gewinnt','tic-tac-toe','tictactoe','kniffel','mau-mau','domino','memory','quiz')
       ORDER BY r.id DESC LIMIT 51`));
    return json(200, { ok: true, truncated: rows.length > 50, rooms: rows.slice(0, 50).map((r) => ({
      id: r.id, game_type: r.game_type, title: safeRoomTitle(r.title), status: r.status,
      // Snapshot 66 (KI8, 2074): Liste gab host_avatar_url roh aus
      // (Tracking/fremder Pfad aus Altbestand) und den Titel ungeprueft.
      waiting_room: r.status === 'waiting', host_username: safeAltUsername(r.host_username),
      host_avatar_url: avatarUrlFromMedia153(r.host_username, r.host_avatar_etag153, r.host_avatar_url), /*153/11952*/
      max_players: r.max_players, players: r.players, spectators: r.spectators,
      ai_fillers: r.ai_fillers, ai_strength: r.ai_strength, created_at: r.created_at,
    })) }); // kein join_code in der Liste
  }
  if (path === '/api/game-rooms' && method === 'POST') {
    // Snapshot 55 (KI8): nur Spiele erstellen, die die Engine auch
    // wirklich starten kann - sonst entstuende ein Warteraum, der
    // nie spielbar wird (Katalog kennt mehr Typen als die Engine).
    const gameType = canonicalGameType(body.game_type);
    if (!gameType) return invalidGameFail();
    const [gameMin, gameMax] = gameBounds(gameType);
    const title = body.title == null ? '' : (isStr(body.title) ? body.title.trim() : null);
    if (title === null || [...title].length > 80 || hasControlChars(title)) return fail(400, 'invalid_title', 'Titel: bitte höchstens 80 Zeichen.');
    const visibility = body.visibility == null ? 'code' : body.visibility;
    if (!['public', 'code'].includes(visibility)) return fail(400, 'invalid_visibility', 'Ungültige Sichtbarkeit.');
    const maxPlayers = body.max_players == null ? gameMax : body.max_players;
    if (!Number.isSafeInteger(maxPlayers) || maxPlayers < gameMin || maxPlayers > gameMax) return fail(400, 'invalid_max_players', `Spielerzahl für dieses Spiel: ${gameMin} bis ${gameMax}.`);
    const aiFillers = body.ai_fillers == null ? 0 : body.ai_fillers;
    if (!Number.isSafeInteger(aiFillers) || aiFillers < 0 || aiFillers > maxPlayers - 1) return fail(400, 'invalid_ai_fillers', 'KI-Mitspieler: 0 bis Spielerzahl minus 1.');
    const aiStrength = aiStrengthOf(body);
    if (!aiStrength) return fail(400, 'ai_strength_not_allowed', 'KI-Stärke nur leicht oder normal (normales Spielerniveau) – keine überstarke KI.');
    // Snapshot 82 (KI8, 3674/3677): password/private/Preis/Termin
    // wurden still ignoriert - Raum entstand sofort, kostenlos und
    // nur per Code (nicht passwortgeschuetzt). players/bots als
    // Synonyme fuer max_players/ai_fillers ebenso still ignoriert.
    if ((body.password !== undefined && body.password !== null && body.password !== '')
        || (body.private !== undefined && body.private !== false)
        || (body.is_private !== undefined && body.is_private !== false)
        || ['price', 'price_coins', 'entry_fee', 'fee', 'scheduled_at', 'starts_at'].some(
          (f) => body[f] !== undefined && body[f] !== null && body[f] !== 0)
        || (body.players !== undefined && body.players !== maxPlayers)
        || (body.bots !== undefined && body.bots !== aiFillers)
        || (body.ai_players !== undefined && body.ai_players !== aiFillers))
      return fail(400, 'room_unsupported', 'Spielräume sind kostenlos, starten sofort und sind per Code oder öffentlich zugänglich – Passwort/Preis/Termin gibt es nicht. Es wurde kein Raum erstellt.');
    // Snapshot 71 (KI8, 2573): client_room_id wie Chatraeume -
    // Retry/Zurueck/Reload liefert denselben Raum statt eines
    // Doppels, gleicher Schluessel mit anderen Angaben ist 409,
    // Nicht-Text wird nicht still ignoriert.
    let clientRoomId = null;
    if (body.client_room_id !== undefined && body.client_room_id !== null && body.client_room_id !== '') {
      if (!isStr(body.client_room_id) || !/^[A-Za-z0-9._:-]{1,64}$/.test(body.client_room_id))
        return fail(400, 'invalid_client_room_id', 'Ungültige client_room_id.');
      clientRoomId = body.client_room_id;
      const dup = await first(env,
        'SELECT * FROM game_rooms WHERE host_id=?1 AND client_room_id=?2', user.id, clientRoomId);
      if (dup && dup.status === 'ended') {
        // 130: Retry-Key eines beendeten Raums darf keinen
        // toten Raum zurueckgeben - Altzeile weg, neu erstellen.
        for (const sql130 of ['DELETE FROM game_room_messages WHERE room_id=?1',
          'DELETE FROM game_room_state WHERE room_id=?1',
          'DELETE FROM game_room_members WHERE room_id=?1',
          'DELETE FROM game_rooms WHERE id=?1'])
          await run(env, sql130, dup.id).catch(() => {});
      } else if (dup) {
        if (dup.game_type !== gameType || dup.title !== title || dup.visibility !== visibility
            || dup.max_players !== maxPlayers || dup.ai_fillers !== aiFillers || dup.ai_strength !== aiStrength)
          return fail(409, 'client_room_conflict', 'Dieser Spielraum wurde mit anderen Angaben schon erstellt. Bitte Liste aktualisieren.');
        await run(env, `INSERT OR IGNORE INTO game_room_members(room_id,user_id,role) VALUES(?1,?2,'player')`, dup.id, user.id).catch(()=>{});
        const heal130 = await first(env, 'SELECT role FROM game_room_members WHERE room_id=?1 AND user_id=?2', dup.id, user.id).catch(() => null);
        if (!heal130) return fail(503, 'room_create_failed', 'Spielraum konnte nicht erstellt werden. Bitte erneut versuchen.', { reason: 'database_unavailable', retryable: true, retry_after_seconds: 30 });
        await leaveOtherGameRooms147(env, user, dup.id, true); // 147 Retry = dieser Raum ist der eine
        return json(200, { ok: true, duplicate: true, room: await gameRoomView(env, dup, user) }); // 128 Heilung, 130 geprueft
      }
    }
    if (!(await rateLimit(env, `game-room-create:${user.id}`, 10, 3600))) return fail(429, 'rate_limited', 'Zu viele Spielräume in kurzer Zeit.', { retry_after_seconds: retryAfterWindow153(3600) }); // 155/13372
    if (title) {
      const mod = await moderate(env, user, title, 'room'); // Snapshot 57: oeffentlicher Titel wie Raum, nicht Chat
      if (!mod.allowed) return moderationFail(mod);
    }
    // 130/KI6 (8451-8453): erst NACH Validierung/Rate/Moderation
    // (Router loeschte vorher schon bei ungueltigem Body den alten
    // Raum). Aktiver eigener Raum mit anderen Menschen = ehrlich
    // 409, niemand wird gekickt; nur-Host-Alt-Raeume werden ganz
    // geloescht (nicht nur ended-Leichen in DB/Liste).
    // 153/KI23: Gast-Raeume erst nach gelungenem Erstellen
    // verlassen (s. unten) - 409/503 liess sonst keinen Raum.
    {
      const active130 = await all(env, `SELECT r.id,r.created_at,
        EXISTS(SELECT 1 FROM game_room_members m WHERE m.room_id=r.id AND m.user_id<>r.host_id) AS has_others
        FROM game_rooms r WHERE r.host_id=?1 AND r.status IN ('waiting','playing') ORDER BY r.id DESC`, user.id);
      // 130: frisch erstellter eigener Raum (<15 s, Parallel-
      // Erstellen 2 Tabs) wird nicht vom zweiten Request
      // geloescht - der erste Client haette sonst 201 fuer
      // einen schon geloeschten Raum. Ehrlich 409.
      const fresh130 = (r) => {
        const t = Date.parse(String(r.created_at || '').replace(' ', 'T') +
          (/Z$|[+-]\d\d:?\d\d$/.test(String(r.created_at || '')) ? '' : 'Z'));
        return Number.isFinite(t) && Date.now() - t < 15000;
      };
      const withOthers130 = active130.find((r) => r.has_others || fresh130(r));
      if (withOthers130) return fail(409, 'duplicate_room',
        'Du hast schon einen offenen Spielraum. Bitte erst verlassen – als Host wird er dann beendet und gelöscht.',
        { room_id: withOthers130.id });
      for (const r130 of active130) {
        for (const sql130 of ['DELETE FROM game_room_messages WHERE room_id=?1',
          'DELETE FROM game_room_state WHERE room_id=?1',
          'DELETE FROM game_room_members WHERE room_id=?1',
          'DELETE FROM game_rooms WHERE id=?1'])
          await run(env, sql130, r130.id);
      }
    }
    let room = null;
    for (let attempt = 0; attempt < 5 && !room; attempt++) {
      try {
        const res = await run(env,
          `INSERT INTO game_rooms(host_id,game_type,title,visibility,join_code,max_players,ai_fillers,ai_strength,client_room_id)
           VALUES(?1,?2,?3,?4,?5,?6,?7,?8,?9)`,
          user.id, gameType, title, visibility, joinCode(), maxPlayers, aiFillers, aiStrength, clientRoomId);
        room = await first(env, 'SELECT * FROM game_rooms WHERE id=?1', res.meta?.last_row_id);
      } catch (e) {
        if (!String(e?.message || '').includes('UNIQUE')) throw e;
        // Paralleler Retry hat den Raum schon angelegt (Unique-Index
        // auf client_room_id), kein zweiter Raum, kein Fake-Erfolg.
        if (clientRoomId) {
          const dup = await first(env,
            'SELECT * FROM game_rooms WHERE host_id=?1 AND client_room_id=?2', user.id, clientRoomId).catch(() => null);
          if (dup && dup.status !== 'ended') {
            if (dup.game_type !== gameType || dup.title !== title || dup.visibility !== visibility
                || dup.max_players !== maxPlayers || dup.ai_fillers !== aiFillers || dup.ai_strength !== aiStrength)
              return fail(409, 'client_room_conflict', 'Dieser Spielraum wurde mit anderen Angaben schon erstellt. Bitte Liste aktualisieren.');
            await run(env, `INSERT OR IGNORE INTO game_room_members(room_id,user_id,role) VALUES(?1,?2,'player')`, dup.id, user.id).catch(()=>{});
            const heal153 = await first(env, 'SELECT role FROM game_room_members WHERE room_id=?1 AND user_id=?2', dup.id, user.id).catch(() => null);
            if (!heal153) return fail(503, 'room_create_failed', 'Spielraum konnte nicht erstellt werden. Bitte erneut versuchen.', { reason: 'database_unavailable', retryable: true, retry_after_seconds: 30 });
            await leaveOtherGameRooms147(env, user, dup.id, true); // 153 genau 1 auch Race-Dup
            return json(200, { ok: true, duplicate: true, room: await gameRoomView(env, dup, user) }); // 128 Heilung
          }
        }
        // 130: Unique-Index ein aktiver Host-Raum (Parallel-
        // Erstellen) ist kein Code-Kollisions-Retry: ehrlich
        // 409 mit der einen vorhandenen Raum-ID.
        const activeRace130 = await first(env,
          `SELECT id FROM game_rooms WHERE host_id=?1 AND status IN ('waiting','playing') ORDER BY id DESC`, user.id).catch(() => null);
        if (activeRace130) return fail(409, 'duplicate_room',
          'Du hast schon einen offenen Spielraum. Bitte erst verlassen – als Host wird er dann beendet und gelöscht.',
          { room_id: activeRace130.id });
      }
    }
    if (!room) return fail(503, 'room_create_failed', 'Spielraum konnte nicht erstellt werden. Bitte erneut versuchen.',
      { reason: 'database_unavailable', retryable: true, retry_after_seconds: 30 }); // 109/6367
    // 130/KI6 (8452): Ersteller sofort Mitglied+Host, geprueft.
    // Scheitert die Mitgliedschaft, Raum weg + ehrlich 503 statt
    // Raum ohne Host-Mitglied (kein Code, Cleanup wuerde ihn fressen).
    try {
      await run(env, `INSERT OR IGNORE INTO game_room_members(room_id,user_id,role) VALUES(?1,?2,'player')`, room.id, user.id);
      const mine130 = await first(env, 'SELECT role FROM game_room_members WHERE room_id=?1 AND user_id=?2', room.id, user.id);
      if (!mine130) throw new Error('host_member_missing');
    } catch (e130) {
      for (const sql130 of ['DELETE FROM game_room_messages WHERE room_id=?1',
        'DELETE FROM game_room_state WHERE room_id=?1',
        'DELETE FROM game_room_members WHERE room_id=?1',
        'DELETE FROM game_rooms WHERE id=?1'])
        await run(env, sql130, room.id).catch(() => {});
      return fail(503, 'room_create_failed', 'Spielraum konnte nicht erstellt werden. Bitte erneut versuchen.',
        { reason: 'database_unavailable', retryable: true, retry_after_seconds: 30 });
    }
    await leaveOtherGameRooms147(env, user, room.id, false); // 153 Gast-Raeume weg, Host s. 130
    return json(201, { ok: true, room: await gameRoomView(env, room, user) });
  }
  if (path === '/api/game-rooms/catalog' && method === 'GET') {
    return json(200, { ok: true, games: availableGameTypes().map((type) => ({
      type, ...ENGINE_GAMES[type],
      min: gameBounds(type)[0],
      max: gameBounds(type)[1],
    })) });
  }
  if (path === '/api/game-rooms/join' && method === 'POST') {
    // Code-Raten drosseln (pro Konto + IP), Antwort ohne Code-Leak.
    if (!(await rateLimit(env, `game-room-join:${user.id}`, 20, 3600))) return fail(429, 'rate_limited', 'Zu viele Beitrittsversuche. Bitte später erneut.', { retry_after_seconds: retryAfterWindow153(3600) }); // 155/13372
    if (!(await limitBy(env, req, 'game-room-join-ip', '', 30, 3600))) return fail(429, 'rate_limited', 'Zu viele Beitrittsversuche. Bitte später erneut.', { retry_after_seconds: retryAfterWindow153(3600) }); // 155/13372
    const code = isStr(body.code) ? body.code.trim().toUpperCase() : '';
    const mode = body.mode == null ? 'player' : body.mode;
    if (!['player', 'spectator'].includes(mode)) return fail(400, 'invalid_mode', 'Bitte als Spieler oder Zuschauer beitreten.');
    if (!/^[A-Z2-9]{6}$/.test(code)) return fail(404, 'room_not_found', 'Spielraum nicht gefunden. Bitte Code prüfen.');
    if (body.replace_ai != null && typeof body.replace_ai !== 'boolean') return fail(400, 'invalid_replace_ai', 'Ungültige Angabe.');
    // Snapshot 84 (KI8, 3874/3877): Passwort/Rolle host/anonym/Preis
    // beim Beitritt wurden still ignoriert - normaler Beitritt.
    if ((body.password !== undefined && body.password !== null && body.password !== '')
        || (body.role !== undefined && body.role !== mode)
        || body.anonymous === true
        || ['price', 'price_coins', 'entry_fee'].some((f) => body[f] !== undefined && body[f] !== null && body[f] !== 0))
      return fail(400, 'room_join_unsupported', 'Beitritt geht als Spieler oder Zuschauer ohne Passwort, anonym oder Bezahlung; Host wirst du per Angabe nicht. Du bist nicht beigetreten.');
    const found = await first(env, 'SELECT id FROM game_rooms WHERE join_code=?1', code);
    if (!found) return fail(404, 'room_not_found', 'Spielraum nicht gefunden. Bitte Code prüfen.');
    return joinGameRoom(env, user, await loadGameRoom(env, found.id), mode, body.replace_ai === true);
  }
  const m = /^\/api\/game-rooms\/(\d+)(?:\/(join|leave|start|end|ai|messages|action|takeover))?$/.exec(path);
  if (!m) return fail(404, 'not_found', 'Nicht gefunden.');
  let room = await loadGameRoom(env, Number(m[1]));
  const action = m[2] || null;
  const allowed = !action ? ['GET'] : action === 'messages' ? ['GET', 'POST'] : ['POST'];
  if (!allowed.includes(method)) return json(405, { ok: false, code: 'method_not_allowed', error: 'Methode nicht erlaubt.', reason: 'method_not_allowed', retryable: false }, { allow: allowed.join(', ') });
  if (!room) return fail(404, 'room_not_found', 'Spielraum nicht gefunden.');
  const mine = await first(env, 'SELECT role FROM game_room_members WHERE room_id=?1 AND user_id=?2', room.id, user.id);
  // Snapshot 66 (KI8, 2073): Block mit dem Host sperrt auch Ansicht,
  // Chat und Spielzuege (Leave bleibt zum Aufraeumen offen).
  if (action !== 'leave' && await blockedWithHost(env, user.id, room.host_id))
    return fail(403, 'blocked', 'Zwischen dir und dem Host besteht eine Blockierung.');
  if (!action && method === 'GET') {
    if (!mine && room.visibility !== 'public') return fail(404, 'room_not_found', 'Spielraum nicht gefunden.');
    // Faellige Bot-Zuege (Zeit-/Gleichzeitig-Spiele) beim Pollen
    // ausfuehren, damit Bot-Spiele auch fuer Zuschauer weiterlaufen.
    if (mine && room.status === 'playing') {
      await mutateGameState(env, room, () => ({ result: { ok: true, tick: true }, tickOnly: true }));
      room = await loadGameRoom(env, room.id);
    }
    return json(200, { ok: true, room: await gameRoomView(env, room, user) });
  }
  if (action === 'join') {
    // Snapshot 57 (KI8): Beitritt per ID war ungedrosselt (nur der
    // Code-Weg hatte ein Limit) - Raum-IDs durchprobieren/spammen.
    if (!(await rateLimit(env, `game-room-join-id:${user.id}`, 60, 3600))) return fail(429, 'rate_limited', 'Zu viele Beitrittsversuche. Bitte später erneut.', { retry_after_seconds: retryAfterWindow153(3600) }); // 155/13372
    if (!mine && room.visibility !== 'public') return fail(404, 'room_not_found', 'Spielraum nicht gefunden. Bitte Code prüfen.');
    const mode = body.mode == null ? 'player' : body.mode;
    if (!['player', 'spectator'].includes(mode)) return fail(400, 'invalid_mode', 'Bitte als Spieler oder Zuschauer beitreten.');
    if (body.replace_ai != null && typeof body.replace_ai !== 'boolean') return fail(400, 'invalid_replace_ai', 'Ungültige Angabe.');
    // Snapshot 84 (KI8, 3874/3877): wie Code-Beitritt oben.
    if ((body.password !== undefined && body.password !== null && body.password !== '')
        || (body.role !== undefined && body.role !== mode)
        || body.anonymous === true
        || ['price', 'price_coins', 'entry_fee'].some((f) => body[f] !== undefined && body[f] !== null && body[f] !== 0))
      return fail(400, 'room_join_unsupported', 'Beitritt geht als Spieler oder Zuschauer ohne Passwort, anonym oder Bezahlung; Host wirst du per Angabe nicht. Du bist nicht beigetreten.');
    return joinGameRoom(env, user, room, mode, body.replace_ai === true);
  }
  if (!mine && room.visibility !== 'public') return fail(404, 'room_not_found', 'Spielraum nicht gefunden.');
  if (!mine) return fail(403, 'not_a_member', 'Bitte zuerst dem Spielraum beitreten.');
  // Snapshot 57 (KI8): leave/start/end/ai/takeover waren
  // ungedrosselt (System-Nachrichten/DB-Schreiblast per Schleife).
  if (['leave', 'start', 'end', 'ai', 'takeover'].includes(action)
      && !(await rateLimit(env, `game-room-mutate:${user.id}`, 60, 60)))
    return fail(429, 'rate_limited', 'Zu viele Aktionen in kurzer Zeit. Bitte kurz warten.');
  if (action === 'leave') {
    // Snapshot 84 (KI8, 3874/3877): Host-Uebergabe/Nachrichten
    // loeschen/Host blockieren wurden still ignoriert - man ging
    // nur (als Host endete der Raum sogar).
    if (body.delete_messages === true || body.block_host === true || body.block === true
        || ['transfer_host_to', 'new_host_id'].some((f) => body[f] !== undefined && body[f] !== null))
      return fail(400, 'room_leave_unsupported', 'Verlassen übergibt den Raum nicht, löscht keine Nachrichten und blockiert niemanden. Du bist noch im Raum.');
    if (room.status === 'playing' && mine.role === 'player' && room.host_id !== user.id) {
      await seatToBot(env, user, room); // Bot spielt den Platz weiter
    }
    await run(env, 'DELETE FROM game_room_members WHERE room_id=?1 AND user_id=?2', room.id, user.id);
    if (room.host_id === user.id && room.status !== 'ended') {
      await run(env, `UPDATE game_rooms SET status='ended',ended_at=?1,updated_at=?1 WHERE id=?2`, nowIso(), room.id);
      return json(200, { ok: true, room_ended: true });
    }
    return json(200, { ok: true, room_ended: false });
  }
  if (action === 'messages' && method === 'GET') {
    const after = Number(url.searchParams.get('after') || 0);
    if (!Number.isSafeInteger(after) || after < 0) return fail(400, 'invalid_after', 'Ungültige Nachrichten-Position.');
    const rows = await all(env,
      `SELECT g.id,g.body,g.kind,g.created_at,u.username,u.display_name,u.is_test_bot,m.role
       FROM game_room_messages g LEFT JOIN users u ON u.id=g.user_id
       LEFT JOIN game_room_members m ON m.room_id=g.room_id AND m.user_id=g.user_id
       WHERE g.room_id=?1 AND g.id>?2
         AND (g.user_id IS NULL OR g.user_id=?3 OR NOT EXISTS (
           SELECT 1 FROM blocks bl WHERE (bl.blocker_id=?3 AND bl.blocked_id=g.user_id)
             OR (bl.blocker_id=g.user_id AND bl.blocked_id=?3)))
       ORDER BY g.id ASC LIMIT 101`, room.id, after, user.id).catch(async () => all(env,
      `SELECT g.id,g.body,g.kind,g.created_at,u.username,u.display_name,u.is_test_bot,m.role
       FROM game_room_messages g LEFT JOIN users u ON u.id=g.user_id
       LEFT JOIN game_room_members m ON m.room_id=g.room_id AND m.user_id=g.user_id
       WHERE g.room_id=?1 AND g.id>?2 ORDER BY g.id ASC LIMIT 101`, room.id, after));
    return json(200, { ok: true, truncated: rows.length > 100,
      messages: rows.slice(0, 100).map((r) => r.kind === 'system'
        ? { id: r.id, body: safeAltText(r.body, 500, 'Flivanto', 'chat'), kind: 'system',
            created_at: r.created_at, username: null, display_name: 'Flivanto', role: null, is_ai: false, is_system: true }
        : { id: r.id, body: safeAltText(r.body, 500, '🚫 Entfernte Nachricht', 'chat'), kind: 'chat',
            created_at: r.created_at, username: safeAltUsername(r.username),
            display_name: safeDisplayName(r), // 121/7561 🤖 mit Flag
            is_test_bot: strictFlag(r.is_test_bot),
            role: ['player', 'spectator'].includes(r.role) ? r.role : null,
            is_ai: false, is_system: false }) });
  }
  if (action === 'messages' && method === 'POST') {
    if (!canonicalGameType(room.game_type)) return invalidGameFail();
    if (room.status === 'ended') return fail(409, 'room_ended', 'Dieser Spielraum ist beendet.');
    if (!(await rateLimit(env, `game-room-chat:${user.id}`, 30, 60))) return fail(429, 'rate_limited', 'Zu viele Nachrichten in kurzer Zeit.');
    // Snapshot 84 (KI8, 3874/3877): pinned/Empfaenger (Fluestern)/
    // anonym/Planen/Preis wurden still ignoriert - Nachricht ging
    // sofort offen an den ganzen Raum.
    if (['pinned', 'scheduled_at', 'price_coins', 'price', 'recipient_id', 'recipient_user_id', 'anonymous', 'disappearing_seconds', 'expires_at']
        .some((f) => body[f] !== undefined && body[f] !== null && body[f] !== false))
      return fail(400, 'room_message_unsupported', 'Raum-Chat kennt kein Anpinnen, Flüstern, Planen, Bezahlen oder Anonym. Die Nachricht wurde nicht gesendet.');
    // 91/4570: Spiele bleiben Text ODER Voice - aber Audio/Bild
    // an der Text-Route wurde still verworfen und nur der Text
    // gesendet. Ehrlich ablehnen, Voice hat seine eigene Route.
    if (['audio', 'audio_base64', 'image', 'sticker', 'file', 'attachment']
          .some((f) => body[f] !== undefined && body[f] !== null && body[f] !== false)
        || (body.kind !== undefined && body.kind !== null &&
            !['chat', 'text'].includes(String(body.kind).trim().toLowerCase())))
      return fail(400, 'room_message_unsupported', 'Hier geht Text. Für Sprachnachrichten bitte die Voice-Funktion im Spielraum nutzen. Es wurde nichts gesendet.');
    const text = isStr(body.body) ? body.body.trim() : isStr(body.text) ? body.text.trim() : '';
    if (!text || [...text].length > 500) return fail(400, 'invalid_message', 'Nachricht: bitte 1 bis 500 Zeichen.');
    // Snapshot 71 (KI8, 2575): client_msg_id wie Chatraeume - Retry
    // liefert dieselbe Nachricht, gleicher Schluessel mit anderem
    // Text ist ehrlich 409 statt still verworfen, Nicht-Text 400.
    let clientMsgId = null;
    if (body.client_msg_id !== undefined && body.client_msg_id !== null && body.client_msg_id !== '') {
      if (!isStr(body.client_msg_id) || !/^[A-Za-z0-9._:-]{1,64}$/.test(body.client_msg_id))
        return fail(400, 'invalid_client_msg_id', 'Ungültige client_msg_id.');
      clientMsgId = body.client_msg_id;
      const dup = await first(env,
        'SELECT id,body,created_at FROM game_room_messages WHERE room_id=?1 AND user_id=?2 AND client_msg_id=?3',
        room.id, user.id, clientMsgId);
      if (dup) {
        if (dup.body !== text)
          return fail(409, 'client_msg_conflict', 'Diese Nachricht wurde mit anderem Inhalt schon gesendet. Bitte erneut senden.');
        return json(200, { ok: true, duplicate: true, message: { id: dup.id, body: dup.body, kind: 'chat', username: safeAltUsername(user.username), display_name: safeDisplayName(user), is_test_bot: strictFlag(user.is_test_bot), role: mine.role, is_ai: false, is_system: false, created_at: dup.created_at } });
      }
    }
    // Gleiche Moderation wie Chatraeume (Verwarnung/Strike, Haupt-
    // Admin nur blockiert). KI schreibt hier nie als Mensch mit.
    const mod = await moderate(env, user, text, 'chat');
    if (!mod.allowed) return moderationFail(mod);
    let res;
    try {
      res = await run(env, 'INSERT INTO game_room_messages(room_id,user_id,body,client_msg_id) VALUES(?1,?2,?3,?4)', room.id, user.id, text, clientMsgId);
    } catch (e) {
      // Paralleler Retry (Unique-Index): dieselbe Nachricht zurueck.
      if (clientMsgId && String(e?.message || '').includes('UNIQUE')) {
        const dup = await first(env,
          'SELECT id,body,created_at FROM game_room_messages WHERE room_id=?1 AND user_id=?2 AND client_msg_id=?3',
          room.id, user.id, clientMsgId).catch(() => null);
        if (dup && dup.body === text)
          return json(200, { ok: true, duplicate: true, message: { id: dup.id, body: dup.body, kind: 'chat', username: safeAltUsername(user.username), display_name: safeDisplayName(user), is_test_bot: strictFlag(user.is_test_bot), role: mine.role, is_ai: false, is_system: false, created_at: dup.created_at } });
        if (dup) return fail(409, 'client_msg_conflict', 'Diese Nachricht wurde mit anderem Inhalt schon gesendet. Bitte erneut senden.');
      }
      throw e;
    }
    return json(201, { ok: true, duplicate: false, message: { id: res.meta?.last_row_id, body: text, kind: 'chat', username: safeAltUsername(user.username), display_name: safeDisplayName(user), is_test_bot: strictFlag(user.is_test_bot), role: mine.role, is_ai: false, is_system: false, created_at: nowIso() } });
  }
  if (action === 'takeover') {
    // Snapshot 85 (KI8, 3974/3977): Preis/Kick/anonym wurden still
    // ignoriert - uebernommen wurde nur der Bot-Platz, kostenlos.
    if (['price', 'price_coins', 'entry_fee'].some((f) => body[f] !== undefined && body[f] !== null && body[f] !== 0)
        || ['kick_user_id', 'remove_user_id', 'replace_user_id'].some((f) => body[f] !== undefined && body[f] !== null)
        || body.anonymous === true)
      return fail(400, 'room_takeover_unsupported', 'Übernommen wird nur ein Bot-Platz, kostenlos und offen; einen Menschen rauswerfen geht nicht. Es wurde nichts geändert.');
    if (!canonicalGameType(room.game_type)) return invalidGameFail();
    if (room.status === 'ended') return fail(409, 'room_ended', 'Dieser Spielraum ist beendet.');
    if (mine.role === 'player') return fail(409, 'already_seated', 'Du hast schon einen Spielplatz.');
    const seat = isStr(body.seat) ? body.seat : isStr(body.seatId) ? body.seatId : null;
    if (room.status === 'waiting') {
      // Warteraum: Bot-Fueller-Platz uebernehmen = als Spieler rein, ein Bot weniger.
      return joinGameRoom(env, user, room, 'player', true);
    }
    const out = await takeoverBotSeat(env, user, room, seat);
    if (out.error) return fail(out.error.status, out.error.code, out.error.error);
    return json(200, { ok: true, replaced_ai: true, seat: out.seat, ai_slot: Number(String(out.seat).replace('seat-','')) + 1, replaced_bot: out.replaced_bot,
      room: await gameRoomView(env, await loadGameRoom(env, room.id), user) });
  }
  if (action === 'action') {
    if (room.status === 'ended') return fail(409, 'room_ended', 'Dieser Spielraum ist beendet.');
    if (!canonicalGameType(room.game_type)) return invalidGameFail();
    if (room.status !== 'playing') return fail(409, 'game_not_started', 'Das Spiel wurde noch nicht gestartet.');
    if (!(await rateLimit(env, `game-room-action:${user.id}`, 300, 60))) return fail(429, 'rate_limited', 'Zu viele Spielzüge in kurzer Zeit.');
    const move = isStr(body.action) ? body.action : '';
    if (!/^[a-z][a-z_-]{1,23}$/.test(move)) return fail(400, 'invalid_action', 'Ungültiger Spielzug.'); // Snapshot 59: Bindestrich-Aktionen (Mau-Mau)
    const params = (body.body && typeof body.body === 'object' && !Array.isArray(body.body)) ? body.body
      : (body.params && typeof body.params === 'object' && !Array.isArray(body.params)) ? body.params : body;
    // Text-Spielzuege (Wort/Stadt-Land-Fluss/Tippen) serverseitig
    // moderieren wie den Chat - direkter API-Aufruf umgeht nichts.
    // Snapshot 52 (KI7): Text-Zuege hart kappen, bevor sie im
    // Engine-Zustand landen (vorher bis 32-KB-Body je Zug/Antwort).
    if (Array.isArray(params.answers) && params.answers.length > 20) return fail(400, 'invalid_action', 'Zu viele Antworten.');
    const texts = [params.text, ...(Array.isArray(params.answers) ? params.answers : [])]
      .filter((x) => isStr(x) && x.trim());
    if (texts.some((x) => [...x].length > 500)) return fail(400, 'invalid_action', 'Spielzug-Text: bitte höchstens 500 Zeichen.');
    for (const text of texts) {
      const mod = await moderate(env, user, text.slice(0, 500), 'chat');
      if (!mod.allowed) return moderationFail(mod);
    }
    if (move === 'tick') {
      // Nur faellige Bot-Zuege ausloesen (auch Zuschauer duerfen das).
      const out = await mutateGameState(env, room, () => ({ result: { ok: true, tick: true }, tickOnly: true }));
      if (out.error) return fail(out.error.status, out.error.code, out.error.error);
      return json(200, { ok: true, bot_moves: out.bot_moves, ended: !!out.ended,
        room: await gameRoomView(env, await loadGameRoom(env, room.id), user) });
    }
    if (mine.role !== 'player') return fail(403, 'spectator_cannot_play', 'Zuschauer können zusehen und chatten, aber nicht spielen. Übernimm einen Bot-Platz, um mitzuspielen.');
    // Snapshot 71 (KI8, 2574): expected_version strikt (String wird
    // nicht still ignoriert), veraltete Version = kein Doppelzug.
    const expectedVersion = body.expected_version === undefined ? null : body.expected_version;
    if (expectedVersion !== null && (!Number.isSafeInteger(expectedVersion) || expectedVersion < 1))
      return fail(400, 'invalid_expected_version', 'Ungültige Spielstand-Version.');
    const out = await mutateGameState(env, room, (st) => {
      const seat = seatOfUser(st, user.id);
      if (!seat) return { error: { status: 403, code: 'not_a_player', error: 'Du hast keinen Spielplatz in diesem Spiel.' } };
      const result = gamePlay(st, seat.seat, canAdvance(room, st, user), move, params, []);
      return result?.error ? { error: result.error } : { result };
    }, expectedVersion);
    if (out.error) return fail(out.error.status, out.error.code, out.error.error);
    const { status: _s, ...result } = out.result || {};
    return json(200, { ok: true, result, bot_moves: out.bot_moves, ended: !!out.ended,
      room: await gameRoomView(env, await loadGameRoom(env, room.id), user) });
  }
  // Ab hier nur Host: Start/Ende/KI-Fueller einstellen.
  if (room.host_id !== user.id) return fail(403, 'host_only', 'Nur der Host kann das.');
  if (action === 'ai') {
    if (!canonicalGameType(room.game_type)) return invalidGameFail();
    if (room.status !== 'waiting') return fail(409, 'game_already_started', 'KI-Mitspieler nur im Warteraum änderbar.');
    const aiFillers = body.ai_fillers == null ? room.ai_fillers : body.ai_fillers;
    const playersRow = await first(env, `SELECT COUNT(*) AS c FROM game_room_members WHERE room_id=?1 AND role='player'`, room.id);
    const roomCap = Math.min(room.max_players,
      gameBounds(room.game_type)[1]);
    if (!Number.isSafeInteger(aiFillers) || aiFillers < 0 || (playersRow?.c ?? 0) + aiFillers > roomCap) {
      return fail(400, 'invalid_ai_fillers', 'KI-Mitspieler passen nicht in diesen Raum.');
    }
    const aiStrength = aiStrengthOf(body, room.ai_strength);
    if (!aiStrength) return fail(400, 'ai_strength_not_allowed', 'KI-Stärke nur leicht oder normal (normales Spielerniveau) – keine überstarke KI.');
    // Snapshot 85 (KI8, 3974/3977): difficulty:'hard'/bot_names
    // wurden still ignoriert - KI blieb normal mit Standardnamen.
    if ((body.difficulty !== undefined && body.difficulty !== aiStrength)
        || (body.strength !== undefined && body.strength !== aiStrength)
        || body.bot_names !== undefined || body.ai_names !== undefined
        || (body.bots !== undefined && body.bots !== aiFillers))
      return fail(400, 'room_ai_unsupported', 'KI-Stärke geht nur über ai_strength (leicht oder normal), Namen stehen fest. Es wurde nichts geändert.');
    // Snapshot 55 (KI8): atomar nur im Warteraum - paralleler Start
    // darf die Bot-Zahl des laufenden Spiels nicht mehr veraendern.
    const upd = await run(env, "UPDATE game_rooms SET ai_fillers=?1,ai_strength=?2,updated_at=?3 WHERE id=?4 AND status='waiting'", aiFillers, aiStrength, nowIso(), room.id);
    if (!upd.meta?.changes) return fail(409, 'game_already_started', 'KI-Mitspieler nur im Warteraum änderbar.');
    return json(200, { ok: true, room: await gameRoomView(env, await loadGameRoom(env, room.id), user) });
  }
  if (action === 'start') {
    // Snapshot 85 (KI8, 3974/3977): scheduled_at/Preis wurden
    // still ignoriert und sofort kostenlos gestartet.
    if ((body.scheduled_at !== undefined && body.scheduled_at !== null)
        || (body.starts_at !== undefined && body.starts_at !== null)
        || ['price', 'price_coins', 'entry_fee'].some((f) => body[f] !== undefined && body[f] !== null && body[f] !== 0))
      return fail(400, 'room_start_unsupported', 'Das Spiel startet sofort und kostenlos; Planen oder Eintrittspreis gibt es nicht. Es wurde nicht gestartet.');
    if (room.status !== 'waiting') return fail(409, 'not_waiting', 'Dieser Spielraum wartet nicht mehr.');
    const gameType = canonicalGameType(room.game_type);
    if (!gameType) return invalidGameFail();
    const meta = ENGINE_GAMES[gameType];
    const [gameMin, gameMax] = gameBounds(gameType);
    // Snapshot 55 (KI8): Status atomar beanspruchen, BEVOR die Sitze
    // gelesen werden. Vorher konnte ein paralleler Beitritt einen
    // Spieler ohne Sitz ins laufende Spiel setzen (oder die Kapazitaet
    // sprengen). Scheitert der Start, geht der Raum ehrlich zurueck
    // in den Warteraum.
    const claim = await run(env,
      `UPDATE game_rooms SET status='playing',started_at=?1,updated_at=?1 WHERE id=?2 AND status='waiting'`,
      nowIso(), room.id);
    if (!claim.meta?.changes) return fail(409, 'already_started', 'Das Spiel läuft schon.');
    const unclaim = async () => {
      try {
        await run(env, 'DELETE FROM game_room_state WHERE room_id=?1', room.id);
        await run(env, `UPDATE game_rooms SET status='waiting',started_at=NULL,updated_at=?1 WHERE id=?2 AND status='playing'`, nowIso(), room.id);
      } catch { /* egal */ }
    };
    let humans, freshRoom;
    try {
      freshRoom = await loadGameRoom(env, room.id);
      humans = await all(env,
        `SELECT m.user_id,u.username,u.display_name,u.is_test_bot FROM game_room_members m JOIN users u ON u.id=m.user_id
         WHERE m.room_id=?1 AND m.role='player'
         ORDER BY CASE WHEN m.user_id=?2 THEN 0 ELSE 1 END, m.joined_at, m.user_id`, room.id, room.host_id);
    } catch (e) { await unclaim(); throw e; }
    room = freshRoom;
    const seated = humans.length + room.ai_fillers;
    if (seated < gameMin) { await unclaim(); return fail(409, 'not_enough_players', `Mindestens ${gameMin} Spieler nötig – oder KI-Mitspieler als Füller hinzufügen.`); }
    if (seated > gameMax) { await unclaim(); return fail(409, 'too_many_players', `Dieses Spiel geht mit höchstens ${gameMax} Spielern.`); }
    // Sitze: Menschen zuerst (Host zuerst), dann Bots Tim/Lisa/...
    const players = humans.map((h, i) => gamePlayer(
      // 121/7561: nie roher Alt-Name in den Spielstand (🤖/Bidi).
      { seat: `seat-${i}`, user_id: h.user_id, username: safeAltUsername(h.username),
        display_name: safeDisplayName(h), is_test_bot: strictFlag(h.is_test_bot) }, i));
    for (let i = 0; i < room.ai_fillers; i++) {
      players.push(gamePlayer(
        { seat: `seat-${players.length}`, user_id: null, username: null, display_name: BOT_NAMES[i] || `Bot ${i + 1}`, is_ai: true },
        players.length));
    }
    const st = { type: gameType, title: meta.title, players, scores: {}, winner_seat: null, message: 'Spiel läuft' };
    let bots;
    try {
      gameInit(st);
      bots = runBots(st, room.ai_strength || 'normal'); // Bots duerfen anfangen/mitziehen
      const ins = await run(env,
        `INSERT INTO game_room_state(room_id,state,version) VALUES(?1,?2,1)
         ON CONFLICT(room_id) DO NOTHING`, room.id, JSON.stringify(st));
      if (!ins.meta?.changes) { await unclaim(); return fail(409, 'already_started', 'Das Spiel läuft schon.'); }
    } catch (e) { await unclaim(); throw e; }
    if (bots.status === 'ended') {
      await saveGameState(env, { ...room, status: 'playing' }, st, 1, true);
    }
    const botNames = players.filter((x) => x.is_ai).map((x) => x.display_name);
    await systemMessage(env, room.id,
      `🎮 Spiel gestartet: ${meta.icon} ${meta.title}` +
      (botNames.length ? ` – mit ${botNames.join(', ')} (KI, Stärke ${room.ai_strength}, wie ein normaler Spieler). Ihren Platz kannst du übernehmen.` : '.'));
    return json(200, { ok: true, bot_moves: bots.moves,
      room: await gameRoomView(env, await loadGameRoom(env, room.id), user) });
  }
  if (action === 'end') {
    // Snapshot 85 (KI8, 3974/3977): delete_room/rematch/geplantes
    // Ende wurden still ignoriert - Raum blieb beendet bestehen,
    // keine Revanche.
    if (body.delete_room === true || body.delete === true || body.rematch === true
        || (body.scheduled_at !== undefined && body.scheduled_at !== null)
        || (body.ends_at !== undefined && body.ends_at !== null))
      return fail(400, 'room_end_unsupported', 'Beenden wirkt sofort, löscht den Raum nicht und startet keine Revanche. Das Spiel läuft weiter.');
    if (room.status === 'ended') return fail(409, 'room_ended', 'Dieser Spielraum ist schon beendet.');
    if (room.status === 'playing') {
      // Gewinner ehrlich nach Punkten bestimmen statt einfach abbrechen.
      const out = await mutateGameState(env, room, (st) => {
        const seat = seatOfUser(st, user.id);
        const result = gamePlay(st, seat?.seat ?? '', true, 'finish', {}, []);
        return result?.error ? { error: result.error } : { result, ended: true };
      });
      if (out.error) return fail(out.error.status, out.error.code, out.error.error);
    } else {
      await run(env, `UPDATE game_rooms SET status='ended',ended_at=?1,updated_at=?1 WHERE id=?2`, nowIso(), room.id);
    }
    return json(200, { ok: true, room: await gameRoomView(env, await loadGameRoom(env, room.id), user) });
  }
  return fail(404, 'not_found', 'Nicht gefunden.');
}

// ---------- router ----------


// ---------- 112 Dating-Match-Chat + Anruf-Signalisierung ----------
// Nur nach echtem, aktivem Match; Text UND Voice (126);
// Test-Bots nie Dating (auch Alt-Match unsichtbar);
// 129/8317-8318 (Audit128 F10): Text/Voice/Anruf-Insert nur
// atomar mit noch offenem Gate (Unmatch/Block/Pause zwischen
// Gate-Pruefung und Insert sendet nichts mehr, kein Fake-201);
// Text-/Voice-Verlauf mit before_id fuer aeltere Nachrichten
// (Audit128 F15, App-Teil). Swipe/Undo/Filter/Rematch liegen
// in legacy.js, die zwei Dating-UIs in chat/profile+index.html
// (Koordinator/andere KI, hier nicht angefasst).
// kein Standort/keine Stadt/keine Koordinaten in Antworten
// (grober Standort bleibt allein Dating-Swipe in legacy.js).
// Routen: /api/matches/:id/voice|chat (GET Liste, POST Voice),
// /api/matches/:id/call/signal (POST), .../call/signals (GET
// Polling), Aliase unter /api/dating/matches/:id/... ebenso.
const dating112ByDb = new WeakMap();
async function ensureDating112(env, force140 = false) {
  if (!env?.DB) throw new Error('db_unavailable');
  const st = dating112ByDb.get(env.DB);
  if (st?.promise) {
    if (!force140) return st.promise;
    await st.promise.catch(() => {}); // 140/9463 Drop-nach-Ready
    return ensureDating112(env, true);
  }
  if (st?.ready && !force140) return;
  if (force140) dating112ByDb.delete(env.DB);
  const promise = (async () => {
    const probe = await schemaProbe105(env, ['matches', 'messages',
      'dating_voice_messages', 'dating_call_signals',
      'idx_dating_voice_match', 'idx_dating_call_match',
      'idx_messages_match', 'idx_msg_client']); // 140/9463
    const ddl = [];
    if (!probe.tables.has('matches')) ddl.push({ sql:
      `CREATE TABLE IF NOT EXISTS matches(id INTEGER PRIMARY KEY AUTOINCREMENT,
       user_a_id INTEGER NOT NULL,user_b_id INTEGER NOT NULL,
       created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP,unmatched_at TEXT,
       UNIQUE(user_a_id,user_b_id))` });
    // 140/9463: Match-Text (messages) fehlte im Ensure -
    // Tabelle weg = Chat dauerhaft 503, nie geheilt.
    if (!probe.tables.has('messages')) ddl.push({ sql:
      `CREATE TABLE IF NOT EXISTS messages(
       id INTEGER PRIMARY KEY AUTOINCREMENT,match_id INTEGER NOT NULL,
       sender_id INTEGER NOT NULL,receiver_id INTEGER NOT NULL,
       body TEXT NOT NULL DEFAULT '',client_msg_id TEXT,
       bubble_design TEXT,read_at TEXT,
       created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP)` });
    if (!probe.tables.has('dating_voice_messages')) ddl.push({ sql:
      `CREATE TABLE IF NOT EXISTS dating_voice_messages(
       id INTEGER PRIMARY KEY AUTOINCREMENT,match_id INTEGER NOT NULL,
       sender_id INTEGER NOT NULL,receiver_id INTEGER NOT NULL,
       mime TEXT NOT NULL CHECK(mime IN ('audio/webm','audio/ogg','audio/mp4')),
       data_base64 TEXT NOT NULL DEFAULT '',
       byte_size INTEGER NOT NULL CHECK(byte_size BETWEEN 0 AND 1000000),
       duration_ms INTEGER NOT NULL CHECK(duration_ms BETWEEN 500 AND 120000),
       client_msg_id TEXT,audio_hash TEXT,read_at TEXT,deleted_at TEXT,
       created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP)` });
    if (!probe.tables.has('dating_call_signals')) ddl.push({ sql:
      `CREATE TABLE IF NOT EXISTS dating_call_signals(
       id INTEGER PRIMARY KEY AUTOINCREMENT,match_id INTEGER NOT NULL,
       sender_id INTEGER NOT NULL,receiver_id INTEGER NOT NULL,
       kind TEXT NOT NULL CHECK(kind IN
         ('ring','offer','answer','ice','accept','decline','hangup','ended')),
       call_id TEXT NOT NULL,payload TEXT,
       media TEXT NOT NULL DEFAULT 'audio' CHECK(media IN ('audio','video')),
       created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP)` });
    ddl.push(...alterMissing105(probe, 'matches',
      [['unmatched_at', 'TEXT'], ['created_at', 'TEXT']]),
      ...alterMissing105(probe, 'messages', // 140/9463
      [['match_id', 'INTEGER'], ['sender_id', 'INTEGER'],
       ['receiver_id', 'INTEGER'], ['body', "TEXT NOT NULL DEFAULT ''"],
       ['client_msg_id', 'TEXT'], ['bubble_design', 'TEXT'],
       ['read_at', 'TEXT'], ['edited_at', 'TEXT'], /*155/13128*/
       ['created_at', 'TEXT']]));
    ddl.push(...alterMissing105(probe, 'dating_voice_messages',
      [['receiver_id', 'INTEGER'], ['mime', "TEXT NOT NULL DEFAULT 'audio/webm'"],
       ['data_base64', "TEXT NOT NULL DEFAULT ''"],
       ['byte_size', 'INTEGER NOT NULL DEFAULT 0'],
       ['duration_ms', 'INTEGER NOT NULL DEFAULT 0'],
       ['client_msg_id', 'TEXT'], ['audio_hash', 'TEXT'],
       ['read_at', 'TEXT'], ['deleted_at', 'TEXT'], ['created_at', 'TEXT']]));
    ddl.push(...alterMissing105(probe, 'dating_call_signals',
      [['receiver_id', 'INTEGER'], ['kind', "TEXT NOT NULL DEFAULT 'ring'"],
       ['call_id', "TEXT NOT NULL DEFAULT ''"], ['payload', 'TEXT'],
       // 115/6964: Audio-/Video-Anruf unterscheiden (Alt='audio')
       ['media', "TEXT NOT NULL DEFAULT 'audio'"],
       ['created_at', 'TEXT']]));
    if (!probe.indexes.has('idx_dating_voice_match')) ddl.push({ optional: true, sql:
      'CREATE INDEX IF NOT EXISTS idx_dating_voice_match ON dating_voice_messages(match_id,id)' });
    if (!probe.indexes.has('idx_dating_call_match')) ddl.push({ optional: true, sql:
      'CREATE INDEX IF NOT EXISTS idx_dating_call_match ON dating_call_signals(match_id,id)' });
    if (!probe.indexes.has('idx_messages_match')) ddl.push({ optional: true, sql:
      'CREATE INDEX IF NOT EXISTS idx_messages_match ON messages(match_id,id)' }); // 140/9463
    if (!probe.indexes.has('idx_msg_client')) ddl.push({ optional: true, sql:
      'CREATE UNIQUE INDEX IF NOT EXISTS idx_msg_client ON messages(sender_id,client_msg_id) WHERE client_msg_id IS NOT NULL' });
    await runDdl105(env, ddl);
  })().then(() => dating112ByDb.set(env.DB, { ready: true }))
    .catch((e) => { dating112ByDb.delete(env.DB); throw e; });
  dating112ByDb.set(env.DB, { promise });
  return promise;
}
/*153/11943: Bot-Identitaet wie chatrooms142/legacy153. */
const isBotIdentity153 = (u) => !!u && (strictFlag(u.is_test_bot)
  || /^testbot\d*$/i.test(String(u.username || '').replace(/[._\- ]/g, ''))
  || /\.invalid\s*$/i.test(String(u.email || '')));
const notBotIdentitySql153 = (a) => {
  const n = `replace(replace(replace(replace(lower(COALESCE(${a}.username,'')),'.',''),'_',''),'-',''),' ','')`;
  return `(NOT ${FLAG_SQL(a + '.is_test_bot')}`
    + ` AND NOT (${n}='testbot' OR (${n} GLOB 'testbot[0-9]*'`
    + ` AND ${n} NOT GLOB 'testbot*[^0-9]*'))`
    + ` AND lower(trim(COALESCE(${a}.email,''))) NOT LIKE '%.invalid')`;
};
async function matchGate112(env, user, matchId) {
  // 112/6665: Bots nie Dating - auch ein Alt-Match mit Bot ist
  // fuer beide Seiten geschlossen (404, kein Oracle).
  // 116/7064: Gate = chatrooms datingVoiceGate. Vorher fehlten
  // hier Dating-Profil/sichtbar/suspendiert/Stadt-Opt-in/grob:
  // /api/matches/:id/voice+call ging ohne Dating-Profil, obwohl
  // WhatsApp-Liste + match-voice den Chat versteckten (Bypass).
  if (isBotIdentity153(user)) return null; /*153/11943*/
  await ensureDating112(env);
  await ensureProfileReadTables(env);
  const row = await first(env,
    `SELECT m.id,m.user_a_id,m.user_b_id,m.unmatched_at,
       o.id AS other_id,o.username AS other_username,
       o.display_name AS other_display_name,o.is_test_bot AS other_is_bot,
       o.is_banned AS other_banned,o.deactivated_at AS other_deactivated,
       o.suspended_until AS other_suspended,me.suspended_until AS my_suspended,
       o.email AS other_email,me.email AS my_email, /*153/11943*/
       o.email_verified_at AS other_verified,o.birthdate AS other_birthdate,
       o.role AS other_role,o.is_admin AS other_is_admin,
       o.is_main_admin AS other_is_main_admin,
       me.is_banned AS my_banned,me.deactivated_at AS my_deactivated,
       me.email_verified_at AS my_verified,me.birthdate AS my_birthdate,
       me.username AS my_username,me.role AS my_role,
       me.is_admin AS my_is_admin,me.is_main_admin AS my_is_main_admin,
       me.is_test_bot AS my_is_bot,
       o.city AS other_city,me.city AS my_city,
       op.dating_profile_created_at AS o_created,
       mp.dating_profile_created_at AS m_created,
       op.dating_visible AS o_vis,mp.dating_visible AS m_vis,
       op.dating_suspended AS o_susp,mp.dating_suspended AS m_susp,
       op.show_city AS o_city_ok,mp.show_city AS m_city_ok,
       op.account_visibility AS o_acc,mp.account_visibility AS m_acc,
       op.coarse_lat AS o_lat,op.coarse_lon AS o_lon,
       mp.coarse_lat AS m_lat,mp.coarse_lon AS m_lon
     FROM matches m JOIN users o
       ON o.id=CASE WHEN m.user_a_id=?2 THEN m.user_b_id ELSE m.user_a_id END
     JOIN users me ON me.id=?2
     LEFT JOIN profiles op ON op.user_id=o.id
     LEFT JOIN profiles mp ON mp.user_id=?2
     WHERE m.id=?1 AND (m.user_a_id=?2 OR m.user_b_id=?2)
       AND m.user_a_id<>m.user_b_id`,
    matchId, user.id); // 140/9463 DB-Fehler ehrlich rauf (Heal+Retry), nicht 404-Fake
  const cityOk116 = (c) => typeof c === 'string'
    && !['', '0', 'false', 'null', 'true', 'none', '-']
      .includes(c.trim().toLowerCase())
    && !/[0-9+°:]/.test(c) && !/straße|strasse/i.test(c)
    && !!safeCity(c);
  const coarseOk116 = (lat, lon) => [lat, lon].every((v) =>
    typeof v === 'number' && Number.isFinite(v))
    && Math.abs(lat) <= 90 && Math.abs(lon) <= 180
    && Math.abs(lat * 20 - Math.round(lat * 20)) < 0.001
    && Math.abs(lon * 20 - Math.round(lon * 20)) < 0.001;
  // 133/8763: eigene Eligibility frisch aus DB (Session-Stand
  // konnte veraltet sein: Bann/Deaktivierung/Alter/Verifizierung
  // nach Login). Haupt-Admin nie ausgesperrt wie currentUser;
  // sein Bann-Flag schliesst auch als Gegenueber nichts.
  // 153/12204: Schutz (nie Ban/Suspension) per Name allein;
  // Rechte vergibt der Name nicht (Admin bleibt versteckt).
  const otherMain133 = row && isMainAdminName({ username: row.other_username });
  const meMain133 = row && isMainAdminName({ username: row.my_username });
  if (!row || presentTs(row.unmatched_at)
      || isBotIdentity153({ username: row.other_username, email: row.other_email, is_test_bot: row.other_is_bot }) /*153/11943 Bots nie Dating*/
      || isBotIdentity153({ username: row.my_username, email: row.my_email, is_test_bot: row.my_is_bot })
      || (!otherMain133 && strictFlag(row.other_banned))
      || presentTs(row.other_deactivated)
      || (!meMain133 && (strictFlag(row.my_banned)
        || presentTs(row.my_deactivated) || !presentTs(row.my_verified)
        || !adultOk(row.my_birthdate)))
      || (!otherMain133 && activeSuspensionUntil({ suspended_until: row.other_suspended }))
      || (!meMain133 && activeSuspensionUntil({ suspended_until: row.my_suspended })) // 117/7164+153/12204 Haupt-Admin nie gesperrt
      || !presentTs(row.other_verified) || !adultOk(row.other_birthdate)
      || !presentTs(row.o_created) || !presentTs(row.m_created)
      || !strictFlag(row.o_vis) || !strictFlag(row.m_vis)
      || strictFlag(row.o_susp) || strictFlag(row.m_susp)
      || !strictFlag(row.o_city_ok) || !strictFlag(row.m_city_ok)
      || !['public', 'followers'].includes(row.o_acc || 'public')
      || !['public', 'followers'].includes(row.m_acc || 'public')
      || !cityOk116(row.other_city) || !cityOk116(row.my_city)
      || !coarseOk116(row.o_lat, row.o_lon)
      || !coarseOk116(row.m_lat, row.m_lon))
    return null;
  try { // Block schliesst Chat+Anruf beidseitig (Tabelle optional)
    const blocked = await first(env,
      `SELECT 1 AS x FROM blocks WHERE (blocker_id=?1 AND blocked_id=?2)
        OR (blocker_id=?2 AND blocked_id=?1) LIMIT 1`, user.id, row.other_id);
    if (blocked) return null;
  } catch { /* keine blocks-Tabelle = kein Block */ }
  return { match_id: row.id, other_id: row.other_id,
    me_main134: !!meMain133, other_main134: !!otherMain133,
    other: { id: row.other_id, username: safeAltUsername(row.other_username),
      display_name: safeDisplayName({ display_name: row.other_display_name, username: row.other_username }), is_test_bot: false } }; // 120/7429 Name nie roh
}
const datingUnavailable112 = () => fail(503, 'temporarily_unavailable',
  'Dating-Chat ist gerade nicht verfügbar. Es wurde nichts gesendet, bitte gleich noch einmal versuchen.',
  { reason: 'database_unavailable', retryable: true, retry_after_seconds: 30 });
async function datingMatch112(env, user, matchId, action, method, body, url, req = null, retried140 = false) {
  // 114/6864: leichtes Polling - ETag aus Cursor+IDs, 304 ohne Body.
  const pollEtag = async (parts) => '"' + (await sha256hex(
    JSON.stringify(parts))).slice(0, 32) + '"';
  const notModified = (etag) =>
    inmMatches125(req && req.headers.get('if-none-match'), etag) // 125/7954 kein '*'
      ? new Response(null, { status: 304, headers: { etag,
          'cache-control': 'private, no-cache',
          'x-content-type-options': 'nosniff' } }) : null;
  if (action === 'location' || action === 'standort')
    return fail(410, 'dating_location_only',
      'Standort nur grob im Dating-Swipe.',
      { reason: 'dating_location_only', retryable: false });
  // 126 TEXT: Match-Text echt (text/message/messages/chat/
  // nachricht unten), andere Aliase ehrlich unsupported.
  if (['antwort', 'antworten', 'reply', 'replies', 'nachrichten', 'textnachricht', 'chatnachricht', 'privatnachricht', 'direktnachricht', 'kurznachricht', 'beitrag', 'kommentieren', 'posten', 'schreiben', 'tippen', 'typing', 'tastatur', 'keyboard', 'sms', 'txt', 'texting'].includes(action) && method !== 'GET')
    return fail(400, 'unsupported_content',
      'Text bitte direkt im Match-Chat senden. Es wurde nichts gesendet.',
      { reason: 'unsupported_content', retryable: false });
  let gate;
  try { gate = await matchGate112(env, user, matchId); }
  catch (e) {
    // 140/9463: Tabelle/Spalte nach Ready gedroppt - Force-
    // Heal + 1 Retry statt dauerhaft 503/404 (wie Auth 138).
    if (!/no such (table|column)|has no column/i.test(String(e && e.message || ''))) {
      console.error('dating gate', e && e.message); return datingUnavailable112();
    }
    try {
      await ensureAuthTables(env, true);
      await ensureProfileReadTables(env, true);
      await ensureDating112(env, true);
      gate = await matchGate112(env, user, matchId);
    } catch (e2) { console.error('dating gate', e2 && e2.message); return datingUnavailable112(); }
  }
  if (!gate) return fail(404, 'match_not_found',
    'Chat nicht gefunden. Chat und Anruf gehen nur nach einem Match.',
    { reason: 'match_not_found', retryable: false });
  // 140/9467: Query ehrlich (nach Gate, kein Match-Oracle):
  // ?foo=/doppelter Cursor wurde still ignoriert.
  const allowedQ140 = method !== 'GET' ? []
    : action === 'voice' ? ['after_id', 'before_id']
    : action === 'call/signals' ? ['after_id']
    : ['text', 'message', 'messages', 'chat', 'nachricht'].includes(action)
      ? ['before_id'] : [];
  if (queryBad140(url, allowedQ140))
    return fail(400, 'field_unsupported', 'Diese Angabe gibt es hier nicht. Es wurde nichts gesendet.');
  // 129/8317: Insert nur, wenn das Gate im selben Statement noch
  // offen ist (Audit128 F10). Flag-SQL wie strictFlag/chatrooms.
  const flag129 = FLAG_SQL; // vorhandener strictFlag-Spiegel
  const gatedInsert129 = async (table, cols, vals) => {
    // 130/8419: Gate auch fuer mich im Insert (Sperre/Bann/
    // Verifizierung/Stadt/Alter 18-120 Berlin) - vorher nur
    // Gate-Check davor, Race konnte Text/Voice/Anruf senden.
    const t130 = berlinToday();
    const ymd130 = (dy, addDays) => {
      const d = new Date(Date.UTC(t130.y + dy, t130.m - 1, t130.d));
      if (d.getUTCMonth() !== t130.m - 1) d.setUTCDate(0);
      d.setUTCDate(d.getUTCDate() + (addDays || 0));
      return d.toISOString().slice(0, 10);
    };
    const birthWin130 = [ymd130(-121, 1), ymd130(-18, 0)];
    const suspOk130 = (c) => `(${c} IS NULL`
      + ` OR lower(trim(CAST(${c} AS TEXT))) IN ('','0','false','null')`
      + ` OR (julianday(${c}) IS NOT NULL`
      + ` AND julianday(${c})<=julianday('now')))`;
    let blockSql = '';
    try {
      const probe = await schemaProbe105(env, ['blocks']);
      if (probe.tables.has('blocks')) blockSql =
        ` AND NOT EXISTS (SELECT 1 FROM blocks bk`
        + ` WHERE (bk.blocker_id=? AND bk.blocked_id=?)`
        + ` OR (bk.blocker_id=? AND bk.blocked_id=?))`;
    } catch { /* keine blocks-Tabelle = kein Block wie Gate */ }
    const binds = [...vals, gate.other_id, user.id, matchId,
      user.id, gate.other_id, gate.other_id, user.id];
    if (blockSql) binds.push(user.id, gate.other_id,
      gate.other_id, user.id);
    return run(env,
      `INSERT OR IGNORE INTO ${table}(${cols.join(',')})`
      + ` SELECT ${cols.map(() => '?').join(',')}`
      + ` FROM matches m`
      + ` JOIN users o ON o.id=? JOIN users me ON me.id=?`
      + ` LEFT JOIN profiles op ON op.user_id=o.id`
      + ` LEFT JOIN profiles mp ON mp.user_id=me.id`
      + ` WHERE m.id=? AND m.user_a_id<>m.user_b_id`
      + ` AND ((m.user_a_id=? AND m.user_b_id=?)`
      + ` OR (m.user_a_id=? AND m.user_b_id=?))`
      + ` AND ${TS_ABSENT_SQL('m.unmatched_at')}`
      + ` AND ${notBotIdentitySql153('o')} /*153/11943*/`
      + ` AND ${notBotIdentitySql153('me')}`
      // 134/8844: Insert = Gate (133). Haupt-Admin wird nie
      // durch Bann-Flag/Deaktivierung/Verifizierung/Alter
      // ausgesperrt - Lesen ging, Senden war sonst 404.
      + (gate.other_main134 ? '' : ` AND NOT ${flag129('o.is_banned')}`)
      + (gate.me_main134 ? '' : ` AND NOT ${flag129('me.is_banned')}`)
      + ` AND ${suspOk130('o.suspended_until')}`
      + ` AND ${suspOk130('me.suspended_until')}`
      + ` AND ${TS_ABSENT_SQL('o.deactivated_at')}`
      + (gate.me_main134 ? ''
        : ` AND ${TS_ABSENT_SQL('me.deactivated_at')}`
          + ` AND NOT ${TS_ABSENT_SQL('me.email_verified_at')}`)
      + ` AND date(o.birthdate)=o.birthdate`
      + ` AND o.birthdate BETWEEN '${birthWin130[0]}' AND '${birthWin130[1]}'`
      + (gate.me_main134 ? ''
        : ` AND date(me.birthdate)=me.birthdate`
          + ` AND me.birthdate BETWEEN '${birthWin130[0]}' AND '${birthWin130[1]}'`)
      + ` AND trim(COALESCE(o.city,''))<>''`
      + ` AND trim(COALESCE(me.city,''))<>''`
      + ` AND NOT ${TS_ABSENT_SQL('o.email_verified_at')}`
      + ` AND NOT ${TS_ABSENT_SQL('op.dating_profile_created_at')}`
      + ` AND NOT ${TS_ABSENT_SQL('mp.dating_profile_created_at')}`
      + ` AND ${flag129('op.dating_visible')}`
      + ` AND ${flag129('mp.dating_visible')}`
      + ` AND NOT ${flag129('op.dating_suspended')}`
      + ` AND NOT ${flag129('mp.dating_suspended')}`
      + ` AND ${flag129('op.show_city')}`
      + ` AND ${flag129('mp.show_city')}`
      + ` AND COALESCE(op.account_visibility,'public') IN ('public','followers')`
      + ` AND COALESCE(mp.account_visibility,'public') IN ('public','followers')`
      + ` AND op.coarse_lat BETWEEN -90 AND 90`
      + ` AND op.coarse_lon BETWEEN -180 AND 180`
      + ` AND mp.coarse_lat BETWEEN -90 AND 90`
      + ` AND mp.coarse_lon BETWEEN -180 AND 180`
      + ` AND abs(op.coarse_lat*20-round(op.coarse_lat*20))<0.001`
      + ` AND abs(op.coarse_lon*20-round(op.coarse_lon*20))<0.001`
      + ` AND abs(mp.coarse_lat*20-round(mp.coarse_lat*20))<0.001`
      + ` AND abs(mp.coarse_lon*20-round(mp.coarse_lon*20))<0.001`
      + blockSql, ...binds);
  };
  const gateClosed129 = () => fail(404, 'match_not_found',
    'Chat nicht gefunden. Chat und Anruf gehen nur nach einem Match.',
    { reason: 'match_not_found', retryable: false });
  try {
    // 126 TEXT: Match-Text senden/lesen echt in messages.
    const sendMatchText126 = async (b) => {
      if (['location', 'standort', 'lat', 'lon', 'latitude',
           'longitude', 'coords', 'coordinates'].some(
             (f) => b[f] !== undefined))
        return fail(410, 'dating_location_only',
          'Standort nur grob im Dating-Swipe.',
          { reason: 'dating_location_only', retryable: false });
      // 132/8619: match_id im Body darf nicht still von der
      // Route abweichen (sonst landet Text in anderem Match).
      if (b.match_id !== undefined && b.match_id !== null
          && Number(b.match_id) !== matchId)
        return fail(400, 'invalid_match',
          'Match passt nicht. Es wurde nichts gesendet.');
      if (Object.keys(b).some((k) => !['body', 'text', 'message',
          'client_msg_id', 'match_id'].includes(k) &&
          b[k] !== undefined && b[k] !== null && b[k] !== false &&
          b[k] !== ''))
        return fail(400, 'text_option_unsupported',
          'Diese Option gibt es bei Textnachrichten nicht (nur Text oder Sprachnachricht). Es wurde nichts gesendet.');
      const vals = ['body', 'text', 'message'].map((f) => b[f])
        .filter((v) => v !== undefined && v !== null && v !== '');
      if (!vals.length || vals.some((v) => typeof v !== 'string') ||
          new Set(vals.map((v) => v.trim())).size > 1)
        return fail(400, 'invalid_text',
          'Bitte eine Nachricht schreiben. Es wurde nichts gesendet.');
      const raw = vals[0].replace(/[\u0000-\u0008\u000B-\u001F\u007F-\u009F\u200B\u200E\u200F\u202A-\u202E\u2060-\u2064\u2066-\u2069\uFEFF]/g, '').trim();
      if (!raw) return fail(400, 'invalid_text',
        'Bitte eine Nachricht schreiben. Es wurde nichts gesendet.');
      if ([...raw].length > 1000) return fail(400, 'text_too_long',
        'Nachricht zu lang: maximal 1000 Zeichen. Es wurde nichts gesendet.');
      const clientMsgId = b.client_msg_id ?? null;
      if (clientMsgId !== null && !(isStr(clientMsgId) &&
          /^[A-Za-z0-9._:-]{1,64}$/.test(clientMsgId)))
        return fail(400, 'invalid_client_msg_id',
          'Ungültige client_msg_id. Es wurde nichts gesendet.');
      const stored = raw
        .replace(/-?(?:[0-8]?\d|90)[.,]\d{2,}\s*[,;/]\s*-?(?:1[0-7]\d|\d{1,2}|180)[.,]\d{2,}/g,
          '[Standort entfernt]');
      if (clientMsgId) {
        const dup = await first(env,
          `SELECT id,match_id,body,created_at,read_at FROM messages
            WHERE sender_id=?1 AND client_msg_id=?2`,
          user.id, clientMsgId).catch(() => null);
        if (dup) {
          if (dup.match_id !== matchId || dup.body !== stored)
            return fail(409, 'client_msg_conflict',
              'Diese Nachricht wurde mit anderem Inhalt schon gesendet.');
          return json(200, { ok: true, id: dup.id, duplicate: true,
            match_id: matchId, voice_only: false, text_and_voice: true,
            message: { id: dup.id, kind: 'text', match_id: matchId,
              sender_id: user.id, receiver_id: gate.other_id,
              mine: true, body: dup.body,
              created_at: dup.created_at, read_at: dup.read_at || null } });
        }
      }
      const mod = await moderate(env, user, raw, 'dating');
      if (!mod.allowed) {
        const cat = mod.cls?.category === 'csam'
          ? 'schwer verbotene Inhalte'
          : mod.cls?.category === 'extremismus'
            ? 'rechtsextreme Inhalte' : 'pornografische Inhalte';
        return fail(403, mod.permanent ? 'permanent_ban'
          : mod.warned ? 'warning' : 'blocked',
          `🚫 Blockiert: ${cat} sind in Flivanto verboten. Die Nachricht wurde nicht gesendet.`);
      }
      if (!(await rateOk(env, user, `dating-text:${user.id}`, 30, 60)))
        return fail(429, 'rate_limited',
          'Zu viele Nachrichten in kurzer Zeit. Bitte kurz warten.',
          { retry_after_seconds: 60 });
      const r = await gatedInsert129('messages',
        ['match_id', 'sender_id', 'receiver_id', 'body', 'client_msg_id'],
        [matchId, user.id, gate.other_id, stored, clientMsgId]);
      if (!(r.meta && r.meta.changes)) {
        // 129: Duplikat (Retry) ehrlich wie oben, sonst Gate zu.
        if (clientMsgId) {
          const dup2 = await first(env,
            `SELECT id,match_id,body,created_at,read_at FROM messages
              WHERE sender_id=?1 AND client_msg_id=?2`,
            user.id, clientMsgId).catch(() => null);
          if (dup2 && dup2.match_id === matchId && dup2.body === stored)
            return json(200, { ok: true, id: dup2.id, duplicate: true,
              match_id: matchId, voice_only: false, text_and_voice: true,
              message: { id: dup2.id, kind: 'text', match_id: matchId,
                sender_id: user.id, receiver_id: gate.other_id,
                mine: true, body: dup2.body,
                created_at: dup2.created_at,
                read_at: dup2.read_at || null } });
          if (dup2) return fail(409, 'client_msg_conflict',
            'Diese Nachricht wurde mit anderem Inhalt schon gesendet.');
        }
        return gateClosed129();
      }
      const saved = await first(env,
        'SELECT id,body,created_at,read_at FROM messages WHERE id=?1',
        r.meta.last_row_id);
      return json(201, { ok: true, id: saved.id, duplicate: false,
        match_id: matchId, voice_only: false, text_and_voice: true,
        message: { id: saved.id, kind: 'text', match_id: matchId,
          sender_id: user.id, receiver_id: gate.other_id, mine: true,
          body: saved.body, created_at: saved.created_at,
          read_at: saved.read_at || null } });
    };
    if (['text', 'message', 'messages', 'chat', 'nachricht']
        .includes(action)) {
      if (method === 'GET') {
        if (!(await rateOk(env, user, `dating-text-list:${user.id}`, 180, 60)))
          return fail(429, 'rate_limited', 'Zu viele Anfragen in kurzer Zeit. Bitte kurz warten.', { retry_after_seconds: 60 });
        const beforeRaw129 = url.searchParams.get('before_id');
        const before129 = beforeRaw129 === null ? null
          : (/^\d{1,15}$/.test(beforeRaw129) && Number(beforeRaw129) > 0
            ? Number(beforeRaw129) : NaN);
        if (before129 !== null && !Number.isSafeInteger(before129))
          return fail(400, 'invalid_cursor', 'Ungültiger Nachrichten-Cursor.');
        const rows = await all(env,
          `SELECT id,match_id,sender_id,receiver_id,body,created_at,read_at,edited_at
             FROM messages WHERE match_id=?1`
          + (before129 ? ' AND id<?2' : '')
          + ` ORDER BY id DESC LIMIT 101`,
          ...(before129 ? [matchId, before129] : [matchId]));
        const page = rows.slice(0, 100).reverse();
        return json(200, { ok: true, match_id: matchId,
          other: gate.other, voice_only: false, text_and_voice: true,
          has_more: rows.length > 100,
          next_before_id: page.length ? page[0].id : null,
          text_messages: page.map((r) => ({ id: r.id, kind: 'text',
            match_id: matchId, sender_id: r.sender_id,
            receiver_id: r.receiver_id, mine: r.sender_id === user.id,
            body: ['warn', 'permanent'].includes(
                classifyText(r.body || '', 'chat').action)
              ? null : r.body,
            created_at: r.created_at, read_at: r.read_at || null, edited_at: r.edited_at || null, edited: !!r.edited_at })), /*155/13128*/
          messages: page.map((r) => ({ id: r.id, kind: 'text',
            match_id: matchId, sender_id: r.sender_id,
            receiver_id: r.receiver_id, mine: r.sender_id === user.id,
            body: ['warn', 'permanent'].includes(
                classifyText(r.body || '', 'chat').action)
              ? null : r.body,
            created_at: r.created_at, read_at: r.read_at || null, edited_at: r.edited_at || null, edited: !!r.edited_at })) }); /*155/13128*/
      }
      if (method === 'POST') return sendMatchText126(body || {});
    }
    if (action === 'voice') {
      if (method === 'GET') {
        if (!(await rateOk(env, user, `dating-voice-list:${user.id}`, 120, 60)))
          return fail(429, 'rate_limited', 'Zu viele Anfragen in kurzer Zeit. Bitte kurz warten.', { retry_after_seconds: 60 }); // 125/7955
        const afterRaw = url.searchParams.get('after_id');
        const after = afterRaw === null || afterRaw === '0' ? 0
          : (/^\d{1,15}$/.test(afterRaw) ? Number(afterRaw) : NaN);
        const beforeRaw129 = url.searchParams.get('before_id');
        const before129 = beforeRaw129 === null ? null
          : (/^\d{1,15}$/.test(beforeRaw129) && Number(beforeRaw129) > 0
            ? Number(beforeRaw129) : NaN);
        if (!Number.isSafeInteger(after)
            || (before129 !== null && !Number.isSafeInteger(before129))
            || (before129 !== null && after > 0))
          return fail(400, 'invalid_cursor', 'Ungültiger Nachrichten-Cursor.');
        const rows = await all(env,
          `SELECT id,match_id,sender_id,mime,byte_size,duration_ms,created_at,read_at
           FROM dating_voice_messages WHERE match_id=?1`
          + (before129 ? ' AND id<?2' : ' AND id>?2')
          + ` AND deleted_at IS NULL
             AND mime IN ('audio/webm','audio/ogg','audio/mp4')
             AND duration_ms BETWEEN 500 AND 120000
             AND byte_size BETWEEN 512 AND 1000000
             AND length(data_base64)>0
             ORDER BY id ${before129 ? 'DESC' : 'ASC'} LIMIT 51`,
          matchId, before129 || after); // 116/7064 keine Fake-Voice
        const page = before129 ? rows.slice(0, 50).reverse()
          : rows.slice(0, 50);
        // 125/7954: user.id (mine/other unterscheiden sich je
        // Konto - Konto-Wechsel bekam fremdes 304) + has_more
        // (51. Voice aenderte sonst nichts am ETag).
        const etag = await pollEtag(['dating-voice', user.id, matchId, after, before129,
          rows.length > 50,
          page.map((r) => [r.id, r.read_at || null])]);
        const nm = notModified(etag); if (nm) return nm;
        return json(200, { ok: true, match_id: matchId, other: gate.other,
          voice_only: false, text_and_voice: true, etag, has_more: rows.length > 50,
          next_after_id: page.length ? page[page.length - 1].id : after,
          next_before_id: page.length ? page[0].id : null,
          voice_messages: page.map((r) => ({ id: r.id, match_id: r.match_id,
            sender_id: r.sender_id, mine: r.sender_id === user.id,
            mime: r.mime, byte_size: r.byte_size, duration_ms: r.duration_ms,
            created_at: r.created_at, read_at: r.read_at || null,
            has_audio: true })) },
          { etag, 'cache-control': 'private, no-cache' });
      }
      if (method === 'POST') {
        // 126 TEXT: Text ohne Audio ist eine Textnachricht;
        // Text+Audio zusammen ehrlich ablehnen (getrennt senden).
        if (['text', 'body', 'message'].some(
            (f) => body[f] !== undefined && body[f] !== null && body[f] !== '')) {
          const hasAudio126 = !!(body.audio || body.audio_base64 ||
            body.data_base64);
          if (!hasAudio126) return sendMatchText126(body);
          return fail(400, 'unsupported_content',
            'Text und Sprachnachricht bitte getrennt senden. Es wurde nichts gesendet.',
            { reason: 'unsupported_content', retryable: false });
        }
        if (['caption', 'transcript'].some(
            (f) => body[f] !== undefined && body[f] !== null && body[f] !== ''))
          return fail(400, 'unsupported_content',
            'Das geht hier nicht. Text oder Sprachnachricht kannst du im Chat senden. Es wurde nichts gesendet.',
            { reason: 'unsupported_content', retryable: false });
        if (['location', 'standort', 'lat', 'lon', 'latitude', 'longitude',
             'coords', 'coordinates'].some((f) => body[f] !== undefined))
          return fail(410, 'dating_location_only',
            'Standort nur grob im Dating-Swipe.',
            { reason: 'dating_location_only', retryable: false });
        const audio = (body.audio && typeof body.audio === 'object'
          && !Array.isArray(body.audio)) ? body.audio : body;
        // 121/7567: verschachtelt galt das Verbot nicht -
        // audio:{text/location/...} wurde still verworfen und
        // nur die Voice gesendet (Fake-Erfolg fuer die Angabe).
        if (audio !== body) {
          if (['text', 'body', 'message', 'caption', 'transcript'].some(
              (f) => audio[f] !== undefined && audio[f] !== null && audio[f] !== ''))
            return fail(400, 'unsupported_content',
              'Text bitte als eigene Nachricht im Chat senden. Es wurde nichts gesendet.',
              { reason: 'unsupported_content', retryable: false });
          if (['location', 'standort', 'lat', 'lon', 'latitude', 'longitude',
               'coords', 'coordinates'].some((f) => audio[f] !== undefined))
            return fail(410, 'dating_location_only',
              'Standort nur grob im Dating-Swipe.',
              { reason: 'dating_location_only', retryable: false });
          if (Object.keys(audio).some((k) => !['mime', 'data_base64',
              'audio_base64', 'duration_ms', 'client_msg_id'].includes(k))
              || Object.keys(body).some((k) => !['audio', 'client_msg_id'].includes(k)))
            return fail(400, 'field_unsupported',
              'Diese Angabe gibt es bei einer Sprachnachricht nicht. Es wurde nichts gesendet.');
        } else if (Object.keys(body).some((k) => !['mime', 'data_base64',
            'audio_base64', 'duration_ms', 'client_msg_id'].includes(k))) {
          return fail(400, 'field_unsupported',
            'Diese Angabe gibt es bei einer Sprachnachricht nicht. Es wurde nichts gesendet.');
        }
        const mime = audio.mime, data = audio.data_base64 || audio.audio_base64;
        const duration = audio.duration_ms;
        const clientMsgId = audio.client_msg_id ?? body.client_msg_id ?? null;
        if (!['audio/webm', 'audio/ogg', 'audio/mp4'].includes(mime)
            || !isStr(data) || !/^[A-Za-z0-9+/]+={0,2}$/.test(data.replace(/\s/g, ''))
            || !Number.isSafeInteger(duration) || duration < 500 || duration > 120000
            || (clientMsgId !== null && !(isStr(clientMsgId)
                && /^[A-Za-z0-9._:-]{1,64}$/.test(clientMsgId))))
          return fail(400, 'invalid_voice',
            'Bitte eine Sprachnachricht (0,5 bis 120 Sekunden) senden. Es wurde nichts gesendet.');
        const cleanData = data.replace(/\s/g, '');
        // 132/8620: ungueltige Base64-Laenge (mod 4 == 1) bzw.
        // Padding ohne 4er-Laenge nie als Voice speichern.
        if (cleanData.length % 4 === 1
            || (cleanData.includes('=') && cleanData.length % 4 !== 0))
          return fail(400, 'invalid_voice',
            'Bitte eine Sprachnachricht (0,5 bis 120 Sekunden) senden. Es wurde nichts gesendet.');
        const byteSize = Math.floor(cleanData.length * 3 / 4)
          - (cleanData.endsWith('==') ? 2 : cleanData.endsWith('=') ? 1 : 0);
        if (byteSize < 512 || byteSize > 1000000) // 116 wie chatrooms validVoice
          return fail(400, 'invalid_voice',
            'Sprachnachricht zu groß (max. 1 MB). Es wurde nichts gesendet.');
        // 132/8620: wie chatrooms match-voice - Duplikat nur bei
        // gleichem Inhalt, sonst 409 statt Fake-Erfolg; geloeschtes
        // Duplikat ehrlich als deleted melden.
        const audioHash132 = await sha256hex(cleanData);
        const dupVoice132 = async () => {
          if (!clientMsgId) return null;
          const dup = await first(env,
            `SELECT id,match_id,mime,byte_size,duration_ms,audio_hash,deleted_at
               FROM dating_voice_messages
              WHERE sender_id=?1 AND client_msg_id=?2`, user.id, clientMsgId)
            .catch(() => null);
          if (!dup) return null;
          if (dup.match_id !== matchId || dup.mime !== mime
              || dup.duration_ms !== duration
              || (dup.audio_hash ? dup.audio_hash !== audioHash132
                  : dup.byte_size !== byteSize))
            return fail(409, 'client_msg_conflict',
              'Diese Sprachnachricht wurde mit anderem Inhalt schon gesendet. Bitte erneut aufnehmen.');
          return json(200, { ok: true, id: dup.id, duplicate: true,
            deleted: !!dup.deleted_at,
            voice_only: false, text_and_voice: true });
        };
        { const dupRes132 = await dupVoice132();
          if (dupRes132) return dupRes132; }
        if (!(await rateOk(env, user, `dating-voice:${user.id}`, 10, 60)))
          return fail(429, 'rate_limited', 'Zu viele Sprachnachrichten in kurzer Zeit. Bitte kurz warten.');
        const extra = await extraNotNullCols(env, 'dating_voice_messages',
          ['id', 'match_id', 'sender_id', 'receiver_id', 'mime', 'data_base64',
           'byte_size', 'duration_ms', 'client_msg_id', 'audio_hash',
           'read_at', 'deleted_at', 'created_at']);
        // 130/8407: ms-Zeit wie chatrooms-Inserts (Vorschau-Tie).
        const cols = ['match_id', 'sender_id', 'receiver_id', 'mime', 'data_base64',
          'byte_size', 'duration_ms', 'client_msg_id', 'audio_hash', 'created_at',
          ...extra.map((c) => c.name)];
        const r = await gatedInsert129('dating_voice_messages', cols,
          [matchId, user.id, gate.other_id, mime, cleanData, byteSize,
           duration, clientMsgId, audioHash132,
           new Date().toISOString().replace('T', ' ').slice(0, 23),
           ...extra.map((c) => c.value)]);
        if (!(r.meta && r.meta.changes)) {
          const dupRes132 = await dupVoice132(); // 132/8620
          if (dupRes132) return dupRes132;
          return gateClosed129();
        }
        return json(201, { ok: true, id: r.meta?.last_row_id, duplicate: false,
          match_id: matchId, voice_only: false, text_and_voice: true,
          voice_message: { id: r.meta?.last_row_id, match_id: matchId,
            sender_id: user.id, mine: true, mime, byte_size: byteSize,
            duration_ms: duration, has_audio: true } });
      }
    }
    if (action === 'call/signal' && method === 'POST') {
      if (hasForeignField(body, ['kind', 'call_id', 'payload', 'sdp', 'candidate', 'media', 'call_type']))
        return fail(400, 'field_unsupported',
          'Diese Angabe gibt es bei der Anruf-Signalisierung nicht. Es wurde nichts gesendet.');
      const kind = isStr(body.kind) ? body.kind.trim().toLowerCase() : '';
      if (!['ring', 'offer', 'answer', 'ice', 'accept', 'decline',
            'hangup', 'ended'].includes(kind)
          || !isStr(body.call_id) || !/^[A-Za-z0-9._:-]{1,64}$/.test(body.call_id))
        return fail(400, 'invalid_signal',
          'Ungültiges Anruf-Signal. Es wurde nichts gesendet.');
      // 115/6964: media=audio|video (voice=audio), auch im
      // Payload; Konflikt/ungueltig ehrlich 400 statt raten.
      const mediaNorm = (v) => {
        if (v === undefined || v === null || v === '') return null;
        if (!isStr(v)) return 'invalid';
        const m = v.trim().toLowerCase();
        return m === 'video' ? 'video'
          : (m === 'audio' || m === 'voice') ? 'audio' : 'invalid';
      };
      const mediaA116 = mediaNorm(body.media);
      const mediaB116 = mediaNorm(body.call_type);
      const mediaBody = (mediaA116 && mediaB116 && mediaA116 !== mediaB116)
        ? 'invalid' : (mediaA116 || mediaB116); // 116 Konflikt ehrlich 400
      const mediaPayload = (body.payload && typeof body.payload === 'object'
        && !Array.isArray(body.payload))
        ? mediaNorm(body.payload.media ?? body.payload.call_type) : null;
      if (mediaBody === 'invalid' || mediaPayload === 'invalid'
          || (mediaBody && mediaPayload && mediaBody !== mediaPayload))
        return fail(400, 'invalid_media',
          'Anruf-Typ bitte audio oder video. Es wurde nichts gesendet.',
          { reason: 'invalid_media', retryable: false });
      // 120/7425-7428: Payload strikt je Signal-Art. Vorher wurde
      // beliebiges JSON/Text bis 8 KB gespeichert und ans Match
      // weitergegeben - ein Text-/Koordinaten-Kanal am Voice-only
      // und Standort-Verbot vorbei (nur Objekt-Keys lat/lon wurden
      // erkannt, Klartext "50.97,10.31" oder {note:"..."} ging durch).
      // Jetzt nur echte WebRTC-Formen: offer/answer {sdp[,type]},
      // ice {candidate,sdpMid,sdpMLineIndex,usernameFragment},
      // ring/accept/decline/hangup/ended ohne Payload (nur media).
      const payloadRaw = body.payload !== undefined ? body.payload
        : (body.sdp !== undefined ? { sdp: body.sdp }
          : (body.candidate !== undefined ? { candidate: body.candidate } : null));
      const coordText120 = (t) => /"(lat|lon|lng|latitude|longitude|coords?|coordinates|location|standort|gps)"\s*:/i.test(t)
        || /\b(lat|lon|lng|latitude|longitude|standort|gps)\s*[:=]/i.test(t)
        || /-?\d{1,2}\.\d{4,}\s*[,;]\s*-?\d{1,3}\.\d{4,}/.test(t);
      let payload = null, media = mediaBody || mediaPayload || null;
      const badSignal120 = () => fail(400, 'invalid_signal',
        'Ungültiges Anruf-Signal. Es wurde nichts gesendet.');
      if (['ring', 'accept', 'decline', 'hangup', 'ended'].includes(kind)) {
        if (payloadRaw !== null && payloadRaw !== undefined
            && !(typeof payloadRaw === 'object' && !Array.isArray(payloadRaw)
              && Object.keys(payloadRaw).every((k) => ['media', 'call_type'].includes(k))))
          return badSignal120();
      } else if (kind === 'offer' || kind === 'answer') {
        if (!payloadRaw || typeof payloadRaw !== 'object' || Array.isArray(payloadRaw)
            || !Object.keys(payloadRaw).every((k) =>
              ['sdp', 'type', 'media', 'call_type'].includes(k))
            || (payloadRaw.type !== undefined && payloadRaw.type !== kind)
            || !isStr(payloadRaw.sdp) || payloadRaw.sdp.length > 32768
            || !/^v=0\r?\n/.test(payloadRaw.sdp)
            || !/(^|\n)m=audio \d+ /.test(payloadRaw.sdp)
            || coordText120(payloadRaw.sdp))
          return badSignal120();
        // 120/7428: media ehrlich aus aktiven m-Zeilen (Port != 0);
        // Frontend sendet kein media, Video stand sonst als audio
        // in der DB. Explizites media gegen SDP = ehrlich 400.
        const sdpMedia = /(^|\n)m=video [1-9]\d* /.test(payloadRaw.sdp)
          ? 'video' : 'audio';
        if (media && media !== sdpMedia)
          return fail(400, 'invalid_media',
            'Anruf-Typ passt nicht zum Angebot. Es wurde nichts gesendet.',
            { reason: 'invalid_media', retryable: false });
        media = sdpMedia;
        payload = JSON.stringify({ sdp: payloadRaw.sdp });
      } else if (kind === 'ice') {
        const c = payloadRaw;
        if (!c || typeof c !== 'object' || Array.isArray(c)
            || !Object.keys(c).every((k) => ['candidate', 'sdpMid',
              'sdpMLineIndex', 'usernameFragment', 'media', 'call_type'].includes(k))
            || !isStr(c.candidate) || c.candidate.length > 1024
            || !/^candidate:[A-Za-z0-9+/=_-]+ \d+ (udp|tcp) \d+ \S+ \d+ typ (host|srflx|prflx|relay)( |$)/i.test(c.candidate)
            || coordText120(c.candidate)
            || (c.sdpMid !== undefined && c.sdpMid !== null
              && !(isStr(c.sdpMid) && c.sdpMid.length <= 64))
            || (c.sdpMLineIndex !== undefined && c.sdpMLineIndex !== null
              && !(Number.isSafeInteger(c.sdpMLineIndex)
                && c.sdpMLineIndex >= 0 && c.sdpMLineIndex <= 16))
            || (c.usernameFragment !== undefined && c.usernameFragment !== null
              && !(isStr(c.usernameFragment) && c.usernameFragment.length <= 64
                && /^[A-Za-z0-9+/=_-]+$/.test(c.usernameFragment))))
          return badSignal120();
        payload = JSON.stringify({ candidate: c.candidate,
          sdpMid: c.sdpMid ?? null, sdpMLineIndex: c.sdpMLineIndex ?? null,
          usernameFragment: c.usernameFragment ?? null });
      }
      if (!media) media = 'audio';
      if (!(await rateOk(env, user, `dating-call-signal:${user.id}`, 120, 60)))
        return fail(429, 'rate_limited', 'Zu viele Anruf-Signale in kurzer Zeit. Bitte kurz warten.', { retry_after_seconds: 60 }); // 125/7955
      const extra = await extraNotNullCols(env, 'dating_call_signals',
        ['id', 'match_id', 'sender_id', 'receiver_id', 'kind', 'call_id',
         'payload', 'media', 'created_at']);
      const cols = ['match_id', 'sender_id', 'receiver_id', 'kind', 'call_id',
        'payload', 'media', ...extra.map((c) => c.name)];
      const r = await gatedInsert129('dating_call_signals', cols,
        [matchId, user.id, gate.other_id, kind, body.call_id, payload,
         media, ...extra.map((c) => c.value)]);
      if (!(r.meta && r.meta.changes)) return gateClosed129();
      // 118/7264 ehrlich: Signalisierung + STUN (wie Live),
      // KEIN TURN - direkte Verbindung kann in manchen Netzen
      // (symmetrisches NAT/Firewall) scheitern.
      return json(201, { ok: true, id: r.meta?.last_row_id, match_id: matchId,
        kind, call_id: body.call_id, media,
        media_defaulted: !(mediaBody || mediaPayload) && !['offer','answer'].includes(kind), // 120: SDP-media ist echt, kein Default
        turn_available: false, stun_available: true,
        ice_servers: DATING_ICE_SERVERS_118,
        webrtc: datingWebrtc118() });
    }
    if (action === 'call/signals' && method === 'GET') {
      if (!(await rateOk(env, user, `dating-call-poll:${user.id}`, 180, 60)))
        return fail(429, 'rate_limited', 'Zu viele Anfragen in kurzer Zeit. Bitte kurz warten.', { retry_after_seconds: 60 }); // 125/7955
      const afterRaw = url.searchParams.get('after_id');
      const after = afterRaw === null || afterRaw === '0' ? 0
        : (/^\d{1,15}$/.test(afterRaw) ? Number(afterRaw) : NaN);
      if (!Number.isSafeInteger(after))
        return fail(400, 'invalid_cursor', 'Ungültiger Signal-Cursor.');
      const rows = await all(env,
        `SELECT id,match_id,sender_id,kind,call_id,payload,media,created_at
         FROM dating_call_signals WHERE match_id=?1 AND id>?2
           AND (sender_id=?3 OR receiver_id=?3)
           AND datetime(replace(created_at,'T',' '))>=datetime('now','-10 minutes')
         ORDER BY id ASC LIMIT 101`, matchId, after, user.id); // 116 kein Geist-Klingeln alter Signale
      const page = rows.slice(0, 100);
      const etag = await pollEtag(['dating-call', user.id, matchId, after,
        rows.length > 100, page.map((r) => r.id)]); // 125/7954
      const nm = notModified(etag); if (nm) return nm;
      return json(200, { ok: true, match_id: matchId, other: gate.other,
        etag, has_more: rows.length > 100,
        turn_available: false, stun_available: true,
        ice_servers: DATING_ICE_SERVERS_118, // 118/7264
        webrtc: datingWebrtc118(),
        next_after_id: page.length ? page[page.length - 1].id : after,
        // 121/7567: Alt-Signale nie roh raus (Text-/Koordinaten-
        // Kanal an Voice-only/Standort vorbei) - nur echte
        // WebRTC-Formen wie beim Schreiben (120/7425), Rest weg.
        signals: page.flatMap((r) => {
          const kind = String(r.kind || '').trim().toLowerCase();
          if (!['ring', 'offer', 'answer', 'ice', 'accept', 'decline',
                'hangup', 'ended'].includes(kind)
              || !/^[A-Za-z0-9._:-]{1,64}$/.test(String(r.call_id || '')))
            return [];
          let pl = null;
          try { pl = r.payload ? JSON.parse(r.payload) : null; }
          catch { return []; }
          const coord = (t) => /"(lat|lon|lng|latitude|longitude|coords?|coordinates|location|standort|gps)"\s*:/i.test(t)
            || /\b(lat|lon|lng|latitude|longitude|standort|gps)\s*[:=]/i.test(t)
            || /-?\d{1,2}\.\d{4,}\s*[,;]\s*-?\d{1,3}\.\d{4,}/.test(t);
          if (['ring', 'accept', 'decline', 'hangup', 'ended'].includes(kind)) pl = null;
          else if (kind === 'offer' || kind === 'answer') {
            if (!pl || typeof pl !== 'object' || Array.isArray(pl)
                || !Object.keys(pl).every((k) => ['sdp', 'type'].includes(k))
                || !isStr(pl.sdp) || pl.sdp.length > 32768
                || !/^v=0\r?\n/.test(pl.sdp) || coord(pl.sdp)) return [];
            pl = { sdp: pl.sdp };
          } else {
            if (!pl || typeof pl !== 'object' || Array.isArray(pl)
                || !Object.keys(pl).every((k) => ['candidate', 'sdpMid',
                  'sdpMLineIndex', 'usernameFragment'].includes(k))
                || !isStr(pl.candidate) || pl.candidate.length > 1024
                || !/^candidate:[A-Za-z0-9+/=_-]+ \d+ (udp|tcp) \d+ \S+ \d+ typ (host|srflx|prflx|relay)( |$)/i.test(pl.candidate)
                || coord(pl.candidate)) return [];
            pl = { candidate: pl.candidate, sdpMid: pl.sdpMid ?? null,
              sdpMLineIndex: pl.sdpMLineIndex ?? null,
              usernameFragment: pl.usernameFragment ?? null };
          }
          return [{ id: r.id, match_id: r.match_id, sender_id: r.sender_id,
            mine: r.sender_id === user.id, kind, call_id: r.call_id,
            media: r.media === 'video' ? 'video' : 'audio',
            payload: pl, created_at: r.created_at }];
        }) },
        { etag, 'cache-control': 'private, no-cache' });
    }
  } catch (e) {
    // 140/9463: Lesen nach Drop heilen+Retry (POST nie blind
    // wiederholen - Insert koennte schon stehen, Duplikat).
    if (method === 'GET' && !retried140
        && /no such (table|column)|has no column/i.test(String(e && e.message || ''))) {
      try {
        await ensureAuthTables(env, true);
        await ensureProfileReadTables(env, true);
        await ensureDating112(env, true);
        return datingMatch112(env, user, matchId, action, method, body, url, req, true);
      } catch { /* unten ehrlich 503 */ }
    }
    console.error('dating match', e && e.message);
    return datingUnavailable112();
  }
  return fail(404, 'not_found', 'Nicht gefunden.');
}

// ---------- 103 Support/Bug-Reports + Test-Bots ----------
// Support-Funktion: Bug-Reports von Nutzern (und Test-Bots) in
// eigener Tabelle, eigene Liste + Admin-Liste (nur Haupt-Admin
// mit Modus an, sonst versteckt 404 wie der ganze Admin-Bereich).
const supportByDb = new WeakMap();
async function ensureSupportTables(env) {
  if (!env?.DB) throw new Error('db_unavailable');
  const st = supportByDb.get(env.DB);
  // 140/9462: KEIN Ready-Cache - Support-Tabelle nach Ready
  // gedroppt = Bot-Seed/Liste + Meldungen dauerhaft 503,
  // Seed rotierte dabei jedes Mal die Bot-Passwoerter.
  // Support-Routen sind selten, Probe je Aufruf ist billig
  // (gesund 0 Writes) und heilt Drop/Guard sofort.
  if (st?.promise) return st.promise;
  const promise = (async () => {
    // 105: 1 Probe, gesund 0 Writes (s. schemaProbe105).
    const probe = await schemaProbe105(env, ['support_bug_reports', 'users',
      'support_bug_idempotency',
      'idx_support_bug_user', 'idx_support_bug_status',
      'idx_support_bot_seed130']);
    const ddl = [];
    if (!probe.tables.has('support_bug_reports')) ddl.push({ sql:
      `CREATE TABLE IF NOT EXISTS support_bug_reports(
      id INTEGER PRIMARY KEY AUTOINCREMENT,user_id INTEGER NOT NULL,
      category TEXT NOT NULL DEFAULT 'bug',
      title TEXT NOT NULL CHECK(length(title) BETWEEN 3 AND 120),
      description TEXT NOT NULL CHECK(length(description) BETWEEN 5 AND 2000),
      app_version TEXT CHECK(app_version IS NULL OR length(app_version)<=40),
      platform TEXT CHECK(platform IS NULL OR length(platform)<=40),
      status TEXT NOT NULL DEFAULT 'open',
      created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP,
      updated_at TEXT)` });
    // 130/8465: Alt-Tabelle (nur id/user_id/title) gab 503 bei
    // jeder Meldung - fehlende Spalten heilen wie Wallet/Profil.
    ddl.push(...alterMissing105(probe, 'support_bug_reports', [
      ['user_id', 'INTEGER'], ['category', "TEXT NOT NULL DEFAULT 'bug'"],
      ['title', "TEXT NOT NULL DEFAULT ''"],
      ['description', "TEXT NOT NULL DEFAULT ''"],
      ['app_version', 'TEXT'], ['platform', 'TEXT'],
      ['status', "TEXT NOT NULL DEFAULT 'open'"],
      ['created_at', 'TEXT'], ['updated_at', 'TEXT']]));
    // 130/8465: Retry/Doppel-Tipp mit Idempotency-Key ist
    // dieselbe Meldung, keine zweite. Eigene Tabelle statt
    // ALTER-Spalte: Migration bleibt idempotent (2x lauffaehig).
    if (!probe.tables.has('support_bug_idempotency')) ddl.push({ sql:
      `CREATE TABLE IF NOT EXISTS support_bug_idempotency(
      user_id INTEGER NOT NULL REFERENCES users(id) ON DELETE CASCADE,
      idempotency_key TEXT NOT NULL
        CHECK(length(idempotency_key) BETWEEN 8 AND 100),
      report_id INTEGER,
      created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP,
      PRIMARY KEY(user_id,idempotency_key))` });
    ddl.push(...alterMissing105(probe, 'support_bug_idempotency', [
      ['user_id', 'INTEGER'], ['idempotency_key', 'TEXT'],
      ['report_id', 'INTEGER'], ['created_at', 'TEXT']]));
    if (!probe.indexes.has('idx_support_bug_user')) ddl.push({ optional: true, sql:
      'CREATE INDEX IF NOT EXISTS idx_support_bug_user ON support_bug_reports(user_id,id DESC)' });
    if (!probe.indexes.has('idx_support_bug_status')) ddl.push({ optional: true, sql:
      'CREATE INDEX IF NOT EXISTS idx_support_bug_status ON support_bug_reports(status,id DESC)' });
    // 130/8464: genau 1 Seed-Meldung je Bot. Optional, weil
    // Alt-Dubletten den Index erst nach Seed-/Migrations-
    // Dedupe zulassen (Seed dedupliziert selbst, s. unten).
    if (!probe.indexes.has('idx_support_bot_seed130')) ddl.push({ optional: true, sql:
      `CREATE UNIQUE INDEX IF NOT EXISTS idx_support_bot_seed130
       ON support_bug_reports(user_id,title)
       WHERE title LIKE 'Test-Bot % Meldung: Support-Funktion prüfen'` });
    ddl.push(...alterMissing105(probe, 'users',
      [['is_test_bot', 'INTEGER NOT NULL DEFAULT 0']]));
    // 139/9369: Alt-Guard 132 blockierte fehlerdatei (138-
    // Migration evtl. noch nicht in D1/schema) als 503. Guard
    // selbst heilen: 132 weg, 139-Guard inkl. fehlerdatei.
    try {
      const trg139 = (await env.DB.prepare(
        `SELECT name FROM sqlite_master WHERE type='trigger'
         AND name IN ('trg_support_guard132_ins',
           'trg_support_guard132_upd','trg_support_guard139_ins')`)
        .all()).results || [];
      const names139 = new Set(trg139.map((r) => r.name));
      if (names139.has('trg_support_guard132_ins')
          || names139.has('trg_support_guard132_upd')
          || !names139.has('trg_support_guard139_ins')) {
        ddl.push({ optional: true, sql:
          'DROP TRIGGER IF EXISTS trg_support_guard132_ins' });
        ddl.push({ optional: true, sql:
          'DROP TRIGGER IF EXISTS trg_support_guard132_upd' });
        ddl.push({ optional: true, sql:
          `CREATE TRIGGER IF NOT EXISTS trg_support_guard139_ins
           BEFORE INSERT ON support_bug_reports
           WHEN typeof(NEW.user_id)<>'integer' OR NEW.user_id<=0
             OR NEW.category NOT IN ('bug','fehlerdatei','login',
               'wallet','live','chat','spiele','profil','sonstiges')
             OR NEW.status NOT IN ('open','reviewing','fixed','closed')
             OR length(NEW.title) NOT BETWEEN 3 AND 120
             OR length(NEW.description) NOT BETWEEN 5 AND 2000
           BEGIN SELECT RAISE(ABORT,'support_invalid139'); END` });
        ddl.push({ optional: true, sql:
          `CREATE TRIGGER IF NOT EXISTS trg_support_guard139_upd
           BEFORE UPDATE ON support_bug_reports
           WHEN (NEW.category<>OLD.category AND NEW.category NOT IN
               ('bug','fehlerdatei','login','wallet','live','chat',
                'spiele','profil','sonstiges'))
             OR (NEW.status<>OLD.status AND NEW.status NOT IN
               ('open','reviewing','fixed','closed'))
             OR (NEW.title<>OLD.title
               AND length(NEW.title) NOT BETWEEN 3 AND 120)
             OR (NEW.description<>OLD.description
               AND length(NEW.description) NOT BETWEEN 5 AND 2000)
           BEGIN SELECT RAISE(ABORT,'support_invalid139'); END` });
      }
    } catch { /* Probe-Fehler: Insert meldet ehrlich 503 */ }
    await runDdl105(env, ddl);
  })().then(() => supportByDb.delete(env.DB)) // 140/9462 naechster Aufruf probt echt
    .catch((e) => { supportByDb.delete(env.DB); throw e; });
  supportByDb.set(env.DB, { promise });
  return promise;
}
const SUPPORT_CATEGORIES = ['bug', 'login', 'wallet', 'live', 'chat', 'spiele', 'profil', 'fehlerdatei', 'sonstiges']; // 139/9369 138-Kategorie
// 122/7666: Kappen nie mitten in einem Surrogat-Paar (Emoji
// am Rand wurde sonst kaputtes Zeichen in Liste/JSON).
const sliceSafe122 = (v, max) => {
  const t = String(v ?? '').slice(0, max);
  return /[\ud800-\udbff]$/.test(t) ? t.slice(0, -1) : t;
};
const cleanSupportText = (v, max) => sliceSafe122(String(v ?? '')
  .replace(/[\u0000-\u001f\u007f-\u009f\u200b-\u200f\u202a-\u202e\u2060-\u2064\ufeff]/g, ' ')
  .replace(/\s+/g, ' ').trim(), max);
/* 108/6256: Beschreibung behaelt Absaetze (CSS pre-wrap),
   Titel bleibt einzeilig. Steuer-/Bidi-Zeichen weiter raus. */
/* 143/KI6: Fehlerdatei enthaelt nie Passwoerter - Client
   bereinigt (fehler.js), Server als zweite Linie nur fuer
   diese Kategorie (normale Support-Texte bleiben Wort fuer
   Wort, Nutzer darf dort z. B. Login-Probleme beschreiben). */
/* 145/KI7 9962: Server-Scrub auf Client-Niveau (fehler.js)
   gebracht - 144 liess Telefon/Karte/IP/PLZ/@Name/Links/
   Datum/Zitat (DE/einfach)/UUID/Lang-Token/{at}/[dot]/
   Leerzeichen-Mail und Schluessel ohne Doppelpunkt
   (passwort abc, session abc, handy 0171...) roh in der DB
   stehen. Nur Fehlerdatei-Kategorie/-Titel/-Kopf, normale
   Support-Texte bleiben Wort fuer Wort. API-Route+Status
   (chat-rooms/12/messages HTTP 500) bleibt lesbar. */
const scrubFehlerdatei143 = (v) => { const paths145 = [];
  return String(v ?? '')
  /* 145: API-Route schuetzen (Lang-Token-Regel frass sonst
     /api/chat-rooms/12/messages), Nutzer-/Token-Segment
     schon hier ersetzt wie fehler.js. */
  .replace(/\/api\/[A-Za-z0-9._~\/-]{1,80}/g, (m) => {
    /* 149/10362: wie fehler.js scrubPath148 - ID/Name in
       chat-rooms/friends/blocks/profile/support/admin raus,
       Route lesbar (Server war schwaecher als Client). */
    const keep149 = { me:1, self:1, discover:1, matches:1,
      nearby:1, messages:1, voice:1, join:1, report:1,
      visibility:1, blocks:1, admin:1, reports:1, action:1,
      'friend-text':1, 'friend-voice':1, 'bug-reports':1,
      avatar:1, banner:1, invite:1, requests:1, members:1,
      leave:1, delete:1, read:1, typing:1 };
    const coll149 = { users:1, user:1, avatar:1, banner:1,
      profile:1, friends:1, blocks:1, 'chat-rooms':1,
      rooms:1, room:1, matches:1, live:1, events:1,
      'bug-reports':1, reports:1, support:1, wallet:1,
      shop:1, games:1, news:1, gifts:1, subscriptions:1,
      sessions:1, dating:1, inbox:1, chat:1 };
    const seg149 = m.replace(/(\/(?:verify|reset|confirm|activate|invite|token)\/)[^\/]+/gi,
      '$1[entfernt]').split('/');
    paths145.push(seg149.map((x, i) => {
      const prev = seg149[i - 1] || '';
      if (!x || x === 'api') return x;
      if (/^\d+$/.test(x)) return '[ID]';
      if (x.includes('@') || /%40/i.test(x)) return '[Name]';
      if (coll149[prev] && !keep149[x])
        return ['users','user','avatar','banner','profile']
          .includes(prev) ? '[Name]' : '[ID]';
      return x;
    }).join('/'));
    return '\u0001' + (paths145.length - 1) + '\u0002'; })
  /*153/KI29 12182: Client-Scrub-Paritaet (wie fehler.js) */
 /*153/KI29 12181: Luecken zu - pw/Einmalpasswort/Zugangs-/
   Freischaltcode/client_secret/csrf/2FA/credentials/Seed/CVV,
   Token-Praefixe (sk-/ghp_/xox/AKIA/AIza), Private-Key-Block,
   Inhalts-Labels (Bio/Titel/Live-Titel/Beschreibung/Kommentar/
   Beitrag/Status-Text), Name/Profilname/Vor-/Nachname auch
   ohne Doppelpunkt+paarweise, Chat/Avatar/Sprachnachricht
   mit/von Name, sagte..., Medien-Dateiname, Upload-Pfad,
   IPv6/MAC/SSID/Geraet-von/Kontoinhaber/Geburtsort. */
 .replace(/-----BEGIN[^-]*PRIVATE KEY-----[\s\S]*?(?:-----END[^-]*PRIVATE KEY-----|$)/gi,'[entfernt]')
 .replace(/\b(?:sk-[A-Za-z0-9_-]{8,}|sk_live_[A-Za-z0-9]{8,}|rk_live_[A-Za-z0-9]{8,}|whsec_[A-Za-z0-9]{8,}|xkeysib-[A-Za-z0-9_-]{8,}|hf_[A-Za-z0-9]{10,}|npm_[A-Za-z0-9]{10,}|ghp_[A-Za-z0-9]{8,}|github_pat_[A-Za-z0-9_]{8,}|xox[baprs]-[A-Za-z0-9-]{8,}|AKIA[0-9A-Z]{16}|AIza[A-Za-z0-9_-]{10,}|glpat-[A-Za-z0-9_-]{8,}|hf_[A-Za-z0-9]{10,}|npm_[A-Za-z0-9]{10,})/g,'[entfernt]')
 .replace(/\b(seed[\s_-]?phrase|mnemonic|wiederherstellungsphrase)\b\s*(?:ist|lautet|[:=])?\s*[^\n]*/gi,'$1=[entfernt]')
 .replace(/\b(cvv|cvc|kartenprüfnummer|kartenpruefnummer)\b\s*(?:ist|[:=])?\s*\d{3,4}\b/gi,'$1=[entfernt]')
 .replace(/\b(credentials|anmeldedaten|login[\s_-]?daten)\b\s*(?:ist|sind|[:=])?\s*[^\n]*/gi,'$1=[entfernt]')
 .replace(/\blogin\s+\S+@\S+\s*\/\s*\S+/gi,'login [E-Mail] / [entfernt]')
 .replace(/\b(pw|pass|einmalpasswort|app[\s_-]?passwort|zugangscode|freischaltcode|aktivierungscode|authcode|auth[\s_-]?code|verification[\s_-]?code|client[\s_-]?secret|csrf[\s_-]?token|_csrf|2fa|mfa)\b\s*(?:code\s+)?(?:ist|lautet|heißt|heisst|is|[:=])?\s*("[^"]*"|'[^']*'|\S+)/gi,'$1=[entfernt]')
 .replace(/\b(bio|profiltext|headline|about|live[\s_-]?titel|titel|beschreibung|kommentar|beitrag|status)\s*(?:\s*[:=]|\s+(?:ist|lautet|war|is)\s*[:=]?)\s*([^\n]{2,})/gi,(m,k,v)=> /^status$/i.test(k)&&/^\d{3}\b/.test(v)?m:k+': [Inhalt]')
 .replace(/\b(profilname|anzeigename|display[\s_-]?name|kontoinhaber|empfänger|empfaenger|geburtsort|schule|arbeitgeber|ssid|wlan[\s_-]?name)\b\s*(?:ist|lautet|[:=])?\s*[A-ZÄÖÜ][\wäöüß-]*(?:\s+(?!(?:vorname|nachname)\b)[A-ZÄÖÜ][\wäöüß-]*)?/gi,'$1 [entfernt]')
 .replace(/\b([Vv]orname|[Nn]achname|[Nn]ame)\b\s*(?:ist|lautet|[:=])?\s*[A-ZÄÖÜ][a-zäöüß-]{1,}(?:\s+(?!(?:[Vv]orname|[Nn]achname|[Nn]ame)\b)[A-ZÄÖÜ][a-zäöüß-]{1,})?/g,'$1 [Name]')
 .replace(/\b(chat|gespräch|gespraech|unterhaltung|voice|avatar|profilbild)\s+(mit|von)\s+[A-ZÄÖÜ][\wäöüß-]*(?:\s+[A-ZÄÖÜ][\wäöüß-]*)?\s*:\s*[^\n]*/gi,'$1 $2 [Name]: [Inhalt]')
 .replace(/\b(chat|gespräch|gespraech|unterhaltung|avatar|profilbild)\s+(mit|von)\s+[A-ZÄÖÜ][\wäöüß-]*(?:\s+[A-ZÄÖÜ][\wäöüß-]*)?/gi,'$1 $2 [Name]')
 .replace(/\b(dm|nachricht|sprachnachricht|privatnachricht)\s+von\s+[A-ZÄÖÜ][\wäöüß-]*\s+([^\n]{2,})/gi,(m,k,v)=>/kaputt|fehler|lädt|laedt|nicht|offline|fehlt/i.test(v)?k+' von [Name] '+v:k+' von [Name]: [Inhalt]')
 .replace(/\b(sagte|sagt|geschrieben hat)\s+[^\n]{4,}/gi,'$1 [Inhalt]')
 .replace(/\/(uploads?|media|avatars?|images?|files?)\/[^\s'"]+/gi,'/[Datei]')
 .replace(/\b[\w-]+\.(jpe?g|png|gif|webp|mp4|mp3|wav|ogg|pdf|docx?|xlsx?)\b/gi,'Datei (.$1)')
 .replace(/\b(?:[0-9a-f]{0,4}:){2,7}[0-9a-f]{0,4}\b/gi,(m)=>/[a-f]|::/i.test(m)?'[IP]':m)
 .replace(/\b(?:[0-9a-f]{2}[:-]){5}[0-9a-f]{2}\b/gi,'[Gerät]')
 .replace(/\b(gerät|geraet|handy|watch|uhr|device)\b([^\n]{0,40}?)\bvon\s+[A-ZÄÖÜ][\wäöüß-]*/gi,'$1$2von [Name]')
 .replace(/\b(wohne|wohnt|lebe|lebt)\b[^\n]{0,40}?\bin\s+[A-ZÄÖÜ][\wäöüß-]*(?:\s+[A-ZÄÖÜ][\wäöüß-]*)?/gi,'$1 in [Ort]')

  .replace(/https?:\/\/\S+/gi, '[Link]')
  .replace(/\bwww\.\S+/gi, '[Link]')
  .replace(/([\w-])\s*(?:\[dot\]|\(dot\)|\{dot\})\s*([\w-])/gi, '$1.$2')
  .replace(/[\w.+-]+\s*@\s*[\w-]+(?:\s*\.\s*[\w-]+)+/g, '[E-Mail]')
  .replace(/[\w.+-]+@[\w-]+(\.[\w-]+)+/g, '[E-Mail]')
  .replace(/\b[\w.+-]+\s*(?:\[at\]|\(at\)|\{at\})\s*[\w-]+(?:\s*\.\s*[\w-]+)+/gi, '[E-Mail]')
  .replace(/\b(passwort|password|passwd|pwd|zugangsdaten|geheimnis|geheim)\b(?!\s+(?:vergessen|ändern|aendern|zurücksetzen|zuruecksetzen|falsch|geht|kaputt|feld)\b)\s*(?:ist|lautet|heißt|heisst|is|[:=])\s*[^\n]*/gi, '$1=[entfernt]') /* 145/153 */
  .replace(/\bzugangsdaten\b\s*[:=]?\s*\S+(?:\s*\/\s*\S+)?/gi, 'Zugangsdaten=[entfernt]')
  .replace(/\b(passphrase|wiederherstellungscode|recovery[\s_-]?code|private[\s_-]?key|api[\s_-]?key|totp)\b\s*(?:ist|lautet|heißt|heisst|is|[:=])?\s*[^\n]*/gi, '$1=[entfernt]') /* 147 wie fehler.js */
  .replace(/\b(otp|einmalcode|sicherheitscode|verifizierungscode|bestätigungscode|bestaetigungscode|pin|code)\b\s+(?:ist|lautet|heißt|heisst|is)\s*[:=]?\s*\S+/gi, '$1=[entfernt]') /* 147 otp ist Code */
  .replace(/\b(dm|direktnachricht|privatnachricht|nachricht|message)\s*(?:\s*[:=]|\s+(?:ist|lautet|war|is)\s*[:=]?)\s*[^\n]{4,}/gi, '$1: [Inhalt]') /* 147 DM/message is */
  .replace(/\b(vorname|nachname|name|stadt|wohnort|ort)\s*[:=]\s*[A-ZÄÖÜ][\wäöüß-]*(?:\s+[A-ZÄÖÜ][\wäöüß-]*)?/gi, '$1: [entfernt]') /* 147 Name/Stadt */
  .replace(/\b([Vv]orname|[Nn]achname|[Ww]ohnort|[Ss]tadt)\s+(?:ist\s+)?[A-ZÄÖÜ][a-zäöüß-]{2,}/g, '$1 [entfernt]') /* 147 ohne Doppelpunkt */
  /* 149/10362: 148-Client-Regeln fehlten serverseitig
     (Kennwort/Chatverlauf/Gruppenname/Benutzer/Adresse
     lagen roh in der DB, wenn Client umgangen wurde). */
  .replace(/\b(kennwort|passwort|password|sicherheitsantwort|sicherheitsfrage|antwort auf (?:die )?sicherheitsfrage)\b\s*(?:ist|lautet|heißt|heisst|is|[:=])\s*[^\n]*/gi, '$1=[entfernt]')
  .replace(/\b(kennwort|sicherheitsantwort|sicherheitsfrage)\b\s+(?!(?:vergessen|falsch|geht|kaputt|aendern|ändern|zuruecksetzen|zurücksetzen)\b)[^\n]*/gi, '$1=[entfernt]')
  .replace(/\b(chatverlauf|transkript|voice[- ]?inhalt|sprachnachricht[- ]?inhalt|nachrichteninhalt)\s*(?:\s*[:=]|\s+(?:ist|lautet|war|is)\s*[:=]?)\s*[^\n]{4,}/gi, '$1: [Inhalt]')
  .replace(/\b(schrieb(?: mir| dir| uns)?|geschrieben|zitiert)\s*[:=]\s*[^\n]{4,}/gi, '$1: [Inhalt]')
  .replace(/\b(schrieb(?: mir| dir| uns)?)\s+(?!nicht\b|keine\b)[^\n]{4,}/gi, '$1: [Inhalt]')
  .replace(/\b(sprachnachricht|nachricht|dm|privatnachricht|direktnachricht|voice)\s+von\s+[^:\n]{1,40}:\s*[^\n]*/gi, '$1: [Inhalt]')
  .replace(/\b(gruppenname|raumname|chatname|gruppe|raum|chat)\s*(?:\s*[:=]|\s+(?:ist|lautet|war|is)\s*[:=]?)\s*[^\n]{2,}/gi, (m, k) => /^(gruppe|raum|chat)$/i.test(k) && /fehlgeschlagen|kaputt|laedt|lädt|erstellen|voll|offline|leer|geschlossen|nicht|weg|bereit|aktiv/i.test(m) ? m : k + ': [entfernt]')
  .replace(/\b(benutzer|nutzer|user|konto)\s*[:=]\s*[A-ZÄÖÜ][\wäöüß-]*(?:\s+[A-ZÄÖÜ][\wäöüß-]*)?/gi, '$1: [Name]')
  .replace(/\b([Nn]utzer|[Bb]enutzer)\s+[A-ZÄÖÜ][a-zäöüß-]{2,}(?:\s+[A-ZÄÖÜ][a-zäöüß-]{2,})?/g, '$1 [Name]')
  .replace(/\b(geburtstag|geboren|geburtsdatum)\b[^\n]{0,24}?\b\d{1,2}\.\s*(?:januar|februar|märz|maerz|april|mai|juni|juli|august|september|oktober|november|dezember)\s+\d{4}\b/gi, '$1 [Datum]')
  .replace(/\b(wohnadresse|adresse|anschrift)\b\s*(?:ist|lautet|[:=])\s*[^\n]*/gi, '$1: [Adresse]')
  .replace(/\b(wohne|wohnt|lebe|lebt)\s+in\s+[A-ZÄÖÜ][\wäöüß-]*(?:\s+[A-ZÄÖÜ][\wäöüß-]*)?/gi, '$1 in [Ort]')
  .replace(/\beyJ[A-Za-z0-9_-]+\.[A-Za-z0-9_-]+\.[A-Za-z0-9_-]+\b/g, '[entfernt]')
  .replace(/\b\d{4}[ -]\d{6}[ -]\d{5}\b/g, '[Karte]')
  .replace(/\b(Bearer|Basic)\s+\S+/gi, '$1 [entfernt]')
  .replace(/\b(authorization|basic)\b\s*[:=]?\s*("[^"]*"|'[^']*'|(?!\]\[)\S+)/gi, '$1=[entfernt]')
  .replace(/\b[A-Z]{2}\d{2}(?:[ ]?[A-Z0-9]{4}){2,6}(?:[ ]?[A-Z0-9]{1,4})?\b/gi, '[IBAN]')
  .replace(/\b\d{1,2}\.\d{1,2}\.\d{4}\b/g, '[Datum]')
  .replace(/\b(geboren|geburtsdatum|birthdate|dob)\b\s*(am|ist)?\s*[:=]?\s*\d{4}-\d{2}-\d{2}\b/gi, '$1 [Datum]')
  .replace(/\b[0-9a-f]{8}-[0-9a-f-]{27,}\b/gi, '[entfernt]')
  .replace(/\b[0-9a-f]{16,}\b/gi, '[entfernt]')
  .replace(/\b(token|secret|api[_-]?key|pin|code|sicherheitscode|einmalcode|verifizierungscode|bestätigungscode|bestaetigungscode)\b\s+(ist|lautet|heißt|heisst|is)\s*[:=]?\s*("[^"]*"|'[^']*'|(?!\]\[)\S+)/gi, '$1=[entfernt]')
  .replace(/-?\b\d{1,3}[.,]\d{3,}\s*[,;\/ ]\s*-?\d{1,3}[.,]\d{3,}\b/g, '[Standort]')
  .replace(/\b(code|sicherheitscode|einmalcode|otp|pin)\s+(\d{4,8})\b/gi, '$1=[entfernt]')
  .replace(/\b(nachricht|chat|message|privatnachricht)\s*[:=]\s*[^\n]{4,}/gi, '$1: [Inhalt]')
  .replace(/\b(nachricht|privatnachricht|message)\s+(?:ist|lautet|war)\s+[^\n]{4,}/gi, '$1: [Inhalt]') /* 145 */
  .replace(/\bchat\s+lautet\s+[^\n]{4,}/gi, 'chat: [Inhalt]')
  .replace(/\+?\b0\d{2,4}(?:\.\d{3,}){1,3}\b/g,
    (m) => m.replace(/\D/g, '').length >= 9 ? '[Telefon]' : m)
  .replace(/\b(passwort|password|passwd|pwd|token|access[_-]?token|refresh[_-]?token|secret|geheimnis|geheim|zugangsdaten|api[_-]?key|auth|authorization|cookie|session[_-]?id|sessionid|session|sid|jwt|otp|csrf|xsrf|pin|sicherheitscode|iban|telefon|phone|handy|geburtsdatum|birthdate|e-?mail|benutzername|username|(?:bestaetigungs|bestätigungs|verifizierungs|reset|einmal)code)\b(?!\s+(?:vergessen|ändern|aendern|zurücksetzen|zuruecksetzen|falsch|geht|kaputt|feld)\b)\s*[:=]?\s*("[^"]*"|'[^']*'|(?!\]\[)\S+)/gi, '$1=[entfernt]') /* 145 ohne Doppelpunkt */
  .replace(/\b(code|user|uid|id|konto|account)\s*[:=]\s*(?!\]\[)\S+/gi, '$1=[entfernt]')
  .replace(/"[^"\n]*"/g, '"[Inhalt]"')
  .replace(/„[^“\n]*“/g, '„[Inhalt]“')
  .replace(/«[^»\n]*»/g, '«[Inhalt]»')
  .replace(/(^|\s)'[^'\n]{4,80}'(?=\s|$|[.,;:!?)\]])/g, "$1'[Inhalt]'")
  .replace(/\b(ich heiße|ich heisse|mein name ist|name ist)\s+[A-ZÄÖÜ][\wäöüß-]*(?:\s+[A-ZÄÖÜ][\wäöüß-]*)?/gi, '$1 [Name]')
  .replace(/\b(user|nutzer|konto)\s+([A-Za-z]+[A-Z][A-Za-z0-9_.-]*|[A-Za-z0-9_.-]*\d[A-Za-z0-9_.-]*|[A-Za-z0-9]+_[A-Za-z0-9_.-]+)\b/gi, '$1 [Name]')
  .replace(/\b(user|nutzer)\d+\b/gi, '$1[Nummer]')
  .replace(/(\/(?:verify|reset|confirm|activate|invite|token)\/)[^\/\s]+/gi, '$1[entfernt]') /* 145 Token-Route */
  .replace(/(\/(?:users|avatar|banner)\/)[^\/\s]+/gi, '$1[Name]')
  .replace(/\b[A-ZÄÖÜ][\wäöüß-]*(?:straße|strasse|str\.|weg|platz|allee|gasse|ring|damm)\s+\d+[a-z]?\b/gi, '[Adresse]')
  .replace(/\b\d{5}\s+(?!(?:Coins|Diamanten|Fehler|Punkte|Nachrichten)\b)[A-ZÄÖÜ][\wäöüß-]+/g, '[Adresse]')
  .replace(/@[A-Za-z0-9_.-]{2,}/g, '[Name]')
  .replace(/\b(?:\d{4}[ -]){3}\d{4}\b/g, '[Karte]')
  .replace(/\b\d{1,3}(?:\.\d{1,3}){3}\b/g, '[IP]')
  .replace(/-?\b\d{1,3}\.\d{3,}\b/g, '[Standort]')
  .replace(/\+?\d[\d\s\/()-]{6,}\d(?!\d)(?!\s*(?:Coins|Diamanten)\b)/g,
    (m) => m.replace(/\D/g, '').length >= 7 ? '[Telefon]' : m)
  .replace(/\b\d{7,}\b/g, '[Nummer]')
  .replace(/[A-Za-z0-9+/=_-]{24,}/g,
    (m) => /^[A-Za-z]+$/.test(m) ? m : '[entfernt]')
  .replace(/\?[^\s'"]*/g, '')
  .replace(/\u0001(\d+)\u0002/g, (m, i) => paths145[+i] || ''); };
/* 145/KI7 9963: Fehlerdatei auch an Titel-/Kopf-Formen
   erkennen (klein, ohne (App), Kopf in Beschreibung) -
   144 scrubte/normalisierte nur Kategorie fehlerdatei
   oder Titel 'Fehlerdatei '/'Fehlerliste (App)', der Rest
   lag roh als bug in der DB und fehlte im Admin-Filter. */
const isFehlerdatei145 = (category, title, description) =>
  supportCatKey(category) === 'fehlerdatei'
  || /^(?:flivanto\s+)?fehler(?:datei|liste)\b/i
    .test(String(title || '').trim())
  || /^flivanto\s+fehlerdatei\b/i
    .test(String(description || '').trim())
  || /\nKeine Passwörter, keine privaten Inhalte\./
    .test(String(description || ''));
/* 145/KI7 9964: platform/app_version waren Freitext (40)
   und lagen roh in DB/Anzeige - Passwort/Mail/Telefon ging
   dort an jedem Scrub vorbei. Nur echte App-Formen
   (Frontend: Android/iOS/Web, profil-vNN, Bot: bot +
   Version) bleiben, Rest ehrlich null. */
/* 149/10363: Normaler Support bleibt Wort fuer Wort, aber
   Geheimnisse (Passwort/Kennwort/Token/Mail/Handy/IBAN/
   Karte/JWT) landen nie in der DB - vorher nur Router-
   Redact mit [:=], 'Passwort ist ...' lag roh drin.
   Erfundene Bot-Mail (.invalid) bleibt erkennbar. */
const scrubSupportSecrets149 = (v) => String(v ?? '').replace(/[\u200b-\u200f\u202a-\u202e\u2060-\u2064\ufeff\u00ad]/g, '')
  /*153/KI29 12183: Geheimnis-Luecken auch im normalen
     Support (Text bleibt sonst Wort fuer Wort). */
  .replace(/-----BEGIN[^-]*PRIVATE KEY-----[\s\S]*?(?:-----END[^-]*PRIVATE KEY-----|$)/gi, '[entfernt]')
  .replace(/\b(?:sk-[A-Za-z0-9_-]{8,}|sk_live_[A-Za-z0-9]{8,}|rk_live_[A-Za-z0-9]{8,}|whsec_[A-Za-z0-9]{8,}|xkeysib-[A-Za-z0-9_-]{8,}|hf_[A-Za-z0-9]{10,}|npm_[A-Za-z0-9]{10,}|ghp_[A-Za-z0-9]{8,}|github_pat_[A-Za-z0-9_]{8,}|xox[baprs]-[A-Za-z0-9-]{8,}|AKIA[0-9A-Z]{16}|AIza[A-Za-z0-9_-]{10,}|glpat-[A-Za-z0-9_-]{8,})/g, '[entfernt]')
  .replace(/\b(seed[\s_-]?phrase|mnemonic)\b\s*(?:ist|lautet|[:=])?\s*[^\n]*/gi, '$1=[entfernt]')
  .replace(/\b(cvv|cvc)\b\s*(?:ist|[:=])?\s*\d{3,4}\b/gi, '$1=[entfernt]')
  .replace(/\b(credentials|anmeldedaten|login[\s_-]?daten)\b\s*(?:ist|sind|[:=])\s*\S+(?:\s*[:\/]\s*\S+)?/gi, '$1=[entfernt]')
  .replace(/\blogin\s+\S+@\S+\s*\/\s*\S+/gi, 'login [E-Mail] / [entfernt]')
  .replace(/\b(pw|pass|einmalpasswort|app[\s_-]?passwort|zugangscode|freischaltcode|aktivierungscode|authcode|auth[\s_-]?code|verification[\s_-]?code|client[\s_-]?secret|csrf[\s_-]?token|_csrf|2fa|mfa)\b\s*(?:code\s+)?(?:ist|lautet|heißt|heisst|is|[:=])?\s*("[^"]*"|'[^']*'|\S+)/gi, '$1=[entfernt]')
  .replace(/\b(passwort|password|passwd|pwd|kennwort|zugangsdaten|geheimnis|geheim|passphrase|wiederherstellungscode|recovery[\s_-]?code|private[\s_-]?key|api[\s_-]?key|sicherheitsantwort)\b\s*(?:ist|lautet|heißt|heisst|is|[:=])\s*("[^"]*"|'[^']*'|\S+)/gi, '$1=[entfernt]') /* 149 Wert=1 Token, Resttext bleibt */
  .replace(/\b(kennwort|sicherheitsantwort)\b\s+(?!(?:vergessen|falsch|geht|kaputt|aendern|ändern)\b)\S+/gi, '$1=[entfernt]')
  .replace(/\b(Bearer|Basic)\s+\S+/gi, '$1 [entfernt]')
  .replace(/\b(token|secret|authorization|cookie|session[_-]?id|sessionid|session|jwt|otp|csrf|xsrf|totp)\b\s*[:=]?\s*("[^"]*"|'[^']*'|(?!\]\[)\S+)/gi, '$1=[entfernt]')
  .replace(/\beyJ[A-Za-z0-9_-]+\.[A-Za-z0-9_-]+\.[A-Za-z0-9_-]+\b/g, '[entfernt]')
  .replace(/[\w.+-]+@[\w-]+(?:\.[\w-]+)+/g,
    (m) => /\.invalid$/i.test(m) ? m : '[E-Mail]')
  .replace(/\b[A-Z]{2}\d{2}(?:[ ]?[A-Z0-9]{4}){2,6}(?:[ ]?[A-Z0-9]{1,4})?\b/gi, '[IBAN]')
  .replace(/\b(?:\d{4}[ -]){3}\d{4}\b/g, '[Karte]')
  .replace(/\b\d{4}[ -]\d{6}[ -]\d{5}\b/g, '[Karte]')
  .replace(/(?<!\d)(?:\+|00|0)\d[\d\s\/()-]{6,}\d(?!\d)(?!\s*(?:Coins|Diamanten)\b)/g,
    (m) => m.replace(/\D/g, '').length >= 7 ? '[Telefon]' : m); /* 149 Datum ist kein Telefon */
const supportPlatform145 = (v) => {
  const t = cleanSupportText(v, 40);
  const m = /^(android|ios|web|bot)$/i.exec(t);
  if (m) return m[1].toLowerCase() === 'ios' ? 'iOS'
    : m[1].toLowerCase() === 'bot' ? 'bot'
    : m[1][0].toUpperCase() + m[1].slice(1).toLowerCase();
  // 147: Index sendete 'Android · 390x844 · online' (Punktform)
  // und Windows/Mac - beides wurde ehrlich null, Geraet fehlte
  // in der Admin-Meldung. Kanonisch ohne Punkte speichern.
  const d = /^(Android|iOS|Web|Windows|Mac)(?: · | )(\d{2,5}x\d{2,5})(?: · | )(online|offline)$/
    .exec(t);
  return d ? `${d[1]} ${d[2]} ${d[3]}` : null;
};
const supportAppVersion145 = (v) => {
  const t = cleanSupportText(v, 40);
  return /^(?:profil-v\d{1,6}|\d{4}\.\d{2}\.\d{2}-\d{1,4}|v?\d+(?:\.\d+){1,3}(?:-\d{1,4})?)$/
    .test(t) ? t : null;
};
const cleanSupportDesc = (v, max) => sliceSafe122(String(v ?? '')
  .replace(/\r\n?/g, '\n')
  .replace(/[\u0000-\u0008\u000b-\u001f\u007f-\u009f\u200b-\u200f\u202a-\u202e\u2060-\u2064\ufeff]/g, ' ')
  .replace(/[ \t]+/g, ' ').replace(/\n{3,}/g, '\n\n')
  .trim(), max); // 122/7666 sliceSafe122 unten
/* 108/6256/6258: Alt-Schreibweisen kanonisch, Unbekannt ehrlich
   'unknown' statt Fake-'open'/'bug'. */
const SUPPORT_CAT_ALIAS = { bug: 'bug', fehler: 'bug',
  login: 'login', anmeldung: 'login', konto: 'login',
  account: 'login', wallet: 'wallet', shop: 'wallet',
  guthaben: 'wallet', live: 'live', chat: 'chat',
  spiele: 'spiele', games: 'spiele', game: 'spiele',
  profil: 'profil', profile: 'profil',
  sonstiges: 'sonstiges', sonstige: 'sonstiges', other: 'sonstiges',
  /* 110/6457: wie Profil-FE. */
  premium: 'wallet', abo: 'wallet', zahlung: 'wallet',
  payment: 'wallet', dating: 'chat', fehlerbericht: 'bug',
  spiel: 'spiele', lives: 'live', chats: 'chat',
  wallet_shop: 'wallet', anmeldung_konto: 'login',
  fehlerdatei: 'fehlerdatei', fehlerliste: 'fehlerdatei',
  fehler_datei: 'fehlerdatei', fehler_liste: 'fehlerdatei',
  /* 145/KI7: errorlog/fehlerlog-Altformen wie fehlerdatei. */
  errorlog: 'fehlerdatei', error_log: 'fehlerdatei',
  fehlerlog: 'fehlerdatei', fehler_log: 'fehlerdatei' }; // 139/9369
const SUPPORT_STATUS_ALIAS = { open: 'open', offen: 'open',
  new: 'open', pending: 'reviewing', in_progress: 'reviewing',
  reviewing: 'reviewing', in_review: 'reviewing',
  fixed: 'fixed', done: 'fixed', resolved: 'fixed',
  behoben: 'fixed', closed: 'closed', geschlossen: 'closed',
  /* 110/6457: wie Profil-FE (erledigt/neu/in Bearbeitung...). */
  erledigt: 'fixed', fertig: 'fixed', neu: 'open',
  in_bearbeitung: 'reviewing', wird_geprueft: 'reviewing',
  in_pruefung: 'reviewing', pending_review: 'reviewing',
  awaiting_review: 'reviewing', abgeschlossen: 'closed' };
const supportKeyNorm = (v) => String(v ?? '').normalize('NFKC')
  .replace(/[\u200b-\u200f\ufeff]/g, '').trim().toLowerCase()
  .replace(/ä/g, 'ae').replace(/ö/g, 'oe').replace(/ü/g, 'ue')
  .replace(/ß/g, 'ss').replace(/[\s-]+/g, '_'); /* 110/6457 */
const supportCatKey = (v) => SUPPORT_CAT_ALIAS[supportKeyNorm(v)] || null;
const supportStatusKey = (v) => SUPPORT_STATUS_ALIAS[supportKeyNorm(v)] || null;
function supportView(r) {
  // 130/8464: Bot mit keep_reports geloescht - Seed-Meldung
  // blieb als Orphan ohne Namen und is_test_bot:false stehen.
  // Seed-Titel ist reserviert: Identitaet daraus ehrlich
  // wiederherstellen, statt Fake-Mensch/Unbekannt zu zeigen.
  const orphanBot130 = !r.username
    ? /^Test-Bot ([1-9]|[1-4]\d|50) Meldung: Support-Funktion prüfen$/
        .exec(String(r.title || '')) : null;
  const bot119 = strictFlag(r.is_test_bot) || !!orphanBot130;
  const id122 = Number(r.id), uid122 = Number(r.user_id);
  return { id: Number.isSafeInteger(id122) ? id122 : null,
    user_id: Number.isSafeInteger(uid122) ? uid122 : null, // 122/7666 Alt-Text-IDs nie roh
    username: r.username ? safeAltUsername(r.username)
      : (orphanBot130 ? `TestBot${orphanBot130[1]}` : null), // 130/8464
    // 119/7364: Bot auch in Support-Listen klar 🤖 erkennbar,
    // selbst wenn Anzeigename geaendert wurde (wie publicUser).
    // 139/9366: genau 1x 🤖 (Altbestand 🤖🤖🤖 kollabiert),
    // Fake-🤖 bei Echten ganz weg (122/7666).
    display_name: bot119
      ? '🤖 ' + (String(cleanSupportText(r.display_name, 60)
          || r.username
          || (orphanBot130 ? `Test-Bot ${orphanBot130[1]}` : 'Test-Bot'))
          .replace(/^(?:🤖\s*)+/, '').trim()
          || r.username
          || (orphanBot130 ? `Test-Bot ${orphanBot130[1]}` : 'Test-Bot'))
      : (r.display_name
        ? cleanSupportText(r.display_name, 60)
            .replace(/^(?:🤖\s*)+/, '').trim() || null
        : null),
    is_test_bot: bot119,
    /* 145/KI7: Alt-Fehlerdatei (Titel/Kopf) ehrlich als
       fehlerdatei zeigen, Titel wie Beschreibung scrubben
       (144 scrubte nur Beschreibung, Titel lag roh). */
    category: isFehlerdatei145(r.category, r.title, r.description)
      ? 'fehlerdatei' : (supportCatKey(r.category) || 'unknown'),
    // 142/9665: Alt-Fake-🤖-Titel Normaler nie als Bot zeigen.
    title: bot119 ? cleanSupportText(
        isFehlerdatei145(r.category, r.title, r.description)
          ? scrubFehlerdatei143(r.title)
          : scrubSupportSecrets149(r.title), 120) /* 149 Altbestand */
      : cleanSupportText(
          isFehlerdatei145(r.category, r.title, r.description)
            ? scrubFehlerdatei143(r.title)
            : scrubSupportSecrets149(r.title), 120)
          .replace(/🤖️?\s*/g, '').trim(),
    /* 143: Alt-Fehlerdatei (bis 142 als bug + schwache
       Client-Bereinigung) auch beim Lesen bereinigt. */
    description: cleanSupportDesc(
      isFehlerdatei145(r.category, r.title, r.description)
        ? scrubFehlerdatei143(r.description)
        : scrubSupportSecrets149(r.description), 2000), /* 149 */
    app_version: supportAppVersion145(r.app_version), /* 145 */
    platform: supportPlatform145(r.platform), /* 145 */
    status: supportStatusKey(r.status) || 'unknown', /* 108/6256 */
    created_at: r.created_at, updated_at: r.updated_at || null };
}
// 120/7464: before_id-Cursor (nur positive Ganzzahl), sonst
// ehrlich 400 statt still erste Seite zu zeigen.
const supportCursor120 = (url) => {
  const raw = url.searchParams.get('before_id');
  if (raw === null || raw === '') return { id: null };
  if (!/^[1-9]\d{0,15}$/.test(raw.trim())) return { error: true };
  const id = Number(raw.trim());
  return Number.isSafeInteger(id) ? { id } : { error: true };
};
async function createBugReport(env, user, body) {
  if (hasForeignField(body, ['category', 'title', 'description', 'app_version', 'platform', 'idempotency_key']))
    return fail(400, 'field_unsupported', 'Diese Angabe gibt es bei einer Bug-Meldung nicht. Es wurde nichts gesendet.');
  // 104/5877: Typen/Laengen ehrlich ablehnen statt still kappen.
  if (['category', 'title', 'description', 'app_version', 'platform', 'idempotency_key']
      .some((f) => body[f] !== undefined && body[f] !== null && typeof body[f] !== 'string'))
    return fail(400, 'invalid_bug_report', 'Bitte Kategorie, Titel und Beschreibung als Text angeben. Es wurde nichts gesendet.');
  // 130/8465: Idempotency-Key optional (Frontend darf ihn
  // senden); explizit kaputt ist ehrlich 400 statt Duplikat.
  const idemKey130 = typeof body.idempotency_key === 'string'
    ? body.idempotency_key.trim() : '';
  if (body.idempotency_key !== undefined && body.idempotency_key !== null
      && !/^[A-Za-z0-9_-]{8,100}$/.test(idemKey130))
    return fail(400, 'idempotency_key_invalid',
      'Meldung konnte nicht sicher gestartet werden. Bitte erneut versuchen. Es wurde nichts gesendet.');
  // 122/7666: category:''/null war still 'bug' - nur fehlend
  // darf Default sein, explizit leer ist ehrlich 400 unten.
  let category = supportCatKey(body.category === undefined ? 'bug' : body.category);
  const isFehler144 = isFehlerdatei145(category, body.title,
    body.description); /* 145 Titel/Kopf zaehlt auch */
  /* 145/KI7: Fehlerdatei ehrlich als fehlerdatei speichern
     (Admin-Filter findet sie), nicht roh als bug/login. */
  if (isFehler144 && category) category = 'fehlerdatei';
  const title = cleanSupportText(isFehler144
    ? scrubFehlerdatei143(body.title)
    : scrubSupportSecrets149(body.title), 100000); /* 149/10363 */
  const description = cleanSupportDesc(isFehler144
    ? scrubFehlerdatei143(body.description)
    : scrubSupportSecrets149(body.description), 100000);
  /* 145/KI7: Laenge ehrlich pruefen, Wert nur Whitelist. */
  const appVersionRaw145 = cleanSupportText(body.app_version, 100000);
  const platformRaw145 = cleanSupportText(body.platform, 100000);
  const appVersion130 = supportAppVersion145(appVersionRaw145);
  const platform130 = supportPlatform145(platformRaw145);
  // 130/8465: Zeichen = Codepoints wie SQLite length() und
  // Frontend - 120 Emoji waren per UTF-16-Laenge abgelehnt.
  const cp130 = (v) => [...String(v || '')].length;
  if (cp130(title) > 120 || cp130(description) > 2000
      || cp130(appVersionRaw145) > 40 || cp130(platformRaw145) > 40)
    return fail(400, 'invalid_bug_report', 'Titel max. 120, Beschreibung max. 2000 Zeichen. Es wurde nichts gesendet.');
  // 134/8862: auch 🤖-/Klein-/Leerzeichen-Variante reserviert;
  // nur exakter Bot mit eigener Nummer + kanonischem Titel.
  // 142/9665: /^🤖?/ machte nur das 2. Surrogat optional -
  // Titel OHNE 🤖 rutschte in den DB-Trigger (503 statt 400),
  // NFD-/Vollbreite-/pruefen-Varianten kamen als Fake durch.
  const titleNorm142 = String(title || '').normalize('NFKC')
    .replace(/\u2011/g, '-').replace(/\ufe0f/g, '').trim();
  const seedTitle134 = /^(?:🤖\s*)?test-bot\s+0*([1-9]|[1-4]\d|50)\s+meldung\s*:\s*support-funktion\s+pr(?:ü|ue)fen$/i
    .exec(titleNorm142);
  const dtTitle142 = /^(?:🤖\s*)?test\s+dating\s*:\s*support\s+pr(?:ü|ue)fen$/i
    .test(titleNorm142);
  if ((seedTitle134 && !(strictFlag(user.is_test_bot)
      && String(user.username || '').toLowerCase()
        === `testbot${seedTitle134[1]}`
      && title === `Test-Bot ${seedTitle134[1]} Meldung: Support-Funktion prüfen`))
      || (dtTitle142 && !(isMainAdmin(user)
        && title === '🤖 TEST Dating: Support prüfen')))
    return fail(400,'title_reserved','Dieser Titel ist für Test-Bots reserviert. Es wurde nichts gesendet.');
  // 142/9665: Fake-🤖-Titel bei Normalen nie (Bot-Meldung
  // vortaeuschen); echte Bots/TEST bleiben erkennbar.
  if (!strictFlag(user.is_test_bot) && !isMainAdmin(user)
      && title.includes('🤖'))
    return fail(400,'title_reserved','🤖 nur für Test-Bots. Es wurde nichts gesendet.');
  if (!category)
    return fail(400, 'invalid_category', 'Bitte eine Kategorie wählen: ' + SUPPORT_CATEGORIES.join(', ') + '.');
  if (cp130(title) < 3 || cp130(description) < 5)
    return fail(400, 'invalid_bug_report', 'Bitte Titel (mind. 3 Zeichen) und Beschreibung (mind. 5 Zeichen) angeben. Es wurde nichts gesendet.');
  // 130/8465: Idempotenz VOR Rate-Limit - Retry derselben
  // Meldung ist kein neuer Versuch und kein Duplikat.
  const existing130 = async () => {
    if (!idemKey130) return null;
    const claim = await first(env,
      `SELECT report_id FROM support_bug_idempotency
       WHERE user_id=?1 AND idempotency_key=?2`, user.id, idemKey130);
    if (!claim) return null;
    const row = claim.report_id == null ? null : await first(env,
      `SELECT b.*,u.username,u.display_name,u.is_test_bot
       FROM support_bug_reports b LEFT JOIN users u ON u.id=b.user_id
       WHERE b.id=?1 AND b.user_id=?2`, claim.report_id, user.id);
    if (!row) return { gone: true };
    const same = supportCatKey(row.category) === category
      && cleanSupportText(row.title, 100000) === title
      && cleanSupportDesc(row.description, 100000) === description
      && supportAppVersion145(row.app_version) === appVersion130
      && supportPlatform145(row.platform) === platform130; /* 145 */
    return same ? { row } : { conflict: true };
  };
  try {
    await ensureSupportTables(env);
    const ex = await existing130();
    if (ex?.row) return json(200, { ok: true, duplicate: true,
      bug_report: supportView(ex.row) });
    if (ex?.conflict) return fail(409, 'idempotency_conflict',
      'Diese Meldung wurde bereits anders gestartet. Es wurde nichts erneut gesendet.');
    if (ex?.gone) return fail(409, 'already_deleted',
      'Diese Meldung wurde bereits gelöscht. Es wurde nichts erneut gesendet.');
  } catch (e) {
    console.error('support idempotency', e && e.message);
    return fail(503, 'temporarily_unavailable', 'Bug-Meldung konnte gerade nicht gespeichert werden. Es wurde nichts gesendet, bitte gleich noch einmal versuchen.',
      { reason: 'database_unavailable', retryable: true, retry_after_seconds: 30 });
  }
  if (!(await rateOk(env, user, `support-bug:${user.id}`, 10, 3600)))
    return fail(429, 'rate_limited', 'Zu viele Bug-Meldungen in kurzer Zeit. Bitte später erneut.', { retry_after_seconds: retryAfterWindow153(3600) }); // 155/13372
  let r;
  try {
  r = await run(env,
    `INSERT INTO support_bug_reports(user_id,category,title,description,app_version,platform,status,created_at)
     VALUES(?1,?2,?3,?4,?5,?6,'open',?7)`,
    user.id, category, title, description,
    appVersion130, platform130, nowIso());
  if (idemKey130) {
    const claim = await run(env,
      `INSERT OR IGNORE INTO support_bug_idempotency
       (user_id,idempotency_key,report_id) VALUES(?1,?2,?3)`,
      user.id, idemKey130, r.meta?.last_row_id);
    if (!claim.meta?.changes) {
      // Race verloren: eigene Zeile weg, Gewinner melden.
      await run(env, 'DELETE FROM support_bug_reports WHERE id=?1 AND user_id=?2',
        r.meta?.last_row_id, user.id).catch(() => {});
      const ex = await existing130();
      if (ex?.row) return json(200, { ok: true, duplicate: true,
        bug_report: supportView(ex.row) });
      return fail(409, 'idempotency_conflict',
        'Diese Meldung wurde bereits anders gestartet. Es wurde nichts erneut gesendet.');
    }
  }
  } catch (e) { // 107/6164: ehrlich retryable statt 500/Fake-Erfolg
    console.error('support create', e && e.message);
    // 130/8465: Claim-Fehler nach Insert darf keine verwaiste
    // Meldung ohne Idempotenz stehen lassen (Retry duplizierte).
    if (r?.meta?.last_row_id) await run(env,
      'DELETE FROM support_bug_reports WHERE id=?1 AND user_id=?2',
      r.meta.last_row_id, user.id).catch(() => {});
    return fail(503, 'temporarily_unavailable', 'Bug-Meldung konnte gerade nicht gespeichert werden. Es wurde nichts gesendet, bitte gleich noch einmal versuchen.',
      { reason: 'database_unavailable', retryable: true, retry_after_seconds: 30 });
  }
  // 111/6563: Meldung steht schon in der DB - scheitert nur das
  // Zuruecklesen, ist 503 falsch (Retry wuerde duplizieren).
  const row = await first(env,
    `SELECT b.*,u.username,u.display_name,u.is_test_bot FROM support_bug_reports b
     LEFT JOIN users u ON u.id=b.user_id WHERE b.id=?1`, r.meta?.last_row_id)
    .catch(() => null);
  return json(201, { ok: true, duplicate: false, bug_report: supportView(row || { id: r.meta?.last_row_id, user_id: user.id, username: user.username, display_name: user.display_name, is_test_bot: user.is_test_bot, category, title, description, app_version: appVersion130, platform: platform130, status: 'open' }) }); // 130/8465
}
// 106: Support-Meldungen loeschen - NUR Haupt-Admin (Admin-
// Bereich-Gate oben: nur MrFlammenfurz + Modus an, sonst 404;
// hier zusaetzlich isMainAdmin als Defense in Depth). Auch die
// eigene Meldung kann ein normaler Nutzer nicht loeschen (keine
// Nutzer-Route). Ehrliche Zahl: nur wirklich vorhandene IDs
// zaehlen als geloescht, unbekannte werden gemeldet, nicht
// still als Erfolg verkauft.
async function deleteSupportReports(env, actor, ids) {
  if (!mainAdminModeOk117(actor)) return fail(404, 'not_found', 'Nicht gefunden.'); // 117/7166 Modus dazu
  const clean = [...new Set(ids)];
  if (!clean.length || clean.length > 200
      || clean.some((id) => !Number.isSafeInteger(id) || id <= 0))
    return fail(400, 'invalid_id', 'Bitte 1 bis 200 gültige Meldungs-Nummern wählen. Es wurde nichts gelöscht.');
  let found, r;
  try {
    await ensureSupportTables(env);
    const inList = clean.map((_, i) => '?' + (i + 1)).join(',');
    found = (await all(env,
      `SELECT id FROM support_bug_reports WHERE id IN (${inList})`, ...clean))
      .map((x) => x.id);
    if (!found.length)
      return fail(404, 'not_found', 'Bug-Meldung nicht gefunden. Es wurde nichts gelöscht.');
    r = await run(env,
      `DELETE FROM support_bug_reports WHERE id IN (${found.map((_, i) => '?' + (i + 1)).join(',')})`,
      ...found);
  } catch (e) { // 107/6164: DB-Fehler ehrlich, kein Fake-'geloescht'
    console.error('support delete', e && e.message);
    return fail(503, 'temporarily_unavailable', 'Meldung konnte gerade nicht gelöscht werden. Bitte gleich noch einmal versuchen.',
      { reason: 'database_unavailable', retryable: true, retry_after_seconds: 30 });
  }
  const deleted = Number(r.meta?.changes) || 0;
  // 111/6563: Race (parallel schon geloescht) ehrlich melden -
  // deleted_ids nur, was wirklich weg ist, Rest = not_found.
  let deletedIds = found;
  if (deleted !== found.length) {
    // 122/7666: Rest-Abfrage-Fehler war [] = alle als geloescht
    // gemeldet, obwohl evtl. noch welche stehen. Dann ehrlich
    // keine IDs behaupten (deleted-Zahl bleibt echt).
    const remaining = await all(env,
      `SELECT id FROM support_bug_reports WHERE id IN (${found.map((_, i) => '?' + (i + 1)).join(',')})`,
      ...found).then((rows) => rows.map((x) => x.id)).catch(() => null);
    deletedIds = remaining === null ? []
      : found.filter((id) => !remaining.includes(id));
  }
  try { await audit(env, actor, 'support_bug_delete', null,
    { bug_report_ids: deletedIds, deleted }); } catch { /* egal */ }
  return json(200, { ok: true, deleted, deleted_ids: deletedIds,
    not_found_ids: clean.filter((id) => !deletedIds.includes(id)),
    message: deleted === 1 ? 'Meldung gelöscht.' : `${deleted} Meldungen gelöscht.` });
}
// Test-Bots: ausgedachte, bestaetigte E-Mail auf .invalid-Domain
// (kann nie echt sein), oeffentlich is_test_bot + 🤖. Nur
// Haupt-Admin (Admin-Bereich) darf sie anlegen/loeschen.
// 115/6965 Audit-P1-Fix: Passwort war bis 114 deterministisch
// aus der Bot-Nummer ableitbar (Formel im oeffentlichen Code =
// alle Bot-Zugaenge bekannt). Jetzt je Seed + je Bot ein neues
// Zufallspasswort (24 Byte crypto-Zufall, Praefix macht es nur
// als Bot-Passwort erkennbar, der Rest ist das Geheimnis).
// Kein Secret im Code/Env noetig und keins gespeichert: nur
// PBKDF2-Hash in der DB, Klartext genau einmal in der Seed-
// Antwort an den Haupt-Admin (json = no-store), nie in Liste/
// Audit/Support. Erneutes Seed = Rotation: neues Passwort +
// alle Bot-Sessions loeschen, altes Passwort gilt nie weiter.
// Wer das Passwort verliert, seedet neu (bekommt neue).
// Jeder Bot schreibt seine Meldung in die Support-Bug-Reports.
// 117/7166: Bot-/Support-Admin nie nur am Router-Gate -
// jede Funktion prueft selbst Haupt-Admin + Modus an (DB),
// sonst versteckt 404 wie der ganze Admin-Bereich.
const mainAdminModeOk117 = (u) => !!u && isMainAdmin(u) && adminModeOn(u)
  && !strictFlag(u.is_test_bot); /*153/11941 Bot-Flag nie Haupt-Admin/TEST*/
const TEST_BOT_DOMAIN = 'flivanto-test.invalid';
const TEST_BOT_MAX = 50; // 104/5861: 50 Test-Bots
const newTestBotPassword = (n) => `TestBot${n}-🤖-${randomToken(24)}`;
// 124/7883: Seed-Erfolg verloren - scheiterte ein Schritt nach
// dem Schreiben der neuen Hashes (Profil/Wallet/Support/Verify),
// meldete der Seed nur 503 und die Einmal-Passwoerter waren weg
// (nur Hash in DB, alte Sessions/Passwoerter schon rotiert).
// Jetzt stehen sie auch in der Fehlerantwort an den Haupt-Admin
// (json=no-store, nur Haupt-Admin+Modus erreicht den Seed).
const seedFail124 = (specs, code, message, extra = {}) => fail(503, code,
  message + ' Die neuen Zufallspasswörter stehen in dieser Antwort (sicher aufbewahren); erneutes Seeden erzeugt wieder neue.',
  { reason: 'database_unavailable', retryable: true, retry_after_seconds: 30,
    password_shown_once: true, password_rotation: 'every_seed',
    test_bots: specs.map((b) => ({ id: Number.isSafeInteger(b.id) ? b.id : null,
      username: b.username, is_test_bot: true,
      display_name: `🤖 Test-Bot ${b.n}`, email: b.email,
      email_verified: true, password: b.password })), ...extra });
async function seedTestBots(env, actor, body, url = null) {
  if (!mainAdminModeOk117(actor)) return fail(404, 'not_found', 'Nicht gefunden.');
  if (queryBad140(url)) // 140/9466 ?count=1 seedete still 50
    return fail(400, 'field_unsupported', 'Anzahl bitte im Body (count), nicht in der URL. Es wurde nichts angelegt.');
  if (hasForeignField(body, ['count']))
    return fail(400, 'field_unsupported', 'Nur die Anzahl (count) geht hier. Es wurde nichts angelegt.');
  const count = body.count === undefined ? TEST_BOT_MAX : body.count;
  if (!Number.isSafeInteger(count) || count < 1 || count > TEST_BOT_MAX)
    return fail(400, 'invalid_count', `Bitte 1 bis ${TEST_BOT_MAX} Test-Bots wählen.`);
  await ensureAuthTables(env);
  await ensureSupportTables(env);
  try { await ensureWalletTables(env, true); } catch { /* 141/9562 Drop-nach-Ready: Seed-Verifizierung scheiterte sonst 0/50, obwohl Bots angelegt waren */ }
  const now = nowIso();
  const specs = Array.from({ length: count }, (_, i) => {
    const n = i + 1;
    return { n, username: `TestBot${n}`,
      email: `testbot${n}@${TEST_BOT_DOMAIN}`, password: newTestBotPassword(n) }; // 115 Rotation je Seed
  });
  // 104: Bestand in EINER Abfrage statt 50x SELECT; Schreiben per
  // D1-Batch (1 Subrequest je Block statt ~250 Einzel-Queries,
  // die am Subrequest-Limit scheiterten). Ohne batch: sequenziell.
  // 122/7662: Trenner-Imitator (test.bot1/test_bot1) + Mail mit
  // Leerzeichen (Login normiert beides) zaehlte nicht als
  // Dublette - Login war mehrdeutig, Seed meldete trotzdem ok.
  const existingRows = await all(env,
    `SELECT id,username,email,is_test_bot FROM users
     WHERE ${USERNAME_KEY_SQL('username')} IN (${specs.map((_, i) => '?' + (i + 1)).join(',')})
     OR ${NORM_SQL('email')} IN (${specs.map((_, i) => '?' + (specs.length + i + 1)).join(',')})`,
    ...specs.map((b) => b.username.toLowerCase()), ...specs.map((b) => b.email));
  // 121/7562: Alt-Dubletten (TestBot1 + testbot1) - find()
  // nahm die erste Zeile, die andere blieb als zweites Konto
  // mit Bot-Name/Mail stehen (Login mehrdeutig). Ehrlich 409,
  // gar nichts geaendert, Haupt-Admin raeumt die Dublette weg.
  for (const b of specs) {
    const nameRows = existingRows.filter((r) =>
      String(r.username || '').trim().toLowerCase() === b.username.toLowerCase());
    const mailRows = existingRows.filter((r) =>
      norm(r.email || '') === b.email); // 122/7662 Mail-Schreibweisen
    const keyRows122 = existingRows.filter((r) =>
      usernameKey(r.username || '') === b.username.toLowerCase());
    if (nameRows.length > 1 || mailRows.length > 1
        || keyRows122.length > nameRows.length) // 122 Trenner-Dublette
      return fail(409, 'test_bot_duplicate',
        `${b.username} steht mehrfach in der Datenbank. Es wurde nichts angelegt oder geändert, bitte erst die Dublette entfernen.`);
  }
  // 104/5878: Echten Nutzer mit Bot-Namen/E-Mail nie uebernehmen
  // (Passwort/Bann-Reset). Konflikt = 409, gar nichts geaendert.
  for (const b of specs) {
    const byName = existingRows.find((r) => String(r.username || '').trim().toLowerCase() === b.username.toLowerCase());
    // 107/6163: JEDES Nicht-Bot-Konto mit Bot-Namen bleibt
    // unangetastet - auch wenn seine E-Mail zufaellig schon die
    // .invalid-Bot-Mail ist (vorher wurde es dann uebernommen:
    // Passwort/Bann-Reset eines echten Kontos).
    if (byName && !strictFlag(byName.is_test_bot))
      return fail(409, 'test_bot_name_taken', `${b.username} ist ein echtes Konto und wird nicht uebernommen. Es wurde nichts angelegt.`);
    const byMail = existingRows.find((r) => norm(r.email || '') === b.email); // 122/7662
    if (byMail && (!byName || byMail.id !== byName.id || !strictFlag(byMail.is_test_bot)))
      return fail(409, 'test_bot_email_taken', `Die Bot-E-Mail fuer ${b.username} gehoert einem anderen Konto. Es wurde nichts angelegt.`);
  }
  const existingByName = new Map(existingRows
    .filter((r) => specs.some((b) => b.username.toLowerCase() === String(r.username || '').trim().toLowerCase()))
    .map((r) => [String(r.username).trim().toLowerCase(), r.id]));
  const hashes = await Promise.all(specs.map((b) => hashPassword(b.password)));
  const uExtra = await extraNotNullCols(env, 'users', USER_KNOWN_COLS105); // 105 Alt-NOT-NULL
  // 147: Bot = echte Registrierung inkl. AGB-Zeitpunkt
  // (stand NULL da). Nur wenn Spalte existiert (Alt-DB).
  const termsProbe147 = await schemaProbe105(env, ['users']).catch(() => null);
  const hasTerms147 = !!termsProbe147
    && colNames105(termsProbe147, 'users').has('terms_accepted_at');
  const runBatch = async (stmts) => {
    if (!stmts.length) return [];
    if (typeof env.DB.batch === 'function') return env.DB.batch(stmts);
    const out = [];
    for (const st of stmts) out.push(await st.run());
    return out;
  };
  const userStmts = specs.map((b, i) => {
    const id = existingByName.get(b.username.toLowerCase());
    return id
      ? env.DB.prepare(
        // 121/7562: Username kanonisch (Alt-'testbot1' scheiterte
        // sonst ewig an der Verifizierung, Passwort rotierte
        // ungesehen), Sichtbarkeit public, Standort-Opt-in aus.
        // 122/7662: Bio/Avatar-URL eines Alt-Bots (Menschen-Foto/
        // -Text) blieben stehen - Bot sah aus wie echter Mensch.
        `UPDATE users SET username=?1,display_name=?2,email=?3,password_hash=?4,birthdate='2000-01-01',city='Bot-Stadt',bio=NULL,avatar_url=NULL,ban_reason=NULL,
         email_verified_at=?5,${hasTerms147 ? 'terms_accepted_at=?5,' : ''}role='user',is_admin=0,is_main_admin=0,admin_mode=0,
         visibility='public',show_city=0,show_distance=0,
         is_banned=0,deactivated_at=NULL,suspended_until=NULL,suspension_kind=NULL,is_test_bot=1 WHERE id=?6`) // 107/6163 Sperre zurueck, Bot kann sich einloggen+testen
        .bind(b.username, `🤖 Test-Bot ${b.n}`, b.email, hashes[i], now, id)
      : env.DB.prepare(
        `INSERT INTO users(username,display_name,email,password_hash,birthdate,city,
         email_verified_at,${hasTerms147 ? 'terms_accepted_at,' : ''}role,is_admin,is_main_admin,admin_mode,is_banned,is_test_bot,visibility,show_city,show_distance,created_at${uExtra.map((c) => ',' + c.name).join('')})
         VALUES(?1,?2,?3,?4,'2000-01-01','Bot-Stadt',?5,${hasTerms147 ? '?5,' : ''}'user',0,0,0,0,1,'public',0,0,?5${uExtra.map((_, k) => ',?' + (k + 6)).join('')})`)
        .bind(b.username, `🤖 Test-Bot ${b.n}`, b.email, hashes[i], now,
          ...uExtra.map((c) => c.value));
  });
  let userResults;
  try { userResults = await runBatch(userStmts); }
  catch (e) { // 124/7883 Teil-Rotation ohne Batch: Passwoerter retten
    console.error('test bot seed users', e && e.message);
    return seedFail124(specs, 'test_bots_incomplete',
      'Test-Bots konnten nicht vollständig in der Datenbank angelegt werden. Bitte erneut seeden.');
  }
  specs.forEach((b, i) => {
    b.id = existingByName.get(b.username.toLowerCase())
      || userResults[i]?.meta?.last_row_id;
  });
  // 118/7265: Batch-Meta (last_row_id) kann fehlen (D1-Shim) -
  // ID dann echt aus der DB per exaktem Username+Bot-Mail holen,
  // statt mit undefined weiterzumachen (Sessions/Profil/Support
  // liefen sonst ins Leere und der Seed meldete falsch 503).
  if (specs.some((b) => !Number.isSafeInteger(b.id))) {
    const idRows = await all(env,
      `SELECT id,username,email,is_test_bot FROM users
       WHERE lower(username) IN (${specs.map((_, i) => '?' + (i + 1)).join(',')})`,
      ...specs.map((b) => b.username.toLowerCase())).catch(() => []);
    for (const b of specs) {
      if (Number.isSafeInteger(b.id)) continue;
      const r = idRows.find((x) =>
        String(x.username || '').toLowerCase() === b.username.toLowerCase()
        && String(x.email || '').trim().toLowerCase() === b.email
        && strictFlag(x.is_test_bot));
      if (r) b.id = r.id;
    }
  }
  if (specs.some((b) => !Number.isSafeInteger(b.id)))
    return seedFail124(specs, 'test_bots_incomplete', // 124/7883
      'Test-Bots konnten in der Datenbank nicht bestätigt werden. Bitte erneut seeden.');
  // 115/6965 Rotation vollstaendig: alle alten Bot-Sessions
  // loeschen (auch Sessions aus der Zeit des alten, aus dem
  // Code ableitbaren Passworts). Scheitert das, ehrlich 503
  // statt Erfolg mit weiter gueltigen Alt-Sessions; erneutes
  // Seed erzeugt dann neue Passwoerter + versucht es wieder.
  try {
    // 121/7563: Rotation muss JEDEN Alt-Zugang schliessen -
    // Sessions allein liessen Mail-Reset-Token (Passwort danach
    // aenderbar) und verknuepften Social-Login weiter gelten.
    const sessProbe = await schemaProbe105(env,
      ['sessions', 'email_tokens', 'social_identities']);
    const ids115 = specs.map((b) => b.id);
    const in115 = ids115.map((_, i) => '?' + (i + 1)).join(',');
    for (const t of ['sessions', 'email_tokens', 'social_identities']) {
      if (!sessProbe.tables.has(t)) continue;
      if (!colNames105(sessProbe, t).has('user_id')) continue;
      await run(env, `DELETE FROM ${t} WHERE user_id IN (${in115})`, ...ids115);
    }
  } catch (e) {
    console.error('test bot session rotation', e && e.message);
    return seedFail124(specs, 'test_bots_rotation_incomplete', // 124/7883
      'Bot-Passwörter wurden neu erzeugt, aber alte Bot-Sitzungen konnten nicht gelöscht werden. Bitte erneut seeden, erst dann gelten die neuen Passwörter als sicher.');
  }
  // Profil + Wallet je Bot (0/0, kein Auffuellen), damit Bots
  // alles testen koennen; Alt-NOT-NULL-Spalten mit Defaults.
  try {
    const [pExtra, wExtra] = await Promise.all([
      extraNotNullCols(env, 'profiles', ['user_id']),
      extraNotNullCols(env, 'wallets', ['user_id'])]);
    const mk = (table, extra, id) => {
      const cols = ['user_id', ...extra.map((c) => c.name)];
      return env.DB.prepare(
        `INSERT OR IGNORE INTO ${table}(${cols.join(',')}) VALUES(${cols.map((_, i) => '?' + (i + 1)).join(',')})`)
        .bind(id, ...extra.map((c) => c.value));
    };
    await runBatch(specs.flatMap((b) => [mk('profiles', pExtra, b.id), mk('wallets', wExtra, b.id)]));
    // 109/6363: Bots nie Dating - Alt-Dating-Profil eines Bots
    // beim (Re-)Seed echt loeschen, nicht nur unsichtbar melden.
    // Spalten fehlen in Alt-DB = kein Dating, ehrlich egal.
    try {
      // 121/7562: nur vorhandene Spalten (Alt-DB), aber dann
      // alles: Dating aus/geloescht, Standort-Opt-in + Grob-
      // Koordinaten weg, Konto public (Bot testbar sichtbar).
      const pProbe121 = await schemaProbe105(env, ['profiles']);
      const pCols121 = colNames105(pProbe121, 'profiles');
      const pSets121 = [
        ['dating_visible', '0'], ['dating_profile_created_at', 'NULL'],
        ['dating_suspended', '0'], ['dating_bio', 'NULL'],
        ['dating_photos', 'NULL'], ['looking_for', 'NULL'],
        ['interests', 'NULL'], ['gender', 'NULL'],
        ['is_visible', '0'], ['show_city', '0'], // 122/7662
        ['show_distance', '0'], ['coarse_lat', 'NULL'],
        ['coarse_lon', 'NULL'], ['location_updated_at', 'NULL'],
        ['account_visibility', "'public'"],
      ].filter(([c]) => pCols121.has(c))
        .map(([c, v]) => `${c}=${v}`);
      if (pSets121.length)
        await run(env, `UPDATE profiles SET ${pSets121.join(',')}
          WHERE user_id IN (${specs.map((_, i) => '?' + (i + 1)).join(',')})`,
          ...specs.map((b) => b.id));
      // 122/7662: Profilbild/Banner/Links des Alt-Bots weg
      // (Menschen-Foto/Links machten Bot zum Fake-Menschen).
      const mediaProbe122 = await schemaProbe105(env,
        ['profile_media', 'profile_links']);
      for (const t of ['profile_media', 'profile_links']) {
        if (mediaProbe122.tables.has(t)
            && colNames105(mediaProbe122, t).has('user_id'))
          await run(env, `DELETE FROM ${t} WHERE user_id IN (${specs.map((_, i) => '?' + (i + 1)).join(',')})`,
            ...specs.map((b) => b.id));
      }
    } catch { /* keine Profil-Spalten */ }
    // 110/6464: Bots nie Dating - auch Alt-Matches/-Swipes/-Prefs
    // eines Bots beim (Re-)Seed echt aufloesen/loeschen, nicht nur
    // das Profil verstecken (Alt-Match blieb sonst in der DB).
    try {
      const ids = specs.map((b) => b.id);
      const inL = ids.map((_, i) => '?' + (i + 1)).join(',');
      const inL2 = ids.map((_, i) => '?' + (ids.length + i + 1)).join(','); // 110: Platzhalter nicht doppelt binden
      const probe110 = await schemaProbe105(env,
        ['matches', 'swipes', 'dating_preferences',
         'dating_events', 'dating_event_participants',
         'dating_daily_picks147']); /*153/11946*/
      const clean110 = [];
      if (probe110.tables.has('matches')) clean110.push(env.DB.prepare(
        `UPDATE matches SET unmatched_at=CURRENT_TIMESTAMP
         WHERE unmatched_at IS NULL AND (user_a_id IN (${inL}) OR user_b_id IN (${inL2}))`)
        .bind(...ids, ...ids));
      if (probe110.tables.has('swipes')) clean110.push(env.DB.prepare(
        `DELETE FROM swipes WHERE from_user_id IN (${inL}) OR to_user_id IN (${inL2})`)
        .bind(...ids, ...ids));
      if (probe110.tables.has('dating_preferences')) clean110.push(env.DB.prepare(
        `DELETE FROM dating_preferences WHERE user_id IN (${inL})`).bind(...ids));
      /*153/11946: Bot-Event/Teilnahme/Daily-Pick blieben
        sonst stehen (Bot als Dating-Host sichtbar). */
      if (probe110.tables.has('dating_event_participants')
          && probe110.tables.has('dating_events'))
        clean110.push(env.DB.prepare(
          `DELETE FROM dating_event_participants WHERE user_id IN (${inL})
           OR event_id IN (SELECT id FROM dating_events
             WHERE host_id IN (${inL2}))`).bind(...ids, ...ids));
      else if (probe110.tables.has('dating_event_participants'))
        clean110.push(env.DB.prepare(
          `DELETE FROM dating_event_participants WHERE user_id IN (${inL})`)
          .bind(...ids));
      if (probe110.tables.has('dating_events'))
        clean110.push(env.DB.prepare(
          `DELETE FROM dating_events WHERE host_id IN (${inL})`).bind(...ids));
      if (probe110.tables.has('dating_daily_picks147'))
        clean110.push(env.DB.prepare(
          `DELETE FROM dating_daily_picks147 WHERE user_id IN (${inL})
           OR to_user_id IN (${inL2})`).bind(...ids, ...ids));
      if (clean110.length) await runBatch(clean110);
    } catch { /* Alt-DB ohne Dating-Tabellen = kein Dating */ }
  } catch { /* Profil/Wallet heilen beim Bot-Login */ }
  // Jeder Bot schreibt seine Meldung in den Support (einmalig).
  // 122/7662: nur Seed-Titel laden (Bot kann tausende eigene
  // Meldungen haben - unbegrenzt lud der Seed alle).
  let reportByUser;
  try {
  const reportRows = await all(env,
    `SELECT id,user_id,title FROM support_bug_reports
     WHERE user_id IN (${specs.map((_, i) => '?' + (i + 1)).join(',')})
       AND title LIKE 'Test-Bot % Meldung: Support-Funktion prüfen'
     ORDER BY id ASC`,
    ...specs.map((b) => b.id));
  reportByUser = new Map();
  const reportIds122 = new Map();
  for (const r of reportRows) {
    const b = specs.find((x) => x.id === r.user_id);
    if (b && r.title === `Test-Bot ${b.n} Meldung: Support-Funktion prüfen`) {
      if (!reportByUser.has(b.n)) reportByUser.set(b.n, r.id);
      reportIds122.set(b.n, [...(reportIds122.get(b.n) || []), r.id]);
    }
  }
  // 130/8464: genau 1 Seed-Meldung je Bot - Dubletten (Race/
  // Altbestand) echt loeschen, aelteste bleibt (Status/Historie
  // der ersten Meldung), statt alle nur zu aktualisieren und
  // die Admin-Liste mit Kopien zu fuellen (Probe: 2 blieben 2).
  const dupReportIds130 = specs.flatMap((b) =>
    (reportIds122.get(b.n) || []).slice(1));
  if (dupReportIds130.length) {
    const inDup130 = dupReportIds130.map((_, i) => '?' + (i + 1)).join(',');
    await run(env,
      `DELETE FROM support_bug_idempotency WHERE report_id IN (${inDup130})`,
      ...dupReportIds130).catch(() => {});
    await run(env,
      `DELETE FROM support_bug_reports WHERE id IN (${inDup130})`,
      ...dupReportIds130);
    for (const b of specs)
      if (reportIds122.has(b.n)) reportIds122.set(b.n, [reportByUser.get(b.n)]);
  }
  // 119/7365: vorhandene Bot-Meldung auf echte Version/
  // Kategorie/Plattform/Beschreibung bringen (Alt-Meldung mit
  // alter Version zaehlte sonst als aktuell). Status bleibt
  // (fixed/closed wird nie still wieder geoeffnet).
  const existing119 = specs.filter((b) => reportByUser.has(b.n));
  // 130/8464: Dubletten sind oben weg, nur die eine echte
  // Seed-Meldung je Bot wird auf Version/Kategorie gebracht.
  if (existing119.length) await runBatch(existing119.flatMap((b) =>
    (reportIds122.get(b.n) || [reportByUser.get(b.n)]).map((rid) =>
      env.DB.prepare(
        `UPDATE support_bug_reports SET category='bug',description=?1,
         app_version=?2,platform='bot' WHERE id=?3 AND user_id=?4`)
        .bind(`Hallo, ich bin Test-Bot ${b.n} (ausgedachte E-Mail ${b.email}, bestätigt). ` +
          'Diese Meldung prüft die Support-Funktion: Bug-Reports schreiben und im Admin-Bereich sehen.',
          APP_VERSION_113, rid, b.id))));
  const missing = specs.filter((b) => !reportByUser.has(b.n));
  const reportResults = await runBatch(missing.map((b) => env.DB.prepare(
    `INSERT INTO support_bug_reports(user_id,category,title,description,app_version,platform,status,created_at)
     VALUES(?1,'bug',?2,?3,?5,'bot','open',?4) /* 119/7361 echte Version */`)
    .bind(b.id, `Test-Bot ${b.n} Meldung: Support-Funktion prüfen`,
      `Hallo, ich bin Test-Bot ${b.n} (ausgedachte E-Mail ${b.email}, bestätigt). ` +
      'Diese Meldung prüft die Support-Funktion: Bug-Reports schreiben und im Admin-Bereich sehen.',
      now, APP_VERSION_113)));
  missing.forEach((b, i) => reportByUser.set(b.n, reportResults[i]?.meta?.last_row_id));
  // 111/6562: Meldungs-ID notfalls aus der DB bestaetigen statt
  // null zu melden, obwohl die Meldung steht (Meta kann fehlen).
  if (specs.some((b) => !reportByUser.get(b.n))) {
    const again = await all(env,
      `SELECT id,user_id,title FROM support_bug_reports
       WHERE user_id IN (${specs.map((_, i) => '?' + (i + 1)).join(',')})
         AND title LIKE 'Test-Bot % Meldung: Support-Funktion prüfen'`,
      ...specs.map((b) => b.id)).catch(() => []); // 122/7662 begrenzt
    for (const r of again) {
      const b = specs.find((x) => x.id === r.user_id);
      if (b && r.title === `Test-Bot ${b.n} Meldung: Support-Funktion prüfen`)
        reportByUser.set(b.n, r.id);
    }
  }
  } catch (e) { // 124/7883 Support-Schritt darf Passwoerter nicht fressen
    console.error('test bot seed support', e && e.message);
    return seedFail124(specs, 'test_bots_incomplete',
      'Die Support-Meldungen der Test-Bots konnten nicht bestätigt werden. Bitte erneut seeden.');
  }
  // 107/6163: Erfolg nur, was die DB wirklich zeigt - alle
  // Bots bestaetigt, als Bot markiert, .invalid-Mail, nicht
  // gesperrt. Sonst ehrlich 503 statt Fake-'50 angelegt'.
  const verifyRows = await all(env,
    `SELECT id,username,display_name,email,password_hash,birthdate,role,email_verified_at,is_test_bot,is_banned,suspended_until,deactivated_at,is_admin,is_main_admin,admin_mode,show_city,show_distance,
            EXISTS(SELECT 1 FROM profiles p WHERE p.user_id=users.id) AS has_profile,
            EXISTS(SELECT 1 FROM wallets w WHERE w.user_id=users.id
              AND typeof(w.coins) IN ('integer','real')
              AND typeof(w.diamonds) IN ('integer','real')
              AND w.coins>=0 AND w.coins=CAST(w.coins AS INTEGER)
              AND w.diamonds>=0 /* 134/8863 Bruch-Coins kein Bot-Wallet */
              AND w.coins<=9007199254740991
              AND w.diamonds<=9007199254740991) AS has_wallet /* 121/7564 NULL/Text war Fake-Wallet */
     FROM users WHERE id IN (${specs.map((_, i) => '?' + (i + 1)).join(',')})`,
    ...specs.map((b) => b.id)).catch(async () => all(env,
    // Alt-DB ohne profiles/wallets-Tabelle: ehrlich ohne
    // Profil/Wallet verifizieren -> unten 503 statt Fake-ok.
    `SELECT id,username,display_name,email,password_hash,birthdate,role,email_verified_at,is_test_bot,is_banned,suspended_until,deactivated_at,is_admin,is_main_admin,admin_mode,show_city,show_distance,
            0 AS has_profile,0 AS has_wallet
     FROM users WHERE id IN (${specs.map((_, i) => '?' + (i + 1)).join(',')})`,
    ...specs.map((b) => b.id)));
  // 113/6761: Erfolg nur, wenn der Bot auch 🤖-erkennbar,
  // 18-120, Rolle user und nicht deaktiviert in der DB steht
  // (einloggen/alles testen muss wirklich gehen).
  // 117/7165: exakt je Bot (TestBot1 != testbot99@.invalid),
  // Hash vorhanden, Profil+Wallet echt in DB (alles testen).
  const verifiedBots = specs.filter((b) => {
    const r = verifyRows.find((x) => x.id === b.id);
    return r && strictFlag(r.is_test_bot)
      && String(r.username || '') === b.username
      && String(r.display_name || '').startsWith('🤖')
      && presentTs(r.email_verified_at) && adultOk(r.birthdate)
      && roleNorm(r) === 'user' && !presentTs(r.deactivated_at)
      && !strictFlag(r.is_banned)
      && !activeSuspensionUntil(r) && !strictFlag(r.is_admin)
      && !strictFlag(r.is_main_admin) && !adminModeOn(r) // 121 Bot nie Admin-Modus
      && !strictFlag(r.show_city) && !strictFlag(r.show_distance)
      && String(r.email || '').trim().toLowerCase() === b.email
      && /^pbkdf2\$\d+\$[^$]+\$[^$]+$/.test(String(r.password_hash || ''))
      && Number(r.has_profile) === 1 && Number(r.has_wallet) === 1;
  });
  // 112/6661: Erfolg nur, wenn JEDER Bot auch seine Support-
  // Meldung wirklich in der DB hat (kein Fake-'50 bereit').
  /*153/11946: Erfolg nur, wenn kein Bot noch ein Dating-
    Profil sichtbar/aktiv hat (Cleanup oben ist best-effort
    catch - Fehler meldete sonst '50 bereit' mit Alt-Dating).
    Fehlende Spalten = kein Dating, ehrlich ok. */
  let datingGhost153 = 0;
  try {
    const dp153 = await schemaProbe105(env, ['profiles']);
    const dc153 = colNames105(dp153, 'profiles');
    const cond153 = [];
    if (dc153.has('dating_visible'))
      cond153.push(FLAG_SQL('dating_visible'));
    if (dc153.has('dating_profile_created_at'))
      cond153.push(`NOT ${TS_ABSENT_SQL('dating_profile_created_at')}`);
    if (cond153.length) {
      const gr153 = await first(env,
        `SELECT COUNT(*) AS n FROM profiles
         WHERE user_id IN (${specs.map((_, i) => '?' + (i + 1)).join(',')})
           AND (${cond153.join(' OR ')})`, ...specs.map((b) => b.id));
      datingGhost153 = Number(gr153?.n) || 0;
    }
  } catch { datingGhost153 = -1; }
  if (datingGhost153 !== 0)
    return seedFail124(specs, 'test_bots_incomplete',
      'Test-Bots sind angelegt, aber ein altes Dating-Profil konnte nicht sicher entfernt werden. Bitte erneut seeden.',
      { verified: verifiedBots.length, count });
  if (verifiedBots.length !== count
      || specs.some((b) => !reportByUser.get(b.n)))
    return seedFail124(specs, 'test_bots_incomplete', // 124/7883
      `Nur ${verifiedBots.length} von ${count} Test-Bots konnten in der Datenbank bestätigt werden. Bitte erneut seeden.`,
      { verified: verifiedBots.length, count });
  const bots = specs.map((b) => ({ id: b.id, username: b.username,
    // 120/7461: Frontend-Vertrag (profile.js) verlangt
    // is_test_bot:true je Bot - fehlte, UI warf Erfolg weg.
    is_test_bot: true,
    display_name: `🤖 Test-Bot ${b.n}`, email: b.email, email_verified: true,
    password: b.password, is_test_bot: true,
    bug_report_id: reportByUser.get(b.n) || null }));
  // Audit nur Anzahl, nie Passwoerter (115/6965).
  try { await audit(env, actor, 'test_bots_seed', null, { count, password_rotation: true }); } catch { /* egal */ }
  return json(200, { ok: true, test_bots: bots, verified: verifiedBots.length, count,
    password_shown_once: true, password_rotation: 'every_seed',
    message: `${count} Test-Bots angelegt/aktualisiert. E-Mail ausgedacht und bestätigt. Die Zufallspasswörter stehen nur in dieser Antwort (sicher aufbewahren) - erneutes Seeden erzeugt für diese Bots neue und meldet sie überall ab. Meldung steht im Support.` });
}

// 105: Test-Bots auflisten + loeschen (nur Haupt-Admin mit
// Modus, Admin-Bereich versteckt sonst). Geloescht wird NUR,
// was echt Bot ist: is_test_bot=1 UND TestBot1..50-Name UND
// ausgedachte .invalid-E-Mail - ein echtes Konto (auch mit
// versehentlich gesetztem Flag) wird nie angefasst, der
// Haupt-Admin schon gar nicht. Support-Meldungen der Bots
// werden mitgeloescht, ausser keep_reports=true.
async function listTestBots(env, actor, url = null) {
  if (!mainAdminModeOk117(actor)) return fail(404, 'not_found', 'Nicht gefunden.');
  if (queryBad140(url)) // 140/9466 ?foo= still ignoriert
    return fail(400, 'field_unsupported', 'Diese Angabe gibt es bei den Test-Bots nicht.');
  await ensureSupportTables(env);
  // 119/7366: exakt TestBot1..50 schon in SQL - LIMIT 201 nach
  // Flag allein liess fremde Flag-Konten echte Bots verdraengen.
  const botNames119 = Array.from({ length: TEST_BOT_MAX },
    (_, i) => `'testbot${i + 1}'`).join(',');
  const rows = await all(env,
    `SELECT u.id,u.username,u.display_name,u.email,u.email_verified_at,
            (SELECT COUNT(*) FROM support_bug_reports b WHERE b.user_id=u.id) AS reports
     FROM users u WHERE ${FLAG_SQL('u.is_test_bot')}
       AND lower(trim(u.username)) IN (${botNames119})
       AND lower(trim(u.email)) = lower(trim(u.username)) || '@${TEST_BOT_DOMAIN}'
     ORDER BY u.id ASC LIMIT ${TEST_BOT_MAX * 10 + 1}`); // 122/7662 Dubletten verdraengen keine Bots mehr still
  const bots = rows.filter((r) => /^testbot([1-9]|[1-4]\d|50)$/
      .test(String(r.username || '').trim().toLowerCase()) /* 145 Trim */
    && String(r.email || '').trim().toLowerCase()
      === `${String(r.username).trim().toLowerCase()}@${TEST_BOT_DOMAIN}`) // 117/7165 exakt
    .map((r) => ({ id: r.id, username: String(r.username).trim(),
      // 118/7265: 🤖 auch in der Admin-Liste erzwingen (umbenannter
      // Bot bleibt erkennbar, wie publicUser/safeDisplayName).
      // 139/9366: genau 1x 🤖 auch in der Bot-Liste.
      // 145/KI7: Steuer-/Bidi-Zeichen + Laenge wie Support.
      display_name: '🤖 ' + (cleanSupportText(r.display_name, 60)
        .replace(/^(?:🤖\s*)+/, '').trim()
        || String(r.username).trim() || 'Test-Bot'),
      email: r.email,
      email_verified: presentTs(r.email_verified_at),
      is_test_bot: true, bug_reports: Number(r.reports) || 0 }));
  // 115/6965: Liste gibt nie Passwoerter heraus (nur Hash in
  // der DB, Klartext nur einmal in der Seed-Antwort).
  return json(200, { ok: true, test_bots: bots.slice(0, TEST_BOT_MAX * 10),
    count: Math.min(bots.length, TEST_BOT_MAX * 10),
    truncated: bots.length > TEST_BOT_MAX * 10, // 122/7662 ehrlich
    password_available: false, password_shown_once: true,
    password_rotation: 'every_seed' });
}
async function deleteTestBots(env, actor, body, url = null) {
  if (!mainAdminModeOk117(actor)) return fail(404, 'not_found', 'Nicht gefunden.');
  if (queryBad140(url)) // 140/9466 ?count=1 loeschte still 50
    return fail(400, 'field_unsupported', 'Anzahl bitte im Body (count), nicht in der URL. Es wurde nichts gelöscht.');
  if (hasForeignField(body, ['count', 'keep_reports']))
    return fail(400, 'field_unsupported', 'Nur count (1-50) und keep_reports gehen hier. Es wurde nichts gelöscht.');
  const count = body.count === undefined ? TEST_BOT_MAX : body.count;
  if (!Number.isSafeInteger(count) || count < 1 || count > TEST_BOT_MAX)
    return fail(400, 'invalid_count', `Bitte 1 bis ${TEST_BOT_MAX} Test-Bots wählen. Es wurde nichts gelöscht.`);
  if (body.keep_reports !== undefined && typeof body.keep_reports !== 'boolean')
    return fail(400, 'invalid_keep_reports', 'keep_reports bitte true oder false. Es wurde nichts gelöscht.');
  await ensureAuthTables(env);
  await ensureSupportTables(env);
  const specs = Array.from({ length: count }, (_, i) => i + 1);
  // 122/7663: Trim fehlte (' TestBot1 ' nie loeschbar) und
  // Trenner-Dublette (test.bot1, Bot-Flag + exakte Bot-Mail)
  // blieb fuer immer stehen und blockierte den Seed (409).
  const rows = await all(env,
    `SELECT id,username,email,is_test_bot FROM users
     WHERE ${USERNAME_KEY_SQL('username')} IN (${specs.map((n, i) => '?' + (i + 1)).join(',')})`,
    ...specs.map((n) => `testbot${n}`));
  // Nur echte Bots: Flag + Name-Nummer + .invalid-Mail stimmen.
  const bots = rows.filter((r) => {
    const m = /^testbot([1-9]|[1-4]\d|50)$/.exec(usernameKey(r.username || ''));
    return strictFlag(r.is_test_bot) && m
      && Number(m[1]) <= count
      && norm(r.email || '') === `testbot${m[1]}@${TEST_BOT_DOMAIN}`;
  });
  if (!bots.length)
    return json(200, { ok: true, deleted: 0, test_bots: [],
      message: 'Keine Test-Bots gefunden. Es wurde nichts gelöscht.' });
  const ids = bots.map((b) => b.id);
  const inList = ids.map((_, i) => '?' + (i + 1)).join(',');
  // Kind-Tabellen best-effort (Alt-DB ohne Tabelle darf das
  // Loeschen nicht kippen), users-Zeile zuletzt und geprueft.
  const childTables = ['sessions', 'profiles', 'wallets', 'profile_media',
    'profile_links', 'email_tokens', 'dating_preferences',
    'user_ui_preferences']; // 130/8468
  const stmts = [];
  const childProbe122 = await schemaProbe105(env, childTables); // 122/7663 1 Probe statt 7
  for (const t of childTables) {
    if (childProbe122.tables.has(t)
        && colNames105(childProbe122, t).has('user_id'))
      stmts.push(env.DB.prepare(`DELETE FROM ${t} WHERE user_id IN (${inList})`).bind(...ids));
  }
  // 110/6461: Zwei-Spalten-Beziehungen der Bots mitloeschen, sonst
  // bleiben verwaiste Matches/Swipes/Follows/Blocks in der DB
  // (FK-Cascade greift auf D1 nicht zuverlaessig ohne PRAGMA).
  // 120/7465: auch Voice/Anruf/Dating/Spiel/Chat/Live/Kommentar-
  // Orphans (geloeschter Bot klingelte/kommentierte sonst als
  // Geist weiter). Nur vorhandene Tabelle+Spalte (Probe), Raeume
  // mit echten Mitgliedern (chat/live/game_rooms) bleiben stehen.
  const orphan120 = [
    ['matches', ['user_a_id', 'user_b_id']],
    ['swipes', ['from_user_id', 'to_user_id']],
    ['follows', ['follower_id', 'following_id']],
    ['follow_requests', ['requester_id', 'target_id']],
    ['blocks', ['blocker_id', 'blocked_id']],
    ['friend_voice_messages', ['sender_id', 'receiver_id']],
    ['friend_text_messages', ['sender_id', 'receiver_id']], // 127 Integrator KI7
    ['chatroom_voice_messages', ['sender_id']],
    ['dating_voice_messages', ['sender_id', 'receiver_id']],
    ['dating_call_signals', ['sender_id', 'receiver_id']],
    ['dating_calls', ['caller_id', 'callee_id']],
    ['game_voice_messages', ['sender_id']],
    ['game_room_messages', ['user_id']],
    ['game_room_members', ['user_id']],
    ['chat_room_members', ['user_id']],
    ['comment_voice_messages', ['user_id']],
    ['live_voice_messages', ['user_id']],
    ['live_signals', ['sender_id', 'recipient_id']],
    ['live_participants', ['user_id']],
    ['live_guest_requests', ['user_id']],
    ['comments', ['user_id']],
    ['video_likes', ['user_id']], ['likes', ['user_id']],
    ['video_reposts', ['user_id']], ['video_saves', ['user_id']],
    ['video_shares', ['user_id']], ['feed_feedback', ['user_id']],
    ['reports', ['reporter_id', 'reported_id', 'target_user_id']],
    ['voice_reports', ['reporter_id', 'reported_user_id']],
    ['email_verification_tokens', ['user_id']],
    ['wallet_transactions', ['user_id']],
    ['shop_purchases', ['user_id']],
    ['user_entitlements', ['user_id']],
    ['studio_interests', ['user_id']],
    ['device_accounts', ['user_id']],
    // 122/7663: Rest-Orphans (Social-Login blieb gueltig,
    // Live-/Chat-/Mod-Geister, Videos des Bots blieben).
    ['social_identities', ['user_id']],
    ['social_link_events', ['user_id']],
    ['social_pending_logins', ['existing_user_id']],
    ['device_change_tokens', ['user_id']],
    ['chat_room_bans', ['user_id']],
    ['chat_room_invites', ['user_id', 'invited_by']],
    ['chat_room_join_requests', ['user_id']],
    ['chat_room_messages', ['sender_id']],
    ['chat_room_reports', ['reporter_id', 'reported_user_id']],
    ['messages', ['sender_id', 'receiver_id']],
    ['gift_events', ['sender_id', 'receiver_id']],
    ['live_messages', ['user_id']],
    ['live_gift_events', ['sender_id', 'host_id']],
    ['live_gift_effects', ['sender_id', 'host_id']],
    ['live_memberships', ['user_id', 'host_id']],
    ['live_moderators', ['user_id']], ['live_mutes', ['user_id']],
    ['live_questions', ['user_id']], ['live_poll_votes', ['user_id']],
    ['live_team_members', ['user_id']],
    ['live_game_scores', ['user_id']],
    ['live_battle_scores', ['user_id']],
    ['live_treasure_claims', ['user_id']],
    ['live_reports', ['reporter_id', 'reported_user_id']],
    ['live_events', ['host_id']],
    ['live_event_reminders', ['user_id']],
    ['live_games', ['host_id']], ['live_extra_charges', ['user_id']],
    ['live_play_queue', ['user_id']], ['live_wishes', ['host_id']],
    ['live_sessions', ['user_id']],
    ['follow_events', ['follower_id', 'following_id']],
    ['moderation_warnings', ['user_id']],
    ['moderation_strikes', ['user_id']],
    ['moderation_appeals', ['user_id']],
    ['moderation_events', ['user_id']],
    ['video_view_events', ['viewer_id']],
    ['feed_feedback', ['creator_id']],
    ['admin_wallet_adjustments', ['target_user_id']],
    ['rate_limit_counters', ['user_id']],
    ['videos', ['user_id']],
    // 130/8463: neue Tabellen nicht verwaisen lassen.
    ['support_bug_idempotency', ['user_id']],
    ['chat_drafts', ['user_id']],
    // 153/11947: neue Tabellen verwaisen sonst (Bot blieb
    // Dating-Host/Teilnehmer/Daily-Pick, Privacy/Thumb/
    // Referral/Refund-Geist nach 'geloescht').
    ['dating_event_participants', ['user_id']],
    ['dating_events', ['host_id']],
    ['dating_daily_picks147', ['user_id', 'to_user_id']],
    ['coin_refunds146', ['user_id']],
    ['coin_refund_revokes148', ['user_id']],
    ['referrals146', ['invitee_id', 'inviter_id']],
    ['invite_codes146', ['user_id']],
    ['user_privacy146', ['user_id']],
    ['profile_thumbs146', ['user_id']],
    ['live_kicks', ['user_id']],
    ['live_admin_bans', ['user_id']],
  ];
  // 124/7882: Abhaengige VOR den Orphan-Deletes - sie standen
  // dahinter, die Video-Subquery war dann schon leer und echte
  // Kommentare/Likes an Bot-Videos blieben verwaist. Ebenso
  // Chat-Bilder vor den Bot-Nachrichten.
  const dep124 = await schemaProbe105(env, ['videos', 'comments',
    'video_likes', 'video_reposts', 'video_saves', 'video_shares',
    'video_view_events', 'feed_feedback', 'comment_voice_messages',
    'chat_room_message_images', 'chat_room_messages']);
  if (dep124.tables.has('videos')) {
    for (const t of ['comments', 'video_likes', 'video_reposts',
        'video_saves', 'video_shares', 'video_view_events',
        'feed_feedback']) {
      if (dep124.tables.has(t) && colNames105(dep124, t).has('video_id'))
        stmts.push(env.DB.prepare(
          `DELETE FROM ${t} WHERE video_id IN
           (SELECT id FROM videos WHERE user_id IN (${inList}))`).bind(...ids));
    }
    if (dep124.tables.has('comment_voice_messages')
        && colNames105(dep124, 'comment_voice_messages').has('target_id'))
      stmts.push(env.DB.prepare(
        `DELETE FROM comment_voice_messages WHERE target_type='video'
         AND CAST(target_id AS INTEGER) IN
         (SELECT id FROM videos WHERE user_id IN (${inList}))`).bind(...ids));
  }
  if (dep124.tables.has('chat_room_message_images')
      && dep124.tables.has('chat_room_messages')
      && colNames105(dep124, 'chat_room_message_images').has('message_id'))
    stmts.push(env.DB.prepare(
      `DELETE FROM chat_room_message_images WHERE message_id IN
       (SELECT id FROM chat_room_messages WHERE sender_id IN (${inList}))`).bind(...ids));
  /*153/11947: Teilnehmer echter Nutzer an Bot-Events vor
    dem Event-Delete weg, sonst Orphan-Teilnahmen. */
  const dep153 = await schemaProbe105(env,
    ['dating_events', 'dating_event_participants']);
  if (dep153.tables.has('dating_events')
      && dep153.tables.has('dating_event_participants'))
    stmts.push(env.DB.prepare(
      `DELETE FROM dating_event_participants WHERE event_id IN
       (SELECT id FROM dating_events WHERE host_id IN (${inList}))`)
      .bind(...ids));
  // 124/7882: *_by-/Audit-Referenzen echter Zeilen nicht ver-
  // waisen lassen: nullable -> NULL (Zeile bleibt), NOT NULL
  // (Ban/Audit durch Bot war nie gueltig) -> Zeile loeschen.
  const ref124 = await schemaProbe105(env, ['chat_room_messages',
    'chatroom_voice_messages', 'reports', 'chat_room_reports',
    'voice_reports', 'matches', 'admin_audit', 'admin_audit_log',
    'chat_room_bans', 'voice_report_audit']);
  for (const [t, c] of [['chat_room_messages', 'deleted_by'],
      ['chatroom_voice_messages', 'deleted_by'],
      ['reports', 'resolved_by'], ['chat_room_reports', 'resolved_by'],
      ['voice_reports', 'resolved_by'], ['matches', 'unmatched_by'],
      ['admin_audit', 'actor_id'], ['admin_audit', 'target_user_id'],
      ['admin_audit_log', 'target_user_id']]) {
    if (ref124.tables.has(t) && colNames105(ref124, t).has(c))
      stmts.push(env.DB.prepare(
        `UPDATE ${t} SET ${c}=NULL WHERE ${c} IN (${inList})`).bind(...ids));
  }
  for (const [t, c] of [['chat_room_bans', 'banned_by'],
      ['admin_audit_log', 'admin_user_id'],
      ['voice_report_audit', 'actor_id']]) {
    if (ref124.tables.has(t) && colNames105(ref124, t).has(c))
      stmts.push(env.DB.prepare(
        `DELETE FROM ${t} WHERE ${c} IN (${inList})`).bind(...ids));
  }
  const probe120 = await schemaProbe105(env,
    orphan120.map(([t]) => t));
  for (const [t, cols] of orphan120) {
    if (!probe120.tables.has(t)) continue;
    const have = colNames105(probe120, t);
    const use = cols.filter((c) => have.has(c));
    if (!use.length) continue;
    const binds = [], parts = [];
    for (const c of use) {
      parts.push(`${c} IN (${ids.map((_, i) =>
        '?' + (binds.length + i + 1)).join(',')})`);
      binds.push(...ids);
    }
    stmts.push(env.DB.prepare(
      `DELETE FROM ${t} WHERE ${parts.join(' OR ')}`).bind(...binds));
  }
  // 124/7882: Bot-Raeume loeschen, wenn kein echter Mensch
  // drin ist (Mitglieder/Teilnehmer/Nachrichten echter Nutzer
  // halten den Raum; dann bleibt nur creator/host als Historie
  // stehen statt echte Inhalte zu loeschen). Abhaengige der
  // qualifizierenden Raeume zuerst. Nur vorhandene Tabellen.
  const room124 = await schemaProbe105(env, ['chat_rooms',
    'chat_room_members', 'chat_room_messages', 'chatroom_voice_messages',
    'chat_room_bans', 'chat_room_invites', 'chat_room_join_requests',
    'chat_room_reports', 'game_rooms', 'game_room_members',
    'game_room_state', 'game_room_messages', 'live_rooms',
    'live_participants', 'live_alerts', 'live_battles', 'live_polls',
    'live_room_extras', 'live_room_settings', 'live_messages',
    'live_signals', 'live_guest_requests']);
  const has124 = (t, c) => room124.tables.has(t)
    && (!c || colNames105(room124, t).has(c));
  // 124: bind-frei qualifizieren (50 IDs x 3 Subqueries waeren
  // 150 Binds > D1-Limit 100): Creator/Host ist exakt einer der
  // TestBot1..50 mit Bot-Flag, und kein Mitglied/Teilnehmer/
  // Nachricht eines Nicht-Bots haelt den Raum.
  const botNames124 = Array.from({ length: TEST_BOT_MAX },
    (_, i) => `'testbot${i + 1}'`).join(',');
  const isBot124 = (alias) =>
    `EXISTS (SELECT 1 FROM users bu WHERE bu.id=${alias}
     AND lower(bu.username) IN (${botNames124})
     AND ${FLAG_SQL('bu.is_test_bot')})`;
  const noReal124 = (table, userCol, roomCol = 'room_id') =>
    has124(table) ? ` AND NOT EXISTS (SELECT 1 FROM ${table} m
      LEFT JOIN users mu ON mu.id=m.${userCol}
      WHERE m.${roomCol}=ROOMID AND (mu.id IS NULL
        OR NOT (lower(mu.username) IN (${botNames124})
          AND ${FLAG_SQL('mu.is_test_bot')})))` : '';
  // 124: Raeume mit echten Mitgliedern an ein echtes Mitglied
  // uebergeben, sonst loescht FK ON DELETE CASCADE sie beim
  // Bot-User-Delete samt echter Inhalte.
  const reassign124 = (roomTable, ownerCol, memberTable, userCol) => {
    if (!has124(roomTable, ownerCol) || !has124(memberTable)) return;
    stmts.push(env.DB.prepare(
      `UPDATE ${roomTable} SET ${ownerCol}=(
         SELECT MIN(m.${userCol}) FROM ${memberTable} m
         JOIN users mu ON mu.id=m.${userCol}
         WHERE m.room_id=${roomTable}.id
           AND NOT (lower(mu.username) IN (${botNames124})
             AND ${FLAG_SQL('mu.is_test_bot')}))
       WHERE ${isBot124(`${roomTable}.${ownerCol}`)}
         AND EXISTS (SELECT 1 FROM ${memberTable} m
           JOIN users mu ON mu.id=m.${userCol}
           WHERE m.room_id=${roomTable}.id
             AND NOT (lower(mu.username) IN (${botNames124})
               AND ${FLAG_SQL('mu.is_test_bot')}))`));
  };
  reassign124('chat_rooms', 'creator_id', 'chat_room_members', 'user_id');
  reassign124('game_rooms', 'host_id', 'game_room_members', 'user_id');
  reassign124('live_rooms', 'host_id', 'live_participants', 'user_id');
  if (has124('chat_rooms', 'creator_id')) {
    const qual = `SELECT id FROM chat_rooms
      WHERE ${isBot124('chat_rooms.creator_id')}`
      + noReal124('chat_room_members', 'user_id').replaceAll('ROOMID', 'chat_rooms.id')
      + noReal124('chat_room_messages', 'sender_id').replaceAll('ROOMID', 'chat_rooms.id');
    for (const t of ['chat_room_bans', 'chat_room_invites',
        'chat_room_join_requests', 'chat_room_reports',
        'chat_room_messages', 'chatroom_voice_messages',
        'chat_room_members']) {
      if (has124(t, 'room_id'))
        stmts.push(env.DB.prepare(
          `DELETE FROM ${t} WHERE room_id IN (${qual})`));
    }
    stmts.push(env.DB.prepare(
      `DELETE FROM chat_rooms WHERE id IN (${qual})`));
  }
  if (has124('game_rooms', 'host_id')) {
    const qual = `SELECT id FROM game_rooms
      WHERE ${isBot124('game_rooms.host_id')}`
      + noReal124('game_room_members', 'user_id').replaceAll('ROOMID', 'game_rooms.id');
    for (const t of ['game_room_state', 'game_room_messages',
        'game_room_members']) {
      if (has124(t, 'room_id'))
        stmts.push(env.DB.prepare(
          `DELETE FROM ${t} WHERE room_id IN (${qual})`));
    }
    stmts.push(env.DB.prepare(
      `DELETE FROM game_rooms WHERE id IN (${qual})`));
  }
  if (has124('live_rooms', 'host_id')) {
    const qual = `SELECT id FROM live_rooms
      WHERE ${isBot124('live_rooms.host_id')}`
      + noReal124('live_participants', 'user_id').replaceAll('ROOMID', 'live_rooms.id');
    for (const t of ['live_alerts', 'live_polls', 'live_room_extras',
        'live_room_settings', 'live_messages', 'live_signals',
        'live_guest_requests', 'live_participants']) {
      if (has124(t, 'room_id'))
        stmts.push(env.DB.prepare(
          `DELETE FROM ${t} WHERE room_id IN (${qual})`));
    }
    if (has124('live_battles', 'room_id'))
      stmts.push(env.DB.prepare(
        `DELETE FROM live_battles WHERE room_id IN (${qual})
         OR opponent_room_id IN (${qual})`));
    stmts.push(env.DB.prepare(
      `DELETE FROM live_rooms WHERE id IN (${qual})`));
  }
  // 122/7663: reportsDeleted aus echtem Batch-Ergebnis statt
  // Vorher-Zaehlung (Race meldete sonst zu viele).
  let reportsStmtIdx122 = -1;
  if (body.keep_reports !== true) {
    reportsStmtIdx122 = stmts.length;
    stmts.push(env.DB.prepare(
      `DELETE FROM support_bug_reports WHERE user_id IN (${inList})`).bind(...ids));
  }
  stmts.push(env.DB.prepare(
    `DELETE FROM users WHERE id IN (${inList}) AND ${FLAG_SQL('is_test_bot')}`).bind(...ids));
  let results;
  if (typeof env.DB.batch === 'function') results = await env.DB.batch(stmts);
  else { results = []; for (const st of stmts) results.push(await st.run()); }
  const deleted = Number(results[results.length - 1]?.meta?.changes) || 0;
  const reportsDeleted = reportsStmtIdx122 >= 0
    ? Number(results[reportsStmtIdx122]?.meta?.changes) || 0 : 0;
  // 111/6561: Race ehrlich - nur wirklich geloeschte Bots listen.
  let deletedBots = bots;
  if (deleted !== bots.length) {
    const remaining = await all(env,
      `SELECT id FROM users WHERE id IN (${inList})`, ...ids)
      .then((rows) => rows.map((x) => x.id)).catch(() => null);
    deletedBots = remaining === null ? [] // 122/7663 nie Fake-Liste
      : bots.filter((b) => !remaining.includes(b.id));
  }
  try { await audit(env, actor, 'test_bots_delete', null, { count: deleted }); } catch { /* egal */ }
  return json(200, { ok: true, deleted,
    bug_reports_deleted: body.keep_reports === true ? 0 : reportsDeleted,
    test_bots: deletedBots.map((b) => ({ id: b.id, username: b.username, email: b.email, is_test_bot: true })),
    message: `${deleted} Test-Bots gelöscht. Echte Konten wurden nicht angefasst.` });
}

// ---------- 133 Zusatz: 50 🤖 TEST-Dating-Profile ----------
// Nur Haupt-Admin (Admin-Gate: sonst 404, auch normaler Nutzer/
// Moderator/Test-Bot). Eigene Tabellen, nie im echten Dating/
// Swipe/Match/Chat normaler Nutzer, keine echten Personen/
// Fotos: Initialen-Avatar. Match/Antwort/Call-Accept simuliert
// und als TEST markiert. Seed/Loeschen nur Haupt-Admin.
const datingTestByDb133 = new WeakMap();
async function ensureDatingTest133(env, force140 = false) {
  if (!env?.DB) throw new Error('db_unavailable');
  const st = datingTestByDb133.get(env.DB);
  if (st?.promise) {
    if (!force140) return st.promise;
    await st.promise.catch(() => {}); // 140/9464 Drop-nach-Ready
    return ensureDatingTest133(env, true);
  }
  if (st?.ready && !force140) return;
  if (force140) datingTestByDb133.delete(env.DB);
  const promise = (async () => {
    const probe = await schemaProbe105(env, ['dating_test_profiles',
      'dating_test_swipes', 'dating_test_matches',
      'dating_test_messages', 'dating_test_call_signals',
      'idx_dating_test_slot133', 'idx_dating_test_match133',
      'idx_dating_test_msg133', 'idx_dating_test_signal133']);
    const ddl = [];
    if (!probe.tables.has('dating_test_profiles')) ddl.push({ sql:
      `CREATE TABLE IF NOT EXISTS dating_test_profiles(
       id INTEGER PRIMARY KEY AUTOINCREMENT,
       slot INTEGER NOT NULL UNIQUE CHECK(slot BETWEEN 1 AND 50),
       display_name TEXT NOT NULL,initials TEXT NOT NULL,
       avatar_hue INTEGER NOT NULL DEFAULT 320 CHECK(avatar_hue BETWEEN 0 AND 359),
       age INTEGER NOT NULL CHECK(age BETWEEN 18 AND 120),
       gender TEXT NOT NULL CHECK(gender IN ('weiblich','männlich','divers')),
       city TEXT NOT NULL DEFAULT 'Test-Stadt',
       distance_km INTEGER NOT NULL DEFAULT 5 CHECK(distance_km BETWEEN 0 AND 100),
       bio TEXT NOT NULL,interests TEXT NOT NULL,
       created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP,updated_at TEXT)` });
    if (!probe.tables.has('dating_test_swipes')) ddl.push({ sql:
      `CREATE TABLE IF NOT EXISTS dating_test_swipes(
       admin_id INTEGER NOT NULL,profile_id INTEGER NOT NULL,
       liked INTEGER NOT NULL CHECK(liked IN (0,1)),
       super_like INTEGER NOT NULL DEFAULT 0 CHECK(super_like IN (0,1)),
       created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP,updated_at TEXT,
       PRIMARY KEY(admin_id,profile_id),CHECK(super_like=0 OR liked=1))` });
    if (!probe.tables.has('dating_test_matches')) ddl.push({ sql:
      `CREATE TABLE IF NOT EXISTS dating_test_matches(
       id INTEGER PRIMARY KEY AUTOINCREMENT,admin_id INTEGER NOT NULL,
       profile_id INTEGER NOT NULL,
       created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP,unmatched_at TEXT,
       UNIQUE(admin_id,profile_id))` });
    if (!probe.tables.has('dating_test_messages')) ddl.push({ sql:
      `CREATE TABLE IF NOT EXISTS dating_test_messages(
       id INTEGER PRIMARY KEY AUTOINCREMENT,match_id INTEGER NOT NULL,
       sender TEXT NOT NULL CHECK(sender IN ('admin','test')),
       kind TEXT NOT NULL DEFAULT 'text' CHECK(kind IN ('text','voice')),
       body TEXT NOT NULL DEFAULT '',mime TEXT,data_base64 TEXT,
       duration_ms INTEGER,created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP,
       read_at TEXT)` });
    if (!probe.tables.has('dating_test_call_signals')) ddl.push({ sql:
      `CREATE TABLE IF NOT EXISTS dating_test_call_signals(
       id INTEGER PRIMARY KEY AUTOINCREMENT,match_id INTEGER NOT NULL,
       sender TEXT NOT NULL CHECK(sender IN ('admin','test')),
       kind TEXT NOT NULL CHECK(kind IN
         ('ring','offer','answer','ice','accept','decline','hangup','ended')),
       call_id TEXT NOT NULL,payload TEXT,
       media TEXT NOT NULL DEFAULT 'audio' CHECK(media IN ('audio','video')),
       created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP)` });
    // 135/8930: Alt-Tabellen ohne Spalten heilen (134/8812
    // stand in ensureAuthTables, dessen Probe die Tabellen
    // nie enthielt = toter Code, Alt-DB gab 503 statt Heilung).
    ddl.push(...alterMissing105(probe, 'dating_test_profiles',
      [['slot', 'INTEGER'], ['display_name', "TEXT NOT NULL DEFAULT '🤖 TEST'"],
       ['initials', "TEXT NOT NULL DEFAULT 'T'"], ['avatar_hue', 'INTEGER NOT NULL DEFAULT 320'],
       ['age', 'INTEGER NOT NULL DEFAULT 30'], ['gender', "TEXT NOT NULL DEFAULT 'divers'"],
       ['city', "TEXT NOT NULL DEFAULT 'Test-Stadt'"],
       ['distance_km', 'INTEGER NOT NULL DEFAULT 5'],
       ['bio', "TEXT NOT NULL DEFAULT '🤖 TEST'"],
       ['interests', "TEXT NOT NULL DEFAULT 'TEST'"], ['updated_at', 'TEXT']]),
      ...alterMissing105(probe, 'dating_test_swipes',
      [['admin_id', 'INTEGER'], ['profile_id', 'INTEGER'],
       ['liked', 'INTEGER NOT NULL DEFAULT 0'],
       ['super_like', 'INTEGER NOT NULL DEFAULT 0'], ['updated_at', 'TEXT']]),
      ...alterMissing105(probe, 'dating_test_matches',
      [['admin_id', 'INTEGER'], ['profile_id', 'INTEGER'], ['unmatched_at', 'TEXT']]),
      ...alterMissing105(probe, 'dating_test_messages',
      [['match_id', 'INTEGER'], ['sender', "TEXT NOT NULL DEFAULT 'test'"],
       ['kind', "TEXT NOT NULL DEFAULT 'text'"], ['body', "TEXT NOT NULL DEFAULT ''"],
       ['mime', 'TEXT'], ['data_base64', 'TEXT'], ['duration_ms', 'INTEGER'],
       ['read_at', 'TEXT']]),
      ...alterMissing105(probe, 'dating_test_call_signals',
      [['match_id', 'INTEGER'], ['sender', "TEXT NOT NULL DEFAULT 'test'"],
       ['kind', "TEXT NOT NULL DEFAULT 'ended'"], ['call_id', "TEXT NOT NULL DEFAULT ''"],
       ['payload', 'TEXT'], ['media', "TEXT NOT NULL DEFAULT 'audio'"]]));
    for (const [t, idx, sql] of [
      ['dating_test_matches', 'idx_dating_test_match133',
       'CREATE INDEX IF NOT EXISTS idx_dating_test_match133 ON dating_test_matches(admin_id,unmatched_at,id DESC)'],
      ['dating_test_messages', 'idx_dating_test_msg133',
       'CREATE INDEX IF NOT EXISTS idx_dating_test_msg133 ON dating_test_messages(match_id,id)'],
      ['dating_test_call_signals', 'idx_dating_test_signal133',
       'CREATE INDEX IF NOT EXISTS idx_dating_test_signal133 ON dating_test_call_signals(match_id,id)']])
      if (probe.tables.has(t) && !probe.indexes.has(idx))
        ddl.push({ optional: true, sql });
    if (probe.tables.has('dating_test_profiles')
        && !probe.indexes.has('idx_dating_test_slot133'))
      ddl.push({ optional: true, sql: `DELETE FROM dating_test_profiles
          WHERE EXISTS(SELECT 1 FROM dating_test_profiles o
            WHERE o.slot=dating_test_profiles.slot
              AND o.rowid<dating_test_profiles.rowid)` },
        { optional: true, sql: 'CREATE UNIQUE INDEX IF NOT EXISTS idx_dating_test_slot133 ON dating_test_profiles(slot)' });
    await runDdl105(env, ddl);
  })().then(() => datingTestByDb133.set(env.DB, { ready: true }))
    .catch((e) => { datingTestByDb133.delete(env.DB); throw e; });
  datingTestByDb133.set(env.DB, { promise });
  return promise;
}
const datingTestSpec133 = (slot) => {
  const genders = ['weiblich', 'männlich', 'divers'];
  const interests = ['Musik, Gaming', 'Sport, Reisen', 'Filme, Kochen',
    'Natur, Fotografie', 'Bücher, Musik'];
  return { slot, display_name: `🤖 TEST Profil ${String(slot).padStart(2, '0')}`,
    initials: `T${slot}`, avatar_hue: (slot * 47) % 360,
    age: 21 + ((slot * 7) % 38), gender: genders[slot % 3],
    city: 'Test-Stadt', distance_km: 1 + ((slot * 3) % 50),
    bio: '🤖 TEST: keine echte Person. Nur Beta-Test.',
    interests: interests[slot % interests.length] };
};
const datingTestAvatar133 = (r) => {
  // 134/8813: nur sanitisierte Initialen/Farbe ins SVG.
  const hue = ((Math.floor(Number(r.avatar_hue)) || 0) % 360 + 360) % 360;
  const ini = 'T' + (Number(r.slot) || ''); // 135/8922 kanonisch
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="400" height="400">`
    + `<rect width="400" height="400" fill="hsl(${hue},70%,45%)"/>`
    + `<text x="200" y="195" font-family="sans-serif" font-size="110" font-weight="700" fill="#fff" text-anchor="middle">${ini}</text>`
    + `<text x="200" y="275" font-family="sans-serif" font-size="52" font-weight="700" fill="#fff" text-anchor="middle">🤖 TEST</text></svg>`;
  return `data:image/svg+xml;charset=utf-8,${encodeURIComponent(svg)}`;
};
const datingTestView133 = (r) => ({ id: r.id, slot: r.slot,
  // 135/8922: Name/Initialen kanonisch aus Slot - DB-Text
  // (auch '🤖 TEST <echter Name>') wird nie gezeigt.
  display_name: `🤖 TEST Profil ${String(r.slot || '').padStart(2, '0')}`,
  is_test_profile: true, is_test_bot: true,
  initials: 'T' + (Number(r.slot) || ''),
  avatar_url: datingTestAvatar133(r), photos: [],
  age: Math.min(120, Math.max(18, Math.floor(Number(r.age)) || 30)),
  gender: ['weiblich', 'männlich', 'divers'].includes(r.gender) ? r.gender : 'divers',
  city: 'Test-Stadt',
  /*144/9815 Distanz nur grobe Stufe, nie exakte km. */
  distance_label: (() => { const km = Math.min(100, Math.max(0,
    Math.floor(Number(r.distance_km)) || 0));
    return km < 7 ? 'Weniger als ca. 10 km' : km < 17 ? 'ca. 10 km'
      : km < 37 ? 'ca. 25 km' : km < 75 ? 'ca. 50 km' : 'über 50 km'; })(),
  bio: '🤖 TEST: keine echte Person. Nur Beta-Test.',
  interests: ['Musik, Gaming', 'Sport, Reisen', 'Filme, Kochen',
    'Natur, Fotografie', 'Bücher, Musik'].includes(r.interests)
    ? r.interests : 'TEST', // 135/8922 kein freier DB-Text
  swipe: r.liked == null ? null
    : { liked: strictFlag(r.liked), super_like: strictFlag(r.super_like) }, /*147 Alt-Flag strikt*/
  match_id: r.match_id || null, matched: !!r.match_id });
async function datingTestProfile133(env, body) {
  const bySlot = Number.isSafeInteger(body.slot);
  const byId = Number.isSafeInteger(body.profile_id);
  if (!bySlot && !byId) return null;
  if (bySlot && (body.slot < 1 || body.slot > 50)) return null;
  if (byId && body.profile_id <= 0) return null;
  // 139/9363: slot+profile_id zusammen (Frontend sendet beides)
  // war pauschal 404, auch wenn beide dasselbe Profil meinen.
  // Konsistent = ok, Widerspruch = ehrlich nicht gefunden.
  const row = await first(env, `SELECT * FROM dating_test_profiles
    WHERE ${bySlot ? 'slot' : 'id'}=?1 AND slot BETWEEN 1 AND 50`,
    bySlot ? body.slot : body.profile_id);
  if (row && bySlot && byId && row.id !== body.profile_id) return null;
  return row;
}
async function datingTestMatch133(env, actor, matchId) {
  if (!Number.isSafeInteger(matchId) || matchId <= 0) return null;
  return first(env, `SELECT m.*,p.display_name,p.slot,p.initials,p.avatar_hue,
      p.age,p.gender,p.city,p.distance_km,p.bio,p.interests
    FROM dating_test_matches m JOIN dating_test_profiles p ON p.id=m.profile_id
    WHERE m.id=?1 AND m.admin_id=?2 AND m.unmatched_at IS NULL AND p.slot BETWEEN 1 AND 50`,
    matchId, actor.id);
}
// 135/8928 Zusatz Hats 'Dating wird geladen haengt': kein
// Ensure-Probe vor jedem Lesen (gesund = Handler-Query allein,
// Heilung nur wenn Tabelle/Spalte echt fehlt, dann 1 Retry),
// hartes 10s-Limit statt endlos Laden: ehrlich 503+Retry.
// Seed/Swipe/Undo/Delete idempotent, Retry sicher.
async function datingTest133(env, actor, method, path, body, url) {
  if (!mainAdminModeOk117(actor)) return fail(404, 'not_found', 'Nicht gefunden.');
  const work135 = (async () => {
    try { return await datingTestInner133(env, actor, method, path, body, url); }
    catch (e) {
      if (!/no such (table|column).*dating_test_|dating_test_.*has no column/i
          .test(String(e && e.message || ''))) throw e;
      await ensureDatingTest133(env, true); // 140/9464 Ready-Cache heilte nie
      return datingTestInner133(env, actor, method, path, body, url);
    }
  })();
  let timer135 = null;
  try {
    return await Promise.race([work135, new Promise((_, reject) => {
      timer135 = setTimeout(() => reject(new Error('dating_test_timeout135')), 10000);
    })]);
  } catch (e) {
    console.error('dating-test', e && e.message);
    return fail(503, 'dating_test_unavailable',
      '🤖 TEST-Dating lädt gerade nicht. Bitte erneut versuchen.',
      { reason: 'database_unavailable', retryable: true, retry_after_seconds: 5 });
  } finally { if (timer135) clearTimeout(timer135); }
}
async function datingTestInner133(env, actor, method, path, body, url) {
  const short133 = (status, code, error) => fail(status, code, error);
  // 140/9465: Query ehrlich - unbekannt/doppelt war still
  // ignoriert (?count=1 seedete 50, gender doppelt = Fake-
  // Filter, Cursor doppelt = erster). Unbekannte Pfade
  // bleiben 404 wie bisher.
  const dtMatch140 = /^\/api\/admin\/dating-test\/matches\/\d+\/(chat|voice|call\/signal|call\/signals)$/.exec(path);
  const dtAllowed140 = dtMatch140
    ? (method === 'GET' && dtMatch140[1] === 'chat' ? ['after_id', 'voice_id'] /*144*/
      : method === 'GET' && dtMatch140[1] === 'call/signals' ? ['after_id'] : [])
    : path === '/api/admin/dating-test/profiles' && method === 'GET'
      ? ['gender', 'age_min', 'age_max', 'max_distance_km', 'only_unswiped']
    : ['/api/admin/dating-test', '/api/admin/dating-test/seed',
       '/api/admin/dating-test/delete', '/api/admin/dating-test/swipe',
       '/api/admin/dating-test/undo', '/api/admin/dating-test/matches',
       '/api/admin/dating-test/report-error'].includes(path) ? [] : null;
  if (dtAllowed140 && queryBad140(url, dtAllowed140))
    return short133(400, 'field_unsupported', 'Diese Angabe gibt es hier nicht. Es wurde nichts geändert.');
  // 134/8814: Status/Probe nur Haupt-Admin (Gate oben, sonst 404).
  if (path === '/api/admin/dating-test' && method === 'GET') {
    const n = await first(env, `SELECT
      (SELECT COUNT(*) FROM dating_test_profiles WHERE slot BETWEEN 1 AND 50) AS n,
      (SELECT COUNT(*) FROM dating_test_matches m
        JOIN dating_test_profiles p ON p.id=m.profile_id
        WHERE m.admin_id=?1 AND m.unmatched_at IS NULL
          AND p.slot BETWEEN 1 AND 50) AS m`, actor.id); // 135/8923 1 Query
    return json(200, { ok: true, can_see_dating_test_profiles: true,
      seeded: Number(n?.n) || 0, expected: 50,
      matches: Number(n?.m) || 0, message: '🤖 TEST nur Haupt-Admin.' });
  }
  if (path === '/api/admin/dating-test/seed' && method === 'POST') {
    if (hasForeignField(body, ['count', 'reset_swipes'])
        || (body.reset_swipes !== undefined && typeof body.reset_swipes !== 'boolean'))
      return short133(400, 'field_unsupported', 'Nur count/reset_swipes.');
    const count = body.count === undefined ? 50 : body.count;
    if (!Number.isSafeInteger(count) || count < 1 || count > 50)
      return short133(400, 'invalid_count', '1 bis 50.');
    const specs = Array.from({ length: count }, (_, i) => datingTestSpec133(i + 1));
    const stmts = specs.map((b) => env.DB.prepare(
      `INSERT INTO dating_test_profiles(slot,display_name,initials,avatar_hue,age,gender,city,distance_km,bio,interests,updated_at)
       VALUES(?1,?2,?3,?4,?5,?6,?7,?8,?9,?10,?11)
       ON CONFLICT(slot) DO UPDATE SET display_name=excluded.display_name,
         initials=excluded.initials,avatar_hue=excluded.avatar_hue,age=excluded.age,
         gender=excluded.gender,city=excluded.city,distance_km=excluded.distance_km,
         bio=excluded.bio,interests=excluded.interests,updated_at=excluded.updated_at`)
      .bind(b.slot, b.display_name, b.initials, b.avatar_hue, b.age, b.gender,
        b.city, b.distance_km, b.bio, b.interests, nowIso()));
    // 153/11944: Dedupe+Upsert+Aufraeumen EIN Batch
    // (vorher 2 Batches: Fehler dazwischen liess >count
    // Geist-Profile stehen, Antwort war trotzdem Fehler/
    // Retry-noetig statt exakt count). Dubletten-Slots
    // (ohne Unique-Index) vorher echt weg.
    const dedupe153 = env.DB.prepare(`DELETE FROM dating_test_profiles
      WHERE EXISTS(SELECT 1 FROM dating_test_profiles o
        WHERE o.slot=dating_test_profiles.slot
          AND o.rowid<dating_test_profiles.rowid)`);
    // 134/8847: Seed ist exakt count - Alt-Profile ueber
    // count (samt Swipe/Match/Chat) bleiben sonst als
    // Geist-Profile in der Liste stehen.
    // 135/8923: Aufraeumen als 1 Batch statt 5-9 Roundtrips.
    const clean135 = [
      [`DELETE FROM dating_test_call_signals WHERE match_id IN
        (SELECT m.id FROM dating_test_matches m
          JOIN dating_test_profiles p ON p.id=m.profile_id
          WHERE p.slot IS NULL OR p.slot<1 OR p.slot>?1)` /*153/11944*/, count],
      [`DELETE FROM dating_test_messages WHERE match_id IN
        (SELECT m.id FROM dating_test_matches m
          JOIN dating_test_profiles p ON p.id=m.profile_id
          WHERE p.slot IS NULL OR p.slot<1 OR p.slot>?1)` /*153/11944*/, count],
      [`DELETE FROM dating_test_matches WHERE profile_id IN
        (SELECT id FROM dating_test_profiles WHERE slot IS NULL OR slot<1 OR slot>?1)` /*153/11944*/, count],
      [`DELETE FROM dating_test_swipes WHERE profile_id IN
        (SELECT id FROM dating_test_profiles WHERE slot IS NULL OR slot<1 OR slot>?1)` /*153/11944*/, count],
      ['DELETE FROM dating_test_profiles WHERE slot IS NULL OR slot<1 OR slot>?1', count]]; /*153/11944*/
    if (body.reset_swipes) clean135.push(
      [`DELETE FROM dating_test_call_signals WHERE match_id IN
        (SELECT id FROM dating_test_matches WHERE admin_id=?1)`, actor.id],
      [`DELETE FROM dating_test_messages WHERE match_id IN
        (SELECT id FROM dating_test_matches WHERE admin_id=?1)`, actor.id],
      ['DELETE FROM dating_test_matches WHERE admin_id=?1', actor.id],
      ['DELETE FROM dating_test_swipes WHERE admin_id=?1', actor.id]);
    const cleanStmts135 = clean135.map(([sql, v]) => env.DB.prepare(sql).bind(v));
    const seedBatch153 = [dedupe153, ...stmts, ...cleanStmts135];
    if (typeof env.DB.batch === 'function') await env.DB.batch(seedBatch153);
    else for (const st of seedBatch153) await st.run();
    // Genau 1 Support-Meldung zum Test (kurz, dedupe).
    let supportId = null;
    try {
      await ensureSupportTables(env);
      const title = '🤖 TEST Dating: Support prüfen';
      const old = await first(env, `SELECT id FROM support_bug_reports
        WHERE user_id=?1 AND title=?2 ORDER BY id ASC LIMIT 1`, actor.id, title);
      if (old) { supportId = old.id;
        // 134/8850: genau 1 Seed-Meldung, Alt-Dubletten weg.
        await run(env, `DELETE FROM support_bug_reports
          WHERE user_id=?1 AND title=?2 AND id<>?3`,
          actor.id, title, old.id);
        await run(env, `UPDATE support_bug_reports SET category='chat',
          description=?3, /*147 echte Anzahl statt fix 50*/
          app_version=?1,platform='bot' WHERE id=?2`, APP_VERSION_113, old.id,
          `${count} 🤖 TEST-Dating-Profile nur Haupt-Admin. Fehler hier melden.`);
      } else {
        const r = await run(env, `INSERT INTO support_bug_reports
          (user_id,category,title,description,app_version,platform,status,created_at)
          VALUES(?1,'chat',?2,?5,?3,'bot','open',?4)`,
          actor.id, title, APP_VERSION_113, nowIso(),
          `${count} 🤖 TEST-Dating-Profile nur Haupt-Admin. Fehler hier melden.`);
        supportId = r.meta?.last_row_id || null;
      }
    } catch { /* Seed steht, Support-ID ehrlich null */ }
    /*153/11944: Erfolg nur exakt count verschiedene Slots
      1..count und keine Geister ausserhalb - sonst ehrlich
      503 statt 'bereit' mit falscher Zahl. Support-Stand
      ehrlich als Feld (null = keine Meldung angelegt).*/
    const n = await first(env, `SELECT
      COUNT(DISTINCT CASE WHEN slot BETWEEN 1 AND ?1 THEN slot END) AS n,
      COUNT(*) AS rows_total,
      SUM(CASE WHEN slot IS NULL OR slot<1 OR slot>?1 THEN 1 ELSE 0 END) AS ghosts
      FROM dating_test_profiles`, count);
    const seeded153 = Number(n?.n) || 0;
    if (seeded153 !== count || Number(n?.rows_total) !== count
        || Number(n?.ghosts) !== 0)
      return fail(503, 'dating_test_seed_incomplete',
        `Nur ${seeded153} von ${count} 🤖 TEST-Profilen konnten bestätigt werden. Bitte erneut seeden.`,
        { reason: 'database_unavailable', retryable: true,
          retry_after_seconds: 5, seeded: seeded153, count });
    return json(200, { ok: true, can_see_dating_test_profiles: true,
      seeded: seeded153, count,
      support_report_id: supportId,
      support_report_created: supportId != null,
      message: supportId != null ? '🤖 TEST bereit.'
        : '🤖 TEST bereit. Support-Meldung konnte nicht angelegt werden.' });
  }
  if (path === '/api/admin/dating-test/delete' && method === 'POST') {
    if (hasForeignField(body, ['keep_reports'])
        || (body.keep_reports !== undefined && typeof body.keep_reports !== 'boolean'))
      return short133(400, 'field_unsupported', 'Nur keep_reports.');
    /*153/11945: deleted = echte Batch-Meta der Profil-
      Tabelle (alle Slots inkl. Geister, nicht Vorher-
      Zaehlung 1..50: Race/Dubletten meldeten sonst zu
      viel/wenig), danach Rest=0 verifizieren. Support-
      Loeschung ehrlich melden statt still 'geloescht'. */
    const del135 = ['dating_test_call_signals', 'dating_test_messages',
      'dating_test_matches', 'dating_test_swipes', 'dating_test_profiles']
      .map((t) => env.DB.prepare(`DELETE FROM ${t}`));
    let delResults153;
    if (typeof env.DB.batch === 'function')
      delResults153 = await env.DB.batch(del135);
    else { delResults153 = [];
      for (const st of del135) delResults153.push(await st.run()); }
    const deleted153 = Number(
      delResults153[delResults153.length - 1]?.meta?.changes) || 0;
    const rest153 = await first(env,
      'SELECT COUNT(*) AS n FROM dating_test_profiles')
      .catch(() => null);
    if (!rest153 || Number(rest153.n) !== 0)
      return fail(503, 'dating_test_delete_incomplete',
        '🤖 TEST konnte nicht vollständig gelöscht werden. Bitte erneut löschen.',
        { reason: 'database_unavailable', retryable: true,
          retry_after_seconds: 5, deleted: deleted153 });
    let supportDeleted153 = null; // null = behalten (keep_reports)
    if (!body.keep_reports) {
      try { await ensureSupportTables(env);
        const sr153 = await run(env,
          `DELETE FROM support_bug_reports WHERE user_id=?1
           AND title='🤖 TEST Dating: Support prüfen'`, actor.id);
        supportDeleted153 = Number(sr153.meta?.changes) || 0;
      } catch { supportDeleted153 = -1; /* ehrlich unten */ }
    }
    return json(200, { ok: true, deleted: deleted153,
      support_reports_deleted: supportDeleted153,
      message: supportDeleted153 === -1
        ? '🤖 TEST gelöscht. Support-Meldung konnte nicht gelöscht werden.'
        : '🤖 TEST gelöscht.' });
  }
  if (path === '/api/admin/dating-test/profiles' && method === 'GET') {
    if ([...url.searchParams.keys()].some((k) => !['gender', 'age_min',
        'age_max', 'max_distance_km', 'only_unswiped'].includes(k)))
      return short133(400, 'field_unsupported', 'Filter ungültig.');
    const genderRaw134 = url.searchParams.get('gender') || '';
    const gender = { female: 'weiblich', male: 'männlich',
      diverse: 'divers' }[genderRaw134] || genderRaw134; // 134/8843
    const ageMin = url.searchParams.get('age_min') ? Number(url.searchParams.get('age_min')) : 18;
    const ageMax = url.searchParams.get('age_max') ? Number(url.searchParams.get('age_max')) : 120;
    const maxKmRaw134 = url.searchParams.get('max_distance_km')
      ? Number(url.searchParams.get('max_distance_km')) : 100;
    const maxKm = maxKmRaw134 === 0 ? 100 : maxKmRaw134; // 0=ueberall
    if ((gender && !['weiblich', 'männlich', 'divers', 'all'].includes(gender))
        || !Number.isSafeInteger(ageMin) || !Number.isSafeInteger(ageMax)
        || ageMin < 18 || ageMax > 120 || ageMax < ageMin
        || !Number.isSafeInteger(maxKmRaw134) || maxKmRaw134 < 0
        || maxKmRaw134 > 100
        || (url.searchParams.get('only_unswiped')
          && !['0', '1'].includes(url.searchParams.get('only_unswiped'))))
      return short133(400, 'invalid_filter', 'Filter ungültig.');
    const rows = await all(env, `SELECT p.*,s.liked,s.super_like,m.id AS match_id
      FROM dating_test_profiles p
      LEFT JOIN dating_test_swipes s ON s.profile_id=p.id AND s.admin_id=?1
      LEFT JOIN dating_test_matches m ON m.profile_id=p.id
        AND m.admin_id=?1 AND m.unmatched_at IS NULL
      WHERE p.slot BETWEEN 1 AND 50 AND MIN(120,MAX(18,CAST(p.age AS INTEGER))) BETWEEN ?2 AND ?3 AND MIN(100,MAX(0,CAST(p.distance_km AS INTEGER)))<=?4 /*145/9930 wie View clampen*/
        AND (?5='' OR ?5='all' OR p.gender=?5)
        AND (?6=0 OR s.profile_id IS NULL)
      ORDER BY p.slot ASC LIMIT 50`, actor.id, ageMin, ageMax, maxKm,
      gender, url.searchParams.get('only_unswiped') === '1' ? 1 : 0);
    return json(200, { ok: true, can_see_dating_test_profiles: true,
      count: rows.length, profiles: rows.map(datingTestView133) });
  }
  if (path === '/api/admin/dating-test/swipe' && method === 'POST') {
    if (hasForeignField(body, ['profile_id', 'slot', 'direction', 'liked', 'super_like']))
      return short133(400, 'field_unsupported', 'Angabe ungültig.');
    const dir = { left: [false, false], right: [true, false],
      up: [true, true] }[body.direction];
    if (body.direction !== undefined && !dir)
      return short133(400, 'invalid_direction', 'left/right/up.');
    if ((body.liked !== undefined && typeof body.liked !== 'boolean')
        || (body.super_like !== undefined && typeof body.super_like !== 'boolean'))
      return short133(400, 'invalid_swipe', 'Swipe ungültig.');
    // 134/8816: Widerspruch Richtung vs. liked/super_like = 400.
    if (dir && ((body.liked !== undefined && body.liked !== dir[0])
        || (body.super_like !== undefined && body.super_like !== dir[1])))
      return short133(400, 'invalid_swipe', 'Swipe widersprüchlich.');
    const liked = dir ? dir[0] : body.liked;
    const superLike = dir ? dir[1] : !!body.super_like;
    if (typeof liked !== 'boolean' || (superLike && !liked))
      return short133(400, 'invalid_swipe', 'Swipe ungültig.');
    const profile = await datingTestProfile133(env, body);
    if (!profile) return short133(404, 'not_found', '🤖 TEST nicht gefunden. Erst seeden.');
    // 134/8841: wie echt - Entscheidung steht (auch Super-
    // Upgrade), Aenderung nur nach Undo. Gleiche Entscheidung
    // bleibt idempotent ok (Retry kein Doppel-Match).
    const prevSwipe134 = await first(env,
      `SELECT liked,super_like FROM dating_test_swipes
        WHERE admin_id=?1 AND profile_id=?2`, actor.id, profile.id);
    if (prevSwipe134 && (strictFlag(prevSwipe134.liked) !== liked
        || strictFlag(prevSwipe134.super_like) !== superLike)) /*147*/
      return short133(409, 'decision_already_made',
        'Entscheidung steht schon. Erst rückgängig machen.');
    await run(env, `INSERT INTO dating_test_swipes(admin_id,profile_id,liked,super_like,updated_at)
      VALUES(?1,?2,?3,?4,?5) ON CONFLICT(admin_id,profile_id)
      DO UPDATE SET liked=excluded.liked,super_like=excluded.super_like,
        updated_at=excluded.updated_at`,
      actor.id, profile.id, liked ? 1 : 0, superLike ? 1 : 0, nowIso());
    // Simuliert: Like matcht ausser Slot%3==0 (No-Match testbar).
    const matched = liked && profile.slot % 3 !== 0;
    let matchId = null;
    if (matched) {
      await run(env, `INSERT INTO dating_test_matches(admin_id,profile_id)
        VALUES(?1,?2) ON CONFLICT(admin_id,profile_id)
        DO UPDATE SET unmatched_at=NULL`, actor.id, profile.id);
      matchId = (await first(env, `SELECT id FROM dating_test_matches
        WHERE admin_id=?1 AND profile_id=?2`, actor.id, profile.id))?.id || null;
    } else await run(env, `UPDATE dating_test_matches SET unmatched_at=?3
      WHERE admin_id=?1 AND profile_id=?2 AND unmatched_at IS NULL`,
      actor.id, profile.id, nowIso());
    return json(200, { ok: true, profile_id: profile.id, slot: profile.slot,
      liked, super_like: superLike, matched, match_id: matchId,
      message: matched ? '🤖 TEST Match.' : 'Gespeichert.' });
  }
  if (path === '/api/admin/dating-test/undo' && method === 'POST') {
    if (hasForeignField(body, ['profile_id', 'slot']))
      return short133(400, 'field_unsupported', 'Angabe ungültig.');
    let profile = null;
    if (body.profile_id !== undefined || body.slot !== undefined) {
      profile = await datingTestProfile133(env, body);
      if (!profile) return short133(404, 'not_found', '🤖 TEST nicht gefunden.');
    } else {
      const last = await first(env, `SELECT p.* FROM dating_test_swipes s
        JOIN dating_test_profiles p ON p.id=s.profile_id
        WHERE s.admin_id=?1 ORDER BY COALESCE(s.updated_at,s.created_at) DESC,
          s.rowid DESC LIMIT 1`, actor.id);
      profile = last || null;
    }
    if (!profile) return short133(404, 'nothing_to_undo', 'Nichts rückgängig.');
    // 134/8842: wie echt - nur letzte Entscheidung, und
    // nicht mehr nach Chat/Voice/Anruf im Match.
    const lastSwipe134 = await first(env,
      `SELECT profile_id FROM dating_test_swipes WHERE admin_id=?1
        ORDER BY COALESCE(updated_at,created_at) DESC,rowid DESC
        LIMIT 1`, actor.id);
    if (!lastSwipe134 || lastSwipe134.profile_id !== profile.id)
      return short133(409, 'undo_not_last',
        'Zurück geht nur für deine letzte Entscheidung.');
    const started134 = await first(env,
      `SELECT (SELECT COUNT(*) FROM dating_test_messages msg
          JOIN dating_test_matches m ON m.id=msg.match_id
          WHERE m.admin_id=?1 AND m.profile_id=?2
            AND m.unmatched_at IS NULL)
        + (SELECT COUNT(*) FROM dating_test_call_signals sig
          JOIN dating_test_matches m ON m.id=sig.match_id
          WHERE m.admin_id=?1 AND m.profile_id=?2
            AND m.unmatched_at IS NULL) AS n`, actor.id, profile.id)
      .catch(() => ({ n: 1 }));
    if (Number(started134?.n || 0) > 0)
      return short133(409, 'undo_match_started',
        'Zurück geht nicht mehr: schon Nachrichten/Anruf im Match.');
    /*147 Swipe+Match in einem Batch (Fehler dazwischen
      liess sonst Match ohne Swipe stehen). */
    const delStmts147 = [
      env.DB.prepare(`DELETE FROM dating_test_swipes
        WHERE admin_id=?1 AND profile_id=?2`).bind(actor.id, profile.id),
      env.DB.prepare(`UPDATE dating_test_matches SET unmatched_at=?3
        WHERE admin_id=?1 AND profile_id=?2 AND unmatched_at IS NULL`)
        .bind(actor.id, profile.id, nowIso())];
    const delBatch147 = typeof env.DB.batch === 'function'
      ? await env.DB.batch(delStmts147)
      : [await delStmts147[0].run(), await delStmts147[1].run()];
    if (!delBatch147[0]?.meta?.changes) return short133(404, 'nothing_to_undo', 'Nichts rückgängig.');
    return json(200, { ok: true, undone: true, profile_id: profile.id,
      slot: profile.slot, message: 'Rückgängig.' });
  }
  if (path === '/api/admin/dating-test/matches' && method === 'GET') {
    const rows = await all(env, `SELECT p.*,m.id AS match_id,1 AS liked,
        COALESCE(s.super_like,0) AS super_like
      FROM dating_test_matches m JOIN dating_test_profiles p ON p.id=m.profile_id
      LEFT JOIN dating_test_swipes s ON s.profile_id=p.id AND s.admin_id=?1
      WHERE m.admin_id=?1 AND m.unmatched_at IS NULL
        AND p.slot BETWEEN 1 AND 50 ORDER BY m.id DESC LIMIT 50`,
      actor.id);
    return json(200, { ok: true, can_see_dating_test_profiles: true,
      count: rows.length,
      matches: rows.map((r) => ({ match_id: r.match_id,
        profile: datingTestView133(r) })) });
  }
  if (path === '/api/admin/dating-test/report-error' && method === 'POST') {
    if (hasForeignField(body, ['title', 'description', 'profile_id', 'slot'])
        || typeof body.description !== 'string'
        || (body.title !== undefined && typeof body.title !== 'string'))
      return short133(400, 'invalid_report', 'Beschreibung fehlt.');
    const desc = cleanSupportDesc(body.description, 100000);
    if ([...desc].length < 5 || [...desc].length > 2000)
      return short133(400, 'invalid_report', 'Beschreibung 5-2000 Zeichen.');
    let slot = null;
    if (body.profile_id !== undefined || body.slot !== undefined) {
      const p = await datingTestProfile133(env, body);
      if (!p) return short133(404, 'not_found', '🤖 TEST nicht gefunden.');
      slot = p.slot;
    }
    await ensureSupportTables(env);
    const title = cleanSupportText(
      `🤖 TEST Dating${slot ? ` ${slot}` : ''}: ${body.title || 'Fehler'}`, 120);
    const r = await run(env, `INSERT INTO support_bug_reports
      (user_id,category,title,description,app_version,platform,status,created_at)
      VALUES(?1,'chat',?2,?3,?4,'bot','open',?5)`,
      actor.id, title, desc, APP_VERSION_113, nowIso());
    return json(201, { ok: true, bug_report_id: r.meta?.last_row_id || null,
      message: 'Support gemeldet.' });
  }
  const m133 = /^\/api\/admin\/dating-test\/matches\/(\d+)\/(chat|voice|call\/signal|call\/signals)$/
    .exec(path);
  if (m133) {
    const match = await datingTestMatch133(env, actor, Number(m133[1]));
    if (!match) return short133(404, 'match_not_found', '🤖 TEST Match nicht gefunden.');
    const action = m133[2];
    if (action === 'chat' && method === 'GET') {
      /*144/9815 Einzel-Voice laden (Liste bleibt ohne
        Base64-Berg, Voice sonst unabspielbar/leer). */
      const voiceRaw144 = url.searchParams.get('voice_id');
      if (voiceRaw144 !== null) {
        if (!/^[1-9]\d{0,14}$/.test(voiceRaw144))
          return short133(400, 'invalid_voice', 'Voice ungültig.');
        const vm144 = await first(env, `SELECT id,sender,kind,mime,
            duration_ms,data_base64,created_at
          FROM dating_test_messages
          WHERE match_id=?1 AND id=?2 AND kind='voice'`,
          match.id, Number(voiceRaw144));
        if (!vm144 || !vm144.data_base64)
          return short133(404, 'voice_not_found', '🤖 TEST Voice nicht gefunden.');
        return json(200, { ok: true, match_id: match.id,
          message: vm144 });
      }
      // 134/8844: neueste 200 statt aelteste (Nachricht 201+
      // war unerreichbar), after_id fuer Polling/Folgeseite.
      const afterRaw134 = url.searchParams.get('after_id');
      const after134 = afterRaw134 === null ? null
        : (/^\d{1,15}$/.test(afterRaw134) ? Number(afterRaw134) : NaN);
      if (after134 !== null && !Number.isSafeInteger(after134))
        return short133(400, 'invalid_cursor', 'Cursor ungültig.');
      const rows = after134 !== null
        ? await all(env, `SELECT id,sender,kind,body,mime,duration_ms,created_at
            FROM dating_test_messages WHERE match_id=?1 AND id>?2
            ORDER BY id ASC LIMIT 201`, match.id, after134)
        : (await all(env, `SELECT id,sender,kind,body,mime,duration_ms,created_at
            FROM dating_test_messages WHERE match_id=?1
            ORDER BY id DESC LIMIT 201`, match.id)).reverse();
      const hasMore134 = rows.length > 200;
      const page134 = after134 !== null ? rows.slice(0, 200)
        : rows.slice(-200);
      return json(200, { ok: true, match_id: match.id,
        profile: datingTestView133({ ...match, id: match.profile_id, match_id: match.id }),
        has_more: after134 !== null && hasMore134,
        has_more_older: after134 === null && hasMore134,
        next_after_id: page134.length
          ? page134[page134.length - 1].id : after134,
        // 135/8925: kein Base64 in der Liste (200x1MB haengt),
        // Voice ehrlich als Marker mit Dauer/MIME.
        messages: page134.map((x) => x.kind === 'voice'
          ? { ...x, body: '', has_voice: true } : x) });
    }
    if (action === 'chat' && method === 'POST') {
      if (hasForeignField(body, ['body', 'text']))
        return short133(400, 'field_unsupported', 'Nur Text.');
      if (body.body !== undefined && body.text !== undefined
          && body.body !== body.text)
        return short133(400, 'invalid_message', 'Text widersprüchlich.');
      const text = typeof (body.body ?? body.text) === 'string'
        ? (body.body ?? body.text).trim() : '';
      if (!text || [...text].length > 1000)
        return short133(400, 'invalid_message', 'Text 1-1000 Zeichen.');
      const mod = await moderate(env, actor, text, 'dating');
      if (!mod.allowed) return moderationFail(mod);
      const r = await run(env, `INSERT INTO dating_test_messages(match_id,sender,kind,body)
        VALUES(?1,'admin','text',?2)`, match.id, text);
      const reply = await run(env, `INSERT INTO dating_test_messages(match_id,sender,kind,body)
        VALUES(?1,'test','text','🤖 TEST Antwort erhalten.')`, match.id);
      return json(201, { ok: true, match_id: match.id,
        message: { id: r.meta?.last_row_id, sender: 'admin', kind: 'text', body: text },
        test_reply: { id: reply.meta?.last_row_id, sender: 'test', kind: 'text',
          body: '🤖 TEST Antwort erhalten.' } });
    }
    if (action === 'voice' && method === 'POST') {
      if (hasForeignField(body, ['duration_ms', 'mime', 'data_base64']))
        return short133(400, 'field_unsupported', 'Angabe ungültig.');
      const mime = body.mime || 'audio/webm';
      // 134/8817: echtes Audio Pflicht (kein Fake-Voice ohne Daten),
      // Base64 + Magic-Bytes je Typ wie Router.
      const b64 = typeof body.data_base64 === 'string'
        ? body.data_base64.replace(/\s/g, '') : '';
      let magicOk = false;
      if (/^[A-Za-z0-9+/]+={0,2}$/.test(b64) && b64.length >= 16
          && b64.length <= 1400000) {
        try { const bin = atob(b64);
          magicOk = bin.length >= 512 && (mime === 'audio/webm'
            ? bin.charCodeAt(0) === 0x1a && bin.charCodeAt(1) === 0x45
              && bin.slice(0, 128).includes('webm')
            : mime === 'audio/ogg'
              ? bin.slice(0, 4) === 'OggS'
                && bin.slice(0, 512).includes('OpusHead')
              : bin.slice(4, 8) === 'ftyp');
        } catch { magicOk = false; }
      }
      if (!magicOk // 135/8925 echtes Audio Pflicht
          || !Number.isSafeInteger(body.duration_ms)
          || body.duration_ms < 500 || body.duration_ms > 120000
          || !['audio/webm', 'audio/ogg', 'audio/mp4'].includes(mime)
          || (body.data_base64 !== undefined
            && (typeof body.data_base64 !== 'string'
              || body.data_base64.length > 1333336
              || body.data_base64.length % 4 === 1
              || !/^[A-Za-z0-9+/]+={0,2}$/.test(
                body.data_base64.replace(/\s/g, ''))))) // 134/8848
        return short133(400, 'invalid_voice', 'Voice ungültig.');
      const r = await run(env, `INSERT INTO dating_test_messages
        (match_id,sender,kind,body,mime,data_base64,duration_ms)
        VALUES(?1,'admin','voice','',?2,?3,?4)`,
        match.id, mime, b64, body.duration_ms);
      await run(env, `INSERT INTO dating_test_messages(match_id,sender,kind,body)
        VALUES(?1,'test','text','🤖 TEST Voice erhalten.')`, match.id);
      return json(201, { ok: true, match_id: match.id,
        voice_message: { id: r.meta?.last_row_id, sender: 'admin',
          kind: 'voice', mime, duration_ms: body.duration_ms },
        message: '🤖 TEST Voice erhalten.' });
    }
    if (action === 'call/signal' && method === 'POST') {
      if (hasForeignField(body, ['kind', 'call_id', 'media', 'payload']))
        return short133(400, 'field_unsupported', 'Angabe ungültig.');
      const media = body.media || 'audio';
      const payload = body.payload === undefined ? null
        : (typeof body.payload === 'string' ? body.payload
          : JSON.stringify(body.payload));
      if (!['ring', 'offer', 'answer', 'ice', 'accept', 'decline', 'hangup', 'ended']
            .includes(body.kind)
          || typeof body.call_id !== 'string'
          || !/^[A-Za-z0-9_-]{1,80}$/.test(body.call_id)
          || !['audio', 'video'].includes(media)
          || (payload !== null && payload.length > 8000))
        return short133(400, 'invalid_signal', 'Signal ungültig.');
      const r = await run(env, `INSERT INTO dating_test_call_signals
        (match_id,sender,kind,call_id,payload,media)
        VALUES(?1,'admin',?2,?3,?4,?5)`,
        match.id, body.kind, body.call_id, payload, media);
      let testSignal = null;
      if (['ring', 'offer'].includes(body.kind)) {
        const a = await run(env, `INSERT INTO dating_test_call_signals
          (match_id,sender,kind,call_id,payload,media)
          VALUES(?1,'test','accept',?2,'{"simulated":true,"test":true}',?3)`,
          match.id, body.call_id, media);
        testSignal = { id: a.meta?.last_row_id, sender: 'test', kind: 'accept',
          simulated: true };
      }
      return json(201, { ok: true, match_id: match.id,
        signal: { id: r.meta?.last_row_id, sender: 'admin', kind: body.kind,
          call_id: body.call_id, media },
        test_signal: testSignal, webrtc: datingWebrtc118(),
        message: testSignal ? '🤖 TEST nimmt an (simuliert).' : 'Signal gespeichert.' });
    }
    if (action === 'call/signals' && method === 'GET') {
      const afterRaw135 = url.searchParams.get('after_id');
      const after = afterRaw135 === null ? 0
        : (/^\d{1,15}$/.test(afterRaw135) ? Number(afterRaw135) : NaN);
      if (!Number.isSafeInteger(after) || after < 0)
        return short133(400, 'invalid_cursor', 'Cursor ungültig.');
      const rows = await all(env, `SELECT id,sender,kind,call_id,payload,media,created_at
        FROM dating_test_call_signals WHERE match_id=?1 AND id>?2
        ORDER BY id ASC LIMIT 100`, match.id, after);
      return json(200, { ok: true, match_id: match.id, signals: rows,
        webrtc: datingWebrtc118() });
    }
    return short133(405, 'method_not_allowed', 'Methode nicht erlaubt.');
  }
  return short133(404, 'not_found', 'Nicht gefunden.');
}

// 113/6763: Leichter Auto-Live-Status fuer automatische
// Live-Pruefung nach Deploy/Seed: Version + NUR Bot-Counts
// (erwartet 50 bestaetigt + 50 mit Support-Meldung). Keine
// Nutzerzahl, keine Namen/E-Mails/IDs, kein Wallet, keine
// Standort-/Admin-Daten. Read-only: kein Ensure/DDL/Write,
// max. 2 Queries (Users-Counts + Support-Count; fehlt die
// Support-Tabelle ehrlich null statt Fake-0/503). Users-
// Query-Fehler = ehrlich 503, Version steht trotzdem drin.
// Hinweis Integrator: Router/Firewall kennen die Route noch
// nicht als FW-exempt wie /api/health - Polling sparsam.
async function liveStatus113(env, req = null) { // 114/6867 ETag/304
  // 140/9468: ?foo= still ignoriert - ehrlich 400.
  try { if (req && queryBad140(new URL(req.url)))
    return fail(400, 'field_unsupported', 'Diese Angabe gibt es beim Status nicht.'); } catch { /* unten ehrlich */ }
  const base = { ok: false, app: 'Flivanto', app_version: APP_VERSION_113,
    snapshot: 153, db: false, counts: null, test_bots_ready: false, // 153/KI45 12341: war stale 150, Basis ist Snapshot152 (Version unveraendert -148)
    checked_at: nowIso() };
  if (!env?.DB)
    return json(503, { ...base, reason: 'database_unavailable',
      retryable: true, retry_after_seconds: 30 });
  // 117/7168: nur exakte TestBot1..50 (Name-Nummer =
  // Mail-Nummer), kein fremdes Flag-Konto zaehlt ready.
  const botNames117 = Array.from({ length: TEST_BOT_MAX },
    (_, i) => `'testbot${i + 1}'`).join(',');
  const botSql = `${FLAG_SQL('u.is_test_bot')}
    AND lower(trim(u.username)) IN (${botNames117})
    AND lower(trim(u.email)) = lower(trim(u.username)) || '@${TEST_BOT_DOMAIN}'`;
  // 133/8770: Alter 18-120 Berlin (date('now')=UTC schloss
  // 120-Jährige und 18. Geburtstag stundenweise aus).
  const t133 = berlinToday();
  const ymd133 = (dy, add) => { const d = new Date(Date.UTC(t133.y + dy, t133.m - 1, t133.d));
    if (d.getUTCMonth() !== t133.m - 1) d.setUTCDate(0);
    d.setUTCDate(d.getUTCDate() + (add || 0)); return d.toISOString().slice(0, 10); };
  const birthWin133 = [ymd133(-121, 1), ymd133(-18, 0)];
  let row;
  // 117/7168: suspended_until fehlt in frischer/Alt-DB bis
  // ensureAuthTables heilt - Status ist read-only (kein DDL),
  // also Fallback ohne die Spalte statt ehrlich-falschem 503.
  const statusSql117 = (susp) => `SELECT
        (SELECT COUNT(DISTINCT lower(trim(u.username))) FROM users u WHERE ${botSql}) AS test_bots,
        (SELECT COUNT(DISTINCT lower(trim(u.username))) FROM users u WHERE ${botSql}
          AND ${VERIFIED_SQL('u.email_verified_at')}
          AND NOT ${FLAG_SQL('u.is_banned')}
          AND NOT ${FLAG_SQL('u.is_admin')}
          AND NOT ${FLAG_SQL('u.is_main_admin')}
          AND lower(trim(COALESCE(u.role,'user')))='user'
          AND u.display_name LIKE '🤖%' AND u.display_name NOT LIKE '🤖%🤖%' /* 139/9366 genau 1x */
          AND ${TS_ABSENT_SQL('u.deactivated_at')} /* 121/7569 ''/'0' ist nicht deaktiviert */
          ${susp ? `AND (u.suspended_until IS NULL
            OR datetime(u.suspended_until)<=datetime('now'))
            AND u.password_hash LIKE 'pbkdf2$%$%$%'
            AND u.admin_mode IS NOT NULL AND NOT ${FLAG_SQL('u.admin_mode')}
            AND NOT ${FLAG_SQL('u.show_city')}
            AND NOT ${FLAG_SQL('u.show_distance')}` : ''}
          AND date(u.birthdate)=u.birthdate
          AND u.birthdate BETWEEN '${birthWin133[0]}' AND '${birthWin133[1]}') AS test_bots_verified`;
  try {
    row = await first(env, statusSql117(true))
      .catch((e) => /no such column/i.test(String(e && e.message || ''))
        ? first(env, statusSql117(false)) : Promise.reject(e));
  } catch (e) {
    console.error('live status', e && e.message);
    return json(503, { ...base, reason: 'database_unavailable',
      retryable: true, retry_after_seconds: 30 });
  }
  const count113 = (v) => Math.max(0, Math.floor(Number(v) || 0));
  let withReport = null;
  try {
    const r = await first(env,
      `SELECT COUNT(DISTINCT lower(trim(u.username))) AS n
       FROM support_bug_reports b JOIN users u ON u.id=b.user_id
       WHERE ${botSql}
         AND b.title = 'Test-Bot ' ||
           substr(lower(trim(u.username)),8) ||
           ' Meldung: Support-Funktion prüfen'`); // 117 exakt
    withReport = count113(r?.n);
  } catch { /* Support-Tabelle fehlt noch: ehrlich null */ }
  // 139/9361: Counts nie null (Frontend rechnet damit);
  // fehlt die Support-Tabelle, ist 0 + ready:false ehrlich.
  const counts = { test_bots: count113(row?.test_bots),
    test_bots_verified: count113(row?.test_bots_verified),
    test_bots_with_support_report: withReport ?? 0,
    test_bots_expected: TEST_BOT_MAX };
  const ready = counts.test_bots_verified >= TEST_BOT_MAX
    && withReport !== null && withReport >= TEST_BOT_MAX;
  // 114/6867: ETag nur aus Version+Counts (checked_at aendert
  // sich immer und darf Polling nicht entwerten). 304/HEAD
  // ohne Body = leichtes Auto-Live-Polling, keine Nutzerdaten.
  const etag = '"' + (await sha256hex(JSON.stringify(
    [APP_VERSION_113, base.snapshot, counts, ready]))).slice(0, 32) + '"'; // 153/KI45: Snapshot im ETag, sonst 304 mit altem Stand
  // 119/7367: schwacher Validator W/"..." ist derselbe ETag
  // (Proxy/Browser darf ihn so senden, Polling sonst nie 304).
  if (inmMatches125(req && req.headers.get('if-none-match'), etag)) // 125/7954
    return new Response(null, { status: 304, headers: { etag,
      'cache-control': 'public, max-age=5, must-revalidate',
      'x-content-type-options': 'nosniff' } });
  const payload = { ...base, ok: true, db: true, counts, etag,
    test_bots_ready: ready, poll_after_ms: 5000 };
  if (req && req.method.toUpperCase() === 'HEAD')
    return new Response(null, { status: 200, headers: { etag,
      'content-type': 'application/json; charset=utf-8',
      'cache-control': 'public, max-age=5, must-revalidate',
      'x-content-type-options': 'nosniff' } });
  return json(200, payload, { etag,
    'cache-control': 'public, max-age=5, must-revalidate' });
}

// 107/6166: Firewall darf den Haupt-Admin NIE aussperren.
// Blockt sie trotzdem (IP-Bann/Muster im Passwort/Rate), geht
// der Request nur durch, wenn er sich als Haupt-Admin ausweist:
// gueltige Haupt-Admin-Session ODER Login mit korrektem
// Haupt-Admin-Passwort. Alles andere bleibt geblockt; CSRF,
// Rate-Limit und Admin-Modus-Gate laufen danach normal weiter
// (Bypass ist nur Firewall, nie Admin-Freigabe).
const FW_PATTERN_CATEGORIES108 = new Set(['xss','sqli','ssrf','traversal','xxe','command_injection','proto_pollution','json_bomb','scanner_path','null_byte','bad_path']);
async function mainAdminFirewallBypass107(req, env, parseClone, freshClone, category) {
  try {
    // 108/6267: Angriffsmuster bleiben blockiert (403), auch mit
    // Haupt-Admin-Session - Bypass nur gegen Aussperren (Rate/
    // Bann/UA/CSRF-Format), nie gegen Content-Angriffe. Und nie
    // den verbrauchten Original-Body weitergeben (war 503).
    if (FW_PATTERN_CATEGORIES108.has(category)) return null;
    const sessionUser = await currentUser(env, req).catch(() => null);
    if (sessionUser && isMainAdmin(sessionUser)) return freshClone || req;
    const url = new URL(req.url);
    const path = (url.pathname.replace(/\/{2,}/g, '/').replace(/\/+$/, '') || '/').toLowerCase();
    if (req.method.toUpperCase() !== 'POST' || path !== '/api/login' || !parseClone) return null;
    const { body, error } = await readBody(parseClone);
    if (error || !humanOk(body) || !isStr(body.password)) return null;
    const loginRaw = [body.login, body.email, body.username]
      .find((v) => isStr(v) && norm(v));
    if (!loginRaw) return null;
    const loginId = norm(loginRaw);
    const cands = await all(env,
      `SELECT * FROM users WHERE ${MAIN_SQL('users')}
       AND (${USERNAME_KEY_SQL('username')}=?1 OR ${NORM_SQL('email')}=?2) LIMIT 5`,
      usernameKey(loginId), loginId);
    for (const c of cands)
      if (isMainAdmin(c) && await verifyPassword(body.password, c.password_hash))
        return freshClone || req;
    return null;
  } catch { return null; }
}

// 135/8928: Timeout um den GANZEN Dating-Test-Request
// (Firewall/Auth davor zaehlen mit, sonst haengt 'Dating
// wird geladen' schon vor dem Handler). Nur diese Route,
// alles andere unveraendert. Ehrlich 503 + Retry statt endlos.
export async function handleRequest(req, env) {
  let datingTestPath135 = false;
  try {
    const p135 = new URL(req.url).pathname.replace(/\/{2,}/g, '/')
      .replace(/\/+$/, '').toLowerCase();
    datingTestPath135 = p135 === '/api/admin/dating-test'
      || p135.startsWith('/api/admin/dating-test/');
  } catch { /* Handler meldet ehrlich */ }
  if (!datingTestPath135) return handleRequestInner135(req, env);
  let timer135 = null;
  try {
    return await Promise.race([handleRequestInner135(req, env),
      new Promise((_, reject) => {
        timer135 = setTimeout(
          () => reject(new Error('dating_test_timeout135')), 10000);
      })]);
  } catch (e) {
    console.error('dating-test', e && e.message);
    return fail(503, 'dating_test_unavailable',
      '🤖 TEST-Dating lädt gerade nicht. Bitte erneut versuchen.',
      { reason: 'database_unavailable', retryable: true,
        retry_after_seconds: 5 });
  } finally { if (timer135) clearTimeout(timer135); }
}
async function handleRequestInner135(req, env) {
  try {
    // Snapshot 98: Firewall zuerst (Scanner/Muster/Rate/CSRF).
    // Haupt-Admin-Session wird nie rate-gebannt; DB-Fehler der
    // Firewall lassen normale Requests durch (fail-open Lesen).
    // 107/6166: Klone vor dem Guard, damit ein Firewall-Block
    // den Login-Body nicht verbraucht (Bypass-Pruefung oben).
    let parseClone = null, freshClone = null;
    try { parseClone = req.clone(); freshClone = req.clone(); } catch { /* Shim ohne clone */ }
    let fw;
    try { fw = await firewallGuard(req, env); }
    catch (e) {
      // Firewall-Crash sperrt niemanden aus (Haupt-Admin schon
      // gar nicht); Auth/CSRF/Rate-Limits dahinter gelten weiter.
      console.error('firewall guard', e && e.message);
      fw = { ok: true, request: req };
    }
    if (!fw.ok) {
      const bypass = await mainAdminFirewallBypass107(req, env, parseClone, freshClone, fw.category); // 108/6267
      if (!bypass) return fw.response;
      req = bypass;
    } else req = fw.request;
    const url = new URL(req.url);
    // Snapshot 49: doppelte Slashes wie Router/Legacy normalisieren.
    // 96/5061: API-Pfad jede Schreibweise (/api/Login, /api/PREMIUM)
    // - dynamische Segmente sind IDs/Username (lower ok).
    /* 146/10061: Namens-Segment case-exakt (profile/avatar|
       banner/<name>, users/<name>) - pauschales Lowercase gab
       404/kaputtes Profilbild fuer Mixed-Case-Namen, weil
       Serve exakt vergleicht (145/9930). Rest bleibt lower. */
    const path = (() => {
      const raw146 = (url.pathname.replace(/\/{2,}/g, '/')
        .replace(/\/+$/, '') || '/')
        .replace(/^\/api(?=\/|$)/i, '/api');
      const low146 = raw146.replace(/^\/api\/.*/,
        (p) => p.toLowerCase());
      const m146 = /^\/api\/(profile\/(?:avatar|banner)|users)\/([A-Za-z0-9._-]+)$/
        .exec(raw146);
      return m146 ? '/api/' + m146[1].toLowerCase() + '/' + m146[2]
        : low146;
    })();
    const method = req.method.toUpperCase();

    // 112/6666: YouTube-Bereich ehrlich entfernt - jede
    // YouTube-Route (Suche/Link/Merken/Vorlagen/Filter/Effekte/
    // Upload) 410 statt Fake/503/404, vor CSRF/Auth/DB. Stand-
    // alone Vorlagen ebenso; Live-Gesichtsfilter bleiben Live.
    if (/^\/api\/(youtube|yt)(\/|$|[-_.])/.test(path))
      return fail(410, 'youtube_removed',
        'Der YouTube-Bereich wurde entfernt. Suche, Link einfügen, Merken, Vorlagen und Filter gibt es dort nicht mehr.',
        { reason: 'youtube_removed', retryable: false, youtube_enabled: false });
    // 126/8084: Vorlagen/Filter-Aliase direkt 410 wie Router
    // (filters/effects/beauty/makeup u. a. waren 404/503).
    if (/^\/api\/(templates?|vorlagen?|filters?|effects?|effekte?|stickers?|overlays?|transitions?|uebergang|uebergaenge|face-?filters?|beauty-?filters?|gesichtsfilter|greenscreen|chromakey|wallpapers?|hintergrund|beauty|skin|make-?up)(\/|$|[-_.])/.test(path))
      return fail(410, 'templates_removed',
        'Vorlagen, Filter und Effekte wurden entfernt.',
        { reason: 'templates_removed', retryable: false, youtube_enabled: false });
    // 113/6763: Auto-Live-Status (Version/Bot-Counts, s. oben).
    if ((path === '/api/status' || path === '/api/live-status')
        && (method === 'GET' || method === 'HEAD'))
      return await liveStatus113(env, req); // 114/6867
    if (path === '/api/health' && (method === 'GET' || method === 'HEAD')) {
      // Snapshot 57 (KI8): Health ehrlich - nicht nur "users lesbar",
      // sondern alle Kern-Tabellen, ohne die Registrierung/Login/
      // Bestaetigung/Wallet wirklich scheitern wuerden. Keine
      // Nutzerzahlen, nur Ja/Nein je Tabelle.
      // 97/5165: heilbare Kern-Tabellen erst heilen, dann messen -
      // sonst falscher DB-Fehler, obwohl Login/Register laufen.
      try { await ensureAuthTables(env); await ensureWalletTables(env); } catch { /* Probe unten ehrlich */ }
      // 141/9562: wallets nach Ready gedroppt meldete Health
      // dauerhaft 503, obwohl Login/Register heilen - einmal
      // Force-Reheal, Probe unten misst dann ehrlich.
      try { const w141 = await first(env,
        "SELECT name FROM sqlite_master WHERE type='table' AND name='wallets'");
        if (!w141) await ensureWalletTables(env, true); } catch { /* Probe unten ehrlich */ }
      // Snapshot 98: Firewall-Tabellen selbst heilen; ihr Fehlen ist
      // kein App-DB-Fehler (Firewall fail-open), wird aber ehrlich
      // als eigener Check ausgewiesen statt verschwiegen.
      let firewallOk = false;
      try { await ensureFirewallTables(env); firewallOk = true; } catch { /* ehrlich false */ }
      const checks = { users: false, sessions: false, profiles: false,
        wallets: false, email_tokens: false, rate_limits: false };
      try {
        const rows = await all(env,
          `SELECT name FROM sqlite_master WHERE type='table'
           AND name IN ('users','sessions','profiles','wallets','email_tokens','rate_limits')`);
        for (const r of rows) if (r.name in checks) checks[r.name] = true;
        // Snapshot 65 (KI8, 1976): Tabelle da != Schema brauchbar.
        // Kern-Spalten proben, sonst meldete Health ok, waehrend
        // Registrierung/Login/Wallet an fehlenden Spalten scheitern.
        const probes = {
          // 90/4468: Rang/Admin-Flags sind Kern (ohne sie kein
          // Haupt-Admin) - admin_mode bewusst NICHT, die
          // Spalte legt der Router an, fehlend ist kein DB-Fehler.
          users: 'SELECT id,username,email,password_hash,birthdate,email_verified_at,role,is_admin,is_main_admin FROM users LIMIT 0',
          sessions: 'SELECT id,user_id,token_hash,expires_at FROM sessions LIMIT 0',
          profiles: 'SELECT user_id,account_visibility,show_city,show_distance FROM profiles LIMIT 0',
          wallets: 'SELECT user_id,coins,diamonds FROM wallets LIMIT 0',
          email_tokens: 'SELECT id,user_id,purpose,token_hash,expires_at,used_at FROM email_tokens LIMIT 0',
          rate_limits: 'SELECT bucket,window_start,count FROM rate_limits LIMIT 0',
        };
        for (const [t, sql] of Object.entries(probes)) {
          if (!checks[t]) continue;
          try { await all(env, sql); } catch { checks[t] = false; }
        }
      } catch { for (const k of Object.keys(checks)) checks[k] = false; }
      const db = Object.values(checks).every(Boolean);
      // Snapshot 47: keine Nutzerzahl oeffentlich (Health ist ohne Login).
      // Snapshot 48: DB-Ausfall ehrlich 503 statt 200 mit ok:false.
      return json(db ? 200 : 503, {
        ok: db, app: 'Flivanto', db, checks: { ...checks, firewall: firewallOk },
        ...(db ? {} : { reason: 'database_unavailable', retryable: true, retry_after_seconds: 30 }), // 109/6367
        firewall: firewallOk,
        email_verification: emailReady(env),
        age_min: 18, age_max: 120, multi_device: true,
        // Nur wirklich startbare Spiele (Allowlist + Engine).
        games: availableGameTypes(),
        real_money_topup_enabled: false,
        premium_purchase_enabled: true, // 118/7267 Extras per Coins/Diamanten
        premium_extras_purchase_enabled: true,
        premium_real_money_purchase_enabled: false,
        // 90/4464: Premium ehrlich nur Extras, Basis bleibt gratis.
        premium_extras_only: true, premium_required_for_basic: false,
        upload_enabled: false, // ehrlich: kein Video-Upload
        youtube_enabled: false, youtube_removed: true, // 112/6666 ehrlich entfernt (410)
        app_version: APP_VERSION_113, // 113/6768
        captcha: false, human_checkbox_only: true,
        // 91/4570: ehrliche Kommunikations-Regel (Backend-Stand).
        voice_only: { friends: false, chat_rooms: false, dating: false }, text_and_voice: { friends: true, chat_rooms: true, dating: true }, // 126 TEXT
        whatsapp_chat_list: true, // 114/6861 chat-rooms/whatsapp
        chat_list_polling_etag: true, dating_call_signaling: true,
        text_or_voice: { live: true, games: true },
        location_dating_only_coarse: true,
      });
    }
    if (path === '/api/verify-email' && method === 'GET') {
      // 146/10003: nur genau ein token, fremde/doppelte Query ehrlich 400.
      if (queryBad140(url, ['token']))
        return fail(400, 'verify_field_unsupported', 'Dieser Link ist ungültig. Bitte den Link aus der E-Mail unverändert öffnen.');
      return verifyLandingPage(url.searchParams.get('token') || '');
    }
    if (path === '/api/password-reset/confirm-page' && method === 'GET') {
      if (queryBad140(url, ['token'])) // 146/10003
        return fail(400, 'field_unsupported', 'Dieser Link ist ungültig. Bitte den Link aus der E-Mail unverändert öffnen.');
      // Scanner-safe like verify: GET consumes nothing, the form POSTs
      // the token once with the new password, then directly signed in (153/11912).
      const token = url.searchParams.get('token') || '';
      const html = `<!doctype html><html lang="de"><meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<title>Flivanto – Neues Passwort</title>${LANDING_GLASS149}
<body><main class="card"><h1>Flivanto</h1><p><span class="age">18+ · Nur für Erwachsene (18–120)</span></p><p>Neues Passwort setzen (mind. 8 Zeichen mit sichtbaren Zeichen):</p>
<form id="f">
<input id="p1" type="password" autocomplete="new-password" placeholder="Neues Passwort" aria-label="Neues Passwort, mindestens 8 Zeichen" required minlength="8" maxlength="200">
<input id="p2" type="password" autocomplete="new-password" placeholder="Passwort wiederholen" aria-label="Passwort wiederholen" required minlength="8" maxlength="200">
<label class="human"><input type="checkbox" id="human" required> Ich bin kein Roboter</label>
<button id="save149">Passwort speichern</button>
</form><p id="s" role="status" aria-live="polite"></p></main>
<script>
try{history.replaceState(null,'','/api/password-reset/confirm-page')}catch(e){} // 149/10303 Token nicht in History (Verify tat das, Reset nicht)
let busy149=false;
document.getElementById('f').onsubmit=async e=>{e.preventDefault();if(busy149)return;
 const s=document.getElementById('s'),i1=document.getElementById('p1'),i2=document.getElementById('p2'),p1=i1.value,p2=i2.value;
 const visible149=p1.replace(/[\\s\\u0000-\\u001f\\u007f-\\u009f\\u00ad\\u034f\\u061c\\u115f\\u1160\\u17b4\\u17b5\\u180b-\\u180f\\u200b-\\u200f\\u202a-\\u202e\\u2060-\\u206f\\u2800\\u3164\\ufe00-\\ufe0f\\ufeff\\uffa0\\ufffc\\p{M}\\u{e0000}-\\u{e007f}\\u{e0100}-\\u{e01ef}]/gu,'');
 if(p1.length<8||!visible149||/[\u0000-\u001f\u007f-\u009f]/.test(p1)){s.textContent='Passwort mindestens 8 Zeichen mit sichtbaren Zeichen, ohne Steuerzeichen.';return} // 149/10302+153/11909 wie Server
 if(p1!==p2){s.textContent='Die Passwörter stimmen nicht überein.';return}
 busy149=true;document.getElementById('save149').disabled=true;s.textContent='Wird gespeichert …';
 try{const r=await fetch('/api/password-reset/confirm',{method:'POST',credentials:'same-origin',
  headers:{'content-type':'application/json','x-flivanto-csrf':'1'},
  body:JSON.stringify({token:${scriptJson(token)},password:p1,human:document.getElementById('human').checked})});
  const d=await r.json().catch(()=>({}));
  if(r.ok&&d.ok&&d.session&&typeof d.message==='string'&&d.message){i1.value='';i2.value='';s.textContent='Passwort geändert – du bist direkt angemeldet …';
   location.href=d.redirect||'/';return} /*153/11903+11912 nur mit echter Session und echter Meldung direkt rein*/
  if(r.ok&&d.ok&&typeof d.message==='string'&&d.message){i1.value='';i2.value='';s.textContent=d.message;const a=document.createElement('a');a.href='/';a.textContent=' Jetzt anmelden';s.append(document.createElement('br'),document.createElement('br'),a);return}
  s.textContent=d.error||'Link ungültig oder abgelaufen.';const a=document.createElement('a');a.href='/';a.textContent='Zur Anmeldung – dort kannst du einen neuen Link anfordern';s.append(document.createElement('br'),document.createElement('br'),a);
 }catch(err){s.textContent='Verbindung fehlgeschlagen. Der Link bleibt gültig – bitte erneut speichern.'}
 busy149=false;document.getElementById('save149').disabled=false};
</script></body></html>`;
      return new Response(html, { headers: { 'content-type': 'text/html; charset=utf-8', 'cache-control': 'no-store', 'x-content-type-options': 'nosniff', 'referrer-policy': 'no-referrer', 'content-security-policy': LANDING_CSP } });
    }
    if (!path.startsWith('/api/')) return fail(404, 'not_found', 'Nicht gefunden.');

    // 93/4766: Premium/Topup ehrlich aus, BEVOR CSRF/Body/Auth -
    // kein Fake-Abo, keine Fake-Zahlung (auch nicht per Webhook-/
    // Checkout-/Cancel-Synonym oder behauptetem Zahlungserfolg im
    // Body), Basis bleibt gratis. Status-GET behauptet kein Abo.
    // 95/4966: Synonyme (checkout/billing/subscribe/topup-*) ehrlich
    // 503 statt 404/405-Verwirrung oder gar Fake-Erfolg.
    // 96/5065: Synonyme (abo/vip/pro/plus/membership/paywall/
    // topup/buy-coins/aufladen, premium_buy) ehrlich 503 statt
    // 401/404; Segmentgrenzen schuetzen /api/profiles u. ae.
    // 97/5164: auch Plural/Synonyme (premiums/subscriptions/abos/
    // wallet/top-up/coins/topup/buy/premium) ehrlich 503 bzw.
    // Status-GET statt 401/404/405. /api/profiles bleibt frei
    // (Segmentgrenze hinter pro).
    // 100/5466: auch buy/coins, kaufen/*, wallet/premium u. ae.
    if (/^\/api\/(premium|subscription|subscribe|checkout|billing|abo|abonnement|vip|pro|plus|membership|mitgliedschaft|paywall|payment|pay|purchase|kaufen|bezahlen|zahlung|topup|top-up|aufladen|buy-coins|buy-diamonds|coins\/buy|diamonds\/buy|coins\/topup|diamonds\/topup|buy\/(premium|coins|diamonds|diamanten)|kaufen\/(premium|coins|diamonds|diamanten)|premium\/kaufen|shop\/(premium|coins|diamonds|diamanten|topup|top-up|aufladen|kaufen|buy|upgrade|stripe|paypal)|upgrade|stripe|paypal|klarna|sepa|kreditkarte|credit-?card|credits?|guthaben|coinshop|diamondshop|premiumshop|me\/(premium|upgrade|subscription|abo|vip))s?(\/|$|[-_.])/.test(path) // 102/5666 Upgrade/Stripe/PayPal/me-Premium ehrlich 503
        || /^\/api\/(premium|abo|vip)(kaufen|buy)(\/|$|[-_.])/.test(path)
        || /^\/api\/(buy|kaufen)[-_.]?(premium|abo|vip)(\/|$|[-_.])/.test(path) // 142/9669 buy-premium war 404
        || /^\/api\/wallet\/(topup|top-up|aufladen|buy|kaufen|payment|bezahlen|purchase|premium|subscription|abo|vip|pro|plus|membership|mitgliedschaft|paywall|upgrade|stripe|paypal|klarna)(\/|$|[-_.])/.test(path)) {
      if (method === 'GET' && (/^\/api\/(premium|subscription|abo|abonnement|vip|pro|plus|membership|mitgliedschaft|paywall|payment|kaufen|topup|top-up|aufladen|buy-coins|buy-diamonds|upgrade|stripe|paypal|klarna|credits?|guthaben)s?([-/_](status|info))?$/.test(path) || /^\/api\/me\/(premium|upgrade|abo|vip)([-/_](status|info))?$/.test(path) || /^\/api\/shop\/premium([-/_](status|info))?$/.test(path))) // 102/5666, 142/9669 shop/premium Status wie premium
        return json(200, { ok: true, premium_extras_only: true,
          premium_required_for_basic: false,
          premium_purchase_enabled: true, // 118/7267 Shop per Coins/Diamanten
          premium_extras_purchase_enabled: true,
          premium_purchase_currency: 'coins_or_diamonds',
          premium_real_money_purchase_enabled: false,
          // 153/KI25+KI26: VIP aktuell kein eigenes kaufbares Produkt
          // (Premium-Alias), nur GEPLANTE eigene Stufe. Basis frei.
          vip_separate_product: false, vip_is_premium_alias: true, vip_planned_separate_tier: true, vip_currently_purchasable: false,
          paywall_tiers150: PAYWALL_TIERS153,
    paywall_real_money_enabled: false, verification_free: true, // 147/10153
          extras_available: ['wer_mag_mich', 'super_herzen', 'boost', 'highlight'],
          message: 'Abo-Stufen Free/Plus/Premium/VIP sind geplant und noch nicht kaufbar: Echtgeld aus, nichts wird abgebucht, keine Coins gutgeschrieben. Basis (Free) bleibt gratis. Nur Premium-Extras (Wer mag mich, Super-Herzen, Boost, Highlight) gibt es im Shop mit Coins/Diamanten.' });
      if (method !== 'POST')
        return json(405, { ok: false, code: 'method_not_allowed', error: 'Methode nicht erlaubt.', reason: 'method_not_allowed', retryable: false }, { allow: 'GET, POST' });
      // 121/7565: /premium/buy + /buy/premium + /shop/premium
      // meldeten 'Echtgeld-Aufladung' (buy/kaufen im Pfad) statt
      // Premium - Premium-Absicht zuerst, ausser es geht klar
      // um Coins/Diamanten/Echtgeld-Anbieter.
      const premiumIntent121 = /(premium|abo|vip|subscription|subscribe|membership|mitgliedschaft|paywall|upgrade)/.test(path)
        && !/(topup|top-up|aufladen|coins|diamonds|diamanten|stripe|paypal|klarna|sepa|kreditkarte)/.test(path);
      return !premiumIntent121
        && (/topup|top-up|aufladen|buy-coins|buy-diamonds|coins\/buy|diamonds\/buy|buy\/(coins|diamonds|diamanten)|kaufen|payment|bezahlen|purchase|zahlung|stripe|paypal|klarna|sepa|kreditkarte|credit|guthaben/.test(path) // 102/5666
        || path.startsWith('/api/checkout') || path.startsWith('/api/billing'))
        ? fail(503, 'topup_not_enabled', 'Echtgeld-Aufladung noch aus.',
            { reason: 'topup_not_enabled', retryable: false }) // 109/6367 ehrlich: Retry hilft nicht
        : fail(503, 'premium_not_enabled', 'Abo noch nicht kaufbar: Echtgeld aus, es wurde nichts abgebucht und nichts aktiviert. Basis (Free) bleibt gratis; Premium-Extras nur im Shop mit Coins/Diamanten.',
            { reason: 'premium_not_enabled', retryable: false,
              premium_extras_only: true, premium_required_for_basic: false,
              premium_extras_purchase_enabled: true,
              premium_purchase_currency: 'coins_or_diamonds',
              // 153/KI25+KI26: VIP aktuell kein eigenes kaufbares Produkt
              // (Premium-Alias), nur GEPLANTE eigene Stufe. Basis frei.
              vip_separate_product: false, vip_is_premium_alias: true, vip_planned_separate_tier: true, vip_currently_purchasable: false,
              paywall_tiers150: PAYWALL_TIERS153,
    paywall_real_money_enabled: false, verification_free: true,
              premium_real_money_purchase_enabled: false });
    }

    // 93/4767: Admin-/Moderationsbereich und Admin-Modus-Schalter
    // sind versteckt - fuer alle ohne DB-Rang (und bei Modus AUS
    // auch fuer den Haupt-Admin) ehrlich 404 wie eine unbekannte
    // Route, statt 401/403-CSRF/405 als Existenz-Oracle. Anonyme
    // ohne Cookie loesen nicht einmal eine DB-Abfrage aus. Die
    // eigentlichen Handler pruefen unten erneut (Defense in Depth).
    if (path === '/api/admin' || path.startsWith('/api/admin/')
        || path === '/api/moderation' || path.startsWith('/api/moderation/')
        || path === '/api/me/admin-mode') { // 102/5663 exakt-Pfade kein 401-Oracle
      const probe = await currentUser(env, req);
      const rank = probe ? ROLES[roleOf(probe)] : -1;
      const blocked = probe && !isMainAdmin(probe)
        && (strictFlag(probe.is_banned) || !!activeSuspensionUntil(probe));
      const allowed = !!probe && !blocked && (path === '/api/me/admin-mode'
        ? isMainAdmin(probe)
        : (path === '/api/admin' || path.startsWith('/api/admin/'))
          ? rank >= ROLES.admin && adminModeOn(probe)
          : rank >= ROLES.moderator && (rank < ROLES.admin || adminModeOn(probe)));
      if (!allowed) return fail(404, 'not_found', 'Nicht gefunden.');
    }

    // Snapshot 48: bekannter Pfad + falsche Methode ehrlich 405 mit
    // Allow statt irrefuehrend 401/404. Admin/Moderation bewusst NICHT
    // hier: ohne Rang bleibt der Bereich unsichtbar (404).
    const ROUTE_METHODS = {
      '/api/health': ['GET', 'HEAD'], '/api/verify-email': ['GET', 'POST'],
      '/api/status': ['GET', 'HEAD'], '/api/live-status': ['GET', 'HEAD'], // 113/6763
      '/api/password-reset/confirm-page': ['GET'],
      '/api/register': ['POST'], '/api/login': ['POST'],
      '/api/resend-verification': ['POST'],
      '/api/password-reset/request': ['POST'], '/api/password-reset/confirm': ['POST'],
      '/api/wallet/topup': ['POST'], '/api/me': ['GET'],
      '/api/premium': ['POST'], '/api/premium/subscribe': ['POST'],
      '/api/premium/buy': ['POST'],
      '/api/me/admin-mode': ['POST'],
      '/api/me/profile': ['GET', 'PATCH'], '/api/me/stats': ['GET'],
      '/api/me/preferences': ['GET', 'PATCH', 'POST'], // 130/8468
      '/api/me/password': ['POST'],
      '/api/me/export': ['GET'], '/api/me/deactivate': ['POST'],
      '/api/me/delete': ['POST'], '/api/logout': ['POST'],
      '/api/logout-all': ['POST'], '/api/me/sessions': ['GET'],
      '/api/me/sessions/revoke': ['POST'], '/api/wallet': ['GET'],
      '/api/wallet/transactions': ['GET'], '/api/wallet/exchange': ['POST'],
      '/api/report': ['POST'],
      '/api/support/bug-reports': ['GET', 'POST'],
      '/api/profile/avatar': ['POST', 'DELETE'],
      '/api/profile/banner': ['POST', 'DELETE'],
      '/api/profile/links': ['PUT'],
      '/api/game-rooms': ['GET', 'POST'], '/api/game-rooms/join': ['POST'], '/api/game-rooms/catalog': ['GET'],
    };
    const allowedMethods = ROUTE_METHODS[path]
      || (/^\/api\/users\/[A-Za-z0-9._-]+$/.test(path) ? ['GET'] : null)
      || (/^\/api\/profile\/(avatar|banner)\/[A-Za-z0-9._-]+$/.test(path) ? ['GET', 'HEAD'] : null); /*155/12997*/
    if (allowedMethods && !allowedMethods.includes(method)) {
      return json(405, { ok: false, code: 'method_not_allowed', error: 'Methode nicht erlaubt.', reason: 'method_not_allowed', retryable: false },
        { allow: allowedMethods.join(', ') });
    }

    let body = {};
    if (method !== 'GET' && method !== 'HEAD') { /*155/12997 HEAD ohne CSRF/Body*/
      if (!csrfOk(req, env)) return fail(403, 'csrf', 'Anfrage abgelehnt. Bitte App neu laden.');
      const bodyCap = method === 'POST' && path === '/api/profile/avatar' ? PROFILE_IMAGE_BODY_MAX.avatar
        : method === 'POST' && path === '/api/profile/banner' ? PROFILE_IMAGE_BODY_MAX.banner
        : method === 'POST' && /^\/api\/(dating\/)?matches\/\d+\/(voice|chat)$/.test(path) ? 1500000 // 112/6665 Voice max. 1 MB
        : method === 'POST' && /^\/api\/admin\/dating-test\/matches\/\d+\/voice$/.test(path) ? 1500000 // 133 TEST-Voice
        : MAX_BODY;
      const parsed = await readBody(req, bodyCap);
      // 101/5567: Logout/Appeal nie blockiert - kaputter Body
      // zaehlt als leer, der Handler entscheidet ehrlich.
      if (parsed.error) {
        if (!['/api/logout', '/api/logout-all', '/api/me/moderation',
          '/api/me/moderation/appeal', '/api/me/moderation/ack'].includes(path))
          return parsed.error;
      } else body = parsed.body;
    }

    // public auth
    if (path === '/api/register' && method === 'POST') return await register(env, req, body);
    if (path === '/api/login' && method === 'POST') return await login(env, req, body);
    if (path === '/api/verify-email' && method === 'POST') return await verifyEmail(env, req, body);
    if (path === '/api/resend-verification' && method === 'POST') return await resendVerification(env, req, body);
    if (path === '/api/password-reset/request' && method === 'POST') return await passwordResetRequest(env, req, body);
    if (path === '/api/password-reset/confirm' && method === 'POST') return await passwordResetConfirm(env, req, body);
    // Premium/Topup: ehrlich 503/Status oben vor CSRF/Auth (93/4766).

    // everything below needs a verified adult session
    const user = await currentUser(env, req);
    if (!user) return fail(401, 'login_required', 'Bitte anmelden.');
    // Snapshot 52 (KI7): Strike-Sperre auch hier (Defense in Depth zum
    // Router-Gate) - bestehende Sitzung darf nicht weiter alles nutzen.
    // /api/me (Sperr-Anzeige/Einspruch) und Logout bleiben offen.
    const gateOpen = (path === '/api/me' && method === 'GET') || path === '/api/logout' || path === '/api/logout-all'
      || ((method === 'GET' || method === 'HEAD') && /^\/api\/profile\/(avatar|banner)\/[A-Za-z0-9._-]+$/.test(path)) /*155/12997*/
      || path.startsWith('/api/support/') || path==='/api/report'; /*136*/
    // Snapshot 58 (KI8, 1277): Permanent-Sperre auch hier (Defense in
    // Depth zum Router-Gate wie bei Strike-Sperre) - die fuer den
    // Einspruch behaltene Sitzung darf nicht Wallet/Profil/Spiele
    // nutzen, falls ein Pfad am Gate vorbeilaeuft. Haupt-Admin nie.
    if (!isMainAdminName(user) && strictFlag(user.is_banned) && !gateOpen) { // 153/12204
      return fail(403, 'permanent_ban', '🚫 Dieses Konto ist dauerhaft gesperrt. Einspruch ist in der App möglich.');
    }
    const suspUntil = !isMainAdminName(user) ? activeSuspensionUntil(user) : null; // 92/4662+153/12204
    if (suspUntil && !gateOpen) {
      return fail(403, 'suspended', '🚫 Konto gesperrt bis ' + new Date(suspUntil).toLocaleString('de-DE') + '.');
    }

    if (path === '/api/me' && method === 'GET') {
      await attachProfileMedia(env, user);
      // 142/9666: Modus AUS = TEST unsichtbar (API 404), Flag
      // darf der UI dann auch keine TEST-Sichtbarkeit melden.
      return json(200, { ok: true, can_see_dating_test_profiles: isMainAdmin(user) && adminModeOn(user) && !strictFlag(user.is_test_bot), user: publicUser(user, { self: true }) }); /*153/11941*/
    }
    // Snapshot 88: Admin-Modus an/aus, nur MrFlammenfurz selbst.
    // Fremde sehen 404 (kein Oracle), Schalter geht auch im AUS
    // immer wieder an. Haupt-Admin-Schutz bleibt in beiden Modi.
    if (path === '/api/me/admin-mode' && method === 'POST') {
      if (!isMainAdmin(user)) return fail(404, 'not_found', 'Nicht gefunden.');
      if (!(await rateOk(env, user, `admin-mode:${user.id}`, 30, 60)))
        return fail(429, 'rate_limited', 'Zu viele Versuche. Bitte kurz warten.');
      if (typeof body.enabled !== 'boolean'
          || Object.keys(body).some((k) => k !== 'enabled'))
        return fail(400, 'invalid_admin_mode', 'Bitte Admin-Modus an oder aus wählen. Es wurde nichts geändert.');
      const enabled = body.enabled;
      let upd;
      try {
        upd = await run(env, 'UPDATE users SET admin_mode=?1 WHERE id=?2', enabled ? 1 : 0, user.id);
      } catch (e) {
        if (!/no such column/i.test(String(e && e.message || ''))) throw e;
        await run(env, 'ALTER TABLE users ADD COLUMN admin_mode INTEGER NOT NULL DEFAULT 0');
        upd = await run(env, 'UPDATE users SET admin_mode=?1 WHERE id=?2', enabled ? 1 : 0, user.id);
      }
      // 90/4469: 0 Zeilen (Konto weg) ist kein Fake-"Modus gesetzt".
      if (!upd.meta?.changes)
        return fail(409, 'account_gone', 'Konto nicht mehr vorhanden. Es wurde nichts geändert.');
      // 91/4569: Zustand aus der DB zuruecklesen (Admin-Eintrag
      // + Modus), Echo nie aus dem Request. Rang/Flag weg oder
      // Modus anders = ehrlich 409 statt Fake-"Admin-Modus an".
      const fresh = await first(env,
        'SELECT username, role, is_admin, is_main_admin, admin_mode FROM users WHERE id=?1',
        user.id).catch(() => null);
      if (!fresh || !isMainAdmin(fresh) || adminModeOn(fresh) !== enabled)
        return fail(409, 'admin_mode_not_saved', 'Admin-Modus konnte nicht bestätigt werden. Bitte erneut versuchen.');
      try { await audit(env, user, enabled ? 'admin_mode_on' : 'admin_mode_off', user.id, {}); } catch (e) {}
      return json(200, { ok: true, admin_mode: adminModeOn(fresh), can_admin: adminModeOn(fresh),
        message: enabled ? 'Admin-Modus ist an.' : 'Admin-Modus ist aus. Admin-Bereich ist versteckt, dein Guthaben bleibt unverändert und voll benutzbar.' });
    }
    // Snapshot 53 (KI2): Profilbild/Banner/Links (Session+CSRF oben,
    // Rate-Limits in den Handlern; Bild-GET nur fuer Angemeldete).
    if (path === '/api/profile/avatar' && method === 'POST') return await setProfileImage(env, user, 'avatar', body);
    if (path === '/api/profile/avatar' && method === 'DELETE') return await deleteProfileImage(env, user, 'avatar');
    if (path === '/api/profile/banner' && method === 'POST') return await setProfileImage(env, user, 'banner', body);
    if (path === '/api/profile/banner' && method === 'DELETE') return await deleteProfileImage(env, user, 'banner');
    if (path === '/api/profile/links' && method === 'PUT') return await putProfileLinks(env, user, body);
    const mediaMatch = /^\/api\/profile\/(avatar|banner)\/([A-Za-z0-9._-]+)$/.exec(path);
    if (mediaMatch && (method === 'GET' || method === 'HEAD')) return await serveProfileImage(env, req, user, mediaMatch[1], mediaMatch[2], url); /*155/12997*/
    if (path === '/api/me/profile' && method === 'GET') return await ownProfile(env, user);
    if (path === '/api/me/stats' && method === 'GET') return await ownStats(env, user);
    if (path === '/api/me/preferences' && ['GET', 'PATCH', 'POST'].includes(method))
      return await ownPreferences130(env, user, method, body); // 130/8468
    if (path === '/api/me/profile' && method === 'PATCH') return await patchProfile(env, req, user, body);
    if (path === '/api/me/password' && method === 'POST') return await changePassword(env, req, user, body);
    if (path === '/api/me/export' && method === 'GET') return await exportData(env, user, url);
    if (path === '/api/me/deactivate' && method === 'POST') return await deactivateOrDelete(env, req, user, body, 'deactivate');
    if (path === '/api/me/delete' && method === 'POST') return await deactivateOrDelete(env, req, user, body, 'delete');
    // 146 Zusatz: Invite/Privacy/Dezent/Tipps/Creator/Flags/Refund
    if (path === '/api/me/referral' && method === 'GET') return await referralView146(env, user);
    if (path === '/api/me/privacy' && method === 'GET') return await privacyView146(env, user);
    if (path === '/api/me/privacy' && method === 'POST') return await setPrivacy146(env, user, body);
    if (path === '/api/me/profile-tips' && method === 'GET') return await profileTips146(env, user);
    if (path === '/api/me/feature-flags' && method === 'GET') return await ownFeatureFlags146(env, user);
    if ((path === '/api/me/creator-status' || path === '/api/me/creator')
        && method === 'GET')
      return json(200, { ok: true, creator: creatorStatus146() });
    // 147/10155 + 149/10354: jede Creator-Unterroute (payout/
    // withdraw/kyc/tax/invoice/...) in JEDER Methode ehrlich
    // 503 (GET/PUT/DELETE fielen auf generisch 404), nichts
    // anlegen/speichern, keine sensiblen Daten einsammeln.
    if (/^\/api\/me\/creator(\/.+)?$/.test(path)
        || path === '/api/me/creator-status')
      return fail(503, 'creator_not_active',
        'Creator-Auszahlung/KYC/Steuern/Rechnungen sind nicht aktiv. Es wurde nichts angelegt, nichts gespeichert und kein Echtgeld bewegt. Bitte keine IBAN, Ausweis- oder Steuerdaten senden.',
        { retryable: false, creator: creatorStatus146() });
    if (path === '/api/wallet/refund' && method === 'POST') return await coinRefund146(env, user, body);
    if (path === '/api/wallet/refunds' && method === 'GET') return await refundList146(env, user);
    if (path === '/api/logout' && method === 'POST') {
      // Snapshot 85 (KI8, 3974/3977): all:true wurde still
      // ignoriert - nur dieses Geraet wurde abgemeldet.
      // 145/9903: all:"true" wurde still ignoriert (nur dieses
      // Geraet abgemeldet = Fake fuer die Angabe).
      if (['all', 'all_sessions', 'all_devices', 'other_devices']
          .some((f) => body[f] !== undefined && body[f] !== false))
        return fail(400, 'logout_unsupported', 'Hier wird nur dieses Gerät abgemeldet; alle Geräte geht über „Überall abmelden“. Du bist noch angemeldet.');
      if (hasForeignField(body, ['all', 'all_sessions', 'all_devices', 'other_devices']))
        return fail(400, 'field_unsupported', 'Diese Angabe gibt es hier nicht. Du bist noch angemeldet.');
      // 143/9705: per token_hash - Alt-Session id NULL wurde
      // per id=? nie geloescht (revoked:0, Sitzung blieb
      // gueltig, Fake-Logout). Hash-Dubletten gleich mit weg.
      const loToken143 = readCookie(req);
      const lo = loToken143
        ? await run(env, 'DELETE FROM sessions WHERE user_id=?1 AND token_hash=?2',
            user.id, await sha256hex(loToken143))
        : await run(env, 'DELETE FROM sessions WHERE id=?1', user.session_id); // 88/4265 ehrliches revoked-Echo
      return json(200, { ok: true, revoked: lo.meta?.changes || 0 }, { 'set-cookie': sessionCookie(req, '', 0) });
    }
    if (path === '/api/logout-all' && method === 'POST') {
      // Snapshot 85 (KI8, 3974/3977): keep_current wurde still
      // ignoriert und auch dieses Geraet abgemeldet.
      if (['keep_current', 'except_current', 'keep_this_device'] // 145/9903
          .some((f) => body[f] !== undefined && body[f] !== false))
        return fail(400, 'logout_all_unsupported', '„Überall abmelden“ meldet auch dieses Gerät ab; dieses Gerät behalten gibt es hier nicht. Es wurde nichts abgemeldet.');
      if (hasForeignField(body, ['keep_current', 'except_current', 'keep_this_device']))
        return fail(400, 'field_unsupported', 'Diese Angabe gibt es hier nicht. Es wurde nichts abgemeldet.');
      const loa = await run(env, 'DELETE FROM sessions WHERE user_id=?1', user.id); // 88/4265
      return json(200, { ok: true, revoked: loa.meta?.changes || 0 }, { 'set-cookie': sessionCookie(req, '', 0) });
    }
    if (path === '/api/me/sessions' && method === 'GET') {
      // 143/9706: Alt-Session id NULL - Liste zeigte id:null
      // und JEDE Zeile als current (null===null), widerrufbar
      // war keine. id = COALESCE(id,rowid), current per Hash.
      const curTok143 = readCookie(req);
      const curHash143 = curTok143 ? await sha256hex(curTok143) : '';
      const list143 = (withRowid) => all(env,
        `SELECT ${withRowid ? 'COALESCE(id,rowid)' : 'id'} AS id, user_agent, created_at, last_seen_at, expires_at, (token_hash=?2) AS is_cur143 FROM sessions WHERE user_id=?1 ORDER BY is_cur143 DESC, ${withRowid ? 'COALESCE(id,rowid)' : 'id'} DESC LIMIT 201`, user.id, curHash143);
      let raw143;
      try { raw143 = await list143(true); }
      catch (e) { if (!/no such column: rowid|has no column named rowid/i.test(String(e?.message || ''))) throw e;
        raw143 = await list143(false); }
      const rows = raw143.filter((s) => parseTsMs(s.expires_at) > Date.now()); // 96/5070 korrupt/abgelaufen nie als aktiv
      return json(200, { ok: true, truncated: rows.length > 100,
        sessions: rows.slice(0, 100).map((s) => { const { is_cur143, ...rest } = s;
          return { ...rest, user_agent: safeAltText(s.user_agent, 300, '', 'profile'), last_seen_at: s.last_seen_at || s.created_at, current: !!is_cur143 }; }) });
    }
    if (path === '/api/me/sessions/revoke' && method === 'POST') {
      if (!(await rateOk(env, user, `session-revoke:${user.id}`, 30, 60))) return fail(429, 'rate_limited', 'Zu viele Versuche. Bitte kurz warten.');
      // Snapshot 84 (KI8, 3874/3877): all:true wurde still
      // ignoriert - nur die eine Sitzung wurde abgemeldet.
      if (['all', 'all_sessions', 'revoke_all'] // 145/9903
          .some((f) => body[f] !== undefined && body[f] !== false))
        return fail(400, 'session_revoke_unsupported', 'Hier wird nur die angegebene Sitzung abgemeldet; alle Geräte geht über „Überall abmelden“. Es wurde nichts abgemeldet.');
      if (hasForeignField(body, ['id', 'all', 'all_sessions', 'revoke_all']))
        return fail(400, 'field_unsupported', 'Diese Angabe gibt es hier nicht. Es wurde nichts abgemeldet.');
      if (!Number.isSafeInteger(body.id) || body.id <= 0) return fail(400, 'invalid_id', 'Ungültige Sitzung.');
      let r = await run(env, 'DELETE FROM sessions WHERE id=?1 AND user_id=?2', body.id, user.id);
      // 143/9706: Liste meldet Alt-Zeilen per rowid (id NULL) -
      // Widerruf muss dieselbe Zeile treffen, sonst 404-Fake.
      if (!r.meta?.changes) {
        try { r = await run(env, 'DELETE FROM sessions WHERE rowid=?1 AND id IS NULL AND user_id=?2', body.id, user.id); }
        catch { /* WITHOUT ROWID: id oben war die Wahrheit */ }
      }
      if (!r.meta?.changes) return fail(404, 'not_found', 'Sitzung nicht gefunden.');
      return json(200, { ok: true });
    }

    const userMatch = /^\/api\/users\/([A-Za-z0-9._-]+)$/.exec(path);
    if (userMatch && method === 'GET') {
      const target = await first(env,
        `SELECT u.*, p.account_visibility AS account_visibility,
                p.show_city AS profile_show_city, p.show_distance AS profile_show_distance
         FROM users u LEFT JOIN profiles p ON p.user_id = u.id
         WHERE ${USERNAME_KEY_SQL('u.username')}=?1 AND ${VERIFIED_SQL('u.email_verified_at')}
         AND (NOT ${FLAG_SQL('u.is_banned')} OR ${MAIN_SQL('u')})
         AND (${TS_ABSENT_SQL('u.suspended_until')}
           OR (julianday(u.suspended_until) IS NOT NULL AND julianday(u.suspended_until)<=julianday('now'))
           OR (trim(CAST(u.suspended_until AS TEXT)) GLOB '[0-9]*'
               AND trim(CAST(u.suspended_until AS TEXT)) NOT GLOB '*[^0-9]*'
               AND CAST(u.suspended_until AS INTEGER) < CAST(strftime('%s','now') AS INTEGER))
           OR ${MAIN_SQL('u')})
         AND ${TS_ABSENT_SQL('u.deactivated_at')}`, usernameKey(userMatch[1])); // 97/5161+5163
      if (!target || !adultOk(target.birthdate)) return fail(404, 'not_found', 'Profil nicht gefunden.');
      let canSee = target.id === user.id || (target.account_visibility || 'public') === 'public';
      if (!canSee && target.account_visibility === 'followers') {
        try {
          canSee = !!(await first(env,
            'SELECT 1 AS x FROM follows WHERE follower_id=?1 AND following_id=?2', user.id, target.id));
        } catch { canSee = false; }
      }
      await attachProfileMedia(env, target);
      return json(200, { ok: true, user: publicUser(target, { self: target.id === user.id, canSee }) });
    }

    if (path === '/api/wallet' && method === 'GET') {
      return json(200, { ok: true, wallet: walletView(await getWallet(env, user), user) });
    }
    if (path === '/api/wallet/transactions' && method === 'GET') {
      // Snapshot 62 (KI8, 1676): schwerer Mehrquellen-Verlauf war
      // ungedrosselt (9 Abfragen je Aufruf) - grosszuegig 60/Min.
      if (!(await rateOk(env, user, `wallet-transactions:${user.id}`, 60, 60)))
        return fail(429, 'rate_limited', 'Zu viele Anfragen in kurzer Zeit. Bitte kurz warten.', { retry_after_seconds: 60 }); // 125/7955
      // Snapshot 37: alle Buchungen an einer Stelle (Tausch/Admin, Shop,
      // Live-Geschenke gesendet/erhalten, Live-Extras). Jede Quelle einzeln
      // abgesichert, falls eine Tabelle in der Live-DB noch fehlt.
      const kind = (url.searchParams.get('kind') || '').trim().toLowerCase().replace(/-/g, '_') || null; // 96/5066
      // Snapshot 86 (KI6, 4057): unbekanntes kind lieferte eine
      // leere Liste wie "keine Buchungen", limit/offset/cursor
      // wurden still ignoriert (feste 200er-Liste).
      const TX_KINDS = ['exchange', 'admin_adjust', 'shop', 'live_gift_sent',
        'live_gift_received', 'live_extra', 'live_treasure', 'gift_sent', 'gift_received',
        'live_treasure_create', 'live_treasure_refund', 'live_subscription_received',
        'referral_reward', 'coin_refund']; // 147/10152 Ledger-Arten vollstaendig
      if ((kind && !TX_KINDS.includes(kind))
          || ['limit', 'offset', 'cursor', 'page'].some((f) => url.searchParams.has(f)))
        return fail(400, 'transactions_unsupported', 'Unbekannte Buchungsart oder Seitenangabe; die Liste zeigt fest die neuesten 200 Buchungen.');
      // 142/9668: wallet_transactions nach Ready gedroppt =
      // Verlauf dauerhaft partial/unavailable. Erst heilen
      // (Stand wird nie angefasst), dann ehrlich lesen.
      try { const wt142 = await first(env,
        "SELECT name FROM sqlite_master WHERE type='table' AND name='wallet_transactions'");
        if (!wt142) await ensureWalletTables(env, true);
      } catch { /* Quelle meldet unten ehrlich partial */ }
      // 93/4765: fehlende Quelle nicht als "keine Buchungen"
      // verkaufen - Teilstand ehrlich als partial melden.
      const unavailable = [];
      const src = async (name, sql, ...a) => {
        try { return await all(env, sql, ...a); }
        catch (e) { unavailable.push(name); return []; }
      };
      // Snapshot 47: kind-Filter in die Quellen druecken, sonst fallen
      // aeltere Buchungen der gesuchten Art hinter die 201er-Kappung
      // anderer Arten und fehlen trotz truncated-Hinweis ganz.
      const want = (...kinds) => !kind || kinds.includes(kind);
      let rows = kind
        ? await src('wallet', 'SELECT id,kind,coins_delta,diamonds_delta,coins_after,diamonds_after,created_at FROM wallet_transactions WHERE user_id=?1 AND kind=?2 ORDER BY id DESC LIMIT 201', user.id, kind)
        : await src('wallet', 'SELECT id,kind,coins_delta,diamonds_delta,coins_after,diamonds_after,created_at FROM wallet_transactions WHERE user_id=?1 ORDER BY id DESC LIMIT 201', user.id);
      const shop = want('shop') ? await src('shop', `SELECT id,'shop' AS kind,
        (CASE WHEN pay_currency='coins' THEN -price_amount ELSE 0 END)
          + (CASE WHEN grant_type='coins' THEN grant_amount ELSE 0 END) AS coins_delta,
        (CASE WHEN pay_currency='diamonds' THEN -price_amount ELSE 0 END)
          + (CASE WHEN grant_type='diamonds' THEN grant_amount ELSE 0 END) AS diamonds_delta,
        NULL AS coins_after,NULL AS diamonds_after,created_at,item_id AS detail
        FROM shop_purchases WHERE user_id=?1 AND applied=1 ORDER BY id DESC LIMIT 201`, user.id) : [];
      const sent = want('live_gift_sent') ? await src('live-gift', `SELECT id,'live_gift_sent' AS kind,-coins AS coins_delta,0 AS diamonds_delta,
        NULL AS coins_after,NULL AS diamonds_after,created_at,gift_name AS detail
        FROM live_gift_events WHERE sender_id=?1 AND applied=1 ORDER BY id DESC LIMIT 201`, user.id) : [];
      const recv = want('live_gift_received') ? await src('live-gift', `SELECT id,'live_gift_received' AS kind,0 AS coins_delta,diamonds AS diamonds_delta,
        NULL AS coins_after,NULL AS diamonds_after,created_at,gift_name AS detail
        FROM live_gift_events WHERE host_id=?1 AND applied=1 ORDER BY id DESC LIMIT 201`, user.id) : [];
      const extra = want('live_extra') ? await src('live-extra', `SELECT id,'live_extra' AS kind,-coins AS coins_delta,0 AS diamonds_delta,
        NULL AS coins_after,NULL AS diamonds_after,created_at,action AS detail
        FROM live_extra_charges WHERE user_id=?1 AND applied=1 ORDER BY id DESC LIMIT 201`, user.id) : [];
      // 142/9668: live_treasure_claims hat keine id-Spalte -
      // Verlauf war immer partial/unavailable. rowid ist die ID.
      const treasure = want('live_treasure') ? await src('treasure', `SELECT rowid AS id,'live_treasure' AS kind,coins AS coins_delta,
        0 AS diamonds_delta,NULL AS coins_after,NULL AS diamonds_after,created_at,
        'Schatztruhe' AS detail
        FROM live_treasure_claims WHERE user_id=?1 AND applied=1 ORDER BY rowid DESC LIMIT 201`, user.id) : [];
      // Snapshot 42: Geschenk-Events (0 Delta, Entitlement) und alte
      // Legacy-Admin-Anpassungen gehoeren auch in den Verlauf.
      const giftSent = want('gift_sent') ? await src('gift', `SELECT id,'gift_sent' AS kind,0 AS coins_delta,0 AS diamonds_delta,
        NULL AS coins_after,NULL AS diamonds_after,created_at,item_id AS detail
        FROM gift_events WHERE sender_id=?1 AND applied=1 ORDER BY id DESC LIMIT 201`, user.id) : [];
      const giftRecv = want('gift_received') ? await src('gift', `SELECT id,'gift_received' AS kind,0 AS coins_delta,0 AS diamonds_delta,
        NULL AS coins_after,NULL AS diamonds_after,created_at,item_id AS detail
        FROM gift_events WHERE receiver_id=?1 AND applied=1 ORDER BY id DESC LIMIT 201`, user.id) : [];
      // 147/10152: Legacy-Admin schreibt Claim UND Ledger-Zeile
      // (admin-adjust-<actor>-<key>) - ohne Dedupe stand dieselbe
      // Anpassung doppelt im Verlauf. Nur Alt-Zeilen ohne
      // Ledger-Eintrag zusaetzlich zeigen.
      const legacyAdj = want('admin_adjust') ? await src('admin', `SELECT id,'admin_adjust' AS kind,
        (CASE WHEN currency='coins' THEN delta ELSE 0 END) AS coins_delta,
        (CASE WHEN currency='diamonds' THEN delta ELSE 0 END) AS diamonds_delta,
        NULL AS coins_after,NULL AS diamonds_after,created_at,'Legacy' AS detail
        FROM admin_wallet_adjustments a WHERE a.target_user_id=?1 AND a.applied=1
          AND NOT EXISTS(SELECT 1 FROM wallet_transactions t
            WHERE t.user_id=a.target_user_id AND t.kind='admin_adjust'
              AND t.idempotency_key='admin-adjust-' || a.actor_id || '-' || a.idempotency_key)
        ORDER BY a.id DESC LIMIT 201`, user.id) : [];
      // Snapshot 45: Quelle je Zeile, IDs sind je Tabelle nur lokal
      // eindeutig ("Nr. 1" gaebe es sonst mehrfach in der Liste).
      const tag = (list, source) => list.map((r) => ({ ...r, source }));
      const sources = [rows, shop, sent, recv, extra, treasure, giftSent, giftRecv, legacyAdj];
      // Snapshot 47: eine Quelle mit 201 Zeilen heisst "es gibt aeltere",
      // auch wenn ein kind-Filter danach nur wenige Zeilen zeigt.
      const sourceTruncated = sources.some((l) => l.length > 200);
      rows = tag(rows, 'wallet').concat(tag(shop, 'shop'), tag(sent, 'live-gift'),
        tag(recv, 'live-gift'), tag(extra, 'live-extra'), tag(treasure, 'treasure'),
        tag(giftSent, 'gift'), tag(giftRecv, 'gift'), tag(legacyAdj, 'admin'))
        // Zeitformate mischen sich (ISO mit T vs. "YYYY-MM-DD HH:MM:SS"):
        // ohne Normalisierung sortiert T faelschlich vor Leerzeichen.
        .sort((a, b) => String(b.created_at || '').replace(' ', 'T')
          .localeCompare(String(a.created_at || '').replace(' ', 'T')) || (b.id - a.id));
      if (kind) rows = rows.filter(r => r.kind === kind);
      // Snapshot 46: Abschneiden ehrlich melden statt still kappen.
      const truncated = sourceTruncated || rows.length > 200;
      // 121/7564: Alt-Betraege nie roh (Text/Infinity brachen
      // Summen/JSON), Detail immer gesaeubert statt nur truthy.
      const txNum121 = (v) => {
        const n = typeof v === 'number' ? v
          : (typeof v === 'string'
            && /^[+-]?(\d+(\.\d*)?|\.\d+)([eE][+-]?\d+)?$/.test(v.trim())
            ? Number(v) : NaN);
        return Number.isFinite(n) && Math.abs(n) <= Number.MAX_SAFE_INTEGER
          ? n : null;
      };
      rows = rows.slice(0, 200).map((r) => ({ id: r.id, source: r.source,
        kind: safeAltKind(r.kind),
        coins_delta: txNum121(r.coins_delta),
        diamonds_delta: txNum121(r.diamonds_delta),
        coins_after: r.coins_after == null ? null : txNum121(r.coins_after),
        diamonds_after: r.diamonds_after == null ? null : txNum121(r.diamonds_after),
        created_at: r.created_at,
        ...(r.detail ? { detail: safeTxDetail(r.detail) } : {}) }));
      return json(200, { ok: true, transactions: rows, truncated,
        ...(unavailable.length ? { partial: true,
          unavailable_sources: [...new Set(unavailable)] } : {}) });
    }
    if (path === '/api/wallet/exchange' && method === 'POST') return await walletExchange(env, req, user, body);
    if (path === '/api/report' && method === 'POST') return await createReport(env, req, user, body);
    // Spielraeume ohne Live: nur registrierte, verifizierte 18+ Nutzer
    // (Session oben + Sperr-Gate im Router).
    if (path === '/api/game-rooms' || path.startsWith('/api/game-rooms/')) return await gameRooms(env, req, user, body, path, method, url);

    // 103 Support: Bug-Reports schreiben + eigene sehen.
    if (path === '/api/support/bug-reports' && method === 'POST')
      return await createBugReport(env, user, body);
    if (path === '/api/support/bug-reports' && method === 'GET') {
      // 122/7666: ?status=/limit= wurden still ignoriert und
      // die volle Liste gezeigt (Fake-Filter).
      if ([...url.searchParams.keys()].some((k) => k !== 'before_id'))
        return fail(400, 'field_unsupported', 'Diese Angabe gibt es bei deinen Bug-Meldungen nicht; die Liste zeigt neueste zuerst.');
      const cursor120 = supportCursor120(url); // 120/7464
      if (cursor120.error)
        return fail(400, 'invalid_cursor', 'Ungültiger Meldungs-Cursor.');
      await ensureSupportTables(env);
      const rows = cursor120.id
        ? await all(env,
          `SELECT b.*,u.username,u.display_name,u.is_test_bot FROM support_bug_reports b
           LEFT JOIN users u ON u.id=b.user_id WHERE b.user_id=?1 AND b.id<?2
           ORDER BY b.id DESC LIMIT 101`, user.id, cursor120.id)
        : await all(env,
          `SELECT b.*,u.username,u.display_name,u.is_test_bot FROM support_bug_reports b
           LEFT JOIN users u ON u.id=b.user_id WHERE b.user_id=?1
           ORDER BY b.id DESC LIMIT 101`, user.id);
      const page120 = rows.slice(0, 100);
      return json(200, { ok: true, truncated: rows.length > 100,
        next_before_id: rows.length > 100 && page120.length
          ? page120[page120.length - 1].id : null,
        bug_reports: page120.map(supportView) });
    }

    // 112/6665: Dating-Match-Chat (Voice-only) + Anruf-Signale.
    const datingMatchRoute = /^\/api\/(?:dating\/)?matches\/(\d+)\/(voice|chat|dm|text|message|messages|antwort|antworten|reply|replies|nachricht|nachrichten|textnachricht|chatnachricht|privatnachricht|direktnachricht|kurznachricht|beitrag|kommentar|kommentare|comment|comments|kommentieren|posten|schreiben|chatten|texten|schriftlich|kurzmitteilung|note|notiz|tippen|typing|tastatur|keyboard|sms|txt|texting|call\/signal|call\/signals|location|standort)$/.exec(path); // 120/7488, 126/8085 dm/kommentar/chatten/note
    if (datingMatchRoute)
      return await datingMatch112(env, user, Number(datingMatchRoute[1]),
        datingMatchRoute[2], method, body, url, req); // 114 ETag

    // moderation (moderator+) and admin (admin+); invisible to everyone else
    if (path.startsWith('/api/moderation/') || path.startsWith('/api/admin/')) {
      const isAdminArea = path.startsWith('/api/admin/');
      // Snapshot 72 (KI7): Admin-Bereich nur MrFlammenfurz, Reports moderator+.
      // Snapshot 88: Admin-Modus AUS = kein Admin-/Moderationsbereich.
      if (ROLES[roleOf(user)] >= ROLES.admin && !adminModeOn(user)) return fail(404, 'not_found', 'Nicht gefunden.');
      if (isAdminArea ? ROLES[roleOf(user)] < ROLES.admin : !requireRole(user, 'moderator')) return fail(404, 'not_found', 'Nicht gefunden.');

      if (path === '/api/moderation/reports' && method === 'GET') {
        // Snapshot 62 (KI8, 1676): Admin-/Mod-Lesezugriffe waren
        // ungedrosselt - grosszuegig, Panel laedt mehrere auf einmal.
        if (!(await rateOk(env, user, `admin-read:${user.id}`, 120, 60)))
          return fail(429, 'rate_limited', 'Zu viele Anfragen in kurzer Zeit. Bitte kurz warten.', { retry_after_seconds: 60 }); // 125/7955
        // 142/9661: reports-Drop heilen statt Liste dauerhaft 503.
        try { const rp142 = await first(env,
          "SELECT name FROM sqlite_master WHERE type='table' AND name='reports'");
          if (!rp142) await ensureAuthTables(env, true);
        } catch { /* Query unten meldet ehrlich */ }
        const rows = await all(env,
          `SELECT r.id,r.reason,r.details,r.context,r.target_type,r.target_id,r.status,r.created_at,
                  rep.username AS reporter, tgt.username AS target,
                  rep.is_test_bot AS reporter_is_bot,
                  tgt.is_test_bot AS target_is_bot
           FROM reports r JOIN users rep ON rep.id=r.reporter_id
           LEFT JOIN users tgt ON tgt.id=COALESCE(r.target_user_id,r.reported_id)
           WHERE lower(trim(r.status))='open' ORDER BY r.id DESC LIMIT 201`); // 96/5067 Alt-'Open'
        return json(200, { ok: true, truncated: rows.length > 200,
          reports: rows.slice(0, 200).map((r) => ({ id: r.id,
            created_at: r.created_at, // 121/7566 Feld-Allowlist + Bot-Flag
            reporter_is_test_bot: strictFlag(r.reporter_is_bot),
            target_is_test_bot: strictFlag(r.target_is_bot),
            reason: safeAltText(r.reason, 300, 'Meldung', 'profile'),
            details: safeAltText(r.details, 1000, '', 'profile'),
            context: ['dating', 'chat', 'profile'].includes(r.context) ? r.context : 'profile',
            target_type: safeAltKind(r.target_type),
            target_id: r.target_id == null ? null : safeAltText(r.target_id, 80, '', 'profile'),
            status: ['open', 'reviewing', 'actioned', 'dismissed'].includes(String(r.status || '').trim().toLowerCase()) ? String(r.status).trim().toLowerCase() : 'open', // 96/5067
            reporter: safeAltUsername(r.reporter), target: r.target ? safeAltUsername(r.target) : null })) });
      }
      const reportMatch = /^\/api\/moderation\/reports\/(\d+)\/resolve$/.exec(path);
      if (reportMatch && method === 'POST') {
        // Snapshot 54 (KI8): Resolve teilt das Admin-Aktions-Limit.
        if (!(await rateOk(env, user, `admin-action:${user.id}`, 60, 60))) return fail(429, 'rate_limited', 'Zu viele Aktionen in kurzer Zeit.');
        // Schema-CHECK kennt nur open/reviewing/actioned/dismissed.
        // Snapshot 48: ungueltiger Status ehrlich 400 statt still als
        // 'actioned' zu schliessen (Tippfehler = falsche Entscheidung).
        if (!['actioned', 'dismissed'].includes(body.status)) {
          return fail(400, 'invalid_status', 'Bitte erledigt oder verworfen wählen.');
        }
        // Snapshot 85 (KI8, 3974/3977): ban_user/delete_content/
        // warn_user wurden still ignoriert - nur die Meldung
        // wurde geschlossen, niemand gesperrt/verwarnt.
        if (body.ban_user === true || body.ban === true || body.delete_content === true
            || body.warn_user === true || body.warn === true || body.notify_user === true)
          return fail(400, 'report_resolve_unsupported', 'Hier wird nur die Meldung geschlossen; Sperren, Löschen oder Verwarnen geht getrennt über die Nutzerverwaltung. Die Meldung bleibt offen.');
        const status = body.status;
        if (!Number.isSafeInteger(Number(reportMatch[1])))
          return fail(409, 'already_closed', 'Diese Meldung ist schon geschlossen.');
        const r = await run(env, "UPDATE reports SET status=?1, resolved_at=?2, resolved_by=?3 WHERE id=?4 AND lower(trim(status))='open'", // 96/5067
          status, nowIso(), user.id, Number(reportMatch[1]));
        if (!r.meta?.changes) return fail(409, 'already_closed', 'Diese Meldung ist schon geschlossen.');
        const auditLogged = await auditSafe(env, user, 'report_resolve', null, { report_id: Number(reportMatch[1]), status });
        return json(200, { ok: true, audit_logged: auditLogged });
      }
      if (!isAdminArea) return fail(404, 'not_found', 'Nicht gefunden.');

      // 133 Zusatz: 🤖 TEST-Dating nur Haupt-Admin (Gate oben
      // 404 fuer alle anderen, Funktion prueft selbst erneut).
      if (path === '/api/admin/dating-test'
          || path.startsWith('/api/admin/dating-test/'))
        return await datingTest133(env, user, method, path, body, url);
      // 103 Support im Admin-Bereich + Test-Bots anlegen.
      if (path === '/api/admin/test-bots/seed' && method === 'POST')
        return await seedTestBots(env, user, body, url); // 140/9466
      // 105: Bots sehen + loeschen, nur Haupt-Admin/Modus (Gate oben).
      if (path === '/api/admin/test-bots' && method === 'GET')
        return await listTestBots(env, user, url); // 140/9466
      if (path === '/api/admin/test-bots/delete' && method === 'POST')
        return await deleteTestBots(env, user, body, url); // 140/9466
      if (path === '/api/admin/support/bug-reports' && method === 'GET') {
        if (!mainAdminModeOk117(user)) return fail(404, 'not_found', 'Nicht gefunden.'); // 117/7166
        // 122/7666: unbekannte Filter (q/user_id/limit) ehrlich
        // 400 statt still ungefilterte Liste.
        if ([...url.searchParams.keys()].some((k) =>
          !['status', 'category', 'before_id'].includes(k)))
          return fail(400, 'field_unsupported', 'Filter gibt es nur als status, category und before_id.');
        await ensureSupportTables(env);
        const statusRaw = (url.searchParams.get('status') || '').trim();
        const status = statusRaw ? supportStatusKey(statusRaw) : '';
        if (statusRaw && !status)
          return fail(400, 'invalid_status', 'Status: open, reviewing, fixed oder closed.');
        // 112/6662: Kategorie-Filter + ehrliche Status-Zaehler
        // fuer die Admin-Liste (Alt-Schreibweisen zaehlen mit).
        const categoryRaw = (url.searchParams.get('category') || '').trim();
        const category = categoryRaw ? supportCatKey(categoryRaw) : '';
        if (categoryRaw && !category)
          return fail(400, 'invalid_category',
            'Kategorie: ' + SUPPORT_CATEGORIES.join(', ') + '.');
        // 120/7463: Leerzeichen-/Bindestrich-Altformen zaehlen
        // im Filter wie in supportCatKey/status_counts (sonst
        // zaehlte 'Wallet Shop' mit, war aber unauffindbar).
        const categorySql = { bug: "lower(trim(b.category)) IN ('bug','fehler','fehlerbericht','fehler bericht','fehler-bericht')",
          login: "lower(trim(b.category)) IN ('login','anmeldung','konto','account','anmeldung_konto','anmeldung konto','anmeldung-konto')",
          wallet: "lower(trim(b.category)) IN ('wallet','shop','guthaben','premium','abo','zahlung','payment','wallet_shop','wallet shop','wallet-shop')",
          live: "lower(trim(b.category)) IN ('live','lives')",
          chat: "lower(trim(b.category)) IN ('chat','chats','dating')",
          spiele: "lower(trim(b.category)) IN ('spiele','games','game','spiel')",
          profil: "lower(trim(b.category)) IN ('profil','profile')",
          fehlerdatei: "(lower(trim(b.category)) IN ('fehlerdatei','fehlerliste','fehler_datei','fehler_liste','fehler-liste','fehler-datei','fehler datei','fehler liste','errorlog','error_log','error-log','fehlerlog','fehler_log','fehler-log') OR lower(trim(b.title)) LIKE 'fehlerdatei%' OR lower(trim(b.title)) LIKE 'fehlerliste%' OR lower(trim(b.title)) LIKE 'flivanto fehlerdatei%' OR lower(trim(b.description)) LIKE 'flivanto fehlerdatei%')", // 139/9369, 144/145 Altformen+Titel/Kopf
          sonstiges: "lower(trim(b.category)) IN ('sonstiges','sonstige','other')" }[category];
        /* 108/6258: Alt-Status in DB ('Open'/'pending') zaehlt
           zum kanonischen Filter, nicht unsichtbar. */
        const statusSql = { open: "lower(trim(b.status)) IN ('open','offen','new','neu')",
          reviewing: "lower(trim(b.status)) IN ('reviewing','pending','in_progress','in-progress','in progress','in_review','in-review','in review','in_bearbeitung','in-bearbeitung','in bearbeitung','wird_geprueft','wird-geprueft','wird geprüft','wird_geprüft','in_pruefung','in-prüfung','in prüfung','in_prüfung','pending_review','pending-review','pending review','awaiting_review','awaiting-review','awaiting review')",
          fixed: "lower(trim(b.status)) IN ('fixed','done','resolved','behoben','erledigt','fertig')",
          closed: "lower(trim(b.status)) IN ('closed','geschlossen','abgeschlossen')" }[status]; /* 110/6458+120/7463 */
        const cursor120 = supportCursor120(url); // 120/7464
        if (cursor120.error)
          return fail(400, 'invalid_cursor', 'Ungültiger Meldungs-Cursor.');
        const where112 = [status ? statusSql : null,
          category ? categorySql : null,
          cursor120.id ? `b.id < ${cursor120.id}` : null].filter(Boolean);
        const rows = await all(env,
          `SELECT b.*,u.username,u.display_name,u.is_test_bot FROM support_bug_reports b
           LEFT JOIN users u ON u.id=b.user_id
           ${where112.length ? 'WHERE ' + where112.join(' AND ') : ''}
           ORDER BY b.id DESC LIMIT 201`);
        const countRows = await all(env,
          'SELECT status,COUNT(*) AS n FROM support_bug_reports GROUP BY status')
          .catch(() => []);
        const statusCounts = { open: 0, reviewing: 0, fixed: 0, closed: 0, unknown: 0 };
        for (const c of countRows)
          statusCounts[supportStatusKey(c.status) || 'unknown'] += Number(c.n) || 0;
        // 153/12172: 50 Bot-Seed-Meldungen machten 'offen'
        // wie echte Nutzer-Meldungen - Bot-Anteil ehrlich
        // getrennt ausweisen (gesamt bleibt status_counts).
        const botCountRows = await all(env,
          `SELECT b.status,COUNT(*) AS n FROM support_bug_reports b
           JOIN users u ON u.id=b.user_id
           WHERE ${FLAG_SQL('u.is_test_bot')} GROUP BY b.status`)
          .catch(() => null);
        const statusCountsBots = botCountRows === null ? null
          : { open: 0, reviewing: 0, fixed: 0, closed: 0, unknown: 0 };
        if (statusCountsBots) for (const c of botCountRows)
          statusCountsBots[supportStatusKey(c.status) || 'unknown'] += Number(c.n) || 0;
        const page120 = rows.slice(0, 200);
        return json(200, { ok: true, truncated: rows.length > 200,
          next_before_id: rows.length > 200 && page120.length
            ? page120[page120.length - 1].id : null, // 120/7464
          status_counts: statusCounts,
          status_counts_test_bots: statusCountsBots,
          bug_reports: page120.map(supportView) });
      }
      const supportStatusMatch = /^\/api\/admin\/support\/bug-reports\/(\d+)\/status$/.exec(path);
      if (supportStatusMatch && method === 'POST') {
        if (!mainAdminModeOk117(user)) return fail(404, 'not_found', 'Nicht gefunden.'); // 117/7166
        const wantStatus = supportStatusKey(body.status); /* 108/6258 */
        // 153/12176: Riesen-ID wurde per Number() gerundet
        // (falsche/keine Meldung) - nur sichere ID, Echo mit ID.
        const statusId153 = Number(supportStatusMatch[1]);
        if (!wantStatus || hasForeignField(body, ['status'])
            || !Number.isSafeInteger(statusId153) || statusId153 <= 0)
          return fail(400, 'invalid_status', 'Status: open, reviewing, fixed oder closed. Es wurde nichts geändert.');
        await ensureSupportTables(env);
        const r = await run(env,
          'UPDATE support_bug_reports SET status=?1,updated_at=?2 WHERE id=?3',
          wantStatus, nowIso(), statusId153);
        if (!r.meta?.changes) return fail(404, 'not_found', 'Bug-Meldung nicht gefunden.');
        try { await audit(env, user, 'support_bug_status', null,
          { bug_report_id: statusId153, status: wantStatus }); } catch { /* egal */ }
        return json(200, { ok: true, id: statusId153, status: wantStatus });
      }
      // 106: Meldungen loeschen, nur Haupt-Admin (Gate oben +
      // isMainAdmin in deleteSupportReports). Einzel per POST
      // .../delete oder DELETE ..., mehrere per Bulk-POST.
      const supportDeleteMatch = /^\/api\/admin\/support\/bug-reports\/(\d+)\/delete$/.exec(path);
      if (supportDeleteMatch && method === 'POST') {
        if (hasForeignField(body, []))
          return fail(400, 'field_unsupported', 'Diese Angabe gibt es hier nicht. Es wurde nichts gelöscht.');
        return await deleteSupportReports(env, user, [Number(supportDeleteMatch[1])]);
      }
      const supportDeleteIdMatch = /^\/api\/admin\/support\/bug-reports\/(\d+)$/.exec(path);
      if (supportDeleteIdMatch && method === 'DELETE')
        return await deleteSupportReports(env, user, [Number(supportDeleteIdMatch[1])]);
      if (path === '/api/admin/support/bug-reports/delete' && method === 'POST') {
        if (hasForeignField(body, ['ids', 'id']))
          return fail(400, 'field_unsupported', 'Nur ids (Liste) oder id geht hier. Es wurde nichts gelöscht.');
        const ids = Array.isArray(body.ids) ? body.ids
          : (body.id !== undefined ? [body.id] : []);
        return await deleteSupportReports(env, user, ids);
      }
      // 146 Zusatz Admin: KPI/Live/Flags/Retention/Fehler-Monitoring
      // 153/12211: ausdruecklich nur Haupt-Admin + Modus AN
      // (Defense in Depth, Gate oben gibt sonst 404 versteckt).
      if (['/api/admin/kpi','/api/admin/overview','/api/admin/live',
           '/api/admin/feature-flags','/api/admin/retention',
           '/api/admin/retention/run','/api/admin/error-monitoring',
           '/api/admin/security']
          .includes(path) && !mainAdminModeOk117(user))
        return fail(404, 'not_found', 'Nicht gefunden.');
      if (path === '/api/admin/kpi' && method === 'GET') {
        // 155/12929: ~24 DB-Zaehler, gleiches Lese-Limit wie
        // Overview/Security (war ungedrosselt).
        if (!(await rateOk(env, user, `admin-read:${user.id}`, 120, 60)))
          return fail(429, 'rate_limited', 'Zu viele Anfragen in kurzer Zeit. Bitte kurz warten.', { retry_after_seconds: 60 });
        return await adminKpi146(env);
      }
      if (path === '/api/admin/security' && method === 'GET') {
        if (!(await rateOk(env, user, `admin-read:${user.id}`, 120, 60)))
          return fail(429, 'rate_limited', 'Zu viele Anfragen in kurzer Zeit. Bitte kurz warten.', { retry_after_seconds: 60 });
        return await adminSecurity154(env, user);
      }
      if (path === '/api/admin/live' || path.startsWith('/api/admin/live/'))
        return await adminLive146(env, user, method, path, body);
      if (path === '/api/admin/feature-flags' && ['GET', 'POST'].includes(method))
        return await adminFlags146(env, user, method, body);
      if (path === '/api/admin/retention' && method === 'GET')
        return json(200, { ok: true, retention: RETENTION146 });
      if (path === '/api/admin/retention/run' && method === 'POST')
        return await retentionRun146(env, user);
      if (path === '/api/admin/error-monitoring' && method === 'GET')
        return await adminErrorMonitoring146(env);
      if (path === '/api/admin/overview' && method === 'GET') {
        if (!(await rateOk(env, user, `admin-read:${user.id}`, 120, 60)))
          return fail(429, 'rate_limited', 'Zu viele Anfragen in kurzer Zeit. Bitte kurz warten.', { retry_after_seconds: 60 }); // 125/7955
        const stats = await first(env,
          `SELECT (SELECT COUNT(*) FROM users) AS users,
                  (SELECT COUNT(*) FROM users WHERE ${FLAG_SQL('is_test_bot')}) AS test_bots,
                  (SELECT COUNT(*) FROM users WHERE NOT ${FLAG_SQL('is_test_bot')}) AS users_without_test_bots,
                  (SELECT COUNT(*) FROM users WHERE ${VERIFIED_SQL('email_verified_at')}) AS verified,
                  (SELECT COUNT(*) FROM users WHERE ${FLAG_SQL('is_banned')}) AS banned,
                  -- 122/7667: 50 Bots verfaelschten verified/banned
                  -- als echte Nutzerzahlen in der Uebersicht.
                  (SELECT COUNT(*) FROM users WHERE ${VERIFIED_SQL('email_verified_at')}
                    AND NOT ${FLAG_SQL('is_test_bot')}) AS verified_without_test_bots,
                  (SELECT COUNT(*) FROM users WHERE ${FLAG_SQL('is_banned')}
                    AND NOT ${FLAG_SQL('is_test_bot')}) AS banned_without_test_bots,
                  (SELECT COUNT(*) FROM reports r JOIN users ru ON ru.id=r.reporter_id
                    WHERE lower(trim(r.status)) IN ('open','offen','new','neu')
                      AND NOT ${FLAG_SQL('ru.is_test_bot')}) AS open_reports, /* 149/10369 Bot/Alt-Status */
                  (SELECT COUNT(*) FROM sessions JOIN users su ON su.id=sessions.user_id
                    WHERE NOT ${FLAG_SQL('su.is_test_bot')} AND (julianday(expires_at)>julianday('now')
                    OR (trim(CAST(expires_at AS TEXT)) GLOB '[0-9]*'
                        AND trim(CAST(expires_at AS TEXT)) NOT GLOB '*[^0-9]*'
                        AND ((CAST(expires_at AS INTEGER)>CAST(strftime('%s','now') AS INTEGER)
                             AND CAST(expires_at AS INTEGER)<100000000000)
                          OR CAST(expires_at AS INTEGER)/1000>CAST(strftime('%s','now') AS INTEGER)))
                    OR (CAST(expires_at AS TEXT) GLOB '[0-9][0-9].[0-9][0-9].[0-9][0-9][0-9][0-9]*'
                        AND julianday(substr(expires_at,7,4)||'-'||substr(expires_at,4,2)||'-'||substr(expires_at,1,2))>julianday('now')))
                  ) AS active_sessions`); /* 149 Bots nicht als aktive Nutzer */ // 96/5067+5070 ehrliche Zaehler, korrupt nie aktiv
        // Snapshot 55 (KI8): wie Health emailReady statt nur
        // emailConfigured (ungueltige APP_ORIGIN = nicht bereit).
        // Snapshot 98 Folgeauftrag: Firewall-Status nur hier im
        // Admin-Panel und nur fuer MrFlammenfurz mit Admin-Modus AN
        // (sonst Feld weglassen, kein Badge/Oracle). Zaehler +
        // letzte 5 Blockaden nur Kategorie/Routenklasse/Zeit/
        // IP-Hash, nie rohe IP/Suchtext. Lesefehler = Feld weg,
        // Uebersicht bricht nie.
        const firewall = isMainAdmin(user) && adminModeOn(user)
          ? await firewallStatus(env).catch(() => null) : null;
        return json(200, { ok: true, stats, email_verification: emailReady(env), real_money_topup_enabled: false,
          premium_extras_only: true, premium_required_for_basic: false,
          ...(firewall ? { firewall } : {}) });
      }
      if (path === '/api/admin/users' && method === 'GET') {
        // Snapshot 62 (KI8, 1676): LIKE-Vollsuche eigenes Limit.
        if (!(await rateOk(env, user, `admin-users-search:${user.id}`, 60, 60)))
          return fail(429, 'rate_limited', 'Zu viele Suchen in kurzer Zeit. Bitte kurz warten.');
        // Escape LIKE wildcards: q is a literal search, not a pattern.
        // 139/9365: search= wurde still ignoriert (ungefilterte
        // Liste als Fake-Suchergebnis). Alias echt, Unbekannt 400.
        if ([...url.searchParams.keys()].some((k) => !['q', 'search'].includes(k)))
          return fail(400, 'field_unsupported', 'Suche geht nur mit q oder search.');
        const qRaw139 = url.searchParams.get('q') ?? url.searchParams.get('search') ?? '';
        if (url.searchParams.get('q') !== null
            && url.searchParams.get('search') !== null
            && norm(url.searchParams.get('q')) !== norm(url.searchParams.get('search')))
          return fail(400, 'field_unsupported', 'Bitte nur einen Suchbegriff angeben.');
        const q = `%${norm(qRaw139).slice(0, 80).replace(/[%_\\]/g, '\\$&')}%`;
        const rows = await all(env,
          `SELECT * FROM users WHERE ${NORM_SQL('username')} LIKE ?1 ESCAPE '\\' OR lower(COALESCE(display_name,'')) LIKE ?1 ESCAPE '\\' ORDER BY id DESC LIMIT 101`, q); // 97/5161
        return json(200, { ok: true, truncated: rows.length > 100,
          users: rows.slice(0, 100).map((u) => adminUserView(u, user)) });
      }
      if (path === '/api/admin/audit' && method === 'GET') {
        if (!(await rateOk(env, user, `admin-read:${user.id}`, 120, 60)))
          return fail(429, 'rate_limited', 'Zu viele Anfragen in kurzer Zeit. Bitte kurz warten.', { retry_after_seconds: 60 }); // 125/7955
        // Akteur nur innerhalb des Admin-Panels (nie oeffentlich).
        const rows = await all(env,
          `SELECT a.*, u.username AS actor_username FROM admin_audit a
           LEFT JOIN users u ON u.id = a.actor_id ORDER BY a.id DESC LIMIT 201`);
        return json(200, { ok: true, truncated: rows.length > 200,
          // 93/4770: Feld-Allowlist statt ...a (kein Leak kuenftiger
          // Spalten wie IP/UA, auch nicht ins Admin-Panel).
          audit: rows.slice(0, 200).map((a) => ({ id: a.id,
            actor_id: a.actor_id, target_user_id: a.target_user_id ?? null,
            created_at: a.created_at, action: safeAltKind(a.action),
            details: safeAuditDetails(a.details),
            actor_username: a.actor_username ? safeAltUsername(a.actor_username) : null })) });
      }
      const actionMatch = /^\/api\/admin\/users\/(\d+)\/(ban|unban|role|wallet-adjust)$/.exec(path);
      if (actionMatch && method === 'POST') {
        const { target, error } = await adminTarget(env, user, actionMatch[1]);
        if (error) return error;
        if (!(await rateOk(env, user, `admin-action:${user.id}`, 60, 60))) return fail(429, 'rate_limited', 'Zu viele Admin-Aktionen in kurzer Zeit.');
        const action = actionMatch[2];
        // Snapshot 85 (KI8, 3974/3977): Befristung/Inhalte loeschen/
        // Benachrichtigen/Wiederherstellen wurden still ignoriert -
        // Sperre galt dauerhaft ohne Loeschung, Rang ohne Ablauf.
        if (action === 'ban' && (['duration', 'duration_days', 'duration_hours', 'expires_at', 'until_at'].some((f) => body[f] !== undefined && body[f] !== null)
            || body.delete_content === true || body.delete_videos === true || body.notify_user === true || body.notify === true))
          return fail(400, 'admin_ban_unsupported', 'Sperren gilt dauerhaft ohne Inhalte-Löschen oder Benachrichtigung; Befristung gibt es hier nicht. Es wurde nichts gesperrt.');
        if (action === 'unban' && (body.restore_content === true || body.restore === true || body.notify_user === true || body.notify === true))
          return fail(400, 'admin_unban_unsupported', 'Entsperren stellt keine Inhalte wieder her und benachrichtigt niemanden. Es wurde nichts geändert.');
        if (action === 'role' && (['expires_at', 'duration', 'duration_days', 'until_at'].some((f) => body[f] !== undefined && body[f] !== null)
            || body.temporary === true))
          return fail(400, 'admin_role_unsupported', 'Ein Rang gilt ohne Ablauf; befristete Ränge gibt es nicht. Es wurde nichts geändert.');
        // Snapshot 86 (KI6, 4060): delete_sessions:false (Sitzungen
        // wurden trotzdem geloescht), clear_strikes/warnings beim
        // Entsperren (blieben bestehen) und notify beim Rangwechsel
        // wurden still ignoriert.
        if ((action === 'ban' && body.delete_sessions === false)
            || (action === 'unban' && (body.clear_strikes === true || body.clear_warnings === true || body.reset_warnings === true))
            || (action === 'role' && (body.notify_user === true || body.notify === true)))
          return fail(400, 'admin_action_unsupported', 'Sperren meldet immer alle Geräte ab, Entsperren löscht keine Verwarnungen und Rangwechsel benachrichtigt niemanden. Es wurde nichts geändert.');
        // 92/4668: unbekannte Angaben (is_admin/premium/wallet/...)
        // ehrlich ablehnen statt still zu ignorieren (Fake-Erfolg).
        const ACTION_FIELDS = {
          ban: ['reason'], unban: [], role: ['role'],
          'wallet-adjust': ['coins_delta', 'diamonds_delta', 'idempotency_key', 'reason',
            'coins', 'diamonds', 'set_coins', 'set_diamonds', 'balance',
            'target_coins', 'target_diamonds', 'notify_user', 'notify'], // spezifische Ablehnung unten
        };
        if (Object.keys(body).some((k) => !ACTION_FIELDS[action].includes(k)))
          return fail(400, 'admin_field_unsupported', 'Diese Angabe gibt es bei dieser Aktion nicht. Es wurde nichts geändert.');
        if (action === 'ban') {
          if (target.id === user.id) return fail(403, 'self_ban', 'Du kannst dich nicht selbst sperren.');
          // Snapshot 69 (KI8, 2376): erneutes Sperren war Fake-Erfolg,
          // ueberschrieb den Sperrgrund (mit leer) und auditierte erneut.
          if (strictFlag(target.is_banned)) return fail(409, 'already_banned', 'Dieses Konto ist schon gesperrt.');
          // Snapshot 79 (KI8, 3374): reason:123 sperrte still ohne
          // Grund statt ehrlich abzulehnen (strikte Typen).
          if (body.reason !== undefined && body.reason !== null && !isStr(body.reason))
            return fail(400, 'invalid_reason', 'Sperrgrund bitte als Text eingeben. Es wurde nichts gesperrt.');
          const banReason = safeAltText(isStr(body.reason) ? body.reason : '', 200, '', 'profile');
          const banUpd = await run(env, 'UPDATE users SET is_banned=1, ban_reason=?1 WHERE id=?2', banReason, target.id);
          if (!banUpd.meta?.changes) return fail(409, 'account_gone', 'Konto nicht mehr vorhanden. Es wurde nichts gesperrt.'); // 90/4469
          // Sitzungen weg best-effort: Bann steht schon, das Gate
          // blockiert Alt-Sitzungen ohnehin (nur /api/me + Logout).
          try { await run(env, 'DELETE FROM sessions WHERE user_id=?1', target.id); } catch { /* Gate greift */ }
        } else if (action === 'unban') {
          if (!strictFlag(target.is_banned) && !presentTs(target.suspended_until))
            return fail(409, 'not_banned', 'Dieses Konto ist nicht gesperrt.');
          const unbanUpd = await run(env, 'UPDATE users SET is_banned=0, ban_reason=NULL WHERE id=?1', target.id);
          if (!unbanUpd.meta?.changes) return fail(409, 'account_gone', 'Konto nicht mehr vorhanden. Es wurde nichts geändert.'); // 90/4469
          // Snapshot 52 (KI7): Entsperren muss auch eine laufende
          // Strike-Sperre aufheben, sonst bleibt das Konto gesperrt.
          try { await run(env, 'UPDATE users SET suspended_until=NULL, suspension_kind=NULL WHERE id=?1', target.id); } catch { /* Spalten legt Router an */ }
        } else if (action === 'role') {
          const role = isStr(body.role) ? (roleNorm({ role: body.role }) || '') : ''; // 95/4967+96/5067 jede Schreibweise
          // Snapshot 89: Admin-Eintrag in der DB nur Haupt-Admin
          // MrFlammenfurz, andere bekommen Admin nie (auch nicht von
          // ihm vergeben). Setzbar sind nur user/moderator; ein
          // Alt-'admin'-Eintrag wird dabei bereinigt (is_admin=0).
          if (!['user', 'moderator', 'admin', 'superadmin'].includes(role)) return fail(400, 'invalid_role', 'Ungültiger Rang.');
          if (isMainAdminName(target)) return fail(403, 'main_admin_protected', 'Haupt-Admin ist geschützt.'); // 153/12204
          if (role === 'admin' || role === 'superadmin')
            return fail(403, 'admin_only_main_admin', 'Admin ist nur Haupt-Admin MrFlammenfurz. Andere bekommen keinen Admin-Rang. Es wurde nichts geändert.'); // 96/5067
          // 122/7667: Test-Bot nie Moderator (Bot-Rolle ist
          // immer user, Status-ready prueft das; Moderations-
          // Rechte fuer einen Test-Account sind ein Leck).
          if (strictFlag(target.is_test_bot) && role !== 'user')
            return fail(403, 'test_bot_role_user_only', 'Test-Bots bleiben immer normale Nutzer ohne Rang. Es wurde nichts geändert.');
          if (ROLES[role] >= ROLES[roleOf(user)]) return fail(403, 'rank_too_low', 'Rang zu hoch.');
          if (target.id === user.id && ROLES[role] < ROLES[roleOf(user)]) return fail(403, 'self_demote', 'Du kannst dich nicht selbst herabstufen.');
          // 90/4462+4469: "unveraendert" nur bei exakt sauberem
          // DB-Stand - ein Alt-'admin'/Flag an fremdem Konto (effektiv
          // hoechstens Moderator) muss hier bereinigbar sein, sonst
          // blockierte role_unchanged die Bereinigung fuer immer.
          if (target.role === role && !strictFlag(target.is_admin)
              && !strictFlag(target.is_main_admin))
            return fail(409, 'role_unchanged', 'Dieser Rang ist schon gesetzt.');
          // Flags mit bereinigen, sonst bliebe ein degradierter Admin
          // in einem anderen Backend ueber das Flag weiter Admin.
          // Setzbar ist nur user/moderator (admin oben abgelehnt).
          const roleUpd = await run(env,
            'UPDATE users SET role=?1, is_admin=0, is_main_admin=0 WHERE id=?2', role, target.id);
          if (!roleUpd.meta?.changes) return fail(409, 'account_gone', 'Konto nicht mehr vorhanden. Es wurde nichts geändert.');
        } else if (action === 'wallet-adjust') {
          const coinsDelta = typeof body.coins_delta === 'number' ? body.coins_delta : (body.coins_delta == null ? 0 : NaN);
          const diamondsDelta = typeof body.diamonds_delta === 'number' ? body.diamonds_delta : (body.diamonds_delta == null ? 0 : NaN);
          // Snapshot 99: keine 1e12-Kappe - Admin-Abzug darf den
          // vollen Stand bis auf 0 abbuchen (nie negativ, atomar).
          if (!Number.isFinite(coinsDelta) || !Number.isFinite(diamondsDelta)
              || Math.abs(coinsDelta) > Number.MAX_SAFE_INTEGER
              || Math.abs(diamondsDelta) > Number.MAX_SAFE_INTEGER
              || (!coinsDelta && !diamondsDelta)
              // 139/9368: Coins ganzzahlig wie Legacy 138,
              // Diamanten-Bruch bis exakt 0 bleibt erlaubt.
              || !Number.isSafeInteger(coinsDelta)) {
            return fail(400, 'invalid_amount', 'Ungültiger Betrag. Coins bitte als ganze Zahl, Diamanten dürfen Bruch sein. Es wurde nichts gebucht.');
          }
          // Snapshot 86 (KI6, 4059): absolute Zielstaende (coins/
          // set_coins/balance) wurden still ignoriert und nur das
          // Delta gebucht - ein "Setzen" (auch unter den Haupt-
          // Admin-Gesamtwert-Floor) gibt es nicht, nur Delta.
          if (['coins', 'diamonds', 'set_coins', 'set_diamonds', 'balance', 'target_coins', 'target_diamonds']
              .some((f) => body[f] !== undefined && body[f] !== null)
              || body.notify_user === true || body.notify === true)
            return fail(400, 'wallet_adjust_unsupported', 'Hier geht nur eine Änderung um einen Betrag, kein Setzen auf einen Zielstand und keine Benachrichtigung. Es wurde nichts gebucht.');
          const adjustKey = typeof body.idempotency_key === 'string' ? body.idempotency_key.trim() : '';
          if (!idemKeyOk(adjustKey)) return fail(400, 'idempotency_key_invalid', 'Bitte Idempotency-Key angeben.');
          // Snapshot 79 (KI8, 3374/3378): reason:123 wurde still
          // ignoriert und gebucht; derselbe Key bei einem ANDEREN
          // Ziel buchte ein zweites Mal (Key war nur je Ziel
          // eindeutig, der Vorgang ist aber Akteur+Key).
          if (body.reason !== undefined && body.reason !== null && !isStr(body.reason))
            return fail(400, 'invalid_reason', 'Grund bitte als Text eingeben. Es wurde nichts gebucht.');
          const keyRows = await all(env,
            'SELECT user_id, meta FROM wallet_transactions WHERE idempotency_key=?1 AND kind=?2 AND user_id<>?3',
            adjustKey, 'admin_adjust', target.id).catch(() => []);
          const keyUsedElsewhere = (keyRows || []).some((r) => {
            try { return JSON.parse(r.meta || '{}').by === user.username; } catch { return false; }
          });
          if (keyUsedElsewhere) return fail(409, 'idempotency_conflict', 'Dieser Idempotency-Key wurde schon für eine andere Änderung benutzt. Es wurde nichts gebucht.');
          // 100/5465: Duplicate-Retry ohne Rate-Limit (Idempotenz).
          const exAdj = await first(env,
            'SELECT * FROM wallet_transactions WHERE user_id=?1 AND idempotency_key=?2',
            target.id, adjustKey).catch(() => null);
          if (exAdj) {
            let exBy = null;
            try { exBy = JSON.parse(exAdj.meta || '{}').by || null; } catch { /* Alt-Meta */ }
            if (exAdj.kind !== 'admin_adjust'
                || Number(exAdj.coins_delta) !== coinsDelta
                || Number(exAdj.diamonds_delta) !== diamondsDelta
                || (exBy && exBy !== user.username))
              return fail(409, 'idempotency_conflict', 'Diese Änderung wurde bereits anders gestartet.');
            return json(200, { ok: true, duplicate: true,
              audit_logged: await walletAdjustAuditLogged122(env, user, target.id, coinsDelta, diamondsDelta),
              user: { id: target.id, username: safeAltUsername(target.username) },
              coins_delta: coinsDelta, diamonds_delta: diamondsDelta,
              wallet: walletView(await getWallet(env, target), target) });
          }
          if (!(await rateOk(env, user, `admin-wallet-adjust:${user.id}`, 30, 60))) return fail(429, 'rate_limited', 'Zu viele Änderungen in kurzer Zeit.');
          const result = await applyWalletDelta(env, target, coinsDelta, diamondsDelta, 'admin_adjust',
            adjustKey, { by: user.username });
          if (result?.conflict) return fail(409, 'idempotency_conflict', 'Diese Änderung wurde bereits anders gestartet.');
          if (result?.overflow) return fail(400, 'wallet_limit', 'Guthaben-Limit erreicht. Es wurde nichts gebucht, das Guthaben bleibt unverändert.');
          if (result?.too_small) return fail(400, 'amount_too_small', 'Betrag zu klein für diesen Guthabenstand. Es wurde nichts gebucht.'); // 122/7664
          if (!result) {
            // Snapshot 99: kein Floor mehr - Fehlschlag ist nur
            // echter Stand zu klein (Post waere negativ).
            return fail(402, 'insufficient_balance', 'Nicht genug Guthaben. Es wurde nichts gebucht.',
              { reason: 'insufficient_balance', retryable: false, balance_unchanged: true }); // 112/6663
          }
          const auditLogged = result.duplicate
            ? await walletAdjustAuditLogged122(env, user, target.id, coinsDelta, diamondsDelta)
            : await auditSafe(env, user, 'wallet_adjust', target.id, { coinsDelta, diamondsDelta }); // 122/7667
          return json(200, { ok: true, duplicate: result.duplicate, audit_logged: auditLogged, user: { id: target.id, username: safeAltUsername(target.username) }, coins_delta: coinsDelta, diamonds_delta: diamondsDelta, wallet: walletView(result.wallet, target) }); // Snapshot 72: Ziel-Echo
        }
        const auditLogged = await auditSafe(env, user, action, target.id,
          action === 'role' ? { role: roleNorm({ role: body.role }) || '' } // 96/5067 kanonisch auditieren
            : action === 'ban' ? { reason: safeAltText(isStr(body.reason) ? body.reason : '', 200, '', 'profile') } : {});
        const fresh = await first(env, 'SELECT * FROM users WHERE id=?1', target.id);
        if (!fresh) return fail(409, 'account_gone', 'Konto nicht mehr vorhanden.'); // 90/4469: kein adminUserView(null)-Fake/500
        return json(200, { ok: true, audit_logged: auditLogged, user: adminUserView(fresh, user) });
      }
      return fail(404, 'not_found', 'Nicht gefunden.');
    }

    return fail(404, 'not_found', 'Nicht gefunden.');
  } catch (e) {
    // 96/5066: kaputter Wallet-Altstand ehrlich 503, kein 500/
    // falscher DB-Fehler; Guthaben wurde nicht gesenkt/geaendert.
    if (e && e.message === 'profile_stats_unavailable')
      return fail(503, 'profile_stats_unavailable', 'Deine Zahlen konnten gerade nicht geladen werden. Bitte gleich erneut versuchen.',
        { reason: 'database_unavailable', retryable: true, retry_after_seconds: 30 }); // 109/6367
    if (e && e.message === 'wallet_unavailable')
      return fail(503, 'wallet_unavailable', 'Guthaben gerade nicht verfügbar. Es wurde nichts geändert, bitte gleich erneut versuchen.',
        { reason: 'database_unavailable', retryable: true, retry_after_seconds: 30 }); // 109/6367
    // 97/5167: echter DB-Fehler (Lock/fehlende Tabelle) ehrlich
    // 503 statt 500 - Login meldet dann nie faelschlich "falsches
    // Passwort"/Interner Fehler bei gesunder Health.
    // 105: auch SQLITE_AUTH/'not authorized' (D1 lehnt PRAGMA &
    // Co. so ab), Subrequest-/Variablen-Limits und D1-Timeouts
    // ehrlich 503 statt 'Interner Fehler' - Ursache bleibt die
    // 1-Probe-Heilung oben, das hier ist nur ehrliche Meldung.
    if (/D1_ERROR|database is locked|no such table|no such column|has no column|constraint|no such function|datatype mismatch|foreign key|already exists|ambiguous|readonly|database disk image|unable to open|not a table|sqlite_auth|not authorized|too many (subrequests|sql variables|terms)|statement too long|subrequest|d1.*(timeout|timed out)|network connection lost|internal error.*d1/i.test(String(e && e.message || ''))) {
      console.error('app db', e && e.message);
      return fail(503, 'temporarily_unavailable', 'Gerade nicht möglich. Bitte gleich noch einmal versuchen.',
        { reason: 'database_unavailable', retryable: true, retry_after_seconds: 30 }); // 109/6367
    }
    console.error('app', e && e.message);
    // Always JSON, never an empty/HTML error (that broke login once).
    return fail(503, 'temporarily_unavailable', 'Gerade ist etwas schiefgelaufen. Bitte erst prüfen, ob es schon geklappt hat, dann erneut versuchen.', { reason: 'database_unavailable', retryable: true, retry_after_seconds: 30 }); // 110/6446 nie Interner Fehler
  }
}
