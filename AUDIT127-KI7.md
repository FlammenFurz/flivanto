# Audit Snapshot 127 KI7 (8161–8170), Zielversion 2027.01.01-123
Basis deploy-snapshot127. NICHT veröffentlicht, kein Git,
keine D1-Migration ausgeführt, kein Live-Seed, keine Secrets.
Geändert/erstellt nur schema.sql,
migrations/migration-snapshot127-aufgaben-8161-8170.sql
(neu, idempotent) und diese Datei; src nur gelesen.
Version -123 nur in Schema-/Migrations-Kommentar
(FLIVANTO_VERSION/app.js/News/Logo/APK-Bump: Integrator).
Kern bleibt Dating, Chat, Live, Spiele, Profil, Wallet,
Geschenke, Support, Admin, News.
50 Test-Bots: echt DB, Seed/Löschen nur Haupt-Admin (app.js,
hier nicht angefasst), 🤖 erkennbar, bestätigte .invalid-Mail,
Zufallspasswort je Seed (nur Hash, einmal in Seed-Antwort),
Support-Meldung je Bot nur Haupt-Admin sichtbar, nie
Dating/Anruf. Hier Schema geprüft/abgesichert, nicht geseedet.

## Aufgaben 8161–8170 (je 1 Zeile)
- 8161 Version 2027.01.01-123 (Schema-/Migrations-Kommentar);
  Kern Text (Einzel/Gruppe/Match) + Dating Swipe/Undo echt
  im Schema statt alter Voice-only-Notiz (127-Block löst sie ab).
- 8162 Bot-Flags strikt: users.is_test_bot/is_main_admin/
  admin_mode CHECK IN (0,1) im frischen Schema (Probe vorher:
  is_test_bot=7 ging durch); Seed schreibt nur 0/1, 🤖 +
  .invalid + bestätigt + Zufallspasswort-Hash unverändert Code.
- 8163 Support-Schema: support_bug_reports in Schema +
  Migration (IF NOT EXISTS) konsistent, Bot-Meldung je Bot,
  Liste/Löschen nur Haupt-Admin bleibt Code-Gate (gelesen:
  mainAdminModeOk117), Kategorie/Status bewusst ohne CHECK
  (Alt-Aliase/unknown ehrlich im Code, kein Fake-Default).
- 8164 Einzel-Text-Schema: friend_text_messages (1–1000,
  client_msg_id 1–64, sender<>receiver, Soft-Delete) in
  Schema + Migration gleich; neue Indizes Ungelesen
  (receiver,deleted,read,sender,id) + Absender/Cleanup.
- 8165 Match-Text-Schema repariert: messages hatte frisch
  KEIN Längen-/Selbst-CHECK (Probe: 2000 Zeichen, Selbst-
  Nachricht, client_msg_id 100 gingen) – jetzt body 1–1000,
  client_msg_id 1–64, sender<>receiver wie chatrooms-Ensure
  und Code-Limit; Ungelesen-Index (receiver,read,match,id).
- 8166 Gruppen-/Raum-Text-Schema: chat_room_messages
  (1–500, Soft-Delete-CHECK, client_msg_id eindeutig je
  Raum/Absender) in Schema + Migration gleich, neuer Index
  (room,deleted,id) für Vorschau/Ungelesen ohne Gelöschte.
- 8167 Text-Idempotenz-Schema: eindeutige client_msg_id-
  Indizes Einzel/Match/Raum auch in der Migration
  sichergestellt (Retry = keine Doppel-Nachricht, Code).
- 8168 Dating-Swipe-Schema repariert: swipes liked/super_like
  CHECK 0/1, nie Selbst-Swipe, Super-Like nur mit Like
  (Probe vorher: liked=2, super_like=9, Selbst-Swipe gingen);
  matches kanonisch user_a<user_b (verdrehtes Paar war ein
  zweites Match, Code bindet min/max).
- 8169 Dating-Undo/Wer-mag-mich-Schema: Index Undo-letzte-
  Entscheidung (from,COALESCE(updated,created) DESC,to DESC,
  exakt die Undo-Query) + Likes-Ordnung (to,liked,super DESC,
  created DESC,from DESC); Undo löscht Entscheidung echt,
  Match ohne Nachrichten wird gelöst, sonst 409 (Code gelesen).
- 8170 Tests/Doku hier; Fehler aus den Proben oben im Schema
  gefixt und erneut geprobt, Migration 2× idempotent (unten).

