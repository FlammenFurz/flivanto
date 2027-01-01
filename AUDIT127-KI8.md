# AUDIT127 KI8 (Snapshot 127, Aufgaben 8171-8180)

Version: 2027.01.01-122 -> 2027.01.01-123 (Ziel -123,
firewall.js + moderation.js, FIREWALL_VERSION/
MODERATION_VERSION 126.1 -> 127.1).
Nur geaendert: src/firewall.js, src/moderation.js, diese Datei.
Nichts veroeffentlicht, kein Git.

## Entfernt
- Nichts entfernt. Keine Regel, kein Limit, kein Schutz
  abgeschwaecht; nur offene Formen geschlossen, Melder-
  Kanaele ergaenzt und ein Voice-Mapping repariert.

## Hinzugefuegt / Repariert (echte Fehler, vorher offen)
1. SQLi (8171): `OR 1=1` (Satzende), `1 OR CASE WHEN...`,
   `1 OR 1 IS NOT NULL`, `1 OR NOT 1`, `1 OR 0x31=0x31`,
   `1 AND SUBSTRING(password,1,1)='a'`, `1 OR 'a' LIKE 'a`
   (offenes Quote), `SELECT password/email FROM users`,
   `SELECT name, email FROM accounts`, `TRUNCATE users`,
   `DROP INDEX`, `ALTER USER ... IDENTIFIED BY`,
   `REVOKE ... ON ... FROM`, `MERGE INTO ... USING` gingen
   durch. Jetzt sqli-403. Harmlos bleibt: "Select music
   from playlist", "select name from menu please",
   "truncate ist Englisch", "or 1=1 ist Mathe erklaert".
2. Command (8172): `; deno eval`, `; bun -e`, `; pwsh -c`,
   `; cmd /c`, `; certutil -urlcache`, `; mshta <url>`,
   `; regsvr32 /s /u /i:<url>`, DB-Clients (`sqlite3 x.db`,
   `mysql -h`, `psql -h`, `redis-cli -h`, `smbclient //`)
   und Datei-Tools (`; base64 /etc/hosts`, `; xxd flag.txt`,
   `; tar -cf`, `; dd if=`, `; mkfifo`, `; unshare -r`,
   `; nsenter -t`, `; gdb -ex`, `; at now`, `; tee /tmp/`,
   Backtick/`$(base64`) gingen durch. Jetzt
   command_injection-403 (Flag/Host/Pfad noetig). Harmlos
   bleibt: "; cmd ist Abkuerzung", "; sqlite/mysql/redis
   ist ... erklaert", "; at ist Englisch".
3. SSRF-Text (8173): Spezialbereiche im Fliesstext
   `http://100.64.0.1/` (CGNAT), `192.0.0.1`, `198.18.0.1`,
   `224.0.0.1`, `255.255.255.255`, IPv6 `[100::1]`,
   `[2001:db8::1]`, `[ff02::1]`, expandiert-mapped
   `[0:0:0:0:0:ffff:127.0.0.1]`, `[::ffff:100.64.0.1]` und
   Localhost-DNS-Namen `foo.lvh.me`/`localho.st`/`vcap.me`
   gingen durch (URL-Feld pruefte isPrivateHost schon).
   Jetzt ssrf-403; oeffentliches `[::ffff:8.8.8.8]`,
   example.com, 8.8.8.8 bleiben frei.
4. XSS (8174): Handler onclose/oncancel/onbeforematch/
   onmessageerror/onsecuritypolicyviolation/onstorage/
   onshow/onmousewheel/onfullscreenchange/oncontextlost/
   onpointerrawupdate (z. B. `<dialog open onclose=...>`)
   sowie Quote-/Backtick-Plus-JS (`"+alert(1)+"`) und
   `-moz-binding:url(...)` gingen durch. Jetzt xss-403;
   "dialog ist ein Fenster", "onclose ist Englisch" frei.
5. Scanner (8175): Pfade `config.cfg`, `app.config`,
   `backup.bz2/.xz`, `app.war/.jar`, `debug`, `console`,
   `h2-console`, `manager/html`, `metrics`, `plan.tfplan`,
   `file.swo/.orig` und UA wapiti/w3af/sqlsus/bbqsql/
   jaeles/crlfuzz/smuggler/graphw00f/clairvoyance/
   eyewitness/aquatone/gowitness/subjack/dnsrecon/
   spiderfoot/maltego u. a. gingen durch. Jetzt
   scanner_path/scanner_ua-403. Username `users/foo.php`,
   `.well-known/security.txt`, Browser-/WhatsApp-UA frei.
