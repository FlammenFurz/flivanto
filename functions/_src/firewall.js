// Flivanto Firewall (Snapshot 134, KI8, 8871-8880):
// Version 2027.01.01-130, mensch3d134.js erlaubt (nie
// 410), 133/alt 410. Neue Gone-Aliase youtube-videos/
// channel, ar-/snap-/tiktokfilter, discover-/news-feed,
// foryou/fyp, creator-studio, videoupload, auth-/sso-
// callback, Teams/Meet/Webex. inspectText constructor-
// Kette/Deno/Bun/Reflect-eval/Timer-Funktion/Escape-
// Script/RLIKE-Select/Backslash-SSRF. Kern nie Gone,
// Haupt-Admin nie gebannt, kein Captcha (nur Roboter-
// Haken in App), keine Secrets/Adressen.
// Flivanto Firewall (Snapshot 133, KI8, 8771-8780):
// Version -129, mensch3d133.js erlaubt (nie 410), alte
// Mensch-Dateien 410. Gone-Aliase login-/auth-<Provider>,
// oauth2callback, ownvideos u. a. Test-Dating nur Haupt-
// Admin (Legacy/Router). Meldungen kurz. Keine Secrets.
// Flivanto eigene Firewall (Snapshot 132, KI8, 8671-8680):
// Statische Gone-Pfade auch mit Doppel-/Fremd-Endung
// (feed.html.html/feed.js), Zero-Width/Homoglyph, CamelCase,
// -2/beta-Suffix, ytube/youtu.be/effekt/vorlage/gesicht-/
// beauty-/ar-/camera-Filter, Facetime/Zoom/Skype, Social-
// Login-Provider (facebook-login, login/google, signin-*,
// oauth2/oidc/saml) ehrlich 410; Kern (chat/live/games/
// profile/dating/support/news, mensch3d132.js) nie Gone.
// Geloeschte API-Routen (feed/videos/media/upload/comments/
// auth-social) sind 'unknown' statt Polling/Write/Upload-
// Kappe. inspectText: Function/eval/Timer mit Quote, Oktal-/
// Hex-/Dezimal-IP-Host, Shell-/Interpreter-Kommandos mit
// Argumenten. Harmlos-Fuzz ohne Fehlalarm, keine rohe IP,
// Haupt-Admin/Health/Appeal/Logout nie ausgesperrt.
// Flivanto eigene Firewall (Snapshot 130, KI8, 8471-8480,
// Version 2027.01.01-128): aktuelle Mensch-Datei war 410
// (Ausnahme stand auf alter Datei), Haupt-Admin-Rang jetzt
// trenner-unempfindlich wie Router (exakter Name + DB bleibt
// Pflicht, Fremde nie Admin). Harmlos-Fuzz 10000 ohne
// Fehlalarm. Haupt-Admin/Health/Appeal/Logout nie aus,
// keine rohe IP, ehrlich kein absoluter Schutz.
// Flivanto eigene Firewall (Snapshot 129, KI6, 8351-8360,
// Version 2027.01.01-128): Audit128-Restformen + 128-Fehlalarme
// repariert: Operator-SQLi nur noch mit Zahl/Quote/Kommentar
// ('and songs like this'/'or music like hardtekk'/'show tables
// at the restaurant' waren sqli-403), Rest 1 OR a=a/NOT a/
// GROUP BY 1,2/CHAR/CONVERT/(CASE WHEN)/REGEXP/BETWEEN/(1=1)
// + XSS eval(atob)/setTimeout('..')/Function('..') + weitere
// Handler, Scanner swagger-ui.html/telescope/horizon/graphql/
// wp-*-spaeter + Crawler googlebot u. a. (nur Mutation),
// Open-Redirect next/return/continue/goto absolut, geloeschte
// statische Pfade (create/feed/youtube/filter/vorlagen/Upload/
// mensch3d-alt) ehrlich 410 im Guard statt 302 auf / (Pages
// _redirects kann kein 410, s. _redirects/AUDIT129-KI6).
// Kein Captcha/Turnstile: nur 'Ich bin kein Roboter' (App).
// Haupt-Admin/Health/Appeal/Logout nie ausgesperrt, keine IP.
// Flivanto eigene Firewall (Snapshot 127, KI8, 8171-8180,
// Version 2027.01.01-123): SQLi OR 1=1 (Satzende)/1 OR CASE
// WHEN/IS NOT NULL/NOT 1/Hex-Vergleich/Blind-Substring/
// SELECT Sensibel-Spalten bzw. User-Tabelle/TRUNCATE users/
// DROP INDEX/ALTER USER/REVOKE/MERGE offen, XSS onclose/
// oncancel u. a. Handler + Quote-/Backtick-Plus-alert +
// -moz-binding offen, SSRF-Text CGNAT/Spezialbereiche/
// lvh.me/localho.st/vcap.me/[100::]/[2001:db8::]/expandiert
// mapped offen, Command deno/bun/pwsh/cmd/certutil/mshta/
// regsvr32/DB-Clients/base64/xxd/tar/dd/unshare/nsenter
// offen, Scanner config.cfg/backup.bz2/app.war/debug/
// console/manager + UA wapiti/w3af/jaeles u. a. offen.
// Harmloses bleibt Text (s. AUDIT127-KI8). Haupt-Admin/
// Health/Appeal/Logout nie ausgesperrt, keine rohe IP.
// Flivanto eigene Firewall (Snapshot 126, KI8, 8071-8080,
// Version 2027.01.01-123): SQLi 1) OR (1=1/1 OR TRUE--/
// ' OR 1--/DROP DATABASE/GRANT ALL/CREATE USER/REPLACE
// INTO/SELECT * FROM..WHERE offen, Command openssl
// s_client/busybox/xterm/awk-system/find-exec/host/
// Interpreter-Server/Paket-/Dev-Tools nach Trenner offen,
// SSRF-Text [0:0:..:1]/[::ffff:127.0.0.1]/0177.0.0.01/
// 0x7f.1 offen, XSS livescript/mocha/behavior-url/
// Backtick-Minus-alert offen, Scanner terraform.tfvars/
// webshell/graphiql/api-docs/elmah + UA Invicti/AppCheck/
// Intruder/SSLyze/zmap/RustScan/linPEAS u.a. offen.
// Harmloses bleibt Text (s. AUDIT126-KI8). Haupt-Admin/
// Health/Appeal/Logout nie ausgesperrt, keine rohe IP.
// Flivanto eigene Firewall (Snapshot 125, KI8, 7971-7980,
// Version 2027.01.01-121, Integrator-Versionssprung; Regeln
// wie 124 geprueft): JS-Injection '";alert(1)/'-alert(1)-'/
// ${alert(1)}/{{alert(1)}} war offen, SQLi numerisch 1 IN
// (SELECT/1 XOR 1=1/1 LIKE 1-- offen, Command ;ifconfig/
// ;netstat/;nmap/;tcpdump u. a. Netz-Tools offen, harmloses
// 'Create table for dinner' war SQLi-Fehlalarm (jetzt
// Identifier+Klammer noetig), OPTIONS sperrte Haupt-Admin
// mit Session aus (405) - jetzt nie. Haupt-Admin/Health/
// Appeal/Logout nie ausgesperrt, keine rohe IP (nur Hash).
// Flivanto eigene Firewall (Snapshot 123, KI8, 7771-7780,
// Version 2027.01.01-119): Anonym-Rate fair (Search/Write/
// Live/Upload/Admin anonym = Limit statt 3x, Lesen/Polling/
// Health CGNAT-Aggregat bleibt), IP-Flood-Strike anonym nur
// Auth/Unbekannt (eingeloggtes Polling loeste sonst IP-Bann
// fuer alle am Anschluss aus), harmloses '; cat/ping/mount
// ist ...' kein Command-Fehlalarm mehr (Host/Flag/Pfad/
// Datei noetig), %00/%u0000 im Body = Null-Byte. Haupt-Admin/
// Health/Appeal/Logout nie ausgesperrt, keine rohe IP.
// Flivanto eigene Firewall (Snapshot 122, KI8, 7671-7680,
// Version 2027.01.01-118): SSRF-Spezialbereiche praezise /24
// (oeffentliche Nachbar-Netze nicht mehr falsch blockiert),
// nackter Host auch mit Punkt am Ende/Userinfo/Underscore,
// Encoding-/Case-/Zero-Width-Normalisierung in Text + Keys,
// Health/Status/Logout/Einspruch auch HEAD/OPTIONS nie
// Firewall-blockiert, Rate-Zaehler summiert Alt-Duplikate und
// NULL-Counts, Strike-COALESCE, Session-Cookie-Duplikate,
// Origin/APP_ORIGIN strikt. Haupt-Admin/Health/Appeal/Logout
// nie ausgesperrt, keine rohe IP (nur Hash), ehrlich kein
// absoluter Schutz.
// Flivanto eigene Firewall (Snapshot 121, KI8, 7571-7580,
// Version 2027.01.01-117): SQLi auch ohne Anfuehrungszeichen
// 1 OR 1 IN (1,2)/1 AND (SELECT/1 OR NOT 1=2/1 OR 'a'='a'/
// '' LIKE '%'/HAVING/GROUP BY/ORDER BY/LIMIT mit Quote oder
// Kommentar + Blind-Funktionen MID/LEFT/ASCII(SUBSTRING(SELECT/
// GTID_SUBSET/JSON_EXTRACT, Command |nc/;socat/;telnet/;ssh/
// ;chown/;kill/;reboot/;shutdown/;systemctl/;docker/;kubectl/
// ;aws/;gcloud + ;wget -qO- host|sh, SSRF private Ziele auch
// im Fliesstext (http://127.0.0.1, //10.x, user@192.168.x,
// Dezimal-/Hex-/Oktal-IP, [::ffff:7f00:1], NAT64/6to4),
// Scanner-Pfade auch src/functions/_src/migrations/AUDIT/
// TESTS/DEPLOY/MANIFEST/allowlist/_headers/_redirects +
// Suffix md/txt/sha256/map/htm/xhtml/php5, Automation-UA
// python-requests/curl/wget/Go/libwww/axios/Postman/OkHttp
// (nur Mutation/Auth/Unbekannt, Lesen/Polling frei).
// Haupt-Admin/Health/Appeal/Logout nie ausgesperrt, keine
// rohe IP (nur Hash), ehrlich kein absoluter Schutz.
// Flivanto eigene Firewall (Snapshot 120, KI8, 7471-7480,
// Version 2027.01.01-116): SQLi auch ') OR ('1'='1 / ''='' /
// 1 LIKE 1 / numerisch 1 AND 1=2 (Satzende) / CHAR() / '||1=1 /
// EXECUTE IMMEDIATE, XSS expr/**/ession (Kommentar ohne
// Leerzeichen), XXE XInclude, Command ;cat/;ls/;pwd/;ps/
// ;wget <host>/;ping/;python3 -c//bin/sh/& id &/${IFS}/$(<datei),
// SSRF-Schemata redis/mongodb/mysql/sftp/telnet/ws-privat,
// private Hosts 6to4/Teredo/SIIT mit eingebetteter IPv4 +
// *.svc/*.consul/*.localdomain/*.arpa, Proto-/NoSQL-Keys auch
// in der Query (__proto__[x]/$where/a[$gt]), Scanner auch
// Dockerfile/package-lock.json/terraform.tfstate/solr/jenkins/
// *.rdb/*.crt/*.lock + Dotfile in jedem Segment + Ziffern-Form
// (wp2admin), Scanner-UA Burp Suite/Palo Alto/Detectify u. a.,
// Polling auch GET shop/dating-preferences/comments/users/<name>
// + POST */heartbeat + Call-Signale Live-Klasse, IP-Hash-Salt
// auch TURN_CREDENTIAL. Haupt-Admin/Health/Appeal/Logout nie
// ausgesperrt, keine rohe IP (nur Hash), ehrlich kein absoluter
// Schutz.
// Flivanto eigene Firewall (Snapshot 119, KI8, 7371-7380,
// Version 2027.01.01-115): SQLi auch REGEXP/XOR/CASE WHEN/
// IS NOT NULL/NOT FALSE/IN-Liste/SOUNDS LIKE + admin'#,
// Command ;ls -la/;env/;printenv/;curl <host>, SSTI
// {{7*'7'}}, SSRF auch flache Komposita auf bild/foto/datei/
// pfad/album/galerie + rueckruf/domainname/webcam, private
// Hosts localhost.localdomain/broadcasthost/ip6-localhost/
// *.home.arpa/*.corp/*.intranet/*.private + NAT64 mit
// privater IPv4 + nackte Oktal-IP + %09/Tab im Host,
// Auto-Live-Polling auch notifications/me/notifications/
// inbox+me/unread (war unknown/120 + IP-Bann). Haupt-Admin/
// Health/Status/Logout nie ausgesperrt, keine rohe IP (nur
// Hash), ehrlich kein absoluter Schutz.
// Flivanto eigene Firewall (Snapshot 118, KI8, 7271-7280,
// Version 2027.01.01-114): SQLi auch OR EXISTS/IN(SELECT/
// (1=1)/TRUE--/LIKE/BETWEEN/NOT-Vergleich + MySQL-Conditional-
// Comment /*!50000UNION*/ + %u-Traversal, SSRF auch flache
// Komposita (downloadlink/redirecturl/callbackurl/imageurl/
// zieladresse/weiterleitung) + nackte Dezimal-/Hex-IP
// (2130706433/0x7f000001) + *.local.gd, Scanner auch
// credentials/secrets/service-account.json, passwd.txt,
// id_rsa.pub, Auto-Live-Polling auch GET wallet/transactions.
// Haupt-Admin/Health/Status/Logout nie ausgesperrt, keine
// rohe IP (nur Hash), ehrlich kein absoluter Schutz.
// Flivanto eigene Firewall (Snapshot 117, KI8, 7171-7180):
// SSRF-URL-Felder auch video/media/datei/bild/foto/audio/
// stream/file/attachment/webadresse (privates Ziel im
// video-Feld ging durch), private Hosts auch localho.st/
// vcap.me + IPv6 Doku 2001:db8::/32, Discard 100::/64,
// Multicast ff00::/8, IPv4-kompatibel ::7f00:1, Proto-/
// NoSQL-Keys auch Zero-Width/Leerzeichen/Klammern
// (__pro<ZW>to__, ' __proto__ ', [$where]), Auto-Live-
// Polling fair auch GET me/me-profile/me-stats/wallet/
// feed/profiles/dating-likes+matches/gifts-received/
// shop-catalog/me-blocks (IP-Bann Fremder wuergt Profil-/
// Wallet-/Home-Auto-Live nicht ab, User-Limit bleibt).
// Haupt-Admin/Health/Status/Logout nie ausgesperrt, keine
// rohe IP (nur Hash), ehrlich kein absoluter Schutz.
// Flivanto eigene Firewall (Snapshot 116, KI8, 7071-7080,
// Version 2027.01.01-112): SSRF auch nackte Hosts ohne Schema
// (foo.localhost/sub.lvh.me/127.0.0.1.nip.io/foo.internal
// gingen durch, nur https://-Form war geblockt) + forward/
// postback-/pingback-/notify-/outbound-Felder, Automation-UA
// blockiert Auto-Live-Polling-GET nicht mehr (wie Lesen,
// Mutation/Heartbeat bleibt zu), CSRF same-site mit erlaubtem
// APP_ORIGIN (www->api) kein Fehlalarm mehr, Health/Status
// hoch rate-limitiert statt unbegrenzt (900/Min je IP, kein
// Bann/Strike, Haupt-Admin/Logout/Einspruch nie), IP-Hash-Salt
// aus vorhandenem Server-Secret statt bekanntem Default
// (IPv4-Woerterbuch), classifyRoute null-sicher, Polling-
// Klasse fuer Live-/Spiele-/Chatraum-/Dating-Discover-GET
// (IP-Bann Fremder wuergt eingeloggtes Auto-Live nicht ab),
// Scanner-Suffix env/sqlite/db/key/pem + id_ed25519. Haupt-
// Admin/Health/Status/Logout nie ausgesperrt, keine rohe IP
// (nur Hash), ehrlich kein absoluter Schutz.
// Flivanto eigene Firewall (Snapshot 114, KI8, 6871-6880,
// Version 2027.01.01-110): Auto-Live-Endpunkte (Raumliste/
// Freunde/Postfach/Aktivitaet/Dating-Profil/Bloecke/Raum-
// Mitglieder, 4-s-Tick) eigene Polling-Klasse statt 'read'
// (IP-Bann Fremder wuergt kein Auto-Live ab, User-Limit
// bleibt), status/live-status wie Health nie blockiert
// (auch HEAD), SQLi admin'/*, Scanner-Suffix zip/tar/gz/
// dump/backup, Proto-/NoSQL-Keys auch Fullwidth (NFKC),
// SSRF auch ip/ip_address-Felder. Haupt-Admin/Health/
// Logout nie ausgesperrt, keine rohe IP (nur Hash),
// ehrlich kein absoluter Schutz.
// Flivanto eigene Firewall (Snapshot 113, KI8, 6771-6780):
// Auto-Polling (Live-Raum 2s/Heartbeat 15s, Spiele-/Chat-/
// Match-Poll) eigene Klasse 'polling' mit fairem User-Limit
// und hohem IP-Limit nur fuer eingeloggte Nutzer (CGNAT/
// geteilter Anschluss sperrt niemanden gegenseitig aus,
// anonym bleibt eng), IP-Limits je Klasse getrennt vom
// User-Limit, kein IP-Strike fuer geteilte IP-Aggregate,
// Strike bei eingeloggten Angreifern aufs Konto statt IP,
// eingeloggtes Polling nie IP-gebannt, Retry-After aus dem
// Sliding Window berechnet statt pauschal Fensterende,
// Crawler-UA nur bei Mutation/Auth/Unbekannt (Lesen/Vorschau
// frei), X-Original-URL/X-Host-Smuggling, Origin strikt
// (Pfad/Userinfo), Muster: data:text/html;base64, `id`/
// ||whoami, SSTI Java-EL/Jinja, COPY TO PROGRAM, ldaps/smb.
// Haupt-Admin/Health/Appeal/Logout nie ausgesperrt, keine
// rohe IP (nur Hash). Ehrlich kein absoluter Schutz.
// Flivanto eigene Firewall (Snapshot 112, KI8, 6671-6680):
// SSTI/Log4Shell/CRLF/LDAP/XPath/XXE-Parameter, Cloud-Metadaten
// 169.254.170.2+fd00:ec2::254, Scanner-UA erweitert, Origin
// 'null'/X-Forwarded-Host-Mismatch = CSRF/Smuggling, YouTube
// keine bekannte Route mehr (Router 410), Fehler mit reason/
// retryable (+retry_after), Version 2027.01.01-108. Haupt-
// Admin/Health/Appeal/Logout nie ausgesperrt, keine rohe IP.
// Flivanto eigene Firewall (Snapshot 111, KI8, 6571-6580):
// XSS onpaste/onauxclick/Pointer/Touch u. v. m., NFKC-Variante
// (Fullwidth-Script/UNION/Slash), SQLi UNION(SELECT/OR-Vergleich/
// WAITFOR DELAY ohne Klammer/COPY FROM PROGRAM/pg_read_file,
// Traversal ..;/ und ..%00/, SSRF php:/expect:/phar:/zip:/data://
// + URL-Keys mit -/./Leerzeichen + source/site/dest/remote,
// Proto-/NoSQL-Keys auch in URL-Objekten, Scanner-UA/-Suffix in
// jedem Segment (Username ausgenommen), Method-Override-Aliase.
// Ehrlich kein absoluter Schutz (s. unten).
// Flivanto eigene Firewall (Snapshot 110, KI8, 6471-6480):
// XSS marquee/onstart, SQLi Subselect/EXTRACTVALUE, jar:-Schema,
// Backtick-Command, SSRF auch photo/image/avatar-Felder
// (data:image bleibt), Origin-Grossschreibung kein CSRF-Fehl-
// alarm, Sec-Fetch-Site same-site bei Mutation = CSRF.
// Flivanto eigene Firewall (Snapshot 109, KI8, Aufgaben 6371-6380,
// Version 2027.01.01-105). 109: SSRF auch Objekt in URL-Feld +
// host/domain/download/import-Keys + links[0]/url0, XSS on*-
// Handler erweitert, SQLi DELETE/INSERT/UPDATE ohne Semikolon,
// Overlong-Traversal (%c0%af), Plus-Aliase (me+moderation+appeal,
// chat+rooms, dating+location) wie Router, Haupt-Admin-Name exakt
// (Trenner-Variante ist anderes Konto, wie app.js 108/6257),
// Kodierung 8-fach, Scanner-Praefixe/.well-known frei, Security-
// Header auch in Firewall-Antworten, 405 mit Allow, toter Code raus.
// Flivanto eigene Firewall (Snapshot 108, KI7, Aufgaben 6261-6270).
// 108: Angriffsmuster bleiben auch mit Haupt-Admin-Session
// blockiert (403, kein 503 durch verbrauchten Body im Router/
// app-Bypass); Scanner-UA am Login sperrt Haupt-Admin mit
// richtigem Passwort nie aus. Ehrlich kein absoluter Schutz.
// Flivanto eigene Firewall (Snapshot 108, KI8, Aufgaben 6271-6280).
// 108: Voice-Varianten Upload-Klasse, kodiert 5-fach wie Router,
// XSS on*= auch ohne Anfuehrungszeichen, SSRF website/homepage-
// Felder, 403/429 ehrlich (429 immer Retry-After, 403-Strike mit
// Bann-Retry-After, sonst kein Retry-Versprechen).
// 107: SSRF auch CamelCase-URL-Felder (websiteUrl/redirectUrl/
// uri), Objekte in URL-Arrays, protokoll-relative Ziele
// (//127.0.0.1, /\\127.0.0.1) und metadata.google; Skip-Scan
// (Passwort/Token) nur fuer String-Werte, verschachtelte Objekte
// werden gescannt; '+'-Pfade (friend+voice) kein bad_path mehr.
// Ehrlich: starke App-Schicht, KEIN absoluter Schutz - Netzwerk-
// DDoS macht Cloudflare, ein entschlossener Angreifer mit gueltigem
// Konto/echtem Browser ist hier nicht zuverlaessig erkennbar,
// DNS-Rebinding/echte IP-Herkunft beweist diese Schicht nicht.
// Snapshot 106, KI8, Aufgaben 6071-6080.
// 106: Dating-Profil-Fotos Upload-Kappe wie Router (1,6 MB statt
// falscher Write-413 ab 256 KB), SSRF auch in URL-Arrays/links,
// CamelCase-Passwortfelder nicht als Angriff gescannt (Login-
// Fehlalarm), Entity-/Kommentar-Verschleierung (&#x3c;script,
// UNION/**/SELECT, 'or'a'='a) erkannt, markFirewallChecked gegen
// Doppelzaehlung nach Router-Rewrite/Retry. Ehrlich: Netzwerk-
// DDoS macht Cloudflare, DNS-Rebinding/echte IP-Herkunft kann
// diese App-Schicht nicht beweisen.
// Snapshot 102, KI7, Aufgaben 5661-5670.
// 102: Smuggling-Header sperrt Haupt-Admin/Login nie aus, kein
// Strike aus Haupt-Admin-Login-Claim, SSRF auch Multicast/Doku-
// Bereiche, NoSQL-Operator-Keys blockiert, DB-E-Mail mit Punkt
// am Ende findet den Claim, Events-Cleanup auch bei Blocks.
// 101: Haupt-Admin-Session + Login-Pfade strukturell nie blockiert
// (URL/Query/Header/Muster), Health/Appeal/Logout auch bei kaputtem
// Body nie Firewall-blockiert, E-Mail-Claim findet Zero-Width-
// Username in der DB, Alt-fw-Tabellen ohne Unique heilen (Dedupe
// + Unique-Index, Strike/Rate greifen wieder).
// App-Schicht-Schutz VOR allen API-Handlern. Echte DDoS-Abwehr auf
// Netzwerk-Ebene macht Cloudflare davor; diese Firewall stoppt
// Scanner, Angriffsmuster, Credential-Stuffing, Floods und kaputte
// Requests, bevor sie Handler/DB erreichen.
//
// Einbindung (Vertrag fuer router.js / KI8, siehe Bericht ki7.md):
//   import { firewallGuard } from './firewall.js';
//   const fw = await firewallGuard(request, env);
//   if (!fw.ok) return fw.response;
//   request = fw.request; // NICHT klonen, Body ist schon gelesen
// app.js ruft den Guard selbst auf (Defense in Depth); ein zweiter
// Aufruf mit demselben Request-Objekt ist ein No-op (WeakSet), es
// wird also nie doppelt gezaehlt, wenn der Router schon geprueft hat.
//
// Regeln:
// - Haupt-Admin MrFlammenfurz mit GUELTIGER Session wird nie rate-
//   gebannt/ausgesperrt (Admin-Modus an/aus aendert daran nichts;
//   der Modus versteckt nur den Admin-Bereich). Angriffsmuster in
//   seinen Requests werden trotzdem blockiert (Content-Moderation
//   bleibt), aber ohne Strike/Bann.
// - Login-Behauptung Haupt-Admin (Username jede Schreibweise ODER
//   seine E-Mail aus der DB, Snapshot 100) umgeht IP-Bann UND
//   Firewall-Rate: das richtige Passwort darf nie ausgesperrt
//   sein. Passwort-Raten bleibt trotzdem gedrosselt - app.js
//   prueft das Passwort zuerst, falsche Versuche gegen den
//   Haupt-Admin werden dort global gezaehlt/verzoegert (429),
//   nur das richtige Passwort geht immer durch.
// - Keine rohe IP wird gespeichert oder geloggt, nur SHA-256-Hash.
//   Firewall-Events enthalten nur Kategorie + Routenklasse +
//   IP-Hash + Zeit, nie Pfad, Suchtext oder Inhalte.
// - DB-Fehler der Firewall: Lesen/Schreiben fail-open (Handler
//   melden DB-Fehler selbst ehrlich), klare Angriffsmuster,
//   Scanner und CSRF-Verstoesse bleiben fail-closed blockiert.
// - Snapshot 99: Health, Logout(-all) und Einspruch
//   (me/moderation[/appeal|/ack]) werden NIE gebannt/rate-
//   blockiert/muster-/UA-/CSRF-blockiert (nur strukturelle
//   Limits: Methode, URL-/Body-Kappe, gueltiges JSON).