## Entfernt
Nichts entfernt, kein DROP, keine Daten angefasst. Alte
Voice-only-Schema-Notiz (126-Block) durch 127-Block ersetzt
(Text ist echt); entfernte Funktionen bleiben entfernt
(YouTube/Filter/Vorlagen/eigene Videos/Beiträge/Feed/Create/
extra Videochat/Social-Login, Code/Router, hier nichts neu).

## Hinzugefügt
CHECKs users-Flags, swipes, matches a<b, messages Text;
6 idempotente Indizes (Undo, Likes, Einzel-Ungelesen,
Einzel-Absender, Match-Ungelesen, Raum-Text) in schema.sql
+ Migration; Migration mit korrigierten CREATE TABLE IF NOT
EXISTS (support/swipes/matches/messages/friend_text/
chat_rooms/chat_room_messages) + Idempotenz-Indizes;
diese Audit-Datei. Keine neue Funktion für Nutzer, keine
Nutzer/Bots angelegt, Wallet ohne Floor unverändert.

## Repariert
Frisches Schema ließ zu: Bot-Flag 7, Selbst-Swipe,
liked=2/super_like=9, Super-Like ohne Like, verdrehtes
Match-Paar, Match-Text 2000 Zeichen/Selbst-Nachricht/
client_msg_id 100 – alles jetzt per CHECK abgelehnt (Test).
Undo-/Likes-/Text-Ungelesen-Queries hatten keinen passenden
Index (EXPLAIN jetzt SEARCH über die 127-Indizes, Test).

## Tests (lokal SQLite, nicht veröffentlicht)
- Vorher-Probe altes Schema: is_test_bot=7, Selbst-Swipe
  liked=2/super_like=9, Match (2,1), Match-Text 2000 +
  Selbst + client_msg_id 100 – alles erlaubt (Fehler echt).
- Idempotent je 2× ok, integrity_check ok, 6 neue Indizes:
  schema.sql allein, schema.sql + Migration 127,
  Migration allein (nur users(id)-Tabelle), Alt-Schema
  (Bestand) + Migration 127 (Daten erhalten: 2 Nutzer,
  1 Swipe; Indizes da).
- Funktion frisch (Schema+Migration): Haupt-Admin + 50 Bots
  🤖/.invalid/bestätigt/Hash-Platzhalter + 50 Support-
  Meldungen, 0 Bot-Dating-Profile; Text Einzel/Gruppe/Match
  je 1 gespeichert; Super-Like-Swipe + Match, Undo-Kandidat
  korrekt, nach DELETE 0 Swipes des Absenders.
- Abgelehnt ok: Bot-Flag 7, Selbst-Swipe, liked=2, Super
  ohne Like, Match verdreht, Match-Text 1001/Selbst/
  client_msg_id 65, Einzel-Text 1001, Raum-Text 501.
- EXPLAIN QUERY PLAN: Undo/Likes/Einzel-Ungelesen/Match-
  Ungelesen nutzen die 127-Indizes (SEARCH, teils COVERING).
- Migration NICHT auf D1 ausgeführt, nichts veröffentlicht.

## Offen (ehrlich, fremder Dateibereich)
- ECHTER FEHLER für app.js-KI: friend_text_messages fehlt in
  BEIDEN Lösch-Cleanups in src/app.js (Bot-Löschen orphan120
  und Konto-Löschen) – grep: friend_text nur in chatrooms.js
  (27×), 0× in app.js. Gelöschter Bot/Nutzer hinterlässt
  Einzel-Text-Orphans (FK-Cascade auf D1 nicht vorausgesetzt,
  s. Code-Kommentare). Fix: ['friend_text_messages',
  ['sender_id','receiver_id']] in orphan120 +
  'DELETE FROM friend_text_messages WHERE sender_id=?1 OR
  receiver_id=?1' ins Konto-Cleanup. Hier src nicht erlaubt,
  Indizes oben machen den Cleanup billig.
- CHECKs wirken auf Bestands-DB nicht rückwirkend (SQLite
  kein ADD CHECK, kein Rebuild mit Datenrisiko in dieser
  Migration): dort gelten Code-Limits + neue Indizes;
  legacy.js-Ensure legt messages weiter ohne CHECK an, wenn
  es vor chatrooms läuft – Ensure angleichen (legacy-KI).
- Nichts veröffentlicht, Handy-Test offen, kein Live-Seed:
  50 Bots seedet/löscht weiter nur der Haupt-Admin in der
  App, Support-Liste nur Haupt-Admin ebenso dort.
  Frontend/News/Logo/APK-Bump auf -123: Integrator.
