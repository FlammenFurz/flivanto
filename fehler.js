/* Flivanto Fehlerdatei 153 (KI29 12181-12190): Scrub-
   Luecken (pw/credentials/Seed/CVV/Token-Praefixe/Bio-
   Titel-Labels/Name/Chat-mit/IPv6/MAC/SSID), XHR-Timeout,
   fetch-Sync-Fehler, console.warn-Fehler, Export-JSON
   (flvErrorExport) ohne UA/privat. Version unveraendert. */
/* Flivanto Fehlerdatei 149 (KI7 10361-10370): Version
   2027.01.02-145. Automatisch JS/Lade/Promise/Konsole/CSP/
   Offline/API (fetch+XHR, nur Route+Status, nie Body).
   Scrub neu: Kennwort/Sicherheitsantwort auch ohne ist/:
   (vergessen/falsch bleibt lesbar), schrieb mir ohne :,
   Nachricht von X:, wohne in Stadt, JWT eyJ, Amex-Karte.
   Keine Passwoerter/privaten Inhalte, nichts auto gesendet. */
/* Flivanto Fehlerdatei 147: Version 2027.01.02-144,
/* Flivanto Fehlerdatei 148 (KI4 10231-10240): Version
   2027.01.02-145. Scrub neu: Kennwort/Sicherheits-
   antwort, Chatverlauf/Transkript/schrieb mir, Gruppen-/
   Raum-/Chatname, Benutzer:/Nutzer Name, Geburtstag als
   Textdatum, Adresse/Wohnadresse, API-IDs in chat-rooms/
   friends/blocks/profile/support-Pfaden (Route bleibt
   lesbar, ID/Name raus). Keine Passwoerter/Inhalte. */
/* Flivanto Fehlerdatei 147: Version 2027.01.02-143,
   Summary ohne Inhalte (flvErrorSummary), Clean wie 145. */
/* Flivanto Fehlerdatei 147 (KI7 10161-10170): Version
   2027.01.02-145. Scrub neu: api key (Leerzeichen),
   Passphrase/Wiederherstellungs-/Recovery-Code, private
   key, TOTP, otp ist <Code>, message is/war, DM/
   Direktnachricht, Name:/Vorname/Nachname, Stadt/Wohnort,
   Raum-/Support-/Admin-ID in API-Pfaden. Geraet auch
   Windows/Mac ehrlich statt Web. Summary wie 146. */
/* Flivanto Fehlerdatei 145 (KI7 9961-9970, Zielversion
   2027.01.02-141 Integrator, NICHT veroeffentlicht):
   [dot]/Leerzeichen-Mail, Nachricht lautet/ist, Zugangs-
   daten-Paar mit Doppelpunkt, mehrwortiges Passwort bis
   Zeilenende entfernt (privat vor Diagnose).
   Flivanto Fehlerdatei 143 (KI10 9791-9800, Version
   2027.01.02-139): Version mitgezogen. 142 (9691-9700): JS-/API-/Lade-/Promise-/
/* Flivanto Fehlerdatei 143 (KI6 9751-9760, Version
   2027.01.02-139): Code ist/lautet, mein Name ist (gross),
   Geheimnis/Zugangsdaten, Token-Segment in API-Route,
   IBAN/Adresse ohne Rest, PLZ/Telefon nicht bei Coins,
   API 4xx ausser 401/403/404, flvErrorClear (Queue mit).
   Flivanto Fehlerdatei 142 (KI10 9691-9700, Version
   2027.01.02-138 Integrator): JS-/API-/Lade-/Promise-/
   Konsolen-/CSP-/Offline-Fehler automatisch, Liste/
   Download/Teilen/Support ueber flvErrorText(maxLen).
   API-Wrapper loggt nur Route+Status (429/5xx/Netz),
   nie Body/Passwort, Dedupe gegen Index/Chat/Profil.
   Bereinigung 142: Passwort lautet:/ist:, Authorization/
   Basic, sessionid/jwt/otp/csrf/Code, Adresse/PLZ/Datum,
   [at]-Mail, ich heisse/User-Name, API-Nutzer-Segment.
   Flivanto Fehlerdatei 141 (KI10 9591-9600):
   automatisch,
   nur lokal, keine privaten Inhalte. Erfasst JS-, Lade-,
   Promise-, Konsolen- und Offline-Fehler von selbst, sendet
   nichts. Jede Nachricht wird vor dem Speichern bereinigt
   (Passwoerter, Tokens, E-Mail, Telefon, IBAN, Standort,
   Links, zitierte Inhalte, @Namen, Benutzername=...);
   Klartext-Namen kann keine Bereinigung sicher erkennen,
   darum meldet die App selbst keine Namen/Inhalte mit.
   Auch alte Eintraege
   werden beim Laden/Export erneut bereinigt und zurueck-
   geschrieben, damit nichts Privates in der Datei bleibt. */
