# AUDIT127-KI4 (Aufgaben 8131-8140)

Nur `src/game-engine.js` geaendert + diese Datei neu.
Nicht veroeffentlicht, kein Deploy/Git.

Vertrag geprueft: genau 8 Spiele (Katalog eingefroren, 9. Spiel
abgelehnt), Server entscheidet Wuerfel/Zuege/Punkte/Sieger
(Override-Felder dice/winner_seat/points/correct in allen 8
Spielen abgelehnt, ohne Mutation), Mensch: jeder Spieler genau
ein eigener Wuerfel bei den Figuren (`dice_by_player`/
`last_rolls`, Sitz-Reihenfolge, auch Sitz 0), Animationen nie
zeitgleich strikt nacheinander (Queue seq steigend,
started_at >= until des Vorgaengers, max. 8; Gegner roll/move
waehrend Animation = 409 animation_pending ohne Mutation,
keine roll/move-Aktionen angeboten, runBots max. 1 Schritt),
Ziel tanzt dauerhaft (`dancing_tokens`, Ankunft pending,
danach permanent, auch nach Normalize/JSON), Scherben/
Arschtritt beim Werfen (buttKick+screenShatter+Spruch),
Blitz bei verpasstem Pflichtwurf (lightning+selfThrow+
screenShatter+buttKick, eigene Figur ins Haus), 10 s/Zug
(Deadline-Fenster exakt 10000 ms, System automatisch per
tick/verspaeteter Aktion/runBots: System-Wurf fuehrt
Pflichtwurf selbst aus, Zieh-Phase-Timeout = Blitz),
Werfen-Pflicht (nur legale Wuerfe auf Nicht-Safe-Gegner),
Safe-Felder 0/5/10/15/20/25/30/35 schlagfrei (kein Capture,
keine Pflicht), versteckte Karten/Quiz-Antworten/Memory-
Symbole nie in Views (Spieler + Zuschauer).

## Reparierte echte Fehler

1. Sitz `__proto__` fehlte im Ziel-Tanz: `goal_tokens_by_seat`/
   `dancing_by_seat`/`goal_counts` waren plain `{}` -
   Zuweisung setzte den Prototyp statt eines Eintrags, der
   Sitz fehlte in State/View und nach JSON-Roundtrip, obwohl
   seine Figuren im Ziel tanzten. Jetzt Sitz-Maps ohne
   Prototyp (`seatMap()`), Zaehler/Maps vollstaendig.
2. Normalize schrumpfte `last_move` (erster Poll zeigte
   weniger als der Zug selbst, Animation-Infos gingen
   verloren): (a) `capture_tokens` verlor weitere echte
   Wurf-Figuren, wenn eine Figur schon geworfen hatte
   (z. B. [0,2] -> [0], auch Safe-Stapel [5,5] mit gleichem
   Opfer); jetzt bleiben alle geprueften Optionen stehen
   (Figur steht noch, Ziel Nicht-Safe/Laufstrecke, kein
   eigener Block ausser der Zug-Figur, Gegner steht dort
   noch oder wurde von dort geworfen, 6+Haus-Pflicht
   beachtet). (b) `penalty.missed_captures` verlor alle
   verpassten Opfer ausser denen der Straf-Figur; jetzt alle
   wie im echten Zug (`ludoMissedCaptures(missedMoves)`).
3. `diceByPlayer` gab im Direktaufruf Junk-Wuerfel weiter
   (Mensch value 99, Kniffel [1,2,3,4,99], roll_tries "x"):
   jetzt je Sitz genau ein echter Wuerfel 1..6 (Kniffel fuenf
   echte), sonst null; Sitz/Name/Bot-Flag ehrlich gelesen,
   max. 4 Sitze. `normalizeLastRolls` kappt roll_tries 0..2
   und round 1..10 Mio.

## Tests (lokal, Node, /tmp/test127ki4.mjs)

- `node --check src/game-engine.js` OK.
- Mensch-Simulation: 170 Partien (2-4 Spieler, Mensch/Bot/
  Bot-Bot, Zufallszuege, Animationen als abgelaufen
  simuliert, JSON-Roundtrip alle 37 Schritte), 93.366
  Schritte, alle beendet, 2.368 Captures, 1.203 Blitz-
  Strafen, 1.308 Ziel-Ankuenfte, 8.009 Safe-Landungen,
  Sieger alle 4 Figuren tanzend. Je Schritt Invarianten:
  genau ein Wuerfel je Sitz in Sitz-Reihenfolge (null oder
  1..6), Figuren -1..43, eigener Stapel nur Haus/Safe,
  Queue nie ueberlappend/seq eindeutig/max. 8, Ziel-Tanz
  Zaehler/Maps je Sitz = echte Ziel-Figuren, tanzend+pending
  = Ziel gesamt, Deadline exakt 10 s + richtiger Sitz,
  Capture/Blitz-Effekte + Straf-Figur im Haus, Capture nie
  auf Safe. Waehrend Animation Gegner-Proben
  (animation_pending ohne Mutation, keine Aktionen).
- Andere 7 Spiele: je 32 Partien (Bot/Bot, Quiz Mensch),
  224 Partien alle beendet, View-Leak-Checks (Zuschauer + jeder Spieler:
  keine Secret-Keys, Quiz correct null in Fragephase,
  Memory verdeckte Symbole null, Mau fremde Hand nie in
  eigener Hand).
- Regelproben: genau 8 + eingefroren, Override-Ablehnung
  alle 8 ohne Mutation, Safe alle 8 Felder kein
  Capture/Pflicht, Arschtritt +3 Punkte + Effekte + Spruch,
  Pflichtwurf verpasst = Blitz eigene Figur, Timeout
  Zieh-Phase nur Pflichtwurf = penalty-only + Zugwechsel,
  Timeout Wurf-Phase = System-Wurf ohne Selbst-Blitz,
  Ziel-Tanz dauerhaft ueber Normalize, Proto-Sitz Tanz/
  Wuerfel/JSON, Junk-Wuerfel, Doppel-Wurf-Option und
  Blitz-Doppelopfer bleiben nach Normalize stehen.
- Fuzz: 2.232 Normalize-Faelle (jeder Blatt-Pfad eines
  laufenden Mensch-Zustands x 9 Junk-Werte): kein Throw,
  JSON-sicher, idempotent (n2=n3 ausser Zeitfenster),
  Queue nie ueberlappend, keine Proto-Pollution.
- Vor dem Patch fand dieselbe Suite 15 Fehler (8x
  last_move-Schrumpfen, 4x Proto-Tanz, 3x Junk-Wuerfel);
  nach den Fixes: 6.617.483 Assertions, 0 Fehler
  (Mensch-only-Lauf zusaetzlich 170 Partien/96.224
  Schritte, 0 Fehler).

Offen: nur Engine lokal getestet, keine Live-/Handy-
Integration (Koordinator). Keine Veroeffentlichung durch KI4.