6. Melder bestraft (8176, moderation): Kontexte/Quellen
   schul-/jugendsozialarbeit, schul-/kinderpsychologe,
   verbraucherzentrale, verbraucherschutz,
   datenschutz-/gleichstellungs-/behinderten-/buerger-/
   patienten-/integrations-/frauen-/kinderschutz-/
   jugendschutz-/sicherheitsbeauftragte,
   staatsanwaltschaft, familiengericht, rechtsanwalt,
   polizeiwache, polizeirevier, kriminalpolizei,
   bundespolizei, maennerhaus gaben Permanent gegen den
   Melder. Jetzt Team-Kanal in classifyText + modSource +
   check-text-Kontextliste. schule/rathaus/krankenhaus/
   gericht/anwalt/datenschutz (nackt)/tierschutzbund/
   faq/chat/search/profile/dating bleiben moderiert.
7. Voice-CSAM nicht gebannt (8177, moderation, echt):
   Quelle `voice` mappte in modSource auf das Melde-Enum
   `voice-report`; permanentBan/issueWarning lasen das
   erneut als Team-Kanal - CSAM im Voice-Transkript wurde
   blockiert, aber nie permanent gebannt, Warnungen nie
   vergeben. Jetzt eigene Quelle `voice` (auch
   voice-message/sprachnachricht/audio/chat-voice/
   room-voice/group-voice); `voice-report` (Melder)
   bleibt Team-Kanal und wird nie bestraft.

## Geprueft, war korrekt (kein Fix)
- CSRF/Body (8178): fremde Origin = 403, Same-Origin +
  harmloser Body = frei; Body-SQLi/SSRF-URL-Feld/
  __proto__-Key = 403, oeffentliche URL = frei.
- Rate/Polling fair (8178): 60x Live-Polling-GET
  eingeloggt = frei; Auth-Flood (140 Login) = 429 +
  Retry-After ehrlich; Health auch nach Flood offen.
- Haupt-Admin nie ausgesperrt (8178): Haupt-Admin
  OPTIONS + Scanner-UA frei, Login-Claim auch nach
  Auth-Flood/IP-Bann offen; Angriffs-Body bleibt auch
  fuer ihn 403 (ohne Aussperrung). Logout frei.
- Geloeschte Features 410 (8179): YouTube/Filter/
  Vorlagen/Sticker/Effekte waren schon 410 (Route +
  check-text); eigener Video-Upload fehlte - jetzt
  `video-upload`/`upload-video`/`own-videos`/`my-videos`/
  `shorts` ebenfalls ehrlich 410 `video_upload_removed`
  (Route vor Auth + check-text-Kontext, nichts geprueft/
  gespeichert). Normaler check-text bleibt 200.
- Moderation DB (echtes SQLite, D1-Form): Strike-Leiter
  exakt 1 -> 7 -> 30 Tage -> permanent (is_banned=1,
  suspension_kind=permanent), CSAM Text+Voice sofort
  permanent inkl. Session-Loeschung, Haupt-Admin nie
  gebannt, Melder (neue Kanaele + voice-report) allow +
  keine Warnung/Bann, Voice-Warnung wird vergeben,
  Feld-Split-CSAM permanent, 12 harmlose Texte
  (Familie/Schule/Arzt/News/Doku/Kita/Kinderbuch/
  Aufklaerung/Jugendzentrum/Gesundheit/Shop) allow.
- Keine Leaks (8180): fw_events nur IP-Hash, keine rohe
  IP (203.0.113.77 im Test) in Events/Status,
  moderation_events nur Enum (kein Suchtext, keine IP),
  Versionen 127.1 / 2027.01.01-123.

## Tests
node --check src/firewall.js + src/moderation.js: OK.
Eigene Node-Tests (Angriff + harmlos + Guard-Integration
+ DB-Mock auf echtem SQLite via node:sqlite):
246 PASS, 0 FAIL. Darin 71 Angriffs-Texte, 23 harmlose
Texte, Scanner-Pfade/-UA, CSRF/Body/SSRF/Proto,
Haupt-Admin/Health/Auth-Flood/Polling/IP-Hash,
24 Melder- + 12 Nicht-Melder-Kontexte, Voice-Kontexte,
12 harmlose Moderation, Strike-Leiter 1/7/30/permanent,
CSAM-/Haupt-Admin-/Melder-/Voice-DB, 410 Route +
check-text. Fuzz: 2000 harmlose Wort-Kombinationen
(0 Fehlalarme) + 2000 Zufalls-Unicode-Texte
(0 Abstuerze). Refs: app.js/chatrooms.js/game-engine.js/
router.js/legacy.js importieren moderate/classifyText/
firewallGuard/handleModeration unveraendert (keine
Signatur geaendert).

Ehrlich: App-Schicht, kein absoluter Schutz (Netzwerk-
DDoS = Cloudflare, gueltiges Konto/echter Browser nicht
zuverlaessig erkennbar, DNS-Rebinding beweist diese
Schicht nicht).