(function(){'use strict';var K='flivanto:errorLog:v1',V='2027.01.02-151',timer=0,queue=[];
var AREAS=['Home','Chat/Dating','Live','Spiele','Profil','Wallet','Support','Admin','News'];
function scrubPath148(m){var keep={me:1,self:1,discover:1,matches:1,nearby:1,messages:1,voice:1,join:1,report:1,visibility:1,blocks:1,admin:1,reports:1,action:1,'friend-text':1,'friend-voice':1,'bug-reports':1,avatar:1,banner:1,invite:1,requests:1,members:1,leave:1,delete:1,read:1,typing:1};
 var coll={users:1,user:1,avatar:1,banner:1,profile:1,friends:1,blocks:1,'chat-rooms':1,rooms:1,room:1,matches:1,live:1,events:1,'bug-reports':1,reports:1,support:1,wallet:1,shop:1,games:1,news:1,gifts:1,subscriptions:1,sessions:1,dating:1,inbox:1,chat:1};
 var seg=m.split('/');return seg.map(function(x,i){var prev=seg[i-1]||'';
  if(!x||x==='api')return x;
  if(/^\d+$/.test(x))return '[ID]';
  if(x.indexOf('@')>=0||/%40/i.test(x))return '[Name]';
  if(coll[prev]&&!keep[x])return (prev==='users'||prev==='user'||prev==='avatar'||prev==='banner'||prev==='profile')?'[Name]':'[ID]';
  return x}).join('/')} /*148 ID/Name raus, Route lesbar*/
function clean(v){var s=String(v==null?'':v),paths142=[];
 s=s.replace(/[\u200b-\u200f\u202a-\u202e\u2060-\u2064\ufeff\u00ad]/g,'').replace(/[\u0000-\u001f\u007f]/g,' ')
 /*153/KI29 12181: Luecken zu - pw/Einmalpasswort/Zugangs-/
   Freischaltcode/client_secret/csrf/2FA/credentials/Seed/CVV,
   Token-Praefixe (sk-/ghp_/xox/AKIA/AIza), Private-Key-Block,
   Inhalts-Labels (Bio/Titel/Live-Titel/Beschreibung/Kommentar/
   Beitrag/Status-Text), Name/Profilname/Vor-/Nachname auch
   ohne Doppelpunkt+paarweise, Chat/Avatar/Sprachnachricht
   mit/von Name, sagte..., Medien-Dateiname, Upload-Pfad,
   IPv6/MAC/SSID/Geraet-von/Kontoinhaber/Geburtsort. */
 .replace(/-----BEGIN[^-]*PRIVATE KEY-----[\s\S]*?(?:-----END[^-]*PRIVATE KEY-----|$)/gi,'[entfernt]')
 .replace(/\b(?:sk-[A-Za-z0-9_-]{8,}|sk_live_[A-Za-z0-9]{8,}|rk_live_[A-Za-z0-9]{8,}|whsec_[A-Za-z0-9]{8,}|xkeysib-[A-Za-z0-9_-]{8,}|ghp_[A-Za-z0-9]{8,}|github_pat_[A-Za-z0-9_]{8,}|xox[baprs]-[A-Za-z0-9-]{8,}|AKIA[0-9A-Z]{16}|AIza[A-Za-z0-9_-]{10,}|glpat-[A-Za-z0-9_-]{8,}|hf_[A-Za-z0-9]{10,}|npm_[A-Za-z0-9]{10,})/g,'[entfernt]')
 .replace(/\b(seed[\s_-]?phrase|mnemonic|wiederherstellungsphrase)\b\s*(?:ist|lautet|[:=])?\s*[^\n]*/gi,'$1=[entfernt]')
 .replace(/\b(cvv|cvc|kartenprüfnummer|kartenpruefnummer)\b\s*(?:ist|[:=])?\s*\d{3,4}\b/gi,'$1=[entfernt]')
 .replace(/\b(credentials|anmeldedaten|login[\s_-]?daten)\b\s*(?:ist|sind|[:=])?\s*[^\n]*/gi,'$1=[entfernt]')
 .replace(/\blogin\s+\S+@\S+\s*\/\s*\S+/gi,'login [E-Mail] / [entfernt]')
 .replace(/\b(pw|pass|einmalpasswort|app[\s_-]?passwort|zugangscode|freischaltcode|aktivierungscode|authcode|auth[\s_-]?code|verification[\s_-]?code|client[\s_-]?secret|csrf[\s_-]?token|_csrf|2fa|mfa)\b\s*(?:code\s+)?(?:ist|lautet|heißt|heisst|is|[:=])?\s*("[^"]*"|'[^']*'|\S+)/gi,'$1=[entfernt]')
 .replace(/\b(bio|profiltext|headline|about|live[\s_-]?titel|titel|beschreibung|kommentar|beitrag|status)\s*(?:\s*[:=]|\s+(?:ist|lautet|war|is)\s*[:=]?)\s*([^\n]{2,})/gi,function(m,k,v){return /^status$/i.test(k)&&/^\d{3}\b/.test(v)?m:k+': [Inhalt]'})
 .replace(/\b(profilname|anzeigename|display[\s_-]?name|kontoinhaber|empfänger|empfaenger|geburtsort|schule|arbeitgeber|ssid|wlan[\s_-]?name)\b\s*(?:ist|lautet|[:=])?\s*[A-ZÄÖÜ][\wäöüß-]*(?:\s+(?!(?:vorname|nachname)\b)[A-ZÄÖÜ][\wäöüß-]*)?/gi,'$1 [entfernt]')
 .replace(/\b([Vv]orname|[Nn]achname|[Nn]ame)\b\s*(?:ist|lautet|[:=])?\s*[A-ZÄÖÜ][a-zäöüß-]{1,}(?:\s+(?!(?:[Vv]orname|[Nn]achname|[Nn]ame)\b)[A-ZÄÖÜ][a-zäöüß-]{1,})?/g,'$1 [Name]')
 .replace(/\b(chat|gespräch|gespraech|unterhaltung|voice|avatar|profilbild)\s+(mit|von)\s+[A-ZÄÖÜ][\wäöüß-]*(?:\s+[A-ZÄÖÜ][\wäöüß-]*)?\s*:\s*[^\n]*/gi,'$1 $2 [Name]: [Inhalt]')
 .replace(/\b(chat|gespräch|gespraech|unterhaltung|avatar|profilbild)\s+(mit|von)\s+[A-ZÄÖÜ][\wäöüß-]*(?:\s+[A-ZÄÖÜ][\wäöüß-]*)?/gi,'$1 $2 [Name]')
 .replace(/\b(dm|nachricht|sprachnachricht|privatnachricht)\s+von\s+[A-ZÄÖÜ][\wäöüß-]*\s+([^\n]{2,})/gi,function(m,k,v){return /kaputt|fehler|lädt|laedt|nicht|offline|fehlt/i.test(v)?k+' von [Name] '+v:k+' von [Name]: [Inhalt]'})
 .replace(/\b(sagte|sagt|geschrieben hat)\s+[^\n]{4,}/gi,'$1 [Inhalt]')
 .replace(/\/(uploads?|media|avatars?|images?|files?)\/[^\s'"]+/gi,'/[Datei]')
 .replace(/\b[\w-]+\.(jpe?g|png|gif|webp|mp4|mp3|wav|ogg|pdf|docx?|xlsx?)\b/gi,'Datei (.$1)')
 .replace(/\b(?:[0-9a-f]{0,4}:){2,7}[0-9a-f]{0,4}\b/gi,function(m){return /[a-f]|::/i.test(m)?'[IP]':m})
 .replace(/\b(?:[0-9a-f]{2}[:-]){5}[0-9a-f]{2}\b/gi,'[Gerät]')
 .replace(/\b(gerät|geraet|handy|watch|uhr|device)\b([^\n]{0,40}?)\bvon\s+[A-ZÄÖÜ][\wäöüß-]*/gi,'$1$2von [Name]')
 .replace(/\b(wohne|wohnt|lebe|lebt)\b[^\n]{0,40}?\bin\s+[A-ZÄÖÜ][\wäöüß-]*(?:\s+[A-ZÄÖÜ][\wäöüß-]*)?/gi,'$1 in [Ort]')

 /* 142 API-Route ist kein Token: Lang-Token-Regel unten
    frass /api/chat-rooms/123/messages komplett. Route
    (Nutzer-Segment schon ersetzt) schuetzen, Rest reinigen. */
 .replace(/\/api\/[A-Za-z0-9._~\/-]{1,80}/g,function(m){
  paths142.push(scrubPath148(m.replace(/(\/(?:verify|reset|confirm|activate|invite|token)\/)[^\/]+/gi,'$1[entfernt]'))); /*148 chat-rooms/friends/blocks/profile-ID privat*/
  return '\u0001'+(paths142.length-1)+'\u0002'})
 .replace(/https?:\/\/\S+/gi,'[Link]').replace(/\bwww\.\S+/gi,'[Link]')
 .replace(/([\w-])\s*(?:\[dot\]|\(dot\)|\{dot\})\s*([\w-])/gi,'$1.$2') /* 145 [dot]-Mail */
 .replace(/[\w.+-]+\s*@\s*[\w-]+(?:\s*\.\s*[\w-]+)+/g,'[E-Mail]') /* 145 Mail Leerzeichen/Punkte */
 .replace(/[\w.+-]+@[\w-]+(\.[\w-]+)+/g,'[E-Mail]')
 .replace(/\b(passwort|password|passwd|pwd|zugangsdaten|geheimnis|geheim)\b(?!\s+(?:vergessen|ändern|aendern|zurücksetzen|zuruecksetzen|falsch|geht|kaputt|feld)\b)\s*(?:ist|lautet|heißt|heisst|is|[:=])\s*[^\n]*/gi,'$1=[entfernt]') /* 145 mehrwortig, 153 vergessen/aendern bleibt */
 .replace(/\bzugangsdaten\b\s*[:=]?\s*\S+(?:\s*\/\s*\S+)?/gi,'Zugangsdaten=[entfernt]') /* 143 Paar ganz */
 .replace(/\b(passphrase|wiederherstellungscode|recovery[\s_-]?code|private[\s_-]?key|api[\s_-]?key|totp)\b\s*(?:ist|lautet|heißt|heisst|is|[:=])?\s*[^\n]*/gi,'$1=[entfernt]') /* 147 mehrwortig bis Zeilenende */
 .replace(/\b(otp|einmalcode|sicherheitscode|verifizierungscode|bestätigungscode|bestaetigungscode|pin|code)\b\s+(?:ist|lautet|heißt|heisst|is)\s*[:=]?\s*\S+/gi,'$1=[entfernt]') /* 147 otp ist 123456: Code blieb stehen */
 .replace(/\b(dm|direktnachricht|privatnachricht|nachricht|message)\s*(?:\s*[:=]|\s+(?:ist|lautet|war|is)\s*[:=]?)\s*[^\n]{4,}/gi,'$1: [Inhalt]') /* 147 DM/message is, Chat ist kaputt bleibt */
 .replace(/\b(vorname|nachname|name|stadt|wohnort|ort)\s*[:=]\s*[A-ZÄÖÜ][\wäöüß-]*(?:\s+[A-ZÄÖÜ][\wäöüß-]*)?/gi,'$1: [entfernt]') /* 147 Name/Stadt privat */
 .replace(/\b([Vv]orname|[Nn]achname|[Ww]ohnort|[Ss]tadt)\s+(?:ist\s+)?[A-ZÄÖÜ][a-zäöüß-]{2,}/g,'$1 [entfernt]') /* 147 ohne Doppelpunkt, ein Wort (Vorname X Nachname Y), Wert gross = Eigenname */
 .replace(/\b(kennwort|passwort|password|sicherheitsantwort|sicherheitsfrage|antwort auf (?:die )?sicherheitsfrage)\b\s*(?:ist|lautet|heißt|heisst|is|[:=])\s*[^\n]*/gi,'$1=[entfernt]') /*148 Kennwort/Sicherheitsantwort*/
 .replace(/\b(chatverlauf|transkript|voice[- ]?inhalt|sprachnachricht[- ]?inhalt|nachrichteninhalt)\s*(?:\s*[:=]|\s+(?:ist|lautet|war|is)\s*[:=]?)\s*[^\n]{4,}/gi,'$1: [Inhalt]') /*148 Verlauf/Transkript*/
 .replace(/\b(schrieb(?: mir| dir| uns)?|geschrieben|zitiert)\s*[:=]\s*[^\n]{4,}/gi,'$1: [Inhalt]') /*148 schrieb mir: ...*/
 .replace(/\b(gruppenname|raumname|chatname|gruppe|raum|chat)\s*(?:\s*[:=]|\s+(?:ist|lautet|war|is)\s*[:=]?)\s*[^\n]{2,}/gi,function(m,k){return /^(gruppe|raum|chat)$/i.test(k)&&/fehlgeschlagen|kaputt|laedt|lädt|erstellen|voll|offline|leer|geschlossen|nicht|weg|bereit|aktiv/i.test(m)?m:k+': [entfernt]'}) /*148 Gruppenname privat, Fehlertext bleibt*/
 .replace(/\b(benutzer|nutzer|user|konto)\s*[:=]\s*[A-ZÄÖÜ][\wäöüß-]*(?:\s+[A-ZÄÖÜ][\wäöüß-]*)?/gi,'$1: [Name]') /*148 Benutzer: Max Mustermann*/
 .replace(/\b([Nn]utzer|[Bb]enutzer)\s+[A-ZÄÖÜ][a-zäöüß-]{2,}(?:\s+[A-ZÄÖÜ][a-zäöüß-]{2,})?/g,'$1 [Name]') /*148 Nutzer Max Mustermann*/
 .replace(/\b(geburtstag|geboren|geburtsdatum)\b[^\n]{0,24}?\b\d{1,2}\.\s*(?:januar|februar|märz|maerz|april|mai|juni|juli|august|september|oktober|november|dezember)\s+\d{4}\b/gi,'$1 [Datum]') /*148 Textdatum*/
 .replace(/\b(wohnadresse|adresse|anschrift)\b\s*(?:ist|lautet|[:=])\s*[^\n]*/gi,'$1: [Adresse]') /*148 Adresse ganz, nicht nur Strasse*/
 .replace(/\b(kennwort|sicherheitsantwort|sicherheitsfrage)\b\s+(?!(?:vergessen|falsch|geht|kaputt|aendern|ändern|zuruecksetzen|zurücksetzen)\b)[^\n]*/gi,'$1=[entfernt]') /*149 ohne ist/:, Fehlerwort bleibt*/
 .replace(/\b(schrieb(?: mir| dir| uns)?)\s+(?!nicht\b|keine\b)[^\n]{4,}/gi,'$1: [Inhalt]') /*149 ohne Doppelpunkt*/
 .replace(/\b(sprachnachricht|nachricht|dm|privatnachricht|direktnachricht|voice)\s+von\s+[^:\n]{1,40}:\s*[^\n]*/gi,'$1: [Inhalt]') /*149 Nachricht von X:*/
 .replace(/\b(wohne|wohnt|lebe|lebt)\s+in\s+[A-ZÄÖÜ][\wäöüß-]*(?:\s+[A-ZÄÖÜ][\wäöüß-]*)?/gi,'$1 in [Ort]') /*149 Wohnort*/
 .replace(/\beyJ[A-Za-z0-9_-]+\.[A-Za-z0-9_-]+\.[A-Za-z0-9_-]+\b/g,'[entfernt]') /*149 JWT ganz*/
 .replace(/\b\d{4}[ -]\d{6}[ -]\d{5}\b/g,'[Karte]') /*149 Amex*/
 .replace(/Bearer\s+\S+/gi,'Bearer [entfernt]')
 .replace(/\b(authorization|basic)\b\s*[:=]?\s*("[^"]*"|'[^']*'|(?!\]\[)\S+)/gi,'$1=[entfernt]') /* 142 Basic-Zugangsdaten */
 .replace(/\b[\w.+-]+\s*(?:\[at\]|\(at\)|\{at\})\s*[\w-]+(?:\s*\.\s*[\w-]+)+/gi,'[E-Mail]') /* 142/145 [at]-Mail */
 .replace(/\b[A-Z]{2}\d{2}(?:[ ]?[A-Z0-9]{4}){2,6}(?:[ ]?[A-Z0-9]{1,4})?\b/gi,'[IBAN]') /* 143 IBAN ganz, kein Rest */
 .replace(/\b[\w.+-]+\s+@\s+[\w-]+(\.[\w-]+)+/g,'[E-Mail]') /* 143 Mail mit Leerzeichen */
 .replace(/\b\d{1,2}\.\d{1,2}\.\d{4}\b/g,'[Datum]') /* 142 Geburts-/Privatdatum */
 .replace(/\b(geboren|geburtsdatum|birthdate|dob)\b\s*(am|ist)?\s*[:=]?\s*\d{4}-\d{2}-\d{2}\b/gi,'$1 [Datum]') /* 143 ISO-Geburtstag */
 .replace(/\b[0-9a-f]{8}-[0-9a-f-]{27,}\b/gi,'[entfernt]')
 .replace(/\b[0-9a-f]{16,}\b/gi,'[entfernt]')
 .replace(/\b(passwort|password|passwd|pwd|token|secret|geheimnis|geheim|api[_-]?key|pin|code|sicherheitscode|einmalcode|verifizierungscode|bestätigungscode|bestaetigungscode|zugangsdaten)\b\s+(ist|lautet|heißt|heisst|is)\s*[:=]?\s*("[^"]*"|'[^']*'|(?![\]\[])\S+)/gi,'$1=[entfernt]') /* 141/KI7-9566, 142 lautet:/ist: */
 .replace(/-?\b\d{1,3},\d{3,}\s*[,;\/ ]\s*-?\d{1,3},\d{3,}\b/g,'[Standort]') /* 141/KI7, 144 auch Leerzeichen-Trenner */
 .replace(/\b(code|sicherheitscode|einmalcode|otp|pin)\s+(\d{4,8})\b/gi,'$1=[entfernt]') /* 144 Code ohne Doppelpunkt */
 .replace(/\b(nachricht|chat|message|privatnachricht)\s*[:=]\s*[^\n]{4,}/gi,'$1: [Inhalt]') /* 144 privater Inhalt ohne Anfuehrung */
 .replace(/\b(nachricht|privatnachricht|message)\s+(?:ist|lautet|war)\s+[^\n]{4,}/gi,'$1: [Inhalt]') /* 145 ohne Doppelpunkt */
 .replace(/\bchat\s+lautet\s+[^\n]{4,}/gi,'chat: [Inhalt]') /* 145 Chat ist kaputt bleibt lesbar */
 .replace(/\+?\b0\d{2,4}(?:\.\d{3,}){1,3}\b/g,function(m){return m.replace(/\D/g,'').length>=9?'[Telefon]':m}) /* 141/KI7 Telefon Punkte */
 .replace(/\b(passwort|password|passwd|pwd|token|access[_-]?token|refresh[_-]?token|secret|geheimnis|geheim|zugangsdaten|api[_-]?key|auth|authorization|cookie|session[_-]?id|sessionid|session|sid|jwt|otp|csrf|xsrf|pin|sicherheitscode|iban|telefon|phone|handy|geburtsdatum|birthdate|e-?mail|benutzername|username|(?:bestaetigungs|bestätigungs|verifizierungs|reset|einmal)code)\b(?!\s+(?:vergessen|ändern|aendern|zurücksetzen|zuruecksetzen|falsch|geht|kaputt|feld)\b)\s*[:=]?\s*("[^"]*"|'[^']*'|(?![\]\[])\S+)/gi,'$1=[entfernt]') /* 142 sessionid/jwt/otp/csrf/Code */
 .replace(/\b(code|user|uid|id|konto|account)\s*[:=]\s*(?![\]\[])\S+/gi,'$1=[entfernt]')
 .replace(/"[^"\n]*"/g,'"[Inhalt]"').replace(/„[^“\n]*“/g,'„[Inhalt]“')
 .replace(/«[^»\n]*»/g,'«[Inhalt]»')
 .replace(/(^|\s)'[^'\n]{4,80}'(?=\s|$|[.,;:!?)\]])/g,"$1'[Inhalt]'")
 .replace(/\b(ich heiße|ich heisse|mein name ist|name ist)\s+[A-ZÄÖÜ][\wäöüß-]*(?:\s+[A-ZÄÖÜ][\wäöüß-]*)?/gi,'$1 [Name]') /* 142/143 Klarname auch gross */
 .replace(/\b(user|nutzer|konto)\s+([A-Za-z]+[A-Z][A-Za-z0-9_.-]*|[A-Za-z0-9_.-]*\d[A-Za-z0-9_.-]*|[A-Za-z0-9]+_[A-Za-z0-9_.-]+)\b/gi,'$1 [Name]') /* 142 User-Name */
 .replace(/\b(user|nutzer)\d+\b/gi,'$1[Nummer]')
 .replace(/(\/(?:users|avatar|banner)\/)[^\s\/]+/gi,'$1[Name]') /* 142 API-Nutzer-Segment */
 .replace(/\/(profile)\/(avatar|banner)\/([^/?#\s'"]+)/gi,'/$1/$2/[Name]') /* 143 wie Profil */
 .replace(/\/(support|admin|wallet|shop|games|news|gifts|subscriptions|sessions|blocks)\/(\d+|[^/?#\s'"]*(?:@|%40)[^/?#\s'"]*)/gi,'/$1/[Name]')
 .replace(/\/(avatar|banner|users|user|profile|chat|rooms|room|live|dating|friends|inbox)\/(?!me\b|self\b|avatar\b|banner\b|discover\b|matches\b|nearby\b)([^/?#\s'"]+)/gi,function(m,seg,name){return /\.(js|css|html|png|jpe?g|svg|json|webmanifest)$/i.test(name)?m:'/'+seg+'/[Name]'}) /* 143 Namen in Pfaden */
 .replace(/\b[A-ZÄÖÜ][\wäöüß-]*(?:straße|strasse|str\.|weg|platz|allee|gasse|ring|damm)\s+\d+[a-z]?\b/gi,'[Adresse]') /* 142 Strasse+Hausnummer */
 .replace(/\b\d{5}\s+(?!(?:Coins|Diamanten|Fehler|Punkte|Nachrichten)\b)[A-ZÄÖÜ][\wäöüß-]+/g,'[Adresse]') /* 142/143 PLZ+Ort, nicht Guthaben */
 .replace(/@[A-Za-z0-9_.-]{2,}/g,'[Name]')
 .replace(/\b[A-Z]{2}\d{2}(?:[ ]?[A-Z0-9]{4}){2,6}(?:[ ]?[A-Z0-9]{1,4})?\b/gi,'[IBAN]') /* 142 IBAN-Restgruppe */
 .replace(/\b(?:\d{4}[ -]){3}\d{4}\b/g,'[Karte]')
 .replace(/\b\d{1,3}(?:\.\d{1,3}){3}\b/g,'[IP]')
 .replace(/-?\b\d{1,3}\.\d{3,}\b/g,'[Standort]')
 .replace(/\+?\d[\d\s\/()-]{6,}\d(?!\d)(?!\s*(?:Coins|Diamanten)\b)/g,function(m){return m.replace(/\D/g,'').length>=7?'[Telefon]':m}) /* 143 Stand ist keine Telefonnummer */
 .replace(/\b\d{7,}\b/g,'[Nummer]')
 .replace(/[A-Za-z0-9+/=_-]{24,}/g,function(m){return /^[A-Za-z]+$/.test(m)?m:'[entfernt]'})
 .replace(/\?[^\s'"]*/g,'').replace(/#[^\s'"]*/g,'')
 .replace(/\s+/g,' ').trim();
 s=s.replace(/\u0001(\d+)\u0002/g,function(m,i){return paths142[+i]||''});
 return s.slice(0,300)}
function area(){var p=location.pathname,seg=function(x){return p===x||p.indexOf(x+'/')===0};return seg('/chat')||seg('/dating')?'Chat/Dating':seg('/live')?'Live':seg('/games')?'Spiele':seg('/profile')?'Profil':seg('/wallet')?'Wallet':seg('/support')?'Support':seg('/admin')?'Admin':seg('/news')?'News':'Home'} /* 142 Segmentgrenze, /livexyz ist Home */
function device(){var ua=navigator.userAgent||'';return (/Android/i.test(ua)?'Android':/iPhone|iPad/i.test(ua)?'iOS':/Windows/i.test(ua)?'Windows':/Macintosh|Mac OS/i.test(ua)?'Mac':'Web') /* 147 ehrlich statt Web */+' '+(screen.width||0)+'x'+(screen.height||0)+' '+(navigator.onLine?'online':'offline')}
function sane(e){if(!e||typeof e!=='object')return null;
 var msg=clean(e.msg);if(!msg)return null;
 var t=new Date(e.t);if(isNaN(t))t=new Date();
 return{t:t.toISOString(),area:AREAS.indexOf(e.area)>=0?e.area:'Home',
  kind:/^[a-z0-9_-]{1,20}$/i.test(e.kind||'')?String(e.kind):'fehler',
  msg:msg,version:String(e.version||'')===V.slice(-3)?V:/^[\d.-]{1,20}$/.test(e.version||'')?String(e.version):V, /* 142 Profil-?v=138 */
  device:/^(Android|iOS|Web|Windows|Mac) \d+x\d+ (online|offline)$/.test(e.device||'')?String(e.device):device(),
  n:Math.min(9999,Math.max(1,parseInt(e.n,10)||1))}}
function load(){try{var raw=localStorage.getItem(K)||'[]',a=JSON.parse(raw);
 if(!Array.isArray(a))a=[];a=a.map(sane).filter(Boolean).slice(-100);
 if(JSON.stringify(a)!==raw)try{localStorage.setItem(K,JSON.stringify(a))}catch(e){}
 return a}catch(e){return[]}}
function flush(){try{var a=load();queue.forEach(function(e){var old=null;
 for(var i=0;i<a.length;i++)if(a[i].kind===e.kind&&a[i].area===e.area&&a[i].msg===e.msg)old=a[i];
 if(old){old.n=Math.min(9999,(old.n||1)+1);old.t=e.t;a.splice(a.indexOf(old),1);a.push(old)}else a.push(e)}); /* 142 Wiederholung ans Ende, sonst slice(-100) loescht Aktuelles */
 a=a.slice(-100);queue=[];
 try{localStorage.setItem(K,JSON.stringify(a))}
 catch(e){try{localStorage.setItem(K,JSON.stringify(a.slice(-20)))}catch(e2){}}
 var b=document.getElementById('errCount');if(b)b.textContent=a.length?' ('+a.length+')':''
 }catch(e){}}
function fmt(x){if(x==null)return String(x);
 if(typeof x==='string'||typeof x==='number'||typeof x==='boolean')return String(x);
 if(x.message)return String(x.message);if(x.name)return String(x.name);return '[Objekt]'}
window.flvCleanError=clean;window.flvErrorList=load;
/* 146 Monitoring: echte lokale Zaehlung je Bereich/Art/Version,
   keine Inhalte, nichts wird gesendet. */
window.flvErrorSummary=function(){var a=load(),byArea={},byKind={},byVersion={},total=0;
 a.forEach(function(e){total+=e.n||1;
  byArea[e.area]=(byArea[e.area]||0)+(e.n||1);
  byKind[e.kind]=(byKind[e.kind]||0)+(e.n||1);
  byVersion[e.version]=(byVersion[e.version]||0)+(e.n||1)});
 return{entries:a.length,occurrences:total,by_area:byArea,
  by_kind:byKind,by_version:byVersion,
  note:'Nur lokal auf diesem Geraet, keine privaten Inhalte.'}};
window.flvErrorClear=function(){queue=[];try{localStorage.removeItem(K)}catch(e){}
 var b=document.getElementById('errCount');if(b)b.textContent=''}; /* 143 Queue leert mit, kein Wiederauferstehen */
window.flvLogError=function(kind,msg,areaOpt){try{var m=clean(msg)||'Unbekannter Fehler';
 if(/avatar|profilbild/i.test(m)&&/404|lädt nicht/i.test(m))return;
 var am={home:'Home',start:'Home',app:'Home',chat:'Chat/Dating',dating:'Chat/Dating',live:'Live',games:'Spiele',spiele:'Spiele',profile:'Profil',profil:'Profil',wallet:'Wallet',support:'Support',admin:'Admin',mod:'Admin',news:'News'};
 var ar=AREAS.indexOf(areaOpt)>=0?areaOpt:(am[String(areaOpt||'').toLowerCase().split('/')[0]]||area());
 queue.push({t:new Date().toISOString(),area:ar,
  kind:/^[a-z0-9_-]{1,20}$/i.test(kind||'')?String(kind):'fehler',
  msg:m,version:V,device:device(),n:1});
 if(!timer)timer=setTimeout(function(){timer=0;flush()},50)}catch(e){}};
function asset(t){var p='';try{p=new URL(t.src||t.href||'',location.href).pathname}catch(e){}
 if(/^\/(index\.html|fehler\.js|sw\.js|manifest\.webmanifest|logo\.svg|icon[^/]*)$/.test(p))return p;
 if(/^\/(chat|games|live|profile)\/(chat|games|live|profile|assistant|mensch3d\d+)\.(js|css)$/.test(p))return p; /* 142 Kern-Datei erkennbar, kein Privatpfad */
 if(/^\/(chat|games|live|profile)\/index\.html$/.test(p))return p;
 var ext=(p.match(/\.[a-z0-9]{2,5}$/i)||[''])[0];return ext?'Datei ('+ext+')':'Datei'}
addEventListener('error',function(e){var t=e&&e.target;
 if(t&&t!==window&&t.tagName){window.flvLogError('laden',
  t.tagName.toLowerCase()+' lädt nicht: '+asset(t));return}
 var f=e&&e.filename?String(e.filename).split('/').pop():'';
 if(!/^[a-z][a-z0-9-]*\d*\.js$/i.test(f)||f.length>24)f='Skript';
 window.flvLogError('js',((e&&e.message)||'JavaScript-Fehler')+' '+f+':'+(e&&e.lineno||''))},true);
addEventListener('unhandledrejection',function(e){
 window.flvLogError('js',fmt(e&&e.reason)||'Unbehandelter Fehler')});
addEventListener('offline',function(){window.flvLogError('netz','Offline')});
addEventListener('pagehide',flush);
document.addEventListener('visibilitychange',function(){if(document.hidden)flush()});
var ce=console.error;console.error=function(){try{
 window.flvLogError('console',Array.prototype.map.call(arguments,fmt).join(' '))
 }catch(e){}return ce.apply(console,arguments)};
var cw=console.warn;console.warn=function(){try{var t=Array.prototype.map.call(arguments,fmt).join(' ');
 if(/\b(error|fehler|failed|exception|absturz)\b/i.test(t))window.flvLogError('console',t)}catch(e){}
 return cw.apply(console,arguments)}; /*153 nur Fehler-Warnungen, scrubbt*/
document.addEventListener('securitypolicyviolation',function(e){try{
 var d=String(e&&e.violatedDirective||'Regel').split(/\s+/)[0];
 if(!/^[a-z-]{1,40}$/i.test(d))d='Regel';
 var b=String(e&&e.blockedURI||'');
 window.flvLogError('sicherheit','CSP: '+d+' '+
  (/^(inline|eval|data|blob)$/.test(b)?b:asset({src:b})))}catch(err){}}); /* 142 CSP wie Profil */
/* 142/143 API automatisch: nur eigene /api/-Route + Status
   (4xx ausser 401/403/404, 5xx) bzw. Netzfehler, nie Body.
   Index/Chat/Profil loggen selbst - 400 ms warten und
   denselben Pfad+Status in der Liste nicht doppeln.
   Gleiche Route+Status max. 1x/60 s (Heartbeat-Poll). */
var apiSeen={};
function apiLog(path,what){var key=path+' '+what,now=Date.now();
 if(apiSeen[key]&&now-apiSeen[key]<60000)return;apiSeen[key]=now;
 setTimeout(function(){try{var a=load(),status=what.replace('HTTP ','');
  for(var i=0;i<a.length;i++){var e=a[i];
   if(Date.now()-Date.parse(e.t)>90000)continue;
   if(e.msg.indexOf(path)<0)continue;
   if(what==='keine Verbindung'
     ?/keine Verbindung|Zeitüberschreitung|offline/i.test(e.msg)
     :(e.msg.indexOf(what)>=0||e.msg.indexOf(path+' '+status)>=0))return}
  window.flvLogError('api',path+' '+what)}catch(err){}},400)}
if(window.fetch&&!window.fetch.__flv142){var origFetch142=window.fetch;
 var wrappedFetch142=function(){var path='';
  try{var u=new URL(typeof arguments[0]==='string'?arguments[0]:
    (arguments[0]&&arguments[0].url)||'',location.href);
   if(u.origin===location.origin&&u.pathname.indexOf('/api/')===0)
    path=scrubPath148(u.pathname) /*148 Dedupe+Log gleiche Route ohne ID*/}catch(e){}
  var result;try{result=origFetch142.apply(this,arguments)}
  catch(e){if(path)apiLog(path,'keine Verbindung');throw e} /*153 Sync-Fehler*/
  if(path&&result&&result.then)result.then(function(r){
   if(r&&r.status>=400&&[401,403,404].indexOf(r.status)<0)apiLog(path,'HTTP '+r.status)} /* 143 API-Fehler auch 4xx, Auth/Versteckt kein Laerm */,
   function(e){if(e&&e.name!=='AbortError')apiLog(path,'keine Verbindung')});
  return result};
 wrappedFetch142.__flv142=1;window.fetch=wrappedFetch142}
/*149/10361: XHR wie fetch automatisch (nur eigene /api/-Route
  + Status, nie Body/Passwort), Dedupe ueber apiLog. */
if(window.XMLHttpRequest&&!window.XMLHttpRequest.__flv149){var X149=window.XMLHttpRequest;
 var open149=X149.prototype.open,send149=X149.prototype.send;
 X149.prototype.open=function(m,u){try{var url149=new URL(u,location.href);
  this.__flv149=(url149.origin===location.origin&&url149.pathname.indexOf('/api/')===0)
   ?scrubPath148(url149.pathname):''}catch(e){this.__flv149=''}
  return open149.apply(this,arguments)};
 X149.prototype.send=function(){var self149=this;
  if(self149.__flv149){self149.addEventListener('load',function(){
    if(self149.status>=400&&[401,403,404].indexOf(self149.status)<0)
     apiLog(self149.__flv149,'HTTP '+self149.status)});
   self149.addEventListener('error',function(){
    apiLog(self149.__flv149,'keine Verbindung')});
   self149.addEventListener('timeout',function(){ /*153*/
    apiLog(self149.__flv149,'keine Verbindung')})}
  return send149.apply(this,arguments)};
 X149.__flv149=1}
window.flvErrorExport=function(){var a=load();return{app:'Flivanto',
 version:V,created:new Date().toISOString(),device:device(),
 summary:window.flvErrorSummary(),entries:a,
 note:'Keine Passwoerter, keine privaten Inhalte, kein User-Agent.'}}; /*153 strukturierter Export, Eintraege schon scrubbt*/
window.flvErrorText=function(maxLen){var a=load();
 var head='Flivanto Fehlerdatei\nVersion: '+V+'\nGerät: '+device()+
  '\nErstellt: '+new Date().toLocaleString('de-DE')+
  '\nKeine Passwörter, keine privaten Inhalte.\n\n';
 if(!a.length)return head+'Keine Fehler gespeichert.';
 var lines=a.slice().reverse().map(function(e){
  return '['+new Date(e.t).toLocaleString('de-DE')+'] '+e.area+' · '+e.kind+
  ' · Version '+e.version+' · '+e.device+((e.n||1)>1?' · '+e.n+'x':'')+'\n'+e.msg});
 /* 142 Support-Limit (2000): neueste zuerst, Rest als
    Zahl statt still abgeschnittener aeltester Eintraege. */
 if(maxLen&&maxLen<head.length+40)return head.slice(0,Math.max(0,maxLen)); /* 143 nie ueber Limit */
 if(maxLen&&head.length+lines.join('\n\n').length>maxLen){
  var out=[],used=head.length+60;
  for(var i=0;i<lines.length;i++){
   if(used+lines[i].length+2>maxLen){if(!out.length&&maxLen-used>20)
    out.push(lines[i].slice(0,maxLen-used-2)+'…');break} /*153 neuester Eintrag gekuerzt statt ganz weg*/
   out.push(lines[i]);used+=lines[i].length+2}
  var omitted=lines.length-out.length;
  return head+out.join('\n\n')+(omitted?
   '\n\n… und '+omitted+' ältere Fehler (Download enthält alle).':'')}
 return head+lines.join('\n\n')};
})();
