// Snapshot 155 (KI17, Aufgaben 13061-13070): Mensch
// Animationen strikt sequentiell (Wuerfel->Hopfen->
// Arschtritt->Flug->Scherben->Jubel/Konfetti->Spruch,
// Blitz->Flug->Spruch), Ziel-Tanz dauerhaft als einzige
// Ausnahme, 10s erst nach Queue-Ende. Fixes: Plan-Opfer
// 16, Treter=last_move, Reduced-Stand je Queue-Schritt
// eingefroren, Lokal-Blitz 2D exakt + kein Server-Doppel,
// Ansichtwechsel raeumt Queue/FX, kein Geist-Buzz bei
// Abbruch. Version/Dateinamen unveraendert, REPORT.md.
// Snapshot 149 (KI5 10341-10350): genau 8 Spiele kein
// neues, mensch3d155.js statt 148 (148/alt 410), Version
// 2027.01.02-145 Refs ?v=151, Modul/rollCenterDie149
// bevorzugt, EIN Zauber-Wuerfel Mitte aktive Farbe gerade
// ueber Brett, Figuren gleiches Feld, Arschtritt/Scherben/
// Blitz/Ziel-Tanz sequentiell, 10s System, Touch >=56px,
// Raum Tab/App/Back beendet genau 1. 149-Fixes: Shell-Typ
// Nicht-String crashte Tab-Leave; Fallback-Treffer wie
// Modul (Kontakt px + Umkehrpunkt-Klemme statt fester 9%/
// f>1 raus), Transform-Regex Leerzeichen/translate3d,
// token-10 nicht Spieler 1. AUDIT149-KI5.
// Snapshot 148 (KI6 10251-10260): genau 8 Spiele kein
// neues, mensch3d155.js statt 147 (147/alt 410), Version
// 2027.01.02-145 Refs ?v=151, Modul/rollCenterDie148
// bevorzugt, EIN Zauber-Wuerfel Mitte aktive Farbe gerade
// ueber Brett, Figuren gleiches Feld, Arschtritt/Scherben/
// Blitz/Ziel-Tanz sequentiell, 10s System, Touch >=56px,
// Raum Tab/App/Back beendet genau 1 Ersteller Mitglied.
// 148-Fixes: Brett hatte VIER Wrap-Divs (3 leere Geister-
// Overlays, Sync fand erst den dritten) - jetzt genau
// EIN Wrap; Mitte-/Rolling-/Knock-/Spark-Klassen 148/
// 147/146 fehlten in Selektoren/Cleanup (Geist-Klassen
// im neuen Raum); Shell-open/leave-Ziel case-insensitiv
// (open-Games beendete den Raum); Fallback-Plan Opfer-
// Deckel 16 statt 15 wie Modul (Sperre zu lang).
// Snapshot 147 (KI5 10141-10150): genau 8 Spiele kein
// neues, mensch3d147.js statt 146 (146/alt 410), Version
// 2027.01.02-143 Refs ?v=143, Modul/rollCenterDie147
// bevorzugt, EIN Zauber-Wuerfel Mitte aktive Farbe gerade
// ueber Brett, Figuren gleiches Feld, Arschtritt/Scherben/
// Blitz/Ziel-Tanz sequentiell, 10s System, Touch >=56px,
// Raum Tab/App/Back beendet genau 1 Ersteller Mitglied.
// Snapshot 146 (KI6 10051-10060): genau 8 Spiele,
// Melden/Blockieren im Spiele-Raum (echte Menschen,
// nie Bot/selbst, 2-Schritt, Server-ok zaehlt), Shell-
// Leave auch open-/leave- mit _/Ziffern (Spiele selbst
// nie), Avatar decoding async. Version/mensch3d145
// unveraendert (Integrator ->146). Basis 145:
// Snapshot 145 (KI6 9951-9960): genau 8 Spiele, EIN
// Zauber-Wuerfel Mitte (145-Klassen/data-center-die145,
// Modul FlivantoMensch3D145, rollCenterDie145/knock145/
// cancel145), gerade ueber Brett+zurueck, Figuren um+
// gleiches Feld auf, sequentiell, 10s, Haus-Wuerfel weg,
// Raum Tab/App/Back beendet genau 1, mensch3d145.js
// statt 144, Version -141, Refs ?v=143. Basis 144:
// Snapshot 144 (KI5, 9841-9850): genau 8 Spiele,
// EIN Zauber-Wuerfel Mitte (144-Klassen/data-center-
// die144, Modul FlivantoMensch3D144, rollCenterDie144/
// knock144/cancel144), gerade ueber Brett+zurueck,
// Figuren um+gleiches Feld auf, sequentiell, 10s,
// Haus-Wuerfel weg, Raum Tab/App/Back beendet,
// mensch3d144.js statt 143. AUDIT144-KI5. Basis:
// Snapshot 143 (KI5, Aufgaben 9741-9750): genau 8
// Spiele, Kanon prototyp-sicher (constructor/toString
// sind kein Spiel/Alias), Hash-Aliase tictactoe/maumau/
// yahtzee oeffnen dasselbe der 8 Spiele. Zauber-Mensch
// nur EIN Mitte-Wuerfel (143/142/141-Klassen +
// data-center-die143, Wrap mensch3d143, Modul
// FlivantoMensch3D143 bevorzugt, rollCenterDie143/
// knock143/cancel143), rollt gerade ueber Brett,
// Figuren Hin+Rueck um + gleiches Feld auf, strikt
// sequentiell 980ms, Fallback mit 143/142-Paritaet.
// Raum Tab/App/Back beendet auch bei generischem
// Shell open-<anderer Bereich>/leave ohne target;
// open-games/spiele beendet nie. mensch3d143.js
// statt 142. AUDIT143-KI5. Basis:
// Snapshot 142 (KI5, Aufgaben 9641-9650): genau 8
// Spiele (Backend-Aliase tictactoe/maumau etc. auf die
// 8 kanonisiert statt Raum unsichtbar, Katalog-Maps
// exakt je Spiel), Spieleliste Maximum Design +
// Kniffel-5-Wuerfel IN der Karte, Raum genau 1
// Ersteller-Mitglied (Multi-Key-Dedupe User+Sitz+Host,
// Ersteller als Zuschauer zaehlt nicht als Spieler,
// nach Heil-Join erneut geprueft), kein Doppelraum
// (Ersteller-Feldvarianten, Re-Join gleicher Raum/
// gleiche Rolle ohne zweiten POST), Tab/App/Back
// beendet Raum (leave-games immer, Vorwaerts oeffnet
// beendeten Raum nie wieder), Text+Voice gleichzeitig
// sichtbar/nutzbar (kein Entweder-Oder, Moduswechsel
// verwirft keine Aufnahme). mensch3d142.js unberuehrt.
// AUDIT142-KI5. Basis:
// Snapshot 141 (KI5, Aufgaben 9541-9550): genau 8
// Spiele, Zauber-Mensch nur EIN Mitte-Wuerfel
// (141/140/139-Klassen + data-center-die141, Wrap
// mensch3d141, Modul FlivantoMensch3D141 bevorzugt,
// rollCenterDie141/knock141), rollt gerade ueber
// Brett, Figuren Hin+Rueck um + gleiches Feld auf,
// strikt sequentiell 980ms. Fallback (ohne Modul)
// jetzt mit 140-Paritaet: Token-px/% per Einheit,
// preplaced-Transform ohne $-Anker, leerer
// data-token kein Figur-0, boardPx=min(Breite,
// Hoehe), Doppel-Mitte-Wuerfel versteckt + Center
// wieder sichtbar (Morph-Dupe, sonst NULL statt
// EIN). Raum Tab/App beendet unveraendert, Shell-
// Ziel normalisiert (games-room/spiele_raum = Spiele,
// beendet nie). mensch3d142.js statt 140.
// AUDIT141-KI5. Basis:
// Snapshot 140 (KI3, Aufgaben 9421-9430): Maximum
// Design Spieleliste genau 8 inkl. Kniffel (CSS 140:
// Akzent je Spiel wieder sichtbar - 139/KI2-Schicht
// ueberschrieb ihn generisch, kein Fixed-Background/
// Gross-Panel-Blur = Handy-Scroll schnell), Raum
// Tab/App beendet UI: Exit-Meldung nennt Grund
// (Tab gewechselt/App im Hintergrund/Zurueck),
// BFCache-Rueckkehr erklaert beendeten Raum statt
// alter Meldung. Keine Funktion/API geaendert,
// mensch-Datei nicht angefasst. AUDIT140-KI3. Basis:
// Snapshot 139 (KI4, Aufgaben 9331-9340): Maximum
// Design Glas/Neon/3D-Hologramm Spieleliste (CSS
// 139, genau 8 inkl. Kniffel, Handy uebersichtlich/
// schnell, keine Funktion geaendert), Raum genau 1:
// Dedupe-Schluessel voll+getrimmt (64er-Kuerzung/
// Leerzeichen ergaben Doppel-/Geist-Raeume), Code-
// Dedupe, Shell-Tab-Ziel generisch, Create-Key bei
// definitivem 4xx frei (Retry kein toter Key).
// Tab/App/Back beendet weiter (129-138). mensch-
// Datei nicht angefasst. AUDIT139-KI4. Basis:
// Snapshot 138 (KI6, Aufgaben 9251-9260): genau 8
// Spiele (Icons fest, Live-Katalog kann Katalog nicht
// mehr toeten), EIN Zauber-Wuerfel Mitte immer sichtbar
// (auch ohne players, aktive Farbe nur playing+bekannt,
// sonst neutral), rollt gerade ueber Brett (138/137,
// Modul-Fail -> lokaler Fallback statt gar kein Roll),
// Figuren Hin+Rueck um/gleiches Feld auf, sequentiell
// 980ms, Raum Tab/App/Back beendet auch finished/
// Nichtmitglied-Ansicht, Liste genau 1 je Ersteller
// (erst gueltig, dann dedupe, alle Host-IDs), Host ohne
// Mitgliedschafts-Zeile zaehlt wie Mitglied (Pending-
// Leave toetet eigenen Raum nicht). mensch3d138.js,
// Refs eigener Dateien ?v=135. AUDIT138-KI6. Basis:
// Snapshot 137 (KI5, Aufgaben 9141-9150): EIN Zauber-
// Wuerfel Brettmitte, aktive Farbe nur wenn wirklich
// dran (sonst neutral, keine Farb-Luege, Wuerfel bleibt
// sichtbar), rollt gerade ueber Brett statt kreisen/
// tumble (rollCenterDie137 bevorzugt, 135/134/133-
// Fallback, lokaler Fallback identische Linie),
// Figuren Hin+Rueck um + gleiches Feld auf, strikt
// sequentiell 980ms. Fallback-Roll jetzt abbrechbar
// (Timer/WAAPI/Funken/Knock-Registry, Raumwechsel
// raeumt alles inkl. Scene-Klasse + rollingUntil).
// mensch3d137.js erstellt Integrator (Aliase 137 +
// P1-Cancel dort). Refs ?v=135. AUDIT137-KI5.
// Snapshot 137 (KI1, Aufgaben 8901-8910, Version
// 2027.01.02-133): EIN Zauber-Wuerfel Brettmitte
// aktive Farbe, rollt echt gerade ueber Spielfeld
// statt kreisen, Augen wechseln, Landung klar,
// Figuren um/gleiches Feld auf, sequentiell,
// Hauswuerfel weg (rollCenterDie135). Unnoetige
// Texte im Spielebereich entfernt/gekuerzt (Kopf/
// Schritte, Ansicht-Hinweise, doppelte Status-
// Saetze), Regeln/Status bleiben. Refs ?v=135.
// AUDIT135-KI1. Basis 134:
// Snapshot 134 (KI1, Aufgaben 8801-8810, Version
// 2027.01.02-133): Zauber-Mensch Wuerfel rollt RICHTIG:
// EIN Wuerfel Brettmitte, aktive Farbe leuchtet, EINE
// gerade Linie Mitte->Brettseite->dieselbe Linie zurueck
// Mitte (kein Kreisen/Orbit/Zigzag/Huepfen), Drehachse
// senkrecht zur Fahrt, Winkel=Weg/20px, Augen ueber
// echte Nachbarflaechen, Landung Ergebnis klar+Settle,
// 720+260=980ms Queue-Schritt. Figuren im Weg fallen
// Hin+Rueck je 240ms, stehen exakt gleiches Feld auf,
// Ende <=960ms strikt vor Hopfen/Arschtritt/Scherben/
// Blitz. 2D delegiert an mensch3d134.rollCenterDie134
// (gleicher Plan wie 3D), lokaler Fallback identisch
// gerade. Haus-Wuerfel bleiben weg. Refs ?v=130.
// AUDIT134-KI1.
// Snapshot 134 (KI6, Aufgaben 8851-8860), Version
// 2027.01.02-133: Pending-Leave-Retry feuert nicht mehr,
// waehrend man schon in einem NEUEN Raum ist (Server
// verlaesst sonst alle eigenen Raeume inkl. neuem);
// Reopen-Marke wird nur fuer genau den verlassenen Raum
// geloescht. AUDIT134-KI6.
// Snapshot 133 (KI4, Aufgaben 8731-8740): genau 8
// Spiele, Kniffel in Karte, Raum genau 1/Ersteller
// Mitglied, Tab/App verlassen beendet Raum (Beacon
// pagehide/beforeunload + Keepalive-Leave, Body
// {reason:tab_switch|app_background|back|manual}
// statt reason129=Backend-400!), Liste ohne Doppel/
// alte Raeume, mensch3d133.js bevorzugt, ?v=130.
// AUDIT133-KI4.
// Snapshot 132 (KI5, Aufgaben 8641-8650): Spiele-
// Raeume genau 1/Ersteller Mitglied+Host, Tab/App-
// verlassen beendet (auch waehrend Erstellen/Join),
// Liste dedup je Ersteller + auto-live. AUDIT132-KI5.
// Snapshot 130 (KI5, Aufgaben 8441-8450): Zauber-Mensch
// EIN Mitte-Wuerfel aktive Farbe, Roll-Trefferzeit exakt
// (Bogenlaenge+Ease-Umkehr), Umwerfen/Aufstehen gleiches
// Feld, Funken/Arschtritt-Scherben/Blitz/10s/Ziel-Tanz,
// strikt sequentiell, mensch3d132.js. AUDIT130-KI5.
// Nachpruefung 23:24 (Hats: Mitte-Wuerfel, andere weg):
// Fallback-Wuerfel-Knopf + Roll-Aktionsknopf raus, Mitte
// immer antippbar wenn canRoll, Vorschau 1 Mitte-Wuerfel,
// Haus-Wuerfel-CSS per Kill-Switch tot (games.css).
// Snapshot 129 (KI4, Aufgaben 8331-8340): genau 8
// Spiele kein neues, Spieleliste schoener (Kniffel
// in Karte, s. games.css 129), Mensch Raum genau 1
// + Ersteller Mitglied (client_room_id bleibt bis
// Erfolg stabil, ID-Typen normalisiert), EIN Wuerfel
// Brettmitte passend 40px, Farbe Spieler am Zug
// leuchtet, nur aktiver antippen, Tap wuerfelt
// (pointerup-Fix), Augen klar opak, Logo/Figuren
// frei, 2D/3D; Raum verlassen bei Tabwechsel/
// Hintergrund/Schliessen/Back (Host=beendet, Gast=
// Platz frei/Bot), Liste auto-live ohne alte Raeume,
// lustig+fluessig, Animationen NIE zeitgleich, Ziel
// tanzt, Scherben/Arschtritt/Blitz, 10s/Werfen-
// Pflicht, mensch3d129.js bevorzugt (128/...-Aliase
// bleiben), Wrap/CSS webgl129-on. AUDIT129-KI4.
// Snapshot 127 (KI3, Aufgaben 8121-8130): Spieleliste
// schoener, genau 8 Spiele kein neues, mensch3d128.js
// unveraendert (Umbenennen macht der Integrator).
// Repariert: Live-Katalog liefert Kniffel-Icon als
// 5 Wuerfel - in der 42px-Kartenkachel abgeschnitten/
// Ueberlauf; jetzt 2 Wuerfel in der Kachel (Vorschau
// zeigt weiter 5), Live-Icons auf 1 Zeichen begrenzt.
// Akzentfarbe fest je Spiel (data-type) statt
// nth-child (wechselte beim Filtern), Kartentitel
// wird auf schmalem Handy nicht mehr abgeschnitten
// (s. games.css 127), Suche/Filter standard zu +
// Esc schliesst auch aus leerem Suchfeld, Storage-
// Loeschung in anderem Tab klappt ehrlich zu.
// Snapshot 126 (KI4, Aufgaben 8031-8040, Ziel-Version
// 2027.01.01-123, Refs ?v=128): genau 8 Spiele kein
// neues, Mensch lustig+fluessig, jeder genau EIN
// Wuerfel bei seinen Figuren/Haus, Felder gross
// beruehrbar, Animationen NIE zeitgleich strikt
// nacheinander (Wuerfel->Hopfen->Arschtritt->Flug->
// Bildschirm zerbricht/Scherben fallen->Jubel->Spruch;
// Blitz->Flug->Spruch), Ziel-Tanz dauerhaft, 10s.
// 126: mensch3d128.js bevorzugt (125/...-Aliase
// bleiben), Wrap/CSS webgl126-on. Repariert: Sitz-0-
// Wurf in Reduced Motion wurde nicht dedupliziert
// (Truthiness statt !=null, Plan-ms war 0).
// Snapshot 125 (KI4, Aufgaben 7931-7940, Ziel-Version
// 2027.01.01-121, Refs ?v=121): genau 8 Spiele kein
// neues, Mensch lustig+fluessig, jeder genau EIN
// Wuerfel am Haus/Figuren, Felder gross beruehrbar,
// Animationen NIE zeitgleich strikt nacheinander,
// Ziel-Tanz dauerhaft, 10s/Werfen-Pflicht/Blitz.
// 125: mensch3d125.js bevorzugt (124/...-Aliase
// bleiben), Wrap/CSS webgl125-on; Spieleliste kompakt
// auf Handy (2 Spalten, kleine Karten, Vorspann klein,
// alle 8 ohne Riesen-Scrollen sichtbar, Knoepfe >=44px).
// Snapshot 124 (KI3, Aufgaben 7821-7830, Ziel-Version
// 2027.01.01-120, Refs ?v=120): genau 8 Spiele kein
// neues (Mensch, Vier gewinnt, Tic-Tac-Toe, Kniffel,
// Mau-Mau, Domino, Memory, Quiz), Mensch lustig+
// fluessig, jeder genau EIN Wuerfel am Haus/Figuren,
// Animationen NIE zeitgleich, Ziel-Tanz dauerhaft,
// 10s/Werfen-Pflicht/Blitz, Safe-Punkte, Auto-Live
// quasi live. 124: mensch3d124.js bevorzugt (123/...
// Aliase bleiben), Wrap/CSS webgl124-on. Kern-Loeschung
// (Hats bestaetigt): Feed-/Create-/Videochat-Links in
// games/ komplett raus (Home-Knoepfe + goHome/Feed-Ziel
// entfernt, Zurueck am Anfang geht zu Live, Shell-Menue
// ist das einzige Menue), keine Alt-Spiele im Katalog
// (genau 8), tote Alt-CSS (Spieler-Wuerfel-Karten/
// Wuerfel-Historie, webgl107, game-card/back-btn/
// room-btn) entfernt. Repariert: Lang-Sitz-IDs (>64)
// mit gleichem Praefix verschmolzen zu einem Spieler
// (nur 1 Wuerfel, Tokens/Scores/Sheets verloren) -
// jetzt Hash-Schluessel seatKey124 ueberall gleich
// (Spieler, Tokens, Scores, Sitz-Maps, mySeat, Winner,
// Takeover sendet weiter die echte Sitz-ID); Fallback-
// Queue (ohne WebGL) war alte Kopie: onDone-Jobs liefen
// zeitgleich zur Endpose, Deckel 32 schluckte Scherben/
// Spruch, Backlog ohne Endposen (jetzt wie mensch3d124:
// Deckel 64, defer, ehrliche Restzeit, Uhr-Sprung-
// Deckel, Overflow-Abbruch); ungedeckelte Scans froren
// das Handy ein (Kniffel preview/last_rolls/Sheet,
// Quiz answered/answered_seats, Spieler-/Aktions-
// Listen aller 8 Spiele jetzt gedeckelt).
// Snapshot 123 (KI3, Aufgaben 7721-7730, Ziel-Version
// 2027.01.01-119, Refs ?v=119): genau 8 Spiele kein
// neues, Mensch lustig+fluessig, jeder genau EIN
// Wuerfel am Haus/Figuren, Animationen NIE zeitgleich,
// Ziel-Tanz dauerhaft, 10s/Werfen-Pflicht/Blitz, Safe.
// 123: mensch3d123.js bevorzugt (122/...-Aliase bleiben),
// Wrap/CSS webgl123-on. Repariert: Proto-Sitze
// (__proto__/constructor/toString/...) crashten Kniffel-
// Render (lastDice-Map mit Prototyp: geerbte Funktion
// ohne .join), Memory/Quiz zeigten [object Object]
// (scores['__proto__']-Zuweisung verpuffte), Quiz-
// answered erbte toString-Funktion = falsch beantwortet;
// Junk-Objekte {toString:0} warfen in Number()/String()
// (intOrNull/quizInt/stateKey/safeWinner98 u.a., 715
// Render-Crashs im Fuzz). Jetzt Sitz-Maps ohne Prototyp,
// Own-Lookups, Typ-Guards + cleanState100-Skalare.
// Snapshot 122 (KI3, Aufgaben 7621-7630, Ziel-Version
// 2027.01.01-118, Refs ?v=118): genau 8 Spiele kein
// neues, Mensch lustig+fluessig, jeder genau EIN
// Wuerfel am Haus/Figuren, Animationen NIE zeitgleich,
// Ziel-Tanz dauerhaft, 10s/Werfen-Pflicht/Blitz, Safe.
// 122: mensch3d122.js bevorzugt (121/...-Aliase bleiben),
// Wrap/CSS webgl122-on. Repariert: Vier-gewinnt- und
// TTT-Render crashte bei last_move ohne Reihe (row=null
// bestand den Bereichs-Check, der "nur Spalte bekannt"-
// Fallback war tot) bzw. Bruch-Koordinaten in
// last_move/winning_line (board[0.5] undefined); Ludo-
// tokens/scores falschen Typs (String/Array) liefen
// ungesaeubert durch cleanState100 und crashten den
// Render (.forEach auf String). Jetzt Integer-Checks
// + Typ-Saeuberung, Brett-Helfer junk-sicher.
// Snapshot 121 (KI3, Aufgaben 7521-7530, Ziel-Version
// 2027.01.01-117, Refs ?v=117): Mensch lustig+fluessig
// (60fps-Ziel, ehrlich nicht gemessen), genau 8 Spiele
// kein neues, jeder genau EIN Wuerfel direkt am Haus/
// Figuren (nur aktiver tippbar), Felder/Figuren/Ziele
// >=56px, Animationen NIE zeitgleich strikt nacheinander
// (Wuerfel->Hopfen->Arschtritt->Flug->ganzer Bildschirm
// zerbricht/Scherben fallen->Jubel->Spruch; Blitz->Flug->
// Spruch), Ziel-Figuren tanzen dauerhaft, 10s/Zug System
// automatisch, Werfen Pflicht sonst Blitz eigene Figur
// ins Haus, sichere Punkte. 121 repariert: index lud
// mensch3d120.js (Datei heisst mensch3d121.js = 404,
// kein WebGL); Sitz 0 ging verloren (my_seat 0 -> null,
// Zahl-vs-String-Vergleiche in Kniffel/seatPerson/
// Rangliste, Bot-/Label-Checks mit turn_seat 0);
// Geister-Animation nach Raum-Eintritt/2D->3D (Modul);
// Plan-Opfer-Deckel 12 < Queue-Fluege bis 15.
// Snapshot 120 (KI4, Aufgaben 7431-7440, Ziel-Version
// 2027.01.01-116, Refs ?v=116): Mensch lustig+fluessig
// (60fps-Ziel, ehrlich nicht gemessen), genau 8 Spiele
// kein neues, jeder genau EIN Wuerfel direkt am Haus/
// Figuren (nur aktiver tippbar), Felder/Figuren/Ziele
// >=56px, Animationen NIE zeitgleich strikt nacheinander
// (Wuerfel->Hopfen->Arschtritt->Flug->ganzer Bildschirm
// zerbricht/Scherben fallen->Jubel->Spruch; Blitz->Flug->
// Spruch), Ziel-Figuren tanzen dauerhaft, 10s/Zug System
// automatisch, Werfen Pflicht sonst Blitz eigene Figur
// ins Haus, sichere Punkte. 120 repariert: mensch3d120.js
// (119/118/...-Aliase bleiben); Sitz 0 wuerfelte unsicht-
// bar (justRolledSeat falsy: kein Wuerfel-Schritt/Plan/
// Spruch); Geister-Zielfeld fuer Haus-Figur ohne 6 bzw.
// ohne Wuerfel auf dem DOM-Brett; Server-Blitz ohne from
// flog vom Startfeld 0 statt vom echten Feld (jetzt
// prevTokens, sonst kein Geister-Blitz); Symbol/BigInt/
// werfende Objekte warfen in Plan/Tanz/Queue/Spruch/Hex/
// Kamera, kaputte Queue-Uhr meldete NaN-Restzeit.
// Snapshot 119 (KI3, Aufgaben 7321-7330, Ziel-Version
// 2027.01.01-115, Refs ?v=115): Mensch lustig+fluessig
// (60fps-Auslegung), genau 8 Spiele kein neues, jeder
// genau EIN Wuerfel direkt am Haus/Figuren (nur aktiver
// tippbar), Felder/Figuren/Ziele >=56px, Animationen NIE
// zeitgleich strikt nacheinander (Wuerfel->Hopfen->
// Arschtritt->Flug->ganzer Bildschirm zerbricht/Scherben
// fallen->Jubel->Spruch; Blitz->Flug->Spruch), Ziel-
// Figuren tanzen dauerhaft, 10s-Countdown erst nach
// Queue-Ende, Werfen Pflicht sonst Blitz eigene Figur.
// 119 repariert: mensch3d119.js (118/117/116/115/114/
// 113-Aliase bleiben); Sitz 0 galt als kein Zug (kein
// Countdown/Auto/Blitz, Wuerfel-Historie verloren);
// leere Deadline-Strings (""=0ms) loesten sofort Auto/
// Blitz aus; Auto/Blitz ohne Sitz wurde dem Spieler am
// Zug angelastet (falsche Figur flog) und identischer
// Auto-Zug ohne move_count wurde fuer immer geschluckt;
// Rauskommen ohne 6 baute Geister-Ziel/Auto-Zug;
// lokaler Blitz-Autozug fiel bei roomBusy ersatzlos aus
// (Zug hing); Naechstes-Ziel-Tipp-Listener blieb ohne
// pointerup auf dem Brett stehen (Geister-Klick spaeter).
// Snapshot 118 (KI3, Aufgaben 7221-7230, Ziel-Version
// 2027.01.01-114, Refs ?v=114): Mensch lustig+fluessig
// (60fps-Auslegung), genau 8 Spiele kein neues, jeder
// genau EIN Wuerfel direkt am Haus/Figuren (nur aktiver
// tippbar), Felder/Figuren/Ziele >=56px, Animationen NIE
// zeitgleich strikt nacheinander (Wuerfel->Hopfen->
// Arschtritt->Flug->ganzer Bildschirm zerbricht/Scherben
// fallen->Jubel->Spruch; Blitz->Flug->Spruch), Ziel-
// Figuren tanzen dauerhaft, 10s-Countdown erst nach
// Queue-Ende. 118 repariert: mensch3d118.js (117/116/
// 115/114/113-Aliase bleiben); Sitz-Vergleiche streng
// (Zahl vs String = mein Wuerfel/Figuren tot, doppelter
// Roll-Knopf); Wurf-/Animations-Signatur enthielt die
// Server-Meldung (Meldung wechselt, gleicher Stand =
// Wuerfel+Animation doppelt; jetzt move_count); Auto-
// Blitz-Token als String ergab "Figur 21", Blitz ohne
// Spieler warf auf falsches Haus; Zielfelder fuer
// fehlende Figuren/Ueberschuss (Geister-Ziel); DOM-
// Queue-Endposen per setTimeout liefen einen Tick in
// den naechsten Schritt (jetzt onDone vor Pump);
// Scherben-Canvas ohne harte Deadline blieb bei Frame-
// Drop in den Jubel stehen; lokaler Blitz-Autozug
// sendete bei Reduced Motion mitten im Spruch-Schritt;
// Drag-Klick-Sperre blieb ohne Click fuer immer stehen
// (naechster Tipp geschluckt); Engine-Wurf-Felder
// ungedeckelt gescannt; prevTokens-Geister geloeschter
// Spieler; Naechstes-Ziel-Tipp hoerte auf fremden
// zweiten Finger. Refs ?v=114 in games/index.html.
// Snapshot 117 (KI3, Aufgaben 7121-7130): Mensch lustig+
// fluessig, genau 8 Spiele kein neues, jeder genau EIN
// Wuerfel direkt am Haus/Figuren (nur aktiver tippbar),
// Felder/Figuren/Ziele >=56px, Animationen NIE zeitgleich
// strikt nacheinander (Wuerfel->Hopfen->Arschtritt->
// Flug->ganzer Bildschirm zerbricht/Scherben fallen->
// Jubel->Spruch; Blitz->Flug->Spruch), Ziel-Figuren
// tanzen dauerhaft, 10s-Countdown erst nach Queue-Ende.
// 117 repariert: mensch3d117.js (116/115/114/113-Aliase
// bleiben); Sanitizer scannte Riesen-Arrays/Objekte
// komplett (Handy-Freeze, jetzt Scan-Deckel); Countdown-
// Arm mit NaN-endsAt/Limit tickte nie bzw. zeigte NaN
// (jetzt saniert, max 10s); Scherben/Blitz/Sprechblase
// mit NaN-/Riesen-Viewport unsichtbar bzw. Riesen-Canvas
// (geklemmt); Wuerfel-Farbindex NaN = style undefined,
// alter Roll-Timer loeschte neuen Roll; Spruch-Fallback
// pickFun('constructor') gab Funktion als Text; canMove
// mit Figur 99/-1 baute Geister-Zielfelder (nur 0-3,
// dedupliziert); DOM-Ersatz-Queue Overflow gedeckelt
// wie WebGL-Queue; AnimOnce-Signatur gehasht statt roh.
// Snapshot 116 (KI3, Aufgaben 7021-7030, Ziel-Version
// 2027.01.01-112, Refs ?v=113): Mensch lustig+fluessig,
// genau 8 Spiele kein neues, jeder genau EIN Wuerfel
// direkt am Haus/Figuren (nur aktiver tippbar), Felder/
// Figuren/Ziele >=56px, Animationen NIE zeitgleich
// strikt nacheinander (Wuerfel->Hopfen->Arschtritt->
// Flug->ganzer Bildschirm zerbricht/Scherben fallen->
// Jubel->Spruch; Blitz->Flug->Spruch), Ziel-Figuren
// tanzen dauerhaft, 10s-Countdown erst nach Queue-Ende.
// 116 repariert: mensch3d116.js (115/114/113-Aliase
// bleiben); DOM-Ersatz-Queue meldete waehrend Endposen
// busy=false (Countdown zeitgleich moeglich); Sieger-
// Reset bei Revanche; Rauskommen mit Ziel >0 hopft
// jetzt bis ans Ziel statt Teleport (Plan/WebGL/DOM
// gleiche Dauer, Ersatz-Plan gedeckelt wie die Queue).
// Snapshot 115 (KI3, Aufgaben 6921-6930, Ziel-Version
// 2027.01.01-111, Refs ?v=111): Mensch lustig+fluessig,
// genau 8 Spiele kein neues, jeder genau EIN Wuerfel
// direkt am Haus/Figuren (nur aktiver tippbar), Felder/
// Figuren/Ziele >=56px, Animationen NIE zeitgleich
// strikt nacheinander (Wuerfel->Hopfen->Arschtritt->
// Flug->ganzer Bildschirm zerbricht/Scherben fallen->
// Jubel->Spruch; Blitz->Flug->Spruch), Ziel-Figuren
// tanzen dauerhaft, 10s-Countdown erst nach Queue-Ende.
// 115 repariert: mensch3d115.js (114/113-Aliase bleiben);
// Countdown-Hold dynamisch (Queue-Stand statt nur
// Zeitstempel: verspaeteter Timer/Server-Deadline liess
// ihn mitten in der Animation ticken bzw. nach dem Hold
// springen - jetzt volle 10s erst nach Queue-Ende);
// DOM-Ersatz-Queue reentrancy-sicher wie WebGL-Queue;
// Hopfen max. 6 Schritte wie Plan; Arschtritt ohne
// zweite Grab-Animation (0,95s lief in den Opfer-Flug);
// Konfetti faellt innerhalb seines Queue-Schritts
// (CSS 3,1s > Schritt 1,8s) statt in den Spruch hinein.
// Snapshot 114 (KI3, Aufgaben 6821-6830): Mensch lustig+
// fluessig 60fps, genau 8 Spiele kein neues, jeder genau
// EIN Wuerfel direkt am Haus/Figuren (nur aktiver tippbar),
// Felder/Figuren/Ziele >=56px, Animationen NIE zeitgleich
// strikt nacheinander (Wuerfel->Hopfen->Arschtritt->Flug->
// ganzer Bildschirm zerbricht/Scherben fallen->Jubel->
// Spruch; Blitz->Flug->Spruch), Ziel-Figuren tanzen
// dauerhaft, 10s-Countdown erst nach Queue-Ende. 114
// Auto-Refresh quasi live (Raum-Poll 1,0s im Spiel), ohne
// Animation zu stoeren: kommt ein neuer Stand waehrend
// laufender Queue an, bleibt das Brett-DOM unveraendert,
// der Stand wird erst nach Queue-Ende gerendert und seine
// Animation dann hinten eingereiht (kein Teleport, kein
// Doppel, Countdown startet erst danach). mensch3d114.js
// lokale WebGL-Engine im UE5-Look, kein CDN. Refs ?v=110.
// Snapshot 113 (KI3, Aufgaben 6721-6730): Mensch lustig+
// fluessig, genau 8 Spiele kein neues, jeder genau EIN
// Wuerfel direkt am Haus/Figuren (nur aktiver tippbar),
// Felder/Figuren/Ziele >=56px gut beruehrbar, Animationen
// strikt nacheinander nie zeitgleich (Wuerfel->Hopfen->
// Arschtritt->Flug->ganzer Bildschirm zerbricht/Scherben
// fallen->Jubel->Spruch; Blitz bei Pflichtverweigerung->
// Flug->Spruch), Ziel-Figuren tanzen dauerhaft, 10s-Zug-
// Anzeige erst nach Queue-Ende. 113 Auto-Status: Spiel-
// stand quasi live ohne manuelles Aktualisieren (Raum-
// Poll 1,4s im Spiel/2,5s Warteraum, Chat gedrosselt
// 2,8s, oeffentliche Raeume + Live-Stand automatisch,
// online/Fokus/Sichtbar = sofort frisch; Single-Flight +
// 429-Backoff bleiben), kein Doppel-Animation: identischer
// Stand (Poll/Aktions-Antwort/Re-Render) rendert nicht neu
// und reiht keine Animation ein zweites Mal ein (Signatur-
// Dedupe hier + in mensch3d113.js). Lokale WebGL-Engine im
// UE5-Look, ehrlich kein UE5/Three-Original, kein CDN.
// Snapshot 112 (KI3, Aufgaben 6621-6630): Mensch lustig+
// fluessig, genau 8 Spiele (alte raus, kein neues), jeder
// genau EIN eigener Wuerfel direkt am Haus/Figuren, nur
// aktiver tippbar (112: kein doppelter Wuerfel-Knopf und
// keine doppelten Roll/Move-Aktionen neben dem Brett),
// Treffer >=56px, Animationen strikt nacheinander
// (Wuerfel->Hopfen->Arschtritt->Flug->Vollbild-Scherben
// fallen->Jubel->Spruch; Blitz->Flug->Spruch), Ziel-Tanz
// dauerhaft, 10s/Zug Countdown erst nach Animationsende
// (112: Server-Deadline hart auf 10s gedeckelt), Werfen
// Pflicht sonst Blitz eigene Figur, Sprueche auch fuer
// normale Wuerfe 2-5 + Opfer spricht abwechselnd mit.
// mensch3d113.js lokale WebGL-Engine im UE5-Look, ehrlich
// kein UE5/Three-Original, kein CDN. Refs ?v=109.
// Snapshot 111 (KI3, Aufgaben 6521-6530): Mensch lustig+
// fluessig (mensch3d113.js, lokale WebGL-Engine im UE5-Look,
// ehrlich kein UE5/Three-Original), jeder genau EIN Wuerfel
// direkt an seinem Haus/Figuren, Treffer >=56px (DOM-Tipp
// naechstes Ziel gewinnt wie WebGL), Animationen strikt
// nacheinander (Queue inkl. clear/Deckel/verspaetetem Timer),
// Ziel-Tanz dauerhaft auch beweglich, Arschtritt-Flug,
// Vollbild-Scherben fallen, Blitz bei Pflichtverletzung,
// 10s-Countdown-Anzeige erst nach Queue-Ende (Hold), genau
// 8 Spiele, kein neues. Opfer-Spruch ohne Angreifer-Zug,
// Sprechblase endet exakt mit ihrem Queue-Schritt, Brett-
// Rect einmal statt Layout-Thrash je vorgehaltener Figur.
// Snapshot 110 (KI3, Aufgaben 6421-6430): Mensch lustig +
// fluessig, 100x kleinlich. Repariert: 2D-Figuren standen
// waehrend Wuerfel/Hopfen schon am Ziel bzw. Opfer schon im
// Haus (jetzt am Startfeld vorgehalten, bis ihr Schritt
// laeuft), Sprechblase ragte an Raendern aus dem Bildschirm
// (jetzt gemessen geklemmt), Reduced-Spruch/Riss laenger als
// Queue-Schritt, Wuerfel-Emoji als zweiter Wuerfel aus der
// Mensch-UI entfernt, Countdown ohne querySelector je Tick,
// Scherben-Loop ohne forEach-Closures, Wuerfel-will-change
// endet mit dem Wuerfel-Schritt (980 statt 1050 ms).
// Snapshot 109 (KI3, Aufgaben 6321-6330, Version
// 2027.01.01-105): Mensch lustig + fluessig, genau 8 Spiele.
// - 6321 Lustig: Figuren-Sprueche/Reaktionen (Sprechblase am
//   Token/Wuerfel, pickFun109) als eigener letzter Queue-
//   Schritt "spruch", Jubel, witzige Pflicht-/Banner-Texte,
//   Ziel-Tanz dauerhaft (WebGL + 2D, Reduced = statisch).
// - 6322 Fluessig 60fps-Ziel: ein rAF-Loop in mensch3d109.js
//   (Rect-Cache, Mesh-/Uniform-Pool, adaptive Aufloesung/
//   Schatten), DOM nur transform/opacity (Hopfen/Flug als
//   WAAPI-transform statt left/top, Countdown-Balken
//   scaleX, Wuerfel ohne Reflow, will-change nur beim Rollen).
// - 6323 Jeder Spieler genau EIN eigener Wuerfel direkt an
//   seinem Haus (Ecken-Overlay ueber dem Brett), nur der
//   aktive Wuerfel ist aktiv/tippbar, Status-Chips ohne
//   zweiten Wuerfel unter dem Brett.
// - 6324 Trefferflaechen >=56px (Figur/Ziel 60px, Wuerfel
//   64px, Knoepfe/Antworten/Karten >=56px Hoehe), Touch
//   ohne Scrollen/Zoomen, zweiter Finger = kein Zug.
// - 6325 Queue strikt sequenziell (Wuerfel -> Hopfen ->
//   Arschtritt -> Flug -> Vollbild-Scherben -> Jubel ->
//   Spruch; Blitz -> Flug -> Spruch), 10s-Countdown startet
//   erst nach Queue-Ende (lokal wird er bei spaeterem Bot-
//   Zug ans Queue-Ende geschoben, Server-Deadline gewinnt).
// - 6327 Ganzer Bildschirm zerbricht, Scherben fallen.
// - Werfen Pflicht, Blitz bei Verweigerung, max 10s/Zug,
//   sonst System automatisch. Kein 9. Spiel.
// Snapshot 108 (KI3, Aufgaben 6221-6230): Spiele-Frontend
// alle genau 8 (Mensch, Vier gewinnt, TicTacToe, Kniffel,
// MauMau, Domino, Memory, Quiz), kein neues Spiel.
// - Trefferflaechen min. 48px (CSS109: Buttons/Wuerfel/Quiz/
//   Domino/Mau/Memory/C4/TTT/Kniffel, Mensch-Figur/Ziel als
//   56px-Hitflaeche, WebGL-Tipp Radius 28px).
// - Touch: Spielflaechen touch-action:none, zweiter Finger
//   bricht Tipp ab (Pinch loest nie Zug aus), kein Scroll/
//   Zoom falsch; Zoom nur bewusst per Pinch/Slider.
// - Animationen nie zeitgleich: Mensch-Queue (Wuerfel ->
//   Hopfen -> Arschtritt -> Flug -> Vollbild-Scherben ->
//   Jubel; Blitz -> Flug), CSS-Idle-Pulse aus, Animations-
//   Gate109 serialisiert DOM-Animationen aller 8 Spiele.
//   Ausnahme ausdruecklich: Ziel-Figuren tanzen dauerhaft.
// - Alte Wuerfel weg: kein WebGL-/Zentral-Wuerfel, jeder
//   Spieler genau EIN eigener Wuerfel unter dem Brett.
// - Ziel-Figuren tanzen die ganze Zeit (WebGL + 2D/CSS).
// - Three.js-Stil/UE5-Look WebGL (mensch3d109.js), Scherben
//   ganzer Bildschirm fallen, Arschtritt, Blitz, 10s bleibt.
// Snapshot 107 (KI3, Aufgaben 6121-6130): Mensch als echtes
// WebGL-Brett im UE5-Look (mensch3d109.js, lokale kompakte
// Engine im Three.js-Stil, kein CDN, kein ~600-KB-Vendor):
// Glas-Brett, Neon-Punktlichter, Schattenkarte, Fresnel-/
// Spiegelglanz, 3D-Figuren mit Arschtritt-Bein, Glas-Wuerfel
// in Spielerfarbe (Endlage = Server-Wert), Safe-Ringe,
// Flivanto-Diamant. ALLE Animationen strikt NACHEINANDER
// ueber eine Animations-Queue (Wuerfel -> Hopfen ->
// Arschtritt -> Opfer-Flug -> ganzer Bildschirm zerbricht,
// Scherben fallen -> Jubel; Blitz -> Flug nach Hause ->
// naechster Zug), nie zeitgleich, auch nicht Wuerfel+Figur
// oder Blitz+Flug. Anderer wuerfelt/zieht erst, wenn die
// Queue leer ist; der sichtbare 10-s-Countdown startet
// erst danach. Reduced Motion: statisch, Riss ohne Fallen.
// Kein WebGL/Kontext verloren/2D-Ansicht: 2D/CSS-Fallback
// mit derselben Queue-Reihenfolge. Genau 8 Spiele, kein
// neues. Bot Tim/Lisa normal, Safe/Start fangfrei, Werfen
// Pflicht, Geheimnisse nie in Views, Text ODER Voice.
// Snapshot 106 (KI3, Aufgaben 6021-6030): Mensch-Frontend -
// Bildschirm zerbrechen als Vollbild-Canvas, Scherben fallen
// herunter (Reduced Motion: nur statischer Riss, kein Fallen),
// Werfen als Arschtritt (Angreifer tritt, Opfer fliegt im Bogen
// ins Haus), Wuerfel fluessig wie echter 3D-Wuerfel (WAAPI:
// hochwerfen, drehen, abfedern, Ergebnis vom Server), anderer
// wuerfelt/zieht erst nach Animation+Zugende (Sperre deckt
// Wuerfel, Figuren und Aktions-Knoepfe), sichtbarer 10-s-
// Countdown pro Zug (Wuerfeln/Ziehen, startet erst nach der
// Animation; Server-Deadline turn_deadline_at/deadline_at/
// seconds_left wird uebernommen, sonst lokal 10 s), Auto-
// Systemzug wird angezeigt (Server last_move.auto/system/
// timeout/blitz oder lokaler Auto-Zug bei Zeit um), Werfen ist
// Pflicht (nur Wurf-Figuren ziehbar); kann werfen + Zeit um =
// Blitz trifft die eigene Wurf-Figur, sie fliegt nach Hause
// (Server-Timeout-Aktion/Deadline hat Vorrang, sonst lokal
// Blitz + Auto-Zug mit anderer Figur bzw. Warten auf manuellen
// Pflicht-Wurf, wenn nur der Wurf geht). Alle 8 Spiele geprueft,
// kein neues Spiel, genau 8. Bot Tim/Lisa normal, Brett
// passgenau, Drag kein Scroll, 3D/2D von oben, Wuerfel
// Spielerfarbe, alle Wuerfe sichtbar, Mensch Mitte
// Logo+Farbseiten, Safe/Start fangfrei, Geheimnisse nie in
// Views, Text ODER Voice, move_id-Idempotenz bleibt.
// Snapshot 105 (KI3, Aufgaben 5921-5930): alle 8 Spiele
// erneut durchgespielt (je 100 Partien), kein neues Spiel.
// Repariert: Glyph-Tofu Runde 3 - Server-Text (Chat/Name/
// Nachricht) mit Wuerfel-Glyphen U+2680-2685, Schach
// U+2654-265F und Mahjong U+1F000-1F02F (ausser U+1F004)
// fehlt in Handy-Fonts = Tofu; VS15 (U+FE0E) erzwang
// Text-Praesentation (monochrom statt Farb-Emoji).
// stripDirty101 bildet jetzt auf 🎲+Augenzahl (Wert bleibt
// echt), ♟️ und 🀄 ab, entfernt VS15 und ergaenzt VS16
// bei nackten ↩️/⏱️/⏹️/🏷️/❤️/☀️/✈️/✍️/ℹ️ aus Server-Text.
// Im eigenen UI standen ↩️/⏱️/⏹️/🏷️ noch ohne VS16
// (Quiz-Timer/Kategorie, Vorlesen-Stopp, Raum-Liste) -
// jetzt ueberall mit VS16 wie Schild/Auge in Snapshot 104.
// Bot Tim/Lisa normal, Bot-Platz uebernehmbar, Brett
// passgenau, Drag kein Scroll, 3D/2D von oben, Wuerfel
// Spielerfarbe, alle Wuerfe sichtbar, Mensch Mitte
// Logo+Farbseiten, Safe 5/15/25/35 + Start 0/10/20/30
// fangfrei, Packen/Werfen+Riss, Wuerfeln erst nach
// Zugende, Geheimnisse nie in Views, Text ODER Voice,
// move_id-Idempotenz bleibt.
// Snapshot 104 (KI3, Aufgaben 5821-5830): alle 8 Spiele
// erneut durchgespielt (je 100 Partien), kein neues Spiel.
// Repariert: Glyph-Tofu Runde 2 - Schild (Safe) und Auge
// standen ohne VS16 im Frontend (Text-Praesentation statt
// Farb-Emoji, auf dem Handy monochrom/Tofu), Karten-
// ruecken U+1F0A0 und Wuerfel-Glyphen U+2680-2685 fehlen
// in Handy-Fonts. Jetzt 🛡️/👁️ mit VS16, 🃏 statt
// Kartenruecken, Wuerfel-Augen als CSS-Punkte in
// Spielerfarbe; Server-Text wird in stripDirty101 gleich
// normalisiert (Karten-Block auf 🃏, VS16 ergaenzt).
// Bot Tim/Lisa normal, Bot-Platz uebernehmbar, Brett
// passgenau, Drag kein Scroll, 3D/2D von oben, Wuerfel
// Spielerfarbe, alle Wuerfe sichtbar, Mensch Mitte
// Logo+Farbseiten, Safe 5/15/25/35 + Start 0/10/20/30
// fangfrei, Packen/Werfen+Riss, Wuerfeln erst nach
// Zugende, Geheimnisse nie in Views, Text ODER Voice,
// move_id-Idempotenz bleibt.
// Snapshot 103 (KI3, Aufgaben 5721-5730): alle 8 Spiele
// erneut durchgespielt (je 100 Partien), kein neues Spiel.
// Repariert: Domino-Emoji (U+1F062) war auf dem Handy
// ein Tofu-Kaestchen (Glyph fehlt in den Fonts) - im
// Katalog-Icon, allen Domino-Texten und auf dem Stein-
// Ruecken. Jetzt 🀄 (echtes Farb-Emoji) bzw. CSS-gezeich-
// neter Mini-Stein ohne Glyph; Domino-Glyphen aus Server-
// Nachrichten/Namen (U+1F030-1F093) werden in stripDirty101
// auf 🀄 abgebildet statt als Tofu zu landen.
// Bot Tim/Lisa normal, Bot-Platz uebernehmbar, Brett
// passgenau, Drag kein Scroll, 3D/2D von oben, Wuerfel
// Spielerfarbe, alle Wuerfe sichtbar, Mensch Mitte
// Logo+Farbseiten, Safe 5/15/25/35 + Start 0/10/20/30
// fangfrei, Packen/Werfen+Riss, Wuerfeln erst nach
// Zugende, Geheimnisse nie in Views, Text ODER Voice,
// move_id-Idempotenz bleibt.
// Snapshot 102 (KI3, Aufgaben 5621-5630): alle 8 Spiele
// erneut durchgespielt (je 100 Partien), kein neues Spiel.
// Repariert: Listen-Flut vom Server fror das Handy ein -
// Rangliste 5000 Duplikate = ~686 KB HTML je Spiel mit
// '1e+308 Punkte'/Rang, 5000 Bots+5000 Zuschauer = 49 KB
// Hinweis-Text (alle Bot-Namen), Chat/Voice je 20000
// Zeilen = 11,9 s quadratisches Suchen. Jetzt Rangliste
// dedup/max. 8 + Zahlen geklemmt, Mitglieder dedup +
// Anzeige gedeckelt (Gesamtzahlen bleiben echt), Chat/
// Voice nur neueste 400 je Poll + Schluessel-Map statt
// Suche je Zeile, Public-Cache gedeckelt (Zahl echt).
// Unsichtbare Zeichen (Soft-Hyphen, Tag-Zeichen, Filler
// u. a.) und Zalgo-Kombinations-Tuerme in Namen/Chat
// raus, kaputte Chat-Zeiten ohne 'Invalid Date'.
// Bot Tim/Lisa normal, Bot-Platz uebernehmbar, Brett
// passgenau, Drag kein Scroll, 3D/2D von oben, Wuerfel
// Spielerfarbe, alle Wuerfe sichtbar, Mensch Mitte
// Logo+Farbseiten, Safe 5/15/25/35 + Start 0/10/20/30
// fangfrei, Packen/Werfen+Riss, Wuerfeln erst nach
// Zugende, Geheimnisse nie in Views, Text ODER Voice,
// move_id-Idempotenz bleibt.
// Snapshot 101 (KI3, Aufgaben 5521-5530): alle 8 Spiele
// erneut durchgespielt (je 100 Partien), kein neues Spiel.
// Repariert: Riesen-Namen/Titel vom Server (50k Zeichen)
// bauten 100-300 KB HTML je Spiel, oeffentliche Liste
// 10 MB, Raum-Huelle 200 KB, Chat 100 KB; Bidi-/Steuer-
// zeichen (U+202E u. a.) in Namen/Texten gingen roh durch
// (Anzeige-Spoofing); Emoji an der Kappungsgrenze wurden
// halbiert (lone surrogate); Fake-Sieger/Rangliste mit
// Sitz 'constructor'/'toString'/'__proto__' kam durch die
// Prototyp-Kette von knownSeats98, echter Spieler mit
// solchem Sitz flog aus cleanPlayers100. Jetzt Namen/
// Titel gekappt, Text-Hygiene in cleanText99/esc,
// surrogat-sicheres Kappen, Sitz-Maps ohne Prototyp.
// Bot Tim/Lisa normal, Bot-Platz uebernehmbar, Brett
// passgenau, Drag kein Scroll, 3D/2D von oben, Wuerfel
// Spielerfarbe, alle Wuerfe sichtbar, Mensch Mitte
// Logo+Farbseiten, Safe 5/15/25/35 + Start 0/10/20/30
// fangfrei, Packen/Werfen+Riss, Wuerfeln erst nach
// Zugende, Geheimnisse nie in Views, Text ODER Voice,
// move_id-Idempotenz bleibt.
// Snapshot 100 (KI3, Aufgaben 5421-5430): alle 8 Spiele
// erneut durchgespielt (je 100 Partien), kein neues Spiel.
// Repariert: kaputte Einzelwerte im Spielstand liessen
// Mensch abstuerzen (Figur-Position -2/3.5/'x', Wuerfel
// 3.5, actions:[null]) und alle 8 Spiele bei
// players:[null]; Riesen-Arrays vom Server (5000 Memory-
// Karten, 2000 Domino/Mau, 3000 Public-Raeume, 500 Zu-
// schauer, 50k-Nachricht) bauten MB-HTML und froren das
// Handy ein; Riesen-Zahlen standen als '1e+308 Punkte' da,
// >4 Spieler ergaben Farbe 'undefined'. Jetzt zentraler
// cleanState100-Sanitizer am Render-Eingang + Kappen in
// den Normalisierern (echte Maxima: 24/28/32 bleiben).
// Bot Tim/Lisa normal, Bot-Platz uebernehmbar, Brett
// passgenau, Drag kein Scroll, 3D/2D von oben, Wuerfel
// Spielerfarbe, alle Wuerfe sichtbar, Mensch Mitte
// Logo+Farbseiten, Safe 5/15/25/35 + Start 0/10/20/30
// fangfrei, Packen/Werfen+Riss, Wuerfeln erst nach
// Zugende, Geheimnisse nie in Views, Text ODER Voice,
// move_id-Idempotenz bleibt.
// Snapshot 99 (KI3, Aufgaben 5321-5330): alle 8 Spiele
// erneut durchgespielt (je 100 Partien), kein neues Spiel.
// Repariert: kaputte Raum-Huelle (Titel/Status/Code/Namen
// als Objekt/NaN) zeigte '[object Object]'/'NaN' in allen
// 8 Spielen, Chat-Eintraege ohne/mit kaputter ID schluckten
// sich gegenseitig (Schluessel t:undefined) und zeigten
// Objekt-Namen, oeffentliche Liste starb an einer null-
// Zeile komplett statt nur die kaputte Zeile zu verwerfen.
// Jetzt cleanText99-Sanitizer + Chat-Normalisierung mit
// Inhalts-Schluessel, SQLite-Zeit mit Bruchsekunden als UTC.
// Bot Tim/Lisa normal, Bot-Platz uebernehmbar, Brett
// passgenau, Drag kein Scroll, 3D/2D von oben, Wuerfel
// Spielerfarbe, alle Wuerfe sichtbar, Mensch Mitte
// Logo+Farbseiten, Safe 5/15/25/35 + Start 0/10/20/30
// fangfrei, Packen/Werfen+Riss, Wuerfeln erst nach
// Zugende, Geheimnisse nie in Views, Text ODER Voice,
// move_id-Idempotenz bleibt.
// Snapshot 98 (KI3, Aufgaben 5221-5230): alle 8 Spiele
// erneut durchgespielt (je 100 Partien), kein neues Spiel.
// Firewall: Raum-Polling war starres 3-s-Intervall ohne
// 429-Backoff, ohne Single-Flight (bis 4 Polls parallel bei
// 12-s-Timeout), Chat+Voice liefen nach Nachrichten-429
// weiter, oeffentliche Liste retryte sofort aus der Queue,
// Live-Refresh alle 60 s auch bei 429/Retry-After. Jetzt:
// Timeout-Kette 3 s, bei 429 exponentiell 6/12/24/48/60 s
// (Retry-After gewinnt, Deckel 120 s), Erfolg setzt zurueck,
// Poll/Chat Single-Flight, nichts wird im Backoff geschickt.
// Kaputte Rangliste (String) liess alle 8 Endstaende mit
// ranking.map abstuerzen, kaputter Winner zeigte Fake-
// Sieger 'Mitspieler', esc(NaN/{}) zeigte NaN/[object] -
// jetzt sanitized (nur echte Sitze, endliche Zahlen).
// Folgeauftrag: move_id-Idempotenz je Nutzer-Aktion
// (Retry gleiche ID+Body, duplicate statt Doppelzug,
// neue Aktion neue ID, Bot-Zuege ohne ID).
// Bot Tim/Lisa normal, Bot-Platz uebernehmbar, Brett
// passgenau, Drag kein Scroll, 3D/2D von oben, Wuerfel
// Spielerfarbe, alle Wuerfe sichtbar, Mensch Mitte
// Logo+Farbseiten, Safe-Punkte, Packen/Werfen+Riss,
// Wuerfeln erst nach Zugende, Chat Text ODER Voice.
// Snapshot 97 (KI3, Aufgaben 5121-5130): alle 8 Spiele
// erneut durchgespielt, kein neues Spiel. Repariert:
// Abort-Timer von roomApi/voiceApi wurde schon nach den
// Antwort-Headern geraeumt - hing der Antwort-Koerper,
// hing Busy/Senden fuer immer (Timer deckt jetzt json()).
// Emoji-/Zeichen-Suche ohne Buchstaben zeigte alle 8.
// Oeffentliche Liste: Server-Zahlen als String/kaputt
// ergaben 'x Zuschauer'/String-Addition bei voll. KI-
// Staerke 'stark' vom Server wurde angezeigt/zurueck-
// gesendet - nur leicht/normal. Bot-Erfolgsmeldung nannte
// angenommene Tim/Lisa statt der echten Bots im Raum.
// Kopieren ohne/abgelehnte Clipboard-API fiel nicht aufs
// Textfeld zurueck (Detail + Einladung). Bot Tim/Lisa
// normal, Bot-Platz uebernehmbar, Brett passgenau, Drag
// kein Scroll, 3D/2D von oben, Wuerfel Spielerfarbe,
// alle Wuerfe sichtbar, Mensch Mitte Logo+Farbseiten,
// Safe-Punkte, Packen/Werfen+Riss, Wuerfeln erst nach
// Zugende, Chat Text ODER Voice.
// Snapshot 95 (KI3, Aufgaben 4921-4930): alle 8 Spiele
// erneut durchgespielt, kein neues Spiel. Repariert:
// Sperren, die erst im Hintergrund entstanden (Zug-Antwort
// kam nach App-Wechsel), wurden bei Rueckkehr um die ganze
// Hintergrunddauer verlaengert (Wuerfel minutenlang zu) -
// Verlaengerung jetzt auf echte Animationsdauer gedeckelt.
// Quiz-Timer rechnete Server-Deadline gegen Geraeteuhr
// (falsche Handy-Uhr = Antworten zu frueh/zu spaet gesperrt)
// - jetzt remaining_ms/server_now vom Server relativ.
// Vorlesen war eine Riesen-Utterance (600+ Zeichen, bricht
// auf manchen Geraeten ab) - jetzt Satz fuer Satz.
// Bot Tim/Lisa normal, Bot-Platz uebernehmbar, Brett
// passgenau, Drag ohne Scroll, 3D/2D von oben, Wuerfel
// Spielerfarbe, alle Wuerfe sichtbar, Mensch Mitte
// Logo+Farbseiten, Safe-Punkte, Packen/Werfen+Riss,
// Wuerfeln erst nach Zugende, Chat Text ODER Voice.
// Snapshot 93 (KI3, Aufgaben 4721-4730): alle 8 Spiele
// erneut durchgespielt, kein neues Spiel. Repariert:
// Doppeltipp auf Figur/Spalte/Feld/Karte/Stein setzte
// per dblclick die Brett-/Tisch-Ansicht zurueck (Reset
// nur noch auf freier Flaeche, nicht auf Spiel-Elementen).
// Voice-Stopp ohne onstop (Browser-Fehler) liess Mikrofon
// an und Aufnahme fuer immer im Stopp-Zustand haengen -
// Watchdog schaltet Mikrofon aus + ehrlicher Status.
// Mensch-/Kniffel-Wuerfel-Sperre und Memory-Aufdeckung
// liefen per Uhrzeit im Hintergrund ab, waehrend die
// Animation gedrosselt stand - Restzeit wird bei
// Rueckkehr verlaengert (Wuerfeln erst nach Zugende,
// Aufdeckung sichtbar zu Ende). Totes CSS entfernt.
// Bot Tim/Lisa normal, Bot-Platz uebernehmbar, Brett
// passgenau, Drag ohne Scroll, 3D/2D von oben, Wuerfel
// Spielerfarbe, alle Wuerfe sichtbar, Mensch Mitte
// Logo+Farbseiten, Safe-Punkte, Packen/Werfen+Riss,
// Chat Text ODER Voice.
// Snapshot 92 (KI3, Aufgaben 4621-4630): alle 8 Spiele
// erneut durchgespielt, kein neues Spiel. Repariert:
// Vorlesen lief bei App im Hintergrund versteckt weiter
// (Geist-Stimme, 91 stoppte nur Audio/Mikrofon) - jetzt
// stoppt es mit Knopf-Reset. Quiz: Timer-Tick auf 0
// sperrt die Antwort-Knoepfe sofort, statt sie bis zum
// naechsten Poll tippbar zu lassen (Server lehnte ab).
// Zieh-Reste (Brett/Mau-Karte/Figur/Wuerfel/Tisch-Pan)
// werden bei Hintergrund geraeumt, sonst legte ein
// spaetes Loslassen nach Rueckkehr einen Geist-Zug.
// Toter Code entfernt (Drehen-Rest, Kniffel-Rest, CSS).
// Bot Tim/Lisa normal, Bot-Platz uebernehmbar, Brett
// passgenau, Drag ohne Scroll, 3D/2D von oben, Wuerfel
// Spielerfarbe, alle Wuerfe sichtbar, Mensch Mitte
// Logo+Farbseiten, Safe-Punkte, Packen/Werfen+Riss,
// Wuerfeln erst nach Zugende, Chat Text ODER Voice.
// Snapshot 91 (KI3, Aufgaben 4521-4530): alle 8 Spiele
// erneut durchgespielt, kein neues Spiel. Repariert:
// Chat-Schliessen/Home/Live pausierte nur die Voice-
// Vorschau - eine laufende Chat-Sprachnachricht spielte
// versteckt weiter (Geist-Audio wie Vorlesen in 85), und
// eine laufende Aufnahme/Mikrofon-Start lief nach Home/
// Live bzw. App-Wechsel (visibility hidden) versteckt
// weiter. Jetzt pausiert alles Audio, Aufnahme wird
// verworfen (nichts gesendet). Nur ein Audio gleichzeitig:
// neue Sprachnachricht/Vorschau pausiert die anderen und
// stoppt Vorlesen; Aufnahme-Start pausiert Wiedergabe
// (kein Echo in der Aufnahme) + Vorlesen; Vorlesen-Start
// pausiert Audio. Ladefehler einer Sprachnachricht wird
// ehrlich gemeldet statt totem Player. Bot Tim/Lisa
// normal, Bot-Platz uebernehmbar, Brett passgenau, Drag
// ohne Scroll, 3D/2D von oben, Wuerfel Spielerfarbe, alle
// Wuerfe sichtbar, Mensch Mitte Logo+Farbseiten, Safe-
// Punkte, Packen/Werfen+Riss, Wuerfeln erst nach Zugende,
// Chat Text ODER Voice.
// Snapshot 90 (KI3, Aufgaben 4421-4430): alle 8 Spiele
// erneut durchgespielt, kein neues Spiel. Repariert:
// spaetes stop/error/dataavailable einer verworfenen
// Aufnahme toetete eine neue Aufnahme (Recorder-
// Identitaet pruefen), Chat-Schliessen waehrend des
// Mikrofon-Starts startete die Aufnahme versteckt,
// alter Voice-Sende-Abschluss entsperrte ein neues
// Senden (Sende-Token), Chat-Nachrichten haben jetzt
// Morph-Schluessel (laufendes Voice-Audio bleibt beim
// Einsortieren), Voice-Update rendert, Voice-Poll des
// neuen Raums geht nicht mehr verloren, Moduswechsel
// waehrend Senden gesperrt. Bot Tim/Lisa normal,
// Bot-Platz uebernehmbar, Brett passgenau, Drag ohne
// Scroll, 3D/2D von oben, Wuerfel Spielerfarbe, alle
// Wuerfe sichtbar, Mensch Mitte Logo+Farbseiten,
// Safe-Punkte, Packen/Werfen+Riss, Wuerfeln erst nach
// Zugende, Chat Text ODER Voice.
// Snapshot 89 (KI3, Aufgaben 4321-4330): Spiele-Chat
// Text ODER Sprachnachricht aussuchen (fehlte in 88):
// Recorder (MediaRecorder, max. 120 s, Timer, Verwerfen/
// Vorschau anhoeren), Senden nur mit Server-Bestaetigung
// an POST /api/games/<roomId>/voice {audio_base64,mime,
// duration_ms,client_msg_id}, Laden GET .../voice, Audio
// /api/games/voice/<id>/audio; Fehler ehrlich, Vorschau
// bleibt fuer Retry (gleiche client_msg_id), kein Fake-
// Erfolg. Alle 8 Spiele erneut komplett durchgespielt +
// Edge (Bot Tim/Lisa normal, Bot-Platz uebernehmbar, Brett
// passgenau, Drag ohne Scroll, 3D/2D oben, Wuerfel
// Spielerfarbe, Mensch Mitte Logo+Farbseiten, Safe-Punkte,
// Packen+Werfen+Riss, Wuerfeln erst nach Zugende,
// Geheimnisse nie in Views). Genau 8, kein neues Spiel.
// Snapshot 88 (KI3, Aufgaben 4221-4230): alle 8 Spiele
// komplett durchgespielt (Engine-Zuege, jeder Zustand im
// Frontend gerendert: Mensch 324, Vier gewinnt 23,
// TicTacToe 5, Kniffel 52, MauMau 76, Domino 26, Memory
// 272, Quiz 19 Zuege) + Edge (4 Spieler, Zuschauer,
// waiting/finished, Geheimnisse, doppelte IDs) - alles
// fehlerfrei, kein neues Spiel, genau 8. Mensch: Safe-
// Punkt je Seite + Farb-Start schlagfrei (Engine-Probe:
// Safe/Start bleibt, normal wird geschlagen), Menschen
// packen+werfen ins Haus erst nach Anhopfen, Bildschirm
// reisst kurz als Vollbild, Wuerfel-Sperre bis Riss-Ende.
// Snapshot 87 (KI3, Aufgaben 4121-4130): alle 8 Spiele
// erneut geprueft (Mensch, Vier gewinnt, TicTacToe,
// Kniffel, MauMau, Domino, Memory, Quiz; kein neues).
// Mensch: Safe-Punkt je Seite schlagfrei, mehrere Figuren
// auf Farb-Start/Safe als Gruppe, Menschen packen+werfen
// ins Haus, Bildschirm reisst kurz - Wuerfel-Sperre deckt
// jetzt auch das Riss-Ende (vorher 50ms zu frueh frei,
// Riss war noch sichtbar). Brett genau Handy auch bei
// Vier/Tic/Memory/Domino/Mau (CSS 96vw abgeschnitten).
// Bot Tim/Lisa normal, Bot-Platz uebernehmbar, 3D/2D oben,
// Wuerfel Spielerfarbe, alle Wuerfe sichtbar bleiben.
// Snapshot 86 (KI1, Aufgaben 4001-4010): nur Mensch.
// Safe-Punkt je Seite (absolut 5/15/25/35, nicht werfbar,
// Ziel-/Figuren-Anzeige sagt es), mehrere Figuren auf Farb-
// Start/Safe als echte Gruppe (vorher exakt uebereinander ab
// der 5. Figur, Huepfen endete auf Feldmitte statt Gruppen-
// platz), Menschenfiguren (Augen skalieren, Haende an den
// Armenden, Arme fuchteln beim Werfen), Packen+Werfen erst
// wenn der Angreifer hoppend angekommen ist (vorher flog das
// Opfer los, bevor er da war), Bildschirm reisst kurz als
// Vollbild-Overlay (vorher nur Brett), Mitte Logo/Farbseiten
// groesser, Wuerfeln erst nach Packen+Werfen frei (Sperre
// deckt jetzt die ganze Sequenz), Drag ohne Scroll (Figur
// behaelt 3D-Aufrichtung, pointermove preventDefault),
// Brett passgenau (96vw wurde von Body-/Panel-Raendern
// abgeschnitten, jetzt max. Containerbreite). Kein neues
// Spiel, genau 8 Spiele.
// Snapshot 85 (KI3, Aufgaben 3921-3930): alle 8 Spiele erneut
// komplett durchgespielt + repariert. Mensch-Mitte neues
// eigenes App-Logo: Flammen-F als SVG (kein Emoji) mit
// Schriftzug, Farbseiten Rot links/Blau oben/Gruen rechts/
// Gelb unten passend Haeuser/Zielreihen, Vorschau gleich.
// Vorlesen lief nach Home/Live in der Shell weiter (Geist-
// Stimme) - go() stoppt es + Knopf zurueck. Wuerfel-Animation
// hing nach Sendefehler (rolling-Klasse blieb, Morph behaelt
// sie, naechster Wurf ohne Animation) - Neustart-Helfer
// Mensch+Kniffel. Einladungs-Hash bei offenem Detail landete
// unsichtbar unter dem Detail - Detail zu, Hash bleibt.
// Mensch-Huepf-Intervall lief beim Raumwechsel auf dem per
// Morph wiederverwendeten Knoten weiter - Timer geraeumt.
// Snapshot 84 (KI3, Aufgaben 3821-3830): alle 8 Spiele erneut
// komplett durchgespielt + repariert. Raum-/Detail-Teilen war
// nicht gesperrt: Doppel-Tipp startete ein zweites Teilen, das
// warf und fiel auf Kopieren+"Kopiert" zurueck, waehrend das
// Teilen-Blatt offen war; Teilen-Fehler nach Verlassen schrieb
// den Raum-Code wieder in die Meldung. Einladungs-Hash im Raum
// ueberschrieb Code/Meldung (Formular versteckt) und eine
// gemerkte Einladung wurde auch nach Hash-Entfernung gezeigt -
// jetzt gemerkt bis Verlassen bzw. Hash weg = Einladung weg.
// Snapshot 83 (KI3, Aufgaben 3721-3730): alle 8 Spiele erneut
// komplett durchgespielt + repariert. Mitspielen/Zuschauen in
// der oeffentlichen Liste blieben waehrend Busy aktiv (Tipp
// still verworfen). Karten-/Detail-Knopf "Raum ohne Live"
// aenderte waehrend Busy das gesperrte Formular (Spiel/Plaetze
// programmatisch umgestellt). Einladungs-Hash #raum=CODE
// waehrend Busy ueberschrieb Code + Statusmeldung - jetzt
// gemerkt und erst nach Busy gezeigt (nicht im Raum).
// Snapshot 82 (KI3, Aufgaben 3621-3630): alle 8 Spiele erneut
// komplett durchgespielt + repariert. Revanche-Knopf im Feld
// (alle 8), Mau-Wunschfarben und Domino-Platzieren blieben
// waehrend Busy aktiv (Tipp still verworfen). Schnell-Chat-
// Knoepfe blieben waehrend haengendem Chat-Senden aktiv
// (Nachricht still weg). Erstellen/Beitreten-Formularfelder
// blieben waehrend Busy aenderbar (Formular zeigte danach
// etwas anderes als den erstellten Raum).
// Snapshot 81 (KI3, Aufgaben 3521-3530): alle 8 Spiele erneut
// komplett durchgespielt + repariert. Quiz-last_move mit
// correct-Flag verriet fremde Wahl vor der Aufloesung. Raum-
// Erstellen las Zuschauer-Haekchen erst nach dem Request
// (Umschalten waehrend Senden wechselte die Rolle). Render
// waehrend Busy machte Bot+/Start wieder bedienbar (Tipp still
// verworfen), Uebernahme nie gesperrt, Ende/Rollenwechsel
// blieben nach Busy fuer immer deaktiviert. Kniffel Behalten/
// Eintragen + Mensch-Figuren blieben waehrend Busy aktiv.
// Snapshot 80 (KI3, Aufgaben 3421-3430): alle 8 Spiele erneut
// komplett durchgespielt + repariert. Wuerfel-Ziehen scrollte
// den Bildschirm (touch-action:none fehlte, CSS). Figur-/
// Wuerfel-Zieh-Anker lag in der Closure des Morph-Knotens -
// Raumwechsel raeumte ihn nicht, Loslassen im neuen Raum war
// Geist-Zug/Geist-Wurf (Anker jetzt am Knoten, wird geraeumt,
// currentLudoRoll/currentMoveToken mit weg). Altes Vorlesen-
// onend setzte speaking=false fuer das neue Spiel (Stopp-Knopf
// startete zweite Stimme) - Generations-Zaehler. KI-Staerke-
// Select waehrend Busy still verworfen - jetzt gesperrt.
// Snapshot 78 (KI3, Aufgaben 3221-3230): alle 8 Spiele erneut
// komplett durchgespielt + repariert. Chat-Senden aus altem
// Raum sperrte Senden/Schnellnachrichten im neuen Raum fuer
// immer (finally rendert jetzt jeden aktuellen Raum). Raum-
// Code/Titel/Hinweis + Chat-Entwurf blieben nach Verlassen im
// versteckten DOM bzw. wanderten in den naechsten Raum
// (Entwurf jetzt je Raum gemerkt, DOM geleert). Oeffentliche
// Liste zeigte nach Beitritt/Verlassen weiter Mitspielen/
// Du-bist-drin (laedt bei Raumwechsel neu). Quiz-Timer-0
// pollte bei Server-Lag alle 200 ms (nur 1x je Frage).
// Snapshot 77 (KI3, Aufgaben 3121-3130): alle 8 Spiele erneut
// komplett durchgespielt + repariert. Revanche verlaesst die
// Endstand-Ansicht (Formular/Erstellen-Knopf waren per
// playing-room-CSS versteckt, Text zeigte auf unsichtbaren
// Knopf). Beitritt/Rollenwechsel/Code/Erstellen ziehen nach
// Handy-Zurueck nicht mehr ungefragt in den Raum (wie Zug 76,
// Raum bleibt wieder oeffnenbar). Oeffentliche Liste laedt mit
// eigenem Busy statt roomBusy (sperrte Start/Zug bis 12 s).
// Verlassen raeumt Spielstand/Chat (Geheimnisse) aus dem DOM,
// Rangliste Mensch/Kniffel erst im Endstand wie die anderen 6,
// Live-Stand ohne AbortController haengt nicht mehr.
// Snapshot 76 (KI3, 3021-3030): Zug-/Takeover-/Start-/Bot-/
// Ende-Antwort nach Zurueck zieht nicht wieder in den Raum,
// Pinch-Zoom <=100% ohne Geist-Versatz, Quiz-Timer 0 sperrt
// Antworten + pollt die Aufloesung.
// Snapshot 75 (KI3, Aufgaben 2921-2930): alle 8 Spiele erneut
// komplett durchgespielt. Repariert: zweiter Finger ueberschrieb
// den Zieh-Anker (Mau-Karte/Figur/Wuerfel/Domino-/Memory-Tisch:
// Loslassen des ersten Fingers legte/zog/wuerfelte mit falschem
// Anker, Tisch sprang; Brett: dritter Finger + Finger nach Pinch
// ohne Anker) - jetzt zaehlt nur der aktive Pointer, Brett
// verankert den Restfinger nach Pinch neu. Schnell-Chat-Knoepfe
// blieben im beendeten Raum/ohne Mitgliedschaft aktiv (Chat
// angeblich aus, Tipp lief in Server-Fehler) - jetzt deaktiviert
// + sendChat prueft selbst. Revanche-Knopf im Feld fehlte bei
// Host-Ende bei 6 von 8 Spielen (nur Mensch/Kniffel) - jetzt
// alle 8 wie der obere Knopf. Brett/Mensch-Zoom <=100% raeumt
// Schieben weg wie Domino/Memory (74), kein Geist-Versatz.
// Genau 8 Spiele, Brett genau Handy, Ziehen scrollt nicht,
// kein Flackern, 3D/2D oben, Wuerfel Spielerfarbe, Mitte
// App-Logo Farbseiten, Wuerfeln erst nach Zugende, Bot
// Tim/Lisa normal, Bot-Platz uebernehmen bleiben.
// Snapshot 74 (KI3, Aufgaben 2821-2830): alle 8 Spiele erneut
// komplett durchgespielt. Repariert: Domino/Memory-Zoom bis
// 130% schnitt die Tischraender ab und sie waren unerreichbar
// (Szene touch-action:none, kein Schieben - Snapshot 67 hatte
// das nur fuers Brett geloest); jetzt Tisch bei Zoom ziehen =
// schieben (Pointer-Capture, gedeckelt), Doppeltipp/Ansicht-
// zurueck-Knopf setzt Zoom+Schieben zurueck. Mensch/Kniffel
// hatten als einzige keinen Revanche-Knopf im Feld (Text
// sagte "unten", Knopf stand nur oben) - jetzt wie alle 8.
// Mau-Karte blieb nach Re-Render mitten im Ziehen versetzt
// haengen (Zieh-Zustand in der Handler-Closure wurde ersetzt,
// dragging/Transform nie geraeumt) - Zustand jetzt am Knoten.
// Genau 8 Spiele, Brett genau Handy, Ziehen scrollt nicht,
// kein Flackern, 3D/2D oben, Wuerfel Spielerfarbe, Mitte
// App-Logo Farbseiten, Wuerfeln erst nach Zugende, Bot
// Tim/Lisa normal, Bot-Platz uebernehmen bleiben.
// Snapshot 73 (KI3, Aufgaben 2721-2730): alle 8 Spiele erneut
// komplett durchgespielt (Mensch, Vier gewinnt, Tic-Tac-Toe,
// Kniffel, Mau-Mau, Domino, Memory, Quiz; Bot Tim/Lisa Standard
// normal, Bot-Platz uebernehmen). Repariert: Zoom-Slider ohne
// gueltiges touch-action (CSS-Semikolon, Seite scrollte beim
// Ziehen mit) und doppelte Morph-/Fokus-Schluessel: alle
// Warteraum-Uebernahme-Knoepfe hiessen takeover-wait, Zusatz-
// Aktionen (Vier/Tic/Mau/Domino/Memory) ohne Index - der Morph
// baute sie bei jedem Poll neu (Flackern/Fokusverlust). Jetzt
// je Knopf eindeutig wie Kniffel/Quiz/Ludo. Brett genau Handy,
// 3D/2D oben, Wuerfel Spielerfarbe, Mitte App-Logo Farbseiten,
// Wuerfeln erst nach Zugende bleiben. Genau 8 Spiele.
// Snapshot 71 (KI3, Aufgaben 2521-2530): Handy-Zurueck geht
// genau eine Ebene zurueck, nie direkt aus der App: Overlay
// (Regeln/Wunschfarbe/Hinweise) bzw. Spiel-Chat schliessen,
// dann Spiel -> Raumliste (Raum laeuft weiter, wieder
// oeffnenbar), dann Shell (Home). Eigener Verlauf-Stapel mit
// Basis+Listen-Wache; manuelles Schliessen raeumt seinen
// Eintrag weg, veraltete Eintraege werden beim Zurueck
// uebersprungen (kein leerer Zurueck-Druck), Vor oeffnet die
// Ebene wieder. Alle 8 Spiele erneut durchgespielt, Mensch-
// Mitte App-Logo Farbseiten, Wuerfeln erst nach Zugende,
// eigener Wuerfel Spielerfarbe, Feld angepasst, Bildschirm
// fest beim Ziehen, Bot Tim/Lisa normal, Bot-Platz uebernehmen.
// Snapshot 70 (KI3, Aufgaben 2421-2430): alle 8 Spiele erneut
// komplett durchgespielt. Repariert: Memory-Fehlversuch blieb
// beim Einstieg mitten in der Aufdeckung (und bei verlaengerter
// Aufdeckung) fuer immer offen und sperrte den Zug (Timer wurde
// nicht/zu frueh gestellt, Poll ohne Aenderung rendert nicht);
// verdeckte Motive blieben nach dem Zudrehen im DOM stehen
// (Strip-Timer gleiches Muster); Quiz-Wahl blieb nach
// Sendefehler gesperrt, wenn sich der Stand inzwischen durch
// andere geaendert hatte; Fokus ging verloren, wenn der
// fokussierte Knopf waehrend des Zugs deaktiviert wurde und
// spaeter wieder frei wurde; Spiel-Chat blockierte den Zug
// (und umgekehrt) ueber das gemeinsame roomBusy - Chat hat
// jetzt eigenes chatBusy, Quiz-Antwort geht auch waehrend
// eines haengenden Chat-Sendens. Mensch-Mitte = App-Logo mit
// Farbseiten, Wuerfeln erst nach Zugende (Snapshot 69) bleibt.
// Snapshot 69 (KI3, Aufgaben 2321-2330): alle 8 Spiele erneut
// komplett durchgespielt (Mensch ueber die oeffentlichen
// Ansichts-Aktionen wie das Frontend, Bots Tim/Lisa Standard
// normal; botMove gilt seit 68 nur fuer Bot-Sitze).
// Repariert: Chat-Entwurf wurde beim Senden geloescht, wenn
// waehrenddessen schon die naechste Nachricht getippt war
// (Schnellnachricht ueberschrieb den Entwurf), Enter waehrend
// IME-Komposition sendete zu frueh, Quiz-Timer-Intervall lief
// nach Quiz-Ende/Verlassen endlos weiter, Server-Werte
// (Raum-ID, Bot-Platz) unescapt in Attribut/Text, Sitz-Werte
// konnten querySelector sprengen (Render-Absturz je Poll).
// Snapshot 68 (KI3, Aufgaben 2221-2230): alle 8 Spiele erneut
// komplett durchgespielt. Repariert: Poll-Antworten duerfen
// sich nicht ueberholen (alter Stand ueber neuem = Flackern/
// Zurueckspringen), Warteraum-Chrome (Titel/Code/Hinweis/
// Listen/Start) drueckt das Feld im Spiel nicht mehr vom
// Handy (Bot-Platz-Uebernehmen bleibt sichtbar), Eingaben
// 16px gegen iOS-Auto-Zoom, dvh-Fallback, Kniffel-Blatt
// ohne Seitwaerts-Wischen bei 320px/4 Spielern.
// Snapshot 67 (KI3, Aufgaben 2121-2130): alle 8 Spiele erneut
// komplett durchgespielt, Spielfeld genau angepasst (Mau-
// Faecher-Bogen gedeckelt, Domino-Hand bei vielen Steinen
// kleiner, Kniffel-Wuerfel immer eine Reihe, Zoom-Brett
// schiebbar statt abgeschnitten, Endstand kompakt wie im
// Spiel), Bildschirm scrollt beim Ziehen nicht (Brett-Ziehen
// jetzt mit Pointer-Capture, kein verschluckter naechster Tipp).
// Snapshot 62 (KI3, Aufgaben 1621-1630): Quiz komplett neu
// echt als 8. Spiel im Spiele-Raum ohne Stream (Server-Typ
// "quiz", Engine KI4): alle beantworten dieselbe Frage
// gleichzeitig, 4 Antworten A-D, Timer vom Server, Punkte,
// Aufloesung mit richtiger Antwort + wer was waehlte, Bot
// Tim/Lisa (Standard normal) antwortet sichtbar mit (Wahl
// erst in der Aufloesung), Bot-Platz uebernehmbar, Chat/
// Zuschauer wie gehabt. Richtige Antwort vor der Aufloesung
// nie im DOM. Genau 8 Spiele, keine anderen. Echter Stand
// Snapshot 61 geprueft: bisherige 7 bleiben Mensch (55),
// Vier gewinnt (56), Tic-Tac-Toe (57), Kniffel (58),
// Mau-Mau (59), Domino (60), Memory (61) - ein "Schiffe
// versenken" gab es im echten Stand nicht, Domino bleibt.
// Snapshot 61 (KI3, Aufgaben 1521-1530): Memory komplett neu
// echt als 7. Spiel im Spiele-Raum ohne Stream (Server-Typ
// "memory", Engine KI4): verdeckte Karten im Raster, zwei
// aufdecken mit Flip-Animation, Paar bleibt offen + Punkte,
// kein Paar dreht zurueck + Zugwechsel, Bot Tim/Lisa deckt
// sichtbar selbst auf, 2D/3D-Ansicht von oben umschaltbar
// wie beim Domino-Tisch (Auswahl gemerkt, Wechsel ohne
// Neuaufbau), kein Flackern (Morph, Karten-Knoten bleiben).
// Vertrag wie Mau-Mau/Domino: State-View cards/board
// [{index,symbol/pair_id,face_up,matched,owner_seat}],
// scores/pairs je Sitz, open_cards, legal_cards, phase,
// pairs_total/pairs_remaining, last_move (oben oder im
// Spiegel st.memory), Zug flip_card {index} (POST
// /:id/action wie gehabt, exakte Server-Aktionen aus
// state.actions werden bevorzugt). Verdeckte Motive werden
// nie gerendert. Genau 7 Spiele, keine anderen. Bisherige 6
// bleiben: Mensch (55), Vier gewinnt (56), Tic-Tac-Toe
// (57), Kniffel (58), Mau-Mau (59), Domino (60).
// Snapshot 60 (KI3, Aufgaben 1421-1430): Domino komplett neu
// echt als 6. Spiel im Spiele-Raum ohne Stream (Server-Typ
// "domino", Engine KI4): echte Steine mit Punkten (Doppel-6,
// 28 Steine 0-0..6-6), eigene Hand (nur eigene Steine),
// Kette auf dem Tisch (Pasch quer), links/rechts anlegen
// antippen (Stein waehlen, leuchtendes Ende antippen),
// Ziehen vom verdeckten Stapel / Passen, Bot Tim/Lisa legt
// sichtbar selbst, 2D/3D-Ansicht von oben umschaltbar wie
// beim Mensch-Brett (Auswahl gemerkt, Wechsel ohne
// Neuaufbau), kein Flackern (Morph). Vertrag wie Mau-Mau:
// Stein-IDs "a-b" (a,b 0..6), State-View hand/hand_counts/
// chain/left_end/right_end/boneyard_count/phase/legal_moves
// [{tile,side}]/can_draw/can_pass/last_move (oben oder im
// Spiegel st.domino), Zuege place_tile {tile,side:
// "left"|"right"} / draw_tile / pass (POST /:id/action wie
// gehabt, exakte Server-Aktionen aus state.actions werden
// bevorzugt). Genau 6 Spiele, keine anderen. Bisherige 5
// bleiben: Mensch (55), Vier gewinnt (56), Tic-Tac-Toe
// (57), Kniffel (58), Mau-Mau (59).
// Snapshot 59 (KI3, Aufgaben 1321-1330): Mau-Mau komplett neu
// echt als 5. Spiel im Spiele-Raum ohne Stream (Server-Typ
// "mau-mau", Engine KI4): echter Karten-Tisch, eigene Hand als
// Faecher (nur eigene Karten sichtbar), Gegner nur als
// Kartenruecken mit Anzahl, Zieh-/Ablagestapel, Wunschfarbe
// beim Buben, 7er-Strafe/8er-Aussetzen/Ass-nochmal erklaert,
// "Mau!" bei letzter Karte. Vertrag: Karten-IDs
// kreuz/pik/herz/karo + 7/8/9/10/bube/dame/koenig/ass,
// State-View hand/hand_counts/discard_top/discard_count/
// draw_count/current_suit/wished_suit/pending_draw/phase/
// legal_cards/can_draw/can_pass/last_move, Zuege play_card
// {card,wish?} / draw_card / pass (POST /:id/action wie
// gehabt, Server-Aktionen aus state.actions werden bevorzugt).
// Damals genau 5 Spiele, keine anderen. Bisherige 4 blieben.
// Snapshot 58 (KI3, Aufgaben 1221-1230): Hats-Feedback zum
// Mensch-Brett umgesetzt: (1) Flackern beim Wechsel/Polling weg
// (DOM-Morph/Diff statt innerHTML-Neuaufbau, Poll ohne Aenderung
// rendert gar nicht, Ansicht-Wechsel ohne Brett-Neuaufbau),
// (2) Umschalter "3D von oben" / "2D von oben" (Auswahl gemerkt),
// (3) jeder Spieler hat seinen eigenen Wuerfel in seiner Farbe
// (Rot/Blau/Gruen/Gelb) neben Name/Farbe, alle Wurf-Ergebnisse
// sichtbar (auch Bot Tim/Lisa), eigener Wurf animiert.
// (4) Kniffel komplett neu als 4. Spiel (Server-Typ "kniffel",
// Engine KI4): 5 Wuerfel in Farbe des aktiven Spielers/Bots,
// 3 Wuerfe, Behalten antippen, Wertungsblock mit allen 13
// Kategorien, Bot spielt mit. Frontend defensiv gegen die
// Engine-View (mehrere Feld-/Aktions-Schreibweisen, s. Bericht).
// Bisherige 4 Spiele bleiben: Mensch aergere dich nicht
// (Snapshot 55), Vier gewinnt (56), Tic-Tac-Toe (57), Kniffel
// (58). NEU Mau-Mau (59). KEINE anderen Spiele: Liste, Suche,
// Kategorien, Raum-Auswahl, oeffentliche Raeume und lokaler
// Test kennen genau diese fuenf
// Spiele; fremde Live-Eintraege koennen kein sechstes Spiel
// einschleusen. Keine Fake-Daten, Bots klar Bot Tim/Bot Lisa,
// Staerke Standard normal, Bot-Platz uebernehmbar.
// Tic-Tac-Toe-API-Annahme (KI4 baut Backend parallel, Details
// im Bericht): Spiel-ID "tic-tac-toe", Raum wie gehabt ueber
// /api/game-rooms, Zug per POST /:id/action mit
// {action:"place", body:{cell:0..8,row:0..2,column:0..2}}
// bzw. der vom Server in state.actions vorgegebenen Aktion je
// Feld. state.board = 3 Reihen (oben->unten) x 3 Spalten,
// Werte null/"X"/"O" oder Sitz-IDs (Spieler-Index 0 = X und
// beginnt, 1 = O); turn_seat/your_turn/winner/winning_line/
// draw/last_move/legal_cells wie beim Vier-gewinnt-State.
// Die Normalisierung unten nimmt auch cells/grid/flache
// 9er-Listen/Strings, 1/2-Werte und st.ttt-Spiegel an, damit
// kleine Backend-Abweichungen das Brett nicht brechen.
// Vier gewinnt wie Snapshot 56: {action:"drop",
// body:{column:0..6}}, state.board 6x7 null/Sitz-ID.
// Brett-Geometrie (11x11): 40 Lauf-Felder als Kreuz, 4 Haeuser
// in den Ecken (je 4 Plaetze), 4 Zielreihen (je 4 Felder) zur
// Mitte. Engine-Kodierung (game-engine.js, nur gelesen):
// -1 = Haus, 0 = Einstiegsfeld (absolut Spielerindex*10),
// 0-39 = Laufstrecke relativ, 40-43 = Zielfelder, 43 = fertig.
(function () {
  'use strict';
  var CATS = [
    ['all', 'Alle'],
    ['board', 'Brettspiel'],
    ['dice', 'Würfelspiel'],
    ['cards', 'Kartenspiel'],
    ['tiles', 'Legespiel'],
    ['memory', 'Gedächtnisspiel'],
    ['quiz', 'Wissensspiel']
  ];
  var CAT_LABEL = { board: 'Brettspiel', dice: 'Würfelspiel', cards: 'Kartenspiel', tiles: 'Legespiel', memory: 'Gedächtnisspiel', quiz: 'Wissensspiel' };

  var RULES = {
    'tic-tac-toe': 'Abwechselnd ein freies Feld auf dem 3 × 3-Brett antippen und dein Zeichen setzen: X beginnt, dann O. Wer zuerst 3 eigene Zeichen in einer Reihe hat – waagerecht, senkrecht oder schräg – gewinnt, die Gewinn-Linie leuchtet. Ist das Brett voll und keiner hat drei in einer Reihe, ist es unentschieden. Besetzte Felder gehen nicht mehr.',
    'vier-gewinnt': 'Abwechselnd einen Stein in eine der 7 Spalten werfen – er fällt nach unten auf den tiefsten freien Platz (6 Reihen). Wer zuerst 4 eigene Steine in einer Reihe hat – waagerecht, senkrecht oder schräg – gewinnt. Rot beginnt. Ist das Brett voll und keiner hat vier in einer Reihe, ist es unentschieden. Volle Spalten gehen nicht mehr.',
    kniffel: 'Jeder ist reihum dran und hat bis zu 3 Würfe mit 5 Würfeln. Nach jedem Wurf kannst du Würfel antippen, um sie zu behalten – nur die anderen werden neu gewürfelt. Nach dem 3. Wurf (oder früher, wenn du willst) trägst du das Ergebnis in eine freie Kategorie deines Wertungsblocks ein: Einer bis Sechser (Summe dieser Augen, ab 63 Punkten oben gibt es 35 Bonus), Dreierpasch, Viererpasch, Full House (25), Kleine Straße (30), Große Straße (40), Kniffel – fünf gleiche (50) – oder Chance (alle Augen). Jede Kategorie geht nur einmal. Wer am Ende die meisten Punkte hat, gewinnt.',
    'mau-mau': 'Jeder bekommt 5 Karten. Karten ablegen, bis deine Hand leer ist: Lege eine Karte in der Farbe oder mit dem Wert der obersten Ablagekarte – leuchtende Karten in deiner Hand passen gerade, antippen oder hochziehen zum Legen. Passt keine, tippe den Ziehstapel an und ziehe eine Karte. Sonderkarten: 7 heißt, der oder die Nächste zieht 2 Karten (mit eigener 7 kann die Strafe wachsen), 8 heißt, der oder die Nächste setzt aus, Ass heißt, du darfst nochmal legen, und mit einem Buben (aber nicht auf einen Buben) wünschst du dir eine Farbe (Kreuz, Pik, Herz oder Karo), die als Nächstes bedient werden muss – auf einen Buben geht nur die Wunschfarbe. Nach dem Ziehen darfst du nur die gezogene Karte legen oder passen. Hast du nur noch eine Karte, heißt es „Mau!“ – wer zuerst keine Karte mehr hat, gewinnt.',
    domino: 'Jeder bekommt Domino-Steine auf die Hand (zu zweit je 7, zu dritt/viert je 5; nur du siehst deine), der Rest liegt verdeckt als Ziehstapel auf dem Tisch. Wer den höchsten Pasch hat, beginnt und legt ihn als ersten Stein. Reihum legst du einen Stein an die Kette in der Mitte: Die Punkte an deinem Stein müssen zu einem der beiden offenen Enden links oder rechts passen – leuchtende Steine in deiner Hand passen gerade, Stein antippen und dann das leuchtende Ende links oder rechts antippen. Ein Pasch (beide Hälften gleich, z. B. 6–6) liegt quer in der Kette. Passt kein Stein, ziehst du einen Stein nach dem anderen vom verdeckten Stapel, bis einer passt oder der Stapel leer ist – dann heißt es passen. Wer zuerst alle Steine los ist, gewinnt; geht nichts mehr, gewinnt, wer die wenigsten Punkte auf der Hand hat.',
    memory: '24 Karten (12 Paare) liegen verdeckt im Raster auf dem Tisch. Wer dran ist, deckt zwei Karten auf: Tippe eine verdeckte Karte an, sie dreht sich um, dann eine zweite. Zeigen beide dasselbe Motiv, ist es ein Paar – die Karten bleiben offen liegen, du bekommst 10 Punkte und darfst gleich nochmal zwei Karten aufdecken. Passen sie nicht zusammen, drehen sie sich wieder um und der oder die Nächste ist dran – merk dir, wo welche Motive lagen! Sind alle Paare gefunden, gewinnt, wer die meisten Paare hat.',
    quiz: 'Alle beantworten dieselbe Frage gleichzeitig: Du siehst eine Frage mit 4 Antworten (A, B, C, D) und einen Timer. Tippe die Antwort an, die du für richtig hältst, bevor die Zeit abläuft – deine Wahl steht dann fest und kann nicht mehr geändert werden. Richtig gibt Punkte, schnell richtig gibt noch mehr Punkte, falsch oder keine Antwort gibt keine Punkte. Nach jeder Frage zeigt die Auflösung die richtige Antwort und wer was gewählt hat, dann kommt die nächste Frage. Wer nach allen Fragen die meisten Punkte hat, gewinnt.',
    ludo: 'Würfeln und Figuren ziehen: Mit einer 6 kommt eine Figur aus dem Haus aufs farbige Einstiegsfeld, dann geht es im Kreis über die 40 Felder des Kreuzbretts. Wer auf ein Feld mit einer fremden Figur zieht, packt sie und wirft sie zurück in ihr Haus. Auf jeder Seite gibt es einen Safe-Punkt (Schild): Dort und auf den farbigen Startfeldern wird man nicht geworfen. Mehrere eigene Figuren dürfen zusammen auf dem eigenen Farb-Start stehen. Nach einer vollen Runde biegt die Figur in ihre farbige Zielreihe zur Mitte ab. Wer zuerst alle 4 Figuren im Ziel hat, gewinnt. Werfen ist Pflicht: Kannst du eine fremde Figur werfen, musst du das tun – ziehst du stattdessen eine andere Figur oder lässt die Zeit verstreichen, trifft ein Blitz deine eigene Wurf-Figur und sie fliegt zurück ins Haus. Pro Zug (Würfeln und Ziehen) hast du 10 Sekunden, der Countdown ist sichtbar und startet erst, wenn die Animation des vorigen Zugs fertig ist. Ist die Zeit um, macht das System den Zug für dich und zeigt ihn an. Konntest du werfen und hast die Zeit verstreichen lassen, trifft ein Blitz deine eigene Wurf-Figur und sie fliegt zurück nach Hause. Nur bei einer 6 darf man nochmal würfeln. In der Brettmitte steht genau ein passender Würfel in der Farbe des Spielers, der dran ist – er leuchtet magisch in seiner Farbe, rollt mit Zauber-Funken über das Brett und wirft Figuren im Weg nur als Animation um (sie stehen am gleichen Feld wieder auf) und nur der Spieler am Zug kann ihn antippen und würfeln. Die Figuren machen Sprüche und reagieren lustig: bei einer 6, beim Rauskommen, beim Arschtritt, im Ziel und beim Blitz gibt es eine Sprechblase. Alle Animationen laufen nacheinander: erst der eigene Würfel, dann Figur, dann Arschtritt, Flug und Bildschirm-Scherben – der nächste würfelt erst, wenn alles fertig ist, und der 10-s-Countdown startet erst dann. Figuren im Ziel tanzen die ganze Zeit. In der 3D-Ansicht steht das Brett als WebGL-Brett im UE5-Look da (eigene lokale Engine, kein UE5- oder Three.js-Original: Glas, Neon-Licht, Schatten, Reflexion); ohne WebGL oder in 2D-Ansicht läuft dasselbe Spiel als 2D-Brett.'
  };

  // Snapshot 64 (1831-1840): Kurzregel je Spiel fuer die
  // Start-Karten (erste Spiele klar zeigen/erklaeren); die
  // ausfuehrliche Regel bleibt in RULES + Detail-Ansicht.
  var SHORT = {
    ludo: 'Würfeln, mit 6 raus, Figuren ins Ziel bringen – Werfen ist Pflicht (Arschtritt!), 10-s-Countdown pro Zug, sonst Systemzug oder Blitz, Safe-Punkte schützen, Animationen nacheinander, UE5-WebGL-Brett oder 2D-Fallback.',
    'vier-gewinnt': 'Stein in eine Spalte werfen – 4 in einer Reihe gewinnt.',
    'tic-tac-toe': 'X oder O setzen – 3 in einer Reihe gewinnt.',
    kniffel: '5 Würfel, 3 Würfe, Punkte in 13 Kategorien eintragen.',
    'mau-mau': 'Passende Karte ablegen (Farbe oder Wert) – wer zuerst leer ist, gewinnt.',
    domino: 'Stein ans passende Ketten-Ende links oder rechts anlegen.',
    memory: 'Zwei Karten aufdecken und gleiche Paare finden.',
    quiz: 'Frage lesen, 1 von 4 Antworten antippen, bevor der Timer endet.'
  };

  var NOTES = {
    'tic-tac-toe': 'Echtes Brett mit 3 × 3 Feldern: freies Feld antippen, dein X oder O wird mit Animation gezeichnet. Die Gewinn-Linie wird durch die drei Zeichen gezogen und leuchtet, Unentschieden wird ehrlich angezeigt. Oben umschaltbar: 3D von oben oder 2D von oben, deine Auswahl wird gemerkt. Züge und Ergebnis kommen immer vom Server – Bot Tim/Bot Lisa setzt sichtbar selbst und ist klar als Bot erkennbar.',
    'vier-gewinnt': 'Echtes Brett mit 7 Spalten und 6 Reihen: Spalte antippen, der rote oder gelbe Stein fällt mit Animation in die Spalte. Die Gewinnlinie leuchtet, Unentschieden wird ehrlich angezeigt. Oben umschaltbar: 3D von oben oder 2D von oben, deine Auswahl wird gemerkt. Züge und Ergebnis kommen immer vom Server – Bot Tim/Bot Lisa wirft sichtbar selbst ein und ist klar als Bot erkennbar.',
    kniffel: '5 Würfel in der Farbe des Spielers, der gerade dran ist (Rot, Blau, Grün oder Gelb – auch beim Bot). Würfel antippen = behalten, nochmal antippen = wieder mitwürfeln. Der Wertungsblock zeigt alle Spieler nebeneinander, mögliche Punkte stehen an den freien Kategorien. Oben umschaltbar: 3D von oben oder 2D von oben, deine Auswahl wird gemerkt. Würfel-Ergebnisse und Punkte kommen immer vom Server – Bot Tim/Bot Lisa würfelt sichtbar selbst und ist klar als Bot erkennbar.',
    'mau-mau': 'Echter Karten-Tisch: deine Hand als Fächer (nur du siehst deine Karten), Gegner nur als Kartenrücken mit Anzahl, Zieh- und Ablagestapel in der Mitte. Spielbare Karten leuchten und stehen höher. Oben umschaltbar: 3D von oben oder 2D von oben, deine Auswahl wird gemerkt. Karten und Züge kommen immer vom Server – Bot Tim/Bot Lisa legt sichtbar selbst und ist klar als Bot erkennbar.',
    domino: 'Echter Domino-Tisch: Steine mit Punkten, deine Hand unten (nur du siehst sie), Gegner nur als Stein-Rücken mit Anzahl, die Kette liegt auf dem Tisch und die beiden offenen Enden leuchten, wenn dein gewählter Stein dort passt. Oben umschaltbar: 3D von oben oder 2D von oben, deine Auswahl wird gemerkt. Steine und Züge kommen immer vom Server – Bot Tim/Bot Lisa legt sichtbar selbst und ist klar als Bot erkennbar.',
    memory: 'Echter Memory-Tisch: verdeckte Karten im Raster, antippen dreht sie mit Flip-Animation um. Gefundene Paare bleiben offen und geben Punkte, falsche Paare drehen sich zurück und der Zug wechselt. Oben umschaltbar: 3D von oben oder 2D von oben, deine Auswahl wird gemerkt. Karten und Züge kommen immer vom Server – Bot Tim/Bot Lisa deckt sichtbar selbst auf und ist klar als Bot erkennbar.',
    quiz: 'Frage-Karte mit 4 farbigen Antworten A–D und sichtbarem Timer-Balken: Antwort antippen, sie leuchtet als deine Wahl, in der Auflösung wird die richtige Antwort grün und du siehst, wer was gewählt hat (auch Bot Tim/Bot Lisa). Oben umschaltbar: 3D von oben oder 2D von oben, deine Auswahl wird gemerkt. Fragen, Timer und Punkte kommen immer vom Server – Bot Tim/Bot Lisa antwortet sichtbar selbst und ist klar als Bot erkennbar.',
    ludo: 'Echtes Kreuzbrett wie auf dem Tisch: 4 Häuser in den Ecken, 40 Felder Laufstrecke, 4 Zielreihen zur Mitte. Jeder würfelt selbst, wenn er dran ist – Bot Tim/Bot Lisa würfelt sichtbar selbst. Würfel-Ergebnis und Züge kommen immer vom Server. Sichtbarer 10-s-Countdown pro Zug, Werfen ist Pflicht: Zeit um = Systemzug, Wurf verpasst = Blitz trifft die eigene Figur und sie fliegt nach Hause. Beim Werfen tritt die Figur die andere per Arschtritt ins Haus und der Bildschirm zerbricht in fallende Scherben.'
  };

  // Suche: Auch „Ludo“ findet Mensch ärgere dich nicht.
  var ALIASES = {
    'tic-tac-toe': 'tic tac toe tictactoe drei gewinnt kreuz kreis x o brettspiel felder reihe',
    'vier-gewinnt': 'vier gewinnt connect four 4 gewinnt steine spalten reihen rot gelb brettspiel',
    kniffel: 'kniffel yahtzee wuerfelspiel wuerfel fuenf pasch full house strasse chance wertungsblock',
    'mau-mau': 'mau mau maumau kartenspiel karten kreuz pik herz karo bube dame koenig ass wunschfarbe sieben acht',
    domino: 'domino steine legen kette punkte pasch doppel sechs legespiel anlegen links rechts ziehen passen',
    memory: 'memory gedächtnisspiel gedaechtnis karten paare paar finden merken aufdecken umdrehen motiv motive raster',
    quiz: 'quiz wissensspiel wissen fragen antworten vier antworten timer punkte raten allgemeinwissen',
    ludo: 'ludo mensch aergere dich nicht brettspiel wuerfel figuren haus ziel'
  };

  // ---- Mensch-ärgere-dich-nicht-Geometrie (11x11-Kreuz) ----
  var PLAYER_COLORS = ['#ff2e55', '#2255ff', '#1fae4e', '#f5b800'];
  var LUDO_COLOR_NAMES = ['Rot', 'Blau', 'Grün', 'Gelb'];
  // Snapshot 58: Eigene 3D-Spielfigur, original in CSS gebaut
  // (keine fremden Bilder/Assets). Form-Recherche: Der
  // klassische Mensch-aergere-dich-nicht-Poeppel ist ein
  // Halma-Kegel - runder Kopf zum Greifen, schmaler Hals/Kragen,
  // kegelfoermiger Koerper, breiter runder Fuss, Hoehe ca.
  // 1,8-2x Fussdurchmesser; urspruenglich bemalte Holzkegel,
  // heute Kunststoff in Rot/Blau/Gruen/Gelb. Genau diese Form
  // hier: Kopf + Kragen + Kegel + Fuss + Schatten + Glanz,
  // in Spielerfarbe (--pawn).
  function pawnHtml(colorIdx) {
    // 118: NaN-Index ergab --pawn:undefined (Figur farblos)
    var c = PLAYER_COLORS[Number.isInteger(colorIdx)
      ? ((colorIdx % 4) + 4) % 4 : 0];
    return '<span class="pawn3d person85" style="--pawn:' + c + '" aria-hidden="true">' +
      '<span class="pawn-shadow"></span><span class="pawn-leg pawn-leg-l"></span>' +
      '<span class="pawn-leg pawn-leg-r"></span><span class="pawn-base"></span>' +
      '<span class="pawn-body"></span><span class="pawn-arm pawn-arm-l"></span>' +
      '<span class="pawn-arm pawn-arm-r"></span><span class="pawn-collar"></span>' +
      '<span class="pawn-head"></span></span>';
  }
  // Snapshot 85 (Hats): neues besseres App-Logo fuer die
  // Mensch-Mitte - eigene Flamme mit F darin, als SVG gebaut
  // (kein Emoji, keine fremden Assets): Flamme in Flivanto-
  // Verlauf Gelb->Pink->Lila, weisses F als Negativform,
  // kleiner Funke. suffix macht die Gradient-ID je Einsatz
  // eindeutig (Brett + Vorschau stehen gleichzeitig im DOM).
  function flivantoFlameLogo85(suffix) {
    var gid = 'flivantoFlame85-' + suffix;
    return '<svg class="flivanto-logo85" viewBox="0 0 64 64" ' +
      'aria-hidden="true" focusable="false">' +
      '<defs><linearGradient id="' + gid + '" x1="0" y1="1" x2="1" y2="0">' +
      '<stop offset="0" stop-color="#ffb300"/>' +
      '<stop offset=".55" stop-color="#ff2e55"/>' +
      '<stop offset="1" stop-color="#7b2bff"/></linearGradient></defs>' +
      '<path fill="url(#' + gid + ')" d="M33.5 2.5c1.2 7.5 4.6 11.8 8.6 16.2' +
      'C47 24.2 51 29.4 51 37a18.5 18.5 0 1 1-37 0c0-6.8 3.4-11.6 7.2-16.4' +
      '2.3-2.9 4.6-5.9 6.1-9.6.7 3.8 2.3 6.7 5 8.9-.4-5.7.1-11.7 1.2-17.4Z"/>' +
      '<path fill="#fff" d="M25.5 23h17l-2.1 6.2h-7.7v4.6h8.3l-2 6h-6.3v12.4' +
      'h-7.2Z"/>' +
      '<circle cx="50.5" cy="12.5" r="3.1" fill="#ffb300"/>' +
      '<circle cx="13.5" cy="18" r="2.2" fill="#ff2e88"/></svg>';
  }
  // 40 Lauf-Felder im Uhrzeigersinn. Einstiegsfelder:
  // Rot [0,4], Blau [6,0], Grün [10,6], Gelb [4,10] (Index 0/10/20/30).
  var LUDO_TRACK = [[0,4],[1,4],[2,4],[3,4],[4,4],[4,3],[4,2],[4,1],[4,0],[5,0],
    [6,0],[6,1],[6,2],[6,3],[6,4],[7,4],[8,4],[9,4],[10,4],[10,5],
    [10,6],[9,6],[8,6],[7,6],[6,6],[6,7],[6,8],[6,9],[6,10],[5,10],
    [4,10],[4,9],[4,8],[4,7],[4,6],[3,6],[2,6],[1,6],[0,6],[0,5]];
  // Zielreihen: Position 40-43, von aussen zur Mitte [5,5].
  var LUDO_HOME = [
    [[1,5],[2,5],[3,5],[4,5]],
    [[5,1],[5,2],[5,3],[5,4]],
    [[9,5],[8,5],[7,5],[6,5]],
    [[5,9],[5,8],[5,7],[5,6]]
  ];
  // Haus-Plaetze in den Ecken (Position -1), je 4 Figuren.
  var LUDO_HOUSE = [
    [[0.85,0.85],[2.35,0.85],[0.85,2.35],[2.35,2.35]],
    [[7.85,0.85],[9.35,0.85],[7.85,2.35],[9.35,2.35]],
    [[7.85,7.85],[9.35,7.85],[7.85,9.35],[9.35,9.35]],
    [[0.85,7.85],[2.35,7.85],[0.85,9.35],[2.35,9.35]]
  ];
  function ludoXY(playerIdx, pos, tokenIdx) {
    // Snapshot 100: kaputte Position (-2, 3.5, 'x') ergab
    // negativen/Float-Index -> undefined.slice() = Absturz.
    var pi = ((Math.floor(playerIdx) % 4) + 4) % 4;
    if (!Number.isInteger(pi)) pi = 0;
    var ti = Number.isInteger(tokenIdx) ? ((tokenIdx % 4) + 4) % 4 : 0;
    if (!Number.isInteger(pos) || pos < -1) pos = -1;
    if (pos > 43) pos = 43;
    if (pos === -1) return LUDO_HOUSE[pi][ti].slice();
    if (pos >= 40) return LUDO_HOME[pi][Math.min(3, pos - 40)].slice();
    return LUDO_TRACK[(pi * 10 + pos) % 40].slice();
  }
  function ludoPct(xy) { return [(xy[0] + 0.5) * 100 / 11, (xy[1] + 0.5) * 100 / 11]; }
  // Snapshot 86: Safe-Punkt je Seite (absolut 5/15/25/35, wie
  // Engine LUDO.safe_points) + Farb-Startfelder 0/10/20/30 sind
  // nicht werfbar; dort duerfen mehrere Figuren zusammen stehen.
  var LUDO_SAFE86 = [5, 15, 25, 35];
  var LUDO_START86 = [0, 10, 20, 30];
  function ludoAbs86(playerIdx, pos) {
    if (pos == null || pos < 0 || pos >= 40) return null;
    return ((((playerIdx % 4) + 4) % 4) * 10 + pos) % 40;
  }
  function ludoSafeKind86(playerIdx, pos) {
    var abs = ludoAbs86(playerIdx, pos);
    if (abs == null) return null;
    if (LUDO_SAFE86.indexOf(abs) >= 0) return 'safe';
    if (LUDO_START86.indexOf(abs) >= 0) return 'start';
    return null;
  }
  // Gruppenplatz je Figur auf einem Feld (Start/Safe): jede
  // Figur bekommt einen eigenen Platz, keine liegt exakt auf
  // einer anderen (bis 16 Figuren auf einem Safe-Punkt).
  function ludoStackOffset86(n, idx) {
    // 118: Index ausserhalb ergab undefined = Crash beim
    // Stapeln (off[0] von undefined).
    n = Math.max(0, Math.min(16, Math.floor(Number(n)) || 0));
    idx = Math.max(0, Math.min(Math.max(0, n - 1),
      Math.floor(Number(idx)) || 0));
    if (n <= 1) return [0, 0];
    if (n === 2) return [idx ? 0.23 : -0.23, 0.02];
    if (n === 3) return [[-0.24, 0.17], [0.24, 0.17], [0, -0.2]][idx];
    if (n === 4)
      return [[-0.24, -0.2], [0.24, -0.2], [-0.24, 0.23], [0.24, 0.23]][idx];
    var cols = n <= 9 ? 3 : 4, rows = Math.ceil(n / cols);
    var gap = cols === 3 ? 0.31 : 0.25;
    return [((idx % cols) - (cols - 1) / 2) * gap,
      (Math.floor(idx / cols) - (rows - 1) / 2) * gap * 1.05];
  }

  // Vorschau: das echte Kreuzbrett in klein (reine Anzeige,
  // kein Spielstand, keine Figuren eines echten Spiels).
  function ludoPreview() {
    var html = '<div class="pv-ludo" aria-hidden="true"><span class="pv-ludo-cross"></span>';
    for (var pi = 0; pi < 4; pi++)
      html += '<span class="pv-ludo-house house-' + pi + '" style="background:' +
        playerColor100(pi) + '33;border-color:' + playerColor100(pi) + '"></span>';
    LUDO_TRACK.forEach(function (xy, i) {
      var pct = ludoPct(xy), start = i % 10 === 0, safe = LUDO_SAFE86.indexOf(i) >= 0;
      html += '<span class="pv-ludo-field' + (start ? ' start' : '') + (safe ? ' safe85' : '') + '" style="left:' +
        pct[0] + '%;top:' + pct[1] + '%' +
        (start ? ';background:' + PLAYER_COLORS[i / 10] : '') + '">' + (safe ? '🛡️' : '') + '</span>';
    });
    LUDO_HOME.forEach(function (row, pi2) {
      row.forEach(function (xy) {
        var pct = ludoPct(xy);
        html += '<span class="pv-ludo-field home" style="left:' + pct[0] + '%;top:' +
          pct[1] + '%;background:' + PLAYER_COLORS[pi2] + '"></span>';
      });
    });
    for (var pj = 0; pj < 4; pj++) for (var ti = 0; ti < 4; ti++) {
      var hp = ludoPct(LUDO_HOUSE[pj][ti]);
      html += '<span class="pv-ludo-token" style="left:' + hp[0] + '%;top:' + hp[1] +
        '%">' + pawnHtml(pj) + '</span>';
    }
    // 130 Nachpruefung 23:24: Vorschau wie Spiel - genau
    // EIN Zauber-Wuerfel in der Brettmitte, keine Haus-
    // Wuerfel an den Ecken.
    return html + '<span class="pv-ludo-center"><span class="pv-ludo-logo">' +
      flivantoFlameLogo85('pv') + '</span></span>' +
      '<span class="pv-ludo-die130">' + dicePips104(6) + '</span></div>' +
      '<p class="pv-cap">Das echte Brett: 4 Häuser in den Ecken, Kreuz-Laufstrecke mit 40 Feldern, ' +
      'farbige Einstiegsfelder und Zielreihen zur Mitte. In der Mitte leuchtet genau ein ' +
      'Zauber-Würfel in der Farbe des Spielers am Zug. Mit einer 6 kommt eine Figur raus.</p>';
  }

  // ---- Vier gewinnt (Snapshot 56): 7 Spalten x 6 Reihen ----
  // Spieler-Index 0 = Rot (beginnt), 1 = Gelb. Brett immer als
  // 6 Reihen oben->unten x 7 Spalten, Zelle null | 0 | 1.
  var C4_COLS = 7, C4_ROWS = 6;
  var C4_COLORS = ['#ff2e55', '#ffd60a'];
  var C4_NAMES = ['Rot', 'Gelb'];
  function c4CellValue(v, players) {
    if (v == null || v === '' || v === '.' || v === false) return null;
    if (typeof v === 'object')
      return c4CellValue(v.seat != null ? v.seat
        : v.player != null ? v.player
        : v.color != null ? v.color : v.value, players);
    // Snapshot 63: Sitz-Lookup zuerst - Sitz-IDs "0"/"1"/"2" sind
    // echte Sitze, keine Kurzcodes.
    var idx = (players || []).findIndex(function (pl) {
      return pl && String(pl.seat) === String(v);
    });
    if (idx === 0 || idx === 1) return idx;
    if (v === 0 || v === '0') return null;
    if (v === 1 || v === '1') return 0;
    if (v === 2 || v === '2') return 1;
    var t = String(v).toLowerCase();
    if (t === 'red' || t === 'rot' || t === 'r') return 0;
    if (t === 'yellow' || t === 'gelb' || t === 'y' || t === 'g') return 1;
    return null;
  }
  function c4EmptyBoard() {
    var b = [];
    for (var r = 0; r < C4_ROWS; r++) b.push([null, null, null, null, null, null, null]);
    return b;
  }
  // Tolerante Board-Normalisierung (siehe API-Annahme oben):
  // board/grid/field = 6x7 oben->unten, columns = 7 Spalten
  // (unten->oben angenommen, Schwerkraft-Heuristik korrigiert
  // oben->unten), cells/flat = 42 Werte reihenweise oben->unten.
  function normalizeC4Board(st) {
    var board = c4EmptyBoard();
    if (!st || typeof st !== 'object') return board;
    var players = Array.isArray(st.players) ? st.players : [];
    var src = st.board != null ? st.board
      : st.vier && st.vier.board != null ? st.vier.board
      : st.grid != null ? st.grid
      : st.field != null ? st.field
      : st.columns != null ? st.columns
      : st.cells != null ? st.cells : null;
    if (typeof src === 'string') { // z. B. "......./......." oder 42 Zeichen
      src = src.split(/[\/|\n]/).filter(function (x) { return x.length; });
      if (src.length === 1 && src[0].length === 42) {
        var flatS = src[0].split('');
        src = [];
        for (var fr = 0; fr < C4_ROWS; fr++) src.push(flatS.slice(fr * 7, fr * 7 + 7));
      } else src = src.map(function (row) { return row.split(''); });
    }
    if (!Array.isArray(src)) return board;
    var r, c;
    if (src.length === 42 && !Array.isArray(src[0])) {
      for (r = 0; r < C4_ROWS; r++) for (c = 0; c < C4_COLS; c++)
        board[r][c] = c4CellValue(src[r * 7 + c], players);
      return board;
    }
    var isColumns = src.length === C4_COLS && src.every(function (x) {
      return Array.isArray(x) && x.length === C4_ROWS;
    }) && (st.columns != null || src.length !== C4_ROWS);
    if (isColumns) {
      var firstFilled = 0, lastFilled = 0;
      src.forEach(function (col) {
        if (c4CellValue(col[0], players) != null) firstFilled++;
        if (c4CellValue(col[C4_ROWS - 1], players) != null) lastFilled++;
      });
      // Unten->oben: Index 0 ist der Boden (meist gefuellt).
      // Oben->unten: letzter Index ist der Boden.
      var bottomFirst = firstFilled >= lastFilled;
      for (c = 0; c < C4_COLS; c++) for (r = 0; r < C4_ROWS; r++)
        board[r][c] = c4CellValue(src[c][bottomFirst ? C4_ROWS - 1 - r : r], players);
      return board;
    }
    for (r = 0; r < Math.min(C4_ROWS, src.length); r++) {
      var row = Array.isArray(src[r]) ? src[r] : [];
      for (c = 0; c < Math.min(C4_COLS, row.length); c++)
        board[r][c] = c4CellValue(row[c], players);
    }
    return board;
  }
  function c4LandingRow(board, col) {
    // 122: Bruch-Spalte/kaputtes Brett crashte (board[r]
    // undefined), Integer + Zeilen-Check.
    if (!Number.isInteger(col) || col < 0 || col >= C4_COLS)
      return -1;
    for (var r = C4_ROWS - 1; r >= 0; r--)
      if (!Array.isArray(board && board[r]) ||
          board[r][col] == null) return r;
    return -1; // Spalte voll
  }
  function c4WinningLine(board) {
    var dirs = [[0, 1], [1, 0], [1, 1], [1, -1]];
    for (var r = 0; r < C4_ROWS; r++) for (var c = 0; c < C4_COLS; c++) {
      var v = Array.isArray(board && board[r])
        ? board[r][c] : null; // 122 kaputtes Brett
      if (v == null) continue;
      for (var d = 0; d < dirs.length; d++) {
        var line = [[r, c]], ok = true;
        for (var k = 1; k < 4; k++) {
          var rr = r + dirs[d][0] * k, cc = c + dirs[d][1] * k;
          if (rr < 0 || rr >= C4_ROWS || cc < 0 || cc >= C4_COLS ||
              !Array.isArray(board[rr]) ||
              board[rr][cc] !== v) { ok = false; break; }
          line.push([rr, cc]);
        }
        if (ok) return line;
      }
    }
    return null;
  }
  // Gewinnlinie vom Server (verschiedene Formen) oder ehrlich
  // aus dem Brett abgeleitet (nur Anzeige/Leuchten, der Server
  // entscheidet Gewinner und Spielende).
  function normalizeC4WinLine(st, board) {
    var raw = st && (st.winning_line || st.winner_line || st.win_line ||
      st.winning_cells || st.line ||
      (st.vier && st.vier.winning_line));
    if (raw && !Array.isArray(raw) && Array.isArray(raw.cells)) raw = raw.cells;
    if (Array.isArray(raw) && raw.length >= 4) {
      var line = raw.slice(0, 4).map(function (cell) {
        if (Array.isArray(cell)) return [numOrNull123(cell[0]), numOrNull123(cell[1])]; // 124
        if (cell && typeof cell === 'object') {
          var row = cell.row != null ? cell.row : cell.r != null ? cell.r : cell.y;
          var col = cell.col != null ? cell.col
            : cell.column != null ? cell.column : cell.c != null ? cell.c : cell.x;
          return [numOrNull123(row), numOrNull123(col)]; // 124
        }
        var n = numOrNull123(cell);
        return Number.isInteger(n) && n >= 0 && n < 42
          ? [Math.floor(n / 7), n % 7] : [NaN, NaN];
      });
      // 122: Bruch-Koordinaten (0.5) bestanden den Bereich
      // und crashen an board[0.5]; nur Integer + echtes Brett.
      var valid = Array.isArray(board) && line.every(function (cell) {
        return Number.isInteger(cell[0]) && cell[0] >= 0 &&
          cell[0] < C4_ROWS && Number.isInteger(cell[1]) &&
          cell[1] >= 0 && cell[1] < C4_COLS &&
          Array.isArray(board[cell[0]]) &&
          board[cell[0]][cell[1]] != null;
      }) && line.every(function (cell) {
        return board[cell[0]][cell[1]] === board[line[0][0]][line[0][1]];
      });
      if (valid) return line;
    }
    return c4WinningLine(board);
  }
  function c4IsDraw(st, board, winLine) {
    if (st && (st.draw || st.is_draw || st.drawn || st.result === 'draw' ||
        (st.vier && st.vier.draw))) return true;
    return !winLine && Array.isArray(board) &&
      board.length === C4_ROWS && board.every(function (row) {
        return Array.isArray(row) && row.length === C4_COLS &&
          row.every(function (v) { return v != null; });
      });
  }
  function c4LastMove(st, board) {
    var raw = st && (st.last_move || st.lastMove || st.last_drop || st.last_column ||
      (st.vier && st.vier.last_move));
    if (raw == null) return null;
    var row = null, col = null;
    if (Array.isArray(raw)) { row = numOrNull123(raw[0]); col = numOrNull123(raw[1]); } // 124
    else if (typeof raw === 'object') {
      col = raw.column != null ? raw.column : raw.col != null ? raw.col : raw.x;
      row = raw.row != null ? raw.row : raw.r != null ? raw.r : raw.y;
      col = col == null ? null : numOrNull123(col);
      row = row == null ? null : numOrNull123(row);
    } else col = numOrNull123(raw);
    // 122: row=null (nur Spalte bekannt, Altbestand/
    // last_column) bestand >=0/<6 und crashte an
    // board[null]; Bruch-Koordinaten ebenso. Nur Integer.
    if (!Number.isInteger(col) || col < 0 || col >= C4_COLS)
      return null;
    if (!Array.isArray(board)) return null;
    if (!Number.isInteger(row) || row < 0 || row >= C4_ROWS) {
      // Nur Spalte bekannt: oberster Stein dieser Spalte.
      row = -1;
      for (var r = 0; r < C4_ROWS; r++)
        if (Array.isArray(board[r]) && board[r][col] != null) {
          row = r; break; }
      if (row < 0) return null;
    }
    return !Array.isArray(board[row]) ||
      board[row][col] == null ? null : [row, col];
  }
  // Server-Aktion fuer eine Spalte finden; sonst angenommene
  // Standard-Aktion {id:"drop", body:{column}} (Bericht).
  function c4ActionForColumn(actions, col) {
    var list = (Array.isArray(actions) ? actions.slice(0, 64) : []).map(function (a) { // 124
      return typeof a === 'string' ? { id: a } : a;
    }).filter(Boolean);
    var exact = list.find(function (a) {
      var b = a.body || {};
      var v = b.column != null ? b.column : b.col != null ? b.col : b.x;
      return v != null && numOrNull123(v) === col; // 124
    });
    if (exact) return exact;
    var generic = list.find(function (a) {
      return ['drop', 'move', 'column', 'play', 'vier-gewinnt', 'throw']
        .indexOf(a.id) >= 0 && !(a.body && (a.body.column != null ||
          a.body.col != null || a.body.x != null));
    });
    if (generic)
      return { id: generic.id, label: generic.label,
        body: Object.assign({}, generic.body || {}, { column: col }) };
    return { id: 'drop', label: 'Stein in Spalte ' + (col + 1) + ' werfen',
      body: { column: col } };
  }
  // Vorschau: echtes 7x6-Brett in klein (reine Anzeige mit
  // Beispiel-Steinen, kein Spielstand eines echten Spiels).
  function c4Preview() {
    var demo = [
      [null, null, null, null, null, null, null],
      [null, null, null, null, null, null, null],
      [null, null, null, 0, null, null, null],
      [null, null, 0, 1, null, null, null],
      [null, 0, 1, 1, 0, null, null],
      [0, 1, 1, 0, 1, 0, null]
    ];
    var html = '<div class="pv-c4" aria-hidden="true">';
    demo.forEach(function (row) {
      row.forEach(function (v) {
        html += '<span class="pv-c4-cell">' + (v == null ? ''
          : '<span class="pv-c4-disc ' + (v === 0 ? 'red' : 'yellow') + '"></span>') +
          '</span>';
      });
    });
    return html + '</div>' +
      '<p class="pv-cap">Das echte Brett: 7 Spalten × 6 Reihen, Rot gegen Gelb. ' +
      'Spalte antippen – der Stein fällt nach unten. Vier in einer Reihe gewinnt.</p>';
  }
  // ---- Tic-Tac-Toe (Snapshot 57): echtes 3x3-Brett, X/O ----
  // Spieler-Index 0 = X (beginnt), 1 = O. Brett immer als
  // 3 Reihen oben->unten x 3 Spalten, Zelle null | 0 | 1.
  // Feld-Index 0..8 reihenweise (0 oben links, 8 unten rechts).
  var TTT_SIZE = 3;
  var TTT_MARKS = ['X', 'O'];
  var TTT_COLORS = ['#ff2e88', '#22c8ff'];
  var TTT_LINES = [[0, 1, 2], [3, 4, 5], [6, 7, 8],
    [0, 3, 6], [1, 4, 7], [2, 5, 8], [0, 4, 8], [2, 4, 6]];
  var TTT_CELL_NAMES = ['oben links', 'oben Mitte', 'oben rechts',
    'Mitte links', 'Mitte', 'Mitte rechts',
    'unten links', 'unten Mitte', 'unten rechts'];
  // Zeichen je Spieler-Index: Standard X/O. Nur wenn der Server
  // es ausdruecklich anders sagt (st.marks/symbols oder
  // players[i].mark/symbol), wird getauscht – nie geraten.
  function tttMarks(st, players) {
    var raw = st && (st.marks || st.symbols ||
      (st.ttt && (st.ttt.marks || st.ttt.symbols)) ||
      (st.tic_tac_toe && (st.tic_tac_toe.marks || st.tic_tac_toe.symbols)));
    function normMark(v) {
      var t = cleanText99(v).trim().toUpperCase(); // 123 {toString:0} warf
      return t === 'X' || t === '✕' || t === '✖' || t === '×' ? 'X'
        : t === 'O' || t === '○' || t === '⭕' || t === '0' ? 'O' : null;
    }
    if (Array.isArray(raw) && raw.length >= 2) {
      // ['X','O'] oder Engine-Form [{seat,symbol}, {seat,symbol}]
      var a = normMark(raw[0] && typeof raw[0] === 'object'
        ? raw[0].symbol || raw[0].mark : raw[0]);
      var b = normMark(raw[1] && typeof raw[1] === 'object'
        ? raw[1].symbol || raw[1].mark : raw[1]);
      if (a && b && a !== b) return [a, b];
    }
    if (raw && typeof raw === 'object' && players && players.length >= 2) {
      var m0 = normMark(raw[players[0].seat]), m1 = normMark(raw[players[1].seat]);
      if (m0 && m1 && m0 !== m1) return [m0, m1];
    }
    if (players && players.length >= 2) {
      var p0 = normMark(players[0].mark || players[0].symbol);
      var p1 = normMark(players[1].mark || players[1].symbol);
      if (p0 && p1 && p0 !== p1) return [p0, p1];
      if (p0) return [p0, p0 === 'X' ? 'O' : 'X'];
      if (p1) return [p1 === 'X' ? 'O' : 'X', p1];
    }
    return TTT_MARKS.slice();
  }
  function tttCellValue(v, players, marks) {
    if (v == null || v === '' || v === 0 ||
        v === '.' || v === '-' || v === '_' || v === false) return null;
    if (typeof v === 'object')
      return tttCellValue(v.seat != null ? v.seat
        : v.player != null ? v.player
        : v.mark != null ? v.mark
        : v.symbol != null ? v.symbol : v.value, players, marks);
    if (v === 1 || v === '1') return 0;
    if (v === 2 || v === '2') return 1;
    var t = String(v).trim().toUpperCase();
    if (t === 'X' || t === '✕' || t === '✖' || t === '×')
      return marks && marks[0] === 'O' ? 1 : 0;
    if (t === 'O' || t === '○' || t === '⭕' || t === '0')
      return marks && marks[0] === 'O' ? 0 : 1;
    var idx = (players || []).findIndex(function (pl) {
      return pl && String(pl.seat) === String(v);
    });
    return idx === 0 || idx === 1 ? idx : null;
  }
  function tttEmptyBoard() {
    return [[null, null, null], [null, null, null], [null, null, null]];
  }
  // Tolerante Board-Normalisierung (siehe API-Annahme oben):
  // board/grid/field = 3x3 oben->unten, cells/flat = 9 Werte
  // reihenweise, String = 9 Zeichen oder 3 Zeilen, st.ttt-/
  // st.tic_tac_toe-Spiegel wie bei Vier gewinnt.
  function normalizeTttBoard(st) {
    var board = tttEmptyBoard();
    if (!st || typeof st !== 'object') return board;
    var players = Array.isArray(st.players) ? st.players : [];
    var marks = tttMarks(st, players);
    var nest = st.ttt || st.tic_tac_toe || st.tictactoe || null;
    var src = st.board != null ? st.board
      : nest && nest.board != null ? nest.board
      : st.grid != null ? st.grid
      : st.field != null ? st.field
      : st.cells != null ? st.cells
      : nest && nest.cells != null ? nest.cells : null;
    if (typeof src === 'string') {
      var rows = src.split(/[\/|,\n]/).filter(function (x) { return x.length; });
      if (rows.length === 1 && rows[0].length === 9) {
        var flatS = rows[0].split('');
        src = [flatS.slice(0, 3), flatS.slice(3, 6), flatS.slice(6, 9)];
      } else src = rows.map(function (row) { return row.split(''); });
    }
    if (!Array.isArray(src)) return board;
    var r, c;
    if (src.length === 9 && !Array.isArray(src[0])) {
      for (r = 0; r < 3; r++) for (c = 0; c < 3; c++)
        board[r][c] = tttCellValue(src[r * 3 + c], players, marks);
      return board;
    }
    for (r = 0; r < Math.min(3, src.length); r++) {
      var row = Array.isArray(src[r]) ? src[r]
        : typeof src[r] === 'string' ? src[r].split('') : [];
      for (c = 0; c < Math.min(3, row.length); c++)
        board[r][c] = tttCellValue(row[c], players, marks);
    }
    return board;
  }
  // Gewinn-Linie als [[r,c] x3] oder null (nur Anzeige/Leuchten,
  // der Server entscheidet Gewinner und Spielende).
  function tttWinningLine(board) {
    var cellAt122 = function (cell) { // 122 kaputtes Brett
      var row = Array.isArray(board)
        ? board[Math.floor(cell / 3)] : null;
      return Array.isArray(row) ? row[cell % 3] : null;
    };
    for (var i = 0; i < TTT_LINES.length; i++) {
      var line = TTT_LINES[i];
      var v = cellAt122(line[0]);
      if (v == null) continue;
      if (line.every(function (cell) {
        return cellAt122(cell) === v;
      }))
        return line.map(function (cell) {
          return [Math.floor(cell / 3), cell % 3];
        });
    }
    return null;
  }
  function normalizeTttWinLine(st, board) {
    var nest = st && (st.ttt || st.tic_tac_toe || st.tictactoe);
    var raw = st && (st.winning_line || st.winner_line || st.win_line ||
      st.winning_cells || st.line ||
      (nest && (nest.winning_line || nest.line)));
    if (raw && !Array.isArray(raw) && Array.isArray(raw.cells)) raw = raw.cells;
    if (Array.isArray(raw) && raw.length >= 3) {
      var line = raw.slice(0, 3).map(function (cell) {
        if (Array.isArray(cell)) return [numOrNull123(cell[0]), numOrNull123(cell[1])]; // 124
        if (cell && typeof cell === 'object') {
          var row = cell.row != null ? cell.row : cell.r != null ? cell.r : cell.y;
          var col = cell.col != null ? cell.col
            : cell.column != null ? cell.column : cell.c != null ? cell.c : cell.x;
          if (row == null && col == null &&
              (cell.cell != null || cell.index != null)) {
            var n0 = numOrNull123(cell.cell != null ? cell.cell : cell.index); // 124
            return Number.isInteger(n0) && n0 >= 0 && n0 < 9
              ? [Math.floor(n0 / 3), n0 % 3] : [NaN, NaN];
          }
          return [numOrNull123(row), numOrNull123(col)]; // 124
        }
        var n = numOrNull123(cell);
        return Number.isInteger(n) && n >= 0 && n < 9
          ? [Math.floor(n / 3), n % 3] : [NaN, NaN];
      });
      // 122: s. normalizeC4WinLine (Bruch-Koordinaten).
      var valid = Array.isArray(board) && line.every(function (cell) {
        return Number.isInteger(cell[0]) && cell[0] >= 0 &&
          cell[0] < 3 && Number.isInteger(cell[1]) &&
          cell[1] >= 0 && cell[1] < 3 &&
          Array.isArray(board[cell[0]]) &&
          board[cell[0]][cell[1]] != null;
      }) && line.every(function (cell) {
        return board[cell[0]][cell[1]] === board[line[0][0]][line[0][1]];
      });
      if (valid) return line;
    }
    return tttWinningLine(board);
  }
  function tttIsDraw(st, board, winLine) {
    var nest = st && (st.ttt || st.tic_tac_toe || st.tictactoe);
    if (st && (st.draw || st.is_draw || st.drawn || st.result === 'draw' ||
        (nest && nest.draw))) return true;
    return !winLine && Array.isArray(board) &&
      board.length === 3 && board.every(function (row) {
        return Array.isArray(row) && row.length === 3 &&
          row.every(function (v) { return v != null; });
      });
  }
  function tttLastMove(st, board) {
    var nest = st && (st.ttt || st.tic_tac_toe || st.tictactoe);
    var raw = st && (st.last_move || st.lastMove || st.last_cell ||
      (nest && (nest.last_move || nest.last_cell)));
    if (raw == null) return null;
    var row = null, col = null;
    if (Array.isArray(raw)) { row = numOrNull123(raw[0]); col = numOrNull123(raw[1]); } // 124
    else if (typeof raw === 'object') {
      col = raw.column != null ? raw.column : raw.col != null ? raw.col : raw.x;
      row = raw.row != null ? raw.row : raw.r != null ? raw.r : raw.y;
      if (row == null && col == null && (raw.cell != null || raw.index != null)) {
        var n = numOrNull123(raw.cell != null ? raw.cell : raw.index); // 124
        if (Number.isInteger(n) && n >= 0 && n < 9) {
          row = Math.floor(n / 3); col = n % 3;
        }
      } else {
        col = col == null ? null : numOrNull123(col);
        row = row == null ? null : numOrNull123(row);
      }
    } else {
      var n2 = numOrNull123(raw); // 124
      if (Number.isInteger(n2) && n2 >= 0 && n2 < 9) {
        row = Math.floor(n2 / 3); col = n2 % 3;
      }
    }
    // 122: row/col null oder Bruch crashte an board[null]
    // bzw. board[0.5] (s. c4LastMove); nur Integer.
    if (!Number.isInteger(row) || row < 0 || row >= 3 ||
        !Number.isInteger(col) || col < 0 || col >= 3 ||
        !Array.isArray(board) || !Array.isArray(board[row]))
      return null;
    return board[row][col] == null ? null : [row, col];
  }
  // Erlaubte Felder vom Server (legal_cells/legal_moves), sonst
  // alle freien Felder. Rueckgabe immer Feld-Indizes 0..8.
  function tttLegalCells(st, board) {
    var nest = st && (st.ttt || st.tic_tac_toe || st.tictactoe);
    var raw = st && (st.legal_cells || st.legal_moves || st.legal ||
      (nest && (nest.legal_cells || nest.legal_moves)));
    var free = [];
    for (var i = 0; i < 9; i++)
      if (board[Math.floor(i / 3)][i % 3] == null) free.push(i);
    if (!Array.isArray(raw)) return free;
    var out = [];
    raw.slice(0, 64).forEach(function (cell) { // 124
      var n = null;
      if (cell && typeof cell === 'object') {
        if (cell.cell != null) n = numOrNull123(cell.cell); // 123
        else if (cell.index != null) n = numOrNull123(cell.index);
        else if (cell.row != null &&
            (cell.column != null || cell.col != null))
          n = numOrNull123(cell.row) * 3 + numOrNull123(cell.column != null ? cell.column : cell.col); // 123
      } else n = numOrNull123(cell); // 123
      if (Number.isInteger(n) && n >= 0 && n < 9 &&
          free.indexOf(n) >= 0 && out.indexOf(n) < 0) out.push(n);
    });
    return out;
  }
  // Server-Aktion fuer ein Feld finden; sonst angenommene
  // Standard-Aktion {id:"place", body:{cell,row,column}}.
  function tttActionForCell(actions, cell) {
    var row = Math.floor(cell / 3), col = cell % 3;
    var list = (Array.isArray(actions) ? actions.slice(0, 64) : []).map(function (a) { // 124
      return typeof a === 'string' ? { id: a } : a;
    }).filter(Boolean);
    function bodyCell(b) {
      if (!b) return null;
      if (b.cell != null) return numOrNull123(b.cell); // 123
      if (b.index != null) return numOrNull123(b.index);
      if (b.field != null) return numOrNull123(b.field);
      if (b.row != null && (b.column != null || b.col != null))
        return numOrNull123(b.row) * 3 + numOrNull123(b.column != null ? b.column : b.col); // 123
      return null;
    }
    var exact = list.find(function (a) { return bodyCell(a.body) === cell; });
    if (exact) return exact;
    var generic = list.find(function (a) {
      return ['place', 'move', 'play', 'mark', 'set', 'cell',
        'tic-tac-toe', 'tictactoe'].indexOf(a.id) >= 0 &&
        bodyCell(a.body) == null;
    });
    if (generic)
      return { id: generic.id, label: generic.label,
        body: Object.assign({}, generic.body || {},
          { cell: cell, row: row, column: col }) };
    return { id: 'place',
      label: 'Zeichen auf Feld ' + (cell + 1) + ' setzen',
      body: { cell: cell, row: row, column: col } };
  }
  // X/O als SVG: X = zwei Striche, O = Kreis. Frische Zeichen
  // werden gezeichnet (Stroke-Animation), alte stehen fest.
  function tttMarkHtml(mark, cls) {
    var inner = mark === 'X'
      ? '<line class="ttt-stroke s1" x1="24" y1="24" x2="76" y2="76"/>' +
        '<line class="ttt-stroke s2" x1="76" y1="24" x2="24" y2="76"/>'
      : '<circle class="ttt-stroke" cx="50" cy="50" r="27"/>';
    return '<svg class="ttt-mark ' + (mark === 'X' ? 'x' : 'o') +
      (cls ? ' ' + cls : '') + '" viewBox="0 0 100 100" aria-hidden="true" ' +
      'focusable="false">' + inner + '</svg>';
  }
  // Vorschau: echtes 3x3-Brett in klein (reine Anzeige mit
  // Beispiel-Zeichen + Gewinn-Linie, kein echter Spielstand).
  function tttPreview() {
    var demo = [0, 1, 0, null, 0, 1, 1, null, 0];
    var html = '<div class="pv-ttt" aria-hidden="true">';
    demo.forEach(function (v, i) {
      var win = i === 0 || i === 4 || i === 8;
      html += '<span class="pv-ttt-cell' + (win ? ' win' : '') + '">' +
        (v == null ? '' : tttMarkHtml(TTT_MARKS[v], win ? 'win' : '')) +
        '</span>';
    });
    html += '<svg class="pv-ttt-line" viewBox="0 0 300 300" aria-hidden="true">' +
      '<line x1="28" y1="28" x2="272" y2="272"/></svg></div>';
    return html +
      '<p class="pv-cap">Das echte Brett: 3 × 3 Felder, X gegen O. ' +
      'Freies Feld antippen – drei in einer Reihe gewinnt, die Linie leuchtet.</p>';
  }

  // ---- Kniffel (Snapshot 58): 5 Wuerfel, 3 Wuerfe, 13 Kategorien ----
  // Engine macht KI4 (src/game-engine.js). Frontend defensiv: Die
  // Normalisierung nimmt die Muster der bisherigen Spiele an
  // (st.players/turn_seat/your_turn/actions mit id+body, Spiegel
  // st.kniffel wie st.vier/st.ttt) plus gaengige Feld-Varianten,
  // damit kleine Backend-Abweichungen den Block nicht brechen.
  // Punkte-Vorschau an freien Kategorien ist reine Anzeige aus
  // den echten Server-Wuerfeln; eingetragen/entschieden wird
  // immer serverseitig.
  var KNIFFEL_CATS = [
    { id: 'ones', label: 'Einer', hint: 'nur 1er zählen', upper: 1 },
    { id: 'twos', label: 'Zweier', hint: 'nur 2er zählen', upper: 2 },
    { id: 'threes', label: 'Dreier', hint: 'nur 3er zählen', upper: 3 },
    { id: 'fours', label: 'Vierer', hint: 'nur 4er zählen', upper: 4 },
    { id: 'fives', label: 'Fünfer', hint: 'nur 5er zählen', upper: 5 },
    { id: 'sixes', label: 'Sechser', hint: 'nur 6er zählen', upper: 6 },
    { id: 'three_of_a_kind', label: 'Dreierpasch', hint: '3 gleiche: alle Augen' },
    { id: 'four_of_a_kind', label: 'Viererpasch', hint: '4 gleiche: alle Augen' },
    { id: 'full_house', label: 'Full House', hint: '3 + 2 gleiche: 25' },
    { id: 'small_straight', label: 'Kleine Straße', hint: '4 in Reihe: 30' },
    { id: 'large_straight', label: 'Große Straße', hint: '5 in Reihe: 40' },
    { id: 'kniffel', label: 'Kniffel', hint: '5 gleiche: 50' },
    { id: 'chance', label: 'Chance', hint: 'alle Augen' }
  ];
  var KNIFFEL_CAT_ALIASES = {
    ones: 'ones', einser: 'ones', one: 'ones', '1': 'ones', aces: 'ones',
    twos: 'twos', zweier: 'twos', two: 'twos', '2': 'twos',
    threes: 'threes', dreier: 'threes', three: 'threes', '3': 'threes',
    fours: 'fours', vierer: 'fours', four: 'fours', '4': 'fours',
    fives: 'fives', fuenfer: 'fives', 'fünfer': 'fives', five: 'fives', '5': 'fives',
    sixes: 'sixes', sechser: 'sixes', six: 'sixes', '6': 'sixes',
    three_of_a_kind: 'three_of_a_kind', threeofakind: 'three_of_a_kind',
    dreierpasch: 'three_of_a_kind', '3erpasch': 'three_of_a_kind',
    four_of_a_kind: 'four_of_a_kind', fourofakind: 'four_of_a_kind',
    viererpasch: 'four_of_a_kind', '4erpasch': 'four_of_a_kind',
    full_house: 'full_house', fullhouse: 'full_house', 'full house': 'full_house',
    small_straight: 'small_straight', smallstraight: 'small_straight',
    kleine_strasse: 'small_straight', 'kleine straße': 'small_straight',
    kleinestrasse: 'small_straight',
    large_straight: 'large_straight', largestraight: 'large_straight',
    grosse_strasse: 'large_straight', 'große straße': 'large_straight',
    grossestrasse: 'large_straight',
    kniffel: 'kniffel', yahtzee: 'kniffel', fuenferpasch: 'kniffel',
    'fünferpasch': 'kniffel', chance: 'chance'
  };
  function kniffelCatId(raw) {
    // 123: nur Text/Zahl ({toString:0} warf), Own-Lookup
    // ('constructor' lieferte geerbte Funktion als Kategorie).
    if (typeof raw !== 'string' && typeof raw !== 'number')
      return null;
    var k = String(raw).trim().toLowerCase()
      .replace(/[\s-]+/g, '_').replace(/__+/g, '_');
    return own123(KNIFFEL_CAT_ALIASES, k) ||
      own123(KNIFFEL_CAT_ALIASES, String(raw).trim().toLowerCase()) ||
      null;
  }
  function kniffelCatLabel(id) {
    var c = KNIFFEL_CATS.find(function (x) { return x.id === id; });
    return c ? c.label : cleanText99(id); // 123
  }
  // Wertung eines Wurfs in einer Kategorie (Anzeige-Vorschau).
  function kniffelScore(catId, dice) {
    catId = kniffelCatId(catId); // 153/KI22 Alias wie Engine
    var d = (Array.isArray(dice) ? dice.slice(0, 16) : []).filter(function (v) { // 124
      return Number.isInteger(v) && v >= 1 && v <= 6;
    });
    if (d.length !== 5) return null;
    var counts = [0, 0, 0, 0, 0, 0, 0], sum = 0;
    d.forEach(function (v) { counts[v]++; sum += v; });
    var cat = KNIFFEL_CATS.find(function (x) { return x.id === catId; });
    if (!cat) return null;
    if (cat.upper) return counts[cat.upper] * cat.upper;
    var has = function (n) { return counts.some(function (c) { return c >= n; }); };
    var uniq = d.filter(function (v, i) { return d.indexOf(v) === i; })
      .sort(function (a, b) { return a - b; }).join('');
    switch (catId) {
      case 'three_of_a_kind': return has(3) ? sum : 0;
      case 'four_of_a_kind': return has(4) ? sum : 0;
      case 'full_house': // Engine: Kniffel ist KEIN Full House
        return counts.includes(3) && counts.includes(2) ? 25 : 0;
      case 'small_straight':
        return /1234|2345|3456/.test(uniq) ? 30 : 0;
      case 'large_straight':
        return uniq === '12345' || uniq === '23456' ? 40 : 0;
      case 'kniffel': return has(5) ? 50 : 0;
      case 'chance': return sum;
      default: return null;
    }
  }
  function kniffelSheetValue(v) {
    if (v == null || v === '' || v === false) return null;
    if (typeof v === 'object') {
      if (v.filled === false || v.used === false) return null;
      v = v.points != null ? v.points : v.value != null ? v.value : v.score;
      if (v == null) return null;
    }
    var n = Number(v);
    return Number.isFinite(n) && n >= 0 && n <= 999 ? n : null;
  }
  function kniffelSheetFrom(raw) {
    var sheet = {};
    KNIFFEL_CATS.forEach(function (c) { sheet[c.id] = null; });
    if (!raw || typeof raw !== 'object') return sheet;
    if (Array.isArray(raw)) { // Liste in Kategorie-Reihenfolge oder {category,points}
      raw.slice(0, 32).forEach(function (entry, i) { // 124
        if (entry && typeof entry === 'object' && !Array.isArray(entry) &&
            (entry.category != null || entry.cat != null || entry.id != null)) {
          var id = kniffelCatId(entry.category != null ? entry.category
            : entry.cat != null ? entry.cat : entry.id);
          if (id) sheet[id] = kniffelSheetValue(entry);
        } else if (KNIFFEL_CATS[i]) sheet[KNIFFEL_CATS[i].id] = kniffelSheetValue(entry);
      });
      return sheet;
    }
    Object.keys(raw).slice(0, 32).forEach(function (k) { // 124
      var id = kniffelCatId(k);
      if (id) sheet[id] = kniffelSheetValue(raw[k]);
    });
    return sheet;
  }
  function kniffelUpperSum(sheet) {
    return KNIFFEL_CATS.filter(function (c) { return c.upper; })
      .reduce(function (a, c) { return a + (sheet[c.id] || 0); }, 0);
  }
  function kniffelUpperDone(sheet) {
    return KNIFFEL_CATS.filter(function (c) { return c.upper; })
      .every(function (c) { return sheet[c.id] != null; });
  }
  function kniffelBonus(sheet) {
    return kniffelUpperSum(sheet) >= 63 ? 35 : 0;
  }
  function kniffelSheetTotal(sheet) {
    return KNIFFEL_CATS.reduce(function (a, c) {
      return a + (sheet[c.id] || 0);
    }, 0) + kniffelBonus(sheet);
  }
  function kniffelFilledCount(sheet) {
    return KNIFFEL_CATS.filter(function (c) { return sheet[c.id] != null; }).length;
  }
  // Engine-View -> einheitliche Anzeige-Form. Alles optional ausser
  // players; fehlende Felder bleiben ehrlich leer/unbekannt.
  function normalizeKniffel(st, players) {
    st = st || {};
    var nest = st.kniffel || st.yahtzee || {};
    function pick() {
      for (var i = 0; i < arguments.length; i++)
        if (arguments[i] != null) return arguments[i];
      return null;
    }
    var rawDice = pick(st.dice, st.dice_values, st.current_dice, st.rolled,
      nest.dice, nest.dice_values, nest.current_dice);
    var dice = [null, null, null, null, null], heldFromDice = null;
    if (Array.isArray(rawDice)) rawDice.slice(0, 5).forEach(function (v, i) {
      if (v && typeof v === 'object') {
        var n = Number(v.value != null ? v.value : v.eyes != null ? v.eyes : v.number);
        dice[i] = Number.isInteger(n) && n >= 1 && n <= 6 ? n : null;
        if (v.held != null || v.kept != null) {
          heldFromDice = heldFromDice || [false, false, false, false, false];
          heldFromDice[i] = !!(v.held != null ? v.held : v.kept);
        }
      } else {
        var m = Number(v);
        dice[i] = Number.isInteger(m) && m >= 1 && m <= 6 ? m : null;
      }
    });
    var rawHeld = pick(st.held, st.kept, st.hold, st.dice_held, st.held_dice,
      nest.held, nest.kept, nest.hold, heldFromDice);
    var held = [false, false, false, false, false], heldKnown = false;
    if (Array.isArray(rawHeld)) {
      heldKnown = true;
      // Laenge 5 = Flags je Wuerfel, kuerzer = Index-Liste
      // der behaltenen Wuerfel (z. B. [0, 3]).
      if (rawHeld.length < 5 && rawHeld.every(function (v) {
        return Number.isInteger(v) && v >= 0 && v <= 4;
      })) rawHeld.slice(0, 16).forEach(function (i) { held[i] = true; }); // 124
      else rawHeld.slice(0, 5).forEach(function (v, i) { held[i] = !!v; });
    }
    var rollsLeft = pick(st.rolls_left, st.rolls_remaining, st.throws_left,
      st.rollsLeft, nest.rolls_left, nest.rolls_remaining);
    var rollsUsed = pick(st.rolls_used, st.roll_count, st.throws_used,
      st.rollsUsed, st.roll_number, nest.rolls_used, nest.roll_count,
      nest.roll_number);
    rollsLeft = rollsLeft == null ? null : Number(rollsLeft);
    rollsUsed = rollsUsed == null ? null : Number(rollsUsed);
    if (rollsLeft != null && !Number.isFinite(rollsLeft)) rollsLeft = null;
    if (rollsUsed != null && !Number.isFinite(rollsUsed)) rollsUsed = null;
    // Snapshot 100: 'noch 1e+308 Würfe übrig' klemmen (max. 3).
    if (rollsLeft != null)
      rollsLeft = Math.max(0, Math.min(3, Math.floor(rollsLeft)));
    if (rollsUsed != null)
      rollsUsed = Math.max(0, Math.min(3, Math.floor(rollsUsed)));
    if (rollsLeft == null && rollsUsed != null) rollsLeft = Math.max(0, 3 - rollsUsed);
    if (rollsUsed == null && rollsLeft != null) rollsUsed = Math.max(0, 3 - rollsLeft);
    var hasDice = dice.some(function (v) { return v != null; });
    if (rollsUsed == null && hasDice) rollsUsed = 1; // mind. 1 Wurf war
    if (rollsLeft == null && !hasDice) rollsLeft = 3;
    var phase = cleanText99(pick(st.phase, nest.phase, '')).toLowerCase() // 123;
    if (!phase) phase = rollsLeft === 0 && hasDice ? 'score' : 'roll';
    // Wertungsbloecke: mehrere moegliche Orte/Schreibweisen.
    var sheetsRaw = pick(st.scorecard, st.scorecards, st.scoresheet,
      st.scoresheets, st.sheet, st.sheets, st.categories_by_seat,
      nest.scorecard, nest.scorecards, nest.scoresheet, nest.sheets);
    var sheets = Object.create(null); // 123 Proto-Sitz
    (players || []).slice(0, 8).forEach(function (pl, pi) { // 124 Scan-Deckel
      var raw = null;
      if (Array.isArray(sheetsRaw)) raw = sheetsRaw[pi];
      else if (sheetsRaw && typeof sheetsRaw === 'object')
        raw = ownSeat124(sheetsRaw, pl, pi); // 124
        if (raw === undefined) raw = null;
      if (!raw && pl) raw = pl.scorecard || pl.scoresheet || pl.sheet || pl.categories;
      sheets[pl.seat] = kniffelSheetFrom(raw);
    });
    var totalsRaw = pick(st.totals, st.total_by_seat, nest.totals);
    var bonusRaw = pick(st.upper_bonus, st.bonus_by_seat, nest.upper_bonus);
    var totals = Object.create(null), bonuses = Object.create(null); // 123
    (players || []).slice(0, 8).forEach(function (pl, pi) { // 124 Scan-Deckel
      var t = Array.isArray(totalsRaw) ? totalsRaw[pi]
        : totalsRaw && typeof totalsRaw === 'object' ? ownSeat124(totalsRaw, pl, pi) : null; // 124
      // Engine: totals[seat] = {upper, upper_bonus, lower, total, filled}
      var tVal = t && typeof t === 'object' ? t.total : t;
      totals[pl.seat] = tVal == null || numOrNull123(tVal) == null // 123
        ? kniffelSheetTotal(sheets[pl.seat]) : numOrNull123(tVal); // 123
      var b = Array.isArray(bonusRaw) ? bonusRaw[pi]
        : bonusRaw && typeof bonusRaw === 'object' ? ownSeat124(bonusRaw, pl, pi) // 124
        : t && typeof t === 'object' ? t.upper_bonus : null;
      bonuses[pl.seat] = b == null || numOrNull123(b) == null // 123
        ? kniffelBonus(sheets[pl.seat]) : numOrNull123(b); // 123
    });
    var legalRaw = pick(st.legal_categories, st.open_categories,
      nest.legal_categories, nest.open_categories);
    var legalCats = Array.isArray(legalRaw)
      ? legalRaw.slice(0, 32).map(kniffelCatId).filter(Boolean) : null; // 124
    var lastRoll = pick(st.last_roll, st.last_throw, nest.last_roll, null);
    var lastScore = pick(st.last_score, st.last_entry, nest.last_score, null);
    // Engine-View: preview (Punkte je Kategorie), can_roll/can_score,
    // dice_by_player/last_rolls = letzter Wurf jedes Sitzes.
    var previewRaw = pick(nest.preview, st.preview, null);
    var preview = Object.create(null); // 123
    if (previewRaw && typeof previewRaw === 'object')
      Object.keys(previewRaw).slice(0, 32).forEach(function (key) { // 124
        var id = kniffelCatId(key);
        if (id && Number.isFinite(Number(previewRaw[key])))
          preview[id] = Number(previewRaw[key]);
      });
    var lastDice = Object.create(null); // 123 Proto-Sitz crashte .join
    var byPlayer = pick(st.dice_by_player, nest.dice_by_player, null);
    if (Array.isArray(byPlayer)) byPlayer.slice(0, 16).forEach(function (e) { // 124
      if (e && e.seat != null && Array.isArray(e.dice) &&
          e.dice.length <= 5 &&
          e.dice.every(function (v) { return v >= 1 && v <= 6; })) {
        var dk124 = seatKey124(e.seat); // 124
        if (dk124) lastDice[dk124] = e.dice.slice();
      }
    });
    var lastRollsRaw = pick(st.last_rolls, nest.last_rolls, null);
    if (lastRollsRaw && typeof lastRollsRaw === 'object' && !Array.isArray(lastRollsRaw))
      Object.keys(lastRollsRaw).slice(0, 16).forEach(function (seat) { // 124
        var e = lastRollsRaw[seat];
        if (e && Array.isArray(e.dice) && e.dice.length <= 5 &&
            e.dice.every(function (v) { return v >= 1 && v <= 6; })) {
          var dk124 = seatKey124(seat); // 124
          if (dk124) lastDice[dk124] = e.dice.slice();
        }
      });
    return { dice: dice, held: held, heldKnown: heldKnown, hasDice: hasDice,
      rollsLeft: rollsLeft, rollsUsed: rollsUsed, phase: phase,
      sheets: sheets, totals: totals, bonuses: bonuses,
      legalCats: legalCats, lastRoll: lastRoll, lastScore: lastScore,
      preview: preview, lastDice: lastDice,
      canRoll: typeof st.can_roll === 'boolean' ? st.can_roll
        : typeof nest.can_roll === 'boolean' ? nest.can_roll : null,
      canScore: typeof st.can_score === 'boolean' ? st.can_score
        : typeof nest.can_score === 'boolean' ? nest.can_score : null };
  }
  // 127: Pip-Positionen frueh definieren - Deep-Link
  // #spiel=kniffel oeffnet die Vorschau schon beim
  // Laden, die alte Definition stand erst ~5500 Zeilen
  // spaeter (var gehoistet, Wert undefined) und
  // dicePips104 crashte die ganze Spiele-Seite.
  var DICE_PIP_POS104 = { 1: [4], 2: [0, 8], 3: [0, 4, 8],
    4: [0, 2, 6, 8], 5: [0, 2, 4, 6, 8], 6: [0, 2, 3, 5, 6, 8] };
  // Vorschau: 5 farbige Wuerfel + Mini-Wertungsblock (Anzeige).
  function kniffelPreview() {
    var demo = [6, 6, 6, 6, 6];
    var html = '<div class="pv-kniffel" aria-hidden="true"><div class="pv-kniffel-dice">';
    demo.forEach(function (v, i) {
      html += '<span class="pv-kniffel-die" style="background:' +
        PLAYER_COLORS[i % 4] + (i % 4 === 3 ? ';color:#4a3200' : '') +
        '">' + dicePips104(v) + '</span>';
    });
    html += '</div><div class="pv-kniffel-sheet">' +
      '<span>Einer–Sechser</span><strong>Bonus 35 ab 63</strong>' +
      '<span>Dreier-/Viererpasch</span><strong>alle Augen</strong>' +
      '<span>Full House · Straßen</span><strong>25 · 30 · 40</strong>' +
      '<span>Kniffel · Chance</span><strong>50 · alle Augen</strong>' +
      '</div></div>';
    return html + '<p class="pv-cap">5 Würfel, 3 Würfe: behalten antippen, ' +
      'dann in eine der 13 Kategorien eintragen. Würfel in deiner Spielerfarbe.</p>';
  }

  // ---- Mau-Mau (Snapshot 59): echtes Kartenspiel, 2-4 Spieler ----
  // Engine macht KI4. Vertrag: Karten-IDs "kreuz-7" ... "karo-ass"
  // (Farben kreuz/pik/herz/karo, Werte 7/8/9/10/bube/dame/
  // koenig/ass = 32 Karten). State-View (oben oder im Spiegel
  // st.mau_mau): hand (nur eigene Karten!), hand_counts je Sitz,
  // discard_top/discard_count, draw_count, current_suit,
  // wished_suit, pending_draw, phase, legal_cards, can_draw,
  // can_pass, last_move. Zuege: play_card {card, wish?},
  // draw_card, pass. Fremde Karten werden nie gezeigt - Gegner
  // nur als Ruecken + Anzahl, Zuschauer sehen keine Hand.
  var MAU_SUITS = [
    { id: 'kreuz', label: 'Kreuz', symbol: '♣', red: false },
    { id: 'pik', label: 'Pik', symbol: '♠', red: false },
    { id: 'herz', label: 'Herz', symbol: '♥', red: true },
    { id: 'karo', label: 'Karo', symbol: '♦', red: true }
  ];
  var MAU_RANKS = [
    { id: '7', label: '7', short: '7' }, { id: '8', label: '8', short: '8' },
    { id: '9', label: '9', short: '9' }, { id: '10', label: '10', short: '10' },
    { id: 'bube', label: 'Bube', short: 'B' },
    { id: 'dame', label: 'Dame', short: 'D' },
    { id: 'koenig', label: 'König', short: 'K' },
    { id: 'ass', label: 'Ass', short: 'A' }
  ];
  function mauSuit(id) {
    return MAU_SUITS.find(function (s) { return s.id === id; }) || null;
  }
  function mauRank(id) {
    return MAU_RANKS.find(function (r) { return r.id === id; }) || null;
  }
  // Karten-ID oder Karten-Objekt -> {id, suit, rank} oder null.
  function mauParseCard(raw) {
    if (raw == null) return null;
    if (typeof raw === 'object') {
      if (raw.id != null) return mauParseCard(raw.id);
      if (raw.card != null) return mauParseCard(raw.card);
      if (raw.suit != null && raw.rank != null)
        return mauParseCard(String(raw.suit) + '-' + String(raw.rank));
      return null;
    }
    var m = /^(kreuz|pik|herz|karo)-(7|8|9|10|bube|dame|koenig|ass)$/
      .exec(String(raw).trim().toLowerCase());
    return m ? { id: m[1] + '-' + m[2], suit: m[1], rank: m[2] } : null;
  }
  function mauCardLabel(card) {
    var c = mauParseCard(card);
    if (!c) return 'Karte';
    return mauSuit(c.suit).label + ' ' + mauRank(c.rank).label;
  }
  function mauSuitLabel(id) {
    var s = mauSuit(id);
    return s ? s.symbol + ' ' + s.label : '';
  }
  // Augenzahl-Muster fuer 7-10 (Positionen in Prozent).
  var MAU_PIPS = {
    '7': [[30, 16], [70, 16], [50, 30], [30, 50], [70, 50], [30, 84], [70, 84]],
    '8': [[30, 15], [70, 15], [50, 29], [30, 50], [70, 50], [50, 71], [30, 85], [70, 85]],
    '9': [[30, 15], [70, 15], [30, 38], [70, 38], [50, 50], [30, 62], [70, 62], [30, 85], [70, 85]],
    '10': [[30, 14], [70, 14], [50, 26], [30, 39], [70, 39], [30, 61], [70, 61], [50, 74], [30, 86], [70, 86]]
  };
  // Karten-Vorderseite, original in CSS gebaut (keine fremden
  // Bilder): Ecken mit Wert+Farbe, Augenmuster bzw. grosses
  // Bildkarten-Zeichen in der Mitte.
  function mauCardFace(card) {
    var c = mauParseCard(card);
    if (!c) return '<span class="mau-cardface mau-unknown" aria-hidden="true">' +
      '<span class="mau-face-big">?</span></span>';
    var suit = mauSuit(c.suit), rank = mauRank(c.rank);
    var corner = '<b>' + rank.short + '</b><i>' + suit.symbol + '</i>';
    var center;
    if (MAU_PIPS[c.rank])
      center = '<span class="mau-pips" aria-hidden="true">' +
        MAU_PIPS[c.rank].map(function (p) {
          return '<i style="left:' + p[0] + '%;top:' + p[1] + '%">' +
            suit.symbol + '</i>';
        }).join('') + '</span>';
    else if (c.rank === 'ass')
      center = '<span class="mau-face-ass" aria-hidden="true">' +
        suit.symbol + '</span>';
    else
      center = '<span class="mau-face-royal" aria-hidden="true">' +
        '<span class="mau-royal-ring">' + rank.short + '</span>' +
        '<span class="mau-royal-suit">' + suit.symbol + '</span></span>';
    return '<span class="mau-cardface' + (suit.red ? ' red' : ' black') +
      '" aria-hidden="true"><span class="mau-corner tl">' + corner +
      '</span>' + center + '<span class="mau-corner br">' + corner +
      '</span></span>';
  }
  function mauCardBack(cls) {
    return '<span class="mau-cardback' + (cls ? ' ' + cls : '') +
      '" aria-hidden="true"><span class="mau-back-mark">🃏</span></span>';
  }
  // Engine-View -> einheitliche Anzeige-Form. Fehlende Felder
  // bleiben ehrlich leer/unbekannt (null), nichts wird erfunden.
  function normalizeMau(st, players) {
    st = st || {};
    var nest = st.mau_mau || st['mau-mau'] || st.mau || {};
    function pick() {
      for (var i = 0; i < arguments.length; i++)
        if (arguments[i] != null) return arguments[i];
      return null;
    }
    function intOrNull(v) {
      var n = numOrNull123(v); // 123: {toString:0} warf
      return v != null && Number.isInteger(n) && n >= 0 && n <= 1000000 ? n : null;
    }
    var rawHand = pick(st.hand, st.your_hand, st.my_hand,
      nest.hand, nest.your_hand, nest.my_hand);
    var hand = Array.isArray(rawHand)
      ? rawHand.slice(0, 64).map(mauParseCard).filter(Boolean) : null;
    var countsRaw = pick(st.hand_counts, st.handCounts, nest.hand_counts,
      nest.handCounts);
    var counts = Object.create(null); // 123 Proto-Sitz
    (players || []).slice(0, 8).forEach(function (pl, pi) { // 124 Scan-Deckel
      var v = null;
      if (Array.isArray(countsRaw)) v = countsRaw[pi];
      else if (countsRaw && typeof countsRaw === 'object')
        v = ownSeat124(countsRaw, pl, pi); // 124
      if (v == null && pl)
        v = pl.hand_count != null ? pl.hand_count
          : pl.card_count != null ? pl.card_count : pl.cards_count;
      counts[pl.seat] = intOrNull(v);
    });
    var discardTop = mauParseCard(pick(st.discard_top, st.discardTop,
      st.top_card, nest.discard_top, nest.discardTop, nest.top_card));
    var wished = pick(st.wished_suit, st.wishedSuit, nest.wished_suit,
      nest.wishedSuit);
    var current = pick(st.current_suit, st.currentSuit, nest.current_suit,
      nest.currentSuit);
    wished = mauSuit(wished) ? wished : null;
    current = mauSuit(current) ? current : null;
    var legalRaw = pick(st.legal_cards, st.legalCards, st.legal,
      nest.legal_cards, nest.legalCards, nest.legal);
    var legalCards = Array.isArray(legalRaw)
      ? legalRaw.slice(0, 64).map(function (c) {
          var p = mauParseCard(c); return p ? p.id : null;
        }).filter(Boolean)
      : null;
    var canDraw = pick(st.can_draw, st.canDraw, nest.can_draw, nest.canDraw);
    var canPass = pick(st.can_pass, st.canPass, nest.can_pass, nest.canPass);
    return {
      hand: hand, counts: counts, discardTop: discardTop,
      discardCount: intOrNull(pick(st.discard_count, st.discardCount,
        nest.discard_count, nest.discardCount)),
      drawCount: intOrNull(pick(st.draw_count, st.drawCount,
        nest.draw_count, nest.drawCount)),
      currentSuit: current, wishedSuit: wished,
      effectiveSuit: wished || current ||
        (discardTop ? discardTop.suit : null),
      pendingDraw: intOrNull(pick(st.pending_draw, st.pendingDraw,
        nest.pending_draw, nest.pendingDraw)) || 0,
      phase: cleanText99(pick(st.phase, nest.phase, '')).toLowerCase(), // 123
      legalCards: legalCards,
      canDraw: typeof canDraw === 'boolean' ? canDraw : null,
      canPass: typeof canPass === 'boolean' ? canPass : null,
      drawnCard: mauParseCard(pick(nest.drawn_card, st.drawn_card,
        nest.drawnCard, st.drawnCard)),
      lastMove: pick(st.last_move, st.lastMove, nest.last_move,
        nest.lastMove, null)
    };
  }
  // Spielbare Karten: Server-Liste gewinnt immer. Nur wenn sie
  // ganz fehlt, aus der echten Ablage/Farbe ableiten (Anzeige).
  function mauLegal(m) {
    if (m.legalCards) return m.legalCards;
    if (!m.hand) return [];
    if (m.pendingDraw > 0)
      return m.hand.filter(function (c) { return c.rank === '7'; })
        .map(function (c) { return c.id; });
    if (!m.discardTop) return m.hand.map(function (c) { return c.id; });
    // Engine-Regel: Bube nie auf Bube, auf Bube nur Wunschfarbe.
    return m.hand.filter(function (c) {
      if (m.discardTop.rank === 'bube') return c.suit === m.effectiveSuit;
      return c.rank === 'bube' || c.suit === m.effectiveSuit ||
        c.rank === m.discardTop.rank;
    }).map(function (c) { return c.id; });
  }
  var MAU_ACTION_IDS = {
    play: ['play_card', 'play', 'legen'],
    draw: ['draw_card', 'draw', 'ziehen'],
    pass: ['pass', 'passen']
  };
  // Zug-Aktion bauen: exakte Server-Aktion aus state.actions
  // bevorzugen (body uebernehmen, Wunsch ergaenzen), sonst die
  // Vertrags-Aktion play_card/draw_card/pass.
  function mauActionFor(actions, kind, card, wish) {
    var ids = MAU_ACTION_IDS[kind] || [];
    var list = (Array.isArray(actions) ? actions.slice(0, 64) : []).filter /* 124 */(function (a) {
      return a && ids.indexOf(String(a.id).toLowerCase()) >= 0;
    });
    var exact = list.find(function (a) {
      return a.body && mauParseCard(a.body.card) &&
        mauParseCard(a.body.card).id === card;
    });
    var generic = list.find(function (a) {
      return !(a.body && a.body.card != null);
    });
    var found = exact || generic || list[0] || null;
    var body = Object.assign({}, found && found.body ? found.body : {});
    if (kind === 'play') {
      body.card = card;
      if (wish) body.wish = wish; else delete body.wish;
    }
    return { id: found ? found.id
      : kind === 'play' ? 'play_card' : kind === 'draw' ? 'draw_card' : 'pass',
      body: body };
  }
  function mauIsOwnAction(a) {
    if (!a || !a.id) return false;
    var id = cleanText99(a.id).toLowerCase(); // 123
    return MAU_ACTION_IDS.play.indexOf(id) >= 0 ||
      MAU_ACTION_IDS.draw.indexOf(id) >= 0 ||
      MAU_ACTION_IDS.pass.indexOf(id) >= 0;
  }
  // Letzten echten Zug erklaeren (7/8/Ass/Bube/Ziehen/Passen).
  function mauLastMoveText(room, m) {
    var lm = m.lastMove;
    if (!lm || typeof lm !== 'object') return '';
    var seat = lm.seat != null ? lm.seat
      : lm.player_seat != null ? lm.player_seat : lm.by;
    var who = seat != null ? seatLabel(room, seat) : 'Jemand';
    var type = cleanText99(lm.action || lm.type || lm.move).toLowerCase(); // 123
    var card = mauParseCard(lm.card);
    var wishRaw = lm.wish || lm.wished_suit || m.wishedSuit;
    var wish = mauSuit(wishRaw) ? wishRaw : null;
    if (type === 'draw_card' || type === 'draw') {
      var n = numOrNull123(lm.count != null ? lm.count : lm.drawn); // 123
      return '🃏 ' + who + ' hat ' +
        (Number.isInteger(n) && n > 1 ? n + ' Karten' : 'eine Karte') +
        ' gezogen.';
    }
    if (type === 'pass') return '⏭️ ' + who + ' passt.';
    if (!card) return '';
    var base = who + ' hat ' + mauCardLabel(card) + ' gelegt';
    if (card.rank === '7')
      return '⚠️ ' + base + ' – 7er-Strafe: der oder die Nächste zieht 2 Karten' +
        (m.pendingDraw > 2 ? ' (Strafe steht jetzt bei ' + m.pendingDraw + ')' : '') + '.';
    if (card.rank === '8')
      return '⏸️ ' + base + ' – der oder die Nächste setzt aus.';
    if (card.rank === 'ass')
      return '🔁 ' + base + ' – Ass heißt: nochmal legen.';
    if (card.rank === 'bube')
      return '🃏 ' + base + (wish
        ? ' und wünscht sich ' + mauSuitLabel(wish) + '.'
        : ' und wünscht sich eine Farbe.');
    return '🃏 ' + base + '.';
  }
  // Vorschau: Karten-Faecher + Stapel (reine Anzeige).
  function mauPreview() {
    var demo = ['herz-ass', 'pik-dame', 'karo-10', 'kreuz-bube', 'herz-7'];
    var html = '<div class="pv-mau" aria-hidden="true"><div class="pv-mau-fan">' +
      demo.map(function (id, i) {
        return '<span class="pv-mau-card" style="--rot:' +
          ((i - 2) * 9) + 'deg">' + mauCardFace(id) + '</span>';
      }).join('') + '</div><div class="pv-mau-piles">' +
      '<span class="pv-mau-pile">' + mauCardBack() + '<small>Ziehen</small></span>' +
      '<span class="pv-mau-pile">' + mauCardFace('karo-koenig') +
      '<small>Ablage</small></span></div></div>';
    return html + '<p class="pv-cap">Deine Hand als Fächer, Zieh- und ' +
      'Ablagestapel in der Mitte. Leuchtende Karten passen – antippen ' +
      'oder hochziehen. 7 = ziehen, 8 = aussetzen, Ass = nochmal, ' +
      'Bube = Wunschfarbe.</p>';
  }

  // ---- Domino (Snapshot 60): echtes Legespiel, 2-4 Spieler ----
  // Engine macht KI4. Vertrag: Stein-IDs "a-b" (a,b 0..6,
  // Doppel-6-Satz = 28 Steine), Kette links->rechts orientiert.
  // State-View (oben oder im Spiegel st.domino): hand (nur
  // eigene Steine!), hand_counts je Sitz, chain (gelegte
  // Steine orientiert), left_end/right_end (offene Punkte),
  // boneyard_count (verdeckter Ziehstapel), phase, legal_moves
  // [{tile,side}], can_draw, can_pass, last_move. Zuege:
  // place_tile {tile, side:"left"|"right"}, draw_tile, pass.
  // Fremde Steine werden nie gezeigt - Gegner nur als Ruecken
  // + Anzahl, Zuschauer sehen keine Hand.
  var DOMINO_MAX = 6;
  // Punkte-Muster je Haelfte (Positionen in Prozent, 3x3-Raster).
  var DOMINO_PIPS = {
    0: [],
    1: [[50, 50]],
    2: [[28, 28], [72, 72]],
    3: [[26, 26], [50, 50], [74, 74]],
    4: [[28, 28], [72, 28], [28, 72], [72, 72]],
    5: [[26, 26], [74, 26], [50, 50], [26, 74], [74, 74]],
    6: [[28, 22], [72, 22], [28, 50], [72, 50], [28, 78], [72, 78]]
  };
  // Klassische Punkte-Farben je Zahl (wie echte Domino-Steine).
  var DOMINO_PIP_COLORS = ['#8a8f98', '#d90429', '#1d6fd1', '#1fae4e',
    '#7b2bff', '#e07b00', '#111827'];
  // Stein-ID/Objekt -> {id:"a-b", a, b} oder null. Reihenfolge
  // bleibt erhalten (Ketten-Orientierung!), id ist orientiert.
  function dominoParseTile(raw) {
    if (raw == null) return null;
    if (Array.isArray(raw)) {
      if (raw.length === 2) return dominoParseTile(raw[0] + '-' + raw[1]);
      return null;
    }
    if (typeof raw === 'object') {
      if (raw.left != null && raw.right != null) return dominoParseTile(raw.left + '-' + raw.right); /*152 Orientierung*/
      if (raw.tile != null) return dominoParseTile(raw.tile);
      if (raw.id != null) return dominoParseTile(raw.id);
      var a = raw.a != null ? raw.a : raw.left != null ? raw.left
        : Array.isArray(raw.ends) ? raw.ends[0] : null;
      var b = raw.b != null ? raw.b : raw.right != null ? raw.right
        : Array.isArray(raw.ends) ? raw.ends[1] : null;
      if (a != null && b != null) return dominoParseTile(a + '-' + b);
      return null;
    }
    var m = /^([0-6])[-|/x:]([0-6])$/.exec(String(raw).trim());
    return m ? { id: m[1] + '-' + m[2], a: Number(m[1]), b: Number(m[2]) }
      : null;
  }
  // Ungerichtete Kennung (Hand-Stein 4-6 == Ketten-Stein 6-4).
  function dominoTileKey(tile) {
    var t = dominoParseTile(tile);
    return t ? Math.min(t.a, t.b) + '-' + Math.max(t.a, t.b) : null;
  }
  function dominoTileLabel(tile) {
    var t = dominoParseTile(tile);
    return t ? t.a + '–' + t.b : 'Stein';
  }
  function dominoIsDouble(tile) {
    var t = dominoParseTile(tile);
    return !!t && t.a === t.b;
  }
  // Eine Stein-Haelfte mit echten Punkten (0 = leer).
  function dominoHalfHtml(value) {
    var pips = DOMINO_PIPS[value] || [];
    return '<span class="domino-half" aria-hidden="true">' +
      pips.map(function (p) {
        return '<i style="left:' + p[0] + '%;top:' + p[1] +
          '%;background:' + DOMINO_PIP_COLORS[value] + '"></i>';
      }).join('') + '</span>';
  }
  // Echter Stein, original in CSS gebaut (keine fremden Bilder):
  // Elfenbein-Koerper, Mittel-Linie + Messing-Stift, Punkte.
  // orient "h" = quer (Kette), "v" = aufrecht (Hand/Pasch).
  function dominoTileHtml(tile, orient, cls) {
    var t = dominoParseTile(tile);
    if (!t) return '<span class="domino-tile unknown' +
      (cls ? ' ' + cls : '') + '" aria-hidden="true">?</span>';
    return '<span class="domino-tile ' + (orient === 'v' ? 'vert' : 'horiz') +
      (t.a === t.b ? ' double' : '') + (cls ? ' ' + cls : '') +
      '" aria-hidden="true">' + dominoHalfHtml(t.a) +
      '<span class="domino-divider"><i class="domino-pin"></i></span>' +
      dominoHalfHtml(t.b) + '</span>';
  }
  function dominoTileBack(cls) {
    return '<span class="domino-back' + (cls ? ' ' + cls : '') +
      '" aria-hidden="true"><span class="domino-back-mark"></span></span>';
  }
  function dominoSide(raw) {
    var s = cleanText99(raw).toLowerCase(); // 123 {toString:0} warf
    if (s === 'left' || s === 'links' || s === 'l' || s === 'start') return 'left';
    if (s === 'right' || s === 'rechts' || s === 'r' || s === 'end') return 'right';
    return null;
  }
  // Engine-View -> einheitliche Anzeige-Form. Fehlende Felder
  // bleiben ehrlich leer/unbekannt (null), nichts wird erfunden.
  function normalizeDomino(st, players) {
    st = st || {};
    var nest = st.domino || {};
    function pick() {
      for (var i = 0; i < arguments.length; i++)
        if (arguments[i] != null) return arguments[i];
      return null;
    }
    function intOrNull(v) {
      var n = numOrNull123(v); // 123: {toString:0} warf
      return v != null && Number.isInteger(n) && n >= 0 && n <= 1000000 ? n : null;
    }
    function pipOrNull(v) {
      var n = numOrNull123(v); // 123
      return v != null && Number.isInteger(n) && n >= 0 && n <= DOMINO_MAX
        ? n : null;
    }
    var rawHand = pick(st.hand, st.your_hand, st.my_hand, st.tiles,
      nest.hand, nest.your_hand, nest.my_hand, nest.tiles);
    var hand = Array.isArray(rawHand)
      ? rawHand.slice(0, 32).map(dominoParseTile).filter(Boolean) : null;
    var countsRaw = pick(st.hand_counts, st.handCounts, st.tile_counts,
      nest.hand_counts, nest.handCounts, nest.tile_counts);
    var counts = Object.create(null); // 123 Proto-Sitz
    (players || []).slice(0, 8).forEach(function (pl, pi) { // 124 Scan-Deckel
      var v = null;
      if (Array.isArray(countsRaw)) v = countsRaw[pi];
      else if (countsRaw && typeof countsRaw === 'object')
        v = ownSeat124(countsRaw, pl, pi); // 124
      if (v == null && pl)
        v = pl.hand_count != null ? pl.hand_count
          : pl.tile_count != null ? pl.tile_count : pl.tiles_count;
      counts[pl.seat] = intOrNull(v);
    });
    var rawChain = pick(st.chain, st.board, st.line, st.placed,
      nest.chain, nest.board, nest.line, nest.placed);
    var chain = Array.isArray(rawChain)
      ? rawChain.slice(0, 64).map(dominoParseTile).filter(Boolean) : null;
    var endsRaw = pick(st.ends, st.open_ends, nest.ends, nest.open_ends);
    var leftEnd = pipOrNull(pick(st.left_end, st.leftEnd, nest.left_end,
      nest.leftEnd, Array.isArray(endsRaw) ? endsRaw[0] : null));
    var rightEnd = pipOrNull(pick(st.right_end, st.rightEnd, nest.right_end,
      nest.rightEnd, Array.isArray(endsRaw) ? endsRaw[1] : null));
    // Offene Enden notfalls aus der echten Kette ablesen.
    if (chain && chain.length) {
      if (leftEnd == null) leftEnd = chain[0].a;
      if (rightEnd == null) rightEnd = chain[chain.length - 1].b;
    }
    var legalRaw = pick(st.legal_moves, st.legalMoves, st.legal,
      nest.legal_moves, nest.legalMoves, nest.legal);
    var legalMoves = null;
    if (Array.isArray(legalRaw)) {
      legalMoves = [];
      legalRaw.slice(0, 64).forEach(function (mv) {
        if (mv && typeof mv === 'object' && !Array.isArray(mv)) {
          var t = dominoParseTile(mv.tile != null ? mv.tile
            : mv.id != null ? mv.id : mv);
          var side = dominoSide(mv.side != null ? mv.side
            : mv.end != null ? mv.end : mv.position);
          if (t && side) legalMoves.push({ tile: t.id, side: side });
          else if (t) { // Seite offen: beide Enden anbieten
            legalMoves.push({ tile: t.id, side: 'left' });
            legalMoves.push({ tile: t.id, side: 'right' });
          }
        } else {
          var t2 = dominoParseTile(mv);
          if (t2) {
            legalMoves.push({ tile: t2.id, side: 'left' });
            legalMoves.push({ tile: t2.id, side: 'right' });
          }
        }
      });
    }
    var legalTilesRaw = pick(st.legal_tiles, st.legalTiles,
      nest.legal_tiles, nest.legalTiles);
    var canDraw = pick(st.can_draw, st.canDraw, nest.can_draw, nest.canDraw);
    var canPass = pick(st.can_pass, st.canPass, nest.can_pass, nest.canPass);
    return {
      hand: hand, counts: counts, chain: chain,
      leftEnd: leftEnd, rightEnd: rightEnd,
      boneyardCount: intOrNull(pick(st.boneyard_count, st.boneyardCount,
        st.draw_count, st.drawCount, st.stock_count,
        nest.boneyard_count, nest.boneyardCount, nest.draw_count,
        nest.drawCount, nest.stock_count)),
      phase: cleanText99(pick(st.phase, nest.phase, '')).toLowerCase(), // 123
      legalMoves: legalMoves,
      legalTiles: Array.isArray(legalTilesRaw)
        ? legalTilesRaw.slice(0, 32).map(dominoParseTile).filter(Boolean)
            .map(function (t) { return t.id; })
        : null,
      canDraw: typeof canDraw === 'boolean' ? canDraw : null,
      canPass: typeof canPass === 'boolean' ? canPass : null,
      drawnTile: dominoParseTile(pick(nest.drawn_tile, st.drawn_tile,
        nest.drawnTile, st.drawnTile)),
      openingTile: dominoParseTile(pick(st.opening_tile, nest.opening_tile)),
      mustPlayOpening: pick(st.must_play_opening, nest.must_play_opening) === true,
      blocked: pick(st.blocked, nest.blocked) === true,
      draw: pick(st.draw, nest.draw) === true,
      lastMove: pick(st.last_move, st.lastMove, nest.last_move,
        nest.lastMove, null)
    };
  }
  // Legbare Steine je Ende: Server-Liste gewinnt immer. Nur
  // wenn sie ganz fehlt, aus echten offenen Enden ableiten
  // (Anzeige; der Server entscheidet den Zug trotzdem).
  function dominoLegalMoves(d) {
    if (d.legalMoves) return d.legalMoves;
    if (!d.hand) return [];
    var tiles = d.hand;
    if (d.legalTiles) {
      var allowed = {};
      d.legalTiles.forEach(function (id) { allowed[dominoTileKey(id)] = true; });
      tiles = tiles.filter(function (t) { return allowed[dominoTileKey(t)]; });
    }
    if (!d.chain || !d.chain.length)
      return tiles.reduce(function (acc, t) {
        acc.push({ tile: t.id, side: 'left' });
        acc.push({ tile: t.id, side: 'right' });
        return acc;
      }, []);
    var out = [];
    tiles.forEach(function (t) {
      if (d.leftEnd != null && (t.a === d.leftEnd || t.b === d.leftEnd))
        out.push({ tile: t.id, side: 'left' });
      if (d.rightEnd != null && (t.a === d.rightEnd || t.b === d.rightEnd))
        out.push({ tile: t.id, side: 'right' });
    });
    return out;
  }
  var DOMINO_ACTION_IDS = {
    place: ['place_tile', 'play_tile', 'place', 'play', 'legen', 'anlegen'],
    draw: ['draw_tile', 'draw', 'ziehen'],
    pass: ['pass', 'passen']
  };
  // Zug-Aktion bauen: exakte Server-Aktion aus state.actions
  // bevorzugen (Body uebernehmen, fehlende Felder ergaenzen),
  // sonst die Vertrags-Aktion place_tile/draw_tile/pass.
  function dominoActionFor(actions, kind, tile, side) {
    var ids = DOMINO_ACTION_IDS[kind] || [];
    var list = (Array.isArray(actions) ? actions.slice(0, 64) : []).filter /* 124 */(function (a) {
      return a && ids.indexOf(String(a.id).toLowerCase()) >= 0;
    });
    function bodyTile(a) {
      return a.body ? dominoParseTile(a.body.tile != null ? a.body.tile
        : a.body.tile_id != null ? a.body.tile_id : a.body.id) : null;
    }
    function bodySide(a) {
      return a.body ? dominoSide(a.body.side != null ? a.body.side
        : a.body.end != null ? a.body.end : a.body.position) : null;
    }
    var exact = list.find(function (a) {
      var t = bodyTile(a);
      return t && dominoTileKey(t) === dominoTileKey(tile) &&
        (bodySide(a) == null || bodySide(a) === side);
    });
    var generic = list.find(function (a) { return !bodyTile(a); });
    var found = exact || generic || list[0] || null;
    var body = Object.assign({}, found && found.body ? found.body : {});
    if (kind === 'place') {
      if (body.tile == null && body.tile_id == null) body.tile = tile;
      if (body.side == null && body.end == null && body.position == null) {
        body.side = side; body.end = side; // Engine: {tile, end}
      }
    }
    return { id: found ? found.id
      : kind === 'place' ? 'place_tile' : kind === 'draw' ? 'draw_tile' : 'pass',
      body: body };
  }
  function dominoIsOwnAction(a) {
    if (!a || !a.id) return false;
    var id = cleanText99(a.id).toLowerCase(); // 123
    return DOMINO_ACTION_IDS.place.indexOf(id) >= 0 ||
      DOMINO_ACTION_IDS.draw.indexOf(id) >= 0 ||
      DOMINO_ACTION_IDS.pass.indexOf(id) >= 0;
  }
  // Letzten echten Zug erklaeren (Anlegen/Ziehen/Passen).
  function dominoLastMoveText(room, d) {
    var lm = d.lastMove;
    if (!lm || typeof lm !== 'object') return '';
    var seat = lm.seat != null ? lm.seat
      : lm.player_seat != null ? lm.player_seat : lm.by;
    var who = seat != null ? seatLabel(room, seat) : 'Jemand';
    var type = cleanText99(lm.action || lm.type || lm.move).toLowerCase(); // 123
    var tile = dominoParseTile(lm.tile != null ? lm.tile : lm.id);
    var side = dominoSide(lm.side != null ? lm.side : lm.end);
    if (type === 'draw_tile' || type === 'draw') {
      var n = numOrNull123(lm.count != null ? lm.count : lm.drawn); // 123
      return '🀄 ' + who + ' hat ' +
        (Number.isInteger(n) && n > 1 ? n + ' Steine' : 'einen Stein') +
        ' gezogen.';
    }
    if (type === 'pass') return '⏭️ ' + who + ' passt – kein Stein passt.';
    if (!tile) return '';
    if (cleanText99(lm.end || lm.side).toLowerCase() === 'start') // 123
      return '🀄 ' + who + ' hat ' + dominoTileLabel(tile) +
        ' als ersten Stein gelegt.';
    return '🀄 ' + who + ' hat ' + dominoTileLabel(tile) +
      (tile.a === tile.b ? ' (Pasch)' : '') +
      (side === 'left' ? ' links angelegt.'
        : side === 'right' ? ' rechts angelegt.' : ' angelegt.');
  }
  // Vorschau: Kette + Hand (reine Anzeige, kein Spielstand).
  function dominoPreview() {
    var chain = ['2-5', '5-5', '5-1', '1-6'];
    var hand = ['6-3', '0-0', '4-2'];
    var html = '<div class="pv-domino" aria-hidden="true">' +
      '<div class="pv-domino-chain">' + chain.map(function (id) {
        return dominoTileHtml(id, dominoIsDouble(id) ? 'v' : 'h');
      }).join('') + '</div>' +
      '<div class="pv-domino-hand">' + hand.map(function (id) {
        return dominoTileHtml(id, 'v');
      }).join('') + dominoTileBack() + '</div></div>';
    return html + '<p class="pv-cap">Die Kette auf dem Tisch, Pasch liegt ' +
      'quer. Leuchtende Steine passen ans linke oder rechte Ende – ' +
      'Stein antippen, dann Ende antippen. Passt nichts: ziehen oder passen.</p>';
  }

  // ---- Memory (Snapshot 61): echtes Paare-Spiel, 2-4 Spieler ----
  // Engine macht KI4. Vertrag: Karten im Raster, jede Karte
  // {index, symbol bzw. pair_id, face_up, matched, owner_seat}.
  // State-View (oben oder im Spiegel st.memory): cards/board,
  // cols/rows, scores bzw. pairs je Sitz, open_cards (offene,
  // noch nicht entschiedene Karten), legal_cards, phase
  // (flip/resolve), pairs_total/pairs_remaining, last_move.
  // Zug: flip_card {index}. WICHTIG: Das Motiv einer verdeckten
  // Karte wird nie gerendert (auch nicht versteckt im DOM) -
  // die Normalisierung verwirft Symbole geschlossener Karten,
  // selbst wenn der Server sie mitschicken sollte.
  var MEMORY_MOTIFS = [
    ['hund', '🐶', 'Hund'], ['katze', '🐱', 'Katze'],
    ['fuchs', '🦊', 'Fuchs'], ['panda', '🐼', 'Panda'],
    ['loewe', '🦁', 'Löwe'], ['frosch', '🐸', 'Frosch'],
    ['schmetterling', '🦋', 'Schmetterling'], ['blume', '🌸', 'Blume'],
    ['sonne', '☀️', 'Sonne'], ['mond', '🌙', 'Mond'],
    ['stern', '⭐', 'Stern'], ['herz', '❤️', 'Herz'],
    ['apfel', '🍎', 'Apfel'], ['banane', '🍌', 'Banane'],
    ['traube', '🍇', 'Traube'], ['auto', '🚗', 'Auto'],
    ['flugzeug', '✈️', 'Flugzeug'], ['schiff', '🚢', 'Schiff'],
    ['ball', '⚽', 'Ball'], ['gitarre', '🎸', 'Gitarre'],
    ['rakete', '🚀', 'Rakete'], ['regenbogen', '🌈', 'Regenbogen'],
    ['pilz', '🍄', 'Pilz'], ['eule', '🦉', 'Eule'],
    ['pinguin', '🐧', 'Pinguin'], ['delfin', '🐬', 'Delfin'],
    ['erdbeere', '🍓', 'Erdbeere'], ['schluessel', '🔑', 'Schlüssel'],
    ['krone', '👑', 'Krone'], ['diamant', '💎', 'Diamant'],
    ['kirsche', '🍒', 'Kirsche'], ['pfirsich', '🍑', 'Pfirsich'],
    ['ananas', '🍍', 'Ananas'], ['kiwi', '🥝', 'Kiwi'],
    ['melone', '🍉', 'Melone'], ['zitrone', '🍋', 'Zitrone'],
    ['birne', '🍐', 'Birne'], ['heidelbeere', '🫐', 'Heidelbeere']
  ];
  var MEMORY_MOTIF_ALIASES = {
    dog: 'hund', cat: 'katze', fox: 'fuchs', lion: 'loewe',
    frog: 'frosch', butterfly: 'schmetterling', flower: 'blume',
    sun: 'sonne', moon: 'mond', star: 'stern', heart: 'herz',
    apple: 'apfel', banana: 'banane', grape: 'traube', grapes: 'traube',
    car: 'auto', plane: 'flugzeug', ship: 'schiff', boat: 'schiff',
    guitar: 'gitarre', rocket: 'rakete', rainbow: 'regenbogen',
    mushroom: 'pilz', owl: 'eule', penguin: 'pinguin',
    dolphin: 'delfin', strawberry: 'erdbeere', key: 'schluessel',
    crown: 'krone', diamond: 'diamant', loewe: 'loewe',
    'löwe': 'loewe', schluessel: 'schluessel', 'schlüssel': 'schluessel'
  };
  var MEMORY_COLORS = ['#ff2e55', '#2255ff', '#1fae4e', '#f5b800',
    '#9d4edd', '#00b4d8', '#fb8500', '#ef476f'];
  // Roh-Symbol (ID, Zahl oder Emoji) -> {key, icon, label, color}
  function memoryMotif(raw) {
    if (raw == null || raw === '') return null;
    if (typeof raw === 'object') {
      return memoryMotif(raw.symbol != null ? raw.symbol
        : raw.icon != null ? raw.icon
        : raw.emoji != null ? raw.emoji
        : raw.pair_id != null ? raw.pair_id
        : raw.pair != null ? raw.pair
        : raw.motif != null ? raw.motif : raw.value);
    }
    var s = String(raw).trim();
    var num = /^(?:pair[-_ ]?)?(\d+)$/i.exec(s);
    if (num) {
      var m = MEMORY_MOTIFS[Number(num[1]) % MEMORY_MOTIFS.length];
      return { key: m[0], icon: m[1], label: m[2],
        color: MEMORY_COLORS[Number(num[1]) % MEMORY_COLORS.length] };
    }
    var id = s.toLowerCase().replace(/[\s-]+/g, '_');
    id = MEMORY_MOTIF_ALIASES[id] || id;
    for (var i = 0; i < MEMORY_MOTIFS.length; i++)
      if (MEMORY_MOTIFS[i][0] === id)
        return { key: id, icon: MEMORY_MOTIFS[i][1],
          label: MEMORY_MOTIFS[i][2],
          color: MEMORY_COLORS[i % MEMORY_COLORS.length] };
    for (var k = 0; k < MEMORY_MOTIFS.length; k++)
      if (MEMORY_MOTIFS[k][1] === s)
        return { key: MEMORY_MOTIFS[k][0], icon: s,
          label: MEMORY_MOTIFS[k][2],
          color: MEMORY_COLORS[k % MEMORY_COLORS.length] };
    // Emoji direkt vom Server oder unbekannte ID: ehrlich zeigen,
    // was da ist (kurz), Farbe stabil aus dem Text ableiten.
    var hash = 0;
    for (var j = 0; j < s.length; j++) hash = (hash * 31 + s.charCodeAt(j)) >>> 0;
    var isText = /^[a-zA-ZäöüÄÖÜß0-9 _-]+$/.test(s);
    return { key: s, icon: isText ? '🃏' : s.slice(0, 4),
      label: isText ? s : 'Motiv',
      color: MEMORY_COLORS[hash % MEMORY_COLORS.length] };
  }
  function memoryCardBack(cls) {
    return '<span class="mem-face mem-back' + (cls ? ' ' + cls : '') +
      '" aria-hidden="true"><span class="mem-back-mark">🧠</span></span>';
  }
  // Eine Karte mit Flip-Aufbau: Ruecken + Vorderseite im selben
  // Knoten, Klasse "open" dreht per CSS (Transition). Das Motiv
  // steht nur im HTML, wenn die Karte offen ist (oder gerade
  // sichtbar zurueckdreht, s. renderMemoryState).
  function memoryCardHtml(card, opts) {
    opts = opts || {};
    var open = !!(card.faceUp || card.matched);
    var motif = open || opts.showMotif ? card.motif : null;
    return '<span class="mem-inner' + (open ? ' open' : '') +
      '" aria-hidden="true">' + memoryCardBack() +
      '<span class="mem-face mem-front"' +
      (motif ? ' style="--mem-c:' + motif.color + '"' : '') + '>' +
      (motif ? '<span class="mem-icon">' + esc(motif.icon) + '</span>' +
        '<span class="mem-label">' + esc(motif.label) + '</span>' : '') +
      '</span></span>';
  }
  function memoryBool(v) { return v === true || v === 1 || v === 'true'; }
  // Engine-View -> einheitliche Anzeige-Form. Fehlende Felder
  // bleiben ehrlich leer/unbekannt (null), nichts wird erfunden.
  function normalizeMemory(st, players) {
    st = st || {};
    var nest = st.memory || {};
    function pick() {
      for (var i = 0; i < arguments.length; i++)
        if (arguments[i] != null) return arguments[i];
      return null;
    }
    function intOrNull(v) {
      var n = numOrNull123(v); // 123: {toString:0} warf
      return v != null && Number.isInteger(n) && n >= 0 && n <= 1000000 ? n : null;
    }
    var rawCards = pick(st.cards, st.board, st.grid, st.deck, st.tiles,
      nest.cards, nest.board, nest.grid, nest.deck, nest.tiles);
    // Brett darf auch Reihen von Karten sein.
    if (Array.isArray(rawCards) && rawCards.length &&
        rawCards.every(function (r) { return Array.isArray(r); }))
      rawCards = rawCards.slice(0, 12).reduce(function (a, r) {
        return a.concat(r.slice(0, 12)); }, []);
    var openRaw = pick(st.open_cards, st.openCards, st.flipped,
      st.face_up_cards, nest.open_cards, nest.openCards, nest.flipped,
      nest.face_up_cards);
    var openSet = {};
    if (Array.isArray(openRaw)) openRaw.slice(0, 96).forEach(function (v) {
      var idx = v && typeof v === 'object'
        ? intOrNull(pick(v.index, v.card_index, v.cell, v.id))
        : intOrNull(v);
      if (idx != null) openSet[idx] = true;
    });
    var matchedRaw = pick(st.matched_cards, st.matchedCards,
      nest.matched_cards, nest.matchedCards);
    var matchedSet = {};
    if (Array.isArray(matchedRaw)) matchedRaw.slice(0, 96).forEach(function (v) {
      var idx = v && typeof v === 'object'
        ? intOrNull(pick(v.index, v.card_index, v.cell, v.id))
        : intOrNull(v);
      if (idx != null) matchedSet[idx] = true;
    });
    var cards = null;
    if (Array.isArray(rawCards)) {
      cards = rawCards.slice(0, 96).map(function (raw, i) {
        var c = raw && typeof raw === 'object' ? raw : {};
        var index = intOrNull(pick(c.index, c.card_index, c.cell,
          c.position, i));
        if (index == null) index = i;
        var matched = memoryBool(pick(c.matched, c.found, c.taken,
          c.is_matched)) || !!matchedSet[index];
        var faceUp = matched || memoryBool(pick(c.face_up, c.faceUp,
          c.open, c.flipped, c.revealed, c.is_open)) || !!openSet[index];
        var rawSymbol = typeof raw === 'string' || typeof raw === 'number'
          ? raw
          : pick(c.symbol, c.icon, c.emoji, c.motif, c.pair_id,
              c.pairId, c.pair, c.value, c.kind);
        return {
          index: index,
          // Verdecktes Motiv verwerfen: nie anzeigen, nie im DOM.
          motif: faceUp ? memoryMotif(rawSymbol) : null,
          faceUp: faceUp, matched: matched,
          ownerSeat: seatKey124(pick(c.owner_seat, c.ownerSeat, // 124
            c.matched_by, c.found_by, c.owner, null))
        };
      });
      cards.sort(function (a, b) { return a.index - b.index; });
    }
    var cols = intOrNull(pick(st.cols, st.columns, st.width,
      nest.cols, nest.columns, nest.width));
    var rows = intOrNull(pick(st.rows, st.height, nest.rows, nest.height));
    if (cols) cols = Math.max(2, Math.min(12, cols));
    if (!cols && cards && cards.length) {
      cols = cards.length <= 12 ? 4 : cards.length <= 16 ? 4
        : cards.length <= 20 ? 5 : 6;
    }
    if (!rows && cards && cols) rows = Math.ceil(cards.length / cols);
    // Punkte/Paare je Sitz: scores-Objekt/Liste oder am Spieler.
    // Engine: pairs/pair_counts = Paaranzahl, scores = Paare x 10.
    var scoresRaw = pick(st.pairs, st.pair_counts, nest.pairs,
      nest.pair_counts, st.scores, st.points, nest.scores, nest.points);
    var pointsRaw = pick(st.scores, st.points, nest.scores, nest.points);
    var scores = Object.create(null), points = Object.create(null); // 123
    (players || []).slice(0, 8).forEach(function (pl, pi) { // 124 Scan-Deckel
      var v = null;
      if (Array.isArray(scoresRaw)) v = scoresRaw[pi];
      else if (scoresRaw && typeof scoresRaw === 'object')
        v = ownSeat124(scoresRaw, pl, pi); // 124
      if (v && typeof v === 'object')
        v = pick(v.pairs, v.score, v.points, v.count);
      if (v == null && pl)
        v = pick(pl.pairs, pl.pair_count, pl.pairs_found, pl.score,
          pl.points);
      scores[pl.seat] = intOrNull(v);
      var pv = null;
      if (Array.isArray(pointsRaw)) pv = pointsRaw[pi];
      else if (pointsRaw && typeof pointsRaw === 'object')
        pv = ownSeat124(pointsRaw, pl, pi); // 124
      points[pl.seat] = intOrNull(pv);
    });
    var legalRaw = pick(st.legal_cards, st.legalCards, st.legal_indices,
      st.legal_moves, st.legalMoves, st.legal,
      nest.legal_cards, nest.legalCards, nest.legal_indices,
      nest.legal_moves, nest.legalMoves, nest.legal);
    var legal = null;
    if (Array.isArray(legalRaw)) {
      legal = [];
      legalRaw.slice(0, 96).forEach(function (v) {
        var idx = v && typeof v === 'object'
          ? intOrNull(pick(v.index, v.card_index, v.cell, v.card, v.id))
          : intOrNull(v);
        if (idx != null && legal.indexOf(idx) < 0) legal.push(idx);
      });
    }
    var phase = cleanText99(pick(st.phase, nest.phase, '')).toLowerCase() // 123;
    var resolving = memoryBool(pick(st.resolving, nest.resolving)) ||
      phase === 'resolve' || phase === 'resolving' || phase === 'wait';
    var matchedCount = cards
      ? cards.filter(function (c) { return c.matched; }).length : null;
    var pairsTotal = intOrNull(pick(st.pairs_total, st.total_pairs,
      st.pair_count, nest.pairs_total, nest.total_pairs, nest.pair_count));
    if (pairsTotal == null && cards && cards.length && cards.length % 2 === 0)
      pairsTotal = cards.length / 2;
    var pairsFound = intOrNull(pick(st.pairs_found, st.found_pairs,
      nest.pairs_found, nest.found_pairs));
    if (pairsFound == null && matchedCount != null)
      pairsFound = matchedCount / 2;
    var pairsLeft = intOrNull(pick(st.pairs_remaining, st.remaining_pairs,
      st.pairs_left, nest.pairs_remaining, nest.remaining_pairs,
      nest.pairs_left));
    if (pairsLeft == null && pairsTotal != null && pairsFound != null)
      pairsLeft = Math.max(0, pairsTotal - pairsFound);
    var revealRaw = pick(st.last_reveal, st.lastReveal,
      nest.last_reveal, nest.lastReveal, null);
    var lastReveal = null;
    if (revealRaw && typeof revealRaw === 'object' &&
        Array.isArray(revealRaw.cards)) {
      lastReveal = {
        seat: pick(revealRaw.seat, revealRaw.player_seat, null),
        matched: revealRaw.matched === true,
        cards: revealRaw.cards.map(function (c) {
          return { index: intOrNull(c && pick(c.index, c.card_index,
              c.cell, c.id)),
            motif: memoryMotif(c && pick(c.symbol, c.motif, c.pair_id)) };
        }).filter(function (c) { return c.index != null && c.motif; })
      };
      if (lastReveal.cards.length !== 2) lastReveal = null;
    }
    var canFlipRaw = pick(st.can_flip, st.canFlip, nest.can_flip,
      nest.canFlip);
    return {
      cards: cards, cols: cols, rows: rows, scores: scores,
      points: points,
      pointsPerPair: intOrNull(pick(st.points_per_pair,
        nest.points_per_pair)),
      canFlip: typeof canFlipRaw === 'boolean' ? canFlipRaw : null,
      moveCount: intOrNull(pick(st.move_count, nest.move_count)),
      lastReveal: lastReveal,
      legal: legal, phase: phase, resolving: resolving,
      pairsTotal: pairsTotal, pairsFound: pairsFound,
      pairsLeft: pairsLeft,
      draw: pick(st.draw, nest.draw) === true,
      tiedSeats: pick(st.tied_seats, nest.tied_seats, null),
      lastMove: pick(st.last_move, st.lastMove, nest.last_move,
        nest.lastMove, null)
    };
  }
  // Aufdeckbare Karten: Server-Liste gewinnt immer. Nur wenn sie
  // ganz fehlt, aus dem echten Brett ableiten (verdeckt, nicht
  // gefunden, hoechstens 2 offen; Anzeige, Server entscheidet).
  function memoryLegalCards(mem) {
    if (mem.legal) return mem.legal;
    if (!mem.cards || mem.resolving) return [];
    var open = mem.cards.filter(function (c) {
      return c.faceUp && !c.matched;
    }).length;
    if (open >= 2) return [];
    return mem.cards.filter(function (c) {
      return !c.faceUp && !c.matched;
    }).map(function (c) { return c.index; });
  }
  var MEMORY_ACTION_IDS = ['flip_card', 'flip', 'reveal_card', 'reveal',
    'turn_card', 'open_card', 'pick_card', 'select_card', 'memory_flip',
    'aufdecken'];
  // Zug-Aktion bauen: exakte Server-Aktion aus state.actions
  // bevorzugen (Body uebernehmen, fehlende Felder ergaenzen),
  // sonst die Vertrags-Aktion flip_card {index}.
  function memoryActionFor(actions, index) {
    var list = (Array.isArray(actions) ? actions.slice(0, 64) : []).filter /* 124 */(function (a) {
      return a && MEMORY_ACTION_IDS.indexOf(String(a.id).toLowerCase()) >= 0;
    });
    function bodyIndex(a) {
      if (!a.body) return null;
      var v = a.body.index != null ? a.body.index
        : a.body.card_index != null ? a.body.card_index
        : a.body.cell != null ? a.body.cell
        : a.body.card != null ? a.body.card : a.body.id;
      var n = Number(v);
      return v != null && Number.isInteger(n) ? n : null;
    }
    var exact = list.find(function (a) { return bodyIndex(a) === index; });
    var generic = list.find(function (a) { return bodyIndex(a) == null; });
    var found = exact || generic || null;
    var body = Object.assign({}, found && found.body ? found.body : {});
    if (body.index == null && body.card_index == null && body.cell == null) {
      body.index = index; body.card_index = index;
    }
    return { id: found ? found.id : 'flip_card', body: body };
  }
  function memoryIsOwnAction(a) {
    return !!(a && a.id &&
      MEMORY_ACTION_IDS.indexOf(String(a.id).toLowerCase()) >= 0);
  }
  // Letzten echten Zug erklaeren (aufgedeckt/Paar/kein Paar).
  function memoryLastMoveText(room, mem, finished) {
    var lm = mem.lastMove;
    if (!lm || typeof lm !== 'object') return '';
    var seat = lm.seat != null ? lm.seat
      : lm.player_seat != null ? lm.player_seat : lm.by;
    var who = seat != null ? seatLabel(room, seat) : 'Jemand';
    var type = cleanText99(lm.action || lm.type || lm.move).toLowerCase(); // 123
    var reveal = mem.lastReveal;
    var motif = memoryMotif(lm.symbol != null ? lm.symbol
      : lm.motif != null ? lm.motif
      : lm.pair_id != null ? lm.pair_id : lm.pair) ||
      (reveal && reveal.cards[0] ? reveal.cards[0].motif : null);
    var motifTxt = motif ? motif.icon + ' ' + motif.label : 'ein Motiv';
    var isMatch = lm.match === true || lm.matched === true ||
      lm.is_pair === true || type === 'pair' || type === 'match';
    var isMiss = lm.match === false || lm.matched === false ||
      type === 'miss' || type === 'no_pair' || type === 'mismatch';
    if (isMatch) {
      var again = !finished && room.state &&
        room.state.turn_seat != null && seat != null &&
        seatKey124(room.state.turn_seat) === seatKey124(seat); // 124
      return '🧠 ' + who + ' hat ein Paar gefunden: ' + motifTxt +
        ' ×2 – +' + (mem.pointsPerPair || 10) +
        ' Punkte! Karten bleiben offen' +
        (again ? ', ' + who + ' darf nochmal.' : '.');
    }
    if (isMiss) {
      var m2 = memoryMotif(lm.symbol2 != null ? lm.symbol2
        : lm.second_symbol != null ? lm.second_symbol : lm.other) ||
        (reveal && reveal.cards[1] ? reveal.cards[1].motif : null);
      return '🧠 ' + who + ': ' + motifTxt +
        (m2 ? ' und ' + m2.icon + ' ' + m2.label : '') +
        ' – kein Paar, Karten drehen sich zurück.';
    }
    if (type && MEMORY_ACTION_IDS.indexOf(type) < 0 &&
        type !== 'flip_card') return '';
    return '🧠 ' + who + ' hat ' + motifTxt + ' aufgedeckt.';
  }
  // Vorschau: Raster mit offenen Paaren + Ruecken (reine Anzeige).
  function memoryPreview() {
    var demo = [
      { index: 0, motif: memoryMotif('kirsche'), faceUp: true, matched: true },
      { index: 1, motif: null, faceUp: false, matched: false },
      { index: 2, motif: memoryMotif('ananas'), faceUp: true, matched: false },
      { index: 3, motif: null, faceUp: false, matched: false },
      { index: 4, motif: null, faceUp: false, matched: false },
      { index: 5, motif: memoryMotif('kirsche'), faceUp: true, matched: true },
      { index: 6, motif: null, faceUp: false, matched: false },
      { index: 7, motif: null, faceUp: false, matched: false },
      { index: 8, motif: null, faceUp: false, matched: false },
      { index: 9, motif: null, faceUp: false, matched: false },
      { index: 10, motif: memoryMotif('melone'), faceUp: true, matched: false },
      { index: 11, motif: null, faceUp: false, matched: false }
    ];
    var html = '<div class="pv-memory" aria-hidden="true">' +
      demo.map(function (c) {
        return '<span class="pv-mem-card' + (c.matched ? ' matched' : '') +
          '">' + memoryCardHtml(c) + '</span>';
      }).join('') + '</div>';
    return html + '<p class="pv-cap">Verdeckte Karten im Raster: zwei ' +
      'aufdecken – gleiches Motiv = Paar + Punkt, Karten bleiben offen. ' +
      'Kein Paar: zurückdrehen, nächster ist dran. Merk dir die Motive!</p>';
  }

  // ---- Quiz (Snapshot 62): echtes Wissensspiel, 2-4 Spieler ----
  // Engine macht KI4. Vertrag: alle Spieler beantworten dieselbe
  // Frage gleichzeitig (Server-Typ "quiz"), 4 Antworten A-D,
  // Timer vom Server, Punkte (richtig + ggf. Tempo-Bonus),
  // danach Aufloesung mit richtiger Antwort + wer was gewaehlt
  // hat. State-View (oben oder im Spiegel st.quiz): question
  // {id,text,category,answers/options[4]}, question_index/
  // question_number, total_questions, phase (question/
  // answering/reveal/finished), scores/correct_counts je Sitz,
  // answered_seats/player_answers, your_answer, correct_index
  // (NUR in der Aufloesung), explanation, deadline_at/
  // seconds_left/time_limit_seconds, last_move. Zug: answer
  // {answer_index} (POST /:id/action wie gehabt, exakte
  // Server-Aktionen aus state.actions werden bevorzugt).
  // WICHTIG Geheimhaltung wie Memory: Die richtige Antwort wird
  // vor der Aufloesung nie gerendert - die Normalisierung
  // verwirft correct_index & Co., selbst wenn der Server sie zu
  // frueh mitschicken sollte. Auch fremde Antworten sieht man
  // vorher nur als "hat geantwortet", nie welche (Bot Tim/Lisa
  // antwortet sichtbar mit, seine Wahl zeigt die Aufloesung).
  var QUIZ_LETTERS = ['A', 'B', 'C', 'D'];
  var QUIZ_SHAPES = ['▲', '◆', '●', '■'];
  var QUIZ_COLORS = ['#ff2e55', '#2255ff', '#f5b800', '#1fae4e'];
  function quizPick() {
    for (var i = 0; i < arguments.length; i++)
      if (arguments[i] != null) return arguments[i];
    return null;
  }
  function quizInt(v) {
    var n = numOrNull123(v); // 123: {toString:0} warf
    return v != null && v !== '' && Number.isInteger(n)
      ? Math.max(-1000000, Math.min(1000000, n)) : null;
  }
  function quizBool(v) { return v === true || v === 1 || v === 'true'; }
  // Antwort-Index aus Zahl, Buchstabe (A-D) oder Antwort-Text/-ID.
  function quizAnswerIndex(raw, answers) {
    if (raw == null || raw === '') return null;
    if (typeof raw === 'object')
      return quizAnswerIndex(quizPick(raw.answer_index, raw.index,
        raw.choice, raw.answer, raw.option, raw.id), answers);
    var n = quizInt(raw);
    if (n != null) return n >= 0 && n <= 3 ? n : null;
    var s = String(raw).trim();
    var letter = QUIZ_LETTERS.indexOf(s.toUpperCase());
    if (letter >= 0 && s.length === 1) return letter;
    if (answers) {
      for (var i = 0; i < answers.length; i++)
        if (String(answers[i].id) === s || answers[i].text === s) return i;
    }
    return null;
  }
  function quizAnswers(rawList) {
    if (!Array.isArray(rawList)) return null;
    var out = rawList.slice(0, 4).map(function (raw, i) {
      if (raw && typeof raw === 'object')
        return { index: i,
          id: quizPick(raw.id, raw.key, i),
          text: capText100(quizPick(raw.text, raw.label, raw.title,
            raw.answer, raw.value, ''), 300) };
      return { index: i, id: i, text: capText100(raw, 300) };
    });
    return out.length ? out : null;
  }
  // Engine-View -> einheitliche Anzeige-Form. Fehlende Felder
  // bleiben ehrlich leer/unbekannt (null), nichts wird erfunden.
  function normalizeQuiz(st, players) {
    st = st || {};
    var nest = st.quiz || {};
    var qRaw = quizPick(st.question, nest.question,
      typeof st.current_question === 'object' ? st.current_question : null,
      typeof nest.current_question === 'object' ? nest.current_question : null);
    var q = qRaw && typeof qRaw === 'object' ? qRaw
      : (typeof qRaw === 'string' ? { text: qRaw } : {});
    var answers = quizAnswers(quizPick(q.answers, q.options, q.choices,
      st.answers, st.options, st.choices,
      nest.answers, nest.options, nest.choices));
    var phase = cleanText99(quizPick(st.phase, nest.phase, q.phase, '')) // 123
      .toLowerCase();
    var revealed = quizBool(quizPick(st.revealed, nest.revealed,
        q.revealed)) ||
      ['reveal', 'revealed', 'result', 'results', 'answer_reveal',
       'solution', 'finished', 'done', 'ended'].indexOf(phase) >= 0 || !!st.game_over;
    // Richtige Antwort + Erklaerung nur in der Aufloesung.
    var correctIndex = revealed ? quizAnswerIndex(quizPick(
      st.correct_index, st.correct_answer_index, nest.correct_index,
      nest.correct_answer_index, q.correct_index, q.correct_answer_index,
      st.correct_answer, nest.correct_answer, q.correct_answer,
      st.solution, nest.solution, q.solution), answers) : null;
    var qIndex = quizInt(quizPick(st.question_index, nest.question_index,
      st.current_question_index, nest.current_question_index, q.index));
    var qNumber = quizInt(quizPick(st.question_number, nest.question_number,
      q.number, qIndex != null ? qIndex + 1 : null));
    var total = quizInt(quizPick(st.total_questions, st.questions_total,
      st.question_count, st.total, nest.total_questions,
      nest.questions_total, nest.question_count, nest.total));
    // Punkte / richtige Antworten / Serien je Sitz.
    function seatValues(rawList, playerFields) {
      var out = Object.create(null); // 123 Proto-Sitz
      (players || []).slice(0, 8).forEach(function (pl, pi) { // 124 Scan-Deckel
        var v = null;
        for (var r = 0; r < rawList.length && v == null; r++) {
          var raw = rawList[r];
          if (Array.isArray(raw)) v = raw[pi];
          else if (raw && typeof raw === 'object')
            v = ownSeat124(raw, pl, pi); // 124
          if (v && typeof v === 'object')
            v = quizPick(v.score, v.points, v.correct, v.count, v.value);
        }
        if (v == null && pl)
          for (var f = 0; f < playerFields.length && v == null; f++)
            v = pl[playerFields[f]];
        out[pl.seat] = quizInt(v);
      });
      return out;
    }
    var scores = seatValues([st.scores, st.points, nest.scores,
      nest.points], ['score', 'points']);
    var correctCounts = seatValues([st.correct_counts, st.correct,
      nest.correct_counts, nest.correct],
      ['correct_count', 'correct', 'correct_answers']);
    var streaks = seatValues([st.streaks, nest.streaks], ['streak']);
    // Wer hat schon geantwortet (Wahl erst in der Aufloesung zeigen).
    var answeredRaw = quizPick(st.player_answers, st.answers_by_seat,
      st.answered, st.answers_given, st.results,
      nest.player_answers, nest.answers_by_seat, nest.answered,
      nest.answers_given, nest.results);
    var answeredSeatsRaw = quizPick(st.answered_seats, nest.answered_seats);
    var answered = Object.create(null); // 123
    (players || []).slice(0, 8).forEach(function (pl, pi) { // 124 Scan-Deckel
      var entry = null;
      if (Array.isArray(answeredRaw))
        entry = answeredRaw.slice(0, 64).find(function (e) { // 124
          return e && typeof e === 'object' &&
            seatKey124(quizPick(e.seat, e.player_seat, '')) === seatKey124(pl.seat); // 124
        }) || answeredRaw[pi];
      else if (answeredRaw && typeof answeredRaw === 'object')
        entry = ownSeat124(answeredRaw, pl, pi); // 124
      var has = false, choice = null, correct = null, gained = null;
      if (entry != null && entry !== false) {
        has = true;
        if (typeof entry === 'object') {
          choice = quizAnswerIndex(quizPick(entry.answer_index,
            entry.index, entry.choice, entry.answer, entry.option),
            answers);
          if (typeof entry.correct === 'boolean') correct = entry.correct;
          gained = quizInt(quizPick(entry.points, entry.gained,
            entry.points_gained, entry.score_gained));
          if (quizBool(entry.answered) === false &&
              entry.answered != null && choice == null) has = false;
        } else choice = quizAnswerIndex(entry, answers);
      }
      if (Array.isArray(answeredSeatsRaw) &&
          answeredSeatsRaw.slice(0, 64).some(function (s) { // 124
            return seatKey124(s) === seatKey124(pl.seat);
          })) has = true;
      if (pl && (quizBool(pl.answered) || quizBool(pl.has_answered)))
        has = true;
      if (choice == null && pl)
        choice = quizAnswerIndex(quizPick(pl.answer_index, pl.answer),
          answers);
      if (choice != null) has = true;
      if (correct == null && revealed && choice != null &&
          correctIndex != null) correct = choice === correctIndex;
      answered[pl.seat] = { answered: has, choice: choice,
        correct: correct, gained: gained };
    });
    var yourAnswer = quizAnswerIndex(quizPick(st.your_answer,
      st.my_answer, nest.your_answer, nest.my_answer), answers);
    // Timer: Deadline (Epoch s/ms oder ISO) oder Restsekunden.
    var deadlineRaw = quizPick(st.deadline_at, st.ends_at,
      st.question_ends_at, st.deadline, nest.deadline_at, nest.ends_at,
      nest.question_ends_at, nest.deadline, q.deadline_at, q.ends_at);
    var deadline = null;
    if (typeof deadlineRaw === 'number' && deadlineRaw > 0)
      deadline = deadlineRaw < 1e12 ? deadlineRaw * 1000 : deadlineRaw;
    else if (typeof deadlineRaw === 'string' && deadlineRaw) {
      var parsed = Date.parse(deadlineRaw);
      if (!isNaN(parsed)) deadline = parsed;
    }
    var secondsLeftRaw = quizPick(st.seconds_left, st.time_left,
      st.time_remaining, st.remaining_seconds, nest.seconds_left,
      nest.time_left, nest.time_remaining, nest.remaining_seconds);
    var secondsLeft = secondsLeftRaw == null ? null
      : Math.min(3600, Math.max(0, Number(secondsLeftRaw)));
    if (secondsLeft != null && !isFinite(secondsLeft)) secondsLeft = null;
    // Snapshot 95: Server liefert remaining_ms + server_now -
    // relativ rechnen statt Server-Deadline gegen die
    // Geraeteuhr (falsche Handy-Uhr sperrte Antworten zu
    // frueh oder liess sie nach Server-Schluss tippbar).
    var remainingRaw = quizPick(st.remaining_ms, nest.remaining_ms,
      q.remaining_ms);
    var remainingMs = remainingRaw == null ? null
      : Math.min(3600000, Math.max(0, numOrNull123(remainingRaw))); // 123
    if (remainingMs != null && !isFinite(remainingMs)) remainingMs = null;
    var serverNowRaw = quizPick(st.server_now, nest.server_now,
      q.server_now);
    var serverNow = typeof serverNowRaw === 'number' && serverNowRaw > 0
      ? (serverNowRaw < 1e12 ? serverNowRaw * 1000 : serverNowRaw)
      : null;
    var limitRaw = quizPick(st.time_limit_seconds, st.time_limit,
      st.question_seconds, st.seconds_per_question, st.timer_seconds,
      nest.time_limit_seconds, nest.time_limit, nest.question_seconds,
      nest.seconds_per_question, nest.timer_seconds, q.time_limit_seconds);
    var timeLimit = limitRaw == null ? null : numOrNull123(limitRaw); // 123
    if (timeLimit != null && (!isFinite(timeLimit) || timeLimit <= 0))
      timeLimit = null;
    if (timeLimit != null) timeLimit = Math.min(3600, timeLimit);
    // Snapshot 100: Riesen-Deadline ergab Timer 'Infinity'.
    if (deadline != null && (!isFinite(deadline) ||
        deadline > Date.now() + 3600000)) deadline = null;
    var canAnswerRaw = quizPick(st.can_answer, nest.can_answer);
    return {
      questionId: quizPick(q.id, st.question_id, nest.question_id, null),
      questionText: capText100(quizPick(q.text, q.question, q.title,
        q.prompt, st.question_text, nest.question_text, ''), 1000),
      category: capText100(quizPick(q.category, st.category,
        nest.category, ''), 80),
      difficulty: capText100(quizPick(q.difficulty, st.difficulty,
        nest.difficulty, ''), 40),
      answers: answers, phase: phase, revealed: revealed,
      correctIndex: correctIndex,
      explanation: revealed ? capText100(quizPick(st.explanation,
        nest.explanation, q.explanation, ''), 1000) : '',
      questionIndex: qIndex, questionNumber: qNumber, total: total,
      scores: scores, correctCounts: correctCounts, streaks: streaks,
      answered: answered, yourAnswer: yourAnswer,
      deadline: deadline, secondsLeft: secondsLeft, remainingMs: remainingMs,
      serverNow: serverNow, timeLimit: timeLimit,
      canAnswer: typeof canAnswerRaw === 'boolean' ? canAnswerRaw : null,
      simultaneous: quizBool(quizPick(st.simultaneous, nest.simultaneous,
        st.all_answer, nest.all_answer)),
      pointsPerCorrect: quizInt(quizPick(st.points_per_correct,
        nest.points_per_correct, st.points_correct)),
      draw: quizPick(st.draw, nest.draw) === true,
      tiedSeats: quizPick(st.tied_seats, nest.tied_seats, null),
      lastMove: quizPick(st.last_move, st.lastMove, nest.last_move,
        nest.lastMove, null),
      lastResult: quizPick(st.last_result, nest.last_result, null)
    };
  }
  var QUIZ_ACTION_IDS = ['answer', 'answer_question', 'choose_answer',
    'select_answer', 'quiz_answer', 'submit_answer', 'pick_answer',
    'antworten'];
  // Zug-Aktion bauen: exakte Server-Aktion je Antwort bevorzugen
  // (Body uebernehmen, fehlende Felder ergaenzen), sonst die
  // Vertrags-Aktion answer {answer_index}.
  function quizActionFor(actions, answer) {
    var idx = answer && typeof answer === 'object' ? answer.index : answer;
    var list = (Array.isArray(actions) ? actions.slice(0, 64) : []).filter /* 124 */(function (a) {
      return a && QUIZ_ACTION_IDS.indexOf(String(a.id).toLowerCase()) >= 0;
    });
    function bodyIndex(a) {
      if (!a.body) return null;
      return quizAnswerIndex(quizPick(a.body.answer_index, a.body.index,
        a.body.choice, a.body.answer, a.body.option, a.body.answer_id,
        a.body.id, a.body.value), null) != null
        ? quizAnswerIndex(quizPick(a.body.answer_index, a.body.index,
            a.body.choice, a.body.answer, a.body.option), null)
        : (answer && a.body.answer_id != null &&
            String(a.body.answer_id) === String(answer.id) ? idx : null);
    }
    var exact = list.find(function (a) { return bodyIndex(a) === idx; });
    var generic = list.find(function (a) { return bodyIndex(a) == null; });
    var found = exact || generic || null;
    var body = Object.assign({}, found && found.body ? found.body : {});
    if (body.answer_index == null && body.index == null &&
        body.choice == null && body.answer == null &&
        body.answer_id == null) {
      body.answer_index = idx; body.index = idx; body.choice = idx;
      body.answer = idx;
      if (answer && answer.id != null && String(answer.id) !== String(idx))
        body.answer_id = answer.id;
    }
    return { id: found ? found.id : 'answer', body: body };
  }
  function quizIsOwnAction(a) {
    return !!(a && a.id &&
      QUIZ_ACTION_IDS.indexOf(String(a.id).toLowerCase()) >= 0);
  }
  // Letzten echten Zug erklaeren. Vor der Aufloesung wird die
  // gewaehlte Antwort nie genannt (nur "hat geantwortet") -
  // Bot Tim/Lisa antwortet so sichtbar mit, ohne zu verraten.
  function quizLastMoveText(room, quiz, finished) {
    var lm = quiz.lastMove;
    if (!lm || typeof lm !== 'object') return '';
    var seat = lm.seat != null ? lm.seat
      : lm.player_seat != null ? lm.player_seat : lm.by;
    var who = seat != null ? seatLabel(room, seat) : 'Jemand';
    var type = cleanText99(lm.action || lm.type || lm.move).toLowerCase(); // 123
    if (type && QUIZ_ACTION_IDS.indexOf(type) < 0 &&
        type !== 'timeout' && type !== 'time_up') return '';
    if (type === 'timeout' || type === 'time_up' || lm.timeout === true)
      return '⏰ Zeit um bei ' + who + ' – keine Antwort, keine Punkte.';
    var choice = quizAnswerIndex(quizPick(lm.answer_index, lm.index,
      lm.choice, lm.answer), quiz.answers);
    // Snapshot 81: correct-Flag allein oeffnet nichts - fremde
    // Wahl bleibt bis zur Aufloesung geheim, auch wenn der
    // Server sie im last_move mitschicken sollte.
    var known = quiz.revealed || finished;
    if (!known || choice == null)
      return '❓ ' + who + ' hat geantwortet – Auflösung gleich!';
    var ans = quiz.answers && quiz.answers[choice];
    var gained = quizInt(quizPick(lm.points, lm.gained,
      lm.points_gained));
    var correct = typeof lm.correct === 'boolean' ? lm.correct
      : (quiz.correctIndex != null ? choice === quiz.correctIndex : null);
    return '❓ ' + who + ' hat ' + QUIZ_LETTERS[choice] +
      (ans ? ' „' + ans.text + '“' : '') + ' gewählt – ' +
      (correct === true
        ? 'richtig!' + (gained != null ? ' +' + gained + ' Punkte 🎉' : '')
        : correct === false ? 'leider falsch.' : 'Auflösung steht oben.');
  }
  // Vorschau: Frage-Karte mit 4 Antworten + Timer (reine Anzeige,
  // kein Spielstand, keine echten Punkte).
  function quizPreview() {
    var demo = ['6 Beine', '8 Beine', '4 Beine', '10 Beine'];
    var html = '<div class="pv-quiz" aria-hidden="true">' +
      '<p class="pv-quiz-q">❓ Wie viele Beine hat eine Spinne?</p>' +
      '<div class="pv-quiz-timer"><span></span></div>' +
      '<div class="pv-quiz-answers">' + demo.map(function (t, i) {
        return '<span class="pv-quiz-answer" style="--quiz-c:' +
          QUIZ_COLORS[i] + '"><strong>' + QUIZ_LETTERS[i] + ' ' +
          QUIZ_SHAPES[i] + '</strong> ' + esc(t) + '</span>';
      }).join('') + '</div></div>';
    return html + '<p class="pv-cap">Alle beantworten dieselbe Frage ' +
      'gleichzeitig: eine von 4 Antworten antippen, bevor der Timer ' +
      'abläuft. Richtig gibt Punkte, schnell richtig noch mehr – ' +
      'danach zeigt die Auflösung, wer was gewählt hat.</p>';
  }

  var PREVIEWS = { ludo: ludoPreview, 'vier-gewinnt': c4Preview,
    'tic-tac-toe': tttPreview, kniffel: kniffelPreview,
    'mau-mau': mauPreview, domino: dominoPreview,
    memory: memoryPreview, quiz: quizPreview };

  // Snapshot 62: Genau acht Spiele - Mensch ärgere dich nicht
  // (Snapshot 55), Vier gewinnt (56), Tic-Tac-Toe (57), Kniffel
  // (58), Mau-Mau (59), Domino (60), Memory (61) und Quiz
  // (komplett neu, 2-4 Spieler, Wissensspiel). Alle anderen
  // Spiele bleiben gelöscht, bis sie einzeln fertig neu gebaut
  // wieder reinkommen. Alle acht stehen fest hier im
  // Spiele-Raum (games/), damit sie unabhaengig davon da sind,
  // ob die Live-Quelle sie schon listet; ein Live-Eintrag darf
  // nur das Symbol liefern, nie ein neuntes Spiel einschleusen.
  // Live-kompatibel: dieselben Spiel-IDs und Felder
  // (type/title/icon/min/max/category) wie die Live-Liste.
  // 138: Icons fest wie Kniffel/Mau-Mau/Domino/Memory/
  // Quiz. Vorher lieferte der Live-Katalog das Icon fuer
  // Mensch/Vier/Tic, validateCatalog verlangte aber exakt
  // 🎲/🔴/❌ - ein anderes Live-Icon machte catalogOk
  // false und sperrte alle 8 Spiele + Raum-Erstellung.
  var games = [
    { type: 'ludo', title: 'Mensch ärgere dich nicht',
      icon: '🎲', min: 2, max: 4, category: 'board' },
    { type: 'vier-gewinnt', title: 'Vier gewinnt',
      icon: '🔴', min: 2, max: 2, category: 'board' },
    { type: 'tic-tac-toe', title: 'Tic-Tac-Toe',
      icon: '❌', min: 2, max: 2, category: 'board' },
    { type: 'kniffel', title: 'Kniffel',
      // 127: 2 Wuerfel passen in die Kartenkachel und
      // unterscheiden sich vom Mensch-Wuerfel; die
      // 5 echten Wuerfel zeigt die Vorschau/Detail.
      icon: '🎲🎲', min: 2, max: 4, category: 'dice' },
    { type: 'mau-mau', title: 'Mau-Mau',
      icon: '🃏', min: 2, max: 4, category: 'cards' },
    { type: 'domino', title: 'Domino',
      icon: '🀄', min: 2, max: 4, category: 'tiles' },
    { type: 'memory', title: 'Memory',
      icon: '🧠', min: 2, max: 4, category: 'memory' },
    { type: 'quiz', title: 'Quiz',
      icon: '❓', min: 2, max: 4, category: 'quiz' }
  ];
  // Nur diese acht Spiele sind im Spiele-Raum erlaubt – alles
  // andere (alter Raum, fremde Liste) ist ehrlich "entfernt".
  // "yahtzee"/"wissensquiz" werden als Server-Aliase abgebildet.
  // 142: Backend fuehrt Tic-Tac-Toe ggf. als 'tictactoe'
  // (GAME_TYPE_ALIASES dort: tic_tac_toe/maumau/mau_mau).
  // Vorher kannte der Kanon nur yahtzee/wissensquiz -
  // ein echter Tic-Tac-Toe-/Mau-Mau-Raum war in Liste
  // und Raumansicht unsichtbar/'entfernt', obwohl er
  // eines der genau 8 Spiele ist. Nur Aliase AUF die 8,
  // nie ein 9. Spiel; Schreibweise/Leerzeichen egal.
  var GAME_ALIAS142 = { yahtzee: 'kniffel',
    wissensquiz: 'quiz', tictactoe: 'tic-tac-toe',
    'tic_tac_toe': 'tic-tac-toe', maumau: 'mau-mau',
    mau_mau: 'mau-mau' };
  function canonicalGameType(type) {
    var t142 = typeof type === 'string'
      ? type.trim().toLowerCase() : type;
    // 143: 'constructor'/'toString'/'__proto__' sind
    // Prototyp-Funktionen, kein Alias - vorher kam eine
    // Funktion als gameType zurueck (Raum-Render kaputt).
    return typeof t142 === 'string' &&
      Object.prototype.hasOwnProperty.call(
        GAME_ALIAS142, t142)
      ? GAME_ALIAS142[t142] : t142;
  }
  function isKnownGameType(type) {
    return games.some(function (g) { return g.type === canonicalGameType(type); });
  }
  // Was beim Bot-Platz-Uebernehmen erhalten bleibt, je Spiel.
  function seatKeepWord(type) {
    type = canonicalGameType(type); // 143 Alias wie Raum
    return type === 'vier-gewinnt' ? 'Steine'
      : type === 'tic-tac-toe' ? 'Zeichen (X/O)'
      : type === 'kniffel' ? 'Wertungsblock'
      : type === 'mau-mau' ? 'Karten'
      : type === 'domino' ? 'Steine'
      : type === 'memory' ? 'Paare'
      : type === 'quiz' ? 'Antworten' : 'Figuren';
  }
  // 142: Laenge 8 allein liess eine Map mit falschem
  // Schluessel durch (z. B. PREVIEWS ohne kniffel, dafuer
  // ein Fremd-Schluessel = Kniffel ohne Vorschau, aber
  // catalogOk). Exakt die 8 Spiel-Schluessel je Map.
  function exactKeys142(map142) {
    return !!map142 && Object.keys(map142).length === 8 &&
      games.every(function (g142) {
        return Object.prototype.hasOwnProperty.call(
          map142, g142.type); });
  }
  function validateCatalog(list) {
    return Array.isArray(list) && list.length === 8 &&
      list[0].type === 'ludo' && !!list[0].title && !!RULES.ludo &&
      list[0].min === 2 && list[0].max === 4 &&
      list[0].category === 'board' && list[0].icon === '🎲' &&
      list[1].type === 'vier-gewinnt' && !!list[1].title &&
      !!RULES['vier-gewinnt'] && list[1].min === 2 && list[1].max === 2 &&
      list[1].category === 'board' && list[1].icon === '🔴' &&
      list[2].type === 'tic-tac-toe' && !!list[2].title &&
      !!RULES['tic-tac-toe'] && list[2].min === 2 && list[2].max === 2 &&
      list[2].category === 'board' && list[2].icon === '❌' &&
      list[3].type === 'kniffel' && !!list[3].title &&
      !!RULES.kniffel && list[3].min === 2 && list[3].max === 4 &&
      list[3].category === 'dice' && list[3].icon === '🎲🎲' && // 130 kein Ueberlauf
      list[4].type === 'mau-mau' && !!list[4].title &&
      !!RULES['mau-mau'] && list[4].min === 2 && list[4].max === 4 &&
      list[4].category === 'cards' && list[4].icon === '🃏' &&
      list[5].type === 'domino' && !!list[5].title &&
      !!RULES.domino && list[5].min === 2 && list[5].max === 4 &&
      list[5].category === 'tiles' && list[5].icon === '🀄' &&
      list[6].type === 'memory' && !!list[6].title &&
      !!RULES.memory && list[6].min === 2 && list[6].max === 4 &&
      list[6].category === 'memory' && list[6].icon === '🧠' &&
      list[7].type === 'quiz' && !!list[7].title &&
      !!RULES.quiz && list[7].min === 2 && list[7].max === 4 &&
      list[7].category === 'quiz' && list[7].icon === '❓' &&
      exactKeys142(RULES) && exactKeys142(PREVIEWS) &&
      exactKeys142(SHORT) && exactKeys142(NOTES) &&
      exactKeys142(ALIASES) &&
      list.every(function (g) { return !!SHORT[g.type]; });
  }
  var catalogOk = validateCatalog(games);
  var cat = 'all';
  var currentList = [], currentDetail = null;

  function $(id) { return document.getElementById(id); }
  function esc(v) {
    // Snapshot 98: NaN/Infinity/Objekte vom Server nie als
    // 'NaN'/'[object Object]' anzeigen (kaputte Staende).
    if (v == null || (typeof v === 'number' && !isFinite(v)) ||
        typeof v === 'object' || typeof v === 'function' ||
        typeof v === 'symbol') return '';
    return stripDirty101(String(v)).replace(/[&<>"']/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
    });
  }
  // Snapshot 69: Server-Wert sicher in Attribut-Selektor setzen
  // (Anfuehrungszeichen/Backslash wuerden sonst querySelector
  // mit SyntaxError sprengen und jeden Poll-Render abbrechen).
  // Snapshot 99: Server-Text ehrlich saeubern, BEVOR er in
  // Verkettungen landet - esc() allein hilft nicht, wenn
  // '👤 ' + {} schon '[object Object]' als String ist.
  // Nur echte Strings (und endliche Zahlen) sind Text.
  // Snapshot 101: Bidi-/Steuerzeichen aus Server-Text
  // entfernen (U+202E dreht die Anzeige um = Spoofing in
  // Namen/Chat/Titeln, C0-Steuerzeichen zerstoeren Zeilen),
  // halbe Surrogatpaare raus. Tab/Zeilenumbruch bleiben,
  // Emoji-ZWJ (U+200D) bleibt.
  function stripDirty101(t) {
    // Snapshot 102: auch unsichtbare Format-/Tag-Zeichen
    // (Soft-Hyphen, arab. Mark, Filler, unsichtbare
    // Operatoren, Tag-Zeichen E0000-E007F, Shorthand-
    // Controls) raus - sie verstecken Text in Namen/Chat
    // (Spoofing) und sprengen Zeilen. Zeilen-/Absatz-
    // Trenner werden Leerzeichen, Zalgo-Tuerme aus
    // Kombinationszeichen auf 4 je Buchstabe gedeckelt
    // (sonst ueberlappt der Name das ganze Brett).
    // Emoji-VS16/ZWJ und ZWNJ (Persisch) bleiben.
    // Snapshot 103: Domino-Glyphen (U+1F030-1F093, z. B.
    // U+1F062 aus Server-Nachrichten/Icons) fehlen in den
    // Handy-Fonts = Tofu-Kaestchen. Auf 🀄 abbilden (echtes
    // Farb-Emoji), auch in Namen/Chat vom Server.
    // Snapshot 104: Karten-Glyphen (U+1F0A0-1F0FF ausser
    // Joker U+1F0CF, z. B. Kartenruecken U+1F0A0) fehlen
    // wie Domino in Handy-Fonts = Tofu, auf 🃏 abbilden.
    // Schild/Auge ohne VS16 sind Text-Praesentation
    // (monochrom/Tofu statt Farb-Emoji) - VS16 ergaenzen,
    // vorhandenes VS16 nicht verdoppeln.
    // Snapshot 105: Wuerfel-Glyphen U+2680-2685 aus Server-
    // Text auf 🎲+Augenzahl (Wert bleibt lesbar statt Tofu),
    // Schach U+2654-265F auf ♟️, Mahjong U+1F000-1F02F
    // (ausser U+1F004) auf 🀄. VS15 (U+FE0E) raus - es
    // erzwingt monochrome Text-Praesentation. Nackte
    // Text-Praesentations-Glyphen bekommen VS16 (Farb-Emoji
    // statt monochrom/Tofu), vorhandenes VS16 bleibt einfach.
    return t.replace(/[\u2680-\u2685]/g, function (d105) {
        return '🎲' + (d105.charCodeAt(0) - 0x267F);
      })
      .replace(/[\u2654-\u265F]/g, '♟️')
      .replace(/\uD83C[\uDC00-\uDC03\uDC05-\uDC2F]/g, '🀄')
      .replace(/\uFE0E/g, '')
      .replace(/([\u21A9\u23F1\u23F9\u2600\u2708\u270D\u2139\u2764])(?!\uFE0F)/g, '$1️')
      .replace(/\uD83C\uDFF7(?!\uFE0F)/g, '🏷️')
      .replace(/\uD83C[\uDCA0-\uDCCE\uDCD0-\uDCFF]/g, '🃏')
      .replace(/\uD83D\uDEE1(?!\uFE0F)/g, '🛡️')
      .replace(/\uD83D\uDC41(?!\uFE0F)/g, '👁️')
      .replace(/\uD83C[\uDC30-\uDC93]/g, '🀄')
      .replace(/[\u2028\u2029]/g, ' ')
      .replace(/\uDB40[\uDC00-\uDC7F\uDD00-\uDDEF]|\uD82F[\uDCA0-\uDCAF]/g, '')
      .replace(/[\u0000-\u0008\u000B\u000C\u000E-\u001F\u007F-\u009F\u00AD\u034F\u061C\u115F\u1160\u17B4\u17B5\u180E\u200B\u202A-\u202E\u2060-\u2064\u2066-\u206F\u3164\uFFA0\uFFF0-\uFFFB\uFFFC\uFEFF]/g, '')
      .replace(/([\u0300-\u036F\u0483-\u0489\u1AB0-\u1AFF\u1DC0-\u1DFF\u20D0-\u20FF\uFE20-\uFE2F]{4})[\u0300-\u036F\u0483-\u0489\u1AB0-\u1AFF\u1DC0-\u1DFF\u20D0-\u20FF\uFE20-\uFE2F]+/g, '$1')
      .replace(/([\uD800-\uDBFF][\uDC00-\uDFFF])|[\uD800-\uDFFF]/g,
        function (m101, pair101) { return pair101 || ''; });
  }
  function cleanText99(v) {
    if (typeof v === 'string') return stripDirty101(v);
    if (typeof v === 'number' && isFinite(v)) return String(v);
    return '';
  }
  // 123: Sitz/ID nur String/Zahl (Junk-Objekt {toString:0}
  // warf in String()/Number() und crashte den Render);
  // Zahl nur aus Zahl/String, nie aus Objekt/Funktion.
  function seatText123(v) {
    if (typeof v === 'string') return stripDirty101(v).slice(0, 64) || null;
    if (typeof v === 'number' && isFinite(v)) return String(v);
    return null;
  }
  function numOrNull123(v) {
    if (typeof v !== 'number' && typeof v !== 'string') return null;
    var n = Number(v);
    return isFinite(n) ? n : null;
  }
  // 123: Own-Lookup fuer Sitz-Maps vom Server (geerbte
  // constructor/toString-Funktionen sind kein Eintrag).
  function own123(obj, key) {
    return obj && typeof obj === 'object' &&
      Object.prototype.hasOwnProperty.call(obj, key)
      ? obj[key] : undefined;
  }
  // 124: Sitz-Schluessel (wie mensch3d124 seatKey124).
  // Sitz-IDs >64 Zeichen wurden ueberall auf 64 gekuerzt:
  // zwei Spieler mit gleichem 64er-Praefix verschmolzen
  // zu einem (Dedupe), der zweite verschwand samt
  // Wuerfel/Figuren, und Token-/Score-Keys (ungekuerzt)
  // passten nie zum gekuerzten Spieler-Sitz. Jetzt
  // Praefix+Hash+Laenge (<=64, idempotent).
  function seatKey124(v) {
    if (typeof v === 'number' && isFinite(v)) return String(v);
    if (typeof v !== 'string') return null;
    var t = stripDirty101(v);
    if (!t) return null;
    if (t.length <= 64 && !/^~124~/.test(t)) return t;
    if (/^~124~[\s\S]{0,38}~[0-9a-z]+~[0-9a-z]+~\d+$/.test(t) &&
        t.length <= 64) return t;
    var h1 = 2166136261, h2 = 5381;
    for (var i = 0; i < t.length; i++) {
      var c = t.charCodeAt(i);
      h1 ^= c; h1 = Math.imul(h1, 16777619);
      h2 = (Math.imul(h2, 33) ^ c) >>> 0;
    }
    var pre = t.slice(0, 38);
    var last = pre.charCodeAt(pre.length - 1);
    if (last >= 0xD800 && last <= 0xDBFF) pre = pre.slice(0, -1);
    return '~124~' + pre + '~' + (h1 >>> 0).toString(36) +
      '~' + h2.toString(36) + '~' + t.length;
  }
  // 124: Sitz-Map-Lookup roh/Schluessel/Index (Altbestand
  // mit Lang-ID als Key trifft den Schluessel-Spieler).
  function ownSeat124(obj, pl, pi) {
    if (!obj || typeof obj !== 'object' || !pl) return undefined;
    var v = own123(obj, pl.seat);
    if (v != null) return v;
    var k = seatKey124(pl.seat);
    if (k && k !== pl.seat) {
      v = own123(obj, k);
      if (v != null) return v;
    }
    return own123(obj, String(pi));
  }
  // Snapshot 100: zentraler Spielstand-Sanitizer. Kaputte
  // Einzelwerte (players:[null], actions:[null], Figur-
  // Position -2/3.5, Wuerfel 3.5) liessen Spiele abstuerzen,
  // Riesen-Arrays/Texte/Zahlen froren das Handy ein bzw.
  // standen als '1e+308 Punkte' da. Echte Staende (max.
  // 4 Spieler, 24/28/32 Karten/Steine, kurze Nachrichten)
  // bleiben unveraendert; nur Muell wird gekappt/verworfen.
  function capText100(v, max) {
    var t = cleanText99(v);
    if (t.length <= max) return t;
    var cut = t.slice(0, max);
    // Snapshot 101: Emoji an der Grenze nicht halbieren.
    var last = cut.charCodeAt(cut.length - 1);
    if (last >= 0xD800 && last <= 0xDBFF) cut = cut.slice(0, -1);
    return cut + '…';
  }
  function cleanPlayers100(list) {
    if (!Array.isArray(list)) return [];
    // Snapshot 101: Map ohne Prototyp - Sitz 'constructor'
    // war sonst schon "gesehen" und der Spieler verschwand;
    // Namen kappen (50k-Name = 100-300 KB HTML je Spiel).
    var seen = Object.create(null), out = [];
    // 117: Scan-Deckel - Riesen-Array fror das Handy ein,
    // obwohl nur 8 Spieler je gebraucht werden.
    list.slice(0, 64).forEach(function (pl) {
      if (!pl || typeof pl !== 'object' || Array.isArray(pl)) return;
      if (typeof pl.seat !== 'string' && typeof pl.seat !== 'number') return;
      var seat = seatKey124(pl.seat); // 124 Hash statt Kuerzung
      if (!seat || seen[seat] || out.length >= 8) return;
      seen[seat] = true;
      var cp = Object.assign({}, pl, { seat: seat });
      ['name', 'display_name', 'username'].forEach(function (k) {
        if (cp[k] != null) cp[k] = capText100(cp[k], 80);
      });
      out.push(cp);
    });
    return out;
  }
  function cleanPeople100(list) {
    if (!Array.isArray(list)) return [];
    // 117: erst kappen, dann filtern (Riesen-Array)
    // 123: Sitz/Score typ-saeubern ({toString:0} als Sitz
    // warf in String(seat) aller Render).
    return list.slice(0, 400).filter(function (pl) {
      return pl && typeof pl === 'object' && !Array.isArray(pl);
    }).slice(0, 200).map(function (pl) {
      var cp = Object.assign({}, pl);
      if ('seat' in cp) cp.seat = seatKey124(cp.seat); // 124
      if ('score' in cp) cp.score = numOrNull123(cp.score);
      ['name', 'display_name', 'username'].forEach(function (k) {
        if (cp[k] != null) cp[k] = capText100(cp[k], 80);
      });
      return cp;
    });
  }
  function cleanActions100(list) {
    if (!Array.isArray(list)) return [];
    var out = [];
    list.slice(0, 128).forEach(function (a) { // 117 Scan-Deckel
      if (!a || typeof a !== 'object' || Array.isArray(a)) return;
      var id = cleanText99(a.id);
      if (!id || out.length >= 64) return;
      out.push(Object.assign({}, a, { id: id.slice(0, 64),
        label: a.label != null ? capText100(a.label, 120) : a.label,
        body: a.body && typeof a.body === 'object' && !Array.isArray(a.body)
          ? a.body : {} }));
    });
    return out;
  }
  function cleanState100(st) {
    if (!st || typeof st !== 'object' || Array.isArray(st)) return st;
    var out = Object.assign({}, st);
    out.players = cleanPlayers100(st.players);
    out.actions = cleanActions100(st.actions);
    if (st.message != null) out.message = capText100(st.message, 500);
    // 122: scores/tokens falschen Typs (String/Array/Zahl)
    // liefen ungesaeubert durch und crashten den Render
    // (tokens-String: .forEach fehlt); ehrlich leer.
    if (st.scores != null && (typeof st.scores !== 'object' ||
        Array.isArray(st.scores))) out.scores = {};
    if (st.tokens != null && (typeof st.tokens !== 'object' ||
        Array.isArray(st.tokens))) out.tokens = {};
    if (st.scores && typeof st.scores === 'object' &&
        !Array.isArray(st.scores)) {
      var scores = Object.create(null), nScore117 = 0;
      // 117: for-in mit Abbruch statt Object.keys(Riesen-
      // Objekt) komplett zu materialisieren.
      for (var k in st.scores) {
        if (!Object.prototype.hasOwnProperty.call(st.scores, k))
          continue;
        if (++nScore117 > 16) break;
        var n = numOrNull123(st.scores[k]); // 123
        // 124: Key als Sitz-Schluessel (Lang-ID traf sonst
        // nie den Spieler), Doppel-Schluessel: erster gewinnt.
        var sk124 = seatKey124(k);
        if (!sk124 || sk124 in scores) continue;
        scores[sk124] = st.scores[k] != null && n != null && isFinite(n)
          ? Math.max(-1000000000, Math.min(1000000000, n)) : null;
      }
      out.scores = scores;
    }
    if (st.tokens && typeof st.tokens === 'object' &&
        !Array.isArray(st.tokens)) {
      var tokens = Object.create(null), nTok117 = 0;
      for (var k2 in st.tokens) { // 117 s. scores oben
        if (!Object.prototype.hasOwnProperty.call(st.tokens, k2))
          continue;
        if (++nTok117 > 8) break;
        var arr = Array.isArray(st.tokens[k2]) ? st.tokens[k2] : [];
        var tk124 = seatKey124(k2); // 124 s. scores
        if (!tk124 || tk124 in tokens) continue;
        tokens[tk124] = arr.slice(0, 4).map(function (pos) {
          return Number.isInteger(pos) && pos >= -1 && pos <= 43
            ? pos : -1;
        });
      }
      out.tokens = tokens;
    }
    // 123: Skalare typ-saeubern (Junk-Objekt {toString:0}
    // in turn_seat/phase/move_count warf in String()/
    // Konkatenation/Number() und crashte alle Render).
    ['turn_seat', 'winner_seat', 'dice_seat', 'current_seat',
     'opening_seat', 'host_seat', 'my_seat', 'last_seat']
      .forEach(function (k) {
        if (k in st) out[k] = seatKey124(st[k]); // 124
      });
    if (st.winner != null && typeof st.winner !== 'object')
      out.winner = seatKey124(st.winner); // 124
    else if (st.winner && typeof st.winner === 'object' &&
        !Array.isArray(st.winner))
      out.winner = Object.assign({}, st.winner,
        { seat: seatKey124(st.winner.seat) }); // 124
    // 124: Sitz-Maps + Sitz-Felder in Alt-Schreibweisen
    // und verschachtelten Spiel-Objekten auf den Sitz-
    // Schluessel abbilden (Lang-ID-Keys trafen sonst nie
    // den Spieler: Sheets/Counts/Scores/Answered leer).
    // Gedeckelt, ohne Prototyp, Original bleibt heil.
    (function remapSeatMaps124() {
      var MAPS124 = ['points', 'pairs', 'pair_counts',
        'scorecard', 'scorecards', 'scoresheet',
        'scoresheets', 'sheet', 'sheets',
        'categories_by_seat', 'totals', 'total_by_seat',
        'upper_bonus', 'bonus_by_seat', 'hand_counts',
        'handCounts', 'tile_counts', 'counts',
        'correct_counts', 'streaks', 'player_answers',
        'answers_by_seat', 'answered', 'answers_given',
        'dice_by_seat', 'diceBySeat', 'last_dice_by_seat'];
      var OBJS124 = ['last_move', 'auto_move',
        'system_move', 'timeout_move', 'blitz_move',
        'last_roll', 'last_throw'];
      function remapMap124(raw) {
        if (!raw || typeof raw !== 'object' ||
            Array.isArray(raw)) return raw;
        var m = Object.create(null), n = 0;
        for (var k in raw) {
          if (!Object.prototype.hasOwnProperty.call(raw, k))
            continue;
          if (++n > 16) break;
          var key = seatKey124(k);
          if (key && !(key in m)) m[key] = raw[k];
        }
        return m;
      }
      function remapObj124(raw) {
        if (!raw || typeof raw !== 'object' ||
            Array.isArray(raw)) return raw;
        var o = Object.assign({}, raw);
        if ('seat' in o) o.seat = seatKey124(o.seat);
        if ('player_seat' in o)
          o.player_seat = seatKey124(o.player_seat);
        return o;
      }
      function remapLevel124(src, dst) {
        MAPS124.forEach(function (f) {
          if (f in src) dst[f] = remapMap124(src[f]);
        });
        OBJS124.forEach(function (f) {
          if (f in src) dst[f] = remapObj124(src[f]);
        });
        if (Array.isArray(src.answered_seats))
          dst.answered_seats = src.answered_seats
            .slice(0, 16).map(seatKey124);
        if (Array.isArray(src.last_rolls))
          dst.last_rolls = src.last_rolls.slice(0, 16)
            .map(remapObj124);
        else if (src.last_rolls &&
            typeof src.last_rolls === 'object')
          dst.last_rolls = remapMap124(src.last_rolls);
        if (Array.isArray(src.dice_by_player))
          dst.dice_by_player = src.dice_by_player
            .slice(0, 16).map(remapObj124);
      }
      remapLevel124(st, out);
      ['ludo', 'kniffel', 'yahtzee', 'mau_mau', 'mau-mau',
       'mau', 'domino', 'memory', 'quiz'].forEach(
        function (nestKey) {
          var nest = st[nestKey];
          if (nest && typeof nest === 'object' &&
              !Array.isArray(nest)) {
            var copy = Object.assign({}, nest);
            remapLevel124(nest, copy);
            out[nestKey] = copy;
          }
        });
    })();
    ['phase', 'status', 'type', 'game_type'].forEach(function (k) {
      if (k in st) out[k] = cleanText99(st[k]).slice(0, 64);
    });
    ['move_count', 'round', 'turn', 'turn_seconds',
     'seconds_left', 'roll_number', 'rolls_left',
     'pending_draw', 'discard_count', 'draw_count',
     'left_end', 'right_end', 'attempts', 'answer_count',
     'answered_count', 'total_rounds', 'rounds_total',
     'time_limit_ms', 'question_number',
     'current_question_index', 'pairs_total', 'pairs_found',
     'pairs_remaining', 'found_pairs', 'remaining_pairs',
     'cols', 'rows'].forEach(function (k) {
        if (k in st) out[k] = numOrNull123(st[k]);
      });
    if (typeof st.dice === 'number')
      out.dice = Number.isInteger(st.dice) && st.dice >= 1 &&
        st.dice <= 6 ? st.dice : null;
    else if (Array.isArray(st.dice))
      out.dice = st.dice.slice(0, 5).map(function (d) {
        return Number.isInteger(d) && d >= 1 && d <= 6 ? d : null;
      });
    else if (st.dice != null) out.dice = null; // 123 Junk-Typ
    ['hand', 'chain', 'cards'].forEach(function (k) {
      if (Array.isArray(st[k])) out[k] = st[k].slice(0, 96)
        .map(function (it101) {
          // Snapshot 101: Riesen-Strings/Symbole kappen
          // (Memory-Symbol 50k = 100 KB HTML).
          if (typeof it101 === 'string') return capText100(it101, 64);
          if (it101 && typeof it101 === 'object' &&
              !Array.isArray(it101) && it101.symbol != null) {
            var cc101 = Object.assign({}, it101);
            cc101.symbol = capText100(it101.symbol, 32);
            return cc101;
          }
          return it101;
        });
    });
    if (typeof st.board === 'string') out.board = st.board.slice(0, 500);
    if (st.question && typeof st.question === 'object' &&
        !Array.isArray(st.question)) {
      var q = Object.assign({}, st.question);
      if (q.text != null) q.text = capText100(q.text, 1000);
      ['answers', 'options'].forEach(function (k) {
        if (Array.isArray(q[k])) q[k] = q[k].slice(0, 4).map(function (a) {
          if (typeof a === 'string') return capText100(a, 300);
          if (a && typeof a === 'object') {
            var c = Object.assign({}, a);
            if (c.text != null) c.text = capText100(c.text, 300);
            if (c.label != null) c.label = capText100(c.label, 300);
            return c;
          }
          return a;
        });
      });
      out.question = q;
    }
    return out;
  }
  // Snapshot 100: >4 Spieler (kaputter Stand) ergaben Farbe
  // 'undefined' im aria-label/Style - Farbe immer modulo 4.
  function colorName100(pi) {
    var i = Number.isInteger(pi) ? ((pi % 4) + 4) % 4 : 0;
    return LUDO_COLOR_NAMES[i];
  }
  function playerColor100(pi) {
    var i = Number.isInteger(pi) ? ((pi % 4) + 4) % 4 : 0;
    return PLAYER_COLORS[i];
  }
  function selAttr(v) {
    return String(v == null ? '' : v).replace(/["\\]/g, '\\$&');
  }
  // Snapshot 97: Kopieren mit echtem Fallback. Clipboard-API
  // fehlt (http/alte WebView) ODER lehnt ab (Rechte/iframe) -
  // vorher gab es den Textfeld-Fallback nur bei fehlender API
  // im Detail und gar keinen bei der Raum-Einladung.
  async function copyText97(value) {
    if (typeof navigator !== 'undefined' && navigator.clipboard &&
        navigator.clipboard.writeText) {
      try { await navigator.clipboard.writeText(value); return true; }
      catch (e97) { /* weiter zum Textfeld-Fallback */ }
    }
    var ta = document.createElement('textarea');
    ta.value = value; ta.setAttribute('readonly', '');
    ta.style.position = 'fixed'; ta.style.opacity = '0';
    document.body.appendChild(ta);
    var ok97 = false;
    try {
      if (ta.select) ta.select();
      ok97 = !!(document.execCommand &&
        document.execCommand('copy'));
    } catch (e97b) {}
    if (ta.remove) ta.remove();
    return ok97;
  }

  // ---- Snapshot 58: Anti-Flacker (DOM-Morph/Diff) ----
  // Vorher baute jeder Poll (alle 3 s) Brett, Listen und Chat per
  // innerHTML komplett neu: Animationen starteten neu, Fokus und
  // Scroll sprangen, das Bild flackerte beim Wechsel. Jetzt wird
  // das neue HTML mit dem vorhandenen DOM abgeglichen: Knoten
  // werden wiederverwendet (Schluessel: id/data-focus-key/Figur/
  // Spalte/Feld/Wuerfel), nur geaenderte Attribute/Texte werden
  // angefasst. Gleiches HTML = gar kein DOM-Zugriff. Laufende
  // Animationen (rollender Wuerfel, huepfende Figur) bleiben.
  var morphCache = typeof WeakMap !== 'undefined' ? new WeakMap() : null;
  var MORPH_KEEP_CLASS = ['rolling', 'hopping', 'dragging', 'captured', 'grabbing85', 'kicking106', 'blitz-hit106', 'crack-shake85', 'entering', 'hop', 'cheer', 'tumble', 'just-played', 'just-drawn', 'mau-pulse', 'mau-shout', 'just-placed', 'domino-pulse', 'domino-shout', 'just-matched', 'mem-pulse', 'mem-shout', 'quiz-pulse'];
  function morphKey(node) {
    if (!node || node.nodeType !== 1) return null;
    var d = node.dataset || {};
    if (node.id) return 'id:' + node.id;
    if (d.focusKey) return 'fk:' + d.focusKey;
    if (d.token != null && d.seat != null) return 'tok:' + d.seat + ':' + d.token;
    if (d.c4Col != null) return 'c4:' + d.c4Col;
    if (d.tttCell != null) return 'ttt:' + d.tttCell;
    if (d.kniffelDie != null) return 'kd:' + d.kniffelDie;
    if (d.kniffelCat != null) return 'kc:' + d.kniffelCat + ':' + (d.seat || '');
    if (d.mauCard != null) return 'mau:' + d.mauCard;
    if (d.mauSeat != null) return 'mauseat:' + d.mauSeat;
    if (d.dominoTile != null) return 'dom:' + d.dominoTile;
    if (d.dominoChain != null) return 'domchain:' + d.dominoChain;
    if (d.dominoSeat != null) return 'domseat:' + d.dominoSeat;
    if (d.dominoEnd != null) return 'domend:' + d.dominoEnd;
    if (d.memoryCard != null) return 'mem:' + d.memoryCard;
    if (d.memorySeat != null) return 'memseat:' + d.memorySeat;
    if (d.quizAnswer != null) return 'quizans:' + (d.focusKey || d.quizAnswer);
    if (d.quizSeat != null) return 'quizseat:' + d.quizSeat;
    if (d.chatKey != null) return 'chat:' + d.chatKey;
    if (d.voiceId != null) return 'voice:' + d.voiceId;
    if (d.diceSeat != null) return 'dice:' + d.diceSeat;
    if (d.takeoverSeat != null && d.takeoverSeat !== '') return 'to:' + d.takeoverSeat;
    if (d.joinRoom != null) return 'jr:' + d.joinRoom + ':' + (d.joinMode || '');
    if (d.detail) return 'det:' + d.detail;
    if (d.room) return 'rm:' + d.room;
    if (d.game) return 'gm:' + d.game;
    if (d.cat) return 'cat:' + d.cat;
    return null;
  }
  function morphAttrs(oldNode, newNode) {
    var keepStyle = oldNode.classList &&
      (oldNode.classList.contains('hopping') || oldNode.classList.contains('dragging'));
    var newAttrs = {};
    for (var i = 0; i < newNode.attributes.length; i++) {
      var a = newNode.attributes[i];
      newAttrs[a.name] = a.value;
      if (a.name === 'style' && keepStyle) continue;
      if (a.name === 'class') {
        var cls = a.value;
        MORPH_KEEP_CLASS.forEach(function (k) {
          if (oldNode.classList && oldNode.classList.contains(k) &&
              (' ' + cls + ' ').indexOf(' ' + k + ' ') < 0) cls += ' ' + k;
        });
        if (oldNode.getAttribute('class') !== cls) oldNode.setAttribute('class', cls);
        continue;
      }
      if (oldNode.getAttribute(a.name) !== a.value) oldNode.setAttribute(a.name, a.value);
    }
    for (var j = oldNode.attributes.length - 1; j >= 0; j--) {
      var name = oldNode.attributes[j].name;
      if (!(name in newAttrs)) {
        if (name === 'style' && keepStyle) continue;
        if (name === 'class' && oldNode.classList &&
            MORPH_KEEP_CLASS.some(function (k) { return oldNode.classList.contains(k); })) {
          oldNode.setAttribute('class', MORPH_KEEP_CLASS.filter(function (k) {
            return oldNode.classList.contains(k);
          }).join(' '));
          continue;
        }
        oldNode.removeAttribute(name);
      }
    }
    // Formular-Werte nur anfassen, wenn nicht gerade bedient.
    if ((oldNode.tagName === 'INPUT' || oldNode.tagName === 'SELECT') &&
        document.activeElement !== oldNode) {
      if (newAttrs.value != null && String(oldNode.value) !== String(newAttrs.value))
        oldNode.value = newAttrs.value;
      if (oldNode.type === 'checkbox')
        oldNode.checked = 'checked' in newAttrs;
    }
  }
  function morphNode(oldNode, newNode) {
    if (oldNode.nodeType !== newNode.nodeType ||
        (oldNode.nodeType === 1 && oldNode.tagName !== newNode.tagName)) {
      oldNode.parentNode.replaceChild(newNode, oldNode);
      return newNode;
    }
    if (oldNode.nodeType === 3) {
      if (oldNode.nodeValue !== newNode.nodeValue) oldNode.nodeValue = newNode.nodeValue;
      return oldNode;
    }
    if (oldNode.nodeType !== 1) return oldNode;
    morphAttrs(oldNode, newNode);
    morphChildren(oldNode, newNode);
    return oldNode;
  }
  function morphChildren(parent, newParent) {
    var oldKids = Array.prototype.slice.call(parent.childNodes);
    var newKids = Array.prototype.slice.call(newParent.childNodes);
    var byKey = {}, used = [];
    oldKids.forEach(function (k) {
      var key = morphKey(k);
      if (key && !byKey[key]) byKey[key] = k;
    });
    newKids.forEach(function (newKid, idx) {
      var key = morphKey(newKid), match = null;
      if (key && byKey[key] && used.indexOf(byKey[key]) < 0) match = byKey[key];
      if (!match) {
        // Positions-/Klassen-Match: gleicher Tag, gleiche erste Klasse.
        var sig = newKid.nodeType === 1
          ? newKid.tagName + '.' + String(newKid.className || '').split(' ')[0]
          : 'text';
        match = oldKids.find(function (k) {
          if (used.indexOf(k) >= 0) return false;
          var ks = k.nodeType === 1
            ? k.tagName + '.' + String(k.className || '').split(' ')[0] : 'text';
          return ks === sig && !morphKey(k);
        }) || null;
      }
      if (!match) {
        parent.insertBefore(newKid, parent.childNodes[idx] || null);
        used.push(newKid);
        return;
      }
      used.push(match);
      var node = morphNode(match, newKid);
      if (parent.childNodes[idx] !== node)
        parent.insertBefore(node, parent.childNodes[idx] || null);
    });
    oldKids.forEach(function (k) {
      if (used.indexOf(k) < 0 && k.parentNode === parent) parent.removeChild(k);
    });
  }
  // HTML setzen ohne Flackern: gleich = nichts tun, sonst Morph.
  // Rueckgabe false, wenn das DOM unveraendert blieb.
  function setHtml(el, html) {
    if (!el) return false;
    html = String(html == null ? '' : html);
    if (morphCache && morphCache.get(el) === html &&
        ((el.childNodes && el.childNodes.length) || el.innerHTML === html))
      return false;
    if (morphCache) morphCache.set(el, html);
    var tpl = null;
    try { tpl = document.createElement('template'); } catch (e) {}
    if (!el.childNodes || !tpl || !('content' in tpl)) {
      el.innerHTML = html; // kein echtes DOM (Test-Stub): direkt setzen
      return true;
    }
    tpl.innerHTML = html;
    morphChildren(el, tpl.content);
    return true;
  }
  function setText(el, text) {
    if (el && el.textContent !== text) el.textContent = text;
  }
  function norm(v) {
    // Umlaute erst ausschreiben, dann
    // ae/oe/ue auf a/o/u falten, damit alle Schreibweisen gleich sind.
    return String(v || '').toLowerCase()
      .replace(/ä/g, 'ae').replace(/ö/g, 'oe').replace(/ü/g, 'ue')
      .normalize('NFD').replace(/[\u0300-\u036f]/g, '')
      .replace(/ß/g, 'ss').replace(/ae/g, 'a').replace(/oe/g, 'o').replace(/ue/g, 'u')
      // Satzzeichen sind egal („Mensch, ärgere dich nicht“
      // findet dasselbe wie ohne Zeichen), Wörter bleiben getrennt.
      .replace(/[^a-z0-9]+/g, ' ');
  }
  // 171: Mehrwort-Suche – jedes Wort muss vorkommen, Reihenfolge egal
  // (vorher musste die ganze Phrase exakt im Text stehen).
  function matchesQuery(hay, q) {
    var h = norm(hay);
    var tokens = norm(q).split(/\s+/).filter(Boolean);
    // Snapshot 97: Suche nur aus Emoji/Zeichen (z. B. 🎲)
    // hat keine Woerter - every([]) war true und zeigte
    // alle 8 statt ehrlich keins. Leere Suche = alle.
    if (!tokens.length) return !String(q || '').trim();
    return tokens.every(function (t) { return h.includes(t); });
  }
  // Suche/Kategorie über genau dieses eine Spiel.
  function filterGames(list, opt) {
    return list.filter(function (g) {
      var hay = g.title + ' ' + g.type + ' ' + (CAT_LABEL[g.category] || '') + ' ' +
        (RULES[g.type] || '') + ' ' + (NOTES[g.type] || '') + ' ' + (ALIASES[g.type] || '');
      return (opt.cat === 'all' || g.category === opt.cat) &&
        matchesQuery(hay, opt.q || '');
    });
  }
  window.FLIVANTO_GAMES_ROOM = { norm: norm, matchesQuery: matchesQuery, filterGames: filterGames };

  // Snapshot 91: Alle Voice-Audios (Chat-Verlauf + Vorschau)
  // pausieren, optional eines ausnehmen. Vorher pausierte
  // Chat-Schliessen/Home nur die Vorschau - eine laufende
  // Chat-Sprachnachricht spielte versteckt weiter, und
  // mehrere Sprachnachrichten konnten gleichzeitig laufen.
  function pauseVoiceAudios91(except) {
    var log91 = $('chatLog');
    if (log91 && log91.querySelectorAll)
      log91.querySelectorAll('audio').forEach(function (a91) {
        if (a91 !== except && a91.pause) {
          try { a91.pause(); } catch (e91) {}
        }
      });
    var prev91 = $('voicePreviewAudio89');
    if (prev91 && prev91 !== except && prev91.pause) {
      try { prev91.pause(); } catch (e91) {}
    }
  }
  // Snapshot 91: Vorlesen stoppen + Knopf zuruecksetzen
  // (85 machte das nur in go()).
  function stopSpeak91() {
    if (typeof stopSpeak === 'function') stopSpeak();
    var btn91 = document.getElementById &&
      document.getElementById('detailSpeak');
    if (btn91 && /stoppen/.test(btn91.textContent || ''))
      btn91.textContent = '🔊 Regeln vorlesen';
  }
  // Snapshot 91: Aufnahme/Mikrofon-Start ehrlich verwerfen,
  // wenn die Spiele-Ansicht verlassen/versteckt wird - das
  // Mikrofon darf nie versteckt weiterlaufen. Vorschau
  // bleibt stehen (nur pausiert), gesendet wird nichts.
  function abortVoiceRecording91(reason91) {
    if (typeof voice89 === 'undefined' || !voice89) return;
    var was91 = !!(voice89.recorder || voice89.starting);
    if (voice89.starting) { voice89.gen++; voice89.starting = false; }
    if (voice89.recorder &&
        typeof stopVoiceRecording89 === 'function')
      stopVoiceRecording89(true);
    if (was91 && typeof setVoiceStatus89 === 'function')
      setVoiceStatus89('Aufnahme verworfen – ' + reason91 +
        '. Nichts wurde gesendet.', 'info');
  }

  function go(msg, path) {
    // Snapshot 85: Vorlesen stoppen, bevor es nach Home/Live
    // geht - in der Shell bleibt dieses Iframe leben, die
    // Stimme las sonst dort weiter (Geist-Stimme) und der
    // Knopf zeigte weiter "stoppen". stopSpeak ist unten
    // deklariert (Hoisting), speaking dann schon gesetzt.
    // Snapshot 91: gleiches fuer Chat-/Vorschau-Audio und
    // eine laufende Aufnahme (Geist-Audio/-Mikrofon).
    leaveRoomOnExit129('tab'); // 129 anderer Reiter = Raum beendet
    stopSpeak91();
    pauseVoiceAudios91();
    abortVoiceRecording91('du bist zu Live gewechselt'); // 124
    if (parent !== window) parent.postMessage(msg, location.origin);
    else location.href = path;
  }
  // 180: Direkt (ohne Shell) gleich in den Spiele-Tab des Live (#games,
  // den applyHash dort kennt). In der Shell geht nur die Nachricht –
  // die Shell kennt kein Hash-Ziel, das wird hier nicht vorgetäuscht.
  function goLive() { go('flivanto:open-live', '../live/index.html#games'); }
  // 129 (Hats 23:08): Spiele-Raum verlassen bei Tabwechsel
  // (Home/Dating/Chat/Live/Profil), App schliessen/
  // Hintergrund/Back raus. Literal: anderer Reiter =
  // Raum beendet. Host geht = Raum ended (Backend),
  // Gast geht = Platz frei bzw. Bot uebernimmt (Backend
  // seatToBot). Nur Spiele-Raeume. keepalive-Fetch mit
  // CSRF-Header ueberlebt Unload (sendBeacon kann keinen
  // Header = Backend-CSRF wuerde ablehnen).
  var exitLeave129Room = null;
  // 132: Exit-Generation. Tab/Hintergrund/App-zu waehrend
  // eines laufenden Erstellen/Beitreten (noch kein
  // currentRoom) muss die spaete Antwort verwerfen und
  // den Raum verlassen - sonst lebt er ohne Nutzer weiter.
  var exitGen132 = 0;
  // 130/KI6 + 132: Leave, der offline/fehlgeschlagen nicht
  // ankam, wird gemerkt und wiederholt. Liste statt 1 Slot:
  // Raum A (fehlgeschlagen) + Raum B (Exit) ueberschrieb A,
  // Erfolg von A loeschte die Marke von B. Alt-Wert (eine
  // ID als Text) wird weiter gelesen.
  function pendingLeaves132() {
    try {
      var raw132 = sessionStorage.getItem(
        'flivanto-pending-leave130');
      if (!raw132) return [];
      if (raw132.charAt(0) === '[') {
        var arr132 = JSON.parse(raw132);
        return Array.isArray(arr132)
          ? arr132.map(String).filter(Boolean).slice(-8) : [];
      }
      return [String(raw132)];
    } catch (e) { return []; }
  }
  function pendingLeave130(id) {
    try {
      if (!id) {
        sessionStorage.removeItem('flivanto-pending-leave130');
        return;
      }
      var list132 = pendingLeaves132()
        .filter(function (x) { return x !== String(id); });
      list132.push(String(id));
      sessionStorage.setItem('flivanto-pending-leave130',
        JSON.stringify(list132.slice(-8)));
    } catch (e) {}
  }
  function pendingLeaveDone132(id) {
    // 132: nur die eigene ID loeschen, nie fremde Marken.
    try {
      var list132 = pendingLeaves132()
        .filter(function (x) { return x !== String(id); });
      if (list132.length) sessionStorage.setItem(
        'flivanto-pending-leave130', JSON.stringify(list132));
      else sessionStorage.removeItem(
        'flivanto-pending-leave130');
    } catch (e) {}
  }
  function retryPendingLeave130() {
    pendingLeaves132().forEach(function (id) {
      // 138: Host zaehlt wie Mitglied - ohne Mitglieds-
      // Zeile (Erstell-Race) toetete der Pending-Retry
      // den eigenen, gerade geoeffneten Raum.
      var inOwn138 = typeof currentRoom !== 'undefined' &&
        currentRoom && String(currentRoom.id) === String(id) &&
        ((typeof meInRoom === 'function' && meInRoom()) ||
         (typeof roomMeId !== 'undefined' && roomMeId != null &&
          currentRoom.hostId === roomMeId));
      if (inOwn138) {
        pendingLeaveDone132(id); return; // wieder drin
      }
      // 134: In neuem Raum nie Alt-Leave senden - Server
      // verlaesst dabei alle eigenen Raeume (auch den neuen).
      // Marke bleibt, Retry erst wenn wieder draussen.
      if (typeof currentRoom !== 'undefined' && currentRoom &&
          String(currentRoom.id) !== String(id)) return;
      if (exitLeave129Room === String(id))
        exitLeave129Room = null; // Retry darf erneut senden
      sendLeave129(id, 'retry');
    });
  }
  function sendLeave129(id, reason) {
    if (!id || exitLeave129Room === String(id)) return false;
    exitLeave129Room = String(id);
    pendingLeave130(id);
    // 134: Reopen-Marke nur loeschen, wenn sie diesen Raum meint.
    try {
      if (sessionStorage.getItem('flivanto-game-room') ===
          String(id))
        sessionStorage.removeItem('flivanto-game-room');
    } catch (e) {}
    // 130: Liste sofort korrekt - verlassenen Raum lokal raus,
    // nicht erst nach Server-Antwort/4-s-Poll wieder zeigen.
    if (typeof publicRoomsCache83 !== 'undefined' &&
        Array.isArray(publicRoomsCache83)) {
      var before132 = publicRoomsCache83.length;
      publicRoomsCache83 = publicRoomsCache83.filter(function (r) {
        return String(r && r.id) !== String(id); });
      // 132: Zaehler mitziehen, sonst Geist-"weitere Raeume".
      if (typeof publicRoomsTotal102 !== 'undefined')
        publicRoomsTotal102 = Math.max(
          publicRoomsCache83.length,
          publicRoomsTotal102 -
            (before132 - publicRoomsCache83.length));
      if (typeof publicSig113 !== 'undefined') publicSig113 = '';
      if (typeof renderPublicRooms83 === 'function')
        renderPublicRooms83();
    }
    // 133 KRITISCH: Backend (handleGameRoomLeave) lehnt
    // jeden Body-Key ausser "reason" mit 400 ab und kennt
    // nur tab_switch|app_background|back|manual - das alte
    // {reason129:'tab'} kam NIE an, Tabwechsel beendete
    // den Raum serverseitig nicht.
    var reason133 = reason === 'tab' ? 'tab_switch'
      : reason === 'back' ? 'back'
      : (reason === 'background' || reason === 'pagehide' ||
         reason === 'beforeunload') ? 'app_background'
      : 'manual';
    var leaveUrl133 = '/api/game-rooms/' +
      encodeURIComponent(id) + '/leave';
    var leaveBody133 = JSON.stringify({ reason: reason133 });
    // 133 Beacon beim App-Schliessen, 134 KRITISCH: Blob
    // text/plain wurde von der Firewall mit 415 geblockt
    // (Mutation nur application/json) - Leave kam beim
    // App-Schliessen nie an, Raum blieb als Leiche stehen.
    // Leerer Beacon: kein Body = kein 415, kein Preflight,
    // Same-Origin-Origin genuegt Engine-CSRF, reason
    // defaultet serverseitig auf manual (gleiche Wirkung).
    // Keine Antwort -> Pending-Marke bleibt, Retry
    // idempotent (already_left).
    if ((reason === 'pagehide' || reason === 'beforeunload') &&
        typeof navigator !== 'undefined' &&
        navigator.sendBeacon) {
      try {
        if (navigator.sendBeacon(leaveUrl133))
          return true;
      } catch (e133) {}
    }
    try {
      var pr = fetch(leaveUrl133, {
        method: 'POST', credentials: 'same-origin',
        cache: 'no-store', keepalive: true,
        headers: { 'content-type': 'application/json',
          'x-flivanto-csrf': '1' },
        body: leaveBody133 });
      if (pr && pr.then) pr.then(function (r) {
        if (r && (r.ok || r.status === 404 ||
            r.status === 410)) {
          pendingLeaveDone132(id); // 132 nur eigene Marke
          if (typeof loadPublicRooms === 'function' &&
              reason !== 'pagehide' && reason !== 'beforeunload')
            loadPublicRooms(true); // Liste nach echtem Leave frisch
        }
      }).catch(function () {});
    } catch (e2) {}
    return true;
  }
  function leaveRoomOnExit129(reason) {
    exitGen132++; // 132 auch ohne Raum: In-Flight verwerfen
    if (typeof currentRoom === 'undefined' || !currentRoom)
      return false;
    var room129 = currentRoom;
    var isHost129 = typeof roomMeId !== 'undefined' &&
      roomMeId != null && room129.hostId === roomMeId;
    var me129 = typeof meInRoom === 'function' ? meInRoom() : null;
    // 138: auch finished/Nichtmitglied-Ansicht raeumen.
    // Vorher blieb der beendete/fremde Raum bei Tab/App-
    // Wechsel als Geist-Ansicht stehen (Reopen/Revanche
    // auf totem Raum, genau-1 kaputt). Mitglied/Host
    // sendet Leave (finished: nur Mitgliedschaft weg,
    // Chat bleibt serverseitig), sonst nur Ansicht weg.
    if (me129 || isHost129) sendLeave129(room129.id, reason);
    else exitLeave129Room = String(room129.id); // 138 BFCache
    if (reason !== 'pagehide' && reason !== 'beforeunload') {
      if (typeof clearRoom === 'function') clearRoom();
      // 140: Grund nennen - sonst stand bei Rueckkehr nur
      // "Raum beendet" da und niemand wusste, warum der
      // Raum weg ist (Tab/App-Regel muss sichtbar sein).
      var why140 = reason === 'tab' ? 'Tab gewechselt'
        : reason === 'background' ? 'App im Hintergrund'
        : reason === 'back' ? 'Zurück gegangen' : '';
      if (typeof roomMsg === 'function')
        roomMsg((why140 ? why140 + ' – ' : '') +
          (room129.status === 'finished'
          ? 'beendeter Raum verlassen, zurück zur Raumliste.'
          : isHost129
          ? 'Raum beendet (du warst Host). Neuer Raum geht oben.'
          : me129
          ? 'Spiele-Raum verlassen – dein Platz ist frei / ein Bot übernimmt.'
          : 'zurück zur Raumliste.'));
      if (typeof loadPublicRooms === 'function')
        loadPublicRooms(true); // Liste sofort auto-live
    }
    return true;
  }
  // 129 kein Doppelraum: vor Erstellen/Beitreten alten
  // Raum erst verlassen (Host: beendet). Fehler = Abbruch,
  // kein zweiter Raum neben dem alten.
  async function leaveOldRoom129() {
    if (typeof currentRoom === 'undefined' || !currentRoom ||
        currentRoom.status === 'finished') return true;
    var oldId129 = currentRoom.id;
    // 132: Nicht-Mitglied (und nicht Host) besitzt keinen
    // Raum - Server-Leave mit 403 blockierte sonst alles.
    var member132 = typeof meInRoom === 'function' &&
      meInRoom();
    var host132 = typeof roomMeId !== 'undefined' &&
      roomMeId != null && currentRoom.hostId === roomMeId;
    if (!member132 && !host132) {
      if (typeof clearRoom === 'function') clearRoom();
      return true;
    }
    try {
      await roomApi('/' + oldId129 + '/leave', 'POST',
        { reason: 'manual' }); // 133 s. sendLeave129
    } catch (e) {
      // 132: 410 Gone = Raum schon weg, wie 404 weiter.
      if (!e || (e.status !== 404 && e.status !== 410))
        return false;
    }
    pendingLeaveDone132(oldId129);
    exitLeave129Room = String(oldId129);
    if (typeof clearRoom === 'function') clearRoom();
    return true;
  }
  if (typeof window !== 'undefined' && window.addEventListener) {
    window.addEventListener('pagehide', function () {
      leaveRoomOnExit129('pagehide'); });
    window.addEventListener('beforeunload', function () {
      leaveRoomOnExit129('beforeunload'); });
    // 134: freeze (App eingefroren) ohne visibilitychange
    // beendet den Raum genauso wie Hintergrund.
    if (typeof document !== 'undefined' &&
        document.addEventListener)
      document.addEventListener('freeze', function () {
        leaveRoomOnExit129('background'); });
    window.addEventListener('pageshow', function (e) {
      // BFCache-Rueckkehr: alter Raum ist beendet/verlassen,
      // nie wiederbeleben - Liste frisch laden.
      if (e && e.persisted && exitLeave129Room &&
          typeof currentRoom !== 'undefined' && currentRoom &&
          String(currentRoom.id) === exitLeave129Room) {
        if (typeof clearRoom === 'function') clearRoom();
        // 140: Rueckkehr erklaeren - vorher blieb die alte
        // Meldung ("Raum erstellt/Spiel gestartet") stehen,
        // obwohl der Raum beim Verlassen beendet wurde.
        if (typeof roomMsg === 'function')
          roomMsg('↩️ Raum wurde beim Verlassen der App beendet/verlassen – zurück zur Raumliste. Neuer Raum geht oben.');
        if (typeof loadPublicRooms === 'function')
          loadPublicRooms(true);
      }
    });
    window.addEventListener('online', retryPendingLeave130);
    setTimeout(retryPendingLeave130, 800); // 130 Alt-Leave nachholen
    window.addEventListener('message', function (e) {
      if (!e || e.origin !== location.origin ||
          e.source !== parent) return;
      var d129 = e.data;
      // 149: type als Zahl/Objekt crashte toLowerCase unten
      // (Tab-Leave kam nie an) - nur String zaehlt als Typ.
      var type129 = typeof d129 === 'string' ? d129
        : (d129 && typeof d129.type === 'string'
          ? d129.type : '');
      // Shell meldet Tabwechsel (Koordinator) oder Bereich
      // wechselt weg: Raum sofort verlassen/beenden.
      // 139: Ziel generisch mitlesen - Shell-Tabs
      // jenseits der festen Liste (Wallet/Support/
      // Admin/...) beenden den Raum genauso; Ziel
      // Spiele selbst beendet nie.
      var target139 = d129 && typeof d129 === 'object'
        ? String(d129.tab || d129.area ||
            d129.target || '').toLowerCase() : '';
      // 141: Schreibweisen der Shell normalisieren -
      // 'games-room'/'spiele_raum'/'Spiele Raum' ist
      // Spiele selbst und beendet den Raum nie (vorher
      // nur exakt 'spiele-raum' erkannt = Raum tot,
      // obwohl man in den Spiele-Raum wechselte).
      var target141 = target139.replace(/[-_\s]+/g, '');
      var toGames139 = ['games', 'spiele', 'game',
        'spieleraum', 'gamesroom', 'gameroom']
        .indexOf(target141) >= 0;
      // 142 leaveGames142: leave-games/open-<anderer
      // Bereich> beendet IMMER - vorher rettete ein
      // mitgeschicktes target:'spiele' den Raum, obwohl
      // die Shell Spiele ausdruecklich verliess/oeffnete
      // einen anderen Bereich. Nur tab/area-change mit
      // Ziel Spiele selbst beendet nie.
      // 146: Suffix mit _/Ziffern (open-mein_profil,
      // open-wallet2, leave-spiele_raum) beendete den
      // Raum nicht (Regex nur [a-z-]). Normalisiert
      // vergleichen: open-<Spiele> nie, sonst immer;
      // leave/leave-<x> immer.
      // 148: Shell-Typ case-insensitiv - 'open-Games'
      // beendete den Raum, 'FLIVANTO:LEAVE' nie.
      var typeLow148 = type129.toLowerCase();
      var suffix146 = function (pre146) {
        return typeLow148.indexOf(pre146) === 0
          ? typeLow148.slice(pre146.length)
              .replace(/[-_\s]+/g, '') : null; };
      var openSuffix146 = suffix146('flivanto:open-');
      var leaveGames142 =
        /^flivanto:leave([-_][a-z0-9][a-z0-9_-]*)?$/
          .test(typeLow148) ||
        (openSuffix146 !== null && openSuffix146 !== '' &&
          ['games','spiele','game','gamesroom',
           'spieleraum','gameroom']
            .indexOf(openSuffix146) < 0);
      if (leaveGames142 ||
          ((typeLow148 === 'flivanto:tab-change' ||
            typeLow148 === 'flivanto:area-change')
            ? !toGames139
            : !!(target139 && !toGames139 &&
                /tab|area|open|leave/.test(typeLow148))))
        leaveRoomOnExit129('tab');
    });
  }
  // 124 Kern-Loeschung: kein Feed-/Create-/Videochat-
  // Link und kein doppeltes Menue in games/ (Home-
  // Knoepfe + goHome entfernt). Das Shell-Menue ist das
  // einzige Menue; Zurueck am Anfang geht zu Live.

  // 224: Deep-Link #spiel=<id> öffnet direkt die Detail-Ansicht und
  // steht im kopierten Text. Ungültige IDs werden ehrlich ignoriert.
  function parseGameHash(hash) {
    var m = /^#spiel=([a-z0-9_-]+)$/i.exec(String(hash || ''));
    // 143: Alias-Hash (#spiel=tictactoe/maumau/yahtzee)
    // oeffnet dasselbe der genau 8 Spiele statt nichts.
    var type143 = m ? canonicalGameType(m[1]) : null;
    return type143 && games.some(function (g) {
      return g.type === type143; }) ? type143 : null;
  }
  function setGameHash(type) {
    try {
      var base = location.href.split('#')[0];
      // Snapshot 71: Verlaufszustand (Zurueck-Stapel) erhalten,
      // sonst loescht der Hash-Wechsel die Ebene des Eintrags.
      history.replaceState(history.state || null, '',
        type ? base + '#spiel=' + type : base);
    } catch (e) {}
  }

  // ---- Snapshot 71 (2521-2530): Handy-Zurueck = eins zurueck ----
  // Hats: Einmal Zurueck geht genau eine Ebene zurueck, nicht
  // aus der App; erst am Anfang (Shell/Home) endet Zurueck.
  // Im Spiel: erst Overlay (Mau-Wunschfarbe) bzw. Spiel-Chat
  // schliessen, dann Spiel -> Raumliste, dann Shell. Auf der
  // Liste: erst Regeln-Detail/Hinweise schliessen, dann Shell.
  // In der Shell besitzt die Shell den Verlauf (Snapshot 71,
  // KI1-Protokoll): jede Ebene wird per subview-open/-close
  // gemeldet (stabile IDs spiele-detail/-room/-chat/-wish/
  // -hints), Handy-Zurueck kommt als flivanto:back, Vor als
  // subview-reopen. Hier wird dann KEIN eigener history-
  // Eintrag gelegt (sonst Doppel-Schritt / Shell-Eintrag
  // kaputt). Nur direkt/standalone (ohne Shell) gilt der
  // eigene Stapel: Basis (Tiefe 0 = Shell/Home) + Listen-
  // Wache (Tiefe 1) + je Ebene ein Eintrag. Manuelles
  // Schliessen raeumt seinen Eintrag weg (Shell: subview-
  // close, nacheinander mit Bestaetigung; standalone:
  // unterdruecktes history.go), damit kein leerer Zurueck-
  // Druck entsteht; veraltete Eintraege (Ebene schon anders
  // geschlossen) werden in einem Druck uebersprungen. Vor
  // oeffnet die Ebene wieder, Raum ueber den echten Wieder-
  // Oeffnen-Weg (Server-Stand, kein Fake).
  // Zurueck aus dem Spiel verlaesst den Raum NICHT auf dem
  // Server (Host-Raum wird nicht fuer alle beendet): Ansicht
  // zur Raumliste, Raum laeuft weiter, "Letzten Raum wieder
  // oeffnen" / Vor bringt zurueck. 129/148: Back aus dem
  // Raum VERLAESST ihn serverseitig (Host beendet, Gast
  // Platz frei/Bot, s. backExitRoom71) - kein Reopen.
  var backStack71 = [], backForward71 = [], backDepth71 = 1;
  var backSuppressDepth71 = null, backApplying71 = false;
  var backStaleOnly71 = false, backShellSent71 = false;
  var chatOpen71 = true;
  var shellCloseQueue71 = [], shellOpenQueue71 = [];
  var shellAwaitClose71 = null, shellSkipApply71 = false;
  var shellAwaitTimer71 = null, backHashSuppressUntil71 = 0;
  function backKind71(level) { return String(level || '').split(':')[0]; }
  function inShell71() { return parent !== window; }
  function shellId71(level) { return 'spiele-' + backKind71(level); }
  function shellLabel71(level) {
    return { detail: 'Spiel-Regeln', room: 'Spiele-Raum',
      chat: 'Spiel-Chat', wish: 'Wunschfarbe',
      hints: 'Spiele-Hinweise' }[backKind71(level)] || 'Spiele';
  }
  function shellSend71(msg) {
    try { parent.postMessage(msg, location.origin); } catch (e) {}
  }
  function shellSendOpen71(level) {
    shellSend71({ type: 'flivanto:subview-open',
      id: shellId71(level), label: shellLabel71(level) });
  }
  function flushShellOpens71() {
    if (shellAwaitClose71 || shellCloseQueue71.length) return;
    while (shellOpenQueue71.length)
      shellSendOpen71(shellOpenQueue71.shift());
  }
  function pumpShellClose71() {
    if (shellAwaitClose71 || !shellCloseQueue71.length) return;
    shellAwaitClose71 = shellCloseQueue71.shift();
    shellSend71({ type: 'flivanto:subview-close',
      id: shellAwaitClose71 });
    // Bestaetigung (flivanto:back) darf nie ewig fehlen, sonst
    // haengen spaetere Oeffnen-Meldungen in der Warteschlange.
    if (shellAwaitTimer71) clearTimeout(shellAwaitTimer71);
    var awaitId = shellAwaitClose71;
    shellAwaitTimer71 = setTimeout(function () {
      if (shellAwaitClose71 !== awaitId) return;
      shellAwaitClose71 = null; shellSkipApply71 = false;
      pumpShellClose71(); flushShellOpens71();
    }, 1500);
  }
  function backState71(depth, level) {
    return { flvGames71: 1, depth: depth, level: level };
  }
  function backPush71(level, replaceCurrent) {
    if (backApplying71 || !level) return;
    var top = backStack71[backStack71.length - 1];
    if (top && top.level === level) return;
    var kind = backKind71(level);
    if (top && backKind71(top.level) === kind &&
        (kind === 'detail' || kind === 'room' || kind === 'wish')) {
      top.level = level; backForward71 = [];
      if (inShell71()) {
        // Stabile ID: Shell legt keinen zweiten Schritt an.
        if (shellAwaitClose71 || shellCloseQueue71.length)
          shellOpenQueue71.push(level);
        else shellSendOpen71(level);
      } else {
        try {
          history.replaceState(backState71(top.depth, level), '');
        } catch (e) {}
      }
      return;
    }
    backDepth71++;
    backStack71.push({ level: level, depth: backDepth71 });
    backForward71 = []; backShellSent71 = false;
    if (inShell71()) {
      // Oeffnen erst nach bestaetigtem Schliessen melden,
      // sonst ueberholt es den Schliessen-Schritt der Shell.
      if (shellAwaitClose71 || shellCloseQueue71.length)
        shellOpenQueue71.push(level);
      else shellSendOpen71(level);
      return;
    }
    try {
      if (replaceCurrent)
        history.replaceState(backState71(backDepth71, level), '');
      else history.pushState(backState71(backDepth71, level), '');
    } catch (e) {}
  }
  // Ebene(n) aus dem Stapel nehmen. Stehen sie oben, wird ihr
  // Verlaufseintrag gleich mit weggeraeumt (unterdruecktes go,
  // UI ist vom Aufrufer schon geschlossen). Begrabene Ebenen
  // bleiben als veralteter Eintrag liegen und werden beim
  // Zurueck uebersprungen. staleOnly: gar kein history.go
  // (z. B. Auto-Schliessen beim Poll, Raum-Einstieg).
  function backRemove71(kinds, staleOnly) {
    if (backApplying71) return;
    kinds = Array.isArray(kinds) ? kinds : [kinds];
    var removedTop = [];
    if (!staleOnly && !backStaleOnly71) {
      while (backStack71.length &&
          kinds.indexOf(backKind71(
            backStack71[backStack71.length - 1].level)) >= 0)
        removedTop.unshift(backStack71.pop());
    }
    backStack71 = backStack71.filter(function (it) {
      return kinds.indexOf(backKind71(it.level)) < 0;
    });
    if (removedTop.length) {
      backForward71 = removedTop.concat(backForward71);
      backDepth71 -= removedTop.length;
      if (inShell71()) {
        // Shell nimmt je subview-close genau den obersten
        // Schritt weg: von oben nach unten nacheinander,
        // jede Bestaetigung loest den naechsten aus.
        removedTop.slice().reverse().forEach(function (it) {
          shellCloseQueue71.push(shellId71(it.level));
        });
        pumpShellClose71();
        return;
      }
      backSuppressDepth71 = backDepth71;
      try { history.go(-removedTop.length); }
      catch (e) { backSuppressDepth71 = null; }
    }
  }
  function setChatOpen71(open) {
    chatOpen71 = !!open;
    var inRoom = typeof currentRoom !== 'undefined' && !!currentRoom;
    if (document.body && document.body.classList)
      document.body.classList.toggle('chat-closed71',
        inRoom && !chatOpen71);
    var openBtn = $('chatOpen71'), closeBtn = $('chatClose71');
    if (openBtn) {
      openBtn.hidden = !(inRoom && !chatOpen71);
      if (openBtn.setAttribute)
        openBtn.setAttribute('aria-expanded', String(chatOpen71));
    }
    if (closeBtn) {
      closeBtn.hidden = !(inRoom && chatOpen71);
      if (closeBtn.setAttribute)
        closeBtn.setAttribute('aria-expanded', String(chatOpen71));
    }
    if (!chatOpen71) {
      // Snapshot 89: Chat zu = keine versteckte Aufnahme weiter,
      // Vorschau-Audio pausiert (Vorschau selbst bleibt).
      if (typeof voice89 !== 'undefined' && voice89) {
        // Snapshot 90: auch Mikrofon-Start abbrechen, sonst
        // begann die Aufnahme versteckt bei geschlossenem Chat.
        if (voice89.starting) { voice89.gen++; voice89.starting = false; }
        if (voice89.recorder) stopVoiceRecording89(true);
        pauseVoicePreview89();
      }
      // Snapshot 91: auch laufende Chat-Sprachnachrichten
      // pausieren, nicht nur die Vorschau - sonst spielte
      // eine versteckt weiter, ohne Stopp-Knopf in Sicht.
      pauseVoiceAudios91();
      var ae = document.activeElement;
      if (ae && (ae.id === 'chatInput' || ae.id === 'chatSend') &&
          ae.blur) ae.blur();
    }
  }
  function backExitRoom71(item) {
    var id = (typeof currentRoom !== 'undefined' && currentRoom &&
      currentRoom.id) ||
      (item && item.level.split(':').slice(1).join(':')) || null;
    // 129: Back raus = Raum verlassen (Host: beendet,
    // Gast: Platz frei/Bot), kein Wieder-Oeffnen alter Raeume.
    if (!leaveRoomOnExit129('back') &&
        typeof currentRoom !== 'undefined' && currentRoom &&
        typeof clearRoom === 'function') clearRoom();
    setChatOpen71(true); // naechster Raum startet mit offenem Chat
    try { sessionStorage.removeItem('flivanto-game-room'); }
    catch (e) {}
    if (typeof updateReopenBtn === 'function') updateReopenBtn();
    var panel = $('roomPanel');
    if (panel && panel.scrollIntoView)
      panel.scrollIntoView({ block: 'start' });
    var reopen = $('roomReopen');
    if (reopen && !reopen.hidden && reopen.focus)
      reopen.focus({ preventScroll: true });
  }
  function backCloseItem71(item) {
    var kind = backKind71(item.level);
    if (kind === 'detail') {
      // Hash-Wechsel aus dem Verlauf darf das Detail nicht
      // gleich wieder oeffnen (Rennen Nachricht/Hash).
      backHashSuppressUntil71 = Date.now() + 1000;
      closeDetail(false);
    }
    else if (kind === 'hints') {
      var h = $('allHints'); if (h) h.open = false;
    } else if (kind === 'chat') {
      var ae = document.activeElement;
      var inChat = ae && (ae.id === 'chatInput' ||
        ae.id === 'chatSend' || ae.id === 'chatClose71');
      setChatOpen71(false);
      var openBtn = $('chatOpen71');
      if (inChat && openBtn && !openBtn.hidden && openBtn.focus)
        openBtn.focus({ preventScroll: true });
    } else if (kind === 'wish') {
      if (typeof mauLocal !== 'undefined' && mauLocal)
        mauLocal.wishCard = null;
      if (typeof currentRoom !== 'undefined' && currentRoom &&
          typeof renderRoom === 'function') renderRoom();
    } else if (kind === 'room') backExitRoom71(item);
  }
  function backOpenItem71(item) {
    var kind = backKind71(item.level);
    var arg = item.level.split(':').slice(1).join(':');
    if (kind === 'detail') {
      var g = games.find(function (x) { return x.type === arg; });
      if (g) openDetail(g, 'detailClose', true);
    } else if (kind === 'hints') {
      var h = $('allHints'); if (h) h.open = true;
    } else if (kind === 'chat') setChatOpen71(true);
    else if (kind === 'wish') {
      if (typeof mauLocal !== 'undefined' && mauLocal)
        mauLocal.wishCard = arg || null;
      if (typeof currentRoom !== 'undefined' && currentRoom &&
          typeof renderRoom === 'function') renderRoom();
    } else if (kind === 'room') {
      if (typeof currentRoom !== 'undefined' && currentRoom &&
          String(currentRoom.id) === String(arg)) {
        setChatOpen71(chatOpen71); return;
      }
      // 142 noReopen142: Back hat den Raum beendet/
      // verlassen (129) - Vorwaerts darf ihn NICHT
      // wieder oeffnen (vorher: sessionStorage-Marke +
      // Reopen-GET holte den toten/fremden Raum zurueck,
      // Geist-Raum + genau-1 kaputt). Nur erklaeren.
      setChatOpen71(true);
      try { sessionStorage.removeItem('flivanto-game-room'); }
      catch (e142) {}
      if (typeof updateReopenBtn === 'function')
        updateReopenBtn();
      if (typeof roomMsg === 'function')
        roomMsg('↩️ Raum wurde beim Zurückgehen beendet/verlassen – neuer Raum geht oben.');
    }
  }
  function backPop71(e) {
    if (inShell71()) return; // Shell meldet flivanto:back
    var st = e && e.state;
    if (!st || !st.flvGames71 || typeof st.depth !== 'number')
      return; // fremder Eintrag (z. B. Shell-Menue/Sheet)
    if (backSuppressDepth71 != null &&
        st.depth === backSuppressDepth71) {
      backSuppressDepth71 = null; backDepth71 = st.depth; return;
    }
    var from = backDepth71;
    if (st.depth === from) return;
    backDepth71 = st.depth;
    var hasAt = backStack71.some(function (it) {
      return it.depth === st.depth;
    });
    var hasAbove = backStack71.some(function (it) {
      return it.depth > st.depth;
    });
    // Veralteter Eintrag zwischen zwei echten Ebenen: in
    // derselben Richtung weiter, kein leerer Druck.
    if (st.depth > 1 && !hasAt && hasAbove && st.depth < from) {
      try { history.back(); } catch (err) {}
      return;
    }
    if (st.depth > 1 && !hasAt && st.depth > from &&
        backForward71.some(function (it) {
          return it.depth > st.depth;
        }) && !backForward71.some(function (it) {
          return it.depth === st.depth;
        })) {
      try { history.forward(); } catch (err) {}
      return;
    }
    backApplying71 = true;
    try {
      if (st.depth < from) {
        while (backStack71.length &&
            backStack71[backStack71.length - 1].depth > st.depth) {
          var item = backStack71.pop();
          backForward71.unshift(item);
          backCloseItem71(item);
        }
        if (st.depth === 1) {
          // Raumliste: keine Ebene darf offen stehen bleiben.
          if (currentDetail) closeDetail(false);
          var h = $('allHints'); if (h && h.open) h.open = false;
        } else if (st.depth > 1 && !hasAt && !hasAbove) {
          // Eintrag aus Reload: Ebene aus dem Zustand anwenden.
          var it = { level: st.level, depth: st.depth };
          backStack71.push(it); backOpenItem71(it);
        }
        if (st.depth === 0 && !backShellSent71) {
          backShellSent71 = true; goLive(); // 124 dann Live
        }
      } else {
        var restored = false;
        while (backForward71.length &&
            backForward71[0].depth <= st.depth) {
          var fi = backForward71.shift();
          backStack71.push(fi); backOpenItem71(fi);
          restored = true;
        }
        if (!restored && st.depth > 1 && !hasAt) {
          var it2 = { level: st.level, depth: st.depth };
          backStack71.push(it2); backOpenItem71(it2);
        }
        if (st.depth >= 1) backShellSent71 = false;
      }
    } finally { backApplying71 = false; }
  }
  // Shell-Protokoll: Handy-Zurueck hat genau einen Schritt
  // genommen, hier genau diese eine Ebene schliessen. Ist die
  // Ebene lokal schon zu (veralteter Eintrag), wird im selben
  // Druck die naechste echte Ebene mitgenommen (kein Leer-
  // Druck). Vor meldet subview-reopen fuer genau eine Ebene.
  function applyShellBack71(id) {
    var idx = -1;
    backStack71.forEach(function (it, i) {
      if (shellId71(it.level) === id) idx = i;
    });
    if (idx < 0) {
      if (!backStack71.length) return;
      shellSkipApply71 = true;
      shellCloseQueue71.unshift(
        shellId71(backStack71[backStack71.length - 1].level));
      pumpShellClose71();
      return;
    }
    backApplying71 = true;
    try {
      while (backStack71.length > idx) {
        var item = backStack71.pop();
        backForward71.unshift(item);
        backCloseItem71(item);
      }
    } finally { backApplying71 = false; }
    backDepth71 = backStack71.length + 1;
  }
  function applyShellReopen71(id) {
    var idx = -1;
    backForward71.forEach(function (it, i) {
      if (idx < 0 && shellId71(it.level) === id) idx = i;
    });
    backApplying71 = true;
    try {
      if (idx >= 0) {
        for (var i = 0; i <= idx; i++) {
          var fi = backForward71.shift();
          backStack71.push(fi); backOpenItem71(fi);
        }
      } else {
        var kind = id.replace(/^spiele-/, '');
        var arg = '';
        if (kind === 'detail') arg = parseGameHash(location.hash) || '';
        if (kind === 'room') {
          try { arg = sessionStorage.getItem('flivanto-game-room') || ''; }
          catch (e) {}
        }
        if (kind === 'wish' && !arg) return;
        if (['detail', 'room', 'chat', 'wish', 'hints']
            .indexOf(kind) < 0) return;
        var it = { level: kind + (arg ? ':' + arg : ''),
          depth: backStack71.length + 2 };
        backStack71.push(it); backOpenItem71(it);
      }
    } finally { backApplying71 = false; }
    backDepth71 = backStack71.length + 1;
  }
  function backShellMessage71(e) {
    if (!e || e.origin !== location.origin || e.source !== parent)
      return;
    var d = e.data;
    if (!d || typeof d !== 'object') return;
    if (d.type === 'flivanto:back') {
      var id = String(d.id || '');
      backHashSuppressUntil71 = Date.now() + 1000;
      if (shellAwaitClose71 && id === shellAwaitClose71) {
        shellAwaitClose71 = null;
        if (shellAwaitTimer71) clearTimeout(shellAwaitTimer71);
        if (shellSkipApply71) {
          shellSkipApply71 = false;
          applyShellBack71(id);
        }
        pumpShellClose71(); flushShellOpens71();
        return;
      }
      applyShellBack71(id);
    } else if (d.type === 'flivanto:subview-reopen') {
      applyShellReopen71(String(d.id || ''));
    }
  }
  function backInit71() {
    backStack71 = []; backForward71 = []; backDepth71 = 1;
    backSuppressDepth71 = null; backShellSent71 = false;
    shellCloseQueue71 = []; shellOpenQueue71 = [];
    shellAwaitClose71 = null; shellSkipApply71 = false;
    chatOpen71 = true;
    if (inShell71()) return; // Verlauf gehoert der Shell
    try { history.replaceState(backState71(0, 'shell'), ''); }
    catch (e) {}
    try { history.pushState(backState71(1, 'list'), ''); }
    catch (e) {}
  }
  backInit71();
  if (window.addEventListener) {
    window.addEventListener('popstate', backPop71);
    window.addEventListener('message', backShellMessage71);
  }
  // Chat von Hand schliessen/oeffnen = dieselbe Ebene wie
  // Handy-Zurueck (Knopf raeumt seinen Eintrag weg bzw. legt
  // ihn an, Vor oeffnet wieder).
  (function wireChatToggle71() {
    var closeBtn = $('chatClose71'), openBtn = $('chatOpen71');
    if (closeBtn) closeBtn.onclick = function () {
      setChatOpen71(false);
      backRemove71(['chat']);
      if (openBtn && !openBtn.hidden && openBtn.focus)
        openBtn.focus({ preventScroll: true });
    };
    if (openBtn) openBtn.onclick = function () {
      setChatOpen71(true);
      backPush71('chat');
      var input = $('chatInput');
      if (input && !input.disabled && input.focus)
        input.focus({ preventScroll: true });
    };
    var hints = $('allHints');
    if (hints && hints.addEventListener)
      hints.addEventListener('toggle', function () {
        if (backApplying71) return;
        if (hints.open) backPush71('hints');
        else backRemove71(['hints']);
      });
  })();
  window.FLIVANTO_GAMES_ROOM.validateCatalog = validateCatalog;
  window.FLIVANTO_GAMES_ROOM.parseGameHash = parseGameHash;
  window.FLIVANTO_GAMES_ROOM.aliases = ALIASES;
  window.FLIVANTO_GAMES_ROOM.previewTypes = Object.keys(PREVIEWS);
  // Test-Haken: genau 8 Spiele, Regeln und Katalog-Zustand.
  window.FLIVANTO_GAMES_ROOM.catalogOk = catalogOk;
  window.FLIVANTO_GAMES_ROOM.gameTypes = games.map(function (g) { return g.type; });
  window.FLIVANTO_GAMES_ROOM.ruleTypes = Object.keys(RULES);
  window.FLIVANTO_GAMES_ROOM.shortTypes = Object.keys(SHORT);

  // 124: keine Home-Knoepfe mehr (doppeltes Menue/Feed).
  $('reloadCatalog').onclick = function () { location.reload(); };
  // 130 (KI4, 8431-8440): Suche/Filter auf-/zuklappbar,
  // bei JEDEM Laden standard ZU. Fehler vorher: gemerkter
  // Offen-Zustand (local/sessionStorage) klappte die Tools
  // beim naechsten Besuch wieder auf und schob alle 8
  // Karten vom Handy-Bildschirm. Jetzt nur Sitzungs-
  // Zustand im Speicher, alter Schluessel wird geloescht,
  // Esc klappt zu, Fokus geht nie ins versteckte Panel,
  // aktive Suche/Filter am Punkt + aria-label erkennbar.
  var TOOLS_KEY126 = 'flivanto-games-tools-open-v1';
  try { window.localStorage.removeItem(TOOLS_KEY126); } catch (e130) {}
  try { window.sessionStorage.removeItem(TOOLS_KEY126); } catch (e130b) {}
  var toolsOpen126 = false;
  function syncToolsToggle126() {
    var btn126 = $('toolsToggle126'), panel126 = $('toolsPanel126');
    if (!btn126 || !panel126) return;
    panel126.hidden = !toolsOpen126;
    btn126.setAttribute('aria-expanded', String(toolsOpen126));
    var q126 = $('gameSearch') ? $('gameSearch').value.trim() : '';
    var active126 = !!(q126 || cat !== 'all');
    if (btn126.classList) btn126.classList.toggle('has-active126',
      active126 && !toolsOpen126);
    btn126.setAttribute('aria-label',
      (toolsOpen126 ? 'Suche und Filter ausblenden'
        : 'Suche und Filter anzeigen') +
      (active126 && !toolsOpen126 ? ' (Suche/Filter aktiv)' : ''));
  }
  function setToolsOpen126(open126) {
    toolsOpen126 = !!open126;
    var panel126 = $('toolsPanel126'), btn126 = $('toolsToggle126');
    if (!toolsOpen126 && panel126 && document.activeElement &&
        panel126.contains && panel126.contains(document.activeElement) &&
        btn126 && btn126.focus) {
      try { btn126.focus({ preventScroll: true }); }
      catch (e126c) { btn126.focus(); }
    }
    syncToolsToggle126();
  }
  (function wireTools126() {
    var btn126 = $('toolsToggle126');
    if (btn126) btn126.onclick = function () {
      setToolsOpen126(!toolsOpen126);
    };
    if (window.addEventListener) {
      window.addEventListener('keydown', function (ev126) {
        if (ev126.key !== 'Escape' || !toolsOpen126) return;
        var panel126 = $('toolsPanel126');
        var ae126 = document.activeElement;
        if (ae126 && (ae126.id === 'toolsToggle126' ||
            (panel126 && panel126.contains &&
             panel126.contains(ae126) && ae126.id !== 'gameSearch')))
          setToolsOpen126(false);
      });
    }
    syncToolsToggle126();
  })();
  window.FLIVANTO_GAMES_ROOM.tools126 = {
    isOpen: function () { return toolsOpen126; },
    setOpen: setToolsOpen126, key: TOOLS_KEY126 };
  // 226: Ein Reset für Leerzustand und Tools-Zeile.
  function resetFilters(focusSearch) {
    $('gameSearch').value = '';
    cat = 'all';
    syncChips();
    closeDetail(false);
    render();
    if (focusSearch) {
      setToolsOpen126(true); // nie Fokus ins versteckte Panel
      $('gameSearch').focus();
    }
  }
  $('resetSearch').onclick = function () { resetFilters(true); };
  $('resetFilters').onclick = function () { resetFilters(false); };
  $('clearSearch').onclick = function () {
    $('gameSearch').value = '';
    closeDetail(false);
    render();
    $('gameSearch').focus();
  };
  // Kategorie-Chips mit echten Anzahlen (Alle 8, Brettspiel 3, Würfelspiel 1, Kartenspiel 1, Legespiel 1, Gedächtnisspiel 1, Wissensspiel 1).
  var chips = $('catChips');
  chips.innerHTML = CATS.map(function (c) {
    var n = c[0] === 'all' ? games.length
      : games.filter(function (g) { return g.category === c[0]; }).length;
    return '<button type="button" class="chip' + (c[0] === cat ? ' on' : '') +
      '" data-cat="' + c[0] + '" aria-pressed="' + (c[0] === cat) + '"' +
      (catalogOk ? '' : ' disabled') + '>' + esc(c[1]) + ' (' + n + ')</button>';
  }).join('');
  function syncChips() {
    chips.querySelectorAll('[data-cat]').forEach(function (x) {
      var on = x.dataset.cat === cat;
      x.classList.toggle('on', on);
      x.setAttribute('aria-pressed', String(on));
    });
  }
  chips.querySelectorAll('[data-cat]').forEach(function (b) {
    b.onclick = function () { cat = b.dataset.cat; syncChips(); closeDetail(false); render(); };
  });

  // Regeln vorlesen, nur wenn das Gerät es wirklich kann.
  var speaking = false, speakGen80 = 0;
  // Snapshot 84: Detail-Teilen/Kopieren hat eigenes Busy (s.
  // shareOrCopy) - Doppel-Tipp startete sonst Teilen Nummer 2.
  var detailShareBusy84 = false;
  function canSpeak() {
    return typeof window !== 'undefined' && 'speechSynthesis' in window &&
      typeof SpeechSynthesisUtterance !== 'undefined';
  }
  function stopSpeak() {
    // Snapshot 80: Generation erhoehen - das spaete onend der
    // abgebrochenen Stimme darf ein neues Vorlesen nicht als
    // beendet markieren (Stopp-Knopf startete sonst Stimme 2).
    speakGen80++;
    if (speaking && canSpeak()) { try { window.speechSynthesis.cancel(); } catch (e) {} }
    speaking = false;
  }
  // 348: „Regeln“-Knöpfe ehrlich als offen/zu markieren.
  function syncDetailButtons() {
    if (!document.querySelectorAll) return;
    document.querySelectorAll('[data-detail]').forEach(function (b) {
      b.setAttribute('aria-expanded', String(b.dataset.detail === currentDetail));
    });
  }

  // 175: Detail schließen (optional Fokus zurück zur Karte).
  // Snapshot 71: Schliessen raeumt die Detail-Ebene aus dem
  // Zurueck-Stapel (Knopf/Escape/Suche/Kategorie), Handy-
  // Zurueck schliesst sie ueber backPop71 (applying = kein
  // zweites Raeumen). fromHash: Hash-Wechsel hat den Eintrag
  // schon angelegt, nur Stapel angleichen statt history.go.
  function closeDetail(returnFocus, fromHash) {
    stopSpeak();
    if (fromHash) {
      backStack71 = backStack71.filter(function (it) {
        return backKind71(it.level) !== 'detail';
      });
      var top71 = backStack71[backStack71.length - 1];
      backDepth71 = top71 ? top71.depth : 1;
      try {
        history.replaceState(backState71(backDepth71,
          top71 ? top71.level : 'list'), '');
      } catch (e) {}
    } else backRemove71(['detail']);
    var el = $('gameDetail');
    if (el.hidden) { currentDetail = null; syncDetailButtons(); return; }
    var type = currentDetail;
    el.hidden = true;
    setHtml(el, '');
    currentDetail = null;
    syncDetailButtons(); // 348
    setGameHash(null); // 224: Kein Deep-Link auf geschlossenes Detail
    if (returnFocus && type) {
      var card = document.querySelector('[data-detail="' + type + '"]');
      if (card) card.focus();
    }
  }

  // Detail-Ansicht je Spiel (Regel, Vorschau, Einschränkung, Ablauf
  // Host/Gäste, ehrliche Punkte-Info, 175 Navigation, 180 Kopieren).
  // Kein Spielstand, keine Punkte.
  function openDetail(g, focusId, noScroll, fromHash) {
    stopSpeak(); // 349: Kein Weiterlesen des vorigen Spiels
    var el = $('gameDetail');
    currentDetail = g.type;
    // Snapshot 71: erst Ebene anlegen (Listen-Eintrag bleibt
    // ohne Hash), dann Hash nur auf den Detail-Eintrag setzen -
    // sonst oeffnet der Hash-Wechsel beim Zurueck das Detail
    // gleich wieder.
    backPush71('detail:' + g.type, !!fromHash);
    setGameHash(g.type); // 224
    el.setAttribute('aria-label', 'Details zu ' + g.title);
    var preview = PREVIEWS[g.type] ? PREVIEWS[g.type]() : '';
    setHtml(el,
      '<button type="button" class="back" id="detailClose">✕ Schließen</button>' +
      '<p class="detail-ico" aria-hidden="true">' + esc(g.icon) + '</p>' +
      '<h2>' + esc(g.title) + '</h2>' +
      '<p class="meta">' + g.min + '–' + g.max + ' Spieler · ' + esc(CAT_LABEL[g.category] || g.category) + ' · eines von 8 Spielen im Spiele-Raum · im Live oder im Raum ohne Live</p>' +
      '<p class="rule"><strong>So geht’s:</strong> ' + esc(RULES[g.type] || 'Regel wird im Live erklärt.') + '</p>' +
      (preview ? '<div class="preview">' + preview + '</div>' : '') +
      (NOTES[g.type] ? '<p class="note">ℹ️ ' + esc(NOTES[g.type]) + '</p>' : '') +
      '<p class="note">👥 Zwei Wege: im Live (Host startet, Gäste spielen mit, Zuschauer sehen zu) oder ohne Stream im Spiele-Raum oben auf dieser Seite – Raum erstellen, Code teilen, andere treten bei. Fehlen Mitspieler, kann der Host KI-Mitspieler als Füller einschalten; die heißen z. B. 🤖 „Bot Tim“ oder „Bot Lisa“, klar als Bot erkennbar, keine Fake-Menschen. Ihren Platz kannst du übernehmen, Punkte und Spielstand bleiben. Zuschauer können im Raum zusehen und im Chat mitschreiben (Text oder Sprachnachricht).</p>' +
      '<p class="note">🏆 Punkte gibt es nur echt im laufenden Spiel (Live oder Server-Raum) und nur, wenn das Spiel Punkte vergibt – Hier in der Übersicht gibt es keine Rangliste und keine Punkte-Anzeige.</p>' +
      '<p class="note">🔁 Revanche: Nach dem Spielende startet der Host dasselbe Spiel einfach neu – im Live aus dem Spiele-Bereich oder im Raum ohne Live, die anderen treten wieder bei.</p>' +
      // Vorlesen nur anbieten, wenn das Gerät es kann.
      '<button type="button" class="detailbtn copybtn" id="detailSpeak"' +
      (canSpeak() ? '' : ' disabled') + '>' +
      (canSpeak() ? '🔊 Regeln vorlesen' : '🔊 Vorlesen geht auf diesem Gerät nicht') + '</button>' +
      // Snapshot 84: auch neu geoeffnetes Detail waehrend
      // haengendem Teilen gesperrt zeigen (Guard allein
      // verwarf den Tipp still).
      '<button type="button" class="detailbtn copybtn" id="detailCopy"' +
      (detailShareBusy84 ? ' disabled' : '') + '>📋 Regeln kopieren / teilen</button>' +
      '<button type="button" class="detailbtn copybtn" id="detailLink"' +
      (detailShareBusy84 ? ' disabled' : '') + '>🔗 Link zu diesem Spiel teilen</button>' +
      // Snapshot 83: waehrend Busy gesperrt wie das Formular -
      // setupRoomFor stellte sonst Spiel/Plaetze um, waehrend
      // gerade ein Raum erstellt/beitreten wird.
      '<button type="button" class="detailbtn copybtn" id="detailRoom"' +
      (roomBusy ? ' disabled' : '') + '>🎮 Ohne Live: Raum für dieses Spiel</button>' +
      '<p class="copymsg" id="detailCopyMsg" role="status" aria-live="polite"></p>' +
      '<button type="button" class="livebtn" id="detailLive" aria-label="' + esc(g.title) +
      ' im Live spielen: ' + g.min + ' bis ' + g.max + ' Spieler">Im Live spielen →</button>');
    el.hidden = false;
    $('detailClose').onclick = function () { closeDetail(true); };
    syncDetailButtons();
    // 349: Vorlesen starten/stoppen, deutscher Text aus Regel+Note.
    $('detailSpeak').onclick = function () {
      var btn = $('detailSpeak');
      if (speaking) { stopSpeak(); btn.textContent = '🔊 Regeln vorlesen'; return; }
      if (!canSpeak()) return;
      pauseVoiceAudios91(); // Snapshot 91: nicht ueber Voice reden
      // Snapshot 95: Satz fuer Satz statt einer Riesen-
      // Utterance (600+ Zeichen brachen auf manchen
      // Geraeten mitten im Text ab / blieben stumm).
      var speakText95 = g.title + '. So geht’s: ' +
        (RULES[g.type] || '') +
        (NOTES[g.type] ? ' ' + NOTES[g.type] : '') +
        ' Gespielt wird im Live oder im Raum ohne Live, auf Wunsch mit Bots wie Bot Tim, deren Platz du übernehmen kannst.';
      var chunks95 = [];
      // Kein Lookbehind (alte Safari/WebViews wuerfen sonst
      // beim Parsen die ganze Datei weg).
      (speakText95.match(/[^.!?]+[.!?]+\s*|[^.!?]+$/g) || [])
        .forEach(function (sent95) {
          sent95 = sent95.trim();
          while (sent95.length > 180) {
            var cut95 = sent95.lastIndexOf(' ', 180);
            if (cut95 < 60) cut95 = 180;
            chunks95.push(sent95.slice(0, cut95));
            sent95 = sent95.slice(cut95).trim();
          }
          if (sent95) chunks95.push(sent95);
        });
      var mySpeakGen80 = ++speakGen80;
      speaking = true;
      btn.textContent = '⏹️ Vorlesen stoppen';
      (function speakNext95(i95) {
        if (mySpeakGen80 !== speakGen80) return; // alte Stimme (80)
        if (i95 >= chunks95.length) {
          speaking = false;
          if (currentDetail === g.type)
            btn.textContent = '🔊 Regeln vorlesen';
          return;
        }
        var u = new SpeechSynthesisUtterance(chunks95[i95]);
        u.lang = 'de-DE';
        u.onend = function () { speakNext95(i95 + 1); };
        u.onerror = function () {
          if (mySpeakGen80 !== speakGen80) return;
          speaking = false;
          if (currentDetail === g.type)
            btn.textContent = '🔊 Regeln vorlesen';
        };
        window.speechSynthesis.speak(u);
      })(0);
    };
    // 180+227: Regeln kopieren/teilen – Erfolg nur melden, wenn er
    // echt war. Teilen-Fehler (kein Abbruch) fällt auf Kopieren
    // zurück, fehlende Clipboard-API auf ein Textfeld.
    // 429: Regeln teilen und Link teilen getrennt. Erfolg nur
    // melden, wenn er echt war; Teilen-Fehler (kein Abbruch) fällt
    // auf Kopieren zurück, fehlende Clipboard-API auf ein Textfeld.
    var gameLink = location.href && location.href.indexOf('http') === 0
      ? location.href.split('#')[0] + '#spiel=' + g.type : '';
    async function copyValue(value) {
      // Snapshot 97: gemeinsamer Fallback (s. copyText97).
      return copyText97(value);
    }
    async function shareOrCopy(btn, label, text, url) {
      // Snapshot 84: Doppel-Tipp (auch Kopieren+Link zusammen)
      // startete ein zweites navigator.share, das warf und auf
      // Kopieren+"Kopiert" zurueckfiel, waehrend das Blatt offen
      // war. Beide Knoepfe sperren, Guard fuer jeden Weg.
      if (detailShareBusy84) return;
      detailShareBusy84 = true;
      ['detailCopy', 'detailLink'].forEach(function (id84) {
        var b84 = $(id84); if (b84) b84.disabled = true;
      });
      var shareType79 = g.type; // Snapshot 79: s. unten
      try {
        if (navigator.share) {
          try {
            var payload = { title: g.title, text: text };
            if (url) payload.url = url;
            await navigator.share(payload); return;
          } catch (e) { if (e && e.name === 'AbortError') return; }
        }
        if (!(await copyValue(url && text === url ? url : text + (url ? '\n' + url : ''))))
          throw new Error('copy failed');
        // Snapshot 79: Detail inzwischen gewechselt/geschlossen -
        // Erfolg/Fehler nicht ins naechste Spiel schreiben.
        if (currentDetail !== shareType79) return;
        // Snapshot 84: Knoten frisch holen - Detail kann
        // geschlossen+gleich wieder geoeffnet worden sein, der
        // alte Knopf haengt dann nicht mehr im DOM.
        var liveBtn84 = (btn.id && $(btn.id)) || btn;
        liveBtn84.textContent = '✓ Kopiert';
        var liveMsg84 = $('detailCopyMsg');
        if (liveMsg84) liveMsg84.textContent = '';
        setTimeout(function () {
          if (currentDetail === shareType79 &&
              liveBtn84.textContent === '✓ Kopiert')
            liveBtn84.textContent = label;
        }, 2000);
      } catch (e) {
        if (currentDetail !== shareType79) return;
        var errMsg84 = $('detailCopyMsg');
        if (errMsg84) errMsg84.textContent = 'Kopieren ging auf diesem Gerät nicht – Text oben markieren oder Link aus der Adresszeile nehmen.';
      } finally {
        detailShareBusy84 = false;
        ['detailCopy', 'detailLink'].forEach(function (id84) {
          var b84 = $(id84); if (b84) b84.disabled = false;
        });
      }
    }
    $('detailCopy').onclick = function () {
      var text = g.icon + ' ' + g.title + ' (' + g.min + '–' + g.max + ' Spieler, Multiplayer im Live oder Raum ohne Live)\n' +
        'So geht’s: ' + (RULES[g.type] || '') +
        (NOTES[g.type] ? '\n' + NOTES[g.type] : '') +
        '\nBei Flivanto spielen: im Live oder Raum ohne Live erstellen und Code teilen.';
      shareOrCopy($('detailCopy'), '📋 Regeln kopieren / teilen', text, gameLink);
    };
    $('detailLink').onclick = function () {
      if (!gameLink) {
        $('detailCopyMsg').textContent = 'Link teilen geht nur online auf der echten Flivanto-Seite, nicht aus einer lokalen Datei.';
        return;
      }
      shareOrCopy($('detailLink'), '🔗 Link zu diesem Spiel teilen', gameLink, gameLink);
    };
    // Detail-Knoepfe: Raum fuer genau dieses Spiel vorbereiten
    // bzw. ins Live (Live-Auswahl kennt dieselben Spiel-IDs).
    $('detailRoom').onclick = function () { setupRoomFor(g.type); };
    $('detailLive').onclick = goLive;
    if (!noScroll) {
      var reduced = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      el.scrollIntoView({ behavior: reduced ? 'auto' : 'smooth', block: 'start' });
    }
    var focusEl = $(focusId || 'detailClose');
    if (focusEl && focusEl.disabled) focusEl = $('detailClose');
    if (focusEl) focusEl.focus({ preventScroll: true });
  }
  // Escape schließt das Detail.
  document.addEventListener('keydown', function (e) {
    if ($('gameDetail').hidden || e.key !== 'Escape') return;
    var t = e.target;
    if (t && (t.tagName === 'INPUT' || t.tagName === 'SELECT' || t.tagName === 'TEXTAREA')) return;
    closeDetail(true);
  });

  function render() {
    var q = $('gameSearch').value.trim();
    $('clearSearch').hidden = !q;
    // Kaputter Katalog = keine Karte statt spielbar wirkender Anzeige.
    currentList = catalogOk ? filterGames(games, { q: q, cat: cat }) : [];
    var list = currentList;
    setText($('gameCount'), catalogOk
      ? list.length + ' von 8 Spielen · Live oder Raum · Bot möglich' // 127 kurz, Handy-Zeile wird nicht abgeschnitten
      : '⚠️ Spiele konnten nicht geladen werden – Seite neu laden.');
    // 226: Aktive Filter ehrlich zählen + Reset direkt in den Tools
    // (vorher gab es Reset nur im Leerzustand).
    var activeNames = [];
    if (q) activeNames.push('Suche „' + q + '“');
    if (cat !== 'all') activeNames.push('Kategorie ' + (CAT_LABEL[cat] || cat));
    var active = activeNames.length;
    setText($('activeFilters'), catalogOk && active
      ? 'Aktiv: ' + activeNames.join(' · ') + ' – ' + list.length + ' von 8 Spielen sichtbar.'
      : '');
    $('resetFilters').hidden = !catalogOk || !active;
    if (typeof syncToolsToggle126 === 'function')
      syncToolsToggle126(); // 126 Zusatz: Aktiv-Punkt am Knopf
    $('gameEmpty').hidden = list.length > 0;
    // 177: Bei kaputtem Katalog ehrlich neu laden anbieten statt
    // eines Reset-Knopfs, der nichts reparieren kann.
    $('reloadCatalog').hidden = catalogOk;
    $('resetSearch').hidden = !catalogOk;
    setText($('emptyText'), !catalogOk
      ? 'Spiele konnten nicht geladen werden.'
      : 'Kein Spiel gefunden. Hier gibt es aktuell nur Mensch ärgere dich nicht, Vier gewinnt, Tic-Tac-Toe, Kniffel, Mau-Mau, Domino, Memory und Quiz – Suche ändern oder Filter zurücksetzen.');
    setHtml($('gameGrid'), list.map(function (g) {
      return '<article class="game" data-type="' + esc(g.type) + '">' +
        '<span class="ico" aria-hidden="true">' + esc(g.icon) + '</span>' +
        '<h3 class="h">' + esc(g.title) + '</h3>' +
        '<span class="meta">' + g.min + '–' + g.max + ' Spieler · ' +
        esc(CAT_LABEL[g.category] || g.category) + '</span>' +
        '<span class="rule">' + esc(SHORT[g.type] || RULES[g.type] || '') + '</span>' +
        '<span class="fit">' + (g.type === 'vier-gewinnt'
          ? '🔴🟡 Echtes Brett 7 × 6 · 2 Spieler'
          : g.type === 'tic-tac-toe'
            ? '❌⭕ Echtes Brett 3 × 3 · X gegen O · 2 Spieler'
            : g.type === 'kniffel'
              ? '🎲 5 Würfel · 3 Würfe · Wertungsblock · 2–4 Spieler'
              : g.type === 'mau-mau'
                ? '🃏 Karten-Tisch · Hand-Fächer · 2–4 Spieler'
                : g.type === 'domino'
                  ? '🀄 Domino-Tisch · Kette · links/rechts anlegen · 2–4 Spieler'
                  : g.type === 'memory'
                    ? '🧠 Memory-Tisch · Paare finden · Karten aufdecken · 2–4 Spieler'
                    : g.type === 'quiz'
                      ? '❓ Quiz · 4 Antworten · Timer · Punkte · 2–4 Spieler'
                : 'Echtes Kreuzbrett · 2–4 Spieler') + '</span>' +
        // 142 Kniffel IN der Karte (nicht nur Detail):
        // 5 echte Wuerfel (Augen, Spielerfarben) als
        // kompakte Reihe, aria-hidden (Text steht in
        // meta/fit). Andere 7 Karten unveraendert.
        (g.type === 'kniffel'
          ? '<span class="card-kniffel142" aria-hidden="true">' +
            [6, 6, 6, 6, 6].map(function (v142, i142) {
              return '<span class="card-kniffel-die142" style="background:' +
                PLAYER_COLORS[i142 % 4] +
                (i142 % 4 === 3 ? ';color:#4a3200' : '') + '">' +
                dicePips104(v142) + '</span>';
            }).join('') + '</span>'
          : '') +
        '<span class="cardbtns">' +
        '<button type="button" class="detailbtn" data-detail="' + esc(g.type) + '"' +
        ' aria-controls="gameDetail" aria-expanded="' + (currentDetail === g.type) +
        '" aria-label="Regeln und Details zu ' + esc(g.title) + '">📖 Regeln</button>' +
        '<button type="button" class="playbtn" data-game="' + esc(g.type) + '"' +
        ' aria-label="' + esc(g.title) + ' im Live spielen: ' + g.min + ' bis ' + g.max + ' Spieler">' +
        '🔴 Live</button>' + // 126 Zusatz Symbol (aria-label voll)
        // Snapshot 83: auch neu gerenderte Karten waehrend Busy
        // sperren (Suche/Filter), sonst Formular-Umstellung s. o.
        '<button type="button" class="detailbtn" data-room="' + esc(g.type) + '"' +
        (roomBusy ? ' disabled' : '') +
        ' aria-label="Raum ohne Live für ' + esc(g.title) + ' erstellen oder beitreten">🎮 Raum</button></span></article>'; // 125 kompakt
    }).join(''));
    $('gameGrid').querySelectorAll('[data-game]').forEach(function (b) {
      b.onclick = goLive;
    });
    $('gameGrid').querySelectorAll('[data-detail]').forEach(function (b) {
      b.onclick = function () {
        var g = games.find(function (x) { return x.type === b.dataset.detail; });
        if (g) openDetail(g);
      };
    });
    $('gameGrid').querySelectorAll('[data-room]').forEach(function (b) {
      b.onclick = function () { setupRoomFor(b.dataset.room); };
    });
  }
  $('gameSearch').addEventListener('input', function () { closeDetail(false); render(); });
  $('gameSearch').addEventListener('keydown', function (e) {
    if (e.key !== 'Escape') return;
    if ($('gameSearch').value) {
      $('gameSearch').value = '';
      closeDetail(false);
      render();
    } else if (typeof setToolsOpen126 === 'function') {
      // 127: Zweites Esc im leeren Suchfeld klappt
      // Suche/Filter zu (vorher passierte gar nichts,
      // der Window-Handler nahm gameSearch aus).
      setToolsOpen126(false);
    }
  });

  // 177: Ohne vollständigen Katalog keine toten Filter-Knöpfe.
  if (!catalogOk) $('gameSearch').disabled = true;
  render();
  // 224: Mit #spiel=<id> direkt in die Detail-Ansicht (nur gültige ID).
  if (catalogOk) {
    var startType = parseGameHash(location.hash);
    if (startType) {
      var startGame = games.find(function (g) { return g.type === startType; });
      if (startGame) openDetail(startGame, 'detailClose', true);
    }
    // 348: Hash-Wechsel (Link antippen) öffnet/schließt das
    // Detail passend. Snapshot 71: Zurück/Vor laeuft ueber den
    // Ebenen-Stapel (popstate), Hash ist nur noch Deep-Link;
    // im Raum oeffnet kein Detail unsichtbar ueber dem Spiel.
    if (window.addEventListener) window.addEventListener('hashchange', function () {
      var type = parseGameHash(location.hash);
      // Snapshot 71: Hash aus dem Verlauf direkt nach einem
      // Zurueck-Schliessen oeffnet das Detail nicht wieder.
      if (type && Date.now() < backHashSuppressUntil71) {
        setGameHash(null); return;
      }
      var inRoom71 = typeof currentRoom !== 'undefined' && !!currentRoom;
      if (type && type !== currentDetail && !inRoom71) {
        var g = games.find(function (x) { return x.type === type; });
        if (g) openDetail(g, 'detailClose', true, true);
      } else if (!location.hash && currentDetail && !inRoom71)
        closeDetail(false, true);
    });
  }

  // ---- Raum ohne Stream (Snapshot 50 Zusatz, Snapshot 51 KI3 521-530) ----
  // 521 oeffentliche Raeume + Beitritt per Raum, 522 Erstellen mit
  // Sichtbarkeit/Titel/Spielerzahl, 523 Code exakt wie Server,
  // 524 Warteraum mit freien Plaetzen + Host-Bot-Steuerung,
  // 525 Zuschauer (chatten ja, spielen nein, Wechsel), 526 Chat
  // mit Cursor, 527 Bots immer Bot Tim/Bot Lisa ... (KI),
  // 528 Spieler ersetzt Bot mit ehrlichem Ergebnis, 529 letzter
  // Raum wieder oeffenbar + veralteter Stand markiert,
  // 530 Doppel-Tipp-Schutz/A11y. Snapshot 51 Integration: Engine
  // angebunden – room.state (actions/ranking/winner/your_turn)
  // wird gerendert, Zuege gehen per POST /:id/action, Bot-Platz
  // exakt per POST /:id/takeover {seat}; replace_ai nur bei
  // ausdruecklicher Uebernahme true, sonst false.
  var BOT_NAMES = ['Bot Tim', 'Bot Lisa', 'Bot Max', 'Bot Mia', 'Bot Ben',
    'Bot Emma', 'Bot Paul', 'Bot Lena', 'Bot Finn', 'Bot Sara', 'Bot Leon',
    'Bot Anna', 'Bot Jonas', 'Bot Marie', 'Bot Luca', 'Bot Sophie',
    'Bot Noah', 'Bot Laura', 'Bot Elias', 'Bot Nina'];
  var currentRoom = null, roomMeId = null, roomPoll = null, roomBusy = false;
  var chatMsgs = [], chatAfter = 0, pollFails = 0, publicRoomsLoaded = false;
  // Snapshot 68: Poll-Sequenz. Poll alle 3 s, Antwort darf bis
  // 12 s brauchen (roomApi-Timeout) – ohne Sequenz konnten sich
  // zwei Polls ueberholen und der aeltere Stand den neueren
  // ueberschreiben (Feld springt zurueck/flackert, Wuerfel/
  // Karten zeigen kurz den alten Stand). Nur die juengste
  // Anfrage darf anwenden; setRoom/clearRoom entwerten laufende.
  var pollSeq68 = 0;
  var lastRoomSig = ''; // Snapshot 58: Poll ohne Aenderung rendert nicht neu
  // Snapshot 70: Chat sendet unabhaengig vom Spielzug (eigenes
  // Busy), sonst sperrte ein haengendes Chat-Senden bis zum
  // 12-s-Timeout auch die Quiz-Antwort/den Zug.
  var chatBusy70 = false;
  // Snapshot 78: Chat-Entwurf gehoert zu genau einem Raum.
  // Im DOM steht er nur im eigenen Raum; beim Wechsel/Verlassen
  // wird das Feld geleert (sonst landet der Entwurf im naechsten
  // Raum und wird dort gesendet), beim Wieder-Oeffnen desselben
  // Raums kommt er zurueck.
  var chatDraft78 = { room: '', text: '' };
  // Snapshot 89: Spiele-Chat Text ODER Sprachnachricht.
  // mode = Auswahl des Spielers; preview gehoert zu genau
  // einem Raum (roomId) und wird nie in einen anderen
  // Raum gesendet; gen entwertet spaete Mikrofon-Antworten
  // nach Verlassen/Wechsel/Chat-Schliessen.
  var voice89 = { mode: 'text', recorder: null, stream: null,
    chunks: [], startedAt: 0, stoppedAt: 0, timerInt: null,
    preview: null, sending: false, starting: false,
    discardNext: false, stopping: false, gen: 0, roomId: null, loadErr: false,
    statusKind: '', pollBusy: false, pollRoom90: null,
    pollPending90: null, sendGen90: 0 };
  // Snapshot 70: Fokus-Schluessel eines Knopfs, der waehrend des
  // Zugs deaktiviert wurde (Fokus faellt auf body) - sobald er
  // wieder frei ist und der Fokus noch auf body liegt, zurueck.
  var pendingFocusKey70 = null;
  function roomMsg(t) { setText($('roomMsg'), t || ''); }
  function aiStrength() {
    var v = $('roomAiStrength').value;
    return ['leicht', 'normal'].indexOf(v) >= 0 ? v : 'normal'; // Standard normal, keine ueberstarke KI
  }
  // 527: Ein Bot heisst IMMER Bot <Name> (KI), egal was der Server
  // als display_name schickt – nie wie ein Mensch, nie 👤.
  function botName(p) {
    var raw = p ? (capText100(p.name, 80) ||
      capText100(p.display_name, 80))
      .replace(/ \((Computer|KI)\)$/, '').trim() : '';
    if (BOT_NAMES.indexOf(raw) >= 0) return raw;
    if (/^Bot [A-Za-zÄÖÜäöüß-]+$/.test(raw)) return raw; // klar Bot, Name vom Server
    var seatIdx = p && p.seat != null
      ? Number(String(p.seat).replace(/^(seat|ai)-/, '')) : NaN;
    var i = p && Number.isInteger(p.aiIndex) && p.aiIndex >= 0
      ? p.aiIndex
      : (Number.isInteger(seatIdx) && seatIdx >= 0 ? seatIdx : 0);
    return BOT_NAMES[i] || 'Bot ' + (i + 1);
  }
  function displayName(p) {
    if (!p) return '';
    if (p.is_system || p.kind === 'system') return '📣 Flivanto';
    if (p.kind === 'ai' || p.is_ai) return '🤖 ' + botName(p) + ' (KI)';
    return '👤 ' + (capText100(p.name, 80) ||
      capText100(p.display_name, 80) ||
      capText100(p.username, 80) || 'Spieler');
  }
  // 731: Profilbild nur als eigener Media-Pfad (wie Backend
  // safeStoredAvatarUrl) – keine fremden/javascript:/data:-URLs,
  // kein //, kein .. . Bots bekommen NIE ein Foto (klar Bot),
  // Menschen ohne Bild ihren Anfangsbuchstaben.
  function safeAvatarUrl(v) {
    if (typeof v !== 'string') return null;
    var u = v.trim();
    if (u.length < 12 || u.length > 300) return null;
    // Absolute URL nur, wenn sie auf diese App + /api/media/ zeigt.
    var m = /^https:\/\/[^/]+(\/api\/(?:media|profile\/avatar)\/.+)$/.exec(u);
    if (m) {
      try {
        if (new URL(u).origin !== location.origin) return null;
      } catch (e) { return null; }
      u = m[1];
    }
    /*153/KI6+KI44: thumb/flvretry/flvbust in jeder Reihenfolge
      und auch ohne v= sind dieselbe eigene Bild-URL (KI44:
      thumb ohne v=, v= auch nicht nur Hex) - alte enge
      Reihenfolge verwarf sie. Fremde Parameter bleiben draussen. */
    if (!/^\/api\/media\/[A-Za-z0-9][A-Za-z0-9._/-]*$/.test(u) && !/^\/api\/profile\/avatar\/[A-Za-z0-9._-]+(\?(v=[0-9A-Za-z._-]+|thumb=1|flvretry=[0-9]+|flvbust=[0-9]+)(&(v=[0-9A-Za-z._-]+|thumb=1|flvretry=[0-9]+|flvbust=[0-9]+))*)?$/.test(u)) return null;
    if (u.indexOf('//') >= 0 || u.split('/').indexOf('..') >= 0 ||
        u.charAt(u.length - 1) === '/') return null;
    return u;
  }
  function avatarHtml(p, small) {
    var cls = 'avatar' + (small ? ' sm' : '');
    if (!p) return '<span class="' + cls + '" aria-hidden="true">?</span>';
    if (p.is_system || p.kind === 'system')
      return '<span class="' + cls + ' system" aria-hidden="true">📣</span>';
    if (p.kind === 'ai' || p.is_ai)
      return '<span class="' + cls + ' bot" role="img" aria-label="Bot, kein Mensch">🤖</span>';
    var name = capText100(p.name, 80) ||
      capText100(p.display_name, 80) ||
      capText100(p.username, 80) || 'Spieler';
    // Snapshot 96: erstes Zeichen als Codepoint, nicht
    // charAt(0) - das zerriss Emoji/Surrogatpaare am
    // Namensanfang zu einem kaputten Ersatzzeichen.
    var first96 = Array.from(name.trim())[0] || '?';
    var initial = esc(first96.toUpperCase());
    var url = safeAvatarUrl(p.avatar_url || p.host_avatar_url);
    /*153/12333: Spiele-Avatare 26-36px = 96px-Thumbnail.*/
    if (url && url.indexOf('/api/profile/avatar/') === 0 &&
        !/[?&]thumb=/.test(url))
      url += (url.indexOf('?') >= 0 ? '&' : '?') + 'thumb=1';
    if (!url) return '<span class="' + cls + '" aria-hidden="true">' + initial + '</span>';
    return '<span class="' + cls + '"><img data-avatar="1" data-initial="' + initial +
      '" src="' + esc(url) + '" alt="" loading="lazy" decoding="async" width="64" height="64" referrerpolicy="no-referrer"></span>';
  }
  // Kaputtes/fehlendes Bild ehrlich durch Initiale ersetzen.
  /*153/11956: ein Kurzfehler (503/429, Cache-404) war sofort
    fuer die ganze Ansicht Initiale - einmal frisch mit
    flvretry=<Zeit> (Server: nie immutable) erneut, erst dann
    ehrlich Initiale. */
  document.addEventListener('error', function (e) {
    var img = e && e.target;
    if (img && img.dataset && img.dataset.avatar && img.parentNode) {
      var src153 = img.getAttribute('src') || '';
      if (!img.dataset.avatarRetry153 && src153.indexOf('/api/profile/avatar/') === 0) {
        img.dataset.avatarRetry153 = '1';
        var base153 = src153.replace(/([?&])(flvretry|flvbust)=[0-9]+&?/g, '$1')
          .replace(/[?&]$/, '');
        setTimeout(function () {
          if (img.isConnected) img.src = base153 +
            (base153.indexOf('?') >= 0 ? '&' : '?') +
            'flvretry=' + Date.now();
        }, 800);
        return;
      }
      img.parentNode.textContent = img.dataset.initial || '?';
    }
  }, true);
  // 523: Server-Codes sind genau 6 Zeichen A-Z/2-9. Einladungs-Link,
  // Leerzeichen und Bindestriche beim Einfuegen sind okay.
  function extractCode(raw) {
    var s = String(raw || '').trim();
    // 626: Exaktes Server-Alphabet (ohne 0/1/I/L/O, Verwechslungen).
    // 130: genau 6 Zeichen Server-Alphabet mit Grenze -
    // #raum=ABC1234 nahm vorher still die ersten 6 (falscher Raum).
    var m = /#raum=([ABCDEFGHJKMNPQRSTUVWXYZ23456789]{6})(?![A-Za-z0-9])/i.exec(s)
      || /[?&]raum=([ABCDEFGHJKMNPQRSTUVWXYZ23456789]{6})(?![A-Za-z0-9])/i.exec(s);
    var code = (m ? m[1] : s.replace(/[\s-]/g, '')).toUpperCase();
    return /^[ABCDEFGHJKMNPQRSTUVWXYZ23456789]{6}$/.test(code) ? code : '';
  }
  // Snapshot 98: Firewall-Backoff fuer alles Polling.
  // 429 (Raum/Chat/Voice/oeffentliche Liste) pausiert das
  // Polling exponentiell, Retry-After des Servers gewinnt,
  // Erfolg setzt zurueck. Nutzer-Aktionen (Zug/Senden) bleiben
  // moeglich, ihr 429 verlaengert die Pause nur.
  var poll98 = { streak: 0, until: 0, inFlight: false,
    chatInFlight: false, chatPendingRoom: null, voiceNext: 0 };
  function retryAfterMs98(r) {
    try {
      var h = r && r.headers && r.headers.get
        ? r.headers.get('retry-after') : null;
      if (h == null || h === '') return 0;
      var secs = Number(h);
      var ms = isFinite(secs) ? secs * 1000
        : Date.parse(h) - Date.now();
      return isFinite(ms) ? Math.max(0, Math.min(120000, ms)) : 0;
    } catch (e) { return 0; }
  }
  function note429_98(err) {
    poll98.streak++;
    var exp98 = Math.min(60000, 3000 * Math.pow(2, poll98.streak));
    var delay98 = Math.min(120000,
      Math.max(exp98, (err && err.retryAfterMs) || 0));
    poll98.until = Math.max(poll98.until, Date.now() + delay98);
    return delay98;
  }
  function pollWait98() {
    return Math.max(0, poll98.until - Date.now());
  }
  function notePollOk98() { poll98.streak = 0; poll98.until = 0; }
  // 113 Auto-Status quasi live, ohne manuell: reines
  // Intervall je Raum-Stand (testbar). Spiel laeuft =
  // 1,4 s (Zug/Bot/Countdown-Stand fast sofort da),
  // Warteraum 2,5 s (Beitritt/Start), beendet = kein Poll
  // (Endstand steht, Revanche ist eine Aktion). Versteckt
  // wird nicht schnell gepollt (Akku/Netz), Sichtbarwerden
  // pollt sofort (visibilitychange unten). 429-Backoff
  // (pollWait98) gewinnt immer ueber das Intervall.
  var AUTO113 = { playingMs: 1000, waitingMs: 2500, // 114 quasi live
    hiddenMs: 5000, chatMs: 2800, publicMs: 4000, // 129 Liste sofort auto-live
    liveMs: 20000 };
  function autoPollMs113(status, hidden) {
    if (status === 'finished' || !status) return 0;
    if (hidden) return AUTO113.hiddenMs;
    return status === 'playing'
      ? AUTO113.playingMs : AUTO113.waitingMs;
  }
  function scheduleRoomPoll98() {
    if (roomPoll) clearTimeout(roomPoll);
    roomPoll = null;
    if (!currentRoom || currentRoom.status === 'finished') return;
    var delay113 = autoPollMs113(currentRoom.status,
      typeof document !== 'undefined' && document.hidden);
    roomPoll = setTimeout(function () {
      roomPoll = null; pollRoom();
    }, Math.max(delay113, pollWait98()));
  }
  function stopRoomPoll98() {
    if (roomPoll) clearTimeout(roomPoll);
    roomPoll = null;
  }
  // Snapshot 98: Rangliste/Winner nur mit echten Sitzen und
  // endlichen Zahlen - kaputter Server-Stand darf weder
  // abstuerzen (ranking.map auf String) noch Fake-Sieger
  // ('Gewinner: Mitspieler') oder NaN-Punkte zeigen.
  function knownSeats98(room, st) {
    var seats98 = Object.create(null); // Snapshot 101: kein Proto-Sitz
    [room && room.players, st && st.players].forEach(function (list98) {
      if (Array.isArray(list98)) list98.forEach(function (p98) {
        var sk98 = p98 && seatKey124(p98.seat); // 124
        if (sk98 != null) seats98[sk98] = true;
      });
    });
    return seats98;
  }
  function safeRanking98(room, st) {
    var raw98 = (room && room.ranking) || (st && st.ranking);
    if (!Array.isArray(raw98)) return [];
    var seats98 = knownSeats98(room, st);
    // Snapshot 102: Ranglisten-Flut (5000 Duplikate =
    // ~686 KB HTML je Spiel, '1e+308 Punkte') - je Sitz
    // nur ein Eintrag, max. 8 (mehr Spieler gibt es
    // nicht), Rang/Punkte wie sonst geklemmt.
    var seen102 = Object.create(null), out102 = [];
    raw98.forEach(function (r98) {
      var rSeat102 = r98 && typeof r98 === 'object'
        ? seatKey124(r98.seat) : null; // 124 Junk-Sitz
      if (out102.length >= 8 || rSeat102 == null ||
          !seats98[rSeat102] || seen102[rSeat102]) return;
      seen102[rSeat102] = true;
      var rank98 = Math.floor(numOrNull123(r98.rank));
      var score98 = numOrNull123(r98.score);
      out102.push({ seat: rSeat102, // 121 Sitz 0/Typ
        name: capText100(r98.name, 80),
        username: capText100(r98.username, 80),
        is_ai: r98.is_ai, avatar_url: r98.avatar_url,
        rank: isFinite(rank98) && rank98 >= 1
          ? Math.min(99, rank98) : out102.length + 1,
        score: isFinite(score98)
          ? Math.max(-1000000000, Math.min(1000000000, score98)) : 0 });
    });
    return out102;
  }
  function safeWinner98(room, st) {
    var seats98 = knownSeats98(room, st);
    var cands98 = [room && room.winner, st && st.winner,
      st && st.winner_seat != null ? { seat: st.winner_seat } : null];
    for (var i98 = 0; i98 < cands98.length; i98++) {
      var w98 = cands98[i98];
      if (typeof w98 === 'string' || typeof w98 === 'number')
        w98 = { seat: w98 };
      if (w98 && typeof w98 === 'object' && seatKey124(w98.seat) != null && // 124
          seats98[seatKey124(w98.seat)]) return w98;
    }
    return null;
  }
  async function roomApi(path, method, body) {
    // 623: Zeitlimit, sonst haengt „busy“ bei totem Netz ewig.
    var ctl = typeof AbortController !== 'undefined' ? new AbortController() : null;
    var timer = ctl ? setTimeout(function () { ctl.abort(); }, 12000) : null;
    var r, d = {};
    try {
      r = await fetch('/api/game-rooms' + path, {
        method: method || 'GET', credentials: 'same-origin', cache: 'no-store',
        headers: { 'content-type': 'application/json', 'x-flivanto-csrf': '1' },
        body: body ? JSON.stringify(body) : undefined,
        signal: ctl ? ctl.signal : undefined
      });
      // Snapshot 97: Timer erst nach dem Koerper raeumen -
      // Header da + Koerper haengt liess Busy ewig stehen,
      // und ein Abort beim Lesen wurde als leeres {} Erfolg.
      try { d = await r.json(); } catch (e2) {
        if (e2 && e2.name === 'AbortError') throw e2;
      }
    } catch (e) {
      if (e && e.name === 'AbortError')
        throw new Error('Zeitüberschreitung – Verbindung prüfen und nochmal versuchen');
      throw e;
    } finally { if (timer) clearTimeout(timer); }
    if (!r.ok || d.ok === false) {
      var err = new Error(d.error || ('Server-Antwort ' + r.status));
      err.status = r.status; err.code = d.code || '';
      err.retryAfterMs = retryAfterMs98(r);
      if (r.status === 429) note429_98(err);
      throw err;
    }
    notePollOk98(); // Snapshot 98: Erfolg = Firewall wieder frei
    return d;
  }
  // 523: Ehrliche Fehler je Server-Code statt pauschal
  // „nicht freigeschaltet“ (falscher Code ist kein Server-Ausfall).
  function roomErrorText(e, what) {
    if (e && e.status === 401) return '⚠️ ' + what + ' geht nur angemeldet – bitte erst auf der Startseite anmelden, dann hierher zurück.';
    if (e && e.code === 'room_not_found') return '⚠️ Raum nicht gefunden – Code prüfen (6 Zeichen) oder der Raum ist schon beendet/gelöscht. Nichts wurde geändert.';
    if (e && e.status === 429) return '⚠️ Zu viele Versuche in kurzer Zeit – bitte ' +
      Math.max(1, Math.ceil(pollWait98() / 1000)) +
      ' s warten, dann geht es automatisch weiter (kein Dauer-Polling gegen die Firewall).';
    if (e && e.status === 404 && !e.code) return '⚠️ Server-Räume sind noch nicht freigeschaltet (' + what + ' geht erst, wenn der Server die Raum-Funktion hat). Nichts wurde erstellt.';
    return '⚠️ ' + what + ' ging gerade nicht: ' + (e && e.message ? e.message : 'Netzwerkfehler') + ' – bitte nochmal versuchen.';
  }
  function roomError(e, what) { roomMsg(roomErrorText(e, what)); }
  var publicRefreshQueued = false;
  // Snapshot 77: Oeffentliche Liste hat ihr eigenes Busy. Vorher
  // setzte sie roomBusy und sperrte damit Start/Bots/Verlassen/
  // Spielzug, solange die Liste lud (bis 12 s Timeout) - z. B.
  // direkt nach Raum-Erstellung, wenn die Liste nachgeladen wird.
  var publicBusy77 = false;
  // Snapshot 83: letzte oeffentliche Liste merken, damit
  // setRoomBusy ihre Beitritts-Knoepfe sperren/freigeben kann
  // (Morph, kein Flackern), ohne neu zu laden. Einladungs-Code
  // aus dem Hash waehrend Busy merken statt Formular/Meldung
  // zu ueberschreiben.
  var publicRoomsCache83 = null, pendingInvite83 = '';
  var publicRoomsTotal102 = 0; // Snapshot 102: echte Zahl trotz Cache-Deckel
  // Snapshot 84: Raum-Teilen eigenes Busy (Doppel-Tipp s. o.).
  var roomShareBusy84 = false;
  function showInvite84(code) {
    // Snapshot 85: Offenes Detail schliessen - Code/Meldung
    // stehen im Raum-Formular weit darunter und waren sonst
    // unsichtbar, die Einladung wirkte wie nichts passiert.
    // closeDetail loescht den Hash, Einladungs-Hash danach
    // wieder setzen (Link bleibt gueltig/teilbar).
    if (typeof currentDetail !== 'undefined' && currentDetail &&
        typeof closeDetail === 'function') {
      closeDetail(false);
      try {
        history.replaceState(history.state || null, '',
          location.href.split('#')[0] + '#raum=' + code);
      } catch (e85) {}
    }
    $('roomCode').value = code;
    roomMsg('Einladung zu Raum ' + code +
      ': Zuschauer-Häkchen prüfen, dann „Per Code beitreten“ tippen.');
    var panel85 = $('roomPanel');
    if (panel85 && panel85.scrollIntoView)
      panel85.scrollIntoView({ block: 'start' });
  }
  // Gemerkte Einladung nur zeigen, wenn kein Raum offen ist
  // und nicht gerade gesendet wird (Busy zeigt sie danach).
  function showPendingInvite84() {
    if (!pendingInvite83 || currentRoom || roomBusy) return;
    var invite84 = pendingInvite83; pendingInvite83 = '';
    showInvite84(invite84);
  }
  function setRoomBusy(b) {
    roomBusy = b;
    // 624: Knoepfe echt deaktivieren (nicht nur aria-busy), sonst
    // Doppel-Tipps. Nach dem Freigeben stellt renderRoom die
    // korrekten Zustaende (Start/Chat/Bots) wieder her.
    // Snapshot 70: chatSend nicht mehr hier - Chat laeuft
    // unabhaengig vom Spielzug (chatBusy70 in sendChat).
    ['roomCreate', 'roomJoin', 'roomStart', 'roomLeave', 'roomEnd',
     'roomRoleSwitch', 'roomReopen', 'roomShare', 'botPlus',
     'botMinus', 'roomRematch', 'hostAiStrength',
     // Snapshot 82: Formularfelder wie die Knoepfe sperren -
     // waehrend Erstellen/Beitreten liessen sich Spiel/Titel/
     // Plaetze/KI/Zuschauer/Code aendern und das Formular
     // zeigte danach etwas anderes als den erstellten Raum.
     'roomGame', 'roomVisibility', 'roomTitle', 'roomMax',
     'roomAi', 'roomAiStrength', 'roomSpectator', 'roomCode']
    .forEach(function (id) {
      var el = $(id); if (!el) return;
      el.setAttribute('aria-busy', b ? 'true' : 'false');
      if (b) el.disabled = true;
      else if (['roomReopen', 'roomLeave', 'roomRematch', 'hostAiStrength',
                'roomGame', 'roomVisibility', 'roomTitle', 'roomMax',
                'roomAi', 'roomAiStrength', 'roomSpectator',
                'roomCode'].indexOf(id) >= 0)
        el.disabled = false;
      // Erstellen/Beitreten nur mit vollstaendigem Katalog frei.
      else if ((id === 'roomCreate' || id === 'roomJoin') && catalogOk)
        el.disabled = false;
    });
    // Snapshot 83: Karten-/Detail-Raum-Knoepfe + Beitritts-
    // Knoepfe der oeffentlichen Liste gleich mit sperren -
    // sie blieben aktiv und ihr Tipp wurde still verworfen
    // bzw. stellte das gesperrte Formular um.
    if (document.querySelectorAll)
      document.querySelectorAll('[data-room]').forEach(function (btn83) {
        btn83.disabled = b;
      });
    var detailRoom83 = $('detailRoom');
    if (detailRoom83) detailRoom83.disabled = b;
    if (publicRoomsCache83) renderPublicRooms83();
    if (!b) {
      if (currentRoom) renderRoom();
      // Snapshot 84: gemerkte Einladung erst zeigen, wenn kein
      // Raum offen ist - im Raum bleibt sie gemerkt (Hash steht
      // noch in der Adresse) und kommt nach dem Verlassen,
      // statt Erfolg/Code zu ueberschreiben (Snapshot 83).
      showPendingInvite84();
    }
  }
  function meInRoom() {
    return currentRoom && (currentRoom.players || []).find(function (p) { return p.id === roomMeId; });
  }
  function normalizeRoom(r) {
    if (!r) return null;
    var aiIdx = 0, usedBotNames = Object.create(null);
    // Snapshot 102: Mitglieder-Flut (5000 Bots + 5000
    // Zuschauer) baute 49 KB Hinweis-Text und Riesen-
    // Objekte je Poll; Duplikate zaehlten doppelt.
    // Jetzt dedup (User/Sitz/Bot-Slot), Anzeige-Objekte
    // gedeckelt (24 Sitze/120 Zuschauer, Host+ich immer
    // dabei), Gesamtzahlen ehrlich in counts102.
    var counts102 = { seated: 0, spectators: 0, humans: 0, bots: 0 };
    var seenM102 = Object.create(null);
    var keptSeated102 = 0, keptSpec102 = 0, keptPrio102 = 0;
    var players = [];
    // 132: Ersteller doppelt (Zuschauer+Spieler) - die
    // Spieler-/Host-Zeile muss die Dedup gewinnen, sonst
    // steht der Host als Zuschauer da. Stabile Prioritaet.
    var members132 = (Array.isArray(r.members)
      ? r.members.slice() : []).map(function (m, i132) {
        return { m: m, i: i132 };
      }).sort(function (a132, b132) {
        var rank132 = function (x132) {
          var m132 = x132.m || {};
          // 142: Mensch vor Bot (Bot-Platz-Uebernahme:
          // Bot+ Mensch auf gleichem Sitz -> Mensch
          // gewinnt die Dedupe, nicht der Bot).
          return (m132.is_host ? 0 : 2) +
            (m132.role === 'spectator' ? 1 : 0) +
            (m132.is_ai ? 0.4 : 0);
        };
        return rank132(a132) - rank132(b132) ||
          a132.i - b132.i;
      }).map(function (x132) { return x132.m; });
    members132.forEach(function (m, idxM102) {
      if (!m || typeof m !== 'object' || Array.isArray(m)) return;
      var aiM102 = !!m.is_ai;
      // 142 Multi-Key-Dedupe: EIN Schluessel reichte
      // nicht - Ersteller doppelt als {user_id} und
      // {seat,is_host} (ohne user_id) bzw. zwei Zeilen
      // auf demselben Sitz / gleicher Username /
      // zweiter is_host ergaben 2x Ersteller/Mitglied
      // in Liste+Zaehler. Alle Identitaeten pruefen,
      // erst gueltig (oben), dann dedupe, alle merken.
      var keysM142 = [];
      if (aiM102) {
        var aiKey142 = cleanText99(m.ai_slot).slice(0, 64);
        if (aiKey142) keysM142.push('ai:' + aiKey142);
      } else {
        if (seatText123(m.user_id) != null)
          keysM142.push('u:' + seatText123(m.user_id));
        var un142 = cleanText99(m.username).trim().toLowerCase();
        if (un142) keysM142.push('un:' + un142);
        if (m.is_host || (seatText123(r.host_id) != null &&
            seatText123(m.user_id) === seatText123(r.host_id)))
          keysM142.push('host142');
      }
      if (seatKey124(m.seat))
        keysM142.push('s:' + seatKey124(m.seat));
      if (!keysM142.length) keysM142.push('i:' + idxM102);
      if (keysM142.some(function (k142) {
        return seenM102[k142]; })) return;
      keysM142.forEach(function (k142) {
        seenM102[k142] = true; });
      var specM102 = m.role === 'spectator';
      if (specM102) counts102.spectators++;
      else {
        counts102.seated++;
        if (aiM102) counts102.bots++; else counts102.humans++;
      }
      var prioM102 = !!m.is_host ||
        // 129: Zahl/String-Mismatch (7 vs "7") liess mich/
        // Host aus der gedeckelten Liste fallen.
        (seatText123(r.my_user_id) != null &&
          seatText123(m.user_id) === seatText123(r.my_user_id)) ||
        (seatText123(r.host_id) != null &&
          seatText123(m.user_id) === seatText123(r.host_id));
      if (prioM102 && keptPrio102 < 8) keptPrio102++;
      else if (specM102 ? keptSpec102 >= 120 : keptSeated102 >= 24)
        return;
      if (specM102) keptSpec102++; else keptSeated102++;
      players.push((function (m) {
      var ai = !!m.is_ai;
      var rawBot = ai ? cleanText99(m.display_name)
        .replace(/ \((Computer|KI)\)$/, '').trim() : '';
      var name;
      if (ai) {
        // Echter Bot-Name vom Server bleibt; fehlt er, ersten
        // freien nehmen statt doppelt z. B. zweimal Bot Lisa.
        name = (BOT_NAMES.indexOf(rawBot) >= 0 ||
                /^Bot [A-Za-zÄÖÜäöüß-]+$/.test(rawBot)) && !usedBotNames[rawBot]
          ? rawBot
          : (BOT_NAMES.find(function (n) { return !usedBotNames[n]; }) ||
             'Bot ' + (aiIdx + 1));
        usedBotNames[name] = true;
      } else name = capText100(m.display_name, 80) ||
        capText100(m.username, 80) || 'Spieler';
      return { id: ai ? 'ai-' + aiIdx : seatText123(m.user_id), // 123
        user_id: ai ? null : seatText123(m.user_id),
        username: ai ? null : (capText100(m.username, 80) || null),
        // Bot nie mit Foto, auch wenn der Server eins schickt.
        avatar_url: ai ? null : safeAvatarUrl(m.avatar_url),
        name: name,
        kind: ai ? 'ai' : 'human', is_ai: ai,
        aiIndex: ai ? aiIdx++ : null,
        spectator: m.role === 'spectator',
        // 132: Host auch ohne is_host-Flag erkennen.
        isHost: !!m.is_host || (!ai &&
          seatText123(r.host_id) != null &&
          seatText123(m.user_id) === seatText123(r.host_id)),
        seat: seatKey124(m.seat), // 124 Schluessel-Form
        // 124: echte Sitz-ID nur fuer Takeover an den
        // Server (Schluessel kennt der Server nicht).
        seatRaw124: typeof m.seat === 'string' ||
            typeof m.seat === 'number'
          ? String(m.seat).slice(0, 512) : null,
        aiSlot: cleanText99(m.ai_slot).slice(0, 64) || null,
        // Snapshot 96: kaputte Server-Zahl = keine Zahl,
        // nie 'NaN Punkte' in der Spielerliste.
        score: numOrNull123(m.score) == null ? null // 123
          : Math.max(-1000000000,
              Math.min(1000000000, numOrNull123(m.score))) };
      })(m));
      });
    return { id: seatText123(r.id), code: cleanText99(r.join_code).slice(0, 32), // 123
      gameType: canonicalGameType(r.game_type),
      title: capText100(r.title, 120),
      visibility: cleanText99(r.visibility) || 'code',
      status: r.status === 'ended' ? 'finished'
        : (cleanText99(r.status) || 'waiting'),
      players: players, counts102: counts102,
      // 132: host_id fehlt -> Host-Mitglied ist die Quelle.
      hostId: seatText123(r.host_id) != null
        ? seatText123(r.host_id)
        : (function () {
            var h132 = players.find(function (p132) {
              return p132.isHost && p132.user_id != null; });
            return h132 ? h132.user_id : null;
          })(), // 123
      // Snapshot 96: Zahlen ehrlich ganzzahlig klemmen -
      // 'x' als max_players ergab 'NaN frei' und Bot-Knoepfe
      // ohne Sperre (Vergleich mit NaN ist immer falsch).
      aiFill: numOrNull123(r.ai_fillers) > 0, // 123
      aiFillers: numOrNull123(r.ai_fillers) != null
        ? Math.max(0, Math.floor(numOrNull123(r.ai_fillers))) : 0,
      // Snapshot 97: nur leicht/normal - ein 'stark' vom
      // Server wurde angezeigt und bei Bot-/Revanche-Aktion
      // wieder zurueckgesendet (Bot nie ueber normal).
      aiStrength: r.ai_strength === 'leicht' ? 'leicht' : 'normal',
      maxPlayers: numOrNull123(r.max_players) != null && // 123
          numOrNull123(r.max_players) >= 2
        ? Math.min(8, Math.floor(numOrNull123(r.max_players))) : 4,
      myRole: cleanText99(r.my_role) || null,
      state: r.state || null,
      // Snapshot 98: nur echte Listen, sonst null
      // (String-Rangliste stuerzte im Endstand ab).
      // Snapshot 102: Roh-Rangliste deckeln (Poll-Signatur
      // stringifiziert den Raum sonst mit MB-Listen).
      ranking: Array.isArray(r.ranking) ? r.ranking.slice(0, 64)
        : (r.state && Array.isArray(r.state.ranking)
            ? r.state.ranking.slice(0, 64) : null),
      // 121: Sitz 0 ist ein echter Sitz (my_seat/winner 0
      // ging per || verloren); mySeat wie alle Sitze als
      // String normalisieren (Zahl 0 vs "0" brach strikte
      // Vergleiche in Kniffel/Rangliste/Labels).
      // 123: Winner nur Sitz-Text oder {seat}-Objekt
      winner: (function (w123) {
        if (w123 && typeof w123 === 'object' && !Array.isArray(w123))
          return Object.assign({}, w123, { seat: seatKey124(w123.seat) }); // 124
        return seatKey124(w123); // 124
      })(r.winner != null ? r.winner
        : (r.state && r.state.winner != null
          ? r.state.winner : null)),
      round: r.round == null ? (r.state && r.state.round) : r.round,
      mySeat: seatKey124(r.my_seat) }; // 124 Sitz 0 bleibt "0"
  }
  function rememberRoom() {
    // 129: kein alter Raum wird gemerkt/wiedergeoeffnet.
    try { sessionStorage.removeItem('flivanto-game-room'); }
    catch (e) {}
    updateReopenBtn();
  }
  function updateReopenBtn() {
    var b129 = $('roomReopen');
    if (b129) b129.hidden = true; // 129 kein Reopen alter Raeume
  }
  // Snapshot 71: Raum-Einstieg = Ebenen Spiel + Chat (Chat
  // startet offen, erstes Zurueck schliesst ihn, zweites geht
  // zur Raumliste). Gleicher Raum (Zug/Poll-Aktion) legt keine
  // neue Ebene an und oeffnet einen geschlossenen Chat nicht
  // wieder. Regeln-Detail/Hinweise werden beim Einstieg
  // geschlossen (veralteter Eintrag wird uebersprungen), damit
  // Spiel -> Raumliste direkt die Liste zeigt.
  function backRoomEntered71() {
    if (!currentRoom) { backRemove71(['wish', 'chat', 'room']); return; }
    var roomLevel = 'room:' + currentRoom.id;
    var hasRoom = backStack71.some(function (it) {
      return it.level === roomLevel;
    });
    if (hasRoom) { setChatOpen71(chatOpen71); return; }
    var switching = backStack71.some(function (it) {
      return backKind71(it.level) === 'room';
    });
    if (inShell71()) {
      // Detail/Hinweise erst als Shell-Schritt schliessen
      // (Bestaetigung abwarten), Raum/Chat melden sich danach
      // aus der Warteschlange - sonst steht ein veralteter
      // Detail-Schritt unter dem Spiel und frisst einen Druck.
      var hints71 = $('allHints');
      if (hints71 && hints71.open) {
        backRemove71(['hints']);
        hints71.open = false;
      }
      closeDetail(false);
      backRemove71(['wish'], true);
    } else {
      backStaleOnly71 = true;
      try {
        closeDetail(false);
        var hints = $('allHints');
        if (hints && hints.open) hints.open = false;
        backRemove71(['detail', 'hints', 'wish'], true);
      } finally { backStaleOnly71 = false; }
    }
    var hadChat = backStack71.some(function (it) {
      return backKind71(it.level) === 'chat';
    });
    if (switching) {
      // Direkt Raum -> Raum: Raum-Ebene an Ort und Stelle
      // ersetzen, Chat-Ebene darueber bleibt eine Ebene.
      var roomItem = backStack71.find(function (it) {
        return backKind71(it.level) === 'room';
      });
      if (roomItem) roomItem.level = roomLevel;
      setChatOpen71(true);
      if (!hadChat) backPush71('chat');
      return;
    }
    backPush71(roomLevel);
    setChatOpen71(true);
    backPush71('chat');
  }
  // Snapshot 79: Timer/Sperren/Zieh-Reste gehoeren zu genau
  // einem Raum. Verlassen raeumte sie schon (Snapshot 69/70),
  // der direkte Wechsel Raum -> Raum aber nicht: Quiz-Timer
  // tickte im fremden Spiel weiter, die Mensch-Zug-Sperre
  // (Animation Raum A) sperrte Wuerfeln in Raum B, Fokus-/
  // Konfetti-/Zieh-Reste wanderten mit.
  // Snapshot 92: Zieh-Anker aller Spiele raeumen (Brett-
  // Szene, Domino/Memory-Tisch, Mau-Karte, Mensch-Figur,
  // Wuerfel). Raumwechsel (79) und App-Hintergrund nutzen
  // das: ohne pointercancel (App-Wechsel mitten im Ziehen)
  // blieb der Anker stehen und das Loslassen nach der
  // Rueckkehr legte einen Geist-Zug/-Wurf. Figur-Position
  // (left/top) bleibt - nur Zieh-Transform/Klasse weg.
  function clearDragState92() {
    if (!document.querySelectorAll) return;
    document.querySelectorAll(
      '.board3d-scene,[data-view-kind="domino"],' +
      '[data-view-kind="memory"]').forEach(function (scene) {
      if (scene._view58) {
        scene._view58.drag = null; scene._view58.pinch = null;
        scene._view58.pointers = {}; scene._view58.dragged = false;
      }
      if (scene._pan74) {
        scene._pan74.drag = null; scene._pan74.dragged = false;
      }
    });
    document.querySelectorAll('[data-mau-card]').forEach(function (b) {
      b._mauDrag74 = null; b._mauDragged74 = false;
      if (b.classList) b.classList.remove('dragging');
      if (b.style) { b.style.transform = ''; b.style.zIndex = ''; }
    });
    document.querySelectorAll('.ludo-token').forEach(function (tok) {
      tok._tokDrag80 = null; tok._dragged58 = false;
      if (tok.classList) tok.classList.remove('dragging');
      if (tok.style) tok.style.transform = '';
    });
    document.querySelectorAll('[data-dice-roll]').forEach(function (d) {
      d._diceDrag80 = null; d._dragRolled66 = false;
    });
  }
  function stopRoomTimers79() {
    // Snapshot 85: Figuren-Animationen des alten Raums stoppen.
    if (typeof ludoAnimTimers85 !== 'undefined' && ludoAnimTimers85) {
      ludoAnimTimers85.forEach(function (t85) {
        clearInterval(t85); clearTimeout(t85);
      });
      ludoAnimTimers85 = [];
    }
    if (typeof ludoRollLockTimer !== 'undefined' && ludoRollLockTimer) {
      clearTimeout(ludoRollLockTimer); ludoRollLockTimer = null;
    }
    if (typeof ludoRollLockUntil !== 'undefined') ludoRollLockUntil = 0;
    // Snapshot 106: Countdown + Scherben/Blitz des alten
    // Raums stoppen, Auto-Text nicht mitnehmen.
    if (typeof ludoClock106 !== 'undefined' && ludoClock106) {
      if (typeof ludoClockStop106 === 'function') ludoClockStop106();
      ludoClock106.autoText = ''; ludoClock106.autoSig = '';
      ludoClock106.firedKey = ''; ludoClock106.polledKey = '';
    }
    // 155/KI17: kein Geist-Buzz aus Abbruch-Endposen,
    // kein Lokal-Blitz-Merker in den neuen Raum.
    ludoBuzzSuppress155 = Date.now() + 1000;
    if (typeof ludoLocalBlitz155 !== 'undefined')
      ludoLocalBlitz155 = null;
    if (typeof ludoFxCleanup106 === 'function') ludoFxCleanup106();
    // Snapshot 107: Animations-Queue + WebGL des alten Raums
    // stoppen, kein Geist-Zug/Blitz im neuen Raum.
    if (typeof animQ107 !== 'undefined' && animQ107) animQ107.clear();
    if (typeof mensch3d120 !== 'undefined' && mensch3d120)
      mensch3d120.reset();
    if (typeof ludoWinnerSeat107 !== 'undefined')
      ludoWinnerSeat107 = null;
    if (typeof quizTimer !== 'undefined' && quizTimer) {
      if (quizTimer.interval) clearInterval(quizTimer.interval);
      quizTimer.interval = null; quizTimer.endsAt = 0;
      quizTimer.key = ''; quizTimer.polled76 = false;
    }
    if (typeof kniffelPrev !== 'undefined' && kniffelPrev &&
        kniffelPrev.rollLockTimer) {
      clearTimeout(kniffelPrev.rollLockTimer);
      kniffelPrev.rollLockTimer = null; kniffelPrev.rollLockUntil = 0;
    }
    if (typeof memoryPrev !== 'undefined' && memoryPrev) {
      if (memoryPrev.revealTimer) clearTimeout(memoryPrev.revealTimer);
      if (memoryPrev.stripTimer) clearTimeout(memoryPrev.stripTimer);
      memoryPrev.revealTimer = null; memoryPrev.stripTimer = null;
      memoryPrev.revealUntil = 0;
    }
    pendingFocusKey70 = null;
    if (document.querySelectorAll) {
      document.querySelectorAll('.confetti').forEach(function (c) {
        if (c.remove) c.remove();
      });
      // Snapshot 86: Bildschirm-Riss (body-Overlay) gehoert zum
      // alten Raum, sein Timer ist oben schon geraeumt.
      document.querySelectorAll('.screen-crack86').forEach(function (c) {
        if (c.remove) c.remove();
      });
      document.querySelectorAll('.ludo-board.crack-shake85').forEach(function (b) {
        if (b.classList) b.classList.remove('crack-shake85');
      });
      // Zieh-Zustand am Morph-Knoten nicht in den neuen Raum
      // mitnehmen (zweiter Finger tippt Beitreten, erster
      // laesst im neuen Raum los = Geist-Zug/versetzte Karte).
      clearDragState92();
      // 137: Fallback-Wuerfelroll des alten Raums abbrechen
      // (Timer/WAAPI/Funken/Knock), kein Geist-Umwerfen im
      // neuen Raum (Morph-Knoten). Modul-Cancel macht reset().
      if (typeof cancelCenterDieRoll137 === 'function')
        cancelCenterDieRoll137(document);
      document.querySelectorAll('.magic-die-shadow')
        .forEach(function (sh153) {
          if (sh153.remove) sh153.remove();
          else if (sh153.parentNode)
            sh153.parentNode.removeChild(sh153);
        });
      document.querySelectorAll('.magic-spark149,.magic-spark148,.magic-spark147,.magic-spark146,.magic-spark145,.magic-spark144,.magic-spark143,' +
        '.magic-spark142,.magic-spark141,' +
        '.magic-spark140,.magic-spark139,' +
        '.magic-spark138,.magic-spark137,.magic-spark135').forEach(function (sp137) {
        if (sp137.remove) sp137.remove();
        else if (sp137.parentNode)
          sp137.parentNode.removeChild(sp137);
      });
      document.querySelectorAll('.ludo-token').forEach(function (tok) {
        // Snapshot 85: Animations-Klassen des alten Raums weg.
        if (tok.classList) {
          tok.classList.remove('hopping');
          tok.classList.remove('entering');
          tok.classList.remove('captured');
          tok.classList.remove('grabbing85'); // Snapshot 86
          tok.classList.remove('kicking106');
          tok.classList.remove('blitz-hit106');
          // 137: Knock-Klassen/Delay nie in neuen Raum.
          tok.classList.remove('dice-knocked149','dice-knocked148','dice-knocked147','dice-knocked146','dice-knocked145','dice-knocked144','dice-knocked143','dice-knocked142','dice-knocked141'); // 141
          tok.classList.remove('dice-knocked140');
          tok.classList.remove('dice-knocked139');
          tok.classList.remove('dice-knocked134');
          tok.classList.remove('dice-knocked130');
          tok.classList.remove('dice-knocked129');
          tok._knock130Gen = (tok._knock130Gen || 0) + 1;
          tok._knock133Gen = (tok._knock133Gen || 0) + 1;
          if (tok.style && tok.style.removeProperty) {
            tok.style.removeProperty('--knock149-delay'); tok.style.removeProperty('--knock148-delay'); tok.style.removeProperty('--knock147-delay'); tok.style.removeProperty('--knock146-delay'); tok.style.removeProperty('--knock145-delay'); tok.style.removeProperty('--knock144-delay'); tok.style.removeProperty('--knock143-delay'); tok.style.removeProperty('--knock142-delay'); tok.style.removeProperty('--knock141-delay');
            tok.style.removeProperty('--knock140-delay');
            tok.style.removeProperty('--knock139-delay');
            tok.style.removeProperty('--knock130-delay');
          }
        }
        var pawn85 = tok.querySelector && tok.querySelector('.pawn3d');
        if (pawn85 && pawn85.classList) {
          pawn85.classList.remove('hop');
          pawn85.classList.remove('tumble');
          pawn85.classList.remove('cheer');
        }
        if (tok.style) {
          tok.style.left = ''; tok.style.top = ''; tok.style.opacity = '';
        }
      });
    }
    // Snapshot 80: alte Zug-/Wurf-Closure gehoert zum alten Raum,
    // sie darf keinen Zug in den neuen Raum senden. Der neue
    // Raum verdrahtet beim Rendern frisch (Mensch) bzw. gar nicht.
    if (typeof currentLudoRoll !== 'undefined') currentLudoRoll = null;
    if (typeof currentMoveToken !== 'undefined') currentMoveToken = null;
    // Snapshot 89: Aufnahme/Vorschau des alten Raums weg
    // (Mikrofon aus, Blob-URL widerrufen, Modus zurueck Text).
    if (typeof voice89 !== 'undefined' && voice89) cleanupVoice89();
    // Snapshot 91: laufende Chat-Sprachnachricht des alten
    // Raums pausieren (Poll desselben Raums ruft das nicht).
    pauseVoiceAudios91();
  }
  function setRoom(d, keepChat) {
    pollSeq68++; // frischer Stand: laufender Poll ist veraltet
    var prevId = currentRoom && currentRoom.id;
    currentRoom = normalizeRoom(d.room);
    // Snapshot 79: direkter Raumwechsel raeumt wie Verlassen
    // (Timer/Sperren/Fokus/Konfetti/Ziehen des alten Raums).
    if (currentRoom && String(currentRoom.id) !== String(prevId || ''))
      stopRoomTimers79();
    // Snapshot 78: Entwurf des alten Raums sichern, Feld fuer
    // den neuen Raum leer bzw. mit dessen eigenem Entwurf.
    if (currentRoom && String(currentRoom.id) !== String(prevId || '')) {
      var draftIn78 = $('chatInput');
      if (prevId && draftIn78)
        chatDraft78 = { room: String(prevId), text: draftIn78.value || '' };
      if (draftIn78) draftIn78.value =
        chatDraft78.room === String(currentRoom.id) ? chatDraft78.text : '';
    }
    lastRoomSig = currentRoom ? JSON.stringify(currentRoom) : '';
    // 129: immer setzen (fehlend = null, kein stale User)
    roomMeId = currentRoom ? seatText123(d.room.my_user_id) : null;
    // 129: wieder Mitglied (neu erstellt/beigetreten) =
    // naechstes Verlassen sendet wieder Leave.
    // 138: Host zaehlt wie Mitglied (s. retryPending) -
    // sonst blockierte die alte Exit-Marke den naechsten
    // Tab-Leave und die Pending-Marke blieb stehen.
    var ownRoom138 = !!(currentRoom && (meInRoom() ||
      (roomMeId != null && currentRoom.hostId === roomMeId)));
    if (currentRoom && exitLeave129Room ===
        String(currentRoom.id) && ownRoom138)
      exitLeave129Room = null;
    if (currentRoom && ownRoom138 &&
        typeof pendingLeaveDone132 === 'function')
      pendingLeaveDone132(currentRoom.id); // 132 nur eigene
    if (!keepChat || !currentRoom || currentRoom.id !== prevId) { chatMsgs = []; chatAfter = 0; }
    pollFails = 0;
    // Snapshot 84: Einladung genau zu diesem Raum ist erledigt.
    if (pendingInvite83 && currentRoom &&
        pendingInvite83 === currentRoom.code) pendingInvite83 = '';
    renderRoom(); rememberRoom();
    backRoomEntered71(); // Snapshot 71: Spiel+Chat-Ebenen
    scheduleRoomPoll98(); // Snapshot 98: Timeout-Kette + Backoff
    if (currentRoom) pollChat(true); // 113 neuer Raum
    // Snapshot 78: mine-Markierung der oeffentlichen Liste
    // (Mitspielen/Du bist drin) bei Raumwechsel frisch laden.
    if (publicRoomsLoaded && currentRoom &&
        String(currentRoom.id) !== String(prevId || ''))
      loadPublicRooms();
  }
  function clearRoom() {
    // Snapshot 71: Echtes Verlassen raeumt Spiel/Chat/Overlay-
    // Ebenen weg (kein leerer Zurueck-Druck danach). Beim
    // Handy-Zurueck selbst ist backApplying71 gesetzt.
    backRemove71(['wish', 'chat', 'room']);
    pollSeq68++;
    stopRoomTimers79(); // Snapshot 69/70/79: Timer/Sperren stoppen
    var hadRoom78 = currentRoom && currentRoom.id;
    if (hadRoom78) {
      var draftIn78b = $('chatInput');
      chatDraft78 = { room: String(hadRoom78),
        text: draftIn78b ? draftIn78b.value || '' : '' };
    }
    currentRoom = null; roomMeId = null; chatMsgs = []; chatAfter = 0; pollFails = 0;
    var rr153 = $('roomRules'); // 153 Regeln alter Raum zu
    if (rr153) rr153.hidden = true;
    var rb153 = $('roomRulesBtn');
    if (rb153) rb153.setAttribute('aria-expanded', 'false');
    lastRoomSig = '';
    stopRoomPoll98(); // Snapshot 98
    renderRoom(); rememberRoom();
    showPendingInvite84(); // Snapshot 84: Einladung nach Verlassen
    // Snapshot 78: Liste darf den verlassenen Raum nicht weiter
    // als "Du bist drin" (deaktiviert) zeigen.
    if (hadRoom78 && publicRoomsLoaded) loadPublicRooms();
  }
  function chatTime89(m) {
    var v = m && m.created_at;
    // Snapshot 102: kaputte Zeiten (1e20, Monat 13, Tag 40)
    // zeigten 'Invalid Date' bzw. sortierten ins Jahr
    // 10000 - nur echte Zeiten 1970-2100 zaehlen.
    var okT102 = function (t102) {
      return isFinite(t102) && t102 > 0 && t102 < 4102444800000
        ? t102 : 0;
    };
    if (typeof v === 'number' && isFinite(v))
      return okT102(v < 1e12 ? v * 1000 : v);
    // Snapshot 96: Server-Textnachrichten kommen aus SQLite
    // datetime('now') = 'JJJJ-MM-TT HH:MM:SS' in UTC OHNE
    // Zone. Date.parse liest das als Ortszeit: Anzeige war
    // 1-2 h zu frueh und die Sortierung gegen ISO-Zeiten
    // (eigene/Voice-Nachrichten mit Z) um Stunden schief.
    if (typeof v === 'string') {
      var sql96 = /^(\d{4})-(\d{2})-(\d{2})[ ](\d{2}):(\d{2})(?::(\d{2})(?:\.(\d{1,3}))?)?$/
        .exec(v.trim());
      if (sql96) {
        var tSql102 = Date.UTC(+sql96[1], +sql96[2] - 1,
          +sql96[3], +sql96[4], +sql96[5], +(sql96[6] || 0),
          +(sql96[7] ? (sql96[7] + '00').slice(0, 3) : 0));
        var dSql102 = new Date(tSql102);
        // Ueberlauf (13. Monat/40. Tag/25 Uhr) ehrlich verwerfen
        if (dSql102.getUTCFullYear() !== +sql96[1] ||
            dSql102.getUTCMonth() !== +sql96[2] - 1 ||
            dSql102.getUTCDate() !== +sql96[3] ||
            dSql102.getUTCHours() !== +sql96[4] ||
            dSql102.getUTCMinutes() !== +sql96[5]) return 0;
        return okT102(tSql102);
      }
    }
    var t = typeof v === 'string' && v ? Date.parse(v) : NaN;
    return okT102(t);
  }
  function renderChat() {
    // 625 + Snapshot 89: Text und Sprachnachrichten in einem
    // Verlauf nach Zeit (ihre ID-Reihen sind getrennt, ID-
    // Sortierung wuerde Voice falsch einsortieren), Verlauf
    // auf die letzten 300 deckeln (Cursor bleibt vorn).
    chatMsgs.sort(function (a, b) {
      // Snapshot 102: Nachricht ohne gueltige Zeit ans Ende
      // statt an den Anfang - sonst fiel die neueste beim
      // 300er-Deckel raus (Zeit wird nicht angezeigt).
      var ta102 = chatTime89(a) || Infinity;
      var tb102 = chatTime89(b) || Infinity;
      var dt = ta102 === tb102 ? 0 : ta102 - tb102;
      if (dt) return dt;
      var ka = a.kind === 'voice' ? 1 : 0, kb = b.kind === 'voice' ? 1 : 0;
      if (ka !== kb) return ka - kb;
      var ia = Number(a.id), ib = Number(b.id);
      if (isFinite(ia) && isFinite(ib)) return ia - ib;
      return String(a.id) < String(b.id) ? -1 : 1;
    });
    if (chatMsgs.length > 300) chatMsgs = chatMsgs.slice(-300);
    var log = $('chatLog');
    var nearBottom = log.scrollHeight - log.scrollTop - log.clientHeight < 60;
    var chatChanged = setHtml(log, chatMsgs.map(function (m) {
      // Snapshot 96: gleiche Zeit-Logik wie Sortierung
      // (UTC ohne Zone nicht als Ortszeit anzeigen).
      var tMs96 = chatTime89(m);
      var time = tMs96 ? ' <span class="chattime">' +
        new Date(tMs96).toLocaleTimeString('de-DE',
          { hour: '2-digit', minute: '2-digit' }) + '</span>' : '';
      // Profilbild: aus der Nachricht oder vom Raum-Mitglied.
      var who = m;
      var member = null; /* 153/KI38: auch fuer Melden/Blockieren */
      if (!m.is_system && currentRoom) {
        member = (currentRoom.players || []).find(function (p) {
          return p.kind !== 'ai' && ((m.user_id != null && p.id === m.user_id) ||
            (m.username && p.username === m.username));
        });
        if (member && !safeAvatarUrl(m.avatar_url))
          who = { name: m.name, avatar_url: member.avatar_url };
      }
      var body89;
      if (m.kind === 'voice') {
        // Audio-URL nur exakt der Vertrags-Pfad dieser ID,
        // nie eine beliebige Server-URL im Verlauf.
        var src89 = '/api/games/voice/' + encodeURIComponent(m.id) + '/audio';
        body89 = '🎙️ Sprachnachricht <span class="voicedur89">' +
          esc(voiceDurationLabel89(m.duration_ms)) + '</span>' +
          '<audio controls preload="none" data-voice-id="' + esc(m.id) +
          '" src="' + esc(src89) + '" aria-label="Sprachnachricht von ' +
          esc(displayName(m)) + ' anhören"></audio>';
      } else body89 = esc(m.text);
      /* 153/KI38 12273-12274: Autor auch direkt an der Nachricht
         melden/blockieren (Zuschauer >100 / schon gegangen war
         sonst unerreichbar). Nur echte Fremde mit ID+Username. */
      var safety153 = '';
      var uid153 = Number(m.user_id);
      var un153 = m.username || (member && member.username) || '';
      if (!m.is_system && !m.is_ai && un153 &&
          Number.isSafeInteger(uid153) && uid153 > 0 &&
          !(roomMeId != null && seatText123(m.user_id) === roomMeId)) {
        var nm153 = esc(displayName(m));
        safety153 = ' <button type="button" class="detailbtn safety146" data-safety146="report" data-uid146="' + uid153 + '" data-un146="' + esc(un153) + '" data-name146="' + nm153 + '" aria-label="' + nm153 + ' melden">🚩</button>' +
          ' <button type="button" class="detailbtn safety146" data-safety146="block" data-uid146="' + uid153 + '" data-un146="' + esc(un153) + '" data-name146="' + nm153 + '" aria-label="' + nm153 + ' blockieren">⛔</button>';
      }
      return '<p data-chat-key="' + esc(m.key || ((m.kind === 'voice' ? 'v:' : 't:') + m.id)) +
        '" class="chatmsg' + (m.is_system ? ' system' : '') +
        (m.kind === 'voice' ? ' voice89' : '') +
        (roomMeId != null && seatText123(m.user_id) === roomMeId ? ' mine' : '') + '">' +
        avatarHtml(who, true) + '<span><strong>' + esc(displayName(m)) +
        (m.role === 'spectator' ? ' 👁️' : '') + ':</strong> ' + body89 + time + safety153 + '</span></p>';
    }).join('') || '<p class="chatmsg system">Noch keine Nachrichten. Schreib die erste oder nimm eine Sprachnachricht auf!</p>');
    /* 153/KI38: Chat-Safety-Knoepfe verdrahten (onclick idempotent). */
    if (log.querySelectorAll) log.querySelectorAll('[data-safety146]')
      .forEach(function (b153) {
        b153.onclick = function () {
          return safetyAction146(b153.dataset.safety146,
            Number(b153.dataset.uid146), b153.dataset.un146,
            b153.dataset.name146, b153);
        };
      });
    if (chatChanged && nearBottom) log.scrollTop = log.scrollHeight;
  }
  function renderRoom() {
    // 624: Poll baut Listen neu – Fokus (Tastatur) auf gleichem
    // Knopf wiederherstellen statt ihn alle 3 s zu verlieren.
    var ae = document.activeElement;
    var focusKey = ae && ae.dataset ? ae.dataset.focusKey : null;
    // Snapshot 70: Wer den Fokus bewusst woandershin bewegt
    // hat (nicht body), bekommt ihn nicht zurueckgeholt.
    if (focusKey) pendingFocusKey70 = focusKey;
    else if (ae && ae !== document.body) pendingFocusKey70 = null;
    var room = currentRoom, box = $('waitingRoom');
    if (!room) {
      pendingFocusKey70 = null; box.hidden = true;
      document.body.classList.remove('playing-room');
      // Snapshot 77: Spielstand/Chat aus dem DOM raeumen statt
      // nur zu verstecken - eigene Mau-/Domino-Hand, Memory-
      // Motive und Chat-Verlauf standen sonst weiter im
      // (versteckten) DOM, Geheimnisse inklusive.
      setHtml($('gameActions'), ''); setHtml($('chatLog'), '');
      setHtml($('playerList'), ''); setHtml($('spectatorList'), '');
      box.classList.remove('safety-open153'); /* 153/KI38 */
      var st153 = $('safetyToggle153');
      if (st153) st153.setAttribute('aria-expanded', 'false');
      // Snapshot 78: auch Raum-Code (Geheimnis), Titel, Hinweis
      // und Chat-Entwurf/Zaehler aus dem versteckten DOM raeumen.
      setText($('waitingCode'), ''); setText($('waitingTitle'), '');
      setText($('waitingHint'), ''); setText($('roomStale'), '');
      setText($('chatCount'), '');
      // Snapshot 89: Voice-Status/Vorschau nicht versteckt lassen.
      if (typeof voice89 !== 'undefined' && voice89) cleanupVoice89();
      setText($('voiceStatus89'), '');
      var draftClear78 = $('chatInput');
      if (draftClear78) draftClear78.value = '';
      if (document.querySelectorAll)
        document.querySelectorAll('.confetti').forEach(function (c) {
          if (c.remove) c.remove();
        });
      setChatOpen71(true); updateReopenBtn(); return;
    }
    box.hidden = false;
    // Snapshot 63 (Hats): Spielfeld genau aufs Handy angepasst -
    // im laufenden Spiel alles andere weg, kein Scrollen noetig.
    // Snapshot 67: Endstand genauso kompakt aufs Handy wie
    // das laufende Spiel (vorher klappte alles wieder auf,
    // Feld + Rangliste + Revanche brauchten Scrollen).
    document.body.classList.toggle('playing-room',
      room.status === 'playing' || room.status === 'finished');
    var g = games.find(function (x) { return x.type === room.gameType; });
    var status = { waiting: 'Warteraum', playing: 'Spiel läuft', finished: 'Raum beendet' }[room.status] || room.status;
    setText($('waitingTitle'), (g ? g.icon + ' ' + g.title : 'Entferntes Spiel') +
      (room.title ? ' · ' + room.title : '') + ' – ' + status);
    setText($('waitingCode'), room.code || '(nur für Mitglieder sichtbar)');
    // Snapshot 84: Render (Poll/Chat) darf Teilen-Sperre nicht
    // aufheben, solange geteilt/gesendet wird.
    $('roomShare').disabled = !room.code ||
      room.status === 'finished' || roomBusy || roomShareBusy84;
    var players = room.players || [];
    var seated = players.filter(function (p) { return !p.spectator; });
    var spectators = players.filter(function (p) { return p.spectator; });
    var humans = seated.filter(function (p) { return p.kind !== 'ai'; }).length;
    var bots = seated.filter(function (p) { return p.kind === 'ai'; });
    // Snapshot 102: echte Gesamtzahlen aus normalizeRoom
    // (Anzeige-Objekte sind gedeckelt), Bot-Namen im
    // Hinweis max. 8 statt aller 5000.
    var cnt102 = room.counts102 || { seated: seated.length,
      spectators: spectators.length, humans: humans, bots: bots.length };
    var botNames102 = bots.slice(0, 8).map(botName).join(', ') +
      (cnt102.bots > 8 ? ', …' : '');
    var free = Math.max(0, room.maxPlayers - cnt102.seated);
    var me = meInRoom(), isHost = room.hostId === roomMeId;
    setText($('waitingHint'),
      cnt102.seated + ' von ' + room.maxPlayers + ' Spielerplätzen besetzt (' + cnt102.humans +
      (cnt102.humans === 1 ? ' echter Mensch' : ' echte Menschen') +
      (cnt102.bots ? ', ' + cnt102.bots + ' Bots: ' + botNames102 : ', keine Bots') +
      ', ' + free + ' frei) · ' + cnt102.spectators + ' Zuschauer' +
      (room.visibility === 'public' ? ' · 🌍 öffentlich' : ' · 🔒 nur mit Code') +
      (room.aiFill ? ' · KI-Stärke: ' + room.aiStrength : '') +
      (me && me.spectator ? ' · 👁️ Zuschauer' : '') +
      (!me ? ' · Nicht Mitglied' : '') +
      (room.status === 'waiting' && cnt102.seated < 2
        ? ' · Zum Starten fehlen Spieler: Code teilen, öffentlichen Beitritt abwarten oder Bot hinzufügen.' : '') +
      (room.status === 'finished' ? ' · Dieser Raum ist beendet, Chat und Start sind aus.' : ''));
    setText($('roomStale'), pollFails >= 2
      ? '⚠️ Verbindung zum Raum gerade unterbrochen – das ist der letzte echte Stand, wird automatisch neu versucht.' : '');
    // 524/527/528: Plaetze inkl. freier Plaetze; Bot-Platz nur
    // fuer Zuschauer/Platzlose uebernehmbar, klar als Bot benannt.
    // Ehrlich: Uebernahme nur als Mitglied/Zuschauer (Server-Regel);
    // Nicht-Mitglieder treten erst als Zuschauer bei (Knopf unten).
    var canTakeover = !!(me && me.spectator) && room.status !== 'finished';
    // Snapshot 68: Im Spiel ist die Spielerliste ausgeblendet
    // (Feld passt aufs Handy), AUSSER ein Zuschauer kann hier
    // einen Bot-Platz uebernehmen – dann bleibt sie sichtbar.
    if (box.classList) box.classList.toggle('has-takeover',
      !!(canTakeover && bots.length));
    // 146 Melden/Blockieren im Raum (Zusatz Bauplan):
    // nur echte andere Menschen mit user_id+username,
    // nie Bot/Test-Fake/selbst. 2-Schritt wie Live,
    // Erfolg nur bei Server-ok, Meldung blockiert nicht
    // und ist nicht anonym, Blockieren dauerhaft.
    var safety146 = function (p146) {
      var uid146 = Number(p146 && p146.user_id);
      if (!p146 || p146.kind === 'ai' || p146.is_ai ||
          !p146.username || p146.id === roomMeId ||
          !Number.isSafeInteger(uid146) || uid146 <= 0)
        return '';
      var nm146 = esc(displayName(p146));
      return ' <button type="button" class="detailbtn safety146" data-safety146="report" data-uid146="' +
        uid146 + '" data-un146="' + esc(p146.username) +
        '" data-name146="' + nm146 + '" aria-label="' + nm146 +
        ' melden">🚩 Melden</button>' +
        ' <button type="button" class="detailbtn safety146" data-safety146="block" data-uid146="' +
        uid146 + '" data-un146="' + esc(p146.username) +
        '" data-name146="' + nm146 + '" aria-label="' + nm146 +
        ' blockieren">⛔ Blockieren</button>';
    };
    var seatHtml = seated.slice(0, 20).map(function (p, seatIdx73) {
      return '<li class="' + (p.kind === 'ai' ? 'botseat' : '') + '"><span class="person">' +
        avatarHtml(p) + '<span>' + esc(displayName(p)) +
        (p.kind === 'ai' ? ' <span class="botbadge">Bot – kein Mensch</span>' : '') +
        (p.isHost ? ' 👑 Host' : '') +
        (p.id === roomMeId ? ' (du)' : '') +
        (p.aiSlot != null ? ' · hat Bot-Platz ' + esc(p.aiSlot) + ' übernommen' : '') +
        (p.score != null ? ' · ' + p.score + ' Punkte' : '') + '</span></span>' +
        (p.kind === 'ai' && canTakeover
          ? (room.status === 'playing' && p.seat
            ? '<button type="button" class="detailbtn" data-takeover-seat="' + esc(p.seatRaw124 || p.seat) + // 124 echte ID
              '" data-focus-key="takeover-' + esc(p.seat) + '" data-takeover-bot="' + esc(botName(p)) + '"' +
              (roomBusy ? ' disabled' : '') + '>Platz von ' + esc(botName(p)) +
              ' übernehmen (Punkte/' + seatKeepWord(room.gameType) + ' bleiben)</button>'
            : '<button type="button" class="detailbtn" data-focus-key="takeover-wait-' + seatIdx73 + '" data-takeover-seat="" data-takeover-bot=""' +
              (roomBusy ? ' disabled' : '') + '>' +
              'Bot-Platz übernehmen (ein Bot weniger)</button>') : '') +
        safety146(p) + '</li>';
    }).join('');
    for (var i = 0; i < free; i++)
      seatHtml += '<li class="freeseat"><span>○ Freier Platz – Code teilen oder Bot hinzufügen</span></li>';
    setHtml($('playerList'), seatHtml || '<li>Noch keine Spieler im Raum.</li>');
    // Snapshot 100: Zuschauer-Flut (500+) kappen, Zahl im
    // Hinweis oben bleibt die echte Gesamtzahl.
    setHtml($('spectatorList'), spectators.slice(0, 100).map(function (p) {
      return '<li><span class="person">' + avatarHtml(p) + '<span>' +
        esc(displayName(p)) + ' 👁️ Zuschauer' +
        (p.isHost ? ' 👑 Host' : '') + // 153/KI23 Name/Rolle echt
        (p.id === roomMeId ? ' (du)' : '') + '</span></span>' +
        safety146(p) + '</li>';
    }).join('') + (cnt102.spectators > Math.min(100, spectators.length)
      ? '<li>… und ' + (cnt102.spectators -
          Math.min(100, spectators.length)) + ' weitere Zuschauer.</li>'
      : '') || '<li>Noch keine Zuschauer.</li>');
    $('playerList').querySelectorAll('[data-takeover-seat]').forEach(function (b) {
      b.onclick = function () { return takeoverSeat(b.dataset.takeoverSeat, b.dataset.takeoverBot); };
    });
    // 146: Melden/Blockieren verdrahten (beide Listen).
    [ $('playerList'), $('spectatorList') ].forEach(function (list146) {
      if (!list146 || !list146.querySelectorAll) return;
      list146.querySelectorAll('[data-safety146]').forEach(function (b146) {
        b146.onclick = function () {
          return safetyAction146(b146.dataset.safety146,
            Number(b146.dataset.uid146), b146.dataset.un146,
            b146.dataset.name146, b146);
        };
      });
    });
    // 524: Host steuert Bots nur im Warteraum (Server-Regel).
    var hostBots = $('hostBots');
    hostBots.hidden = !(isHost && room.status === 'waiting');
    if (!hostBots.hidden) {
      setText($('botCount'), cnt102.bots + (cnt102.bots === 1 ? ' Bot' : ' Bots') +
        (cnt102.bots ? ' (' + botNames102 + ')' : ''));
      // Snapshot 81: Render waehrend Busy (Poll/Chat) darf die
      // Sperre nicht wieder aufheben (Tipp liefe still ins Leere).
      $('botMinus').disabled = cnt102.bots <= 0 || roomBusy;
      $('botPlus').disabled = cnt102.seated >= room.maxPlayers || roomBusy;
      $('hostAiStrength').value = room.aiStrength === 'leicht' ? 'leicht' : 'normal';
      // Snapshot 80: waehrend Busy gesperrt wie botPlus/botMinus -
      // eine Aenderung wurde sonst von setBots still verworfen
      // und hier zurueckgesetzt (Anzeige leicht, Bot normal).
      $('hostAiStrength').disabled = roomBusy;
    }
    var startBtn = $('roomStart');
    startBtn.disabled = roomBusy || !isKnownGameType(room.gameType) || room.status !== 'waiting' || !isHost || cnt102.seated < 2;
    setText(startBtn, room.status === 'playing' ? 'Spiel läuft'
      : room.status === 'finished' ? 'Raum beendet'
      : !isHost ? 'Nur der Host startet'
      : !isKnownGameType(room.gameType) ? 'Spiel entfernt – neuen Raum erstellen'
      : cnt102.seated < 2 ? 'Spiel starten (noch zu wenige Spieler)' : 'Spiel starten');
    // 525: Rollenwechsel ehrlich nach Server-Regeln.
    var sw = $('roomRoleSwitch'), swLabel = '';
    if (room.status !== 'finished') {
      if (!me) swLabel = room.status === 'playing'
        ? 'Als Zuschauer beitreten (dann Bot-Platz übernehmen)' : 'Als Spieler beitreten';
      else if (me.spectator && free > 0 && room.status === 'waiting') swLabel = 'Als Spieler mitspielen (freier Platz)';
      else if (!me.spectator && !isHost && (room.status === 'waiting' || room.status === 'playing')) swLabel = 'Als Zuschauer zusehen';
    }
    sw.hidden = !swLabel; setText(sw, swLabel);
    // Snapshot 81: setRoomBusy deaktiviert Ende/Rollenwechsel,
    // gab sie aber nie frei - nach dem ersten Zug blieben sie
    // fuer immer aus. Hier je Render frisch: nur Busy sperrt.
    sw.disabled = roomBusy;
    $('roomEnd').hidden = !(isHost && room.status !== 'finished');
    $('roomEnd').disabled = roomBusy;
    $('roomLeave').disabled = roomBusy;
    var rematch = $('roomRematch');
    if (rematch) {
      rematch.hidden = room.status !== 'finished' ||
        !isKnownGameType(room.gameType);
      rematch.disabled = roomBusy;
    }
    setText($('roomLeave'), isHost && room.status !== 'finished'
      ? 'Raum verlassen (beendet ihn für alle)' : 'Raum verlassen');
    renderGameState(room, me);
    var chatOff = room.status === 'finished' || !me;
    $('chatInput').disabled = chatOff;
    $('chatSend').disabled = chatOff || chatBusy70;
    // Snapshot 75: Schnellnachrichten wie Eingabe/Senden sperren
    // (beendeter Raum/Nicht-Mitglied) statt Server-Fehler beim Tipp.
    document.querySelectorAll('[data-quick]').forEach(function (b) {
      b.disabled = chatOff || chatBusy70;
    });
    setText($('chatHint'), room.status === 'finished'
      ? 'Raum beendet – Chat nur lesbar.'
      : !me ? 'Erst beitreten, dann Chat.'
      : me.spectator ? '👁️ Zuschauer: Chat geht, Mitspielen nicht.'
      : '');
    // Snapshot 89: Raum beendet/Nicht-Mitglied stoppt eine
    // laufende Aufnahme ehrlich statt sie ins Leere laufen
    // zu lassen; Senden-Knoepfe sperrt syncVoiceUi89.
    if (chatOff && typeof voice89 !== 'undefined' && voice89 &&
        voice89.recorder) {
      stopVoiceRecording89(true);
      setVoiceStatus89('⚠️ Aufnahme gestoppt und verworfen – in diesem Raum kannst du gerade nichts senden.', 'error');
    }
    syncVoiceUi89();
    renderChat();
    updateChatCount();
    setChatOpen71(chatOpen71); // Snapshot 71: Chat-Ebene anzeigen
    // Snapshot 70: Auch wenn der Knopf beim Deaktivieren den
    // Fokus verloren hat (focusKey dann leer, pending gemerkt),
    // bekommt er ihn bei Freigabe zurueck - aber nur, solange
    // der Fokus noch auf body liegt (niemand hat weitergetippt).
    var wantFocus70 = focusKey || pendingFocusKey70;
    if (wantFocus70 && document.activeElement === document.body) {
      var again = box.querySelector('[data-focus-key="' + selAttr(wantFocus70) + '"]');
      if (again && !again.disabled) {
        again.focus({ preventScroll: true });
        pendingFocusKey70 = null;
      }
    }
  }
  // 146 Melden/Blockieren: 1. Tipp scharf + ehrliche
  // Folge, 2. Tipp sendet an echte Endpunkte
  // (/api/report bzw. /api/block, CSRF-Header wie
  // roomApi). Kein Fake-Erfolg: nur Server-ok meldet
  // Erfolg, Fehler ehrlich, Doppel-Tipp gesperrt.
  var safetyArm146 = { kind: '', uid: 0, at: 0 };
  var safetyBusy146 = Object.create(null);
  async function safetyAction146(kind, uid, username, name, btn) {
    if ((kind !== 'report' && kind !== 'block') ||
        !Number.isSafeInteger(uid) || uid <= 0 || !username ||
        safetyBusy146[uid]) return;
    if (safetyArm146.kind !== kind || safetyArm146.uid !== uid ||
        Date.now() - safetyArm146.at > 6000) {
      safetyArm146 = { kind: kind, uid: uid, at: Date.now() };
      if (btn) btn.textContent = kind === 'report'
        ? '🚩 Wirklich melden?' : '⛔ Wirklich blockieren?';
      roomMsg(kind === 'report'
        ? '🚩 ' + name + ' melden? Nochmal tippen. Die Meldung geht ans Team, ist nicht anonym und blockiert niemanden.'
        : '⛔ ' + name + ' blockieren? Nochmal tippen. Gilt dauerhaft, bis du es im Profil aufhebst, und trennt komplett.');
      return;
    }
    safetyArm146 = { kind: '', uid: 0, at: 0 };
    safetyBusy146[uid] = true;
    if (btn) btn.disabled = true;
    try {
      var roomId146 = currentRoom && currentRoom.id;
      var game146 = currentRoom && currentRoom.gameType;
      var r146 = await fetch(kind === 'report'
        ? '/api/report' : '/api/block', {
        method: 'POST', credentials: 'same-origin',
        cache: 'no-store',
        headers: { 'content-type': 'application/json',
          'x-flivanto-csrf': '1' },
        body: JSON.stringify(kind === 'report' ? {
          reason: 'other', /*151 Enum, sonst Fake-202*/
          details: 'Meldung aus dem Spiele-Raum' +
            (game146 ? ' (' + game146 + ')' : '') +
            (roomId146 ? ', Raum ' + roomId146 : '') + '.',
          target_user_id: uid, /*151 Legacy braucht ID*/
          context: 'game'
        } : { target_user_id: uid })
      });
      var d146 = {};
      try { d146 = await r146.json(); } catch (e146) {}
      if (!r146.ok || d146.ok === false)
        throw new Error(d146.error ||
          ('Server-Antwort ' + r146.status));
      /* 153/KI38: Erfolg am Knopf ehrlich zeigen (Chat rendert
         nicht neu, 'Wirklich?' bliebe sonst stehen), gesperrt
         gegen Doppel-Meldung. */
      if (btn) { btn.disabled = true;
        btn.textContent = kind === 'report'
          ? '🚩✓ Gemeldet' : '⛔ Blockiert'; }
      roomMsg(kind === 'report'
        ? '🚩 Meldung zu ' + name + ' erhalten – das Team prüft sie. Niemand wurde dadurch blockiert.'
        : '⛔ ' + name + ' blockiert. Aufheben geht im Profil unter Blockierte.');
      if (kind === 'block' && typeof loadPublicRooms === 'function')
        loadPublicRooms(true);
    } catch (e146b) {
      roomMsg('⚠️ ' + (kind === 'report' ? 'Melden' : 'Blockieren') +
        ' ging gerade nicht: ' +
        (e146b && e146b.message ? e146b.message : 'Netzwerkfehler') +
        ' – es wurde nichts gesendet/geändert.');
      if (btn) { btn.disabled = false;
        btn.textContent = kind === 'report'
          ? '🚩 Melden' : '⛔ Blockieren'; }
    } finally { delete safetyBusy146[uid]; }
  }
  function seatPerson(room, seat, extra) {
    // 121: Sitz-Typ Zahl vs String (turn_seat 0) fand die
    // Person nie = Label "Mitspieler", Bot unerkannt.
    seat = seatKey124(seat); // 124 Junk-Sitz wirft nie
    var p = seat == null ? null
      : (Array.isArray(room.players) ? room.players : [])
        .find(function (x) {
          return x && seatKey124(x.seat) === seat; }); // 124
    if (p) {
      // Ranglisten-/Gewinner-Eintrag darf das Bild mitbringen.
      if (extra && p.kind !== 'ai' && safeAvatarUrl(extra.avatar_url))
        return { name: p.name, username: p.username, avatar_url: extra.avatar_url };
      return p;
    }
    var r = extra || (seat == null ? null
      : (Array.isArray(room.ranking) ? room.ranking : [])
        .find(function (x) {
          return x && seatKey124(x.seat) === seat; })); // 124
    if (!r) return null;
    return { name: capText100(r.name, 80),
      username: capText100(r.username, 80) || null, seat: seat,
      is_ai: !!r.is_ai, kind: r.is_ai ? 'ai' : 'human',
      avatar_url: r.is_ai ? null : safeAvatarUrl(r.avatar_url) };
  }
  function seatLabel(room, seat) {
    var p = seatPerson(room, seat);
    return p ? displayName(p) : 'Mitspieler';
  }
  // ---- Kreuzbrett + Ansicht + Würfel (Snapshot 55/58) ----
  // Snapshot 58 (Hats): Mensch-Brett wahlweise "3D von oben"
  // (Neigung + Tiefe, Figuren stehen auf dem Brett) oder
  // "2D von oben" (flach von oben). Auswahl wird gemerkt
  // (localStorage) und der Wechsel baut das Brett NICHT neu
  // (nur Klasse/Transform am vorhandenen Knoten = kein Flackern).
  // Snapshot 65 (1921-1930): Vier gewinnt/Tic-Tac-Toe bekommen
  // denselben Umschalter OBEN wie Mensch/Domino/Memory:
  // "3D von oben" (geneigt, Tiefe) / "2D von oben" (flach),
  // Auswahl gemerkt, Wechsel ohne Brett-Neuaufbau. Vorher nur
  // Slider/Presets (Neigung/Drehen/Zoom) - zu hoch aufs Handy
  // und kein klares 3D/2D. Ziehen aendert nur die Neigung
  // (3D), Bildschirm scrollt dabei nicht (touch-action:none).
  var boardView = { tilt: 30, zoom: 1, panX: 0, panY: 0 };
  var BOARD_DEFAULT = { tilt: 30, zoom: 1, panX: 0, panY: 0 };
  var boardViewMode = '3d';
  try {
    var savedBoardView = localStorage.getItem('flivanto-board-view');
    if (savedBoardView === '2d' || savedBoardView === '3d')
      boardViewMode = savedBoardView;
  } catch (e) {}
  // Snapshot 67: Zoom > 100% machte das Brett breiter als das
  // Handy, die Raender waren abgeschnitten und unerreichbar
  // (Ziehen neigte nur). Jetzt schiebt Ziehen das gezoomte
  // Brett (panX/panY, gedeckelt), Neigung weiter senkrecht.
  function clampPan(v, zoom) {
    var max = Math.max(0, (zoom - 1) * 280);
    return Math.max(-max, Math.min(max, v || 0));
  }
  function boardTransform() {
    return 'translate(' + clampPan(boardView.panX, boardView.zoom) +
      'px,' + clampPan(boardView.panY, boardView.zoom) + 'px) ' +
      (boardViewMode === '3d'
        ? 'rotateX(' + boardView.tilt + 'deg) scale(' + boardView.zoom + ')'
        : 'rotateX(0deg) scale(' + boardView.zoom + ')');
  }
  var ludoViewMode = '3d', ludoZoom = 1, ludoTilt = 30,
    ludoPanX = 0, ludoPanY = 0;
  try {
    var savedView = localStorage.getItem('flivanto-ludo-view');
    if (savedView === '2d' || savedView === '3d') ludoViewMode = savedView;
  } catch (e) {}
  function ludoTransform() {
    return 'translate(' + clampPan(ludoPanX, ludoZoom) + 'px,' +
      clampPan(ludoPanY, ludoZoom) + 'px) ' +
      (ludoViewMode === '3d'
        ? 'rotateX(' + ludoTilt + 'deg) scale(' + ludoZoom + ')'
        : 'rotateX(0deg) scale(' + ludoZoom + ')');
  }
  var selectedLudoToken = null, selectedKey = '', prevTokens = {},
    prevTokenRoom = '', prevDiceKey = '', prevDiceSeen = false, confettiKey = '';
  // Snapshot 69 (Hats): Erst der Naechste wuerfeln, wenn der Zug
  // beendet ist. Der Server-Stand ist sofort da, aber die Figur
  // huepft/fliegt noch sichtbar (bis ~1,7 s) und der Wuerfel
  // rollt noch - der Wuerfel-Knopf/Wuerfel bleibt so lange
  // gesperrt und wird erst nach der Animation freigegeben.
  var ludoRollLockUntil = 0, ludoRollLockTimer = null;
  // Snapshot 85: Huepf-/Flug-/Jubel-Timer der Figuren, damit
  // Verlassen/Raumwechsel sie raeumen kann (Knoten wird per
  // Morph fuer die Figur des neuen Raums wiederverwendet,
  // altes Intervall setzte sonst left/top auf alte Schritte).
  var ludoAnimTimers85 = [];
  // Snapshot 107: WebGL-Modul (mensch3d109.js, laedt vor
  // games.js) + Animations-Queue fuer den 2D/CSS-Fallback.
  // Fehlt das Modul, laeuft dieselbe Reihenfolge ueber eine
  // kleine eingebaute Queue (nie zwei Animationen zugleich).
  var mensch3d120 = window.FlivantoMensch3D149 || // 149
    window.FlivantoMensch3D148 || // 148
    window.FlivantoMensch3D147 || // 147
    window.FlivantoMensch3D146 || // 146
    window.FlivantoMensch3D145 || // 145
    window.FlivantoMensch3D144 || // 144
    window.FlivantoMensch3D143 ||
    window.FlivantoMensch3D142 ||
    window.FlivantoMensch3D141 || // 141
    window.FlivantoMensch3D140 ||
    window.FlivantoMensch3D139 ||
    window.FlivantoMensch3D138 || // 138
    window.FlivantoMensch3D137 ||
    window.FlivantoMensch3D135 ||
    window.FlivantoMensch3D134 || // 134
    window.FlivantoMensch3D133 ||
    window.FlivantoMensch3D132 ||
    window.FlivantoMensch3D131 ||
    window.FlivantoMensch3D130 || // 130
    window.FlivantoMensch3D129 ||
    window.FlivantoMensch3D128 ||
    window.FlivantoMensch3D126 || // 126
    window.FlivantoMensch3D125 ||
    window.FlivantoMensch3D124 ||
    window.FlivantoMensch3D123 ||
    window.FlivantoMensch3D122 ||
    window.FlivantoMensch3D121 ||
    window.FlivantoMensch3D120 ||
    window.FlivantoMensch3D119 ||
    window.FlivantoMensch3D118 ||
    window.FlivantoMensch3D117 ||
    window.FlivantoMensch3D116 ||
    window.FlivantoMensch3D115 ||
    window.FlivantoMensch3D114 ||
    window.FlivantoMensch3D113 || null; // 118
  // 113 Kein Doppel-Animation (DOM-Pfad): Signatur-Dedupe
  // wie im WebGL-Modul, gedeckelt, Reset bei Raumwechsel.
  var ludoAnimOnce113 = (function () {
    var seen = Object.create(null), order = [];
    var once = function (key) {
      if (key == null || key === '') return true;
      var k = String(key);
      if (k.length > 256) { // 117 Hash statt Riesen-Key
        var h117 = 2166136261;
        for (var i117 = 0; i117 < k.length; i117++) {
          h117 ^= k.charCodeAt(i117);
          h117 = Math.imul(h117, 16777619); }
        k = 'h' + (h117 >>> 0).toString(36) + ':' + k.length;
      }
      if (seen[k]) return false;
      seen[k] = true; order.push(k);
      while (order.length > 48) delete seen[order.shift()];
      return true;
    };
    once.reset = function () {
      seen = Object.create(null); order = []; };
    once.size = function () { return order.length; };
    return once;
  })();
  var animQ107 = mensch3d120 ? mensch3d120.createQueue()
    : (function () {
        // 124: gleiche Queue-Regeln wie mensch3d124.js.
        // Vorher alte Kopie (115): onDone, das einreiht,
        // startete den naechsten Job MITTEN in der
        // Endpose (zeitgleich), Deckel 32 schluckte bei
        // zwei Zuegen Scherben/Spruch, Backlog zaehlte
        // Endposen nicht, Uhr-Sprung meldete Stunden.
        var jobs = [], running = null, endsAt = 0, timer = null;
        var overflow111 = [], defer115 = 0, overflowGen124 = 0;
        function remainingMs115() {
          var cap124 = running ? running.ms : 0;
          for (var ci = 0; ci < jobs.length; ci++)
            cap124 += jobs[ci].ms;
          var byEnds = endsAt ? Math.min(cap124,
            Math.max(0, endsAt - Date.now())) : 0; // 124
          if (!running && !jobs.length)
            return Math.max(byEnds,
              (defer115 > 0 || overflow111.length) ? 1 : 0);
          var sum = running ? Math.min(running.ms, Math.max(1,
            running.startedAt + running.ms - Date.now())) : 0;
          for (var i = 0; i < jobs.length; i++)
            sum += jobs[i].ms;
          return Math.min(cap124, Math.max(byEnds, sum, 1));
        }
        function flush111() {
          if (running || jobs.length || defer115 > 0) return;
          var list = overflow111; overflow111 = [];
          if (!list.length) return;
          var gen124 = overflowGen124;
          defer115++;
          for (var fi = 0; fi < list.length; fi++) {
            if (gen124 !== overflowGen124) break; // 124
            try { list[fi](); } catch (e) {}
          }
          defer115--;
          pump();
        }
        function finish124(expected) {
          if (expected && running !== expected) return;
          if (timer != null) clearTimeout(timer);
          timer = null;
          var done = running; running = null;
          defer115++; // Endpose vor naechstem Job
          if (done && done.onDone) {
            try { done.onDone(); } catch (e) {} }
          defer115--;
          if (!running && !jobs.length && !overflow111.length)
            endsAt = 0;
          pump();
        }
        function pump() {
          if (defer115 > 0) return;
          while (!running && jobs.length) {
            var job115 = jobs.shift();
            running = job115;
            running.startedAt = Date.now();
            try { if (running.run) running.run(); } catch (e) {}
            if (running !== job115) {
              if (defer115 > 0) return;
              continue;
            }
            if (running.ms > 0) {
              var job124 = running;
              timer = setTimeout(function () {
                finish124(job124); }, running.ms);
              return;
            }
            var done0 = running; running = null;
            defer115++; // 124 s. finish124
            if (done0.onDone) {
              try { done0.onDone(); } catch (e) {} }
            defer115--;
            if (defer115 > 0) return;
          }
          if (!running && !jobs.length) {
            endsAt = 0; flush111(); }
        }
        return {
          enqueue: function (name, ms, run, onDone) {
            // 124: Junk-ms/-Name wirft nie (Number/String
            // auf {toString:0} warf in den Render).
            ms = Math.min(10000, Math.max(0, Math.round(
              numOrNull123(ms) || 0)));
            if (jobs.length >= 64) { // 124 wie mensch3d124
              if (onDone && overflow111.length < 32)
                overflow111.push(onDone);
              return remainingMs115();
            }
            var t = Date.now();
            var backlog115 = (running || jobs.length ||
              defer115 > 0 || overflow111.length)
              ? remainingMs115() : 0; // 124 Endposen zaehlen
            endsAt = t + backlog115 + ms;
            jobs.push({ name: (cleanText99(name) || 'anim')
                .slice(0, 40),
              ms: ms, run: run, onDone: onDone });
            pump();
            return Math.max(0, endsAt - t);
          },
          busy: function () {
            return !!running || jobs.length > 0 ||
              defer115 > 0 || overflow111.length > 0; },
          remainingMs: remainingMs115,
          clear: function () {
            overflowGen124++; overflow111 = []; // 124
            var dropped = jobs; jobs = []; endsAt = 0;
            if (timer) clearTimeout(timer); timer = null;
            var was = running; running = null;
            defer115++;
            if (was && was.onDone) {
              try { was.onDone(); } catch (e) {} }
            dropped.forEach(function (j) {
              if (j.onDone) {
                try { j.onDone(); } catch (e) {} } });
            defer115--;
            if (!jobs.length) flush111();
            else pump();
          }
        };
      })();
  var DUR107 = mensch3d120 ? mensch3d120.DUR
    : { dice: 980, hopStep: 240, enter: 550, kick: 780,
        fly: 1050, shatter: 1500, blitz: 650, cheer: 900,
        spruch: 950, confetti: 1800 };
  function queueRemaining107() {
    var ms = animQ107.remainingMs();
    if (mensch3d120)
      ms = Math.max(ms, mensch3d120.queueState().remainingMs);
    return ms;
  }
  function queueBusy111() {
    // 111: Zeit-Sperre allein reicht nicht (Timer-Drosselung
    // im Hintergrund) - Queue-Stand ist die Wahrheit.
    if (animQ107.busy()) return true;
    return !!(mensch3d120 && mensch3d120.queueState().busy);
  }
  // 155/KI17: Reduced-Stand beim Einreihen einfrieren.
  // Umschalten mitten in der Sequenz liess sonst einen
  // 0-ms-Schritt doch voll animieren (Scherben-Canvas
  // 1500 statt Riss 700, Spruch 1600 statt 950, Flug
  // 1050) = zeitgleich zum naechsten Schritt/Countdown.
  // Der Override gilt nur synchron im Job-Start, alle
  // Dauern/Timer werden dort fest verdrahtet.
  var reducedOverride155 = null;
  function withReduced155(value155, fn155) {
    var prev155 = reducedOverride155;
    reducedOverride155 = !!value155;
    try { return fn155(); }
    finally { reducedOverride155 = prev155; }
  }
  function enqueueDom107(name, ms, run, onDone118) {
    // 110: Reduced haelt Riss (700) + Spruch (1600) als
    // eigenen Schritt, Bewegung bleibt aus.
    var red155 = reducedMotion();
    var eff110 = ms;
    if (red155)
      eff110 = name === 'shatter' ? 700
        : name === 'spruch' ? 1600 : 0;
    // 118: Endpose als onDone (laeuft vor dem naechsten
    // Job), nicht per setTimeout einen Tick danach.
    return animQ107.enqueue(name, eff110, function () {
      withReduced155(red155, function () {
        if (run) run(); });
    }, onDone118);
  }
  // 6321: Sprechblase der Figur (eigener Queue-Schritt, wird
  // erst aufgerufen, wenn alles davor fertig ist). Position
  // einmalig am Token/Haus-Wuerfel gelesen (kein Loop-Read),
  // Bewegung nur transform/opacity (WAAPI), Reduced Motion
  // statisch ohne Pop. Immer nur eine Blase gleichzeitig.
  var funBubble109 = null, funBubbleTimer109 = null;
  function pickFunText109(fun) {
    if (mensch3d120 && mensch3d120.pickFun)
      return mensch3d120.pickFun(fun.event, fun.seed);
    var fallback109 = { six: 'SECHS! Nochmal! 🎉',
      one: 'Eine 1 … langsam mit Stil 🐌',
      enter: '🏃 Raus aus dem Haus!',
      capture: '🦶💥 ARSCHTRITT! Ab nach Hause! 😂',
      victim: '😱 Aua! Mein Hintern fliegt nach Hause!',
      goal: '⭐ ZIEL! Tanzparty! 💃',
      safe: '🛡️ Safe! Hier tritt mich keiner 😌',
      blitz: '⚡ BLITZ! Werfen war Pflicht! 😱',
      winner: '🏆 GEWONNEN! Alle tanzen! 🎉',
      roll: '😄 Guter Wurf! Jetzt wird gehüpft!',
      mustCapture: '⚔️ Werfen ist Pflicht! Mein Fuß juckt schon 🦶' }; // 118
    // 117: 'constructor' gab die Funktion als Spruch-Text
    return Object.prototype.hasOwnProperty.call(
      fallback109, fun.event) ? fallback109[fun.event]
      : '😄 Weiter gehts!';
  }
  function showFunBubble109(box, fun) {
    if (!fun || !document.body || !document.createElement) return;
    if (funBubble109 && funBubble109.remove) funBubble109.remove();
    if (funBubbleTimer109) clearTimeout(funBubbleTimer109);
    var anchor = null;
    if (box && box.querySelector && fun.token != null)
      anchor = box.querySelector('.ludo-token[data-seat="' +
        selAttr(fun.seat) + '"][data-token="' + fun.token + '"]');
    if (!anchor && box && box.querySelector && fun.seat != null)
      anchor = box.querySelector('[data-dice-seat="' +
        selAttr(fun.seat) + '"]');
    // 117: NaN-/Riesen-Viewport = Blase bei NaN unsichtbar
    var w = Math.max(200, Math.min(4096,
      Number(window.innerWidth) || 360));
    var h = Math.max(200, Math.min(4096,
      Number(window.innerHeight) || 640));
    var cx = w / 2, cy = h / 3;
    if (anchor && anchor.getBoundingClientRect) {
      var r = anchor.getBoundingClientRect();
      if (isFinite(r.left) && isFinite(r.width)) cx = r.left + r.width / 2;
      if (isFinite(r.top)) cy = r.top;
    }
    cx = Math.max(0, Math.min(w, cx));
    cy = Math.max(0, Math.min(h, cy));
    var bubble = document.createElement('div');
    bubble.className = 'fun-bubble109';
    bubble.setAttribute('role', 'status');
    bubble.textContent = pickFunText109(fun);
    bubble.style.left = cx + 'px';
    bubble.style.top = (cy - 14) + 'px';
    document.body.appendChild(bubble);
    // 110: einmal messen + klemmen (kein Loop-Read): Blase
    // ragte an linken/rechten/oberen Raendern halb aus dem
    // Bildschirm (translate -50%,-100% ohne Klemmung).
    var bw110 = bubble.offsetWidth || 220;
    var bh110 = bubble.offsetHeight || 64;
    bubble.style.left = Math.max(bw110 / 2 + 8,
      Math.min(w - bw110 / 2 - 8, cx)) + 'px';
    bubble.style.top = Math.max(bh110 + 22, cy - 14) + 'px';
    funBubble109 = bubble;
    if (!reducedMotion() && bubble.animate)
      bubble.animate([
        { transform: 'translate(-50%,-100%) scale(.6) rotate(-4deg)',
          opacity: 0 },
        { transform: 'translate(-50%,-100%) scale(1.08) rotate(2deg)',
          opacity: 1, offset: 0.35 },
        { transform: 'translate(-50%,-100%) scale(1) rotate(0deg)',
          opacity: 1, offset: 0.55 },
        { transform: 'translate(-50%,-112%) scale(1)',
          opacity: 1, offset: 0.85 },
        { transform: 'translate(-50%,-122%) scale(.96)',
          opacity: 0 }
      ], { duration: DUR107.spruch, easing: 'ease-out',
        fill: 'forwards' });
    funBubbleTimer109 = setTimeout(function () {
      if (bubble.remove) bubble.remove();
      if (funBubble109 === bubble) funBubble109 = null;
    }, reducedMotion() ? 1600 : DUR107.spruch); // 111 exakt
  }
  // 6322: Figur-Bewegung nur per transform (WAAPI), kein
  // left/top-Layout je Schritt, kein setInterval, kein
  // Reflow. Brett-Rect wird einmal je Job gelesen (nicht im
  // Loop). pointsPct: Wegpunkte in Brett-Prozent, letzter
  // Punkt = Endposition des Tokens (left/top bleibt stehen,
  // transform ist nur der Versatz dorthin zurueck).
  // 155/KI17: Referenz ist das echte DOM-Feld (left/top
  // inkl. Stapel-Offset), nicht der ungestapelte Endpunkt:
  // gestapelte Figuren landeten sonst um den Stapel-Versatz
  // daneben, und der lokale Blitz (DOM steht noch auf dem
  // Feld, Flugziel Haus) flog mit Doppel-Versatz und
  // sprang am Ende aufs Feld zurueck.
  function tokenDomPct155(tok) {
    if (!tok || !tok.style) return null;
    var lx = parseFloat(tok.style.left);
    var ty = parseFloat(tok.style.top);
    return isFinite(lx) && isFinite(ty) &&
      lx >= -20 && lx <= 120 && ty >= -20 && ty <= 120
      ? [lx, ty] : null;
  }
  function animateTokenPath109(tok, pointsPct, ms, mode) {
    if (!tok || reducedMotion() || !tok.animate ||
        !Array.isArray(pointsPct) || pointsPct.length < 2 ||
        pointsPct.length > 16) return false; // 118
    // 117: NaN-Punkte/Dauer = transform NaN, Figur weg
    ms = Math.max(1, Math.min(10000, Number(ms) || 1));
    for (var pi117 = 0; pi117 < pointsPct.length; pi117++)
      if (!pointsPct[pi117] ||
          !isFinite(pointsPct[pi117][0]) ||
          !isFinite(pointsPct[pi117][1])) return false;
    var board = tok.closest ? tok.closest('.ludo-board') : null;
    var rect = board && board.getBoundingClientRect
      ? board.getBoundingClientRect() : null;
    var bw = rect && rect.width > 10 ? rect.width : 340;
    var bh = rect && rect.height > 10 ? rect.height : bw;
    var end = pointsPct[pointsPct.length - 1];
    var ref155 = tokenDomPct155(tok) || end; // 155/KI17 s. o.
    var tiltEl = tok.closest ? tok.closest('[data-board3d]') : null;
    var tilt = tiltEl && tiltEl.classList.contains('view-3d')
      ? parseFloat(tiltEl.style.getPropertyValue('--tilt')) || 0 : 0;
    function frame109(pt, lift, scale, rot, offset) {
      var dx = (pt[0] - ref155[0]) / 100 * bw;
      var dy = (pt[1] - ref155[1]) / 100 * bh - lift;
      return { transform: 'translate(-50%,-82%) translate(' +
          dx.toFixed(1) + 'px,' + dy.toFixed(1) + 'px)' +
          (tilt ? ' rotateX(' + (-tilt) + 'deg)' : '') +
          ' scale(' + scale + ') rotate(' + rot + 'deg)',
        offset: offset };
    }
    var frames = [];
    if (mode === 'fly') {
      var a = pointsPct[0], b = end;
      var stops = [[0, 0, 1, 0], [0.12, 4, 1.1, -8],
        [0.45, 52, 1.32, 150], [0.68, 44, 1.28, 270],
        [0.92, 2, 1.08, 350], [1, 0, 1, 360]];
      stops.forEach(function (st) {
        frames.push(frame109(
          [a[0] + (b[0] - a[0]) * st[0],
           Math.min(a[1], b[1]) +
             (Math.max(a[1], b[1]) - Math.min(a[1], b[1])) * st[0] -
             Math.sin(st[0] * Math.PI) * 6],
          st[1], st[2], st[3], st[0]));
      });
      frames[frames.length - 1] = frame109(b, 0, 1, 360, 1);
    } else {
      var steps = pointsPct.length - 1;
      for (var i = 0; i <= steps; i++) {
        frames.push(frame109(pointsPct[i], 0, 1, 0, i / steps));
        if (i < steps) {
          var mid = [(pointsPct[i][0] + pointsPct[i + 1][0]) / 2,
            (pointsPct[i][1] + pointsPct[i + 1][1]) / 2];
          frames.push(frame109(mid, 16, 1.09,
            i % 2 ? 5 : -5, (i + 0.5) / steps));
        }
      }
      // 155/KI17: Landung exakt auf dem DOM-Feld inkl.
      // Stapel-Offset, kein Snap am Animationsende.
      frames[frames.length - 1] = frame109(ref155, 0, 1, 0, 1);
    }
    if (tok._anim109) { try { tok._anim109.cancel(); } catch (e) {} }
    // 155/KI17: Ziel != DOM-Feld (lokaler Blitz ins Haus)
    // = Endpose halten, bis Server-Stand/Cleanup sie loest
    // (preplaced-Marke, clearPreplace110 bricht WAAPI ab).
    var hold155 = Math.abs(end[0] - ref155[0]) > 5 ||
      Math.abs(end[1] - ref155[1]) > 5; // Stapel max. ~3,6%
    tok._anim109 = tok.animate(frames,
      { duration: ms, easing: mode === 'fly'
          ? 'cubic-bezier(.25,.7,.35,1)' : 'ease-in-out',
        fill: hold155 ? 'forwards' : 'backwards' });
    if (hold155 && tok.dataset) tok.dataset.preplaced110 = '1';
    return true;
  }
  // 110: Figur bis zu ihrem Queue-Schritt am STARTFELD
  // vorhalten. Das DOM zeigt sonst sofort den Endstand:
  // Angreifer stand waehrend des Wuerfelns schon am Ziel,
  // Opfer waehrend Hopfen/Tritt schon im Haus. Nur ein
  // transform-Versatz (kein Layout), Schritt raeumt ihn weg.
  function preplaceToken110(tok, fromPct, endPct, rect111) {
    if (!tok || !fromPct || !endPct ||
        !isFinite(fromPct[0]) || !isFinite(fromPct[1]) ||
        !isFinite(endPct[0]) || !isFinite(endPct[1]))
      return; // 117 kein NaN-Versatz
    // 111: Rect vom Aufrufer (einmal gemessen) statt Read-
    // Write-Read je Figur = Layout-Thrash.
    var board = rect111 ? null
      : tok.closest ? tok.closest('.ludo-board') : null;
    var rect = rect111 || (board && board.getBoundingClientRect
      ? board.getBoundingClientRect() : null);
    var bw = rect && rect.width > 10 ? rect.width : 340;
    var bh = rect && rect.height > 10 ? rect.height : bw;
    // 155/KI17: Referenz = echtes DOM-Feld inkl. Stapel-
    // Offset (s. animateTokenPath109), sonst Startversatz.
    var ref155 = tokenDomPct155(tok) || endPct;
    var dx = (fromPct[0] - ref155[0]) / 100 * bw;
    var dy = (fromPct[1] - ref155[1]) / 100 * bh;
    tok.style.transform = 'translate(-50%,-82%) translate(' +
      dx.toFixed(1) + 'px,' + dy.toFixed(1) + 'px)';
    tok.dataset.preplaced110 = '1';
  }
  function clearPreplace110(tok) {
    if (!tok) return;
    // 155/KI17: gehaltene WAAPI-Endpose (lokaler Blitz)
    // mitloesen, sonst Doppel-Versatz am Server-Stand.
    if (tok._anim109) {
      try { tok._anim109.cancel(); } catch (e) {}
      tok._anim109 = null;
    }
    tok.style.transform = '';
    if (tok.dataset) delete tok.dataset.preplaced110;
  }
  // Snapshot 107: Animations-Plan aus dem Stand-Wechsel -
  // strikt nacheinander, Summe = Sperrzeit fuer den naechsten
  // Wurf + Countdown-Start. Gleiche Rechnung wie im WebGL-
  // Modul (planSteps), damit Sperre und Bild zusammenpassen.
  var ludoWinnerSeat107 = null;
  function ludoChanges107(st, pendingBlitz) {
    var changes = [];
    // 118: nur die 4 Brett-Spieler (5.+ baute Geist-Zuege
    // ohne Haus/Wuerfel), pi direkt aus dem Index.
    (st.players || []).slice(0, 4).forEach(function (pl, pi118) {
      ((st.tokens || {})[pl.seat] || []).slice(0, 4)
        .forEach(function (pos, ti) {
        var before = prevTokens[pl.seat + ':' + ti];
        if (before != null && before !== pos &&
            Number.isInteger(pos) && pos >= -1 && pos <= 43)
          changes.push({ seat: pl.seat, pi: pi118,
            ti: ti, from: before, to: pos });
      });
    });
    var victims = changes.filter(function (ch) {
      return ch.to === -1 && ch.from >= 0 &&
        !(pendingBlitz &&
          String(pendingBlitz.seat) === String(ch.seat) &&
          pendingBlitz.token === ch.ti);
    });
    var moves = changes.filter(function (ch) {
      return victims.indexOf(ch) < 0 &&
        !(pendingBlitz &&
          String(pendingBlitz.seat) === String(ch.seat) &&
          pendingBlitz.token === ch.ti && ch.to === -1);
    });
    var lm = st.last_move || (st.ludo && st.ludo.last_move);
    moves.sort(function (a, b) {
      var aAtk = lm && String(lm.seat) === String(a.seat) &&
        lm.token === a.ti ? 0 : 1;
      var bAtk = lm && String(lm.seat) === String(b.seat) &&
        lm.token === b.ti ? 0 : 1;
      return aAtk - bAtk;
    });
    // 155/KI17: Treter ist last_move, nicht blind moves[0].
    // Poll-Diff ohne Angreifer-Hopfen (Angreifer stand schon
    // am Schlagfeld) trat sonst gar nicht oder eine fremde
    // Figur, und der Capture-Spruch kam vom falschen Sitz.
    // Nur echte Brett-Spieler/Figuren 0-3, sonst moves[0].
    var atk155 = null;
    if (lm && Number.isInteger(lm.token) && lm.token >= 0 &&
        lm.token <= 3) {
      var atkPi155 = (st.players || []).slice(0, 4)
        .findIndex(function (pl) {
          return String(pl.seat) === String(lm.seat); });
      if (atkPi155 >= 0)
        atk155 = { seat: (st.players || [])[atkPi155].seat,
          pi: atkPi155, ti: lm.token };
    }
    if (!atk155 && moves.length) atk155 = moves[0];
    return { changes: changes, moves: moves, victims: victims,
      attacker155: atk155 };
  }
  function ludoPlan107(room, st, diceHist, pendingBlitz) {
    var ch = ludoChanges107(st, pendingBlitz);
    var winner = safeWinner98(room, st);
    var newWinner = !!(winner && room.status === 'finished' &&
      String(winner.seat) !== String(ludoWinnerSeat107));
    // 116: Sieger-Reset (Revanche gleicher Sieger).
    ludoWinnerSeat107 = winner ? winner.seat : null;
    var cheer = ch.moves.some(function (m) {
      return m.from < 40 && m.to >= 40; }) || newWinner;
    // 6321 Lustig: Ereignis fuer die Sprechblase bestimmen
    // (Prioritaet Sieg > Arschtritt > Blitz > Ziel > Raus >
    // Sechs > Eins > Safe). Nur bei echtem Ereignis, Seed
    // deterministisch (move_count/Token-Signatur).
    var fun109 = null;
    var diceVal109 = diceHist && diceHist.justRolledSeat != null
      ? diceHist.bySeat[diceHist.justRolledSeat] : null; // 120 Sitz 0
    var seed109 = (st.move_count != null ? st.move_count : '') +
      ':' + (st.players || []).slice(0, 4).map(function (pl) { // 118
        return ((st.tokens || {})[pl.seat] || []).join(',');
      }).join('|');
    function funFor109(event, seat, token, pi) {
      return { event: event, seat: seat, token: token,
        pi: pi, seed: seed109 };
    }
    if (newWinner && winner)
      fun109 = funFor109('winner', winner.seat, null,
        (st.players || []).slice(0, 4).findIndex(function (pl) {
          return String(pl.seat) === String(winner.seat); })); // 118
    else if (ch.victims.length && ch.attacker155) {
      // 112: Angreifer und Opfer sprechen abwechselnd
      // (deterministisch je Seed), nicht immer nur der Treter.
      // 155/KI17: Treter = last_move (s. ludoChanges107).
      var parity112 = 0;
      for (var pi112 = 0; pi112 < seed109.length; pi112++)
        parity112 += seed109.charCodeAt(pi112);
      fun109 = parity112 % 2
        ? funFor109('victim', ch.victims[0].seat,
            ch.victims[0].ti, ch.victims[0].pi)
        : funFor109('capture', ch.attacker155.seat,
            ch.attacker155.ti, ch.attacker155.pi);
    }
    else if (ch.victims.length)
      // 111: Opfer-Spruch auch ohne sichtbaren Angreifer-Zug.
      fun109 = funFor109('victim', ch.victims[0].seat,
        ch.victims[0].ti, ch.victims[0].pi);
    else if (pendingBlitz && !pendingBlitz._played155)
      fun109 = funFor109('blitz', pendingBlitz.seat,
        pendingBlitz.token, pendingBlitz.pi);
    else if (ch.moves.some(function (m) {
        return m.from < 40 && m.to >= 40; })) {
      var gm109 = ch.moves.filter(function (m) {
        return m.from < 40 && m.to >= 40; })[0];
      fun109 = funFor109('goal', gm109.seat, gm109.ti, gm109.pi);
    } else if (ch.moves.some(function (m) { return m.from === -1; })) {
      var em109 = ch.moves.filter(function (m) {
        return m.from === -1; })[0];
      fun109 = funFor109('enter', em109.seat, em109.ti, em109.pi);
    } else if (diceVal109 === 6)
      fun109 = funFor109('six', diceHist.justRolledSeat, null, -1);
    else if (diceVal109 === 1)
      fun109 = funFor109('one', diceHist.justRolledSeat, null, -1);
    else if (diceVal109 >= 2 && diceVal109 <= 5)
      // 112: auch normale Wuerfe bekommen einen Spruch
      // (eigener letzter Queue-Schritt, nie zeitgleich).
      fun109 = funFor109('roll', diceHist.justRolledSeat, null, -1);
    else if (ch.moves.some(function (m) {
        return ludoSafeKind86(m.pi, m.to) === 'safe'; })) {
      var sm109 = ch.moves.filter(function (m) {
        return ludoSafeKind86(m.pi, m.to) === 'safe'; })[0];
      fun109 = funFor109('safe', sm109.seat, sm109.ti, sm109.pi);
    }
    var input = {
      dice: !!(diceHist && diceHist.justRolledSeat != null), // 120 Sitz 0
      // 155/KI17: lokal schon gespielter Blitz (2D) zaehlt
      // nicht noch einmal in Plan/Sperre/Countdown.
      blitz: !!(pendingBlitz && !pendingBlitz._played155),
      fun: !!fun109,
      moves: ch.moves.map(function (m) {
        return { enter: m.from === -1,
          steps: Math.max(1, m.to - m.from) }; }),
      captures: ch.victims.length, cheer: cheer,
      confetti: newWinner, reduced: reducedMotion()
    };
    var plan = mensch3d120 ? mensch3d120.planSteps(input)
      : { steps: [], ms: 0 };
    if (!mensch3d120) {
      // Eingebaute Ersatz-Rechnung, gleiche Reihenfolge/Dauern.
      var ms = 0;
      if (input.dice) ms += DUR107.dice;
      if (input.blitz) ms += DUR107.blitz + DUR107.fly;
      input.moves.slice(0, 16).forEach(function (m) {
        // 116: gleiche Deckel/Dauern wie Plan + DOM-Queue.
        ms += m.enter
          ? DUR107.enter + Math.min(5, Math.max(0,
              Math.floor(Number(m.steps) || 1) - 1)) *
              DUR107.hopStep
          : Math.min(6, Math.max(1,
              Math.floor(Number(m.steps) || 1))) *
              DUR107.hopStep; });
      if (input.captures)
        ms += DUR107.kick +
          Math.min(16, input.captures) * DUR107.fly + // 155/KI17 wie Modul planSteps (16)
          DUR107.shatter;
      if (input.cheer) ms += DUR107.cheer;
      if (input.confetti) ms += DUR107.confetti;
      if (input.fun) ms += DUR107.spruch;
      // 110: Reduced = nur Riss 700 + Spruch 1600 Sperrzeit.
      plan = { steps: [], ms: input.reduced
        ? (input.captures ? 700 : 0) + (input.fun ? 1600 : 0)
        : ms };
    }
    plan.changes107 = ch;
    plan.newWinner107 = newWinner;
    plan.cheer107 = cheer;
    plan.fun109 = fun109;
    return plan;
  }
  function ludoTurnAnimMs(st, diceHist) {
    if (!st || !st.tokens || reducedMotion()) return 0;
    var ms = diceHist && diceHist.justRolledSeat != null ? 980 : 0; // 120
    (st.players || []).forEach(function (p) {
      ((st.tokens || {})[p.seat] || []).forEach(function (pos, ti) {
        var before = prevTokens[p.seat + ':' + ti];
        if (before == null || before === pos) return;
        if (pos === -1 && before >= 0) ms = Math.max(ms, 860);
        else if (before === -1) ms = Math.max(ms, 550);
        else if (pos > before) ms = Math.max(ms, (pos - before + 1) * 240);
      });
    });
    // Snapshot 86: Packen+Werfen laeuft erst nach dem Anhopfen
    // des Angreifers (grabAt) + Heben/Werfen/Riss - Wuerfeln
    // bleibt bis zum Ende der ganzen Sequenz gesperrt.
    var lm86 = st.last_move || (st.ludo && st.ludo.last_move);
    var captured86 = lm86 && Array.isArray(lm86.captured_tokens)
      ? lm86.captured_tokens.length : 0;
    if (!captured86)
      (st.players || []).forEach(function (p) {
        ((st.tokens || {})[p.seat] || []).forEach(function (pos, ti) {
          var before = prevTokens[p.seat + ':' + ti];
          if (pos === -1 && before != null && before >= 0) captured86++;
        });
      });
    if (captured86 && lm86 && lm86.from != null && lm86.to != null) {
      var steps86 = lm86.from === -1 ? 1 : Math.max(1, lm86.to - lm86.from);
      ms = Math.max(ms, steps86 * 240 + 120 + 1550); // 106: Tritt+Flug+Scherben-Ende
    } else if (captured86) ms = Math.max(ms, 1700); // 106: Tritt/Flug/Scherben abwarten
    return ms;
  }

  // ---- Snapshot 106: Countdown/Auto/Blitz/Werfen-Pflicht ----
  var LUDO_TURN_SECONDS106 = 10;
  // Alle legalen Zuege eines Sitzes aus den Server-Aktionen,
  // inkl. wen sie werfen wuerden (Safe/Start = fangfrei).
  function ludoMoveList106(room, st, actions, seat) {
    var players = ((st && st.players) || []).slice(0, 4); // 118
    var pi = players.findIndex(function (pl) {
      return String(pl.seat) === String(seat); });
    if (pi < 0 || !st.tokens) return [];
    var dice = Array.isArray(st.dice) ? st.dice[0] : st.dice;
    if (!Number.isInteger(dice) || dice < 1 || dice > 6) return [];
    var my = st.tokens[seat] || [];
    var seenTok118 = {};
    return (actions || []).filter(function (a) {
      // 118: nur echte Figuren 0-3, keine Doppel-Aktionen
      if (!a || a.id !== 'move' || !a.body ||
          !Number.isInteger(a.body.token) || a.body.token < 0 ||
          a.body.token > 3 || seenTok118[a.body.token])
        return false;
      seenTok118[a.body.token] = true;
      return true;
    }).map(function (a) {
      var ti = a.body.token, from = my[ti];
      if (!Number.isInteger(from) || from < -1 || from > 43)
        return null;
      if (from === -1 && dice !== 6) return null; // 119 nur mit 6 raus
      var to = from === -1 ? 0 : from + dice;
      if (to > 43) return null; // 118 Ueberschuss = kein Zug
      var captures = [];
      if (to >= 0 && to < 40 && !ludoSafeKind86(pi, to)) {
        var abs = ludoAbs86(pi, to);
        players.forEach(function (p2, pi2) {
          if (pi2 === pi || p2.left) return;
          ((st.tokens || {})[p2.seat] || []).slice(0, 4)
            .forEach(function (pos2, ti2) {
            if (Number.isInteger(pos2) && pos2 >= 0 && pos2 < 40 &&
                ludoAbs86(pi2, pos2) === abs)
              captures.push({ seat: p2.seat, token: ti2 });
          });
        });
      }
      return { token: ti, from: from, to: to,
        captures: captures, action: a };
    }).filter(Boolean);
  }
  function ludoCaptureMoves106(room, st, actions, seat) {
    return ludoMoveList106(room, st, actions, seat)
      .filter(function (m) { return m.captures.length > 0; });
  }
  // Auto-Systemzug (lokal, wenn der Server keine Deadline/
  // Timeout-Aktion liefert): rauskommen, dann Ziel, dann
  // weiteste Figur - deterministisch, nie ein Wurf-Zug
  // (Werfen verpasst = Blitz statt Belohnung).
  function ludoAutoPick106(moves) {
    var list = (moves || []).filter(function (m) {
      return m && Array.isArray(m.captures) &&
        !m.captures.length; }); // 118
    if (!list.length) return null;
    return list.slice().sort(function (a, b) {
      var sa = (a.from === -1 ? 1000 : 0) + (a.to >= 40 ? 500 : 0) + a.to;
      var sb = (b.from === -1 ? 1000 : 0) + (b.to >= 40 ? 500 : 0) + b.to;
      return sb - sa || a.token - b.token;
    })[0];
  }
  // Server-Deadline tolerant lesen (Engine darf sie liefern):
  // turn_deadline_at/deadline_at/turn_ends_at (ms, s oder ISO,
  // mit server_now-Versatz), remaining_ms/seconds_left,
  // turn_time_limit_seconds. Kaputte Werte = kein Server-Timer.
  function ludoDeadline106(st, now) {
    var nest = (st && st.ludo) || {};
    function pick106() {
      for (var i = 0; i < arguments.length; i++)
        if (arguments[i] != null) return arguments[i];
      return null;
    }
    var limitRaw = pick106(st.turn_time_limit_seconds,
      st.turn_limit_seconds, st.turn_seconds, st.time_limit_seconds,
      nest.turn_time_limit_seconds, nest.time_limit_seconds);
    var limit = Number(limitRaw);
    // 112: hart 10 s pro Zug - auch eine laengere Server-
    // Deadline wird auf 10 s gedeckelt (Anzeige + Timeout).
    if (!isFinite(limit) || limit < 3 || limit > 10)
      limit = LUDO_TURN_SECONDS106;
    var remMs = pick106(st.turn_remaining_ms, st.remaining_ms,
      nest.turn_remaining_ms, nest.remaining_ms);
    // 118: true/[5000] wurde per Number() zu 1/5000 ms
    if (typeof remMs !== 'number' && typeof remMs !== 'string')
      remMs = null;
    if (typeof remMs === 'string' && !remMs.trim())
      remMs = null; // 119 "" war 0ms = sofort Auto/Blitz
    var secLeft = pick106(st.turn_seconds_left, st.seconds_left,
      st.time_left, nest.turn_seconds_left, nest.seconds_left);
    if (typeof secLeft !== 'number' &&
        typeof secLeft !== 'string') secLeft = null; // 118
    if (typeof secLeft === 'string' && !secLeft.trim())
      secLeft = null; // 119 s. remMs
    var endsAt = 0;
    if (remMs != null && isFinite(Number(remMs)) &&
        Number(remMs) >= 0 && Number(remMs) <= 120000)
      endsAt = now + Number(remMs);
    else if (secLeft != null && isFinite(Number(secLeft)) &&
        Number(secLeft) >= 0 && Number(secLeft) <= 120)
      endsAt = now + Number(secLeft) * 1000;
    else {
      var raw = pick106(st.turn_deadline_at, st.deadline_at,
        st.turn_ends_at, st.ends_at, st.turn_deadline,
        nest.turn_deadline_at, nest.deadline_at, nest.turn_ends_at);
      var dl = null;
      if (typeof raw === 'number' && raw > 0)
        dl = raw < 1e12 ? raw * 1000 : raw;
      else if (typeof raw === 'string' && raw) {
        // 118: numerischer String ist Epoch, kein Datum
        // (Date.parse('1735...') ergab ein Jahr-Muell).
        if (/^\d+(\.\d+)?$/.test(raw.trim())) {
          var numRaw118 = Number(raw);
          dl = numRaw118 < 1e12 ? numRaw118 * 1000 : numRaw118;
        } else {
          var parsed = Date.parse(raw);
          if (!isNaN(parsed)) dl = parsed;
        }
      }
      if (dl) {
        var serverNow = pick106(st.server_now, nest.server_now);
        if (typeof serverNow === 'string' &&
            isFinite(Number(serverNow))) serverNow = Number(serverNow);
        if (typeof serverNow === 'number' && serverNow > 0)
          dl = now + (dl - (serverNow < 1e12
            ? serverNow * 1000 : serverNow));
        if (dl > now - 60000 && dl < now + 120000) endsAt = dl;
      }
    }
    if (endsAt > now + limit * 1000)
      endsAt = now + limit * 1000; // 112: max. 10 s
    return { endsAt: endsAt, limit: limit, server: !!endsAt };
  }
  // Auto-Systemzug aus dem Server-Stand erkennen (Anzeige):
  // last_move.auto/system/timeout/blitz oder eigenes Objekt
  // auto_move/system_move/timeout_move/blitz_move.
  function ludoAutoInfo106(st) {
    if (!st || typeof st !== 'object') return null;
    var nest = st.ludo || {};
    var lm = st.last_move || nest.last_move || null;
    var obj = st.auto_move || st.system_move || st.timeout_move ||
      st.blitz_move || nest.auto_move || nest.system_move || null;
    var src = obj && typeof obj === 'object' ? obj : lm;
    if (!src || typeof src !== 'object') return null;
    var reason = String(src.reason || src.kind || src.type || '')
      .toLowerCase();
    var blitz = !!(src.blitz || src.lightning || src.penalty ||
      /blitz|lightning|penalty|strafe/.test(reason) ||
      (obj && (st.blitz_move === obj)));
    var timeout = !!(src.timeout || src.time_up ||
      /timeout|time_up|zeit/.test(reason) ||
      (obj && st.timeout_move === obj));
    var auto = !!(obj || src.auto || src.system || src.by_system ||
      src.auto_move || /auto|system/.test(reason));
    if (!blitz && !timeout && !auto) return null;
    var token = src.penalty_token != null ? src.penalty_token
      : src.blitz_token != null ? src.blitz_token : src.token;
    // 118: Token "2" ergab "Figur 21", Figur 99/NaN baute
    // Geister-Blitz; nur echte Figur 0-3 zaehlt.
    token = Number.isInteger(token) && token >= 0 && token <= 3
      ? token : null;
    function pos118(x) {
      return Number.isInteger(x) && x >= -1 && x <= 43
        ? x : null; }
    return { kind: blitz ? 'blitz' : timeout ? 'timeout' : 'auto',
      // 119: ohne Sitz nicht dem Spieler am Zug anlasten
      seat: seatKey124(src.seat), // 124
      token: Number.isInteger(token) ? token : null,
      from: pos118(src.from), to: pos118(src.to), // 118
      dice: Number.isInteger(src.dice) ? src.dice
        : Number.isInteger(st.dice) ? st.dice : null,
      sig: [blitz ? 'blitz' : timeout ? 'timeout' : 'auto',
        src.seat, token, src.from, src.to,
        st.move_count != null ? st.move_count : '',
        // 119: ohne move_count sonst identischer Auto-Zug
        // spaeter fuer immer geschluckt (kein Blitz/Text).
        st.turn_seat, st.phase || '',
        st.dice == null ? '' : st.dice,
        (st.players || []).slice(0, 4).map(function (pl119) {
          return ((st.tokens || {})[pl119.seat] || [])
            .slice(0, 4).join(','); }).join('|')].join(':') };
  }
  // Countdown-Zustand: ein Timer, tickt nur am vorhandenen
  // Knoten (kein Neuaufbau/Flackern), feuert je Zug genau
  // einmal (onTimeout gibt true zurueck = erledigt, sonst
  // naechster Tick, z. B. solange ein Zug noch sendet).
  var ludoClock106 = { key: '', endsAt: 0, limit: LUDO_TURN_SECONDS106,
    interval: null, firedKey: '', polledKey: '', onTimeout: null,
    autoText: '', autoSig: '', serverTimer: false, holdUntil111: 0,
    held115: false, heldEndsAt115: 0 }; // 115 Queue-Hold
  // 155/KI17: lokal (2D) schon gespielter Blitz - die
  // Server-Meldung desselben Blitzes darf ihn nicht ein
  // zweites Mal spielen (WebGL dedupt im Modul, DOM nicht).
  var ludoLocalBlitz155 = null;
  // 111 rein/testbar: waehrend Queue-Hold steht die Anzeige
  // auf vollen 10 s, sie tickt erst nach Queue-Ende.
  function ludoCountdownLeft111(endsAt, holdUntil, limit, now) {
    // 115: kaputte Werte = volle Anzeige statt NaN, Limit
    // hart max. 10 s (genau der 10s-Countdown).
    var lim115 = isFinite(Number(limit)) && Number(limit) > 0
      ? Math.min(10, Number(limit)) : LUDO_TURN_SECONDS106;
    if (holdUntil && now < holdUntil) return lim115;
    if (!isFinite(Number(endsAt)) || !isFinite(Number(now)))
      return lim115;
    return Math.max(0, Math.min(lim115,
      (Number(endsAt) - Number(now)) / 1000));
  }
  function ludoClockStop106() {
    if (ludoClock106.interval) clearInterval(ludoClock106.interval);
    ludoClock106.interval = null; ludoClock106.key = '';
    ludoClock106.endsAt = 0; ludoClock106.onTimeout = null;
    ludoClock106.serverTimer = false;
    ludoClock106.holdUntil111 = 0;
    ludoClock106.held115 = false;
    ludoClock106.heldEndsAt115 = 0;
  }
  var clockNodes110 = null; // 110: Knoten-Cache je Tick
  function ludoClockTick106() {
    if (!ludoClock106.endsAt || !document.querySelector) return;
    var nowTick111 = Date.now();
    // 115: Hold ist der echte Queue-Stand, nicht nur der
    // geplante Zeitstempel. Laeuft die Queue laenger
    // (Timer-Drosselung, spaeter Bot-Zug), bleibt der
    // Countdown auf vollen 10 s stehen und feuert nie
    // mitten in der Animation; erst der erste Tick nach
    // Queue-Ende startet die vollen 10 s.
    var queueBusy115 = typeof queueBusy111 === 'function' &&
      queueBusy111();
    var held111 = queueBusy115 || (ludoClock106.holdUntil111 &&
      nowTick111 < ludoClock106.holdUntil111);
    if (held111) {
      ludoClock106.held115 = true;
      ludoClock106.heldEndsAt115 = Math.max(
        ludoClock106.heldEndsAt115,
        nowTick111 + ludoClock106.limit * 1000);
      ludoClock106.endsAt = Math.max(ludoClock106.endsAt,
        ludoClock106.heldEndsAt115);
    } else if (ludoClock106.held115) {
      ludoClock106.held115 = false;
      ludoClock106.endsAt = nowTick111 +
        ludoClock106.limit * 1000;
      ludoClock106.heldEndsAt115 = ludoClock106.endsAt;
      ludoClock106.holdUntil111 = 0;
    }
    var leftMs = held111 ? ludoClock106.limit * 1000
      : ludoClock106.endsAt - nowTick111;
    var left = ludoCountdownLeft111(ludoClock106.endsAt,
      ludoClock106.holdUntil111, ludoClock106.limit, nowTick111);
    // 110: keine 3 querySelector je 100-ms-Tick mehr; Cache
    // wird verworfen, sobald ein Knoten aus dem DOM faellt.
    if (!clockNodes110 || !clockNodes110.num ||
        !clockNodes110.num.isConnected ||
        !clockNodes110.bar || !clockNodes110.bar.isConnected) {
      clockNodes110 = {
        num: document.querySelector('[data-ludo-countdown106]'),
        bar: document.querySelector('[data-ludo-countbar106]'),
        wrap: document.querySelector('[data-ludo-countwrap106]') };
    }
    var num = clockNodes110.num;
    var bar = clockNodes110.bar;
    var wrap = clockNodes110.wrap;
    if (num) setText(num, String(Math.ceil(left)));
    // 109: nur transform (scaleX), kein Layout je Tick.
    if (bar) bar.style.transform = 'scaleX(' +
      Math.max(0, Math.min(1, left / ludoClock106.limit)) + ')';
    if (wrap && wrap.classList)
      wrap.classList.toggle('urgent106', left <= 3 && leftMs > 0);
    if (!held111 && leftMs <= 0 &&
        ludoClock106.firedKey !== ludoClock106.key &&
        ludoClock106.onTimeout) {
      if (ludoClock106.onTimeout())
        ludoClock106.firedKey = ludoClock106.key;
    }
  }
  function ludoClockArm106(key, endsAt, limit, onTimeout,
      serverTimer, holdUntil111) {
    // 117: NaN-endsAt tickte nie (leftMs NaN, Timeout nie,
    // Anzeige NaN), Limit NaN/0/>10 brach Balken/Anzeige.
    endsAt = isFinite(Number(endsAt)) && Number(endsAt) > 0
      ? Number(endsAt) : 0;
    limit = isFinite(Number(limit)) && Number(limit) > 0
      ? Math.min(10, Number(limit)) : LUDO_TURN_SECONDS106;
    holdUntil111 = isFinite(Number(holdUntil111)) &&
      Number(holdUntil111) > 0 ? Number(holdUntil111) : 0;
    if (ludoClock106.key !== key) {
      ludoClock106.firedKey = ''; ludoClock106.polledKey = '';
      ludoClock106.held115 = false;
      ludoClock106.heldEndsAt115 = 0;
    }
    // 115: War dieser Zug in der Queue gehalten, darf ein
    // Re-Render/Poll mit Server-Deadline den Countdown
    // nicht wieder verkuerzen/springen lassen - volle
    // 10 s ab Queue-Ende bleiben (Server-Systemzug kommt
    // trotzdem per Poll, lokaler Timeout pollt nur).
    if (holdUntil111 && holdUntil111 > Date.now()) {
      ludoClock106.held115 = true;
      ludoClock106.heldEndsAt115 = Math.max(
        ludoClock106.heldEndsAt115,
        holdUntil111 + (limit || LUDO_TURN_SECONDS106) * 1000);
    }
    if (ludoClock106.heldEndsAt115)
      endsAt = Math.max(endsAt || 0,
        ludoClock106.heldEndsAt115);
    ludoClock106.key = key; ludoClock106.endsAt = endsAt;
    ludoClock106.limit = limit || LUDO_TURN_SECONDS106;
    ludoClock106.onTimeout = onTimeout;
    ludoClock106.serverTimer = !!serverTimer;
    ludoClock106.holdUntil111 = holdUntil111 || 0;
    if (endsAt && !ludoClock106.interval &&
        typeof setInterval === 'function')
      ludoClock106.interval = setInterval(ludoClockTick106, 100);
    if (!endsAt && ludoClock106.interval) {
      clearInterval(ludoClock106.interval);
      ludoClock106.interval = null;
    }
    return endsAt ? ludoCountdownLeft111(endsAt,
      ludoClock106.holdUntil111, ludoClock106.limit,
      Date.now()) : null;
  }
  // ---- Vollbild-Effekte: Scherben + Blitz (Canvas/DOM) ----
  var ludoFx106 = { raf: 0 };
  function ludoFxCleanup106(keepPreplace110) {
    if (funBubble109 && funBubble109.remove) funBubble109.remove();
    funBubble109 = null;
    if (funBubbleTimer109) clearTimeout(funBubbleTimer109);
    if (ludoFx106.raf && typeof cancelAnimationFrame === 'function')
      cancelAnimationFrame(ludoFx106.raf);
    ludoFx106.raf = 0;
    if (document.querySelectorAll) {
      document.querySelectorAll(
        // 155/KI17: Konfetti mit abraeumen (Abbruch/Ansicht-
        // wechsel liess es in den naechsten Schritt regnen).
        '.screen-shatter106,.blitz106,.screen-crack86,.confetti')
        .forEach(function (c) { if (c.remove) c.remove(); });
      // 110: vorgehaltene Figuren (Startfeld-Versatz) bei
      // Raumwechsel/Abbruch zuruecksetzen, sonst klebt eine
      // Figur versetzt auf dem Brett.
      // Nicht beim Scherben-Start (keepPreplace110): ein
      // schon vorgehaltener naechster Zug bliebe sonst nicht
      // am Startfeld stehen.
      if (!keepPreplace110)
        document.querySelectorAll('.ludo-token[data-preplaced110]')
          .forEach(function (t110) { clearPreplace110(t110); });
    }
  }
  // Ganzer Bildschirm zerbrechen: Risse vom Einschlagpunkt,
  // dann fallen die Scherben (Canvas, Vollbild, pointer-
  // events aus). Reduced Motion: nur statischer Riss.
  function screenShatter106(clientX, clientY) {
    if (!document.body || !document.createElement) return;
    ludoFxCleanup106(true);
    // 117: NaN/Riesen-Viewport = NaN-Scherben/Riesen-Canvas
    var w = Math.max(200, Math.min(4096,
      Number(window.innerWidth) || 360));
    var h = Math.max(200, Math.min(4096,
      Number(window.innerHeight) || 640));
    var ix = isFinite(Number(clientX)) && clientX != null
      ? Math.max(0, Math.min(w, Number(clientX))) : w / 2;
    var iy = isFinite(Number(clientY)) && clientY != null
      ? Math.max(0, Math.min(h, Number(clientY))) : h / 2;
    if (reducedMotion()) {
      var crack = document.createElement('span');
      crack.className = 'screen-crack86 reduced106';
      crack.setAttribute('aria-hidden', 'true');
      crack.innerHTML = '<svg viewBox="0 0 100 100" preserveAspectRatio="none"><path d="M50 50 L50 2 M50 50 L88 10 M50 50 L99 46 M50 50 L84 90 M50 50 L47 99 M50 50 L12 86 M50 50 L1 44 M50 50 L16 10 M37 29 L63 27 L72 44 L59 63 L39 65 L29 45 Z"/></svg>';
      document.body.appendChild(crack);
      ludoAnimTimers85.push(setTimeout(function () {
        if (crack.remove) crack.remove(); }, 700));
      return;
    }
    var canvas = document.createElement('canvas');
    canvas.className = 'screen-shatter106';
    canvas.setAttribute('aria-hidden', 'true');
    var dpr = Math.max(0.5, Math.min(1.5,
      Number(window.devicePixelRatio) || 1)); // 109/117
    canvas.width = Math.round(w * dpr);
    canvas.height = Math.round(h * dpr);
    document.body.appendChild(canvas);
    var ctx = canvas.getContext && canvas.getContext('2d');
    if (!ctx) { canvas.remove(); return; }
    ctx.scale(dpr, dpr);
    var count = w < 520 ? 72 : 96, shards = [];
    for (var i = 0; i < count; i++) {
      var sx = Math.random() * w, sy = Math.random() * h;
      var dx = sx - ix, dy = sy - iy;
      var dist = Math.max(24, Math.hypot(dx, dy));
      var r = 14 + Math.random() * 46, pts = [], n = 5 +
        Math.floor(Math.random() * 3);
      for (var k = 0; k < n; k++) {
        var ang = k / n * Math.PI * 2 + Math.random() * 0.5;
        var rr = r * (0.55 + Math.random() * 0.6);
        pts.push([Math.cos(ang) * rr, Math.sin(ang) * rr]);
      }
      shards.push({ x: sx, y: sy, pts: pts,
        vx: dx / dist * (30 + Math.random() * 130),
        vy: dy / dist * (20 + Math.random() * 70) - 30,
        rot: Math.random() * Math.PI, vr: (Math.random() - 0.5) * 7,
        fill: 'hsla(' + (205 + Math.random() * 45) +
          ',85%,82%,0.46)' });
    }
    var cracks = [];
    for (var c = 0; c < 14; c++) {
      var ca = c / 14 * Math.PI * 2 + Math.random() * 0.3;
      cracks.push([ix + Math.cos(ca) * Math.max(w, h),
        iy + Math.sin(ca) * Math.max(w, h)]);
    }
    var start = performance.now(), DUR = 1500, last = start;
    // 118: harte Deadline - bei Frame-Drop/Hintergrund
    // blieb das Scherben-Canvas sonst in den Jubel stehen
    // (Animationen nie zeitgleich).
    ludoAnimTimers85.push(setTimeout(function () {
      if (canvas.remove) canvas.remove();
    }, DUR));
    function frame(now) {
      var t = (now - start) / DUR;
      var dt = Math.min(0.05, (now - last) / 1000); last = now;
      ctx.clearRect(0, 0, w, h);
      if (t >= 1 || !canvas.isConnected) {
        ludoFx106.raf = 0;
        if (canvas.remove) canvas.remove();
        return;
      }
      // Riss-Linien zuerst, dann Scherben mit Schwerkraft.
      if (t < 0.45) {
        ctx.strokeStyle = 'rgba(255,255,255,' +
          (0.9 * (1 - t / 0.45)) + ')';
        ctx.lineWidth = 1.4;
        var crackF110 = Math.min(1, t * 4);
        for (var ci110 = 0; ci110 < cracks.length; ci110++) {
          var end110 = cracks[ci110];
          ctx.beginPath(); ctx.moveTo(ix, iy);
          ctx.lineTo(ix + (end110[0] - ix) * crackF110,
            iy + (end110[1] - iy) * crackF110);
          ctx.stroke();
        }
      }
      var alpha = t < 0.55 ? 0.92 : 0.92 * (1 - (t - 0.55) / 0.45);
      // 109: Farben vorgerechnet, Alpha ueber globalAlpha
      // statt String-Allokation je Scherbe/Frame.
      ctx.globalAlpha = alpha;
      ctx.strokeStyle = '#ffffff';
      ctx.lineWidth = 1.1;
      // 110: for-Schleifen statt forEach-Closures je Frame.
      for (var shi110 = 0; shi110 < shards.length; shi110++) {
        var sh = shards[shi110];
        if (t > 0.08) {
          sh.vy += 1500 * dt; sh.x += sh.vx * dt;
          sh.y += sh.vy * dt; sh.rot += sh.vr * dt;
        }
        ctx.save(); ctx.translate(sh.x, sh.y); ctx.rotate(sh.rot);
        ctx.beginPath();
        for (var pi3 = 0; pi3 < sh.pts.length; pi3++) {
          var pt110 = sh.pts[pi3];
          if (pi3 === 0) ctx.moveTo(pt110[0], pt110[1]);
          else ctx.lineTo(pt110[0], pt110[1]);
        }
        ctx.closePath();
        ctx.fillStyle = sh.fill;
        ctx.fill();
        ctx.stroke(); ctx.restore();
      }
      ctx.globalAlpha = 1;
      ludoFx106.raf = requestAnimationFrame(frame);
    }
    ludoFx106.raf = requestAnimationFrame(frame);
  }
  // Blitz trifft eine Figur: erst Vollbild-Blitz + Bolt
  // (Phase 'bolt'), ERST DANACH fliegt sie im Bogen nach
  // Hause (Phase 'fly', WAAPI). Snapshot 107: die Queue
  // ruft beide Phasen strikt nacheinander auf, nie zugleich.
  // Ohne Phase (alter Aufruf) laufen beide wie bisher.
  function blitzStrike106(box, seat, tokenIdx, pi, fromPos, phase107) {
    // 118: kaputte Figur/Position = kein Geister-Blitz
    if (!Number.isInteger(tokenIdx) || tokenIdx < 0 ||
        tokenIdx > 3) return;
    pi = Number.isInteger(pi) && pi >= 0 && pi <= 3 ? pi : 0;
    var tok = box && box.querySelector
      ? box.querySelector('.ludo-token[data-seat="' +
          selAttr(seat) + '"][data-token="' + tokenIdx + '"]')
      : null;
    if (!document.body || !document.createElement) return;
    // 117: NaN-Viewport/Rect = Blitz-Polygon NaN (unsichtbar)
    var w = Math.max(200, Math.min(4096,
      Number(window.innerWidth) || 360));
    var h = Math.max(200, Math.min(4096,
      Number(window.innerHeight) || 640));
    var cx = w / 2, cy = h / 2;
    if (tok && tok.getBoundingClientRect) {
      var rect = tok.getBoundingClientRect();
      if (isFinite(rect.left) && isFinite(rect.width))
        cx = rect.left + rect.width / 2;
      if (isFinite(rect.top) && isFinite(rect.height))
        cy = rect.top + rect.height / 2;
    }
    cx = Math.max(0, Math.min(w, cx));
    cy = Math.max(0, Math.min(h, cy));
    if (phase107 !== 'fly' && !reducedMotion()) {
      var bolt = document.createElement('span');
      bolt.className = 'blitz106';
      bolt.setAttribute('aria-hidden', 'true');
      var bx = cx / w * 100, by = cy / h * 100;
      var midX = bx + (Math.random() * 10 - 5);
      bolt.innerHTML = '<svg viewBox="0 0 100 100" preserveAspectRatio="none">' +
        '<polygon points="' + (bx + 3) + ',0 ' + (midX - 2) + ',' +
        (by * 0.45) + ' ' + (midX + 2.5) + ',' + (by * 0.45) + ' ' +
        (bx - 2) + ',' + by + ' ' + (bx + 4.5) + ',' + (by * 0.55) +
        ' ' + (bx + 0.5) + ',' + (by * 0.55) + '"/></svg>';
      document.body.appendChild(bolt);
      ludoAnimTimers85.push(setTimeout(function () {
        if (bolt.remove) bolt.remove(); }, 650));
    }
    if (!tok || phase107 === 'bolt') return;
    // 153/KI21: Reduced = keine Blitz-Pose/Tumble und kein
    // 60-ms-Klassen-Timer in den naechsten Queue-Schritt.
    if (reducedMotion()) return;
    tok.classList.add('blitz-hit106');
    var pawn = tok.querySelector && tok.querySelector('.pawn3d');
    if (pawn) pawn.classList.add('tumble');
    if (!reducedMotion() &&
        Number.isInteger(fromPos) && fromPos >= 0) {
      // 109: Flug nur transform (kein left/top-Layout).
      animateTokenPath109(tok,
        [ludoPct(ludoXY(pi, fromPos, tokenIdx)),
         ludoPct(ludoXY(pi, -1, tokenIdx))], 1050, 'fly');
    }
    ludoAnimTimers85.push(setTimeout(function () {
      tok.classList.remove('blitz-hit106');
      if (pawn) pawn.classList.remove('tumble');
    }, phase107 === 'fly' ? 1050 : 1450)); // 153/KI21 s. oben
  }
  function reducedMotion() {
    // 155/KI17: eingefrorener Queue-Stand (s. enqueueDom107)
    if (typeof reducedOverride155 !== 'undefined' &&
        reducedOverride155 != null)
      return reducedOverride155;
    return window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  }
  function boardControls(label) {
    return '<div class="boardctl board-viewctl" aria-label="Ansicht ' + esc(label) + '">' +
      '<span class="viewtoggle" role="group" aria-label="Ansicht wählen: 3D von oben oder 2D von oben">' +
      '<button type="button" class="detailbtn viewbtn' + (boardViewMode === '3d' ? ' on' : '') +
      '" data-board-view="3d" data-focus-key="board-view-3d" aria-pressed="' + (boardViewMode === '3d') +
      '">🧊 3D von oben</button>' +
      '<button type="button" class="detailbtn viewbtn' + (boardViewMode === '2d' ? ' on' : '') +
      '" data-board-view="2d" data-focus-key="board-view-2d" aria-pressed="' + (boardViewMode === '2d') +
      '">⬜ 2D von oben</button></span>' +
      '<label>Zoom <input type="range" min="80" max="130" step="5" value="' +
      Math.round(boardView.zoom * 100) + '" data-board="zoom" data-focus-key="board-zoom" aria-label="Brett-Zoom"></label>' +
      '<button type="button" class="detailbtn" data-board-reset="1" data-focus-key="board-reset">Ansicht zurück</button>' +
      '<span data-board-viewhint="1">' + (boardViewMode === '3d'
        ? 'Ziehen = Neigung · 2 Finger = Zoom'
        : '2 Finger = Zoom') + '</span></div>';
  }
  // 153/KI20+KI21 Vibration nur Opt-in, EIN Schalter fuer
  // Wuerfel-Landung (KI20) und Arschtritt/Blitz/Landung
  // (KI21, sequentiell am Queue-Schritt): Standard AUS,
  // Toolbar schaltet. Kanonischer Key flivanto-dice-vibration
  // (mensch3d-Modul liest ihn), KI21-Key wird mitgefuehrt/
  // mitgeschrieben, damit ein gesetztes Opt-in nicht verloren
  // geht. Kein Vibrieren bei Reduced Motion/versteckter Seite.
  function diceVibrationOn() {
    try { return localStorage.getItem(
        'flivanto-dice-vibration') === '1' ||
      localStorage.getItem('flivanto-ludo-vibrate153') === '1'; }
    catch (e) { return false; }
  }
  function setDiceVibration153(on153) {
    try {
      localStorage.setItem('flivanto-dice-vibration',
        on153 ? '1' : '0');
      localStorage.setItem('flivanto-ludo-vibrate153',
        on153 ? '1' : '0');
    } catch (e) {}
  }
  function diceVibrate(pattern) {
    if (!diceVibrationOn() || reducedMotion() ||
        !navigator.vibrate || document.hidden)
      return false;
    try { return navigator.vibrate(pattern) !== false; }
    catch (e) { return false; }
  }
  // 155/KI17: Queue-Abbruch (Raum/Ansicht) loest onDone-
  // Endposen aus - ihre Landungs-Vibration ist ein Geist
  // im neuen Raum/der neuen Ansicht. Kurz sperren.
  var ludoBuzzSuppress155 = 0;
  function ludoBuzz153(kind153) {
    if (Date.now() < ludoBuzzSuppress155) return false;
    return diceVibrate(kind153 === 'kick' ? [45, 35, 90]
      : kind153 === 'blitz' ? [85, 45, 85] : [28]);
  }
  function ludoViewControls() {
    var vibOn153 = diceVibrationOn();
    var vibCan153 = !!navigator.vibrate;
    return '<div class="boardctl ludo-viewctl ludo-toolbar-compact ludo-toolbar153" role="toolbar" aria-label="Mensch Toolbar: Ansicht, Zoom, Vibration">' +
      '<span class="viewtoggle" role="group" aria-label="Ansicht wählen: 3D von oben oder 2D von oben">' +
      '<button type="button" class="detailbtn viewbtn' + (ludoViewMode === '3d' ? ' on' : '') +
      '" data-ludo-view="3d" data-focus-key="ludo-view-3d" aria-pressed="' + (ludoViewMode === '3d') +
      '">🧊 UE5-3D</button>' +
      '<button type="button" class="detailbtn viewbtn' + (ludoViewMode === '2d' ? ' on' : '') +
      '" data-ludo-view="2d" data-focus-key="ludo-view-2d" aria-pressed="' + (ludoViewMode === '2d') +
      '">⬜ 2D von oben</button></span>' +
      '<label>Zoom <input type="range" min="80" max="130" step="5" value="' +
      Math.round(ludoZoom * 100) + '" data-ludo-zoom="1" data-focus-key="ludo-zoom" aria-label="Brett-Zoom"></label>' +
      '<button type="button" class="detailbtn" data-board-reset="1" data-focus-key="board-reset" aria-label="Ansicht zurücksetzen" title="Ansicht zurück">↺</button>' +
      '<button type="button" class="detailbtn' +
      (vibOn153 ? ' on' : '') +
      '" data-ludo-vibration="1" data-ludo-vibrate153="1" data-focus-key="ludo-vibration" aria-pressed="' +
      vibOn153 + '"' + (vibCan153 ? '' : ' disabled') +
      ' aria-label="Vibration bei Würfel-Landen, Arschtritt, Blitz und Landung ' +
      (vibCan153 ? (vibOn153 ? 'aus' : 'an') +
        'schalten' : 'auf diesem Gerät nicht möglich') +
      '" title="' + (vibCan153
        ? 'Vibration bei Würfel-Landen, Arschtritt, Blitz und Landung'
        : 'Gerät kann keine Vibration') + '">📳 Vibration ' +
      (vibOn153 ? 'an' : 'aus') + '</button>' +
      '<span data-ludo-viewhint="1">' + ludoViewHint107() + '</span></div>';
  }
  function ludoViewHint107() {
    if (ludoViewMode !== '3d') return '2 Finger = Zoom';
    return mensch3d120 && mensch3d120.supported()
      ? 'Würfel Mitte antippen · Ziehen = Neigung'
      : 'WebGL fehlt – 3D/CSS-Fallback';
  }
  function boardWrap(inner, label, kind, overlay109) {
    if (kind === 'ludo') {
      return ludoViewControls() +
        '<div class="board3d-scene view-' + ludoViewMode + '" data-view-kind="ludo">' +
        '<div class="mensch3d153-wrap mensch3d152-wrap mensch3d148-wrap mensch3d147-wrap mensch3d146-wrap mensch3d145-wrap mensch3d144-wrap mensch3d143-wrap mensch3d142-wrap mensch3d141-wrap mensch3d140-wrap mensch3d139-wrap mensch3d138-wrap mensch3d137-wrap mensch3d134-wrap mensch3d133-wrap mensch3d132-wrap mensch3d130-wrap mensch3d129-wrap mensch3d128-wrap mensch3d125-wrap mensch3d124-wrap mensch3d123-wrap mensch3d122-wrap mensch3d121-wrap mensch3d120-wrap mensch3d119-wrap mensch3d118-wrap mensch3d117-wrap mensch3d116-wrap mensch3d115-wrap mensch3d114-wrap mensch3d113-wrap" data-mensch3d153="1" data-mensch3d152="1" data-mensch3d148="1" data-mensch3d147="1" data-mensch3d146="1" data-mensch3d145="1" data-mensch3d144="1" data-mensch3d143="1" data-mensch3d142="1" data-mensch3d141="1" data-mensch3d140="1" data-mensch3d139="1" data-mensch3d138="1" data-mensch3d137="1" data-mensch3d134="1" data-mensch3d133="1" data-mensch3d132="1" data-mensch3d130="1" data-mensch3d129="1" data-mensch3d128="1" data-mensch3d125="1" data-mensch3d124="1" data-mensch3d123="1" data-mensch3d122="1" data-mensch3d121="1" data-mensch3d120="1" data-mensch3d119="1" data-mensch3d118="1" data-mensch3d117="1" data-mensch3d116="1" data-mensch3d115="1" data-mensch3d114="1" data-mensch3d113="1" aria-hidden="true"></div>' +
        '<div class="board3d view-' + ludoViewMode + '" data-board3d="1" style="--tilt:' +
        (ludoViewMode === '3d' ? ludoTilt : 0) + 'deg;transform:' + ludoTransform() + '">' +
        inner + '</div>' + (overlay109 || '') + '</div>';
    }
    return boardControls(label) +
      '<div class="board3d-scene view-' + boardViewMode + '" data-view-kind="generic">' +
      '<div class="board3d view-' + boardViewMode + '" data-board3d="1" style="--tilt:' +
      (boardViewMode === '3d' ? boardView.tilt : 0) + 'deg;transform:' +
      boardTransform() + '">' + inner + '</div></div>';
  }
  // Ansicht am vorhandenen DOM anwenden (kein Neuaufbau).
  function applyLudoView(box) {
    ludoTilt = Math.max(16, Math.min(42, ludoTilt));
    ludoZoom = Math.max(0.8, Math.min(1.3, ludoZoom));
    var scene = box.querySelector('[data-view-kind="ludo"]');
    var b = box.querySelector('[data-board3d]');
    if (scene) {
      scene.classList.toggle('view-3d', ludoViewMode === '3d');
      scene.classList.toggle('view-2d', ludoViewMode === '2d');
    }
    if (b) {
      b.classList.toggle('view-3d', ludoViewMode === '3d');
      b.classList.toggle('view-2d', ludoViewMode === '2d');
      b.style.setProperty('--tilt', (ludoViewMode === '3d' ? ludoTilt : 0) + 'deg');
      b.style.transform = ludoTransform();
    }
    box.querySelectorAll('[data-ludo-view]').forEach(function (btn) {
      var on = btn.dataset.ludoView === ludoViewMode;
      btn.classList.toggle('on', on);
      btn.setAttribute('aria-pressed', String(on));
    });
    var z = box.querySelector('[data-ludo-zoom]');
    if (z && document.activeElement !== z) z.value = Math.round(ludoZoom * 100);
    var hint = box.querySelector('[data-ludo-viewhint]');
    if (hint) setText(hint, ludoViewHint107());
    if (mensch3d120) mensch3d120.setView({ mode: ludoViewMode,
      tilt: ludoTilt, zoom: ludoZoom, panX: ludoPanX, panY: ludoPanY });
  }
  function setLudoViewMode(mode, box) {
    if (mode !== '3d' && mode !== '2d') return;
    if (mode === ludoViewMode) {
      if (box) applyLudoView(box);
      return;
    }
    // 155/KI17: Ansichtwechsel mitten in der Sequenz darf
    // DOM- und WebGL-Queue nicht parallel laufen lassen
    // (2D->3D: DOM-FX feuerte weiter, Canvas stand schon
    // am Endstand; 3D->2D umgekehrt). Laufende Sequenz
    // ehrlich abbrechen: Endposen, FX/WAAPI/Klassen weg,
    // beide Ansichten zeigen danach denselben Endstand.
    // Sperre/Countdown laufen bis zum geplanten Queue-Ende
    // weiter (kein frueherer Zug, 10 s erst danach).
    ludoBuzzSuppress155 = Date.now() + 1000;
    if (animQ107) animQ107.clear();
    ludoFxCleanup106();
    if (typeof cancelCenterDieRoll137 === 'function')
      cancelCenterDieRoll137(document);
    if (document.querySelectorAll) {
      document.querySelectorAll('.ludo-token')
        .forEach(function (tok155) {
          if (tok155.classList) tok155.classList.remove(
            'hopping', 'entering', 'captured', 'kicking106',
            'blitz-hit106', 'grabbing85');
          var pawn155 = tok155.querySelector &&
            tok155.querySelector('.pawn3d');
          if (pawn155 && pawn155.classList)
            pawn155.classList.remove('hop', 'tumble', 'cheer');
          clearPreplace110(tok155);
        });
      document.querySelectorAll('.ludo-board.crack-shake85')
        .forEach(function (b155) {
          b155.classList.remove('crack-shake85'); });
    }
    ludoViewMode = mode;
    try { localStorage.setItem('flivanto-ludo-view', mode); } catch (e) {}
    if (box) applyLudoView(box); // nur Klasse/Transform, kein Flackern
    if (typeof currentRoom !== 'undefined' && currentRoom &&
        currentRoom.gameType === 'ludo' &&
        typeof renderRoom === 'function') renderRoom();
  }
  function applyBoardView(box) {
    var scene = box.querySelector('.board3d-scene');
    if (scene && scene.dataset.viewKind === 'ludo') { applyLudoView(box); return; }
    boardView.tilt = Math.max(16, Math.min(42, boardView.tilt));
    boardView.zoom = Math.max(0.8, Math.min(1.3, boardView.zoom));
    if (scene) {
      scene.classList.toggle('view-3d', boardViewMode === '3d');
      scene.classList.toggle('view-2d', boardViewMode === '2d');
    }
    var b = box.querySelector('[data-board3d]');
    if (b) {
      b.classList.toggle('view-3d', boardViewMode === '3d');
      b.classList.toggle('view-2d', boardViewMode === '2d');
      b.style.setProperty('--tilt',
        (boardViewMode === '3d' ? boardView.tilt : 0) + 'deg');
      b.style.transform = boardTransform();
    }
    box.querySelectorAll('[data-board-view]').forEach(function (btn) {
      var on = btn.dataset.boardView === boardViewMode;
      btn.classList.toggle('on', on);
      btn.setAttribute('aria-pressed', String(on));
    });
    var hint = box.querySelector('[data-board-viewhint]');
    if (hint) setText(hint, boardViewMode === '3d'
      ? 'Ziehen = Neigung · 2 Finger = Zoom'
      : '2 Finger = Zoom');
    box.querySelectorAll('[data-board]').forEach(function (r) {
      if (document.activeElement !== r)
        r.value = r.dataset.board === 'zoom'
          ? Math.round(boardView.zoom * 100) : boardView[r.dataset.board];
    });
  }
  function setBoardViewMode(mode, box) {
    if (mode !== '3d' && mode !== '2d') return;
    boardViewMode = mode;
    try { localStorage.setItem('flivanto-board-view', mode); } catch (e) {}
    if (box) applyBoardView(box); // nur Klasse/Transform, kein Flackern
  }
  // 3D-Würfel: Ergebnis immer vom Server, Animation nur Anzeige.
  // [rotateX, rotateY] je Augenzahl; Gegenseiten ergeben 7.
  var DICE_ROT = { 1: [0, 0], 2: [-90, 0], 3: [0, -90],
    4: [0, 90], 5: [90, 0], 6: [0, 180] };
  // Snapshot 104: Wuerfel-Augen als CSS-Punkte statt
  // Glyphen U+2680-2685 (fehlen in Handy-Fonts = Tofu,
  // Wuerfel unlesbar). Positionen im 3x3-Raster, Farbe
  // = currentColor (Spielerfarbe/Kontrast wie vorher).
  // (127: Definition steht frueh bei kniffelPreview,
  // s. o. - hier nur noch die Funktion.)
  function dicePips104(v) {
    var on = (DICE_PIP_POS104 && DICE_PIP_POS104[v]) || [];
    var cells = '';
    for (var i = 0; i < 9; i++)
      cells += '<span class="dice-pip' +
        (on.indexOf(i) >= 0 ? ' on' : '') + '"></span>';
    return '<span class="dice-pips" aria-hidden="true">' + cells + '</span>';
  }
  // Snapshot 58: Wuerfel in Spielerfarbe (Rot/Blau/Gruen/Gelb).
  // colorIdx = Spieler-Index; Gelb bekommt dunkle Augen (Kontrast).
  // Snapshot 85: Wuerfel-Animation echt neu starten + immer
  // wieder entfernen. Vorher setzten Tipp-Wurf (Mensch/
  // Kniffel) 'rolling' ohne Entfernen; bei Sendefehler blieb
  // die Klasse stehen (Morph behaelt sie), und der naechste
  // Wurf startete keine Animation mehr, weil classList.add
  // auf einer vorhandenen Klasse nichts neu startet. Auch
  // das Ergebnis rollt jetzt sichtbar neu statt Rest-Klasse.
  function restartRolling85(el) {
    if (!el || !el.classList) return;
    // Snapshot 106: wie ein echter Wuerfel - hochwerfen,
    // in der Luft drehen, aufkommen, abfedern, Ergebnis
    // (Server-Wert) liegt oben. WAAPI statt starrer CSS-
    // Keyframes, Endlage exakt die Server-Augenzahl.
    if (el._rollAnim106) { try { el._rollAnim106.cancel(); } catch (e) {} }
    // 109: kein Reflow (void offsetWidth) mehr - WAAPI startet
    // die Drehung selbst neu, CSS-Animation ist aus (CSS109),
    // 'rolling' steuert nur will-change/Schatten.
    el.classList.add('rolling');
    var scene106 = el.parentElement;
    if (scene106 && scene106.classList)
      scene106.classList.add('dice-rolling106');
    el.dataset.rollingUntil106 = String(Date.now() + 980);
    // 117: alter Timer (onfinish+setTimeout doppelt) darf
    // einen neueren Roll nicht vorzeitig beenden.
    var rollGen117 = (el._rollGen117 || 0) + 1;
    el._rollGen117 = rollGen117;
    function done106() {
      if (el._rollGen117 !== rollGen117) return;
      if (el.classList) el.classList.remove('rolling');
      if (scene106 && scene106.classList)
        scene106.classList.remove('dice-rolling106');
      if (el.dataset) delete el.dataset.rollingUntil106;
      el._rollAnim106 = null;
    }
    var endX = Number(el.dataset && el.dataset.endX106);
    var endY = Number(el.dataset && el.dataset.endY106);
    if (!reducedMotion() && el.animate &&
        isFinite(endX) && isFinite(endY)) {
      var kf106 = function (y, x, yy, sc, off) {
        return { transform: 'translateY(' + y + 'px) rotateX(' +
          x + 'deg) rotateY(' + yy + 'deg) scale(' + sc + ')',
          offset: off };
      };
      el._rollAnim106 = el.animate([
        kf106(0, 0, 0, 1, 0),
        kf106(-36, endX * 0.32, endY * 0.26, 1.09, 0.2),
        kf106(0, endX * 0.62, endY * 0.58, 0.95, 0.44),
        kf106(-17, endX * 0.84, endY * 0.82, 1.04, 0.62),
        kf106(0, endX * 0.96, endY * 0.96, 0.98, 0.8),
        kf106(-5, endX, endY, 1.01, 0.9),
        kf106(0, endX, endY, 1, 1)
      ], { duration: 980, easing: 'cubic-bezier(.2,.7,.3,1)',
        fill: 'forwards' });
      if (el._rollAnim106)
        el._rollAnim106.onfinish = done106;
      // 110: endet mit dem Wuerfel-Schritt (980), nicht
      // 70 ms in den Hopfen hinein (will-change/Klasse).
      setTimeout(done106, 980);
    } else {
      setTimeout(done106, reducedMotion() ? 60 : 980);
    }
  }
  // 137: Lokaler Fallback-Roll (ohne mensch3d-Modul) ist
  // abbrechbar. Registry am Center-Knoten: Timer, WAAPI,
  // Funken, Knock-Figuren. Cancel raeumt ALLES (Klassen,
  // Scene-Schatten, rollingUntil, Knock-Generationen),
  // damit Raumwechsel/Neustart kein Geist-Umwerfen und
  // keine Sperre in den neuen Raum traegt. Figuren stehen
  // dabei exakt auf ihrem Feld (left/top nie angefasst).
  function cancelCenterDieRoll137(root137) {
    if (!root137 || !root137.querySelectorAll) return;
    root137.querySelectorAll('.ludo-center-die149,.ludo-center-die148,.ludo-center-die147,.ludo-center-die146,.ludo-center-die145,.ludo-center-die144,.ludo-center-die143,' +
        '.ludo-center-die142,.ludo-center-die141,' +
      '.ludo-center-die140,.ludo-center-die139,' +
      '.ludo-center-die138,.ludo-center-die137,' +
      '.ludo-center-die135,' +
      '.ludo-center-die134,' +
      '.ludo-center-die130,.ludo-center-die129')
      .forEach(function (c137) {
        (c137._dieRollTimers137 || []).forEach(function (t137) {
          clearTimeout(t137); });
        c137._dieRollTimers137 = [];
        [c137._dieRoll130, c137._dieRollAnim137,
          c137._settle137].forEach(function (a137) {
          if (a137) try { a137.cancel(); } catch (e137) {} });
        c137._dieRoll130 = null; c137._dieRollAnim137 = null;
        c137._settle137 = null;
        (c137._dieSparks137 || []).forEach(function (sp137) {
          if (sp137.parentNode)
            sp137.parentNode.removeChild(sp137); });
        c137._dieSparks137 = [];
        (c137._dieKnockToks137 || []).forEach(function (tok137) {
          tok137._knock130Gen =
            (tok137._knock130Gen || 0) + 1;
          tok137._knock133Gen =
            (tok137._knock133Gen || 0) + 1;
          if (tok137.classList) {
            tok137.classList.remove('dice-knocked149','dice-knocked148','dice-knocked147','dice-knocked146','dice-knocked145','dice-knocked144','dice-knocked143','dice-knocked142','dice-knocked141');
            tok137.classList.remove('dice-knocked140');
            tok137.classList.remove('dice-knocked139');
            tok137.classList.remove('dice-knocked134');
            tok137.classList.remove('dice-knocked130');
            tok137.classList.remove('dice-knocked129');
          }
          if (tok137.style && tok137.style.removeProperty) {
            tok137.style.removeProperty('--knock149-delay'); tok137.style.removeProperty('--knock148-delay'); tok137.style.removeProperty('--knock147-delay'); tok137.style.removeProperty('--knock146-delay'); tok137.style.removeProperty('--knock145-delay'); tok137.style.removeProperty('--knock144-delay'); tok137.style.removeProperty('--knock143-delay'); tok137.style.removeProperty('--knock142-delay'); tok137.style.removeProperty('--knock141-delay');
            tok137.style.removeProperty('--knock140-delay');
            tok137.style.removeProperty('--knock139-delay');
            tok137.style.removeProperty('--knock130-delay');
          }
        });
        c137._dieKnockToks137 = [];
        if (c137.classList) {
          c137.classList.remove('dice-rolling149','dice-rolling148','dice-rolling147','dice-rolling146','dice-rolling145','dice-rolling144','dice-rolling143','dice-rolling142','dice-rolling141');
          c137.classList.remove('dice-rolling140');
          c137.classList.remove('dice-rolling139');
          c137.classList.remove('dice-rolling134');
          c137.classList.remove('dice-rolling137');
          c137.classList.remove('dice-rolling138');
        }
        var die137 = c137.querySelector &&
          c137.querySelector('.dice3d');
        if (die137) {
          die137._rollGen117 = (die137._rollGen117 || 0) + 1;
          if (die137.classList) die137.classList.remove('rolling');
          if (die137.dataset) delete die137.dataset.rollingUntil106;
          die137._rollAnim106 = null;
          var scene137 = die137.parentElement;
          if (scene137 && scene137.classList) {
            scene137.classList.remove('dice-rolling106');
            scene137.classList.remove('magic-die-bounce');
          }
          if (c137._dieShadow153 &&
              c137._dieShadow153.parentNode)
            c137._dieShadow153.parentNode.removeChild(
              c137._dieShadow153);
          c137._dieShadow153 = null;
          if (scene137) scene137._settle133 = null;
        }
      });
  }
  // 134 (KI1): Zauber-Wuerfel ROLLT RICHTIG gerade ueber
  // das Brett, NICHT kreisen/orbiten/zigzag/huepfen:
  // EINE gerade Linie Brettmitte -> Brettseite -> auf
  // exakt derselben Linie zurueck in die Mitte. Dreh-
  // achse senkrecht zur Fahrt, Winkel = Weg/20px (halbe
  // 40px-Wuerfelbreite, Rollen ohne Rutschen), Augen
  // wechseln ueber echte Nachbarflaechen, Landung in
  // der Mitte mit Ergebnis klar + Settle-Puls.
  // Fahrt 720ms (360 hin + 360 zurueck, Ease-in-out je
  // Bein: steht kurz am Umkehrpunkt) + Settle 260ms =
  // 980ms Wuerfel-Queue-Schritt, strikt vor Hopfen/
  // Arschtritt/Scherben/Blitz/Spruch. Figuren im Weg
  // fallen auf Hin- UND Rueckweg je 240ms um und stehen
  // exakt auf demselben Feld wieder auf (left/top/
  // Spielstand unveraendert), Ende <=960ms.
  // Normalfall: mensch3d134.rollCenterDie134 (derselbe
  // Plan wie 3D, auch fuer Live-Queue exportiert).
  // Nur wenn das Modul fehlt: lokaler Fallback unten
  // mit identischer Linie/Zeit/Drehung. Reduced Motion:
  // kein Rollen/Umwerfen, Ergebnis steht klar.
  function diceRollOverBoard134(box) {
    // 138: Modul-Fail (false: kein Mitte-Knoten/WAAPI-
    // Fehler) darf nicht "gar kein Roll" heissen - dann
    // lokaler Fallback unten, gleiche Linie/Zeit. Vorher
    // gab das blinde return false den Roll einfach auf.
    var rolled138 = false;
    if (mensch3d120 && mensch3d120.rollCenterDie149)
      rolled138 = mensch3d120.rollCenterDie149(box,
        { reduced: reducedMotion() });
    else if (mensch3d120 && mensch3d120.rollCenterDie148)
      rolled138 = mensch3d120.rollCenterDie148(box,
        { reduced: reducedMotion() });
    else if (mensch3d120 && mensch3d120.rollCenterDie147)
      rolled138 = mensch3d120.rollCenterDie147(box,
        { reduced: reducedMotion() });
    else if (mensch3d120 && mensch3d120.rollCenterDie146)
      rolled138 = mensch3d120.rollCenterDie146(box,
        { reduced: reducedMotion() });
    else if (mensch3d120 && mensch3d120.rollCenterDie145)
      rolled138 = mensch3d120.rollCenterDie145(box,
        { reduced: reducedMotion() });
    else if (mensch3d120 && mensch3d120.rollCenterDie144)
      rolled138 = mensch3d120.rollCenterDie144(box,
        { reduced: reducedMotion() });
    else if (mensch3d120 && mensch3d120.rollCenterDie142)
      rolled138 = mensch3d120.rollCenterDie142(box,
        { reduced: reducedMotion() });
    else if (mensch3d120 && mensch3d120.rollCenterDie141)
      rolled138 = mensch3d120.rollCenterDie141(box,
        { reduced: reducedMotion() });
    else if (mensch3d120 && mensch3d120.rollCenterDie140)
      rolled138 = mensch3d120.rollCenterDie140(box,
        { reduced: reducedMotion() });
    else if (mensch3d120 && mensch3d120.rollCenterDie139)
      rolled138 = mensch3d120.rollCenterDie139(box,
        { reduced: reducedMotion() });
    else if (mensch3d120 && mensch3d120.rollCenterDie138)
      rolled138 = mensch3d120.rollCenterDie138(box,
        { reduced: reducedMotion() });
    else if (mensch3d120 && mensch3d120.rollCenterDie137)
      rolled138 = mensch3d120.rollCenterDie137(box,
        { reduced: reducedMotion() });
    else if (mensch3d120 && mensch3d120.rollCenterDie135)
      rolled138 = mensch3d120.rollCenterDie135(box,
        { reduced: reducedMotion() });
    else if (mensch3d120 && mensch3d120.rollCenterDie134)
      rolled138 = mensch3d120.rollCenterDie134(box,
        { reduced: reducedMotion() });
    else if (mensch3d120 && mensch3d120.rollCenterDie133)
      rolled138 = mensch3d120.rollCenterDie133(box,
        { reduced: reducedMotion() });
    if (rolled138) return true;
    var center134 = box && box.querySelector(
      '.ludo-center-die149,.ludo-center-die148,.ludo-center-die147,.ludo-center-die146,.ludo-center-die145,.ludo-center-die144,.ludo-center-die143,.ludo-center-die142,' +
      '.ludo-center-die141,.ludo-center-die140,' +
      '.ludo-center-die139,.ludo-center-die138,' +
      '.ludo-center-die137,.ludo-center-die135,' +
      '.ludo-center-die134,.ludo-center-die130,' +
      '.ludo-center-die129');
    var die134 = center134 && center134.querySelector('.dice3d');
    if (!die134) return false;
    // 141 Fallback wie Modul: genau EIN sichtbarer
    // Mitte-Wuerfel - Doppel verstecken, Center selbst
    // wieder sichtbar (Morph-Dupe war display:none,
    // sonst NULL statt EIN Wuerfel in der Mitte).
    if (box.querySelectorAll)
      box.querySelectorAll('.ludo-center-die149,.ludo-center-die148,.ludo-center-die147,.ludo-center-die146,.ludo-center-die145,.ludo-center-die144,.ludo-center-die143,' +
        '.ludo-center-die142,.ludo-center-die141,' +
        '.ludo-center-die140,.ludo-center-die139,' +
        '.ludo-center-die138,.ludo-center-die137,' +
        '.ludo-center-die135,.ludo-center-die134,' +
        '.ludo-center-die130,.ludo-center-die129')
        .forEach(function (extra141) {
          if (extra141 === center134) {
            if (extra141.style &&
                extra141.style.display === 'none')
              extra141.style.display = '';
            if (extra141.dataset) {
              delete extra141.dataset.dieDupe149;
              delete extra141.dataset.dieDupe148;
              delete extra141.dataset.dieDupe140;
              delete extra141.dataset.dieDupe143;
              delete extra141.dataset.dieDupe142;
              delete extra141.dataset.dieDupe141;
            }
          } else if (extra141.style) {
            extra141.style.display = 'none';
            if (extra141.dataset) {
              extra141.dataset.dieDupe149 = '1';
              extra141.dataset.dieDupe148 = '1';
              extra141.dataset.dieDupe140 = '1';
              extra141.dataset.dieDupe143 = '1';
              extra141.dataset.dieDupe142 = '1';
              extra141.dataset.dieDupe141 = '1';
            }
          }
        });
    if (reducedMotion() || !center134.animate ||
        !die134.animate) return true; // Ergebnis steht klar
    var layer134 = box.querySelector('.ludo-dice-layer109');
    var rect134 = layer134 && layer134.getBoundingClientRect
      ? layer134.getBoundingClientRect() : null;
    // 141 wie Modul 140: min(Breite,Hoehe), sonst
    // y-Overshoot bei nicht-quadratischem Container.
    var w134 = rect134 ? Math.min(rect134.width,
      rect134.height > 10 ? rect134.height
        : rect134.width) : 0;
    if (!isFinite(w134) || w134 <= 10) return true;
    var TRAVEL134 = 720, LEG134 = 360, SETTLE134 = 260,
      KNOCK134 = 240;
    var endX134 = Number(die134.dataset &&
      die134.dataset.endX106) || 720;
    var endY134 = Number(die134.dataset &&
      die134.dataset.endY106) || 720;
    // Ergebnis aus Endpose -> Diagonale wie Plan134.
    var value134 = 1;
    for (var vv134 = 1; vv134 <= 6; vv134++)
      if (DICE_ROT[vv134][0] === endX134 - 720 &&
          DICE_ROT[vv134][1] === endY134 - 720)
        value134 = vv134;
    var targets134 = [[79,27],[79,73],[21,73],[21,27]];
    var tgt134 = targets134[(value134 - 1) % 4];
    var dx134 = tgt134[0] - 50, dy134 = tgt134[1] - 50;
    var legPct134 = Math.hypot(dx134, dy134);
    var legPx134 = legPct134 / 100 * w134;
    var maxAng134 = legPx134 / 20 * 180 / Math.PI;
    var ax134 = -dy134 / legPct134, ay134 = dx134 / legPct134;
    var base134 = ' rotateX(' + (endX134 - 720) +
      'deg) rotateY(' + (endY134 - 720) + 'deg)';
    var ease134 = function (u) {
      u = Math.max(0, Math.min(1, u));
      return u < 0.5 ? 2 * u * u
        : 1 - Math.pow(-2 * u + 2, 2) / 2;
    };
    var easeInv134 = function (e) {
      e = Math.max(0, Math.min(1, e));
      return e < 0.5 ? Math.sqrt(e / 2)
        : 1 - Math.sqrt((1 - e) / 2);
    };
    // 153/KI20 Gebackene Frames: Bodenlinie + Parabel-
    // Hoehe + Schatten + Drehung synchron.
    var centerFrames134 = [], dieFrames134 = [],
      shadowFrames134 = [], N134 = 36;
    var peak134 = Math.max(28, Math.min(72, w134 * 0.18));
    for (var i134 = 0; i134 <= N134; i134++) {
      var t134 = i134 / N134 * TRAVEL134;
      var lu134 = t134 <= LEG134 ? t134 / LEG134
        : (t134 - LEG134) / LEG134;
      var f134 = t134 <= LEG134 ? ease134(lu134)
        : 1 - ease134(lu134);
      if (i134 === 0 || i134 === N134) f134 = 0;
      var legF134 = t134 <= LEG134 ? f134 : 1 - f134;
      var h134 = 4 * legF134 * (1 - legF134);
      centerFrames134.push({ offset: i134 / N134,
        transform: 'translate(-50%,-50%) translate(' +
          (dx134 * f134 / 100 * w134).toFixed(1) + 'px,' +
          (dy134 * f134 / 100 * w134).toFixed(1) +
          'px) translateY(' + (-peak134 * h134).toFixed(1) +
          'px) scale(' + (1 + 0.18 * h134).toFixed(3) + ')' });
      shadowFrames134.push({ offset: i134 / N134,
        opacity: 0.42 - 0.24 * h134,
        transform: 'translate(-50%,-50%) translate(' +
          (dx134 * f134 / 100 * w134).toFixed(1) + 'px,' +
          (dy134 * f134 / 100 * w134).toFixed(1) +
          'px) scale(' + (1.15 - 0.45 * h134).toFixed(3) +
          ')' });
      dieFrames134.push({ offset: i134 / N134,
        transform: 'rotate3d(' + ax134.toFixed(4) + ',' +
          ay134.toFixed(4) + ',0,' +
          (maxAng134 * f134).toFixed(1) + 'deg)' + base134 });
    }
    // 137: vorherigen Fallback-Roll komplett abbrechen
    // (Timer/Funken/Knock), dann Registry frisch fuellen.
    cancelCenterDieRoll137(box);
    center134._dieRollTimers137 = [];
    center134._dieSparks137 = [];
    center134._dieKnockToks137 = [];
    var timer137 = function (fn137, ms137) {
      var id137 = setTimeout(fn137, ms137);
      center134._dieRollTimers137.push(id137);
      return id137;
    };
    center134.classList.add('dice-rolling149','dice-rolling148','dice-rolling147','dice-rolling146','dice-rolling145','dice-rolling144','dice-rolling143','dice-rolling142','dice-rolling141');
    center134.classList.add('dice-rolling140');
    center134.classList.add('dice-rolling139');
    center134.classList.add('dice-rolling138');
    center134.classList.add('dice-rolling137');
    center134.classList.add('dice-rolling134');
    die134.classList.add('rolling');
    var scene134 = die134.parentElement;
    if (scene134 && scene134.classList)
      scene134.classList.add('dice-rolling106');
    die134.dataset.rollingUntil106 =
      String(Date.now() + TRAVEL134 + SETTLE134);
    var gen134 = (die134._rollGen117 || 0) + 1;
    die134._rollGen117 = gen134;
    var shadow134 = null;
    try {
      if (layer134 && layer134.appendChild) {
        shadow134 = document.createElement('span');
        shadow134.className = 'magic-die-shadow';
        shadow134.setAttribute('aria-hidden', 'true');
        var pcShadow134 = center134.style &&
          center134.style.getPropertyValue('--pc');
        if (pcShadow134)
          shadow134.style.setProperty('--pc', pcShadow134);
        layer134.appendChild(shadow134);
        center134._dieShadow153 = shadow134;
      }
    } catch (e) { shadow134 = null; }
    try {
      center134._dieRoll130 = center134.animate(
        centerFrames134, { duration: TRAVEL134,
          easing: 'linear', fill: 'forwards' });
      die134._rollAnim106 = die134.animate(dieFrames134,
        { duration: TRAVEL134, easing: 'linear',
          fill: 'forwards' });
      center134._dieRollAnim137 = die134._rollAnim106;
      if (shadow134 && shadow134.animate)
        center134._dieShadowAnim153 = shadow134.animate(
          shadowFrames134, { duration: TRAVEL134,
            easing: 'linear', fill: 'forwards' });
      if (scene134 && scene134.classList)
        scene134.classList.add('magic-die-bounce');
      if (scene134 && scene134.animate) {
        scene134._settle133 = scene134.animate([
          { transform: 'translateY(0) scale(1.14,.8)',
            offset: 0 },
          { transform: 'translateY(-14px) scale(1.04,1.08)',
            offset: 0.32 },
          { transform: 'translateY(0) scale(1.07,.9)',
            offset: 0.58 },
          { transform: 'translateY(-6px) scale(1,1.03)',
            offset: 0.8 },
          { transform: 'translateY(0) scale(1)', offset: 1 }
        ], { duration: SETTLE134, delay: TRAVEL134,
          easing: 'ease-out', fill: 'forwards' });
        center134._settle137 = scene134._settle133;
      }
    } catch (e137) {
      // 137: WAAPI-Fehler darf keine Klassen/Sperre
      // stehen lassen - Ergebnis steht klar in der Mitte,
      // Queue-Schritt (980ms) bleibt trotzdem sequentiell.
      cancelCenterDieRoll137(box);
      return true;
    }
    if (diceVibrationOn()) {
      timer137(function () {
        if (die134._rollGen117 === gen134) diceVibrate(12);
      }, LEG134);
      timer137(function () {
        if (die134._rollGen117 === gen134)
          diceVibrate([18, 40, 28]);
      }, TRAVEL134);
    }
    timer137(function () {
      if (die134._rollGen117 !== gen134) return;
      center134.classList.remove('dice-rolling149','dice-rolling148','dice-rolling147','dice-rolling146','dice-rolling145','dice-rolling144','dice-rolling143','dice-rolling142','dice-rolling141');
      center134.classList.remove('dice-rolling140');
      center134.classList.remove('dice-rolling139');
      center134.classList.remove('dice-rolling138');
      center134.classList.remove('dice-rolling137');
      center134.classList.remove('dice-rolling134');
      die134.classList.remove('rolling');
      if (scene134 && scene134.classList) {
        scene134.classList.remove('dice-rolling106');
        scene134.classList.remove('magic-die-bounce');
      }
      if (shadow134 && shadow134.parentNode)
        shadow134.parentNode.removeChild(shadow134);
      center134._dieShadow153 = null;
      if (die134.dataset) delete die134.dataset.rollingUntil106;
      die134._rollAnim106 = null;
      center134._dieRoll130 = null;
      center134._dieRollAnim137 = null;
      center134._settle137 = null;
      center134._dieRollTimers137 = [];
      center134._dieSparks137 = [];
      center134._dieKnockToks137 = [];
    }, TRAVEL134 + SETTLE134);
    // Funken exakt auf der geraden Linie, aktive Farbe,
    // Ende <=940ms im Wuerfel-Schritt.
    if (layer134 && layer134.appendChild) {
      var pc134 = center134.style &&
        center134.style.getPropertyValue('--pc');
      for (var sp134 = 0; sp134 < 16; sp134++) {
        var st134 = (sp134 + 1) / 17 * TRAVEL134;
        var slu134 = st134 <= LEG134 ? st134 / LEG134
          : (st134 - LEG134) / LEG134;
        var sf134 = st134 <= LEG134 ? ease134(slu134)
          : 1 - ease134(slu134);
        var spark134 = document.createElement('span');
        spark134.className = 'magic-spark149 magic-spark148 magic-spark147 magic-spark146 magic-spark145 magic-spark144 magic-spark143 magic-spark142 ' +
          'magic-spark141 magic-spark140 ' +
          'magic-spark139 magic-spark138 magic-spark137 ' +
          'magic-spark135 ' +
          'magic-spark134 ' +
          'magic-spark130 ' +
          'magic-spark129';
        spark134.setAttribute('aria-hidden', 'true');
        spark134.style.left = (50 + dx134 * sf134) + '%';
        spark134.style.top = (50 + dy134 * sf134) + '%';
        spark134.style.animationDelay =
          Math.round(st134) + 'ms';
        if (pc134) spark134.style.setProperty('--pc', pc134);
        layer134.appendChild(spark134);
        center134._dieSparks137.push(spark134); // 137
        (function (el134, ms134) {
          timer137(function () {
            if (el134.parentNode)
              el134.parentNode.removeChild(el134);
          }, ms134);
        })(spark134, Math.min(940, Math.round(st134) + 300));
      }
    }
    // Figuren im Weg: Projektion auf die Linie, Treffer
    // Hin+Rueck (wie diceHitTimes134), je 240ms fallen
    // und exakt gleiches Feld wieder aufstehen.
    var knockList134 = [];
    box.querySelectorAll('.ludo-token').forEach(function (tok) {
      var tx134 = parseFloat(tok.style.left),
        ty134 = parseFloat(tok.style.top);
      if (!isFinite(tx134) || !isFinite(ty134)) return;
      // 141 wie Modul 140: Einheit entscheidet - px
      // <=100 (linke/obere Seite) wurde als % gelesen,
      // Figur im Fallback verfehlt/falsch getroffen.
      var left141 = String(tok.style.left || '');
      var top141 = String(tok.style.top || '');
      if (/px\s*$/.test(left141) ||
          (!/%\s*$/.test(left141) && Math.abs(tx134) > 100))
        tx134 = tx134 / w134 * 100;
      if (/px\s*$/.test(top141) ||
          (!/%\s*$/.test(top141) && Math.abs(ty134) > 100))
        ty134 = ty134 / w134 * 100;
      if (tok.dataset && tok.dataset.preplaced110) {
        // 141: ohne $-Anker wie Modul (Transform kann
        // weitere Funktionen dahinter haben).
        // 149 wie Modul 142: Leerzeichen/translate3d.
        var m134 = /translate(?:3d)?\(\s*(-?[\d.]+)px\s*,\s*(-?[\d.]+)px/
          .exec(tok.style.transform || '');
        if (m134) {
          tx134 += Number(m134[1]) / w134 * 100;
          ty134 += Number(m134[2]) / w134 * 100;
        }
      }
      var fHit134 = ((tx134 - 50) * dx134 +
        (ty134 - 50) * dy134) / (legPct134 * legPct134);
      // 149 wie Modul diceHitTimes: Figur knapp hinter dem
      // Umkehrpunkt im Kontakt wird getroffen (f auf 1
      // geklemmt), Kontakt in px (20 + 4,4% Brett) statt
      // fester 9% (kleines Brett verfehlt, grosses Geist).
      if (fHit134 < 0.10 - 1e-9) return;
      fHit134 = Math.min(1, fHit134);
      var cx134 = 50 + dx134 * fHit134,
        cy134 = 50 + dy134 * fHit134;
      if (Math.hypot(tx134 - cx134, ty134 - cy134) >
          (20 + 0.044 * w134) / w134 * 100)
        return; // nicht im Weg
      var out134 = Math.round(easeInv134(fHit134) * LEG134);
      var back134 = Math.round(LEG134 +
        easeInv134(1 - fHit134) * LEG134);
      var hits134 = back134 - out134 < KNOCK134 + 40
        ? [out134] : [out134, back134];
      var genTok134 = (tok._knock130Gen || 0) + 1;
      tok._knock130Gen = genTok134;
      center134._dieKnockToks137.push(tok); // 137
      hits134.forEach(function (delay134) {
        timer137(function () {
          if (tok._knock130Gen !== genTok134) return;
          if (tok.style.setProperty) {
            tok.style.setProperty('--knock149-delay', '0ms'); tok.style.setProperty('--knock148-delay', '0ms'); tok.style.setProperty('--knock147-delay', '0ms'); tok.style.setProperty('--knock146-delay', '0ms'); tok.style.setProperty('--knock145-delay', '0ms'); tok.style.setProperty('--knock144-delay', '0ms'); tok.style.setProperty('--knock143-delay', '0ms'); tok.style.setProperty('--knock142-delay', '0ms'); tok.style.setProperty('--knock141-delay', '0ms');
            tok.style.setProperty('--knock140-delay', '0ms');
            tok.style.setProperty('--knock139-delay', '0ms');
            tok.style.setProperty('--knock130-delay', '0ms');
          }
          tok.classList.remove('dice-knocked149','dice-knocked148','dice-knocked147','dice-knocked146','dice-knocked145','dice-knocked144','dice-knocked143','dice-knocked142','dice-knocked141');
          tok.classList.remove('dice-knocked140');
          tok.classList.remove('dice-knocked139');
          tok.classList.remove('dice-knocked134');
          tok.classList.remove('dice-knocked130');
          tok.classList.remove('dice-knocked129');
          void tok.offsetWidth; // Animations-Neustart
          tok.classList.add('dice-knocked149','dice-knocked148','dice-knocked147','dice-knocked146','dice-knocked145','dice-knocked144','dice-knocked143','dice-knocked142','dice-knocked141');
          tok.classList.add('dice-knocked140');
          tok.classList.add('dice-knocked139');
          tok.classList.add('dice-knocked134');
          tok.classList.add('dice-knocked130');
          tok.classList.add('dice-knocked129');
        }, delay134);
        timer137(function () {
          if (tok._knock130Gen !== genTok134) return;
          tok.classList.remove('dice-knocked149','dice-knocked148','dice-knocked147','dice-knocked146','dice-knocked145','dice-knocked144','dice-knocked143','dice-knocked142','dice-knocked141');
          tok.classList.remove('dice-knocked140');
          tok.classList.remove('dice-knocked139');
          tok.classList.remove('dice-knocked134');
          tok.classList.remove('dice-knocked130');
          tok.classList.remove('dice-knocked129');
          if (tok.style.removeProperty) {
            tok.style.removeProperty('--knock149-delay'); tok.style.removeProperty('--knock148-delay'); tok.style.removeProperty('--knock147-delay'); tok.style.removeProperty('--knock146-delay'); tok.style.removeProperty('--knock145-delay'); tok.style.removeProperty('--knock144-delay'); tok.style.removeProperty('--knock143-delay'); tok.style.removeProperty('--knock142-delay'); tok.style.removeProperty('--knock141-delay');
            tok.style.removeProperty('--knock140-delay');
            tok.style.removeProperty('--knock139-delay');
            tok.style.removeProperty('--knock130-delay');
          }
        }, delay134 + KNOCK134);
        // 149 wie Modul: token-10 ist nicht Spieler 1.
        var pi134 = /token-(\d+)(?:\s|$)/.exec(tok.className || '');
        // 141 wie Modul 140: leerer data-token ist
        // keine Figur 0 (Number('') === 0).
        var ti134 = tok.dataset &&
          tok.dataset.token !== '' &&
          tok.dataset.token != null
          ? Number(tok.dataset.token) : NaN;
        if (pi134 && Number(pi134[1]) <= 3 &&
            Number.isInteger(ti134) &&
            ti134 >= 0 && ti134 <= 3)
          knockList134.push({ pi: Number(pi134[1]),
            ti: ti134, delay: delay134 });
      });
    });
    if (knockList134.length && mensch3d120) {
      if (mensch3d120.knock149)
        mensch3d120.knock149(knockList134);
      else if (mensch3d120.knock148)
        mensch3d120.knock148(knockList134);
      else if (mensch3d120.knock147)
        mensch3d120.knock147(knockList134);
      else if (mensch3d120.knock146)
        mensch3d120.knock146(knockList134);
      else if (mensch3d120.knock145)
        mensch3d120.knock145(knockList134);
      else if (mensch3d120.knock144)
        mensch3d120.knock144(knockList134);
      else if (mensch3d120.knock143)
        mensch3d120.knock143(knockList134);
      else if (mensch3d120.knock141)
        mensch3d120.knock141(knockList134);
      else if (mensch3d120.knock140)
        mensch3d120.knock140(knockList134);
      else if (mensch3d120.knock139)
        mensch3d120.knock139(knockList134);
      else if (mensch3d120.knock138)
        mensch3d120.knock138(knockList134);
      else if (mensch3d120.knock137)
        mensch3d120.knock137(knockList134);
      else if (mensch3d120.knock134)
        mensch3d120.knock134(knockList134);
      else if (mensch3d120.knock130)
        mensch3d120.knock130(knockList134);
    }
    return true;
  }
  var diceRollOverBoard129 = diceRollOverBoard134; // 134
  var diceRollOverBoard137 = diceRollOverBoard134; // 137
  var diceRollOverBoard138 = diceRollOverBoard134; // 138
  var diceRollOverBoard141 = diceRollOverBoard134; // 141
  var cancelCenterDieRoll138 = cancelCenterDieRoll137; // 138
  var cancelCenterDieRoll141 = cancelCenterDieRoll137; // 141
  var cancelCenterDieRoll140 = cancelCenterDieRoll137; // 140
  var cancelCenterDieRoll139 = cancelCenterDieRoll137; // 139
  function dice3d(value, rolling, canRoll, colorIdx, opts) {
    opts = opts || {};
    var known = Number.isInteger(value) && value >= 1 && value <= 6;
    var v = known ? value : 1;
    var rot = DICE_ROT[v];
    var end = 'rotateX(' + (rot[0] + 720) + 'deg) rotateY(' + (rot[1] + 720) + 'deg)';
    // 117: NaN/String ergab --dice-color:undefined
    var ci = Number.isInteger(colorIdx)
      ? ((colorIdx % 4) + 4) % 4 : null;
    var faces = [[1, 'front'], [6, 'back'], [3, 'right'], [4, 'left'], [2, 'top'], [5, 'bottom']]
      .map(function (f) {
        return '<span class="dice-face dice-' + f[1] + '">' +
          (known ? dicePips104(f[0]) : '?') + '</span>';
      }).join('');
    var label = opts.label || (canRoll ? 'Würfel antippen oder ziehen zum Würfeln'
      : known ? 'Würfel zeigt ' + v : 'Noch nicht gewürfelt');
    var style = (ci == null ? '' : '--dice-color:' + PLAYER_COLORS[ci] +
      ';--dice-pip:' + (ci === 3 ? '#4a3200' : '#ffffff') + ';');
    return '<div class="dice-scene' + (canRoll ? ' can-roll' : '') +
      (known ? '' : ' unknown') + (opts.small ? ' small' : '') +
      (opts.held ? ' held' : '') + '"' +
      (opts.seat != null ? ' data-dice-seat="' + esc(opts.seat) + '"' : '') +
      (style ? ' style="' + style + '"' : '') +
      (canRoll
        ? ' data-dice-roll="1" role="button" tabindex="0" data-focus-key="' +
          esc(opts.focusKey || 'dice-main') + '" aria-label="' + esc(label) + '"'
        : ' role="img" aria-label="' + esc(label) + '"') + '>' +
      '<div class="dice3d' + (rolling && !reducedMotion() ? ' rolling' : '') +
      '" data-end-x106="' + (rot[0] + 720) + '" data-end-y106="' +
      (rot[1] + 720) + '" style="--dice-end:' + end + ';transform:rotateX(' + rot[0] +
      'deg) rotateY(' + rot[1] + 'deg)">' + faces + '</div></div>';
  }
  // Echtes Mensch-ärgere-dich-nicht-Kreuzbrett:
  // Kreuz-Platte + 4 Eck-Häuser + 40 Lauf-Felder + 4 Zielreihen
  // + Mitte. Kein Rechteck-Raster mehr.
  function ludoBoard(room, st, canMoveTokens) {
    var players = (st.players || []).slice(0, 4); // 111 max 4 Haeuser/Wuerfel
    var arrows = ['▶', '▼', '◀', '▲'];
    var html = '<div class="ludo-board" role="group" aria-label="Mensch ärgere dich nicht Kreuzbrett: ' +
      'vier Häuser in den Ecken, 40 Felder Laufstrecke, Zielreihen zur Mitte, ' +
      'in der Mitte das Flivanto-Logo, Farbseiten Rot links, Blau oben, Grün rechts, Gelb unten">' +
      '<span class="ludo-cross" aria-hidden="true"></span>';
    // Häuser in den Ecken (auch leere Häuser gehören zum Brett;
    // ohne Spieler steht nur die Farbe dran, kein Fake-Spieler).
    for (var pi = 0; pi < 4; pi++) {
      var p = players[pi];
      html += '<span class="ludo-house house-' + pi + (p ? '' : ' empty') +
        '" style="background:' + playerColor100(pi) + '2e;border-color:' + playerColor100(pi) + '">' +
        '<span class="ludo-house-label" style="background:' + playerColor100(pi) + '">' +
        esc(colorName100(pi) + (p ? ' · ' + seatLabel(room, p.seat) : '')) + '</span>' +
        LUDO_HOUSE[pi].map(function () {
          return '<span class="ludo-house-slot" style="border-color:' + playerColor100(pi) + '"></span>';
        }).join('') + '</span>';
    }
    // 40 Lauf-Felder, Einstiegsfelder farbig mit Richtungs-Pfeil.
    LUDO_TRACK.forEach(function (xy, i) {
      var pct = ludoPct(xy), startPi = i % 10 === 0 ? i / 10 : -1;
      var safe85 = LUDO_SAFE86.indexOf(i) >= 0; // je Seite einer, nicht werfbar
      html += '<span class="ludo-field track' + (startPi >= 0 ? ' start' : '') + (safe85 ? ' safe85' : '') +
        '" style="left:' + pct[0] + '%;top:' + pct[1] + '%' +
        (startPi >= 0 ? ';background:' + PLAYER_COLORS[startPi] : '') + '"' +
        (startPi >= 0 ? ' title="Startfeld ' + LUDO_COLOR_NAMES[startPi] + ' – nicht werfbar, mehrere eigene Figuren dürfen hier stehen"' : safe85 ? ' title="Safe-Punkt – hier wird man nicht geworfen"' : '') +
        ' aria-hidden="true">' + (startPi >= 0 ? arrows[startPi] : safe85 ? '🛡️' : '') + '</span>';
    });
    // 4 Zielreihen (je 4 Felder) von den Seiten zur Mitte.
    LUDO_HOME.forEach(function (row, pi2) {
      row.forEach(function (xy, hi) {
        var pct = ludoPct(xy);
        html += '<span class="ludo-field home-field" style="left:' + pct[0] + '%;top:' +
          pct[1] + '%;background:' + PLAYER_COLORS[pi2] + '" aria-hidden="true">' +
          (hi === 3 ? '★' : '') + '</span>';
      });
    });
    // Snapshot 85 (Hats): Mitte = neues eigenes App-Logo
    // (Flammen-F als SVG + Schriftzug), Farbseiten zeigen zu
    // den Zielreihen/Haeusern: Rot links/Westen, Blau oben/
    // Norden, Gruen rechts/Osten, Gelb unten/Sueden (CSS).
    html += '<span class="ludo-center" aria-hidden="true">' +
      '<span class="ludo-center-badge">' +
      flivantoFlameLogo85('board') +
      '<span class="ludo-center-name">Fli<b>vanto</b></span>' +
      '</span></span>';
    // Weg-Vorschau + Zielfelder der bewegbaren Figuren.
    // 118: Sitz Zahl vs String darf meine Figuren/Ziele
    // nicht unsichtbar machen.
    var myIdx = players.findIndex(function (p) {
      return room.mySeat != null &&
        String(p.seat) === String(room.mySeat); });
    var myTokens = myIdx >= 0 ? ((st.tokens || {})[players[myIdx].seat] || []) : [];
    var diceBoard118 = Array.isArray(st.dice) ? st.dice[0] : st.dice;
    diceBoard118 = Number.isInteger(diceBoard118) &&
      diceBoard118 >= 1 && diceBoard118 <= 6 ? diceBoard118 : null;
    canMoveTokens.forEach(function (ti) {
      var pos = myTokens[ti];
      // 118: fehlende Figur / kein Wuerfel / Ueberschuss
      // baute Geister-Zielfeld im Haus bzw. am Zielende.
      if (!Number.isInteger(ti) || ti < 0 || ti > 3 ||
          !Number.isInteger(pos) || pos < -1 || pos > 43 ||
          !diceBoard118 || (pos === -1 && diceBoard118 !== 6))
        return; // 120 Geister-Ziel: Haus nur mit 6 raus
      var destPos = pos === -1 ? 0 : pos + diceBoard118;
      if (destPos > 43) return;
      var selected = selectedLudoToken === ti;
      if (selected && pos >= 0) {
        for (var step = pos + 1; step < destPos; step++) {
          var sp = ludoPct(ludoXY(myIdx, step, ti));
          html += '<span class="ludo-path" style="left:' + sp[0] + '%;top:' + sp[1] +
            '%" aria-hidden="true"></span>';
        }
      }
      var dp = ludoPct(ludoXY(myIdx, destPos, ti));
      var destKind86 = ludoSafeKind86(myIdx, destPos);
      // Snapshot 106: Wurf-Ziel erkennen (fremde Figur, nicht
      // Safe/Start) - Werfen ist Pflicht, Ziel leuchtet.
      var captureDest106 = false;
      if (destPos >= 0 && destPos < 40 && !destKind86) {
        var destAbs106 = ludoAbs86(myIdx, destPos);
        players.forEach(function (p3, pi5) {
          if (pi5 === myIdx || p3.left) return;
          ((st.tokens || {})[p3.seat] || []).forEach(function (pos3) {
            if (pos3 >= 0 && pos3 < 40 &&
                ludoAbs86(pi5, pos3) === destAbs106)
              captureDest106 = true;
          });
        });
      }
      html += '<button type="button" class="ludo-dest' + (selected ? ' selected' : '') +
        (destKind86 ? ' safe-dest86' : '') +
        (captureDest106 ? ' capture-dest106' : '') +
        '" data-dest-token="' + ti + '" data-focus-key="dest-' + ti +
        '" style="left:' + dp[0] + '%;top:' + dp[1] + '%" aria-label="Figur ' + (ti + 1) +
        ' auf das leuchtende Zielfeld ziehen' +
        (captureDest106 ? ' – Werfen ist Pflicht: fremde Figur per Arschtritt ins Haus treten'
          : destKind86 === 'safe' ? ' – Safe-Punkt, dort wirst du nicht geworfen'
          : destKind86 === 'start' ? ' – Farb-Startfeld, dort wirst du nicht geworfen und mehrere eigene Figuren dürfen zusammen stehen' : '') +
        '">' + (captureDest106 ? '💥' : destKind86 ? '🛡️' : '◎') + '</button>';
    });
    // Figuren, gross und gut sichtbar. Snapshot 86: erst
    // zaehlen, wie viele Figuren auf jedem Feld stehen (Start/
    // Safe), dann bekommt jede ihren eigenen Gruppenplatz.
    var occupied = {}, occupiedTotal86 = {};
    players.forEach(function (p0, pi0) {
      ((st.tokens || {})[p0.seat] || []).slice(0, 4).forEach(function (pos0, ti0) { // 118
        if (pos0 === -1) return;
        var xy0 = ludoXY(pi0, pos0, ti0);
        var k0 = Math.round(xy0[0] * 10) + ',' + Math.round(xy0[1] * 10);
        occupiedTotal86[k0] = (occupiedTotal86[k0] || 0) + 1;
      });
    });
    players.forEach(function (p, pi3) {
      ((st.tokens || {})[p.seat] || []).slice(0, 4).forEach(function (pos, ti) { // 118
        var xy = ludoXY(pi3, pos, ti);
        var occKey = Math.round(xy[0] * 10) + ',' + Math.round(xy[1] * 10);
        var occ = occupied[occKey] || 0; occupied[occKey] = occ + 1;
        var stackN86 = pos === -1 ? 1 : (occupiedTotal86[occKey] || 1);
        var safeKind86 = ludoSafeKind86(pi3, pos);
        if (stackN86 > 1) {
          var off86 = ludoStackOffset86(stackN86, occ);
          xy = [xy[0] + off86[0], xy[1] + off86[1]];
        }
        var pct = ludoPct(xy);
        var movable = room.mySeat != null &&
          String(p.seat) === String(room.mySeat) &&
          canMoveTokens.indexOf(ti) >= 0; // 118
        var where = pos === -1 ? 'im Haus ' + colorName100(pi3)
          : pos >= 40 ? 'in der Zielreihe ' + colorName100(pi3) + ', Feld ' + (pos - 39) + ' von 4'
          : safeKind86 === 'safe' ? 'auf einem Safe-Punkt – dort wird sie nicht geworfen'
          : safeKind86 === 'start' ? 'auf dem Farb-Startfeld – dort wird sie nicht geworfen, mehrere Figuren dürfen zusammen stehen'
          : 'auf der Laufstrecke, Feld ' + (pos + 1) + ' von 40';
        html += '<button type="button" class="ludo-token token-' + pi3 +
          (movable ? ' movable' : '') +
          (movable && selectedLudoToken === ti ? ' selected' : '') +
          (pos >= 40 ? ' in-goal' : '') +
          (stackN86 > 1 ? ' stack86 stack' + Math.min(16, stackN86) : '') +
          (safeKind86 ? ' on-' + safeKind86 + '86' : '') +
          '" data-token="' + ti + '" data-seat="' + esc(p.seat) + '" data-pos="' + pos +
          '" data-focus-key="token-' + esc(p.seat) + '-' + ti +
          '" style="left:' + pct[0] + '%;top:' + pct[1] +
          '%;--pc:' + playerColor100(pi3) + '"' +
          (movable ? '' : ' disabled') +
          ' aria-label="Figur ' + (ti + 1) + ' (' + colorName100(pi3) + ') von ' +
          esc(seatLabel(room, p.seat)) + ' ' + where +
          (movable ? (selectedLudoToken === ti
            ? ' – gewählt, nochmal antippen oder Zielfeld antippen zum Ziehen'
            : ' – antippen zum Auswählen, ziehen zum Ziehen') : '') + '">' +
          '<span class="pawn-name ludo-token-name153" aria-hidden="true" style="border-color:' +
          PLAYER_COLORS[pi3] + '">' +
          esc(String(seatLabel(room, p.seat))
            .split(/\s+/)[0].slice(0, 12)) +
          ' · ' + (ti + 1) + '</span>' +
          pawnHtml(pi3) + '<small aria-hidden="true">' +
          (ti + 1) + '</small></button>';
      });
    });
    html += '</div>';
    var legend = players.map(function (p, pi4) {
      var toks = (st.tokens || {})[p.seat] || [];
      var inHouse = toks.filter(function (x) { return x === -1; }).length;
      var inGoal = toks.filter(function (x) { return x >= 40; }).length;
      return '<span class="person inline">' + avatarHtml(seatPerson(room, p.seat), true) +
        '<span class="dot" style="background:' + playerColor100(pi4) + '"></span>' +
        esc(colorName100(pi4) + ' · ' + seatLabel(room, p.seat)) +
        ' (Haus ' + inHouse + ' · Ziel ' + inGoal + '/4)</span>';
    }).join(' · ');
    var hint = !canMoveTokens.length ? ''
      : selectedLudoToken != null && canMoveTokens.indexOf(selectedLudoToken) >= 0
        ? ' <strong>Figur ' + (selectedLudoToken + 1) + ' gewählt: Zielfeld ◎ antippen.</strong>'
        : ' <strong>Leuchtende Figur antippen oder ziehen.</strong>';
    return html + '<p class="roomhint">Figuren: ' + legend +
      ' · 🛡️ Safe/Start: nicht werfbar' + hint + '</p>';
  }
  function stateLines(room, st) {
    if (room.gameType !== 'ludo' || !st.tokens) return '';
    return '<p class="roomhint state-line">' + (st.phase === 'move'
      ? 'Gewürfelt: <strong>' + esc(st.dice) + '</strong> – Figur wählen und ziehen.'
      : 'Würfeln: Würfel in der Mitte antippen.') + '</p>';
  }

  // Ansicht verdrahten (Umschalter/Slider/Presets, Brett ziehen,
  // Zwei-Finger-Zoom, Doppeltipp = zurueck). Snapshot 58:
  // idempotent fuer Morph-Knoten - Handler werden genau einmal
  // an einen Knoten gehaengt (WeakSet), Zustand steht am Knoten,
  // sonst wuerden Polls Handler stapeln. ignoreSelector:
  // Elemente, auf denen Ziehen NICHT die Ansicht dreht.
  var wiredScenes = typeof WeakSet !== 'undefined' ? new WeakSet() : null;
  function wireBoardView(box, ignoreSelector) {
    box.querySelectorAll('[data-board]').forEach(function (r) {
      r.oninput = function () {
        if (r.dataset.board === 'zoom') {
          boardView.zoom = Number(r.value) / 100;
          if (boardView.zoom <= 1) { boardView.panX = 0; boardView.panY = 0; }
        }
        else boardView[r.dataset.board] = Number(r.value);
        applyBoardView(box);
      };
    });
    box.querySelectorAll('[data-ludo-view]').forEach(function (b) {
      b.onclick = function () { setLudoViewMode(b.dataset.ludoView, box); };
    });
    box.querySelectorAll('[data-board-view]').forEach(function (b) {
      b.onclick = function () { setBoardViewMode(b.dataset.boardView, box); };
    });
    var lz = box.querySelector('[data-ludo-zoom]');
    if (lz) lz.oninput = function () {
      ludoZoom = Number(lz.value) / 100;
      if (ludoZoom <= 1) { ludoPanX = 0; ludoPanY = 0; }
      applyLudoView(box);
    };
    box.querySelectorAll('[data-ludo-vibration]')
      .forEach(function (vibBtn153) {
      vibBtn153.onclick = function () {
        var next153 = !diceVibrationOn();
        setDiceVibration153(next153);
        box.querySelectorAll('[data-ludo-vibration]')
          .forEach(function (b153) {
            b153.classList.toggle('on', next153);
            b153.setAttribute('aria-pressed',
              String(next153));
            b153.textContent = '📳 Vibration ' +
              (next153 ? 'an' : 'aus');
          });
        // Test-Puls nur direkt nach Nutzer-Opt-in (Geste).
        if (next153) diceVibrate(15);
        else if (navigator.vibrate) {
          try { navigator.vibrate(0); } catch (e) {}
        }
      };
    });
    var reset = box.querySelector('[data-board-reset]');
    if (reset) reset.onclick = function () {
      var scene0 = box.querySelector('.board3d-scene');
      if (scene0 && scene0.dataset.viewKind === 'ludo') {
        ludoZoom = 1; ludoTilt = 30; ludoPanX = 0; ludoPanY = 0;
        applyLudoView(box); return;
      }
      boardView = { tilt: BOARD_DEFAULT.tilt,
        zoom: BOARD_DEFAULT.zoom, panX: 0, panY: 0 };
      applyBoardView(box);
    };
    var scene = box.querySelector('.board3d-scene');
    if (!scene) return;
    var st8 = scene._view58 || (scene._view58 =
      { drag: null, dragged: false, pinch: null, pointers: {} });
    st8.ignoreSelector = ignoreSelector;
    st8.box = box;
    if (wiredScenes && wiredScenes.has(scene)) return;
    if (wiredScenes) wiredScenes.add(scene);
    function isLudo() { return scene.dataset.viewKind === 'ludo'; }
    scene.addEventListener('pointerdown', function (e) {
      if (st8.ignoreSelector && e.target.closest(st8.ignoreSelector)) return;
      // Snapshot 75: dritter Finger darf Pinch/Anker nicht
      // ueberschreiben (Brett sprang, dragged blieb haengen).
      if (Object.keys(st8.pointers).length >= 2 &&
          !st8.pointers[e.pointerId]) return;
      e.preventDefault(); // kein Seiten-Scroll beim Brett-Ziehen
      // Snapshot 67: Pointer-Capture wie Figur/Karte/Wuerfel.
      // Ohne Capture endete das Ziehen ausserhalb der Szene
      // ohne pointerup/click: dragged blieb true und der
      // naechste echte Tipp wurde verschluckt.
      try { scene.setPointerCapture(e.pointerId); } catch (err) {}
      st8.pointers[e.pointerId] = { x: e.clientX, y: e.clientY };
      var ids = Object.keys(st8.pointers);
      if (ids.length === 2) {
        var a = st8.pointers[ids[0]], b2 = st8.pointers[ids[1]];
        st8.pinch = { d: Math.hypot(a.x - b2.x, a.y - b2.y),
          zoom: isLudo() ? ludoZoom : boardView.zoom };
        st8.drag = null; st8.dragged = true; return;
      }
      st8.drag = { x: e.clientX, y: e.clientY,
        tilt: isLudo() ? ludoTilt : boardView.tilt,
        panX: isLudo() ? ludoPanX : boardView.panX,
        panY: isLudo() ? ludoPanY : boardView.panY };
      st8.dragged = false;
    });
    scene.addEventListener('pointermove', function (e) {
      // Snapshot 79: fremder Finger (auf Figur/Knopf begonnen
      // oder dritter Finger) uebernimmt den Zieh-Anker nicht.
      if (!st8.pointers[e.pointerId]) return;
      st8.pointers[e.pointerId] = { x: e.clientX, y: e.clientY };
      if (st8.pinch && Object.keys(st8.pointers).length === 2) {
        var ids = Object.keys(st8.pointers), a = st8.pointers[ids[0]], b2 = st8.pointers[ids[1]];
        var d = Math.hypot(a.x - b2.x, a.y - b2.y);
        if (st8.pinch.d > 0) {
          var z = Math.max(0.8, Math.min(1.3, st8.pinch.zoom * d / st8.pinch.d));
          if (isLudo()) ludoZoom = z; else boardView.zoom = z;
          if (z <= 1) { // 76: kein Geist-Versatz beim Wieder-Hochzoomen
            if (isLudo()) { ludoPanX = 0; ludoPanY = 0; }
            else { boardView.panX = 0; boardView.panY = 0; }
          }
        }
        applyBoardView(st8.box); return;
      }
      if (!st8.drag) return;
      if (!st8.dragged && Math.hypot(e.clientX - st8.drag.x, e.clientY - st8.drag.y) < 10) return;
      st8.dragged = true;
      // Snapshot 67: waagerecht schiebt das gezoomte Brett
      // (sonst abgeschnitten), senkrecht neigt in 3D bzw.
      // schiebt in 2D. Bildschirm scrollt nie mit.
      var dx67 = e.clientX - st8.drag.x, dy67 = e.clientY - st8.drag.y;
      if (isLudo()) {
        ludoPanX = clampPan(st8.drag.panX + dx67, ludoZoom);
        if (ludoViewMode === '3d')
          ludoTilt = Math.max(16, Math.min(42, st8.drag.tilt + dy67 / 3));
        else ludoPanY = clampPan(st8.drag.panY + dy67, ludoZoom);
      } else {
        boardView.panX = clampPan(st8.drag.panX + dx67, boardView.zoom);
        if (boardViewMode === '3d')
          boardView.tilt = Math.max(16, Math.min(42,
            st8.drag.tilt + dy67 / 3));
        else boardView.panY = clampPan(st8.drag.panY + dy67, boardView.zoom);
      }
      applyBoardView(st8.box);
    });
    ['pointerup', 'pointercancel'].forEach(function (ev) {
      scene.addEventListener(ev, function (e) {
        // Snapshot 79: Loslassen eines fremden Fingers bricht
        // das laufende Ziehen/Pinchen nicht ab.
        if (!st8.pointers[e.pointerId]) return;
        delete st8.pointers[e.pointerId];
        if (Object.keys(st8.pointers).length < 2) st8.pinch = null;
        st8.drag = null;
        // Snapshot 75: Nach Pinch bleibt ein Finger auf dem Brett -
        // neu verankern statt tot (Ziehen ging erst nach Loslassen).
        var rest75 = Object.keys(st8.pointers);
        if (ev === 'pointerup' && rest75.length === 1) {
          var rp75 = st8.pointers[rest75[0]];
          st8.drag = { x: rp75.x, y: rp75.y,
            tilt: isLudo() ? ludoTilt : boardView.tilt,
            panX: isLudo() ? ludoPanX : boardView.panX,
            panY: isLudo() ? ludoPanY : boardView.panY };
        }
        // Abbruch = kein Click danach: Sperre nicht stehen lassen.
        if (ev === 'pointercancel') st8.dragged = false;
      });
    });
    scene.addEventListener('dblclick', function (e) {
      // Snapshot 93: Doppeltipp auf ein Spiel-Element (Figur
      // waehlen+ziehen, Spalte/Feld antippen) ist ein Zug,
      // kein Ansichts-Reset - Reset nur auf freier Flaeche.
      if (e.target && e.target.closest &&
          e.target.closest('button,input,a')) return;
      if (st8.ignoreSelector && e.target && e.target.closest &&
          e.target.closest(st8.ignoreSelector)) return;
      if (isLudo()) { ludoZoom = 1; ludoTilt = 30; ludoPanX = 0; ludoPanY = 0; }
      else boardView = { tilt: BOARD_DEFAULT.tilt,
        zoom: BOARD_DEFAULT.zoom, panX: 0, panY: 0 };
      applyBoardView(st8.box);
    });
    scene.addEventListener('click', function (e) {
      if (st8.dragged) { e.preventDefault(); e.stopPropagation(); st8.dragged = false; }
    }, true);
  }

  // ---- Vier gewinnt: echtes Brett im Raum (Snapshot 56) ----
  var c4PrevRoom = '', c4PrevBoard = null, c4AnimUntil = {}, c4ConfettiKey = '';
  function c4BoardHtml(room, st, board, winLine, last, canPlay, myIdx, animSet) {
    var winSet = {};
    (winLine || []).forEach(function (cell) { winSet[cell[0] + ',' + cell[1]] = true; });
    var counts = [0, 0];
    board.forEach(function (row) {
      row.forEach(function (v) { if (v != null) counts[v]++; });
    });
    var legal = Array.isArray(st.legal_columns) ? st.legal_columns
      : st.vier && Array.isArray(st.vier.legal_columns) ? st.vier.legal_columns : null;
    var html = '<div class="c4-board" data-c4-board="1" tabindex="0" role="group" ' +
      'aria-label="Vier-gewinnt-Brett, 7 Spalten und 6 Reihen. Rot hat ' + counts[0] +
      ' Steine, Gelb hat ' + counts[1] + ' Steine.' +
      (canPlay ? ' Spalte antippen oder Taste 1 bis 7, um deinen ' +
        C4_NAMES[myIdx] + 'en Stein einzuwerfen.' : '') + '">' +
      '<div class="c4-grid" aria-hidden="true">';
    for (var r = 0; r < C4_ROWS; r++) for (var c = 0; c < C4_COLS; c++) {
      var v = board[r][c], key = r + ',' + c;
      html += '<span class="c4-cell">';
      if (v != null)
        html += '<span class="c4-disc ' + (v === 0 ? 'red' : 'yellow') +
          (winSet[key] ? ' win' : '') +
          (last && last[0] === r && last[1] === c ? ' last' : '') +
          (animSet[key] ? ' drop' : '') +
          '" style="--drop:' + (r + 1) + '"></span>';
      html += '</span>';
    }
    html += '</div><div class="c4-cols">';
    for (var col = 0; col < C4_COLS; col++) {
      var landing = c4LandingRow(board, col);
      var full = landing < 0;
      var stones = board.filter(function (row) { return row[col] != null; }).length;
      var enabled = canPlay && !full && (!legal || legal.indexOf(col) >= 0);
      html += '<button type="button" class="c4-col" data-c4-col="' + col +
        '" data-focus-key="c4-col-' + col + '"' + (enabled ? '' : ' disabled') +
        ' aria-label="Spalte ' + (col + 1) + (full ? ' ist voll'
          : ', ' + stones + ' von 6 Steinen' + (enabled
            ? ' – antippen, dein ' + C4_NAMES[myIdx] +
              'er Stein fällt auf Reihe ' + (C4_ROWS - landing)
            : '')) + '">' +
        '<span class="c4-col-arrow" aria-hidden="true">' + (full ? '✕' : '▼') + '</span>' +
        (enabled
          ? '<span class="c4-ghost ' + (myIdx === 0 ? 'red' : 'yellow') +
            '" style="top:calc(3.5% + ' + ((landing + 0.5) * 90.4 / C4_ROWS) +
            '%)" aria-hidden="true"></span>'
          : '') +
        '</button>';
    }
    return html + '</div></div>';
  }
  function renderConnect4State(room, me) {
    var box = $('gameActions'), st = room.state || {};
    var isPlayer = !!(me && !me.spectator);
    if (room.status === 'playing' && !room.state) {
      setHtml(box, '<p class="roomhint">🔴 Spielstand wird vom Server geladen …</p>');
      return;
    }
    var players = Array.isArray(st.players) && st.players.length
      ? st.players.slice(0, 2)
      : (room.players || []).filter(function (x) { return !x.spectator; })
          .slice(0, 2).map(function (x) { return { seat: x.seat }; });
    var board = normalizeC4Board(Object.assign({}, st, { players: players }));
    var winLine = normalizeC4WinLine(st, board);
    var draw = c4IsDraw(st, board, winLine);
    var winner = safeWinner98(room, st);
    if (!winner && winLine && (room.status === 'finished' || st.game_over)) {
      var wp = players[board[winLine[0][0]][winLine[0][1]]];
      if (wp) winner = { seat: wp.seat };
    }
    var finished = room.status === 'finished' || !!st.game_over || !!winner || draw;
    var last = c4LastMove(st, board);
    var myIdx = players.findIndex(function (pl) {
      return room.mySeat != null && String(pl.seat) === String(room.mySeat);
    });
    var actions = Array.isArray(st.actions) ? st.actions : [];
    var myTurn = room.status === 'playing' && !finished && isPlayer && myIdx >= 0 &&
      (!!st.your_turn ||
        (st.turn_seat != null && String(st.turn_seat) === String(room.mySeat)) ||
        (st.turn_seat == null && !st.your_turn && actions.some(function (a) {
          return a && (a.id === 'drop' || a.id === 'move' || a.id === 'column');
        })));
    var canPlay = myTurn && !roomBusy;
    // Fall-Animation nur fuer wirklich neue Steine seit dem
    // letzten echten Stand (eigener Zug UND Bot-Antwort; beim
    // ersten Betreten faellt nichts). Zeitfenster, damit ein
    // sofortiges Neu-Rendern die Animation nicht abschneidet.
    var animSet = {};
    if (c4PrevRoom !== String(room.id) || !c4PrevBoard) {
      c4PrevRoom = String(room.id); c4AnimUntil = {};
    } else if (!reducedMotion()) {
      var fresh = 0;
      for (var r = 0; r < C4_ROWS; r++) for (var c = 0; c < C4_COLS; c++)
        if (c4PrevBoard[r][c] == null && board[r][c] != null)
          c4AnimUntil[r + ',' + c] = Date.now() + 950 + (fresh++) * 220;
    }
    c4PrevBoard = board.map(function (row) { return row.slice(); });
    Object.keys(c4AnimUntil).forEach(function (k) {
      if (c4AnimUntil[k] > Date.now()) animSet[k] = true;
      else delete c4AnimUntil[k];
    });

    var html = '<div class="gamestate" aria-live="polite">';
    html += '<p class="gamemsg">' + esc(st.message ||
      (room.status === 'waiting'
        ? '🔴🟡 Vier gewinnt: Rot beginnt, sobald der Host startet.'
        : 'Vier gewinnt läuft.')) + '</p>';
    if (room.status === 'playing' && st.turn_seat && !finished) {
      var turnPerson = seatPerson(room, st.turn_seat);
      var turnBot = !!(turnPerson && (turnPerson.kind === 'ai' || turnPerson.is_ai));
      var turnIdx = players.findIndex(function (pl) {
        return String(pl.seat) === String(st.turn_seat);
      });
      html += '<p class="turnbanner' + (myTurn ? ' mine' : '') + '">' +
        avatarHtml(turnPerson, true) +
        (turnIdx >= 0
          ? '<span class="c4-dot ' + (turnIdx === 0 ? 'red' : 'yellow') +
            '" aria-hidden="true"></span>' : '') +
        '<span>' + (myTurn
          ? '<strong>👉 Du bist dran (' + C4_NAMES[myIdx] +
            ')</strong> – Spalte antippen, dein Stein fällt rein!'
          : esc(seatLabel(room, st.turn_seat)) +
            (turnIdx >= 0 ? ' (' + C4_NAMES[turnIdx] + ')' : '') +
            (turnBot
              ? ' wirft selbst ein<span class="thinkdots" aria-hidden="true"><i>.</i><i>.</i><i>.</i></span>'
              : ' ist dran …')) + '</span></p>';
    }
    if (room.status === 'waiting')
      html += '<p class="roomhint">🔴🟡 Nach dem Start: 7 Spalten × 6 Reihen, ' +
        'Spalte antippen und der Stein fällt nach unten. Vier in einer Reihe ' +
        '(waagerecht, senkrecht oder schräg) gewinnt, volle Spalten gehen nicht. ' +
        'Bot Tim/Bot Lisa wirft sichtbar selbst ein, klar als Bot erkennbar.</p>';
    html += boardWrap(
      c4BoardHtml(room, st, board, winLine, last, canPlay, myIdx, animSet),
      'Vier-gewinnt-Brett');
    var legend = players.map(function (pl, pi) {
      var n = board.reduce(function (sum, row) {
        return sum + row.filter(function (v) { return v === pi; }).length;
      }, 0);
      return '<span class="person inline">' + avatarHtml(seatPerson(room, pl.seat), true) +
        '<span class="c4-dot ' + (pi === 0 ? 'red' : 'yellow') + '" aria-hidden="true"></span>' +
        esc(C4_NAMES[pi] + ' · ' + seatLabel(room, pl.seat)) +
        ' (' + n + (n === 1 ? ' Stein' : ' Steine') + ')' +
        (pi === myIdx ? ' (du)' : '') + '</span>';
    }).join(' · ');
    html += '<p class="roomhint">Spieler: ' + (legend || 'noch keine Spieler') +
      (canPlay ? ' <strong>Spalte antippen (oder Taste 1–7): dein ' +
        C4_NAMES[myIdx] + 'er Stein fällt in die Spalte.</strong>' : '') + '</p>';
    if (draw && finished)
      html += '<p class="gamewinner winner-pop"><span class="trophy" aria-hidden="true">🤝</span>' +
        '<span>Unentschieden – Brett voll, keiner hat vier in einer Reihe. ' +
        'Revanche geht unten mit einem Tipp 🔁</span></p>';
    else if (winner)
      html += '<p class="gamewinner person winner-pop">' +
        '<span class="trophy" aria-hidden="true">✨</span>' +
        avatarHtml(seatPerson(room, winner.seat, winner)) +
        '<span>🏆 Gewinner: ' + esc(seatLabel(room, winner.seat)) +
        ' – die Gewinnlinie leuchtet. Revanche geht unten mit einem Tipp 🔁</span></p>';
    else if (room.status === 'finished')
      html += '<p class="gamewinner">🏁 Spiel beendet.</p>';
    var ranking = safeRanking98(room, st);
    if (ranking.length && finished)
      html += '<ol class="gameranking" aria-label="Rangliste">' + ranking.map(function (rk) {
        return '<li' + (rk.rank === 1 ? ' class="rank-gold"' : '') + '><span class="person">' +
          avatarHtml(seatPerson(room, rk.seat, rk), true) +
          '<span>' + esc(rk.rank) + '. ' + esc(seatLabel(room, rk.seat)) +
          ' – ' + esc(rk.score) + ' Punkte' + (rk.seat === room.mySeat ? ' (du)' : '') +
          '</span></span></li>';
      }).join('') + '</ol>';
    if (room.status === 'finished') // 75: auch Host-Ende, wie oberer Knopf
      html += '<div class="roombtns"><button type="button" class="playbtn" ' +
        'data-c4-rematch="1" data-focus-key="c4-rematch"' + (roomBusy ? ' disabled' : '') + '>🔁 Revanche: neuen Raum, gleiches Spiel</button></div>';
    if (room.status === 'playing' && me && me.spectator)
      html += '<p class="roomhint">👁️ Zuschauer – Mitspielen über „Bot-Platz übernehmen“ oben.</p>';
    else if (room.status === 'playing' && !me)
      html += '<p class="roomhint">Nicht Mitglied – erst als Zuschauer beitreten.</p>';
    else if (room.status === 'playing' && !myTurn && isPlayer)
      html += '<p class="roomhint">Kein Zug für dich.</p>';
    // Zusatz-Aktionen des Servers (z. B. Host: Spiel beenden);
    // die Spalten-Zuege selbst sind die Spalten-Knoepfe oben.
    var otherActions = actions.map(function (a, i) { return { a: a, i: i }; })
      .filter(function (x) {
        var a = x.a || {}, b = a.body || {};
        return a.id && ['drop', 'move', 'column', 'play', 'throw'].indexOf(a.id) < 0 &&
          b.column == null && b.col == null && b.x == null;
      });
    if (room.status === 'playing' && otherActions.length)
      html += '<div class="roombtns">' + otherActions.map(function (x) {
        return '<button type="button" class="detailbtn" data-c4-action="' + x.i +
          '" data-focus-key="c4-action-' + esc(x.a.id) + '-' + x.i + '"' +
          (roomBusy ? ' disabled' : '') + '>' + esc(x.a.label || x.a.id) + '</button>';
      }).join('') + '</div>';
    html += '</div>';
    setHtml(box, html);
    function dropInColumn(col) {
      if (!canPlay || roomBusy || c4LandingRow(board, col) < 0) return;
      sendGameAction(c4ActionForColumn(actions, col));
    }
    box.querySelectorAll('[data-c4-col]').forEach(function (b) {
      b.onclick = function () { dropInColumn(Number(b.dataset.c4Col)); };
    });
    var boardEl = box.querySelector('[data-c4-board]');
    if (boardEl) boardEl.onkeydown = function (e) {
      var col = Number(e.key) - 1;
      if (col >= 0 && col < C4_COLS) { e.preventDefault(); dropInColumn(col); }
    };
    box.querySelectorAll('[data-c4-action]').forEach(function (b) {
      b.onclick = function () { return sendGameAction(actions[Number(b.dataset.c4Action)]); };
    });
    var rematch = box.querySelector('[data-c4-rematch]');
    if (rematch) rematch.onclick = function () {
      var target = $('roomRematch');
      if (target && !target.hidden) target.click();
    };
    wireBoardView(box, 'input,.c4-col,.viewbtn');
    // Gewinnen: Konfetti nur bei echtem Server-Gewinner, einmalig.
    if (winner && room.status === 'finished' && !reducedMotion()) {
      var key2 = room.id + ':' + winner.seat;
      if (c4ConfettiKey !== key2) {
        c4ConfettiKey = key2;
        var conf = document.createElement('div');
        conf.className = 'confetti'; conf.setAttribute('aria-hidden', 'true');
        for (var ci = 0; ci < 44; ci++) {
          var piece = document.createElement('span');
          piece.style.left = Math.random() * 100 + '%';
          piece.style.background = C4_COLORS[ci % 2];
          piece.style.animationDelay = (Math.random() * 0.25) + 's';
          conf.appendChild(piece);
        }
        document.body.appendChild(conf);
        setTimeout(function () { conf.remove(); }, 3600);
      }
    }
  }
  // ---- Tic-Tac-Toe-Spielstand im Raum (Snapshot 57) ----
  // Echtes 3x3-Brett: jedes Feld ist ein Knopf, eigenes Zeichen
  // selbst setzen (antippen oder Taste 1-9), frische Zeichen
  // (eigener Zug UND Bot-Antwort) werden gezeichnet animiert,
  // Gewinn-Linie wird durch die 3 Zeichen gezogen + leuchtet.
  var tttPrevRoom = '', tttPrevBoard = null, tttAnimUntil = {},
    tttConfettiKey = '';
  function tttBoardHtml(st, board, marks, winLine, last, canPlay, myIdx, animSet) {
    var winSet = {};
    (winLine || []).forEach(function (cell) {
      winSet[cell[0] + ',' + cell[1]] = true;
    });
    var counts = [0, 0];
    board.forEach(function (row) {
      row.forEach(function (v) { if (v != null) counts[v]++; });
    });
    var legal = tttLegalCells(st, board);
    var html = '<div class="ttt-board" data-ttt-board="1" tabindex="0" role="group" ' +
      'aria-label="Tic-Tac-Toe-Brett, 3 mal 3 Felder. ' + marks[0] + ' hat ' +
      counts[0] + ' Zeichen, ' + marks[1] + ' hat ' + counts[1] + ' Zeichen.' +
      (canPlay ? ' Freies Feld antippen oder Taste 1 bis 9, um dein ' +
        marks[myIdx] + ' zu setzen.' : '') + '">' +
      '<div class="ttt-grid">';
    for (var r = 0; r < 3; r++) for (var c = 0; c < 3; c++) {
      var v = board[r][c], key = r + ',' + c, cell = r * 3 + c;
      var enabled = canPlay && v == null && legal.indexOf(cell) >= 0;
      html += '<button type="button" class="ttt-cell' +
        (winSet[key] ? ' win' : '') +
        (last && last[0] === r && last[1] === c ? ' last' : '') +
        '" data-ttt-cell="' + cell + '" data-focus-key="ttt-cell-' + cell + '"' +
        (enabled ? '' : ' disabled') +
        ' aria-label="Feld ' + (cell + 1) + ' (' + TTT_CELL_NAMES[cell] + '): ' +
        (v != null ? marks[v] + (winSet[key] ? ', Gewinn-Linie' : '')
          : enabled ? 'frei – antippen, dein ' + marks[myIdx] + ' setzen'
          : 'frei') + '">';
      if (v != null)
        html += tttMarkHtml(marks[v],
          (winSet[key] ? 'win ' : '') + (animSet[key] ? 'draw' : ''));
      else if (enabled)
        html += tttMarkHtml(marks[myIdx], 'ghost');
      html += '</button>';
    }
    html += '</div>';
    if (winLine && winLine.length === 3) {
      // Linie durch die Mittelpunkte der 3 Gewinn-Felder,
      // leicht ueber die aeusseren Felder hinaus verlängert.
      var pts = winLine.map(function (cell) {
        return [(cell[1] + 0.5) * 100, (cell[0] + 0.5) * 100];
      });
      var dx = pts[2][0] - pts[0][0], dy = pts[2][1] - pts[0][1];
      var len = Math.hypot(dx, dy) || 1, ext = 34;
      var x1 = pts[0][0] - dx / len * ext, y1 = pts[0][1] - dy / len * ext;
      var x2 = pts[2][0] + dx / len * ext, y2 = pts[2][1] + dy / len * ext;
      html += '<svg class="ttt-winline" viewBox="0 0 300 300" aria-hidden="true" ' +
        'focusable="false"><line x1="' + x1.toFixed(1) + '" y1="' + y1.toFixed(1) +
        '" x2="' + x2.toFixed(1) + '" y2="' + y2.toFixed(1) + '"/></svg>';
    }
    return html + '</div>';
  }
  function renderTicTacToeState(room, me) {
    var box = $('gameActions'), st = room.state || {};
    var isPlayer = !!(me && !me.spectator);
    if (room.status === 'playing' && !room.state) {
      setHtml(box, '<p class="roomhint">❌ Spielstand wird vom Server geladen …</p>');
      return;
    }
    var players = Array.isArray(st.players) && st.players.length
      ? st.players.slice(0, 2)
      : (room.players || []).filter(function (x) { return !x.spectator; })
          .slice(0, 2).map(function (x) { return { seat: x.seat }; });
    var marks = tttMarks(st, players);
    var board = normalizeTttBoard(Object.assign({}, st, { players: players }));
    var winLine = normalizeTttWinLine(st, board);
    var draw = tttIsDraw(st, board, winLine);
    var winner = safeWinner98(room, st);
    if (!winner && winLine && (room.status === 'finished' || st.game_over)) {
      var wp = players[board[winLine[0][0]][winLine[0][1]]];
      if (wp) winner = { seat: wp.seat };
    }
    var finished = room.status === 'finished' || !!st.game_over || !!winner || draw;
    var last = tttLastMove(st, board);
    var myIdx = players.findIndex(function (pl) {
      return room.mySeat != null && String(pl.seat) === String(room.mySeat);
    });
    var actions = Array.isArray(st.actions) ? st.actions : [];
    var myTurn = room.status === 'playing' && !finished && isPlayer && myIdx >= 0 &&
      (!!st.your_turn ||
        (st.turn_seat != null && String(st.turn_seat) === String(room.mySeat)) ||
        (st.turn_seat == null && !st.your_turn && actions.some(function (a) {
          return a && ['place', 'move', 'play', 'mark', 'set', 'cell']
            .indexOf(a.id) >= 0;
        })));
    var canPlay = myTurn && !roomBusy;
    // Zeichen-Animation nur fuer wirklich neue Zeichen seit dem
    // letzten echten Stand (eigener Zug UND Bot-Antwort; beim
    // ersten Betreten wird nichts gezeichnet). Zeitfenster,
    // damit ein sofortiges Neu-Rendern sie nicht abschneidet.
    var animSet = {};
    if (tttPrevRoom !== String(room.id) || !tttPrevBoard) {
      tttPrevRoom = String(room.id); tttAnimUntil = {};
    } else if (!reducedMotion()) {
      var fresh = 0;
      for (var r = 0; r < 3; r++) for (var c = 0; c < 3; c++)
        if (tttPrevBoard[r][c] == null && board[r][c] != null)
          tttAnimUntil[r + ',' + c] = Date.now() + 900 + (fresh++) * 260;
    }
    tttPrevBoard = board.map(function (row) { return row.slice(); });
    Object.keys(tttAnimUntil).forEach(function (k) {
      if (tttAnimUntil[k] > Date.now()) animSet[k] = true;
      else delete tttAnimUntil[k];
    });
    var html = '<div class="gamestate" aria-live="polite">';
    html += '<p class="gamemsg">' + esc(st.message ||
      (room.status === 'waiting'
        ? '❌⭕ Tic-Tac-Toe: ' + marks[0] + ' beginnt, sobald der Host startet.'
        : 'Tic-Tac-Toe läuft.')) + '</p>';
    if (room.status === 'playing' && st.turn_seat && !finished) {
      var turnPerson = seatPerson(room, st.turn_seat);
      var turnBot = !!(turnPerson && (turnPerson.kind === 'ai' || turnPerson.is_ai));
      var turnIdx = players.findIndex(function (pl) {
        return String(pl.seat) === String(st.turn_seat);
      });
      html += '<p class="turnbanner' + (myTurn ? ' mine' : '') + '">' +
        avatarHtml(turnPerson, true) +
        (turnIdx >= 0
          ? '<span class="ttt-chip ' + (marks[turnIdx] === 'X' ? 'x' : 'o') +
            '" aria-hidden="true">' + marks[turnIdx] + '</span>' : '') +
        '<span>' + (myTurn
          ? '<strong>👉 Du bist dran (' + marks[myIdx] +
            ')</strong> – freies Feld antippen, dein Zeichen wird gesetzt!'
          : esc(seatLabel(room, st.turn_seat)) +
            (turnIdx >= 0 ? ' (' + marks[turnIdx] + ')' : '') +
            (turnBot
              ? ' setzt selbst<span class="thinkdots" aria-hidden="true"><i>.</i><i>.</i><i>.</i></span>'
              : ' ist dran …')) + '</span></p>';
    }
    if (room.status === 'waiting')
      html += '<p class="roomhint">❌⭕ Nach dem Start: 3 × 3 Felder, ' +
        'freies Feld antippen und dein X oder O wird gezeichnet. Drei in einer Reihe ' +
        '(waagerecht, senkrecht oder schräg) gewinnt, besetzte Felder gehen nicht. ' +
        'Bot Tim/Bot Lisa setzt sichtbar selbst, klar als Bot erkennbar.</p>';
    html += boardWrap(
      tttBoardHtml(st, board, marks, winLine, last, canPlay, myIdx, animSet),
      'Tic-Tac-Toe-Brett');
    var legend = players.map(function (pl, pi) {
      var n = board.reduce(function (sum, row) {
        return sum + row.filter(function (v) { return v === pi; }).length;
      }, 0);
      return '<span class="person inline">' + avatarHtml(seatPerson(room, pl.seat), true) +
        '<span class="ttt-chip ' + (marks[pi] === 'X' ? 'x' : 'o') +
        '" aria-hidden="true">' + marks[pi] + '</span>' +
        esc(marks[pi] + ' · ' + seatLabel(room, pl.seat)) +
        ' (' + n + (n === 1 ? ' Zeichen' : ' Zeichen') + ')' +
        (pi === myIdx ? ' (du)' : '') + '</span>';
    }).join(' · ');
    html += '<p class="roomhint">Spieler: ' + (legend || 'noch keine Spieler') +
      (canPlay ? ' <strong>Freies Feld antippen (oder Taste 1–9): dein ' +
        marks[myIdx] + ' wird gesetzt.</strong>' : '') + '</p>';
    if (draw && finished)
      html += '<p class="gamewinner winner-pop"><span class="trophy" aria-hidden="true">🤝</span>' +
        '<span>Unentschieden – Brett voll, keiner hat drei in einer Reihe. ' +
        'Revanche geht unten mit einem Tipp 🔁</span></p>';
    else if (winner)
      html += '<p class="gamewinner person winner-pop">' +
        '<span class="trophy" aria-hidden="true">✨</span>' +
        avatarHtml(seatPerson(room, winner.seat, winner)) +
        '<span>🏆 Gewinner: ' + esc(seatLabel(room, winner.seat)) +
        ' – die Gewinn-Linie leuchtet. Revanche geht unten mit einem Tipp 🔁</span></p>';
    else if (room.status === 'finished')
      html += '<p class="gamewinner">🏁 Spiel beendet.</p>';
    var ranking = safeRanking98(room, st);
    if (ranking.length && finished)
      html += '<ol class="gameranking" aria-label="Rangliste">' + ranking.map(function (rk) {
        return '<li' + (rk.rank === 1 ? ' class="rank-gold"' : '') + '><span class="person">' +
          avatarHtml(seatPerson(room, rk.seat, rk), true) +
          '<span>' + esc(rk.rank) + '. ' + esc(seatLabel(room, rk.seat)) +
          ' – ' + esc(rk.score) + ' Punkte' + (rk.seat === room.mySeat ? ' (du)' : '') +
          '</span></span></li>';
      }).join('') + '</ol>';
    if (room.status === 'finished') // 75: auch Host-Ende, wie oberer Knopf
      html += '<div class="roombtns"><button type="button" class="playbtn" ' +
        'data-ttt-rematch="1" data-focus-key="ttt-rematch"' + (roomBusy ? ' disabled' : '') + '>🔁 Revanche: neuen Raum, gleiches Spiel</button></div>';
    if (room.status === 'playing' && me && me.spectator)
      html += '<p class="roomhint">👁️ Zuschauer – Mitspielen über „Bot-Platz übernehmen“ oben.</p>';
    else if (room.status === 'playing' && !me)
      html += '<p class="roomhint">Nicht Mitglied – erst als Zuschauer beitreten.</p>';
    else if (room.status === 'playing' && !myTurn && isPlayer)
      html += '<p class="roomhint">Kein Zug für dich.</p>';
    // Zusatz-Aktionen des Servers (z. B. Host: Spiel beenden);
    // die Feld-Zuege selbst sind die Feld-Knoepfe oben.
    var otherActions = actions.map(function (a, i) { return { a: a, i: i }; })
      .filter(function (x) {
        var a = x.a || {}, b = a.body || {};
        return a.id && ['place', 'move', 'play', 'mark', 'set', 'cell',
          'tic-tac-toe', 'tictactoe'].indexOf(a.id) < 0 &&
          b.cell == null && b.index == null && b.row == null;
      });
    if (room.status === 'playing' && otherActions.length)
      html += '<div class="roombtns">' + otherActions.map(function (x) {
        return '<button type="button" class="detailbtn" data-ttt-action="' + x.i +
          '" data-focus-key="ttt-action-' + esc(x.a.id) + '-' + x.i + '"' +
          (roomBusy ? ' disabled' : '') + '>' + esc(x.a.label || x.a.id) + '</button>';
      }).join('') + '</div>';
    html += '</div>';
    setHtml(box, html);
    function placeOnCell(cell) {
      if (!canPlay || roomBusy) return;
      if (board[Math.floor(cell / 3)][cell % 3] != null) return;
      if (tttLegalCells(st, board).indexOf(cell) < 0) return;
      sendGameAction(tttActionForCell(actions, cell));
    }
    box.querySelectorAll('[data-ttt-cell]').forEach(function (b) {
      b.onclick = function () { placeOnCell(Number(b.dataset.tttCell)); };
    });
    var boardEl = box.querySelector('[data-ttt-board]');
    if (boardEl) boardEl.onkeydown = function (e) {
      var cell = Number(e.key) - 1;
      if (cell >= 0 && cell < 9) { e.preventDefault(); placeOnCell(cell); }
    };
    box.querySelectorAll('[data-ttt-action]').forEach(function (b) {
      b.onclick = function () { return sendGameAction(actions[Number(b.dataset.tttAction)]); };
    });
    var rematch = box.querySelector('[data-ttt-rematch]');
    if (rematch) rematch.onclick = function () {
      var target = $('roomRematch');
      if (target && !target.hidden) target.click();
    };
    wireBoardView(box, 'input,.ttt-cell,.viewbtn');
    // Gewinnen: Konfetti nur bei echtem Server-Gewinner, einmalig.
    if (winner && room.status === 'finished' && !reducedMotion()) {
      var key2 = room.id + ':' + winner.seat;
      if (tttConfettiKey !== key2) {
        tttConfettiKey = key2;
        var conf = document.createElement('div');
        conf.className = 'confetti'; conf.setAttribute('aria-hidden', 'true');
        for (var ci = 0; ci < 44; ci++) {
          var piece = document.createElement('span');
          piece.style.left = Math.random() * 100 + '%';
          piece.style.background = TTT_COLORS[ci % 2];
          piece.style.animationDelay = (Math.random() * 0.25) + 's';
          conf.appendChild(piece);
        }
        document.body.appendChild(conf);
        setTimeout(function () { conf.remove(); }, 3600);
      }
    }
  }
  // ---- Snapshot 58: Wuerfel-Historie Mensch (alle Spieler) ----
  // Jeder Spieler hat seinen eigenen Wuerfel in seiner Farbe.
  // Ergebnisse kommen vom Server: bevorzugt aus Engine-Feldern
  // (dice_by_seat/last_rolls/last_roll, falls KI4 sie liefert),
  // sonst aus den beobachteten Server-Staenden (Phase "move" =
  // Wurf des Spielers am Zug; "🎲 N" in der Server-Meldung =
  // Wurf ohne Zugmoeglichkeit). Nichts wird erfunden: ohne
  // beobachteten Wurf steht ehrlich "noch kein Wurf" am Wuerfel.
  var ludoDiceHist = { room: '', bySeat: Object.create(null), list: [], lastTurnSeat: null, seenSig: '', first: true };
  function ludoDiceObserve(room, st) {
    var players = (st.players || []).slice(0, 4); // 111 max 4 Haeuser/Wuerfel
    var seats = Object.create(null); // Snapshot 101
    players.forEach(function (p) { seats[p.seat] = true; });
    if (ludoDiceHist.room !== String(room.id)) {
      ludoDiceHist = { room: String(room.id),
        bySeat: Object.create(null), list: [],
        lastTurnSeat: null, seenSig: '', first: true };
      try {
        var saved = JSON.parse(sessionStorage.getItem('flivanto-ludo-dice-' + room.id) || 'null');
        if (saved && saved.bySeat && typeof saved.bySeat === 'object' &&
            Array.isArray(saved.list)) {
          // Snapshot 101: gespeicherte Historie saeubern
          // (kaputte Werte/Sitze, Proto-Schluessel).
          Object.keys(saved.bySeat).slice(0, 8).forEach(function (sk) {
            var sv = Number(saved.bySeat[sk]);
            if (Number.isInteger(sv) && sv >= 1 && sv <= 6)
              ludoDiceHist.bySeat[seatKey124(sk)] = sv; // 124
          });
          ludoDiceHist.list = saved.list.slice(-1).filter(function (e101) { // 108 nur letzter Wurf intern (Dedupe), keine Historie
            return e101 && typeof e101 === 'object' &&
              e101.seat != null &&
              Number.isInteger(Number(e101.value)) &&
              Number(e101.value) >= 1 && Number(e101.value) <= 6;
          }).map(function (e101) {
            return { seat: seatKey124(e101.seat), // 124
              value: Number(e101.value) };
          });
        }
      } catch (e) {}
    }
    var valid = function (seat, v) {
      // 118: true/[6] wurde per Number() zum Wurf 1/6
      return (typeof seat === 'string' ||
          typeof seat === 'number') && seats[seat] &&
        (typeof v === 'number' || typeof v === 'string') &&
        Number.isInteger(Number(v)) &&
        Number(v) >= 1 && Number(v) <= 6;
    };
    var prevBySeat = Object.assign(Object.create(null), ludoDiceHist.bySeat);
    var engineChangedSeat = null;
    // Engine-Felder (KI4: dice_by_player + last_rolls je Sitz,
    // dazu defensiv weitere Schreibweisen).
    // 118: Engine-Felder gedeckelt scannen (Riesen-Array/
    // Objekt fror das Handy ein, nur 4 Wuerfel zaehlen).
    if (Array.isArray(st.dice_by_player))
      st.dice_by_player.slice(0, 16).forEach(function (e) {
      if (e && valid(e.seat, e.value)) ludoDiceHist.bySeat[e.seat] = Number(e.value);
    });
    if (st.last_rolls && typeof st.last_rolls === 'object' && !Array.isArray(st.last_rolls)) {
      var nLr118 = 0;
      for (var seatLr118 in st.last_rolls) {
        if (++nLr118 > 16) break;
        var e = st.last_rolls[seatLr118];
        var v = e && typeof e === 'object' ? e.value : e;
        if (valid(seatLr118, v))
          ludoDiceHist.bySeat[seatLr118] = Number(v);
      }
    }
    var bySeatRaw = st.dice_by_seat || st.diceBySeat || st.last_dice_by_seat || null;
    if (bySeatRaw && typeof bySeatRaw === 'object' &&
        !Array.isArray(bySeatRaw)) {
      var nBs118 = 0;
      for (var seatBs118 in bySeatRaw) {
        if (++nBs118 > 16) break;
        if (valid(seatBs118, bySeatRaw[seatBs118]))
          ludoDiceHist.bySeat[seatBs118] =
            Number(bySeatRaw[seatBs118]);
      }
    }
    players.forEach(function (p) {
      var v = p.last_dice != null ? p.last_dice : p.dice;
      if (valid(p.seat, v)) ludoDiceHist.bySeat[p.seat] = Number(v);
    });
    var lastRolls = st.last_rolls || st.roll_history || st.rolls || null;
    if (Array.isArray(lastRolls) && lastRolls.length) {
      var mapped = lastRolls.slice(-16).map(function (r) { // 118
        if (!r || typeof r !== 'object') return null;
        var seat = r.seat != null ? r.seat : r.player_seat;
        var v = r.value != null ? r.value : r.dice != null ? r.dice : r.roll;
        return valid(seat, v) ? { seat: seat, value: Number(v) } : null;
      }).filter(Boolean);
      if (mapped.length) {
        ludoDiceHist.list = mapped.slice(-1); // 108 alte Wuerfel weg
        mapped.forEach(function (r) { ludoDiceHist.bySeat[r.seat] = r.value; });
      }
    }
    var lr = st.last_roll || st.last_throw || null;
    if (lr && typeof lr === 'object') {
      var lrSeat = lr.seat != null ? lr.seat : lr.player_seat;
      var lrVal = lr.value != null ? lr.value : lr.dice;
      if (valid(lrSeat, lrVal)) ludoDiceHist.bySeat[lrSeat] = Number(lrVal);
    }
    // Beobachteter Wurf aus dem aktuellen Server-Stand.
    var diceVal = Array.isArray(st.dice) ? st.dice[0] : st.dice;
    var seat = null, value = null, afterMove = false;
    // Spieler vor dem aktuellen Zug in der Reihenfolge: Sein Wurf
    // steht noch im Server-Stand (st.dice), auch wenn ein Bot
    // serverseitig schon gewuerfelt UND gezogen hat, bevor der
    // naechste Stand beim Frontend ankommt.
    function prevPlayerSeat() {
      var idx = players.findIndex(function (pl) {
        return st.turn_seat != null &&
          String(pl.seat) === String(st.turn_seat); }); // 118
      if (idx < 0 || players.length < 2) return null;
      for (var k = 1; k <= players.length; k++) {
        var cand = players[(idx - k + players.length * k) % players.length];
        if (cand && !cand.left) return cand.seat;
      }
      return null;
    }
    var msg = String(st.message || '');
    if ((st.phase === 'move' || st.phase === 'ended') && valid(st.turn_seat, diceVal)) {
      seat = st.turn_seat; value = Number(diceVal);
    } else if (valid(st.turn_seat, diceVal) || /^🎲\s*[1-6]\b/.test(msg)) {
      var m = /^🎲\s*([1-6])\b/.exec(msg);
      value = m ? Number(m[1]) : Number(diceVal);
      // Extra-Wurf nach 6: derselbe Spieler ist nochmal dran,
      // der Wuerfel zeigt noch seinen Wurf.
      seat = msg.indexOf('nochmal') >= 0 ? st.turn_seat : prevPlayerSeat();
      afterMove = true;
      if (!valid(seat, value)) { seat = null; value = null; }
    }
    var justRolledSeat = null;
    if (seat != null && value) { // 120 Sitz 0 wuerfelte unsichtbar
      // 118: Meldung in der Signatur = gleicher Wurf rollte
      // erneut, wenn nur der Server-Text wechselte.
      // move_count unterscheidet echte Folgewuerfe.
      var sig = room.id + ':' + seat + ':' + value + ':' + (st.phase || '') +
        ':' + (st.move_count != null ? st.move_count
          : (st.message || '')) +
        ':' + JSON.stringify(st.tokens || {});
      if (sig !== ludoDiceHist.seenSig) {
        var isFirst = ludoDiceHist.first;
        ludoDiceHist.seenSig = sig;
        ludoDiceHist.bySeat[seat] = value;
        var lastEntry = ludoDiceHist.list[ludoDiceHist.list.length - 1];
        // Gleicher Wurf nach dem Ziehen (Phase roll, Wuerfel zeigt
        // noch den Wert) ist kein neuer Wurf in der Liste.
        var duplicate = afterMove && lastEntry &&
          lastEntry.seat === seat && lastEntry.value === value;
        if (!duplicate && (!isFirst || !ludoDiceHist.list.length)) {
          ludoDiceHist.list.push({ seat: seat, value: value });
          ludoDiceHist.list = ludoDiceHist.list.slice(-1); // 108
        }
        if (!isFirst && !duplicate) justRolledSeat = seat; //131 kein zweiter Roll
        try {
          sessionStorage.setItem('flivanto-ludo-dice-' + room.id,
            JSON.stringify({ bySeat: ludoDiceHist.bySeat })); // 108 keine Historie speichern
        } catch (e) {}
      }
    }
    // Engine meldet neuen Wurf eines Sitzes (auch Bot zwischen
    // zwei Staenden): dessen Wuerfel rollt sichtbar.
    if (!ludoDiceHist.first && justRolledSeat == null) { // 120
      Object.keys(ludoDiceHist.bySeat).forEach(function (seat) {
        if (prevBySeat[seat] !== ludoDiceHist.bySeat[seat] &&
            prevBySeat[seat] != null) engineChangedSeat = seat;
      });
      if (engineChangedSeat != null) justRolledSeat = engineChangedSeat; // 120
    }
    if (st.turn_seat != null) ludoDiceHist.lastTurnSeat = st.turn_seat; // 119 Sitz 0
    ludoDiceHist.first = false;
    return { bySeat: ludoDiceHist.bySeat, list: ludoDiceHist.list,
      justRolledSeat: justRolledSeat };
  }
  var wiredDice = typeof WeakSet !== 'undefined' ? new WeakSet() : null;
  var wiredTokens = typeof WeakSet !== 'undefined' ? new WeakSet() : null;
  var currentLudoRoll = null, currentMoveToken = null;

  // ---- Snapshot 66: 3D/2D von oben auch fuer die Tisch-
  // Spiele Mau-Mau, Kniffel (Wuerfel-Tisch) und Quiz (Karte).
  // Vorher hatten nur die 5 Brett-/Tischspiele Mensch, Vier
  // gewinnt, Tic-Tac-Toe, Domino und Memory den Umschalter.
  // Gleiches Muster: Auswahl je Spiel gemerkt, Wechsel nur
  // Klasse/Transform am vorhandenen Knoten (kein Flackern),
  // Hand/Wertungsblock bleiben flach lesbar und tippbar.
  var tableViewModes = {};
  function tableViewMode(kind) {
    if (!tableViewModes[kind]) {
      tableViewModes[kind] = '3d';
      try {
        var saved = localStorage.getItem('flivanto-' + kind + '-view');
        if (saved === '2d' || saved === '3d') tableViewModes[kind] = saved;
      } catch (e) {}
    }
    return tableViewModes[kind];
  }
  function tableTiltDeg(kind) {
    return kind === 'quiz' ? 14 : kind === 'kniffel' ? 18 : 22;
  }
  function tableTransform(kind) {
    return 'rotateX(' + (tableViewMode(kind) === '3d'
      ? tableTiltDeg(kind) : 0) + 'deg)';
  }
  function tableViewControls(kind, label, hint3d) {
    var mode = tableViewMode(kind);
    return '<div class="boardctl table-viewctl" aria-label="Ansicht ' +
      esc(label) + '">' +
      '<span class="viewtoggle" role="group" aria-label="Ansicht wählen: 3D von oben oder 2D von oben">' +
      '<button type="button" class="detailbtn viewbtn' + (mode === '3d' ? ' on' : '') +
      '" data-table-view="' + kind + ':3d" data-focus-key="' + kind +
      '-view-3d" aria-pressed="' + (mode === '3d') + '">🧊 3D von oben</button>' +
      '<button type="button" class="detailbtn viewbtn' + (mode === '2d' ? ' on' : '') +
      '" data-table-view="' + kind + ':2d" data-focus-key="' + kind +
      '-view-2d" aria-pressed="' + (mode === '2d') + '">⬜ 2D von oben</button></span>' +
      '<span data-table-viewhint="' + kind + '">' + (mode === '3d'
        ? esc(hint3d) : 'Flach von oben') + '</span></div>';
  }
  function tableSceneOpen(kind) {
    var mode = tableViewMode(kind);
    return '<div class="table-scene view-' + mode +
      '" data-view-kind="' + kind + '"><div class="table-tilt view-' + mode +
      '" data-table-tilt="' + kind + '" style="transform:' +
      tableTransform(kind) + '">';
  }
  function applyTableView(box, kind, hint3d) {
    var mode = tableViewMode(kind);
    var scene = box.querySelector('[data-view-kind="' + kind + '"]');
    var tilt = box.querySelector('[data-table-tilt="' + kind + '"]');
    [scene, tilt].forEach(function (n) {
      if (!n) return;
      n.classList.toggle('view-3d', mode === '3d');
      n.classList.toggle('view-2d', mode === '2d');
    });
    if (tilt) tilt.style.transform = tableTransform(kind);
    box.querySelectorAll('[data-table-view]').forEach(function (btn) {
      var parts = String(btn.dataset.tableView || '').split(':');
      if (parts[0] !== kind) return;
      var on = parts[1] === mode;
      btn.classList.toggle('on', on);
      btn.setAttribute('aria-pressed', String(on));
    });
    var hint = box.querySelector('[data-table-viewhint="' + kind + '"]');
    if (hint) setText(hint, mode === '3d' ? hint3d : 'Flach von oben');
  }
  function setTableViewMode(kind, mode, box, hint3d) {
    if (mode !== '3d' && mode !== '2d') return;
    tableViewModes[kind] = mode;
    try { localStorage.setItem('flivanto-' + kind + '-view', mode); }
    catch (e) {}
    if (box) applyTableView(box, kind, hint3d); // kein Neuaufbau
  }
  function wireTableView(box, kind, hint3d) {
    box.querySelectorAll('[data-table-view]').forEach(function (btn) {
      var parts = String(btn.dataset.tableView || '').split(':');
      if (parts[0] !== kind) return;
      btn.onclick = function () {
        setTableViewMode(kind, parts[1], box, hint3d);
      };
    });
  }

  // ---- Snapshot 58: Kniffel im Raum ----
  var kniffelLocal = { room: '', sig: '', held: [false, false, false, false, false] };
  var kniffelPrev = { room: '', sheets: null, banner: '', diceSig: '',
    seen: false, rollLockUntil: 0, rollLockTimer: null };
  function kniffelActions(actions) {
    var out = { roll: null, keepByIndex: {}, keepGeneric: null,
      scoreByCat: {}, scoreGeneric: null, others: [] };
    (Array.isArray(actions) ? actions : []).forEach(function (a) {
      if (!a || !a.id) return;
      var id = cleanText99(a.id).toLowerCase(); // 123
      var body = a.body && typeof a.body === 'object' ? a.body : {};
      var cat = kniffelCatId(body.category != null ? body.category
        : body.cat != null ? body.cat : body.category_id);
      if (!cat && (id === 'score' || id === 'choose' || id === 'enter' ||
          id === 'category' || id === 'eintragen')) {
        var label = String(a.label || '');
        var found = KNIFFEL_CATS.find(function (c) {
          return label.indexOf(c.label) >= 0;
        });
        if (found) cat = found.id;
      }
      if (id === 'roll' || id === 'throw' || id === 'wuerfeln' || id === 'dice') {
        if (!out.roll) out.roll = a;
      } else if (id === 'keep' || id === 'hold' || id === 'toggle' ||
          id === 'behalten' || id === 'keep_die' || id === 'hold_die') {
        var idx = body.index != null ? body.index
          : body.die != null ? body.die
          : body.position != null ? body.position : body.dice_index;
        if (Number.isInteger(Number(idx)) && idx != null &&
            Number(idx) >= 0 && Number(idx) <= 4) out.keepByIndex[Number(idx)] = a;
        else if (!out.keepGeneric) out.keepGeneric = a;
      } else if (cat && (id === 'score' || id === 'choose' || id === 'enter' ||
          id === 'category' || id === 'eintragen' || body.category != null || body.cat != null)) {
        if (!out.scoreByCat[cat]) out.scoreByCat[cat] = a;
      } else if (id === 'score' || id === 'choose' || id === 'enter' ||
          id === 'category' || id === 'eintragen') {
        if (!out.scoreGeneric) out.scoreGeneric = a;
      } else out.others.push(a);
    });
    return out;
  }
  function renderKniffelState(room, me) {
    var box = $('gameActions'), st = room.state || {};
    var isPlayer = !!(me && !me.spectator);
    if (room.status === 'waiting') {
      setHtml(box, '<p class="roomhint">🎲 Nach dem Start steht hier Kniffel: ' +
        '5 Würfel in deiner Spielerfarbe, 3 Würfe, Würfel behalten antippen, ' +
        'Wertungsblock mit 13 Kategorien. Bot Tim/Bot Lisa würfelt selbst mit.</p>');
      return;
    }
    if (room.status === 'playing' && !room.state) {
      setHtml(box, '<p class="roomhint">🎲 Spielstand wird vom Server geladen …</p>');
      return;
    }
    var players = Array.isArray(st.players) && st.players.length
      ? st.players.slice(0, 4)
      : (room.players || []).filter(function (x) { return !x.spectator; })
          .slice(0, 4).map(function (x) { return { seat: x.seat }; });
    var k = normalizeKniffel(st, players);
    var actions = Array.isArray(st.actions) ? st.actions : [];
    var ka = kniffelActions(actions);
    // 121: Sitz 0 / Zahl-vs-String (s. normalizeRoom).
    var myIdx = players.findIndex(function (pl) {
      return room.mySeat != null && pl.seat != null &&
        String(pl.seat) === String(room.mySeat); });
    var turnIdx = players.findIndex(function (pl) {
      return st.turn_seat != null && pl.seat != null &&
        String(pl.seat) === String(st.turn_seat); });
    var myTurn = !!(isPlayer && room.status === 'playing' &&
      (st.your_turn || (room.mySeat != null &&
        st.turn_seat != null &&
        String(st.turn_seat) === String(room.mySeat))));
    // Lokale Behalten-Auswahl mit Server-Stand abgleichen.
    var heldSig = room.id + ':' +
      (st.turn_seat == null ? '' : st.turn_seat) + ':' + // 121
      (k.heldKnown ? (k.rollsUsed || 0) + ':' + k.held.join('') : 'local');
    if (kniffelLocal.room !== String(room.id) || kniffelLocal.sig !== heldSig) {
      kniffelLocal = { room: String(room.id), sig: heldSig, held: k.held.slice() };
    }
    var held = kniffelLocal.held;
    var rollsLeft = k.rollsLeft;
    // Snapshot 69 (Hats): Erst weiter, wenn der Wurf beendet ist.
    // Neuer echter Server-Wurf (auch der allererste im Raum und
    // der erste Wurf des naechsten Spielers): Wuerfel rollen
    // sichtbar 950 ms, so lange sind Wuerfeln/Behalten/Eintragen
    // gesperrt, danach automatische Freigabe. Beim Betreten
    // mitten im Zug (erster Stand) keine Sperre/Animation.
    if (kniffelPrev.room !== String(room.id))
      kniffelPrev = { room: String(room.id), sheets: null, banner: '',
        diceSig: '', seen: false, rollLockUntil: 0, rollLockTimer: null };
    var kniffelDiceSig69 = room.id + ':' +
      (st.turn_seat == null ? '' : st.turn_seat) + ':' + // 121
      k.dice.join(',') + ':' + (k.rollsUsed || 0);
    var kniffelJustRolled69 = false;
    if (room.status === 'playing') {
      if (!kniffelPrev.seen) {
        kniffelPrev.seen = true;
        kniffelPrev.diceSig = k.hasDice ? kniffelDiceSig69 : '';
      } else if (k.hasDice && kniffelDiceSig69 !== kniffelPrev.diceSig) {
        kniffelPrev.diceSig = kniffelDiceSig69;
        kniffelJustRolled69 = !reducedMotion();
        if (kniffelJustRolled69)
          kniffelPrev.rollLockUntil = Math.max(kniffelPrev.rollLockUntil,
            Date.now() + 950);
      } else if (!k.hasDice) kniffelPrev.diceSig = '';
    }
    var kniffelLocked69 = room.status === 'playing' &&
      Date.now() < kniffelPrev.rollLockUntil;
    if (kniffelLocked69) {
      if (kniffelPrev.rollLockTimer) clearTimeout(kniffelPrev.rollLockTimer);
      var kniffelLockRoom69 = String(room.id);
      kniffelPrev.rollLockTimer = setTimeout(function () {
        kniffelPrev.rollLockTimer = null;
        if (currentRoom && String(currentRoom.id) === kniffelLockRoom69)
          renderRoom();
      }, Math.max(30, kniffelPrev.rollLockUntil - Date.now() + 30));
    }
    var canRoll = !!(myTurn && !roomBusy && !kniffelLocked69 &&
      (rollsLeft == null || rollsLeft > 0) &&
      k.phase !== 'score' && k.phase !== 'ended' && k.canRoll !== false &&
      (ka.roll || st.your_turn));
    // Snapshot 81: wie canRoll + alle anderen Spiele - waehrend
    // Busy gesperrt statt aktiv aussehen und Tipp verwerfen.
    var canKeep = !!(myTurn && k.hasDice && !kniffelLocked69 && !roomBusy &&
      (rollsLeft == null || rollsLeft > 0));
    var canScore = !!(myTurn && k.hasDice && !kniffelLocked69 && !roomBusy &&
      k.canScore !== false &&
      (k.rollsUsed == null || k.rollsUsed > 0));
    // Letzter Eintrag: Server-Feld oder ehrlicher Block-Vergleich.
    var banner = '';
    if (k.lastScore && typeof k.lastScore === 'object') {
      var lsSeat = k.lastScore.seat != null ? k.lastScore.seat : k.lastScore.player_seat;
      var lsCat = kniffelCatId(k.lastScore.category != null ? k.lastScore.category : k.lastScore.cat);
      var lsPts = kniffelSheetValue(k.lastScore.points != null
        ? k.lastScore.points : k.lastScore.value);
      if (lsSeat && lsCat)
        banner = '✍️ ' + seatLabel(room, lsSeat) + ' hat ' +
          (lsPts != null ? lsPts + ' Punkte bei ' : '') + kniffelCatLabel(lsCat) + ' eingetragen.';
    }
    if (kniffelPrev.room !== String(room.id)) {
      kniffelPrev = { room: String(room.id), sheets: null, banner: '',
        diceSig: '', seen: false, rollLockUntil: 0, rollLockTimer: null };
    }
    if (kniffelPrev.sheets) {
      players.forEach(function (pl) {
        KNIFFEL_CATS.forEach(function (c) {
          var before = kniffelPrev.sheets[pl.seat] ? kniffelPrev.sheets[pl.seat][c.id] : null;
          var now = k.sheets[pl.seat] ? k.sheets[pl.seat][c.id] : null;
          if (before == null && now != null)
            kniffelPrev.banner = '✍️ ' + seatLabel(room, pl.seat) + ' hat ' + now +
              ' Punkte bei ' + c.label + ' eingetragen.';
        });
      });
    }
    kniffelPrev.sheets = JSON.parse(JSON.stringify(k.sheets));
    if (!banner) banner = kniffelPrev.banner;
    var winner = safeWinner98(room, st);
    var html = '<div class="gamestate kniffel" aria-live="polite">';
    html += '<p class="gamemsg">' + esc(st.message || 'Kniffel läuft.') + '</p>';
    if (room.status === 'playing' && st.turn_seat) {
      var turnPerson = seatPerson(room, st.turn_seat);
      var turnBot = !!(turnPerson && (turnPerson.kind === 'ai' || turnPerson.is_ai));
      html += '<p class="turnbanner' + (myTurn ? ' mine' : '') + '">' +
        avatarHtml(turnPerson, true) + '<span>' + (myTurn
          ? '<strong>👉 Du bist dran</strong> – ' +
            (!k.hasDice ? 'würfle deine 5 ' + colorName100(myIdx >= 0 ? myIdx : 0) + 'en Würfel!'
              : rollsLeft > 0 ? 'Würfel behalten antippen, nochmal würfeln oder eintragen!'
              : 'trag dein Ergebnis in eine Kategorie ein!')
          : esc(seatLabel(room, st.turn_seat)) + (turnBot
            ? ' würfelt selbst' +
              '<span class="thinkdots" aria-hidden="true"><i>.</i><i>.</i><i>.</i></span>'
            : ' ist dran …')) + '</span></p>';
    }
    if (banner) html += '<p class="roomhint kniffel-banner">' + esc(banner) + '</p>';
    // Spieler-Chips mit Farbe + Block-Summe (alle sichtbar).
    html += '<div class="kniffel-players" aria-label="Spieler und Punkte">' +
      players.map(function (pl, pi) {
        return '<span class="kniffel-player' + (pi === turnIdx ? ' active' : '') +
          (pl.seat === room.mySeat ? ' mine' : '') + '" style="--pc:' + playerColor100(pi) + '">' +
          avatarHtml(seatPerson(room, pl.seat), true) +
          '<span><span class="dot" style="background:' + playerColor100(pi) + '"></span>' +
          esc(colorName100(pi) + ' · ' + seatLabel(room, pl.seat)) +
          (pl.seat === room.mySeat ? ' (du)' : '') + '<br><strong>' +
          esc(k.totals[pl.seat]) + ' Punkte</strong> · ' +
          kniffelFilledCount(k.sheets[pl.seat]) + '/13 Kategorien' +
          (Array.isArray(k.lastDice[pl.seat]) // 123
            ? '<br>zuletzt gewürfelt: <strong>' + esc(k.lastDice[pl.seat].join('-')) + '</strong>'
            : '') + '</span></span>';
      }).join('') + '</div>';
    // 5 Wuerfel in Farbe des aktiven Spielers/Bots.
    var activeIdx = turnIdx >= 0 ? turnIdx : 0;
    html += tableViewControls('kniffel', 'Kniffel',
      'Würfel-Tisch geneigt wie echt, Würfel mit Tiefe');
    html += tableSceneOpen('kniffel');
    html += '<div class="kniffel-dice" aria-label="Würfel von ' +
      esc(st.turn_seat != null ? seatLabel(room, st.turn_seat) : 'Spieler') + '">'; // 121
    for (var di = 0; di < 5; di++) {
      var dv = k.dice[di];
      html += '<button type="button" class="kniffel-die-btn' + (held[di] ? ' held' : '') +
        '" data-kniffel-die="' + di + '" data-focus-key="kniffel-die-' + di + '"' +
        (canKeep && dv != null ? '' : ' disabled') +
        ' aria-pressed="' + !!held[di] + '" aria-label="Würfel ' + (di + 1) + ': ' +
        (dv != null ? dv : 'noch nicht gewürfelt') +
        (canKeep ? (held[di] ? ' – behalten, antippen zum Wieder-Mitwürfeln'
          : ' – antippen zum Behalten') : held[di] ? ' – behalten' : '') + '">' +
        dice3d(dv, false, false, activeIdx, { small: true, held: held[di],
          label: 'Würfel ' + (di + 1) + (dv != null ? ' zeigt ' + dv : '') }) +
        '<span class="kniffel-die-tag">' + (dv == null ? 'Würfeln!'
          : held[di] ? '📌 behalten' : canKeep ? 'antippen = behalten' : ' ') + '</span></button>';
    }
    html += '</div></div></div>';
    html += '<div class="dice-row kniffel-rollrow"><p class="roomhint">' +
      (room.status !== 'playing' ? 'Spiel beendet – der Wertungsblock bleibt sichtbar.'
        : !k.hasDice
          ? esc(st.turn_seat != null ? seatLabel(room, st.turn_seat) : '') + // 121
            ' würfelt zuerst – 3 Würfe pro Zug, Würfel in ' +
            colorName100(activeIdx) + '.'
          : 'Wurf ' + esc(k.rollsUsed == null ? '?' : Math.min(3, k.rollsUsed)) + ' von 3' +
            (rollsLeft != null ? ' · noch ' + rollsLeft +
              (rollsLeft === 1 ? ' Wurf' : ' Würfe') + ' übrig' : '') +
            (myTurn && rollsLeft === 0 ? ' – jetzt eintragen!' : '')) + '</p>' +
      (myTurn
        ? '<button type="button" class="playbtn dice-btn" data-kniffel-roll="1" ' +
          'data-focus-key="kniffel-roll" style="background:' +
          playerColor100(myIdx >= 0 ? myIdx : 0) + '"' + (canRoll ? '' : ' disabled') + '>' +
          (kniffelLocked69 ? '🎲 Warten – Würfel rollen noch …'
            : k.hasDice ? '🎲 Nochmal würfeln' : '🎲 Würfeln') +
          (rollsLeft != null ? ' (' + rollsLeft + ' übrig)' : '') + '</button>'
        : '') + '</div>';
    // Wertungsblock: alle Spieler nebeneinander.
    html += '<div class="kniffel-sheetwrap"><table class="kniffel-sheet" aria-label="Kniffel-Wertungsblock">' +
      '<thead><tr><th scope="col">Kategorie</th>' + players.map(function (pl, pi) {
        return '<th scope="col" class="' + (pi === turnIdx ? 'active' : '') +
          '" style="--pc:' + playerColor100(pi) + '">' +
          '<span class="dot" style="background:' + playerColor100(pi) + '"></span>' +
          esc(seatLabel(room, pl.seat)) + '</th>';
      }).join('') + '</tr></thead><tbody>';
    KNIFFEL_CATS.forEach(function (c, ci) {
      html += '<tr><th scope="row">' + esc(c.label) +
        '<small>' + esc(c.hint) + '</small></th>' + players.map(function (pl, pi) {
        var val = k.sheets[pl.seat][c.id];
        if (val != null)
          return '<td class="filled' + (val === 0 ? ' zero' : '') + '">' + esc(val) + '</td>';
        var isActive = pi === turnIdx && room.status === 'playing';
        var preview = isActive && k.hasDice
          ? (k.preview[c.id] != null ? k.preview[c.id] : kniffelScore(c.id, k.dice))
          : null;
        var scoreAction = ka.scoreByCat[c.id];
        if (preview != null && scoreAction && scoreAction.body &&
            scoreAction.body.points != null &&
            Number.isFinite(Number(scoreAction.body.points)))
          preview = Number(scoreAction.body.points); // Server-Vorschau gewinnt
        var legal = !k.legalCats || k.legalCats.indexOf(c.id) >= 0;
        if (canScore && room.mySeat != null &&
            String(pl.seat) === String(room.mySeat) && legal) // 121
          return '<td class="open"><button type="button" class="kniffel-score-btn" ' +
            'data-kniffel-cat="' + c.id + '" data-seat="' + esc(pl.seat) +
            '" data-focus-key="kniffel-cat-' + c.id + '" aria-label="' +
            esc(preview) + ' Punkte bei ' + esc(c.label) + ' eintragen">' +
            esc(preview) + ' eintragen</button></td>';
        return '<td class="' + (isActive && preview != null ? 'preview' : 'open') + '">' +
          (isActive && preview != null ? esc(preview) : '–') + '</td>';
      }).join('') + '</tr>';
      if (ci === 5) {
        html += '<tr class="subtotal"><th scope="row">Oben gesamt<small>Einer–Sechser</small></th>' +
          players.map(function (pl) {
            return '<td>' + kniffelUpperSum(k.sheets[pl.seat]) + ' / 63</td>';
          }).join('') + '</tr>' +
          '<tr class="subtotal"><th scope="row">Bonus<small>35 ab 63 oben</small></th>' +
          players.map(function (pl) {
            var done = kniffelUpperDone(k.sheets[pl.seat]);
            return '<td>' + (k.bonuses[pl.seat] > 0 ? '35 ✓'
              : done ? '0' : '–') + '</td>';
          }).join('') + '</tr>';
      }
    });
    html += '<tr class="total"><th scope="row">Gesamt</th>' + players.map(function (pl) {
      return '<td>' + esc(k.totals[pl.seat]) + '</td>';
    }).join('') + '</tr></tbody></table></div>';
    if (winner && room.status === 'finished')
      html += '<p class="gamewinner person winner-pop">' +
        '<span class="trophy" aria-hidden="true">✨</span>' +
        avatarHtml(seatPerson(room, winner.seat, winner)) +
        '<span>🏆 Gewinner: ' + esc(seatLabel(room, winner.seat)) +
        ' mit ' + esc(k.totals[winner.seat] != null ? k.totals[winner.seat] : '') +
        ' Punkten – Revanche geht unten mit einem Tipp 🔁</span></p>';
    else if (room.status === 'finished')
      html += '<p class="gamewinner">🏁 Spiel beendet.</p>';
    var ranking = safeRanking98(room, st);
    // Snapshot 77: Rangliste erst im Endstand wie die anderen
    // 6 Spiele (Engine liefert sie immer; mitten im Spiel nahm
    // sie dem Feld Hoehe und zeigte Zwischen-Punkte als Rang).
    if (ranking.length && room.status === 'finished')
      html += '<ol class="gameranking" aria-label="Rangliste">' + ranking.map(function (r) {
        return '<li' + (r.rank === 1 ? ' class="rank-gold"' : '') + '><span class="person">' +
          avatarHtml(seatPerson(room, r.seat, r), true) +
          '<span>' + esc(r.rank) + '. ' + esc(seatLabel(room, r.seat)) +
          ' – ' + esc(r.score) + ' Punkte' +
          (room.mySeat != null && String(r.seat) ===
            String(room.mySeat) ? ' (du)' : '') + // 118
          '</span></span></li>';
      }).join('') + '</ol>';
    if (room.status === 'finished')
      html += '<div class="roombtns"><button type="button" class="playbtn" ' +
        'data-kniffel-rematch="1" data-focus-key="kniffel-rematch"' + (roomBusy ? ' disabled' : '') + '>🔁 Revanche: neuen Raum, gleiches Spiel</button></div>';
    if (room.status === 'playing' && me && me.spectator)
      html += '<p class="roomhint">👁️ Zuschauer – Mitspielen über „Bot-Platz übernehmen“ oben.</p>';
    else if (room.status === 'playing' && !me)
      html += '<p class="roomhint">Nicht Mitglied – erst als Zuschauer beitreten.</p>';
    if (ka.others.length && room.status === 'playing')
      html += '<div class="roombtns">' + ka.others.map(function (a, i) {
        return '<button type="button" class="detailbtn" data-kniffel-action="' + i +
          '" data-focus-key="action-' + esc(a.id) + '-' + i + '"' +
          (roomBusy || kniffelLocked69 ? ' disabled' : '') + '>' +
          esc(a.label || a.id) + '</button>';
      }).join('') + '</div>';
    html += '</div>';
    setHtml(box, html);
    // Wuerfel-Animation bei neuem echten Server-Wurf (Snapshot
    // 69: auch erster Wurf im Raum; Sperre s. oben, 950 ms).
    if (kniffelJustRolled69)
      box.querySelectorAll('.kniffel-die-btn:not(.held) .dice3d')
        .forEach(restartRolling85);
    wireTableView(box, 'kniffel',
      'Würfel-Tisch geneigt wie echt, Würfel mit Tiefe');
    box.querySelectorAll('[data-kniffel-die]').forEach(function (b) {
      b.onclick = function () {
        var i = Number(b.dataset.kniffelDie);
        if (!canKeep || roomBusy) return;
        if (ka.keepByIndex[i]) {
          // Server entscheidet: Antwort rendert den echten Stand.
          sendGameAction(ka.keepByIndex[i]);
          return;
        }
        held[i] = !held[i];
        kniffelLocal.held = held;
        renderRoom(); // Auswahl lokal, geht mit dem Wurf an den Server
      };
    });
    var rollBtn = box.querySelector('[data-kniffel-roll]');
    if (rollBtn) rollBtn.onclick = async function () {
      if (!canRoll || roomBusy) return;
      if (!reducedMotion())
        box.querySelectorAll('.kniffel-die-btn:not(.held) .dice3d')
          .forEach(restartRolling85);
      roomMsg('🎲 Würfel rollen – Ergebnis kommt vom Server …');
      // Engine will Behalten als eigene Aktion: erst senden, dann werfen.
      var differs = held.some(function (h, i) { return h !== k.held[i]; });
      if (ka.keepGeneric && differs && k.hasDice) {
        var keepRoom76 = currentRoom.id;
        setRoomBusy(true);
        try {
          var kd = await postGameAction98(keepRoom76,
            ka.keepGeneric.id,
            Object.assign({}, ka.keepGeneric.body || {},
              { held: held.slice(), kept: held.slice() }));
          if (!currentRoom || currentRoom.id !== keepRoom76) {
            setRoomBusy(false); return;
          }
          if (kd.room) setRoom(kd, true);
        } catch (e) {
          if (currentRoom && currentRoom.id === keepRoom76)
            roomError(e, 'Würfel behalten');
          setRoomBusy(false); renderRoom(); return;
        }
        setRoomBusy(false);
      }
      var rollAction = ka.roll || { id: 'roll', body: {} };
      sendGameAction({ id: rollAction.id,
        body: Object.assign({}, rollAction.body || {},
          { held: held.slice(), kept: held.slice() }) });
    };
    box.querySelectorAll('[data-kniffel-cat]').forEach(function (b) {
      b.onclick = function () {
        if (!canScore || roomBusy) return;
        var cat = b.dataset.kniffelCat;
        var act = ka.scoreByCat[cat] ||
          (ka.scoreGeneric
            ? { id: ka.scoreGeneric.id,
                body: Object.assign({}, ka.scoreGeneric.body || {}, { category: cat }) }
            : { id: 'score', body: { category: cat } });
        sendGameAction(act);
      };
    });
    var kniffelRematch74 = box.querySelector('[data-kniffel-rematch]');
    if (kniffelRematch74) kniffelRematch74.onclick = function () {
      var target = $('roomRematch');
      if (target && !target.hidden) target.click();
    };
    box.querySelectorAll('[data-kniffel-action]').forEach(function (b) {
      b.onclick = function () {
        if (roomBusy || kniffelLocked69) return;
        return sendGameAction(ka.others[Number(b.dataset.kniffelAction)]);
      };
    });
    if (winner && room.status === 'finished' && !reducedMotion()) {
      var ckey = 'kniffel:' + room.id + ':' + winner.seat;
      if (confettiKey !== ckey) {
        confettiKey = ckey;
        var conf = document.createElement('div');
        conf.className = 'confetti'; conf.setAttribute('aria-hidden', 'true');
        for (var ci2 = 0; ci2 < 60; ci2++) {
          var piece = document.createElement('span');
          piece.style.left = Math.random() * 100 + '%';
          piece.style.background = PLAYER_COLORS[ci2 % 4];
          piece.style.animationDelay = (Math.random() * 0.25) + 's';
          conf.appendChild(piece);
        }
        document.body.appendChild(conf);
        setTimeout(function () { conf.remove(); }, 3600);
      }
    }
  }

  // ---- Snapshot 59: Mau-Mau im Raum ----
  // Echter Karten-Tisch: Gegner oben nur als Kartenruecken +
  // Anzahl, Zieh-/Ablagestapel in der Mitte, eigene Hand unten
  // als Faecher. Spielbare Karten leuchten und stehen hoeher;
  // antippen oder hochziehen legt sie, Bube oeffnet die
  // Wunschfarben-Auswahl. Animationen nur fuer wirklich neue
  // Server-Staende (gelegte Karte fliegt auf die Ablage,
  // gezogene Karte kommt in den Faecher), Morph ohne Flackern.
  var mauLocal = { room: '', wishCard: null };
  var mauPrev = { room: '', discardKey: '', handIds: null, counts: {},
    discardUntil: 0, drawnUntil: Object.create(null), pulseUntil: Object.create(null) }; // 123
  function renderMauState(room, me) {
    var box = $('gameActions'), st = room.state || {};
    var isPlayer = !!(me && !me.spectator);
    if (room.status === 'waiting') {
      setHtml(box, '<p class="roomhint">🃏 Nach dem Start steht hier der ' +
        'Mau-Mau-Karten-Tisch: deine Hand als Fächer (nur du siehst sie), ' +
        'Gegner nur als Kartenrücken mit Anzahl, Zieh- und Ablagestapel ' +
        'in der Mitte. Bot Tim/Bot Lisa legt selbst mit.</p>');
      return;
    }
    if (room.status === 'playing' && !room.state) {
      setHtml(box, '<p class="roomhint">🃏 Spielstand wird vom Server geladen …</p>');
      return;
    }
    var players = Array.isArray(st.players) && st.players.length
      ? st.players.slice(0, 4)
      : (room.players || []).filter(function (x) { return !x.spectator; })
          .slice(0, 4).map(function (x) { return { seat: x.seat }; });
    var m = normalizeMau(st, players);
    var actions = Array.isArray(st.actions) ? st.actions : [];
    var myIdx = players.findIndex(function (pl) {
      return room.mySeat != null && String(pl.seat) === String(room.mySeat);
    });
    var turnIdx = players.findIndex(function (pl) {
      return st.turn_seat != null && String(pl.seat) === String(st.turn_seat);
    });
    var winner = safeWinner98(room, st);
    var finished = room.status === 'finished' || !!st.game_over || !!winner;
    var myTurn = !!(isPlayer && myIdx >= 0 && room.status === 'playing' &&
      !finished && (st.your_turn ||
        (st.turn_seat != null && String(st.turn_seat) === String(room.mySeat))));
    var legal = mauLegal(m);
    var legalSet = {};
    legal.forEach(function (id) { legalSet[id] = true; });
    var canDraw = !!(myTurn && !roomBusy &&
      (m.canDraw != null ? m.canDraw : legal.length === 0));
    var canPass = !!(myTurn && !roomBusy && m.canPass === true);
    var hand = m.hand; // null = keine eigene Hand (Zuschauer/laedt)
    var myCount = hand ? hand.length
      : myIdx >= 0 ? m.counts[players[myIdx].seat] : null;
    // Wunsch-Auswahl nur fuer eine wirklich spielbare Buben-Karte.
    // Snapshot 71: Auto-Schliessen (Zugwechsel/Poll) entfernt die
    // Overlay-Ebene nur aus dem Stapel, kein history.go beim Poll;
    // der veraltete Eintrag wird beim Zurueck uebersprungen.
    if (mauLocal.room !== String(room.id)) {
      if (mauLocal.wishCard) backRemove71(['wish'], true);
      mauLocal = { room: String(room.id), wishCard: null };
    }
    if (mauLocal.wishCard && (!myTurn || !legalSet[mauLocal.wishCard] ||
        !(hand || []).some(function (c) { return c.id === mauLocal.wishCard; }))) {
      mauLocal.wishCard = null;
      backRemove71(['wish'], true);
    }
    // Animations-Fenster aus dem echten Stand-Wechsel.
    var now = Date.now(), reduced = reducedMotion();
    var discardKey = m.discardTop
      ? m.discardTop.id + ':' + (m.discardCount == null ? '' : m.discardCount) : '';
    if (mauPrev.room !== String(room.id)) {
      mauPrev = { room: String(room.id), discardKey: discardKey,
        handIds: hand ? hand.map(function (c) { return c.id; }) : null,
        counts: Object.assign({}, m.counts), discardUntil: 0,
        drawnUntil: Object.create(null), pulseUntil: Object.create(null) }; // 123
    } else {
      if (!reduced && discardKey && mauPrev.discardKey &&
          discardKey !== mauPrev.discardKey)
        mauPrev.discardUntil = now + 950;
      mauPrev.discardKey = discardKey;
      if (hand && mauPrev.handIds) {
        var before = {};
        mauPrev.handIds.forEach(function (id) { before[id] = (before[id] || 0) + 1; });
        hand.forEach(function (c) {
          if (before[c.id]) before[c.id]--;
          else if (!reduced) mauPrev.drawnUntil[c.id] = now + 950;
        });
      }
      if (hand) mauPrev.handIds = hand.map(function (c) { return c.id; });
      players.forEach(function (pl) {
        var b = mauPrev.counts[pl.seat], n2 = m.counts[pl.seat];
        if (!reduced && b != null && n2 != null && n2 > b)
          mauPrev.pulseUntil[pl.seat] = now + 950;
      });
      mauPrev.counts = Object.assign({}, m.counts);
    }
    var discardAnim = mauPrev.discardUntil > now;
    var lastText = mauLastMoveText(room, m);
    var legalSeven = legal.some(function (id) {
      var c = mauParseCard(id); return c && c.rank === '7';
    });
    var html = '<div class="gamestate mau" aria-live="polite">';
    html += '<p class="gamemsg">' + esc(st.message ||
      (finished ? 'Mau-Mau beendet.' : 'Mau-Mau läuft.')) + '</p>';
    if (room.status === 'playing' && st.turn_seat && !finished) {
      var turnPerson = seatPerson(room, st.turn_seat);
      var turnBot = !!(turnPerson && (turnPerson.kind === 'ai' || turnPerson.is_ai));
      var mineHint = mauLocal.wishCard
        ? 'Wunschfarbe wählen: Kreuz, Pik, Herz oder Karo!'
        : m.pendingDraw > 0
          ? (legalSeven
            ? '7er-Strafe: eigene 7 legen (Strafe wächst) oder ' +
              m.pendingDraw + ' Karten ziehen!'
            : '7er-Strafe: Ziehstapel antippen und ' + m.pendingDraw +
              ' Karten ziehen!')
          : legal.length
            ? 'Leuchtende Karte antippen oder hochziehen zum Legen!'
            : canPass ? 'Gezogen – nur die markierte gezogene Karte legen oder passen!'
            : 'Keine passende Karte – Ziehstapel antippen!';
      html += '<p class="turnbanner' + (myTurn ? ' mine' : '') + '">' +
        avatarHtml(turnPerson, true) + '<span>' + (myTurn
          ? '<strong>👉 Du bist dran</strong> – ' + esc(mineHint)
          : esc(seatLabel(room, st.turn_seat)) + (turnBot
            ? ' legt selbst<span class="thinkdots" aria-hidden="true"><i>.</i><i>.</i><i>.</i></span>'
            : ' ist dran …')) + '</span></p>';
    }
    if (lastText) html += '<p class="roomhint mau-banner">' + esc(lastText) + '</p>';
    if (m.pendingDraw > 0 && !finished)
      html += '<p class="mau-alert">⚠️ 7er-Strafe offen: ' +
        esc(st.turn_seat != null ? seatLabel(room, st.turn_seat) : 'Der nächste Spieler') + // 121
        ' muss <strong>' + m.pendingDraw + ' Karten</strong> ziehen' +
        (myTurn && legalSeven ? ' – oder du legst eine eigene 7 und die Strafe wächst.' : '.') +
        '</p>';
    if (m.wishedSuit && !finished)
      html += '<p class="mau-alert wish">🃏 Wunschfarbe: <strong>' +
        esc(mauSuitLabel(m.wishedSuit)) + '</strong> – diese Farbe muss ' +
        'bedient werden.</p>';
    // Gegner (bzw. alle Spieler fuer Zuschauer): nur Ruecken + Anzahl.
    var others = players.filter(function (pl, pi) { return pi !== myIdx; });
    html += '<div class="mau-opponents" aria-label="Mitspieler und ihre Kartenanzahl">' +
      others.map(function (pl) {
        var pi = players.indexOf(pl);
        var count = m.counts[pl.seat];
        var backs = count == null ? 1 : Math.min(count, 8);
        var backsHtml = '';
        for (var bi = 0; bi < backs; bi++)
          backsHtml += '<span class="mau-mini-back" style="--bi:' + bi + '">' +
            mauCardBack() + '</span>';
        return '<div class="mau-opponent' + (pi === turnIdx && !finished ? ' active' : '') +
          (mauPrev.pulseUntil[pl.seat] > now ? ' mau-pulse' : '') +
          '" data-mau-seat="' + esc(pl.seat) + '" data-focus-key="mau-opp-' +
          esc(pl.seat) + '">' +
          '<span class="person">' + avatarHtml(seatPerson(room, pl.seat), true) +
          '<span>' + esc(seatLabel(room, pl.seat)) + '</span></span>' +
          '<span class="mau-backs" aria-hidden="true">' + backsHtml + '</span>' +
          '<span class="mau-count">' + (count == null
            ? 'Kartenanzahl unbekannt'
            : count + (count === 1 ? ' Karte' : ' Karten')) +
          (count === 1 && !finished
            ? ' <strong class="mau-badge">🗣️ Mau!</strong>' : '') +
          (pi === turnIdx && !finished ? ' · ist dran' : '') + '</span></div>';
      }).join('') + '</div>';
    // Tisch-Mitte: Ziehstapel, Ablagestapel, aktuelle Farbe.
    var suitInfo = m.effectiveSuit ? mauSuit(m.effectiveSuit) : null;
    html += tableViewControls('mau', 'Mau-Mau',
      'Tisch geneigt wie echt, Stapel mit Tiefe');
    html += tableSceneOpen('mau');
    html += '<div class="mau-table" aria-label="Mau-Mau-Tisch">' +
      '<div class="mau-pile-wrap">' +
      '<button type="button" class="mau-pile mau-draw' + (canDraw ? ' can' : '') +
      '" data-mau-draw="1" data-focus-key="mau-draw"' +
      (canDraw ? '' : ' disabled') +
      ' aria-label="Ziehstapel' + (m.drawCount != null
        ? ', ' + m.drawCount + ' Karten' : '') +
      (canDraw ? ' – antippen zum Ziehen' : '') + '">' +
      '<span class="mau-stack" aria-hidden="true">' + mauCardBack() +
      mauCardBack() + mauCardBack() + '</span>' +
      (m.drawCount != null
        ? '<span class="mau-pile-count">' + m.drawCount + '</span>' : '') +
      '</button><span class="mau-pile-label">Ziehstapel' +
      (canDraw ? ' – antippen!' : '') + '</span></div>' +
      '<div class="mau-pile-wrap">' +
      '<div class="mau-pile mau-discard' + (discardAnim ? ' just-played' : '') +
      '" data-focus-key="mau-discard" role="img" aria-label="Ablagestapel, oben liegt ' +
      esc(m.discardTop ? mauCardLabel(m.discardTop) : 'noch keine Karte') +
      (m.discardCount != null ? ', ' + m.discardCount + ' Karten' : '') + '">' +
      (m.discardTop ? mauCardFace(m.discardTop)
        : '<span class="mau-cardface mau-empty" aria-hidden="true">' +
          '<span class="mau-face-big">🃏</span></span>') +
      (m.discardCount != null
        ? '<span class="mau-pile-count">' + m.discardCount + '</span>' : '') +
      '</div><span class="mau-pile-label">Ablage' +
      (m.discardTop ? ': ' + esc(mauCardLabel(m.discardTop)) : '') +
      '</span></div>' +
      (suitInfo
        ? '<div class="mau-suit-now' + (suitInfo.red ? ' red' : '') + '">' +
          '<span aria-hidden="true">' + suitInfo.symbol + '</span>' +
          '<small>' + (m.wishedSuit ? 'Wunschfarbe' : 'Aktuelle Farbe') +
          '<br><strong>' + esc(suitInfo.label) + '</strong></small></div>'
        : '') +
      '</div></div></div>';
    html += '<p class="mau-rules-chips" aria-label="Sonderkarten">' +
      '<span><strong>7</strong> = nächste/r zieht 2</span>' +
      '<span><strong>8</strong> = nächste/r setzt aus</span>' +
      '<span><strong>Ass</strong> = nochmal legen</span>' +
      '<span><strong>Bube</strong> = Wunschfarbe</span></p>';
    // Wunschfarben-Auswahl beim Buben.
    if (mauLocal.wishCard)
      html += '<div class="mau-wish" role="group" aria-label="Wunschfarbe wählen">' +
        '<p><strong>🃏 Bube gelegt – welche Farbe wünschst du dir?</strong></p>' +
        '<div class="mau-wish-btns">' + MAU_SUITS.map(function (s) {
          return '<button type="button" class="mau-wish-btn' + (s.red ? ' red' : '') +
            '" data-mau-wish="' + s.id + '" data-focus-key="mau-wish-' + s.id +
            '" aria-label="Wunschfarbe ' + s.label + '"' +
            // Snapshot 82: waehrend Busy gesperrt wie die Karten -
            // Auswahl bleibt stehen, Tipp verpuffte sonst still.
            (roomBusy ? ' disabled' : '') + '>' +
            '<span aria-hidden="true">' + s.symbol + '</span>' + s.label +
            '</button>';
        }).join('') +
        '<button type="button" class="detailbtn" data-mau-wish-cancel="1" ' +
        'data-focus-key="mau-wish-cancel">Abbrechen</button></div></div>';
    // Eigene Hand als Faecher (nur eigene Karten, nie fremde).
    if (isPlayer && myIdx >= 0) {
      if (myCount === 1 && !finished)
        html += '<p class="mau-shout">🗣️ Mau! Nur noch eine Karte!</p>';
      html += '<div class="mau-hand-head"><strong>Deine Karten</strong>' +
        (hand ? ' (' + hand.length + ')' : '') +
        (myTurn && legal.length && !mauLocal.wishCard
          ? ' – <span class="mau-legal-hint">leuchtende Karten passen: antippen oder hochziehen</span>'
          : '') + '</div>';
      if (!hand)
        html += '<p class="roomhint">🃏 Deine Karten werden vom Server geladen …</p>';
      else if (!hand.length)
        html += '<p class="roomhint">Keine Karten mehr auf der Hand.</p>';
      else {
        var n = hand.length;
        var step = n > 1 ? Math.min(7, 44 / (n - 1)) : 0;
        // Snapshot 67: Faecher-Bogen deckeln. Vorher wuchs er
        // quadratisch (20 Karten = 144px Versatz nach unten,
        // Karten liefen in Aktionen/Chat). Jetzt max. 26px.
        var arcK = n > 1
          ? Math.min(1.6, 26 / Math.pow((n - 1) / 2, 2)) : 0;
        // Snapshot 65: Faecher genau in die Handy-Breite rechnen
        // (vorher lief er bei 7-10 Karten seitlich raus): Karten-
        // breite so, dass Karte + (n-1) sichtbare Streifen
        // (58% je Karte) in 100vw minus Raender passen.
        var wantW = n <= 7 ? 86 : 62;
        var fitDiv = (1 + (n - 1) * 0.58).toFixed(2);
        // 108: ab 8 Karten Reihen statt Faecher-Streifen -
        // jede Karte voll >=48px beruehrbar, nichts verdeckt.
        var cardW = n > 7 ? '62px'
          : 'min(' + wantW + 'px,calc((100vw - 36px)/' + fitDiv + '))';
        html += '<div class="mau-hand' + (n > 7 ? ' mau-hand-many108' : '') +
          '" style="--n:' + n +
          ';--overlap:calc(var(--cardw)*0.42);--cardw:' + cardW +
          '" aria-label="Deine Hand, ' + n +
          ' Karten">' +
          hand.map(function (c, i) {
            var off = i - (n - 1) / 2;
            var isLegal = !!(myTurn && legalSet[c.id] && !roomBusy);
            return '<button type="button" class="mau-handcard' +
              (isLegal ? ' legal' : '') +
              (mauLocal.wishCard === c.id ? ' selected' : '') +
              (m.drawnCard && m.drawnCard.id === c.id ? ' drawn' : '') +
              (mauPrev.drawnUntil[c.id] > now ? ' just-drawn' : '') +
              '" data-mau-card="' + c.id + '" data-focus-key="mau-card-' + c.id +
              '" style="--rot:' + (off * step).toFixed(2) + 'deg;--arc:' +
              (Math.abs(off) * Math.abs(off) * arcK).toFixed(1) +
              'px;z-index:' + (i + 1) + '"' +
              (isLegal ? '' : ' disabled') +
              ' aria-label="' + esc(mauCardLabel(c)) +
              (m.drawnCard && m.drawnCard.id === c.id ? ' (gerade gezogen)' : '') +
              (isLegal ? ' – passt, antippen oder hochziehen zum Legen' +
                (c.rank === 'bube' ? ', dann Wunschfarbe wählen' : '')
                : myTurn ? ' – passt gerade nicht' : '') + '">' +
              mauCardFace(c) + '</button>';
          }).join('') + '</div>';
      }
      if (myTurn && !mauLocal.wishCard)
        html += '<div class="roombtns mau-actions">' +
          '<button type="button" class="playbtn" data-mau-draw-btn="1" ' +
          'data-focus-key="mau-draw-btn"' + (canDraw ? '' : ' disabled') +
          '>🃏 Karte ziehen' +
          (m.pendingDraw > 0 ? ' (' + m.pendingDraw + ' Strafe)' : '') +
          '</button>' +
          (canPass
            ? '<button type="button" class="detailbtn" data-mau-pass="1" ' +
              'data-focus-key="mau-pass">⏭️ Passen</button>'
            : '') + '</div>';
    } else if (room.status === 'playing' && me && me.spectator)
      html += '<p class="roomhint">👁️ Zuschauer – Mitspielen über „Bot-Platz übernehmen“ oben.</p>';
    else if (room.status === 'playing' && !me)
      html += '<p class="roomhint">Nicht Mitglied – erst als Zuschauer beitreten.</p>';
    if (winner && finished)
      html += '<p class="gamewinner person winner-pop">' +
        '<span class="trophy" aria-hidden="true">✨</span>' +
        avatarHtml(seatPerson(room, winner.seat, winner)) +
        '<span>🏆 Gewinner: ' + esc(seatLabel(room, winner.seat)) +
        (room.mySeat != null && String(winner.seat) === String(room.mySeat)
          ? ' (du)' : '') +
        ' – Hand leer, Mau-Mau gewonnen! Revanche geht unten mit einem Tipp 🔁</span></p>';
    else if (finished)
      html += '<p class="gamewinner">🏁 Spiel beendet.</p>';
    var ranking = safeRanking98(room, st);
    if (ranking.length && finished)
      html += '<ol class="gameranking" aria-label="Rangliste">' + ranking.map(function (r) {
        return '<li' + (r.rank === 1 ? ' class="rank-gold"' : '') + '><span class="person">' +
          avatarHtml(seatPerson(room, r.seat, r), true) +
          '<span>' + esc(r.rank) + '. ' + esc(seatLabel(room, r.seat)) +
          ' – ' + esc(r.score) + ' Punkte' + (r.seat === room.mySeat ? ' (du)' : '') +
          '</span></span></li>';
      }).join('') + '</ol>';
    if (room.status === 'finished') // 75: auch Host-Ende, wie oberer Knopf
      html += '<div class="roombtns"><button type="button" class="playbtn" ' +
        'data-mau-rematch="1" data-focus-key="mau-rematch"' + (roomBusy ? ' disabled' : '') + '>🔁 Revanche: neuen Raum, gleiches Spiel</button></div>';
    var otherActions = actions.map(function (a, i) { return { a: a, i: i }; })
      .filter(function (x) { return x.a && x.a.id && !mauIsOwnAction(x.a); });
    if (room.status === 'playing' && otherActions.length)
      html += '<div class="roombtns">' + otherActions.map(function (x) {
        return '<button type="button" class="detailbtn" data-mau-action="' + x.i +
          '" data-focus-key="mau-action-' + esc(x.a.id) + '-' + x.i + '"' +
          (roomBusy ? ' disabled' : '') + '>' + esc(x.a.label || x.a.id) + '</button>';
      }).join('') + '</div>';
    html += '</div>';
    setHtml(box, html);
    function playCard(cardId, wish) {
      if (!myTurn || roomBusy || !legalSet[cardId]) return;
      var c = mauParseCard(cardId);
      if (c && c.rank === 'bube' && !wish) {
        mauLocal.wishCard = cardId;
        backPush71('wish:' + cardId); // Overlay-Ebene (71)
        renderRoom();
        var first = box.querySelector('[data-mau-wish]');
        if (first) first.focus({ preventScroll: true });
        return;
      }
      mauLocal.wishCard = null;
      backRemove71(['wish']);
      if (hand && hand.length === 2) roomMsg('🗣️ Mau! Nur noch eine Karte!');
      sendGameAction(mauActionFor(actions, 'play', cardId, wish || null));
    }
    function drawCards() {
      if (!canDraw || roomBusy) return;
      mauLocal.wishCard = null;
      backRemove71(['wish']);
      sendGameAction(mauActionFor(actions, 'draw'));
    }
    wireTableView(box, 'mau', 'Tisch geneigt wie echt, Stapel mit Tiefe');
    box.querySelectorAll('[data-mau-card]').forEach(function (b) {
      var cardId = b.dataset.mauCard;
      // Snapshot 74: Zieh-Zustand am Knoten statt in der Closure.
      // Ein Re-Render mitten im Ziehen ersetzt die Handler; mit
      // Closure-Zustand ging start verloren, endDrag raeumte
      // dragging/Transform nie weg und die Karte blieb versetzt
      // haengen. Am Knoten (Morph wiederverwendet ihn) bleibt
      // der Zustand und wird immer geraeumt.
      b.onclick = function () {
        if (b._mauDragged74) { b._mauDragged74 = false; return; }
        playCard(cardId);
      };
      // Hochziehen zum Legen (Touch/Maus), sonst schnappt sie zurueck.
      b.onpointerdown = function (e) {
        if (b.disabled || b._mauDrag74) return; // 75: nur 1 Finger
        e.preventDefault();
        b._mauDrag74 = { id: e.pointerId, x: e.clientX, y: e.clientY };
        b._mauDragged74 = false;
        try { b.setPointerCapture(e.pointerId); } catch (err) {}
      };
      b.onpointermove = function (e) {
        var start = b._mauDrag74;
        if (!start || e.pointerId !== start.id || reducedMotion()) return;
        var dx = e.clientX - start.x, dy = e.clientY - start.y;
        if (Math.hypot(dx, dy) > 8) {
          b._mauDragged74 = true;
          b.classList.add('dragging');
          b.style.transform = 'translate(' + dx + 'px,' + dy +
            'px) rotate(var(--rot)) scale(1.08)';
          b.style.zIndex = '60';
        }
      };
      function endDrag(e, commit) {
        var start = b._mauDrag74;
        // 75: Loslassen des zweiten Fingers darf nicht mit
        // falschem Anker legen (dy vom fremden Finger).
        if (start && e.pointerId !== start.id) return;
        var dy = start ? e.clientY - start.y : 0;
        var wasDragged = !!b._mauDragged74;
        b._mauDrag74 = null;
        b.classList.remove('dragging');
        b.style.transform = ''; b.style.zIndex = '';
        if (!start) { b._mauDragged74 = false; return; }
        if (commit && wasDragged && dy < -48) playCard(cardId);
        else if (wasDragged)
          setTimeout(function () { b._mauDragged74 = false; }, 0);
      }
      b.onpointerup = function (e) { endDrag(e, true); };
      b.onpointercancel = function (e) { endDrag(e, false); };
    });
    box.querySelectorAll('[data-mau-draw], [data-mau-draw-btn]').forEach(function (b) {
      b.onclick = drawCards;
    });
    var passBtn = box.querySelector('[data-mau-pass]');
    if (passBtn) passBtn.onclick = function () {
      if (!canPass || roomBusy) return;
      mauLocal.wishCard = null;
      backRemove71(['wish']);
      sendGameAction(mauActionFor(actions, 'pass'));
    };
    box.querySelectorAll('[data-mau-wish]').forEach(function (b) {
      b.onclick = function () {
        if (mauLocal.wishCard) playCard(mauLocal.wishCard, b.dataset.mauWish);
      };
    });
    var wishCancel = box.querySelector('[data-mau-wish-cancel]');
    if (wishCancel) wishCancel.onclick = function () {
      mauLocal.wishCard = null;
      backRemove71(['wish']);
      renderRoom();
    };
    box.querySelectorAll('[data-mau-action]').forEach(function (b) {
      b.onclick = function () { return sendGameAction(actions[Number(b.dataset.mauAction)]); };
    });
    var rematch = box.querySelector('[data-mau-rematch]');
    if (rematch) rematch.onclick = function () {
      var target = $('roomRematch');
      if (target && !target.hidden) target.click();
    };
    if (winner && room.status === 'finished' && !reducedMotion()) {
      var ckey = 'mau-mau:' + room.id + ':' + winner.seat;
      if (confettiKey !== ckey) {
        confettiKey = ckey;
        var conf = document.createElement('div');
        conf.className = 'confetti'; conf.setAttribute('aria-hidden', 'true');
        for (var ci = 0; ci < 44; ci++) {
          var piece = document.createElement('span');
          piece.style.left = Math.random() * 100 + '%';
          piece.style.background = ['#ff2e55', '#2255ff', '#1fae4e', '#f5b800'][ci % 4];
          piece.style.animationDelay = (Math.random() * 0.25) + 's';
          conf.appendChild(piece);
        }
        document.body.appendChild(conf);
        setTimeout(function () { conf.remove(); }, 3600);
      }
    }
  }

  // ---- Snapshot 60: Domino im Raum ----
  // Echter Domino-Tisch: Gegner oben nur als Stein-Ruecken +
  // Anzahl, Kette auf dem Tisch (Pasch quer, offene Enden
  // links/rechts), verdeckter Ziehstapel daneben, eigene Hand
  // unten aufrecht. Spielbare Steine leuchten; Stein antippen
  // waehlt ihn, dann leuchtendes Ende links/rechts (oder
  // Knopf darunter) antippen legt ihn an. Ansicht wie beim
  // Mensch-Brett: "3D von oben" / "2D von oben", Auswahl
  // gemerkt, Wechsel nur Klasse/Transform am vorhandenen
  // Knoten (kein Neuaufbau, kein Flackern). Animationen nur
  // fuer wirklich neue Server-Staende (angelegter Stein
  // fliegt in die Kette, gezogener Stein kommt in die Hand,
  // Gegner pulsiert bei Stein-Zahl-Wechsel), Morph wie
  // Snapshot 58/59.
  var dominoViewMode = '3d', dominoZoom = 1, dominoPanX = 0, dominoPanY = 0;
  try {
    var savedDominoView = localStorage.getItem('flivanto-domino-view');
    if (savedDominoView === '2d' || savedDominoView === '3d')
      dominoViewMode = savedDominoView;
  } catch (e) {}
  function dominoTransform() {
    // Snapshot 74: bei Zoom > 100% schiebbar (pan), sonst
    // waren die Tischraender abgeschnitten/unerreichbar.
    return 'translate(' + clampPan(dominoPanX, dominoZoom) + 'px,' +
      clampPan(dominoPanY, dominoZoom) + 'px) ' +
      (dominoViewMode === '3d'
        ? 'rotateX(26deg) scale(' + dominoZoom + ')'
        : 'rotateX(0deg) scale(' + dominoZoom + ')');
  }
  function dominoViewControls() {
    return '<div class="boardctl domino-viewctl" aria-label="Ansicht Domino">' +
      '<span class="viewtoggle" role="group" aria-label="Ansicht wählen: 3D von oben oder 2D von oben">' +
      '<button type="button" class="detailbtn viewbtn' + (dominoViewMode === '3d' ? ' on' : '') +
      '" data-domino-view="3d" data-focus-key="domino-view-3d" aria-pressed="' + (dominoViewMode === '3d') +
      '">🧊 3D von oben</button>' +
      '<button type="button" class="detailbtn viewbtn' + (dominoViewMode === '2d' ? ' on' : '') +
      '" data-domino-view="2d" data-focus-key="domino-view-2d" aria-pressed="' + (dominoViewMode === '2d') +
      '">⬜ 2D von oben</button></span>' +
      '<label>Zoom <input type="range" min="80" max="130" step="5" value="' +
      Math.round(dominoZoom * 100) + '" data-domino-zoom="1" data-focus-key="domino-zoom" aria-label="Tisch-Zoom"></label>' +
      '<button type="button" class="detailbtn" data-domino-reset="1" data-focus-key="domino-reset">Ansicht zurück</button>' +
      '<span data-domino-viewhint="1">' + (dominoViewMode === '3d'
        ? 'Tisch geneigt wie echt, bei Zoom Tisch ziehen = schieben'
        : 'Flach von oben, bei Zoom Tisch ziehen = schieben') + '</span></div>';
  }
  // Ansicht am vorhandenen DOM anwenden (kein Neuaufbau).
  function applyDominoView(box) {
    dominoZoom = Math.max(0.8, Math.min(1.3, dominoZoom));
    var scene = box.querySelector('[data-view-kind="domino"]');
    var t = box.querySelector('[data-domino-table]');
    if (scene) {
      scene.classList.toggle('view-3d', dominoViewMode === '3d');
      scene.classList.toggle('view-2d', dominoViewMode === '2d');
    }
    if (t) {
      t.classList.toggle('view-3d', dominoViewMode === '3d');
      t.classList.toggle('view-2d', dominoViewMode === '2d');
      t.style.transform = dominoTransform();
    }
    box.querySelectorAll('[data-domino-view]').forEach(function (btn) {
      var on = btn.dataset.dominoView === dominoViewMode;
      btn.classList.toggle('on', on);
      btn.setAttribute('aria-pressed', String(on));
    });
    var z = box.querySelector('[data-domino-zoom]');
    if (z && document.activeElement !== z) z.value = Math.round(dominoZoom * 100);
    var hint = box.querySelector('[data-domino-viewhint]');
    if (hint) setText(hint, dominoViewMode === '3d'
      ? 'Tisch geneigt wie echt, bei Zoom Tisch ziehen = schieben'
      : 'Flach von oben, bei Zoom Tisch ziehen = schieben');
  }
  function setDominoViewMode(mode, box) {
    if (mode !== '3d' && mode !== '2d') return;
    dominoViewMode = mode;
    try { localStorage.setItem('flivanto-domino-view', mode); } catch (e) {}
    if (box) applyDominoView(box); // nur Klasse/Transform, kein Flackern
  }
  var dominoLocal = { room: '', tile: null };
  var dominoPrev = { room: '', chainKeys: null, handKeys: null,
    counts: Object.create(null), placedUntil: Object.create(null), drawnUntil: Object.create(null), pulseUntil: Object.create(null) }; // 123
  function renderDominoState(room, me) {
    var box = $('gameActions'), st = room.state || {};
    var isPlayer = !!(me && !me.spectator);
    if (room.status === 'waiting') {
      setHtml(box, '<p class="roomhint">🀄 Nach dem Start steht hier der ' +
        'Domino-Tisch: deine Steine unten (nur du siehst sie), Gegner nur ' +
        'als Stein-Rücken mit Anzahl, die Kette auf dem Tisch mit offenen ' +
        'Enden links und rechts, verdeckter Ziehstapel daneben. ' +
        'Bot Tim/Bot Lisa legt selbst mit.</p>');
      return;
    }
    if (room.status === 'playing' && !room.state) {
      setHtml(box, '<p class="roomhint">🀄 Spielstand wird vom Server geladen …</p>');
      return;
    }
    var players = Array.isArray(st.players) && st.players.length
      ? st.players.slice(0, 4)
      : (room.players || []).filter(function (x) { return !x.spectator; })
          .slice(0, 4).map(function (x) { return { seat: x.seat }; });
    var d = normalizeDomino(st, players);
    var actions = Array.isArray(st.actions) ? st.actions : [];
    var myIdx = players.findIndex(function (pl) {
      return room.mySeat != null && String(pl.seat) === String(room.mySeat);
    });
    var turnIdx = players.findIndex(function (pl) {
      return st.turn_seat != null && String(pl.seat) === String(st.turn_seat);
    });
    var winner = safeWinner98(room, st);
    var finished = room.status === 'finished' || !!st.game_over || !!winner;
    var myTurn = !!(isPlayer && myIdx >= 0 && room.status === 'playing' &&
      !finished && (st.your_turn ||
        (st.turn_seat != null && String(st.turn_seat) === String(room.mySeat))));
    var legal = dominoLegalMoves(d);
    // Stein-Schluessel -> {tile (Hand-Schreibweise), left, right}
    var legalByKey = {};
    legal.forEach(function (mv) {
      var key = dominoTileKey(mv.tile);
      if (!key) return;
      if (!legalByKey[key]) legalByKey[key] = { tile: mv.tile, left: false, right: false };
      legalByKey[key][mv.side] = true;
    });
    var legalCount = Object.keys(legalByKey).length;
    var chain = d.chain || [];
    var chainEmpty = chain.length === 0;
    var canDraw = !!(myTurn && !roomBusy &&
      (d.canDraw != null ? d.canDraw
        : legalCount === 0 && d.boneyardCount !== 0));
    var canPass = !!(myTurn && !roomBusy &&
      (d.canPass != null ? d.canPass
        : legalCount === 0 && d.boneyardCount === 0));
    var hand = d.hand; // null = keine eigene Hand (Zuschauer/laedt)
    var myCount = hand ? hand.length
      : myIdx >= 0 ? d.counts[players[myIdx].seat] : null;
    // Auswahl nur fuer einen wirklich legbaren eigenen Stein.
    if (dominoLocal.room !== String(room.id))
      dominoLocal = { room: String(room.id), tile: null };
    if (dominoLocal.tile && (!myTurn ||
        !legalByKey[dominoTileKey(dominoLocal.tile)] ||
        !(hand || []).some(function (t) {
          return dominoTileKey(t) === dominoTileKey(dominoLocal.tile);
        })))
      dominoLocal.tile = null;
    var selected = dominoLocal.tile
      ? legalByKey[dominoTileKey(dominoLocal.tile)] : null;
    // Animations-Fenster aus dem echten Stand-Wechsel.
    var now = Date.now(), reduced = reducedMotion();
    var chainKeys = chain.map(dominoTileKey);
    var handKeys = hand ? hand.map(dominoTileKey) : null;
    if (dominoPrev.room !== String(room.id)) {
      dominoPrev = { room: String(room.id), chainKeys: chainKeys,
        handKeys: handKeys, counts: Object.assign({}, d.counts),
        placedUntil: Object.create(null), drawnUntil: Object.create(null), pulseUntil: Object.create(null) }; // 123
    } else {
      if (!reduced && dominoPrev.chainKeys) {
        var beforeChain = {};
        dominoPrev.chainKeys.forEach(function (k) { beforeChain[k] = true; });
        chainKeys.forEach(function (k) {
          if (!beforeChain[k]) dominoPrev.placedUntil[k] = now + 950;
        });
      }
      dominoPrev.chainKeys = chainKeys;
      if (!reduced && handKeys && dominoPrev.handKeys) {
        var beforeHand = {};
        dominoPrev.handKeys.forEach(function (k) {
          beforeHand[k] = (beforeHand[k] || 0) + 1;
        });
        handKeys.forEach(function (k) {
          if (beforeHand[k]) beforeHand[k]--;
          else dominoPrev.drawnUntil[k] = now + 950;
        });
      }
      if (handKeys) dominoPrev.handKeys = handKeys;
      players.forEach(function (pl) {
        var b = dominoPrev.counts[pl.seat], n2 = d.counts[pl.seat];
        if (!reduced && b != null && n2 != null && n2 !== b)
          dominoPrev.pulseUntil[pl.seat] = now + 950;
      });
      dominoPrev.counts = Object.assign({}, d.counts);
    }
    var lastText = dominoLastMoveText(room, d);
    var html = '<div class="gamestate domino" aria-live="polite">';
    html += '<p class="gamemsg">' + esc(st.message ||
      (finished ? 'Domino beendet.' : 'Domino läuft.')) + '</p>';
    if (room.status === 'playing' && st.turn_seat && !finished) {
      var turnPerson = seatPerson(room, st.turn_seat);
      var turnBot = !!(turnPerson && (turnPerson.kind === 'ai' || turnPerson.is_ai));
      var mineHint = chainEmpty && d.mustPlayOpening && d.openingTile && !selected
        ? 'Höchster Pasch beginnt: Eröffnungsstein ' +
          dominoTileLabel(d.openingTile) + ' antippen und legen!'
        : selected
        ? 'Stein ' + dominoTileLabel(dominoLocal.tile) + ' gewählt – ' +
          (chainEmpty ? 'Tischmitte antippen zum Legen!'
            : selected.left && selected.right
              ? 'links oder rechts ans leuchtende Ende anlegen!'
              : selected.left ? 'links ans leuchtende Ende anlegen!'
              : 'rechts ans leuchtende Ende anlegen!')
        : legalCount
          ? 'Leuchtenden Stein antippen, dann links oder rechts anlegen!'
          : canPass ? 'Kein Stein passt und der Stapel ist leer – passen!'
          : 'Kein Stein passt – vom verdeckten Stapel ziehen!';
      html += '<p class="turnbanner' + (myTurn ? ' mine' : '') + '">' +
        avatarHtml(turnPerson, true) + '<span>' + (myTurn
          ? '<strong>👉 Du bist dran</strong> – ' + esc(mineHint)
          : esc(seatLabel(room, st.turn_seat)) + (turnBot
            ? ' legt selbst<span class="thinkdots" aria-hidden="true"><i>.</i><i>.</i><i>.</i></span>'
            : ' ist dran …')) + '</span></p>';
    }
    if (lastText) html += '<p class="roomhint domino-banner">' + esc(lastText) + '</p>';
    // Gegner (bzw. alle Spieler fuer Zuschauer): nur Ruecken + Anzahl.
    var others = players.filter(function (pl, pi) { return pi !== myIdx; });
    html += '<div class="domino-opponents" aria-label="Mitspieler und ihre Steinanzahl">' +
      others.map(function (pl) {
        var pi = players.indexOf(pl);
        var count = d.counts[pl.seat];
        var backs = count == null ? 1 : Math.min(count, 8);
        var backsHtml = '';
        for (var bi = 0; bi < backs; bi++)
          backsHtml += '<span class="domino-mini-back" style="--bi:' + bi + '">' +
            dominoTileBack() + '</span>';
        return '<div class="domino-opponent' + (pi === turnIdx && !finished ? ' active' : '') +
          (dominoPrev.pulseUntil[pl.seat] > now ? ' domino-pulse' : '') +
          '" data-domino-seat="' + esc(pl.seat) + '" data-focus-key="domino-opp-' +
          esc(pl.seat) + '">' +
          '<span class="person">' + avatarHtml(seatPerson(room, pl.seat), true) +
          '<span>' + esc(seatLabel(room, pl.seat)) + '</span></span>' +
          '<span class="domino-backs" aria-hidden="true">' + backsHtml + '</span>' +
          '<span class="domino-count">' + (count == null
            ? 'Steinanzahl unbekannt'
            : count + (count === 1 ? ' Stein' : ' Steine')) +
          (count === 1 && !finished
            ? ' <strong class="domino-badge">🀄 Nur noch einer!</strong>' : '') +
          (pi === turnIdx && !finished ? ' · ist dran' : '') + '</span></div>';
      }).join('') + '</div>';
    // Tisch: Ansicht-Umschalter + Kette mit Enden + Ziehstapel.
    html += dominoViewControls();
    function endZone(side) {
      var endVal = side === 'left' ? d.leftEnd : d.rightEnd;
      var fits = !!(selected && selected[side]);
      var anyFits = legal.some(function (mv) { return mv.side === side; });
      var enabled = !!(myTurn && !roomBusy && (fits || (!selected && anyFits)));
      var label = side === 'left' ? '◀ Links' : 'Rechts ▶';
      return '<button type="button" class="domino-end domino-end-' + side +
        (fits ? ' fits' : '') + (enabled ? ' can' : '') +
        '" data-domino-end="' + side + '" data-focus-key="domino-end-' + side + '"' +
        (enabled ? '' : ' disabled') +
        ' aria-label="' + (side === 'left' ? 'Links' : 'Rechts') +
        ' anlegen' + (endVal != null ? ', offen ist ' + endVal : '') +
        (fits ? ' – dein gewählter Stein passt hier, antippen' : '') + '">' +
        '<span class="domino-end-label">' + label + '</span>' +
        (endVal != null
          ? '<span class="domino-end-pip" style="background:' +
            DOMINO_PIP_COLORS[endVal] + '" aria-hidden="true">' + endVal + '</span>'
          : '') + '</button>';
    }
    html += '<div class="domino-scene view-' + dominoViewMode +
      '" data-view-kind="domino">' +
      '<div class="domino-table view-' + dominoViewMode +
      '" data-domino-table="1" style="transform:' + dominoTransform() + '">' +
      '<div class="domino-chain' +
      (chain.length > 17 ? ' domino-chain-huge'
        : chain.length > 9 ? ' domino-chain-many' : '') +
      '" aria-label="Domino-Kette auf dem Tisch' +
      (chainEmpty ? ', noch leer'
        : ', ' + chain.length + ' Steine, links offen ' + d.leftEnd +
          ', rechts offen ' + d.rightEnd) + '">';
    if (chainEmpty) {
      var centerEnabled = !!(myTurn && !roomBusy && legalCount);
      html += '<button type="button" class="domino-end domino-end-center' +
        (selected ? ' fits' : '') + (centerEnabled ? ' can' : '') +
        '" data-domino-end="center" data-focus-key="domino-end-center"' +
        (centerEnabled ? '' : ' disabled') +
        ' aria-label="Ersten Stein in die Tischmitte legen' +
        (selected ? ' – antippen' : ' – erst einen Stein wählen') + '">' +
        '<span class="domino-end-label">🀄 Ersten Stein hier legen</span></button>';
    } else {
      html += endZone('left');
      html += chain.map(function (t) {
        var key = dominoTileKey(t);
        return '<span class="domino-chain-tile' +
          (dominoPrev.placedUntil[key] > now ? ' just-placed' : '') +
          '" data-domino-chain="' + key + '" role="img" aria-label="Stein ' +
          dominoTileLabel(t) + (t.a === t.b ? ', Pasch quer' : '') + '">' +
          dominoTileHtml(t, t.a === t.b ? 'v' : 'h') + '</span>';
      }).join('');
      html += endZone('right');
    }
    html += '</div>' +
      '<div class="domino-boneyard-wrap">' +
      '<button type="button" class="domino-boneyard' + (canDraw ? ' can' : '') +
      '" data-domino-draw="1" data-focus-key="domino-draw"' +
      (canDraw ? '' : ' disabled') +
      ' aria-label="Verdeckter Ziehstapel' + (d.boneyardCount != null
        ? ', ' + d.boneyardCount + ' Steine' : '') +
      (canDraw ? ' – antippen zum Ziehen' : '') + '">' +
      '<span class="domino-stack" aria-hidden="true">' + dominoTileBack() +
      dominoTileBack() + dominoTileBack() + '</span>' +
      (d.boneyardCount != null
        ? '<span class="domino-pile-count">' + d.boneyardCount + '</span>' : '') +
      '</button><span class="domino-pile-label">Ziehstapel' +
      (canDraw ? ' – antippen!' : '') + '</span></div>' +
      '</div></div>';
    if (!chainEmpty && !finished)
      html += '<p class="domino-ends-info" aria-label="Offene Enden">' +
        '<span>◀ Links offen: <strong>' + (d.leftEnd == null ? '?' : d.leftEnd) +
        '</strong></span><span>Rechts offen: <strong>' +
        (d.rightEnd == null ? '?' : d.rightEnd) + '</strong> ▶</span>' +
        (d.boneyardCount != null
          ? '<span>Verdeckt: <strong>' + d.boneyardCount + '</strong></span>' : '') +
        '</p>';
    // Eigene Hand aufrecht (nur eigene Steine, nie fremde).
    if (isPlayer && myIdx >= 0) {
      if (myCount === 1 && !finished)
        html += '<p class="domino-shout">🀄 Nur noch ein Stein!</p>';
      html += '<div class="domino-hand-head"><strong>Deine Steine</strong>' +
        (hand ? ' (' + hand.length + ')' : '') +
        (myTurn && legalCount && !selected
          ? ' – <span class="domino-legal-hint">leuchtende Steine passen: antippen, dann links/rechts anlegen</span>'
          : '') + '</div>';
      if (!hand)
        html += '<p class="roomhint">🀄 Deine Steine werden vom Server geladen …</p>';
      else if (!hand.length)
        html += '<p class="roomhint">Keine Steine mehr auf der Hand.</p>';
      else
        // Snapshot 67: viele Steine = kleinere Steine statt
        // 3 Reihen (Hand wuchs sonst ueber den Bildschirm).
        html += '<div class="domino-hand' +
          (hand.length > 12 ? ' domino-hand-huge'
            : hand.length > 8 ? ' domino-hand-many' : '') +
          '" aria-label="Deine Hand, ' +
          hand.length + ' Steine">' +
          hand.map(function (t) {
            var key = dominoTileKey(t);
            var fit = legalByKey[key];
            var isLegal = !!(myTurn && fit && !roomBusy);
            var isSel = !!(selected && dominoTileKey(dominoLocal.tile) === key);
            return '<button type="button" class="domino-handtile' +
              (isLegal ? ' legal' : '') + (isSel ? ' selected' : '') +
              (d.drawnTile && dominoTileKey(d.drawnTile) === key ? ' drawn' : '') +
              (dominoPrev.drawnUntil[key] > now ? ' just-drawn' : '') +
              '" data-domino-tile="' + key + '" data-focus-key="domino-tile-' + key +
              '"' + (isLegal ? '' : ' disabled') +
              ' aria-pressed="' + isSel + '"' +
              ' aria-label="Stein ' + dominoTileLabel(t) +
              (t.a === t.b ? ' (Pasch)' : '') +
              (isSel ? ' – gewählt, jetzt links oder rechts anlegen'
                : isLegal
                  ? ' – passt ' + (chainEmpty ? 'als erster Stein'
                      : fit.left && fit.right ? 'links und rechts'
                      : fit.left ? 'links' : 'rechts') + ', antippen zum Wählen'
                  : myTurn ? ' – passt gerade nicht' : '') + '">' +
              dominoTileHtml(t, 'v') + '</button>';
          }).join('') + '</div>';
      if (myTurn && selected)
        html += '<div class="roombtns domino-actions">' +
          (chainEmpty
            ? '<button type="button" class="playbtn" data-domino-place="left" ' +
              'data-focus-key="domino-place-center"' + (roomBusy ? ' disabled' : '') + '>🀄 Stein ' +
              dominoTileLabel(dominoLocal.tile) + ' legen</button>'
            : (selected.left
                ? '<button type="button" class="playbtn" data-domino-place="left" ' +
                  'data-focus-key="domino-place-left"' + (roomBusy ? ' disabled' : '') + '>◀ Links anlegen (' +
                  (d.leftEnd == null ? '?' : d.leftEnd) + ')</button>' : '') +
              (selected.right
                ? '<button type="button" class="playbtn" data-domino-place="right" ' +
                  'data-focus-key="domino-place-right"' + (roomBusy ? ' disabled' : '') + '>Rechts anlegen (' +
                  (d.rightEnd == null ? '?' : d.rightEnd) + ') ▶</button>' : '')) +
          '<button type="button" class="detailbtn" data-domino-deselect="1" ' +
          'data-focus-key="domino-deselect">Abbrechen</button></div>';
      if (myTurn)
        html += '<div class="roombtns domino-actions">' +
          '<button type="button" class="playbtn" data-domino-draw-btn="1" ' +
          'data-focus-key="domino-draw-btn"' + (canDraw ? '' : ' disabled') +
          '>🀄 Stein ziehen</button>' +
          (canPass
            ? '<button type="button" class="detailbtn" data-domino-pass="1" ' +
              'data-focus-key="domino-pass">⏭️ Passen</button>'
            : '') + '</div>';
    } else if (room.status === 'playing' && me && me.spectator)
      html += '<p class="roomhint">👁️ Zuschauer – Mitspielen über „Bot-Platz übernehmen“ oben.</p>';
    else if (room.status === 'playing' && !me)
      html += '<p class="roomhint">Nicht Mitglied – erst als Zuschauer beitreten.</p>';
    if (winner && finished)
      html += '<p class="gamewinner person winner-pop">' +
        '<span class="trophy" aria-hidden="true">✨</span>' +
        avatarHtml(seatPerson(room, winner.seat, winner)) +
        '<span>🏆 Gewinner: ' + esc(seatLabel(room, winner.seat)) +
        (room.mySeat != null && String(winner.seat) === String(room.mySeat)
          ? ' (du)' : '') +
        ' – Domino gewonnen! Revanche geht unten mit einem Tipp 🔁</span></p>';
    else if (finished && d.draw)
      html += '<p class="gamewinner">🤝 Unentschieden – blockiert und ' +
        'gleich wenig Punkte auf der Hand. Revanche geht unten 🔁</p>';
    else if (finished)
      html += '<p class="gamewinner">🏁 Spiel beendet' +
        (d.blocked ? ' – blockiert, wenigste Restpunkte gewinnen' : '') + '.</p>';
    var ranking = safeRanking98(room, st);
    if (ranking.length && finished)
      html += '<ol class="gameranking" aria-label="Rangliste">' + ranking.map(function (r) {
        return '<li' + (r.rank === 1 ? ' class="rank-gold"' : '') + '><span class="person">' +
          avatarHtml(seatPerson(room, r.seat, r), true) +
          '<span>' + esc(r.rank) + '. ' + esc(seatLabel(room, r.seat)) +
          ' – ' + esc(r.score) + ' Punkte' + (r.seat === room.mySeat ? ' (du)' : '') +
          '</span></span></li>';
      }).join('') + '</ol>';
    if (room.status === 'finished') // 75: auch Host-Ende, wie oberer Knopf
      html += '<div class="roombtns"><button type="button" class="playbtn" ' +
        'data-domino-rematch="1" data-focus-key="domino-rematch"' + (roomBusy ? ' disabled' : '') + '>🔁 Revanche: neuen Raum, gleiches Spiel</button></div>';
    var otherActions = actions.map(function (a, i) { return { a: a, i: i }; })
      .filter(function (x) { return x.a && x.a.id && !dominoIsOwnAction(x.a); });
    if (room.status === 'playing' && otherActions.length)
      html += '<div class="roombtns">' + otherActions.map(function (x) {
        return '<button type="button" class="detailbtn" data-domino-action="' + x.i +
          '" data-focus-key="domino-action-' + esc(x.a.id) + '-' + x.i + '"' +
          (roomBusy ? ' disabled' : '') + '>' + esc(x.a.label || x.a.id) + '</button>';
      }).join('') + '</div>';
    html += '</div>';
    setHtml(box, html);
    function placeTile(tileId, side) {
      var fit = legalByKey[dominoTileKey(tileId)];
      if (!myTurn || roomBusy || !fit || !fit[side]) return;
      dominoLocal.tile = null;
      if (hand && hand.length === 2) roomMsg('🀄 Nur noch ein Stein!');
      sendGameAction(dominoActionFor(actions, 'place', fit.tile, side));
    }
    function drawTile() {
      if (!canDraw || roomBusy) return;
      dominoLocal.tile = null;
      sendGameAction(dominoActionFor(actions, 'draw'));
    }
    box.querySelectorAll('[data-domino-tile]').forEach(function (b) {
      b.onclick = function () {
        var key = b.dataset.dominoTile;
        var fit = legalByKey[key];
        if (!myTurn || roomBusy || !fit) return;
        // Nochmal antippen = Auswahl aufheben.
        dominoLocal.tile = dominoLocal.tile &&
          dominoTileKey(dominoLocal.tile) === key ? null : fit.tile;
        renderRoom();
        if (dominoLocal.tile) {
          var end = box.querySelector('[data-domino-end="' +
            (chainEmpty ? 'center' : fit.left ? 'left' : 'right') + '"]');
          if (end) end.focus({ preventScroll: true });
        }
      };
    });
    box.querySelectorAll('[data-domino-end]').forEach(function (b) {
      b.onclick = function () {
        var side = b.dataset.dominoEnd === 'center' ? 'left' : b.dataset.dominoEnd;
        if (selected) { placeTile(dominoLocal.tile, side); return; }
        // Ohne Auswahl: genau ein passender Stein an diesem Ende
        // wird direkt angelegt, sonst erst Stein waehlen lassen.
        var fitting = legal.filter(function (mv) { return mv.side === side; });
        var keys = {};
        fitting.forEach(function (mv) { keys[dominoTileKey(mv.tile)] = mv.tile; });
        var uniq = Object.keys(keys);
        if (uniq.length === 1) placeTile(keys[uniq[0]], side);
        else roomMsg('Erst einen leuchtenden Stein antippen, dann ' +
          (side === 'left' ? 'links' : 'rechts') + ' anlegen.');
      };
    });
    box.querySelectorAll('[data-domino-place]').forEach(function (b) {
      b.onclick = function () {
        if (dominoLocal.tile) placeTile(dominoLocal.tile, b.dataset.dominoPlace);
      };
    });
    var deselect = box.querySelector('[data-domino-deselect]');
    if (deselect) deselect.onclick = function () {
      dominoLocal.tile = null; renderRoom();
    };
    box.querySelectorAll('[data-domino-draw], [data-domino-draw-btn]').forEach(function (b) {
      b.onclick = drawTile;
    });
    var passBtn = box.querySelector('[data-domino-pass]');
    if (passBtn) passBtn.onclick = function () {
      if (!canPass || roomBusy) return;
      dominoLocal.tile = null;
      sendGameAction(dominoActionFor(actions, 'pass'));
    };
    box.querySelectorAll('[data-domino-view]').forEach(function (b) {
      b.onclick = function () { setDominoViewMode(b.dataset.dominoView, box); };
    });
    var zoom = box.querySelector('[data-domino-zoom]');
    if (zoom) zoom.oninput = function () {
      dominoZoom = Number(zoom.value) / 100;
      if (dominoZoom <= 1) { dominoPanX = 0; dominoPanY = 0; }
      applyDominoView(box);
    };
    var dominoReset74 = box.querySelector('[data-domino-reset]');
    if (dominoReset74) dominoReset74.onclick = function () {
      dominoZoom = 1; dominoPanX = 0; dominoPanY = 0;
      applyDominoView(box);
    };
    wireTablePan74(box, 'domino');
    box.querySelectorAll('[data-domino-action]').forEach(function (b) {
      b.onclick = function () { return sendGameAction(actions[Number(b.dataset.dominoAction)]); };
    });
    var rematch = box.querySelector('[data-domino-rematch]');
    if (rematch) rematch.onclick = function () {
      var target = $('roomRematch');
      if (target && !target.hidden) target.click();
    };
    if (winner && room.status === 'finished' && !reducedMotion()) {
      var ckey = 'domino:' + room.id + ':' + winner.seat;
      if (confettiKey !== ckey) {
        confettiKey = ckey;
        var conf = document.createElement('div');
        conf.className = 'confetti'; conf.setAttribute('aria-hidden', 'true');
        for (var ci = 0; ci < 44; ci++) {
          var piece = document.createElement('span');
          piece.style.left = Math.random() * 100 + '%';
          piece.style.background = ['#ff2e55', '#2255ff', '#1fae4e', '#f5b800'][ci % 4];
          piece.style.animationDelay = (Math.random() * 0.25) + 's';
          conf.appendChild(piece);
        }
        document.body.appendChild(conf);
        setTimeout(function () { conf.remove(); }, 3600);
      }
    }
  }

  // ---- Snapshot 61: Memory im Raum ----
  // Echter Memory-Tisch: verdeckte Karten im Raster, antippen
  // dreht sie mit Flip-Animation um (Karten-Knoten bleibt per
  // Morph erhalten, nur die "open"-Klasse wechselt = Transition
  // statt Neuaufbau, kein Flackern). Paar bleibt offen + Punkt
  // (Gold-Glühen), kein Paar dreht sichtbar zurueck, dann
  // Zugwechsel. Punkte je Spieler oben, aktiver Spieler
  // leuchtet, Bot Tim/Lisa deckt sichtbar selbst auf. Ansicht
  // wie beim Domino-Tisch: "3D von oben" / "2D von oben",
  // Auswahl gemerkt, Wechsel nur Klasse/Transform.
  var memoryViewMode = '3d', memoryZoom = 1, memoryPanX = 0, memoryPanY = 0;
  try {
    var savedMemoryView = localStorage.getItem('flivanto-memory-view');
    if (savedMemoryView === '2d' || savedMemoryView === '3d')
      memoryViewMode = savedMemoryView;
  } catch (e) {}
  function memoryTransform() {
    // Snapshot 74: bei Zoom > 100% schiebbar (pan), sonst
    // waren die Randkarten abgeschnitten/unerreichbar.
    return 'translate(' + clampPan(memoryPanX, memoryZoom) + 'px,' +
      clampPan(memoryPanY, memoryZoom) + 'px) ' +
      (memoryViewMode === '3d'
        ? 'rotateX(22deg) scale(' + memoryZoom + ')'
        : 'rotateX(0deg) scale(' + memoryZoom + ')');
  }
  function memoryViewControls() {
    return '<div class="boardctl memory-viewctl" aria-label="Ansicht Memory">' +
      '<span class="viewtoggle" role="group" aria-label="Ansicht wählen: 3D von oben oder 2D von oben">' +
      '<button type="button" class="detailbtn viewbtn' + (memoryViewMode === '3d' ? ' on' : '') +
      '" data-memory-view="3d" data-focus-key="memory-view-3d" aria-pressed="' + (memoryViewMode === '3d') +
      '">🧊 3D von oben</button>' +
      '<button type="button" class="detailbtn viewbtn' + (memoryViewMode === '2d' ? ' on' : '') +
      '" data-memory-view="2d" data-focus-key="memory-view-2d" aria-pressed="' + (memoryViewMode === '2d') +
      '">⬜ 2D von oben</button></span>' +
      '<label>Zoom <input type="range" min="80" max="130" step="5" value="' +
      Math.round(memoryZoom * 100) + '" data-memory-zoom="1" data-focus-key="memory-zoom" aria-label="Tisch-Zoom"></label>' +
      '<button type="button" class="detailbtn" data-memory-reset="1" data-focus-key="memory-reset">Ansicht zurück</button>' +
      '<span data-memory-viewhint="1">' + (memoryViewMode === '3d'
        ? 'Tisch geneigt wie echt, bei Zoom Tisch ziehen = schieben'
        : 'Flach von oben, bei Zoom Tisch ziehen = schieben') + '</span></div>';
  }
  // Ansicht am vorhandenen DOM anwenden (kein Neuaufbau).
  function applyMemoryView(box) {
    memoryZoom = Math.max(0.8, Math.min(1.3, memoryZoom));
    var scene = box.querySelector('[data-view-kind="memory"]');
    var t = box.querySelector('[data-memory-table]');
    if (scene) {
      scene.classList.toggle('view-3d', memoryViewMode === '3d');
      scene.classList.toggle('view-2d', memoryViewMode === '2d');
    }
    if (t) {
      t.classList.toggle('view-3d', memoryViewMode === '3d');
      t.classList.toggle('view-2d', memoryViewMode === '2d');
      t.style.transform = memoryTransform();
    }
    box.querySelectorAll('[data-memory-view]').forEach(function (btn) {
      var on = btn.dataset.memoryView === memoryViewMode;
      btn.classList.toggle('on', on);
      btn.setAttribute('aria-pressed', String(on));
    });
    var z = box.querySelector('[data-memory-zoom]');
    if (z && document.activeElement !== z) z.value = Math.round(memoryZoom * 100);
    var hint = box.querySelector('[data-memory-viewhint]');
    if (hint) setText(hint, memoryViewMode === '3d'
      ? 'Tisch geneigt wie echt, bei Zoom Tisch ziehen = schieben'
      : 'Flach von oben, bei Zoom Tisch ziehen = schieben');
  }
  function setMemoryViewMode(mode, box) {
    if (mode !== '3d' && mode !== '2d') return;
    memoryViewMode = mode;
    try { localStorage.setItem('flivanto-memory-view', mode); } catch (e) {}
    if (box) applyMemoryView(box); // nur Klasse/Transform, kein Flackern
  }
  // Snapshot 74: Domino/Memory-Tisch bei Zoom schieben wie das
  // Brett (Snapshot 67). Ziehen beginnt nur auf der Tisch-
  // Flaeche, nicht auf Knopf/Karte/Stein (Antippen bleibt),
  // Pointer-Capture, Bildschirm scrollt nie mit, Doppeltipp
  // setzt Zoom+Schieben zurueck. Handler genau einmal je
  // Morph-Knoten (WeakSet), Zustand am Knoten.
  var wiredTableScenes74 = typeof WeakSet !== 'undefined' ? new WeakSet() : null;
  function wireTablePan74(box, kind) {
    var scene = box.querySelector('[data-view-kind="' + kind + '"]');
    if (!scene || !scene.addEventListener) return;
    var st74 = scene._pan74 || (scene._pan74 = { drag: null, dragged: false });
    st74.box = box;
    if (wiredTableScenes74 && wiredTableScenes74.has(scene)) return;
    if (wiredTableScenes74) wiredTableScenes74.add(scene);
    function apply() {
      if (kind === 'domino') applyDominoView(st74.box);
      else applyMemoryView(st74.box);
    }
    scene.addEventListener('pointerdown', function (e) {
      if (e.target && e.target.closest &&
          e.target.closest('button,input,a')) return;
      // Snapshot 75: zweiter Finger ueberschrieb den Anker,
      // der Tisch sprang beim Loslassen des ersten Fingers.
      if (st74.drag) return;
      e.preventDefault(); // kein Seiten-Scroll beim Tisch-Ziehen
      try { scene.setPointerCapture(e.pointerId); } catch (err) {}
      st74.drag = { id: e.pointerId, x: e.clientX, y: e.clientY,
        panX: kind === 'domino' ? dominoPanX : memoryPanX,
        panY: kind === 'domino' ? dominoPanY : memoryPanY };
      st74.dragged = false;
    });
    scene.addEventListener('pointermove', function (e) {
      if (!st74.drag || e.pointerId !== st74.drag.id) return;
      var dx = e.clientX - st74.drag.x, dy = e.clientY - st74.drag.y;
      if (!st74.dragged && Math.hypot(dx, dy) < 10) return;
      st74.dragged = true;
      if (kind === 'domino') {
        dominoPanX = clampPan(st74.drag.panX + dx, dominoZoom);
        dominoPanY = clampPan(st74.drag.panY + dy, dominoZoom);
      } else {
        memoryPanX = clampPan(st74.drag.panX + dx, memoryZoom);
        memoryPanY = clampPan(st74.drag.panY + dy, memoryZoom);
      }
      apply();
    });
    ['pointerup', 'pointercancel'].forEach(function (ev) {
      scene.addEventListener(ev, function (e) {
        if (!st74.drag || e.pointerId !== st74.drag.id) return;
        st74.drag = null;
        if (ev === 'pointercancel') st74.dragged = false;
      });
    });
    scene.addEventListener('click', function (e) {
      if (st74.dragged) { e.preventDefault(); e.stopPropagation(); st74.dragged = false; }
    }, true);
    scene.addEventListener('dblclick', function (e) {
      // Snapshot 93: wie Brett - Doppeltipp auf Karte/Stein
      // (aufdecken, waehlen/abwaehlen) setzt die Tisch-
      // Ansicht nicht zurueck, nur freie Flaeche tut das.
      if (e.target && e.target.closest &&
          e.target.closest('button,input,a')) return;
      if (kind === 'domino') { dominoZoom = 1; dominoPanX = 0; dominoPanY = 0; }
      else { memoryZoom = 1; memoryPanX = 0; memoryPanY = 0; }
      apply();
    });
  }
  // Animations-/Merk-Zustand: welche Karten offen/gefunden waren,
  // Punkte je Sitz, gesehene Motive nur fuer die Zurueckdreh-
  // Animation (danach wieder aus dem HTML entfernt).
  var memoryPrev = { room: '', open: null, matched: null, scores: {},
    matchedUntil: Object.create(null), pulseUntil: Object.create(null), seen: Object.create(null), closingUntil: Object.create(null), // 123
    stripTimer: null, revealKey: '', revealUntil: 0, revealTimer: null };
  function renderMemoryState(room, me) {
    var box = $('gameActions'), st = room.state || {};
    var isPlayer = !!(me && !me.spectator);
    if (room.status === 'waiting') {
      setHtml(box, '<p class="roomhint">🧠 Nach dem Start steht hier der ' +
        'Memory-Tisch: verdeckte Karten im Raster, zwei aufdecken – ' +
        'gleiches Motiv ist ein Paar und gibt einen Punkt, sonst drehen ' +
        'sie sich zurück und der Nächste ist dran. ' +
        'Bot Tim/Bot Lisa deckt selbst mit auf.</p>');
      return;
    }
    if (room.status === 'playing' && !room.state) {
      setHtml(box, '<p class="roomhint">🧠 Spielstand wird vom Server geladen …</p>');
      return;
    }
    var players = Array.isArray(st.players) && st.players.length
      ? st.players.slice(0, 4)
      : (room.players || []).filter(function (x) { return !x.spectator; })
          .slice(0, 4).map(function (x) { return { seat: x.seat }; });
    var mem = normalizeMemory(st, players);
    var actions = Array.isArray(st.actions) ? st.actions : [];
    var myIdx = players.findIndex(function (pl) {
      return room.mySeat != null && String(pl.seat) === String(room.mySeat);
    });
    var turnIdx = players.findIndex(function (pl) {
      return st.turn_seat != null && String(pl.seat) === String(st.turn_seat);
    });
    var winner = safeWinner98(room, st);
    var finished = room.status === 'finished' || !!st.game_over || !!winner;
    var myTurn = !!(isPlayer && myIdx >= 0 && room.status === 'playing' &&
      !finished && (st.your_turn ||
        (st.turn_seat != null && String(st.turn_seat) === String(room.mySeat))));
    var cards = mem.cards || [];
    var openCards = cards.filter(function (c) { return c.faceUp && !c.matched; });
    var legalSet = {};
    memoryLegalCards(mem).forEach(function (idx) { legalSet[idx] = true; });
    // Fehlversuch: Engine dreht sofort zurueck + Zugwechsel, gibt
    // aber last_reveal mit. Die beiden Karten hier kurz offen
    // zeigen (damit man sie sieht), dann Flip zurueck.
    var now0 = Date.now();
    var reveal = mem.lastReveal && !mem.lastReveal.matched &&
      !finished ? mem.lastReveal : null;
    var revealKey = reveal
      ? String(reveal.seat) + ':' + (mem.moveCount == null ? '' : mem.moveCount) +
        ':' + reveal.cards.map(function (c) {
          return c.index + '=' + c.motif.key;
        }).join(',')
      : '';
    if (memoryPrev.room !== String(room.id)) {
      memoryPrev.revealKey = revealKey;
      memoryPrev.revealUntil = reveal && !reducedMotion()
        ? now0 + 1500 : 0;
    } else if (reveal && revealKey !== memoryPrev.revealKey) {
      memoryPrev.revealKey = revealKey;
      memoryPrev.revealUntil = reducedMotion() ? 0 : now0 + 1500;
    }
    var revealOpen = {};
    if (reveal && memoryPrev.revealUntil > now0)
      reveal.cards.forEach(function (c) {
        revealOpen[c.index] = c.motif;
        memoryPrev.seen[c.index] = c.motif;
      });
    var showingReveal = Object.keys(revealOpen).length > 0;
    // Snapshot 70: Timer IMMER auf das echte Ende stellen.
    // Vorher fehlte er beim Einstieg mitten in der Aufdeckung
    // (Karten blieben offen, Zug fuer immer gesperrt, weil der
    // Poll bei gleichem Stand nicht neu rendert) und ein alter
    // Timer feuerte bei verlaengerter Aufdeckung zu frueh.
    if (showingReveal && typeof setTimeout === 'function') {
      if (memoryPrev.revealTimer) clearTimeout(memoryPrev.revealTimer);
      var revealRoom70 = String(room.id);
      memoryPrev.revealTimer = setTimeout(function () {
        memoryPrev.revealTimer = null;
        if (currentRoom && String(currentRoom.id) === revealRoom70)
          renderRoom();
      }, Math.max(30, memoryPrev.revealUntil - Date.now() + 80));
    }
    var canFlip = !!(myTurn && !roomBusy && !mem.resolving &&
      !showingReveal && openCards.length < 2 &&
      mem.canFlip !== false);
    // Animations-Fenster aus dem echten Stand-Wechsel.
    var now = Date.now(), reduced = reducedMotion();
    var openNow = {}, matchedNow = {};
    cards.forEach(function (c) {
      if (c.faceUp && !c.matched) openNow[c.index] = true;
      if (revealOpen[c.index]) openNow[c.index] = true;
      if (c.matched) matchedNow[c.index] = true;
      if (c.faceUp && c.motif) memoryPrev.seen[c.index] = c.motif;
    });
    if (memoryPrev.room !== String(room.id)) {
      memoryPrev = { room: String(room.id), open: openNow,
        matched: matchedNow, scores: Object.assign({}, mem.scores),
        matchedUntil: Object.create(null), pulseUntil: Object.create(null), seen: memoryPrev.seen, // 123
        closingUntil: {}, stripTimer: memoryPrev.stripTimer,
        revealKey: memoryPrev.revealKey,
        revealUntil: memoryPrev.revealUntil,
        revealTimer: memoryPrev.revealTimer };
      // Gesehene Motive gehoeren zum alten Raum: frisch anfangen,
      // nur die gerade offenen Karten dieses Raums merken.
      memoryPrev.seen = {};
      cards.forEach(function (c) {
        if (c.faceUp && c.motif) memoryPrev.seen[c.index] = c.motif;
      });
    } else {
      if (!reduced && memoryPrev.matched) {
        cards.forEach(function (c) {
          if (c.matched && !memoryPrev.matched[c.index])
            memoryPrev.matchedUntil[c.index] = now + 1100;
        });
      }
      if (!reduced && memoryPrev.open) {
        // Gerade zugedreht (kein Paar): Motiv fuer die Flip-
        // Animation kurz stehen lassen, danach aus dem HTML
        // entfernen (verdeckte Motive gehoeren nicht ins DOM).
        Object.keys(memoryPrev.open).forEach(function (idx) {
          if (!openNow[idx] && !matchedNow[idx])
            memoryPrev.closingUntil[idx] = now + 750;
        });
      }
      players.forEach(function (pl) {
        var b = memoryPrev.scores[pl.seat], n2 = mem.scores[pl.seat];
        if (!reduced && b != null && n2 != null && n2 !== b)
          memoryPrev.pulseUntil[pl.seat] = now + 1100;
      });
      memoryPrev.open = openNow;
      memoryPrev.matched = matchedNow;
      memoryPrev.scores = Object.assign({}, mem.scores);
    }
    // Snapshot 70: Strip-Timer immer auf das spaeteste
    // Zudreh-Ende stellen, sonst blieben verdeckte Motive
    // nach einem zu fruehen Timer im DOM stehen (Geheimnis).
    var stripEnd70 = 0;
    Object.keys(memoryPrev.closingUntil || {}).forEach(function (idx) {
      if (memoryPrev.closingUntil[idx] > stripEnd70)
        stripEnd70 = memoryPrev.closingUntil[idx];
    });
    if (stripEnd70 > now && typeof setTimeout === 'function') {
      if (memoryPrev.stripTimer) clearTimeout(memoryPrev.stripTimer);
      var stripRoom70 = String(room.id);
      memoryPrev.stripTimer = setTimeout(function () {
        memoryPrev.stripTimer = null;
        if (currentRoom && String(currentRoom.id) === stripRoom70)
          renderRoom();
      }, Math.max(30, stripEnd70 - Date.now() + 80));
    }
    var lastText = memoryLastMoveText(room, mem, finished);
    var html = '<div class="gamestate memory" aria-live="polite">';
    html += '<p class="gamemsg">' + esc(st.message ||
      (finished ? 'Memory beendet.' : 'Memory läuft.')) + '</p>';
    if (room.status === 'playing' && st.turn_seat && !finished) {
      var turnPerson = seatPerson(room, st.turn_seat);
      var turnBot = !!(turnPerson && (turnPerson.kind === 'ai' || turnPerson.is_ai));
      var mineHint = showingReveal
        ? 'Kein Paar – merk dir die beiden Motive, Karten drehen sich zurück …'
        : mem.resolving || openCards.length >= 2
        ? 'Kein Paar – Karten drehen sich zurück, dann ist der Nächste dran …'
        : openCards.length === 1
          ? 'Noch eine Karte aufdecken – finde das Paar zu ' +
            (openCards[0].motif
              ? openCards[0].motif.icon + ' ' + openCards[0].motif.label
              : 'dem offenen Motiv') + '!'
          : 'Zwei verdeckte Karten aufdecken – gleiches Motiv = Paar + Punkt!';
      html += '<p class="turnbanner' + (myTurn ? ' mine' : '') + '">' +
        avatarHtml(turnPerson, true) + '<span>' + (myTurn
          ? '<strong>👉 Du bist dran</strong> – ' + esc(mineHint)
          : esc(seatLabel(room, st.turn_seat)) + (turnBot
            ? ' deckt selbst auf<span class="thinkdots" aria-hidden="true"><i>.</i><i>.</i><i>.</i></span>'
            : ' ist dran …')) + '</span></p>';
    }
    if (lastText) html += '<p class="roomhint memory-banner">' + esc(lastText) + '</p>';
    // Alle Spieler mit Punkten (Paaren), aktiver leuchtet.
    html += '<div class="memory-players" aria-label="Spieler und ihre Paare">' +
      players.map(function (pl, pi) {
        var score = mem.scores[pl.seat];
        return '<div class="memory-player' +
          (pi === turnIdx && !finished ? ' active' : '') +
          (memoryPrev.pulseUntil[pl.seat] > now ? ' mem-pulse' : '') +
          '" data-memory-seat="' + esc(pl.seat) + '" data-focus-key="memory-player-' +
          esc(pl.seat) + '" style="--mem-seat:' + PLAYER_COLORS[pi % 4] + '">' +
          '<span class="person">' + avatarHtml(seatPerson(room, pl.seat), true) +
          '<span>' + esc(seatLabel(room, pl.seat)) +
          (pi === myIdx ? ' (du)' : '') + '</span></span>' +
          '<span class="memory-score">🧠 ' + (score == null
            ? 'Paare unbekannt'
            : score + (score === 1 ? ' Paar' : ' Paare') +
              (mem.points[pl.seat] != null
                ? ' · ' + mem.points[pl.seat] + ' Punkte' : '')) +
          (pi === turnIdx && !finished ? ' · ist dran' : '') +
          '</span></div>';
      }).join('') + '</div>';
    // Tisch: Ansicht-Umschalter + Karten-Raster.
    html += memoryViewControls();
    if (!mem.cards)
      html += '<p class="roomhint">🧠 Karten werden vom Server geladen …</p>';
    else if (!cards.length)
      html += '<p class="roomhint">🧠 Noch keine Karten auf dem Tisch.</p>';
    else {
      html += '<div class="memory-scene view-' + memoryViewMode +
        '" data-view-kind="memory">' +
        '<div class="memory-table view-' + memoryViewMode +
        '" data-memory-table="1" style="transform:' + memoryTransform() + '">' +
        '<div class="memory-grid" style="--mem-cols:' + (mem.cols || 4) +
        '" aria-label="Memory-Karten, ' + cards.length + ' Karten' +
        (mem.pairsLeft != null ? ', noch ' + mem.pairsLeft + ' Paare versteckt' : '') +
        '">' +
        cards.map(function (c) {
          var isReveal = !!revealOpen[c.index] && !c.matched;
          var isOpen = c.faceUp || c.matched || isReveal;
          var closing = !isOpen && memoryPrev.closingUntil[c.index] > now &&
            !!memoryPrev.seen[c.index];
          var shown = isReveal
            ? { index: c.index, motif: revealOpen[c.index],
                faceUp: true, matched: false }
            : isOpen ? c
            : closing ? { index: c.index, motif: memoryPrev.seen[c.index],
                faceUp: false, matched: false } : c;
          var enabled = !!(canFlip && legalSet[c.index] && !isOpen);
          var ownerIdx = c.ownerSeat != null
            ? players.findIndex(function (pl) {
                return String(pl.seat) === String(c.ownerSeat);
              }) : -1;
          var label = c.matched
            ? 'Karte ' + (c.index + 1) + ': Paar gefunden' +
              (c.motif ? ', ' + c.motif.label : '') +
              (ownerIdx >= 0 ? ' von ' + seatLabel(room, c.ownerSeat) : '')
            : isOpen
              ? 'Karte ' + (c.index + 1) + ': offen' +
                (shown.motif ? ', ' + shown.motif.label : '')
              : 'Karte ' + (c.index + 1) + ': verdeckt' +
                (enabled ? ' – antippen zum Aufdecken'
                  : myTurn && !finished ? ' – gerade nicht aufdeckbar' : '');
          return '<button type="button" class="mem-card' +
            (isOpen ? ' open' : '') + (c.matched ? ' matched' : '') +
            (enabled ? ' can' : '') +
            (memoryPrev.matchedUntil[c.index] > now ? ' just-matched' : '') +
            '" data-memory-card="' + c.index +
            '" data-focus-key="memory-card-' + c.index + '"' +
            (enabled ? '' : ' disabled') +
            ' aria-label="' + esc(label) + '"' +
            (ownerIdx >= 0
              ? ' style="--mem-owner:' + PLAYER_COLORS[ownerIdx % 4] + '"'
              : '') + '>' +
            memoryCardHtml(shown, { showMotif: closing }) +
            (c.matched ? '<span class="mem-found" aria-hidden="true">✓</span>' : '') +
            '</button>';
        }).join('') +
        '</div></div></div>';
      html += '<p class="memory-info" aria-label="Spielstand Paare">' +
        (mem.pairsTotal != null
          ? '<span>Paare: <strong>' + (mem.pairsFound == null ? '?' : mem.pairsFound) +
            ' von ' + mem.pairsTotal + '</strong> gefunden</span>' : '') +
        (mem.pairsLeft != null
          ? '<span>Noch versteckt: <strong>' + mem.pairsLeft + '</strong></span>' : '') +
        '<span>Offen: <strong>' + (showingReveal ? 2 : openCards.length) + ' von 2</strong></span></p>';
    }
    if (room.status === 'playing' && me && me.spectator)
      html += '<p class="roomhint">👁️ Zuschauer – Mitspielen über „Bot-Platz übernehmen“ oben.</p>';
    else if (room.status === 'playing' && !me)
      html += '<p class="roomhint">Nicht Mitglied – erst als Zuschauer beitreten.</p>';
    if (winner && finished)
      html += '<p class="gamewinner person winner-pop">' +
        '<span class="trophy" aria-hidden="true">✨</span>' +
        avatarHtml(seatPerson(room, winner.seat, winner)) +
        '<span>🏆 Gewinner: ' + esc(seatLabel(room, winner.seat)) +
        (room.mySeat != null && String(winner.seat) === String(room.mySeat)
          ? ' (du)' : '') +
        ' – Memory gewonnen, die meisten Paare! Revanche geht unten mit einem Tipp 🔁</span></p>';
    else if (finished && mem.draw)
      html += '<p class="gamewinner">🤝 Unentschieden – gleich viele Paare. ' +
        'Revanche geht unten 🔁</p>';
    else if (finished)
      html += '<p class="gamewinner">🏁 Spiel beendet – alle Paare gefunden.</p>';
    var ranking = safeRanking98(room, st);
    if (ranking.length && finished)
      html += '<ol class="gameranking" aria-label="Rangliste">' + ranking.map(function (r) {
        return '<li' + (r.rank === 1 ? ' class="rank-gold"' : '') + '><span class="person">' +
          avatarHtml(seatPerson(room, r.seat, r), true) +
          '<span>' + esc(r.rank) + '. ' + esc(seatLabel(room, r.seat)) +
          ' – ' + esc(r.score) + ' Punkte' + (r.seat === room.mySeat ? ' (du)' : '') +
          '</span></span></li>';
      }).join('') + '</ol>';
    if (room.status === 'finished') // 75: auch Host-Ende, wie oberer Knopf
      html += '<div class="roombtns"><button type="button" class="playbtn" ' +
        'data-memory-rematch="1" data-focus-key="memory-rematch"' + (roomBusy ? ' disabled' : '') + '>🔁 Revanche: neuen Raum, gleiches Spiel</button></div>';
    var otherActions = actions.map(function (a, i) { return { a: a, i: i }; })
      .filter(function (x) { return x.a && x.a.id && !memoryIsOwnAction(x.a); });
    if (room.status === 'playing' && otherActions.length)
      html += '<div class="roombtns">' + otherActions.map(function (x) {
        return '<button type="button" class="detailbtn" data-memory-action="' + x.i +
          '" data-focus-key="memory-action-' + esc(x.a.id) + '-' + x.i + '"' +
          (roomBusy ? ' disabled' : '') + '>' + esc(x.a.label || x.a.id) + '</button>';
      }).join('') + '</div>';
    html += '</div>';
    setHtml(box, html);
    box.querySelectorAll('[data-memory-card]').forEach(function (b) {
      b.onclick = function () {
        var idx = Number(b.dataset.memoryCard);
        if (!canFlip || roomBusy || !legalSet[idx]) return;
        sendGameAction(memoryActionFor(actions, idx));
      };
    });
    box.querySelectorAll('[data-memory-view]').forEach(function (b) {
      b.onclick = function () { setMemoryViewMode(b.dataset.memoryView, box); };
    });
    var zoom = box.querySelector('[data-memory-zoom]');
    if (zoom) zoom.oninput = function () {
      memoryZoom = Number(zoom.value) / 100;
      if (memoryZoom <= 1) { memoryPanX = 0; memoryPanY = 0; }
      applyMemoryView(box);
    };
    var memoryReset74 = box.querySelector('[data-memory-reset]');
    if (memoryReset74) memoryReset74.onclick = function () {
      memoryZoom = 1; memoryPanX = 0; memoryPanY = 0;
      applyMemoryView(box);
    };
    wireTablePan74(box, 'memory');
    box.querySelectorAll('[data-memory-action]').forEach(function (b) {
      b.onclick = function () { return sendGameAction(actions[Number(b.dataset.memoryAction)]); };
    });
    var rematch = box.querySelector('[data-memory-rematch]');
    if (rematch) rematch.onclick = function () {
      var target = $('roomRematch');
      if (target && !target.hidden) target.click();
    };
    if (winner && room.status === 'finished' && !reducedMotion()) {
      var ckey = 'memory:' + room.id + ':' + winner.seat;
      if (confettiKey !== ckey) {
        confettiKey = ckey;
        var conf = document.createElement('div');
        conf.className = 'confetti'; conf.setAttribute('aria-hidden', 'true');
        for (var ci = 0; ci < 44; ci++) {
          var piece = document.createElement('span');
          piece.style.left = Math.random() * 100 + '%';
          piece.style.background = ['#ff2e55', '#2255ff', '#1fae4e', '#f5b800'][ci % 4];
          piece.style.animationDelay = (Math.random() * 0.25) + 's';
          conf.appendChild(piece);
        }
        document.body.appendChild(conf);
        setTimeout(function () { conf.remove(); }, 3600);
      }
    }
  }

  // ---- Snapshot 62: Quiz im Raum ----
  // Alle beantworten dieselbe Frage gleichzeitig: Frage-Karte
  // fliegt ein, 4 Antworten A-D poppen gestaffelt, Timer-Balken
  // laeuft sichtbar runter (nur Timer-Knoten tickt, kein
  // Neuaufbau/Flackern), eigene Wahl leuchtet, Bot Tim/Lisa
  // "denkt nach" und hat sichtbar geantwortet (Wahl erst in
  // der Aufloesung), Aufloesung: richtig gruen + ✓-Pop, falsch
  // schuettelt, Punkte pulsieren, wer was waehlte steht an den
  // Antworten. Frage/Antworten/Punkte kommen immer vom Server.
  var quizPrev = { room: '', qKey: '', scores: Object.create(null), pulseUntil: Object.create(null) }; // 123
  var quizLocal = { room: '', qKey: '', selected: null };
  var quizTimer = { key: '', endsAt: 0, limit: 0, interval: null };
  function quizQuestionKey(room, quiz) {
    return String(room.id) + ':' +
      (quiz.questionId != null ? quiz.questionId
        : quiz.questionNumber != null ? quiz.questionNumber
        : quiz.questionText);
  }
  // Timer nur am vorhandenen Knoten ticken lassen (Text + Balken),
  // damit Polling/Animationen nicht flackern.
  function quizTickTimer() {
    if (!document.querySelector) return;
    var num = document.querySelector('[data-quiz-timer]');
    var bar = document.querySelector('[data-quiz-timerbar]');
    if (!num && !bar) return;
    var left = Math.max(0, (quizTimer.endsAt - Date.now()) / 1000);
    if (num) setText(num, String(Math.ceil(left)));
    if (bar && quizTimer.limit > 0)
      bar.style.width = Math.max(0, Math.min(100,
        left / quizTimer.limit * 100)) + '%';
    var wrap = document.querySelector('[data-quiz-timerwrap]');
    if (wrap && wrap.classList)
      wrap.classList.toggle('urgent', left <= 5 && left > 0);
    if (left <= 0 && quizTimer.endsAt) {
      // Snapshot 92: Zeit um = Antworten sofort sperren.
      // Vorher tickte nur die Anzeige auf 0, die Knoepfe
      // blieben bis zum Poll-Ergebnis tippbar und der
      // Server lehnte die spaete Antwort ab. Naechster
      // Render (Aufloesung/neue Frage) setzt sie frisch.
      if (document.querySelectorAll)
        document.querySelectorAll('[data-quiz-answer]')
          .forEach(function (b92) {
            b92.disabled = true;
            if (b92.classList) b92.classList.remove('can');
          });
      if (!quizTimer.polled76) {
        quizTimer.polled76 = true;
        if (typeof pollRoom === 'function') pollRoom();
      }
    }
  }
  function quizArmTimer(room, quiz, qKey) {
    var now = Date.now(), endsAt = 0;
    if (!quiz.revealed && room.status === 'playing') {
      // Snapshot 95: Restzeit relativ vom Server zuerst
      // (remaining_ms, sonst seconds_left), Deadline nur
      // mit server_now-Versatz korrigiert - Geraeteuhr darf
      // den Timer nicht verstellen.
      var relLeft = quiz.remainingMs != null ? quiz.remainingMs / 1000
        : quiz.secondsLeft;
      if (relLeft != null) {
        var computed = (quizTimer.endsAt - now) / 1000;
        endsAt = quizTimer.key === qKey && quizTimer.endsAt &&
          Math.abs(computed - relLeft) <= 2.5
          ? quizTimer.endsAt : now + relLeft * 1000;
      } else if (quiz.deadline) {
        endsAt = quiz.serverNow
          ? now + (quiz.deadline - quiz.serverNow)
          : quiz.deadline;
      }
    }
    // Snapshot 78: nur neue Frage setzt den Timer-0-Poll zurueck.
    // endsAt wird bei secondsLeft=0 je Render neu berechnet -
    // das setzte polled76 staendig zurueck und pollte bei
    // Server-Lag alle 200 ms statt einmal je Frage.
    if (quizTimer.key !== qKey) quizTimer.polled76 = false;
    quizTimer.key = qKey;
    quizTimer.endsAt = endsAt;
    quizTimer.limit = quiz.timeLimit ||
      (endsAt ? Math.max(1, (endsAt - now) / 1000) : 0);
    if (endsAt && !quizTimer.interval &&
        typeof setInterval === 'function')
      quizTimer.interval = setInterval(quizTickTimer, 200);
    // Snapshot 69: kein Timer mehr (Aufloesung/Ende) = Intervall
    // stoppen statt endlos 5x/s ins leere DOM zu ticken.
    if (!endsAt && quizTimer.interval) {
      clearInterval(quizTimer.interval); quizTimer.interval = null;
    }
    return endsAt ? Math.max(0, (endsAt - now) / 1000) : null;
  }
  function renderQuizState(room, me) {
    var box = $('gameActions'), st = room.state || {};
    var isPlayer = !!(me && !me.spectator);
    if (room.status === 'waiting') {
      setHtml(box, '<p class="roomhint">❓ Nach dem Start steht hier das ' +
        'Quiz: alle beantworten dieselbe Frage gleichzeitig, 4 Antworten ' +
        'A–D, Timer läuft – richtig gibt Punkte, schnell richtig noch ' +
        'mehr. Bot Tim/Bot Lisa antwortet sichtbar selbst mit.</p>');
      return;
    }
    if (room.status === 'playing' && !room.state) {
      setHtml(box, '<p class="roomhint">❓ Frage wird vom Server geladen …</p>');
      return;
    }
    var players = Array.isArray(st.players) && st.players.length
      ? st.players.slice(0, 4)
      : (room.players || []).filter(function (x) { return !x.spectator; })
          .slice(0, 4).map(function (x) { return { seat: x.seat }; });
    var quiz = normalizeQuiz(st, players);
    var actions = Array.isArray(st.actions) ? st.actions : [];
    var myIdx = players.findIndex(function (pl) {
      return room.mySeat != null && String(pl.seat) === String(room.mySeat);
    });
    var winner = safeWinner98(room, st);
    var finished = room.status === 'finished' || !!st.game_over || !!winner;
    var qKey = quizQuestionKey(room, quiz);
    var qKeySafe = qKey.replace(/[^A-Za-z0-9_-]/g, '-').slice(-40);
    if (quizLocal.room !== String(room.id) || quizLocal.qKey !== qKey)
      quizLocal = { room: String(room.id), qKey: qKey, selected: null };
    var myEntry = myIdx >= 0 ? quiz.answered[players[myIdx].seat] : null;
    var myAnswer = quiz.yourAnswer != null ? quiz.yourAnswer
      : myEntry && myEntry.choice != null ? myEntry.choice
      : quizLocal.selected;
    var iAnswered = !!(myAnswer != null ||
      (myEntry && myEntry.answered) || quizLocal.selected != null);
    var hasAnswerAction = actions.some(quizIsOwnAction);
    var turnMine = st.turn_seat == null || room.mySeat == null ||
      String(st.turn_seat) === String(room.mySeat);
    var secondsLeft = quizArmTimer(room, quiz, qKey);
    var canAnswer = !!(isPlayer && myIdx >= 0 &&
      room.status === 'playing' && !finished && !quiz.revealed &&
      quiz.answers && quiz.answers.length && !iAnswered && !roomBusy &&
      quiz.canAnswer !== false &&
      (hasAnswerAction || quiz.simultaneous || st.your_turn ||
        (turnMine && !Array.isArray(st.actions))));
    if (secondsLeft === 0) canAnswer = false;
    // Animations-Fenster aus echtem Punkte-Wechsel.
    var now = Date.now(), reduced = reducedMotion();
    if (quizPrev.room !== String(room.id)) {
      quizPrev = { room: String(room.id), qKey: qKey,
        scores: Object.assign(Object.create(null), quiz.scores), pulseUntil: Object.create(null) }; // 123
    } else {
      players.forEach(function (pl) {
        var b = quizPrev.scores[pl.seat], n2 = quiz.scores[pl.seat];
        if (!reduced && b != null && n2 != null && n2 !== b)
          quizPrev.pulseUntil[pl.seat] = now + 1100;
      });
      quizPrev.qKey = qKey;
      quizPrev.scores = Object.assign({}, quiz.scores);
    }
    var answeredCount = players.filter(function (pl) {
      return quiz.answered[pl.seat] && quiz.answered[pl.seat].answered;
    }).length;
    var lastText = quizLastMoveText(room, quiz, finished);
    var html = '<div class="gamestate quiz" aria-live="polite">';
    html += '<p class="gamemsg">' + esc(st.message ||
      (finished ? 'Quiz beendet.' : 'Quiz läuft.')) + '</p>';
    if (room.status === 'playing' && !finished) {
      html += '<p class="turnbanner' + (canAnswer ? ' mine' : '') + '"><span>' +
        (quiz.revealed
          ? '<strong>🔍 Auflösung</strong> – richtige Antwort leuchtet grün, ' +
            'nächste Frage kommt gleich …'
          : canAnswer
            ? '<strong>👉 Deine Antwort zählt!</strong> Eine von 4 Antworten ' +
              'antippen, bevor der Timer abläuft – schnell richtig gibt mehr Punkte.'
            : iAnswered && isPlayer
              ? '<strong>✓ Antwort steht!</strong> Warten auf die anderen ' +
                'und die Auflösung … (' + answeredCount + ' von ' +
                players.length + ' haben geantwortet)'
              : isPlayer
                ? 'Warten auf die nächste Frage …'
                : '👁️ Zuschauen: Frage, Timer und Auflösung siehst du live mit.') +
        '</span></p>';
    }
    if (lastText) html += '<p class="roomhint quiz-banner">' + esc(lastText) + '</p>';
    // Alle Spieler mit Punkten, Antwort-Status sichtbar (auch Bot).
    html += '<div class="quiz-players" aria-label="Spieler und ihre Punkte">' +
      players.map(function (pl, pi) {
        var person = seatPerson(room, pl.seat);
        var isBot = !!(person && (person.kind === 'ai' || person.is_ai));
        var entry = quiz.answered[pl.seat] || {};
        var score = quiz.scores[pl.seat];
        var status;
        if (quiz.revealed && entry.choice != null)
          status = QUIZ_LETTERS[entry.choice] + ' gewählt ' +
            (entry.correct === true ? '✓ richtig' +
                (entry.gained != null ? ' +' + entry.gained : '')
              : entry.correct === false ? '✕ falsch' : '') ;
        else if (quiz.revealed)
          status = 'keine Antwort ⏰';
        else if (entry.answered)
          status = '✓ hat geantwortet';
        else if (room.status === 'playing' && !finished)
          status = isBot
            ? 'denkt nach<span class="thinkdots" aria-hidden="true"><i>.</i><i>.</i><i>.</i></span>'
            : 'denkt nach …';
        else status = '';
        return '<div class="quiz-player' +
          (entry.answered && !quiz.revealed ? ' answered' : '') +
          (quiz.revealed && entry.correct === true ? ' right' : '') +
          (quiz.revealed && entry.correct === false ? ' wrong' : '') +
          (quizPrev.pulseUntil[pl.seat] > now ? ' quiz-pulse' : '') +
          '" data-quiz-seat="' + esc(pl.seat) + '" data-focus-key="quiz-player-' +
          esc(pl.seat) + '" style="--quiz-seat:' + PLAYER_COLORS[pi % 4] + '">' +
          '<span class="person">' + avatarHtml(person, true) +
          '<span>' + esc(seatLabel(room, pl.seat)) +
          (pi === myIdx ? ' (du)' : '') + '</span></span>' +
          '<span class="quiz-score">⭐ ' + (score == null
            ? 'Punkte unbekannt' : score + ' Punkte') +
          (quiz.correctCounts[pl.seat] != null
            ? ' · ✓ ' + quiz.correctCounts[pl.seat] + ' richtig' : '') +
          (quiz.streaks[pl.seat] > 1
            ? ' · 🔥 Serie ' + quiz.streaks[pl.seat] : '') + '</span>' +
          (status ? '<span class="quiz-status">' + status + '</span>' : '') +
          '</div>';
      }).join('') + '</div>';
    // Fortschritt + Kategorie.
    if (quiz.questionNumber != null || quiz.category) {
      var pct = quiz.questionNumber != null && quiz.total
        ? Math.max(0, Math.min(100, quiz.questionNumber / quiz.total * 100))
        : null;
      html += '<p class="quiz-progress" aria-label="Frage-Fortschritt">' +
        (quiz.questionNumber != null
          ? '<span>Frage <strong>' + quiz.questionNumber +
            (quiz.total ? ' von ' + quiz.total : '') + '</strong></span>' : '') +
        (quiz.category ? '<span>🏷️ ' + esc(quiz.category) + '</span>' : '') +
        (quiz.difficulty ? '<span>' + esc(quiz.difficulty) + '</span>' : '') +
        (quiz.pointsPerCorrect != null
          ? '<span>Richtig: <strong>500–1000 Punkte</strong> (schnell = mehr)</span>' : '') +
        '</p>' + (pct != null
          ? '<div class="quiz-progressbar" aria-hidden="true"><span style="width:' +
            pct + '%"></span></div>' : '');
    }
    // Timer (Server-Zeit, tickt nur am Knoten).
    if (secondsLeft != null && !finished)
      html += '<div class="quiz-timer' + (secondsLeft <= 5 && secondsLeft > 0
          ? ' urgent' : '') + '" data-quiz-timerwrap="1" role="timer" ' +
        'aria-label="Restzeit für diese Frage">' +
        '<span class="quiz-timer-num">⏱️ <strong data-quiz-timer="1">' +
        Math.ceil(secondsLeft) + '</strong> s</span>' +
        '<span class="quiz-timer-track"><span data-quiz-timerbar="1" style="width:' +
        (quizTimer.limit > 0
          ? Math.max(0, Math.min(100, secondsLeft / quizTimer.limit * 100))
          : 100) + '%"></span></span></div>';
    else if (room.status === 'playing' && !quiz.revealed && !finished)
      html += '<p class="roomhint">⏱️ Timer kommt vom Server …</p>';
    // Frage + 4 Antworten.
    if (!quiz.questionText && !quiz.answers)
      html += '<p class="roomhint">❓ Nächste Frage wird vom Server geladen …</p>';
    else {
      html += tableViewControls('quiz', 'Quiz',
        'Frage-Karte geneigt wie echt auf dem Tisch');
      html += tableSceneOpen('quiz');
      html += '<div class="quiz-card quiz-new" data-focus-key="quiz-q-' +
        esc(qKeySafe) + '">' +
        '<p class="quiz-question">' + esc(quiz.questionText ||
          'Frage läuft …') + '</p>';
      if (quiz.answers && quiz.answers.length) {
        html += '<div class="quiz-answers" role="group" ' +
          'aria-label="Vier Antworten, eine antippen">' +
          quiz.answers.map(function (ans, i) {
            var isMine = myAnswer === i;
            var isCorrect = quiz.revealed && quiz.correctIndex === i;
            var isWrongMine = quiz.revealed && isMine && !isCorrect &&
              quiz.correctIndex != null;
            var choosers = quiz.revealed ? players.filter(function (pl) {
              var e = quiz.answered[pl.seat];
              return e && e.choice === i;
            }) : [];
            var label = 'Antwort ' + QUIZ_LETTERS[i] + ': ' + ans.text +
              (isCorrect ? ' – richtige Antwort' : '') +
              (isMine ? ' – deine Wahl' : '') +
              (canAnswer ? ' – antippen zum Antworten' : '');
            return '<button type="button" class="quiz-answer quiz-in' +
              (isMine ? ' mine' : '') + (isCorrect ? ' correct' : '') +
              (isWrongMine ? ' wrong' : '') +
              (quiz.revealed && !isCorrect && !isMine ? ' dim' : '') +
              (canAnswer ? ' can' : '') +
              '" data-quiz-answer="' + i + '" data-focus-key="quiz-answer-' +
              esc(qKeySafe) + '-' + i + '" style="--quiz-c:' +
              QUIZ_COLORS[i] + ';--quiz-delay:' + (i * 90) + 'ms"' +
              (canAnswer ? '' : ' disabled') +
              ' aria-label="' + esc(label) + '">' +
              '<span class="quiz-letter" aria-hidden="true">' +
              QUIZ_LETTERS[i] + ' ' + QUIZ_SHAPES[i] + '</span>' +
              '<span class="quiz-answer-text">' + esc(ans.text) + '</span>' +
              (isCorrect ? '<span class="quiz-badge ok" aria-hidden="true">✓</span>' : '') +
              (isWrongMine ? '<span class="quiz-badge no" aria-hidden="true">✕</span>' : '') +
              (choosers.length
                ? '<span class="quiz-choosers">' + choosers.map(function (pl) {
                    return avatarHtml(seatPerson(room, pl.seat), true) +
                      '<span>' + esc(seatLabel(room, pl.seat)) + '</span>';
                  }).join(' ') + '</span>' : '') +
              '</button>';
          }).join('') + '</div>';
      }
      html += '</div></div></div>';
    }
    // Aufloesung erklaeren.
    if (quiz.revealed && quiz.correctIndex != null &&
        quiz.answers && quiz.answers[quiz.correctIndex]) {
      var myEntry2 = myIdx >= 0 ? quiz.answered[players[myIdx].seat] : null;
      html += '<p class="quiz-reveal' +
        (myEntry2 && myEntry2.correct === true ? ' right' : '') + '">' +
        '🔍 Richtig war <strong>' + QUIZ_LETTERS[quiz.correctIndex] +
        ' „' + esc(quiz.answers[quiz.correctIndex].text) + '“</strong>' +
        (isPlayer && myEntry2
          ? myEntry2.correct === true
            ? ' – du lagst richtig' +
              (myEntry2.gained != null
                ? ', <strong>+' + myEntry2.gained + ' Punkte</strong> 🎉' : ' 🎉')
            : myEntry2.choice != null ? ' – deine Wahl war leider falsch.'
            : ' – du hattest keine Antwort gegeben ⏰'
          : '') +
        (quiz.explanation ? '<br>' + esc(quiz.explanation) : '') + '</p>';
    } else if (quiz.revealed)
      html += '<p class="quiz-reveal">🔍 Auflösung läuft – richtige ' +
        'Antwort kommt vom Server …</p>';
    if (room.status === 'playing' && me && me.spectator)
      html += '<p class="roomhint">👁️ Zuschauer – Mitspielen über „Bot-Platz übernehmen“ oben.</p>';
    else if (room.status === 'playing' && !me)
      html += '<p class="roomhint">Nicht Mitglied – erst als Zuschauer beitreten.</p>';
    if (winner && finished)
      html += '<p class="gamewinner person winner-pop">' +
        '<span class="trophy" aria-hidden="true">✨</span>' +
        avatarHtml(seatPerson(room, winner.seat, winner)) +
        '<span>🏆 Gewinner: ' + esc(seatLabel(room, winner.seat)) +
        (room.mySeat != null && String(winner.seat) === String(room.mySeat)
          ? ' (du)' : '') +
        ' – Quiz gewonnen, die meisten Punkte! Revanche geht unten mit einem Tipp 🔁</span></p>';
    else if (finished && quiz.draw)
      html += '<p class="gamewinner">🤝 Unentschieden – gleich viele Punkte. ' +
        'Revanche geht unten 🔁</p>';
    else if (finished)
      html += '<p class="gamewinner">🏁 Spiel beendet – alle Fragen durch.</p>';
    var ranking = safeRanking98(room, st);
    if (ranking.length && finished)
      html += '<ol class="gameranking" aria-label="Rangliste">' + ranking.map(function (r) {
        return '<li' + (r.rank === 1 ? ' class="rank-gold"' : '') + '><span class="person">' +
          avatarHtml(seatPerson(room, r.seat, r), true) +
          '<span>' + esc(r.rank) + '. ' + esc(seatLabel(room, r.seat)) +
          ' – ' + esc(r.score) + ' Punkte' + (r.seat === room.mySeat ? ' (du)' : '') +
          '</span></span></li>';
      }).join('') + '</ol>';
    if (room.status === 'finished') // 75: auch Host-Ende, wie oberer Knopf
      html += '<div class="roombtns"><button type="button" class="playbtn" ' +
        'data-quiz-rematch="1" data-focus-key="quiz-rematch"' + (roomBusy ? ' disabled' : '') + '>🔁 Revanche: neuen Raum, gleiches Spiel</button></div>';
    var otherActions = actions.map(function (a, i) { return { a: a, i: i }; })
      .filter(function (x) { return x.a && x.a.id && !quizIsOwnAction(x.a); });
    if (room.status === 'playing' && otherActions.length)
      html += '<div class="roombtns">' + otherActions.map(function (x) {
        return '<button type="button" class="detailbtn" data-quiz-action="' + x.i +
          '" data-focus-key="quiz-action-' + esc(x.a.id) + '-' + x.i + '"' +
          (roomBusy ? ' disabled' : '') + '>' + esc(x.a.label || x.a.id) + '</button>';
      }).join('') + '</div>';
    html += '</div>';
    setHtml(box, html);
    wireTableView(box, 'quiz', 'Frage-Karte geneigt wie echt auf dem Tisch');
    box.querySelectorAll('[data-quiz-answer]').forEach(function (b) {
      b.onclick = function () {
        var idx = Number(b.dataset.quizAnswer);
        if (!canAnswer || roomBusy || !quiz.answers[idx]) return;
        quizLocal.selected = idx; // eigene Wahl leuchtet sofort
        sendGameAction(quizActionFor(actions, quiz.answers[idx]))
          .then(function () {
            // Snapshot 70: Wahl nur behalten, wenn der Server sie
            // bestaetigt (your_answer/eigener answered-Eintrag).
            // Vorher blieb sie nach Sendefehler gesperrt, sobald
            // sich der Stand durch andere geaendert hatte - man
            // konnte die Frage nie mehr beantworten.
            if (!currentRoom || String(currentRoom.id) !== String(room.id) ||
                quizLocal.qKey !== qKey) return;
            var st70 = currentRoom.state || {};
            var pl70 = Array.isArray(st70.players) && st70.players.length
              ? st70.players.slice(0, 4) : players;
            var q70 = normalizeQuiz(st70, pl70);
            var mine70 = room.mySeat != null
              ? q70.answered[room.mySeat] : null;
            var confirmed70 = q70.yourAnswer != null ||
              !!(mine70 && (mine70.answered || mine70.choice != null));
            if (!confirmed70 && !q70.revealed) {
              quizLocal.selected = null;
              renderRoom();
            }
          });
        renderRoom();
      };
    });
    box.querySelectorAll('[data-quiz-action]').forEach(function (b) {
      b.onclick = function () { return sendGameAction(actions[Number(b.dataset.quizAction)]); };
    });
    var rematch = box.querySelector('[data-quiz-rematch]');
    if (rematch) rematch.onclick = function () {
      var target = $('roomRematch');
      if (target && !target.hidden) target.click();
    };
    if (winner && room.status === 'finished' && !reducedMotion()) {
      var ckey = 'quiz:' + room.id + ':' + winner.seat;
      if (confettiKey !== ckey) {
        confettiKey = ckey;
        var conf = document.createElement('div');
        conf.className = 'confetti'; conf.setAttribute('aria-hidden', 'true');
        for (var ci = 0; ci < 44; ci++) {
          var piece = document.createElement('span');
          piece.style.left = Math.random() * 100 + '%';
          piece.style.background = QUIZ_COLORS[ci % 4];
          piece.style.animationDelay = (Math.random() * 0.25) + 's';
          conf.appendChild(piece);
        }
        document.body.appendChild(conf);
        setTimeout(function () { conf.remove(); }, 3600);
      }
    }
  }

  function renderGameState(room, me) {
    // Snapshot 100: Stand/Huelle zentral saeubern (s.
    // cleanState100), Original-Objekt bleibt unangetastet.
    room = Object.assign({}, room, { state: cleanState100(room.state),
      players: cleanPeople100(room.players),
      members: cleanPeople100(room.members),
      // 123: Huellen-Skalare (id/mySeat/winner Junk-Objekt
      // warf in String()/Konkatenation aller Render).
      id: seatText123(room.id), mySeat: seatKey124(room.mySeat), // 124
      hostId: seatText123(room.hostId),
      winner: room.winner && typeof room.winner === 'object' &&
          !Array.isArray(room.winner)
        ? Object.assign({}, room.winner,
            { seat: seatKey124(room.winner.seat) }) // 124
        : seatKey124(room.winner) });
    var box = $('gameActions'), st = room.state;
    if (room.gameType === 'vier-gewinnt') { renderConnect4State(room, me); return; }
    if (room.gameType === 'tic-tac-toe') { renderTicTacToeState(room, me); return; }
    if (room.gameType === 'kniffel') { renderKniffelState(room, me); return; }
    if (room.gameType === 'mau-mau') { renderMauState(room, me); return; }
    if (room.gameType === 'domino') { renderDominoState(room, me); return; }
    if (room.gameType === 'memory') { renderMemoryState(room, me); return; }
    if (room.gameType === 'quiz') { renderQuizState(room, me); return; }
    if (room.gameType !== 'ludo') {
      setHtml(box, '<p class="roomhint">⚠️ Dieses Spiel ist im Spiele-Raum entfernt. ' +
        'Aktuell gibt es hier nur <strong>Mensch ärgere dich nicht</strong>, ' +
        '<strong>Vier gewinnt</strong>, <strong>Tic-Tac-Toe</strong>, <strong>Kniffel</strong>, <strong>Mau-Mau</strong>, <strong>Domino</strong>, <strong>Memory</strong> und <strong>Quiz</strong> – bitte Raum verlassen ' +
        'und oben einen neuen Raum erstellen. Andere Spiele kommen erst wieder rein, ' +
        'wenn sie einzeln fertig neu gebaut sind.</p>');
      return;
    }
    if (room.status === 'waiting') {
      setHtml(box, '<p class="roomhint">Nach dem Start steht hier das echte ' +
        'Mensch-ärgere-dich-nicht-Kreuzbrett in 3D von oben oder 2D von oben: ' +
        'in der Mitte leuchtet der Würfel in der Farbe des Spielers am Zug, Figuren, Punkte und ' +
        'Gewinner kommen vom Server, Bot Tim/Bot Lisa würfelt und zieht selbst mit.</p>');
      return;
    }
    if (!st) {
      setHtml(box, '<p class="roomhint">Spielstand wird vom Server geladen …</p>');
      return;
    }
    // 114 Auto-Refresh ohne Animations-Stoerung: Laeuft die
    // Queue (Wuerfel/Hopfen/Arschtritt/Flug/Scherben/Jubel/
    // Spruch bzw. Blitz/Flug), darf ein frischer Poll-Stand
    // das Brett-DOM nicht umbauen (Figur wuerde ans Ziel
    // teleportieren / Preplace-Versatz verlieren). Stand ist
    // in currentRoom schon gespeichert; erst nach Queue-Ende
    // rendern, dann reiht sich seine Animation strikt hinten
    // ein und der 10s-Countdown startet erst danach. Poll
    // laeuft weiter quasi live (1,0s), nur das Rendern wartet.
    if (room.status === 'playing' && st.tokens &&
        prevTokenRoom === String(room.id) &&
        box.querySelector && box.querySelector('.ludo-board') &&
        typeof queueBusy111 === 'function' && queueBusy111()) {
      if (ludoRollLockTimer) clearTimeout(ludoRollLockTimer);
      var deferRoom114 = String(room.id);
      ludoRollLockTimer = setTimeout(function () {
        ludoRollLockTimer = null;
        if (currentRoom && String(currentRoom.id) === deferRoom114)
          renderRoom();
      }, Math.max(30, queueRemaining107() + 30));
      return;
    }
    var actions = Array.isArray(st.actions) ? st.actions : [];
    var isPlayer = !!(me && !me.spectator);
    var stateKey = room.id + ':' +
      (st.turn_seat == null ? '' : st.turn_seat) + ':' + // 121
      (st.phase || '') + ':' + (st.dice == null ? '' : st.dice);
    if (selectedKey !== stateKey) { selectedLudoToken = null; selectedKey = stateKey; }
    if (prevTokenRoom !== String(room.id)) {
      prevTokens = {}; prevTokenRoom = String(room.id);
      ludoAnimOnce113.reset(); // 113 neuer Raum
      prevDiceKey = ''; prevDiceSeen = false; selectedLudoToken = null;
    }
    var diceHist = ludoDiceObserve(room, st);
    // Snapshot 69: Zug-Animation laeuft noch = Wuerfel gesperrt,
    // danach automatisch neu rendern und freigeben.
    var animMs69 = ludoTurnAnimMs(st, diceHist);
    if (animMs69 > 0)
      ludoRollLockUntil = Math.max(ludoRollLockUntil, Date.now() + animMs69);
    var rollLocked69 = Date.now() < ludoRollLockUntil ||
      queueBusy111();
    if (rollLocked69 && room.status === 'playing') {
      if (ludoRollLockTimer) clearTimeout(ludoRollLockTimer);
      var lockRoom69 = String(room.id);
      ludoRollLockTimer = setTimeout(function () {
        ludoRollLockTimer = null;
        if (currentRoom && String(currentRoom.id) === lockRoom69) renderRoom();
      }, Math.max(30, ludoRollLockUntil - Date.now() + 30,
          queueRemaining107() + 30));
    }
    // ---- Snapshot 106: 10-s-Countdown, Werfen-Pflicht, Auto ----
    var myTurn106 = !!(isPlayer && room.status === 'playing' &&
      (st.your_turn || (st.turn_seat != null && room.mySeat != null &&
        String(st.turn_seat) === String(room.mySeat))));
    var allMoves106 = myTurn106 && st.phase === 'move'
      ? ludoMoveList106(room, st, actions, room.mySeat) : [];
    var captureMoves106 = allMoves106.filter(function (m) {
      return m.captures.length > 0; });
    var mustCapture106 = captureMoves106.length > 0;
    var captureTokens106 = captureMoves106.map(function (m) {
      return m.token; });
    // Auto-Systemzug vom Server anzeigen (einmal je Zug) +
    // Blitz des Servers sichtbar machen.
    var autoInfo106 = ludoAutoInfo106(st);
    var pendingBlitz106 = null;
    if (autoInfo106 && autoInfo106.sig !== ludoClock106.autoSig) {
      ludoClock106.autoSig = autoInfo106.sig;
      var autoWho106 = autoInfo106.seat != null
        ? seatLabel(room, autoInfo106.seat) : 'System';
      ludoClock106.autoText = autoInfo106.kind === 'blitz'
        ? '⚡ Blitz! ' + autoWho106 + ' konnte werfen, Zeit um – ' +
          'die eigene Figur' + (autoInfo106.token != null
            ? ' ' + (autoInfo106.token + 1) : '') +
          ' fliegt nach Hause.'
        : '🤖 Auto-Systemzug: ' + autoWho106 +
          (autoInfo106.dice != null && autoInfo106.token == null
            ? ' würfelt ' + autoInfo106.dice + ' (Zeit um).'
            : autoInfo106.token != null
              ? ' zieht Figur ' + (autoInfo106.token + 1) +
                ' (Zeit um).'
              : ' – Zug vom System (Zeit um).');
      if (autoInfo106.kind === 'blitz' && autoInfo106.token != null &&
          autoInfo106.seat != null) {
        var blitzPi106 = (st.players || []).findIndex(function (pl) {
          return String(pl.seat) === String(autoInfo106.seat); });
        // 120: echtes from aus dem vorigen Stand (prevTokens);
        // aktueller Stand ist schon Haus (-1) und der alte
        // 0-Fallback liess die Figur vom Startfeld fliegen.
        var blitzFrom106 = autoInfo106.from != null &&
            autoInfo106.from >= 0
          ? autoInfo106.from
          : prevTokens[autoInfo106.seat + ':' +
              autoInfo106.token];
        // 118: Blitz-Sitz ohne Brett-Spieler (pi=-1) flog
        // sonst vom falschen Haus (pi modulo 4).
        if (blitzPi106 >= 0 && Number.isInteger(blitzFrom106) &&
            blitzFrom106 >= 0 && blitzFrom106 <= 43)
        pendingBlitz106 = { seat: autoInfo106.seat,
          token: autoInfo106.token, pi: blitzPi106 >= 0 ? blitzPi106 : 0,
          from: blitzFrom106 }; // 120 kein Geister-Blitz
        // 155/KI17: derselbe Blitz lief lokal (2D) schon -
        // nur noch Diff-Opfer ausschliessen, nicht erneut
        // Blitz/Flug/Spruch einreihen (s. Plan/DOM unten).
        if (ludoLocalBlitz155 &&
            ludoLocalBlitz155.roomId === String(room.id) &&
            ludoLocalBlitz155.sig === String(autoInfo106.seat) +
              ':' + autoInfo106.token + ':' + blitzFrom106 &&
            Date.now() - ludoLocalBlitz155.at < 30000) {
          pendingBlitz106._played155 = true;
          ludoLocalBlitz155 = null;
        } else if (ludoLocalBlitz155 &&
            Date.now() - ludoLocalBlitz155.at >= 30000)
          ludoLocalBlitz155 = null;
      }
    }
    // Snapshot 107: Animations-Queue-Plan (strikt
    // nacheinander). Sperre reicht bis zum Queue-Ende:
    // anderer wuerfelt/zieht erst danach, lokaler 10-s-
    // Countdown startet erst ab dann (endsAt unten nutzt
    // ludoRollLockUntil). Laeuft die Queue schon (Bot-Zug
    // kam per Poll dazu), haengt sich der neue Plan hinten
    // an statt parallel zu starten.
    var plan107 = ludoPlan107(room, st, diceHist, pendingBlitz106);
    // 113 Kein Doppel-Animation: Auto-Poll, Aktions-Antwort
    // und Re-Render koennen denselben Stand liefern. Die
    // erste Ausspielung zaehlt, jede identische Signatur
    // danach reiht weder Wuerfel/Hopfen/Arschtritt/Flug/
    // Scherben/Jubel/Spruch noch Blitz ein zweites Mal ein
    // (WebGL-Modul dedupt zusaetzlich selbst). Signatur =
    // Zug-Identitaet ohne volatile Deadline/Zeitfelder.
    var animSig113 = [room.id,
      st.move_count != null ? st.move_count : '',
      st.turn_seat == null ? '' : st.turn_seat, // 121 Sitz 0
      st.phase || '',
      st.dice == null ? '' : st.dice,
      JSON.stringify(st.tokens || {}),
      diceHist.justRolledSeat == null
        ? '' : diceHist.justRolledSeat,
      pendingBlitz106 ? [pendingBlitz106.seat,
        pendingBlitz106.token, pendingBlitz106.from].join(':') : '',
      // 118: Meldung nur ohne move_count (sonst Doppel-
      // Animation bei reinem Textwechsel, s. Wurf-Sig).
      st.move_count != null ? '' : (st.message || '')].join('|');
    if ((plan107.ms > 0 || pendingBlitz106 ||
        diceHist.justRolledSeat != null) && // 126 Sitz 0
        !ludoAnimOnce113(animSig113)) {
      plan107 = { steps: [], ms: 0,
        changes107: { changes: [], moves: [], victims: [] },
        newWinner107: false, cheer107: false, fun109: null };
      pendingBlitz106 = null;
      diceHist = Object.assign({}, diceHist,
        { justRolledSeat: null });
    }
    if (plan107.ms > 0 || queueRemaining107() > 0) {
      ludoRollLockUntil = Math.max(ludoRollLockUntil,
        Date.now() + queueRemaining107() + plan107.ms);
      rollLocked69 = Date.now() < ludoRollLockUntil ||
        queueBusy111() || plan107.ms > 0;
      if (rollLocked69 && room.status === 'playing') {
        if (ludoRollLockTimer) clearTimeout(ludoRollLockTimer);
        var lockRoom107 = String(room.id);
        ludoRollLockTimer = setTimeout(function () {
          ludoRollLockTimer = null;
          if (currentRoom && String(currentRoom.id) === lockRoom107)
            renderRoom();
        }, Math.max(30, ludoRollLockUntil - Date.now() + 30,
          queueRemaining107() + 30));
      }
    }
    // Countdown schaerfen: Server-Deadline zuerst, sonst lokal
    // 10 s ab Animations-Ende (niemand verliert Zeit, waehrend
    // der vorige Zug noch fliegt). Poll setzt ihn nie zurueck.
    var clockLeft106 = null, clockLimit106 = LUDO_TURN_SECONDS106;
    var turnPhase106 = st.phase === 'move' ? 'move' : 'roll';
    if (room.status === 'playing' && st.turn_seat != null && st.tokens) { // 119 Sitz 0
      var tokensSig106 = (st.players || []).map(function (pl) {
        return ((st.tokens || {})[pl.seat] || []).join(',');
      }).join('|');
      var clockKey106 = [room.id, st.turn_seat, turnPhase106,
        st.dice == null ? '' : st.dice,
        st.move_count != null ? st.move_count : '', tokensSig106
      ].join(':');
      var deadline106 = ludoDeadline106(st, Date.now());
      clockLimit106 = deadline106.limit;
      var endsAt106;
      if (deadline106.server) {
        endsAt106 = ludoClock106.key === clockKey106 &&
          ludoClock106.endsAt &&
          Math.abs(ludoClock106.endsAt - deadline106.endsAt) <= 2500
          ? ludoClock106.endsAt : deadline106.endsAt;
      } else if (ludoClock106.key === clockKey106 &&
          ludoClock106.endsAt) {
        endsAt106 = ludoClock106.endsAt;
        // 109 (6325): Kam der Bot-/Gegnerzug erst nach dem
        // Countdown-Start an, laeuft die Queue noch - der
        // lokale 10s-Countdown darf erst NACH Queue-Ende
        // ticken, also ans Queue-Ende schieben (Server-
        // Deadline oben gewinnt immer, hier nur lokal).
        if (rollLocked69)
          endsAt106 = Math.max(endsAt106,
            ludoRollLockUntil + LUDO_TURN_SECONDS106 * 1000);
      } else {
        endsAt106 = Math.max(Date.now(), ludoRollLockUntil) +
          LUDO_TURN_SECONDS106 * 1000;
      }
      var ctx106 = { roomId: String(room.id), myTurn: myTurn106,
        phase: turnPhase106, serverTimer: deadline106.server,
        turnSeat: st.turn_seat, actions: actions,
        allMoves: allMoves106, captureMoves: captureMoves106 };
      clockLeft106 = ludoClockArm106(clockKey106, endsAt106,
        clockLimit106, function () {
          // Zeit um: genau einmal je Zug (Tick ruft erneut,
          // solange ein Zug noch sendet = roomBusy).
          if (!currentRoom ||
              String(currentRoom.id) !== ctx106.roomId) return true;
          if (roomBusy) return false;
          var who106 = seatLabel(room, ctx106.turnSeat);
          if (ctx106.serverTimer) {
            // Server ist Herr der Deadline: Systemzug kommt
            // von dort, hier nur anzeigen + frisch laden.
            ludoClock106.autoText = '⏰ Zeit um bei ' + who106 +
              ' – 🤖 Systemzug läuft …';
            renderRoom(); pollRoom();
            return true;
          }
          if (!ctx106.myTurn) {
            ludoClock106.autoText = '⏰ Zeit um bei ' + who106 +
              ' – 🤖 Systemzug läuft …';
            renderRoom(); pollRoom();
            return true;
          }
          var timeoutAction106 = ctx106.actions.find(function (a) {
            return a && ['timeout', 'turn_timeout', 'auto_move',
              'system_move', 'blitz', 'penalty'].indexOf(a.id) >= 0;
          });
          if (timeoutAction106) {
            ludoClock106.autoText = '⏰ Zeit um! 🤖 Systemzug ' +
              'für dich läuft …';
            renderRoom();
            sendGameAction(timeoutAction106);
            return true;
          }
          if (ctx106.phase === 'roll') {
            var rollAct106 = ctx106.actions.find(function (a) {
              return a && a.id === 'roll'; });
            if (!rollAct106) { pollRoom(); return true; }
            ludoClock106.autoText = '⏰ Zeit um! 🤖 System ' +
              'würfelt für dich …';
            roomMsg('⏰ Zeit um – System würfelt für dich …');
            renderRoom();
            sendGameAction(rollAct106);
            return true;
          }
          if (ctx106.captureMoves.length) {
            // Werfen war Pflicht + Zeit um = Blitz auf die
            // eigene Wurf-Figur, sie fliegt nach Hause.
            var cap106 = ctx106.captureMoves[0];
            var pick106 = ludoAutoPick106(ctx106.allMoves);
            ludoClock106.autoText = '⚡ Zeit um – Werfen war ' +
              'Pflicht! Blitz trifft deine Figur ' +
              (cap106.token + 1) + ', sie fliegt nach Hause.' +
              (pick106 ? ' 🤖 System zieht Figur ' +
                (pick106.token + 1) + '.'
                : ' Wirf jetzt selbst – nur der Pflicht-Wurf geht.');
            roomMsg(ludoClock106.autoText);
            renderRoom();
            var myPi106 = (st.players || []).findIndex(function (pl) {
              return String(pl.seat) === String(room.mySeat); });
            // Snapshot 107: Blitz, dann Flug, dann erst der
            // Auto-Zug - strikt nacheinander in der Queue
            // (WebGL oder 2D-Fallback, nie zeitgleich).
            var blitzWait107;
            var blitzFun109 = { event: 'blitz', seat: room.mySeat,
              token: cap106.token, pi: myPi106 >= 0 ? myPi106 : 0,
              seed: 'local:' + cap106.token + ':' + cap106.from };
            if (mensch3d120 && mensch3d120.active()) {
              blitzWait107 = mensch3d120.blitzLocal({
                seat: room.mySeat, token: cap106.token,
                pi: myPi106 >= 0 ? myPi106 : 0, from: cap106.from },
                blitzFun109);
            } else {
              // 155/KI17: Server-Meldung desselben Blitzes
              // spaeter nicht doppelt spielen (s. oben).
              ludoLocalBlitz155 = { roomId: ctx106.roomId,
                sig: String(room.mySeat) + ':' + cap106.token +
                  ':' + cap106.from, at: Date.now() };
              var localBlitzRan155 = false;
              enqueueDom107('blitz', DUR107.blitz, function () {
                ludoBuzz153('blitz'); // 155 wie Server-Blitz
                blitzStrike106($('gameActions'), room.mySeat,
                  cap106.token, myPi106 >= 0 ? myPi106 : 0,
                  cap106.from, 'bolt');
              });
              enqueueDom107('blitz-fly', DUR107.fly,
                function () {
                  localBlitzRan155 = true;
                  blitzStrike106($('gameActions'), room.mySeat,
                    cap106.token, myPi106 >= 0 ? myPi106 : 0,
                    cap106.from, 'fly');
                }, function () {
                  // Endpose im Haus halten (kein clearPreplace,
                  // Server-Stand loest sie), nur Landungs-Buzz.
                  if (localBlitzRan155) ludoBuzz153('land');
                });
              blitzWait107 = enqueueDom107('spruch', DUR107.spruch,
                function () {
                  showFunBubble109($('gameActions'), blitzFun109);
                });
            }
            ludoRollLockUntil = Math.max(ludoRollLockUntil,
              Date.now() + blitzWait107);
            if (pick106) {
              var pickAction106 = pick106.action;
              var pickRoom106 = ctx106.roomId;
              // 119: bei roomBusy nicht ersatzlos fallen
              // lassen (Zug hing bis Server-Deadline).
              var pickTries119 = 0;
              var sendPick119 = function () {
                if (!currentRoom ||
                    String(currentRoom.id) !== pickRoom106) return;
                if (roomBusy && ++pickTries119 <= 20) {
                  ludoAnimTimers85.push(
                    setTimeout(sendPick119, 500));
                  return;
                }
                if (!roomBusy) sendGameAction(pickAction106);
              };
              ludoAnimTimers85.push(setTimeout(sendPick119,
                blitzWait107 + 40)); // 118 nie im Spruch-Schritt
            }
            return true;
          }
          var autoPick106 = ludoAutoPick106(ctx106.allMoves);
          if (autoPick106) {
            ludoClock106.autoText = '⏰ Zeit um! 🤖 Auto-' +
              'Systemzug: Figur ' + (autoPick106.token + 1) +
              ' zieht für dich.';
            roomMsg(ludoClock106.autoText);
            renderRoom();
            sendGameAction(autoPick106.action);
            return true;
          }
          ludoClock106.autoText = '⏰ Zeit um bei ' + who106 +
            ' – 🤖 Systemzug läuft …';
          renderRoom(); pollRoom();
          return true;
        }, deadline106.server,
        rollLocked69 ? Math.max(ludoRollLockUntil,
          Date.now() + queueRemaining107() + plan107.ms) : 0);
    } else {
      ludoClockStop106();
    }
    var html = '<div class="gamestate" aria-live="polite">';
    html += '<p class="gamemsg">' + esc(st.message || 'Spiel läuft.') + '</p>';
    if (room.status === 'playing' && st.turn_seat != null) { // 119 Sitz 0
      var turnPerson = seatPerson(room, st.turn_seat);
      var turnBot = !!(turnPerson && (turnPerson.kind === 'ai' || turnPerson.is_ai));
      html += '<p class="turnbanner' + (st.your_turn ? ' mine' : '') + '">' +
        avatarHtml(turnPerson, true) + '<span>' + (st.your_turn
          ? '<strong>👉 Du bist dran</strong>' +
            (st.phase === 'move' ? ' – Figur antippen und ziehen!'
              : rollLocked69 ? ' – Zug läuft noch, gleich würfelst du!'
              : ' – du würfelst selbst!')
          : esc(seatLabel(room, st.turn_seat)) + (turnBot
            ? (st.phase === 'move' ? ' zieht selbst' : ' würfelt selbst') +
              '<span class="thinkdots" aria-hidden="true"><i>.</i><i>.</i><i>.</i></span>'
            : ' ist dran …')) + '</span></p>';
    }
    if (clockLeft106 != null && room.status === 'playing') {
      var countLabel106 = rollLocked69
        ? 'Zug läuft noch – Countdown startet danach'
        : myTurn106
          ? (turnPhase106 === 'move'
              ? (mustCapture106
                  ? 'Werfen ist Pflicht – sonst Blitz!'
                  : 'Figur ziehen – sonst Systemzug')
              : 'Würfeln – sonst Systemzug')
          : esc(seatLabel(room, st.turn_seat)) +
            ' – Systemzug bei Zeit um';
      html += '<div class="ludo-count106' +
        (clockLeft106 <= 3 && clockLeft106 > 0 ? ' urgent106' : '') +
        '" data-ludo-countwrap106="1" role="timer" aria-label="' +
        'Countdown: noch ' + Math.ceil(clockLeft106) + ' von ' +
        clockLimit106 + ' Sekunden für diesen Zug">' +
        '<span class="ludo-countnum106">⏱️ <strong ' +
        'data-ludo-countdown106="1">' + Math.ceil(clockLeft106) +
        '</strong> s</span>' +
        '<span class="ludo-countbar106"><i data-ludo-countbar106="1" ' +
        'style="transform:scaleX(' + Math.max(0, Math.min(1,
          clockLeft106 / clockLimit106)) + ')"></i></span>' +
        '<span class="ludo-countlabel106">' + countLabel106 +
        '</span></div>';
    }
    if (mustCapture106 && myTurn106 && !rollLocked69)
      html += '<p class="ludo-must106">⚔️ <strong>Werfen ist ' +
        'Pflicht</strong> – sonst ⚡ Blitz!</p>';
    if (ludoClock106.autoText && room.status === 'playing')
      html += '<p class="ludo-auto106" role="status">' +
        esc(ludoClock106.autoText) + '</p>';
    html += stateLines(room, st);
    var rollAction = actions.find(function (a) { return a.id === 'roll'; });
    // Snapshot 69: Wuerfeln erst, wenn der vorherige Zug sichtbar
    // beendet ist (Animation fertig) und nichts mehr sendet.
    var canRoll = !!(rollAction && isPlayer && room.status === 'playing' &&
      !rollLocked69 && !roomBusy);
    var diceVal = Array.isArray(st.dice) ? st.dice[0] : st.dice;
    if (st.tokens) {
      // Snapshot 81: waehrend Busy (Zug sendet) keine Figur
      // ziehbar - sonst Ziehen ohne Wirkung wie bei den anderen.
      // Snapshot 106: Ziehen erst, wenn Wuerfel/Zug-Animation
      // fertig ist; Werfen Pflicht, andere Figur = Blitz (110).
      var canMove = isPlayer && room.status === 'playing' && !roomBusy &&
          !rollLocked69
        ? actions.filter(function (a) { return a.id === 'move' && a.body; })
            .map(function (a) { return a.body.token; })
            // 117: nur echte Figuren 0-3, keine Doppel
            // (Figur 99 baute Geister-Zielfeld/NaN-Weg).
            .filter(function (ti117, idx117, arr117) {
              return Number.isInteger(ti117) && ti117 >= 0 &&
                ti117 <= 3 && arr117.indexOf(ti117) === idx117;
            }) : [];
      // Snapshot 110 (KI4): Andere Figuren bleiben ziehbar wie
      // in der Engine/Live - sie loesen die Blitz-Strafe aus,
      // statt in der UI blockiert zu sein (Server-Aktion war
      // angeboten, aber deaktiviert = Vertragsbruch).
      if (selectedLudoToken != null && canMove.indexOf(selectedLudoToken) < 0)
        selectedLudoToken = null;
      var turnSeat = st.turn_seat;
      var turnIsBot = false;
      if (turnSeat != null) { // 121 Sitz 0
        var tp = seatPerson(room, turnSeat);
        turnIsBot = !!(tp && (tp.kind === 'ai' || tp.is_ai));
      }
      var players = (st.players || []).slice(0, 4); // 111 max 4 Haeuser/Wuerfel
      var myIdx = players.findIndex(function (pl) {
        return room.mySeat != null &&
          String(pl.seat) === String(room.mySeat); }); // 118
      // 6323: Jeder Spieler genau EIN eigener Wuerfel direkt
      // an seinem Haus (Brettecke pi: 0 oben links, 1 oben
      // rechts, 2 unten rechts, 3 unten links = Hauslage).
      // Nur der aktive Wuerfel (Spieler am Zug, ich, darf
      // wuerfeln) ist tippbar; alle anderen sind sichtbar,
      // aber inaktiv (kein data-dice-roll, pointer-events aus).
      // 129 (Hats 23:10): EIN passender Wuerfel in der
      // Brettmitte (ersetzt Hausecken-Wuerfel), Farbe =
      // Spieler am Zug, leuchtet/glueht in seiner Farbe.
      // Nur aktiver Spieler kann antippen (canRoll+mine+
      // isTurn, your_turn-Fallback), Tap wuerfelt (s. u.).
      // 40px sichtbar, Logo/Figuren nicht dauerhaft
      // verdeckt (Mitte, Zielreihen enden davor).
      var turnPi129 = players.findIndex(function (pl) {
        return turnSeat != null &&
          String(pl.seat) === String(turnSeat); });
      // 130 Nachpruefung: darf ich wuerfeln, ist der Mitte-
      // Wuerfel meiner (Farbe + antippbar), auch wenn
      // turn_seat kurz veraltet ist - kein Zweit-Knopf noetig.
      var centerPi129 = canRoll && myIdx >= 0 ? myIdx
        : turnPi129 >= 0 ? turnPi129
        : (myIdx >= 0 ? myIdx : 0);
      var centerPl129 = players[centerPi129] || null;
      var centerMine129 = !!(centerPl129 && room.mySeat != null &&
        String(centerPl129.seat) === String(room.mySeat));
      var centerActive129 = !!(canRoll && centerMine129);
      // 137: aktive Farbe NUR wenn wirklich jemand dran ist
      // (ich darf wuerfeln oder turn_seat ist ein Spieler
      // dieses Raums). Veralteter/weggefallener turn_seat:
      // der EINE Mitte-Wuerfel bleibt sichtbar, aber neutral
      // (kein Glow in fremder Farbe, kein "ist dran"-Label).
      // 138: aktive Farbe nur playing + wirklich dran.
      // Vorher faerbte ein alter turn_seat den Wuerfel
      // auch in waiting/finished in Spielerfarbe.
      var centerTurnKnown138 = room.status === 'playing' &&
        !!(centerActive129 || turnPi129 >= 0);
      var centerTurnKnown137 = centerTurnKnown138;
      var centerGlow137 = centerTurnKnown138;
      var centerShown129 = centerPl129
        ? (st.phase === 'move' && diceVal ? diceVal
          : diceHist.bySeat[centerPl129.seat] != null
            ? diceHist.bySeat[centerPl129.seat] : null)
        : null;
      // 138: EIN Mitte-Wuerfel immer, auch wenn players
      // (noch) leer/kaputt ist - dann neutral ohne Farbe.
      // Vorher fehlte der Wuerfel dann ganz auf dem Brett.
      var diceLayer109 = '<div class="ludo-dice-layer109" ' +
        'aria-label="Ein Würfel in der Brettmitte in der Farbe des Spielers, der dran ist">' +
        ('<div class="ludo-house-die109 ludo-center-die149 ludo-center-die148 ludo-center-die147 ludo-center-die146 ludo-center-die145 ludo-center-die144 ludo-center-die143 ludo-center-die142 ludo-center-die141 ludo-center-die140 ludo-center-die139 ludo-center-die138 ludo-center-die137 ludo-center-die135 ludo-center-die134 ludo-center-die130 ludo-center-die129' +
            (centerGlow137 ? ' active' : ' inactive') +
            (centerMine129 ? ' mine' : '') +
            '" data-center-die149="1"' +
            ' data-center-die148="1"' +
            ' data-center-die147="1"' +
            ' data-center-die146="1"' +
            ' data-center-die145="1"' +
            ' data-center-die144="1"' +
            ' data-center-die143="1"' +
            ' data-center-die142="1"' +
            ' data-center-die141="1"' +
            ' data-center-die140="1"' +
            ' data-center-die139="1"' +
            ' style="--pc:' + (centerTurnKnown137
              ? playerColor100(centerPi129) : '#8b85b8') + '">' +
            dice3d(centerShown129, false, centerActive129,
              centerTurnKnown137 ? centerPi129 : null,
              { seat: centerPl129 ? centerPl129.seat : null,
                focusKey: 'dice-center',
                label: (centerActive129
                  ? 'Dein ' + colorName100(centerPi129) +
                    'er Würfel in der Brettmitte leuchtet – antippen zum Würfeln'
                  : centerTurnKnown137
                    ? colorName100(centerPi129) + 'er Würfel von ' +
                      seatLabel(room, centerPl129.seat) +
                      ' in der Brettmitte' +
                      (centerShown129 != null
                        ? ' zeigt ' + centerShown129
                        : ': noch kein Wurf') +
                      (room.status === 'playing' ? ', ist dran' : '')
                    : 'Würfel in der Brettmitte' +
                      (centerShown129 != null
                        ? ' zeigt ' + centerShown129
                        : ': noch kein Wurf')) }) +
            '</div>') + '</div>';
      html += boardWrap(ludoBoard(room, st, canMove),
        'Mensch-ärgere-dich-nicht-Brett', 'ludo', diceLayer109);
      // Status-Chips unter dem Brett OHNE zweiten Wuerfel:
      // nur Name + Wurf-Status, Wuerfel nur in der Mitte.
      html += '<div class="player-status109" aria-label="Spieler-Status">' +
        players.map(function (pl, pi) {
          var isTurn = turnSeat != null &&
            String(pl.seat) === String(turnSeat) &&
            room.status === 'playing'; // 118
          var shown = isTurn && st.phase === 'move' && diceVal ? diceVal
            : diceHist.bySeat[pl.seat] != null ? diceHist.bySeat[pl.seat] : null;
          var mine = room.mySeat != null &&
            String(pl.seat) === String(room.mySeat); // 118
          var status = isTurn
            ? (st.phase === 'move' && diceVal
              ? 'hat <strong>' + esc(diceVal) + '</strong> gewürfelt, zieht jetzt'
              : mine ? 'du bist dran – leuchtenden Würfel in der Mitte antippen!' : 'ist dran, würfelt …')
            : shown != null ? 'zuletzt: <strong>' + esc(shown) + '</strong>'
            : 'noch kein Wurf';
          return '<div class="player-status-chip109' + (isTurn ? ' active' : '') +
            (mine ? ' mine' : '') + '" style="--pc:' + playerColor100(pi) + '">' +
            '<span class="person">' + avatarHtml(seatPerson(room, pl.seat), true) +
            '<span><span class="dot" style="background:' + playerColor100(pi) + '"></span>' +
            esc(colorName100(pi) + ' · ' + seatLabel(room, pl.seat)) +
            (mine ? ' (du)' : '') + '</span></span>' +
            '<span class="player-die-status">' + status + '</span></div>';
        }).join('') + '</div>';
      html += '<div class="dice-row"><p class="roomhint">' + (rollLocked69 && rollAction && isPlayer
          ? '<strong>⏳ Zug läuft noch …</strong>'
          : canRoll
          ? '<strong>Du bist dran – Würfel Mitte antippen!</strong>'
          : diceVal && st.phase === 'move'
            ? esc(turnSeat != null ? seatLabel(room, turnSeat) : '') + // 119
              ' hat <strong>' + esc(diceVal) + '</strong> gewürfelt, zieht jetzt.'
            : turnPi129 >= 0 ? esc(seatLabel(room, turnSeat)) + ' würfelt …'
              : 'Warten aufs Würfeln …') + '</p>' +
        // 130 Nachpruefung 23:24 (Hats): KEIN zweiter
        // Wuerfel/Knopf - gewuerfelt wird nur mit dem
        // einen Zauber-Wuerfel in der Brettmitte.
        '</div>';
    }
    var winner = safeWinner98(room, st);
    if (winner)
      html += '<p class="gamewinner person winner-pop">' +
        '<span class="trophy" aria-hidden="true">✨</span>' +
        avatarHtml(seatPerson(room, winner.seat, winner)) +
        '<span>🏆 Gewinner: ' + esc(seatLabel(room, winner.seat)) +
        ' – Revanche geht unten mit einem Tipp 🔁</span></p>';
    else if (room.status === 'finished')
      html += '<p class="gamewinner">🏁 Spiel beendet.</p>';
    var ranking = safeRanking98(room, st);
    // Snapshot 77: Rangliste erst im Endstand wie die anderen
    // 6 Spiele (Engine liefert sie immer; mitten im Spiel nahm
    // sie dem Feld Hoehe und zeigte Zwischen-Punkte als Rang).
    if (ranking.length && room.status === 'finished')
      html += '<ol class="gameranking" aria-label="Rangliste">' + ranking.map(function (r) {
        return '<li' + (r.rank === 1 ? ' class="rank-gold"' : '') + '><span class="person">' +
          avatarHtml(seatPerson(room, r.seat, r), true) +
          '<span>' + esc(r.rank) + '. ' + esc(seatLabel(room, r.seat)) +
          ' – ' + esc(r.score) + ' Punkte' + (r.seat === room.mySeat ? ' (du)' : '') +
          '</span></span></li>';
      }).join('') + '</ol>';
    if (room.status === 'finished')
      html += '<div class="roombtns"><button type="button" class="playbtn" ' +
        'data-ludo-rematch="1" data-focus-key="ludo-rematch"' + (roomBusy ? ' disabled' : '') + '>🔁 Revanche: neuen Raum, gleiches Spiel</button></div>';
    if (room.status === 'playing' && me && me.spectator)
      html += '<p class="roomhint">👁️ Zuschauer – Mitspielen über „Bot-Platz übernehmen“ oben.</p>';
    else if (room.status === 'playing' && !me)
      html += '<p class="roomhint">Nicht Mitglied – erst als Zuschauer beitreten.</p>';
    else if (room.status === 'playing' && actions.length) {
      // 112: Wuerfeln/Ziehen nur ueber den eigenen Haus-
      // Wuerfel bzw. die Figuren (genau ein Wuerfel, nur
      // aktiver tippbar) - keine doppelten Aktions-Knoepfe.
      var onBoard112 = !!(st.tokens && room.mySeat != null &&
        (st.players || []).slice(0, 4).some(function (pl) {
          return String(pl.seat) === String(room.mySeat);
        })); // 118 kein Doppel-Knopf bei Sitz-Typwechsel
      var shown112 = actions.map(function (a, i) {
        return { a: a, i: i }; }).filter(function (x) {
          // 130: Roll-Knopf nie (nur Mitte-Wuerfel), Move
        // nur ueber Figuren wenn ich auf dem Brett bin.
        return !(x.a.id === 'roll' ||
            (onBoard112 && x.a.id === 'move')); });
      html += shown112.length
        ? '<div class="roombtns">' + shown112.map(function (x) {
            var a = x.a, i = x.i;
            return '<button type="button" class="detailbtn" data-game-action="' + i +
              '" data-focus-key="action-' + esc(a.id) + '-' + i + '"' +
              (roomBusy || rollLocked69 || (a.id === 'roll' && !canRoll)
                ? ' disabled' : '') +
              '>' + esc(a.label || a.id) + '</button>';
          }).join('') + '</div>'
        : ''; // 135: doppelter Hinweis weg (Status oben)
    }
    else if (room.status === 'playing')
      html += '<p class="roomhint">Kein Zug für dich.</p>';
    html += '</div>';
    setHtml(box, html);
    box.querySelectorAll('[data-game-action]').forEach(function (b) {
      b.onclick = function () { return sendGameAction(actions[Number(b.dataset.gameAction)]); };
    });
    var ludoRematch74 = box.querySelector('[data-ludo-rematch]');
    if (ludoRematch74) ludoRematch74.onclick = function () {
      var target = $('roomRematch');
      if (target && !target.hidden) target.click();
    };
    // 111: DOM-Treffer >=56px ueberlappen (Feldabstand ~32px)
    // - naechstes Ziel gewinnt wie im WebGL, nicht der
    // zufaellig oben liegende Button.
    var board111 = box.querySelector('.ludo-board');
    if (board111 && !board111._nearest111) {
      board111._nearest111 = true;
      board111.addEventListener('pointerdown', function (e) {
        if (e._nearest111 || e.isPrimary === false) return;
        var hit = e.target && e.target.closest
          ? e.target.closest('.ludo-token.movable,.ludo-dest')
          : null;
        if (!hit) return;
        var cands = board111.querySelectorAll(
          '.ludo-token.movable,.ludo-dest');
        if (cands.length < 2) return;
        var best = null, bestD = 1e9;
        cands.forEach(function (el) {
          var r = el.getBoundingClientRect();
          var d = Math.hypot(r.left + r.width / 2 - e.clientX,
            r.top + r.height / 2 - e.clientY);
          if (d < bestD) { bestD = d; best = el; }
        });
        if (!best || best === hit || bestD > 34) return;
        e.preventDefault(); e.stopPropagation();
        if (best.classList.contains('ludo-dest')) {
          // Erst beim Loslassen (wie normaler Klick), Wegziehen
          // bricht ab statt sofort zu ziehen.
          var sx111 = e.clientX, sy111 = e.clientY;
          var pid118 = e.pointerId; // 118
          var upTimer119 = null; // 119 Listener nie stehen lassen
          var up111 = function (ev) {
            // 118: zweiter Finger darf den Tipp nicht
            // abbrechen (sein pointerup kam zuerst).
            if (ev.pointerId !== pid118) return;
            if (upTimer119) clearTimeout(upTimer119);
            board111.removeEventListener('pointerup', up111, true);
            board111.removeEventListener('pointercancel',
              up111, true);
            if (ev.type === 'pointerup' &&
                Math.hypot(ev.clientX - sx111,
                  ev.clientY - sy111) <= 14) best.click();
          };
          board111.addEventListener('pointerup', up111, true);
          board111.addEventListener('pointercancel', up111, true);
          // 119: pointerup ausserhalb des Bretts kam nie an,
          // Listener klickte spaeter als Geist-Ziel.
          upTimer119 = setTimeout(function () {
            board111.removeEventListener('pointerup', up111, true);
            board111.removeEventListener('pointercancel',
              up111, true);
          }, 2000);
          return;
        }
        var ev111;
        try {
          ev111 = new PointerEvent('pointerdown', {
            bubbles: true, cancelable: true,
            pointerId: e.pointerId, pointerType: e.pointerType,
            isPrimary: true, clientX: e.clientX,
            clientY: e.clientY, button: 0, buttons: 1 });
        } catch (err111) { best.click(); return; }
        ev111._nearest111 = true;
        best.dispatchEvent(ev111);
      }, true);
    }
    wireBoardView(box, 'input,.ludo-token.movable,.ludo-dest,.viewbtn,.ludo-center-die149,.ludo-center-die148,.ludo-center-die147,.ludo-center-die146,.ludo-center-die145,.ludo-center-die144,.ludo-center-die143,.ludo-center-die141,.ludo-center-die140,.ludo-center-die139,.ludo-center-die138,.ludo-center-die137,.ludo-center-die130');
    // Wuerfeln: nur der Spieler am Zug, eigener farbiger Wuerfel.
    function doRoll() {
      if (!rollAction || !canRoll || roomBusy || queueBusy111() ||
          Date.now() < ludoRollLockUntil) return;
      var rollingDice106 = box.querySelector('.dice3d.rolling');
      if (rollingDice106 && rollingDice106.dataset &&
          Number(rollingDice106.dataset.rollingUntil106) > Date.now())
        return; // Wuerfel rollt noch - erst landen lassen
      // Snapshot 108: kein Vor-Rollen mit falschem Zwischenwert
      // und kein zweiter Wuerfel - der eigene Wuerfel rollt
      // genau einmal, sobald das Server-Ergebnis da ist, als
      // erster Schritt der Animations-Queue (WebGL wie 2D).
      roomMsg('Dein Würfel rollt – Ergebnis kommt vom Server …');
      sendGameAction(rollAction);
    }
    currentLudoRoll = doRoll;
    // 130 Nachpruefung: kein data-roll-btn mehr, nur der
    // Mitte-Wuerfel ([data-dice-roll]) loest den Wurf aus.
    box.querySelectorAll('[data-dice-roll]').forEach(function (d) {
      if (wiredDice && wiredDice.has(d)) return;
      if (wiredDice) wiredDice.add(d);
      d.addEventListener('click', function () {
        if (d._dragRolled66) { d._dragRolled66 = false; return; }
        if (currentLudoRoll) currentLudoRoll();
      });
      d.addEventListener('keydown', function (e) {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault(); if (currentLudoRoll) currentLudoRoll();
        }
      });
      // Snapshot 80: Anker am Knoten statt Closure, damit der
      // Raumwechsel ihn raeumen kann (Geist-Wurf im neuen Raum).
      d.addEventListener('pointerdown', function (e) {
        if (d._diceDrag80) return; // 75: zweiter Finger kein neuer Anker
        e.preventDefault();
        d._diceDrag80 = { sum: e.clientX + e.clientY, id: e.pointerId };
        // Snapshot 66: Capture wie bei Karte/Figur, sonst ging
        // das Ziehen verloren, sobald der Finger den Wuerfel
        // verlaesst (pointerup kam nie am Wuerfel an).
        try { d.setPointerCapture(e.pointerId); } catch (err) {}
      });
      d.addEventListener('pointermove', function (e) {
        if (d._diceDrag80) e.preventDefault(); // 86: Ziehen scrollt nie
      });
      d.addEventListener('pointerup', function (e) {
        var drag80 = d._diceDrag80;
        if (!drag80 || e.pointerId !== drag80.id) return;
        d._diceDrag80 = null;
        // 129 Tap-Fix: pointerdown preventDefault unter-
        // drueckte den Click, pointerup rollte nur bei
        // Drag >24px - einfacher Tap tat NICHTS (Wuerfel
        // nicht nutzbar). Jetzt: Tap UND Ziehen wuerfeln
        // direkt beim Loslassen, Click danach unterdrueckt.
        if (currentLudoRoll) {
          d._dragRolled66 = true;
          setTimeout(function () { d._dragRolled66 = false; }, 400);
          currentLudoRoll();
        }
      });
      d.addEventListener('pointercancel', function (e) {
        if (d._diceDrag80 && e.pointerId === d._diceDrag80.id)
          d._diceDrag80 = null;
      });
    });
    // Snapshot 107: Blitz/Wuerfel/Figuren laufen unten in
    // der Animations-Queue (strikt nacheinander), nicht mehr
    // hier parallel zum Rest.
    function moveToken(ti) {
      if (roomBusy || queueBusy111() ||
          Date.now() < ludoRollLockUntil) return;
      // Snapshot 110 (KI4): Nicht-Wurf-Figur ist erlaubt und
      // loest serverseitig die Blitz-Strafe aus (wie Live).
      var act = actions.find(function (a) {
        return a.id === 'move' && a.body && a.body.token === ti;
      });
      if (act) { selectedLudoToken = null; sendGameAction(act); }
    }
    currentMoveToken = moveToken;
    box.querySelectorAll('.ludo-dest').forEach(function (dest) {
      dest.onclick = function () { moveToken(Number(dest.dataset.destToken)); };
    });
    box.querySelectorAll('.ludo-token').forEach(function (tok) {
      if (!tok.classList.contains('movable')) { tok.onclick = null; return; }
      var ti = Number(tok.dataset.token);
      tok.onclick = function () {
        if (tok._dragged58) { tok._dragged58 = false; return; }
        if (selectedLudoToken === ti) { moveToken(ti); return; }
        selectedLudoToken = ti;
        renderRoom(); // Morph: nur Auswahl-Klassen aendern sich
      };
      if (wiredTokens && wiredTokens.has(tok)) return;
      if (wiredTokens) wiredTokens.add(tok);
      // Snapshot 80: Anker am Knoten statt Closure, damit der
      // Raumwechsel ihn raeumen kann (Geist-Zug im neuen Raum).
      tok.addEventListener('pointerdown', function (e) {
        if (tok._tokDrag80) return; // 75: zweiter Finger kein neuer Anker
        e.preventDefault(); // Bildschirm bleibt fest, nur Figur bewegt sich
        try { tok.setPointerCapture(e.pointerId); } catch (err) {}
        tok._tokDrag80 = { id: e.pointerId, x: e.clientX, y: e.clientY };
        tok._dragged58 = false;
      });
      tok.addEventListener('pointermove', function (e) {
        var start = tok._tokDrag80;
        if (!start || e.pointerId !== start.id) return;
        e.preventDefault(); // 86: Figur ziehen scrollt den Bildschirm nie
        if (reducedMotion() || !tok.classList.contains('movable')) return;
        var dx = e.clientX - start.x, dy = e.clientY - start.y;
        if (Math.hypot(dx, dy) > 8) {
          tok._dragged58 = true;
          tok.classList.add('dragging');
          tok.style.transform = 'translate(calc(-50% + ' + dx + 'px),calc(-82% + ' + dy +
            'px)) translateZ(60px) rotateX(calc(var(--tilt, 0deg) * -1)) scale(1.15)';
        }
      });
      tok.addEventListener('pointerup', function (e) {
        var start = tok._tokDrag80;
        if (!start || e.pointerId !== start.id) return;
        var moved = Math.hypot(e.clientX - start.x, e.clientY - start.y) > 28;
        tok._tokDrag80 = null;
        tok.classList.remove('dragging'); tok.style.transform = '';
        if (moved && currentMoveToken) {
          tok._dragged58 = true;
          setTimeout(function () { tok._dragged58 = false; },
            400); // 118 s. Wuerfel oben
          currentMoveToken(Number(tok.dataset.token));
        } else tok._dragged58 = false;
      });
      tok.addEventListener('pointercancel', function (e) {
        if (!tok._tokDrag80 || e.pointerId !== tok._tokDrag80.id) return;
        tok._tokDrag80 = null; tok._dragged58 = false;
        tok.classList.remove('dragging'); tok.style.transform = '';
      });
    });
    // Snapshot 107: ALLE Mensch-Animationen strikt
    // NACHEINANDER ueber die Animations-Queue, nie zeitgleich:
    // Wuerfel -> Blitz -> Flug nach Hause -> Hopfen (Angreifer
    // zuerst) -> Arschtritt -> Opfer-Flug -> ganzer Bildschirm
    // zerbricht (Scherben fallen) -> Jubel -> Konfetti.
    // UE5-3D (WebGL) spielt sie im Modul ab, 2D/CSS-Fallback
    // hier im DOM - gleiche Reihenfolge, gleiche Dauern,
    // Sperre + 10-s-Countdown haengen am Queue-Ende (oben).
    var sync107 = { active: false, ms: 0 };
    if (mensch3d120 && st.tokens) {
      var dests107 = [];
      if (typeof canMove !== 'undefined' && canMove && myIdx >= 0) {
        var myToks107 = (st.tokens || {})[room.mySeat] || [];
        canMove.forEach(function (ti107) {
          var pos107 = myToks107[ti107];
          // 118: Geister-Ziel fuer fehlende Figur/Ueberschuss
          if (!Number.isInteger(pos107) || pos107 < -1 ||
              pos107 > 43 || (pos107 === -1 && diceVal !== 6) || // 119
              (pos107 >= 0 &&
              !(Number.isInteger(diceVal) && diceVal >= 1 &&
                diceVal <= 6))) return;
          var destPos107 = pos107 === -1 ? 0 : pos107 + diceVal;
          if (destPos107 > 43) return;
          var capture107 = false;
          if (destPos107 >= 0 && destPos107 < 40 &&
              !ludoSafeKind86(myIdx, destPos107)) {
            var abs107 = ludoAbs86(myIdx, destPos107);
            (st.players || []).slice(0, 4).forEach(function (p3, pi5) {
              if (pi5 === myIdx || p3.left) return;
              ((st.tokens || {})[p3.seat] || []).slice(0, 4)
                .forEach(function (pos3) {
                if (Number.isInteger(pos3) && pos3 >= 0 &&
                    pos3 < 40 &&
                    ludoAbs86(pi5, pos3) === abs107) capture107 = true;
              });
            }); // 118
          }
          dests107.push({ token: ti107,
            xy: ludoXY(myIdx, destPos107, ti107),
            capture: capture107,
            safe: !!ludoSafeKind86(myIdx, destPos107) });
        });
      }
      // 155/KI17: FX-Dauern (Scherben/Spruch/Wuerfel) mit
      // demselben Reduced-Stand wie die WebGL-Queue-Schritte
      // dieses Syncs, nicht mit dem Live-Stand beim Feuern.
      var fxReduced155 = reducedMotion();
      sync107 = mensch3d120.sync({
        box: box, roomId: room.id,
        players: (st.players || []).slice(0, 4).map(function (pl, pi) {
          return { seat: pl.seat, pi: pi }; }),
        tokens: st.tokens, mySeat: room.mySeat,
        canMove: typeof canMove !== 'undefined' && canMove ? canMove : [],
        selected: selectedLudoToken, dests: dests107,
        justRolledSeat: diceHist.justRolledSeat,
        moveCount: st.move_count, // 113 Dedupe-Signatur
        fun: plan107.fun109,
        lastMove: st.last_move || (st.ludo && st.ludo.last_move),
        blitz: pendingBlitz106,
        winnerSeat: winner && room.status === 'finished'
          ? winner.seat : null,
        view: { mode: ludoViewMode, tilt: ludoTilt, zoom: ludoZoom,
          panX: ludoPanX, panY: ludoPanY },
        reduced: fxReduced155, colors: PLAYER_COLORS,
        xyFn: ludoXY, stackFn: ludoStackOffset86,
        trackXY: LUDO_TRACK, homeXY: LUDO_HOME,
        safePoints: LUDO_SAFE86,
        fx: { shatter: function (x155, y155) {
            withReduced155(fxReduced155, function () {
              screenShatter106(x155, y155); }); },
          rollOwnDice: function (seat109) {
            if (fxReduced155) return;
            // 137: nur gerade ueber das Brett rollen, nie
            // Tumble/Kreisen auf der Stelle. Kein Mitte-
            // Wuerfel im DOM = Ergebnis steht klar, der
            // 980ms-Queue-Schritt bleibt sequentiell.
            withReduced155(fxReduced155, function () {
              diceRollOverBoard138(box); });
            void seat109;
          },
          spruch: function (fun) {
            withReduced155(fxReduced155, function () {
              showFunBubble109(box, fun); }); },
          vibrate: ludoBuzz153 },
        onTokenTap: function (ti) {
          if (selectedLudoToken === ti) { moveToken(ti); return; }
          selectedLudoToken = ti;
          renderRoom();
        },
        onDestTap: function (ti) { moveToken(ti); }
      });
      if (sync107.ms > 0)
        ludoRollLockUntil = Math.max(ludoRollLockUntil,
          Date.now() + sync107.ms);
    }
    if (st.tokens) {
      // Stand merken, egal welcher Pfad animiert.
      // 118: neu aufbauen statt mergen - Figuren gegangener
      // Spieler blieben sonst als Diff-Geister stehen.
      prevTokens = {};
      box.querySelectorAll('.ludo-token').forEach(function (tok) {
        prevTokens[tok.dataset.seat + ':' + tok.dataset.token] =
          Number(tok.dataset.pos);
      });
    }
    if (!sync107.active && st.tokens) {
      // ---- 2D/CSS-Fallback: dieselbe Queue-Reihenfolge ----
      var ch107 = plan107.changes107;
      function tokEl107(seat, ti) {
        return box.querySelector('.ludo-token[data-seat="' +
          selAttr(seat) + '"][data-token="' + ti + '"]');
      }
      // 110: alle geaenderten Figuren SOFORT am Startfeld
      // vorhalten (DOM zeigt sonst Endstand waehrend Wuerfel/
      // Hopfen/Tritt). Ihr Queue-Schritt raeumt den Versatz weg.
      var boardEl111 = box.querySelector('.ludo-board');
      var boardRect111 = boardEl111 &&
        boardEl111.getBoundingClientRect
        ? boardEl111.getBoundingClientRect() : null;
      if (pendingBlitz106 && pendingBlitz106._played155)
        // 155/KI17: Figur steht schon im Haus (DOM + gehaltene
        // Endpose loesen), nicht ans Schlagfeld zurueckhalten.
        clearPreplace110(
          tokEl107(pendingBlitz106.seat, pendingBlitz106.token));
      else if (pendingBlitz106 && pendingBlitz106.from >= 0)
        preplaceToken110(
          tokEl107(pendingBlitz106.seat, pendingBlitz106.token),
          ludoPct(ludoXY(pendingBlitz106.pi,
            pendingBlitz106.from, pendingBlitz106.token)),
          ludoPct(ludoXY(pendingBlitz106.pi, -1,
            pendingBlitz106.token)), boardRect111);
      ch107.moves.forEach(function (m110) {
        preplaceToken110(tokEl107(m110.seat, m110.ti),
          ludoPct(ludoXY(m110.pi, m110.from, m110.ti)),
          ludoPct(ludoXY(m110.pi, m110.to, m110.ti)),
          boardRect111);
      });
      ch107.victims.forEach(function (v110) {
        preplaceToken110(tokEl107(v110.seat, v110.ti),
          ludoPct(ludoXY(v110.pi, v110.from, v110.ti)),
          ludoPct(ludoXY(v110.pi, -1, v110.ti)), boardRect111);
      });
      if (diceHist.justRolledSeat != null) // 120 Sitz 0
        enqueueDom107('dice', DUR107.dice, function () {
          if (reducedMotion()) return;
          // 137: wie WebGL-Pfad, kein Tumble-Fallback.
          // 153: Landungs-Vibration macht KI20 in
          // diceRollOverBoard138 (Opt-in-Timer), kein
          // zweiter KI21-Landungs-Buzz obendrauf.
          diceRollOverBoard138(box);
        });
      if (pendingBlitz106 && !pendingBlitz106._played155) {
        enqueueDom107('blitz', DUR107.blitz, function () {
          ludoBuzz153('blitz'); // 153 nur erlaubt/opt-in
          blitzStrike106(box, pendingBlitz106.seat,
            pendingBlitz106.token, pendingBlitz106.pi,
            pendingBlitz106.from, 'bolt');
        });
        pendingBlitz106._ran153 = false;
        enqueueDom107('blitz-fly', DUR107.fly, function () {
          pendingBlitz106._ran153 = true;
          blitzStrike106(box, pendingBlitz106.seat,
            pendingBlitz106.token, pendingBlitz106.pi,
            pendingBlitz106.from, 'fly');
          if (reducedMotion()) clearPreplace110(
            tokEl107(pendingBlitz106.seat,
              pendingBlitz106.token));
        }, function () { // 118 Endpose vor naechstem Job
          clearPreplace110(tokEl107(pendingBlitz106.seat,
            pendingBlitz106.token));
          if (pendingBlitz106._ran153)
            ludoBuzz153('land'); // 153 Landung im Haus
        });
      }
      ch107.moves.forEach(function (m107) {
        // 115: max. 6 Hopfen wie Plan/WebGL (Diff>6/kaputt
        // machte Queue laenger als Sperre/Countdown).
        // 116: Rauskommen + Hopfen bis m107.to (Plan/WebGL
        // gleiche Dauer), kein Teleport nach Feld 0.
        var ms107 = m107.from === -1
          ? DUR107.enter + Math.min(5,
              Math.max(0, m107.to)) * DUR107.hopStep
          : Math.min(6, Math.max(1, m107.to - m107.from)) *
            DUR107.hopStep;
        m107._ran153 = false;
        enqueueDom107('hop', ms107, function () {
          m107._ran153 = true;
          var tok = tokEl107(m107.seat, m107.ti);
          if (!tok) return;
          if (reducedMotion()) { clearPreplace110(tok); return; }
          // 109: Hopfen als WAAPI-transform ueber alle Schritte
          // (lustig: Wackeln je Schritt), kein setInterval/
          // left/top/Reflow mehr. Endpunkt = Token-Position.
          var pts109 = [ludoPct(ludoXY(m107.pi, m107.from, m107.ti))];
          if (m107.from === -1) {
            tok.classList.add('entering');
            ludoAnimTimers85.push(setTimeout(function () {
              tok.classList.remove('entering');
            }, DUR107.enter));
            pts109.push(ludoPct(ludoXY(m107.pi, 0, m107.ti)));
            for (var ep116 = Math.max(1, m107.to - 4);
                ep116 <= m107.to; ep116++)
              pts109.push(ludoPct(
                ludoXY(m107.pi, ep116, m107.ti)));
          } else {
            var hopFrom115 = Math.max(m107.from, m107.to - 6);
            for (var pp109 = hopFrom115 + 1; pp109 <= m107.to; pp109++)
              pts109.push(ludoPct(ludoXY(m107.pi, pp109, m107.ti)));
            if (pts109.length < 2)
              pts109.push(ludoPct(ludoXY(m107.pi, m107.to, m107.ti)));
          }
          tok.classList.add('hopping');
          animateTokenPath109(tok, pts109, ms107, 'hop');
        }, function () { // 118 Endpose vor naechstem Job
          var tok118 = tokEl107(m107.seat, m107.ti);
          if (tok118) {
            tok118.classList.remove('hopping');
            tok118.classList.remove('entering');
            clearPreplace110(tok118);
          }
          if (m107._ran153) ludoBuzz153('land'); // 153
        });
      });
      if (ch107.victims.length) {
        // Arschtritt: Angreifer holt aus und tritt (eigenes
        // Queue-Stueck, Opfer steht noch), erst danach fliegt
        // das Opfer, erst danach zerbricht der Bildschirm.
        enqueueDom107('kick', DUR107.kick, function () {
          if (reducedMotion()) return;
          var atkMove = ch107.attacker155 || ch107.moves[0]; // 155/KI17 Treter=last_move
          var atk = atkMove && tokEl107(atkMove.seat, atkMove.ti);
          if (atk) {
            // 115: nur kicking106 (0,78s = Queue-Schritt).
            // grabbing85 (0,95s) lief sonst zeitgleich auf
            // derselben Figur und in den Opfer-Flug hinein.
            atk.classList.add('kicking106');
            // 153: Vibration am Tritt-Treffer (~46% von 780ms),
            // nur wenn Klasse noch laeuft (kein Geist nach Abbruch).
            ludoAnimTimers85.push(setTimeout(function () {
              if (atk.classList.contains('kicking106'))
                ludoBuzz153('kick');
            }, reducedMotion() ? 0 : 360));
          }
        }, function () { // 118
          var atkMove118 = ch107.attacker155 || ch107.moves[0]; // 155/KI17
          var atk118 = atkMove118 &&
            tokEl107(atkMove118.seat, atkMove118.ti);
          if (atk118) atk118.classList.remove('kicking106');
        });
        ch107.victims.forEach(function (v107) {
          v107._ran153 = false;
          enqueueDom107('victim-fly', DUR107.fly, function () {
            v107._ran153 = true;
            var tok = tokEl107(v107.seat, v107.ti);
            if (!tok) return;
            if (reducedMotion()) { clearPreplace110(tok); return; }
            var pawn = tok.querySelector('.pawn3d');
            var fp = ludoPct(ludoXY(v107.pi, v107.from, v107.ti));
            var tp = ludoPct(ludoXY(v107.pi, -1, v107.ti));
            tok.classList.add('captured');
            if (pawn) pawn.classList.add('tumble');
            // 109: Arschtritt-Flug nur transform (Salto ins Haus).
            animateTokenPath109(tok, [fp, tp], DUR107.fly, 'fly');
          }, function () { // 118 Endpose vor Scherben
            var tok118 = tokEl107(v107.seat, v107.ti);
            if (!tok118) return;
            tok118.classList.remove('captured');
            var pawn118 = tok118.querySelector('.pawn3d');
            if (pawn118) pawn118.classList.remove('tumble');
            clearPreplace110(tok118);
            if (v107._ran153) ludoBuzz153('land'); // 153
          });
        });
        enqueueDom107('shatter', DUR107.shatter, function () {
          // Ganzer Bildschirm zerbricht, Scherben fallen
          // (Reduced Motion: nur statischer Riss, kein Fallen).
          var v0 = ch107.victims[0];
          var tok = v0 && tokEl107(v0.seat, v0.ti);
          var board = tok && tok.closest
            ? tok.closest('.ludo-board') : null;
          if (board && !reducedMotion()) {
            board.classList.add('crack-shake85');
            ludoAnimTimers85.push(setTimeout(function () {
              board.classList.remove('crack-shake85');
            }, 500));
          }
          var hitX = null, hitY = null;
          // 153/KI21: Ursprung = Schlagfeld (v0.from) wie
          // WebGL 132. Vorher Opfer-Rect nach dem Flug =
          // Haus-Ecke, Bruch kam aus der falschen Ecke.
          if (board && v0 && board.getBoundingClientRect) {
            var br153 = board.getBoundingClientRect();
            var pct153 = ludoPct(ludoXY(v0.pi, v0.from, v0.ti));
            if (isFinite(br153.left) && isFinite(br153.width) &&
                isFinite(pct153[0]) && isFinite(pct153[1])) {
              hitX = br153.left + pct153[0] / 100 * br153.width;
              hitY = br153.top + pct153[1] / 100 * br153.height;
            }
          } else if (tok && tok.getBoundingClientRect) {
            var r = tok.getBoundingClientRect();
            hitX = r.left + r.width / 2;
            hitY = r.top + r.height / 2;
          }
          screenShatter106(hitX, hitY);
        });
      }
      if (plan107.cheer107)
        enqueueDom107('cheer', DUR107.cheer, function () {
          if (reducedMotion()) return;
          var targets = plan107.newWinner107 && winner
            ? box.querySelectorAll('.ludo-token[data-seat="' +
                selAttr(winner.seat) + '"] .pawn3d')
            : ch107.moves.filter(function (m) {
                return m.from < 40 && m.to >= 40;
              }).map(function (m) {
                var tok = tokEl107(m.seat, m.ti);
                return tok && tok.querySelector('.pawn3d');
              }).filter(Boolean);
          targets.forEach(function (pawn) {
            pawn.classList.add('cheer');
          });
        }, function () { // 118 Jubel endet vor Konfetti/Spruch
          box.querySelectorAll('.ludo-token .pawn3d.cheer')
            .forEach(function (pawn118) {
              pawn118.classList.remove('cheer'); });
        });
      // 110: Konfetti (Jubel) vor dem Spruch, Spruch zuletzt.
      if (plan107.newWinner107 && winner)
        enqueueDom107('confetti', DUR107.confetti, function () {
          if (reducedMotion()) return;
          var conf = document.createElement('div');
          conf.className = 'confetti';
          conf.setAttribute('aria-hidden', 'true');
          for (var ci = 0; ci < 44; ci++) {
            var piece = document.createElement('span');
            piece.style.left = Math.random() * 100 + '%';
            piece.style.background = PLAYER_COLORS[ci % 4];
            piece.style.animationDelay = (Math.random() * 0.25) + 's';
            // 115: Fallzeit ins Queue-Fenster (1,8s) passen,
            // CSS-Standard 3,1s lief in den Spruch hinein.
            piece.style.animationDuration = '1.5s';
            conf.appendChild(piece);
          }
          document.body.appendChild(conf);
          setTimeout(function () { conf.remove(); }, DUR107.confetti);
        });
      if (plan107.fun109)
        enqueueDom107('spruch', DUR107.spruch, function () {
          showFunBubble109(box, plan107.fun109);
        });
    }
    if (winner && room.status === 'finished')
      confettiKey = room.id + ':' + winner.seat;
  }
  function actionBody(room, a, preset) {
    if (a.body && typeof a.body === 'object') return a.body;
    if (preset && typeof preset === 'object') return preset;
    return {};
  }
  // Snapshot 98 (Folgeauftrag): Idempotenz per move_id
  // (Engine KI4). Jede Nutzer-Aktion bekommt eine eigene
  // move_id im Zug-Body (Transportfeld, Marker bleibt auf
  // dem Server geheim). Geht die Antwort verloren
  // (Netzfehler/Timeout/5xx), wiederholt das Frontend
  // einmal automatisch mit gleicher ID + gleichem Body -
  // der Server antwortet duplicate:true statt Doppelzug.
  // Bei 429 kein Auto-Retry (Firewall-Backoff), aber der
  // manuelle Retry derselben Aktion bei unveraendertem
  // Spielstand nutzt dieselbe ID. Neue Aktion, anderer
  // Body oder neuer Spielstand = neue ID (sonst wuerde ein
  // spaeterer gleicher Zug faelschlich als duplicate
  // geschluckt). Bot-/Server-Zuege bekommen hier keine ID.
  var pendingMove98 = null, moveSeq98 = 0;
  function newMoveId98() {
    moveSeq98++;
    try {
      if (typeof crypto !== 'undefined' && crypto.randomUUID)
        return 'mv-' + crypto.randomUUID();
      if (typeof crypto !== 'undefined' && crypto.getRandomValues) {
        var buf98 = new Uint8Array(12);
        crypto.getRandomValues(buf98);
        return 'mv-' + Array.from(buf98).map(function (b98) {
          return b98.toString(16).padStart(2, '0');
        }).join('') + '-' + moveSeq98.toString(36);
      }
    } catch (e98) { /* Fallback unten */ }
    return 'mv-' + Date.now().toString(36) + '-' +
      moveSeq98.toString(36) + '-' +
      Math.floor(Math.random() * 1e9).toString(36);
  }
  function moveBodyKey98(v98) {
    if (v98 == null || typeof v98 !== 'object')
      return JSON.stringify(v98);
    if (Array.isArray(v98))
      return '[' + v98.map(moveBodyKey98).join(',') + ']';
    return '{' + Object.keys(v98).sort().map(function (k98) {
      return JSON.stringify(k98) + ':' + moveBodyKey98(v98[k98]);
    }).join(',') + '}';
  }
  async function postGameAction98(roomId98, actionId98, rawBody98) {
    var clean98 = {};
    Object.keys(rawBody98 || {}).forEach(function (k98) {
      if (k98 !== 'move_id' && k98 !== 'client_move_id')
        clean98[k98] = rawBody98[k98];
    });
    var key98 = String(roomId98) + '|' + actionId98 + '|' +
      moveBodyKey98(clean98);
    var sig98 = lastRoomSig;
    var moveId98 = pendingMove98 && pendingMove98.key === key98 &&
      pendingMove98.sig === sig98
      ? pendingMove98.moveId : newMoveId98();
    var payload98 = { action: actionId98,
      body: Object.assign({}, clean98, { move_id: moveId98 }) };
    for (var attempt98 = 0; ; attempt98++) {
      try {
        var d98 = await roomApi('/' + roomId98 + '/action', 'POST',
          payload98);
        if (pendingMove98 && pendingMove98.moveId === moveId98)
          pendingMove98 = null;
        return d98;
      } catch (e98) {
        var retryable98 = !e98 || !e98.status || e98.status >= 500;
        if (retryable98 && attempt98 === 0) {
          // Einmal automatisch wiederholen, gleicher Body +
          // gleiche move_id (Server: duplicate statt Doppelzug).
          await new Promise(function (res98) {
            setTimeout(res98, 800);
          });
          if (currentRoom && String(currentRoom.id) ===
              String(roomId98)) continue;
        }
        if (e98 && (e98.code === 'move_id_conflict' ||
            e98.code === 'invalid_move_id')) {
          // ID ist verbrannt/ungueltig: naechster Versuch frisch.
          if (pendingMove98 && pendingMove98.moveId === moveId98)
            pendingMove98 = null;
        } else {
          // Manueller Retry derselben Aktion bei gleichem
          // Spielstand nutzt dieselbe ID + gleichen Body.
          pendingMove98 = { key: key98, sig: sig98, moveId: moveId98 };
        }
        throw e98;
      }
    }
  }
  async function sendGameAction(a, preset) {
    if (!currentRoom || !a || roomBusy) return;
    var body = actionBody(currentRoom, a, preset);
    if (body == null) return; // abgebrochen, nichts gesendet
    var actRoom76 = currentRoom.id;
    setRoomBusy(true);
    try {
      var d = await postGameAction98(actRoom76, a.id, body);
      if (!currentRoom || currentRoom.id !== actRoom76) {
        try { sessionStorage.setItem('flivanto-game-room',
          String(actRoom76)); } catch (e76) {}
        updateReopenBtn();
        return;
      }
      if (d.room) setRoom(d, true);
      // 153/KI22 Zusatz: dezente echte Vibration nur andere
      // Spiele (nicht Mensch), nur nach Server-Erfolg, 12ms,
      // Ende [20,40,20]; ohne API/Erlaubnis still nichts.
      try { if (currentRoom.gameType !== 'ludo' &&
          diceVibrationOn() && !reducedMotion() &&
          !document.hidden &&
          typeof navigator !== 'undefined' && navigator.vibrate)
        navigator.vibrate(d.ended ? [20, 40, 20] : 12); } catch (e153) {}
      if (d.duplicate || (d.result && d.result.duplicate))
        roomMsg('✓ Zug war schon angekommen – kein Doppelzug, der Stand ist aktuell.');
      else if (d.ended) roomMsg('🏁 Spiel beendet – Gewinner und Rangliste stehen im Raum.');
      else if (d.bot_moves && d.bot_moves.length)
        roomMsg('✓ Zug gemacht – Bot hat schon geantwortet.');
    } catch (e) {
      if (currentRoom && currentRoom.id === actRoom76)
        roomError(e, 'Spielzug');
    }
    finally { setRoomBusy(false); renderRoom(); }
  }
  // ---- Snapshot 89: Spiele-Chat Sprachnachricht ----
  // Vertrag: POST /api/games/<roomId>/voice
  // {audio_base64,mime,duration_ms,client_msg_id},
  // GET /api/games/<roomId>/voice, Audio unter
  // /api/games/voice/<id>/audio. Erfolg nur mit gueltiger
  // Server-Bestaetigung (ID + Raum passt); bei Fehler
  // bleibt die Vorschau fuer Retry mit gleicher
  // client_msg_id stehen - nie Fake-Erfolg.
  var VOICE_MAX_MS89 = 120000, VOICE_MAX_BYTES89 = 2000000;
  function voiceDurationLabel89(ms) {
    var sec = Math.max(0, Math.min(120,
      Math.round((Number(ms) || 0) / 1000)));
    return Math.floor(sec / 60) + ':' +
      String(sec % 60).padStart(2, '0');
  }
  function canRecord89() {
    return typeof navigator !== 'undefined' &&
      !!(navigator.mediaDevices && navigator.mediaDevices.getUserMedia) &&
      typeof MediaRecorder !== 'undefined';
  }
  function setVoiceStatus89(text, kind) {
    voice89.statusKind = kind || '';
    setText($('voiceStatus89'), text || '');
  }
  function voiceChatOff89() {
    return !currentRoom || currentRoom.status === 'finished' ||
      !meInRoom();
  }
  function syncVoiceUi89() {
    if (!voice89) return;
    var recording = !!voice89.recorder;
    var preview = !!voice89.preview;
    var off = voiceChatOff89();
    var textBtn = $('chatModeText89'), voiceBtn = $('chatModeVoice89');
    // 142 Text+Voice: BEIDE immer sichtbar/nutzbar,
    // kein Entweder-Oder-Umschalter mehr (vorher
    // versteckte Voice die Textzeile+Schnellnachrichten
    // und umgekehrt). Knoepfe sind nur Fokus-Spruenge,
    // beide aktiv; Sperren (beendet/Nicht-Mitglied)
    // gelten weiter fuer Senden/Aufnehmen selbst.
    if (textBtn) {
      textBtn.disabled = false;
      textBtn.setAttribute('aria-pressed', 'true');
      if (textBtn.classList) textBtn.classList.add('active89');
    }
    if (voiceBtn) {
      voiceBtn.disabled = false;
      voiceBtn.setAttribute('aria-pressed', 'true');
      if (voiceBtn.classList) voiceBtn.classList.add('active89');
    }
    var textRow = $('chatTextRow'), quick = $('quickRow'),
      panel = $('voicePanel89');
    if (textRow) textRow.hidden = false;
    if (quick) quick.hidden = false;
    if (panel) panel.hidden = false;
    var recBtn = $('voiceRecord89');
    if (recBtn) {
      recBtn.disabled = off || voice89.sending || voice89.starting ||
        voice89.stopping ||
        (!recording && !canRecord89());
      setText(recBtn, recording ? '⏹️ Aufnahme stoppen'
        : voice89.starting ? '🎙️ Mikrofon wird geöffnet …'
        : '🎙️ Aufnehmen');
      if (recBtn.classList)
        recBtn.classList.toggle('recording89', recording);
    }
    var timer = $('voiceTimer89');
    if (timer) timer.hidden = !recording;
    var cancel = $('voiceCancel89');
    if (cancel) cancel.hidden = !recording;
    var prevBox = $('voicePreview89');
    if (prevBox) prevBox.hidden = !preview || recording;
    var sendBtn = $('voiceSend89');
    if (sendBtn) {
      sendBtn.disabled = !preview || off || voice89.sending;
      setText(sendBtn, voice89.sending
        ? '🎙️ Wird gesendet …' : '🎙️ Senden');
    }
    var discardBtn = $('voiceDiscard89');
    if (discardBtn) discardBtn.disabled = !preview || voice89.sending;
  }
  function pauseVoicePreview89() {
    var a = $('voicePreviewAudio89');
    if (a && a.pause) { try { a.pause(); } catch (e) {} }
  }
  function discardVoicePreview89() {
    if (voice89.preview && voice89.preview.url &&
        typeof URL !== 'undefined' && URL.revokeObjectURL) {
      try { URL.revokeObjectURL(voice89.preview.url); } catch (e) {}
    }
    voice89.preview = null;
    pauseVoicePreview89();
    var a = $('voicePreviewAudio89');
    if (a && a.removeAttribute) a.removeAttribute('src');
    setText($('voicePreviewInfo89'), '');
    syncVoiceUi89();
  }
  function stopVoiceStream89() {
    if (voice89.stream) {
      voice89.stream.getTracks().forEach(function (tr) {
        try { tr.stop(); } catch (e) {}
      });
      voice89.stream = null;
    }
    if (voice89.timerInt) {
      clearInterval(voice89.timerInt); voice89.timerInt = null;
    }
  }
  function clearVoiceStopWatch93() {
    if (voice89.stopWatch93) {
      clearTimeout(voice89.stopWatch93); voice89.stopWatch93 = null;
    }
  }
  function stopVoiceRecording89(discard) {
    var rec = voice89.recorder;
    if (!rec) { stopVoiceStream89(); syncVoiceUi89(); return; }
    if (voice89.stopping && !discard) return;
    voice89.discardNext = !!discard;
    voice89.stopping = true;
    clearVoiceStopWatch93();
    if (!discard && typeof setTimeout === 'function') {
      // Snapshot 93: Kommt onstop nie (Browser-Fehler), blieb
      // das Mikrofon an und die Aufnahme fuer immer im
      // Stopp-Zustand (Knopf gesperrt, keine Vorschau).
      // Watchdog: Mikrofon aus, ehrlich melden, nichts
      // gesendet - neu aufnehmen geht dann wieder.
      voice89.stopWatch93 = setTimeout(function () {
        voice89.stopWatch93 = null;
        if (voice89.recorder !== rec || !voice89.stopping) return;
        voice89.recorder = null; voice89.chunks = [];
        voice89.discardNext = false; voice89.stopping = false;
        stopVoiceStream89();
        setVoiceStatus89('⚠️ Aufnahme konnte nicht beendet werden – Mikrofon ist aus, nichts wurde gesendet. Bitte neu aufnehmen oder Text schicken.', 'error');
        syncVoiceUi89();
      }, 2500);
    }
    if (voice89.timerInt) {
      clearInterval(voice89.timerInt); voice89.timerInt = null;
    }
    voice89.stoppedAt = Date.now();
    if (discard) voice89.chunks = [];
    try { if (rec.state !== 'inactive') rec.stop(); } catch (e) {}
    // onstop raeumt Stream/Timer und baut ggf. die Vorschau;
    // falls onstop nie kommt, Mikrofon trotzdem sofort aus.
    if (discard) {
      clearVoiceStopWatch93();
      voice89.recorder = null; voice89.stopping = false;
      stopVoiceStream89();
    }
    syncVoiceUi89();
  }
  function cleanupVoice89() {
    if (!voice89) return;
    clearVoiceStopWatch93();
    voice89.gen++; voice89.sendGen90++; // spaete Antworten wertlos
    voice89.starting = false; voice89.sending = false;
    voice89.stopping = false;
    voice89.loadErr = false; voice89.roomId = null;
    if (voice89.recorder) stopVoiceRecording89(true);
    stopVoiceStream89();
    discardVoicePreview89();
    voice89.mode = 'text';
    syncVoiceUi89();
  }
  function setChatMode89(mode, focus) {
    // 142: nur Fokus-Sprung, Text+Voice bleiben beide
    // da - Wechsel verwirft keine Aufnahme/Vorschau
    // und pausiert nichts (vorher: Text-Tipp loeschte
    // die laufende Aufnahme).
    mode = mode === 'voice' ? 'voice' : 'text';
    voice89.mode = mode;
    syncVoiceUi89();
    if (focus) {
      var el = mode === 'voice' ? $('voiceRecord89') : $('chatInput');
      if (el && el.focus && !el.disabled)
        el.focus({ preventScroll: true });
    }
  }
  function voiceClientMsgId89() {
    try {
      if (typeof crypto !== 'undefined' && crypto.randomUUID)
        return 'gv-' + crypto.randomUUID();
    } catch (e) {}
    return 'gv-' + Date.now().toString(36) + '-' +
      Math.floor(Math.random() * 1e9).toString(36);
  }
  function startVoiceRecording89() {
    if (voice89.recorder || voice89.starting || voice89.sending) return;
    if (!currentRoom || voiceChatOff89()) {
      setVoiceStatus89('⚠️ Erst einem Raum beitreten (und Raum nicht beendet), dann geht die Sprachnachricht. Es wurde nichts aufgenommen.', 'error');
      return;
    }
    if (!canRecord89()) {
      setVoiceStatus89(window.isSecureContext === false /* 110/6472 */
        ? '⚠️ Sprachnachricht geht nur über eine sichere Verbindung (https). Text geht weiter – einfach oben schreiben.'
        : '⚠️ Dieses Gerät/der Browser kann hier keine Sprachnachricht aufnehmen. Text geht weiter – einfach oben schreiben.', 'error');
      return;
    }
    discardVoicePreview89();
    // Snapshot 91: Wiedergabe/Vorlesen stoppen, sonst landet
    // die laufende Sprachnachricht als Echo in der Aufnahme.
    pauseVoiceAudios91(); stopSpeak91();
    var roomId = currentRoom.id, gen = ++voice89.gen;
    voice89.starting = true; syncVoiceUi89();
    navigator.mediaDevices.getUserMedia({ audio: true, video: false })
      .then(function (stream) {
        voice89.starting = false;
        // Raum/Modus inzwischen gewechselt oder Chat zu:
        // Mikrofon sofort wieder aus, nichts aufnehmen.
        if (gen !== voice89.gen || !currentRoom ||
            String(currentRoom.id) !== String(roomId) ||
            voiceChatOff89() || // 142 kein Modus-Kill
            (typeof chatOpen71 !== 'undefined' && !chatOpen71)) {
          stream.getTracks().forEach(function (tr) { tr.stop(); });
          syncVoiceUi89(); return;
        }
        /* 110/6472: Kein lebender Audio-Track = keine Aufnahme. */
        var audioTracks110 = stream.getAudioTracks ? stream.getAudioTracks() : [];
        if (!audioTracks110.length || audioTracks110.every(function (tr) {
              return tr.readyState === 'ended' || tr.muted;
            })) {
          stream.getTracks().forEach(function (tr) { tr.stop(); });
          setVoiceStatus89('⚠️ Mikrofon ist nicht verfügbar. Es wurde nichts aufgenommen – Text geht weiter.', 'error');
          syncVoiceUi89(); return;
        }
        var mime = ['audio/webm;codecs=opus', 'audio/webm',
          'audio/ogg;codecs=opus', 'audio/ogg', 'audio/mp4']
          .filter(function (m) {
            return !MediaRecorder.isTypeSupported ||
              MediaRecorder.isTypeSupported(m);
          })[0] || '';
        var rec;
        try {
          rec = mime ? new MediaRecorder(stream, { mimeType: mime,
            audioBitsPerSecond: 32000 }) : new MediaRecorder(stream);
        } catch (e) {
          stream.getTracks().forEach(function (tr) { tr.stop(); });
          setVoiceStatus89('⚠️ Sprachnachricht konnte nicht gestartet werden. Es wurde nichts gesendet.', 'error');
          syncVoiceUi89(); return;
        }
        audioTracks110.forEach(function (tr) { /* 110/6472 */
          var micGone110 = function () {
            if (voice89.recorder !== rec) return;
            voice89.discardNext = true; voice89.chunks = [];
            try { rec.stop(); } catch (e) {}
            setVoiceStatus89('⚠️ Aufnahme abgebrochen – Mikrofon nicht mehr verfügbar. Es wurde nichts gesendet – Text geht weiter.', 'error');
          };
          tr.addEventListener('ended', micGone110);
          tr.addEventListener('mute', micGone110);
        });
        voice89.stream = stream; voice89.recorder = rec;
        voice89.chunks = []; voice89.roomId = roomId;
        voice89.discardNext = false; voice89.stopping = false;
        voice89.startedAt = Date.now(); voice89.stoppedAt = 0;
        rec.addEventListener('dataavailable', function (ev) {
          // Snapshot 90: Reste einer verworfenen Aufnahme
          // duerfen nicht in die neue Aufnahme rutschen.
          if (voice89.recorder !== rec) return;
          if (ev.data && ev.data.size) voice89.chunks.push(ev.data);
        });
        rec.addEventListener('error', function () {
          if (voice89.recorder !== rec) return;
          clearVoiceStopWatch93();
          voice89.discardNext = true; voice89.chunks = [];
          voice89.recorder = null; voice89.stopping = false;
          stopVoiceStream89();
          setVoiceStatus89('⚠️ Aufnahme-Fehler – nichts wurde gesendet. Bitte nochmal aufnehmen oder Text schicken.', 'error');
          syncVoiceUi89();
        });
        rec.addEventListener('stop', function () {
          // Snapshot 90: Verwerfen gibt den Recorder sofort
          // frei; das spaete stop der alten Aufnahme darf
          // eine neue Aufnahme nicht stoppen/auswerten.
          if (voice89.recorder !== rec) return;
          clearVoiceStopWatch93();
          var chunks = voice89.chunks, discard = voice89.discardNext;
          var durationMs = Math.min(VOICE_MAX_MS89,
            (voice89.stoppedAt || Date.now()) - voice89.startedAt);
          var recRoom = voice89.roomId;
          voice89.recorder = null; voice89.chunks = [];
          voice89.discardNext = false; voice89.stopping = false;
          stopVoiceStream89();
          if (discard || !chunks.length || !currentRoom ||
              String(currentRoom.id) !== String(recRoom)) {
            syncVoiceUi89(); return;
          }
          if (durationMs < 500) {
            setVoiceStatus89('⚠️ Zu kurz – bitte mindestens eine halbe Sekunde sprechen. Nichts wurde gesendet.', 'error');
            syncVoiceUi89(); return;
          }
          var type = (rec.mimeType || mime || 'audio/webm')
            .split(';')[0].trim().toLowerCase();
          if (['audio/webm', 'audio/ogg', 'audio/mp4']
              .indexOf(type) === -1) {
            setVoiceStatus89('⚠️ Dieses Audioformat (' + type + ') wird nicht unterstützt. Nichts wurde gesendet – Text geht weiter.', 'error');
            syncVoiceUi89(); return;
          }
          var blob = new Blob(chunks, { type: type });
          if (!blob.size || blob.size > VOICE_MAX_BYTES89) {
            setVoiceStatus89('⚠️ Sprachnachricht ' + (blob.size
              ? 'zu groß' : 'leer') + ' – bitte kürzer aufnehmen (max. 2 Minuten). Nichts wurde gesendet.', 'error');
            syncVoiceUi89(); return;
          }
          voice89.preview = { blob: blob, mime: type,
            durationMs: Math.max(1, Math.round(durationMs)),
            roomId: recRoom, clientMsgId: voiceClientMsgId89(),
            url: typeof URL !== 'undefined' && URL.createObjectURL
              ? URL.createObjectURL(blob) : '' };
          var a = $('voicePreviewAudio89');
          if (a && voice89.preview.url) a.src = voice89.preview.url;
          setText($('voicePreviewInfo89'),
            voiceDurationLabel89(voice89.preview.durationMs));
          setVoiceStatus89('Vorschau bereit: anhören, dann „🎙️ Senden“ – oder verwerfen. Noch ist nichts gesendet.', 'info');
          syncVoiceUi89();
        });
        try { rec.start(250); } catch (e) {
          voice89.recorder = null; stopVoiceStream89();
          setVoiceStatus89('⚠️ Sprachnachricht konnte nicht gestartet werden. Es wurde nichts gesendet.', 'error');
          syncVoiceUi89(); return;
        }
        setVoiceStatus89('🔴 Aufnahme läuft – „⏹️ Aufnahme stoppen“ für die Vorschau, „✕ Verwerfen“ löscht sie.', 'info');
        var tick89 = function () {
          var elapsed = Date.now() - voice89.startedAt;
          setText($('voiceTimer89'), '🔴 ' +
            voiceDurationLabel89(elapsed) + ' / 2:00');
          if (elapsed >= VOICE_MAX_MS89) {
            stopVoiceRecording89(false);
            setVoiceStatus89('Maximal 2 Minuten erreicht – Aufnahme gestoppt, Vorschau kommt.', 'info');
          }
        };
        tick89();
        voice89.timerInt = setInterval(tick89, 250);
        syncVoiceUi89();
      }, function (err) { /* 110/6472 ehrlich je Fehlerart */
        voice89.starting = false;
        if (gen === voice89.gen) {
          var n110 = err && err.name;
          setVoiceStatus89('⚠️ ' + (n110 === 'NotAllowedError' || n110 === 'SecurityError'
            ? 'Mikrofon wurde nicht erlaubt. Bitte in der App erlauben und erneut tippen.'
            : n110 === 'NotFoundError' || n110 === 'DevicesNotFoundError'
            ? 'Kein Mikrofon gefunden.'
            : n110 === 'NotReadableError' || n110 === 'TrackStartError'
            ? 'Mikrofon ist gerade belegt. Andere App schließen und erneut tippen.'
            : 'Mikrofon ist nicht verfügbar.')
            + ' Es wurde nichts aufgenommen – Text geht weiter.', 'error');
        }
        syncVoiceUi89();
      });
  }
  async function voiceApi89(path, method, body) {
    var ctl = typeof AbortController !== 'undefined'
      ? new AbortController() : null;
    var timer = ctl ? setTimeout(function () { ctl.abort(); },
      method === 'POST' ? 30000 : 12000) : null;
    var r, d = {};
    try {
      r = await fetch('/api/games' + path, {
        method: method || 'GET', credentials: 'same-origin',
        cache: 'no-store',
        headers: { 'content-type': 'application/json',
          'x-flivanto-csrf': '1' },
        body: body ? JSON.stringify(body) : undefined,
        signal: ctl ? ctl.signal : undefined
      });
      // Snapshot 97: wie roomApi - Timer deckt den Koerper,
      // Abort beim Lesen ist kein leeres Erfolgs-{}.
      try { d = await r.json(); } catch (e2) {
        if (e2 && e2.name === 'AbortError') throw e2;
      }
    } catch (e) {
      if (e && e.name === 'AbortError')
        throw new Error('Zeitüberschreitung – Verbindung prüfen');
      throw e;
    } finally { if (timer) clearTimeout(timer); }
    if (!r.ok || d.ok === false) {
      var err = new Error(d.error || ('Server-Antwort ' + r.status));
      err.status = r.status; err.code = d.code || '';
      err.retryAfterMs = retryAfterMs98(r); // Snapshot 98
      if (r.status === 429) note429_98(err);
      throw err;
    }
    notePollOk98(); // Snapshot 98
    return d;
  }
  function voiceErrorText89(e) {
    if (e && e.status === 401)
      return '⚠️ Sprachnachricht geht nur angemeldet – bitte erst anmelden. Die Vorschau bleibt hier.';
    if (e && e.status === 429)
      return '⚠️ Zu viele Versuche in kurzer Zeit – kurz warten, dann mit derselben Vorschau nochmal senden.';
    if (e && e.status === 404)
      return '⚠️ Sprachnachricht-Funktion ist auf dem Server gerade nicht verfügbar (' +
        (e.message || '404') + '). Nichts wurde gesendet, die Vorschau bleibt – Text geht weiter.';
    return '⚠️ Sprachnachricht ging gerade nicht: ' +
      (e && e.message ? e.message : 'Netzwerkfehler') +
      '. Nichts wurde als gesendet gezählt, die Vorschau bleibt für einen neuen Versuch.';
  }
  function normalizeVoice89(raw, roomId) {
    if (!raw || typeof raw !== 'object') return null;
    var id = raw.id != null ? raw.id : raw.voice_id;
    if (id == null || !/^[A-Za-z0-9_-]{1,64}$/.test(String(id)))
      return null;
    var rawRoom = raw.room_id != null ? raw.room_id
      : raw.game_room_id != null ? raw.game_room_id : raw.roomId;
    if (rawRoom != null && roomId != null &&
        cleanText99(rawRoom) !== cleanText99(roomId)) return null; // 124
    var ai = !!(raw.is_ai || raw.kind === 'ai');
    var dur = numOrNull123(raw.duration_ms != null ? raw.duration_ms // 124
      : raw.durationMs);
    return { id: cleanText99(id), key: 'v:' + cleanText99(id), kind: 'voice', // 124
      is_system: false, is_ai: ai,
      user_id: ai || raw.user_id == null
        ? (raw.sender_id == null ? null : raw.sender_id)
        : raw.user_id,
      username: ai ? null : (capText100(raw.username, 80) || null),
      avatar_url: ai ? null : safeAvatarUrl(raw.avatar_url),
      name: capText100(raw.display_name, 80) ||
        capText100(raw.name, 80) ||
        capText100(raw.sender_name, 80) ||
        capText100(raw.username, 80),
      role: raw.role || null, text: '',
      duration_ms: isFinite(dur)
        ? Math.max(0, Math.min(VOICE_MAX_MS89, Math.round(dur))) : 0,
      mime: typeof raw.mime === 'string' ? raw.mime : '',
      audio_url: '/api/games/voice/' + encodeURIComponent(id) + '/audio',
      created_at: raw.created_at || raw.createdAt ||
        raw.timestamp || null };
  }
  function voiceList89(d) {
    if (Array.isArray(d)) return d;
    if (!d || typeof d !== 'object') return null;
    var list = d.voices || d.voice_messages || d.items || d.messages;
    if (!Array.isArray(list)) return null;
    // Falls messages Text+Voice mischt: nur echte Voice-Zeilen.
    if (list === d.messages)
      list = list.filter(function (m) {
        return m && (m.kind === 'voice' || m.type === 'voice' ||
          m.duration_ms != null || m.audio_url || m.voice_id != null);
      });
    return list;
  }
  function mergeVoice89(list, roomId) {
    var changed = false;
    // Snapshot 102: Voice-Flut (20000 Zeilen) suchte je
    // Zeile linear im Verlauf (quadratisch, Sekunden).
    // Nur neueste 400 (Verlauf zeigt max. 300) + Map.
    var byKey102 = Object.create(null);
    chatMsgs.forEach(function (x) { byKey102[x.key] = x; });
    (list || []).slice(-400).forEach(function (raw) {
      var m = normalizeVoice89(raw, roomId);
      if (!m) return;
      var old = byKey102[m.key];
      if (old) {
        // Server-Zeile ersetzt die Sende-Bestaetigung (echte
        // Zeit/Name), Audio-Knoten bleibt per data-voice-id.
        Object.keys(m).forEach(function (k) {
          if (m[k] != null && m[k] !== '' && old[k] !== m[k]) {
            old[k] = m[k]; changed = true;
          }
        });
      } else { chatMsgs.push(m); byKey102[m.key] = m; changed = true; }
    });
    if (changed) renderChat();
    return changed;
  }
  async function pollVoice89(roomId) {
    if (!currentRoom || String(currentRoom.id) !== String(roomId))
      return;
    // Snapshot 98: im 429-Backoff und in der Voice-Fehler-
    // Pause (404 = Funktion fehlt, erst in 60 s wieder
    // fragen) gar nichts schicken.
    if (pollWait98() > 0 || Date.now() < poll98.voiceNext) return;
    if (voice89.pollBusy) {
      // Snapshot 90: Poll des neuen Raums nicht verlieren,
      // nur weil der alte Raum noch laedt.
      if (String(voice89.pollRoom90) !== String(roomId))
        voice89.pollPending90 = roomId;
      return;
    }
    voice89.pollBusy = true; voice89.pollRoom90 = roomId;
    try {
      var d = await voiceApi89('/' + encodeURIComponent(roomId) +
        '/voice', 'GET');
      if (!currentRoom || String(currentRoom.id) !== String(roomId))
        return;
      var list = voiceList89(d);
      if (list == null)
        throw new Error('Server-Antwort ohne Sprachnachrichten-Liste');
      mergeVoice89(list, roomId);
      if (voice89.loadErr) {
        voice89.loadErr = false;
        if (voice89.statusKind === 'load')
          setVoiceStatus89('', '');
      }
    } catch (e) {
      if (e && e.status === 404)
        poll98.voiceNext = Date.now() + 60000; // Snapshot 98
      else if (!e || e.status !== 429)
        poll98.voiceNext = Date.now() + 15000;
      if (!currentRoom || String(currentRoom.id) !== String(roomId))
        return;
      // Ehrlich, aber nur einmal melden (Poll alle 3 s) und
      // Text-Chat nicht blockieren.
      if (!voice89.loadErr) {
        voice89.loadErr = true;
        setVoiceStatus89('⚠️ Sprachnachrichten konnten gerade nicht geladen werden (' +
          (e && e.message ? e.message : 'Netzwerkfehler') +
          '). Text geht weiter, Laden wird automatisch neu versucht.', 'load');
      }
    } finally {
      voice89.pollBusy = false; voice89.pollRoom90 = null;
      var pend90 = voice89.pollPending90;
      voice89.pollPending90 = null;
      if (pend90 != null && currentRoom &&
          String(currentRoom.id) === String(pend90))
        pollVoice89(pend90);
    }
  }
  function blobBase64_89(blob) {
    if (blob.arrayBuffer) {
      return blob.arrayBuffer().then(function (buf) {
        var bytes = new Uint8Array(buf), bin = '';
        for (var i = 0; i < bytes.length; i += 0x8000)
          bin += String.fromCharCode.apply(null,
            Array.from(bytes.subarray(i, i + 0x8000)));
        return btoa(bin);
      });
    }
    return new Promise(function (resolve, reject) {
      var fr = new FileReader();
      fr.onerror = function () { reject(new Error('Aufnahme nicht lesbar')); };
      fr.onload = function () {
        resolve(String(fr.result || '').split(',')[1] || '');
      };
      fr.readAsDataURL(blob);
    });
  }
  async function sendVoice89() {
    var preview = voice89.preview;
    if (!preview || voice89.sending) return;
    if (!currentRoom ||
        String(currentRoom.id) !== String(preview.roomId) ||
        voiceChatOff89()) {
      setVoiceStatus89('⚠️ Diese Vorschau gehört zu einem anderen/beendeten Raum und wird nicht gesendet. Verwerfen oder in den Raum zurück.', 'error');
      return;
    }
    var roomId = preview.roomId;
    var sendGen90 = ++voice89.sendGen90;
    voice89.sending = true; syncVoiceUi89();
    try {
      var b64 = await blobBase64_89(preview.blob);
      if (!b64) throw new Error('Aufnahme leer');
      var d = await voiceApi89('/' + encodeURIComponent(roomId) +
        '/voice', 'POST', { audio_base64: b64, mime: preview.mime,
          duration_ms: preview.durationMs,
          client_msg_id: preview.clientMsgId });
      var raw = d && (d.voice || d.voice_message || d.message || d);
      var m = normalizeVoice89(raw, roomId);
      var rawClient = raw && (raw.client_msg_id || raw.clientMsgId);
      if (!m || (rawClient != null &&
          String(rawClient) !== String(preview.clientMsgId)))
        throw new Error('Server hat keine gültige Bestätigung geschickt');
      if (!currentRoom || String(currentRoom.id) !== String(roomId)) {
        // Gesendet ist gesendet (Server bestaetigt), aber die
        // Nachricht gehoert nicht in den neuen Raum-Verlauf.
        if (voice89.preview === preview) discardVoicePreview89();
        return;
      }
      if (m.user_id == null) m.user_id = roomMeId;
      if (!m.name) {
        var me = meInRoom();
        m.name = me ? me.name : '';
        if (me && me.spectator) m.role = 'spectator';
      }
      if (!m.duration_ms) m.duration_ms = preview.durationMs;
      if (!m.created_at) m.created_at = new Date().toISOString();
      mergeVoice89([m], roomId);
      discardVoicePreview89();
      setVoiceStatus89(d.duplicate
        ? '✓ Sprachnachricht war schon gesendet (Server hat sie schon).'
        : '✓ Sprachnachricht gesendet.', 'ok');
      pollVoice89(roomId);
    } catch (e) {
      if (currentRoom && String(currentRoom.id) === String(roomId))
        setVoiceStatus89(voiceErrorText89(e), 'error');
    } finally {
      // Snapshot 90: alter Sende-Abschluss entsperrt kein
      // neues Senden nach Raumwechsel/Verlassen.
      if (sendGen90 === voice89.sendGen90) {
        voice89.sending = false;
        syncVoiceUi89();
      }
    }
  }
  function updateChatCount() {
    // Snapshot 96: Zeichen wie der Server zaehlen
    // ([...text].length), nicht UTF-16-Einheiten - 2 Emoji
    // waren sonst '4 / 500' und maxlength=500 liess nur
    // 250 Emoji zu, obwohl der Server 500 Zeichen erlaubt.
    var n = Array.from($('chatInput').value).length;
    setText($('chatCount'), n ? n + ' / 500 Zeichen' : '');
  }
  // Snapshot 96: Text-Chat mit client_msg_id wie Voice -
  // ging die Antwort verloren (Timeout/Netz), erzeugte ein
  // Retry sonst eine doppelte Nachricht im Raum. Gleiche
  // Nachricht (Raum+Text) nach Fehler = gleiche ID, der
  // Server liefert dann die schon gespeicherte. Bewusst
  // neu gesendet (nach Erfolg) = neue ID.
  var pendingChat96 = null;
  function chatClientMsgId96(roomId, text) {
    if (pendingChat96 && String(pendingChat96.room) === String(roomId) &&
        pendingChat96.text === text) return pendingChat96.id;
    var id96;
    try {
      if (typeof crypto !== 'undefined' && crypto.randomUUID)
        id96 = 'gt-' + crypto.randomUUID();
    } catch (e96) {}
    if (!id96) id96 = 'gt-' + Date.now().toString(36) + '-' +
      Math.floor(Math.random() * 1e9).toString(36);
    pendingChat96 = { room: roomId, text: text, id: id96 };
    return id96;
  }
  // Snapshot 99: Chat-Zeile ehrlich normalisieren. Kaputte
  // Zeilen (kein Text, Objekt-Name/ID) zeigten '[object
  // Object]' bzw. teilten sich den Schluessel 't:undefined'
  // und schluckten sich gegenseitig. Ohne gueltige ID
  // entscheidet der Inhalt (Name+Text+Zeit) ueber Gleichheit:
  // Re-Poll dupliziert nicht, verschiedene Nachrichten bleiben.
  function normalizeChatMsg99(m, fallbackUserId) {
    if (!m || typeof m !== 'object') return null;
    var text99 = capText100(m.body != null ? m.body : m.text, 2000);
    if (!text99) return null;
    var name99 = capText100(m.display_name, 80) ||
      capText100(m.name, 80) || capText100(m.username, 80);
    var idOk99 = (typeof m.id === 'string' && m.id !== '' &&
        m.id.length <= 128) ||
      (typeof m.id === 'number' && isFinite(m.id));
    var key99;
    if (idOk99) key99 = 't:' + m.id;
    else {
      var seed99 = name99 + '|' + text99 + '|' +
        cleanText99(m.created_at);
      var hash99 = 0;
      for (var i99 = 0; i99 < seed99.length; i99++)
        hash99 = ((hash99 << 5) - hash99 + seed99.charCodeAt(i99)) | 0;
      key99 = 't:x' + (hash99 >>> 0).toString(36) + '-' +
        seed99.length.toString(36);
    }
    return { id: idOk99 ? m.id : null, key: key99,
      kind: m.is_system ? 'system' : (m.is_ai ? 'ai' : 'human'),
      is_system: !!m.is_system, is_ai: !!m.is_ai,
      user_id: m.user_id == null
        ? (fallbackUserId == null ? null : fallbackUserId) : m.user_id,
      username: capText100(m.username, 80) || null,
      avatar_url: m.is_ai ? null : safeAvatarUrl(m.avatar_url),
      name: name99, role: cleanText99(m.role) || null,
      text: text99, created_at: m.created_at };
  }
  var lastChatPoll113 = 0; // 113 Chat-Drossel s. pollChat
  async function pollChat(force113) {
    if (!currentRoom) return;
    var roomId = currentRoom.id;
    // 113: Raum-Poll ist jetzt 1,4 s - Chat/Voice duerfen
    // nicht im selben Takt hinterher (Request-Sturm gegen
    // die Firewall). Chat max. alle 2,8 s, eigenes Senden/
    // Raumwechsel erzwingen frisch (force113). Spielstand
    // selbst bleibt davon unberuehrt quasi live.
    if (!force113 &&
        Date.now() - lastChatPoll113 < AUTO113.chatMs) return;
    // Snapshot 98: im 429-Backoff gar nichts schicken und
    // nie zwei Chat-Polls parallel (Request-Sturm). Nur ein
    // Raumwechsel waehrend des Ladens wird nachgeholt.
    if (pollWait98() > 0) return;
    lastChatPoll113 = Date.now(); // 113 erst wenn echt gesendet
    if (poll98.chatInFlight) {
      if (String(poll98.chatPendingRoom) !== String(roomId))
        poll98.chatPendingRoom = roomId;
      return;
    }
    poll98.chatInFlight = true;
    try {
      for (var page = 0; page < 5; page++) {
        var md = await roomApi('/' + roomId + '/messages?after=' + chatAfter, 'GET');
        if (!currentRoom || currentRoom.id !== roomId) return;
        // Snapshot 102: Chat-Flut (20000 Zeilen) war
        // quadratisch (some() je Zeile). Cursor ueber alle
        // IDs ehrlich weiter, verarbeitet nur die neuesten
        // 400 (Verlauf zeigt max. 300), Dedup per Map.
        var msgs102 = Array.isArray(md.messages) ? md.messages : [];
        msgs102.forEach(function (m) {
          if (m && typeof m.id === 'number' && isFinite(m.id) &&
              m.id > chatAfter) chatAfter = m.id;
        });
        var have102 = Object.create(null);
        chatMsgs.forEach(function (x) { have102[x.key] = true; });
        msgs102.slice(-400).forEach(function (m) {
          var cm99 = normalizeChatMsg99(m, null);
          if (!cm99 || have102[cm99.key]) return;
          have102[cm99.key] = true;
          chatMsgs.push(cm99);
        });
        if (!md.truncated) break;
      }
      renderChat();
    } catch (e) {
      // Chat-Fehler zeigt pollRoom als veralteten Stand.
      // Snapshot 98: auch ohne 429 kurz pausieren statt alle
      // 3 s gegen einen toten Server zu pollen (429 setzt
      // roomApi schon den langen Backoff).
      if (!e || e.status !== 429)
        poll98.until = Math.max(poll98.until, Date.now() + 6000);
    } finally {
      poll98.chatInFlight = false;
    }
    // Snapshot 89: Sprachnachrichten desselben Raums laden
    // (GET /api/games/<roomId>/voice), Fehler ehrlich im
    // Voice-Panel, Text bleibt unabhaengig davon nutzbar.
    // Snapshot 98: nach Nachrichten-429 kein Voice-Request
    // hinterher (gleiche Firewall).
    if (pollWait98() === 0) await pollVoice89(roomId);
    var pendChat98 = poll98.chatPendingRoom;
    poll98.chatPendingRoom = null;
    if (pendChat98 != null && currentRoom &&
        String(currentRoom.id) === String(pendChat98) &&
        String(pendChat98) !== String(roomId))
      pollChat(true); // 113 Raumwechsel: Chat frisch
  }
  async function pollRoom() {
    // Snapshot 98: Timeout-Kette statt Intervall, Single-
    // Flight und 429-Backoff - nie parallele Polls, nie
    // Polling gegen eine sperrende Firewall.
    if (!currentRoom) return;
    if (document.hidden || pollWait98() > 0) {
      scheduleRoomPoll98(); return;
    }
    if (poll98.inFlight) return; // laufender Poll ist frisch genug
    poll98.inFlight = true;
    var roomId = currentRoom.id;
    var seq = ++pollSeq68;
    try {
      var d = await roomApi('/' + roomId, 'GET');
      // 623 + Snapshot 68: Raum verlassen/gewechselt ODER ein
      // neuerer Poll/Zug war schneller – alte Antwort darf den
      // neuen Stand nicht ueberschreiben (kein Zurueckspringen).
      if (!currentRoom || currentRoom.id !== roomId || seq !== pollSeq68) return;
      if (d.room) {
        var fresh = normalizeRoom(d.room);
        var sig = JSON.stringify(fresh);
        // Snapshot 58: Identischer Stand = kein Neu-Rendern,
        // kein Flackern, Animationen/Fokus bleiben stehen.
        if (sig === lastRoomSig && pollFails === 0) { await pollChat(); return; }
        currentRoom = fresh; lastRoomSig = sig; pollFails = 0;
      }
      await pollChat();
      renderRoom();
    } catch (e) {
      if (!currentRoom || currentRoom.id !== roomId || seq !== pollSeq68) return;
      pollFails++;
      // Snapshot 98: Server-/Netzfehler auch mit wachsender
      // Pause (6/12/24/30 s) statt 3-s-Dauerfeuer; 429 hat
      // roomApi schon laenger pausiert.
      if (!e || e.status !== 429)
        poll98.until = Math.max(poll98.until, Date.now() +
          Math.min(30000, 3000 * Math.pow(2, Math.min(pollFails, 4))));
      renderRoom(); // letzten echten Stand behalten + markieren
    } finally {
      poll98.inFlight = false;
      scheduleRoomPoll98();
    }
  }
  // 528 + Engine: Exakt diesen Bot-Sitz per takeover {seat}
  // uebernehmen (Punkte/Figuren/Zug bleiben). Im Warteraum gibt es
  // noch keine Sitze – ehrlich generisch, ein Bot weniger.
  async function takeoverSeat(seat, botLabel) {
    if (!currentRoom || roomBusy) return;
    var takeRoom76 = currentRoom.id;
    setRoomBusy(true);
    try {
      var d = await roomApi('/' + takeRoom76 + '/takeover', 'POST',
        seat != null && seat !== '' ? { seat: seat } : {}); // 121
      if (!currentRoom || currentRoom.id !== takeRoom76) return;
      setRoom(d, true);
      roomMsg('✓ Du hast den Platz von ' + (d.replaced_bot || botLabel || 'einem Bot') +
        ' übernommen – Punkte, ' +
        seatKeepWord(currentRoom && currentRoom.gameType) +
        ' und Spielstand bleiben, das Spiel läuft weiter.');
    } catch (e) {
      if (!currentRoom || currentRoom.id !== takeRoom76) return;
      roomError(e, botLabel ? 'Platz von ' + botLabel + ' übernehmen' : 'Bot-Platz übernehmen');
      pollRoom(); // ehrlich frischen Stand zeigen (Platz evtl. weg)
    }
    finally { setRoomBusy(false); }
  }
  // Snapshot 77: Beitritt/Rollenwechsel/Code/Erstellen wie der
  // Zug (76): Wer waehrend des Sendens per Handy-Zurueck raus
  // geht (Chat -> Raumliste bzw. Liste -> Shell), wird von der
  // Antwort nicht ungefragt wieder in den Raum gezogen. Der
  // Raum bleibt ueber „Letzten Raum wieder öffnen“ erreichbar.
  function entryStale77(prevRoomId, depthAtStart, gen132) {
    // 132: Tab/Hintergrund/App-zu waehrend des Sendens.
    if (gen132 != null &&
        typeof exitGen132 !== 'undefined' &&
        exitGen132 !== gen132) return true;
    return prevRoomId
      ? !currentRoom || String(currentRoom.id) !== String(prevRoomId)
      : backDepth71 < depthAtStart;
  }
  function entryStaleMsg77(roomId) {
    // 129: Antwort kam nach Back/Tabwechsel - Raum sofort
    // verlassen/beenden, kein alter/Doppel-Raum bleibt.
    if (roomId) sendLeave129(roomId, 'stale-entry');
    try {
      if (!roomId || sessionStorage.getItem(
          'flivanto-game-room') === String(roomId))
        sessionStorage.removeItem('flivanto-game-room');
    } catch (e) {} // 134 fremde/neue Marke bleibt
    updateReopenBtn();
    roomMsg('↩️ Zurück zur Raumliste – der Raum wurde verlassen/beendet.');
    loadPublicRooms(true);
  }
  async function joinRoomById(id, mode) {
    if (roomBusy) return;
    // 142 alreadyIn142: gleicher Raum + gleiche Rolle
    // ist kein neuer Beitritt - zweiter Join-POST
    // riskierte Doppel-Mitglied/Server-Konflikt und
    // setzte den Raum zurueck. Rollenwechsel (Modus
    // anders) geht weiter echt durch.
    var alreadyIn142 = currentRoom &&
      String(currentRoom.id) === String(id) && meInRoom() &&
      ((mode === 'spectator') === !!meInRoom().spectator);
    if (alreadyIn142) {
      roomMsg('✓ Du bist schon in diesem Raum.');
      return;
    }
    var prevRoom77 = currentRoom && currentRoom.id;
    var depth77 = backDepth71, gen77 = exitGen132; // 132
    setRoomBusy(true); roomMsg('Beitreten …');
    try {
      // 129 anderer Raum = alten erst verlassen; gleicher
      // Raum (Rollenwechsel) bleibt.
      if (currentRoom && String(currentRoom.id) !== String(id)) {
        if (!(await leaveOldRoom129())) {
          roomMsg('⚠️ Alter Raum konnte nicht verlassen/beendet werden – nicht beigetreten.');
          return;
        }
        prevRoom77 = null;
      }
      if (entryStale77(prevRoom77, depth77, gen77)) {
        entryStaleMsg77(null); return; // 132 gar nicht erst rein
      }
      var d = await roomApi('/' + id + '/join', 'POST',
        { mode: mode, replace_ai: false });
      if (entryStale77(prevRoom77, depth77, gen77)) {
        entryStaleMsg77(d.room && d.room.id); return;
      }
      setRoom(d);
      roomMsg(mode === 'spectator'
        ? '✓ Als Zuschauer drin: zusehen + Chat. Einen Bot-Platz kannst du unten übernehmen.'
        : d.replaced_ai ? '✓ Du hast einen Bot-Platz übernommen – der Bot ist raus, das Spiel läuft weiter.'
        : '✓ Du bist im Raum. Viel Spaß!');
      $('waitingTitle').scrollIntoView && $('waitingRoom').scrollIntoView({ block: 'start' });
    } catch (e) {
      if (!entryStale77(prevRoom77, depth77, gen77))
        roomError(e, 'Beitreten');
    }
    finally { setRoomBusy(false); }
  }
  // 521: Oeffentliche Raeume – nur echte Server-Liste, kein Code
  // in der Liste, Beitritt als Spieler oder Zuschauer.
  // Snapshot 83: Rendern aus dem Cache, damit setRoomBusy die
  // Beitritts-Knoepfe sperren/freigeben kann (Morph statt
  // Neuaufbau, kein Flackern) - waehrend Busy waren sie aktiv
  // und joinRoomById verwarf den Tipp still.
  // 139: Dedupe-Schluessel voll + getrimmt. Vorher
  // seatText123 (64 Zeichen gekuerzt, Leerzeichen
  // blieben): zwei Raeume/Hosts mit gleichem 64er-
  // Praefix verschmolzen (echter Raum verschwand),
  // " 5 "/"Anna " vs 5/"anna" ergaben 2 Raeume
  // desselben Erstellers in der Liste (genau-1 kaputt).
  function roomKey139(r) {
    var id139 = r && cleanText99(r.id).trim();
    return id139 || null;
  }
  function hostKeys139(r) {
    var ks139 = [];
    // 142: Ersteller-Feldvarianten - Liste liefert nur
    // host_username, andere Pfade host_id/creator_id/
    // owner_id/created_by/hostId; gemischt ergab sonst
    // 2 Raeume desselben Erstellers in der Liste.
    [r && r.host_id, r && r.host_user_id,
     r && r.creator_id, r && r.owner_id,
     r && r.created_by, r && r.hostId].forEach(
      function (v139) {
        var t139 = cleanText99(v139).trim();
        if (t139) ks139.push('id:' + t139);
      });
    [r && r.host_username, r && r.creator_username,
     r && r.owner_username].forEach(function (v142) {
      var u142 = cleanText99(v142).trim().toLowerCase();
      if (u142) ks139.push('u:' + u142);
    });
    // Gleicher Raum-Code = derselbe Raum, auch wenn
    // Server ihn doppelt mit anderer ID/ohne Host
    // liefert (genau 1 in der Liste).
    var c139 = cleanText99(r && (r.code || r.join_code)).trim()
      .toUpperCase();
    if (c139) ks139.push('c:' + c139);
    return ks139;
  }
  function renderPublicRooms83() {
    // 132: Anzeige garantiert dedupliziert (Raum-ID), auch
    // wenn der Cache aus einem anderen Pfad Duplikate hat.
    var seenRender132 = Object.create(null);
    var seenHost133 = Object.create(null);
    var rooms = (publicRoomsCache83 || []).filter(
      function (r132) {
        if (!r132 || typeof r132 !== 'object') return false;
        // 133: alte/beendete Raeume auch im Render raus
        // (Cache kann aus anderem Pfad stammen).
        if (r132.status !== 'waiting' &&
            r132.status !== 'playing') return false;
        // 138: erst gueltig, dann dedupe - ein Raum mit
        // fremdem Spiel darf den echten Raum desselben
        // Erstellers nicht blockieren. Alle Host-IDs
        // merken (host_id/host_user_id/Username gemischt
        // ergab sonst 2 Raeume desselben Erstellers).
        if (!isKnownGameType(r132.game_type)) return false;
        var k132 = roomKey139(r132); // 139 voll+getrimmt
        if (!k132) return false;
        if (seenRender132[k132]) return false;
        var hks138 = hostKeys139(r132); // 139
        if (hks138.some(function (h138) {
          return seenHost133[h138]; })) return false;
        seenRender132[k132] = true;
        hks138.forEach(function (h138) {
          seenHost133[h138] = true; });
        return true;
      });
    // Snapshot 100: Riesen-Liste (3000 Raeume = 1,4 MB HTML)
    // fror das Handy ein - erste 100 zeigen, Rest ehrlich
    // als gekuerzt ausweisen (Zaehler im Hinweis bleibt echt).
    var shownRooms100 = rooms.slice(0, 100);
    var totalRooms102 = Math.max(rooms.length, publicRoomsTotal102);
    setHtml($('publicRooms'), shownRooms100.map(function (r) {
      var g = games.find(function (x) { return x.type === canonicalGameType(r.game_type); });
      // Snapshot 97: Zahlen ehrlich klemmen wie normalizeRoom
      // (96) - Strings ergaben String-Addition bei 'voll'
      // ('1'+'2'='12'), kaputte Werte 'x Zuschauer'/NaN.
      var int97 = function (v, min97) {
        var n97 = numOrNull123(v); // 124 Junk wirft nie
        return isFinite(n97) ? Math.min(1000000, Math.max(min97, Math.floor(n97))) : min97;
      };
      var bots = int97(r.ai_fillers, 0);
      var playerCount97 = int97(r.players, 0);
      var maxCount97 = int97(r.max_players, 0);
      var specCount97 = int97(r.spectators, 0);
      // In der Liste kennt der Server nur die Bot-Zahl, nicht
      // welche (Tim/Lisa kann uebernommen sein) – ehrlich zaehlen.
      var botTxt = bots ? ' · 🤖 ' + bots + (bots === 1 ? ' Bot' : ' Bots') + ' (KI)' : '';
      var mine = currentRoom && seatText123(currentRoom.id) === seatText123(r.id); // 128
      var full = maxCount97 > 0 && playerCount97 + bots >= maxCount97;
      // Laufendes Spiel: Einstieg nur ueber Bot-Platz (Server-Regel).
      var canPlay = !mine && (r.status === 'playing' ? bots > 0 : (!full || bots > 0));
      var host99 = capText100(r.host_display_name, 80) ||
        capText100(r.host_username, 80);
      return '<li><span>' + esc(g ? g.icon + ' ' + g.title : r.game_type) +
        (cleanText99(r.title) ? ' · ' + esc(capText100(r.title, 120)) : '') +
        '<br><span class="person inline">' +
        avatarHtml({ name: host99, username: capText100(r.host_username, 80),
          avatar_url: r.host_avatar_url || r.avatar_url }, true) +
        '<span>👤 Host: ' + esc(host99 || '?') + '</span></span>' +
        ' · ' + (r.status === 'playing' ? '🎮 Spiel läuft' : '⏳ Warteraum') +
        ' · ' + playerCount97 + ' Spieler' + botTxt + ' / ' + (maxCount97 || '?') +
        ' Plätze · 👁️ ' + specCount97 + ' Zuschauer' +
        (r.status === 'playing' && bots ? ' · Mitspielen übernimmt einen Bot-Platz'
          : r.status === 'playing' ? ' · läuft ohne Bot, nur Zuschauen'
          : full && bots ? ' · Mitspielen ersetzt einen Bot' : full ? ' · voll, nur Zuschauen' : '') +
        '</span><span class="roombtns">' +
        '<button type="button" class="playbtn" data-join-room="' + esc(cleanText99(r.id).slice(0, 128)) + '" data-join-mode="player"' +
        (canPlay && !roomBusy ? '' : ' disabled') + '>' + (mine ? 'Du bist drin' : 'Mitspielen') + '</button>' +
        '<button type="button" class="detailbtn" data-join-room="' + esc(cleanText99(r.id).slice(0, 128)) + '" data-join-mode="spectator"' +
        (mine || roomBusy ? ' disabled' : '') + '>Zuschauen</button></span></li>';
    }).join('') + (totalRooms102 > shownRooms100.length
      ? '<li>… und ' + (totalRooms102 - shownRooms100.length) +
        ' weitere Räume (Liste gekürzt, damit das Handy nicht hängt).</li>'
      : ''));
    $('publicRooms').querySelectorAll('[data-join-room]').forEach(function (b) {
      b.onclick = function () { return joinRoomById(b.dataset.joinRoom, b.dataset.joinMode); };
    });
  }
  var publicTimer113 = null, publicSig113 = '',
    lastPublicLoad113 = 0;
  function schedulePublic113() {
    if (publicTimer113) clearTimeout(publicTimer113);
    publicTimer113 = setTimeout(function () {
      publicTimer113 = null;
      // 113 automatisch, ohne Knopf: nur sichtbar, nie
      // parallel, 429-Backoff bleibt in loadPublicRooms.
      if (document.hidden || publicBusy77) {
        schedulePublic113(); return;
      }
      loadPublicRooms(true);
    }, Math.max(AUTO113.publicMs, pollWait98()));
  }
  async function loadPublicRooms(quiet113) {
    // Snapshot 77: eigenes Busy (publicBusy77), kein roomBusy -
    // Liste laden sperrt weder Start noch Zug. Zweiter Refresh
    // waehrend des Ladens wird danach einmal nachgeholt.
    if (publicBusy77) { publicRefreshQueued = true; return; }
    // Snapshot 98: im 429-Backoff nicht laden (auch nicht
    // automatisch nach Raumwechsel) - ehrlich sagen, wann.
    if (pollWait98() > 0) {
      // 113: kein manuelles Tippen mehr noetig.
      if (!quiet113 || !publicRoomsLoaded)
        setText($('publicRoomsHint'),
          '⚠️ Zu viele Versuche in kurzer Zeit – bitte ' +
          Math.max(1, Math.ceil(pollWait98() / 1000)) +
          ' s warten, die Liste aktualisiert sich dann automatisch.');
      schedulePublic113();
      return;
    }
    lastPublicLoad113 = Date.now();
    publicBusy77 = true;
    var refreshBtn77 = $('publicRoomsRefresh');
    if (refreshBtn77) {
      refreshBtn77.disabled = true;
      refreshBtn77.setAttribute('aria-busy', 'true');
    }
    if (!quiet113 || !publicRoomsLoaded)
      setText($('publicRoomsHint'),
        'Öffentliche Räume werden automatisch geladen …');
    try {
      var d = await roomApi('', 'GET');
      publicRoomsLoaded = true;
      var seenRoom128 = Object.create(null);
      var seenHost132 = Object.create(null);
      // 132: Neuester Raum zuerst (wenn Zeit da), damit die
      // Dedup den aktuellen statt den Alt-Raum behaelt.
      var rawRooms132 = (Array.isArray(d.rooms)
        ? d.rooms.slice() : []).map(function (r, i132) {
          var t132 = r && (r.created_at || r.createdAt);
          var ms132 = typeof t132 === 'number' ? t132
            : Date.parse(String(t132 || '').replace(' ', 'T'));
          return { r: r, i: i132,
            t: isFinite(ms132) ? ms132 : 0 };
        }).sort(function (a132, b132) {
          return b132.t - a132.t || a132.i - b132.i;
        }).map(function (x132) { return x132.r; });
      var rooms = rawRooms132
        .filter(function (r) { // 128 Dedup nach Raum-ID
          // 138: erst gueltig, dann dedupe. Vorher markierte
          // ein beendeter/fremder/kaputter Raum (neuester
          // zuerst sortiert) den Ersteller als gesehen und
          // der echte offene Raum desselben Erstellers
          // verschwand aus der Liste. Alle Host-IDs merken
          // (gemischte Felder = sonst Doppelraum).
          if (!r || typeof r !== 'object' ||
              !isKnownGameType(r.game_type) ||
              cleanText99(r.id) === '' ||
              (r.status !== 'waiting' &&
               r.status !== 'playing')) return false;
          var k128 = roomKey139(r); // 139 voll+getrimmt
          if (!k128 || seenRoom128[k128]) return false;
          var hks138b = hostKeys139(r); // 139
          if (hks138b.some(function (h138) {
            return seenHost132[h138]; })) return false;
          seenRoom128[k128] = true;
          hks138b.forEach(function (h138) {
            seenHost132[h138] = true; });
          return true;
        });
      // Snapshot 102: Cache deckeln (20000 Raeume blieben
      // sonst im Speicher + jeder Busy-Render filterte
      // alles), Gesamtzahl im Hinweis bleibt echt.
      publicRoomsTotal102 = rooms.length;
      setText($('publicRoomsHint'), (rooms.length
        ? rooms.length + (rooms.length === 1 ? ' öffentlicher Raum' : ' öffentliche Räume') +
          ' (echte Räume vom Server: Mensch ärgere dich nicht / Vier gewinnt / Tic-Tac-Toe / Kniffel / Mau-Mau / Domino / Memory / Quiz' + (d.truncated || rooms.length > 500 ? ', Liste gekürzt' : '') + ').'
        : 'Gerade keine öffentlichen Räume offen (Mensch ärgere dich nicht / Vier gewinnt / Tic-Tac-Toe / Kniffel / Mau-Mau / Domino / Memory / Quiz). Erstelle einen mit Sichtbarkeit „Öffentlich“ oder tritt per Code bei.') +
        ' Die Liste aktualisiert sich automatisch.');
      // 113 Kein Doppel-Render/Animation: identische Liste
      // (Auto-Poll) baut das DOM nicht neu auf.
      var sig113 = JSON.stringify(rooms.slice(0, 500)) + '|' +
        publicRoomsTotal102 + '|' +
        (currentRoom ? currentRoom.id : '') + '|' + roomBusy;
      if (sig113 !== publicSig113 || !publicRoomsCache83) {
        publicSig113 = sig113;
        publicRoomsCache83 = rooms.slice(0, 500); // 83/102
        renderPublicRooms83();
      }
    } catch (e) {
      // 113: Auto-Fehler mit vorhandenem Stand loescht die
      // Liste nicht und spammt keinen neuen Hinweis; ohne
      // Stand ehrlich + automatischer Neuversuch.
      if (!quiet113 || !publicRoomsLoaded)
        setText($('publicRoomsHint'),
          roomErrorText(e, 'Öffentliche Räume laden') +
          ' Neuer Versuch automatisch.');
      if (!publicRoomsLoaded) setHtml($('publicRooms'), '');
    } finally {
      publicBusy77 = false;
      if (refreshBtn77) {
        refreshBtn77.disabled = false;
        refreshBtn77.setAttribute('aria-busy', 'false');
      }
      if (publicRefreshQueued) {
        publicRefreshQueued = false;
        // Snapshot 98: nach 429/Fehler kein Sofort-Retry aus
        // der Queue (das war ein zweiter Request gegen die
        // sperrende Firewall); Erfolg darf einmal nachholen.
        if (pollWait98() === 0) loadPublicRooms();
      }
      schedulePublic113(); // 113 immer automatisch weiter
    }
  }
  // 113: Knopf bleibt nur als Notfall im DOM (CSS versteckt
  // ihn), geladen/aktualisiert wird automatisch ab Start.
  $('publicRoomsRefresh').onclick = function () {
    loadPublicRooms(false);
  };
  loadPublicRooms(true);
  $('roomReopen').onclick = async function () {
    var id = null;
    try { id = sessionStorage.getItem('flivanto-game-room'); } catch (e) {}
    if (!id || roomBusy) return;
    // Snapshot 71: Wer waehrend des Oeffnens Zurueck drueckt
    // (Ebene sinkt), landet nicht doch noch im Raum.
    var depthAtStart71 = backDepth71;
    var gen133 = exitGen132; // 133 Tab/App-zu waehrend GET
    setRoomBusy(true); roomMsg('Letzter Raum wird geöffnet …');
    try {
      var d = await roomApi('/' + id, 'GET');
      if (exitGen132 !== gen133) {
        // 133: waehrend des Oeffnens verlassen -> Raum
        // echt verlassen statt ungefragt wieder rein.
        entryStaleMsg77(id); return;
      }
      if (backDepth71 < depthAtStart71) {
        try { sessionStorage.setItem('flivanto-game-room', String(id)); }
        catch (e3) {}
        updateReopenBtn();
        roomMsg('↩️ Zurück zur Raumliste – der Raum läuft weiter.');
        return;
      }
      setRoom(d);
      roomMsg(currentRoom.myRole
        ? '✓ Raum wieder offen – du bist noch Mitglied.'
        : 'Raum wieder offen, aber du bist kein Mitglied (mehr) – unten kannst du beitreten.');
    } catch (e) {
      if (backDepth71 >= depthAtStart71) {
        try { sessionStorage.removeItem('flivanto-game-room'); } catch (e2) {}
        roomError(e, 'Letzten Raum öffnen');
      }
      updateReopenBtn();
    } finally { setRoomBusy(false); }
  };
  var roomMaxByGame = {};
  function fillRoomMax() {
    var g = games.find(function (x) { return x.type === $('roomGame').value; });
    var sel = $('roomMax');
    if (!g) { sel.innerHTML = ''; return; }
    var prev = roomMaxByGame[g.type];
    var html = '';
    for (var n = g.min; n <= g.max; n++)
      html += '<option value="' + n + '">' + n + ' Spielerplätze</option>';
    setHtml(sel, html);
    // Vier gewinnt + Tic-Tac-Toe: genau 2 Plätze. Mensch ärgere
    // dich nicht + Kniffel + Mau-Mau + Domino + Memory + Quiz: letzte Wahl merken, Standard 4.
    sel.value = prev >= g.min && prev <= g.max ? prev
      : Math.min(g.max, Math.max(g.min, 4));
    roomMaxByGame[g.type] = Number(sel.value);
  }
  function setupRoomFor(type) {
    // Snapshot 83: Knopf ist waehrend Busy deaktiviert; Guard
    // fuer jeden anderen Weg - Formular nicht umstellen,
    // Statusmeldung ("wird erstellt …") bleibt stehen.
    if (roomBusy) return;
    if (games.some(function (g) { return g.type === type; })) $('roomGame').value = type;
    fillRoomMax();
    var g = games.find(function (x) { return x.type === type; });
    roomMsg(g ? 'Raum für ' + g.title + ': Einstellungen prüfen, dann „Raum erstellen“ – oder unten Code eingeben / öffentlichen Raum wählen.' : '');
    var panel = $('roomPanel');
    if (panel.scrollIntoView) panel.scrollIntoView({ behavior: 'smooth', block: 'start' });
    $('roomCreate').focus({ preventScroll: true });
  }
  $('roomGame').innerHTML = games.map(function (g) {
    return '<option value="' + esc(g.type) + '">' + esc(g.icon + ' ' + g.title +
      ' (' + g.min + '–' + g.max + ' Spieler)') + '</option>';
  }).join('');
  if (games.length) $('roomGame').value = games[0].type;
  fillRoomMax();
  $('roomGame').addEventListener('change', fillRoomMax);
  $('roomMax').addEventListener('change', function () {
    roomMaxByGame[$('roomGame').value] = Number(this.value);
  });
  function clearCreateKey133() {
    window.__flivCreateKey128 = null;
    try { sessionStorage.removeItem(
      'flivanto-create-key133'); } catch (e133) {}
  }
  // 142: Ersteller-Mitglied in der GEWUENSCHTEN Rolle.
  // Vorher zaehlte eine Zuschauer-Zeile des Erstellers
  // als Spieler-Mitgliedschaft (kein Heil-Join, Host
  // sass als Zuschauer im eigenen Raum, Start/Chat
  // kaputt) und fehlendes my_user_id loeste immer einen
  // Join aus, auch wenn die Host-Zeile schon da war.
  function creatorMember142(room142, wantSpec142) {
    if (!room142 || !Array.isArray(room142.members))
      return false;
    var me142 = seatText123(room142.my_user_id) != null
      ? seatText123(room142.my_user_id)
      : seatText123(room142.host_id);
    if (me142 == null) return false;
    return room142.members.some(function (m142) {
      return m142 && !m142.is_ai &&
        seatText123(m142.user_id) === me142 &&
        (wantSpec142 ? m142.role === 'spectator'
                     : m142.role !== 'spectator');
    });
  }
  $('roomCreate').onclick = async function () {
    if (!catalogOk) { roomMsg('⚠️ Spiele-Katalog unvollständig – bitte Seite neu laden.'); return; }
    if (roomBusy) return;
    var prevRoom77 = currentRoom && currentRoom.id;
    var depth77 = backDepth71, gen77 = exitGen132; // 132
    // Snapshot 81: Zuschauer-Wahl + KI-Staerke vom Tipp-Zeitpunkt
    // festhalten - sie wurden erst nach dem Erstellen-Request
    // gelesen, Umschalten waehrend des Sendens wechselte die
    // Rolle bzw. die gemeldete Staerke ungefragt.
    var wantSpectator81 = !!$('roomSpectator').checked;
    var strength81 = aiStrength();
    setRoomBusy(true); roomMsg('Raum wird erstellt …');
    try {
      if (!(await leaveOldRoom129())) {
        roomMsg('⚠️ Alter Raum konnte nicht verlassen/beendet werden – kein zweiter Raum erstellt.');
        return;
      }
      prevRoom77 = null; // 129 alter Raum ist weg
      if (entryStale77(prevRoom77, depth77, gen77)) {
        entryStaleMsg77(null); return; // 132 kein Raum im Weg
      }
      var gg = games.find(function (x) { return x.type === $('roomGame').value; });
      // 139: Unbekanntes Spiel nie an Server senden
      // (kaputtes Select ergab sonst Fremd-Raum/400
      // mit haengendem Create-Key).
      if (!gg) { roomMsg('⚠️ Bitte ein Spiel aus der Liste wählen – kein Raum erstellt.'); return; }
      var maxP = Number($('roomMax').value) || gg.max;
      if (!(maxP >= gg.min && maxP <= gg.max))
        maxP = gg.max; // 139 Plaetze immer im Spielbereich
      // 129: client_room_id bleibt bis zum Erfolg stabil -
      // auch wenn nach Timeout Titel/Einstellung geaendert
      // wird (128: Payload-Wechsel = neuer Key = 2. Raum).
      // Erst Erfolg (unten) loescht den Key; Duplicate vom
      // Server = derselbe Raum, Ersteller bleibt Mitglied.
      // 133: Key in sessionStorage (15 Min) - Reload/
      // Timeout waehrend Erstellen verlor den Key und
      // der Retry erstellte einen 2. Raum.
      if (!window.__flivCreateKey128) {
        try {
          var saved133 = JSON.parse(sessionStorage.getItem(
            'flivanto-create-key133') || 'null');
          if (saved133 && saved133.k &&
              Date.now() - saved133.t < 15 * 60 * 1000)
            window.__flivCreateKey128 = String(saved133.k);
        } catch (e133) {}
      }
      if (!window.__flivCreateKey128) {
        window.__flivCreateKey128 = 'r129-' + Date.now().toString(36) + '-' + Math.random().toString(36).slice(2,12);
        try { sessionStorage.setItem(
          'flivanto-create-key133', JSON.stringify(
            { k: window.__flivCreateKey128, t: Date.now() }));
        } catch (e133) {}
      }
      var d = await roomApi('', 'POST', {
        client_room_id: window.__flivCreateKey128,
        game_type: $('roomGame').value,
        title: $('roomTitle').value.trim(),
        visibility: $('roomVisibility').value === 'public' ? 'public' : 'code',
        max_players: maxP,
        // KI fuellt zum Start auf (mind. 2 Plaetze); mehr Bots
        // stellt der Host im Warteraum ein.
        ai_fillers: $('roomAi').value === 'fill' ? Math.max(0, Math.min(maxP - 1, (gg ? gg.min : 2) - 1)) : 0,
        ai_strength: strength81
      });
      if (entryStale77(prevRoom77, depth77, gen77)) {
        // 132: Raum wird verlassen -> Key frei, sonst liefert
        // der naechste Versuch denselben toten Raum zurueck.
        clearCreateKey133();
        entryStaleMsg77(d.room && d.room.id);
        if (publicRoomsLoaded) loadPublicRooms();
        return;
      }
      // 133: alter Key lieferte beendeten Raum zurueck -
      // Key frei, ehrlich neu versuchen statt toter Raum.
      if (d.room && (d.room.status === 'ended' ||
          d.room.status === 'finished')) {
        clearCreateKey133();
        roomMsg('⚠️ Der alte Raum ist beendet – bitte „Raum erstellen“ noch einmal tippen, dann entsteht genau ein neuer Raum.');
        if (publicRoomsLoaded) loadPublicRooms(true);
        return;
      }
      // 142: Antwort ohne Raum/ID ist kein Erfolg -
      // vorher Absturz an currentRoom.code + Key weg
      // (Retry = moeglicher 2. Raum). Key bleibt, Retry
      // liefert denselben einen Raum.
      if (!d.room || d.room.id == null) {
        roomMsg('⚠️ Raum-Antwort unvollständig – bitte „Raum erstellen“ erneut tippen, es entsteht kein zweiter Raum.');
        if (publicRoomsLoaded) loadPublicRooms(true);
        return;
      }
      // 132: Ersteller muss Mitglied sein. Fehlt er in den
      // Mitgliedern (oder fehlt my_user_id), einmal echt
      // beitreten statt nur Host-Etikett ohne Platz.
      if (!wantSpectator81 && d.room && d.room.id != null &&
          !creatorMember142(d.room, false)) {
        try {
          d = await roomApi('/' + d.room.id + '/join', 'POST',
            { mode: 'player', replace_ai: false });
        } catch (e132) {
          if (entryStale77(prevRoom77, depth77, gen77)) {
            clearCreateKey133();
            entryStaleMsg77(d.room && d.room.id); return;
          }
          clearCreateKey133(); // Raum existiert
          setRoom(d);
          roomMsg('✓ Raum erstellt (Code ' + currentRoom.code +
            '), aber deine Mitgliedschaft ging nicht: ' +
            (e132.message || 'Fehler') +
            ' – bitte unten beitreten.');
          return;
        }
        if (entryStale77(prevRoom77, depth77, gen77)) {
          clearCreateKey133();
          entryStaleMsg77(d.room && d.room.id); return;
        }
        // 142: Heil-Join-Antwort erneut pruefen - vorher
        // galt Erfolg, auch wenn der Ersteller danach
        // immer noch kein Spieler-Mitglied war.
        if (!creatorMember142(d.room, false)) {
          clearCreateKey133(); // Raum existiert genau 1x
          setRoom(d);
          roomMsg('✓ Raum erstellt (Code ' + currentRoom.code +
            '), aber du bist noch kein Spieler-Mitglied – bitte unten beitreten.');
          return;
        }
      }
      // 142: schon Zuschauer-Mitglied = kein zweiter
      // Join-POST (Doppel-Mitglied/Doppelraum-Gefahr).
      if (wantSpectator81 && d.room &&
          !creatorMember142(d.room, true)) {
        try {
          d = await roomApi('/' + d.room.id + '/join', 'POST', { mode: 'spectator', replace_ai: false });
        } catch (e2) {
          if (entryStale77(prevRoom77, depth77, gen77)) {
            clearCreateKey133(); // 132
            entryStaleMsg77(d.room && d.room.id); return;
          }
          clearCreateKey133(); // 132 Raum da
          setRoom(d);
          roomMsg('✓ Raum erstellt (Code ' + currentRoom.code + '), aber Zuschauer-Wechsel ging nicht: ' +
            (e2.message || 'Fehler') + ' – du bist gerade Spieler/Host im Raum.');
          return;
        }
        if (entryStale77(prevRoom77, depth77, gen77)) {
          clearCreateKey133(); // 132
          entryStaleMsg77(d.room && d.room.id); return;
        }
        if (!creatorMember142(d.room, true)) {
          clearCreateKey133();
          setRoom(d);
          roomMsg('✓ Raum erstellt (Code ' + currentRoom.code +
            '), aber Zuschauer-Mitgliedschaft fehlt noch – bitte unten beitreten.');
          return;
        }
      }
      clearCreateKey133(); // 129 Erfolg: naechster Raum neuer Key
      setRoom(d);
      roomMsg('✓ Raum erstellt' + (currentRoom.visibility === 'public'
        ? ' und öffentlich in der Liste sichtbar' : '') + '. Code ' + currentRoom.code +
        ' teilen, dann können andere beitreten' +
        (currentRoom.aiFill ? ' – fehlende Plätze füllt die KI (Bot Tim …, Stärke ' + strength81 + ').' : '.'));
      // Oeffentliche Liste laedt setRoom bei Raumwechsel neu (78).
    } catch (e) {
      // 132: Key bleibt bei Netz-/Serverfehler (Retry =
      // derselbe eine Raum), nur Erfolg/Stale loescht ihn.
      // 139: Definitives 4xx (ausser 408/409/429) heisst
      // kein Raum entstanden - Key frei, sonst blockiert
      // der tote Key jeden Retry 15 Min (Reload inklusive)
      // bzw. liefert einen Raum mit alten Einstellungen.
      if (e && e.status >= 400 && e.status < 500 &&
          [408, 409, 429].indexOf(e.status) < 0)
        clearCreateKey133();
      if (!entryStale77(prevRoom77, depth77, gen77))
        roomError(e, 'Raum erstellen');
    }
    finally { setRoomBusy(false); }
  };
  $('roomJoin').onclick = async function () {
    if (roomBusy) return;
    var code = extractCode($('roomCode').value);
    if (!code) {
      roomMsg('⚠️ Bitte den Raum-Code eingeben: genau 6 Zeichen (Buchstaben/Zahlen) – der Einladungs-Link geht auch.');
      $('roomCode').focus(); return;
    }
    $('roomCode').value = code;
    // 142: eigener Raum per Code + gleiche Rolle =
    // schon drin, kein zweiter Join-POST (s. oben).
    if (currentRoom && currentRoom.code === code &&
        meInRoom() &&
        (!!$('roomSpectator').checked ===
          !!meInRoom().spectator)) {
      roomMsg('✓ Du bist schon in diesem Raum (Code ' +
        code + ').');
      return;
    }
    var prevRoom77 = currentRoom && currentRoom.id;
    var depth77 = backDepth71, gen77 = exitGen132; // 132
    setRoomBusy(true); roomMsg('Beitreten …');
    try {
      // 129 anderer Raum per Code = alten erst verlassen
      if (currentRoom && currentRoom.code !== code) {
        if (!(await leaveOldRoom129())) {
          roomMsg('⚠️ Alter Raum konnte nicht verlassen/beendet werden – nicht beigetreten.');
          return;
        }
        prevRoom77 = null;
      }
      if (entryStale77(prevRoom77, depth77, gen77)) {
        entryStaleMsg77(null); return; // 132
      }
      var mode = $('roomSpectator').checked ? 'spectator' : 'player';
      var d = await roomApi('/join', 'POST', { code: code, mode: mode, replace_ai: false });
      if (entryStale77(prevRoom77, depth77, gen77)) {
        entryStaleMsg77(d.room && d.room.id); return;
      }
      setRoom(d);
      roomMsg(mode === 'spectator'
        ? '✓ Als Zuschauer drin: zusehen + Chat. Einen Bot-Platz kannst du unten übernehmen.'
        : d.replaced_ai ? '✓ Du hast einen Bot-Platz übernommen – der Bot ist raus, das Spiel läuft weiter.'
        : '✓ Du bist im Raum. Viel Spaß!');
    } catch (e) {
      if (!entryStale77(prevRoom77, depth77, gen77))
        roomError(e, 'Beitreten');
    }
    finally { setRoomBusy(false); }
  };
  $('roomCode').addEventListener('keydown', function (e) {
    if (e.key === 'Enter' && !e.isComposing && e.keyCode !== 229)
      $('roomJoin').onclick();
  });
  // 153/KI23 Zusatz Regeln/Toolbar: im Raum war das Regeln-
  // Detail per playing-room-CSS versteckt und kein Knopf da -
  // echte Regeln des laufenden Spiels direkt im Raum zeigen.
  $('roomRulesBtn').onclick = function () {
    var box153 = $('roomRules'), btn153 = $('roomRulesBtn');
    if (!currentRoom || !box153) return;
    var open153 = box153.hidden;
    if (open153) {
      var g153 = games.find(function (x) {
        return x.type === currentRoom.gameType; });
      box153.textContent = (g153 ? g153.icon + ' ' + g153.title + ': ' : '') +
        (RULES[currentRoom.gameType] || 'Regel wird im Live erklärt.');
    }
    box153.hidden = !open153;
    btn153.setAttribute('aria-expanded', String(open153));
  };
  /* 153/KI38 12273-12274: Im Spiel waren Spieler-/Zuschauerliste
     (mit Melden/Blockieren) per CSS versteckt. Toggle klappt sie
     kompakt auf, ohne das Feld dauerhaft zu verdraengen. */
  var safetyToggle153 = $('safetyToggle153');
  if (safetyToggle153) safetyToggle153.onclick = function () {
    var box153 = $('waitingRoom');
    var open153 = !!(box153 && box153.classList &&
      box153.classList.toggle('safety-open153'));
    safetyToggle153.setAttribute('aria-expanded', String(open153));
  };
  $('roomLeave').onclick = async function () {
    if (!currentRoom || roomBusy) return;
    var isHost = currentRoom.hostId === roomMeId;
    if (isHost && currentRoom.status !== 'finished' && typeof confirm === 'function' &&
        !confirm('Du bist Host: Verlassen beendet den Raum für alle. Wirklich verlassen?')) return;
    setRoomBusy(true);
    try {
      var inviteLeave84 = pendingInvite83;
      var d = await roomApi('/' + currentRoom.id + '/leave', 'POST', {});
      clearRoom(); // laedt oeffentliche Liste neu (Snapshot 78)
      roomMsg(d.room_ended ? 'Raum verlassen und für alle beendet (du warst Host).' : 'Raum verlassen.');
      // Snapshot 84: gemerkte Einladung steht danach im Formular
      // (clearRoom zeigte sie schon, Verlassen-Meldung dazwischen).
      if (inviteLeave84) showInvite84(inviteLeave84);
    } catch (e) { roomError(e, 'Raum verlassen'); } // ehrlich: noch drin
    finally { setRoomBusy(false); }
  };
  $('roomEnd').onclick = async function () {
    if (!currentRoom || roomBusy) return;
    if (typeof confirm === 'function' && !confirm('Raum für alle beenden?')) return;
    var endRoom76 = currentRoom.id;
    setRoomBusy(true);
    try {
      var d = await roomApi('/' + endRoom76 + '/end', 'POST', {});
      if (!currentRoom || currentRoom.id !== endRoom76) return;
      setRoom(d);
      roomMsg('Raum beendet. Chat bleibt lesbar, neuer Raum geht oben.');
      if (publicRoomsLoaded) loadPublicRooms();
    } catch (e) {
      if (currentRoom && currentRoom.id === endRoom76)
        roomError(e, 'Raum beenden');
    }
    finally { setRoomBusy(false); }
  };
  $('roomRoleSwitch').onclick = async function () {
    if (!currentRoom || roomBusy) return;
    var me = meInRoom();
    var mode = me && !me.spectator ? 'spectator'
      : (!me && currentRoom.status === 'playing') ? 'spectator' : 'player';
    await joinRoomById(currentRoom.id, mode);
  };
  async function setBots(n, strength) {
    if (!currentRoom || roomBusy) return;
    var botRoom76 = currentRoom.id;
    setRoomBusy(true);
    try {
      var d = await roomApi('/' + botRoom76 + '/ai', 'POST',
        { ai_fillers: n, ai_strength: strength || currentRoom.aiStrength || 'normal' });
      if (!currentRoom || currentRoom.id !== botRoom76) return;
      setRoom(d, true);
      // Snapshot 97: echte Bot-Namen aus dem Raum melden -
      // BOT_NAMES.slice(0,n) nahm Tim/Lisa an, auch wenn im
      // Raum laengst Bot Max/Mia sassen (falsche Meldung).
      var realBots97 = (currentRoom.players || [])
        .filter(function (p) { return p.kind === 'ai' && !p.spectator; })
        .map(botName);
      roomMsg(realBots97.length ? '🤖 ' + realBots97.join(', ') +
        ' (KI, Stärke ' + currentRoom.aiStrength +
        ') füllen Plätze – echte Spieler können jeden Bot-Platz übernehmen.'
        : 'Bots entfernt – nur echte Menschen im Raum.');
    } catch (e) {
      if (currentRoom && currentRoom.id === botRoom76) {
        roomError(e, 'KI-Mitspieler einstellen'); renderRoom();
      }
    }
    finally { setRoomBusy(false); }
  }
  $('botPlus').onclick = function () { if (currentRoom) return setBots(currentRoom.aiFillers + 1); };
  $('botMinus').onclick = function () { if (currentRoom) return setBots(Math.max(0, currentRoom.aiFillers - 1)); };
  $('hostAiStrength').addEventListener('change', function () {
    if (currentRoom) setBots(currentRoom.aiFillers, this.value);
  });
  $('roomStart').onclick = async function () {
    if (!currentRoom || roomBusy) return;
    var startRoom76 = currentRoom.id;
    setRoomBusy(true);
    try {
      var d = await roomApi('/' + startRoom76 + '/start', 'POST', {});
      if (!currentRoom || currentRoom.id !== startRoom76) return;
      setRoom(d, true);
      roomMsg('🎮 Spiel gestartet' + (currentRoom.aiFill
        ? ' – fehlende Plätze hat die KI übernommen (Bot-Namen in der Liste).' : '.'));
    } catch (e) {
      if (currentRoom && currentRoom.id === startRoom76)
        roomError(e, 'Spiel starten');
    }
    finally { setRoomBusy(false); }
  };
  $('roomShare').onclick = async function () {
    // Snapshot 84: Doppel-Tipp startete Teilen Nummer 2 (warf,
    // Clipboard-Fallback+"kopiert" bei offenem Blatt); waehrend
    // Busy (Verlassen/Zug) war der Knopf als einziger aktiv.
    if (!currentRoom || !currentRoom.code || roomBusy ||
        roomShareBusy84) return;
    roomShareBusy84 = true;
    $('roomShare').disabled = true;
    // Snapshot 79: Code festhalten - bei Raumwechsel waehrend
    // Teilen/Kopieren darf der Fehler nicht den neuen Code zeigen.
    var shareCode79 = currentRoom.code;
    var link = location.href && location.href.indexOf('http') === 0
      ? location.href.split('#')[0] + '#raum=' + shareCode79 : '';
    var text = '🎮 Spiel mit mir bei Flivanto! Raum-Code: ' + shareCode79 +
      (link ? '\n' + link : '');
    try {
      /*146 Wuerfel/Spiele-Share-Card: echtes Bild mit Spiel
         + Raum-Code (Einladung ist der Zweck), sonst Dialog,
         sonst Text-Fallback unten. */
      try {
        if (window.parent !== window && window.parent.flvShareCard146) {
          var g146 = games.find(function (x) { return currentRoom && x.type === currentRoom.gameType; });
          var gameTitle146 = g146 ? g146.title : 'Flivanto Spiel';
          var r146 = await window.parent.flvShareCard146({ kind: 'spiel', emoji: '🎲',
            title: 'Spiel mit mir bei Flivanto',
            lines: [String(gameTitle146), 'Raum-Code: ' + shareCode79],
            url: link || location.origin + '/' });
          if (r146 === 'downloaded' && currentRoom)
            roomMsg('✓ Spiel-Karte heruntergeladen – bitte selbst senden.');
          return;
        }
      } catch (e146) { /* Dialog/Text-Fallback unten */ }
      if (window.flvShareCard) {
        await window.flvShareCard({ icon: '🎲',
          title: 'Spiele-Raum', text: '🎮 Spiel mit mir bei Flivanto! Raum-Code: ' + shareCode79, url: link || undefined });
        return;
      }
      if (navigator.share) { await navigator.share({ title: 'Flivanto Spiele-Raum', text: text, url: link || undefined }); return; }
      throw new Error('no share');
    } catch (e) {
      if (e && e.name === 'AbortError') return;
      try {
        // Snapshot 97: Fallback auch ohne/abgelehnte
        // Clipboard-API (s. copyText97) statt nur Code zeigen.
        if (!(await copyText97(text))) throw new Error('copy failed');
        // Snapshot 84: nach Verlassen keine Geist-Meldung (und
        // kein Code, s. unten); im anderen Raum bleibt der alte
        // Code erlaubt (Snapshot 79).
        if (currentRoom)
          roomMsg('✓ Einladung kopiert – einfach an deine Mitspieler schicken.');
      } catch (e2) {
        if (currentRoom) roomMsg('Code zum Weitergeben: ' + shareCode79);
      }
    } finally {
      roomShareBusy84 = false;
      if (currentRoom) renderRoom();
      else $('roomShare').disabled = true;
    }
  };
  // 627: Revanche = neuer Raum gleiches Spiel/Einstellungen,
  // ehrlich mit neuem Code (alter Raum bleibt beendet).
  var rematchBtn = $('roomRematch');
  if (rematchBtn) rematchBtn.onclick = function () {
    if (!currentRoom || roomBusy) return;
    // Snapshot 77: Endstand-Ansicht erst verlassen (nur Ansicht,
    // Raum ist beendet). Vorher blieben Formular + Erstellen-
    // Knopf per playing-room-CSS versteckt und der Hinweis
    // zeigte auf einen Knopf, den man nicht sehen konnte.
    var old77 = { gameType: currentRoom.gameType,
      maxPlayers: currentRoom.maxPlayers,
      visibility: currentRoom.visibility, title: currentRoom.title,
      aiFill: currentRoom.aiFill, aiStrength: currentRoom.aiStrength };
    clearRoom();
    $('roomGame').value = old77.gameType;
    fillRoomMax();
    $('roomMax').value = String(Math.min(Number($('roomMax').max || old77.maxPlayers),
      old77.maxPlayers));
    if (!$('roomMax').value) $('roomMax').selectedIndex = $('roomMax').options.length - 1;
    $('roomVisibility').value = old77.visibility === 'public' ? 'public' : 'code';
    $('roomTitle').value = old77.title || '';
    $('roomAi').value = old77.aiFill ? 'fill' : 'off';
    $('roomAiStrength').value = old77.aiStrength === 'leicht' ? 'leicht' : 'normal';
    roomMsg('🔁 Revanche vorbereitet: Einstellungen übernommen – „Raum erstellen“ tippen, ' +
      'dann den neuen Code teilen. Der alte Raum bleibt beendet.');
    var panel = $('roomPanel');
    if (panel.scrollIntoView) panel.scrollIntoView({ behavior: 'smooth', block: 'start' });
    $('roomCreate').focus({ preventScroll: true });
  };
  async function sendChat(preset) {
    var input = $('chatInput');
    // Snapshot 69: Schnellnachricht sendet direkt, ohne einen
    // getippten Entwurf im Eingabefeld zu ueberschreiben.
    var text = (preset != null ? String(preset) : input.value).trim();
    // Snapshot 70: eigenes chatBusy statt roomBusy - Chat und
    // Spielzug blockieren sich nicht mehr gegenseitig.
    if (!currentRoom || !text || chatBusy70) {
      if (currentRoom && !text) roomMsg('Bitte erst eine Nachricht schreiben.');
      return;
    }
    // Snapshot 75: Chat aus = wirklich aus (beendet/Nicht-Mitglied),
    // auch fuer Schnellnachrichten - ehrlich statt Server-Fehler.
    if (currentRoom.status === 'finished') {
      roomMsg('Raum beendet – Chat ist nur noch lesbar.'); return;
    }
    if (!meInRoom()) {
      roomMsg('Erst einem Raum beitreten, dann geht der Spiel-Chat.');
      return;
    }
    // Snapshot 96: Limit wie der Server (500 Zeichen als
    // Codepoints) ehrlich vorher melden statt Server-Fehler.
    if (Array.from(text).length > 500) {
      roomMsg('⚠️ Nachricht zu lang: höchstens 500 Zeichen – bitte kürzen, gesendet wurde nichts.');
      return;
    }
    var chatRoom70 = currentRoom.id;
    chatBusy70 = true; $('chatSend').disabled = true;
    // Snapshot 82: Schnellnachrichten gleich mit sperren -
    // sie blieben aktiv und ihr Tipp wurde hier still
    // verworfen (chatBusy), die Nachricht war weg. Das
    // finally rendert und gibt sie wieder frei.
    document.querySelectorAll('[data-quick]').forEach(function (b) {
      b.disabled = true;
    });
    try {
      var d = await roomApi('/' + chatRoom70 + '/messages', 'POST',
        { body: text,
          client_msg_id: chatClientMsgId96(chatRoom70, text) });
      // Erfolg (auch duplicate): naechster Send neue ID.
      if (pendingChat96 && pendingChat96.text === text &&
          String(pendingChat96.room) === String(chatRoom70))
        pendingChat96 = null;
      // Raum inzwischen verlassen/gewechselt: Nachricht gehoert
      // nicht in den Chat des neuen Raums.
      if (!currentRoom || currentRoom.id !== chatRoom70) return;
      // Snapshot 69: nur leeren, wenn noch genau der gesendete
      // Text drinsteht - wer waehrend des Sendens schon die
      // naechste Nachricht tippt, verliert sie sonst.
      if (preset == null && input.value.trim() === text) input.value = '';
      updateChatCount();
      var sent99 = d.message
        ? normalizeChatMsg99(d.message, roomMeId) : null;
      if (sent99) {
        if (typeof sent99.id === 'number' && sent99.id > chatAfter)
          chatAfter = sent99.id;
        if (!chatMsgs.some(function (x) { return x.key === sent99.key; }))
          chatMsgs.push(sent99);
        renderChat();
      } else pollChat(true); // 113 eigene Nachricht sofort sehen
    } catch (e) {
      if (currentRoom && currentRoom.id === chatRoom70)
        roomError(e, 'Chat-Nachricht senden'); // Entwurf bleibt stehen
    } finally {
      chatBusy70 = false;
      // Snapshot 78: auch im neuen Raum rendern - er wurde mit
      // chatBusy=true gerendert (Senden/Schnellnachrichten aus)
      // und der Poll ohne Aenderung rendert nicht neu, die
      // Sperre bliebe sonst fuer immer. Fokus nur im selben Raum.
      if (currentRoom) renderRoom();
      if (currentRoom && currentRoom.id === chatRoom70) {
        // Snapshot 69: Senden-Knopf war deaktiviert, Fokus fiel auf
        // body (Tastatur zu) - zurueck ins Chat-Feld, wenn moeglich.
        if (meInRoom() && currentRoom.status !== 'finished' &&
            document.activeElement === document.body && !input.disabled)
          input.focus({ preventScroll: true });
      }
    }
  }
  $('chatSend').onclick = function () { sendChat(); };
  // 828: Schnellnachrichten = echte Chat-Nachrichten von dir,
  // nur wenn du Mitglied bist (sendChat prueft das wie gehabt).
  document.querySelectorAll('[data-quick]').forEach(function (b) {
    b.onclick = function () {
      if (!currentRoom || !meInRoom()) {
        roomMsg('Erst einem Raum beitreten, dann geht der Spiel-Chat.');
        return;
      }
      sendChat(b.dataset.quick);
    };
  });
  $('chatInput').addEventListener('keydown', function (e) {
    // Snapshot 69: Enter zum Bestaetigen eines IME-/Vorschlag-
    // Zeichens darf die Nachricht nicht zu frueh absenden.
    if (e.key === 'Enter' && !e.isComposing && e.keyCode !== 229) sendChat();
  });
  $('chatInput').addEventListener('input', updateChatCount);
  // Snapshot 89: Text ODER Sprachnachricht aussuchen +
  // Recorder/Vorschau/Senden verdrahten.
  if ($('chatModeText89')) $('chatModeText89').onclick = function () {
    setChatMode89('text', true);
  };
  if ($('chatModeVoice89')) $('chatModeVoice89').onclick = function () {
    setChatMode89('voice', true);
    if (currentRoom) pollVoice89(currentRoom.id);
  };
  if ($('voiceRecord89')) $('voiceRecord89').onclick = function () {
    if (voice89.recorder) stopVoiceRecording89(false);
    else startVoiceRecording89();
  };
  if ($('voiceCancel89')) $('voiceCancel89').onclick = function () {
    stopVoiceRecording89(true);
    setVoiceStatus89('Aufnahme verworfen – nichts wurde gesendet.', 'info');
  };
  if ($('voiceDiscard89')) $('voiceDiscard89').onclick = function () {
    discardVoicePreview89();
    setVoiceStatus89('Vorschau verworfen – nichts wurde gesendet.', 'info');
  };
  if ($('voiceSend89')) $('voiceSend89').onclick = function () {
    sendVoice89();
  };
  // Snapshot 91: Nur ein Audio gleichzeitig (Chat-Voice und
  // Vorschau sind native Player - ohne das liefen zwei
  // Sprachnachrichten uebereinander), Vorlesen stoppt mit.
  // 'play'/'error' steigen nicht auf: Capture-Phase am
  // Verlauf. Ladefehler ehrlich melden statt totem Player.
  function voicePlay91(e) {
    var a91 = e && e.target;
    if (!a91 || a91.tagName !== 'AUDIO') return;
    pauseVoiceAudios91(a91); stopSpeak91();
  }
  function voiceError91(e) {
    var a91 = e && e.target;
    if (!a91 || a91.tagName !== 'AUDIO') return;
    if (a91.id === 'voicePreviewAudio89') {
      // Verwerfen entfernt src: Fehler ohne Vorschau ist kein
      // echter Ladefehler und darf nichts melden.
      if (voice89.preview)
        setVoiceStatus89('⚠️ Vorschau konnte nicht abgespielt werden – Aufnahme verwerfen und neu aufnehmen. Gesendet wurde nichts.', 'error');
      return;
    }
    roomMsg('⚠️ Sprachnachricht konnte nicht geladen werden – Verbindung prüfen und nochmal auf ▶ tippen.');
  }
  if ($('chatLog') && $('chatLog').addEventListener) {
    $('chatLog').addEventListener('play', voicePlay91, true);
    $('chatLog').addEventListener('error', voiceError91, true);
  }
  if ($('voicePreviewAudio89') &&
      $('voicePreviewAudio89').addEventListener) {
    $('voicePreviewAudio89').addEventListener('play', voicePlay91);
    $('voicePreviewAudio89').addEventListener('error', voiceError91);
  }
  if (!canRecord89())
    setText($('voiceHint89'), '🎙️ Dieses Gerät/der Browser kann hier keine Sprachnachricht aufnehmen. Sprachnachrichten anhören geht trotzdem, Text schreiben geht oben.');
  syncVoiceUi89();
  // Einladungs-Link #raum=CODE: Code eintragen, Beitreten bleibt
  // deine Entscheidung (Zuschauer-Wahl vorher moeglich).
  function applyRoomHash() {
    var code = extractCode(location.hash || '');
    if (code && /^#raum=/.test(location.hash || '')) {
      // Snapshot 83/84: waehrend Busy oder schon in einem Raum
      // nicht Code/Meldung im (versteckten/gesperrten) Formular
      // ueberschreiben - merken, zeigen nach Busy/Verlassen.
      if (roomBusy || currentRoom) { pendingInvite83 = code; return; }
      pendingInvite83 = '';
      showInvite84(code);
    } else {
      // Snapshot 84: Hash weg/anders = gemerkte Einladung weg,
      // sonst wurde sie spaeter veraltet doch noch gezeigt.
      pendingInvite83 = '';
    }
  }
  applyRoomHash();
  window.addEventListener('hashchange', applyRoomHash);
  // Snapshot 93: Animations-Sperren (Mensch-/Kniffel-
  // Wuerfel bis Zug-/Wurfende, Memory-Aufdeckung) laufen
  // per Uhrzeit, ihre Animation/Timer werden im
  // Hintergrund aber gedrosselt/angehalten. Ohne
  // Verlaengerung war die Sperre bei Rueckkehr abgelaufen,
  // waehrend Figur/Wuerfel/Karten sichtbar noch liefen -
  // Wuerfeln vor Zugende bzw. Aufdeckung ungesehen weg.
  // Restzeit ab Hintergrund-Beginn wird angehaengt (nicht
  // die ganze Hintergrunddauer als neue Sperre). Quiz-
  // Timer ist Server-Deadline und wird NICHT verlaengert.
  var hiddenAt93 = 0;
  function extendAnimLocks93() {
    if (!hiddenAt93) return false;
    var delta93 = Date.now() - hiddenAt93, since93 = hiddenAt93;
    hiddenAt93 = 0;
    if (delta93 <= 0) return false;
    var extended93 = false;
    // Snapshot 95: Verlängerung auf die echte Animations-
    // dauer deckeln. Entstand die Sperre erst im Hintergrund
    // (Zug-Antwort kam nach dem App-Wechsel an), haengte
    // "+= ganze Hintergrunddauer" Minuten an eine 1-s-
    // Sperre - Wuerfel/Karten blieben minutenlang zu.
    // Restzeit ab Hintergrund-Beginn, hoechstens die
    // laengste echte Animation je Sperre, ab jetzt.
    function extend95(until95, maxMs95) {
      if (!(until95 > since93)) return until95;
      extended93 = true;
      return Date.now() +
        Math.min(until95 - since93, maxMs95);
    }
    if (typeof ludoRollLockUntil !== 'undefined')
      ludoRollLockUntil = extend95(ludoRollLockUntil, 3000);
    if (typeof kniffelPrev !== 'undefined' && kniffelPrev)
      kniffelPrev.rollLockUntil =
        extend95(kniffelPrev.rollLockUntil, 950);
    if (typeof memoryPrev !== 'undefined' && memoryPrev) {
      memoryPrev.revealUntil = extend95(memoryPrev.revealUntil, 1500);
      Object.keys(memoryPrev.closingUntil || {}).forEach(function (k93) {
        memoryPrev.closingUntil[k93] =
          extend95(memoryPrev.closingUntil[k93], 750);
      });
    }
    return extended93;
  }
  document.addEventListener('visibilitychange', function () {
    if (!document.hidden) {
      // Erst Sperren verlaengern + frisch rendern (Poll ohne
      // Aenderung rendert nicht, Knopf bliebe sonst frei),
      // dann echten Stand pollen.
      if (extendAnimLocks93() && currentRoom) renderRoom();
      if (currentRoom) pollRoom();
    }
    // Snapshot 91: App/Tab versteckt = kein verstecktes
    // Weiterlaufen von Sprachnachricht oder Mikrofon.
    // Snapshot 92: gleiches fuer Vorlesen (Geist-Stimme)
    // und Zieh-Reste (Geist-Zug nach Rueckkehr).
    if (document.hidden) {
      if (!hiddenAt93) hiddenAt93 = Date.now();
      leaveRoomOnExit129('background'); // 129 Hintergrund = raus
      pauseVoiceAudios91();
      stopSpeak91();
      clearDragState92();
      abortVoiceRecording91('die App war im Hintergrund');
    }
  });
  // Selbsttest auf diesem Gerät: genau 8 Spiele (Mensch ärgere
  // dich nicht + Vier gewinnt + Tic-Tac-Toe + Kniffel + Mau-Mau + Domino + Memory + Quiz), Raum-Auswahl,
  // Kreuzbrett-Geometrie (40 Lauf-Felder, 16 Hausplätze, 16
  // Zielfelder), Vier-gewinnt-Logik (7x6, Landereihe,
  // Gewinnlinien, Unentschieden, volle Spalte) und Tic-Tac-Toe-
  // Logik (3x3, alle 8 Gewinn-Linien, Unentschieden, besetztes
  // Feld, Normalisierung, Feld-Aktion). Kein Server-Test.

  // Snapshot 108: Animations-Gate fuer alle 8 Spiele - DOM-
  // CSS-Animationen laufen strikt nacheinander, nie zeitgleich.
  // Startet eine zweite endliche Animation, wird sie pausiert
  // und erst nach Ende/Abbruch der laufenden fortgesetzt (FIFO).
  // Ausnahme: Ziel-Tanz (goalDance109, dauerhaft gewollt) und
  // der 10-s-Countdown (keine CSS-Animation am Spielfeld).
  var animGate109 = { active: null, queue: [] };
  function animGateArm111(anim) {
    // 111: Sicherheitsnetz auch fuer dequeuete Animationen,
    // sonst blockiert ein verpasstes animationend das Gate.
    var timing = anim.effect && anim.effect.getTiming
      ? anim.effect.getTiming() : {};
    var dur = Number(timing.duration) || 0;
    if (dur > 0 && dur < 10000)
      setTimeout(function () {
        if (animGate109.active === anim) {
          animGate109.active = null; animGateNext109();
        }
      }, dur + (Number(timing.delay) || 0) + 600);
  }
  function animGateNext109() {
    if (animGate109.active) return;
    while (animGate109.queue.length) {
      var next = animGate109.queue.shift();
      if (next && next.playState !== 'finished' &&
          next.playState !== 'idle' &&
          !(next.effect && next.effect.target &&
            !next.effect.target.isConnected)) {
        animGate109.active = next;
        try { next.play(); } catch (e) { animGate109.active = null; continue; }
        animGateArm111(next);
        return;
      }
    }
  }
  function installAnimGate109() {
    if (typeof document === 'undefined' || document._animGate109) return;
    document._animGate109 = true;
    document.addEventListener('animationstart', function (e) {
      // 111: Mensch-Queue-CSS laeuft in seinem Queue-Schritt,
      // Gate-Pause wuerde sie in den naechsten Schritt schieben.
      var queueCss111 = ['goalDance109', 'confettiFall',
        'kick106', 'pawnCheer', 'pawnEnter', 'pawnTumble',
        'grabThrow85', 'crackShake85', 'diceShadow106',
        'blitzFlash106', 'tokenEnter'];
      if (!e.animationName ||
          queueCss111.indexOf(e.animationName) >= 0) return;
      var anim = e.animation || null;
      if (!anim && e.target && e.target.getAnimations) {
        var list = e.target.getAnimations();
        for (var i = 0; i < list.length; i++)
          if (list[i].animationName === e.animationName) anim = list[i];
      }
      if (!anim || anim === animGate109.active) return;
      var timing = anim.effect && anim.effect.getTiming
        ? anim.effect.getTiming() : {};
      if (timing.iterations === Infinity) {
        // Endlos-Pulse gibt es in CSS109 nicht mehr; falls doch:
        // pausieren statt parallel laufen lassen.
        try { anim.pause(); } catch (err) {}
        return;
      }
      if (animGate109.active &&
          animGate109.active.playState === 'running') {
        try { anim.pause(); } catch (err2) {}
        animGate109.queue.push(anim);
      } else {
        animGate109.active = anim;
        animGateArm111(anim);
      }
    }, true);
    ['animationend', 'animationcancel'].forEach(function (ev) {
      document.addEventListener(ev, function (e) {
        if ((e.animation && e.animation === animGate109.active) ||
            (animGate109.active && e.animationName &&
             animGate109.active.animationName === e.animationName &&
             animGate109.active.effect &&
             animGate109.active.effect.target === e.target)) {
          animGate109.active = null;
          animGateNext109();
        }
      }, true);
    });
  }
  installAnimGate109();
  function selfTest() {
    var roomSel = $('roomGame');
    var roomOpts = Array.from(roomSel.options || []).map(function (o) { return o.value; });
    if (!roomOpts.length && roomSel.innerHTML)
      roomOpts = Array.from(roomSel.innerHTML.matchAll(/value="([^"]+)"/g)).map(function (m) { return m[1]; });
    function uniq(list) {
      var seen = {};
      return list.every(function (xy) {
        var k = xy[0] + ',' + xy[1];
        if (seen[k]) return false;
        seen[k] = true; return true;
      });
    }
    var homeFields = LUDO_HOME.reduce(function (a, r) { return a.concat(r); }, []);
    var houseSlots = LUDO_HOUSE.reduce(function (a, r) { return a.concat(r); }, []);
    var trackOk = LUDO_TRACK.length === 40 && uniq(LUDO_TRACK) &&
      LUDO_TRACK.every(function (xy, i) {
        var n = LUDO_TRACK[(i + 1) % 40];
        return Math.abs(n[0] - xy[0]) + Math.abs(n[1] - xy[1]) === 1;
      });
    var homeOk = homeFields.length === 16 && uniq(homeFields) &&
      homeFields.every(function (xy) {
        return !LUDO_TRACK.some(function (t) { return t[0] === xy[0] && t[1] === xy[1]; });
      });
    var houseOk = houseSlots.length === 16 && uniq(houseSlots);
    // Snapshot 86: Safe-Punkt je Seite + Start nicht werfbar,
    // Gruppenplaetze je Figur eindeutig, Vorschau zeigt 4 Safe.
    var ludoOk86 = LUDO_SAFE86.length === 4 &&
      [0, 1, 2, 3].every(function (pi86) {
        return ludoSafeKind86(pi86, 5) === 'safe' &&
          ludoSafeKind86(pi86, 0) === 'start' &&
          ludoSafeKind86(pi86, 1) === null &&
          ludoSafeKind86(pi86, -1) === null &&
          ludoSafeKind86(pi86, 40) === null;
      }) &&
      [2, 3, 4, 5, 8, 9, 12, 16].every(function (n86) {
        var seen86 = {};
        for (var i86 = 0; i86 < n86; i86++) {
          var o86 = ludoStackOffset86(n86, i86), k86 = o86[0] + ',' + o86[1];
          if (seen86[k86]) return false;
          seen86[k86] = true;
        }
        return true;
      }) &&
      (ludoPreview().match(/safe85/g) || []).length === 4;
    // Vier gewinnt: Brett-Logik gegen bekannte Faelle pruefen.
    function c4BoardWith(cells) {
      var b = c4EmptyBoard();
      cells.forEach(function (cell) { b[cell[0]][cell[1]] = cell[2]; });
      return b;
    }
    var c4H = c4WinningLine(c4BoardWith([[5,0,0],[5,1,0],[5,2,0],[5,3,0]]));
    var c4V = c4WinningLine(c4BoardWith([[2,6,1],[3,6,1],[4,6,1],[5,6,1]]));
    var c4D = c4WinningLine(c4BoardWith([[5,0,0],[4,1,0],[3,2,0],[2,3,0]]));
    var c4D2 = c4WinningLine(c4BoardWith([[2,0,1],[3,1,1],[4,2,1],[5,3,1]]));
    var c4FullCol = c4BoardWith([[0,3,0],[1,3,1],[2,3,0],[3,3,1],[4,3,0],[5,3,1]]);
    var c4DrawBoard = c4EmptyBoard();
    for (var dr = 0; dr < C4_ROWS; dr++) for (var dc = 0; dc < C4_COLS; dc++)
      c4DrawBoard[dr][dc] = (Math.floor(dc / 2) + dr) % 2;
    var c4Ok = C4_COLS === 7 && C4_ROWS === 6 &&
      c4EmptyBoard().length === 6 &&
      c4EmptyBoard().every(function (row) { return row.length === 7; }) &&
      c4LandingRow(c4EmptyBoard(), 0) === 5 &&
      c4LandingRow(c4BoardWith([[5,2,0],[4,2,1]]), 2) === 3 &&
      c4LandingRow(c4FullCol, 3) === -1 &&
      !!c4H && !!c4V && !!c4D && !!c4D2 &&
      !c4WinningLine(c4BoardWith([[5,0,0],[5,1,0],[5,2,0]])) &&
      c4IsDraw({ draw: true }, c4EmptyBoard(), null) &&
      c4IsDraw({}, c4DrawBoard, c4WinningLine(c4DrawBoard)) ===
        !c4WinningLine(c4DrawBoard) &&
      normalizeC4Board({ players: [{ seat: 'a' }, { seat: 'b' }],
        board: [[null,null,null,null,null,null,null],
          [null,null,null,null,null,null,null],
          [null,null,null,null,null,null,null],
          [null,null,null,null,null,null,null],
          [null,null,null,null,null,null,null],
          ['a','b',null,null,null,null,null]] })[5][0] === 0 &&
      c4ActionForColumn([{ id: 'drop', body: { column: 4 } }], 4).body.column === 4 &&
      c4ActionForColumn([], 6).body.column === 6;
    // Tic-Tac-Toe: Brett-Logik gegen bekannte Faelle pruefen.
    function tttBoardWith(cells) {
      var b = tttEmptyBoard();
      cells.forEach(function (cell) {
        b[Math.floor(cell[0] / 3)][cell[0] % 3] = cell[1];
      });
      return b;
    }
    var tttLinesOk = TTT_LINES.every(function (line) {
      var b = tttBoardWith(line.map(function (cell) { return [cell, 0]; }));
      var w = tttWinningLine(b);
      return !!w && w.length === 3;
    });
    var tttDrawBoard = normalizeTttBoard({ board: 'XOX/XOO/OXX' });
    var tttOk = TTT_SIZE === 3 && TTT_LINES.length === 8 && tttLinesOk &&
      !tttWinningLine(tttBoardWith([[0, 0], [1, 0], [3, 1]])) &&
      tttIsDraw({}, tttDrawBoard, tttWinningLine(tttDrawBoard)) &&
      tttIsDraw({ draw: true }, tttEmptyBoard(), null) &&
      normalizeTttBoard({ players: [{ seat: 'a' }, { seat: 'b' }],
        board: [['a', 'b', null], [null, 'X', null], [null, null, 'O']] })[0][0] === 0 &&
      normalizeTttBoard({ cells: ['X', null, null, null, 'O', null, null, null, null] })[1][1] === 1 &&
      tttLegalCells({}, tttBoardWith([[4, 0]])).length === 8 &&
      tttLegalCells({ legal_cells: [0, 4, 8] }, tttBoardWith([[4, 0]]))
        .join(',') === '0,8' &&
      tttActionForCell([{ id: 'place', body: { cell: 4 } }], 4).body.cell === 4 &&
      tttActionForCell([], 8).body.cell === 8 &&
      tttActionForCell([], 8).body.row === 2 &&
      tttMarks({}, [{ seat: 'a' }, { seat: 'b' }]).join('') === 'XO';
    // Kniffel: Wertung aller Kategorien + Normalisierung + Aktionen.
    var kNorm = normalizeKniffel({ dice: [6, 6, 6, 6, 6], held: [true, true, false, false, false],
      rolls_left: 1, scorecard: { a: { ones: 3, chance: 20 }, b: { kniffel: 50 } } },
      [{ seat: 'a' }, { seat: 'b' }]);
    var kActs = kniffelActions([{ id: 'roll', body: {} },
      { id: 'score', body: { category: 'chance', points: 30 } },
      { id: 'keep', body: { index: 2 } }, { id: 'finish', body: {} }]);
    var kniffelOk = KNIFFEL_CATS.length === 13 &&
      kniffelScore('ones', [1, 1, 3, 4, 6]) === 2 &&
      kniffelScore('sixes', [6, 6, 6, 1, 2]) === 18 &&
      kniffelScore('three_of_a_kind', [4, 4, 4, 1, 6]) === 19 &&
      kniffelScore('three_of_a_kind', [4, 4, 1, 2, 6]) === 0 &&
      kniffelScore('four_of_a_kind', [5, 5, 5, 5, 2]) === 22 &&
      kniffelScore('full_house', [3, 3, 3, 2, 2]) === 25 &&
      kniffelScore('full_house', [3, 3, 3, 3, 2]) === 0 &&
      kniffelScore('full_house', [3, 3, 3, 3, 3]) === 0 &&
      kniffelScore('small_straight', [1, 2, 3, 4, 4]) === 30 &&
      kniffelScore('small_straight', [1, 2, 3, 5, 6]) === 0 &&
      kniffelScore('large_straight', [2, 3, 4, 5, 6]) === 40 &&
      kniffelScore('kniffel', [6, 6, 6, 6, 6]) === 50 &&
      kniffelScore('chance', [1, 2, 3, 4, 6]) === 16 &&
      kniffelBonus({ ones: 3, twos: 6, threes: 9, fours: 12, fives: 15, sixes: 18 }) === 35 &&
      kniffelBonus({ ones: 2, twos: 6, threes: 9, fours: 12, fives: 15, sixes: 18 }) === 0 &&
      kNorm.dice.join(',') === '6,6,6,6,6' && kNorm.held[0] === true &&
      kNorm.rollsLeft === 1 && kNorm.rollsUsed === 2 &&
      kNorm.sheets.a.ones === 3 && kNorm.sheets.b.kniffel === 50 &&
      kNorm.totals.a === 23 && kNorm.totals.b === 50 &&
      !!kActs.roll && !!kActs.scoreByCat.chance && !!kActs.keepByIndex[2] &&
      kActs.others.length === 1 &&
      kniffelCatId('kleine_strasse') === 'small_straight' &&
      kniffelCatId('yahtzee') === 'kniffel' &&
      dice3d(5, false, false, 0).includes(PLAYER_COLORS[0]) &&
      dice3d(5, false, false, 3).includes(PLAYER_COLORS[3]) &&
      pawnHtml(1).includes('pawn-head') && pawnHtml(1).includes(PLAYER_COLORS[1]);
    // Mau-Mau: 32 Karten, Normalisierung, Legal, Aktionen, Wunsch.
    var mauDeck = [];
    MAU_SUITS.forEach(function (s) {
      MAU_RANKS.forEach(function (r) { mauDeck.push(s.id + '-' + r.id); });
    });
    var mauNorm = normalizeMau({ mau_mau: {
        hand: ['herz-7', 'pik-bube', 'karo-ass', 'kaputt'],
        hand_counts: { a: 3, b: 1 }, discard_top: 'herz-10',
        discard_count: 9, draw_count: 15, current_suit: 'herz',
        wished_suit: null, pending_draw: 2, phase: 'play',
        legal_cards: ['herz-7'], can_draw: true, can_pass: false,
        last_move: { seat: 'b', action: 'play_card', card: 'herz-7' } } },
      [{ seat: 'a' }, { seat: 'b' }]);
    var mauWishNorm = normalizeMau({ hand: ['kreuz-9', 'pik-9', 'herz-dame'],
      discard_top: 'karo-bube', current_suit: 'pik', wished_suit: 'pik',
      pending_draw: 0 }, [{ seat: 'a' }, { seat: 'b' }]);
    var mauPlay = mauActionFor([{ id: 'play_card', body: { card: 'pik-bube' } }],
      'play', 'pik-bube', 'herz');
    var mauOk = mauDeck.length === 32 &&
      mauDeck.every(function (id) { return !!mauParseCard(id); }) &&
      new Set(mauDeck).size === 32 &&
      !mauParseCard('herz-6') && !mauParseCard('joker') &&
      mauCardLabel('karo-koenig') === 'Karo König' &&
      mauNorm.hand.length === 3 && mauNorm.counts.a === 3 &&
      mauNorm.counts.b === 1 && mauNorm.discardTop.id === 'herz-10' &&
      mauNorm.drawCount === 15 && mauNorm.pendingDraw === 2 &&
      mauNorm.legalCards.join(',') === 'herz-7' &&
      mauNorm.canDraw === true && mauNorm.canPass === false &&
      mauLegal(mauNorm).join(',') === 'herz-7' &&
      mauWishNorm.effectiveSuit === 'pik' &&
      mauLegal(mauWishNorm).join(',') === 'pik-9' &&
      mauPlay.id === 'play_card' && mauPlay.body.card === 'pik-bube' &&
      mauPlay.body.wish === 'herz' &&
      mauActionFor([], 'draw').id === 'draw_card' &&
      mauActionFor([], 'pass').id === 'pass' &&
      mauCardFace('herz-dame').includes('♥') &&
      mauPreview().includes('pv-mau-fan') &&
      (tableViewMode('mau') === '3d' || tableViewMode('mau') === '2d');
    // Domino: 28 Steine (Doppel-6), Normalisierung, Legal
    // links/rechts, Aktionen, Punkte-Muster, Pasch quer.
    var dominoSet = [];
    for (var da = 0; da <= 6; da++)
      for (var db = da; db <= 6; db++) dominoSet.push(da + '-' + db);
    var dominoNorm = normalizeDomino({ domino: {
        hand: ['2-6', '2-2', 'kaputt', '7-1'],
        hand_counts: { a: 2, b: 1 },
        chain: ['2-5', '5-5', '5-1'], left_end: 2, right_end: 1,
        boneyard_count: 9, phase: 'play',
        legal_moves: [{ tile: '6-2', side: 'left' }],
        can_draw: false, can_pass: false,
        last_move: { seat: 'b', action: 'place_tile', tile: '5-1', side: 'right' } } },
      [{ seat: 'a' }, { seat: 'b' }]);
    var dominoDerived = normalizeDomino({ hand: ['2-6', '1-4', '0-0'],
      chain: ['2-5', '5-5', '5-1'], boneyard_count: 0 },
      [{ seat: 'a' }, { seat: 'b' }]);
    var dominoDerivedLegal = dominoLegalMoves(dominoDerived)
      .map(function (mv) { return mv.tile + ':' + mv.side; }).sort().join(',');
    var dominoPlace = dominoActionFor(
      [{ id: 'place_tile', body: { tile: '2-6', side: 'left' } }],
      'place', '6-2', 'left');
    var dominoOk = dominoSet.length === 28 &&
      dominoSet.every(function (id) { return !!dominoParseTile(id); }) &&
      new Set(dominoSet.map(dominoTileKey)).size === 28 &&
      !dominoParseTile('7-1') && !dominoParseTile('kaputt') &&
      dominoTileLabel('6-4') === '6–4' &&
      dominoTileKey('4-6') === '4-6' && dominoTileKey('6-4') === '4-6' &&
      dominoIsDouble('5-5') && !dominoIsDouble('5-1') &&
      dominoNorm.hand.length === 2 && dominoNorm.counts.a === 2 &&
      dominoNorm.counts.b === 1 && dominoNorm.chain.length === 3 &&
      dominoNorm.leftEnd === 2 && dominoNorm.rightEnd === 1 &&
      dominoNorm.boneyardCount === 9 &&
      dominoLegalMoves(dominoNorm).length === 1 &&
      dominoLegalMoves(dominoNorm)[0].side === 'left' &&
      dominoDerived.leftEnd === 2 && dominoDerived.rightEnd === 1 &&
      dominoDerivedLegal === '1-4:right,2-6:left' &&
      dominoPlace.id === 'place_tile' && dominoPlace.body.tile === '2-6' &&
      dominoPlace.body.side === 'left' &&
      dominoActionFor([], 'place', '2-6', 'right').id === 'place_tile' &&
      dominoActionFor([], 'place', '2-6', 'right').body.side === 'right' &&
      dominoActionFor([], 'draw').id === 'draw_tile' &&
      dominoActionFor([], 'pass').id === 'pass' &&
      (dominoTileHtml('6-6', 'v').match(/<i style=/g) || []).length === 12 &&
      (dominoTileHtml('0-1', 'h').match(/<i style=/g) || []).length === 1 &&
      dominoPreview().includes('pv-domino-chain') &&
      (dominoViewMode === '3d' || dominoViewMode === '2d');
    // Memory: Motive, Normalisierung (verdeckte Motive werden
    // verworfen!), Legal, Aktionen, Flip-Aufbau, Vorschau.
    var memNorm = normalizeMemory({ memory: {
        cards: [
          { index: 0, symbol: 'fuchs', face_up: true },
          { index: 1, symbol: 'stern', face_up: false },
          { index: 2, pair_id: 0, matched: true, owner_seat: 'a' },
          { index: 3, symbol: '🦊', matched: true, owner_seat: 'a' },
          { index: 4, symbol: 'herz' }, { index: 5, symbol: 'herz' }],
        cols: 3, scores: { a: 1, b: 0 }, phase: 'flip',
        legal_cards: [1, 4, 5], pairs_total: 3,
        last_move: { seat: 'a', action: 'flip_card', symbol: 'fuchs' } } },
      [{ seat: 'a' }, { seat: 'b' }]);
    var memDerived = normalizeMemory({ board: [
        { symbol: 'hund', face_up: true }, { symbol: 'katze' },
        { symbol: 'hund' }, { symbol: 'katze' }] },
      [{ seat: 'a' }, { seat: 'b' }]);
    var memFlip = memoryActionFor(
      [{ id: 'flip_card', body: { index: 4 } }], 4);
    var memOk = MEMORY_MOTIFS.length >= 12 &&
      memoryMotif('fuchs').icon === '🦊' &&
      memoryMotif('fox').key === 'fuchs' &&
      memoryMotif(0).key === 'hund' &&
      memoryMotif('pair-2').key === 'fuchs' &&
      memNorm.cards.length === 6 && memNorm.cols === 3 &&
      memNorm.cards[0].motif.key === 'fuchs' &&
      memNorm.cards[1].motif === null &&
      memNorm.cards[2].matched && memNorm.cards[2].motif.key === 'hund' &&
      memNorm.scores.a === 1 && memNorm.scores.b === 0 &&
      memNorm.pairsTotal === 3 && memNorm.pairsFound === 1 &&
      memNorm.pairsLeft === 2 &&
      memoryLegalCards(memNorm).join(',') === '1,4,5' &&
      memoryLegalCards(memDerived).join(',') === '1,2,3' &&
      memDerived.cols === 4 && memDerived.pairsTotal === 2 &&
      memFlip.id === 'flip_card' && memFlip.body.index === 4 &&
      memoryActionFor([], 7).id === 'flip_card' &&
      memoryActionFor([], 7).body.index === 7 &&
      memoryCardHtml(memNorm.cards[1]).indexOf('⭐') < 0 &&
      memoryCardHtml(memNorm.cards[0]).includes('mem-inner open') &&
      memoryCardHtml(memNorm.cards[0]).includes('🦊') &&
      memoryPreview().includes('pv-memory') &&
      (memoryViewMode === '3d' || memoryViewMode === '2d');
    // Quiz: 4 Antworten, Geheimhaltung der richtigen Antwort
    // vor der Aufloesung, Timer, beantwortet-Status, Aktionen.
    var quizNorm = normalizeQuiz({ quiz: {
        question: { id: 'q1', text: 'Hauptstadt von Frankreich?',
          category: 'Geografie',
          answers: ['London', 'Paris', 'Rom', 'Madrid'],
          correct_index: 1 },
        question_index: 2, total_questions: 10, phase: 'answering',
        scores: { a: 300, b: 100 }, correct_counts: { a: 2, b: 1 },
        answered_seats: ['b'], seconds_left: 12,
        time_limit_seconds: 20,
        last_move: { seat: 'b', action: 'answer', answer_index: 0 } } },
      [{ seat: 'a' }, { seat: 'b' }]);
    var quizReveal = normalizeQuiz({ question: {
          text: 'Hauptstadt von Frankreich?',
          options: [{ id: 'x', text: 'London' }, { id: 'y', text: 'Paris' },
            { id: 'z', text: 'Rom' }, { id: 'w', text: 'Madrid' }] },
        phase: 'reveal', correct_index: 1, explanation: 'Paris.',
        player_answers: { a: { answer_index: 1, correct: true, points: 180 },
          b: { answer_index: 0, correct: false, points: 0 } },
        your_answer: 1 },
      [{ seat: 'a' }, { seat: 'b' }]);
    var quizOk = QUIZ_LETTERS.join('') === 'ABCD' &&
      quizNorm.answers.length === 4 &&
      quizNorm.answers[1].text === 'Paris' &&
      quizNorm.questionNumber === 3 && quizNorm.total === 10 &&
      quizNorm.category === 'Geografie' &&
      quizNorm.correctIndex === null && !quizNorm.revealed &&
      quizNorm.scores.a === 300 && quizNorm.correctCounts.b === 1 &&
      quizNorm.answered.b.answered === true &&
      quizNorm.answered.a.answered === false &&
      quizNorm.secondsLeft === 12 && quizNorm.timeLimit === 20 &&
      quizReveal.revealed && quizReveal.correctIndex === 1 &&
      quizReveal.explanation === 'Paris.' &&
      quizReveal.answered.a.correct === true &&
      quizReveal.answered.a.gained === 180 &&
      quizReveal.answered.b.correct === false &&
      quizReveal.yourAnswer === 1 &&
      quizAnswerIndex('C', quizNorm.answers) === 2 &&
      quizAnswerIndex('Paris', quizNorm.answers) === 1 &&
      quizActionFor([{ id: 'answer', body: { answer_index: 2 } }],
        quizNorm.answers[2]).body.answer_index === 2 &&
      quizActionFor([], quizNorm.answers[3]).id === 'answer' &&
      quizActionFor([], quizNorm.answers[3]).body.answer_index === 3 &&
      quizPreview().includes('pv-quiz-answers') &&
      (tableViewMode('quiz') === '3d' || tableViewMode('quiz') === '2d') &&
      (tableViewMode('kniffel') === '3d' ||
        tableViewMode('kniffel') === '2d');
    // Snapshot 106: Werfen-Pflicht-Erkennung (Safe fangfrei),
    // Auto-Pick nie Wurf, Deadline/Auto/Blitz tolerant lesen.
    var ludoSt106 = { players: [{ seat: 'a' }, { seat: 'b' }],
      tokens: { a: [2, -1, 38, 10], b: [35, 5, -1, -1] },
      dice: 3, phase: 'move', turn_seat: 'a' };
    // a Fig1: 2+3=5 absolut 5 = Safe, b Fig2 absolut (10+5)=15
    // kein Treffer; a Fig4: 10+3=13, b Fig1 absolut 45%40=5 nein.
    var ludoSt106b = { players: [{ seat: 'a' }, { seat: 'b' }],
      tokens: { a: [2, 0, -1, -1], b: [32, -1, -1, -1] },
      dice: 3, phase: 'move', turn_seat: 'a' };
    // a Fig1: 2+3=5 Safe (fangfrei), a Fig2: 0+3=3,
    // b Fig1 absolut (10+32)%40=2 - kein Wurf.
    var ludoSt106c = { players: [{ seat: 'a' }, { seat: 'b' }],
      tokens: { a: [0, 20, -1, -1], b: [33, -1, -1, -1] },
      dice: 3, phase: 'move', turn_seat: 'a' };
    // a Fig1: 0+3=3, b Fig1 absolut (10+33)%40=3 = Wurf!
    // a Fig2: 20+3=23 kein Wurf.
    var acts106 = [{ id: 'move', body: { token: 0 } },
      { id: 'move', body: { token: 1 } }];
    var cap106 = ludoCaptureMoves106({}, ludoSt106c, acts106, 'a');
    var all106 = ludoMoveList106({}, ludoSt106c, acts106, 'a');
    var pick106 = ludoAutoPick106(all106);
    var dl106 = ludoDeadline106({ turn_seconds_left: 7,
      turn_time_limit_seconds: 10 }, 1000000);
    var dl106b = ludoDeadline106({}, 1000000);
    var auto106 = ludoAutoInfo106({ move_count: 9,
      last_move: { seat: 'a', token: 0, from: 0, to: -1,
        blitz: true, timeout: true } });
    var auto106b = ludoAutoInfo106({ last_move: { seat: 'a',
      token: 1, from: 2, to: 5 } });
    var ludoOk106 = LUDO_TURN_SECONDS106 === 10 &&
      cap106.length === 1 && cap106[0].token === 0 &&
      cap106[0].captures.length === 1 &&
      cap106[0].captures[0].seat === 'b' &&
      ludoCaptureMoves106({}, ludoSt106b, acts106, 'a').length === 0 &&
      pick106 && pick106.token === 1 && !pick106.captures.length &&
      dl106.server && dl106.limit === 10 &&
      dl106.endsAt === 1007000 && !dl106b.server &&
      dl106b.limit === 10 &&
      auto106 && auto106.kind === 'blitz' && auto106.token === 0 &&
      auto106b === null &&
      dice3d(4, false, false, 0).includes('data-end-x106') &&
      RULES.ludo.includes('Werfen ist Pflicht') &&
      RULES.ludo.includes('10 Sekunden');
    // Snapshot 107: Queue strikt nacheinander (virtuelle Uhr),
    // Plan-Reihenfolge, Wuerfel-Endlage = Server-Wert 1-6.
    var ludoOk107 = false;
    if (mensch3d120) {
      var vt107 = 0, timers107 = [];
      var q107 = mensch3d120.createQueue({
        now: function () { return vt107; },
        schedule: function (fn, ms) {
          var id = { fn: fn, at: vt107 + ms };
          timers107.push(id); return id;
        },
        cancel: function (id) {
          timers107 = timers107.filter(function (t) { return t !== id; });
        }
      });
      var order107 = [];
      ['dice', 'hop', 'kick', 'victim-fly', 'shatter'].forEach(
        function (name107, i107) {
          q107.enqueue(name107, 100 * (i107 + 1), function () {
            order107.push(name107 + '@' + vt107);
          });
        });
      var guard107 = 0;
      while (timers107.length && guard107++ < 50) {
        timers107.sort(function (a, b) { return a.at - b.at; });
        var next107 = timers107.shift();
        vt107 = next107.at;
        next107.fn();
      }
      var plan107t = mensch3d120.planSteps({ dice: true,
        moves: [{ steps: 6 }], captures: 1, cheer: true });
      var planBlitz107 = mensch3d120.planSteps({ blitz: true,
        moves: [{ steps: 3 }] });
      ludoOk107 =
        order107.join(',') ===
          'dice@0,hop@100,kick@300,victim-fly@600,shatter@1000' &&
        !q107.busy() &&
        plan107t.steps.map(function (x) { return x.name; }).join(',') ===
          'dice,hop0,kick,victim-fly0,shatter,cheer' &&
        plan107t.ms === DUR107.dice + 6 * DUR107.hopStep +
          DUR107.kick + DUR107.fly + DUR107.shatter + DUR107.cheer &&
        planBlitz107.steps.map(function (x) { return x.name; }).join(',') ===
          'blitz,blitz-fly,hop0' &&
        // 110: Reduced haelt nur den statischen Riss (700).
        mensch3d120.planSteps({ dice: true, captures: 1,
          reduced: true }).ms === 700 &&
        mensch3d120.boardDice109 === false &&
        [0, 0.4, 0.8, 1.6].every(function (tt108) {
          var pose108 = mensch3d120.goalDancePose(tt108, 1, 0);
          return pose108.bob >= 0 && pose108.bob <= 0.221 &&
            pose108.arm >= 0.49 && pose108.arm <= 1.01;
        }) &&
        Math.abs(mensch3d120.goalDancePose(0.37, 0, 0).bob -
          mensch3d120.goalDancePose(0.37 + Math.PI / 4.2, 0, 0).bob) < 0.001 &&
        RULES.ludo.includes('genau ein passender Würfel') &&
        RULES.ludo.includes('tanzen die ganze Zeit') &&
        typeof mensch3d120.supported() === 'boolean' &&
        RULES.ludo.includes('nacheinander');
    }
    // Snapshot 109: Spruch als letzter Queue-Schritt, lustige
    // Sprueche deterministisch, Wuerfel direkt am Haus.
    var ludoOk109 = false;
    if (mensch3d120) {
      var planFun109 = mensch3d120.planSteps({ dice: true,
        moves: [{ steps: 3 }], captures: 1, cheer: true,
        fun: true });
      var planBlitzFun109 = mensch3d120.planSteps({
        blitz: true, fun: true });
      ludoOk109 =
        planFun109.steps.map(function (x) { return x.name; })
          .join(',') ===
          'dice,hop0,kick,victim-fly0,shatter,cheer,spruch' &&
        planBlitzFun109.steps.map(function (x) { return x.name; })
          .join(',') === 'blitz,blitz-fly,spruch' &&
        mensch3d120.funEvents.length >= 8 &&
        mensch3d120.funEvents.every(function (ev109) {
          var t1 = mensch3d120.pickFun(ev109, 'seed-1');
          return t1.length > 5 &&
            t1 === mensch3d120.pickFun(ev109, 'seed-1');
        }) &&
        RULES.ludo.includes('Brettmitte') &&
        RULES.ludo.includes('Sprüche') &&
        typeof mensch3d120.perf === 'function' &&
        DUR107.spruch > 0;
    }
    // Snapshot 110: Konfetti vor Spruch, Reduced-Spruch
    // 1600, kein Wuerfel-Emoji in Spruechen, mehr Sprueche.
    var ludoOk110 = false;
    if (mensch3d120) {
      var plan110t = mensch3d120.planSteps({ dice: true,
        moves: [{ steps: 2 }], captures: 1, cheer: true,
        confetti: true, fun: true });
      var planRed110 = mensch3d120.planSteps({ captures: 1,
        fun: true, reduced: true });
      ludoOk110 =
        plan110t.steps.map(function (x) { return x.name; })
          .join(',') ===
          'dice,hop0,kick,victim-fly0,shatter,cheer,confetti,spruch' &&
        planRed110.ms === 2300 &&
        mensch3d120.boardDice110 === false &&
        mensch3d120.funEvents.every(function (ev110) {
          for (var si110 = 0; si110 < 24; si110++)
            if (mensch3d120.pickFun(ev110, 's' + si110)
                .indexOf('🎲') >= 0) return false;
          return true;
        });
    }
    // Snapshot 111: Queue clear/Deckel/verspaeteter Timer,
    // Countdown-Hold, kein Brett-Wuerfel, Opfer-Spruch.
    var ludoOk111 = false;
    if (mensch3d120) {
      var vt111 = 0, timers111 = [], done111 = [];
      var q111 = mensch3d120.createQueue({
        now: function () { return vt111; },
        schedule: function (fn, ms) {
          var id = { fn: fn, at: vt111 + ms };
          timers111.push(id); return id; },
        cancel: function (id) {
          timers111 = timers111.filter(function (t) {
            return t !== id; }); }
      });
      q111.enqueue('a', 100, null, function () {
        done111.push('a'); });
      q111.enqueue('b', 100, null, function () {
        done111.push('b'); });
      vt111 = 500; // Timer verspaetet: busy + Restzeit > 0
      var late111 = q111.busy() && q111.remainingMs() > 0;
      q111.clear(); // laufend + wartend: beide onDone
      var clear111 = done111.join(',') === 'a,b' && !q111.busy();
      var plan111 = mensch3d120.planSteps({ dice: true,
        moves: [{ steps: 99 }], captures: 1, cheer: true,
        confetti: true, fun: true });
      ludoOk111 = late111 && clear111 &&
        plan111.steps.map(function (x) { return x.name; })
          .join(',') ===
          'dice,hop0,kick,victim-fly0,shatter,cheer,confetti,spruch' &&
        plan111.ms === DUR107.dice + 6 * DUR107.hopStep +
          DUR107.kick + DUR107.fly + DUR107.shatter +
          DUR107.cheer + DUR107.confetti + DUR107.spruch &&
        mensch3d120.boardDice112 === false &&
        mensch3d120.pickFun('victim', 'x').length > 5 &&
        ludoCountdownLeft111(1000, 5000, 10, 2000) === 10 &&
        ludoCountdownLeft111(12000, 5000, 10, 7000) === 5 &&
        RULES.ludo.includes('Brettmitte') &&
        RULES.ludo.includes('UE5-Look');
    }
    // Snapshot 112: Reihenfolge exakt, Blitz->Flug->Spruch,
    // Roll-Spruch, 10s-Deckel, kein Brett-Wuerfel, 60fps-Ziel.
    var ludoOk112 = false;
    if (mensch3d120) {
      var plan112 = mensch3d120.planSteps({ dice: true,
        moves: [{ steps: 4 }], captures: 1, cheer: true,
        fun: true });
      var blitz112 = mensch3d120.planSteps({ blitz: true,
        fun: true });
      var dl112 = ludoDeadline106({ turn_seconds_left: 30,
        turn_time_limit_seconds: 30 }, 2000000);
      ludoOk112 =
        plan112.steps.map(function (x) { return x.name; })
          .join(',') ===
          'dice,hop0,kick,victim-fly0,shatter,cheer,spruch' &&
        blitz112.steps.map(function (x) { return x.name; })
          .join(',') === 'blitz,blitz-fly,spruch' &&
        mensch3d120.pickFun('roll', 'a').length > 5 &&
        mensch3d120.pickFun('roll', 'a') ===
          mensch3d120.pickFun('roll', 'a') &&
        mensch3d120.boardDice112 === false &&
        dl112.limit === 10 && dl112.endsAt === 2010000 &&
        ludoCountdownLeft111(9000, 5000, 10, 3000) === 10 &&
        games.length === 8;
    }
    // Snapshot 113: Auto-Status quasi live ohne manuell
    // (Intervalle), kein Doppel-Animation (Dedupe zweimal
    // dieselbe Signatur = nur einmal), Reihenfolge exakt,
    // genau ein Wuerfel am Haus, 10s-Deckel, 8 Spiele.
    var ludoOk113 = false;
    if (mensch3d120) {
      var plan113 = mensch3d120.planSteps({ dice: true,
        moves: [{ steps: 3 }], captures: 1, cheer: true,
        fun: true });
      var blitz113 = mensch3d120.planSteps({ blitz: true,
        fun: true });
      var once113 = mensch3d120.createAnimOnce(4);
      var dl113 = ludoDeadline106({ turn_seconds_left: 30,
        turn_time_limit_seconds: 30 }, 3000000);
      ludoOk113 =
        plan113.steps.map(function (x) { return x.name; })
          .join(',') ===
          'dice,hop0,kick,victim-fly0,shatter,cheer,spruch' &&
        blitz113.steps.map(function (x) { return x.name; })
          .join(',') === 'blitz,blitz-fly,spruch' &&
        once113('stand-a') === true &&
        once113('stand-a') === false && // kein Doppel
        once113('stand-b') === true &&
        mensch3d120.boardDice113 === false &&
        autoPollMs113('playing', false) === 1000 &&
        autoPollMs113('waiting', false) === 2500 &&
        autoPollMs113('playing', true) === 5000 &&
        autoPollMs113('finished', false) === 0 &&
        AUTO113.chatMs >= 2000 && AUTO113.publicMs === 4000 && // 132 Liste auto-live 4s
        AUTO113.liveMs === 20000 &&
        dl113.limit === 10 && dl113.endsAt === 3010000 &&
        games.length === 8;
    }
    // Snapshot 114: mensch3d114, genau ein Wuerfel/Haus,
    // Treffer >=56px, Queue-Reihenfolge, Blitz->Flug,
    // Auto-Poll 1,0s quasi live, 10s-Deckel, 8 Spiele.
    var ludoOk114 = false;
    if (mensch3d120) {
      var plan114 = mensch3d120.planSteps({ dice: true,
        moves: [{ steps: 3 }], captures: 1, cheer: true,
        fun: true });
      var blitz114 = mensch3d120.planSteps({ blitz: true,
        fun: true });
      ludoOk114 =
        mensch3d120.version114 === 114 &&
        mensch3d120.boardDice114 === false &&
        mensch3d120.touch114.minPx >= 56 &&
        mensch3d120.touch114.pawnPx >= 56 &&
        mensch3d120.touch114.destPx >= 56 &&
        mensch3d120.touch114.dicePx >= 56 &&
        plan114.steps.map(function (x) { return x.name; })
          .join(',') ===
          'dice,hop0,kick,victim-fly0,shatter,cheer,spruch' &&
        blitz114.steps.map(function (x) { return x.name; })
          .join(',') === 'blitz,blitz-fly,spruch' &&
        autoPollMs113('playing', false) === 1000 &&
        games.length === 8;
    }
    // Snapshot 115: mensch3d117, Queue-Reentrancy,
    // Countdown-Hold, Ziel-Tanz NaN-sicher, 8 Spiele.
    var ludoOk115 = false;
    if (mensch3d120) {
      var plan115 = mensch3d120.planSteps({ dice: true,
        moves: [{ steps: 3 }], captures: 1, cheer: true,
        fun: true });
      var blitz115 = mensch3d120.planSteps({ blitz: true,
        fun: true });
      var pose115 = mensch3d120.goalDancePose(NaN, NaN, NaN);
      var q115 = mensch3d120.createQueue({
        now: function () { return 1000; },
        schedule: function () { return 1; },
        cancel: function () {} });
      var clearOk115 = true;
      try {
        q115.enqueue('dice', 980, function () { q115.clear(); });
      } catch (e115) { clearOk115 = false; }
      ludoOk115 =
        mensch3d120.version115 === 115 &&
        mensch3d120.boardDice115 === false &&
        mensch3d120.touch115.minPx >= 56 &&
        mensch3d120.touch115.pawnPx >= 56 &&
        mensch3d120.touch115.dicePx >= 56 &&
        plan115.steps.map(function (x) { return x.name; })
          .join(',') ===
          'dice,hop0,kick,victim-fly0,shatter,cheer,spruch' &&
        blitz115.steps.map(function (x) { return x.name; })
          .join(',') === 'blitz,blitz-fly,spruch' &&
        isFinite(pose115.bob) && isFinite(pose115.sway) &&
        clearOk115 && !q115.busy() &&
        ludoCountdownLeft111(NaN, 0, 99, 1000) === 10 &&
        ludoCountdownLeft111(1000, 5000, 10, 2000) === 10 &&
        games.length === 8;
    }
    // Snapshot 116: mensch3d117, Queue-Endposen busy,
    // Enter-Hopfen, pickFun-Prototyp, 8 Spiele.
    var ludoOk116 = false;
    if (mensch3d120) {
      var plan116 = mensch3d120.planSteps({ dice: true,
        moves: [{ steps: 3 }], captures: 1, cheer: true,
        fun: true });
      var blitz116 = mensch3d120.planSteps({ blitz: true,
        fun: true });
      var enter116 = mensch3d120.planSteps({
        moves: [{ enter: true, steps: 4 }] });
      var busyDuring116 = false;
      var q116 = mensch3d120.createQueue({
        now: function () { return 1000; },
        schedule: function () { return 1; },
        cancel: function () {} });
      q116.enqueue('dice', 980, function () {}, function () {
        busyDuring116 = q116.busy() &&
          q116.remainingMs() > 0; });
      q116.enqueue('hop', 240, function () {}, function () {});
      q116.clear();
      ludoOk116 =
        mensch3d120.version116 === 116 &&
        mensch3d120.boardDice116 === false &&
        mensch3d120.touch116.minPx >= 56 &&
        mensch3d120.touch116.pawnPx >= 56 &&
        mensch3d120.touch116.destPx >= 56 &&
        mensch3d120.touch116.dicePx >= 56 &&
        plan116.steps.map(function (x) { return x.name; })
          .join(',') ===
          'dice,hop0,kick,victim-fly0,shatter,cheer,spruch' &&
        blitz116.steps.map(function (x) { return x.name; })
          .join(',') === 'blitz,blitz-fly,spruch' &&
        enter116.ms === mensch3d120.DUR.enter +
          3 * mensch3d120.DUR.hopStep &&
        busyDuring116 && !q116.busy() &&
        mensch3d120.pickFun('constructor', 'x').length > 5 &&
        games.length === 8;
    }
    // Snapshot 117: mensch3d117, Hex-Prototyp, Ziel-Tanz
    // riesig, Overflow-Deckel, Countdown-NaN, 8 Spiele.
    var ludoOk117 = false;
    if (mensch3d120) {
      var plan117 = mensch3d120.planSteps({ dice: true,
        moves: [{ steps: 3 }], captures: 1, cheer: true,
        fun: true });
      var blitz117 = mensch3d120.planSteps({ blitz: true,
        fun: true });
      var pose117 = mensch3d120.goalDancePose(1e308, 1e308,
        1e308);
      var q117 = mensch3d120.createQueue({
        now: function () { return 1000; },
        schedule: function () { return 1; },
        cancel: function () {} });
      var ov117 = 0;
      q117.enqueue('dice', 980, function () {}, function () {});
      for (var oi117 = 0; oi117 < 500; oi117++)
        q117.enqueue('x', 10, function () {},
          function () { ov117++; });
      q117.clear();
      // 117: kein Clock-Arm im Selbsttest (wuerde echten
      // Countdown stoppen) - nur reine Rechnung pruefen.
      ludoOk117 =
        mensch3d120.version117 === 117 &&
        mensch3d120.boardDice117 === false &&
        mensch3d120.touch117.minPx >= 56 &&
        mensch3d120.touch117.pawnPx >= 56 &&
        mensch3d120.touch117.destPx >= 56 &&
        mensch3d120.touch117.dicePx >= 56 &&
        plan117.steps.map(function (x) { return x.name; })
          .join(',') ===
          'dice,hop0,kick,victim-fly0,shatter,cheer,spruch' &&
        blitz117.steps.map(function (x) { return x.name; })
          .join(',') === 'blitz,blitz-fly,spruch' &&
        isFinite(pose117.bob) && isFinite(pose117.sway) &&
        isFinite(pose117.arm) &&
        Array.isArray(mensch3d120._test.hexRgb('__proto__')) &&
        mensch3d120._test.hexRgb('constructor')[0] === 1 &&
        mensch3d120.pickFun('constructor', 'x').length > 5 &&
        // 122: Queue-Deckel 64 (KI4, 2 Zuege) + Overflow-
        // onDone-Deckel 32 = max. 96 Endposen, weiter gedeckelt.
        ov117 <= 96 && !q117.busy() &&
        ludoCountdownLeft111(NaN, NaN, NaN, NaN) === 10 &&
        cleanPlayers100(new Array(100000).fill(null)).length === 0 &&
        games.length === 8;
    }
    // Snapshot 118: mensch3d118, Sitz-/Signatur-/Ziel-/
    // Blitz-Validierung, Stapel-Offset, genau 8 Spiele.
    var ludoOk118 = false;
    if (mensch3d120) {
      var plan118 = mensch3d120.planSteps({ dice: true,
        moves: [{ steps: 6 }], captures: 1, cheer: true,
        fun: true });
      var blitz118 = mensch3d120.planSteps({ blitz: true,
        fun: true });
      var st118 = { players: [{ seat: 'a' }, { seat: 'b' }],
        tokens: { a: [40, -1, 10, 0], b: [5, -1, -1, -1] },
        dice: 6, phase: 'move', turn_seat: 'a' };
      var moves118 = ludoMoveList106({}, st118, [
        { id: 'move', body: { token: 0 } },
        { id: 'move', body: { token: 0 } },
        { id: 'move', body: { token: 99 } },
        { id: 'move', body: { token: 2 } }], 'a');
      var auto118 = ludoAutoInfo106({ blitz_move: {
        seat: 'a', token: '2', from: 99, blitz: true },
        move_count: 7 });
      var dl118 = ludoDeadline106({
        turn_deadline_at: String(Date.now() + 5000) },
        Date.now());
      ludoOk118 =
        mensch3d120.version118 === 118 &&
        mensch3d120.boardDice118 === false &&
        mensch3d120.touch118.minPx >= 56 &&
        mensch3d120.touch118.pawnPx >= 56 &&
        mensch3d120.touch118.destPx >= 56 &&
        mensch3d120.touch118.dicePx >= 56 &&
        plan118.steps.map(function (x) { return x.name; })
          .join(',') ===
          'dice,hop0,kick,victim-fly0,shatter,cheer,spruch' &&
        blitz118.steps.map(function (x) { return x.name; })
          .join(',') === 'blitz,blitz-fly,spruch' &&
        Array.isArray(ludoStackOffset86(3, 99)) &&
        pawnHtml(NaN).indexOf('undefined') < 0 &&
        moves118.length === 1 && moves118[0].token === 2 &&
        auto118 && auto118.token === null &&
        auto118.from === null &&
        dl118.server && dl118.limit === 10 &&
        ludoCountdownLeft111(Date.now() + 99999, 0, 99,
          Date.now()) === 10 &&
        games.length === 8;
    }
    // Snapshot 119: mensch3d120, Sitz 0/Deadline/Auto-/
    // Enter-Validierung, Reihenfolge, genau 8 Spiele.
    var ludoOk119 = false;
    if (mensch3d120) {
      var plan119 = mensch3d120.planSteps({ dice: true,
        moves: [{ steps: 6 }], captures: 1, cheer: true,
        fun: true });
      var blitz119 = mensch3d120.planSteps({ blitz: true,
        fun: true });
      var st119 = { players: [{ seat: 'a' }, { seat: 'b' }],
        tokens: { a: [-1, -1, -1, -1], b: [-1, -1, -1, -1] },
        dice: 3, phase: 'move', turn_seat: 'a' };
      var enter119 = ludoMoveList106({}, st119,
        [{ id: 'move', body: { token: 0 } }], 'a');
      st119.dice = 6;
      var enter6_119 = ludoMoveList106({}, st119,
        [{ id: 'move', body: { token: 0 } }], 'a');
      var auto119 = ludoAutoInfo106({ turn_seat: 'b',
        blitz_move: { token: 1, from: 5, blitz: true } });
      var dl119 = ludoDeadline106({ turn_seconds_left: '',
        turn_remaining_ms: '  ' }, 4000000);
      ludoOk119 =
        mensch3d120.version119 === 119 &&
        mensch3d120.boardDice119 === false &&
        mensch3d120.touch119.minPx >= 56 &&
        mensch3d120.touch119.pawnPx >= 56 &&
        mensch3d120.touch119.destPx >= 56 &&
        mensch3d120.touch119.dicePx >= 56 &&
        plan119.steps.map(function (x) { return x.name; })
          .join(',') ===
          'dice,hop0,kick,victim-fly0,shatter,cheer,spruch' &&
        blitz119.steps.map(function (x) { return x.name; })
          .join(',') === 'blitz,blitz-fly,spruch' &&
        mensch3d120.planSteps({ captures: 1, fun: true,
          reduced: true }).ms === 2300 &&
        isFinite(mensch3d120.goalDancePose(2.5, 1, 0).bob) &&
        enter119.length === 0 && enter6_119.length === 1 &&
        auto119 && auto119.seat === null &&
        !dl119.server && dl119.limit === 10 &&
        games.length === 8;
    }
    // Snapshot 120: mensch3d120, Sitz-0-Wuerfel, Geister-
    // Ziel/Blitz, Symbol-sicher, Reihenfolge, genau 8.
    var ludoOk120 = false;
    if (mensch3d120) {
      var plan120 = mensch3d120.planSteps({ dice: true,
        moves: [{ steps: 6 }], captures: 1, cheer: true,
        fun: true });
      var blitz120 = mensch3d120.planSteps({ blitz: true,
        fun: true });
      var symOk120 = true;
      try {
        mensch3d120.planSteps({ moves: [{ steps: Symbol('s') }],
          captures: Symbol('c') });
        mensch3d120.goalDancePose(Symbol('t'), Symbol('i'),
          Symbol('p'));
        mensch3d120.pickFun(Symbol('e'), Symbol('s'));
        mensch3d120.createAnimOnce(Symbol('c'))(Symbol('k'));
        var q120 = mensch3d120.createQueue({
          now: function () { return NaN; },
          schedule: function () { return 1; },
          cancel: function () {} });
        q120.enqueue(Symbol('n'), Symbol('m'),
          function () {}, function () {});
        symOk120 = isFinite(q120.remainingMs());
        q120.clear();
      } catch (e120) { symOk120 = false; }
      ludoOk120 =
        mensch3d120.version120 === 120 &&
        mensch3d120.boardDice120 === false &&
        mensch3d120.touch120.minPx >= 56 &&
        mensch3d120.touch120.pawnPx >= 56 &&
        mensch3d120.touch120.destPx >= 56 &&
        mensch3d120.touch120.dicePx >= 56 &&
        plan120.steps.map(function (x) { return x.name; })
          .join(',') ===
          'dice,hop0,kick,victim-fly0,shatter,cheer,spruch' &&
        blitz120.steps.map(function (x) { return x.name; })
          .join(',') === 'blitz,blitz-fly,spruch' &&
        symOk120 && games.length === 8;
    }
    // Snapshot 121: mensch3d121, Plan-Opfer bis 15,
    // Sitz-0-Normalisierung, Reihenfolge, genau 8.
    var ludoOk121 = false;
    if (mensch3d120) {
      var plan121 = mensch3d120.planSteps({ dice: true,
        moves: [{ steps: 6 }], captures: 15, cheer: true,
        fun: true });
      var blitz121 = mensch3d120.planSteps({ blitz: true,
        fun: true });
      ludoOk121 =
        mensch3d120.version121 === 121 &&
        mensch3d120.boardDice121 === false &&
        mensch3d120.touch121.minPx >= 56 &&
        mensch3d120.touch121.pawnPx >= 56 &&
        mensch3d120.touch121.destPx >= 56 &&
        mensch3d120.touch121.dicePx >= 56 &&
        plan121.steps.filter(function (x) {
          return x.name.indexOf('victim-fly') === 0;
        }).length === 15 &&
        plan121.steps[0].name === 'dice' &&
        plan121.steps[plan121.steps.length - 1].name ===
          'spruch' &&
        blitz121.steps.map(function (x) { return x.name; })
          .join(',') === 'blitz,blitz-fly,spruch' &&
        normalizeRoom({ id: 'r121', game_type: 'ludo',
          my_seat: 0, winner: 0, members: [] }).mySeat ===
          '0' &&
        games.length === 8;
    }
    // Snapshot 122: mensch3d122 + Render-Crash-Regression
    // (last_move ohne Reihe/Bruch, tokens falscher Typ).
    var ludoOk122 = false;
    if (mensch3d120) {
      var plan122 = mensch3d120.planSteps({ dice: true,
        moves: [{ steps: 6 }], captures: 15, cheer: true,
        fun: true });
      var c4Board122 = c4EmptyBoard();
      c4Board122[5][3] = 0;
      ludoOk122 =
        mensch3d120.version122 === 122 &&
        mensch3d120.boardDice122 === false &&
        mensch3d120.touch122.minPx >= 56 &&
        mensch3d120.touch122.pawnPx >= 56 &&
        mensch3d120.touch122.destPx >= 56 &&
        mensch3d120.touch122.dicePx >= 56 &&
        plan122.steps[0].name === 'dice' &&
        plan122.steps[plan122.steps.length - 1].name ===
          'spruch' &&
        JSON.stringify(c4LastMove({ last_move:
          { column: 3 } }, c4Board122)) === '[5,3]' &&
        c4LastMove({ last_move: { row: 0.5, column: 3 } },
          c4Board122) !== null &&
        tttLastMove({ last_move: { column: 1 } },
          tttEmptyBoard()) === null &&
        cleanState100({ tokens: 'x', scores: [] })
          .tokens !== 'x' &&
        games.length === 8;
    }
    // Snapshot 123: mensch3d123 + Proto-Sitz/Junk-Regression
    // (Kniffel lastDice, {toString:0} in Skalaren).
    var ludoOk123 = false;
    if (mensch3d120) {
      var plan123 = mensch3d120.planSteps({ dice: true,
        moves: [{ steps: 6 }], captures: 15, cheer: true,
        fun: true });
      var kProto123 = normalizeKniffel({ dice: [1, 2, 3, 4, 5] },
        [{ seat: 'constructor' }, { seat: '__proto__' }]);
      ludoOk123 =
        mensch3d120.version123 === 123 &&
        mensch3d120.boardDice123 === false &&
        mensch3d120.touch123.minPx >= 56 &&
        mensch3d120.touch123.pawnPx >= 56 &&
        mensch3d120.touch123.destPx >= 56 &&
        mensch3d120.touch123.dicePx >= 56 &&
        plan123.steps[0].name === 'dice' &&
        plan123.steps[plan123.steps.length - 1].name ===
          'spruch' &&
        kProto123.lastDice['constructor'] === undefined &&
        kProto123.lastDice['__proto__'] === undefined &&
        kniffelCatId('constructor') === null &&
        cleanState100({ turn_seat: { toString: 0 },
          phase: { toString: 0 }, move_count: { toString: 0 } })
          .turn_seat === null &&
        games.length === 8;
    }
    // Snapshot 124: mensch3d124 + Lang-Sitz/Queue-Regression
    // (gleicher 64er-Praefix = zwei Spieler, Uhr-Sprung).
    var ludoOk124 = false;
    if (mensch3d120) {
      var plan124 = mensch3d120.planSteps({ dice: true,
        moves: [{ steps: 6 }], captures: 15, cheer: true,
        fun: true });
      var pre124 = 's'.repeat(70);
      var room124 = normalizeRoom({ id: 'r124',
        game_type: 'ludo', my_seat: pre124 + 'BBBB',
        members: [{ seat: pre124 + 'AAAA',
            display_name: 'A' },
          { seat: pre124 + 'BBBB', display_name: 'B' }],
        state: {} });
      var now124 = 100000, timers124 = [];
      var q124 = mensch3d120.createQueue({
        now: function () { return now124; },
        schedule: function (fn) {
          timers124.push(fn); return timers124.length; },
        cancel: function () {} });
      q124.enqueue('dice', 980, function () {}, function () {});
      q124.enqueue('hop', 240, function () {}, function () {});
      now124 -= 3600000; // Uhr springt zurueck
      ludoOk124 =
        mensch3d120.version124 === 124 &&
        mensch3d120.boardDice124 === false &&
        mensch3d120.touch124.minPx >= 56 &&
        mensch3d120.touch124.pawnPx >= 56 &&
        mensch3d120.touch124.destPx >= 56 &&
        mensch3d120.touch124.dicePx >= 56 &&
        plan124.steps[0].name === 'dice' &&
        plan124.steps[plan124.steps.length - 1].name ===
          'spruch' &&
        room124.players.length === 2 &&
        room124.players[0].seat !== room124.players[1].seat &&
        room124.mySeat === room124.players[1].seat &&
        q124.remainingMs() <= 1220 &&
        q124.remainingMs() > 0 &&
        games.length === 8;
      q124.clear();
    }
    // Snapshot 125: mensch3d125 + kompakte Liste +
    // Animations-Reihenfolge exakt (nie zeitgleich).
    var ludoOk125 = false;
    if (mensch3d120) {
      var plan125 = mensch3d120.planSteps({ dice: true,
        moves: [{ steps: 4 }], captures: 1, cheer: true,
        fun: true });
      var blitz125 = mensch3d120.planSteps({ blitz: true,
        fun: true });
      var names125 = plan125.steps.map(function (s) {
        return s.name; }).join(',');
      var grid125 = $('gameGrid') ? $('gameGrid').innerHTML : '';
      ludoOk125 =
        mensch3d120.version125 === 125 &&
        mensch3d120.boardDice125 === false &&
        mensch3d120.touch125.minPx >= 56 &&
        mensch3d120.touch125.pawnPx >= 56 &&
        mensch3d120.touch125.destPx >= 56 &&
        mensch3d120.touch125.dicePx >= 56 &&
        names125 ===
          'dice,hop0,kick,victim-fly0,shatter,cheer,spruch' &&
        blitz125.steps.map(function (s) { return s.name; })
          .join(',') === 'blitz,blitz-fly,spruch' &&
        (grid125.match(/<article class="game"/g) || [])
          .length === 8 &&
        games.length === 8;
    }
    // Snapshot 126: mensch3d128 + Reihenfolge exakt +
    // Blitz-Kette + genau 8 Spiele (nie zeitgleich).
    var ludoOk126 = false;
    if (mensch3d120) {
      var plan126 = mensch3d120.planSteps({ dice: true,
        moves: [{ steps: 6 }], captures: 2, cheer: true,
        fun: true });
      var blitz126 = mensch3d120.planSteps({ blitz: true,
        fun: true });
      ludoOk126 =
        mensch3d120.version126 === 126 &&
        mensch3d120.boardDice126 === false &&
        mensch3d120.touch126.minPx >= 56 &&
        mensch3d120.touch126.pawnPx >= 56 &&
        mensch3d120.touch126.destPx >= 56 &&
        mensch3d120.touch126.dicePx >= 56 &&
        plan126.steps.map(function (s) { return s.name; })
          .join(',') ===
          'dice,hop0,kick,victim-fly0,victim-fly1,shatter,cheer,spruch' &&
        blitz126.steps.map(function (s) { return s.name; })
          .join(',') === 'blitz,blitz-fly,spruch' &&
        games.length === 8;
    }
    // Snapshot 138: mensch3d138 + Zauber-Wuerfel-Plan
    // (1 Mitte, gerade, 720+260=980, Hin+Rueck-Treffer,
    // Knock auf gleiches Feld) + genau 8 Spiele.
    var ludoOk138 = false;
    if (mensch3d120 && mensch3d120.diceRollPlan138) {
      var plan138 = mensch3d120.diceRollPlan138(1, 360);
      var hits138 = mensch3d120.diceHitTimes138(
        plan138, 64.5, 38.5);
      ludoOk138 =
        mensch3d120.version138 === 138 &&
        mensch3d120.appVersion138 === '2027.01.02-134' &&
        mensch3d120.boardDice138 === false &&
        mensch3d120.houseDice138 === false &&
        mensch3d120.dice138.count === 1 &&
        mensch3d120.dice138.position === 'center' &&
        typeof mensch3d120.rollCenterDie138 === 'function' &&
        typeof mensch3d120.knock138 === 'function' &&
        plan138.straight === true && plan138.orbit === false &&
        plan138.travelMs + plan138.settleMs === 980 &&
        plan138.samples[0].x === 50 &&
        plan138.samples[plan138.samples.length - 1].x === 50 &&
        hits138.length === 2 && hits138[0] === 180 &&
        hits138[1] === 540 &&
        mensch3d120.knockPose138(240, 0).lean === 0 &&
        games.length === 8 && catalogOk;
    }
    // Snapshot 141: mensch3d141 + Zauber-Wuerfel-Plan
    // (1 Mitte, gerade, 720+260=980, Hin+Rueck-Treffer,
    // Knock auf gleiches Feld) + genau 8 Spiele.
    var ludoOk141 = false;
    if (mensch3d120 && mensch3d120.diceRollPlan141) {
      var plan141 = mensch3d120.diceRollPlan141(1, 360);
      var hits141 = mensch3d120.diceHitTimes141(
        plan141, 64.5, 38.5);
      ludoOk141 =
        mensch3d120.version141 === 141 &&
        mensch3d120.boardDice141 === false &&
        mensch3d120.houseDice141 === false &&
        mensch3d120.dice141.count === 1 &&
        mensch3d120.dice141.position === 'center' &&
        typeof mensch3d120.rollCenterDie141 === 'function' &&
        typeof mensch3d120.knock141 === 'function' &&
        typeof mensch3d120.cancelDieRoll141 ===
          'function' &&
        plan141.straight === true &&
        plan141.orbit === false &&
        plan141.travelMs + plan141.settleMs === 980 &&
        plan141.samples[0].x === 50 &&
        plan141.samples[plan141.samples.length - 1].x ===
          50 &&
        hits141.length === 2 && hits141[0] === 180 &&
        hits141[1] === 540 &&
        mensch3d120.knockPose141(240, 0).lean === 0 &&
        games.length === 8 && catalogOk;
    }
    // Snapshot 144: mensch3d144 + 143-Aliase voll + Kanon/Hash.
    var ludoOk143 = false;
    if (mensch3d120 && mensch3d120.diceRollPlan144) {
      var plan143 = mensch3d120.diceRollPlan144(1, 360);
      var hits143 = mensch3d120.diceHitTimes144(
        plan143, 64.5, 38.5);
      ludoOk143 =
        mensch3d120.version144 === 144 &&
        mensch3d120.appVersion144 === '2027.01.02-140' &&
        mensch3d120.version143 === 143 &&
        mensch3d120.boardDice144 === false &&
        mensch3d120.houseDice144 === false &&
        mensch3d120.dice144.count === 1 &&
        mensch3d120.dice144.position === 'center' &&
        mensch3d120.turn144.turnMs === 10000 &&
        typeof mensch3d120.rollCenterDie144 ===
          'function' &&
        typeof mensch3d120.knock144 === 'function' &&
        typeof mensch3d120.cancelDieRoll144 ===
          'function' &&
        typeof mensch3d120.rollCenterDie143 ===
          'function' &&
        plan143.straight === true &&
        plan143.orbit === false &&
        plan143.travelMs + plan143.settleMs === 980 &&
        hits143.length === 2 && hits143[0] === 180 &&
        hits143[1] === 540 &&
        canonicalGameType('constructor') ===
          'constructor' &&
        canonicalGameType('tictactoe') ===
          'tic-tac-toe' &&
        parseGameHash('#spiel=maumau') === 'mau-mau' &&
        games.length === 8 && catalogOk;
    }
    // Snapshot 144: mensch3d144 + 143-Aliase repariert.
    var ludoOk144 = false;
    if (mensch3d120 && mensch3d120.diceRollPlan144) {
      var plan144 = mensch3d120.diceRollPlan144(1, 360);
      var hits144 = mensch3d120.diceHitTimes144(
        plan144, 64.5, 38.5);
      var f144 = mensch3d120.diceFaces144;
      ludoOk144 =
        mensch3d120.version144 === 144 &&
        mensch3d120.appVersion144 === '2027.01.02-140' &&
        mensch3d120.boardDice144 === false &&
        mensch3d120.houseDice144 === false &&
        mensch3d120.dice144.count === 1 &&
        mensch3d120.dice144.position === 'center' &&
        mensch3d120.turn144.turnMs === 10000 &&
        mensch3d120.touch144.minPx >= 48 &&
        typeof mensch3d120.rollCenterDie144 ===
          'function' &&
        typeof mensch3d120.rollCenterDie143 ===
          'function' &&
        typeof mensch3d120.knock144 === 'function' &&
        typeof mensch3d120.cancelDieRoll144 ===
          'function' &&
        f144.front + f144.back === 7 &&
        f144.left + f144.right === 7 &&
        f144.top + f144.bottom === 7 &&
        plan144.straight === true &&
        plan144.orbit === false &&
        plan144.travelMs + plan144.settleMs === 980 &&
        plan144.samples[0].x === 50 &&
        plan144.samples[plan144.samples.length - 1].x ===
          50 &&
        hits144.length === 2 && hits144[0] === 180 &&
        hits144[1] === 540 &&
        games.length === 8 && catalogOk;
    }
    // Snapshot 145: mensch3d145 + 144-Aliase + Node-Stubs.
    var ludoOk145 = false;
    if (mensch3d120 && mensch3d120.diceRollPlan145) {
      var plan145 = mensch3d120.diceRollPlan145(1, 360);
      var hits145 = mensch3d120.diceHitTimes145(
        plan145, 64.5, 38.5);
      var f145 = mensch3d120.diceFaces145;
      ludoOk145 =
        mensch3d120.version145 === 145 &&
        mensch3d120.appVersion145 === '2027.01.02-141' &&
        mensch3d120.version144 === 144 &&
        mensch3d120.boardDice145 === false &&
        mensch3d120.houseDice145 === false &&
        mensch3d120.dice145.count === 1 &&
        mensch3d120.dice145.position === 'center' &&
        mensch3d120.turn145.turnMs === 10000 &&
        mensch3d120.touch145.minPx >= 48 &&
        typeof mensch3d120.rollCenterDie145 ===
          'function' &&
        typeof mensch3d120.rollCenterDie144 ===
          'function' &&
        typeof mensch3d120.knock145 === 'function' &&
        typeof mensch3d120.cancelDieRoll145 ===
          'function' &&
        typeof mensch3d120.sync === 'function' &&
        typeof mensch3d120.queueState === 'function' &&
        f145.front + f145.back === 7 &&
        f145.left + f145.right === 7 &&
        f145.top + f145.bottom === 7 &&
        plan145.straight === true &&
        plan145.orbit === false &&
        plan145.travelMs + plan145.settleMs === 980 &&
        plan145.samples[0].x === 50 &&
        plan145.samples[plan145.samples.length - 1].x ===
          50 &&
        hits145.length === 2 && hits145[0] === 180 &&
        hits145[1] === 540 &&
        mensch3d120.knockPose145(240, 0).lean === 0 &&
        games.length === 8 && catalogOk;
    }
    // Snapshot 146: mensch3d146 + 145-Aliase.
    var ludoOk146 = false;
    if (mensch3d120 && mensch3d120.diceRollPlan146) {
      var plan146 = mensch3d120.diceRollPlan146(1, 360);
      ludoOk146 =
        mensch3d120.version146 === 146 &&
        mensch3d120.appVersion146 === '2027.01.02-142' &&
        mensch3d120.version145 === 145 &&
        mensch3d120.boardDice146 === false &&
        mensch3d120.houseDice146 === false &&
        mensch3d120.dice146.count === 1 &&
        mensch3d120.dice146.position === 'center' &&
        mensch3d120.turn146.turnMs === 10000 &&
        mensch3d120.touch146.minPx >= 48 &&
        typeof mensch3d120.rollCenterDie146 === 'function' &&
        typeof mensch3d120.knock146 === 'function' &&
        typeof mensch3d120.cancelDieRoll146 === 'function' &&
        plan146.straight === true && plan146.orbit === false &&
        games.length === 8 && catalogOk;
    }
    // Snapshot 147: mensch3d147 + 146-Aliase.
    // Snapshot 147: mensch3d147 + 146-Aliase, Version -143.
    var ludoOk147 = false;
    if (mensch3d120 && mensch3d120.diceRollPlan147) {
      var plan147 = mensch3d120.diceRollPlan147(1, 360);
      ludoOk147 =
        mensch3d120.version147 === 147 &&
        mensch3d120.appVersion147 === '2027.01.02-143' &&
        mensch3d120.version146 === 146 &&
        mensch3d120.boardDice147 === false &&
        mensch3d120.houseDice147 === false &&
        mensch3d120.dice147.count === 1 &&
        mensch3d120.dice147.position === 'center' &&
        mensch3d120.turn147.turnMs === 10000 &&
        mensch3d120.touch147.minPx >= 48 &&
        mensch3d120.touch147.minPx >= 56 &&
        typeof mensch3d120.rollCenterDie147 === 'function' &&
        typeof mensch3d120.knock147 === 'function' &&
        typeof mensch3d120.cancelDieRoll147 === 'function' &&
        plan147.straight === true && plan147.orbit === false &&
        plan147.travelMs + plan147.settleMs === 980 &&
        games.length === 8 && catalogOk;
    }
    // Snapshot 148: mensch3d152 + 147-Aliase, Version -144.
    var ludoOk148 = false;
    if (mensch3d120 && mensch3d120.diceRollPlan148) {
      var plan148 = mensch3d120.diceRollPlan148(1, 360);
      var hits148 = mensch3d120.diceHitTimes148(plan148, 64.5, 38.5);
      var f148 = mensch3d120.diceFaces148;
      ludoOk148 =
        mensch3d120.version148 === 148 &&
        mensch3d120.appVersion148 === '2027.01.02-144' &&
        mensch3d120.version147 === 147 &&
        mensch3d120.boardDice148 === false &&
        mensch3d120.houseDice148 === false &&
        mensch3d120.dice148.count === 1 &&
        mensch3d120.dice148.position === 'center' &&
        mensch3d120.dice148.straightLine === true &&
        mensch3d120.dice148.orbit === false &&
        mensch3d120.turn148.turnMs === 10000 &&
        mensch3d120.turn148.mustCapture === true &&
        mensch3d120.touch148.minPx >= 56 &&
        typeof mensch3d120.rollCenterDie148 === 'function' &&
        typeof mensch3d120.knock148 === 'function' &&
        typeof mensch3d120.cancelDieRoll148 === 'function' &&
        f148.front + f148.back === 7 &&
        f148.left + f148.right === 7 &&
        f148.top + f148.bottom === 7 &&
        plan148.straight === true && plan148.orbit === false &&
        plan148.travelMs + plan148.settleMs === 980 &&
        plan148.samples[0].x === 50 &&
        plan148.samples[plan148.samples.length - 1].x === 50 &&
        hits148.length === 2 && hits148[0] === 180 && hits148[1] === 540 &&
        mensch3d120.knockPose148(240, 0).lean === 0 &&
        games.length === 8 && catalogOk;
    }
    // Snapshot 149: mensch3d152 + 148-Aliase, Version -145.
    var ludoOk149 = false;
    if (mensch3d120 && mensch3d120.diceRollPlan149) {
      var plan149 = mensch3d120.diceRollPlan149(1, 360);
      var hits149 = mensch3d120.diceHitTimes149(plan149, 64.5, 38.5);
      var f149 = mensch3d120.diceFaces149;
      ludoOk149 =
        mensch3d120.version149 === 149 &&
        mensch3d120.appVersion150 === '2027.01.02-151' &&
        mensch3d120.version148 === 148 &&
        mensch3d120.boardDice149 === false &&
        mensch3d120.houseDice149 === false &&
        mensch3d120.dice149.count === 1 &&
        mensch3d120.dice149.position === 'center' &&
        mensch3d120.dice149.straightLine === true &&
        mensch3d120.dice149.orbit === false &&
        mensch3d120.turn149.turnMs === 10000 &&
        mensch3d120.turn149.mustCapture === true &&
        mensch3d120.touch149.minPx >= 56 &&
        typeof mensch3d120.rollCenterDie149 === 'function' &&
        typeof mensch3d120.knock149 === 'function' &&
        typeof mensch3d120.cancelDieRoll149 === 'function' &&
        f149.front + f149.back === 7 &&
        f149.left + f149.right === 7 &&
        f149.top + f149.bottom === 7 &&
        plan149.straight === true && plan149.orbit === false &&
        plan149.travelMs + plan149.settleMs === 980 &&
        plan149.samples[0].x === 50 &&
        plan149.samples[plan149.samples.length - 1].x === 50 &&
        hits149.length === 2 && hits149[0] === 180 && hits149[1] === 540 &&
        mensch3d120.knockPose149(240, 0).lean === 0 &&
        games.length === 8 && catalogOk;
    }
    // Snapshot 155/KI17 (13061-13070): Sequenz-Regressionen.
    var ludoOk155 = false;
    if (mensch3d120) {
      var plan155 = mensch3d120.planSteps({ dice: true,
        moves: [{ steps: 6 }], captures: 16, cheer: true,
        fun: true });
      var prevTok155 = prevTokens, prevWin155 = ludoWinnerSeat107;
      prevTokens = { 'a:0': 10, 'b:0': 20 };
      var ch155 = ludoChanges107({ players: [{ seat: 'a' },
          { seat: 'b' }], tokens: { a: [10], b: [-1] },
        last_move: { seat: 'a', token: 0 } }, null);
      prevTokens = { 'a:0': -1 };
      var played155 = ludoPlan107(
        { id: 'r155', status: 'playing' },
        { players: [{ seat: 'a' }], tokens: { a: [-1] },
          move_count: 7 },
        { justRolledSeat: null, bySeat: {} },
        { seat: 'a', token: 0, pi: 0, from: 10,
          _played155: true });
      prevTokens = prevTok155; ludoWinnerSeat107 = prevWin155;
      ludoOk155 =
        plan155.steps.filter(function (x) {
          return x.name.indexOf('victim-fly') === 0;
        }).length === 16 &&
        plan155.steps.map(function (x) { return x.name; })
          .join(',') === 'dice,hop0,kick,' +
            'victim-fly0,victim-fly1,victim-fly2,victim-fly3,' +
            'victim-fly4,victim-fly5,victim-fly6,victim-fly7,' +
            'victim-fly8,victim-fly9,victim-fly10,' +
            'victim-fly11,victim-fly12,victim-fly13,' +
            'victim-fly14,victim-fly15,shatter,cheer,spruch' &&
        ch155.attacker155 && ch155.attacker155.seat === 'a' &&
        ch155.attacker155.ti === 0 && ch155.moves.length === 0 &&
        ch155.victims.length === 1 &&
        played155.ms === 0 && !played155.fun109 &&
        withReduced155(true, function () {
          return reducedMotion(); }) === true &&
        withReduced155(false, function () {
          return reducedMotion(); }) === false &&
        JSON.stringify(tokenDomPct155(
          { style: { left: '12.5%', top: '87.5%' } })) ===
          '[12.5,87.5]' &&
        tokenDomPct155({ style: { left: 'x', top: '1%' } }) ===
          null &&
        LUDO_TURN_SECONDS106 === 10 && games.length === 8;
    }
    var ok = catalogOk && games.length === 8 && ludoOk155 && ludoOk149 && ludoOk148 && ludoOk147 && ludoOk146 && ludoOk145 &&
      ludoOk144 &&
      ludoOk143 &&
      ludoOk141 &&
      ludoOk138 &&
      ludoOk106 && ludoOk107 &&
      ludoOk109 && ludoOk110 && ludoOk111 && ludoOk112 &&
      ludoOk113 && ludoOk114 && ludoOk115 && ludoOk116 &&
      ludoOk117 && ludoOk118 && ludoOk119 && ludoOk120 &&
      ludoOk121 && ludoOk122 && ludoOk123 && ludoOk124 &&
      ludoOk125 && ludoOk126 &&
      games[0].type === 'ludo' && games[1].type === 'vier-gewinnt' &&
      games[2].type === 'tic-tac-toe' && games[3].type === 'kniffel' &&
      games[4].type === 'mau-mau' && games[5].type === 'domino' &&
      games[6].type === 'memory' && games[7].type === 'quiz' &&
      roomOpts.length === 8 && roomOpts[0] === 'ludo' &&
      roomOpts[1] === 'vier-gewinnt' && roomOpts[2] === 'tic-tac-toe' &&
      roomOpts[3] === 'kniffel' && roomOpts[4] === 'mau-mau' &&
      roomOpts[5] === 'domino' && roomOpts[6] === 'memory' &&
      roomOpts[7] === 'quiz' &&
      trackOk && homeOk && houseOk && ludoOk86 && c4Ok && tttOk && kniffelOk && mauOk &&
      dominoOk && memOk && quizOk;
    return { ok: ok, count: games.length, roomOptions: roomOpts,
      track: LUDO_TRACK.length, home: homeFields.length, house: houseSlots.length,
      trackOk: trackOk, homeOk: homeOk, houseOk: houseOk, ludoOk86: ludoOk86,
      ludoOk155: ludoOk155,
      ludoOk149: ludoOk149, ludoOk148: ludoOk148,
      ludoOk147: ludoOk147, ludoOk146: ludoOk146,
      ludoOk106: ludoOk106, ludoOk107: ludoOk107, ludoOk109: ludoOk109,
      ludoOk110: ludoOk110, ludoOk111: ludoOk111,
      ludoOk112: ludoOk112, ludoOk113: ludoOk113,
      ludoOk114: ludoOk114, ludoOk115: ludoOk115,
      ludoOk116: ludoOk116, ludoOk117: ludoOk117,
      ludoOk118: ludoOk118, ludoOk119: ludoOk119,
      ludoOk120: ludoOk120, ludoOk121: ludoOk121,
      ludoOk122: ludoOk122, ludoOk123: ludoOk123,
      ludoOk124: ludoOk124, ludoOk125: ludoOk125,
      ludoOk126: ludoOk126, ludoOk138: ludoOk138,
      ludoOk145: ludoOk145, ludoOk144: ludoOk144,
      ludoOk143: ludoOk143, ludoOk141: ludoOk141,
      webgl107: mensch3d120 ? mensch3d120.supported() : false,
      turnSeconds106: LUDO_TURN_SECONDS106, c4Ok: c4Ok,
      c4Cols: C4_COLS, c4Rows: C4_ROWS, tttOk: tttOk, tttSize: TTT_SIZE,
      kniffelOk: kniffelOk, kniffelCats: KNIFFEL_CATS.length,
      mauOk: mauOk, mauCards: mauDeck.length,
      dominoOk: dominoOk, dominoTiles: dominoSet.length,
      memoryOk: memOk, memoryMotifs: MEMORY_MOTIFS.length,
      quizOk: quizOk, quizAnswers: quizNorm.answers.length,
      ludoView: ludoViewMode, boardView: boardViewMode, dominoView: dominoViewMode,
      memoryView: memoryViewMode, mauView: tableViewMode('mau'),
      kniffelView: tableViewMode('kniffel'),
      quizView: tableViewMode('quiz') };
  }
  window.FLIVANTO_GAMES_ROOM.selfTest = selfTest;
  var selfBtn = $('selfTest');
  if (selfBtn) selfBtn.onclick = function () {
    var r = selfTest(), out = $('selfTestResult');
    if (!out) return;
    out.textContent = r.ok
      ? '✅ Selbsttest auf diesem Gerät: 8 Spiele (Mensch ärgere dich nicht + Vier gewinnt + Tic-Tac-Toe + Kniffel + Mau-Mau + Domino + Memory + Quiz), ' +
        'alle im Raum wählbar, Kreuzbrett ok (40 Lauf-Felder, 16 Hausplätze, 16 Zielfelder, ' +
        '3D/2D von oben, leuchtender Würfel in der Brettmitte, Figuren-Sprüche, Ziel-Tanz, 3D-Figuren, ' +
        '10-s-Countdown, Werfen-Pflicht, Auto-Systemzug/Blitz), ' +
        'Vier-gewinnt-Brett ok (7 × 6, Gewinnlinien, Unentschieden), ' +
        'Tic-Tac-Toe-Brett ok (3 × 3, X/O, Gewinn-Linien, Unentschieden), ' +
        'Kniffel ok (5 Würfel, 3 Würfe, 13 Kategorien, Bonus, 2D/3D von oben), ' +
        'Mau-Mau ok (32 Karten, Wunschfarbe, 7er-Strafe, 2D/3D von oben), ' +
        'Domino ok (28 Steine, Kette, links/rechts anlegen, 2D/3D von oben), ' +
        'Memory ok (verdeckte Karten, Paare + Punkte, Flip, 2D/3D von oben), ' +
        'Quiz ok (4 Antworten, Timer, Punkte, Auflösung, 2D/3D von oben). ' +
        'Echte Räume/Bots prüft erst der Server beim Erstellen.'
      : '⚠️ Selbsttest: ' + r.count + ' Spiel(e), Raum-Auswahl: ' +
        (r.roomOptions.join(', ') || 'leer') + ', Kreuzbrett: ' + r.track + ' Lauf-Felder, ' +
        r.house + ' Hausplätze, ' + r.home + ' Zielfelder, Vier gewinnt ' +
        (r.c4Ok ? 'ok' : 'fehlerhaft') + ', Tic-Tac-Toe ' +
        (r.tttOk ? 'ok' : 'fehlerhaft') + ', Kniffel ' +
        (r.kniffelOk ? 'ok' : 'fehlerhaft') + ', Mau-Mau ' +
        (r.mauOk ? 'ok' : 'fehlerhaft') + ', Domino ' +
        (r.dominoOk ? 'ok' : 'fehlerhaft') + ', Memory ' +
        (r.memoryOk ? 'ok' : 'fehlerhaft') + ', Quiz ' +
        (r.quizOk ? 'ok' : 'fehlerhaft') + ' – bitte Seite neu laden.';
  };
  if (!catalogOk) { $('roomCreate').disabled = true; $('roomJoin').disabled = true; }
  renderRoom(); // Warteraum erst zeigen, wenn der Server einen Raum bestaetigt
  updateReopenBtn();


  // Test-Haken fürs Skript.
  window.FLIVANTO_GAMES_ROOM.botNames = BOT_NAMES;
  window.FLIVANTO_GAMES_ROOM.displayName = displayName;
  window.FLIVANTO_GAMES_ROOM.aiStrength = aiStrength;
  window.FLIVANTO_GAMES_ROOM.room = {
    extractCode: extractCode, normalizeRoom: normalizeRoom,
    takeoverSeat: takeoverSeat, sendGameAction: sendGameAction,
    roomErrorText: roomErrorText, loadPublicRooms: loadPublicRooms,
    setRoom: setRoom, clearRoom: clearRoom,
    pollRoom: pollRoom, pollChat: pollChat, // Snapshot 98
    auto113: { intervals: AUTO113, pollMs: autoPollMs113,
      animOnceSize: function () {
        return ludoAnimOnce113.size(); } },
    poll98: function () { return { streak: poll98.streak,
      waitMs: pollWait98(), inFlight: poll98.inFlight,
      chatInFlight: poll98.chatInFlight }; },
    state: function () { return { room: currentRoom, meId: roomMeId, chatAfter: chatAfter, chat: chatMsgs }; }
  };
  // Snapshot 71 Test-Haken: Zurueck-Stapel (Ebenen, Tiefe,
  // Chat offen/zu) und dieselben Wege wie Handy-Zurueck.
  window.FLIVANTO_GAMES_ROOM.back71 = {
    stack: function () {
      return backStack71.map(function (it) { return it.level; });
    },
    depth: function () { return backDepth71; },
    chatOpen: function () { return chatOpen71; },
    push: backPush71, remove: backRemove71, pop: backPop71,
    shellMessage: backShellMessage71, inShell: inShell71,
    init: backInit71, setChatOpen: setChatOpen71,
    openDetail: function (type) {
      var g = games.find(function (x) { return x.type === type; });
      if (g) openDetail(g, 'detailClose', true);
    },
    closeDetail: function () { closeDetail(false); }
  };
  window.FLIVANTO_GAMES_ROOM.connect4 = { cols: C4_COLS, rows: C4_ROWS,
    colors: C4_COLORS, names: C4_NAMES, emptyBoard: c4EmptyBoard,
    normalizeBoard: normalizeC4Board, landingRow: c4LandingRow,
    winningLine: c4WinningLine, normalizeWinLine: normalizeC4WinLine,
    isDraw: c4IsDraw, lastMove: c4LastMove,
    actionForColumn: c4ActionForColumn, preview: c4Preview,
    boardHtml: c4BoardHtml, renderState: renderConnect4State };
  window.FLIVANTO_GAMES_ROOM.vierGewinnt = window.FLIVANTO_GAMES_ROOM.connect4;
  window.FLIVANTO_GAMES_ROOM.ticTacToe = { size: TTT_SIZE,
    marks: TTT_MARKS, colors: TTT_COLORS, lines: TTT_LINES,
    cellNames: TTT_CELL_NAMES, marksFor: tttMarks,
    emptyBoard: tttEmptyBoard, normalizeBoard: normalizeTttBoard,
    winningLine: tttWinningLine, normalizeWinLine: normalizeTttWinLine,
    isDraw: tttIsDraw, lastMove: tttLastMove, legalCells: tttLegalCells,
    actionForCell: tttActionForCell, markHtml: tttMarkHtml,
    preview: tttPreview, boardHtml: tttBoardHtml,
    renderState: renderTicTacToeState };
  window.FLIVANTO_GAMES_ROOM.board = { ludoXY: ludoXY, ludoPct: ludoPct,
    track: LUDO_TRACK, home: LUDO_HOME, house: LUDO_HOUSE,
    safePoints: LUDO_SAFE86.slice(), startFields: LUDO_START86.slice(),
    safeKind: ludoSafeKind86, stackOffset: ludoStackOffset86,
    dice3d: dice3d, pawnHtml: pawnHtml, playerColors: PLAYER_COLORS,
    colorNames: LUDO_COLOR_NAMES, ludoBoard: ludoBoard, stateLines: stateLines,
    actionBody: actionBody, renderGameState: renderGameState,
    diceObserve: ludoDiceObserve,
    moveList106: ludoMoveList106,
    captureMoves106: ludoCaptureMoves106,
    autoPick106: ludoAutoPick106, deadline106: ludoDeadline106,
    autoInfo106: ludoAutoInfo106,
    turnSeconds106: LUDO_TURN_SECONDS106,
    clock106: function () { return { key: ludoClock106.key,
      endsAt: ludoClock106.endsAt, limit: ludoClock106.limit,
      autoText: ludoClock106.autoText,
      serverTimer: ludoClock106.serverTimer }; },
    shatter106: screenShatter106, blitz106: blitzStrike106,
    mensch3d120: mensch3d120 ? {
      version126: mensch3d120.version126,
      boardDice126: mensch3d120.boardDice126,
      touch126: mensch3d120.touch126,
      version125: mensch3d120.version125,
      boardDice125: mensch3d120.boardDice125,
      touch125: mensch3d120.touch125,
      version119: mensch3d120.version119,
      boardDice119: mensch3d120.boardDice119,
      touch119: mensch3d120.touch119,
      version118: mensch3d120.version118,
      boardDice118: mensch3d120.boardDice118,
      touch118: mensch3d120.touch118,
      version117: mensch3d120.version117,
      boardDice117: mensch3d120.boardDice117,
      touch117: mensch3d120.touch117,
      version116: mensch3d120.version116,
      boardDice116: mensch3d120.boardDice116,
      touch116: mensch3d120.touch116,
      version115: mensch3d120.version115,
      boardDice115: mensch3d120.boardDice115,
      touch115: mensch3d120.touch115,
      queueState: mensch3d120.queueState,
      planSteps: mensch3d120.planSteps } : null,
    mensch3d118: mensch3d120 ? {
      version118: mensch3d120.version118,
      boardDice118: mensch3d120.boardDice118,
      touch118: mensch3d120.touch118,
      queueState: mensch3d120.queueState,
      planSteps: mensch3d120.planSteps } : null,
    mensch3d117: mensch3d120 ? {
      version117: mensch3d120.version117,
      boardDice117: mensch3d120.boardDice117,
      touch117: mensch3d120.touch117,
      queueState: mensch3d120.queueState,
      planSteps: mensch3d120.planSteps } : null,
    mensch3d116: mensch3d120 ? {
      version116: mensch3d120.version116,
      boardDice116: mensch3d120.boardDice116,
      touch116: mensch3d120.touch116,
      queueState: mensch3d120.queueState,
      planSteps: mensch3d120.planSteps } : null,
    mensch3d115: mensch3d120 ? {
      version115: mensch3d120.version115,
      boardDice115: mensch3d120.boardDice115,
      touch115: mensch3d120.touch115,
      queueState: mensch3d120.queueState,
      planSteps: mensch3d120.planSteps } : null,
    mensch3d114: mensch3d120 ? {
      version114: mensch3d120.version114,
      boardDice114: mensch3d120.boardDice114,
      touch114: mensch3d120.touch114,
      queueState: mensch3d120.queueState,
      planSteps: mensch3d120.planSteps } : null,
    mensch3d113: mensch3d120 ? {
      supported: mensch3d120.supported,
      active: mensch3d120.active,
      failed: mensch3d120.failed,
      queueState: mensch3d120.queueState,
      planSteps: mensch3d120.planSteps,
      goalDancePose: mensch3d120.goalDancePose,
      boardDice109: mensch3d120.boardDice109,
      boardDice112: mensch3d120.boardDice112,
      boardDice113: mensch3d120.boardDice113,
      boardDice114: mensch3d120.boardDice114,
      boardDice115: mensch3d120.boardDice115,
      touch114: mensch3d120.touch114,
      touch115: mensch3d120.touch115,
      createAnimOnce: mensch3d120.createAnimOnce,
      pickFun: mensch3d120.pickFun,
      funEvents: mensch3d120.funEvents,
      perf: mensch3d120.perf,
      domQueue: function () {
        return { busy: animQ107.busy(),
          remainingMs: animQ107.remainingMs() }; },
      plan107: ludoPlan107, changes107: ludoChanges107,
      dur107: DUR107 } : null,
    clockSet106: function (endsAt) { ludoClock106.endsAt = endsAt; },
    // 115 Test-Haken: DOM-Queue + Countdown direkt
    // pruefbar (Queue-Hold, nie zeitgleich).
    domQueue115: animQ107,
    clockTick115: ludoClockTick106,
    clockArm115: ludoClockArm106,
    clockStop115: ludoClockStop106,
    diceHistory: function () { return ludoDiceHist; },
    ludoView: function () { return ludoViewMode; },
    boardViewMode: function () { return boardViewMode; },
    setBoardView: function (mode, box) {
      setBoardViewMode(mode, box || $('gameActions')); },
    setLudoView: function (mode, box) { setLudoViewMode(mode, box || $('gameActions')); },
    view: function () { return boardView; } };
  window.FLIVANTO_GAMES_ROOM.kniffel = { cats: KNIFFEL_CATS,
    catId: kniffelCatId, catLabel: kniffelCatLabel, score: kniffelScore,
    sheetFrom: kniffelSheetFrom, upperSum: kniffelUpperSum,
    bonus: kniffelBonus, sheetTotal: kniffelSheetTotal,
    normalize: normalizeKniffel, actions: kniffelActions,
    preview: kniffelPreview, renderState: renderKniffelState,
    view: function () { return tableViewMode('kniffel'); },
    setView: function (mode, box) {
      setTableViewMode('kniffel', mode, box || $('gameActions'),
        'Würfel-Tisch geneigt wie echt, Würfel mit Tiefe');
    } };
  window.FLIVANTO_GAMES_ROOM.mauMau = { suits: MAU_SUITS, ranks: MAU_RANKS,
    parseCard: mauParseCard, cardLabel: mauCardLabel, suitLabel: mauSuitLabel,
    cardFace: mauCardFace, cardBack: mauCardBack, normalize: normalizeMau,
    legal: mauLegal, actionFor: mauActionFor, isOwnAction: mauIsOwnAction,
    lastMoveText: mauLastMoveText, preview: mauPreview,
    renderState: renderMauState,
    view: function () { return tableViewMode('mau'); },
    setView: function (mode, box) {
      setTableViewMode('mau', mode, box || $('gameActions'),
        'Tisch geneigt wie echt, Stapel mit Tiefe');
    } };
  window.FLIVANTO_GAMES_ROOM.domino = { max: DOMINO_MAX,
    pips: DOMINO_PIPS, pipColors: DOMINO_PIP_COLORS,
    parseTile: dominoParseTile, tileKey: dominoTileKey,
    tileLabel: dominoTileLabel, isDouble: dominoIsDouble,
    tileHtml: dominoTileHtml, tileBack: dominoTileBack,
    side: dominoSide, normalize: normalizeDomino,
    legalMoves: dominoLegalMoves, actionFor: dominoActionFor,
    isOwnAction: dominoIsOwnAction, lastMoveText: dominoLastMoveText,
    preview: dominoPreview, renderState: renderDominoState,
    view: function () { return dominoViewMode; },
    setView: function (mode, box) {
      setDominoViewMode(mode, box || $('gameActions'));
    } };
  window.FLIVANTO_GAMES_ROOM.memory = { motifs: MEMORY_MOTIFS,
    motif: memoryMotif, cardHtml: memoryCardHtml, cardBack: memoryCardBack,
    normalize: normalizeMemory, legalCards: memoryLegalCards,
    actionFor: memoryActionFor, isOwnAction: memoryIsOwnAction,
    lastMoveText: memoryLastMoveText, preview: memoryPreview,
    renderState: renderMemoryState,
    view: function () { return memoryViewMode; },
    setView: function (mode, box) {
      setMemoryViewMode(mode, box || $('gameActions'));
    } };
  window.FLIVANTO_GAMES_ROOM.quiz = { letters: QUIZ_LETTERS,
    shapes: QUIZ_SHAPES, colors: QUIZ_COLORS,
    answerIndex: quizAnswerIndex, answers: quizAnswers,
    normalize: normalizeQuiz, actionFor: quizActionFor,
    isOwnAction: quizIsOwnAction, lastMoveText: quizLastMoveText,
    preview: quizPreview, renderState: renderQuizState,
    view: function () { return tableViewMode('quiz'); },
    setView: function (mode, box) {
      setTableViewMode('quiz', mode, box || $('gameActions'),
        'Frage-Karte geneigt wie echt auf dem Tisch');
    } };
  window.FLIVANTO_GAMES_ROOM.morph = { setHtml: setHtml, setText: setText };
  // Snapshot 89 Test-Haken (kein Audio/Base64 nach aussen).
  window.FLIVANTO_GAMES_ROOM.voice89 = {
    normalize: normalizeVoice89, list: voiceList89,
    durationLabel: voiceDurationLabel89, setMode: setChatMode89,
    poll: pollVoice89, send: sendVoice89,
    start: startVoiceRecording89, stop: stopVoiceRecording89,
    discardPreview: discardVoicePreview89,
    pauseAll91: pauseVoiceAudios91, // Snapshot 91 Test-Haken
    state: function () {
      return { mode: voice89.mode, recording: !!voice89.recorder,
        starting: voice89.starting, sending: voice89.sending,
        hasPreview: !!voice89.preview,
        previewRoom: voice89.preview ? voice89.preview.roomId : null,
        previewDurationMs: voice89.preview
          ? voice89.preview.durationMs : null,
        loadErr: voice89.loadErr };
    } };
  window.FLIVANTO_GAMES_ROOM.avatar = { safeAvatarUrl: safeAvatarUrl,
    avatarHtml: avatarHtml, seatPerson: seatPerson, botName: botName };
  window.FLIVANTO_GAMES_ROOM.ready = true;

  // 176: Echter Live-Stand aus der API (wie auf Home) – keine
  // Fake-Zahlen. 113: automatisch alle 20 s, solange die
  // Seite sichtbar ist, kein manuelles Aktualisieren noetig
  // (Knopf nur Notfall im DOM, CSS versteckt ihn); Fehler
  // ehrlich mit Stand-Zeit. Snapshot 98: Timeout-Kette mit
  // Backoff - bei 429/Fehler wachsende Pause (Retry-After
  // gewinnt), im Backoff wird nichts geschickt.
  var liveInFlight = false, liveLoadedAt = 0, lastLiveText = '';
  var live98 = { streak: 0, until: 0, timer: null };
  function liveWait98() { return Math.max(0, live98.until - Date.now()); }
  function scheduleLive98() {
    if (live98.timer) clearTimeout(live98.timer);
    live98.timer = setTimeout(function () {
      live98.timer = null;
      if (!document.hidden) loadLiveStatus();
      else scheduleLive98();
    }, Math.max(AUTO113.liveMs, liveWait98())); // 113 auto
  }
  async function loadLiveStatus() {
    if (liveInFlight) return;
    var el = $('liveStatus'), btn = $('refreshLive');
    if (liveWait98() > 0) {
      setText(el, (lastLiveText ? lastLiveText + ' ' : '') +
        '⚠️ Zu viele Versuche in kurzer Zeit – bitte ' +
        Math.max(1, Math.ceil(liveWait98() / 1000)) +
        ' s warten, dann aktualisiert es sich automatisch.');
      return;
    }
    liveInFlight = true;
    btn.disabled = true;
    btn.setAttribute('aria-busy', 'true');
    // Snapshot 77: wie roomApi - alte WebViews ohne
    // AbortController warfen hier vor dem try, Knopf blieb
    // fuer immer deaktiviert und liveInFlight haengte.
    var c = typeof AbortController !== 'undefined'
      ? new AbortController() : null;
    var t = c ? setTimeout(function () { c.abort(); }, 6000) : null;
    try {
      var r = await fetch('/api/live', {
        credentials: 'same-origin', cache: 'no-store',
        headers: { 'x-flivanto-csrf': '1' },
        signal: c ? c.signal : undefined
      });
      var d = {}; try { d = await r.json(); } catch (e) {}
      if (!r.ok || d.ok === false || !Array.isArray(d.live)) {
        var liveErr98 = new Error('unvollständig');
        liveErr98.status = r.status;
        liveErr98.retryAfterMs = retryAfterMs98(r);
        throw liveErr98;
      }
      var n = d.live.length;
      liveLoadedAt = Date.now();
      live98.streak = 0; live98.until = 0; // Snapshot 98
      var time = new Date(liveLoadedAt).toLocaleTimeString('de-DE');
      lastLiveText = (n
        ? '🔴 ' + (n >= 30 ? 'Mindestens ' : '') + n + (n === 1 ? ' echtes Live läuft' : ' echte Lives laufen') +
          ' gerade – oder starte selbst eins, oder spiele ohne Live im Raum oben.'
        : 'Gerade kein Live – starte selbst eins oder spiele ohne Live im Raum oben.') +
        ' (Stand ' + time + ', aktualisiert sich automatisch)';
      setText(el, lastLiveText);
    } catch (e) {
      // Snapshot 98: Pause wachsen lassen statt alle 60 s
      // weiter gegen Firewall/toten Server zu laufen.
      live98.streak++;
      var liveDelay98 = Math.min(300000, Math.max(
        AUTO113.liveMs * Math.pow(2, Math.min(live98.streak - 1, 3)),
        (e && e.retryAfterMs) || 0));
      live98.until = Date.now() + liveDelay98;
      // 229: Letzten echten Stand mit Zeit behalten statt ihn zu
      // löschen; ohne je geladenen Stand ehrlich „nicht ladbar“.
      setText(el, (lastLiveText
        ? lastLiveText + ' Aktualisierung gerade fehlgeschlagen – das ist der letzte echte Stand.'
        : 'Live-Stand gerade nicht ladbar. Mensch ärgere dich nicht, Vier gewinnt, Tic-Tac-Toe, Kniffel, Mau-Mau, Domino, Memory und Quiz bleiben über Live und Raum erreichbar.') +
        ' Nächster Versuch automatisch in ' +
        Math.ceil(liveDelay98 / 1000) + ' s, bitte warten.');
    } finally {
      clearTimeout(t);
      liveInFlight = false;
      btn.disabled = false;
      btn.removeAttribute('aria-busy');
      scheduleLive98(); // Snapshot 98
    }
  }
  $('refreshLive').onclick = loadLiveStatus; // Notfall, versteckt
  loadLiveStatus();
  // 113 Auto-Status: Sichtbarwerden, Fokus und Wieder-
  // online holen sofort den frischen Stand (Raum quasi
  // live, Liste/Live gedrosselt), nie manuell, nie doppelt
  // (Single-Flight + Backoff in den Lade-Funktionen).
  var lastAutoRefresh113 = 0;
  function autoRefresh113() {
    if (document.hidden) return;
    var now113 = Date.now();
    if (now113 - lastAutoRefresh113 < 1000) return;
    lastAutoRefresh113 = now113;
    if (currentRoom) pollRoom();
    if (now113 - lastPublicLoad113 > 5000 && !publicBusy77)
      loadPublicRooms(true);
    if (now113 - liveLoadedAt > AUTO113.liveMs)
      loadLiveStatus(); // Backoff-Guard ist in loadLiveStatus
  }
  document.addEventListener('visibilitychange', autoRefresh113);
  if (typeof window !== 'undefined' && window.addEventListener) {
    window.addEventListener('online', autoRefresh113);
    window.addEventListener('focus', autoRefresh113);
  }
})();