export const FIREWALL_VERSION = '134.1'; // 134/8871-8880 // 130/8471-8480 s. Kopf; Haupt-Admin/Health/Status/Logout nie ausgesperrt, keine rohe IP (nur Hash), ehrlich kein absoluter Schutz
export const FLIVANTO_VERSION = '2027.01.01-130'; // 134/8871-8880

// Routenklassen: limit = Requests je windowSec und User-ID
// (Sliding Window, zwei Fenster gewichtet); ipLimit = IP-Hash-
// Aggregat fuer EINGELOGGTE Nutzer (113/6771: geteilter
// Anschluss/CGNAT - viele echte Nutzer hinter einer IP duerfen
// sich nicht gegenseitig aussperren, das User-Limit bleibt die
// eigentliche Bremse je Konto). Anonym gilt eng: min(ipLimit,
// limit*3), Auth/Unbekannt immer limit (Credential-Stuffing/
// Scanner). bodyCap = harte Body-Kappe in Bytes (Handler-
// Kappen bleiben enger, wo sie es sind).
export const FIREWALL_LIMITS = Object.freeze({
  health: { limit: 300, ipLimit: 900, windowSec: 60, bodyCap: 0 },
  auth: { limit: 60, ipLimit: 60, windowSec: 300, bodyCap: 32768 },
  read: { limit: 900, ipLimit: 4500, windowSec: 60, bodyCap: 0 },
  // 113/6771 Auto-Polling: Live-Raum alle 2 s + Heartbeat
  // 15 s (=34/Min), Spiele-Raum/Chat, Chat-/Match-/Freunde-
  // Poll - je Geraet ehrlich <150/Min, Multi-Geraet erlaubt.
  // User-Limit wie bisher Lesen (900, kein Rueckschritt),
  // IP-Aggregat hoch nur eingeloggt, anonym eng (s. Guard).
  polling: { limit: 900, ipLimit: 7200, windowSec: 60, bodyCap: 32768 },
  search: { limit: 180, ipLimit: 900, windowSec: 60, bodyCap: 16384 },
  write: { limit: 300, ipLimit: 1500, windowSec: 60, bodyCap: 262144 },
  live: { limit: 900, ipLimit: 3600, windowSec: 60, bodyCap: 262144 },
  upload: { limit: 90, ipLimit: 450, windowSec: 60, bodyCap: 1600000 },
  admin: { limit: 300, ipLimit: 900, windowSec: 60, bodyCap: 65536 },
  unknown: { limit: 120, ipLimit: 240, windowSec: 60, bodyCap: 32768 },
  static: { limit: 900, ipLimit: 4500, windowSec: 60, bodyCap: 0 },
});

export const FIREWALL_MIGRATION_SQL = Object.freeze([
  `CREATE TABLE IF NOT EXISTS fw_buckets(bucket TEXT NOT NULL,window_start INTEGER NOT NULL,count INTEGER NOT NULL DEFAULT 0,PRIMARY KEY(bucket,window_start))`,
  `CREATE TABLE IF NOT EXISTS fw_bans(subject TEXT PRIMARY KEY,until INTEGER NOT NULL DEFAULT 0,strikes INTEGER NOT NULL DEFAULT 0,last_strike INTEGER NOT NULL DEFAULT 0)`,
  `CREATE TABLE IF NOT EXISTS fw_events(id INTEGER PRIMARY KEY AUTOINCREMENT,ts INTEGER NOT NULL,category TEXT NOT NULL,route_class TEXT NOT NULL,ip_hash TEXT NOT NULL)`,
  `CREATE INDEX IF NOT EXISTS idx_fw_events_ts ON fw_events(ts)`,
  `CREATE INDEX IF NOT EXISTS idx_fw_buckets_window ON fw_buckets(window_start)`,
]);

const METHODS = new Set(['GET', 'POST', 'PUT', 'PATCH', 'DELETE', 'HEAD']);
const MAIN_ADMIN_USERNAME = 'mrflammenfurz';
// Ban-Dauern eskalierend 60/300/900/3600 s stehen im Strike-Upsert.
const MAX_URL_LENGTH = 4096;
const MAX_QUERY_PARAMS = 32;
const MAX_QUERY_VALUE = 2048;
const MAX_HEADERS = 100;
const MAX_HEADER_VALUE = 16384;

// Bekannte Scanner-/Exploit-Pfade (Segment-Vergleich, klein).
const SCANNER_SEGMENTS = new Set([
  'wp-admin', 'wp-login.php', 'wp-content', 'wp-includes', 'xmlrpc.php',
  '.env', '.git', '.svn', '.hg', '.aws', '.ssh', 'phpmyadmin', 'pma',
  'adminer', '.htaccess', '.htpasswd', 'config.php', 'configuration.php',
  'web.config', 'composer.json', 'package.json', 'yarn.lock',
  'etc', 'passwd', 'shadow', 'proc', 'cgi-bin', 'vendor', 'node_modules',
  'actuator', 'server-status', 'phpinfo.php', 'info.php', 'test.php',
  'shell.php', 'cmd.php', 'eval.php', 'backup.sql', 'dump.sql', 'db.sql',
  'database.sql', '.ds_store', 'thumbs.db', 'id_rsa', 'credentials',
  'wp-json', 'wordpress', 'joomla', 'drupal', 'magento',
  'phpinfo', 'swagger', 'swagger-ui', 'openapi.json', 'openapi',
  'config.json', 'composer.lock', 'id-rsa', 'shell', 'cmd', 'eval', // 115/6972
  'id-ed25519', 'id_ed25519', 'id-ecdsa', 'id_ecdsa',
  'authorized-keys', 'authorized_keys', '.npmrc', '.pypirc', // 116/7078
  'credentials.json', 'secrets.json', 'secret.json', 'passwd.txt',
  'shadow.txt', 'service-account.json', '.envrc', 'aws-credentials',
  'id_rsa.pub', 'id_ed25519.pub', 'id_ecdsa.pub', // 118/7275
  'dockerfile', 'jenkinsfile', 'vagrantfile', 'gemfile', 'rakefile',
  'procfile', 'package-lock.json', 'cargo.lock', 'gemfile.lock',
  'poetry.lock', 'pipfile.lock', 'terraform.tfstate', '.terraform',
  'solr', 'jenkins', 'grafana', 'kibana', 'prometheus', 'server-info',
  'settings.json', 'appsettings.json', 'env.local', 'wpadmin',
  'wplogin', 'idrsa', 'ided25519', 'awscredentials',
  'serviceaccount.json', 'requirements.txt', // 120/7473 wie Router 119
  // 121/7573: eigener Code/Doku/Deploy nie per API abrufbar
  // (src/firewall.js, AUDIT*.md, MANIFEST.sha256 gingen durch;
  // Username-Segmente bleiben ausgenommen, s. Guard).
  'src', 'functions', '_src', 'migrations', 'schema', 'deploy',
  'manifest.sha256', 'deploy-allowlist.txt', 'make-deploy.sh',
  '_headers', '_redirects', 'audit', 'tests', 'ki8',
  'snapshot121-ki8', 'deploy-snapshot121',
  'terraform.tfvars', 'webshell', 'graphiql', 'api-docs',
  'elmah.axd', 'trace.axd', 'redoc', 'playground', // 126/8075
  'debug', 'console', 'h2-console', 'jmx-console', 'manager',
  'metrics', // 127/8175
  'telescope', 'horizon', 'graphql', 'graphiql', '__debug__',
  'debugbar', 'clockwork', '_ignition', 'ignition', 'swagger-ui.html',
  'openapi.yaml', 'openapi.yml', 'api-docs.json', 'v2-api-docs',
  'wp-json', 'wp-content', 'wp-includes', 'xmlrpc', // 129/8353
]);
const SCANNER_SUFFIX = /\.(php\d?|phtml|shtml|asp|aspx|jsp|jspx|cfm|cgi|pl|py|rb|sh|bash|exe|dll|sql|bak|old|swp|ini|conf|log|yml|yaml|toml|zip|tar|gz|tgz|7z|rar|dump|backup|env|sqlite\d?|db|key|pem|p12|pfx|keystore|jks|ovpn|kdbx|rdb|crt|cer|der|lock|tfstate|har|pcap|mdb|accdb|md|txt|sha256|map|htm|xhtml|json|xml|csv|tfvars|tf|axd|properties|cfg|config|bz2|xz|war|jar|ear|class|pyc|swo|orig|dist|sample|tfplan|iso|img|vmdk|bin|dat|dmp|keytab)$/i; // 127/8175 cfg/bz2/war/swo // 126/8075 tfvars/axd // 109, 114/6878, 116/7078, 120/7473, 121/7573 md/txt/sha256/map/htm/json (keine API-Route endet so, Username ausgenommen)
const SCANNER_UA = /(sqlmap|nikto|nmap|masscan|zgrab|hydra|dirbuster|gobuster|wfuzz|nuclei|acunetix|nessus|openvas|wpscan|joomscan|droopescan|whatweb|skipfish|arachni|metasploit|havij|pangolin|netsparker|qualys|burpsuite|owasp|zaproxy|fimap|commix|xsser|brutus|medusa|patator|ncrack|dirsearch|ffuf|feroxbuster|dalfox|xsstrike|sqlninja|jsql|arjun|paramspider|katana|httprobe|subfinder|amass|testssl|sslscan|wafw00f|tplmap|nosqlmap|zgrab2|censys|shodan|internetmeasurement|binaryedge|onyphe|leakix|expanse|xpanse|rapid7|tenable|paloalto|qualysguard|visionheight|stretchoid|burp\s?suite|palo\s?alto|detectify|probely|hostedscan|upguard|bitsight|securityscorecard|greynoise|naabu|dnsx|interactsh|tlsx|securitytrails|httpx|ferox|dirsearch|gau|waybackurls|hakrawler|gospider|linkfinder|secretfinder|trufflehog|gitleaks|gitdumper|gittools|commix|sqliv|dork|recon-ng|theharvester|sherlock|holehe|maigret|invicti|appcheck|intruder|sslyze|zmap|rustscan|linpeas|winpeas|mimikatz|bloodhound|crackmapexec|evil-winrm|dirb|wapiti|w3af|sqlsus|bbqsql|jaeles|crlfuzz|smuggler|graphw00f|clairvoyance|eyewitness|aquatone|gowitness|subjack|subover|dnsrecon|dnsenum|dnsmap|spiderfoot|maltego|grabber|paros|webscarab|ratproxy|kxss|inql|batchql|h2csmuggler)/i; // 127/8175 // 126/8075 // 112/6671, 120/7473, 121/7573
const AUTOMATION_UA = /(headlesschrome|phantomjs|selenium|puppeteer|playwright|webdriver|cypress|casperjs|slimerjs|python-requests|python-urllib|curl\/|wget\/|go-http-client|libwww-perl|axios\/|postmanruntime|insomnia|okhttp|apache-httpclient|httpie|aiohttp|httplib|node-fetch|undici|reqwest|guzzlehttp|restsharp|httpclient)/i; // 121/7573 Skript-Clients nur Mutation/Auth/Unbekannt (Lesen/Polling frei, Haupt-Admin/Login nie)
// 113/6775: reine Crawler/Scraper (keine In-App-Browser wie
// WhatsApp/Telegram/Discord) - nur Mutation/Auth/Unbekannt
// blockiert, Lesen/Link-Vorschau bleibt frei (s. Guard).
const CRAWLER_UA = /(gptbot|chatgpt-user|ccbot|bytespider|ahrefsbot|semrushbot|mj12bot|dotbot|petalbot|amazonbot|claudebot|anthropic-ai|meta-externalagent|facebookexternalhit|twitterbot|linkedinbot|pinterestbot|applebot|bingbot|yandexbot|baiduspider|sogou|exabot|ia_archiver|dataforseo|serpstatbot|blexbot|googlebot|google-inspectiontool|adsbot-google|mediapartners-google|duckduckbot|duckduckgo|slurp|archive\.org_bot|diffbot|perplexitybot|cohere-ai|ai2bot|youbot|imagesiftbot|omgili|proximic|trendictionbot|webzio|deepseekbot|kangaroo bot)/i; // 129/8353 googlebot fehlte (POST ging durch), Lesen/Vorschau bleibt frei

