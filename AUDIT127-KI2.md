# Snapshot127 KI2 Aufgaben 8111-8120 Live

Nur bearbeitet: `live/live.js`, `live/live.css` (nur Prüf-Kommentar), `live/index.html` (nur Prüf-Kommentar), `live/games.js` (nur Prüf-Kommentar), diese Datei. Nicht veröffentlicht, Version unverändert (2027.01.01-122 / `?v=122`).

Geprüft: Live bis 20 (Host+19, `MAX_PEOPLE=20`, `capPeople`/`inLiveVideo`/`canSendMedia`, 20. Gast = Zuschauer ohne Sender/Spiel), 71 Geschenke nur im Live (Katalog eindeutig, Host nie an sich selbst, Idempotenz-Key, ≥100 Doppel-Tipp), Text/Voice wählbar (nie beides, Voice max. 2 Min. mit Vorschau), Auto-Live (Liste alle 5 s, Backoff 10/20/30 s, Pause im Hintergrund/im Live, kein Aktualisieren-Knopf), Spiele in Live nur Host+Gäste in den 20 (genau 8, keine Bots, Einladen/Beitreten/Beginn/Zug gegated), Kamera/Mikro sauber stoppen (Verlassen/pagehide/Hintergrund/Rollenverlust/20.-Gast-Fall, jeder Track einzeln, Stumm bleibt stumm), keine zeitgleichen Animationen (eine Queue: Herz 1,2 s, Glücksrad 2,4 s, Würfel→Figur→Arschtritt→Blitz→Flug→Scherben→Gewinn, CSS-Gates pausiert bis Queue-Schritt). Kein YouTube/Filter/Vorlagen/Videochat-extra im Live.

## Entfernt
- Nichts entfernt (keine Funktion, kein Spiel, kein Geschenk).

## Hinzugefügt
- `stopVoicePreview127`-Hook in `live.js`: Chat-Sprachnachricht pausiert eine laufende Voice-Vorschau (Vorschau bleibt sendbar/verwerfbar).
- Prüf-Kommentare Snapshot127 in `live/index.html`, `live/games.js`, `live/live.css`.

## Repariert
- 8113 Text/Voice: Chat-Voice (Neu-Laden und Fortsetzen) lief zeitgleich zur Voice-Vorschau – beide hörbar. Jetzt pausiert Chat-Voice die Vorschau zuerst (umgekehrt stoppte Vorschau-Play den Chat schon).
- 8116 Kamera/Mikro: Voice-Aufnahme startete über einer laufenden Chat-Sprachnachricht (Echo in der Aufnahme). Aufnahme-Start stoppt jetzt die Wiedergabe.
- 8115 Spiele Junk-Listen: Mau-Hand/legal ungedeckelt → max. 32 (Deck), Domino Hand/Kette/legal → max. 28 (Satz), Memory-Karten → max. 48, Quiz-Optionen → max. 6 (A–F), Spieler-Kopfleiste/Kniffel-Summen → max. 4, eigene Mensch-Figuren-Buttons → max. 4. Kaputter Server-Stand friert das Handy nicht mehr mit Riesen-DOM ein.
- 8115 Würfel: Kniffel-/Beobachtete Würfel akzeptierten 2,5 als Ergebnis → nur noch ganzzahlig 1–6 (wie Mensch-Würfel seit 126).

## Tests
- `node --check live/live.js` OK, `node --check live/games.js` OK.
- Statischer Harness `/tmp/test127.js`: 32/32 PASS (71 eindeutige Geschenke, 20er-Cap, Geschenk-nur-Live/Host-Sperre, Auto 5 s ohne Knopf, 8 Spiele, Host+Gast-Gate, Voice-Hook ×2 + Aufnahme-Stopp, Text-oder-Voice, stopMedia/pagehide/Hintergrund, Anim-Queue Herz/Rad + CSS-Gates, alle neuen Caps, Würfel ganzzahlig, Version `?v=122` unverändert, kein YouTube-Embed/Filter-UI).
- Kein Live-/Geräte-Test (nicht veröffentlicht, keine Browser-/Handy-Prüfung in diesem Lauf) – Kamera/Mikro/WebRTC auf echtem Gerät bleibt Eltern-/Geräteprüfung.
