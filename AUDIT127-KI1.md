# Snapshot127 KI1 Aufgaben 8101-8110 Chat
Nur `chat/chat.js`, `chat/chat.css`, `chat/index.html` + diese Datei.
Nicht veröffentlicht, keine Versionsnummer geändert (?v=122 bleibt).

Geprüft 100x pinibel: Chatliste kompakt auf-/zuklappbar standard
ZU, Gruppe nur kleines +, Text+Voice Einzel/Gruppe/Raum/Dating,
WhatsApp oben Avatar+Name, Video/Anruf nur Match echt (kein Fake
Gruppe/Freund), Muster-Hintergrund, Datum-Pille Mitte,
Nachrichtenfeld + grüner Mikro, Auto-Live ohne Flackern.

## Entfernt
- Großer „+ Gruppe erstellen“-Knopf im Leerstand der Chatliste:
  Gruppe erstellen geht nur noch über das kleine + oben
  (Leerstand sagt „oben auf + tippen“; Suche-löschen/Alle-Chats
  bleiben).
- Sichtbare Voice-only-Alttexte: „Sprachnachrichten werden
  geladen“, Unmatch „keine Sprachnachrichten mehr“, Freunde-
  Toast, Dating-pausiert/Leerstand „niemand kann Sprachnachricht
  senden“, Anruf-Fallbacks, Block-Hinweis, Aria „Sprachnachrichten
  mit … öffnen“ → jetzt Nachrichten / Schreiben+Sprachnachricht.

## Hinzugefügt
- Text-Entwurf je Chat (Einzel/Gruppe/Raum/Dating-Match, nur
  Sitzung): Entwurf bleibt beim eigenen Chat, erscheint nie im
  nächsten Chat (vorher wanderte er mit – Fehlversand-Gefahr).
- Text-Gate wie Voice: Nicht-Mitglied/Moderations-Ansicht/
  Raum-Bann, kein gegenseitiger Freund/Block, Match weg/Dating
  aus, Session weg → Feld grau + ehrlicher Platzhalter, Senden
  versteckt, kein API-Call. Haupt-Admin (can_send_voice) offen.
- Während Aufnahme/Stopp/Pending/Vorschau ist das Textfeld
  gesperrt; Aufnahme-Leiste bleibt schmal einzeilig
  (Pille/Senden treten zurück, Timer+Verwerfen+grüner Mikro
  passen auch auf 320px, Entwurf bleibt erhalten).

## Repariert
- Sende-Race: Erfolg leerte das Feld komplett – während des
  Sendens Weitergetipptes war weg; jetzt wird nur das
  Gesendete entfernt, Rest bleibt Entwurf. Chatwechsel während
  Senden fasst fremden Entwurf/Fokus nicht an, Fokus nie in
  versteckte Ansicht (Tastatur sprang sonst auf).
- Retry nach Fehler/Timeout nutzt dieselbe `client_msg_id`
  (Backend-Idempotenz) statt neuer ID = keine Doppel-Nachricht;
  Busy-Schutz je Chat statt je Art.
- Einzel-Chat Auto-Live: Text+Voice jetzt parallel, ein Render
  mit beiden Ständen (vorher Voice-Render/Leer-Flash, Text
  hinterher; Voice-Fehler versteckte vorhandenen Text komplett).
  Teilfehler ehrlich im Status, kaputte Text-Antwort ≠ leer,
  Mutual-Bestätigung auch über erfolgreichen Text-Thread.
- Klappbereich: Speicher komplett geleert (storage key=null,
  anderer Tab) → Standard ZU statt offen stehen bleiben;
  Esc schließt auch mit Fokus auf dem Pfeil; Inline-Zustand vor
  erstem Zeichnen nutzt Session-Fallback auch wenn localStorage
  wirft (kein Aufblitzen/Springen, standardmäßig zu bleibt).

## Tests
- `node --check chat/chat.js`: PASS.
- Eigene Tests (Struktur HTML/CSS/JS + extrahierte Text-Logik
  simuliert: Draft-Isolation 100 Chatpaare, Gate Raum/Bann/
  Admin/Session/Aufnahme, Sende-Race Weitertippen+Chatwechsel,
  Retry-Idempotenz, Gate ohne API-Call, nur-ein-+, Match
  Video/Anruf ohne Fake, grüner Mikro/Muster/Datum):
  243 PASS, 0 FAIL.
- Kein Handy-/Browser-Test (Subagent ohne Live-Browser):
  Klappbereich, Tastatur/Fokus, Aufnahme-Leiste auf Hats'
  Handy noch prüfen. Nicht veröffentlicht.