// Angriffsmuster mit wenigen Fehlalarmen. Normale deutsche Texte,
// Apostrophe ("geht's"), Mathe ("1=1"), Code-Woerter einzeln
// ("select" allein) oder Voice-Metadaten loesen nichts aus.
const PATTERNS131=[{re:/powershell\s+-enc\b/i,cat:'command'}];
const PATTERNS = [
  // 132/8673: Code-Ausfuehrung mit Quote (Function/eval/
  // Timer war nur mit bestimmter Quote-Form geblockt),
  // Shell-/Interpreter-Kommandos nur mit Argumenten
  // (harmloses 'python is a snake'/'cmd key' bleibt Text).
  ['xss', /\b(?:new\s+)?Function\s*\(\s*['"`]/],
  ['xss', /\beval\s*\(\s*['"`]/],
  ['xss', /\b(?:setTimeout|setInterval)\s*\(\s*['"`]/],
  ['command', /\bpowershell(?:\.exe)?\s+-(?:enc|encodedcommand|e|command|c)\b/i],
  ['command', /\bcmd(?:\.exe)?\s+\/c\s+\S/i],
  ['command', /\bbash\s+-i\b[^\n]{0,60}\/dev\/tcp\//i],
  ['command', /\bnc\s+(?:-e|-c)\s+\/(?:bin|usr\/bin)\//i],
  ['command', /\b(?:python3?|node|deno|bun|perl|ruby|php)\s+-(?:c|e|r)\s+['"`]/i],
  ['command', /<\?php\b[^>]{0,120}\b(?:system|exec|shell_exec|passthru|eval)\s*\(/i],
  ['xss', /\\u00(?:3c|3e)\s*\/?\s*(?:script|svg|img|iframe)\b/i], // 133 unicode-escape script
  ['command', /\b(?:os\.system|os\.popen|subprocess\.(?:run|Popen|call)|__import__\s*\(\s*['"]os['"]|child_process|process\.env\b[^\n]{0,40}(?:secret|key|token|password))/i], // 133
  ['command_injection', /\bchmod\s+\+x\s+\S+\s*(?:&&|;|\|\|)\s*\S/i], // 133
  // 134/8874: Sandbox-/Runtime-Ausbruch + Escape-Script.
  ['xss', /\bconstructor\s*\.\s*constructor\s*\(|\bReflect\s*\.\s*apply\s*\(\s*(?:eval|Function)\b|\bset(?:Timeout|Interval)\s*\(\s*(?:alert|eval|Function|prompt|confirm)\b/i],
  ['command', /\b(?:Deno\s*\.\s*Command|Bun\s*\.\s*(?:spawn|spawnSync|\$)|globalThis\s*\.\s*process|process\s*\.\s*mainModule)\s*\(?/i],
  ['xss', /\\(?:x3c|u\{0*3c\}|u003c)\s*\/?\s*(?:script|svg|img|iframe)\b|String\.fromCharCode\s*\(\s*(?:60|0x3c)\s*,/i],
  ['sqli', /\b(?:rlike|regexp)\s*\(\s*select\b|\b\d+\s+(?:rlike|regexp)\s*\(\s*select\b/i],
  ['ssrf', /(?:^|[\s"'(])\/\\(?:127\.\d+\.\d+\.\d+|10\.\d+\.\d+\.\d+|192\.168\.\d+\.\d+|169\.254\.169\.254|localhost)(?:[:\/?#\s]|$)/i],
  // 132/8673: nackte Oktal-/Hex-/Dezimal-IP als Host in
  // URL-Form (017700000001 = 127.0.0.1) auch im Text.
  ['ssrf', /https?:\/\/(?:0[0-7]{7,11}|0x[0-9a-f]{6,8}|\d{7,10})(?::\d+)?(?:[/?#]|$)/i],
  ['xss', /<\s*(script|iframe|object|embed|form|base|meta|link|svg|math|details|video|audio|body|html|animate|set|handler|marquee|isindex|keygen)[\s/>]/i], // 108/6276, 110/6476 marquee/isindex/keygen
  ['xss', /<\s*img[^>]+on\w+\s*=/i],
  ['xss', /\bon(error|load|click|dblclick|mouseover|mouseenter|mouseleave|mousedown|mouseup|focus|focusin|focusout|blur|toggle|start|begin|animationstart|animationend|transitionend|pointerover|pointerenter|pointerdown|keydown|keyup|keypress|input|change|submit|contextmenu|wheel|scroll|resize|dragstart|drop|play|canplay|loadeddata|begin|end|paste|copy|cut|auxclick|pointermove|pointerup|pointercancel|pointerout|pointerleave|touchstart|touchend|touchmove|animationcancel|beforeinput|compositionstart|compositionend|invalid|search|select|slotchange|beforetoggle|canplaythrough|cuechange|durationchange|emptied|ended|formdata|loadedmetadata|loadstart|message|offline|online|pagehide|pageshow|pause|playing|popstate|progress|ratechange|reset|seeked|seeking|stalled|suspend|timeupdate|unload|volumechange|waiting|gotpointercapture|lostpointercapture|visibilitychange|beforeunload|hashchange|afterprint|beforeprint|drag|dragend|dragenter|dragleave|dragover|abort)\s*=\s*["'`\w(]/i], // 106/108, 109/6371 Handler-Liste vollstaendig
  ['xss', /\b(srcdoc|xlink:href)\s*=\s*["'`]?\s*(javascript|data\s*:\s*text\/html|<)/i], // 109/6371
  ['xss', /\bformaction\s*=\s*["'`]?\s*(javascript|data\s*:\s*text\/html)\s*:/i], // 106
  ['xss', /(javascript|vbscript|livescript|mocha)\s*:|data\s*:\s*text\/html\s*[;:]/i], // 126/8074 livescript/mocha
  ['xss', /\bbehavior\s*:\s*url\s*\(/i], // 126/8074 CSS behavior:url(.htc) // 113 data:text/html;base64 (war nur mit Doppelpunkt)
  ['xss', /style\s*=\s*["'][^"']*expression\s*\(|\bexpression\s*\(\s*(alert|document|eval|window)\b/i], // 113 CSS-expression, Mathe-Text bleibt
  ['xss', /document\s*\.\s*(cookie|location|write)\b/i],
  // 129/8351: 128-Operator-Form war Fehlalarm-Generator
  // ('and songs like this', 'or music like hardtekk', 'this and
  // that is fine', 'show tables at the restaurant' = sqli-403).
  // Jetzt Zahl/Quote/Klammer vor OR/AND/XOR oder Zahl/Quote als
  // Operand noetig; Restformen 1 OR a=a/NOT a/(1=1)/REGEXP/
  // BETWEEN/CHAR/CONVERT/(CASE WHEN) bleiben zu, Satz-Text frei.
  ['sqli', /(?:\d|['")]|\))\s*(?:or|and|xor)\s+['"]?[\w]+['"]?\s*(?:<=>|<=|>=|<>|!=|<|>|=)\s*['"]?[\w]+/i], // 129 1 OR a=a/x>y, ' OR a=a
  ['sqli', /\b(?:or|and|xor)\s+(?:\d+\s*(?:<=>|<=|>=|<>|!=|<|>|=)\s*\d+\s*(?:--|#|;|\/\*|\)|$|\blimit\b|\bunion\b|\border\s+by\b|\bgroup\s+by\b)|['"][\w%]*['"]\s*(?:<=>|<=|>=|<>|!=|<|>|=|like|regexp|rlike)\s*['"][\w%]*)/i], // 129 nackt Zahl nur Ende/Kommentar ('or 1=1 ist Mathe' frei), Quote-Operand immer
  ['sqli', /(?:\d|['")])\s*(?:or|and|xor)\s+(?:['"]?[\w%]+['"]?\s+(?:like|regexp|rlike|sounds\s+like)\s+['"]?[\w%]|['"]?[\w]+['"]?\s+is\s+(?:not\s+)?(?:null|true|false)\b|not\s+['"]?[\w]+['"]?\s*(?:--|#|;|\/\*|\)|$)|['"]?[\w]+['"]?\s+between\s+['"]?[\w]+)/i], // 129 LIKE/IS-NULL/NOT a/BETWEEN nur mit Zahl/Quote davor
  ['sqli', /(?:\d|['")])\s*(?:or|and|xor)\s*\(\s*(?:case\s+when\b|['"]?[\w]+['"]?\s*(?:<=>|<=|>=|<>|!=|<|>|=)\s*['"]?[\w]+|select\b)/i], // 129 1 OR (1=1)/(CASE WHEN..)
  ['sqli', /(?:\d|['")])\s*(?:or|and|xor)\s+(?:char|chr|convert|cast|ascii|ord|unhex|hex)\s*\(/i], // 129 1 OR CHAR(49)=/CONVERT(int,..)
  ['sqli', /(?:\d|['")])\s*(?:having|group\s+by|order\s+by)\s+\d+(?:\s*,\s*\d+)*\s*(?:=\s*\d+\s*)?(?:--|#|;|\/\*|$)/i], // 129 1 GROUP BY 1,2 / 1 HAVING 1=1, 'group by 1=1 ist Mathe' frei
  ['sqli', /\b(?:show\s+(?:tables|databases|columns)(?:\s+(?:from|in)\s+\w+)?\s*(?:;|--|#|$)|describe\s+(?:users|accounts|admins|sessions|tokens|credentials|passwords|messages|profiles)\s*(?:;|--|#|$)|pragma\s+(?:table_info|database_list|integrity_check|foreign_key_list)\s*\(|vacuum\s+into\s+['"]|copy\s+(?:users|accounts|admins|sessions|tokens|credentials)\s+(?:to|from)\b|copy\s+\w+\s+(?:to|from)\s+(?:['"(]|program\b|stdin\b|stdout\b)|set\s+password\s+for\s+(?:['"]|\w+\s*(?:=|@)))/i], // 129 DDL nur echt, Restaurant/Copy-Text/Passwort-Hilfe frei
  ['xss', /\bon(repeat|activate|beforeactivate|beforecopy|beforecut|beforepaste|command|interest|open|animationiteration|transitionrun|transitionstart|transitioncancel|scrollend|selectstart|selectionchange|fullscreenerror|webkitfullscreenchange|mozfullscreenchange|orientationchange|devicemotion|deviceorientation|languagechange|unhandledrejection|rejectionhandled|enterpictureinpicture|leavepictureinpicture|beforexrselect|scrollsnapchange|scrollsnapchanging)\s*=\s*["'`\w(]/i], // 128+129/8352 Handler-Rest
  ['xss', /\b(?:eval\s*\(\s*(?:atob|unescape|decodeURIComponent|String\.fromCharCode)\s*\(|set(?:Timeout|Interval)\s*\(\s*['"`]|Function\s*\(\s*['"`][^'"`]{0,120}(?:alert|document|cookie|location|fetch|eval))/i], // 129/8352 eval(atob)/setTimeout('..')/Function('alert..'), 'eval ist Englisch' frei
  ['sqli', /\bunion[\s(]+(all[\s(]+)?select\b/i], // 111/6572 UNION(SELECT
  ['sqli', /\b(drop|truncate)\s+table\b/i],
  ['sqli', /;\s*(delete\s+from|insert\s+into|update\s+\w+\s+set|drop\s+|alter\s+table|create\s+table)\b/i],
  ['sqli', /['"]\s*(or|and)\s+['"]?\d+['"]?\s*=\s*['"]?\d+/i],
  ['sqli', /['"]\s*(or|and)\s+['"][a-z0-9_]+['"]\s*=\s*['"][a-z0-9_]+['"]?/i], // 106 'or'a'='a
  ['sqli', /\b(or|and)\s+1\s*=\s*1\s*(--|#|\/\*)/i],
  ['sqli', /\b(information_schema|pg_catalog|xp_cmdshell|load_file\s*\(|into\s+(out|dump)file)\b/i],
  ['sqli', /['"]\s*(and|or)\s+\(?\s*select\b/i], // 110/6476 Subselect
  ['sqli', /['"]\s*(or|and)\s+(not\s+)?exists\s*\(\s*select\b|\b(or|and)\s+exists\s*\(\s*select\b/i], // 118/7271 OR EXISTS(SELECT
  ['sqli', /['"]\s*(or|and)\s+['"]?[\w]+['"]?\s+in\s*\(\s*select\b/i], // 118/7271 OR 1 IN (SELECT
  ['sqli', /['"]\s*(or|and)\s*\(\s*['"]?[\w]+['"]?\s*(>=|<=|<>|!=|=|>|<)\s*['"]?[\w]+/i], // 118/7271 OR (1=1)
  ['sqli', /['"]\s*(or|and)\s+(true|false)\s*(--|#|;|$)/i], // 118/7271 OR TRUE--
  ['sqli', /['"]\s*(or|and)\s+['"]?[\w%]+['"]?\s+like\s+['"]?[\w%]/i], // 118/7271, 120/7471 OR 1 LIKE 1
  ['sqli', /['"]\s*(or|and)\s+['"]?[\w]+['"]?\s+between\s+['"]?[\w]+/i], // 118/7271 OR 2 BETWEEN 1 AND 3
  ['sqli', /['"]\s*(or|and)\s+not\s+['"]?[\w]+['"]?\s*(>=|<=|<>|!=|=|>|<)/i], // 118/7271 OR NOT 1=2
  ['sqli', /['"]\s*(or|and)\s+['"]?[\w]+['"]?\s+(regexp|sounds\s+like)\s+['"]/i], // 119/7371 OR 'x' REGEXP 'x
  ['sqli', /['"]\s*(or|and)\s+['"]?[\w]+['"]?\s+xor\s+['"]?[\w]+/i], // 119/7371 OR 1 XOR 1
  ['sqli', /['"]\s*(or|and)\s+case\s+when\b/i], // 119/7371 OR CASE WHEN
  ['sqli', /['"]\s*(or|and)\s+['"]?[\w]+['"]?\s+is\s+(not\s+)?(null|true|false)\b/i], // 119/7371 OR 1 IS NOT NULL
  ['sqli', /['"]\s*(or|and)\s+not\s+(true|false)\b/i], // 119/7371 OR NOT FALSE
  ['sqli', /['"]\s*(or|and)\s+['"]?[\w]+['"]?\s+in\s*\(\s*['"]?[\w]+/i], // 119/7371 OR 1 IN (1,2)
  ['sqli', /\w['"]#($|\s)/], // 119/7371 admin'# Kommentar-Abschneiden
  ['sqli', /['"]\s*\)\s*(or|and)\s*\(\s*['"]?[\w]+['"]?\s*(>=|<=|<>|!=|=|>|<)\s*['"]?[\w]+/i], // 120/7471 ') OR ('1'='1
  ['sqli', /['"]\s*(or|and)\s+(['"])\2\s*=\s*['"]/i], // 120/7471 ' OR ''='
  ['sqli', /\b\d+\s+(or|and)\s+\d+\s*(>=|<=|<>|!=|=|>|<)\s*\d+\s*(--|#|;|$|\blimit\b|\bunion\b|\border\s+by\b|\bgroup\s+by\b)/i], // 120/7471 numerisch 1 AND 1=2, Satz-Text bleibt
  ['sqli', /['"]\s*(or|and)\s+(char|chr|ascii|unhex)\s*\(/i], // 120/7471 OR CHAR(49)=
  ['sqli', /['"]\s*\|\|\s*['"]?\d+['"]?\s*=\s*['"]?\d+/], // 120/7471 '||1=1 MySQL-OR
  ['sqli', /\bexecute\s+immediate\b|\bexec\s*\(/i], // 120/7471 EXECUTE IMMEDIATE
  ['sqli', /\b(extractvalue|updatexml|xmltype)\s*\(/i], // 110/6476
  ['sqli', /['"]\s*(or|and)\s+['"]?[\w]+['"]?\s*(>=|<=|<>|!=|=|>|<)\s*['"]?[\w]+/i], // 111/6572 ' OR 2>1-- / 'a'<'b
  ['sqli', /\b(sleep|benchmark|pg_sleep)\s*\(|\bwaitfor\s+delay\b/i], // 111 WAITFOR DELAY ohne Klammer
  ['sqli', /\b(load\s+data\s+infile|copy\s+\w+\s+from\s+program|pg_read_file\s*\(|pg_ls_dir\s*\(|utl_http\b|dbms_pipe\b|attach\s+database\b)/i], // 111/6572
  ['sqli', /\bcopy\b[^;]{0,80}\bto\s+program\b|\b(pg_sleep_for|dblink|lo_export|lo_import)\s*\(/i], // 113 COPY (SELECT..) TO PROGRAM
  ['sqli', /['"]\s*;\s*--/],
  ['sqli', /['"]\s*\/\*\s*$|['"]\/\*/], // 114/6878 admin'/* Kommentar-Abschneiden
  ['sqli', /['"]\s*--(\s|$)/], // 109/6371 admin'--
  ['sqli', /\b(delete\s+from|insert\s+into|update\s+\w+\s+set|alter\s+table|grant\s+\w+\s+on)\b|\bcreate\s+table\s+(if\s+not\s+exists\s+)?[\w\"'`\[]+\s*\(/i], // 109/6371, 124 'create table for dinner' kein Fehlalarm
  ['ssti', /\$\{[^}]{0,80}(jndi|ldap|rmi|dns)\s*:/i], // 112 Log4Shell vor SSRF
  ['xxe', /<!\s*entity\s+%|%\s*\w+\s*;\s*<!|system\s+["'](file|http|https|php):/i], // 112 XXE-Parameter vor Traversal
  ['traversal', /(\.\.[/\\]){1,}/],
  ['traversal', /(\.\.|‥)\s*(;|%00|\u0000)?\s*[/\\]/i], // 111/6573 ..;/ ..%00/ ‥/
  ['traversal', /(\.|%2e|%c0%ae|%c0%2e){2}(\/|%2f|%5c|%c0%af|%c1%9c)/i], // 109/6371 Overlong-UTF8 ..%c0%af
  ['traversal', /(\/etc\/(passwd|shadow)|\/proc\/self|boot\.ini|win\.ini)\b/i],
  ['null_byte', /%00|%u0000/i], // 123/7775 kodiertes Null-Byte im Body wie in URL
  ['xxe', /<!\s*(doctype|entity)\b/i],
  ['xxe', /<\s*xi:include\b|xmlns:xi\s*=/i], // 120/7472 XInclude
  ['command_injection', /(;\s*|\|\s*|&&\s*|\$\()\s*(rm\s+-rf|cat\s+\/etc|wget\s+https?:|curl\s+https?:|nc\s+-|bash\s+-|sh\s+-c|powershell\b)/i],
  ['command_injection', /`\s*(curl|wget|nc|bash|sh|powershell|rm|id|whoami|uname|hostname|env|printenv|cat|ls|pwd|ps|ping)\b/i], // 110/6476, 113, 120/7472 `cat
  ['command_injection', /(;|\|\||&&|\||&)\s*(id|whoami|uname|hostname|ls|pwd|ps|env|printenv|history|mount|uptime|df|free)(\s+-\w+)?\s*(;|&&|\|\||\||&|$)/i], // 113, 120/7472 ;ls/& id & (Text '; id ist egal' bleibt)
  ['command_injection', /(;|\|\||&&|\$\()\s*(ls\s+-[a-z]|env\s*($|;|\|)|printenv\b|(?:curl|wget)\s+[\w-]+\.[a-z]{2,}\b)/i], // 119/7372, 120/7472 ;wget host
  ['command_injection', /(;|\|\||&&|\||&)\s*(?:(cat|ls|pwd|ps|netstat|ifconfig|history|mount|uptime)\s+(?:-\w|[/~.]|[\w-]+\.[a-z0-9]{1,8}\b|aux\b|ef\b)|(ping|nslookup|dig)\s+(?:-\w|localhost\b|[\w-]+\.[a-z]{2,}\b|\d{1,3}(?:\.\d{1,3}){3}\b))/i], // 123/7774 ;cat flag.txt/;ls -la/;ps aux/;ping host.tld, aber '; cat/ping/mount ist ...' bleibt Text
  ['command_injection', /(;|\|\||&&|\||&)\s*(python3?|perl|ruby|node|php)\s+-[cer]\b/i], // 120/7472 ;python3 -c
  ['command_injection', /(;|\|\||&&|\||&)\s*\/(bin|sbin|usr\/bin|usr\/sbin)\/(sh|bash|dash|zsh|ksh)\b/i], // 120/7472 ;/bin/sh
  ['command_injection', /\b(cat|ls|rm|curl|wget|ping|nc|bash|sh)\$\{?IFS\b/i], // 120/7472 ls${IFS}-la
  ['command_injection', /\$\(\s*</], // 120/7472 $(<flag.txt)
  ['ssrf', /\b(file|gopher|dict|ftp|tftp|ldap|ldaps|smb|afp|jar|netdoc|php|expect|phar|zip|rar|ssh2|data|redis|rediss|mongodb(?:\+srv)?|mysql|postgres(?:ql)?|amqp|sftp|ssh|telnet|smtp|pop3|imap|mqtt):\/\//i], // 111/6573, 113, 120/7472 DB-/Mail-Schemata
  ['ssrf', /\bwss?:\/\/(localhost|127\.|10\.|192\.168\.|172\.(1[6-9]|2\d|3[01])\.|169\.254\.|\[::1\])/i], // 120/7472 ws nur privat (oeffentlicher WS-Link bleibt)
  ['ssrf', /\bphp:(filter|input|memory|temp)\b/i], // 111 php:filter ohne //
  ['ssrf', /\b(jar|netdoc):(https?|file):/i], // 110/6476 jar:http: ohne //
  ['ssrf', /169\.254\.169\.254|metadata\.google\.internal|100\.100\.100\.200/i],
  ['ssrf', /169\.254\.170\.2|fd00:ec2::254|metadata\.google\b|instance-data\b/i], // 112/6671 Cloud-Metadaten
  ['ssti', /(\{\{|\$\{|#\{|<%[=#]?|\{%)\s*[^}]{0,60}(\d\s*[*+]\s*['"]?\d|config|self\.|request\.|__class__|__subclasses__|import\s+os|system\s*\()/i], // 112 SSTI, 119/7372 {{7*'7'}}, {{name}} bleibt
  ['crlf', /(%0d%0a|%0a|%0d|\r\n|\n|\r)\s*(set-cookie|location|content-type|content-length|transfer-encoding)\s*:/i], // 112 Header-Injection
  ['ldap_injection', /\)\s*\(\s*[|&!]\s*\(?\s*[\w-]+\s*=|\*\s*\)\s*\(\s*[\w-]+\s*=/], // 112 LDAP-Filter
  ['xpath_injection', /['"]\s*(or|and)\s+(count|substring|string-length)\s*\(|\/\/\w+\[\s*@?[\w-]+\s*=/i], // 112 XPath
  ['command_injection', /\$\(\s*(curl|wget|nc|bash|sh|powershell|id|whoami|uname|cat|ls|pwd|ps|ping)\b|\|\|\s*(curl|wget|nc|bash|sh|cat|ls)\b/i], // 112, 120/7472 $(cat
  ['ssti', /(\$\{|#\{)[^}]{0,80}(class\.forname|java\.lang\.runtime|processbuilder|\bt\s*\()/i], // 113 Java-EL ${T(Runtime)}
  ['ssti', /\{\{[^}]{0,80}(cycler|joiner|namespace|lipsum)\s*(\.|\()/i], // 113 Jinja-Globals, {{name}} bleibt
  ['ssti', /(\{\{|\$\{|#\{)[^}]{0,80}(constructor|prototype|__proto__|process\.|require\s*\()/i], // 116/7078 {{constructor.constructor}}
  ['xss', /<\s*(noscript|title|textarea|noembed|noframes|xmp)[^>]*>\s*<\s*(a|img|svg|math)\b[^>]*\bon\w+\s*=/i], // 112 mXSS
  // 121/7571: SQLi ohne Quote (numerischer Kontext) - Satz-Text
  // wie '1 oder 2 Pizzen'/'Limit 1 pro Person' bleibt frei,
  // weil OR/AND + Vergleich/IN/SELECT/NOT bzw. Kommentar noetig.
  ['sqli', /\b\d+\s+(or|and)\s+['"]?[\w]+['"]?\s+in\s*\(\s*['"]?[\w]+/i], // 1 OR 1 IN (1,2)
  ['sqli', /\b\d+\s+(or|and)\s+\(\s*select\b/i], // 1 AND (SELECT
  ['sqli', /\b\d+\s+(or|and)\s+not\s+['"]?[\w]+['"]?\s*(>=|<=|<>|!=|=|>|<)/i], // 1 OR NOT 1=2
  ['sqli', /\b\d+\s+(or|and)\s+not\s+(true|false)\b/i], // 1 OR NOT TRUE
  ['sqli', /\b\d+\s+(or|and)\s+(['"])[a-z0-9_]*\2\s*=\s*(['"])[a-z0-9_]*\3/i], // 1 OR 'a'='a' / ''=''
  ['sqli', /\b\d+\s+(or|and)\s+(['"])[a-z0-9_%]*\2\s+like\s+(['"])[a-z0-9_%]*\3/i], // 1 OR 'a' LIKE 'a'
  ['sqli', /['"]\s*(or|and)\s+(['"])[a-z0-9_%]*\2\s+like\s+(['"])[a-z0-9_%]*\3/i], // 121 ' OR '' LIKE '%'
  ['sqli', /['"]\s*(having|group\s+by|order\s+by|limit)\s+[\w(]/i], // ' HAVING 1=1 / ' ORDER BY 1 / ' LIMIT 0,1
  ['sqli', /\b\d+\s+(group\s+by|order\s+by|having)\s+[\d(][^\n]{0,40}(--|#|\/\*|;)/i], // 1 GROUP BY 1,2-- / 1 ORDER BY 10--
  ['sqli', /['"]\s*(or|and)\s+(mid|left|right|substr|substring|ascii|ord|hex|unhex|char|chr|length|version|database|user|schema)\s*\(/i], // ' OR MID(version(),1,1)=
  ['sqli', /\b(gtid_subset|json_extract|json_value|extractvalue|updatexml|xmltype|sleep|benchmark|pg_sleep|waitfor\s+delay|load_file|into\s+(out|dump)file)\s*\(/i], // Blind-/Error-Funktionen auch ohne Quote
  ['sqli', /\b(ascii|ord|length|mid|substr|substring)\s*\(\s*(ascii|ord|length|mid|substr|substring)?\s*\(?\s*\(\s*select\b/i], // ASCII(SUBSTRING((SELECT
  // 121/7572: Command auch Pipe-nc/socat/Netz-/System-Tools.
  ['command_injection', /(;|\|\||&&|\||&)\s*(nc|ncat|netcat|socat|telnet|ftp|ssh|scp|sftp)\s+[-\w.]/i], // |nc host / ;socat / ;ssh host
  ['command_injection', /(;|\|\||&&|\||&)\s*(chown|chmod|kill|killall|reboot|shutdown|halt|poweroff|init|systemctl|service|docker|kubectl|aws|gcloud|az|iptables|ufw|crontab|useradd|usermod|passwd)\b/i], // ;reboot / ;docker run / ;kubectl get secrets
  ['command_injection', /(;|\|\||&&|\||&)\s*(curl|wget)\s+-[a-z]*\s+\S+\s*\|\s*(sh|bash)\b/i], // ;wget -qO- host|sh
  ['command_injection', /\|\s*(sh|bash|dash|zsh|python3?|perl|ruby|node|php)\s*(;|&&|\|\||$)/i], // curl host | sh (Pipe in Shell)
  // 121/7572: SSRF private Ziele auch im Fliesstext (URL-Felder
  // prueft inspectUrlValue zusaetzlich). Oeffentliche Links und
  // nackte LAN-IP ohne Schema im Satz bleiben frei.
  ['ssrf', /\bhttps?:\/\/(?:[^\s/@:]+(?::[^\s/@]*)?@)?(localhost|127\.\d{1,3}\.\d{1,3}\.\d{1,3}|10\.\d{1,3}\.\d{1,3}\.\d{1,3}|192\.168\.\d{1,3}\.\d{1,3}|172\.(1[6-9]|2\d|3[01])\.\d{1,3}\.\d{1,3}|169\.254\.\d{1,3}\.\d{1,3}|0\.0\.0\.0|\[::1\]|\[::\]|\[::ffff:[0-9a-f]{1,4}:[0-9a-f]{1,4}\]|\[64:ff9b::[0-9a-f:]|\[2002:[0-9a-f]{1,4}:[0-9a-f]{1,4}|\[fe[89ab][0-9a-f]:|\[f[cd][0-9a-f]{2}:)/i],
  ['ssrf', /\bhttps?:\/\/(?:[^\s/@:]+(?::[^\s/@]*)?@)?(2130706433|2852039166|3232235521|2886729729|0x7f000001|0xa9fea9fe|0xc0a80101|0177\.0\.0\.1|0251\.0376\.0251\.0376|127\.1|0x7f\.0\.0\.1)([:\/?#\s]|$)/i], // Dezimal-/Hex-/Oktal-IP
  ['ssrf', /(^|[\s"'(])\/\/(localhost|127\.\d+\.\d+\.\d+|10\.\d+\.\d+\.\d+|192\.168\.\d+\.\d+|172\.(1[6-9]|2\d|3[01])\.\d+\.\d+|169\.254\.\d+\.\d+|\[::1\])/i], // //127.0.0.1 protokoll-relativ
  ['ssrf', /\bhttps?:\/\/[^\s/]+\.(local|internal|lan|home|corp|intranet|private|svc|consul|localdomain|arpa|localhost)([:\/?#\s]|$)/i], // private Suffixe im Text
  // 124/7871: JS-Kontext-Injection (Quote+Semikolon/Minus+
  // alert/eval, Template ${alert(1)}) - harmloses 'alert ist
  // Englisch'/${name}/{{name}} bleibt Text (Klammer noetig).
  ['xss', /['"`]\s*;\s*(alert|prompt|confirm|eval|fetch|document\s*\.\s*(cookie|location|write)|window\s*\.\s*location|location\s*=)/i],
  ['xss', /['"]\s*-\s*(alert|prompt|confirm|eval)\s*\(/i],
  ['ssti', /(\$\{|#\{|\{\{)\s*(alert|prompt|confirm|eval|fetch|document|window|process|require|globalThis)\s*[.(]/i],
  // 124/7872: SQLi numerisch ohne Quote/OR (1 IN (SELECT,
  // 1 XOR 1=1, 1 LIKE 1--) - Mathe '1 in (1,2)'/'1 xor 0'
  // bleibt frei (SELECT/Kommentar/Vergleich noetig).
  ['sqli', /\b\d+\s+in\s*\(\s*select\b/i],
  ['sqli', /\b\d+\s+xor\s+\d+\s*(>=|<=|<>|!=|=|>|<)\s*\d+/i],
  ['sqli', /\b\d+\s+like\s+\d+\s*(--|#|;|\/\*)/i],
  // 124/7873: Netz-/System-Tools nach Trenner (Flag/Host/
  // Satzende noetig, '; route ist Englisch' bleibt Text).
  ['command_injection', /(;|\|\||&&|\||&)\s*(ifconfig|netstat|arp|ss|lsof|tcpdump|nmap|hydra|strace|ltrace|iptables|route)(\s+-\w|\s+[\w-]+\.[a-z]{2,}\b|\s+\d{1,3}(\.\d{1,3}){3}\b|\s*(;|&&|\|\||\||&|$))/i],
  ['command_injection', /(;|\|\||&&|\||&)\s*ip\s+(a|addr|address|link|route|neigh)\b/i],
  // 126/8071: SQLi Klammer/TRUE/nackte Zahl + DDL/DCL/SELECT-
  // Form (Satz-Text '0 oder 1'/'select music from playlist'/
  // 'grant ist Englisch' bleibt frei: Kommentar/WHERE/* noetig).
  ['sqli', /\b\d+\s*\)+\s*(or|and)\s*\(+\s*['"]?[\w]+['"]?\s*(>=|<=|<>|!=|=|>|<)\s*['"]?[\w]+/i],
  ['sqli', /\b\d+\s+(or|and)\s+(true|false)\s*(--|#|;|\/\*|\blimit\b|\bunion\b|$)/i],
  ['sqli', /['")]\s*(or|and)\s+\d+\s*(--|#|;|\/\*)/i],
  ['sqli', /\b(drop\s+(database|schema)\s+\w+|grant\s+all(\s+privileges)?\s+on\b|create\s+user\s+\S+\s+identified\s+by\b|replace\s+into\s+\w+\s*(values|select|\())/i],
  ['sqli', /\bselect\s+(\*|[\w]+(?:\s*,\s*[\w]+)*)\s+from\s+\w+\s+(where|join|union|order\s+by|group\s+by|limit|;|--|#)/i],
  ['sqli', /\bselect\s+\*\s+from\s+\w+/i],
  // 126/8072: Command Netz-/Interpreter-/Dev-Tools nach
  // Trenner (Aktion/Host/Flag noetig, '; host ist Gastgeber'/
  // '; pip ist Paketmanager'/'; find ist Englisch' bleibt).
  ['command_injection', /(;|\|\||&&|\||&)\s*(openssl\s+s_client\s+-connect|busybox\s+(nc|wget|sh|bash|telnet|ftp|tftp|httpd)\b|xterm\s+-display|(?:awk|gawk|mawk)\b[^;]{0,60}system\s*\(|find\s+\S+[^;]{0,80}-exec\b|host\s+(?:[\w-]+\.[a-z]{2,}|\d{1,3}(?:\.\d{1,3}){3})\b)/i],
  ['command_injection', /(;|\|\||&&|\||&)\s*(python3?\s+-m\s+http\.server|php\s+-S\s+\S+|ruby\s+-run\s+-e\s+httpd|lua\s+-e\b|groovy\s+-e\b|scala\s+-e\b|julia\s+-e\b|rscript\s+-e\b|octave\s+--eval\b|perl\s+-M\S+\s+-e\b)/i],
  ['command_injection', /(;|\|\||&&|\||&)\s*(setsid|nohup|timeout\s+\d+|screen\s+-\w+|tmux\s+new|systemd-run|exec|source)\s+\S*(nc|ncat|bash|sh|\/bin\/|\/tmp\/|curl|wget)\b/i],
  ['command_injection', /(;|\|\||&&|\||&)\s*(terraform\s+(apply|destroy|plan)|ansible\b[^;]{0,60}-m\s+shell|vagrant\s+ssh|minikube\s+ssh|helm\s+(install|upgrade)|git\s+clone|svn\s+checkout|hg\s+clone|pip3?\s+install|npm\s+(install|exec)|gem\s+install|cargo\s+install|go\s+run|javac\s+\S+\.java|gcc\s+-o\b|cc\s+\S+\.c\b|make\s+(install|run)|mvn\s+exec|gradle\s+run|dotnet\s+run|mono\s+\S+\.exe|wine\s+\S+\.exe|virsh\s+start|vboxmanage\s+startvm)\b/i],
  ['command_injection', /(;|\|\||&&|\||&)\s*(?:curl|wget)\s+-[a-z]*[oO]\s+\S+\s+\S+/i],
  // 126/8073: SSRF-Text IPv6-expandiert/mapped-dotted +
  // Oktal-/Hex-Kurzform (oeffentliches [::ffff:8.8.8.8] frei).
  ['ssrf', /\bhttps?:\/\/\[(?:0(?::0){6}:[01]|::ffff:(?:127|10|169\.254)\.\d+\.\d+\.\d+|::ffff:192\.168\.\d+\.\d+|::ffff:172\.(?:1[6-9]|2\d|3[01])\.\d+\.\d+)\]/i],
  ['ssrf', /\bhttps?:\/\/(?:0177(?:\.0+){2}\.0*1|0177\.0*1|0x7f(?:\.0+){0,2}\.0*1|0x7f\.0*1|012(?:\.\d{1,3}){3}|0300\.0250(?:\.\d{1,3}){2}|127\.0\.0*1)([:\/?#\s]|$)/i],
  // 126/8074: JS-Injection auch Backtick-Minus (124 nur Quote).
  ['xss', /['"`]\s*-\s*(alert|prompt|confirm|eval)\s*\(/i],
  // 127/8171: SQLi nacktes OR-Vergleich am Satzende, CASE/
  // IS-NULL/NOT/Hex/Blind numerisch, sensible SELECT-Form,
  // TRUNCATE/DROP/ALTER/REVOKE/MERGE (Satz-Text bleibt frei:
  // 'select music from playlist'/'truncate ist Englisch').
  ['sqli', /(^|[\s(])(or|and)\s+\d+\s*(>=|<=|<>|!=|=|>|<)\s*\d+\s*(--|#|;|\/\*|$)/i],
  ['sqli', /\b\d+\s+(or|and)\s+(case\s+when\b|['"]?[\w]+['"]?\s+is\s+(not\s+)?(null|true|false)\b|not\s+\d+\s*(--|#|;|$)|0x[0-9a-f]+\s*=\s*0x[0-9a-f]+|(substring|substr|mid|left|right|ascii|ord|length|char_length)\s*\()/i],
  ['sqli', /\b\d+\s+(or|and)\s+(['"])[a-z0-9_%]*\2\s+like\s+(['"])[a-z0-9_%]*(\3|$)/i],
  ['sqli', /\bselect\s+(password|passwd|pwd|email|token|secret|hash|api_key|session|is_admin)\b[^;]{0,60}\bfrom\s+\w+|\bselect\s+[\w]+(?:\s*,\s*[\w]+)*\s+from\s+(users|accounts|admins|sessions|tokens|credentials|passwords)\b/i],
  ['sqli', /\b(truncate\s+(users|accounts|sessions|tokens|admins|messages|posts|comments|profiles)\b|drop\s+(index|view|procedure|function|trigger|user)\s+\w+|alter\s+user\s+\S+\s+identified\s+by|revoke\s+\w+(\s+\w+)?\s+on\s+\w+\s+from|merge\s+into\s+\w+\s+using\b)/i],
  // 127/8174: XSS weitere Handler, Quote-Plus-JS, moz-binding
  // ('onclose ist Englisch'/'dialog ist Fenster' bleibt frei).
  ['xss', /\bon(close|cancel|beforematch|messageerror|securitypolicyviolation|storage|show|mousewheel|fullscreenchange|contextlost|contextrestored|pointerrawupdate|contentvisibilityautostatechange|webkitanimationend|webkittransitionend)\s*=\s*["'`\w(]/i],
  ['xss', /['"`]\s*\+\s*(alert|prompt|confirm|eval)\s*\(|-moz-binding\s*:\s*url\s*\(/i],
  // 127/8173: SSRF-Text Spezialbereiche (wie isPrivateHost),
  // Localhost-DNS-Namen, IPv6 Discard/Doku/Multicast/mapped.
  ['ssrf', /\bhttps?:\/\/(?:[^\s/@:]+(?::[^\s/@]*)?@)?(?:100\.(?:6[4-9]|[7-9]\d|1[01]\d|12[0-7])\.\d+\.\d+|192\.0\.[02]\.\d+|198\.(?:1[89]\.\d+\.\d+|51\.100\.\d+)|203\.0\.113\.\d+|(?:22[4-9]|23\d|24\d|25[0-5])\.\d+\.\d+\.\d+)([:\/?#\s]|$)/i],
  ['ssrf', /\bhttps?:\/\/[^\s/]+\.(?:lvh\.me|localtest\.me|traefik\.me|localho\.st|vcap\.me|local\.gd)([:\/?#\s]|$)|\bhttps?:\/\/(?:lvh\.me|localtest\.me|traefik\.me|localho\.st|vcap\.me|local\.gd)([:\/?#\s]|$)/i],
  ['ssrf', /\bhttps?:\/\/\[(?:100::[0-9a-f:]*|2001:db8(?::[0-9a-f:]*)?|ff[0-9a-f]{2}:[0-9a-f:]*|0(?::0){4}:ffff:(?:127|10)\.\d+\.\d+\.\d+|0(?::0){4}:ffff:192\.168\.\d+\.\d+|::ffff:100\.(?:6[4-9]|[7-9]\d|1[01]\d|12[0-7])\.\d+\.\d+)\]/i],
  // 127/8172: Command Interpreter/LOLBins/DB-Clients/Datei-
  // Tools nach Trenner (Flag/Host/Pfad noetig, '; cmd ist
  // Abkuerzung'/'; sqlite ist Datenbank' bleibt Text).
  ['command_injection', /(;|\|\||&&|\||&)\s*(deno\s+(eval|run)|bun\s+(-e|run)|pwsh\s+-|cmd\s+\/[ck]\b|certutil\s+-(urlcache|decode|encode)|mshta\s+\S+|regsvr32\s+\/|rundll32\s+\S+|wmic\s+\w+\s+call|bitsadmin\s+\/transfer)/i],
  ['command_injection', /(;|\|\||&&|\||&)\s*(sqlite3\s+\S+\.(db|sqlite)|mysql\s+-[hup]|psql\s+-[hUc]|redis-cli\s+(-h|flushall|flushdb|config)|mongosh?\s+\S+|smbclient\s+\/\/|ldapsearch\s+-)/i],
  ['command_injection', /(;|\|\||&&|\||&)\s*(base64\s+(?:-\w+\s+)?[\/~.]|xxd\s+\S+\.\w+|tar\s+-[a-z]*[cx]|dd\s+if=|mkfifo\s+\/|unshare\s+-\w|nsenter\s+-|gdb\s+-ex|tee\s+\/(tmp|etc|var)\/|xargs\s+-\w+\s+(rm|sh|bash)|at\s+(now|\d{1,2}:\d{2})\b)/i],
  ['command_injection', /(?:`|\$\()\s*(base64|xxd)\b/i],
];

// Felder, deren Inhalt nie als Text gescannt wird (Passwoerter
// duerfen alles enthalten, Base64/Token sind keine Texte).
const SKIP_SCAN_KEYS = new Set([
  'password', 'new_password', 'current_password', 'old_password',
  'token', 'code', 'state', 'data_base64', 'audio_base64', 'data_url',
  'image_base64', 'avatar_data', 'banner_data', 'idempotency_key',
  'client_msg_id', 'audio_hash', 'join_code',
]);
const SKIP_SCAN_KEYS_FLAT = new Set([...SKIP_SCAN_KEYS]
  .map((k) => k.replace(/[^a-z0-9]/g, ''))); // 106 CamelCase
const URL_KEYS = /(^|_)(url|urls|uri|uris|link|links|href|target|callback|webhook|redirect|fetch|proxy|endpoint|src|next|return|continue|destination|goto|website|homepage|webseite|host|hostname|domain|download|import|rss|source|site|dest|remote|external|server|origin|ip|photo|photos|image|images|picture|avatar|banner|icon|thumbnail|cover|forward|postback|pingback|notify|outbound|relay|video|videos|media|datei|file|files|attachment|anhang|bild|bilder|foto|fotos|audio|stream|clip|song|musik|webadresse|internetadresse|profilseite)($|_)/i; // 116/7072, 117/7175 video/media/datei/bild/audio/stream // 109/6371, 110/6476, 114/6878 ip/ip_address (private IP im Feld = SSRF-Ziel, oeffentliche bleibt)
// 107/6173: CamelCase wie Snake (websiteUrl/redirectUrl/URLValue
// umgingen die SSRF-Pruefung, website_url wurde geblockt).
const urlKeyNorm = (k) => String(k).normalize('NFKC') // 122/7673 Fullwidth-Key wie ASCII
  .replace(/[\u00ad\u061c\u180e\u200b-\u200f\u202a-\u202e\u2060\u2066-\u2069\ufeff]/g, '')
  .replace(/\[[^\]]*\]/g, '') // 109 links[0]
  .replace(/[-.\s]+/g, '_') // 111/6574 website-url/callback.url/website url
  .replace(/([A-Z]+)([A-Z][a-z])/g, '$1_$2')
  .replace(/([a-z0-9])([A-Z])/g, '$1_$2').toLowerCase()
  .replace(/(\D)\d+(?=_|$)/g, '$1'); // 109 url0/redirect1
const isUrlKey = (k) => URL_KEYS.test(urlKeyNorm(k))
  // 118/7272: flache Komposita ohne Trenner/CamelCase
  // (downloadlink/redirecturl/callbackurl/imageurl/
  // zieladresse gingen durch, download_link war geblockt).
  || (() => { const f = String(k).normalize('NFKC').toLowerCase().replace(/[^a-z0-9]/g, ''); // 122/7673
       return (/(url|uri|link|adresse|bild|foto|datei|pfad|album|galerie)$/.test(f) && f.length > 7) // 119/7373 profilbild/videodatei/dateipfad
         || ['weiterleitung', 'umleitung', 'rueckleitung',
             'rückleitung', 'ziel', 'rueckruf', 'rückruf',
             'domainname', 'webcam'].includes(f); })();
// 129/8353: Open-Redirect-Felder (next/return/continue/goto)
// duerfen nur intern zeigen - absolut/protokoll-relativ extern
// war frei (//evil.example/phish). Profil-Website/Link extern
// bleibt frei (kein Redirect-Feld), intern /pfad bleibt frei.
const REDIRECT_KEYS129 = new Set(['next', 'return', 'return_url',
  'returnurl', 'continue', 'continue_url', 'goto', 'redirect',
  'redirect_url', 'redirecturl', 'weiterleitung', 'umleitung']);
function isOpenRedirect129(key, value) {
  if (!REDIRECT_KEYS129.has(urlKeyNorm(key))) return false;
  const v = String(value).normalize('NFKC')
    .replace(/[\u00ad\u200b-\u200f\u202a-\u202e\u2060\ufeff]/g, '')
    .trim().replace(/[\t\n\r]/g, '');
  return /^(?:https?:)?\/\//i.test(v) || /^\/\\/.test(v)
    || /^\\\\/.test(v) || /^[a-z][a-z0-9+.-]*:/i.test(v);
}
// 130/KI9 (8488): geloeschte Bereiche bleiben 410, auch statisch.
// 129/8357: dito, Middleware functions/_middleware.js routet hierher.
// Pages-_redirects kann nur 200/301/302/303/307/308 (410 waere
// ungueltig und wuerde die Datei kippen) - create/feed standen
// dort als 302 auf / und maskierten das Geloeschtsein. Guard
// antwortet jetzt ehrlich 410, sobald er vor statischen Routen
// haengt; Integrator muss statische Gone-Pfade per Function/
// Middleware hierher routen (functions/ ist nicht KI6-Datei),
// sonst faellt Pages auf die SPA zurueck (s. AUDIT129-KI6).
// Aktuelle Dateien (mensch3d132.js, chat/live/games/profile)
// und Kern-Routen sind nie Gone.
export function isStaticGonePath(pathname) {
  let p = String(pathname || '').normalize('NFKC').replace(/\\/g, '/')
    // 132/8671: Zero-Width/Bidi + Homoglyphen wie Moderation,
    // sonst war /fe<ZWSP>ed bzw. /f<kyrill-e>ed kein Gone-Pfad.
    .replace(/[\u00ad\u061c\u180e\u200b-\u200f\u202a-\u202e\u2060\u2066-\u2069\ufeff]/g, '')
    .replace(/[аеорсухіјѕһкмнтвαορτυχικνε]/g, (c) => ({'а':'a','е':'e','о':'o','р':'p','с':'c','у':'y','х':'x','і':'i','ї':'i','ј':'j','һ':'h','к':'k','м':'m','н':'h','т':'t','в':'b','α':'a','ο':'o','ρ':'p','τ':'t','υ':'u','χ':'x','ι':'i','κ':'k','ν':'v','ε':'e'})[c] || c);
  for (let i = 0; i < 8; i++) {
    try { const d = decodeURIComponent(p); if (d === p) break; p = d; }
    catch { break; }
  }
  p = p.normalize('NFKC')
    .replace(/[\u00ad\u061c\u180e\u200b-\u200f\u202a-\u202e\u2060\u2066-\u2069\ufeff]/g, '')
    .replace(/[\u0000-\u0020\u007f]/g, ''); // 133 feed%00/%09
  // 132/8671: Punkt-Segmente wie der Browser aufloesen
  // (/chat/../feed ist /feed, /feed/../chat bleibt Kern).
  const rawSegs = [];
  for (const seg of p.split('/')) {
    if (!seg || seg === '.') continue;
    if (seg === '..') { rawSegs.pop(); continue; }
    rawSegs.push(seg);
  }
  const stripExt132 = (x) => {
    let y = x;
    // 132/8671: Endungen wiederholt + jede Datei-Endung
    // (feed.html.html, feed.htm.json, feed.js/css/php5/jsp/
    // xml/txt waren SPA statt 410). Kern-Dateien wie
    // mensch3d132.js/chat.js werden unten nie Gone, weil
    // ihr erstes Segment Kern ist.
    for (let i = 0; i < 4; i++) {
      const z = y.replace(/\.+$/, '')
        .replace(/\.(?:html?|json|php\d?|aspx?|jsp|xml|txt|js|css|map|ico|png|jpe?g|svg|webp|gif|mp4|webm|mp3|wav|pdf|zip|gz|tar|sql|bak|old|orig|swp|env|cfg|ini|log|md|yml|yaml|toml)$/, '');
      if (z === y) break;
      y = z;
    }
    return y.replace(/\.+$/, '');
  };
  const segs = rawSegs
    .map((x) => stripExt132(x.split(';')[0]
      .replace(/([a-z0-9])([A-Z])/g, '$1-$2').toLowerCase()
      .replace(/[_+]/g, '-'))) // 132 CamelCase vor lower
    .filter(Boolean);
  if (!segs.length || segs[0] === 'api') return false;
  const first = segs[0];
  // 132/8671: Login-Seite selbst ist Kern, Provider darunter
  // ist geloeschtes Social-Login.
  if (first === 'login' && segs[1]) return true;
  if (first === 'signin' || first === 'sign-in') return true;
  /* 130/KI9 + 132/8671: alle komplett geloeschten Bereiche
     ehrlich 410, auch statisch. Kern nie Gone. */
  if (['create', 'create-menu', 'feed', 'youtube', 'yt',
      'you-tube', 'ytmusic', 'youtubemusic', 'youtubeshorts',
      'ytshorts', 'shorts', 'filter', 'filters', 'face-filter',
      'face-filters', 'gesichtsfilter', 'vorlagen', 'templates',
      'template', 'effekte', 'effects', 'effect', 'sticker',
      'stickers', 'video-upload', 'upload-video', 'own-videos',
      'own-video', 'my-videos', 'videos', 'videochat',
      'video-chat', 'posts', 'post', 'beitraege', 'beitrag',
      'highlights', 'highlight', 'social-login', 'social',
      'start-hub', 'captcha', 'turnstile', 'recaptcha',
      'hcaptcha',
      // 132/8671 Rest-Aliase
      'ytube', 'youtu-be', 'youtu.be', 'youtube-music', 'youtube-musik',
      'yt-music', 'youtubevideos', 'ytvideos', 'myyoutube',
      'y0utube', 'effekt', 'vorlage', 'gesicht-filter',
      'facefilters', 'beauty-filter', 'ar-filter',
      'camera-filter', 'kamera-filter', 'photo-filter',
      'bildfilter', 'filter-app', 'template-app',
      'sticker-pack', 'face-time', 'facetime', 'zoom',
      'skype', 'telefonat', 'anrufen', 'sociallogin',
      'oauth2', 'oidc', 'saml', 'openid', 'video',
      'google-login', 'facebook-login', 'apple-login',
      'tiktok-login', 'instagram-login', 'microsoft-login',
      'discord-login', 'github-login', 'twitter-login',
      'twitch-login', 'spotify-login', 'telegram-login',
      'linkedin-login', 'snapchat-login', 'reddit-login',
      'steam-login', 'paypal-login', 'signal-login',
      'whatsapp-login', 'x-login'].includes(first)) return true;
  if (/^(?:youtube|yt|filter|vorlagen|template|effekt|effect|sticker|captcha|turnstile)\d+$/.test(first)) return true;
  if (['oauth','sso','google-login','explore','entdecken','for-you','newsfeed','timeline','comments','kommentare','likes','upload','media','profile-videos','videocall','video-call','calls','call','roulette','slot','slots','poker','schach','chess','bingo','blackjack','facefilter','beauty','skin','wallpaper','hintergrund','reels','stories','pinwand','studio','creator','kurzvideos','clips','hochladen','erstellen'].includes(first)) return true;
  if (first==='auth'&&segs[1]) return true;
  if (/^(?:feed|posts|videochat|social|create|social-login|own-videos)\d+$/.test(first)) return true;
  // 132/8671: Suffix-Formen (feed-2, feed-beta, youtube-app,
  // filter-pro, signin-google, sign-in-with-google).
  if (/^(?:feed|create|youtube|yt|filter|filters|vorlagen|templates|effekte|effects|sticker|stickers|videochat|video-chat|social|social-login|posts|highlights|stories|reels|shorts|explore|studio|creator|captcha|turnstile|upload|media|comments|videos|own-videos|my-videos|oauth|sso|facetime|zoom|skype)(?:-\d+|-beta|-alpha|-app|-pro|-plus|-new|-alt|-old|-test|-dev|-live|-x)$/.test(first)) return true;
  if (/^(?:feed|create|youtube|filter|vorlagen|templates|effekte|effects|sticker|videochat|social|posts|highlights|stories|reels|shorts|explore|studio|captcha|turnstile|upload|media|comments|videos)(?:beta|alpha|app|pro|plus|new|test|dev)$/.test(first)) return true; // 132 feedbeta
  if (/^(?:signin|sign-in)(?:-|$)/.test(first)) return true;
  // 133/8771: Rest-Aliase (login-/auth-<Provider>, Callback,
  // ownvideos, Ziffern-Suffixe, Suffix+Ziffer).
  if (/^(?:login|auth)-(?:google|facebook|apple|tiktok|instagram|microsoft|github|discord|twitter|twitch|spotify|telegram|linkedin|snapchat|reddit|steam|paypal|signal|whatsapp|x|zoom|skype)$/.test(first)) return true;
  if (/^(?:loginwith|signinwith|sign-in-with-?)(?:google|facebook|apple|tiktok|instagram|microsoft|github|discord|twitter|twitch|spotify|telegram|linkedin|snapchat|reddit|steam|paypal|signal|whatsapp|x)$/.test(first)) return true;
  if (['oauth2callback','oauth-callback','oauth2-callback','sso-login','openid-connect','ownvideos','myvideos','ownvideo','myvideo','facefilter','beautyfilter','gesichtsfilter2'].includes(first)) return true;
  if (/^(?:facefilter|beautyfilter|gesichtsfilter|vorlage|effekte|templates|sticker|upload|media|highlights|recaptcha|hcaptcha|zoom|skype|facetime|face-time|saml|oidc|openid|videochat|create-menu|own-videos|my-videos)\d+$/.test(first)) return true;
  if (/^(?:youtube|filter|create-menu|feed|videochat|social|captcha|turnstile|upload|media|videos|posts|highlights|stories|reels|shorts|explore|studio|creator|comments)-(?:app|beta|alpha|pro|plus|new|test|dev)\d+$/.test(first)) return true;
  if (/^(?:google|facebook|apple|tiktok|instagram|microsoft|github|discord|twitter|twitch|spotify|telegram|linkedin|snapchat|reddit|steam|paypal|signal|whatsapp|x)(?:-[a-z]+)?-(?:login|signin|sign-in|auth|oauth|sso)$/.test(first)) return true; // 133 apple-id-login
  // 134/8872: Rest-Aliase geloeschter Bereiche (Kern nie:
  // chat/live/games/profile/dating/wallet/support/admin/
  // news/login/register, chat-rooms/whatsapp bleibt Kern,
  // darum whatsapp/discord/meet/callback nackt NICHT Gone).
  if (['youtube-videos','youtube-video','youtube-channel',
      'yt-channel','ytapp','arfilter','snapfilter',
      'tiktokfilter','instagramfilter','discover-feed',
      'news-feed','foryou','fyp','creator-studio',
      'videoupload','auth-callback','sso-callback',
      'login-callback','microsoft-teams','teams-meeting',
      'google-meet','webex','gotomeeting','video-meeting',
      'teams'].includes(first)) return true;
  if (/^(?:youtube|yt|youtu-be)-[a-z0-9-]+$/.test(first)) return true;
  if (/^(?:face|beauty|ar|snap|tiktok|instagram|camera|kamera|gesichts?)-?filters?\d*$/.test(first)) return true;
  if (/^(?:own|my)-?videos?\d*$/.test(first)
      || /^video-?upload\d*$/.test(first)
      || /^upload-?video\d*$/.test(first)) return true;
  if (/^(?:youtube|yt|filter|filters|vorlagen|templates|effekte|sticker|feed|create|posts|videos|upload|media|highlights|stories|reels|shorts|explore|studio|creator|comments|videochat|social|captcha|turnstile)\d+(?:app|beta|alpha|pro|plus|new|test|dev)\d*$/.test(first)) return true;
  // 134/8871: aktuelle mensch3d134.js erlaubt, nie 410.
  // Alte/Alt-Formen (133/132, Grossschreibung, .min.js,
  // ohne Punkt, Extra-Segment) ehrlich 410.
  if (first === 'games' && rawSegs[1]
      && /^mensch3d\d+(?:\.min)?(?:\.js|js)$/i.test(rawSegs[1])
      && !(rawSegs[1] === 'mensch3d134.js' && rawSegs.length === 2))
    return true;
  return false;
}
export function staticGoneResponse(pathname) {
  if (!isStaticGonePath(pathname)) return null;
  return jsonResponse(410, 'feature_removed',
    'Dieser Bereich wurde entfernt.');
}
// 107/6173: Ziel-URL pruefen, auch protokoll-relativ (//host,
// /\\host) und nackte IP/localhost ohne Schema - Handler, die
// das gegen die eigene Origin aufloesen, landeten sonst intern.
function inspectUrlValue(cur) {
  const c = inspectText(cur); if (c) return c;
  const v = cur.normalize('NFKC') // 122/7673 Fullwidth-Host/Punkt wie ASCII
    .replace(/[\u00ad\u061c\u180e\u200b-\u200f\u202a-\u202e\u2060\u2066-\u2069\ufeff]/g, '')
    .replace(/[\u3002\uff0e\uff61]/g, '.')
    .trim().replace(/[\t\n\r]/g, '') // 119/7374 Browser strippt Tab/Newline im Host
    .replace(/%09|%0a|%0d/gi, '')
    .replace(/^[\u0000-\u0020]+/, ''); // 122 Browser strippt fuehrende C0/Spaces
  if (/^data:image\/(png|jpeg|gif|webp);base64,/i.test(v)) return null; // 110/6476 Bild-Data-URL kein SSRF
  let candidate = null;
  if (/^(\/\/|\/\\|\\\\\\)/.test(v)) candidate = 'https:' + v.replace(/\\/g, '/');
  // 116/7072: nackter Host ohne Schema (foo.localhost,
  // sub.lvh.me, 127.0.0.1.nip.io, foo.internal/lan/local)
  // fiel in den URL-Parse-Fehler und ging durch - nur die
  // https://-Form war geblockt. Host-foermig = mit Schema
  // pruefen; normaler Text mit Leerzeichen bleibt Text.
  // 118/7272: nackte Dezimal-/Hex-IP ohne Schema/Punkte
  // (2130706433/0x7f000001 = 127.0.0.1, URL-Parser normalisiert).
  else if (/^(0x[0-9a-f]+|\d{7,10}|0[0-7]{7,11})([:\/?#]|$)/i.test(v)) // 119/7374 nackte Oktal-IP 017700000001
    candidate = 'https://' + v;
  else if (/^(?:[^\s/@:]+(?::[^\s/@]*)?@)?(localhost|\[[0-9a-fA-F:]+\])\.?([:\/?#]|$)/i.test(v) // 122 Userinfo/Punkt am Ende
      || /^(?:[^\s/@:]+(?::[^\s/@]*)?@)?[a-z0-9_-]+(\.[a-z0-9_-]+)+\.?([:\/?#]|$)/i.test(v) // 122 Underscore-Label
      || /^\d{1,3}(\.\d{1,3}){3}\.?([:\/?#]|$)/.test(v))
    candidate = 'https://' + v;
  else candidate = v;
  try {
    const u = new URL(candidate);
    if (!['http:', 'https:'].includes(u.protocol) || isPrivateHost(u.hostname)) return 'ssrf';
  } catch { /* kein URL-Wert, Handler meldet das ehrlich */ }
  return null;
}

const enc = new TextEncoder();
const checkedRequests = new WeakSet();
// 106/6073: Router-Rewrite/GET-500-Retry baut neue Request-
// Objekte aus einem schon geprueften Request - Markierung
// verhindert doppelte Rate-Zaehlung in app.js (Defense in Depth
// bleibt, nur nicht doppelt fuer denselben echten Request).
export function markFirewallChecked(req) {
  if (req && (typeof req === 'object' || typeof req === 'function'))
    checkedRequests.add(req);
}
const tablesByDb = new WeakMap();
let cleanupCounter = 0;

function jsonResponse(status, code, error, retryAfterSec) {
  const headers = {
    'content-type': 'application/json; charset=utf-8',
    'cache-control': 'no-store',
    'x-content-type-options': 'nosniff',
    'referrer-policy': 'no-referrer',
    'x-frame-options': 'DENY',
    // 109/6375: Security-Header auch ohne Router-finalize.
    'content-security-policy': "default-src 'none'; sandbox; frame-ancestors 'none'",
    'permissions-policy': 'camera=(), microphone=(), geolocation=(), payment=(), usb=()',
    'cross-origin-opener-policy': 'same-origin-allow-popups',
    'cross-origin-resource-policy': 'same-site',
    'x-permitted-cross-domain-policies': 'none',
  };
  if (status === 405) headers.allow = 'GET, POST, PUT, PATCH, DELETE, HEAD'; // 109/6378
  if (retryAfterSec) headers['retry-after'] = String(Math.max(1, Math.ceil(retryAfterSec)));
  // 112/6678: ehrlich reason (=Code) + retryable; Retry-After
  // nur wenn es wirklich eine Wartezeit gibt (429/Bann).
  const body = { ok: false, code, reason: code, error,
    retryable: status === 429 || status === 408 || status >= 500 };
  if (retryAfterSec) body.retry_after = Math.max(1, Math.ceil(retryAfterSec));
  return new Response(JSON.stringify(body), { status, headers });
}

async function sha256hex(text) {
  const buf = await crypto.subtle.digest('SHA-256', enc.encode(text));
  return [...new Uint8Array(buf)].map((b) => b.toString(16).padStart(2, '0')).join('');
}

const flagTrue = (v) => v === true
  || (typeof v === 'number' && Number.isFinite(v) && v > 0)
  || ['true', 'yes', 'ja', 'on', 'an', 'enabled', 'aktiv', 'y', 'active', 'wahr', 't']
    .includes(typeof v === 'string' ? v.trim().toLowerCase() : '')
  || (/^[+]?\d+(\.\d+)?([eE][+-]?\d+)?$/.test(typeof v === 'string' ? v.trim() : '')
    && Number(v) > 0);

function usernameKey(v) {
  return String(v ?? '').normalize('NFKC')
    .replace(/[\u00ad\u061c\u180e\u200b-\u200f\u202a-\u202e\u2060\u2066-\u2069\ufeff]/g, '') // 102/5661 wie app.js
    .trim().toLowerCase().replace(/[._\-\s]/g, '');
}

// Wie app.js isMainAdmin: Name allein vergibt nichts, Flag/Rang in
// der DB muss dazu kommen. Admin-Modus ist hier bewusst egal.
export function isFirewallMainAdmin(u) {
  if (!u || typeof u.username !== 'string') return false;
  // 109/6372: Name exakt wie app.js (108/6257) - Trenner-Variante
  // (mr_flammenfurz) ist ein anderes Konto und bekommt nie den
  // Haupt-Admin-Firewall-Bypass; usernameKey bleibt nur fuer die
  // Login-Behauptung (Eingabe-Variante findet sein Konto).
  const exactName = u.username.normalize('NFKC')
    .replace(/[\u00ad\u061c\u180e\u200b-\u200f\u202a-\u202e\u2060\u2066-\u2069\ufeff]/g, '')
    .trim().toLowerCase();
  if (exactName !== MAIN_ADMIN_USERNAME) return false;
  // 100/5463: Rang-Schreibweisen exakt wie app.js roleNorm
  // ('super admin', 'haupt_admin', '2.0', '+3', '03', Zahl 2/3) -
  // sonst verlor der Haupt-Admin nur in der Firewall seinen
  // Schutz und wurde rate-gebannt, obwohl app.js ihn kennt.
  // 130/8476 trenner-unempfindlich wie Router-Rettung (exakter
  // Name oben bleibt Pflicht, Fremde werden nie Admin).
  const roleRaw = String(u.role ?? '').trim().toLowerCase();
  const role = roleRaw.replace(/[._\-\s]+/g, '');
  return flagTrue(u.is_main_admin) || flagTrue(u.is_admin)
    || ['admin', 'superadmin', 'administrator', 'hauptadmin',
      'mainadmin'].includes(role)
    // Zahl-Rang auf Rohwert pruefen ('2.00' nicht zu '200').
    || (/^[+]?\d+(\.0+)?$/.test(roleRaw)
      && Number(roleRaw) >= 2 && Number(roleRaw) <= 3);
}

// Pfad normalisieren wie Router: /api-Praefix weg, klein,
// doppelte Slashes zusammen. Rueckgabe ohne fuehrenden Slash.
// 105/KI8: auch %-kodiert/Underscore/;-Param/Endpunkt/Fullwidth/
// Backslash wie Router-Guard - sonst waren health;foo,
// me%2fmoderation%2fappeal, friend_voice, support/bug_reports
// hier nicht neverBlock/Upload/Write und Health/Einspruch/Voice
// konnten falsch blockiert bzw. mit falscher Kappe abgelehnt
// werden. Nur Klassifikation/NeverBlock, nie Routing/Anzeige.
export function normalizeApiPath(pathname) {
  let p = String(pathname || '').normalize('NFKC').replace(/\\/g, '/');
  for (let i = 0; i < 8; i++) { // 109/6373 8-fach wie Router (108: 5)
    try { const d = decodeURIComponent(p); if (d === p) break; p = d; }
    catch { break; }
  }
  const joined = p.replace(/\/{2,}/g, '/')
    .replace(/^\/api(?=\/|$)/i, '')
    .replace(/^\/+|\/+$/g, '')
    .toLowerCase()
    .split('/').map((seg) => seg.split(';')[0]
      .replace(/\.+$/, '').replace(/[_+]/g, '-')) // 109 Plus-Alias wie chatrooms
    .filter(Boolean).join('/');
  // 109/6372: Plus/Underscore als Trenner fuer die nie-blockiert-
  // und Dating-Routen (me+moderation+appeal, dating+location) -
  // diese Bindestrich-Formen sind sonst keine echten Routen.
  const exact = { 'me-moderation': 'me/moderation',
    'me-moderation-appeal': 'me/moderation/appeal',
    'me-moderation-ack': 'me/moderation/ack',
    'dating-location': 'dating/location' }[joined];
  if (exact) return exact;
  // 113/6771: Router-Aliase auch hier (livestream/room war
  // 'unknown' 120/Min statt Polling, chat/game dito falsch
  // klassifiziert) - nur erstes Segment, Namen unangetastet.
  const segs = joined.split('/');
  const alias = { chat: 'chat-rooms', chats: 'chat-rooms',
    chatroom: 'chat-rooms', chatrooms: 'chat-rooms',
    game: 'games', spiel: 'games', spiele: 'games',
    'game-room': 'game-rooms', spielraum: 'game-rooms',
    livestream: 'live', livestreams: 'live', 'live-rooms': 'live',
    stream: 'live', streams: 'live', 'dating-app': 'dating',
    menu: 'me', menue: 'me', navigation: 'me', nav: 'me',
    'youtube-app': 'youtube', 'you-tube': 'youtube',
    'yt-app': 'youtube', youtubeapp: 'youtube' }[segs[0]];
  if (alias) { segs[0] = alias; return segs.join('/'); }
  return joined;
}

const AUTH_PATHS = new Set(['login', 'register', 'verify-email',
  'resend-verification', 'password-reset/request',
  'password-reset/confirm', 'password-reset/confirm-page']);
  // 132/8672: auth/social/* ist geloescht (410 im Router),
  // keine Auth-Klasse mit grosszuegigem Limit mehr.
const KNOWN_PREFIXES = ['chat-rooms', 'live', 'dating', 'shop', 'users',
  'admin', 'moderation', 'me', 'profile', 'matches', // 132/8672 comments/feed/videos/media/auth geloescht
  'game-rooms', 'games', 'wallet', 'friends', 'inbox', 'messages',
  'premium', 'report', 'search',
  'follow', 'follow-requests', 'block', 'unmatch', 'nearby', 'profiles', 'support', 'notifications', // 119/7375
  'gifts', 'logout', 'logout-all', 'health', 'location', // 132/8672 upload geloescht
  'location-info', 'subscription', 'checkout', 'billing', 'abo',
  'topup', 'top-up', 'aufladen', 'buy-coins', 'buy-diamonds', 'vip',
  'pro', 'plus', 'membership', 'paywall', 'like',
  'upgrade', 'stripe', 'paypal', 'klarna', 'credits', 'guthaben']; // 102/5666

// Routenklasse + Limits zu Methode/Pfad (Pfad ohne /api, klein).
export function classifyRoute(method, path) {
  const m = String(method || 'GET').toUpperCase();
  const rawPath = String(path ?? ''); // 116/7077 null-sicher
  const p = normalizeApiPath(rawPath.startsWith('/') || rawPath.startsWith('api/') ? `/${rawPath}` : `/api/${rawPath}`);
  const mutation = m !== 'GET' && m !== 'HEAD';
  let routeClass;
  if (p === 'health' || p === 'status' || p === 'live-status') routeClass = 'health'; // 114/6877 wie Router FW_EXEMPT
  else if (AUTH_PATHS.has(p)) routeClass = 'auth'; // 132/8672 Social-Login weg
  // 132/8672: Geloeschte Bereiche bekommen die enge
  // unknown-Klasse (120/Min, 32-KB-Kappe) statt Polling/
  // Write/Upload - Router antwortet dort ehrlich 410.
  else if (/^(?:feed|videos?|media|upload|comments?|kommentare|likes|posts?|beitraege|beitrag|highlights?|stories|reels|shorts|explore|entdecken|for-you|newsfeed|timeline|pinwand|studio|creator|create|create-menu|youtube|yt|ytube|youtu-be|filter|filters|vorlagen|templates|effekte|effects|sticker|stickers|videochat|video-chat|videocall|video-call|social|social-login|sociallogin|oauth|oauth2|sso|openid|oidc|saml|captcha|turnstile|recaptcha|hcaptcha|facetime|face-time|zoom|skype|telefonat|anrufen|hochladen|erstellen|kurzvideos|clips|own-videos|my-videos|ownvideos|myvideos|video-upload|upload-video|profile-videos|facefilter|beautyfilter|oauth2callback|sso-login|openid-connect|roulette|slot|slots|poker|schach|chess|bingo|blackjack|wallpaper|hintergrund)(?:\/|-|\d|$)/.test(p)
    || /^auth\//.test(p) || /^login\//.test(p)
    || /^(?:login|auth)-(?:google|facebook|apple|tiktok|instagram|microsoft|github|discord|twitter|twitch|spotify|telegram|linkedin|snapchat|reddit|steam|paypal|signal|whatsapp|x)(?:\/|$)/.test(p) // 133
    || /^(?:loginwith|signinwith)(?:google|facebook|apple|tiktok|instagram|microsoft|github|discord|x)(?:\/|$)/.test(p)
    || /^(?:google|facebook|apple|tiktok|instagram|microsoft|github|discord|twitter|twitch|spotify|telegram|linkedin|snapchat|reddit|steam|paypal|signal|whatsapp|x)-(?:login|signin|sign-in)(?:\/|$)/.test(p)
    || /^(?:signin|sign-in)(?:-|\/|$)/.test(p)) routeClass = 'unknown';
  else if (p.startsWith('admin/') || p === 'admin' || p.startsWith('moderation/')
    || p === 'me/admin-mode' || p.startsWith('me/moderation')) routeClass = 'admin';
  else if (mutation && (/(^|[/+-])(voice(-audio|-note|-chat)?|voice2(note|audio)|friend2voice|sprach2nachricht|voicenote|friendvoice|matchvoice|sprachnachricht|sprach-nachricht)([/+-]|$)/.test(p) // 108/6275 // 104 friend-/match-voice, 107 friend+voice
    || p === 'profile/avatar' || p === 'profile/banner'
    || p === 'dating/profile' // 106/6074 Fotos 1,6 MB wie Router
    )) routeClass = 'upload'; // 132/8672 upload/media geloescht=unknown, Avatar/Banner/Dating/Voice bleiben Upload
  else if (p === 'search' || p.startsWith('search/')) routeClass = 'search'; // 112 youtube raus
  // 113/6771: Auto-Poll-Endpunkte eigene Klasse (s. Limits) -
  // Live-Raum/Heartbeat/Lobby, Spiele-Raum/Chat, Chat-Raum-
  // Nachrichten/Voice, Match-/Freunde-Voice, Match-Nachrichten,
  // Call-Signale. Nur diese exakten Formen, alles andere
  // Live/Spiele bleibt 'live'/'read' wie bisher.
  // 116/7079: Live-/Spiele-/Chatraum-GET ist Auto-Live-
  // Polling (Chat/Gaeste/Spielstand), Dating-Discover dito -
  // IP-Bann Fremder darf eingeloggtes Polling nicht abwuergen
  // (User-Limit unveraendert 900 wie Lesen).
  else if ((m === 'GET' && (p === 'live' || p.startsWith('live/')
      || p === 'games' || p.startsWith('games/')
      || p === 'game-rooms' || p.startsWith('game-rooms/')
      || p.startsWith('chat-rooms/') || p === 'dating/discover'
      || /^matches(\/\d+(\/messages)?)?$/.test(p)
      || /^game-rooms\/\d+(\/chat)?$/.test(p)
      || /^chat-rooms\/\d+\/(messages|voice|members)$/.test(p) // 114/6877 Raum-Poll
      || /^chat-rooms\/\d+$/.test(p)
      || p === 'chat-rooms/match-voice' || p === 'chat-rooms/friend-voice'
      // 114/6877 Auto-Live-Tick (4 s): Raumliste/Freunde/
      // Postfach/Aktivitaet/Dating-Profil/Bloecke/Badges.
      || ['chat-rooms', 'chat-rooms/blocks', 'friends',
          'follow-requests', 'inbox', 'me/activity',
          'dating/profile', 'chat-rooms/whatsapp', // 115/6977 WhatsApp-Liste Auto-Live
          'support/bug-reports', // 115/6977 Support-Status-Poll 45 s
          // 117/7178 Auto-Live Home/Profil/Dating: Session-/
          // Profil-/Wallet-/Feed-/Likes-/Match-/Geschenke-/
          // Shop-/Block-Stand pollt die App selbst - IP-Bann
          // Fremder darf das eingeloggte Auto-Live nicht
          // abwuergen (User-Limit 900 bleibt die Bremse).
          'me', 'me/profile', 'me/stats', 'wallet', 'wallet/transactions', // 132/8672 feed geloescht
          'profiles', 'home', 'dating/likes', 'dating/matches',
          'gifts/received', 'shop/catalog', 'me/blocks',
          'notifications', 'me/notifications', // 119/7375 Badge-Poll
          'inbox/unread', 'me/unread',
          'me/subscriptions',
          // 120/7474 Bildschirm-Auto-Live: Shop/Dating-Einstellung/
          // Kommentare/Fremdprofil (User-Limit bleibt 900, nur
          // IP-Bann Fremder wuergt eingeloggtes Polling nicht ab;
          // Avatar-Bild bleibt read, anonym/CGNAT).
          'shop', 'dating/preferences'].includes(p) // 132/8672 comments geloescht
      || /^users\/[^/]+$/.test(p)
      || p === 'messages' || /^matches\/\d+\/call\/signals$/.test(p)))
    || (m === 'POST' && /(^|\/)heartbeat$/.test(p)) // 120/7474
    || (m === 'POST' && /^matches\/\d+\/call\/signals$/.test(p))) routeClass = 'polling'; // 120 Call-Signale ICE-Burst
  else if (p === 'live' || p.startsWith('live/') || p.startsWith('games/')
    || p.startsWith('game-rooms')) routeClass = mutation ? 'live' : 'read';
  else if (/^(health|status|live-status|logout|login|register)-/.test(p)) routeClass = 'unknown'; // 122 health-foo erbt kein Write-Limit
  else if (!KNOWN_PREFIXES.some((k) => p === k || p.startsWith(`${k}/`)
    || p.startsWith(`${k}-`))) routeClass = 'unknown';
  else routeClass = mutation ? 'write' : 'read';
  const lim = FIREWALL_LIMITS[routeClass];
  // Raum-Nachrichten koennen ein Bild (Base64, dekodiert max.
  // 256 KB) tragen: groessere Body-Kappe, Rate bleibt Write.
  const bodyCap = mutation && /^chat-rooms\/\d+\/messages$/.test(p)
    ? 600000 : lim.bodyCap;
  return { routeClass, mutation, limit: lim.limit,
    ipLimit: lim.ipLimit ?? lim.limit, windowSec: lim.windowSec, bodyCap }; // 113
}

function decodeRepeated(s, plusAsSpace = true) {
  let out = s;
  for (let i = 0; i < 8; i++) { // 109/6373 8-fach
    try {
      // 107/6172: im Pfad ist '+' kein Leerzeichen (friend+voice).
      const next = decodeURIComponent(plusAsSpace ? out.replace(/\+/g, ' ') : out);
      if (next === out) break;
      out = next;
    } catch { break; }
  }
  return out;
}

// Einzelnen Text auf Angriffsmuster pruefen. Rueckgabe nur die
// Kategorie, nie der Inhalt (Logs duerfen keine Inhalte sehen).
// 106/6076: HTML-Entities dekodieren (&#x3c;script, jav&#x09;
// ascript) - sonst ging verschleiertes XSS an den Mustern vorbei.
function decodeEntities(s) {
  let out = s;
  for (let i = 0; i < 2; i++) {
    const next = out
      .replace(/&#x([0-9a-f]{1,6});?/gi, (m, h) => {
        const n = parseInt(h, 16);
        return n > 0 && n < 0x110000 ? String.fromCodePoint(n) : m; })
      .replace(/&#(\d{1,7});?/g, (m, d) => {
        const n = +d;
        return n > 0 && n < 0x110000 ? String.fromCodePoint(n) : m; })
      .replace(/&(lt|gt|quot|apos|colon|tab|newline);?/gi, (m, n) => // 122 auch ohne Semikolon
        ({ lt: '<', gt: '>', quot: '"', apos: "'", colon: ':',
           tab: '\t', newline: '\n' })[n.toLowerCase()] || m)
      .replace(/&amp;/gi, '&');
    if (next === out) break;
    out = next;
  }
  return out;
}
export function inspectText(value) {
  if (typeof value !== 'string' || !value) return null;
  if (value.includes('\u0000')) return 'null_byte';
  // 100/5468: ganzer Text in 64-KB-Fenstern mit Ueberlappung -
  // vorher war alles hinter Zeichen 65536 ungescannt (Muster im
  // Schwanz eines langen Feldes ging durch).
  for (let off = 0; off < value.length; off += 64512) {
    const text = value.slice(off, off + 65536);
    const decoded = decodeRepeated(text);
    // 106/6076: Varianten gegen Verschleierung - Entities,
    // SQL-Kommentare als Leerzeichen (UNION/**/SELECT), Tabs/
    // Newlines in javascript: heraus.
    const variants = [text, decoded, decodeEntities(decoded),
      decodeEntities(decoded).normalize('NFKC'), // 111/6571 Fullwidth-Script/UNION/Slash
      decodeEntities(decoded).normalize('NFKC') // 122/7673 Zero-Width/Bidi im Wort
        .replace(/[\u00ad\u061c\u180e\u200b-\u200f\u202a-\u202e\u2060\u2066-\u2069\ufeff]/g, ''),
      decodeEntities(decoded).replace(/\/\*[\s\S]*?\*\//g, ' ')
        .replace(/[\t\n\r]/g, ''),
      decodeEntities(decoded).replace(/\/\*[\s\S]*?\*\//g, ''), // 120/7471 expr/**/ession
      // 118/7271: MySQL-Conditional-Comment auspacken
      // (/*!50000UNION*/ SELECT) + altes %uXXXX (%u2215 = /).
      decodeEntities(decoded)
        .replace(/\/\*!\d*([\s\S]*?)\*\//g, ' $1 ')
        .replace(/%u([0-9a-f]{4})/gi, (m, h) =>
          String.fromCharCode(parseInt(h, 16)))
        .replace(/[\u2215\u2044\u2571\u29f5]/g, '/')]; // %u2215/∕ = Slash
    for (const [category, re] of PATTERNS) {
      for (const v of variants) if (re.test(v)) return category;
    }
    if (off + 65536 >= value.length) break;
  }
  return null;
}

// 122/7672: Spezialbereiche praezise (IANA /24 bzw. /15) statt
// ganzer /16 - oeffentliche Nachbar-Adressen (z. B. neben den
// Doku-Netzen) waren falsch als SSRF blockiert. AS112/AMT /24
// bleiben blockiert (kein normales Link-Ziel), 198.97 ist kein
// Spezialbereich und faellt raus.
function specialV4(a, b, c = 0) {
  return a === 0 || a === 10 || a === 127
    || (a === 172 && b >= 16 && b <= 31)
    || (a === 192 && b === 168)
    || (a === 192 && ((b === 0 && (c === 0 || c === 2))
      || (b === 31 && c === 196) || (b === 52 && c === 193)
      || (b === 88 && c === 99) || (b === 175 && c === 48)))
    || (a === 198 && ((b === 18 || b === 19) || (b === 51 && c === 100)))
    || (a === 203 && b === 0 && c === 113)
    || (a === 169 && b === 254)
    || (a === 100 && b >= 64 && b <= 127) || a >= 224;
}
function isPrivateHost(hostname) {
  const h = String(hostname || '').toLowerCase().replace(/^\[|\]$/g, '').replace(/\.+$/, ''); // 106 localhost./internal.
  if (!h || h === 'localhost' || h === 'metadata.google' || h === 'metadata'
    || h === 'instance-data' || h === 'instance-data-compute' // 107/6173 Cloud-Metadaten
    || h.endsWith('.local') || h.endsWith('.internal')
    || h.endsWith('.lan') || h.endsWith('.home')
    // 115/6971: DNS-Namen, die auf Localhost zeigen, und
    // Wildcard-DNS mit eingebetteter privater IP in den
    // Labels (127.0.0.1.nip.io, 10-0-0-5.sslip.io).
    || h.endsWith('.localhost') || h === 'lvh.me' || h.endsWith('.lvh.me')
    || h === 'localtest.me' || h.endsWith('.localtest.me')
    || h === 'traefik.me' || h.endsWith('.traefik.me')
    || h === 'localho.st' || h.endsWith('.localho.st') // 117/7176
    || h === 'vcap.me' || h.endsWith('.vcap.me')
    || h === 'local.gd' || h.endsWith('.local.gd') // 118/7272
    || h === 'localhost.localdomain' || h === 'broadcasthost' // 119/7374
    || h === 'ip6-localhost' || h === 'ip6-loopback'
    || h.endsWith('.home.arpa') || h.endsWith('.corp')
    || h.endsWith('.intranet') || h.endsWith('.private')
    || h.endsWith('.svc') || h.endsWith('.consul') // 120/7472 K8s/Consul
    || h.endsWith('.localdomain') || h.endsWith('.arpa')) return true;
  { const labels = h.split(/[.-]/);
    for (let i = 0; i + 3 < labels.length; i++) {
      const q = labels.slice(i, i + 4);
      if (q.every((x) => /^\d{1,3}$/.test(x) && +x <= 255)) {
        if (specialV4(+q[0], +q[1], +q[2])) return true; // 122 praezise
      }
    } }
  if (h === '::1' || h === '::' || /^fe[89ab][0-9a-f]:/.test(h) // 120/7472 fe80::1 war durch (fe8+0)
      || /^fe[cdef][0-9a-f]:/.test(h) // 122 fec0::/10 Site-Local (deprecated)
      || /^3fff:(?:[0-9a-f]{1,3}|0[0-9a-f]{3})?(?::|$)/.test(h) // 122 3fff::/20 Doku, nicht ganz 3fff::/16
      || ((h.startsWith('fc') || h.startsWith('fd')) && h.includes(':'))) return true;
  // 117/7176: IPv6-Spezialbereiche (URL-Parser liefert
  // komprimierte Hextets): Doku 2001:db8::/32, Discard
  // 100::/64, Multicast ff00::/8, Benchmark 2001:2::/48,
  // IPv4-kompatibel ::a.b.c.d (Parser: ::7f00:1) privat.
  if (/^2001:db8(?::|$)/.test(h) || /^100::/.test(h)
      || /^ff[0-9a-f]{2}:/.test(h) || /^2001:2(?::|$)/.test(h)) return true;
  const compat = /^::([0-9a-f]{1,4}):([0-9a-f]{1,4})$/.exec(h);
  if (compat) {
    if (specialV4(parseInt(compat[1], 16) >> 8, parseInt(compat[1], 16) & 255, parseInt(compat[2], 16) >> 8)) return true; // 122
  }
  // 119/7374: NAT64 64:ff9b::/96 + local-use 64:ff9b:1::/48
  // mit eingebetteter privater IPv4 (a9fe:a9fe=169.254.169.254).
  const nat64 = (h.startsWith('64:ff9b::') || h.startsWith('64:ff9b:1:'))
    ? /:([0-9a-f]{1,4}):([0-9a-f]{1,4})$/.exec(h) : null;
  if (nat64) {
    if (specialV4(parseInt(nat64[1], 16) >> 8, parseInt(nat64[1], 16) & 255, parseInt(nat64[2], 16) >> 8)) return true; // 122
  }
  // 100/5468: IPv4-mapped IPv6 (::ffff:7f00:1 = 127.0.0.1,
  // URL-Parser normalisiert so) war kein privates Ziel.
  const mapped = /^::ffff:([0-9a-f]{1,4}):([0-9a-f]{1,4})$/.exec(h);
  if (mapped) {
    return specialV4(parseInt(mapped[1], 16) >> 8, parseInt(mapped[1], 16) & 255, parseInt(mapped[2], 16) >> 8); // 122 praezise
  }
  // 120/7472: 6to4 2002:<IPv4>::, Teredo 2001:0:<Server-IPv4>:,
  // SIIT ::ffff:0:<IPv4> mit eingebetteter privater IPv4.
  const embedded120 = /^2002:([0-9a-f]{1,4}):([0-9a-f]{1,4})(?::|$)/.exec(h)
    || /^2001:0:([0-9a-f]{1,4}):([0-9a-f]{1,4})(?::|$)/.exec(h)
    || /^::ffff:0:([0-9a-f]{1,4}):([0-9a-f]{1,4})$/.exec(h);
  if (embedded120) {
    if (specialV4(parseInt(embedded120[1], 16) >> 8, parseInt(embedded120[1], 16) & 255, parseInt(embedded120[2], 16) >> 8)) return true; // 122
  }
  const v4 = /^(\d{1,3})\.(\d{1,3})\.(\d{1,3})\.(\d{1,3})$/.exec(h);
  if (v4) {
    return specialV4(+v4[1], +v4[2], +v4[3]); // 122 praezise
  }
  return false;
}

// JSON-Body rekursiv scannen: Texte ja, Passwort/Base64/Token nein.
// Rueckgabe Kategorie oder null; Tiefen-/Knoten-Limit gegen
// JSON-Bomben (verschachtelte Arrays/Objekte).
function inspectJson(value, depth, state) {
  if (depth > 20 || state.nodes > 10000) return 'json_bomb';
  state.nodes++;
  if (typeof value === 'string') {
    if (value.length > 2000 && /^[A-Za-z0-9+/=_-]+$/.test(value)) return null; // Base64
    return inspectText(value);
  }
  if (Array.isArray(value)) {
    for (const v of value) { const c = inspectJson(v, depth + 1, state); if (c) return c; }
    return null;
  }
  if (value && typeof value === 'object') {
    for (const [k, v] of Object.entries(value)) {
      // 109/6371: auch Punkt-Segmente (a.__proto__, a.$gt).
      // 117/7177: Zero-Width/Leerzeichen/Klammern im Key
      // (__pro<ZW>to__, ' __proto__ ', [$where]) wie der
      // nackte Key - Merge-Handler strippt sonst anders.
      const keySegs = k.normalize('NFKC')
        .replace(/[\u00ad\u061c\u180e\u200b-\u200f\u202a-\u202e\u2060\u2066-\u2069\ufeff]/g, '')
        .split('.').map((s) => s.trim().replace(/^[\[\]'"]+|[\]\]'"]+$/g, '')); // 114/6878 Fullwidth
      if (keySegs.some((s) => ['__proto__', 'constructor', 'prototype',
          '__defineGetter__', '__defineSetter__'].includes(s))) return 'proto_pollution';
      if (keySegs.some((s) => s.startsWith('$'))) return 'nosql_injection'; // 102/5668
      // 100/5468: Angriffsmuster auch im Feldnamen, nicht nur Wert.
      const kc = inspectText(k); if (kc) return kc;
      const lk = k.normalize('NFKC') // 122/7673 Fullwidth-/Zero-Width-Key wie ASCII
        .replace(/[\u00ad\u061c\u180e\u200b-\u200f\u202a-\u202e\u2060\u2066-\u2069\ufeff]/g, '')
        .trim().toLowerCase();
      // 106/6075: CamelCase wie Snake (newPassword/audioBase64
      // wurden gescannt, Passwort mit <script = Login-403).
      // 107/6174: Skip nur fuer skalare Werte - {token:{url:...}}
      // oder {password:{x:'<script>'}} wurde sonst gar nicht gescannt.
      if ((SKIP_SCAN_KEYS.has(lk) || SKIP_SCAN_KEYS_FLAT.has(lk.replace(/[^a-z0-9]/g, '')))
          && (v === null || typeof v !== 'object')) continue;
      if (isUrlKey(k) && (typeof v === 'string' || (v && typeof v === 'object'))) { // 109/6371 Objekt in URL-Feld (links:{a:127...})
        // 106/6075: SSRF auch in URL-Arrays (links:[...] ging durch).
        // 107/6173: Objekte im Array (links:[{href:...}]) ebenso.
        const stack = [v]; let seen = 0;
        while (stack.length) {
          if (++seen > 10000) return 'json_bomb';
          const cur = stack.pop();
          if (Array.isArray(cur)) { stack.push(...cur); continue; }
          if (cur && typeof cur === 'object') {
            // 111/6574: Proto-/NoSQL-Keys auch in URL-Objekten
            // (links:{__proto__:...} ging sonst ungeprueft durch).
            for (const [ok, ov] of Object.entries(cur)) {
              const segs2 = ok.normalize('NFKC') // 114/6878, 117/7177 wie oben
                .replace(/[\u00ad\u061c\u180e\u200b-\u200f\u202a-\u202e\u2060\u2066-\u2069\ufeff]/g, '')
                .split('.').map((s) => s.trim().replace(/^[\[\]'"]+|[\]\]'"]+$/g, ''));
              if (segs2.some((s) => ['__proto__', 'constructor', 'prototype',
                  '__defineGetter__', '__defineSetter__'].includes(s))) return 'proto_pollution';
              if (segs2.some((s) => s.startsWith('$'))) return 'nosql_injection';
              const kc2 = inspectText(ok); if (kc2) return kc2;
              stack.push(ov);
            }
            continue; }
          if (typeof cur !== 'string') continue;
          if (isOpenRedirect129(k, cur)) return 'open_redirect'; // 129/8353
          const c = inspectUrlValue(cur);
          if (c) return c;
        }
        continue;
      }
      const c = inspectJson(v, depth + 1, state);
      if (c) return c;
    }
  }
  return null;
}

const FW_TABLES = {
  fw_buckets: { create: FIREWALL_MIGRATION_SQL[0],
    cols: { bucket: 'TEXT', window_start: 'INTEGER NOT NULL DEFAULT 0', count: 'INTEGER NOT NULL DEFAULT 0' } },
  fw_bans: { create: FIREWALL_MIGRATION_SQL[1],
    cols: { subject: 'TEXT', until: 'INTEGER NOT NULL DEFAULT 0', strikes: 'INTEGER NOT NULL DEFAULT 0', last_strike: 'INTEGER NOT NULL DEFAULT 0' } },
  fw_events: { create: FIREWALL_MIGRATION_SQL[2],
    cols: { id: 'INTEGER', ts: 'INTEGER NOT NULL DEFAULT 0', category: "TEXT NOT NULL DEFAULT ''", route_class: "TEXT NOT NULL DEFAULT ''", ip_hash: "TEXT NOT NULL DEFAULT ''" } },
};
const FW_INDEXES = {
  idx_fw_events_ts: FIREWALL_MIGRATION_SQL[3],
  idx_fw_buckets_window: FIREWALL_MIGRATION_SQL[4],
};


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
    out.push({ name,
      type: typeM && !/^(not|default|primary|unique|check|references|collate|generated|constraint)$/i.test(typeM[1].trim())
        ? typeM[1].trim().toUpperCase() : '',
      notnull: /\bNOT\s+NULL\b/i.test(rest) ? 1 : 0,
      dflt_value: /\bDEFAULT\b/i.test(rest) ? 'x' : null,
      pk: /\bPRIMARY\s+KEY\b/i.test(rest) ? 1 : 0 });
  }
  return out;
}
// 105: eine Probe fuer alle Firewall-Tabellen+Indizes statt
// 4 Einzel-Proben + 6 unbedingten Heal-Writes je kaltem Request
// (s. app.js schemaProbe105 - Subrequest-Limit/'Interner Fehler').
async function schemaProbe105(env, names) {
  const clean = [...new Set(names.filter((n) => /^[A-Za-z_][A-Za-z0-9_]*$/.test(n)))];
  const tables = new Map(), indexes = new Set();
  if (!clean.length) return { tables, indexes };
  const rows = (await env.DB.prepare(
    `SELECT type,name,sql FROM sqlite_master WHERE name IN (${clean.map(() => '?').join(',')})`)
    .bind(...clean).all()).results || [];
  for (const r of rows) {
    if (r.type === 'table') tables.set(String(r.name).toLowerCase(), tableInfo104FromSql(r.sql));
    else if (r.type === 'index') indexes.add(String(r.name).toLowerCase());
  }
  return { tables, indexes };
}

export async function ensureFirewallTables(env) {
  if (!env?.DB) throw new Error('db_unavailable');
  const st = tablesByDb.get(env.DB);
  if (st?.ready) return;
  if (st?.promise) return st.promise;
  const promise = (async () => {
    // 105: EINE Probe (Tabellen+alle Indizes), gesund = 0 Writes.
    // Vorher 4 Proben + 6 unbedingte Heal-DELETE/CREATE je kaltem
    // Request - mit Router/Legacy/app.js zusammen Subrequest-
    // Limit/'Interner Fehler' (s. app.js schemaProbe105).
    const probe = await schemaProbe105(env, ['fw_buckets', 'fw_bans', 'fw_events',
      'idx_fw_events_ts', 'idx_fw_buckets_window',
      'idx_fw_bans_subject_unique', 'idx_fw_buckets_unique']);
    const ddl = [];
    for (const [table, def] of Object.entries(FW_TABLES)) {
      if (!probe.tables.has(table)) { ddl.push(def.create); continue; }
      const have = new Set((probe.tables.get(table) || []).map((c) => c.name));
      for (const [col, type] of Object.entries(def.cols))
        if (!have.has(col)) ddl.push(`ALTER TABLE ${table} ADD COLUMN ${col} ${type}`);
    }
    for (const [name, sql] of Object.entries(FW_INDEXES))
      if (!probe.indexes.has(name)) ddl.push(sql);
    // Alt-Tabellen ohne PK/Unique: Dedupe+Unique-Index NUR wenn
    // der Index echt fehlt, nicht bei jedem Request.
    if (probe.tables.has('fw_bans') && !probe.indexes.has('idx_fw_bans_subject_unique'))
      ddl.push(`DELETE FROM fw_bans WHERE subject IS NULL OR subject=''`,
        `DELETE FROM fw_bans WHERE EXISTS(SELECT 1 FROM fw_bans o
         WHERE o.subject=fw_bans.subject AND (o.until>fw_bans.until
           OR (o.until=fw_bans.until AND o.rowid>fw_bans.rowid)))`,
        `CREATE UNIQUE INDEX IF NOT EXISTS idx_fw_bans_subject_unique ON fw_bans(subject)`);
    if (probe.tables.has('fw_buckets') && !probe.indexes.has('idx_fw_buckets_unique'))
      ddl.push(`DELETE FROM fw_buckets WHERE bucket IS NULL OR bucket=''`,
        `DELETE FROM fw_buckets WHERE EXISTS(SELECT 1 FROM fw_buckets o
         WHERE o.bucket=fw_buckets.bucket AND o.window_start=fw_buckets.window_start
           AND (o.count>fw_buckets.count
             OR (o.count=fw_buckets.count AND o.rowid>fw_buckets.rowid)))`,
        `CREATE UNIQUE INDEX IF NOT EXISTS idx_fw_buckets_unique ON fw_buckets(bucket,window_start)`);
    if (ddl.length) {
      if (typeof env.DB.batch === 'function') {
        try { await env.DB.batch(ddl.map((sql) => env.DB.prepare(sql))); }
        catch { for (const sql of ddl) { try { await env.DB.prepare(sql).run(); } catch { /* Guard fail-open lesend */ } } }
      } else {
        for (const sql of ddl) { try { await env.DB.prepare(sql).run(); } catch { /* dito */ } }
      }
    }
  })().then(() => tablesByDb.set(env.DB, { ready: true }))
    .catch((e) => { tablesByDb.delete(env.DB); throw e; });
  tablesByDb.set(env.DB, { promise });
  return promise;
}

// Berliner Mitternacht (Epoch-Sekunden) fuer "blocked_today".
function berlinMidnightSec(nowMs) {
  const parts = new Intl.DateTimeFormat('en-CA', {
    timeZone: 'Europe/Berlin', year: 'numeric', month: '2-digit', day: '2-digit',
  }).formatToParts(new Date(nowMs));
  const p = Object.fromEntries(parts.map((x) => [x.type, +x.value]));
  let guess = Date.UTC(p.year, p.month - 1, p.day);
  for (let i = 0; i < 2; i++) {
    const berlin = new Date(new Date(guess).toLocaleString('en-US', { timeZone: 'Europe/Berlin' }));
    const utc = new Date(new Date(guess).toLocaleString('en-US', { timeZone: 'UTC' }));
    guess = Date.UTC(p.year, p.month - 1, p.day) - (berlin - utc);
  }
  return Math.floor(guess / 1000);
}

// Firewall-Status NUR fuer die Admin-Uebersicht (Aufrufer prueft
// Haupt-Admin + Admin-Modus AN). Keine rohen IPs, kein Suchtext:
// letzte Blockaden nur Kategorie + Routenklasse + Zeit + IP-Hash
// (gekuerzt). Fehler = null, Aufrufer laesst das Feld dann weg.
export async function firewallStatus(env, opts = {}) {
  if (!env?.DB) return null;
  try {
    await ensureFirewallTables(env);
    const nowSec = Math.floor((opts.now ?? Date.now()) / 1000);
    const todayStart = berlinMidnightSec(nowSec * 1000);
    const counts = await env.DB.prepare(
      `SELECT (SELECT COUNT(*) FROM fw_events WHERE ts>=?1) AS blocked_today,
              (SELECT COUNT(*) FROM fw_events) AS blocked_total,
              (SELECT COUNT(*) FROM fw_bans WHERE until>?2) AS active_bans`)
      .bind(todayStart, nowSec).first();
    const recent = await env.DB.prepare(
      'SELECT ts,category,route_class,ip_hash FROM fw_events ORDER BY ts DESC,id DESC LIMIT 5').all();
    const safeWord = (v) => (/^[a-z][a-z0-9_]{0,39}$/.test(String(v || '')) ? String(v) : 'other');
    const activeBans = Number(counts?.active_bans) || 0;
    const blockedToday = Number(counts?.blocked_today) || 0;
    const blockedTotal = Number(counts?.blocked_total) || 0;
    return {
      enabled: true, active: true, status: 'active',
      version: FIREWALL_VERSION, app_version: FLIVANTO_VERSION, // 109/6376
      // 107/6180 ehrlich, kein Absolut: App-Schicht, kein
      // Ersatz fuer Cloudflare-Netzwerkschutz/MFA/Updates.
      protection_note: 'Starke App-Schicht vor den Handlern, aber kein absoluter Schutz: Netzwerk-DDoS faengt Cloudflare ab, Angriffe mit gueltigem Konto sind nicht zuverlaessig erkennbar.',
      blocked_today: blockedToday, blocked_today_count: blockedToday,
      blocked_total: blockedTotal, blocked_total_count: blockedTotal,
      active_bans: activeBans, active_blocks: activeBans,
      blocked_count: activeBans, blocked_ips_count: activeBans,
      recent_blocks: (recent.results || []).map((r) => ({
        category: safeWord(r.category),
        route_class: safeWord(r.route_class),
        at: new Date((Number(r.ts) || 0) * 1000).toISOString(),
        created_at: new Date((Number(r.ts) || 0) * 1000).toISOString(),
        ip_hash: /^[0-9a-f]{32}$/.test(String(r.ip_hash || ''))
          ? String(r.ip_hash).slice(0, 12) : null,
      })),
    };
  } catch { return null; }
}

async function logEvent(env, nowSec, category, routeClass, ipHash) {
  try {
    await env.DB.prepare(
      'INSERT INTO fw_events(ts,category,route_class,ip_hash) VALUES(?1,?2,?3,?4)')
      .bind(nowSec, category, routeClass, ipHash).run();
  } catch { /* Logging darf nie den Request kippen */ }
}

// Begrenztes Aufraeumen: nur jeder ~200. Guard-Lauf, nur alte
// Fenster/Events mit Index, nie ein Scan pro Request.
async function maybeCleanup(env, nowSec) {
  if (++cleanupCounter % 200 !== 0) return;
  try {
    await env.DB.prepare('DELETE FROM fw_buckets WHERE window_start<?1')
      .bind(nowSec - 86400).run();
    await env.DB.prepare('DELETE FROM fw_events WHERE ts<?1')
      .bind(nowSec - 30 * 86400).run();
    await env.DB.prepare('DELETE FROM fw_bans WHERE until<?1 AND last_strike<?2')
      .bind(nowSec, nowSec - 7 * 86400).run();
  } catch { /* egal */ }
}

async function strike(env, subject, nowSec) {
  // 100/5468: atomar in einem Upsert - Read-Modify-Write verlor
  // parallele Strikes (zwei gleichzeitige Angriffe = 1 Strike).
  const S = '(CASE WHEN ?2-COALESCE(last_strike,0)>86400 THEN 1 ELSE COALESCE(strikes,0)+1 END)'; // 122 NULL-Altwerte
  const row = await env.DB.prepare(
    `INSERT INTO fw_bans(subject,until,strikes,last_strike) VALUES(?1,?2+60,1,?2)
     ON CONFLICT(subject) DO UPDATE SET
       until=?2+(CASE WHEN ${S}<=1 THEN 60 WHEN ${S}=2 THEN 300
         WHEN ${S}=3 THEN 900 ELSE 3600 END),
       strikes=${S}, last_strike=?2
     RETURNING until`)
    .bind(subject, nowSec).first();
  return Math.max(60, (row?.until ?? nowSec + 60) - nowSec);
}

// Sliding Window: aktuelles Fenster zaehlen, voriges gewichtet
// dazu. Rueckgabe gewichtete Anzahl inkl. diesem Request plus
// Rohwerte fuer ehrliches Retry-After (113/6772).
async function countRequest(env, bucket, windowSec, nowSec) {
  const windowStart = Math.floor(nowSec / windowSec) * windowSec;
  await env.DB.prepare(
    `INSERT INTO fw_buckets(bucket,window_start,count) VALUES(?1,?2,1)
     ON CONFLICT(bucket,window_start) DO UPDATE SET count=COALESCE(count,0)+1`) // 122 NULL-Count
    .bind(bucket, windowStart).run();
  const rows = await env.DB.prepare(
    'SELECT CAST(window_start AS INTEGER) AS window_start,CAST(count AS INTEGER) AS count FROM fw_buckets WHERE bucket=?1 AND CAST(window_start AS INTEGER) IN (?2,?3)')
    .bind(bucket, windowStart, windowStart - windowSec).all();
  let current = 0, previous = 0;
  for (const r of rows.results || []) {
    // 122/7675 Alt-Duplikate summieren statt ueberschreiben
    if (Number(r.window_start) === windowStart) current += Number(r.count) || 0;
    else previous += Number(r.count) || 0;
  }
  const elapsed = nowSec - windowStart;
  return { weighted: current + previous * (1 - elapsed / windowSec),
    current, previous, windowStart };
}

// 113/6772: Wartezeit, bis das gewichtete Fenster wieder
// unter dem Limit liegt (ohne neue Requests) - statt pauschal
// bis Fensterende (Polling pausierte sonst bis 60 s, obwohl
// der gewichtete Stand schon nach wenigen Sekunden frei ist).
function retryAfterFor(count, limit, windowSec, nowSec) {
  if (!count || count.weighted <= limit) return 1;
  const elapsed = nowSec - count.windowStart;
  let wait;
  if (count.current <= limit && count.previous > 0) {
    wait = windowSec * (1 - (limit - count.current) / count.previous) - elapsed;
  } else if (count.current > limit) {
    wait = (windowSec - elapsed) + windowSec * (1 - limit / count.current);
  } else wait = windowSec - elapsed;
  return Math.min(2 * windowSec, Math.max(1, Math.ceil(wait)));
}

function sessionToken(req, url) {
  const wanted = url.protocol === 'https:' ? '__Host-flivanto_session'
    : (url.protocol === 'http:' && ['localhost', '127.0.0.1', '[::1]'].includes(url.hostname)
      ? 'flivanto_session' : null);
  if (!wanted) return null;
  for (const part of (req.headers.get('cookie') || '').split(';')) {
    const [k, ...v] = part.trim().split('=');
    if (k === wanted) { // 122 Duplikat: erste GUELTIGE Session zaehlt
      const token = v.join('=');
      if (/^[A-Za-z0-9_-]{20,100}$/.test(token)) return token;
    }
  }
  return null;
}

// 100/5469: Ablauf wie app.js parseTsMs (Unix-Sek./-Ms, DE-Datum,
// ISO) - Date.parse allein kannte Unix nicht, die Haupt-Admin-
// Session galt dann als abgelaufen und er wurde rate-gebannt.
function parseTsMs(v) {
  if (typeof v === 'number') return Number.isFinite(v) && v > 0
    ? (v < 1e11 ? v * 1000 : v) : NaN;
  const raw = String(v ?? '').trim();
  if (!raw) return NaN;
  if (/^[+]?\d{9,13}(\.\d+)?$/.test(raw)) { const n = Number(raw); return n < 1e11 ? n * 1000 : n; }
  const de = /^(\d{1,2})\.(\d{1,2})\.(\d{4})(?:[T ](\d{1,2}):(\d{2})(?::(\d{2}))?)?$/.exec(raw);
  if (de) {
    const ms = Date.UTC(+de[3], +de[2] - 1, +de[1], +(de[4] || 0), +(de[5] || 0), +(de[6] || 0));
    const p = new Date(ms);
    return p.getUTCDate() === +de[1] && p.getUTCMonth() === +de[2] - 1 ? ms : NaN;
  }
  const iso = raw.replace(' ', 'T');
  return Date.parse(/(Z|[+-]\d{2}:?\d{2})$/.test(iso) ? iso : iso + 'Z');
}
const emailNorm = (v) => String(v ?? '').normalize('NFKC')
  .replace(/[\u00ad\u061c\u180e\u200b-\u200f\u202a-\u202e\u2060\u2066-\u2069\ufeff]/g, '').trim().toLowerCase() // 102/5661
  .replace(/\s+/g, '').replace(/\.+$/, '');

// Session-Nutzer aus der DB (nur fuer Rate-Key + Haupt-Admin-
// Schutz). Fehler = anonym weiter, nie blockieren.
async function resolveUser(env, req, url, opts) {
  if (opts.user) return opts.user;
  const token = sessionToken(req, url);
  if (!token || !env?.DB) return null;
  try {
    const row = await env.DB.prepare(
      `SELECT u.id,u.username,u.role,u.is_admin,u.is_main_admin,u.admin_mode,
              s.expires_at AS session_expires_at
       FROM sessions s JOIN users u ON u.id=s.user_id WHERE s.token_hash=?1`)
      .bind(await sha256hex(token)).first();
    if (!row) return null;
    const exp = parseTsMs(row.session_expires_at); // 100/5469
    if (!Number.isFinite(exp) || exp <= Date.now()) return null;
    return row;
  } catch { return null; }
}

function ipOf(env, req) {
  const cf = req.headers.get('cf-connecting-ip');
  if (cf) return cf.trim();
  // X-Forwarded-For ist faelschbar: nur lokal im Dev-Modus.
  if (env?.DEV_MODE === '1') {
    return (req.headers.get('x-forwarded-for') || '').split(',')[0].trim() || 'local';
  }
  return 'local';
}

async function readBodyCapped(req, cap) {
  const lenHeader = req.headers.get('content-length');
  if (lenHeader !== null && !/^\d+$/.test(lenHeader.trim())) return { error: 'invalid' };
  if (Number(lenHeader || 0) > cap) return { error: 'too_large' };
  if (!req.body) return { bytes: new Uint8Array(0) };
  if (typeof req.body.getReader !== 'function') {
    const buf = new Uint8Array(await req.arrayBuffer());
    return buf.length > cap ? { error: 'too_large' } : { bytes: buf };
  }
  const reader = req.body.getReader();
  const chunks = []; let total = 0;
  for (;;) {
    const { done, value } = await reader.read();
    if (done) break;
    total += value.byteLength;
    if (total > cap) {
      try { await reader.cancel(); } catch { /* egal */ }
      return { error: 'too_large' };
    }
    chunks.push(value);
  }
  const bytes = new Uint8Array(total); let off = 0;
  for (const c of chunks) { bytes.set(c, off); off += c.byteLength; }
  return { bytes };
}

// 100/5461: Haupt-Admin-Login-Behauptung auch per E-Mail (jede
// Schreibweise) - gegen die DB geprueft (nur sein Konto, Flag/
// Rang muss stimmen), nicht bloss behauptet. Username-Variante
// geht ohne DB (app.js drosselt falsche Passwoerter global).
async function isMainLoginClaim(env, path, parsedBody) {
  if (!parsedBody || !['login', 'password-reset/request',
    'resend-verification'].includes(path)) return false;
  const ids = ['login', 'email', 'username']
    .map((f) => parsedBody[f]).filter((v) => typeof v === 'string' && v.trim());
  if (ids.some((v) => usernameKey(v) === MAIN_ADMIN_USERNAME)) return true;
  const emails = ids.filter((v) => v.includes('@')).map(emailNorm);
  if (!emails.length || !env?.DB) return false;
  try {
    // 101/5561: DB-E-Mail/Username jede Schreibweise (Zero-Width,
    // NBSP, Vollbreite) - LIKE '%flammenfurz%' fand
    // 'mr<ZW>flammenfurz' nie, E-Mail-Login blieb IP-gebannt.
    let e = `CAST(COALESCE(email,'') AS TEXT)`;
    for (const cp of [173,1564,6158,8203,8204,8205,8206,8207,8288,65279,160,8194,8195,8196,8197,8198,8199,8200,8201,8202,8239,8287,12288,8234,8235,8236,8237,8238,8294,8295,8296,8297]) // 102/5661
      e = `replace(${e},char(${cp}),'')`;
    for (let i = 0; i < 26; i++) {
      e = `replace(${e},'${String.fromCharCode(0xff41+i)}','${String.fromCharCode(97+i)}')`;
      e = `replace(${e},'${String.fromCharCode(0xff21+i)}','${String.fromCharCode(97+i)}')`;
    }
    for (let i = 0; i < 10; i++)
      e = `replace(${e},'${String.fromCharCode(0xff10+i)}','${i}')`;
    e = `rtrim(lower(trim(replace(replace(replace(replace(${e},' ',''),char(9),''),'＠','@'),'．','.'))),'.')`; // 102/5661 DB-Mail Punkt am Ende
    const rows = await env.DB.prepare(
      `SELECT username,email,role,is_admin,is_main_admin FROM users
       WHERE ${e} IN (${emails.map((_, i) => '?' + (i + 1)).join(',')}) LIMIT 20`)
      .bind(...emails).all();
    return (rows.results || []).some((u) => isFirewallMainAdmin(u)
      && emails.includes(emailNorm(u.email)));
  } catch { return false; }
}

// 104/5867: Test-Bot-Login (TestBot1..50 / testbotN@flivanto-
// test.invalid, DB-geprueft is_test_bot=1) umgeht Firewall-Rate/
// Bann/UA wie der Haupt-Admin-Claim - 50 Bots von einer IP
// einloggen+testen scheiterte sonst am Auth-Limit 60/5 Min.
// Passwort prueft app.js (falsch = gezaehlt/429 dort); Bots
// sind nie Admin, Angriffsmuster im Body bleiben blockiert.
async function isTestBotLoginClaim(env, path, parsedBody) {
  if (!parsedBody || path !== 'login' || !env?.DB) return false;
  const ids = ['login', 'email', 'username']
    .map((f) => parsedBody[f]).filter((v) => typeof v === 'string' && v.trim());
  const wanted = new Set();
  for (const v of ids) {
    const u = usernameKey(v);
    if (/^testbot([1-9]|[1-4][0-9]|50)$/.test(u)) wanted.add(u);
    const e = emailNorm(v);
    const m = /^testbot([1-9]|[1-4][0-9]|50)@flivanto-test\.invalid$/.exec(e);
    if (m) wanted.add('testbot' + m[1]);
  }
  if (!wanted.size) return false;
  try {
    const rows = await env.DB.prepare(
      `SELECT username,email,is_test_bot FROM users
       WHERE lower(username) IN (${[...wanted].map((_, i) => '?' + (i + 1)).join(',')}) LIMIT 5`)
      .bind(...wanted).all();
    return (rows.results || []).some((u) =>
      (u.is_test_bot === 1 || u.is_test_bot === '1' || u.is_test_bot === true)
      && wanted.has(String(u.username || '').toLowerCase()));
  } catch { return false; }
}

// Haupt-Guard. opts: { user?, path?, now? } - user/path kann der
// Router mitgeben, now ist nur fuer Tests. Rueckgabe:
// { ok:true, request, routeClass, ipHash, userId, mainAdmin } oder
// { ok:false, response, category, routeClass, ipHash }.
export async function firewallGuard(request, env, opts = {}) {
  env = env || {};
  if (checkedRequests.has(request)) {
    return { ok: true, request, routeClass: 'prechecked', ipHash: null, userId: null, mainAdmin: false };
  }
  const nowSec = Math.floor((opts.now ?? Date.now()) / 1000);
  let url;
  try { url = new URL(request.url); } catch {
    return { ok: false, category: 'bad_url', routeClass: 'unknown', ipHash: null,
      response: jsonResponse(400, 'bad_request', 'Ungültige Anfrage.') };
  }
  const method = request.method.toUpperCase();
  const rawPath = url.pathname;
  const isApi = /^\/api(?=\/|$)/i.test(rawPath);
  const path = normalizeApiPath(rawPath);
  const cls = classifyRoute(method, isApi ? path : '');
  const routeClass = isApi ? cls.routeClass : 'static';
  // Snapshot 99: nie blockieren (s. Kopf) - exakte Pfade only.
  const neverBlock = isApi && ['health', 'status', 'live-status', // 114/6877
    'logout', 'logout-all',
    'me/moderation', 'me/moderation/appeal', 'me/moderation/ack'].includes(path);
  const ip = ipOf(env, request);
  // 116/7076: bekannter Default-Salt machte den IP-Hash per
  // IPv4-Woerterbuch rueckrechenbar (rohe IP faktisch
  // wiederherstellbar). Vorhandenes Server-Secret als Salt
  // (nur Hash-Ausgabe, Secret verlaesst den Worker nie);
  // FIREWALL_SALT setzen bleibt der saubere Weg.
  const salt = [env.FIREWALL_SALT, env.SESSION_SECRET,
    env.BREVO_API_KEY, env.RESEND_API_KEY, env.TURN_CREDENTIAL] // 120/7477
    .find((v) => typeof v === 'string' && v.length >= 16)
    || 'flivanto-fw-v1';
  const ipHash = (await sha256hex(`${salt}:${ip}`)).slice(0, 32);

  // 101/5567: Identitaet VOR strukturellen Blocks aufloesen -
  // Haupt-Admin-Session wurde sonst an langer URL/Query-Muster/
  // Header-Limit blockiert und bekam sogar einen Strike.
  const earlyUser = isApi ? await resolveUser(env, request, url, opts) : null;
  const earlyMain = isFirewallMainAdmin(earlyUser);
  const claimPath = isApi && ['login', 'password-reset/request',
    'resend-verification'].includes(path);
  const structuralExempt = neverBlock || earlyMain || claimPath;
  const block = async (status, category, code, error, { strikeIt = false, retryAfter = null, mainAdmin = earlyMain } = {}) => {
    let retry = retryAfter;
    if (env.DB) {
      try {
        await ensureFirewallTables(env);
        // 113/6773: Strike bei gueltiger Session aufs Konto,
        // nicht auf die geteilte IP (CGNAT-Nachbarn duerfen
        // nicht mitgebannt werden); anonym weiter IP-Hash.
        if (strikeIt && !mainAdmin && !neverBlock)
          retry = await strike(env,
            earlyUser?.id ? `user:${earlyUser.id}` : `ip:${ipHash}`, nowSec);
        await logEvent(env, nowSec, category, routeClass, ipHash);
        try { await maybeCleanup(env, nowSec); } catch { /* egal */ } // 102/5668 Events wachsen nicht ewig
      } catch { /* Block steht auch ohne DB */ }
    }
    // 109/6371: Strike-403 immer mit Retry-After (erste Ban-
    // Dauer), auch wenn die DB den Ban gerade nicht schreiben
    // kann - kein 403 ohne ehrliche Warteangabe.
    if (strikeIt && !mainAdmin && !neverBlock && retry === null) retry = 60;
    console.warn('firewall', category, routeClass, ipHash);
    return { ok: false, category, routeClass, ipHash,
      response: jsonResponse(status, code, error, retry) };
  };

  // --- (a) Methoden-/Pfad-/URL-Validierung ---
  if (!METHODS.has(method) && !neverBlock && !earlyMain) { // 122 Health/Logout/Einspruch nie, 124 Haupt-Admin nie (auch OPTIONS)
    return block(405, 'method', 'method_not_allowed', 'Methode nicht erlaubt.');
  }
  if (method === 'HEAD' && !neverBlock && !earlyMain
      && !['health', 'status', 'live-status'].includes(path)) { // 114/6877, 122 Logout/Einspruch/Haupt-Admin frei
    return block(405, 'method', 'method_not_allowed', 'Methode nicht erlaubt.');
  }
  if (!structuralExempt && request.url.length > MAX_URL_LENGTH) { // 100/5467+101 Haupt-Admin/Login nie blockiert
    return block(414, 'url_too_long', 'url_too_long', 'Anfrage zu groß.');
  }
  if (!structuralExempt && (/[\u0000-\u001f\u007f\\]/.test(request.url) || /%00/i.test(request.url))) {
    return block(400, 'null_byte', 'bad_request', 'Ungültige Anfrage.', { strikeIt: true });
  }
  // 105/KI8: Fullwidth/Backslash/;-Param wie Router-Guard, sonst
  // bad_path-400 fuer live;foo statt echter Route (Scanner-
  // Segmente bleiben: ..;x wird .. und faellt unten).
  const decodedPath = decodeRepeated(rawPath, false) // 107 '+' bleibt
    .normalize('NFKC').replace(/\\/g, '/');
  const segments = decodedPath.toLowerCase().split('/')
    .map((s) => s.split(';')[0]).filter(Boolean);
  // Scanner-Pfade sofort hart blocken (auch ausserhalb /api, falls
  // der Guard je vor statischen Routen haengt). Nur das erste
  // Segment zaehlt: ein Username "wordpress"/"foo.php" in
  // profile/avatar/<name> ist kein Scanner. Traversal immer.
  const effective = isApi && segments[0] === 'api' ? segments.slice(1) : segments;
  const firstSeg = (effective[0] || '').replace(/\.+$/, '').replace(/[_+]/g, '-'); // 109 wp_admin/wp+admin
  // 110/6465: Scanner/Traversal auch mit Haupt-Admin-Session
  // blockiert (403 ohne Strike/Bann, block() kennt earlyMain) -
  // structuralExempt liess Angriffsmuster in Pfad/Query durch.
  // 111/6575: Scanner-Segment/Suffix auch spaeter im Pfad
  // (foo/shell.php hing allein am Router), Username-Segmente
  // (users/<name>, profile/avatar|banner/<name>) ausgenommen.
  const laterScanner = effective.some((s, i) => {
    if (i === 0 || s === '.well-known' || effective[i - 1] === '.well-known') return false; // 121 .well-known/security.txt frei
    if (effective[i - 1] === 'users') return false;
    if (effective[i - 2] === 'profile'
        && ['avatar', 'banner'].includes(effective[i - 1])) return false;
    const n = s.replace(/\.+$/, '').replace(/[_+]/g, '-');
    return SCANNER_SEGMENTS.has(n) || SCANNER_SEGMENTS.has(s.replace(/\.+$/, '')) // 115 id_rsa roh
      || SCANNER_SEGMENTS.has(n.replace(/\d+/g, '')) // 120/7473 wp2admin
      || SCANNER_SEGMENTS.has(n.replace(/\.[a-z0-9]+$/, '')) // 129/8353 swagger-ui.html/telescope.json
      || /^(wp-|wordpress|phpmyadmin|adminer|xmlrpc|joomla|drupal|magento)/.test(n) // 129 wp-json spaeter im Pfad
      || /^\.[a-z]/.test(n) // 120/7473 Dotfile in jedem Segment
      || SCANNER_SUFFIX.test(n);
  });
  if (!neverBlock && (segments.some((s) => s === '..') || laterScanner
      || (effective.length && firstSeg !== '.well-known' // 109 security.txt frei
        && (SCANNER_SEGMENTS.has(firstSeg) || SCANNER_SEGMENTS.has((effective[0] || '').replace(/\.+$/, '')) // 115 id_rsa
        || SCANNER_SEGMENTS.has(firstSeg.replace(/\d+/g, '')) // 120/7473 wp2admin/php2info
        || SCANNER_SEGMENTS.has(firstSeg.replace(/\.[a-z0-9]+$/, '')) // 129/8353 swagger-ui.html
        || /^(wp-|wordpress|phpmyadmin|adminer|xmlrpc|joomla|drupal|magento|audit|tests|snapshot|deploy-)/.test(firstSeg) // 109 Scanner-Praefixe, 121/7573 AUDIT121-KI8/TESTS120
        || SCANNER_SUFFIX.test(firstSeg)
        || /^\.[a-z]/i.test(firstSeg))))) {
    return block(403, 'scanner_path', 'forbidden', 'Zugriff verweigert.', { strikeIt: true });
  }
  if (!isApi && isStaticGonePath(rawPath)) { // 129/8357 geloescht bleibt 410, nie 302/SPA
    return block(410, 'feature_removed', 'feature_removed',
      'Dieser Bereich wurde entfernt.');
  }
  if (!isApi) {
    // Statische App-Dateien liefert Pages; Firewall ist API-Schicht.
    checkedRequests.add(request);
    return { ok: true, request, routeClass, ipHash, userId: null, mainAdmin: false };
  }
  // 107/6172: '+' ist gueltiges Pfadzeichen und Chat-Alias
  // (friend+voice/send+text, chatrooms) - war bad_path-400+Strike.
  if (!structuralExempt && segments.some((s) => !/^[\p{L}\p{N}._~+-]+$/u.test(s))) {
    return block(400, 'bad_path', 'bad_request', 'Ungültige Anfrage.', { strikeIt: true });
  }
  const pathCategory = neverBlock ? null : inspectText(decodedPath); // 110/6465 Muster auch Haupt-Admin
  if (pathCategory) {
    return block(403, pathCategory, 'forbidden', 'Zugriff verweigert.', { strikeIt: true });
  }
  // Query: Anzahl/Werte begrenzen, Angriffsmuster blocken.
  // Suchtexte selbst werden nie geloggt (nur Kategorie).
  const params = [...url.searchParams.entries()];
  if (!structuralExempt && (params.length > MAX_QUERY_PARAMS
      || params.some(([, v]) => v.length > MAX_QUERY_VALUE))) {
    return block(414, 'query_too_large', 'url_too_long', 'Anfrage zu groß.');
  }
  for (const [k, v] of neverBlock ? [] : params) { // 110/6465 Query-Muster auch Haupt-Admin/Login, Token bleibt frei
    // 120/7472: Proto-/NoSQL-Keys auch in der Query
    // (__proto__[x]=, $where=, a[$gt]= gingen durch, Body war zu).
    const keySegs120 = k.normalize('NFKC')
      .replace(/[\u00ad\u061c\u180e\u200b-\u200f\u202a-\u202e\u2060\u2066-\u2069\ufeff]/g, '')
      .split(/[.\[\]]/).map((s) => s.trim().replace(/^['"]+|['"]+$/g, ''));
    if (keySegs120.some((s) => ['__proto__', 'constructor', 'prototype',
        '__defineGetter__', '__defineSetter__'].includes(s)))
      return block(403, 'proto_pollution', 'forbidden', 'Zugriff verweigert.', { strikeIt: true });
    if (keySegs120.some((s) => s.startsWith('$')))
      return block(403, 'nosql_injection', 'forbidden', 'Zugriff verweigert.', { strikeIt: true });
    const c = inspectText(k) || (k.normalize('NFKC').trim().toLowerCase() === 'token' ? null : inspectText(v)); // 122
    if (c) return block(403, c, 'forbidden', 'Zugriff verweigert.', { strikeIt: true });
    if (isUrlKey(k) && v) { // 107/6173 CamelCase + protokoll-relativ wie Body
      if (isOpenRedirect129(k, v)) { // 129/8353 ?next=//evil.example
        return block(403, 'open_redirect', 'forbidden', 'Zugriff verweigert.', { strikeIt: true });
      }
      if (inspectUrlValue(v) === 'ssrf') {
        return block(403, 'ssrf', 'forbidden', 'Zugriff verweigert.', { strikeIt: true });
      }
    }
  }

  // --- Header-Limits + Bot-Heuristik ---
  let headerCount = 0;
  for (const [name, value] of request.headers.entries()) {
    headerCount++;
    const cap = name === 'user-agent' ? 1024
      : name === 'cookie' ? 8192
        : (name === 'origin' || name === 'referer') ? 2048 : MAX_HEADER_VALUE;
    if (!structuralExempt && (value.length > cap || /[\u0000-\u001f\u007f]/.test(value))) {
      return block(431, 'header_too_large', 'bad_request', 'Ungültige Anfrage.');
    }
  }
  if (!structuralExempt && headerCount > MAX_HEADERS) {
    return block(431, 'too_many_headers', 'bad_request', 'Ungültige Anfrage.');
  }
  if (!structuralExempt && request.headers.has('transfer-encoding')
      && request.headers.has('content-length')) { // 102/5667 Haupt-Admin/Login nie ausgesperrt
    return block(400, 'smuggling', 'bad_request', 'Ungültige Anfrage.', { strikeIt: true });
  }
  // 109/6371: Method-Override wird von keinem Handler gelesen -
  // abweichender Wert ist Smuggling-Versuch, nie legitime App.
  const override = request.headers.get('x-http-method-override')
    || request.headers.get('x-method-override')
    || request.headers.get('x-http-method') // 111/6575 Aliase
    || request.headers.get('x-method');
  if (!structuralExempt && override && override.trim().toUpperCase() !== method) {
    return block(400, 'smuggling', 'bad_request', 'Ungültige Anfrage.', { strikeIt: true });
  }
  // 112/6671: X-Forwarded-Host, der nicht zum Host passt, ist
  // Cache-Poisoning/Smuggling (kein Handler liest ihn legit).
  const xfh = request.headers.get('x-forwarded-host');
  if (!structuralExempt && xfh && xfh.split(',')[0].trim().toLowerCase() !== url.host.toLowerCase()) {
    return block(400, 'smuggling', 'bad_request', 'Ungültige Anfrage.', { strikeIt: true });
  }
  // 113/6776: Routing-Override-Header liest kein Handler
  // legit - X-Original-URL/X-Rewrite-URL/X-Host sind Cache-
  // Poisoning-/Smuggling-Versuche wie X-Forwarded-Host.
  if (!structuralExempt && (request.headers.has('x-original-url')
      || request.headers.has('x-rewrite-url')
      || request.headers.has('x-override-url')
      || (request.headers.get('x-host')
        && request.headers.get('x-host').split(',')[0].trim().toLowerCase()
          !== url.host.toLowerCase()))) {
    return block(400, 'smuggling', 'bad_request', 'Ungültige Anfrage.', { strikeIt: true });
  }
  if (!structuralExempt && ip !== 'local' && !/^[0-9a-fA-F:.%]{3,50}$/.test(ip)) {
    return block(403, 'bad_ip', 'forbidden', 'Zugriff verweigert.', { strikeIt: true });
  }
  // --- Body: Kappe je Routenklasse, Content-Type, Muster ---
  const mutation = cls.mutation;
  const appleCallback = path === 'auth/social/callback/apple' && method === 'POST';
  let bodyBytes = new Uint8Array(0);
  let bodyError = null;
  let parsedBody = null;
  if (!mutation) {
    if (!structuralExempt && (Number(request.headers.get('content-length') || 0) > 0
        || request.headers.has('transfer-encoding'))) { // 109/6371 Chunked-GET-Body ohne Content-Length
      return block(400, 'get_body', 'bad_request', 'Ungültige Anfrage.');
    }
  } else {
    const read = await readBodyCapped(request, Math.max(cls.bodyCap, 32768));
    if (read.error === 'too_large') {
      bodyError = { status: 413, category: 'body_too_large', code: 'body_too_large', error: 'Anfrage zu groß.' };
    } else if (read.error) {
      bodyError = { status: 400, category: 'bad_content_length', code: 'bad_request', error: 'Ungültige Anfrage.' };
    } else {
      bodyBytes = read.bytes;
      if (bodyBytes.length > cls.bodyCap && cls.bodyCap > 0) {
        bodyError = { status: 413, category: 'body_too_large', code: 'body_too_large', error: 'Anfrage zu groß.' };
      }
    }
    if (!bodyError && bodyBytes.length) {
      const ctype = (request.headers.get('content-type') || '')
        .split(';')[0].trim().toLowerCase();
      if (appleCallback) {
        if (ctype !== 'application/x-www-form-urlencoded') {
          bodyError = { status: 415, category: 'content_type', code: 'unsupported_media_type', error: 'Bitte JSON senden.' };
        }
      } else if (ctype !== 'application/json') {
        bodyError = { status: 415, category: 'content_type', code: 'unsupported_media_type', error: 'Bitte JSON senden.' };
      } else {
        try {
          parsedBody = JSON.parse(new TextDecoder().decode(bodyBytes));
          if (!parsedBody || typeof parsedBody !== 'object' || Array.isArray(parsedBody)) {
            bodyError = { status: 400, category: 'invalid_json', code: 'invalid_json', error: 'Ungültige Anfrage.' };
            parsedBody = null;
          }
        } catch {
          bodyError = { status: 400, category: 'invalid_json', code: 'invalid_json', error: 'Ungültige Anfrage.' };
        }
      }
    }
  }

  // Identitaet (Session) + Login-Behauptung Haupt-Admin.
  // 100/5462: vor UA/CSRF/Bann/Rate aufgeloest, damit Haupt-Admin
  // (Session oder Login-Claim per Username/E-Mail) nie durch
  // UA-Heuristik, IP-Bann oder Firewall-Rate ausgesperrt wird.
  const user = earlyUser;
  const mainAdmin = earlyMain;
  const loginClaim = await isMainLoginClaim(env, path, parsedBody)
    || await isTestBotLoginClaim(env, path, parsedBody); // 104 Test-Bots

  const ua = request.headers.get('user-agent') || '';
  if (!neverBlock && !mainAdmin && !loginClaim && SCANNER_UA.test(ua)) { // 100/5462 nie ausgesperrt
    return block(403, 'scanner_ua', 'forbidden', 'Zugriff verweigert.', { strikeIt: true });
  }
  // 116/7073: Polling-GET ist Lesen (Auto-Live) - Automation-
  // UA blockierte Live/Chat-Poll, aber nicht Profil-Lesen.
  // Mutation/Heartbeat/Auth bleibt fuer Automation zu.
  if (!neverBlock && !mainAdmin && !loginClaim && AUTOMATION_UA.test(ua) && routeClass !== 'health' && routeClass !== 'read'
      && !(method === 'GET' && routeClass === 'polling')) {
    return block(403, 'automation_ua', 'forbidden', 'Zugriff verweigert.');
  }
  // 113/6775: Crawler/Scraper nie Mutation/Auth/Unbekannt/
  // Admin/Upload - Lesen (Link-Vorschau, Polling-GET) frei,
  // kein Strike (UA ist faelschbar, geteilte IP schonen).
  if (!neverBlock && !mainAdmin && !loginClaim && CRAWLER_UA.test(ua)
      && (mutation || ['auth', 'unknown', 'admin', 'upload'].includes(routeClass))) {
    return block(403, 'crawler_ua', 'forbidden', 'Zugriff verweigert.');
  }
  // Leerer/kaputter UA allein blockt kein Lesen (Session schuetzt)
  // und keine echte App-Mutation (CSRF-Header vorhanden); ohne
  // jedes Browser-Signal ist es ein Bot.
  const uaBroken = ua.trim().length < 8 || !/[a-zA-Z]/.test(ua);
  if (!neverBlock && !mainAdmin && !loginClaim && uaBroken && mutation && routeClass !== 'health'
      && request.headers.get('x-flivanto-csrf') !== '1'
      && !request.headers.has('origin') && !request.headers.has('sec-fetch-site')) {
    return block(403, 'bot_ua', 'forbidden', 'Zugriff verweigert.');
  }

  // --- (d) Origin/CSRF fuer Mutationen ---
  // Apple-Social-Callback kommt per form_post von Apple (eigene
  // State-/Code-Pruefung im Handler), sonst Same-Origin Pflicht.
  // 105/KI8: Haupt-Admin mit gueltiger Session nie Firewall-
  // blockiert, auch nicht per CSRF-Heuristik (Router-Rettung
  // allein reichte nicht, wenn app.js den Guard direkt ruft).
  // Login-Behauptung bleibt CSRF-pflichtig (unauthentifiziert).
  if (mutation && !appleCallback && !neverBlock && !mainAdmin) {
    const secFetchSite = (request.headers.get('sec-fetch-site') || '')
      .trim().toLowerCase() || null; // 120/7475 Proxy-Schreibweise
    if (secFetchSite === 'cross-site') {
      return block(403, 'csrf', 'csrf', 'Anfrage abgelehnt. Bitte App neu laden.');
    }
    const allowed = new Set([url.origin]);
    try {
      const appOrigin = new URL(String(env.APP_ORIGIN || '').trim().replace(/\/+$/, ''));
      const local = ['localhost', '127.0.0.1', '[::1]'].includes(appOrigin.hostname);
      if (!appOrigin.username && !appOrigin.password && !appOrigin.search && !appOrigin.hash
          && (appOrigin.pathname === '/' || appOrigin.pathname === '') // 122 strikt wie Moderation
          && (appOrigin.protocol === 'https:' || (appOrigin.protocol === 'http:' && local))) {
        allowed.add(appOrigin.origin);
      }
    } catch { /* keine APP_ORIGIN gesetzt */ }
    const origin = request.headers.get('origin');
    let originNorm = origin ? origin.replace(/\/+$/, '') : origin;
    let originStrict = true;
    try {
      if (origin) {
        const ou = new URL(origin);
        originNorm = ou.origin;
        // 113/6776: Browser serialisieren Origin ohne Pfad/
        // Userinfo/Query - https://host/pfad oder
        // https://fremd@host ist kein echter Browser-Origin.
        originStrict = !ou.username && !ou.password && !ou.search
          && !ou.hash && (ou.pathname === '/' || ou.pathname === '');
      }
    } catch { originStrict = false; /* kaputt = nicht erlaubt */ }
    if (origin && (origin === 'null' || !originStrict || !allowed.has(originNorm))) { // 112 Origin null; 110 Host-Grossschreibung gleich
      return block(403, 'csrf_origin', 'csrf', 'Anfrage abgelehnt. Bitte App neu laden.');
    }
    // 116/7074: same-site nur ohne erlaubten Origin CSRF
    // (www->api mit APP_ORIGIN war Fehlalarm, fremde Subdomain
    // faellt schon am Origin-Check oben).
    if (secFetchSite === 'same-site'
        && !(origin && originStrict && allowed.has(originNorm))) {
      return block(403, 'csrf', 'csrf', 'Anfrage abgelehnt. Bitte App neu laden.');
    }
    if (!origin) {
      const referer = request.headers.get('referer');
      if (referer) {
        let refererOk = false;
        try { const ru = new URL(referer);
          refererOk = !ru.username && !ru.password && allowed.has(ru.origin);
        } catch { refererOk = false; }
        if (!refererOk) {
          return block(403, 'csrf_referer', 'csrf', 'Anfrage abgelehnt. Bitte App neu laden.');
        }
      }
    }
  }

  // Angriffsmuster im Body: blocken. Strike nur bei Auth/Admin/
  // Upload (klare Angriffsflaeche); Chat-/Profil-Text kann ein
  // Zitat sein - Block ohne Bann, Moderation entscheidet weiter.
  const reporter131=isApi&&['report','support/bug-reports'].includes(path);
  if (parsedBody && !neverBlock && !reporter131) {
    const category = inspectJson(parsedBody, 0, { nodes: 0 });
    if (category) {
      const severe = ['auth', 'admin', 'upload', 'unknown'].includes(routeClass)
        || category === 'proto_pollution' || category === 'json_bomb';
      return block(403, category, 'forbidden', 'Zugriff verweigert.',
        { strikeIt: severe, mainAdmin: mainAdmin || loginClaim }); // 102/5667 kein Strike gegen Haupt-Admin-Login
    }
  }

  // --- (b) Bann + Rate-Limits in D1 ---
  // Haupt-Admin-Session UND Login-Claim: nie Bann, nie Rate-Block
  // (100/5462, richtiges Passwort immer durch; falsche Versuche
  // drosselt app.js global). Alle anderen: Bann + Rate wie gehabt.
  // 116/7075: Health/Status/Live-Status hoch rate-limitiert
  // statt unbegrenzt (Flood auf Status-DB), aber nie Bann/
  // Strike und Haupt-Admin nie; Logout/Einspruch bleiben
  // komplett frei (Ausgang/Appeal). Normal-Poll 20 s = 3/Min
  // gegen 900/Min je IP.
  if (!mainAdmin && !loginClaim && env.DB
      && (!neverBlock || routeClass === 'health')) {
    try {
      await ensureFirewallTables(env);
      {
        // 113/6773: Konto-Bann (Strike aufs Konto) gilt immer,
        // IP-Bann nie fuer eingeloggtes Auto-Polling (geteilter
        // Anschluss: ein Fremd-Strike darf kein laufendes Live
        // anderer Nutzer abwuergen; User-Rate bleibt Bremse).
        const subjects = routeClass === 'health' ? [] // 116 nie Bann
          : user?.id ? [`user:${user.id}`] : [];
        if (routeClass !== 'health'
            && !(routeClass === 'polling' && user?.id))
          subjects.push(`ip:${ipHash}`);
        for (const subject of subjects) {
          const ban = await env.DB.prepare(
            'SELECT CAST(until AS INTEGER) AS until FROM fw_bans WHERE subject=?1').bind(subject).first();
          if (ban && ban.until > nowSec) {
            await logEvent(env, nowSec, 'banned', routeClass, ipHash);
            return { ok: false, category: 'banned', routeClass, ipHash,
              response: jsonResponse(429, 'rate_limited',
                'Zu viele Anfragen. Bitte kurz warten.', ban.until - nowSec) };
          }
        }
      }
      const ipCount = await countRequest(env, `${routeClass}:ip:${ipHash}`,
        cls.windowSec, nowSec);
      let userCount = null;
      if (user?.id) {
        userCount = await countRequest(env, `${routeClass}:user:${user.id}`,
          cls.windowSec, nowSec);
      }
      // 113/6771: IP-Aggregat fair - eingeloggt hohes ipLimit
      // (viele echte Nutzer je Anschluss), anonym eng (Polling
      // braucht ein Konto, Auth/Unbekannt wie bisher limit).
      // 123/7771: anonym nur Lesen/Polling/Health als CGNAT-
      // Aggregat (3x); Search/Write/Live/Upload/Admin anonym
      // = Limit (war 540/900/2700/270/900 statt 180/300/900/
      // 90/300 - anonym mehr als eingeloggt war unfair).
      const ipLimit = user?.id ? cls.ipLimit
        : routeClass === 'polling' ? 300
        : ['read', 'static', 'health'].includes(routeClass)
          ? Math.min(cls.ipLimit, cls.limit * 3)
          : cls.limit;
      const ipOver = ipCount.weighted > ipLimit;
      const userOver = !!userCount && userCount.weighted > cls.limit;
      if (ipOver || userOver) {
        const retryAfter = Math.max(
          ipOver ? retryAfterFor(ipCount, ipLimit, cls.windowSec, nowSec) : 1,
          userOver ? retryAfterFor(userCount, cls.limit, cls.windowSec, nowSec) : 1);
        // Nur klarer Flood eskaliert zum kurzen Bann - und nur
        // der Verursacher: Konto-Flood (2x User-Limit) oder
        // anonymer IP-Flood. Geteiltes IP-Aggregat eingeloggt
        // gibt nur 429, nie Strike gegen alle am Anschluss.
        // 123/7772: IP-Strike anonym nur Auth/Unbekannt - das
        // IP-Aggregat enthaelt eingeloggte Nutzer, ein anon.
        // Polling-/Read-Request danach bannte sonst den ganzen
        // Anschluss (CGNAT) fuer fremdes Polling. 429 bleibt.
        const flood = (!!userCount && userCount.weighted >= cls.limit * 2)
          || (!user?.id && ['auth', 'unknown'].includes(routeClass)
            && ipCount.weighted >= ipLimit * 2);
        return block(429, 'rate_limited', 'rate_limited',
          'Zu viele Anfragen. Bitte kurz warten.',
          { strikeIt: flood, retryAfter });
      }
      await maybeCleanup(env, nowSec);
    } catch (e) {
      // (f) Fail-Verhalten: Firewall-DB-Fehler toetet keine
      // normalen Requests. Muster/Scanner/CSRF oben bleiben
      // blockiert, Handler melden echte DB-Fehler selbst.
      console.warn('firewall db fail-open', routeClass, ipHash);
    }
  }

  // 101/5567: Health/Appeal/Logout nie Firewall-blockiert, auch
  // nicht bei kaputtem/zu grossem Body oder falschem Content-Type
  // (Handler meldet das ehrlich bzw. Logout wirkt trotzdem).
  // 105/KI8: Haupt-Admin-Session dito bei kaputtem JSON/falschem
  // Content-Type (Handler meldet ehrlich 400/415); die harte
  // Body-Kappe 413 bleibt als Struktur-Limit fuer alle.
  if (bodyError && !neverBlock
      && !(mainAdmin && bodyError.status !== 413)) {
    return block(bodyError.status, bodyError.category, bodyError.code,
      bodyError.error, { mainAdmin: mainAdmin || loginClaim }); // 102/5667
  }

  // Request mit gelesenen Body-Bytes neu bauen, damit Handler ihn
  // normal lesen koennen. Header unveraendert uebernehmen.
  let outRequest = request;
  if (mutation) {
    const headers = new Headers(request.headers);
    headers.delete('content-length');
    if (bodyBytes.length) headers.set('content-length', String(bodyBytes.length));
    outRequest = new Request(request.url, {
      method, headers,
      body: bodyBytes.length ? bodyBytes : undefined,
    });
    // Cloudflare cf-Objekt (Stadt fuer Registrierung) erhalten.
    try { if (request.cf) outRequest.cf = request.cf; } catch { /* egal */ }
  }
  checkedRequests.add(outRequest);
  checkedRequests.add(request);
  return { ok: true, request: outRequest, routeClass, ipHash,
    userId: user?.id ?? null, mainAdmin };
}
