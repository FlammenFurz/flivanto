/* Snapshot 155 (KI17, Aufgaben 13061-13070): Mensch
   Animationen strikt sequentiell, Arschtritt/Scherben/
   Blitz/Ziel-Tanz, 10s erst nach Queue. Plan-Opfer-
   Deckel 16 wie echte Queue (Diff/Reset: alle 16 Figuren
   koennen heimfliegen, Sperre/Countdown sonst zu kurz).
   Version/Dateiname unveraendert (Integrator), REPORT.md. */
/* Snapshot 149 (KI5, Aufgaben 10341-10350, Version
   2027.01.02-145): mensch3d155.js statt 148 (148/alt
   Firewall 410), Refs ?v=151. Genau 8 Spiele, EIN
   Zauber-Wuerfel Mitte aktive Farbe rollt gerade ueber
   Brett, Figuren um/exakt gleiches Feld, Arschtritt/
   Scherben/Blitz/Ziel-Tanz sequentiell, 10s, Touch
   >=56px, 149-Aliase + 148-Aliase. Fixes s. AUDIT149-KI5. */
/* Snapshot 148 (KI6, Aufgaben 10251-10260, Version
   2027.01.02-144): mensch3d148.js statt 147 (147/alt
   Firewall 410), Refs ?v=151. Genau 8 Spiele, EIN
   Zauber-Wuerfel Mitte aktive Farbe rollt gerade ueber
   Brett, Figuren um/exakt gleiches Feld, Arschtritt/
   Scherben/Blitz/Ziel-Tanz sequentiell, 10s, Touch
   >=56px, 148-Aliase + 147-Aliase. Fixes s. Dateiende. */
/* Snapshot 147/KI10 (10193): Katalog hier zusammengefuehrt (vorher live/games.js, Deploy 42->39), Basis 137 KI9 (9182/9184): genau 8 Spiele, kein neues.
   Nur Host+Gaeste in den 20, keine Bots im Live.
   Mensch: EIN Zauber-Wuerfel Brettmitte, aktive Farbe
   leuchtet, rollt gerade Linie hin+zurueck (kein Kreisen),
   Figuren im Weg um+gleiches Feld auf, strikt sequentiell.
   Katalog eingefroren = Vertrag Raum/Live, nicht aendern. */
(typeof window!=='undefined'?window:globalThis).FLIVANTO_LIVE_GAMES = Object.freeze([
  {type:'ludo',title:'Mensch ärgere dich nicht',icon:'🎲',min:2,max:4,category:'board',desc:'echtes Kreuzbrett'},
  {type:'vier-gewinnt',title:'Vier gewinnt',icon:'🔴',min:2,max:2,category:'board',desc:'Stein in Spalte werfen'},
  {type:'tic-tac-toe',title:'Tic-Tac-Toe',icon:'❌',min:2,max:2,category:'board',desc:'X beginnt, drei in einer Reihe'},
  {type:'kniffel',title:'Kniffel',icon:'🎲🎲',min:2,max:4,category:'dice',desc:'5 Würfel, jeder in seiner Farbe'},
  {type:'mau-mau',title:'Mau-Mau',icon:'🃏',min:2,max:4,category:'cards',desc:'Karten legen, Bube = Wunschfarbe'},
  {type:'domino',title:'Domino',icon:'🀄',min:2,max:4,category:'tiles',desc:'Stein an ein offenes Ende legen'},
  {type:'memory',title:'Memory',icon:'🧠',min:2,max:4,category:'memory',desc:'Paare finden, Paar = nochmal dran'},
  {type:'quiz',title:'Quiz',icon:'❓',min:2,max:4,category:'quiz',desc:'alle antworten gleichzeitig, Punkte sammeln'}
].map((g) => Object.freeze(g)));

// Snapshot 148 (KI6, Aufgaben 10251-10260):
// mensch3d148.js statt 147, 147/alt Firewall 410,
// Version 2027.01.02-144, Refs ?v=151. Genau 8 Spiele.
// EIN Zauber-Wuerfel Mitte aktive Farbe, rollt gerade
// ueber Brett + auf gleicher Linie zurueck, Figuren im
// Weg um + exakt gleiches Feld auf, Arschtritt/Scherben
// ganzer Bildschirm/Blitz Pflichtschlagen/Ziel-Tanz
// strikt sequentiell, max. 10 s/Zug System, Touch
// >=56px. 148-Aliase vollstaendig (147 bleibt Alias,
// Datei 147 ist Gone). 148-Fix: Mitte-Selektor/Cancel/
// Rolling/Knock/Spark kannten nur Klassen bis 142 -
// ein reiner 143-148-Mitte-Wuerfel wurde nicht gefunden
// bzw. Klassen blieben stehen; jetzt 148 zuerst + alle.
// Doppelte 147-Keys (147/146/147) zu 148 bereinigt.
// Basis 147:
// Snapshot 147: mensch3d147.js statt 146,
// 146/alt Firewall 410, Version 2027.01.02-143, Refs ?v=143.
// 147-Aliase vollstaendig (version147/appVersion147/
// dice147/turn147/touch147/rollCenterDie147/knock147/
// cancelDieRoll147/FlivantoMensch3D147), 146-Aliase bleiben.
// Snapshot 147 (KI5, Aufgaben 10141-10150):
// mensch3d147.js statt 146, 146/alt Firewall 410,
// Version 2027.01.02-143, Refs ?v=143. EIN Zauber-
// Wuerfel Mitte aktive Farbe, rollt gerade ueber Brett
// + zurueck (kein Kreisen), Figuren im Weg um + exakt
// gleiches Feld auf, Arschtritt/Scherben ganzer
// Bildschirm/Blitz Pflichtschlagen/Ziel-Tanz strikt
// sequentiell, max. 10 s/Zug System, Touch >=56px,
// genau 8 Spiele. 147-Aliase vollstaendig (146 bleibt
// als Alias, Datei 146 ist Gone). Basis 146:
// Snapshot 146: mensch3d147.js statt 145,
// 145/alt Firewall 410, Version 2027.01.02-142, Refs ?v=143.
// EIN Zauber-Wuerfel Mitte aktive Farbe, rollt gerade ueber
// Brett + zurueck, Figuren gleiches Feld, Arschtritt/
// Scherben/Blitz/Ziel-Tanz strikt sequentiell, 10s, genau 8.
// Snapshot 145 (KI6 9951-9960): mensch3d145.js statt 144,
// 144/alt Firewall 410, Version 2027.01.02-141, Refs ?v=143.
// EIN Zauber-Wuerfel Mitte aktive Farbe, rollt gerade ueber
// Brett + zurueck, Figuren um/auf gleiches Feld, Arschtritt/
// Scherben/Blitz/Ziel-Tanz strikt sequentiell, 10s, genau 8.
// 145-Fix: Node-/Nicht-DOM-Export war unvollstaendig (return
// vor roll/knock/cancel/sync/queueState = undefined, Aufrufer
// crashte); jetzt sichere Stubs, Browser ueberschreibt echt.
// Snapshot 144 (KI5 9841-9850): mensch3d144.js statt 143,
// 143/alt Firewall 410. 144+143-Aliase vollstaendig
// (143 fehlten Global/dice/roll/knock/cancel ->
// games-SelfTest ludoOk143 war false). Version -140.
// Lokales WebGL, UE5-Look, ehrlich kein echtes UE5/
// keine Three.js-Lib. Basis 143:
// 142/alt ehrlich 410 (Firewall), Refs ?v=143.
// Snapshot 142 (KI6, Aufgaben 9651-9660):
// mensch3d142.js statt 141 (Integrator benennt um),
// 142+141-Aliase (FlivantoMensch3D142/141,
// rollCenterDie142/141, knock142/141,
// cancelDieRoll142/141, version142, dice142/turn142/
// touch142, boardDice142=false, houseDice142=false).
// EIN Zauber-Wuerfel Brettmitte aktive Farbe, rollt
// echt gerade hin + auf gleicher Linie zurueck (auch
// nicht-quadratisches Brett), Augen realistisch
// (Gegenseiten 7, Endpose bleibt), Figuren im Weg
// Hin+Rueck um + exakt gleiches Feld auf, Arschtritt/
// Scherben/Blitz/Ziel-Tanz strikt sequentiell (Wuerfel
// startet mit Queue-Schritt, nicht erst 1. Frame),
// 10s erst nach Animation, Haus-Wuerfel weg,
// Maximum Neon/Glas. Klassen dice-rolling142/
// magic-spark142/dice-knocked142 + --knock142-delay,
// Selektor .ludo-center-die142 zuerst. AUDIT142-KI6.
// Basis 141:
// Snapshot 141 (KI5, Aufgaben 9541-9550):
// mensch3d142.js statt 140, 141+140+139-Aliase
// (FlivantoMensch3D141/140, rollCenterDie141/140,
// knock141/140, cancelDieRoll141/140, version141,
// dice141/turn141/touch141, boardDice141=false,
// houseDice141=false). EIN Zauber-Wuerfel Brettmitte
// aktive Farbe, rollt gerade ueber Brett, Figuren
// Hin+Rueck um + gleiches Feld auf, strikt sequentiell
// 980ms. 141-Fix: als Dupe versteckter Mitte-Wuerfel
// (display:none, 140) blieb unsichtbar, wenn der Morph-
// Knoten im neuen Raum der einzige Mitte-Wuerfel wurde
// (genau EIN wurde zu NULL) - Center wird beim Roll
// wieder sichtbar gemacht, Dupe-Marken geloescht.
// Klassen dice-rolling141/magic-spark141/
// dice-knocked141 + --knock141-delay, Selektor
// .ludo-center-die141 zuerst. AUDIT141-KI5. Basis 140:
// Snapshot 140 (KI4, Aufgaben 9431-9440):
// mensch3d140.js statt 139, 140+139+138-Aliase
// (FlivantoMensch3D140/139, rollCenterDie140/139,
// knock140/139, cancelDieRoll140/139, version140,
// dice140/turn140/touch140, boardDice140=false,
// houseDice140=false). EIN Zauber-Wuerfel Brettmitte
// aktive Farbe, rollt gerade ueber Brett, Figuren
// Hin+Rueck um + gleiches Feld auf, strikt sequentiell
// 980ms. 140-Fixes: Token-px/% per Einheit (px<=100
// wurde als % gelesen = Treffer verfehlt), opts.value
// als String, --pc auch computed + hsl-Farbe, doppelte
// Mitte-Wuerfel im selben Brett versteckt (genau EIN
// sichtbarer), boardPx = min(Breite,Hoehe). Referenzen
// games/live = Koordinator. AUDIT140-KI4. Basis 139:
// Snapshot 139 (KI5, Aufgaben 9341-9350):
// mensch3d139.js statt 138, 139+138+137-Aliase
// (FlivantoMensch3D139/138, rollCenterDie139/138,
// knock139/138, cancelDieRoll139/138, version139,
// dice139/turn139/touch139, boardDice139=false,
// houseDice139=false). EIN Zauber-Wuerfel Brettmitte
// aktive Farbe (--pc Fallback-Kette + opts.color),
// rollt gerade ueber Brett (72 Samples, kein Rutschen/
// Kreisen), Figuren Hin+Rueck um + gleiches Feld auf,
// strikt sequentiell 980ms (Knock-Ende <=960, Funken
// <=940). Cancel raeumt 139-Klassen, Funken, Knock-
// Klassen UND WebGL-knock129 (kein Geist-Umfallen im
// neuen Raum), Reduced laesst keinen Roll-State stehen.
// Maximum Design (Hats bestaetigt): Glas/Neon/3D/
// Hologramm, uebersichtlich, Handy-schnell (statische
// Neon-Ringe, 1 Extra-Licht im Shader, keine neue
// Dauer-Animation), keine Funktion kaputt/geaendert.
// AUDIT139-KI5. Basis 138:
// Snapshot 138 (KI6, Aufgaben 9251-9260, Version
// 2027.01.02-134): mensch3d138.js statt 137, 138+137-
// Aliase (FlivantoMensch3D138/137, rollCenterDie138/137,
// knock138/137, cancelDieRoll138/137, version138).
// EIN Zauber-Wuerfel Brettmitte aktive Farbe, rollt
// gerade ueber Brett, Figuren Hin+Rueck um + gleiches
// Feld auf, sequentiell 980ms. Cancel raeumt jetzt auch
// 138/137-Klassen, Scene, rollingUntil, beide Knock-
// Generationen. AUDIT138-KI6. Basis 137:
// Snapshot 137 (KI1, Aufgaben 8901-8910, Version
// 2027.01.02-133): EIN Zauber-Wuerfel Brettmitte,
// aktive Spielerfarbe, rollt echt gerade ueber das
// Spielfeld (kein Kreisen), Augen wechseln, landet
// klar Mitte, Figuren Hin+Rueck um/gleiches Feld auf,
// sequentiell, Hauswuerfel weg. 135-Aliase +
// Cancel raeumt Funken/Knock-Klassen mit weg (135-Fix:
// Abbruch liess Funken + dice-knocked im DOM stehen).
// Details AUDIT135-KI1. Basis 134:
// Snapshot 134 (KI1, Aufgaben 8801-8810, Version
// 2027.01.02-133): Zauber-Wuerfel rollt RICHTIG: EINE
// gerade Linie Brettmitte -> Brettseite -> auf derselben
// Linie zurueck in die Mitte (kein Kreisen/Orbit, kein
// Zigzag/Abprall-Dreieck, kein Huepfen/Taumeln). Dreh-
// achse senkrecht zur Fahrt, Winkel = Weg/20px (halbe
// 40px-Wuerfelbreite, 133: 26px = Rutschen), Augen
// wechseln ueber echte Nachbarflaechen (Quaternion),
// Landung Mitte Ergebnis klar + Settle. Fahrt 720ms +
// Settle 260ms = 980ms Queue-Schritt; Figuren im Weg
// fallen auf Hin- UND Rueckweg (je 240ms, Ende <=960ms)
// und stehen exakt gleiches Feld auf. 2D/3D gleicher
// Plan (games.js delegiert), Live: rollCenterDie134.
// Haus-Wuerfel bleiben weg (houseDice134=false).
// Details AUDIT134-KI1.
// Snapshot 133 (KI5, Aufgaben 8741-8750, Version
// 2027.01.02-133): Zauber-Mensch. EIN Wuerfel Brettmitte
// (40px/64px Treffer, aktive Farbe leuchtet, antippen),
// KEIN Canvas-/Haus-/Zweit-Wuerfel (boardDice133=false).
// Wuerfel ROLLT echt statt zu kreisen: gerade Wurf-/Abprall-
// Bahnen ueber das Brett, Rotation um die Achse senkrecht
// zur Bewegungsrichtung (Winkel = Weg/Radius, Quaternion,
// Endpose exakt Ergebnis, Gegenseiten Summe 7), Huepfen/
// Abfedern nimmt ab, Tempo nimmt ab, landet Mitte lesbar.
// Figuren im Weg fallen (Trefferzeit) + stehen exakt
// gleiches Feld auf, Funken nur im Wuerfel-Schritt.
// Arschtritt->Flug->ganzer Bildschirm Scherben, Blitz bei
// Werfen-Pflicht verpasst, Ziel tanzt dauerhaft (nie zur
// eigenen Animation zeitgleich), 10s/Zug System, alles
// strikt sequentiell, 2D/3D/Live (rollCenterDie133 fuer
// 2D/Live-Queue des Integrators), nur kurze Sprueche.
// Details AUDIT133-KI5.
// Snapshot 132 (KI4, Aufgaben 8631-8640): Datei wird vom
// Koordinator zu mensch3d132.js umbenannt, globale
// FlivantoMensch3D132 (131/130/...-Aliase bleiben),
// boardDice132=false (KEIN Canvas-Wuerfel, genau EIN
// DOM-Mitte-Wuerfel in aktiver Farbe leuchtend, games.js),
// rollt 600ms ueber Brett, Figuren im Weg fallen 380ms
// um + stehen exakt gleiches Feld auf (Knock-Dedupe/
// Geist-/Tanz-Fixes 132), Arschtritt->Flug->Scherben
// (Ursprung = Schlagfeld), Blitz->Flug, Ziel tanzt
// dauerhaft (nicht zeitgleich zur eigenen Animation),
// alles strikt sequentiell, 10s/Werfen-Pflicht Engine.
// Details AUDIT132-KI4.
// Snapshot 130 (KI5, Aufgaben 8441-8450): Datei
// mensch3d132.js + FlivantoMensch3D130 (129/...-Aliase
// bleiben), Zauber-Mensch: EIN Mitte-Wuerfel aktive
// Farbe rollt 600ms ueber Brett, Figuren im Weg fallen
// (380ms, Trefferzeit exakt) + stehen gleiches Feld
// wieder auf, Funken, strikt sequentiell, Ziel-Tanz,
// Arschtritt-Scherben/Blitz/10s. AUDIT130-KI5.
// Snapshot 129 (KI4, Aufgaben 8331-8340): Datei
// mensch3d129.js + FlivantoMensch3D129 (128/...-Aliase
// bleiben), Wrap/CSS webgl129-on, Wuerfel klein an
// Brettmitte (40px sichtbar, 64px Treffer, leuchtet
// in Farbe am Zug, s. games.css 129), genau 8 Spiele,
// lustig+fluessig, Animationen NIE zeitgleich
// (Wuerfel->Hopfen->Arschtritt->Flug->Scherben->
// Jubel->Spruch; Blitz->Flug->Spruch), Ziel tanzt
// dauerhaft, 10s/Werfen-Pflicht. Details AUDIT129-KI4.
// Snapshot 126 (KI4, Aufgaben 8031-8040, Ziel-Version
// 2027.01.01-123, Refs ?v=128): Mensch lustig+fluessig,
// genau 8 Spiele kein neues, jeder genau EIN Wuerfel bei
// seinen Figuren/Haus (boardDice126=false, nur aktiver
// tippbar), Felder gross, Figuren/Ziele >=56px (60px
// Treffer, Wuerfel 64px), Animationen NIE zeitgleich
// strikt nacheinander (Wuerfel->Hopfen->Arschtritt->Flug->
// Bildschirm zerbricht/Scherben fallen->Jubel->Spruch;
// Blitz->Flug->Spruch), Ziel tanzt dauerhaft, 10s/Zug.
// 126: Datei mensch3d128.js + FlivantoMensch3D126 (125/...
// Aliase bleiben), Wrap/CSS webgl126-on. Repariert:
// Sitz-0-Wurf zaehlt in sync/Plan/Dedupe jetzt ueberall
// per !=null statt Truthiness (Reduced-Motion-Wurf von
// Sitz 0 wurde in games.js nicht dedupliziert). Details
// AUDIT126-KI4.
// Snapshot 125 (KI4, Aufgaben 7931-7940, Ziel-Version
// 2027.01.01-121, Refs ?v=121): Mensch lustig+fluessig,
// genau 8 Spiele kein neues, jeder genau EIN Wuerfel am
// Haus/Figuren (boardDice125=false, nur aktiver tippbar),
// Felder/Figuren/Ziele >=56px, Animationen NIE zeitgleich
// (Wuerfel->Hopfen->Arschtritt->Flug->Bildschirm zerbricht/
// Scherben fallen->Jubel->Spruch; Blitz->Flug->Spruch),
// Ziel tanzt dauerhaft, 10s/Zug System automatisch,
// Werfen Pflicht sonst Blitz eigene Figur. 125: Datei
// mensch3d125.js + FlivantoMensch3D125 (124/...-Aliase
// bleiben), Wrap/CSS webgl125-on. Spieleliste kompakt
// auf Handy (games.css/games.js). Details AUDIT125-KI4.
// Snapshot 124 (KI3, Aufgaben 7821-7830, Ziel-Version
// 2027.01.01-120, Refs ?v=120): Mensch lustig+fluessig
// (60fps-Ziel, ehrlich nicht gemessen), genau 8 Spiele
// kein neues, jeder genau EIN Wuerfel direkt am Haus/
// Figuren (boardDice124=false, nur aktiver tippbar, Sitz 0
// zaehlt als echter Sitz), Felder/Figuren/Ziele >=56px
// (60px Treffer, Wuerfel 64px), Animationen NIE zeitgleich
// strikt nacheinander (Wuerfel->Hopfen->Arschtritt->Flug->
// ganzer Bildschirm zerbricht/Scherben fallen->Jubel->
// Spruch; Blitz->Flug->Spruch), Ziel-Figuren tanzen
// dauerhaft (Reduced Motion = statische Pose), 10s-
// Countdown erst nach Queue-Ende, Werfen Pflicht sonst
// Blitz eigene Figur, sichere Punkte, Auto-Live quasi
// live. 124 repariert: Datei mensch3d124.js + globale
// FlivantoMensch3D124 (123/122/...-Aliase bleiben);
// Queue-Uhr sprang zurueck (NTP/Zeitzone) = Restzeit
// Stunden, Countdown/Sperre hingen (jetzt auf Job-Summe
// gedeckelt); clear() mitten im Overflow-Flush liess
// restliche Endposen als Geist nachfeuern (jetzt
// abgebrochen); synchroner Scheduler ueberschrieb den
// Timer des naechsten Jobs; Lang-Sitz-IDs (>64) mit
// gleichem Praefix verschmolzen zu einem Spieler
// (jetzt Hash-Schluessel seatKey124, wie games.js);
// Schatten-Depth-Renderbuffer wurde nie freigegeben
// (Leak je Retry/Kontext-Restore), unvollstaendiges
// Schatten-FBO leakte Textur/FBO, Init-Fehler mitten
// im Upload leakte Teil-Buffer/Programme; Kontext-
// verlust liess Ziel-/Beweglich-Reste stehen.
// Snapshot 123 (KI4, Aufgaben 7731-7740, Ziel-Version
// 2027.01.01-119, Refs ?v=119): Mensch lustig+fluessig
// (60fps-Ziel, ehrlich nicht gemessen), genau 8 Spiele
// kein neues, jeder genau EIN Wuerfel direkt am Haus/
// Figuren (boardDice123=false, nur aktiver tippbar, Sitz 0
// zaehlt als echter Sitz), Felder/Figuren/Ziele >=56px
// (60px Treffer, Wuerfel 64px), Animationen NIE zeitgleich
// strikt nacheinander (Wuerfel->Hopfen->Arschtritt->Flug->
// ganzer Bildschirm zerbricht/Scherben fallen->Jubel->
// Spruch; Blitz->Flug->Spruch), Ziel-Figuren tanzen
// dauerhaft (Reduced Motion = statische Pose), 10s-
// Countdown erst nach Queue-Ende, Werfen Pflicht sonst
// Blitz eigene Figur. 123 repariert: Datei mensch3d123.js
// + globale FlivantoMensch3D123 (122/121/...-Aliase
// bleiben); Abbruch (Raumwechsel/Kontextverlust/2D) vor
// dem ersten Frame feuerte Wuerfel/Scherben/Spruch/
// Konfetti als Geist nach (fx-Jobs ohne Frame jetzt
// stumm, Endposen bleiben); onDone, das selbst einreiht,
// startete den naechsten Job mitten in der Endpose
// (defer auch in finish/0-ms-Pfad); laufender Job meldete
// bei verspaetetem Timer 0 Restzeit-Anteil; Sitz-IDs
// ueber 64 Zeichen verloren Tokens/Wuerfel (Kuerzung
// jetzt ueberall gleich); webgl113-failed blieb nach
// Reset/2D/3D-Rueckkehr als Geist-Banner stehen, alter
// Wrap behielt webgl-on bei Wrap-Wechsel; WebGL-Retry
// leakete Programme/Buffer je Versuch (jetzt freigegeben);
// Tippziele bei Mini-/Null-Rect und hinter der Kamera
// (cw<=0) waren Geister; Canvas-touch-action jetzt auch
// inline (Scroll/Zoom-Schutz ohne CSS-Abhaengigkeit);
// Perf: Emissive-Farben + Blitz-Punkte gepoolt statt
// Arrays je Frame. Lokale WebGL-Engine im Three.js-Stil,
// ehrlich kein UE5/Three-Original, kein CDN.
// Snapshot 122 (KI4, Aufgaben 7631-7640, Ziel-Version
// 2027.01.01-118, Refs ?v=118): Mensch lustig+fluessig
// (60fps-Ziel, ehrlich nicht gemessen), genau 8 Spiele
// kein neues, jeder genau EIN Wuerfel direkt am Haus/
// Figuren (boardDice122=false, nur aktiver tippbar),
// Felder/Figuren/Ziele >=56px (60px Treffer, Wuerfel
// 64px), Animationen NIE zeitgleich strikt nacheinander
// (Wuerfel->Hopfen->Arschtritt->Flug->ganzer Bildschirm
// zerbricht/Scherben fallen->Jubel->Spruch; Blitz->Flug->
// Spruch), Ziel-Figuren tanzen dauerhaft, 10s-Countdown
// erst nach Queue-Ende, Werfen Pflicht sonst Blitz eigene
// Figur. 122 repariert: Datei mensch3d122.js + globale
// FlivantoMensch3D122 (121/120/...-Aliase bleiben);
// veralteter Queue-Timer konnte den naechsten Job
// vorzeitig beenden (Job-Generation), Enqueue waehrend
// Endposen meldete zu kurze Sperre, Queue-Deckel 32
// schluckte bei zwei anstehenden Zuegen Scherben/Spruch
// (jetzt 64, weiter gedeckelt); Tipp nach Scroll/Resize
// war in Reduced Motion fuer immer tot (Rect nie neu,
// Loop steht - jetzt Frame anfordern + vor Tipp frisch
// rendern); werfende xyFn/stackFn crashte sync/Render;
// Flug/Hopfen sprang vom Stapel-Offset ins Feldzentrum
// und Ziel-Figur tanzte waehrend Opfer-/Blitz-Flug
// weiter (Startpose uebernehmen, Tanz erst im Ziel);
// blitzLocal-Dedupe schluckte spaeteren identischen
// Blitz waehrend fremder Queue (Ablaufzeit); kaputte
// Farben wurden Weiss statt Spielerfarbe, Blitz/Spruch/
// lastMove zeigten auf fehlende Figuren (Geist), werfende
// box.querySelector crashte sync; WebGL-Init-Fehler war
// bis Reload permanent 2D (Retry nach 15 s wie
// supported(), Shader/Programm bei Fehler freigegeben);
// Reduced Motion renderte waehrend Spruch/Riss jeden
// Frame neu (jetzt ein Frame je Job-Ende); Geist-
// Tippziele entfernter Spieler bei gleicher
// Figurenzahl; Perf: Kanten-/Feld-Arrays + dunkle
// Figurenfarbe nicht mehr je Frame allokiert. Lokale
// WebGL-Engine im UE5-Look, ehrlich kein UE5/Three-
// Original, kein CDN.
// Snapshot 121 (KI3, Aufgaben 7521-7530, Ziel-Version
// 2027.01.01-117, Refs ?v=117): Mensch lustig+fluessig
// (60fps-Ziel, ehrlich nicht gemessen), genau 8 Spiele
// kein neues, jeder genau EIN Wuerfel direkt am Haus/
// Figuren (boardDice121=false, nur aktiver tippbar),
// Felder/Figuren/Ziele >=56px (60px Treffer, Wuerfel
// 64px), Animationen NIE zeitgleich strikt nacheinander
// (Wuerfel->Hopfen->Arschtritt->Flug->ganzer Bildschirm
// zerbricht/Scherben fallen->Jubel->Spruch; Blitz->Flug->
// Spruch), Ziel-Figuren tanzen dauerhaft, 10s-Countdown
// erst nach Queue-Ende, Werfen Pflicht sonst Blitz eigene
// Figur. 121 repariert: Datei mensch3d121.js + globale
// FlivantoMensch3D121 (120/119/...-Aliase bleiben, index
// lud noch mensch3d120.js = 404/kein WebGL); Geister-
// Wuerfel/Blitz/Spruch/Jubel nach Raum-Eintritt bzw.
// 2D->3D (Signatur jetzt auch im Snap-Pfad markiert,
// Sieger-Reset auch beim ersten aktiven Sync); Plan
// deckelte Opfer-Fluege bei 12, Queue flog bis 15
// (Sperre/Countdown zu kurz, jetzt 16); mPersp mit
// Extremwerten = Infinity-Matrix (geklemmt); Symbol/
// BigInt in sync-Sanierung/xyFn/Kamera warf (num120).
// Lokale WebGL-Engine im UE5-Look, ehrlich kein UE5/
// Three-Original, kein CDN.
// Snapshot 120 (KI4, Aufgaben 7431-7440, Ziel-Version
// 2027.01.01-116, Refs ?v=116): Mensch lustig+fluessig
// (60fps-Ziel, ehrlich nicht gemessen), genau 8 Spiele
// kein neues, jeder genau EIN Wuerfel direkt am Haus/
// Figuren (boardDice120=false, nur aktiver tippbar),
// Felder/Figuren/Ziele >=56px (60px Treffer, Wuerfel
// 64px), Animationen NIE zeitgleich strikt nacheinander
// (Wuerfel->Hopfen->Arschtritt->Flug->ganzer Bildschirm
// zerbricht/Scherben fallen->Jubel->Spruch; Blitz->Flug->
// Spruch), Ziel-Figuren tanzen dauerhaft, 10s-Countdown
// erst nach Queue-Ende, Werfen Pflicht sonst Blitz eigene
// Figur. 120 repariert: Datei mensch3d120.js + globale
// FlivantoMensch3D120 (119/118/...-Aliase bleiben);
// Symbol/BigInt/werfende Objekte warfen in planSteps/
// goalDancePose/pickFun/AnimOnce/hexRgb/mPersp/Queue
// (num120/str120: nur echte Zahlen/Strings), kaputte
// Queue-Uhr (NaN/String/Throw) meldete NaN-Restzeit statt
// endlicher Sperre. Lokale WebGL-Engine im UE5-Look,
// ehrlich kein UE5/Three-Original, kein CDN.
// Snapshot 119 (KI3, Aufgaben 7321-7330, Ziel-Version
// 2027.01.01-115, Refs ?v=115): Mensch lustig+fluessig
// (60fps-Auslegung), genau 8 Spiele kein neues, jeder
// genau EIN Wuerfel direkt am Haus/Figuren
// (boardDice119=false, nur aktiver tippbar), Felder/
// Figuren/Ziele >=56px (60px Treffer, Wuerfel 64px),
// Animationen NIE zeitgleich strikt nacheinander
// (Wuerfel->Hopfen->Arschtritt->Flug->ganzer Bildschirm
// zerbricht/Scherben fallen->Jubel->Spruch; Blitz->Flug->
// Spruch), Ziel-Figuren tanzen dauerhaft, 10s-Countdown
// erst nach Queue-Ende, Werfen Pflicht sonst Blitz eigene
// Figur. 119 repariert: Datei mensch3d119.js + globale
// FlivantoMensch3D119 (118/117/116/115/114/113/112-Aliase
// bleiben); doppelte/ungueltige pi teilten Haus+Farbe
// (zwei Spieler ein Haus, Wuerfel uebereinander - jetzt
// freie pi); canMove/safePoints ungedeckelt gescannt
// (Handy-Freeze); doppelte Ziel-Token = doppelte Ziel-
// Ringe/Tippziele; Blitz mit from=-1/fehlend = Geister-
// Flug aus dem Haus; fun/lastMove-Sitz ungeprueft
// (Sprechblase/Arschtritt an fremder Figur); xy-/Stapel-
// Offset riesig = Figur weg vom Brett (geklemmt);
// blitzLocal mit kaputtem from/falscher pi/Figur schon
// im Haus blitzte erneut; 2D-Wechsel/Kontextverlust
// liess Partikel/Blitz/Tippziele stehen (Geist-Tipp);
// Tipp mit veraltetem Rect nach Scroll/Resize traf
// falsches Ziel. Lokale WebGL-Engine im UE5-Look,
// ehrlich kein UE5/Three-Original, kein CDN.
// Snapshot 118 (KI3, Aufgaben 7221-7230, Ziel-Version
// 2027.01.01-114, Refs ?v=114): Mensch lustig+fluessig
// (60fps-Auslegung), genau 8 Spiele kein neues, jeder
// genau EIN Wuerfel direkt am Haus/Figuren
// (boardDice118=false, nur aktiver tippbar), Felder/
// Figuren/Ziele >=56px (60px Treffer, Wuerfel 64px),
// Animationen NIE zeitgleich strikt nacheinander
// (Wuerfel->Hopfen->Arschtritt->Flug->ganzer Bildschirm
// zerbricht/Scherben fallen->Jubel->Spruch; Blitz->Flug->
// Spruch), Ziel-Figuren tanzen dauerhaft, 10s-Countdown
// erst nach Queue-Ende. 118 repariert: Datei
// mensch3d118.js + globale FlivantoMensch3D118 (117/116/
// 115/114/113/112-Aliase bleiben); Stapel-Snap setzte jede
// Figur auf Offset 0 (ueberlappt statt Gruppenplatz);
// Tipp exakt am 30px-Rand wurde verworfen, verlorene
// Pointer-Capture liess Tipp-Zustand haengen; adaptive
// Qualitaet kam bei echten 60fps nie wieder hoch (Fast-
// Schwelle 12,5ms = 80fps) und DPR-Skala rutschte unter
// 0,7; sync() saniert jetzt Spieler (Doppel-Sitze/pi),
// Farben, Ansicht (NaN-Tilt/Zoom = Brett weg), Brett-
// Geometrie, Ziele, Blitz/Spruch/Wurf-Sitz und gleicht
// Figuren ab (Spieler kommt/geht = Geist- bzw. unsicht-
// bare Figur); Wechsel zu 2D/kein WebGL stoppt die
// WebGL-Queue (DOM-Queue lief sonst zeitgleich); Ziel-
// Tanz startete schon im Flug aus dem Ziel; reset()/
// blitzLocal liessen Alt-Raum-Zustand/Doppel-Blitz zu.
// Lokale WebGL-Engine im UE5-Look, ehrlich kein UE5/
// Three-Original, kein CDN.
// Snapshot 117 (KI3, Aufgaben 7121-7130): Mensch lustig+
// fluessig, genau 8 Spiele kein neues, jeder genau EIN
// Wuerfel direkt am Haus/Figuren (boardDice117=false, nur
// aktiver tippbar), Felder/Figuren/Ziele >=56px (60px
// Treffer, Wuerfel 64px), Animationen NIE zeitgleich
// strikt nacheinander (Wuerfel->Hopfen->Arschtritt->Flug->
// ganzer Bildschirm zerbricht/Scherben fallen->Jubel->
// Spruch; Blitz->Flug->Spruch), Ziel-Figuren tanzen
// dauerhaft, 10s-Countdown erst nach Queue-Ende. 117
// repariert: Datei mensch3d117.js + globale
// FlivantoMensch3D117 (116/115/114/113/112-Aliase bleiben);
// hexRgb('__proto__'/'constructor') gab Prototyp/Funktion
// statt Farbe (Cache ohne Prototyp, Riesen-Key nicht
// gecacht); Ziel-Tanz wurde bei riesiger endlicher Zeit
// (1e308*4.2=Infinity) NaN = Figur verschwand (Phase
// modulo); pickFun/AnimOnce mit Riesen-Seed/-Signatur
// froren bzw. blaehten Speicher (gekappt/gehasht);
// Queue-Overflow unbegrenzt (5000 onDone = Speicher/
// Endposen-Flut, jetzt gedeckelt); finish() nullte endsAt
// wenn onDone einen neuen Job einreihte; supported()
// cachte false fuer immer (GPU-Reset blieb 2D-Hinweis,
// jetzt Retry nach 15s, true bleibt); sync() begrenzt
// Spieler/Figuren/canMove/dests/Farben (kaputter Stand =
// keine Pawn-/JSON-Flut). Lokale WebGL-Engine im
// UE5-Look, ehrlich kein UE5/Three-Original, kein CDN.
// Snapshot 116 (KI3, Aufgaben 7021-7030, Ziel-Version
// 2027.01.01-112, Refs ?v=113): Mensch lustig+fluessig,
// genau 8 Spiele kein neues, jeder genau EIN Wuerfel
// direkt am Haus/Figuren (boardDice116=false, nur aktiver
// tippbar), Felder/Figuren/Ziele >=56px (60px Treffer,
// Wuerfel 64px), Animationen NIE zeitgleich strikt
// nacheinander (Wuerfel->Hopfen->Arschtritt->Flug->
// ganzer Bildschirm zerbricht/Scherben fallen->Jubel->
// Spruch; Blitz->Flug->Spruch), Ziel-Figuren tanzen
// dauerhaft, 10s-Countdown erst nach Queue-Ende. 116
// repariert: Datei mensch3d116.js + globale
// FlivantoMensch3D116 (115/114/113/112-Aliase bleiben);
// Queue meldete waehrend clear()/Overflow-Endposen
// busy=false/remaining=0 (Countdown/Tipp konnte
// zeitgleich starten - jetzt busy bis Endposen fertig);
// supported() erzeugte je Render einen neuen WebGL-
// Kontext (jetzt gecacht); pickFun('constructor') gab
// undefined (Prototyp), Kurz-Hex #f00 war falsch;
// Sieger-Reset bei winnerSeat=null (Revanche gleicher
// Sieger jubelt wieder); Rauskommen mit Ziel >0
// teleportierte nach Feld 0 (jetzt Hopfen bis Ziel,
// Plan-Dauer gleich); WebGL-Kontext-Wiederherstellung
// + Render-Fehler faellt ehrlich auf 2D zurueck statt
// totem Canvas. Lokale WebGL-Engine im UE5-Look,
// ehrlich kein UE5/Three-Original, kein CDN.
// Snapshot 115 (KI3, Aufgaben 6921-6930, Ziel-Version
// 2027.01.01-111, Refs ?v=111): Mensch lustig+fluessig,
// genau 8 Spiele kein neues, jeder genau EIN Wuerfel
// direkt am Haus/Figuren (boardDice115=false, nur aktiver
// tippbar), Felder/Figuren/Ziele >=56px (60px Treffer,
// Wuerfel 64px), Animationen NIE zeitgleich strikt
// nacheinander (Wuerfel->Hopfen->Arschtritt->Flug->
// ganzer Bildschirm zerbricht/Scherben fallen->Jubel->
// Spruch; Blitz->Flug->Spruch), Ziel-Figuren tanzen
// dauerhaft, 10s-Countdown erst nach Queue-Ende. 115
// repariert: Datei mensch3d115.js + globale
// FlivantoMensch3D115 (114/113/112-Aliase bleiben);
// Queue reentrancy-sicher (clear() mitten in run()/
// onDone crashte bzw. liess Endposen parallel zu neu
// eingereihten Jobs laufen, Overflow-onDone ebenso);
// setView('3d') nutzte undefiniertes wrap (Crash);
// webgl114-on blieb beim Wechsel zu 2D stehen und
// toetete per CSS den 2D-Ziel-Tanz (jetzt 115/114/113
// immer zusammen an/aus); Hopfen auf max. 6 Schritte
// gedeckelt wie der Plan (Diff>6 = Plan/Lock zu kurz,
// kaputter Diff = Riesen-Loop); Ziel-Tanz-Pose NaN-
// sicher; Jubel-Endpose snappt auch Sieger-Figuren.
// Lokale WebGL-Engine im UE5-Look, kein CDN.
// Snapshot 114 (KI3, Aufgaben 6821-6830): Mensch lustig+
// fluessig 60fps, genau 8 Spiele kein neues, jeder genau
// EIN Wuerfel direkt am Haus/Figuren (boardDice114=false,
// nur aktiver tippbar), Felder/Figuren/Ziele >=56px (60px
// Treffer, Wuerfel 64px), Animationen NIE zeitgleich strikt
// nacheinander (Wuerfel->Hopfen->Arschtritt->Flug->ganzer
// Bildschirm zerbricht/Scherben fallen->Jubel->Spruch;
// Blitz->Flug->Spruch), Ziel-Figuren tanzen dauerhaft,
// 10s-Countdown erst nach Queue-Ende. 114: Datei
// mensch3d114.js, globale FlivantoMensch3D114 (113/112-
// Aliase bleiben), Auto-Refresh in games.js stoert die
// laufende Queue nicht (neuer Stand wird erst nach Queue-
// Ende gerendert/eingereiht). Lokale WebGL-Engine im
// UE5-Look, ehrlich kein UE5/Three-Original, kein CDN.
// Snapshot 113 (KI3, Aufgaben 6721-6730): Mensch lustig+
// fluessig, genau 8 Spiele kein neues, jeder genau EIN
// Wuerfel direkt am Haus/Figuren (boardDice113=false, nur
// aktiver tippbar), Felder/Figuren >=56px gut beruehrbar,
// Animationen strikt nacheinander nie zeitgleich
// (Wuerfel->Hopfen->Arschtritt->Flug->ganzer Bildschirm
// zerbricht/Scherben fallen->Jubel->Spruch; Blitz bei
// Pflichtverweigerung->Flug->Spruch), Ziel-Figuren tanzen
// dauerhaft, 10s-Zug-Anzeige erst nach Queue-Ende.
// 113 Auto-Status: Spielstand quasi live per Auto-Poll in
// games.js (kein manuelles Aktualisieren), hier dafuer
// Animations-Dedupe per Signatur (createAnimOnce113):
// derselbe Stand darf nie ein zweites Mal Wuerfel/Hopfen/
// Tritt/Scherben/Blitz/Spruch einreihen, auch wenn Poll,
// Aktions-Antwort und Re-Render denselben Stand liefern.
// Lokale WebGL-Engine im UE5-Look (mensch3d113.js), ehrlich
// kein UE5/Three-Original, kein CDN.
// Snapshot 112 (KI3, Aufgaben 6621-6630): Mensch lustig+
// fluessig, genau 8 Spiele kein neues/altes, jeder genau
// EIN Wuerfel direkt am Haus/Figuren (nur aktiver tippbar,
// kein Brett-/Zweit-Wuerfel, boardDice112=false), Treffer
// >=56px (Figur/Ziel 60, Wuerfel 64), Animationen NIE
// zeitgleich: Wuerfel->Hopfen->Arschtritt->Flug->ganzer
// Bildschirm zerbricht/Scherben fallen->Jubel->Spruch,
// Blitz->Flug->Spruch; Ziel-Figuren tanzen dauerhaft;
// 10s/Zug erst nach Queue-Ende, Werfen Pflicht sonst
// Blitz eigene Figur. 60fps-Auslegung: EIN rAF, Pooling
// (112: Jubel-Ziele einmal statt je Frame, Screen-Pawn-
// Zaehler statt Object.keys je Frame), nur transform/
// opacity im DOM. WebGL UE5-Look ehrlich: eigene lokale
// Engine (mensch3d113.js), kein CDN, kein UE5/Three-Orig.
// Snapshot 111 (KI3, Aufgaben 6521-6530): Mensch lustig+
// fluessig, 100x pingelig. Repariert: Queue-clear verschluckte
// onDone der laufenden Animation (Figur blieb versetzt),
// Queue-Deckel feuerte onDone SOFORT parallel, remainingMs=0
// bei verspaetetem Timer (Countdown/Unlock mitten in der
// Queue), Job-Endpose fiel aus wenn kein Frame vor dem
// naechsten Job kam (Kick-Pose lief in den Flug hinein),
// Jubel traf alle gezogenen statt nur Ziel-Figuren, Partikel
// lebten bei Frame-Drops in den naechsten Schritt hinein,
// Kamera-/Ziel-Scratch statt Allokationen je Frame, stale
// Tipp-Ziele entfernter Spieler. Datei mensch3d113.js,
// globale FlivantoMensch3D113 (110-Alias bleibt), lokale
// WebGL-Engine im UE5-Look, ehrlich kein UE5/Three-Original.
// Snapshot 110 (KI3, Aufgaben 6421-6430): Mensch-Frontend
// 100x kleinlich nachgeprueft. Repariert u.a.: Opfer wurde
// per snapPositions nach dem Hopfen schon ins Haus teleportiert
// (vor Arschtritt/Flug), Jubel lief bei Ziel-Figuren leer,
// statische _burst/_fired-Flags blieben nach Queue-Abbruch
// haengen (Scherben/Konfetti fielen aus), Reduced-Motion-
// Spruch/Riss liefen laenger als ihr Queue-Schritt (0 ms),
// Konfetti kam nach dem Spruch statt vor ihm, Wuerfel-Emoji
// in Spruechen = zweiter Wuerfel. Fluessig: Kamera-/Tanz-/
// Projektions-Scratch statt Allokationen je Frame.
// Snapshot 109 (KI3, Aufgaben 6321-6330, Version
// 2027.01.01-105): Mensch laeuft lustig + fluessig.
// - Lustig: Figuren-Sprueche/Reaktionen (pickFun109, rein
//   deterministisch je Ereignis+Seed) als eigener letzter
//   Queue-Schritt "spruch" (Wuerfel -> Hopfen -> Arschtritt
//   -> Flug -> Vollbild-Scherben -> Jubel -> Spruch; Blitz
//   -> Flug -> Spruch), nie zeitgleich mit einer anderen
//   Animation. Ziel-Figuren tanzen dauerhaft (Arme winkend
//   versetzt, Reduced Motion = statische Jubel-Pose).
// - Fluessig 60fps-Ziel: EIN rAF-Loop, kein Layout-Read im
//   Loop (Canvas-Rect gecacht, Invalidierung per Resize/
//   Scroll ausserhalb), Mesh-/Matrix-/Uniform-Pooling statt
//   Allokationen je Frame, Schattenkarte nur bei Bedarf/
//   adaptiv, dynamische Aufloesung (DPR sinkt bei langsamen
//   Frames, steigt wieder), nur transform/opacity im DOM.
// - Jeder Spieler genau EIN eigener Wuerfel direkt an
//   seinem Haus (DOM in games.js, kein Brett-/Zentral-
//   Wuerfel, boardDice109=false), nur der aktive ist aktiv.
// - Trefferflaeche Figur/Ziel 60px Durchmesser (Radius 30,
//   naechstes Ziel gewinnt), zweiter Finger bricht ab.
// - UE5-Look ehrlich: eigene kompakte lokale WebGL-Engine
//   im Three.js-Stil, KEIN CDN, kein Fremd-Code, offline.
//   Kein WebGL/Kontext verloren/2D: 2D/CSS-Fallback in
//   games.js mit derselben Queue-Reihenfolge. Genau 8 Spiele.
(function (global) {
  'use strict';

  // Feste Animations-Dauern (ms). games.js plant die Sperre
  // (anderer erst wuerfeln, wenn fertig) + Countdown-Start
  // mit genau diesen Werten, die Queue spielt sie ab.
  var DUR109 = { dice: 980, hopStep: 240, enter: 550, kick: 780,
    fly: 1050, shatter: 1500, blitz: 650, cheer: 900,
    spruch: 950, confetti: 1800 };
  // 110 Reduced Motion: Bewegung aus, aber statischer Riss
  // (700 ms) und lesbarer Spruch (1600 ms) dauern echt so
  // lange - ihr Queue-Schritt muss das abdecken, sonst laeuft
  // der naechste Zug/Countdown zeitgleich daneben.
  var REDUCED_DUR110 = { shatter: 700, spruch: 1600 };
  // 133: feste Zauber-Wuerfel-/Zug-Werte (eine Quelle).
  // 134: travel 720 (360 hin + 360 zurueck, gerade Linie)
  // + settle 260 = 980 Queue-Schritt. knock 240 je Pass
  // (Hin+Rueck), letzter Treffer <=720, Ende <=960 < 980.
  // radiusPx 20 = halbe sichtbare Wuerfelbreite (40px):
  // Winkel = Weg/Radius ist dann Rollen ohne Rutschen.
  var DICE134 = { count: 1, position: 'center', sizePx: 40,
    hitPx: 64, travelMs: 720, legMs: 360, settleMs: 260,
    knockMs: 240, totalMs: 980, radiusPx: 20,
    straightLine: true, orbit: false, boardDice: false,
    houseDice: false, oppositeSum: 7,
    // 153/KI20 Zusatz Hats: 3D-Parabelwurf (Bodenlinie
    // bleibt gerade, Hoehe Parabel je Bein), dynamischer
    // Schatten, Bounce im Settle, Vibration nur Opt-in.
    throwKind: 'parabola', parabola: true, peakPx: 64,
    bounceMs: 260, dynamicShadow: true,
    vibrationOptIn: true, vibrationKey:
      'flivanto-dice-vibration' };
  var DICE133 = DICE134; // 134 Alias, gleiche Werte
  var DICE135 = DICE134; // 135 Alias, gleiche Werte
  var DICE137 = DICE134; // 137 Alias
  var DICE138 = DICE134; // 138 Alias
  var DICE139 = DICE134; // 139 Alias, gleiche Werte
  var DICE140 = DICE134; // 140 Alias, gleiche Werte
  var DICE141 = DICE134; // 141 Alias, gleiche Werte
  var DICE142 = DICE134; // 142 Alias, gleiche Werte
  var DICE143 = DICE134; var DICE144 = DICE134; // 144
  var DICE145 = DICE134; // 145
  var DICE147 = DICE134; // 147
  var DICE146 = DICE134; // 146
  var DICE148 = DICE134; // 148
  var DICE149 = DICE134; // 149
  var TURN134 = { turnMs: 10000, mustCapture: true,
    blitzOnMissedCapture: true, systemAutoMove: true };
  var TURN133 = TURN134;
  var TURN135 = TURN134; // 135
  var TURN137 = TURN134; // 137
  var TURN138 = TURN134; // 138
  var TURN139 = TURN134; // 139
  var TURN140 = TURN134; // 140
  var TURN141 = TURN134; // 141
  var TURN142 = TURN134; // 142 (10s erst nach Queue)
  var TURN143 = TURN134; var TURN144 = TURN134; // 144
  var TURN145 = TURN134; // 145
  var TURN147 = TURN134; // 147
  var TURN146 = TURN134; // 146
  var TURN148 = TURN134; // 148
  var TURN149 = TURN134; // 149
  // 133: Wuerfel-Gesichter wie DOM (games.js): vorne 1,
  // hinten 6, rechts 3, links 4, oben 2, unten 5.
  var DICE_FACES133 = { front: 1, back: 6, right: 3,
    left: 4, top: 2, bottom: 5 };
  var DICE_ROT133 = { 1: [0, 0], 2: [-90, 0], 3: [0, -90],
    4: [0, 90], 5: [90, 0], 6: [0, 180] };
  function qMul133(a, b) { // a (x) b, [w,x,y,z]
    return [a[0]*b[0]-a[1]*b[1]-a[2]*b[2]-a[3]*b[3],
      a[0]*b[1]+a[1]*b[0]+a[2]*b[3]-a[3]*b[2],
      a[0]*b[2]-a[1]*b[3]+a[2]*b[0]+a[3]*b[1],
      a[0]*b[3]+a[1]*b[2]-a[2]*b[1]+a[3]*b[0]];
  }
  function qAxis133(ax, ay, az, deg) {
    var l = Math.hypot(ax, ay, az) || 1;
    var h = deg * Math.PI / 360, sn = Math.sin(h);
    return [Math.cos(h), ax/l*sn, ay/l*sn, az/l*sn];
  }
  function qInv133(q) {
    var n = q[0]*q[0]+q[1]*q[1]+q[2]*q[2]+q[3]*q[3] || 1;
    return [q[0]/n, -q[1]/n, -q[2]/n, -q[3]/n];
  }
  function qEuler133(rxDeg, ryDeg) { // CSS rotateX then Y
    return qMul133(qAxis133(1,0,0,rxDeg),
      qAxis133(0,1,0,ryDeg));
  }
  function qMatrix133(q) { // CSS matrix3d, spaltenweise
    var w=q[0],x=q[1],y=q[2],z=q[3];
    var r00=1-2*(y*y+z*z), r01=2*(x*y-z*w), r02=2*(x*z+y*w);
    var r10=2*(x*y+z*w), r11=1-2*(x*x+z*z), r12=2*(y*z-x*w);
    var r20=2*(x*z-y*w), r21=2*(y*z+x*w), r22=1-2*(x*x+y*y);
    return 'matrix3d(' + [r00,r10,r20,0, r01,r11,r21,0,
      r02,r12,r22,0, 0,0,0,1].map(function (v) {
        return Math.round(v*10000)/10000; }).join(',') + ')';
  }
  // 134: echter Roll-Plan statt Kreisen/Orbit/Zigzag.
  // EINE gerade Linie: Mitte -> Ziel an der Brettseite
  // (Diagonale je Ergebnis, 4 Richtungen) -> auf exakt
  // derselben Linie zurueck in die Mitte. Kein Kreis,
  // kein Dreieck, keine Richtungswechsel ausser dem
  // einen Umkehrpunkt (dort steht der Wuerfel kurz:
  // Ease-in-out je Bein, Tempo 0 an Start/Umkehr/Ende).
  // Drehung: Achse senkrecht zur Fahrt (-dy,dx,0),
  // Winkel = zurueckgelegter Weg / Radius (20px) mit
  // Vorzeichen der Fahrt: hin +, zurueck dreht er echt
  // zurueck (Rollen ohne Rutschen, Augen laufen ueber
  // die echten Nachbarflaechen und wieder zurueck).
  // Start-/Endpose = Ergebnis-Pose (DOM zeigt den
  // Server-Wert schon), Landung Mitte klar lesbar.
  // Kein Huepfen/Squash: Bodenkontakt die ganze Fahrt.
  var DICE_TARGETS134 = [[79,27],[79,73],[21,73],[21,27]];
  function easeInOut134(u) {
    u = Math.max(0, Math.min(1, u));
    return u < 0.5 ? 2 * u * u
      : 1 - Math.pow(-2 * u + 2, 2) / 2;
  }
  function diceRollPlan134(value, boardPx) {
    // 142: Wert als String ("6" aus Dataset/Server) zaehlt
    // wie in rollCenterDie (140) - Plan zeigte sonst 1.
    var vNum142 = num120(value);
    var v = Number.isInteger(vNum142) && vNum142 >= 1 &&
      vNum142 <= 6 ? vNum142 : 1;
    // 142: Brett darf nicht-quadratisch sein ({w,h}/[w,h]):
    // Weg in echten px je Achse, sonst Rutschen in einer
    // Achse + falsche Treffer. Zahl = quadratisch wie bisher.
    // Kleines Brett (<40px) ehrlich nehmen statt 360 zu
    // raten (Wuerfel schoss sonst weit uebers Brett).
    var bw142 = 360, bh142 = 360;
    if (boardPx && typeof boardPx === 'object') {
      var ow142 = num120(boardPx.w != null ? boardPx.w
        : boardPx[0]);
      var oh142 = num120(boardPx.h != null ? boardPx.h
        : boardPx[1]);
      if (isFinite(ow142) && ow142 > 0) bw142 = ow142;
      if (isFinite(oh142) && oh142 > 0) bh142 = oh142;
      else bh142 = bw142;
    } else if (isFinite(num120(boardPx)) &&
        num120(boardPx) > 0) {
      bw142 = bh142 = num120(boardPx);
    }
    var px = Math.min(bw142, bh142);
    var tgt = DICE_TARGETS134[(v - 1) % 4];
    var pts = [[50,50], tgt.slice(), [50,50]];
    var legPct = Math.hypot(tgt[0] - 50, tgt[1] - 50);
    var legPx = Math.hypot((tgt[0] - 50) / 100 * bw142,
      (tgt[1] - 50) / 100 * bh142);
    var maxAngle = legPx / DICE134.radiusPx * 180 / Math.PI;
    var dx = tgt[0] - 50, dy = tgt[1] - 50;
    // 142: Achse senkrecht zur echten px-Fahrtrichtung
    // (nicht %-Richtung), sonst taumelt/rutscht er auf
    // nicht-quadratischem Brett seitlich.
    var dirPx142 = Math.hypot(dx * bw142, dy * bh142) || 1;
    var axis = [-dy * bh142 / dirPx142,
      dx * bw142 / dirPx142, 0];
    var rot = DICE_ROT133[v];
    var qFinal = qEuler133(rot[0], rot[1]);
    var samples = [], N = 72, i; // 139: 10ms-Schritte
    for (i = 0; i <= N; i++) {
      var tMs = i / N * DICE134.travelMs;
      // Bein-Anteil f: 0..1 hin, 1..0 zurueck (Position
      // auf der geraden Linie), Winkel folgt f exakt.
      var leg = tMs <= DICE134.legMs ? 0 : 1;
      var lu = leg === 0 ? tMs / DICE134.legMs
        : (tMs - DICE134.legMs) / DICE134.legMs;
      var e = easeInOut134(lu);
      var f = leg === 0 ? e : 1 - e;
      if (i === 0 || i === N) f = 0;
      if (tMs === DICE134.legMs) f = 1;
      var x = 50 + dx * f, y = 50 + dy * f;
      // 153/KI20 Parabel: Hoehe ueber der geraden
      // Bodenlinie, 0 an Mitte/Umkehr, Peak Beinmitte.
      var legF153 = leg === 0 ? f : 1 - f;
      var height01153 = 4 * legF153 * (1 - legF153);
      var peakPx153 = Math.max(28, Math.min(72,
        Math.min(bw142, bh142) * 0.18));
      var zPx153 = peakPx153 * height01153;
      var angle = maxAngle * f;
      var q = qMul133(qAxis133(axis[0], axis[1], 0, angle),
        qFinal);
      samples.push({ t: i / N, ms: Math.round(tMs),
        x: x, y: y, f: f, leg: leg, angleDeg: angle,
        axis: axis.slice(), hopPx: zPx153, zPx: zPx153,
        height01: height01153, peakPx: peakPx153,
        shadowScale: 1.15 - 0.45 * height01153,
        shadowOpacity: 0.42 - 0.24 * height01153,
        scale: 1 + 0.18 * height01153,
        q: q, matrix: qMatrix133(q) });
    }
    return { value: v, travelMs: DICE134.travelMs,
      legMs: DICE134.legMs, settleMs: DICE134.settleMs,
      knockMs: DICE134.knockMs, totalMs: DICE134.totalMs,
      points: pts, target: tgt.slice(), straight: true,
      orbit: false, legPx: legPx, maxAngleDeg: maxAngle,
      boardPx: px, boardW: bw142, boardH: bh142, // 142
      parabola: true, throwKind: 'parabola', // 153/KI20
      peakPx: Math.max(28, Math.min(72, px * 0.18)),
      bounceMs: DICE134.bounceMs, dynamicShadow: true,
      vibrationOptIn: true,
      axis: axis.slice(), samples: samples,
      finalRot: rot.slice(), faces: DICE_FACES133 };
  }
  var diceRollPlan133 = diceRollPlan134; // 134 Alias
  var diceRollPlan135 = diceRollPlan134; // 135 Alias
  var diceRollPlan137 = diceRollPlan134; // 137
  var diceRollPlan138 = diceRollPlan134; // 138
  var diceRollPlan139 = diceRollPlan134; // 139
  var diceRollPlan140 = diceRollPlan134; // 140
  var diceRollPlan141 = diceRollPlan134; // 141
  var diceRollPlan142 = diceRollPlan134; // 142
  var diceRollPlan143 = diceRollPlan134; // 144
  var diceRollPlan144 = diceRollPlan134; // 144
  var diceRollPlan145 = diceRollPlan134; // 145
  var diceRollPlan147 = diceRollPlan134; // 147
  var diceRollPlan146 = diceRollPlan134; // 146
  var diceRollPlan148 = diceRollPlan134; // 148
  var diceRollPlan149 = diceRollPlan134; // 149
  var diceHitTimes135 = null; // unten = diceHitTimes134
  // 134: Trefferzeiten einer Figur auf der Roll-Linie.
  // Projektion f (0=Mitte,1=Umkehrpunkt); Abstand in %
  // Brett. Hin-Treffer bei Ease-Zeit zu f, Rueck-Treffer
  // bei legMs + Ease-Zeit zu (1-f)... exakt: zurueck ist
  // f(t)=1-ease(u), also u=easeInv(1-f). Nahe Mitte
  // (f<0.10) kein Treffer (Wuerfel steht dort schon),
  // am Umkehrpunkt nur ein Treffer (hin=rueck).
  function easeInOutInv134(e) {
    e = Math.max(0, Math.min(1, e));
    return e < 0.5 ? Math.sqrt(e / 2)
      : 1 - Math.sqrt((1 - e) / 2);
  }
  function diceHitTimes134(plan, tx, ty) {
    // 149: String/Symbol/kaputter Plan warf (isFinite(Symbol)
    // TypeError, plan.target undefined) - ehrlich keine Treffer.
    tx = num120(tx); ty = num120(ty);
    if (!plan || !Array.isArray(plan.target) ||
        !isFinite(num120(plan.target[0])) ||
        !isFinite(num120(plan.target[1])) ||
        !isFinite(tx) || !isFinite(ty)) return [];
    var dx = plan.target[0] - 50, dy = plan.target[1] - 50;
    // 142: Projektion/Abstand in px (s. Kontakt unten),
    // %-Raum verzerrt bei nicht-quadratischem Brett.
    var bwHit142 = isFinite(num120(plan.boardW)) &&
      num120(plan.boardW) > 0 ? num120(plan.boardW) : 360;
    var bhHit142 = isFinite(num120(plan.boardH)) &&
      num120(plan.boardH) > 0 ? num120(plan.boardH) : bwHit142;
    var dxPx142 = dx / 100 * bwHit142;
    var dyPx142 = dy / 100 * bhHit142;
    var len2 = dxPx142 * dxPx142 + dyPx142 * dyPx142 || 1;
    var f = (((tx - 50) / 100 * bwHit142) * dxPx142 +
      ((ty - 50) / 100 * bhHit142) * dyPx142) / len2;
    // 142: Kontakt = Wuerfel-Radius 20px + Figuren-Radius
    // ~4,4% Brett, in % umgerechnet. Feste 9% verfehlten
    // Figuren auf kleinem Brett (240px: Kontakt 12,7%)
    // und warfen Geister auf grossem (800px: 6,9%).
    var contact142 = 20 + // px, s. oben
      0.044 * Math.min(bwHit142, bhHit142);
    // 142: Figur knapp HINTER dem Umkehrpunkt, aber im
    // Kontakt zur Wuerfelkante, wurde nie getroffen.
    // f fuer die Zeit auf 1 klemmen (Treffer am Umkehr).
    if (f < 0.10 - 1e-9) return [];
    var fClamp142 = Math.min(1, f);
    var cx = 50 + dx * fClamp142, cy = 50 + dy * fClamp142;
    if (Math.hypot((tx - cx) / 100 * bwHit142,
        (ty - cy) / 100 * bhHit142) > contact142)
      return []; // 142 Abstand in px
    f = fClamp142;
    // 153/KI20: kaputter Plan ohne legMs/knockMs gab
    // [NaN,NaN] (Timer 0, Geist-Knock) statt Standard.
    var legMs153 = isFinite(num120(plan.legMs)) &&
      num120(plan.legMs) > 0 ? num120(plan.legMs)
      : DICE134.legMs;
    var knockMs153 = isFinite(num120(plan.knockMs)) &&
      num120(plan.knockMs) >= 0 ? num120(plan.knockMs)
      : DICE134.knockMs;
    var out = Math.round(easeInOutInv134(f) * legMs153);
    var back = Math.round(legMs153 +
      easeInOutInv134(1 - f) * legMs153);
    if (back - out < knockMs153 + 40) return [out];
    return [out, back];
  }
  diceHitTimes135 = diceHitTimes134; // 135 Alias
  var diceHitTimes137 = diceHitTimes134; // 137
  var diceHitTimes138 = diceHitTimes134; // 138
  var diceHitTimes139 = diceHitTimes134; // 139
  var diceHitTimes140 = diceHitTimes134; // 140
  var diceHitTimes141 = diceHitTimes134; // 141
  var diceHitTimes142 = diceHitTimes134; // 142
  var diceHitTimes149 = diceHitTimes134; // 149
  // 153/KI20 Vibration nur wenn Geraet kann UND Nutzer
  // erlaubt hat (Toolbar-Opt-in localStorage oder
  // opts.vibrate===true), nie bei Reduced/versteckt.
  function magicDieVibrationAllowed(opts) {
    opts = opts || {};
    if (opts.reduced || opts.vibrate === false)
      return false;
    var allowed153 = opts.vibrate === true;
    if (!allowed153) {
      try {
        allowed153 = typeof localStorage !== 'undefined' &&
          localStorage.getItem(DICE134.vibrationKey) === '1';
      } catch (e) { allowed153 = false; }
    }
    if (!allowed153) return false;
    try {
      return typeof navigator !== 'undefined' &&
        typeof navigator.vibrate === 'function' &&
        (typeof document === 'undefined' ||
          !document.hidden);
    } catch (e) { return false; }
  }
  function magicDieVibrate(opts, pattern) {
    if (!magicDieVibrationAllowed(opts)) return false;
    try { return navigator.vibrate(pattern) !== false; }
    catch (e) { return false; }
  }
  // 133: Umwerfen-Pose rein (Test): faellt + steht exakt
  // gleiches Feld auf (x/z aendern sich nie).
  function knockPose134(elapsedMs, delayMs) {
    var d = Math.max(0, Math.min(DICE134.travelMs,
      Math.round(num120(delayMs) || 0)));
    var el = num120(elapsedMs);
    if (!isFinite(el) || el < d) return { lean: 0, active: false,
      pending: isFinite(el) && el >= 0, done: false };
    var p = (el - d) / DICE133.knockMs;
    if (p >= 1) return { lean: 0, active: false,
      pending: false, done: true };
    return { lean: Math.sin(p * Math.PI) * 1.35,
      active: true, pending: false, done: false };
  }
  var knockPose133 = knockPose134; // 134 Alias
  var knockPose135 = knockPose134; // 135 Alias
  var knockPose137 = knockPose134; // 137
  var knockPose138 = knockPose134; // 138
  var knockPose139 = knockPose134; // 139
  var knockPose140 = knockPose134; // 140
  var knockPose141 = knockPose134; // 141
  var knockPose142 = knockPose134; // 142
  // 133: FX (Wuerfel/Scherben/Spruch/Konfetti) nur feuern,
  // wenn der erste Frame rechtzeitig kommt - spaet (Hinter-
  // grund/Frame-Drop) wuerde die DOM-Animation in den
  // naechsten Queue-Schritt hineinlaufen (zeitgleich).
  function fxShouldFire133(name, elapsedMs, reduced) {
    if (reduced) return name === 'shatter' ||
      name === 'spruch';
    var el = num120(elapsedMs);
    return isFinite(el) && el >= 0 && el <= 180;
  }
  // 120: Symbol/BigInt/werfende Objekte warfen in Number()/
  // String() (Plan/Tanz/Queue/Spruch froren den Render ein).
  // Nur echte Zahlen/Strings zaehlen, Rest = ehrlicher Fallback.
  function num120(x) {
    try {
      if (typeof x !== 'number' && typeof x !== 'string')
        return NaN;
      return Number(x);
    } catch (e) { return NaN; }
  }
  function str120(x) {
    try {
      if (typeof x === 'string') return x;
      if (typeof x === 'number' && isFinite(x)) return String(x);
      return '';
    } catch (e) { return ''; }
  }

  // 124: Sitz-Schluessel wie games.js seatKey124. IDs
  // >64 Zeichen wurden auf 64 gekuerzt: zwei Spieler mit
  // gleichem 64er-Praefix verschmolzen (einer verschwand,
  // Tokens/Wuerfel falsch). Jetzt Praefix+Hash+Laenge
  // (<=64, idempotent: fertiger Schluessel bleibt gleich).
  function seatKey124(v) {
    if (typeof v === 'number' && isFinite(v)) return String(v);
    if (typeof v !== 'string' || !v) return null;
    if (v.length <= 64 &&
        !/^~124~/.test(v)) return v;
    if (/^~124~[\s\S]{0,38}~[0-9a-z]+~[0-9a-z]+~\d+$/.test(v) &&
        v.length <= 64) return v;
    var h1 = 2166136261, h2 = 5381;
    for (var i = 0; i < v.length; i++) {
      var c = v.charCodeAt(i);
      h1 ^= c; h1 = Math.imul(h1, 16777619);
      h2 = (Math.imul(h2, 33) ^ c) >>> 0;
    }
    var pre = v.slice(0, 38);
    var last = pre.charCodeAt(pre.length - 1);
    if (last >= 0xD800 && last <= 0xDBFF) pre = pre.slice(0, -1);
    return '~124~' + pre + '~' + (h1 >>> 0).toString(36) +
      '~' + h2.toString(36) + '~' + v.length;
  }

  // ---- Animations-Queue: strikt nacheinander ----
  // Ein Job laeuft, alle anderen warten. enqueue() gibt die
  // Gesamt-Wartezeit bis zum Ende dieses Jobs zurueck, damit
  // die Sperre exakt bis zum Queue-Ende reicht. Scheduler
  // ist injizierbar (Tests mit virtueller Uhr, 100x).
  function createQueue109(opts) {
    opts = opts || {};
    var rawNow120 = typeof opts.now === 'function'
      ? opts.now : null;
    // 120: kaputte Uhr (NaN/String/Throw) meldete NaN-
    // Restzeit = Countdown/Sperre rechneten mit NaN.
    var now = function () {
      try {
        var t120 = rawNow120 ? num120(rawNow120()) : NaN;
        return isFinite(t120) ? t120 : Date.now();
      } catch (e) { return Date.now(); }
    };
    var schedule = opts.schedule || function (fn, ms) {
      return setTimeout(fn, ms); };
    var cancel = opts.cancel || function (id) { clearTimeout(id); };
    var jobs = [], running = null, timer = null, endsAt = 0;
    var overflow111 = []; // 111: onDone gedeckelter Jobs, erst
    // wenn die Queue leer ist (nie parallel/teleportierend)
    // 115: defer115>0 = clear()/Overflow-Flush laeuft gerade
    // seine onDone-Endposen ab; neu eingereihte Jobs duerfen
    // erst danach starten, sonst laeuft ihre Animation
    // zeitgleich zu den Endposen der alten Jobs.
    var defer115 = 0;
    var log = [];
    function remainingMs115() {
      // 111: verspaeteter Timer (Hintergrund/Drosselung)
      // darf nicht 0 melden, solange Jobs offen sind.
      // 124: Uhr sprang zurueck (NTP/Zeitzone/Datum) =
      // endsAt/start lagen Stunden in der Zukunft, die
      // Restzeit meldete Stunden und Countdown/Sperre
      // hingen, obwohl die Jobs in Sekunden enden. Die
      // ehrliche Obergrenze ist die Summe der Job-ms.
      var cap124 = running ? running.ms : 0;
      for (var ci124 = 0; ci124 < jobs.length; ci124++)
        cap124 += jobs[ci124].ms;
      var byEnds = endsAt
        ? Math.min(cap124, Math.max(0, endsAt - now())) : 0;
      // 116: Endposen (clear/Overflow, defer115) laufen
      // noch = Queue ist NICHT frei (nie zeitgleich).
      if (!running && !jobs.length)
        return Math.max(byEnds,
          (defer115 > 0 || overflow111.length) ? 1 : 0);
      var sum = 0;
      // 123: laufender Job zaehlt mind. 1 ms - verspaeteter
      // Timer (Hintergrund-Drosselung) meldete sonst nur die
      // Warte-Jobs, als waere der laufende schon fertig.
      if (running) sum += Math.min(running.ms, Math.max(1,
        running.startedAt + running.ms - now())); // 124
      for (var i = 0; i < jobs.length; i++) sum += jobs[i].ms;
      return Math.min(cap124, Math.max(byEnds, sum, 1));
    }
    var overflowGen124 = 0; // 124 clear() bricht Flush ab
    function flushOverflow111() {
      if (running || jobs.length || defer115 > 0) return;
      var list = overflow111; overflow111 = [];
      if (!list.length) return;
      var gen124 = overflowGen124;
      defer115++;
      for (var fi124 = 0; fi124 < list.length; fi124++) {
        // 124: clear() (Raumwechsel) mitten im Flush =
        // restliche Endposen sind Geister des alten Raums.
        if (gen124 !== overflowGen124) break;
        try { list[fi124](); } catch (e) {}
      }
      defer115--;
      pump();
    }
    function pump() {
      if (defer115 > 0) return; // 115: erst Endposen fertig
      // 111: iterativ statt Rekursion bei vielen 0-ms-Jobs
      // (Reduced Motion: fast alle Schritte 0 ms).
      while (!running && jobs.length) {
        var job115 = jobs.shift();
        running = job115;
        running.startedAt = now();
        log.push({ name: running.name, start: running.startedAt,
          ms: running.ms, end: running.startedAt + running.ms });
        if (log.length > 60) log.shift();
        try { if (running.run) running.run(); } catch (e) {}
        // 115: run() kann clear() gerufen haben (Raumwechsel
        // mitten im Job) - dann ist dieser Job schon beendet
        // (onDone lief in clear), kein Timer/Crash mehr.
        if (running !== job115) {
          if (defer115 > 0) return;
          continue;
        }
        if (running.ms > 0) {
          // 122: Timer an DIESEN Job binden - ein veralteter
          // Timer (Cancel wirkungslos/verspaetet) beendete
          // sonst den naechsten Job vorzeitig (Animationen
          // liefen dann zeitgleich/Countdown zu frueh).
          var job122 = running;
          try {
            var tid124 = schedule(function () {
              finish(job122); }, running.ms);
            // 124: synchroner Scheduler hat den Job (und
            // evtl. den naechsten) schon beendet - seine
            // Timer-ID darf den echten Timer nicht
            // ueberschreiben (clear wuerde falsch loeschen).
            if (running === job122) timer = tid124;
          } catch (e) { timer = null; finish(job122); }
          return;
        }
        var done0 = running; running = null;
        // 123: onDone darf einreihen, aber der neue Job
        // startet erst NACH der Endpose (nie zeitgleich).
        defer115++;
        if (done0.onDone) {
          try { done0.onDone(); } catch (e) {} }
        defer115--;
        if (defer115 > 0) return;
      }
      if (!running && !jobs.length) {
        endsAt = 0;
        flushOverflow111();
      }
    }
    function finish(expected122) {
      if (expected122 && running !== expected122) return; // 122
      if (timer != null) { try { cancel(timer); } catch (e) {} }
      timer = null;
      var done = running; running = null;
      defer115++; // 123 s. pump: Endpose vor naechstem Job
      if (done && done.onDone) { try { done.onDone(); } catch (e) {} }
      defer115--;
      // 117: onDone kann einen neuen Job eingereiht haben
      // (running!=null) - endsAt dann NICHT nullen.
      if (!running && !jobs.length && !overflow111.length)
        endsAt = 0;
      pump();
    }
    return {
      enqueue: function (name, ms, run, onDone) {
        ms = Math.min(10000, Math.max(0,
          Math.round(num120(ms) || 0)));
        if (jobs.length >= 64) { // 122 Deckel (2 Zuege passen): Animation faellt
          // aus, aber onDone (Endstand) erst nach Queue-Ende.
          // 117: Overflow selbst gedeckelt (Spam = sonst
          // tausende Endposen auf einmal + Speicherflut).
          if (onDone && overflow111.length < 32)
            overflow111.push(onDone);
          // 115: Restzeit ehrlich (Timer kann verspaetet
          // sein, endsAt allein meldete dann 0 = Countdown
          // mitten in der Animation).
          return remainingMs115();
        }
        var t = now();
        // 115: Backlog aus echter Restzeit statt nur endsAt,
        // damit ein verspaeteter Timer die Sperre nicht
        // verkuerzt.
        // 122: auch waehrend Endposen (defer/Overflow)
        // ehrliche Restzeit, sonst Sperre zu kurz.
        var backlog115 = (running || jobs.length ||
          defer115 > 0 || overflow111.length)
          ? remainingMs115() : 0;
        endsAt = t + backlog115 + ms;
        jobs.push({ name: (str120(name) || 'anim').slice(0, 40),
          ms: ms, run: run, onDone: onDone });
        pump();
        return Math.max(0, endsAt - t);
      },
      busy: function () {
        // 116: auch waehrend Endposen/Overflow-Flush busy.
        return !!running || jobs.length > 0 ||
          defer115 > 0 || overflow111.length > 0; },
      remainingMs: remainingMs115,
      current: function () {
        return running ? { name: running.name, ms: running.ms,
          startedAt: running.startedAt } : null; },
      pendingNames: function () {
        return (running ? [running.name] : []).concat(
          jobs.map(function (j) { return j.name; })); },
      log: function () { return log.slice(); },
      clear: function () {
        overflowGen124++; // 124 Flush-Reste abbrechen
        overflow111 = []; // 124 keine Geist-Endposen
        // 111: auch laufender Job bekommt onDone (Endstand),
        // sonst bleibt die Figur in Kick-/Flug-Pose stehen.
        // 115: defer115 haelt waehrend der Endposen jeden
        // neu eingereihten Job zurueck (nie zeitgleich).
        var dropped = jobs; jobs = []; endsAt = 0;
        if (timer != null) { try { cancel(timer); } catch (e) {} }
        timer = null;
        var wasRunning = running; running = null;
        defer115++;
        if (wasRunning && wasRunning.onDone) {
          try { wasRunning.onDone(); } catch (e) {} }
        dropped.forEach(function (j) {
          if (j.onDone) { try { j.onDone(); } catch (e) {} }
        });
        defer115--;
        if (!jobs.length) flushOverflow111();
        else pump();
      }
    };
  }

  // Reine Plan-Rechnung (keine Seiteneffekte): welche Schritte
  // in welcher Reihenfolge, wie lange gesamt. input:
  // {dice, blitz, moves:[{steps,enter}], captures, cheer,
  //  confetti, reduced}
  function planSteps109(input) {
    input = input || {};
    var steps = [];
    function add(name, ms) {
      var eff = input.reduced
        ? (REDUCED_DUR110[name] || 0) : ms;
      steps.push({ name: name, ms: eff }); }
    if (input.dice) add('dice', DUR109.dice);
    if (input.blitz) {
      add('blitz', DUR109.blitz);
      add('blitz-fly', DUR109.fly);
    }
    (Array.isArray(input.moves) ? input.moves : [])
      .slice(0, 16).forEach(function (m, i) {
      if (!m) return;
      // 111: Schritte klemmen (kaputter Stand = keine
      // Minuten-Queue), Mensch zieht max. 6 Felder.
      // 116: Rauskommen + weitere Felder (Poll verpasst)
      // = enter + Hopfen, sonst Teleport nach Feld 0.
      add('hop' + i, m.enter
        ? DUR109.enter + Math.min(5, Math.max(0,
            Math.floor(num120(m.steps) || 1) - 1)) *
            DUR109.hopStep
        : Math.min(6, Math.max(1,
            Math.floor(num120(m.steps) || 1))) * DUR109.hopStep);
    });
    // 155/KI17: max. 16 Opfer fliegen in der Queue wirklich
    // (normaler Schlag max. 12 Gegner, aber Poll-Diff/Reset
    // kann alle 16 Figuren heimschicken) - Plan-Deckel 15
    // machte Sperre/10s-Countdown einen Flug zu kurz.
    var cap = Math.min(16,
      Math.max(0, Math.floor(num120(input.captures) || 0)));
    if (cap > 0) {
      add('kick', DUR109.kick);
      for (var c = 0; c < cap; c++) add('victim-fly' + c, DUR109.fly);
      add('shatter', DUR109.shatter);
    }
    if (input.cheer) add('cheer', DUR109.cheer);
    // 110: Konfetti gehoert zum Jubel, Spruch bleibt letzter
    // Schritt (vorher Konfetti NACH dem Spruch).
    if (input.confetti) add('confetti', DUR109.confetti);
    if (input.fun) add('spruch', DUR109.spruch);
    var ms = steps.reduce(function (s, x) { return s + x.ms; }, 0);
    return { steps: steps, ms: ms };
  }

  function webglSupported109(doc) {
    try {
      if (!doc || !doc.createElement) return false;
      var c = doc.createElement('canvas');
      var gl = c.getContext && (c.getContext('webgl2') ||
        c.getContext('webgl') || c.getContext('experimental-webgl'));
      if (!gl) return false;
      var lose = gl.getExtension && gl.getExtension('WEBGL_lose_context');
      if (lose && lose.loseContext) lose.loseContext();
      return true;
    } catch (e) { return false; }
  }

  // ---- kleine Mathe (Three.js-Stil, spaltenweise Mat4) ----
  function mIdent() { return [1,0,0,0, 0,1,0,0, 0,0,1,0, 0,0,0,1]; }
  function mMulInto(o, a, b) {
    for (var c = 0; c < 4; c++) for (var r = 0; r < 4; r++) {
      var s = 0;
      for (var k = 0; k < 4; k++) s += a[k * 4 + r] * b[c * 4 + k];
      o[c * 4 + r] = s;
    }
    return o;
  }
  function mMul(a, b) { return mMulInto(new Array(16), a, b); }
  function mPersp(fovy, aspect, near, far) {
    // 120: Symbol/BigInt/NaN-Aspect = Throw bzw. NaN-Matrix
    // (Brett weg). Kaputte Werte = ehrliche Standard-Kamera.
    fovy = num120(fovy); aspect = num120(aspect);
    near = num120(near); far = num120(far);
    // 121: Extremwerte (fovy 1e-308, near 1e308, Aspect
    // denormal) ergaben Infinity in der Matrix = Brett weg.
    if (!isFinite(fovy) || fovy < 0.1 || fovy > 2.5)
      fovy = 0.9;
    if (!isFinite(aspect) || aspect < 0.1 || aspect > 10)
      aspect = 1;
    if (!isFinite(near) || near < 0.01 || near > 10)
      near = 0.1;
    if (!isFinite(far) || far <= near || far > 1000)
      far = near + 100;
    var f = 1 / Math.tan(fovy / 2), o = new Array(16).fill(0);
    o[0] = f / aspect; o[5] = f;
    o[10] = (far + near) / (near - far); o[11] = -1;
    o[14] = 2 * far * near / (near - far);
    return o;
  }
  function mOrtho(l, r, b, t, n, f) {
    var o = mIdent();
    o[0] = 2 / (r - l); o[5] = 2 / (t - b); o[10] = -2 / (f - n);
    o[12] = -(r + l) / (r - l); o[13] = -(t + b) / (t - b);
    o[14] = -(f + n) / (f - n);
    return o;
  }
  function vSub(a, b) { return [a[0]-b[0], a[1]-b[1], a[2]-b[2]]; }
  function vCross(a, b) {
    return [a[1]*b[2]-a[2]*b[1], a[2]*b[0]-a[0]*b[2],
      a[0]*b[1]-a[1]*b[0]]; }
  function vNorm(a) {
    var l = Math.hypot(a[0], a[1], a[2]) || 1;
    return [a[0]/l, a[1]/l, a[2]/l]; }
  function mLookAt(eye, center, up) {
    var z = vNorm(vSub(eye, center));
    var x = vNorm(vCross(up, z));
    var y = vCross(z, x);
    return [x[0], y[0], z[0], 0, x[1], y[1], z[1], 0,
      x[2], y[2], z[2], 0,
      -(x[0]*eye[0]+x[1]*eye[1]+x[2]*eye[2]),
      -(y[0]*eye[0]+y[1]*eye[1]+y[2]*eye[2]),
      -(z[0]*eye[0]+z[1]*eye[1]+z[2]*eye[2]), 1];
  }
  // 111: Into-Varianten (Scratch statt Allokation je Frame).
  var _lookScratch111 = { z: [0,0,0], x: [0,0,0], y: [0,0,0] };
  function mLookAtInto111(o, eye, center, up) {
    var z = _lookScratch111.z, x = _lookScratch111.x,
      y = _lookScratch111.y;
    z[0]=eye[0]-center[0]; z[1]=eye[1]-center[1];
    z[2]=eye[2]-center[2];
    var zl = Math.hypot(z[0],z[1],z[2]) || 1;
    z[0]/=zl; z[1]/=zl; z[2]/=zl;
    x[0]=up[1]*z[2]-up[2]*z[1]; x[1]=up[2]*z[0]-up[0]*z[2];
    x[2]=up[0]*z[1]-up[1]*z[0];
    var xl = Math.hypot(x[0],x[1],x[2]) || 1;
    x[0]/=xl; x[1]/=xl; x[2]/=xl;
    y[0]=z[1]*x[2]-z[2]*x[1]; y[1]=z[2]*x[0]-z[0]*x[2];
    y[2]=z[0]*x[1]-z[1]*x[0];
    o[0]=x[0]; o[1]=y[0]; o[2]=z[0]; o[3]=0;
    o[4]=x[1]; o[5]=y[1]; o[6]=z[1]; o[7]=0;
    o[8]=x[2]; o[9]=y[2]; o[10]=z[2]; o[11]=0;
    o[12]=-(x[0]*eye[0]+x[1]*eye[1]+x[2]*eye[2]);
    o[13]=-(y[0]*eye[0]+y[1]*eye[1]+y[2]*eye[2]);
    o[14]=-(z[0]*eye[0]+z[1]*eye[1]+z[2]*eye[2]);
    o[15]=1;
    return o;
  }
  function mPerspInto111(o, fovy, aspect, near, far) {
    var f = 1 / Math.tan(fovy / 2);
    for (var i = 0; i < 16; i++) o[i] = 0;
    o[0] = f / aspect; o[5] = f;
    o[10] = (far + near) / (near - far); o[11] = -1;
    o[14] = 2 * far * near / (near - far);
    return o;
  }
  var _camCenter111 = [0, 0, 0.2], _camUp111 = [0, 1, 0];
  var _trsTmp1 = new Array(16), _trsTmp2 = new Array(16);
  function mTRSInto(out, px, py, pz, rx, ry, rz, sx, sy, sz) {
    var cx = Math.cos(rx), sxn = Math.sin(rx);
    var cy = Math.cos(ry), syn = Math.sin(ry);
    var cz = Math.cos(rz), szn = Math.sin(rz);
    // 109: keine Allokationen je Mesh/Frame (Pool-Arrays).
    var ryM = _trsTmp1, rxM = _trsTmp2;
    ryM[0]=cy;ryM[1]=0;ryM[2]=-syn;ryM[3]=0;ryM[4]=0;ryM[5]=1;
    ryM[6]=0;ryM[7]=0;ryM[8]=syn;ryM[9]=0;ryM[10]=cy;ryM[11]=0;
    ryM[12]=0;ryM[13]=0;ryM[14]=0;ryM[15]=1;
    rxM[0]=1;rxM[1]=0;rxM[2]=0;rxM[3]=0;rxM[4]=0;rxM[5]=cx;
    rxM[6]=sxn;rxM[7]=0;rxM[8]=0;rxM[9]=-sxn;rxM[10]=cx;rxM[11]=0;
    rxM[12]=0;rxM[13]=0;rxM[14]=0;rxM[15]=1;
    mMulInto(out, ryM, rxM);
    rxM[0]=cz;rxM[1]=szn;rxM[2]=0;rxM[3]=0;rxM[4]=-szn;rxM[5]=cz;
    rxM[6]=0;rxM[7]=0;rxM[8]=0;rxM[9]=0;rxM[10]=1;rxM[11]=0;
    rxM[12]=0;rxM[13]=0;rxM[14]=0;rxM[15]=1;
    mMulInto(ryM, out, rxM);
    rxM[0]=sx;rxM[1]=0;rxM[2]=0;rxM[3]=0;rxM[4]=0;rxM[5]=sy;
    rxM[6]=0;rxM[7]=0;rxM[8]=0;rxM[9]=0;rxM[10]=sz;rxM[11]=0;
    rxM[12]=0;rxM[13]=0;rxM[14]=0;rxM[15]=1;
    mMulInto(out, ryM, rxM);
    out[12] = px; out[13] = py; out[14] = pz;
    return out;
  }
  var _trsScratch109 = new Array(16);
  function mTRS(px, py, pz, rx, ry, rz, sx, sy, sz) {
    // Scratch-Matrix: add() kopiert sie sofort in den Pool,
    // kein Aufrufer darf die Referenz behalten (Tests nutzen
    // mMul/mPersp, nicht mTRS-Referenzen).
    return mTRSInto(_trsScratch109, px, py, pz, rx, ry, rz, sx, sy, sz);
  }
  var _hexCache109 = Object.create(null); // 117 kein Prototyp
  var _hexCount118 = 0; // 118 kein Object.keys je Fehlgriff
  function hexRgb(hex) {
    // 117: '__proto__'/'constructor' lieferten Prototyp/
    // Funktion als "Farbe" (NaN-Mesh), Riesen-Key wurde
    // als Cache-Schluessel gespeichert.
    var key = (str120(hex) || '#ffffff').slice(0, 32); // 120
    if (_hexCache109[key]) return _hexCache109[key];
    // 116: Kurz-Hex #rgb korrekt erweitern (#f00 war
    // vorher fast schwarz/gruen), Muell = Weiss.
    var h116 = key.replace(/^#/, '');
    if (/^[0-9a-fA-F]{3}$/.test(h116))
      h116 = h116[0] + h116[0] + h116[1] + h116[1] +
        h116[2] + h116[2];
    var n = /^[0-9a-fA-F]{6}$/.test(h116)
      ? parseInt(h116, 16) : 0xffffff;
    var rgb = [((n >> 16) & 255) / 255, ((n >> 8) & 255) / 255,
      (n & 255) / 255];
    if (_hexCount118 < 64) { _hexCache109[key] = rgb;
      _hexCount118++; } // 118
    return rgb;
  }
  function easeOut(t) { return 1 - Math.pow(1 - t, 3); }
  function easeInOut(t) {
    return t < 0.5 ? 2 * t * t : 1 - Math.pow(-2 * t + 2, 2) / 2; }
  function clamp01(t) { return Math.max(0, Math.min(1, t)); }


  // ---- Lustig (6321): Sprueche/Reaktionen der Figuren ----
  // Rein + deterministisch: gleiches Ereignis + gleicher
  // Seed = gleicher Spruch (Poll/Re-Render aendert nichts,
  // Tests 100x). Familienfreundlich, Arschtritt bleibt.
  var FUN109 = {
    // 133: nur kurze Sprueche, keine Erklaertexte.
    six: ['SECHS! 😎', 'Sechs! Nochmal! 🎉', 'Eine 6! 😄',
      'SECHS! Vollgas! 🚀'],
    one: ['Eine 1 … 😴', 'Eins. 🐌', 'Nur eine 1 😅',
      'Eine 1. Weiter! 🐾'],
    enter: ['Raus! 😎', 'Endlich draußen! 🎉', 'Los gehts! 🏃'],
    capture: ['ARSCHTRITT! 😂', 'Zack! 💥', 'Ab nach Hause! 🦶',
      'Getroffen! 💥'],
    victim: ['Aua! 😱', 'Ich fliege! 🌀', 'Ab ins Haus 😅',
      'Ich komme wieder! 💪'],
    goal: ['ZIEL! 💃🕺', 'Geschafft! 🎉', 'Tanzparty! ⭐'],
    safe: ['Safe! 🛡️', 'Sicher! 😎', 'Unantastbar! 🛡️'],
    blitz: ['BLITZ! ⚡', 'Zu langsam! ⚡', 'Blitz-Flug! 😱'],
    winner: ['GEWONNEN! 🏆', 'Champion! 👑', 'Sieg! 🎊'],
    roll: ['Weiter! 🦶', 'Guter Wurf! 😄', 'Auf gehts! 🚀'],
    mustCapture: ['Werfen ist Pflicht! ⚔️', 'Tritt oder Blitz! ⚡',
      'Fuß bereit! 🦶']
  };
  function pickFun109(event, seed) {
    // 116: 'constructor'/'toString' sind keine Ereignisse
    // (Prototyp gab undefined als Spruch zurueck).
    var list = typeof event === 'string' && // 120
      Object.prototype.hasOwnProperty.call(
      FUN109, event) && Array.isArray(FUN109[event])
      ? FUN109[event] : FUN109.enter;
    var h = 2166136261, str = str120(event).slice(0, 32) +
      ':' + str120(seed).slice(0, 224); // 117/118/120
    for (var i = 0; i < str.length; i++) {
      h ^= str.charCodeAt(i);
      h = Math.imul(h, 16777619);
    }
    return list[Math.abs(h) % list.length];
  }

  // Ziel-Tanz: reine Pose je Zeit/Figur (Test 100x).
  function goalDancePoseInto110(out, tSec, ti, pi) {
    // 115: NaN/Infinity (kaputte Uhr/Indizes) darf die
    // Ziel-Figur nicht per NaN-Pose verschwinden lassen.
    // 117: endliche Riesenwerte (1e308) machten ph=
    // Infinity, sin(Infinity)=NaN, Ziel-Figur weg.
    // Phase modulo 2*PI*100 haelt alles endlich.
    var t115 = isFinite(num120(tSec))
      ? num120(tSec) % 628.3185307179586 : 0;
    var ti115 = isFinite(num120(ti)) ? num120(ti) % 64 : 0;
    var pi115 = isFinite(num120(pi)) ? num120(pi) % 64 : 0;
    var ph = t115 * 4.2 + ti115 * 1.3 + pi115 * 0.7;
    out.bob = Math.abs(Math.sin(ph)) * 0.22;
    out.sway = Math.sin(ph) * 0.10;
    out.lean = Math.sin(ph * 0.5) * 0.16;
    out.arm = 0.75 + 0.25 * Math.sin(ph + 1.1);
    out.armL = 0.72 + 0.28 * Math.sin(ph + 1.1);
    out.armR = 0.72 + 0.28 * Math.sin(ph + 1.1 + Math.PI);
    out.rot = Math.sin(ph * 0.5) * 0.45;
    return out;
  }
  function goalDancePose109(tSec, ti, pi) {
    return goalDancePoseInto110({}, tSec, ti, pi);
  }
  var _danceScratch110 = {};
  // 113: Animations-Dedupe. once(key) = true nur beim
  // ersten Mal, danach false; gedeckelt (FIFO), leerer
  // Schluessel zaehlt nie als gesehen (kein Schlucken).
  function createAnimOnce113(cap) {
    var max = Math.max(4, Math.min(256,
      Math.floor(num120(cap)) || 48));
    var seen = Object.create(null), order = [];
    var once = function (key) {
      if (key == null || key === '') return true;
      var k = str120(key); // 120 Symbol/Throw-Objekt
      if (!k) return true;
      // 117: Riesen-Signatur nicht roh speichern (Speicher),
      // Hash+Laenge unterscheidet weiter praktisch sicher.
      if (k.length > 256) {
        var h117 = 2166136261;
        for (var i117 = 0; i117 < k.length; i117++) {
          h117 ^= k.charCodeAt(i117);
          h117 = Math.imul(h117, 16777619); }
        k = 'h' + (h117 >>> 0).toString(36) + ':' + k.length;
      }
      if (seen[k]) return false;
      seen[k] = true; order.push(k);
      while (order.length > max) delete seen[order.shift()];
      return true;
    };
    once.reset = function () { seen = Object.create(null); order = []; };
    once.size = function () { return order.length; };
    return once;
  }
  var supportedCache116 = null, supportedAt117 = 0;
  var api = { DUR: DUR109, REDUCED_DUR: REDUCED_DUR110,
    createQueue: createQueue109,
    planSteps: planSteps109, goalDancePose: goalDancePose109,
    boardDice109: false, boardDice110: false,
    boardDice112: false, boardDice113: false,
    boardDice114: false, boardDice115: false,
    boardDice116: false, boardDice117: false,
    boardDice118: false, boardDice119: false,
    boardDice120: false, boardDice121: false,
    boardDice122: false, boardDice123: false,
    boardDice124: false, boardDice125: false,
    boardDice126: false, boardDice129: false,
    boardDice130: false, boardDice132: false,
    boardDice133: false, houseDice133: false, // 133
    boardDice134: false, houseDice134: false, // 134
    boardDice135: false, houseDice135: false, // 135
    boardDice137: false, houseDice137: false, // 137
    boardDice138: false, houseDice138: false, // 138
    boardDice139: false, houseDice139: false, // 139
    boardDice140: false, houseDice140: false, // 140
    boardDice141: false, houseDice141: false, // 141
    boardDice142: false, houseDice142: false, // 142
    boardDice143: false, houseDice143: false, // 144
    boardDice144: false, houseDice144: false, // 144
    boardDice145: false, houseDice145: false, // 145
    boardDice147: false, houseDice147: false, // 147
    boardDice146: false, houseDice146: false, // 146
    boardDice148: false, houseDice148: false, // 148
    boardDice149: false, houseDice149: false, // 149
    version114: 114, version115: 115, version116: 116,
    version117: 117, version118: 118, version119: 119,
    version120: 120, version121: 121, version122: 122,
    version123: 123, version124: 124, version125: 125,
    version126: 126, version129: 129, version130: 130,
    version132: 132, version133: 133, version134: 134,
    version135: 135, version137: 137, version138: 138,
    version139: 139, version140: 140, version141: 141,
    version142: 142, version143: 143, version144: 144, // 144
    version145: 145, // 145
    version147: 147, // 147
    version146: 146, // 146
    version148: 148, // 148
    version149: 149, // 149
    appVersion133: '2027.01.02-133',
    appVersion134: '2027.01.02-133',
    appVersion135: '2027.01.02-133',
    appVersion137: '2027.01.02-133',
    appVersion138: '2027.01.02-134',
    appVersion139: '2027.01.02-134', // 139 Basis
    appVersion140: '2027.01.02-136', // 140 Basis
    appVersion141: '2027.01.02-136', // 141 Basis, Integrator
    appVersion142: '2027.01.02-136', // 142 Basis, Integrator
    appVersion143: '2027.01.02-139', // 143/KI10
    appVersion144: '2027.01.02-140', // 144/KI5
    appVersion145: '2027.01.02-141', // 145/KI6
    appVersion147: '2027.01.02-143', // 147
    appVersion146: '2027.01.02-142', // 146
    appVersion148: '2027.01.02-144', // 148/KI6
    appVersion150: '2027.01.02-151', appVersion149: '2027.01.02-151', // 149/KI5
    dice133: DICE133, turn133: TURN133,
    dice134: DICE134, turn134: TURN134,
    dice135: DICE135, turn135: TURN135,
    dice137: DICE137, turn137: TURN137,
    dice138: DICE138, turn138: TURN138,
    dice139: DICE139, turn139: TURN139,
    dice140: DICE140, turn140: TURN140,
    dice141: DICE141, turn141: TURN141,
    dice142: DICE142, turn142: TURN142, // 142
    dice143: DICE143, turn143: TURN143, // 144
    dice144: DICE144, turn144: TURN144, // 144
    dice145: DICE145, turn145: TURN145, // 145
    dice147: DICE147, turn147: TURN147, // 147
    dice146: DICE146, turn146: TURN146, // 146
    dice148: DICE148, turn148: TURN148, // 148
    dice149: DICE149, turn149: TURN149, // 149
    diceFaces133: DICE_FACES133, diceFaces134: DICE_FACES133,
    diceFaces143: DICE_FACES133, diceFaces144: DICE_FACES133,
    diceFaces145: DICE_FACES133, // 145
    diceFaces147: DICE_FACES133, // 147
    diceFaces146: DICE_FACES133, // 146
    diceFaces148: DICE_FACES133, // 148
    diceFaces149: DICE_FACES133, // 149
    diceRollPlan133: diceRollPlan133,
    diceRollPlan134: diceRollPlan134,
    diceRollPlan135: diceRollPlan135,
    diceRollPlan137: diceRollPlan137,
    diceRollPlan138: diceRollPlan138,
    diceRollPlan139: diceRollPlan139,
    diceRollPlan140: diceRollPlan140,
    diceRollPlan141: diceRollPlan141,
    diceRollPlan142: diceRollPlan142, // 142
    diceRollPlan143: diceRollPlan143, // 144
    diceRollPlan144: diceRollPlan144, // 144
    diceRollPlan145: diceRollPlan145, // 145
    diceRollPlan147: diceRollPlan147, // 147
    diceRollPlan146: diceRollPlan146, // 146
    diceRollPlan148: diceRollPlan148, // 148
    diceRollPlan149: diceRollPlan149, // 149
    diceHitTimes134: diceHitTimes134,
    diceHitTimes135: diceHitTimes135,
    diceHitTimes137: diceHitTimes137,
    diceHitTimes138: diceHitTimes138,
    diceHitTimes139: diceHitTimes139,
    diceHitTimes140: diceHitTimes140,
    diceHitTimes141: diceHitTimes141,
    diceHitTimes142: diceHitTimes142, // 142
    diceHitTimes143: diceHitTimes142, diceHitTimes144: diceHitTimes142, // 144
    diceHitTimes145: diceHitTimes142, // 145
    diceHitTimes147: diceHitTimes142, // 147
    diceHitTimes146: diceHitTimes142, // 146
    diceHitTimes148: diceHitTimes142, // 148
    diceHitTimes149: diceHitTimes149, // 149
    knockPose133: knockPose133, knockPose134: knockPose134,
    knockPose135: knockPose135,
    knockPose137: knockPose137,
    knockPose138: knockPose138, knockPose139: knockPose139,
    knockPose140: knockPose140, knockPose141: knockPose141,
    knockPose142: knockPose142, // 142
    knockPose143: knockPose142, knockPose144: knockPose142, // 144
    knockPose145: knockPose142, // 145
    knockPose147: knockPose142, // 147
    knockPose146: knockPose142, // 146
    knockPose148: knockPose142, // 148
    knockPose149: knockPose142, // 149
    fxShouldFire133: fxShouldFire133,
    fxShouldFire143: fxShouldFire133, fxShouldFire144: fxShouldFire133,
    fxShouldFire145: fxShouldFire133, // 145
    fxShouldFire147: fxShouldFire133, // 147
    fxShouldFire146: fxShouldFire133, // 146
    fxShouldFire148: fxShouldFire133, // 148
    fxShouldFire149: fxShouldFire133, // 149
    magicDieVibrationAllowed: magicDieVibrationAllowed,
    magicDieVibrate: magicDieVibrate, // 153/KI20
    magicDie: { throwKind: 'parabola', parabola: true,
      dynamicShadow: true, bounceMs: DICE134.bounceMs,
      vibrationOptIn: true,
      vibrationKey: DICE134.vibrationKey,
      vibrationAllowed: magicDieVibrationAllowed },
    touch114: { minPx: 56, pawnPx: 60, destPx: 60,
      dicePx: 64, radiusPx: 30 },
    touch115: { minPx: 56, pawnPx: 60, destPx: 60,
      dicePx: 64, radiusPx: 30 },
    touch116: { minPx: 56, pawnPx: 60, destPx: 60,
      dicePx: 64, radiusPx: 30 },
    touch117: { minPx: 56, pawnPx: 60, destPx: 60,
      dicePx: 64, radiusPx: 30 },
    touch118: { minPx: 56, pawnPx: 60, destPx: 60,
      dicePx: 64, radiusPx: 30 },
    touch119: { minPx: 56, pawnPx: 60, destPx: 60,
      dicePx: 64, radiusPx: 30 },
    touch120: { minPx: 56, pawnPx: 60, destPx: 60,
      dicePx: 64, radiusPx: 30 },
    touch121: { minPx: 56, pawnPx: 60, destPx: 60,
      dicePx: 64, radiusPx: 30 },
    touch122: { minPx: 56, pawnPx: 60, destPx: 60,
      dicePx: 64, radiusPx: 30 },
    touch123: { minPx: 56, pawnPx: 60, destPx: 60,
      dicePx: 64, radiusPx: 30 },
    touch124: { minPx: 56, pawnPx: 60, destPx: 60,
      dicePx: 64, radiusPx: 30 },
    touch125: { minPx: 56, pawnPx: 60, destPx: 60,
      dicePx: 64, radiusPx: 30 },
    touch126: { minPx: 56, pawnPx: 60, destPx: 60,
      dicePx: 64, radiusPx: 30 },
    touch129: { minPx: 56, pawnPx: 60, destPx: 60,
      dicePx: 40, diceHitPx: 64, radiusPx: 30 },
    touch130: { minPx: 56, pawnPx: 60, destPx: 60,
      dicePx: 40, diceHitPx: 64, radiusPx: 30 },
    touch132: { minPx: 56, pawnPx: 60, destPx: 60,
      dicePx: 40, diceHitPx: 64, radiusPx: 30 }, // 132
    touch133: { minPx: 56, pawnPx: 60, destPx: 60,
      dicePx: 40, diceHitPx: 64, radiusPx: 30 }, // 133
    touch134: { minPx: 56, pawnPx: 60, destPx: 60,
      dicePx: 40, diceHitPx: 64, radiusPx: 30 }, // 134
    touch135: { minPx: 56, pawnPx: 60, destPx: 60,
      dicePx: 40, diceHitPx: 64, radiusPx: 30 }, // 135
    touch137: { minPx: 56, pawnPx: 60, destPx: 60,
      dicePx: 40, diceHitPx: 64, radiusPx: 30 }, // 137
    touch138: { minPx: 56, pawnPx: 60, destPx: 60,
      dicePx: 40, diceHitPx: 64, radiusPx: 30 }, // 138
    touch139: { minPx: 56, pawnPx: 60, destPx: 60,
      dicePx: 40, diceHitPx: 64, radiusPx: 30 }, // 139
    touch140: { minPx: 56, pawnPx: 60, destPx: 60,
      dicePx: 40, diceHitPx: 64, radiusPx: 30 }, // 140
    touch141: { minPx: 56, pawnPx: 60, destPx: 60,
      dicePx: 40, diceHitPx: 64, radiusPx: 30 }, // 141
    touch142: { minPx: 56, pawnPx: 60, destPx: 60,
      dicePx: 40, diceHitPx: 64, radiusPx: 30 }, // 142
    touch143: { minPx: 56, pawnPx: 60, destPx: 60,
      dicePx: 40, diceHitPx: 64, radiusPx: 30 }, // 144
    touch144: { minPx: 56, pawnPx: 60, destPx: 60,
      dicePx: 40, diceHitPx: 64, radiusPx: 30 }, // 144
    touch145: { minPx: 56, pawnPx: 60, destPx: 60,
      dicePx: 40, diceHitPx: 64, radiusPx: 30 }, // 145
    touch147: { minPx: 56, pawnPx: 60, destPx: 60,
      dicePx: 40, diceHitPx: 64, radiusPx: 30 }, // 147
    touch146: { minPx: 56, pawnPx: 60, destPx: 60,
      dicePx: 40, diceHitPx: 64, radiusPx: 30 }, // 146
    touch148: { minPx: 56, pawnPx: 60, destPx: 60,
      dicePx: 40, diceHitPx: 64, radiusPx: 30 }, // 148
    touch149: { minPx: 56, pawnPx: 60, destPx: 60,
      dicePx: 40, diceHitPx: 64, radiusPx: 30 }, // 149
    createAnimOnce: createAnimOnce113,
    pickFun: pickFun109,
    funEvents: Object.keys(FUN109), supported: function () {
      // 116: gecacht - vorher erzeugte jeder Render
      // (ludoViewHint) einen neuen WebGL-Kontext.
      // 117: false nicht fuer immer (GPU-Reset/Kontext
      // kommt zurueck) - nach 15 s erneut pruefen.
      if (supportedCache116 === true) return true;
      if (supportedCache116 === false &&
          Date.now() - supportedAt117 < 15000) return false;
      supportedAt117 = Date.now();
      supportedCache116 = typeof document !== 'undefined' &&
        webglSupported109(document);
      return supportedCache116; },
    _test: { mMul: mMul, mPersp: mPersp, mLookAt: mLookAt,
      mTRS: mTRS, hexRgb: hexRgb, webglSupported: webglSupported109 } };

  // 145: Nicht-DOM-Stubs (s. Kopf). Echte DOM-Funktionen
  // unten ueberschreiben sie im Browser vollstaendig.
  api.sync = function () { return false; }; // 145 Stub
  api.blitzLocal = function () { return false; }; // 145
  api.perf = function () { return { targetFps: 60, emaMs: 0,
    dprScale: 1, shadowEvery: 1, frames: 0 }; }; // 145
  api.active = function () { return false; }; // 145
  api.failed = function () { return false; }; // 145
  api.queueState = function () { return { busy: false,
    remainingMs: 0, current: null, pending: [], log: [] }; };
  api.setView = function () {}; // 145 Stub
  api.reset = function () {}; // 145 Stub
  api.requestFrame = function () {}; // 145 Stub
  [149,148,147,146,145,144,143,142,141,140,139,138,137,135,134,133].forEach(
    function (g145) {
      api['rollCenterDie' + g145] = function () {
        return false; }; // 145 Stub, DOM ueberschreibt
      api['cancelDieRoll' + g145] = function () {}; // 145
    });
  [149,148,147,146,145,144,143,142,141,140,139,138,137,135,134,133,132,130,129]
    .forEach(function (g145) {
      api['knock' + g145] = function () {}; // 145 Stub
    });
  if (typeof module !== 'undefined' && module.exports) {
    module.exports = api;
    return;
  }
  global.FlivantoMensch3D149 = api; // 149
  global.FlivantoMensch3D148 = api; // 148
  global.FlivantoMensch3D147 = api; // 147
  global.FlivantoMensch3D146 = api; // 146
  global.FlivantoMensch3D145 = api; // 145
  global.FlivantoMensch3D144 = api; // 144
  global.FlivantoMensch3D143 = api; // 144 (fehlte)
  global.FlivantoMensch3D142 = api; // 142
  global.FlivantoMensch3D141 = api; // 141
  global.FlivantoMensch3D140 = api; // 140
  global.FlivantoMensch3D139 = api; // 139
  global.FlivantoMensch3D138 = api; // 138
  global.FlivantoMensch3D137 = api; // 137
  global.FlivantoMensch3D135 = api; // 135
  global.FlivantoMensch3D134 = api; // 134
  global.FlivantoMensch3D133 = api; // 133
  global.FlivantoMensch3D132 = api; // 132
  global.FlivantoMensch3D131 = api; // Alias
  global.FlivantoMensch3D130 = api; // 130
  global.FlivantoMensch3D129 = api; // Alias
  global.FlivantoMensch3D128 = api; // Alias
  global.FlivantoMensch3D127 = api; // Alias
  global.FlivantoMensch3D126 = api; // 126
  global.FlivantoMensch3D125 = api; // Alias
  global.FlivantoMensch3D124 = api; // Alias
  global.FlivantoMensch3D123 = api; // Alias
  global.FlivantoMensch3D122 = api; // Alias
  global.FlivantoMensch3D121 = api; // Alias
  global.FlivantoMensch3D120 = api; // Alias
  global.FlivantoMensch3D119 = api; // Alias
  global.FlivantoMensch3D118 = api; // Alias
  global.FlivantoMensch3D117 = api; // Alias
  global.FlivantoMensch3D116 = api; // Alias
  global.FlivantoMensch3D115 = api; // Alias
  global.FlivantoMensch3D114 = api; // Alias
  global.FlivantoMensch3D113 = api; // Alias
  global.FlivantoMensch3D112 = api; // Alias fuer Alt-Refs
  if (typeof document === 'undefined') return;

  // ================= WebGL-Renderer =================
  var VS = [
    'attribute vec3 aPos; attribute vec3 aNorm;',
    'uniform mat4 uMVP; uniform mat4 uModel; uniform mat4 uLightMVP;',
    'varying vec3 vNorm; varying vec3 vWorld; varying vec4 vLightPos;',
    'void main(){ vec4 w = uModel * vec4(aPos,1.0);',
    ' vWorld = w.xyz; vNorm = mat3(uModel) * aNorm;',
    ' vLightPos = uLightMVP * w;',
    ' gl_Position = uMVP * vec4(aPos,1.0); }'
  ].join('\n');
  var FS = [
    'precision mediump float;',
    'varying vec3 vNorm; varying vec3 vWorld; varying vec4 vLightPos;',
    'uniform vec3 uColor; uniform vec3 uEmissive;',
    'uniform float uAlpha; uniform float uShine; uniform float uRim;',
    'uniform vec3 uCam; uniform sampler2D uShadow;',
    'uniform float uShadowOn; uniform float uTime;',
    'float shadowF(){ if(uShadowOn < 0.5) return 1.0;',
    ' vec3 p = vLightPos.xyz / vLightPos.w * 0.5 + 0.5;',
    ' if(p.x < 0.0 || p.x > 1.0 || p.y < 0.0 || p.y > 1.0) return 1.0;',
    ' float s = 0.0; float texel = 1.0 / 1024.0;',
    ' for(int x=-1;x<=1;x++) for(int y=-1;y<=1;y++){',
    '  float d = texture2D(uShadow,',
    '   p.xy + vec2(float(x),float(y)) * texel).r;',
    '  s += (p.z - 0.0018 > d) ? 0.45 : 1.0; }',
    ' return s / 9.0; }',
    'void main(){',
    ' vec3 N = normalize(vNorm);',
    ' vec3 V = normalize(uCam - vWorld);',
    ' if(dot(N,V) < 0.0) N = -N;',
    ' vec3 L = normalize(vec3(-0.45, 0.85, 0.35));',
    ' float diff = max(dot(N,L), 0.0);',
    ' vec3 H = normalize(L + V);',
    ' float spec = pow(max(dot(N,H),0.0), uShine) * 0.9;',
    // Neon-Punktlichter Magenta/Cyan (UE5-Look der Vorschau)
    ' vec3 p1 = vec3(-7.0,3.2,-4.0) - vWorld;',
    ' vec3 p2 = vec3(7.0,3.2,4.5) - vWorld;',
    ' float a1 = max(dot(N,normalize(p1)),0.0) / (1.0 + 0.045*dot(p1,p1));',
    ' float a2 = max(dot(N,normalize(p2)),0.0) / (1.0 + 0.045*dot(p2,p2));',
    ' vec3 p3 = vec3(0.0,5.5,-6.5) - vWorld;', // 139 Violett-Hologramm
    ' float a3 = max(dot(N,normalize(p3)),0.0) / (1.0 + 0.05*dot(p3,p3));',
    ' vec3 neon = vec3(1.0,0.16,0.55)*a1*1.25 + vec3(0.1,0.65,1.0)*a2*1.15 + vec3(0.55,0.25,1.0)*a3*1.2;',
    ' float fres = pow(1.0 - max(dot(N,V),0.0), 3.0);',
    ' float sh = shadowF();',
    ' vec3 col = uColor * (0.34 + 0.85*diff*sh) + neon * (0.35+0.65*sh)',
    '   + vec3(1.0,0.98,0.95) * spec * sh',
    '   + vec3(0.55,0.35,1.0) * fres * uRim * 1.35 + uEmissive;', // 139 Glas-Fresnel
    // sanfter Licht-Sweep ueber Glasflaechen (Reflexion)
    ' float sweep = pow(max(0.0, 1.0 - abs(vWorld.x*0.55 + vWorld.z*0.35',
    '   - sin(uTime*0.35)*7.0) / 2.6), 3.0);',
    ' col += vec3(0.7,0.8,1.0) * sweep * uRim * 0.5;', // 139
    ' float fog = clamp((length(uCam - vWorld) - 18.0) / 22.0, 0.0, 0.55);',
    ' col = mix(col, vec3(0.03,0.01,0.10), fog);',
    ' gl_FragColor = vec4(col, uAlpha); }'
  ].join('\n');
  var VS_DEPTH = 'attribute vec3 aPos; uniform mat4 uMVP;' +
    'void main(){ gl_Position = uMVP * vec4(aPos,1.0); }';
  var FS_DEPTH = 'precision mediump float;' +
    'void main(){ gl_FragColor = vec4(gl_FragCoord.z,0.0,0.0,1.0); }';
  var VS_LINE = 'attribute vec3 aPos; uniform mat4 uMVP;' +
    'void main(){ gl_Position = uMVP * vec4(aPos,1.0); }';
  var FS_LINE = 'precision mediump float; uniform vec4 uColor;' +
    'void main(){ gl_FragColor = uColor; }';

  function compile(gl, type, src) {
    var sh = gl.createShader(type);
    gl.shaderSource(sh, src); gl.compileShader(sh);
    if (!gl.getShaderParameter(sh, gl.COMPILE_STATUS)) {
      gl.deleteShader(sh); return null;
    }
    return sh;
  }
  function program(gl, vs, fs) {
    var v = compile(gl, gl.VERTEX_SHADER, vs);
    var f = compile(gl, gl.FRAGMENT_SHADER, fs);
    // 122: halbfertige Shader/Programme freigeben statt
    // bei jedem Retry GPU-Objekte zu leaken.
    if (!v || !f) {
      if (v) gl.deleteShader(v);
      if (f) gl.deleteShader(f);
      return null;
    }
    var p = gl.createProgram();
    gl.attachShader(p, v); gl.attachShader(p, f);
    gl.linkProgram(p);
    gl.deleteShader(v); gl.deleteShader(f); // 122
    if (!gl.getProgramParameter(p, gl.LINK_STATUS)) {
      gl.deleteProgram(p); return null; }
    var uni = {}, n = gl.getProgramParameter(p, gl.ACTIVE_UNIFORMS);
    for (var i = 0; i < n; i++) {
      var info = gl.getActiveUniform(p, i);
      uni[info.name] = gl.getUniformLocation(p, info.name);
    }
    return { p: p, uni: uni,
      aPos: gl.getAttribLocation(p, 'aPos'),
      aNorm: gl.getAttribLocation(p, 'aNorm') };
  }

  // Geometrien (geteilt): Box, Zylinder, Kugel, Kegel, Ring
  function geoBox() {
    var f = [
      [[0,0,1],[ -0.5,-0.5,0.5, 0.5,-0.5,0.5, 0.5,0.5,0.5, -0.5,0.5,0.5]],
      [[0,0,-1],[0.5,-0.5,-0.5, -0.5,-0.5,-0.5, -0.5,0.5,-0.5, 0.5,0.5,-0.5]],
      [[1,0,0],[0.5,-0.5,0.5, 0.5,-0.5,-0.5, 0.5,0.5,-0.5, 0.5,0.5,0.5]],
      [[-1,0,0],[-0.5,-0.5,-0.5, -0.5,-0.5,0.5, -0.5,0.5,0.5, -0.5,0.5,-0.5]],
      [[0,1,0],[-0.5,0.5,0.5, 0.5,0.5,0.5, 0.5,0.5,-0.5, -0.5,0.5,-0.5]],
      [[0,-1,0],[-0.5,-0.5,-0.5, 0.5,-0.5,-0.5, 0.5,-0.5,0.5, -0.5,-0.5,0.5]]
    ], pos = [], norm = [], idx = [];
    f.forEach(function (face, fi) {
      var base = fi * 4;
      for (var i = 0; i < 4; i++) {
        pos.push(face[1][i*3], face[1][i*3+1], face[1][i*3+2]);
        norm.push(face[0][0], face[0][1], face[0][2]);
      }
      idx.push(base, base+1, base+2, base, base+2, base+3);
    });
    return { pos: pos, norm: norm, idx: idx };
  }
  function geoCyl(seg, topR) {
    var pos = [], norm = [], idx = [], i, a, c, s;
    for (i = 0; i <= seg; i++) {
      a = i / seg * Math.PI * 2; c = Math.cos(a); s = Math.sin(a);
      pos.push(c*0.5, -0.5, s*0.5, c*topR, 0.5, s*topR);
      var ny = (0.5 - topR) * 2;
      var nl = Math.hypot(1, ny);
      norm.push(c/nl, ny/nl, s/nl, c/nl, ny/nl, s/nl);
      if (i < seg) {
        var b = i * 2;
        idx.push(b, b+2, b+1, b+1, b+2, b+3);
      }
    }
    // Deckel
    var center = pos.length / 3;
    pos.push(0, 0.5, 0); norm.push(0, 1, 0);
    for (i = 0; i < seg; i++) {
      a = i / seg * Math.PI * 2;
      pos.push(Math.cos(a)*topR, 0.5, Math.sin(a)*topR);
      norm.push(0, 1, 0);
      idx.push(center, center + 1 + (i + 1) % seg, center + 1 + i);
    }
    return { pos: pos, norm: norm, idx: idx };
  }
  function geoSphere(seg, rings) {
    var pos = [], norm = [], idx = [];
    for (var r = 0; r <= rings; r++) {
      var phi = r / rings * Math.PI;
      for (var i = 0; i <= seg; i++) {
        var th = i / seg * Math.PI * 2;
        var x = Math.sin(phi) * Math.cos(th) * 0.5;
        var y = Math.cos(phi) * 0.5;
        var z = Math.sin(phi) * Math.sin(th) * 0.5;
        pos.push(x, y, z); norm.push(x*2, y*2, z*2);
      }
    }
    for (var r2 = 0; r2 < rings; r2++) for (var i2 = 0; i2 < seg; i2++) {
      var a = r2 * (seg + 1) + i2, b = a + seg + 1;
      idx.push(a, b, a + 1, a + 1, b, b + 1);
    }
    return { pos: pos, norm: norm, idx: idx };
  }

  var state = {
    canvas: null, gl: null, prog: null, progDepth: null,
    progLine: null, geos: null, shadowTex: null, shadowFbo: null,
    raf: 0, active: false, failed: false, wrap: null, sceneEl: null,
    queue: createQueue109(), jobAnim: null, jobStart: 0,
    animOnce113: createAnimOnce113(48),
    pawns: {}, pawnOrder: [], lastTokens: null, roomId: null,
    view: { mode: '3d', tilt: 30, zoom: 1, panX: 0, panY: 0 },
    reduced: false, canMove: [], selected: null, dests: [],
    mySeat: null, activeSeat133: null, activePi133: -1,
    justRolledPi133: -1, box133: null, _dieRoll133: null,
    _blitzLocalSig133: null, _blitzLocalAt133: 0,
    colors: ['#ff2e55', '#2255ff', '#1fae4e', '#f5b800'],
    xyFn: null, stackFn: null, onTokenTap: null, onDestTap: null,
    fx: null,
    lightning: null, particles: [], shards: [],
    // 132: rAF-now ist performance-Zeit, Date.now() als
    // time0 gab t/uTime ~-1,7e9 (Shader-sin ohne Praezision,
    // Tanz-Phase Zufall). Gleiche Uhr wie Job/Partikel.
    time0: (typeof performance !== 'undefined' &&
      performance.now) ? performance.now() : 0,
    screenPawns: {}, screenPawnCount112: 0, screenDests: [],
    camPos: [0, 13, 10], vp: null, winnerSeat: null,
    // 109 fluessig: Rect-Cache (kein Layout-Read im rAF-Loop),
    // Mesh-Pool, adaptive Qualitaet (dynamische Aufloesung).
    rect109: null, rectDirty109: true, frame109: 0,
    perf109: { emaMs: 16.7, dprScale: 1, shadowEvery: 1,
      frames: 0, slowStreak: 0, fastStreak: 0 },
    meshPool109: [], meshCount109: 0, linePool109: [],
    lineCount109: 0, mvp109: new Array(16),
    f32_109: typeof Float32Array !== 'undefined'
      ? new Float32Array(16) : null,
    lightVp109: null, lineBuf109: null, lineVerts109: null
  };
  function invalidateRect109() {
    state.rectDirty109 = true;
    // 122: Reduced Motion hat keinen Dauer-Loop - ohne
    // Frame blieb das Rect fuer immer schmutzig und
    // handleTap verwarf jeden Tipp nach Scroll/Resize.
    if (state.active) requestFrame();
  }
  if (typeof window !== 'undefined' && window.addEventListener) {
    window.addEventListener('resize', invalidateRect109,
      { passive: true });
    window.addEventListener('orientationchange', invalidateRect109,
      { passive: true });
    window.addEventListener('scroll', invalidateRect109,
      { passive: true, capture: true });
  }

  // 115: WebGL-an-Klassen immer als Dreierpack an/aus.
  // Vorher blieb webgl114-on beim Wechsel zu 2D stehen
  // und das CSS (.webgl114-on .in-goal .pawn3d =
  // animation:none) toetete den 2D-Ziel-Tanz dauerhaft.
  function webglOn115(el, on) {
    if (!el || !el.classList) return;
    ['webgl145-on', 'webgl144-on', 'webgl143-on', 'webgl142-on', 'webgl141-on', 'webgl140-on', // 142
     'webgl139-on', 'webgl138-on', 'webgl137-on', 'webgl135-on', 'webgl134-on', 'webgl133-on', 'webgl132-on', 'webgl130-on', 'webgl129-on', 'webgl126-on', 'webgl125-on', 'webgl124-on', 'webgl123-on', 'webgl122-on', 'webgl121-on', 'webgl120-on', 'webgl119-on', 'webgl118-on', 'webgl117-on', 'webgl116-on', 'webgl115-on',
     'webgl114-on', 'webgl113-on']
      .forEach(function (cls115) {
        if (on) el.classList.add(cls115);
        else el.classList.remove(cls115); });
  }
  function ensureCanvas() {
    if (state.canvas) return state.canvas;
    var c = document.createElement('canvas');
    c.className = 'mensch3d153-canvas mensch3d152-canvas mensch3d148-canvas mensch3d147-canvas mensch3d146-canvas mensch3d145-canvas mensch3d144-canvas mensch3d143-canvas mensch3d142-canvas mensch3d141-canvas mensch3d140-canvas mensch3d139-canvas mensch3d138-canvas mensch3d137-canvas mensch3d134-canvas mensch3d133-canvas mensch3d132-canvas mensch3d130-canvas mensch3d129-canvas mensch3d128-canvas mensch3d125-canvas mensch3d124-canvas mensch3d123-canvas mensch3d122-canvas mensch3d121-canvas mensch3d120-canvas mensch3d119-canvas mensch3d118-canvas mensch3d117-canvas mensch3d116-canvas mensch3d115-canvas mensch3d114-canvas mensch3d113-canvas';
    c.setAttribute('aria-hidden', 'true');
    // 123: Scroll/Zoom-Schutz auch ohne CSS (Klassen koennen
    // bei Refactor wegfallen) - Tipp bleibt Tipp.
    if (c.style) { c.style.touchAction = 'none';
      c.style.overscrollBehavior = 'contain'; }
    c.addEventListener('webglcontextlost', function (e) {
      e.preventDefault();
      state.failed = true; state.failedAt122 = Date.now();
      state.active = false;
      // 111: keine Geist-Jobs (Scherben/Spruch) nach Kontext-
      // Verlust, Endstaende ueber onDone setzen.
      state.queue.clear(); state.jobAnim = null;
      state.particles = []; state.lightning = null;
      state.knock129 = {}; // 132 kein Geist-Knock
      cancelDieRoll133(); // 133
      state._blitzLocalPending132 = false; // 132
      state.screenPawns = {}; state.screenPawnCount112 = 0; // 119
      state.screenDests = [];
      // 124: Ziel-/Beweglich-Reste + rAF weg, sonst
      // Geist-Tippziele nach Restore / Loop ohne Canvas.
      state.dests = []; state.canMove = [];
      state.selected = null; state.shards = [];
      if (state.raf && typeof cancelAnimationFrame ===
          'function') cancelAnimationFrame(state.raf);
      state.raf = 0;
      state._blitzLocal118 = null; // 122
      webglOn115(state.sceneEl, false);
      if (state.wrap) {
        webglOn115(state.wrap, false);
        state.wrap.classList.add('webgl113-failed'); }
    });
    // 116: Kontext kommt zurueck (GPU-Reset/Tab-Wechsel):
    // alte GL-Objekte sind tot, neu aufbauen + Stand neu
    // syncen statt fuer immer 2D bis zum Reload.
    c.addEventListener('webglcontextrestored', function () {
      state.failed = false; state.failedAt122 = 0;
      disposeGL123(); // 123 Alt-Objekte verwerfen
      if (state.wrap) state.wrap.classList.remove(
        'webgl113-failed');
      if (state.lastInput && state.view.mode === '3d') {
        try { api.sync(state.lastInput); } catch (e) {}
      }
      requestFrame();
    });
    // Tipp-Erkennung: nur EIN Finger, kurz, fast ohne Bewegung.
    // Zweiter Finger = Pinch/Ziehen -> Tipp abgebrochen, nie Zug.
    // preventDefault + Capture: Seite scrollt/zoomt nie falsch mit.
    var down = null, pointers109 = {};
    c.addEventListener('pointerdown', function (e) {
      e.preventDefault();
      try { c.setPointerCapture(e.pointerId); } catch (err) {}
      pointers109[e.pointerId] = 1;
      if (Object.keys(pointers109).length > 1) { down = null; return; }
      down = { id: e.pointerId, x: e.clientX, y: e.clientY, t: Date.now() };
    });
    c.addEventListener('pointermove', function (e) {
      if (down && e.pointerId === down.id) e.preventDefault();
    });
    c.addEventListener('pointerup', function (e) {
      delete pointers109[e.pointerId];
      if (!down || e.pointerId !== down.id) return;
      var moved = Math.hypot(e.clientX - down.x, e.clientY - down.y);
      var held = Date.now() - down.t;
      down = null;
      if (moved > 10 || held > 600) return;
      handleTap(e.clientX, e.clientY);
    });
    c.addEventListener('pointercancel', function (e) {
      delete pointers109[e.pointerId];
      if (down && e.pointerId === down.id) down = null;
    });
    // 118: Capture verloren (Anruf/App-Wechsel) ohne
    // pointerup/cancel liess den Finger fuer immer im
    // Zaehler stehen - jeder weitere Tipp galt als
    // zweiter Finger und wurde verworfen.
    c.addEventListener('lostpointercapture', function (e) {
      delete pointers109[e.pointerId];
      if (down && e.pointerId === down.id) down = null;
    });
    state.canvas = c;
    return c;
  }
  function handleTap(cx, cy) {
    // 119: veraltetes Rect (Scroll/Resize, Frame steht aus)
    // oder abhaengtes Canvas = Tippziele falsch - verwerfen.
    if (!state.active || state.queue.busy() || !state.canvas ||
        !state.canvas.isConnected ||
        !isFinite(cx) || !isFinite(cy)) return;
    // 122: Rect schmutzig (Scroll/Resize, Frame steht aus,
    // Reduced Motion ohne Loop): einmal frisch rendern
    // (Rect + Tippziele neu), statt den Tipp zu verwerfen.
    if (state.rectDirty109) {
      var ok122 = true;
      try { render(performance.now()); }
      catch (e) { ok122 = false; requestFrame(); }
      if (!ok122 || state.rectDirty109 || !state.active ||
          state.queue.busy()) return;
    }
    // 114: 60px Treffer-Durchmesser inkl. Rand (Radius 30,
    // >=56px), naechstes Ziel gewinnt, Gleichstand = Ziel.
    var best = null, bestD = Infinity; // 118 Rand 30px zaehlt
    state.screenDests.forEach(function (d) {
      var dist = Math.hypot(d.x - cx, d.y - cy);
      if (dist <= 30 && (!best || dist < bestD)) {
        bestD = dist; best = { kind: 'dest', token: d.token }; }
    });
    Object.keys(state.screenPawns).forEach(function (k) {
      var p = state.screenPawns[k];
      if (!p.movable) return;
      var dist = Math.hypot(p.x - cx, p.y - cy);
      if (dist <= 30 && (!best || dist < bestD)) {
        bestD = dist; best = { kind: 'token', token: p.token }; }
    });
    if (!best) return;
    if (best.kind === 'token' && state.onTokenTap) state.onTokenTap(best.token);
    else if (best.kind === 'dest' && state.onDestTap) state.onDestTap(best.token);
  }

  // 123: GPU-Objekte vor Retry/Fehlschlag freigeben statt
  // je 15-s-Versuch Programme/Buffer zu leaken. Auf
  // verlorenem Kontext sind delete*-Aufrufe wirkungslos.
  function disposeGL123() {
    var gl = state.gl;
    if (gl) {
      try {
        [state.prog, state.progDepth, state.progLine]
          .forEach(function (pr) {
            if (pr && pr.p) gl.deleteProgram(pr.p); });
        if (state.geos) Object.keys(state.geos)
          .forEach(function (k) {
            var g = state.geos[k];
            if (g) { gl.deleteBuffer(g.pb);
              gl.deleteBuffer(g.nb); gl.deleteBuffer(g.ib); }
          });
        if (state.shadowTex) gl.deleteTexture(state.shadowTex);
        if (state.shadowFbo)
          gl.deleteFramebuffer(state.shadowFbo);
        // 124: Depth-Renderbuffer war nur lokale Variable
        // und wurde nie freigegeben (Leak je Retry).
        if (state.shadowDepth124)
          gl.deleteRenderbuffer(state.shadowDepth124);
        if (state.lineBuf109) gl.deleteBuffer(state.lineBuf109);
      } catch (e) {}
    }
    state.gl = null;
    state.prog = null; state.progDepth = null;
    state.progLine = null; state.geos = null;
    state.shadowTex = null; state.shadowFbo = null;
    state.shadowDepth124 = null; // 124
    state.shadowReady109 = false;
    state.lineBuf109 = null; state.lightVp109 = null;
  }
  function initGL() { // 122 Retry darf sync nie crashen
    try { return initGLInner122(); }
    catch (e) {
      // 124: Fehler mitten im Upload/Programm = Teil-
      // Objekte sofort freigeben statt bis zum Retry
      // (15 s) GPU-Speicher zu halten/leaken.
      disposeGL123();
      state.failed = true; state.failedAt122 = Date.now();
      return false;
    }
  }
  function initGLInner122() {
    if (state.gl && !state.failed) return true;
    // 122: Init-Fehler nicht fuer immer (GPU-Reset ohne
    // Restored-Event blieb bis Reload 2D) - Retry nach
    // 15 s wie supported(), alte GL-Objekte verwerfen.
    if (state.failed) {
      if (Date.now() - (state.failedAt122 || 0) < 15000)
        return false;
      state.failed = false;
      disposeGL123(); // 123 alte Objekte freigeben
    }
    var c = ensureCanvas();
    var gl = null;
    try {
      gl = c.getContext('webgl2', { antialias: true, alpha: false,
        powerPreference: 'high-performance' }) ||
        c.getContext('webgl', { antialias: true, alpha: false }) ||
        c.getContext('experimental-webgl', { antialias: true });
    } catch (e) { gl = null; }
    if (!gl) { state.failed = true;
      state.failedAt122 = Date.now(); return false; }
    state.gl = gl;
    state.prog = program(gl, VS, FS);
    state.progDepth = program(gl, VS_DEPTH, FS_DEPTH);
    state.progLine = program(gl, VS_LINE, FS_LINE);
    if (!state.prog || !state.progDepth || !state.progLine) {
      state.failed = true; state.failedAt122 = Date.now();
      disposeGL123(); // 123 Teil-Programme nicht leaken
      return false;
    }
    function upload(geo) {
      var pb = gl.createBuffer();
      gl.bindBuffer(gl.ARRAY_BUFFER, pb);
      gl.bufferData(gl.ARRAY_BUFFER, new Float32Array(geo.pos),
        gl.STATIC_DRAW);
      var nb = gl.createBuffer();
      gl.bindBuffer(gl.ARRAY_BUFFER, nb);
      gl.bufferData(gl.ARRAY_BUFFER, new Float32Array(geo.norm),
        gl.STATIC_DRAW);
      var ib = gl.createBuffer();
      gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER, ib);
      gl.bufferData(gl.ELEMENT_ARRAY_BUFFER, new Uint16Array(geo.idx),
        gl.STATIC_DRAW);
      return { pb: pb, nb: nb, ib: ib, count: geo.idx.length };
    }
    state.geos = { box: upload(geoBox()), cyl: upload(geoCyl(24, 0.5)),
      cone: upload(geoCyl(24, 0.16)), sphere: upload(geoSphere(20, 14)),
      disc: upload(geoCyl(28, 0.5)) };
    // Schattenkarte 1024 (Handy-fluessig, PCF weich)
    try {
      state.shadowTex = gl.createTexture();
      gl.bindTexture(gl.TEXTURE_2D, state.shadowTex);
      gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, 1024, 1024, 0,
        gl.RGBA, gl.UNSIGNED_BYTE, null);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
      state.shadowFbo = gl.createFramebuffer();
      gl.bindFramebuffer(gl.FRAMEBUFFER, state.shadowFbo);
      gl.framebufferTexture2D(gl.FRAMEBUFFER, gl.COLOR_ATTACHMENT0,
        gl.TEXTURE_2D, state.shadowTex, 0);
      state.shadowDepth124 = gl.createRenderbuffer(); // 124
      gl.bindRenderbuffer(gl.RENDERBUFFER,
        state.shadowDepth124);
      gl.renderbufferStorage(gl.RENDERBUFFER, gl.DEPTH_COMPONENT16,
        1024, 1024);
      gl.framebufferRenderbuffer(gl.FRAMEBUFFER, gl.DEPTH_ATTACHMENT,
        gl.RENDERBUFFER, state.shadowDepth124);
      if (gl.checkFramebufferStatus(gl.FRAMEBUFFER) !==
          gl.FRAMEBUFFER_COMPLETE) {
        // 124: unvollstaendig = ehrlich ohne Schatten,
        // aber Textur/FBO/Depth freigeben statt Referenzen
        // zu verlieren (Leak, dispose fand sie nie wieder).
        gl.deleteTexture(state.shadowTex);
        gl.deleteFramebuffer(state.shadowFbo);
        gl.deleteRenderbuffer(state.shadowDepth124);
        state.shadowTex = null; state.shadowFbo = null;
        state.shadowDepth124 = null;
      }
      gl.bindFramebuffer(gl.FRAMEBUFFER, null);
    } catch (e) {
      // 124: Teil-Schattenobjekte freigeben (s. oben).
      try {
        if (state.shadowTex) gl.deleteTexture(state.shadowTex);
        if (state.shadowFbo)
          gl.deleteFramebuffer(state.shadowFbo);
        if (state.shadowDepth124)
          gl.deleteRenderbuffer(state.shadowDepth124);
      } catch (e2) {}
      state.shadowTex = null; state.shadowFbo = null;
      state.shadowDepth124 = null;
    }
    return true;
  }

  function gridToWorld(gx, gy) {
    return [(gx - 5) * 1.02, (gy - 5) * 1.02];
  }

  // Szene aufbauen: Liste von Meshes {geo, m, color, emissive,
  // alpha, shine, rim, cast}
  var EDGE_COLS109 = [[1,0.16,0.55],[0.13,0.4,1],[0.1,0.9,0.45],[1,0.72,0.05]];
  // 110: statische Farben einmal statt Array je Frame.
  var COL110 = { floor: [0.05,0.02,0.13], body: [0.16,0.07,0.34],
    plate: [0.10,0.05,0.24], field: [0.93,0.92,0.98],
    safe: [0.15,0.95,0.4], safeRing: [0.2,1,0.45],
    dia1: [0.42,0.12,0.95], dia2: [1,0.35,0.25],
    skin: [0.96,0.76,0.58], eye: [0.08,0.05,0.08],
    black: [0,0,0], white: [1,1,1],
    destCap: [1,0.18,0.33], destSafe: [0.2,1,0.45],
    destNorm: [0.15,0.85,1], bolt: [0.8,0.92,1] };
  var HOUSE_XY109 = [[-3.6,-3.6],[3.6,-3.6],[3.6,3.6],[-3.6,3.6]];
  var EDGE_POS122 = [[0,-6.02,12.1,0.09],[0,6.02,12.1,0.09],
    [-6.02,0,0.09,12.1],[6.02,0,0.09,12.1]]; // 122
  // 123: Emissive-Farben einmal statt Array je Mesh/Frame
  // (add() kopiert die Werte, Referenz darf geteilt sein).
  var EDGE_EM123 = EDGE_COLS109.map(function (c) {
    return [c[0]*0.75, c[1]*0.75, c[2]*0.75]; });
  var EM123 = { safe: [0.05, 0.7, 0.16],
    safeRing: [0.1, 0.8, 0.3], dia1: [0.30, 0.06, 0.55],
    dia2: [0.65, 0.16, 0.05], bolt: [0.7, 0.85, 1],
    white: [0.8, 0.8, 0.8] };
  var _emCache123 = {}; // Farbe(Array-Ref) -> Faktoren
  function em123(col, f) {
    var key = col[0] + ',' + col[1] + ',' + col[2] + ':' + f;
    var hit = _emCache123[key];
    if (!hit) {
      if (Object.keys(_emCache123).length > 64)
        _emCache123 = {};
      hit = _emCache123[key] =
        [col[0]*f, col[1]*f, col[2]*f];
    }
    return hit;
  }
  var ZERO3_109 = [0, 0, 0];
  var _boltPts123 = [];
  for (var _bp123 = 0; _bp123 < 10; _bp123++)
    _boltPts123.push([0, 0, 0]); // 123
  var _wScratch122 = [0, 0]; // 122
  function buildScene(now) {
    // 109: Mesh-/Linien-Pool wiederverwenden statt je Frame
    // ~200 Objekte + Matrizen neu zu allokieren (GC-Ruckler).
    state.meshCount109 = 0; state.lineCount109 = 0;
    var meshes = state.meshPool109, lines = state.linePool109;
    var t = (now - state.time0) / 1000;
    var idlePulse = 0.5; // kein Idle-Puls neben der Queue
    function add(geo, m, color, opt) {
      opt = opt || {};
      var mesh = meshes[state.meshCount109];
      if (!mesh) {
        mesh = { m: new Array(16), emissive: [0, 0, 0] };
        meshes[state.meshCount109] = mesh;
      }
      state.meshCount109++;
      mesh.geo = geo; mesh.color = color;
      if (m !== mesh.m) for (var mi = 0; mi < 16; mi++)
        mesh.m[mi] = m[mi];
      var em = opt.emissive || ZERO3_109;
      mesh.emissive[0] = em[0]; mesh.emissive[1] = em[1];
      mesh.emissive[2] = em[2];
      mesh.alpha = opt.alpha == null ? 1 : opt.alpha;
      mesh.shine = opt.shine || 42;
      mesh.rim = opt.rim == null ? 0.35 : opt.rim;
      mesh.cast = !!opt.cast;
    }
    var D = Math.PI / 180;
    // Boden: dunkle Spiegel-Flaeche (Reflexions-Glanz)
    add('box', mTRS(0, -0.62, 0, 0, 0, 0, 30, 0.1, 30),
      COL110.floor, { shine: 90, rim: 0.8 });
    // Brett-Korpus: Glas/Chrome-Kante + dunkle Platte
    add('box', mTRS(0, -0.34, 0, 0, 0, 0, 12.3, 0.5, 12.3),
      COL110.body, { shine: 110, rim: 1.0 });
    add('box', mTRS(0, -0.06, 0, 0, 0, 0, 11.9, 0.14, 11.9),
      COL110.plate, { shine: 95, rim: 0.85 });
    // Neon-Kanten (4 Seiten, Magenta/Cyan/Violett)
    var edgeCols = EDGE_COLS109;
    EDGE_POS122.forEach(function (e, i) { // 122 kein Array/Frame
      var c = edgeCols[i];
      add('box', mTRS(e[0], 0.02, e[1], 0, 0, 0, e[2], 0.07, e[3]),
        c, { emissive: EDGE_EM123[i], rim: 0.6 });
    });
    // Haeuser: farbige Glas-Wannen in den Ecken
    var houseXY = HOUSE_XY109;
    for (var pi = 0; pi < 4; pi++) {
      var col = hexRgb(state.colors[pi]);
      add('box', mTRS(houseXY[pi][0], 0.05, houseXY[pi][1], 0, 0, 0,
        3.7, 0.16, 3.7), col,
        { alpha: 0.5, shine: 120, rim: 0.9,
          emissive: em123(col, 0.22) });
      add('box', mTRS(houseXY[pi][0], 0.16, houseXY[pi][1], 0, 0, 0,
        3.85, 0.05, 3.85), col,
        { alpha: 0.28, shine: 130, rim: 1.0 });
    }
    // Felder: Laufstrecke + Zielreihen (Positionen von games.js)
    if (state.trackXY) {
      for (var ti111 = 0; ti111 < state.trackXY.length; ti111++) {
        var xy = state.trackXY[ti111], i = ti111;
        // 122: Scratch statt Array je Feld/Frame (mTRS
        // kopiert die Werte sofort).
        var w = _wScratch122;
        w[0] = (xy[0] - 5) * 1.02; w[1] = (xy[1] - 5) * 1.02;
        var startPi = i % 10 === 0 ? i / 10 : -1;
        var safe = state.safePoints && state.safePoints.indexOf(i) >= 0;
        var c = startPi >= 0 ? hexRgb(state.colors[startPi])
          : safe ? COL110.safe : COL110.field;
        add('cyl', mTRS(w[0], 0.09, w[1], 0, 0, 0, 0.86, 0.17, 0.86), c,
          { shine: 85, rim: 0.55,
            emissive: safe ? EM123.safe // idlePulse konstant 0.5
              : startPi >= 0 ? em123(c, 0.3) : ZERO3_109 });
        if (safe) // Safe-Ring leuchtet gruen (Schild-Feld)
          add('cyl', mTRS(w[0], 0.2, w[1], 0, 0, 0, 0.98, 0.045, 0.98),
            COL110.safeRing,
            { alpha: 0.75, emissive: EM123.safeRing, rim: 0.8 });
      }
    }
    if (state.homeXY) {
      state.homeXY.forEach(function (row, pi2) {
        var c2 = hexRgb(state.colors[pi2]);
        row.forEach(function (xy) {
          var w = _wScratch122; // 122
          w[0] = (xy[0] - 5) * 1.02; w[1] = (xy[1] - 5) * 1.02;
          add('cyl', mTRS(w[0], 0.09, w[1], 0, 0, 0, 0.86, 0.17, 0.86),
            c2, { shine: 85, rim: 0.55,
              emissive: em123(c2, 0.25) });
        });
      });
    }
    // Mitte: kleiner Diamant + Leucht-Ring in aktiver
    // Farbe unter dem EINEN DOM-Wuerfel (133: passend,
    // verdeckt Zielreihen/Wuerfel-Augen nicht).
    var spin = 45 * D; // 108: Mitte dreht nicht mit
    var actPi133 = state.activePi133 >= 0
      ? state.activePi133 : -1;
    var nCol139 = Array.isArray(state.colors)
      ? state.colors.length : 0;
    if (!(actPi133 >= 0 && actPi133 < nCol139))
      actPi133 = state.justRolledPi133 >= 0 &&
        state.justRolledPi133 < nCol139
        ? state.justRolledPi133 : -1;
    // 142: vor dem ersten Wurf / ohne Aktiv-Info gab es
    // gar keinen Neon-Ring (Maximum-Loch in der Mitte).
    // Neutral Violett statt falscher Spielerfarbe; sobald
    // aktiv/gewuerfelt bekannt ist, gewinnt deren Farbe.
    var actCol133 = actPi133 >= 0
      ? hexRgb(state.colors[actPi133]) : COL110.dia1;
    {
      void actPi133;
      // 139 Glas/Neon/Hologramm Maximum, statisch (keine
      // Animation zeitgleich zur Queue, Handy-schnell):
      // Aussen-Neonring + Glas-Scheibe + Innenring, alle
      // aktive Farbe, Mitte fuer EINEN Wuerfel lesbar.
      add('cyl', mTRS(0, 0.13, 0, 0, 0, 0, 1.78, 0.04, 1.78),
        actCol133, { alpha: 0.38, shine: 140, rim: 1.3,
          emissive: em123(actCol133, 1.0) });
      add('cyl', mTRS(0, 0.16, 0, 0, 0, 0, 1.55, 0.05, 1.55),
        actCol133, { alpha: 0.55, shine: 140, rim: 1.2,
          emissive: em123(actCol133, 0.95) });
      add('cyl', mTRS(0, 0.20, 0, 0, 0, 0, 1.18, 0.04, 1.18),
        actCol133, { alpha: 0.42, shine: 150, rim: 1.4,
          emissive: em123(actCol133, 1.1) });
    }
    add('box', mTRS(0, 0.26, 0, 0, spin, 0, 1.05, 0.30, 1.05),
      COL110.dia1,
      { alpha: 0.72, shine: 160, rim: 1.5, // 139 Glas
        emissive: EM123.dia1 });
    add('box', mTRS(0, 0.46, 0, 0, spin, 0, 0.72, 0.12, 0.72),
      COL110.dia2,
      { alpha: 0.82, shine: 160, rim: 1.5,
        emissive: EM123.dia2 });
    // Ziel-Ringe der ziehbaren Figuren (nur wenn Queue leer, statisch)
    if (!state.queue.busy()) {
      state.dests.forEach(function (d) {
        var w = gridToWorld(d.xy[0], d.xy[1]);
        var c = d.capture ? COL110.destCap
          : d.safe ? COL110.destSafe : COL110.destNorm;
        var s = 1.10;
        add('cyl', mTRS(w[0], 0.22, w[1], 0, 0, 0, s, 0.05, s), c,
          { alpha: 0.85, emissive: em123(c, 0.8),
            rim: 0.9 });
      });
    }
    // Figuren (111: for statt Closure je Frame)
    for (var pki111 = 0; pki111 < state.pawnOrder.length; pki111++) {
      var p = state.pawns[state.pawnOrder[pki111]];
      if (p && p.visible !== false)
        buildPawn(add, p, idlePulse, t);
    }
    // 132: KEIN Wuerfel im Canvas - genau EIN DOM-Wuerfel
    // in der Brettmitte (aktive Farbe, games.js), sonst keiner.
    // Blitz: gezackte Linie + Leucht-Kugel am Einschlag
    if (state.lightning) {
      var L = state.lightning;
      // 123: Blitz-Punkte gepoolt statt 10 Arrays je Frame.
      var pts = _boltPts123, x = L.x, z = L.z;
      var seed = L.seed || 1;
      function rnd() { seed = (seed * 16807) % 2147483647;
        return seed / 2147483647; }
      pts[0][0] = x + (rnd()-0.5)*1.6; pts[0][1] = 8.5;
      pts[0][2] = z + (rnd()-0.5)*1.6;
      for (var i2 = 1; i2 < 9; i2++) {
        var f = i2 / 9;
        pts[i2][0] = x + (rnd()-0.5) * 1.5 * (1-f);
        pts[i2][1] = 8.5 * (1-f) + L.y * f;
        pts[i2][2] = z + (rnd()-0.5) * 1.5 * (1-f);
      }
      pts[9][0] = x; pts[9][1] = L.y; pts[9][2] = z;
      for (var j = 0; j < pts.length - 1; j++) {
        var ln = lines[state.lineCount109];
        if (!ln) { ln = { a: [0,0,0], b: [0,0,0],
          color: [0.75, 0.9, 1, 1] };
          lines[state.lineCount109] = ln; }
        state.lineCount109++;
        ln.a[0]=pts[j][0]; ln.a[1]=pts[j][1]; ln.a[2]=pts[j][2];
        ln.b[0]=pts[j+1][0]; ln.b[1]=pts[j+1][1];
        ln.b[2]=pts[j+1][2]; ln.color[3] = L.alpha;
      }
      add('sphere', mTRS(x, L.y + 0.4, z, 0, 0, 0,
        1.7 * L.alpha + 0.4, 1.7 * L.alpha + 0.4, 1.7 * L.alpha + 0.4),
        COL110.bolt,
        { alpha: 0.4 * L.alpha, emissive: EM123.bolt, rim: 1.4 });
    }
    // Partikel (Jubel/Konfetti/Scherben-Glitzer in 3D)
    for (var pti111 = 0; pti111 < state.particles.length; pti111++) {
      var pt = state.particles[pti111];
      add('box', mTRS(pt.x, pt.y, pt.z, pt.rx, pt.ry, 0,
        pt.s, pt.s * 0.4, pt.s), pt.color,
        { alpha: pt.alpha, emissive: em123(pt.color, 0.5),
          rim: 0.8 });
    }
    return { meshes: meshes, meshCount: state.meshCount109,
      lines: lines, lineCount: state.lineCount109 };
  }

  function buildPawn(add, p, idlePulse, t) {
    var col = hexRgb(state.colors[p.pi]);
    // 122: dunkle Farbe je Figur cachen (Mesh haelt die
    // Referenz - Scratch wuerde alle Beine umfaerben).
    if (!p._dark122 || p._darkCol122 !== col) {
      p._dark122 = [col[0]*0.55, col[1]*0.55, col[2]*0.55];
      p._darkCol122 = col;
    }
    var dark = p._dark122;
    var skin = COL110.skin;
    var x = p.x, y = p.y, z = p.z, s = p.scale || 1;
    var lean = p.lean || 0; // Arschtritt: zuruecklehnen + treten
    // 129: Wuerfel rollt ueber Brett, Figur faellt nur als
    // Animation um und steht am exakt gleichen Punkt wieder
    // auf (x/z unveraendert, kein Spielstand).
    var knockActive132 = false;
    p._danceFade142 = null; // 142 je Frame neu
    if (state.knock129 && !state.reduced) {
      // 134: Liste von Treffer-Startzeiten (Hin- und
      // Rueckweg), je 240ms fallen+aufstehen, x/z nie
      // veraendert = exakt gleiches Feld. Ziel-Tanz
      // pausiert waehrend Anlauf+Knock (kein x-Sprung).
      var knockKey134 = p.pi + ':' + p.ti;
      var knockList134 = state.knock129[knockKey134];
      if (knockList134 != null) {
        if (!Array.isArray(knockList134))
          knockList134 = [knockList134];
        var now134 = Date.now(), keep134 = [];
        knockList134.forEach(function (at134) {
          var kp134 = (now134 - at134) / DICE134.knockMs;
          if (kp134 >= 1) return; // fertig, weg
          keep134.push(at134);
          // 142: Tanz nicht 720ms vorher hart abschalten
          // (x-Sprung bis 0,1) - erst 120ms vor Treffer
          // ausfaden, am Treffer exakt auf dem Feld.
          if (kp134 > -0.5 && kp134 < 1)
            knockActive132 = true;
          if (kp134 <= -0.5 && kp134 > -1.5)
            p._danceFade142 = Math.min(
              p._danceFade142 == null ? 1 : p._danceFade142,
              Math.max(0, (-kp134 - 0.5)));
          if (kp134 >= 0 && kp134 < 1)
            lean += Math.sin(kp134 * Math.PI) * 1.35;
        });
        if (keep134.length)
          state.knock129[knockKey134] = keep134;
        else delete state.knock129[knockKey134];
      }
    }
    var movable = p.movable && !state.queue.busy();
    // 108: Ziel-Figuren tanzen dauerhaft (auch waehrend Queue-
    // Jobs anderer Figuren - ausdruecklich so gewollt), sonst
    // keine Idle-Bewegung. Reduced Motion: Arme hoch, still.
    // 110: Scratch-Pose statt Objekt je Ziel-Figur/Frame.
    // 132: Ziel-Tanz dauerhaft, aber nie zeitgleich zur
    // EIGENEN Animation (Knock/Hopfen im Ziel/Blitz/Jubel):
    // sonst sway/bob+lean obendrauf und die Figur steht
    // beim Aufstehen nicht exakt auf ihrem Feld.
    var dance = p.inGoal && !knockActive132 && !p._busy132
      ? goalDancePoseInto110(_danceScratch110, t, p.ti, p.pi)
      : null;
    // 142: Tanz-Start (nach Hopfen/Jubel) fadete nicht ein:
    // bob-Phase sprang bis 0,22 in einem Frame. 300ms
    // Einfaden; Reduced bleibt statische Pose.
    var danceFade142 = 1;
    if (dance && !state.reduced) {
      if (p._danceSince142 == null) p._danceSince142 = t;
      danceFade142 = Math.max(0, Math.min(1,
        (t - p._danceSince142) / 0.3));
      if (p._danceFade142 != null)
        danceFade142 = Math.min(danceFade142,
          p._danceFade142);
    } else if (!dance) p._danceSince142 = null;
    if (dance && !state.reduced) {
      x += dance.sway * danceFade142;
      lean += dance.lean * danceFade142;
    }
    var bob = dance && !state.reduced
      ? dance.bob * danceFade142 : 0;
    var baseY = y + bob;
    // Schatten-Blob (zusaetzlich zur Schattenkarte, weich)
    add('disc', mTRS(x, 0.19, z, 0, 0, 0, 0.92*s, 0.03, 0.92*s),
      COL110.black, { alpha: Math.max(0.12, 0.42 - y * 0.07), rim: 0 });
    // Fuss-Ring in Spielerfarbe, beweglich = leuchtet
    add('cyl', mTRS(x, baseY + 0.10*s, z, 0, 0, 0, 0.78*s, 0.2*s, 0.78*s),
      col, { cast: true, shine: 95, rim: 0.8,
        emissive: movable ? em123(col, 0.575) // 123 idlePulse=0.5
          : em123(col, 0.14) });
    // Beine (rechtes Bein tritt beim Arschtritt aus)
    var kick = p.kick || 0;
    add('cyl', mTRS(x - 0.13*s, baseY + 0.34*s, z, lean*0.4, 0, 0.12,
      0.2*s, 0.42*s, 0.2*s), dark, { cast: true, shine: 60 });
    add('cyl', mTRS(x + 0.13*s + kick*0.42*s,
      baseY + (0.34 + kick*0.34)*s, z - kick*0.1*s,
      lean*0.4 - kick*1.9, 0, -0.12 - kick*0.5,
      0.2*s, 0.46*s, 0.2*s), dark, { cast: true, shine: 60 });
    // Hoodie-Koerper (Kegel) + Arme
    add('cone', mTRS(x, baseY + 0.78*s, z, lean, (p.rotY || 0) + (dance && !state.reduced ? dance.rot * danceFade142 : 0), 0,
      0.72*s, 0.85*s, 0.72*s), col,
      { cast: true, shine: 75, rim: 0.75,
        emissive: em123(col, 0.10) });
    var armRaise = p.armRaise || 0;
    var armL = armRaise, armR = armRaise;
    if (dance) {
      // Ziel-Tanz: Arme winkend versetzt (lustig), Reduced
      // Motion beide statisch hoch. 142: Arme mit einfaden
      // statt in einem Frame hochzuspringen.
      var dArmL142 = state.reduced ? 1 : dance.armL;
      var dArmR142 = state.reduced ? 1 : dance.armR;
      armL = Math.max(armRaise, armRaise +
        (dArmL142 - armRaise) * danceFade142);
      armR = Math.max(armRaise, armRaise +
        (dArmR142 - armRaise) * danceFade142);
    }
    add('cyl', mTRS(x - 0.36*s, baseY + (0.78 + armL*0.3)*s, z,
      0, 0, 0.65 + armL*1.9, 0.17*s, 0.55*s, 0.17*s), col,
      { cast: true, shine: 70 });
    add('cyl', mTRS(x + 0.36*s, baseY + (0.78 + armR*0.3)*s, z,
      0, 0, -0.65 - armR*1.9, 0.17*s, 0.55*s, 0.17*s), col,
      { cast: true, shine: 70 });
    // Kopf + Kapuze
    add('sphere', mTRS(x, baseY + 1.38*s, z + 0.05*s, lean*0.6, 0, 0,
      0.52*s, 0.56*s, 0.52*s), skin, { cast: true, shine: 55, rim: 0.5 });
    add('sphere', mTRS(x, baseY + 1.46*s, z - 0.10*s, lean*0.6, 0, 0,
      0.60*s, 0.62*s, 0.60*s), col,
      { cast: true, shine: 80, rim: 0.85, alpha: 0.96,
        emissive: em123(col, 0.12) });
    // Augen (zwei dunkle Punkte Richtung Kamera-Sueden)
    add('sphere', mTRS(x - 0.10*s, baseY + 1.40*s, z + 0.28*s, 0, 0, 0,
      0.07*s, 0.09*s, 0.05*s), COL110.eye, { rim: 0.2 });
    add('sphere', mTRS(x + 0.10*s, baseY + 1.40*s, z + 0.28*s, 0, 0, 0,
      0.07*s, 0.09*s, 0.05*s), COL110.eye, { rim: 0.2 });
    if (p.selected && !state.queue.busy())
      add('cyl', mTRS(x, baseY + 0.05*s, z, 0, 0, 0,
        1.12*s, 0.05*s, 1.12*s), COL110.white,
        { alpha: 0.9, emissive: EM123.white, rim: 1 });
  }

  // 110: Kamera-Matrizen in Scratch-Pools (keine 4 Arrays +
  // Objekt je Frame). Werte identisch zu mPersp/mLookAt.
  var _cam110 = { eye: [0,0,0], view: new Array(16),
    proj: new Array(16), vp: new Array(16),
    out: { vp: null, eye: null } };
  function cameraMats(w, h) {
    // 118: NaN-Tilt/Zoom/Pan (kaputte Ansicht) machte die
    // Kamera-Matrix NaN = Brett unsichtbar.
    var tiltRaw118 = num120(state.view.tilt); // 121
    var zoomRaw118 = num120(state.view.zoom);
    var panX118 = num120(state.view.panX);
    var panY118 = num120(state.view.panY);
    var tilt = state.view.mode === '2d' ? 8
      : Math.max(16, Math.min(46,
          isFinite(tiltRaw118) ? tiltRaw118 : 30));
    var zoom = Math.max(0.8, Math.min(1.3,
      isFinite(zoomRaw118) && zoomRaw118 > 0 ? zoomRaw118 : 1));
    var dist = 19.5 / zoom; // Brett passt bei Zoom 1 ganz ins Bild
    var elev = (90 - tilt) * Math.PI / 180; // 30 Grad Neigung = 60 hoch
    var eye = _cam110.eye;
    eye[0] = (isFinite(panX118) ? panX118 : 0) * -0.01;
    eye[1] = Math.sin(elev) * dist;
    // Kamera schaut von Sueden (Z+) aufs Brett: Rot links,
    // Blau oben wie 2D-Brett (gy klein = Norden = Z negativ).
    eye[2] = Math.abs(Math.cos(elev) * dist +
      (isFinite(panY118) ? panY118 : 0) * 0.01);
    state.camPos = eye;
    // 111: direkt in Scratch-Pools, keine Arrays je Frame.
    mLookAtInto111(_cam110.view, eye, _camCenter111, _camUp111);
    mPerspInto111(_cam110.proj, 46 * Math.PI / 180,
      w / Math.max(1, h), 0.1, 60);
    mMulInto(_cam110.vp, _cam110.proj, _cam110.view);
    _cam110.out.vp = _cam110.vp; _cam110.out.eye = eye;
    return _cam110.out;
  }

  function drawMesh(gl, prog, mesh, vp, lightVP, shadowOn, now) {
    var geo = state.geos[mesh.geo];
    if (!geo) return;
    gl.bindBuffer(gl.ARRAY_BUFFER, geo.pb);
    gl.enableVertexAttribArray(prog.aPos);
    gl.vertexAttribPointer(prog.aPos, 3, gl.FLOAT, false, 0, 0);
    if (prog.aNorm >= 0) {
      gl.bindBuffer(gl.ARRAY_BUFFER, geo.nb);
      gl.enableVertexAttribArray(prog.aNorm);
      gl.vertexAttribPointer(prog.aNorm, 3, gl.FLOAT, false, 0, 0);
    }
    gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER, geo.ib);
    var u = prog.uni;
    // 109: gepoolte Matrix + Float32Array, keine Allokation
    // je Mesh/Frame (vorher 3x new Float32Array pro Mesh).
    if (u.uMVP) { mMulInto(state.mvp109, vp, mesh.m);
      state.f32_109.set(state.mvp109);
      gl.uniformMatrix4fv(u.uMVP, false, state.f32_109); }
    if (u.uModel) { state.f32_109.set(mesh.m);
      gl.uniformMatrix4fv(u.uModel, false, state.f32_109); }
    if (u.uLightMVP) { state.f32_109.set(lightVP);
      gl.uniformMatrix4fv(u.uLightMVP, false, state.f32_109); }
    if (u.uColor) gl.uniform3fv(u.uColor, mesh.color);
    if (u.uEmissive) gl.uniform3fv(u.uEmissive, mesh.emissive);
    if (u.uAlpha) gl.uniform1f(u.uAlpha, mesh.alpha);
    if (u.uShine) gl.uniform1f(u.uShine, mesh.shine);
    if (u.uRim) gl.uniform1f(u.uRim, mesh.rim);
    if (u.uCam) gl.uniform3fv(u.uCam, state.camPos);
    if (u.uShadowOn) gl.uniform1f(u.uShadowOn, shadowOn ? 1 : 0);
    if (u.uTime) gl.uniform1f(u.uTime, state.queue.busy() || state.reduced ? 0 : (now - state.time0) / 1000);
    gl.drawElements(gl.TRIANGLES, geo.count, gl.UNSIGNED_SHORT, 0);
  }

  function projectToScreenInto110(out, x, y, z, vp, rect) {
    var m = vp;
    var cx = m[0]*x + m[4]*y + m[8]*z + m[12];
    var cy = m[1]*x + m[5]*y + m[9]*z + m[13];
    var cw = m[3]*x + m[7]*y + m[11]*z + m[15];
    // 123: hinter der Kamera (cw<=0) spiegelte die
    // Projektion = Geist-Tippziel auf der falschen Seite.
    if (!(cw > 0.0001)) return null;
    out.x = rect.left + (cx / cw * 0.5 + 0.5) * rect.width;
    out.y = rect.top + (0.5 - cy / cw * 0.5) * rect.height;
    return out;
  }
  function projectToScreen(x, y, z, vp, rect) {
    return projectToScreenInto110({}, x, y, z, vp, rect);
  }
  var _projScratch110 = { x: 0, y: 0 };

  function render(now) {
    if (!state.active || !state.gl || !state.canvas) return;
    var gl = state.gl, c = state.canvas;
    // 109: KEIN Layout-Read im Loop - Rect ist gecacht und
    // wird nur nach Resize/Scroll/Orientierung (Listener
    // ausserhalb des Loops) oder beim Sync neu gelesen.
    if (state.rectDirty109 || !state.rect109) {
      var rr = c.getBoundingClientRect();
      state.rect109 = { left: rr.left, top: rr.top,
        width: rr.width, height: rr.height };
      state.rectDirty109 = false;
    }
    var rect = state.rect109;
    if (!isFinite(rect.width) || !isFinite(rect.height) ||
        rect.width < 10 || rect.height < 10) {
      // 123: alte Tippziele waeren Geister (Canvas versteckt/
      // winzig) - naechstes echtes Bild fuellt sie neu.
      state.screenPawns = {}; state.screenPawnCount112 = 0;
      state.screenDests = [];
      return; // 118
    }
    state.frame109++;
    var perf = state.perf109;
    if (state._lastFrame109) {
      var frameMs = now - state._lastFrame109;
      if (frameMs > 0 && frameMs < 250) {
        perf.emaMs = perf.emaMs * 0.92 + frameMs * 0.08;
        perf.frames++;
        // Dynamische Qualitaet: Ziel 60fps. Langsam -> erst
        // Aufloesung runter, dann Schatten seltener; schnell
        // -> vorsichtig wieder hoch. Kein Qualitaets-Sprung
        // je Frame (Streaks + Stufen).
        if (perf.emaMs > 19.5) { perf.slowStreak++;
          perf.fastStreak = 0; }
        // 118: 12,5ms verlangt ~80fps - bei echten 60fps
        // (16,7ms) erholte sich die Qualitaet nie wieder.
        else if (perf.emaMs < 17.8) { perf.fastStreak++;
          perf.slowStreak = 0; }
        else { perf.slowStreak = 0; perf.fastStreak = 0; }
        if (perf.slowStreak >= 45) {
          perf.slowStreak = 0;
          if (perf.dprScale > 0.7)
            perf.dprScale = Math.max(0.7, perf.dprScale - 0.15);
          else if (perf.shadowEvery < 3) perf.shadowEvery++;
        } else if (perf.fastStreak >= 240) {
          perf.fastStreak = 0;
          if (perf.shadowEvery > 1) perf.shadowEvery--;
          else if (perf.dprScale < 1)
            perf.dprScale = Math.min(1, perf.dprScale + 0.15);
        }
      }
    }
    state._lastFrame109 = now;
    var dprCap = ((typeof navigator !== 'undefined' &&
      navigator.hardwareConcurrency) || 4) <= 4 ? 1.5 : 1.75;
    var dprRaw123 = num120(global.devicePixelRatio);
    var dpr = Math.min(dprCap,
      isFinite(dprRaw123) && dprRaw123 > 0 ? dprRaw123 : 1) *
      perf.dprScale; // 123 NaN/negativ = ehrlich 1
    var W = Math.round(rect.width * dpr), H = Math.round(rect.height * dpr);
    // 118: Riesen-Canvas (Zoom/externer Monitor) deckeln,
    // sonst GPU-Speicher/Frame-Zeit sprengen (60fps).
    var cap118 = Math.max(W, H) > 2048
      ? 2048 / Math.max(W, H) : 1;
    if (cap118 < 1) { W = Math.max(1, Math.round(W * cap118));
      H = Math.max(1, Math.round(H * cap118)); }
    if (c.width !== W || c.height !== H) { c.width = W; c.height = H; }
    // Laufender Job: genau EINER wird fortgeschrieben.
    if (state.jobAnim) {
      var job = state.jobAnim;
      var t = job.ms <= 0 ? 1
        : clamp01((now - state.jobStart) / job.ms);
      try { job.update(t); } catch (e) {}
      if (t >= 1) state.jobAnim = null;
    }
    updateParticles(now);
    var scene = buildScene(now);
    var cam = cameraMats(W, H);
    state.vp = cam.vp;
    // Licht-Matrix ist statisch: einmal rechnen, dann Pool.
    if (!state.lightVp109)
      state.lightVp109 = mMul(mOrtho(-9, 9, -9, 9, 1, 32),
        mLookAt([-7, 13, 5], [0, 0, 0], [0, 1, 0]));
    var lightVP = state.lightVp109;
    gl.enable(gl.DEPTH_TEST);
    gl.enable(gl.BLEND);
    gl.blendFunc(gl.SRC_ALPHA, gl.ONE_MINUS_SRC_ALPHA);
    // 1) Schattenkarte (nur Werfer: Figuren)
    var shadowOn = false;
    // Schattenkarte adaptiv: bei langsamen Geraeten nur jeden
    // 2./3. Frame neu (Ziel-Tanz-Schatten faellt nicht auf),
    // waehrend Queue-Jobs immer (Figur fliegt = Schatten wichtig).
    var wantShadow = state.shadowFbo &&
      (!state.shadowReady109 || state.queue.busy() ||
        state.frame109 % perf.shadowEvery === 0);
    if (wantShadow) {
      gl.bindFramebuffer(gl.FRAMEBUFFER, state.shadowFbo);
      gl.viewport(0, 0, 1024, 1024);
      gl.clearColor(1, 1, 1, 1);
      gl.clear(gl.COLOR_BUFFER_BIT | gl.DEPTH_BUFFER_BIT);
      gl.useProgram(state.progDepth.p);
      for (var smi = 0; smi < scene.meshCount; smi++) {
        var smesh = scene.meshes[smi];
        if (smesh.cast && smesh.alpha > 0.5)
          drawMesh(gl, state.progDepth, smesh, lightVP, lightVP, false, now);
      }
      gl.bindFramebuffer(gl.FRAMEBUFFER, null);
      shadowOn = true; state.shadowReady109 = true;
    } else if (state.shadowFbo && state.shadowReady109) {
      shadowOn = true; // letzte Schattenkarte weiter nutzen
    }
    // 2) Hauptbild: dunkler UE5-Hintergrund mit Verlauf-Glow
    gl.viewport(0, 0, W, H);
    gl.clearColor(0.027, 0.012, 0.10, 1);
    gl.clear(gl.COLOR_BUFFER_BIT | gl.DEPTH_BUFFER_BIT);
    gl.useProgram(state.prog.p);
    if (state.prog.uni.uShadow) {
      gl.activeTexture(gl.TEXTURE0);
      gl.bindTexture(gl.TEXTURE_2D, state.shadowTex);
      gl.uniform1i(state.prog.uni.uShadow, 0);
    }
    // Undurchsichtig zuerst, dann Glas/Glow - zwei Durchlaeufe
    // ueber den Pool statt filter()-Allokationen je Frame.
    var mi109;
    for (mi109 = 0; mi109 < scene.meshCount; mi109++)
      if (scene.meshes[mi109].alpha >= 0.99)
        drawMesh(gl, state.prog, scene.meshes[mi109], cam.vp,
          lightVP, shadowOn, now);
    gl.depthMask(false);
    for (mi109 = 0; mi109 < scene.meshCount; mi109++)
      if (scene.meshes[mi109].alpha < 0.99)
        drawMesh(gl, state.prog, scene.meshes[mi109], cam.vp,
          lightVP, shadowOn, now);
    gl.depthMask(true);
    // Blitz-Linien additiv obendrauf
    if (scene.lineCount) {
      gl.useProgram(state.progLine.p);
      gl.blendFunc(gl.SRC_ALPHA, gl.ONE);
      // Gepoolter Vertex-Puffer statt create/delete je Frame.
      if (!state.lineBuf109) state.lineBuf109 = gl.createBuffer();
      if (!state.lineVerts109 ||
          state.lineVerts109.length < scene.lineCount * 6)
        state.lineVerts109 =
          new Float32Array(Math.max(96, scene.lineCount * 6));
      var verts = state.lineVerts109;
      for (var li = 0; li < scene.lineCount; li++) {
        var l = scene.lines[li], o = li * 6;
        verts[o]=l.a[0]; verts[o+1]=l.a[1]; verts[o+2]=l.a[2];
        verts[o+3]=l.b[0]; verts[o+4]=l.b[1]; verts[o+5]=l.b[2];
      }
      gl.bindBuffer(gl.ARRAY_BUFFER, state.lineBuf109);
      gl.bufferData(gl.ARRAY_BUFFER,
        verts.subarray(0, scene.lineCount * 6), gl.STREAM_DRAW);
      gl.enableVertexAttribArray(state.progLine.aPos);
      gl.vertexAttribPointer(state.progLine.aPos, 3, gl.FLOAT, false, 0, 0);
      state.f32_109.set(cam.vp);
      gl.uniformMatrix4fv(state.progLine.uni.uMVP, false,
        state.f32_109);
      gl.uniform4fv(state.progLine.uni.uColor,
        scene.lines[0].color);
      gl.lineWidth(3);
      gl.drawArrays(gl.LINES, 0, scene.lineCount * 2);
      gl.blendFunc(gl.SRC_ALPHA, gl.ONE_MINUS_SRC_ALPHA);
    }
    // Bildschirm-Positionen fuer Tipps merken (110: Pool +
    // Scratch statt Objekt je Figur/Ziel/Frame)
    for (var pki = 0; pki < state.pawnOrder.length; pki++) {
      var key110 = state.pawnOrder[pki];
      var p = state.pawns[key110];
      if (!p) continue;
      var sp = projectToScreenInto110(_projScratch110,
        p.x, p.y + 0.8, p.z, cam.vp, rect);
      if (!sp) continue;
      var entry = state.screenPawns[key110];
      if (!entry) { entry = state.screenPawns[key110] = {};
        state.screenPawnCount112++; }
      entry.x = sp.x; entry.y = sp.y;
      entry.token = p.ti; entry.movable = !!p.movable;
    }
    // 112: Tipp-Ziele entfernter Spieler raeumen, Zaehler
    // statt Object.keys-Allokation in jedem rAF-Frame.
    if (state.screenPawnCount112 !== state.pawnOrder.length) {
      var kept112 = 0;
      for (var k112 in state.screenPawns) {
        if (!state.pawns[k112]) delete state.screenPawns[k112];
        else kept112++;
      }
      state.screenPawnCount112 = kept112;
    }
    var destN110 = 0;
    for (var ddi = 0; ddi < state.dests.length; ddi++) {
      var d = state.dests[ddi];
      var w = gridToWorld(d.xy[0], d.xy[1]);
      var dsp = projectToScreenInto110(_projScratch110,
        w[0], 0.3, w[1], cam.vp, rect);
      if (!dsp) continue;
      var dent = state.screenDests[destN110];
      if (!dent) dent = state.screenDests[destN110] = {};
      dent.x = dsp.x; dent.y = dsp.y; dent.token = d.token;
      destN110++;
    }
    state.screenDests.length = destN110;
  }

  function loop(now) {
    state.raf = 0;
    if (!state.active) return;
    if (document.hidden) return; // Pause im Hintergrund
    if (!state.canvas || !state.canvas.isConnected) {
      state.active = false; return;
    }
    // 116: Render-Fehler darf den rAF-Loop nicht toeten
    // und kein totes Canvas ueber dem Brett lassen -
    // ehrlich auf 2D-Fallback zurueckfallen.
    try { render(now || performance.now()); }
    catch (e) {
      state.failed = true; state.failedAt122 = Date.now();
      state.active = false;
      state.queue.clear(); state.jobAnim = null;
      state.particles = []; state.lightning = null;
      state.knock129 = {}; // 132
      cancelDieRoll133(); // 133
      state._blitzLocalPending132 = false; // 132
      webglOn115(state.sceneEl, false);
      if (state.wrap) {
        webglOn115(state.wrap, false);
        state.wrap.classList.add('webgl113-failed'); }
      return;
    }
    // Reduced Motion: nur ein statisches Bild, kein Dauer-Loop
    // (neue Staende rufen requestFrame()). 122: auch waehrend
    // Spruch/Riss kein Dauer-Rendern identischer Frames -
    // enqueueJob-onDone fordert den Endpose-Frame an.
    if (state.reduced) return;
    state.raf = requestAnimationFrame(loop);
  }
  function requestFrame() {
    if (!state.raf && state.active)
      state.raf = requestAnimationFrame(loop);
  }
  document.addEventListener('visibilitychange', function () {
    if (!document.hidden) requestFrame();
  });

  var particlePool111 = [];
  function updateParticles(now) {
    if (!state.particles.length) return;
    var dt = Math.max(0, Math.min(0.05,
      (now - (state._lastP || now)) / 1000)); // 118
    state._lastP = now;
    var write109 = 0;
    for (var pi109 = 0; pi109 < state.particles.length; pi109++) {
      var pt = state.particles[pi109];
      pt.life -= dt;
      pt.vy -= 6.5 * dt;
      pt.x += pt.vx * dt; pt.y += pt.vy * dt; pt.z += pt.vz * dt;
      pt.rx += pt.spin * dt; pt.ry += pt.spin * 0.7 * dt;
      pt.alpha = Math.max(0, Math.min(1, pt.life));
      // 111: harte Deadline - Partikel enden in ihrem Queue-
      // Schritt, auch bei Frame-Drops/Hintergrund.
      if (pt.life > 0 && pt.y > -1 && now < pt.until111)
        state.particles[write109++] = pt;
      else if (particlePool111.length < 240)
        particlePool111.push(pt);
    }
    state.particles.length = write109;
  }
  function burst(x, y, z, colors, n, power, lifeCap) {
    if (state.reduced) return;
    n = Math.max(0, Math.min(120,
      Math.floor(num120(n)) || 0)); // 121
    power = isFinite(num120(power)) ? num120(power) : 1;
    // 116: leere Farb-Liste crashte im Render-Loop.
    if (!colors || !colors.length) colors = [[1, 1, 1]];
    var nowB = performance.now();
    for (var i = 0; i < n; i++) {
      var a = Math.random() * Math.PI * 2;
      var r = (0.4 + Math.random()) * power;
      var pt = particlePool111.pop() || {}; // 111 Pooling
      pt.x = x; pt.y = y; pt.z = z;
      pt.vx = Math.cos(a) * r; pt.vy = 2.2 + Math.random() * 2.6;
      pt.vz = Math.sin(a) * r; pt.rx = Math.random() * 3;
      pt.ry = Math.random() * 3; pt.spin = 4 + Math.random() * 7;
      pt.s = 0.10 + Math.random() * 0.13;
      pt.life = Math.min(lifeCap || 1.8,
        0.7 + Math.random() * 0.9);
      pt.until111 = nowB + pt.life * 1000;
      pt.alpha = 1; pt.color = colors[i % colors.length];
      state.particles.push(pt);
    }
    if (state.particles.length > 220) {
      var drop111 = state.particles.splice(0,
        state.particles.length - 220);
      for (var di111 = 0; di111 < drop111.length; di111++)
        if (particlePool111.length < 240)
          particlePool111.push(drop111[di111]);
    }
  }

  // ---- Jobs: jeder setzt state.jobAnim, Queue ruft sie
  // strikt nacheinander auf. Ende = Queue-Timer (gleiche ms).
  function enqueueJob(name, ms, update, onDone, startFn142) { // 142
    // 110: Reduced = keine Bewegung, aber Riss/Spruch halten
    // ihren Schritt (700/1600 ms), alles andere 0.
    var effMs110 = state.reduced
      ? (REDUCED_DUR110[name] || 0) : ms;
    var started111 = false;
    // 123: fx-Jobs (Wuerfel/Scherben/Spruch/Konfetti) feuern
    // beim ersten Frame. Abbruch (Raumwechsel/Kontextverlust/
    // 2D) VOR diesem Frame liess onDone update(1) rufen =
    // Geist-Spruch/-Scherben im neuen Raum. Endposen-Jobs
    // (Hopfen/Tritt/Flug/Jubel) brauchen update(1) weiter.
    var fxOnly123 = name === 'dice' || name === 'shatter' ||
      name === 'spruch' || name === 'confetti';
    var framed123 = false;
    // 133: Reduced-Stand beim Einreihen festhalten. Wechsel
    // mitten im Job liess Endpose aus (Kick-/Blitz-/Jubel-
    // Pose blieb stehen) oder feuerte FX doppelt.
    var reduced133 = state.reduced;
    var fxLate133 = false;
    var wrapped123 = function (t) {
      framed123 = true;
      // 133: erster FX-Frame zu spaet = nicht mehr feuern,
      // DOM-Wuerfel/Scherben/Spruch liefen sonst zeitgleich
      // in Hopfen/Arschtritt hinein (Hintergrund/Drop).
      if (fxOnly123 && !reduced133 && t < 1 &&
          !fxShouldFire133(name, t * effMs110, false)) {
        fxLate133 = true; return;
      }
      if (fxLate133) return;
      update(t); };
    return state.queue.enqueue(name, effMs110,
      function () {
        started111 = true;
        // 142: Start-Hook exakt mit dem Queue-Schritt
        // (Wuerfel-WAAPI/Timer liefen sonst erst ab dem
        // 1. Frame und bis 180ms in den Hopfen hinein =
        // zeitgleich, 10s-Countdown zu frueh).
        if (startFn142) { try { startFn142(); } catch (e) {} }
        state.jobAnim = { ms: effMs110, update: wrapped123 };
        state.jobStart = performance.now();
        if (reduced133) { try { wrapped123(1); } catch (e) {}
          state.jobAnim = null; }
        requestFrame();
      }, function () {
        // 111: Endpose IMMER setzen, auch wenn kein Frame
        // mehr vor dem naechsten Job kam (sonst Kick-Pose
        // zeitgleich zum Opfer-Flug).
        // Nur gestartete Jobs: clear/Deckel darf Dice/
        // Scherben/Spruch nicht nachtraeglich abfeuern.
        if (started111 && !reduced133 && !fxLate133 &&
            !(fxOnly123 && !framed123)) {
          try { update(1); } catch (e) {} }
        if (state.jobAnim &&
            state.jobAnim.update === wrapped123)
          state.jobAnim = null;
        if (onDone) onDone();
        if (reduced133) requestFrame(); // 122 Endpose-Frame
      });
  }

  function pawnTargetInto111(out, p, pos, stackIdx, stackN) {
    var xy = null;
    try { xy = state.xyFn(p.pi, pos, p.ti); } // 122 Throw-Guard
    catch (e) { xy = null; }
    // 118: kaputte xyFn-Antwort = NaN-Figur (weg).
    // 121: Symbol/BigInt warf in Number() (Render-Loop tot).
    if (!xy || !isFinite(num120(xy[0])) ||
        !isFinite(num120(xy[1]))) xy = [5, 5];
    var gx = num120(xy[0]), gy = num120(xy[1]);
    if (pos !== -1 && stackN > 1 && state.stackFn) {
      var off = null;
      try { off = state.stackFn(stackN, stackIdx); } // 122
      catch (e) { off = null; }
      if (off && isFinite(num120(off[0])) &&
          isFinite(num120(off[1]))) {
        gx += Math.max(-1, Math.min(1, num120(off[0])));
        gy += Math.max(-1, Math.min(1, num120(off[1]))); }
    }
    gx = Math.max(-2, Math.min(13, gx)); // 119 Figur bleibt am Brett
    gy = Math.max(-2, Math.min(13, gy));
    out.x = (gx - 5) * 1.02; out.z = (gy - 5) * 1.02;
    return out;
  }
  var _tgtA111 = { x: 0, z: 0 }, _tgtB111 = { x: 0, z: 0 };
  function pawnTarget(p, pos, stackIdx, stackN) {
    return pawnTargetInto111({ x: 0, z: 0 }, p, pos,
      stackIdx, stackN);
  }

  function safeXY118(pi, pos, ti) {
    var xy = null;
    try { xy = state.xyFn ? state.xyFn(pi, pos, ti) : null; } // 122
    catch (e) { xy = null; }
    return xy && isFinite(num120(xy[0])) && // 121
      isFinite(num120(xy[1]))
      ? [Math.max(-2, Math.min(13, num120(xy[0]))), // 119
         Math.max(-2, Math.min(13, num120(xy[1])))] : [5, 5];
  }
  function snapAll(input) {
    state.pawns = {}; state.pawnOrder = [];
    // 122: alte Tippziele weg (Geist-Tipp auf entfernten
    // Spieler, wenn Figurenzahl gleich bleibt).
    state.screenPawns = {}; state.screenPawnCount112 = 0;
    state.screenDests = [];
    var occ = {}, occTotal = {};
    input.players.forEach(function (pl) {
      (input.tokens[pl.seat] || []).forEach(function (pos, ti) {
        if (pos === -1) return;
        var xy = safeXY118(pl.pi, pos, ti);
        var k = Math.round(xy[0]*10) + ',' + Math.round(xy[1]*10);
        occTotal[k] = (occTotal[k] || 0) + 1;
      });
    });
    input.players.forEach(function (pl) {
      (input.tokens[pl.seat] || []).forEach(function (pos, ti) {
        var xy = safeXY118(pl.pi, pos, ti);
        var k = Math.round(xy[0]*10) + ',' + Math.round(xy[1]*10);
        var idx = occ[k] || 0; occ[k] = idx + 1;
        var key = pl.seat + ':' + ti;
        var pawn = { key: key, seat: pl.seat, pi: pl.pi, ti: ti,
          pos: pos, x: 0, y: 0.18, z: 0, scale: 1, rotY: 0,
          lean: 0, kick: 0, armRaise: 0, visible: true,
          movable: false, selected: false, inGoal: pos >= 40 };
        var tg = pawnTarget(pawn, pos, idx, pos === -1 ? 1 : occTotal[k]);
        pawn.x = tg.x; pawn.z = tg.z;
        state.pawns[key] = pawn;
        state.pawnOrder.push(key);
      });
    });
  }

  // Haupt-Einstieg von games.js bei jedem Mensch-Render.
  // Gibt {active, ms, steps} zurueck: ms = Queue-Restzeit,
  // games.js sperrt Wuerfeln/Ziehen + Countdown so lange.
  // 118: Eingaben voll sanieren. Vorher: players als
  // String/Objekt, Doppel-Sitze, pi=99/NaN, Farben als
  // String, NaN-Ansicht, Riesen-/kaputte Brett-Geometrie,
  // Ziele ohne xy, Blitz mit Figur 99 - alles crashte im
  // Render (dauerhaft 2D) oder baute Geist-Figuren.
  function pair118(xy) {
    // 121: Symbol/BigInt warf in Number() (sync-Crash).
    return Array.isArray(xy) && isFinite(num120(xy[0])) &&
      isFinite(num120(xy[1]))
      ? [Math.max(-2, Math.min(13, num120(xy[0]))),
         Math.max(-2, Math.min(13, num120(xy[1])))] : null;
  }
  function sanitizeSync118(input) {
    var out = {}, seenSeat = Object.create(null);
    out.box = input.box || null;
    // 121: roomId Symbol/BigInt warf in String() (sync).
    // 124: Raum-ID als Schluessel (Hash bei Lang-ID),
    // sonst galt Raumwechsel mit gleichem 64er-Praefix
    // als derselbe Raum (Geist-Animationen).
    out.roomId = seatKey124(input.roomId) || '';
    out.players = [];
    var rawSeat123 = Object.create(null); // 123 s. Tokens
    var usedPi119 = [false, false, false, false]; // 119
    (Array.isArray(input.players)
      ? input.players.slice(0, 8) : []).forEach(function (pl) {
      if (!pl || (typeof pl.seat !== 'string' &&
          typeof pl.seat !== 'number')) return;
      var seat = seatKey124(pl.seat); // 124 Hash statt Kuerzung
      if (!seat || seenSeat[seat] || out.players.length >= 4)
        return;
      seenSeat[seat] = true;
      // 119: doppelte/ungueltige pi = zwei Spieler teilen
      // Haus+Farbe (Wuerfel uebereinander) - freie pi nehmen.
      var pi119 = Number.isInteger(pl.pi) && pl.pi >= 0 &&
        pl.pi <= 3 && !usedPi119[pl.pi] ? pl.pi
        : usedPi119.indexOf(false);
      if (pi119 < 0) return;
      usedPi119[pi119] = true;
      // 123: Original-Sitz merken - Tokens sind unter der
      // ungekuerzten ID abgelegt, pl.seat ist auf 64 gekuerzt;
      // ohne das verloren Lang-IDs alle Figuren (Haus-Geist).
      rawSeat123[seat] = String(pl.seat);
      out.players.push({ seat: seat, pi: pi119 });
    });
    var rawToks = input.tokens &&
      typeof input.tokens === 'object' &&
      !Array.isArray(input.tokens) ? input.tokens : {};
    out.tokens = Object.create(null);
    out.players.forEach(function (pl) {
      var arr = Array.isArray(rawToks[rawSeat123[pl.seat]])
        ? rawToks[rawSeat123[pl.seat]]
        : Array.isArray(rawToks[pl.seat])
          ? rawToks[pl.seat] : []; // 123
      out.tokens[pl.seat] = arr.slice(0, 4).map(function (pos) {
        return Number.isInteger(pos) && pos >= -1 && pos <= 43
          ? pos : -1; });
    });
    out.canMove = [];
    (Array.isArray(input.canMove) ? input.canMove.slice(0, 16) : []) // 119 Scan-Deckel
      .forEach(function (ti) {
        if (Number.isInteger(ti) && ti >= 0 && ti <= 3 &&
            out.canMove.indexOf(ti) < 0) out.canMove.push(ti);
      });
    out.dests = [];
    (Array.isArray(input.dests) ? input.dests.slice(0, 8) : [])
      .forEach(function (d) {
        var xy = d && pair118(d.xy);
        if (!xy || !Number.isInteger(d.token) || d.token < 0 ||
            d.token > 3 || out.dests.length >= 4 ||
            out.dests.some(function (x119) { // 119 kein Doppel-Ziel
              return x119.token === d.token; })) return;
        out.dests.push({ token: d.token, xy: xy,
          capture: !!d.capture, safe: !!d.safe });
      });
    var v = input.view && typeof input.view === 'object'
      ? input.view : state.view; // 118 Ansicht behalten
    function num118(x, lo, hi, fb) {
      x = num120(x); // 121 Symbol/BigInt
      return isFinite(x) ? Math.max(lo, Math.min(hi, x)) : fb;
    }
    out.view = { mode: v.mode === '2d' ? '2d' : '3d',
      tilt: num118(v.tilt, 16, 46, 30),
      zoom: num118(v.zoom, 0.8, 1.3, 1),
      panX: num118(v.panX, -400, 400, 0),
      panY: num118(v.panY, -400, 400, 0) };
    out.reduced = !!input.reduced;
    var defCols = ['#ff2e55', '#2255ff', '#1fae4e', '#f5b800'];
    out.colors = defCols.map(function (dc, i) {
      var c = Array.isArray(input.colors) ? input.colors[i]
        : state.colors[i]; // 118
      // 122: Muell-Farbe wurde Weiss statt Spielerfarbe.
      return typeof c === 'string' &&
        /^#([0-9a-fA-F]{3}|[0-9a-fA-F]{6})$/.test(c) ? c : dc;
    });
    out.xyFn = typeof input.xyFn === 'function'
      ? input.xyFn : state.xyFn;
    out.stackFn = typeof input.stackFn === 'function'
      ? input.stackFn : state.stackFn;
    var track = Array.isArray(input.trackXY) &&
      input.trackXY.length === 40
      ? input.trackXY.map(pair118) : null;
    out.trackXY = track && track.every(Boolean)
      ? track : state.trackXY;
    var home = Array.isArray(input.homeXY) &&
      input.homeXY.length === 4 ? input.homeXY.map(function (row) {
        return Array.isArray(row) && row.length === 4
          ? row.map(pair118) : null; }) : null;
    out.homeXY = home && home.every(function (row) {
      return row && row.every(Boolean); }) ? home : state.homeXY;
    out.safePoints = Array.isArray(input.safePoints)
      ? input.safePoints.slice(0, 16).filter(function (x) { // 119
          return Number.isInteger(x) && x >= 0 && x < 40;
        }).slice(0, 8) : state.safePoints;
    out.selected = Number.isInteger(input.selected) &&
      input.selected >= 0 && input.selected <= 3
      ? input.selected : null;
    out.mySeat = seatKey124(input.mySeat); // 124
    out.onTokenTap = typeof input.onTokenTap === 'function'
      ? input.onTokenTap : null;
    out.onDestTap = typeof input.onDestTap === 'function'
      ? input.onDestTap : null;
    out.fx = input.fx && typeof input.fx === 'object'
      ? input.fx : state.fx;
    function seatOf118(seat) {
      if (typeof seat !== 'string' && typeof seat !== 'number')
        return null;
      // 123: gleiche Kuerzung wie bei Spielern, sonst fand
      // justRolledSeat/blitz/fun Lang-IDs nie (kein Wuerfel).
      var ss = seatKey124(seat); // 124
      for (var i = 0; i < out.players.length; i++)
        if (out.players[i].seat === ss) return out.players[i];
      return null;
    }
    // 122: Blitz/Spruch/lastMove nur auf echte Figuren
    // (fehlender Token = Geist-Blitz/-Tritt ins Leere).
    function hasTok122(pl, token) {
      return !!pl && Number.isInteger(token) && token >= 0 &&
        token < (out.tokens[pl.seat] || []).length;
    }
    var jr = seatOf118(input.justRolledSeat);
    // 123: roh (gedeckelt) fuer die DOM-Wuerfel-Suche in
    // games.js - gekuerzt fand sie Lang-IDs nie (Sitz 0 als
    // Zahl 0 wird hier ehrlich zu "0", nie falsy-verloren).
    // 124: Schluessel-Form fuer DOM-Wuerfel-Suche
    // (data-dice-seat traegt denselben Schluessel).
    out.justRolledSeat = jr ? jr.seat : null;
    out.justRolledPi133 = jr ? jr.pi : -1;
    var bl = input.blitz && typeof input.blitz === 'object'
      ? input.blitz : null;
    var blPl = bl && seatOf118(bl.seat);
    // 119: from=-1/fehlend = Geister-Blitz aus dem Haus.
    out.blitz = blPl && hasTok122(blPl, bl.token) &&
      Number.isInteger(bl.from) && bl.from >= 0 && bl.from <= 43
      ? { seat: blPl.seat, token: bl.token, pi: blPl.pi,
          from: bl.from } : null;
    // 119: fun/lastMove nur mit echtem Brett-Spieler,
    // sonst Sprechblase/Tritt an fremder Figur.
    var funPl119 = input.fun && typeof input.fun === 'object'
      ? seatOf118(input.fun.seat) : null;
    out.fun = input.fun && typeof input.fun === 'object' &&
      typeof input.fun.event === 'string'
      ? { event: input.fun.event.slice(0, 32),
          seat: funPl119 // 124 Schluessel fuer DOM-Blase
            ? funPl119.seat : null,
          token: hasTok122(funPl119, input.fun.token)
            ? input.fun.token : null, // 122
          pi: funPl119 ? funPl119.pi : -1,
          seed: str120(input.fun.seed).slice(0, 128) }
        : null; // 121 Symbol-Seed warf in String()
    var lm = input.lastMove && typeof input.lastMove === 'object'
      ? input.lastMove : null;
    var lmPl119 = lm ? seatOf118(lm.seat) : null;
    out.lastMove = lmPl119 && hasTok122(lmPl119, lm.token) // 122
      ? { seat: lmPl119.seat, token: lm.token } : null;
    // 133: Sieger/Aktiv nur echte Brett-Spieler, sonst
    // Geist-Jubel/Konfetti oder falsche Wuerfel-Farbe.
    var winPl133 = seatOf118(input.winnerSeat);
    out.winnerSeat = winPl133 ? winPl133.seat : null;
    var actPl133 = seatOf118(input.activeSeat != null
      ? input.activeSeat : input.turnSeat);
    out.activeSeat = actPl133 ? actPl133.seat : null;
    // 142: Aktiv-Index direkt (activePi/turnPi/currentPi),
    // falls der Aufrufer keinen Sitz schickt - Ring/Wuerfel
    // leuchten sonst in der Farbe des letzten Wurfs weiter.
    var actPiIn142 = [input.activePi, input.turnPi,
      input.currentPi].filter(function (x142) {
        return Number.isInteger(x142) && x142 >= 0 &&
          x142 <= 3 && out.players.some(function (pl142) {
            return pl142.pi === x142; }); })[0];
    out.activePi133 = actPl133 ? actPl133.pi
      : (actPiIn142 != null ? actPiIn142 : -1);
    out.moveCount = typeof input.moveCount === 'number' ||
      typeof input.moveCount === 'string'
      ? String(input.moveCount).slice(0, 32) : '';
    return out;
  }
  api.sync = function (input) {
    input = sanitizeSync118(input || {});
    state.view = input.view;
    state.reduced = input.reduced;
    state.colors = input.colors;
    state.xyFn = input.xyFn;
    state.stackFn = input.stackFn;
    state.trackXY = input.trackXY;
    state.homeXY = input.homeXY;
    state.safePoints = input.safePoints;
    state.canMove = input.canMove;
    state.selected = input.selected;
    state.dests = input.dests;
    state.mySeat = input.mySeat;
    state.activeSeat133 = input.activeSeat;
    state.activePi133 = input.activePi133;
    state.box133 = input.box;
    if (input.justRolledPi133 >= 0)
      state.justRolledPi133 = input.justRolledPi133;
    state.onTokenTap = input.onTokenTap;
    state.onDestTap = input.onDestTap;
    state.fx = input.fx;
    state.lastInput = input;
    state.rectDirty109 = true; // Sync = ausserhalb des Loops
    var wantActive = state.view.mode === '3d' &&
      (!state.failed ||
        Date.now() - (state.failedAt122 || 0) >= 15000); // 122
    var wrap = null, sceneEl = null;
    try { // 122 werfende box darf sync nicht crashen
    wrap = input.box && input.box.querySelector
      ? ((input.box.querySelector('[data-mensch3d153]') ||
          input.box.querySelector('[data-mensch3d148]') ||
          input.box.querySelector('[data-mensch3d147]') ||
          input.box.querySelector('[data-mensch3d146]') ||
          input.box.querySelector('[data-mensch3d145]') ||
          input.box.querySelector('[data-mensch3d144]') ||
          input.box.querySelector('[data-mensch3d143]') ||
        input.box.querySelector('[data-mensch3d142]') ||
        input.box.querySelector('[data-mensch3d141]') ||
        input.box.querySelector('[data-mensch3d140]') ||
        input.box.querySelector('[data-mensch3d139]') ||
        input.box.querySelector('[data-mensch3d138]') ||
        input.box.querySelector('[data-mensch3d137]') ||
        input.box.querySelector('[data-mensch3d134]') ||
        input.box.querySelector('[data-mensch3d133]') ||
        input.box.querySelector('[data-mensch3d132]') ||
        input.box.querySelector('[data-mensch3d130]') ||
        input.box.querySelector('[data-mensch3d129]')) ||
        input.box.querySelector('[data-mensch3d128]') ||
        input.box.querySelector('[data-mensch3d125]') ||
        input.box.querySelector('[data-mensch3d124]') ||
        input.box.querySelector('[data-mensch3d123]') ||
        input.box.querySelector('[data-mensch3d122]') ||
        input.box.querySelector('[data-mensch3d121]') ||
        input.box.querySelector('[data-mensch3d120]') ||
        input.box.querySelector('[data-mensch3d119]') ||
        input.box.querySelector('[data-mensch3d118]') ||
        input.box.querySelector('[data-mensch3d117]') ||
        input.box.querySelector('[data-mensch3d116]') ||
        input.box.querySelector('[data-mensch3d115]') ||
        input.box.querySelector('[data-mensch3d114]') ||
        input.box.querySelector('[data-mensch3d113]')) : null;
    sceneEl = input.box && input.box.querySelector
      ? input.box.querySelector('[data-view-kind="ludo"]') : null;
    } catch (e) { wrap = null; sceneEl = null; }
    // 123: Wrap/Szene gewechselt (Re-Render) - alter Wrap
    // behielt webgl-on = leere Geist-Box neben dem Brett.
    if (state.wrap && state.wrap !== wrap) {
      webglOn115(state.wrap, false);
      if (state.wrap.classList)
        state.wrap.classList.remove('webgl113-failed');
    }
    if (state.sceneEl && state.sceneEl !== sceneEl)
      webglOn115(state.sceneEl, false);
    state.wrap = wrap; state.sceneEl = sceneEl;
    if (wantActive && wrap && initGL()) {
      var canvas = ensureCanvas();
      if (canvas.parentNode !== wrap) wrap.appendChild(canvas);
      wrap.classList.remove('webgl113-failed');
      webglOn115(wrap, true);
      webglOn115(sceneEl, true);
      state.active = true;
    } else {
      // 118: Wechsel zu 2D / WebGL weg stoppt die WebGL-
      // Queue, sonst feuern ihre Jobs (Wuerfel/Scherben/
      // Spruch) zeitgleich zur DOM-Queue in games.js.
      if (state.active || state.queue.busy()) {
        state.queue.clear(); state.jobAnim = null;
        state.particles = []; state.lightning = null;
        state.knock129 = {}; // 132
        cancelDieRoll133(); // 133
        state._blitzLocalPending132 = false; // 132
        state._blitzLocal118 = null; // 132
      }
      state.active = false;
      if (wrap) {
        webglOn115(wrap, false);
        if (state.failed && state.view.mode === '3d')
          wrap.classList.add('webgl113-failed');
        else wrap.classList.remove('webgl113-failed'); // 123
      }
      webglOn115(sceneEl, false);
    }
    // Beweglich/Auswahl an Figuren spiegeln (auch im Fallback
    // fuer den Fall, dass WebGL spaeter angeht).
    var roomChanged = state.roomId !== String(input.roomId);
    if (roomChanged) {
      state.queue.clear(); state.jobAnim = null;
      state.particles = []; state.lightning = null;
      state.knock129 = {}; // 132 Alt-Raum-Knock weg
      cancelDieRoll133(); // 133
      state._blitzLocalPending132 = false; // 132
      state._blitzLocal118 = null; // 132
      state.lastTokens = null; state.winnerSeat = null;
      state.animOnce113.reset(); // 113 neuer Raum, neue Signaturen
      state.roomId = String(input.roomId);
    }
    if (!input.players || !input.tokens || !state.xyFn) {
      requestFrame(); // 122 Canvas sonst leer/alt (Reduced)
      return { active: state.active, ms: state.queue.remainingMs(),
        steps: [] };
    }
    // 121: Animations-Signatur wie unten (113). Snap-Pfade
    // (2D/kein WebGL, erster aktiver Sync nach Raum-Eintritt
    // oder 2D->3D) muessen sie MARKIEREN, sonst spielt der
    // naechste identische Poll Wuerfel/Blitz/Spruch als
    // Geist nach, obwohl die Figur schon am Endstand steht
    // (DOM-Queue hatte sie in 2D schon gespielt).
    var sig121 = [input.roomId,
      input.moveCount != null ? input.moveCount : '',
      JSON.stringify(input.tokens || {}),
      input.justRolledSeat != null ? input.justRolledSeat : '', // 126 Sitz 0
      input.blitz ? [input.blitz.seat, input.blitz.token,
        input.blitz.from].join(':') : '',
      input.fun ? input.fun.event + ':' +
        (input.fun.seed || '') + ':' +
        (input.fun.seat || '') + ':' +
        (input.fun.token == null ? '' : input.fun.token) : '',
      input.lastMove ? input.lastMove.seat + ':' +
        input.lastMove.token : '', // 122
      input.winnerSeat != null ? input.winnerSeat : '']
      .join('|');
    var hasAnim121 = !!(input.justRolledSeat != null || input.blitz || // 126
      input.fun || input.winnerSeat != null);
    if (!state.active) {
      // 2D-Ansicht / kein WebGL: Modell nur still mitziehen
      // (keine Jobs - die DOM-Queue in games.js spielt die
      // Animationen ab, nie beide gleichzeitig). Beim
      // Umschalten auf UE5-3D steht alles am richtigen Platz.
      snapAll(input);
      state.lastTokens = JSON.parse(JSON.stringify(input.tokens));
      // 116: Sieger-Reset (Revanche, gleicher Sieger).
      state.winnerSeat = input.winnerSeat != null
        ? input.winnerSeat : null;
      if (hasAnim121) state.animOnce113(sig121); // 121
      markMovable(input);
      return { active: false, ms: 0, steps: [] };
    }
    if (!state.lastTokens) {
      snapAll(input);
      state.lastTokens = JSON.parse(JSON.stringify(input.tokens));
      // 121: Sieger merken + Signatur markieren (s. oben),
      // sonst Jubel/Konfetti/Wuerfel/Blitz/Spruch als Geist
      // beim naechsten identischen Poll.
      state.winnerSeat = input.winnerSeat != null
        ? input.winnerSeat : null;
      if (hasAnim121) state.animOnce113(sig121);
      markMovable(input);
      requestFrame();
      return { active: state.active, ms: 0, steps: [] };
    }
    // 118: Figuren abgleichen - Spieler kam/ging mitten
    // im Raum: neue Figur war unsichtbar (Hop-Job ohne
    // Figur), gegangene blieb als Geist stehen, pi-Wechsel
    // (Farbe/Haus) wurde nie uebernommen.
    (function reconcile118() {
      var want = Object.create(null);
      input.players.forEach(function (pl) {
        (input.tokens[pl.seat] || []).forEach(function (pos, ti) {
          var key = pl.seat + ':' + ti;
          want[key] = true;
          var pawn = state.pawns[key];
          if (!pawn) {
            pawn = { key: key, seat: pl.seat, pi: pl.pi, ti: ti,
              pos: pos, x: 0, y: 0.18, z: 0, scale: 1, rotY: 0,
              lean: 0, kick: 0, armRaise: 0, visible: true,
              movable: false, selected: false,
              inGoal: pos >= 40 };
            var tg = pawnTarget(pawn, pos, 0, 1);
            pawn.x = tg.x; pawn.z = tg.z;
            state.pawns[key] = pawn;
            state.pawnOrder.push(key);
          } else { pawn.pi = pl.pi; pawn.seat = pl.seat; }
        });
      });
      state.pawnOrder = state.pawnOrder.filter(function (key) {
        if (want[key]) return true;
        delete state.pawns[key];
        // 122: Tippziel gleich mit loeschen (Geist-Tipp
        // bei gleicher Figurenzahl, Zaehler sonst falsch).
        if (state.screenPawns[key]) {
          delete state.screenPawns[key];
          state.screenPawnCount112--;
        }
        return false;
      });
    })();
    // Diff zum letzten Stand = Animations-Schritte bauen.
    var changes = [];
    input.players.forEach(function (pl) {
      (input.tokens[pl.seat] || []).forEach(function (pos, ti) {
        var before = (state.lastTokens[pl.seat] || [])[ti];
        if (before == null) before = pos;
        if (before !== pos)
          changes.push({ seat: pl.seat, pi: pl.pi, ti: ti,
            from: before, to: pos });
      });
    });
    var blitz = input.blitz || null;
    // 133: Server meldet denselben Blitz nach lokalem
    // Blitz (Werfen-Pflicht) erneut = Blitz+Flug doppelt,
    // zweiter Flug Haus->Haus als Geist. Gleicher Sitz/
    // Figur/Feld kurz nach lokalem Blitz = schon gespielt.
    var blitzAlready133 = !!(blitz &&
      state._blitzLocalSig133 ===
        blitz.seat + ':' + blitz.token + ':' + blitz.from &&
      (state._blitzLocalPending132 || // 142 noch in Queue
        Date.now() - (state._blitzLocalAt133 || 0) < 4000));
    if (blitzAlready133) blitz = null;
    var blitzRef133 = input.blitz || blitz; // 133 s. oben
    var victims = changes.filter(function (ch) {
      return ch.to === -1 && ch.from >= 0 &&
        !(blitzRef133 &&
          String(blitzRef133.seat) === String(ch.seat) &&
          blitzRef133.token === ch.ti);
    });
    var moves = changes.filter(function (ch) {
      return victims.indexOf(ch) < 0 &&
        !(blitzRef133 &&
          String(blitzRef133.seat) === String(ch.seat) &&
          blitzRef133.token === ch.ti && ch.to === -1);
    });
    // Angreifer (last_move) hoppt zuerst, dann der Rest.
    var lm = input.lastMove;
    moves.sort(function (a, b) {
      var aAtk = lm && String(lm.seat) === String(a.seat) &&
        lm.token === a.ti ? 0 : 1;
      var bAtk = lm && String(lm.seat) === String(b.seat) &&
        lm.token === b.ti ? 0 : 1;
      return aAtk - bAtk;
    });
    var cheer = moves.some(function (m) {
      return m.from < 40 && m.to >= 40; });
    var newWinner = input.winnerSeat != null &&
      String(input.winnerSeat) !== String(state.winnerSeat);
    // 116: Sieger-Reset, sonst kein Jubel bei Revanche
    // mit demselben Sieger im selben Raum.
    state.winnerSeat = input.winnerSeat != null
      ? input.winnerSeat : null;
    var plan = planSteps109({
      dice: input.justRolledSeat != null, // 126 Sitz 0
      blitz: !!blitz,
      moves: moves.map(function (m) {
        return { enter: m.from === -1,
          steps: Math.max(1, m.to - m.from) }; }),
      captures: victims.length,
      cheer: cheer || newWinner,
      fun: !!input.fun,
      confetti: newWinner,
      reduced: state.reduced
    });
    // 113 Kein Doppel-Animation: identischer Stand (Auto-
    // Poll + Aktions-Antwort + Re-Render) reiht nichts ein
    // zweites Mal ein - auch Wuerfel/Spruch/Blitz nicht,
    // deren Token-Diff schon leer waere. Signatur ohne
    // volatile Felder (Deadline/Zeit), mit Zug-Identitaet.
    var animSig113 = sig121; // 121 gleiche Signatur
    var hasAnim113 = !!(input.justRolledSeat != null || blitz || // 126
      moves.length || victims.length || cheer || newWinner ||
      input.fun);
    if (hasAnim113 && !state.animOnce113(animSig113)) {
      markMovable(input);
      requestFrame();
      return { active: state.active,
        ms: state.queue.remainingMs(), steps: [],
        duplicate113: true };
    }
    // Endstand merken, Jobs spielen die Wege dorthin ab.
    state.lastTokens = JSON.parse(JSON.stringify(input.tokens));
    var self = this;
    void self;
    if (input.justRolledSeat != null) // 126 Sitz 0
      enqueueOwnDice109(input);
    if (blitz) enqueueBlitz(input, blitz);
    moves.forEach(function (m) { enqueueHop(input, m); });
    if (victims.length) {
      // 132: Treter ist lastMove, nicht blind moves[0]
      // (Poll-Diff ohne Angreifer-Hopfen trat sonst eine
      // fremde Figur / gar keine, wenn moves leer war).
      var atk132 = lm ? (moves.filter(function (m132) {
        return String(m132.seat) === String(lm.seat) &&
          m132.ti === lm.token; })[0] ||
        { seat: lm.seat, ti: lm.token }) : moves[0];
      enqueueKick(input, atk132, victims[0], victims); // 142
      victims.forEach(function (v) { enqueueVictimFly(input, v); });
      enqueueShatter(input, victims[0]);
    }
    if (cheer || newWinner) enqueueCheer(input, moves, newWinner);
    if (newWinner) enqueueConfetti(input); // 110 vor Spruch
    if (input.fun) enqueueSpruch109(input, input.fun);
    // Figuren ohne Aenderung an Zielplaetze (Stapel) ziehen,
    // aber erst wenn Queue leer ist (kein gleichzeitiges Gleiten):
    if (!state.queue.busy()) snapPositions(input);
    markMovable(input);
    requestFrame();
    return { active: state.active,
      ms: state.queue.remainingMs(), steps: plan.steps };
  };

  function markMovable(input) {
    Object.keys(state.pawns).forEach(function (key) {
      var p = state.pawns[key];
      p.movable = String(p.seat) === String(input.mySeat) &&
        (input.canMove || []).indexOf(p.ti) >= 0;
      p.selected = p.movable && input.selected === p.ti;
      // 118: inGoal NICHT aus altem p.pos - Figur tanzte
      // sonst schon waehrend Blitz-/Opfer-Flug aus dem
      // Ziel; Hop/Snap setzen inGoal am echten Ende.
    });
  }
  function snapPositions(input, onlyKey110) {
    // Nur Positionen angleichen (Stapel-Offsets), keine Animation.
    // 110: onlyKey = nur diese Figur. Vorher snappten ALLE auf
    // den Endstand: das Opfer stand nach dem Hopfen schon im
    // Haus, BEVOR Arschtritt/Flug liefen (Teleport statt Flug).
    var occ = {}, occTotal = {};
    input.players.forEach(function (pl) {
      (input.tokens[pl.seat] || []).forEach(function (pos, ti) {
        if (pos === -1) return;
        var xy = safeXY118(pl.pi, pos, ti);
        var k = Math.round(xy[0]*10) + ',' + Math.round(xy[1]*10);
        occTotal[k] = (occTotal[k] || 0) + 1;
      });
    });
    input.players.forEach(function (pl) {
      (input.tokens[pl.seat] || []).forEach(function (pos, ti) {
        var xy = safeXY118(pl.pi, pos, ti);
        var k = Math.round(xy[0]*10) + ',' + Math.round(xy[1]*10);
        // 118: Stapel-Index fuer ALLE zaehlen, auch wenn nur
        // eine Figur gesnappt wird - vorher bekam sie immer
        // Offset 0 und lag exakt auf der ersten Figur.
        var idx = occ[k] || 0; occ[k] = idx + 1;
        if (onlyKey110 && pl.seat + ':' + ti !== onlyKey110)
          return;
        var pawn = state.pawns[pl.seat + ':' + ti];
        if (!pawn) { if (!onlyKey110) snapAll(input); return; }
        var tg = pawnTarget(pawn, pos, idx,
          pos === -1 ? 1 : occTotal[k]);
        pawn.x = tg.x; pawn.z = tg.z; pawn.y = 0.18;
        pawn.pos = pos; pawn.inGoal = pos >= 40; pawn.lean = 0; pawn.kick = 0;
        pawn.armRaise = 0; pawn.scale = 1;
      });
    });
  }

  // 133: End-Snap nur, wenn der Stand noch zu dieser Figur
  // passt. Overflow/neuerer Sync: alter Snap teleportierte
  // die Figur auf den alten Stand zurueck.
  function snapJob133(input, key) {
    var cur = state.lastInput;
    if (!cur || cur === input) {
      snapPositions(input, key); return;
    }
    var parts = String(key).split(':');
    var ti = Number(parts[parts.length - 1]);
    var seat = parts.slice(0, -1).join(':');
    var oldPos = input && input.tokens &&
      input.tokens[seat] ? input.tokens[seat][ti] : null;
    var curPos = cur.tokens && cur.tokens[seat]
      ? cur.tokens[seat][ti] : null;
    if (oldPos != null && oldPos === curPos)
      snapPositions(cur, key);
  }
  // 134: EIN Zauber-Wuerfel Mitte rollt RICHTIG gerade
  // ueber das Brett (s. diceRollPlan134: eine Linie hin
  // und auf derselben Linie zurueck, kein Kreisen/Orbit/
  // Zigzag/Huepfen). Fuer 3D hier, fuer 2D/Live als
  // api.rollCenterDie134 fuer deren Queue (games.js
  // delegiert hierher, Live-Integrator ebenso).
  // Ergebnis aus opts.value oder data-end-x/y106 des
  // DOM-Wuerfels (Server-Wurf), Landung Mitte, Settle-
  // Puls macht die Augen kurz gross/klar, Ende exakt
  // mit dem 980ms-Wuerfel-Queue-Schritt (720+260).
  // Figuren im Weg: Treffer Hin- UND Rueckweg, fallen
  // je 240ms um + stehen exakt gleiches Feld auf
  // (left/top/Spielstand unveraendert), Ende <=960ms,
  // strikt vor Hopfen/Arschtritt/Scherben/Blitz.
  var dieRollGen133 = 0;
  // 142: gueltige Farbe? Hex nur 3/4/6/8 (5/7 Stellen
  // sind kaputt und loeschten den Glow), rgb/hsl auch
  // moderne Leerzeichen-Schreibweise + negativer Hue.
  function validColor142(c) {
    if (typeof c !== 'string') return '';
    var v = c.trim();
    if (/^#([0-9a-fA-F]{3}|[0-9a-fA-F]{4}|[0-9a-fA-F]{6}|[0-9a-fA-F]{8})$/.test(v) ||
        /^rgba?\(\s*[\d.]+%?\s*[, ]\s*[\d.]+%?\s*[, ]\s*[\d.]+%?(\s*[,/]\s*[\d.]+%?)?\s*\)$/.test(v) ||
        /^hsla?\(\s*-?[\d.]+(deg|turn|rad)?\s*[, ]\s*[\d.]+%\s*[, ]\s*[\d.]+%(\s*[,/]\s*[\d.]+%?)?\s*\)$/.test(v))
      return v;
    return '';
  }
  // 142: --pc, das der Roll selbst gesetzt hat, zurueck
  // auf den Vorher-Wert (sonst leuchtet der naechste
  // Spieler/Raum in der alten Farbe, Inline schlaegt CSS).
  function restorePc142(r, finishOnly) {
    var reg = r && r.prevPc142 ? r : state._diePc142;
    if (!reg || !reg.prevPc142) return;
    reg.prevPc142.forEach(function (pair142, i142) {
      var el142 = pair142[0];
      if (!el142 || !el142.style) return;
      // Am natuerlichen Ende darf die Opts-Farbe auf dem
      // Center stehen bleiben, wenn es vorher gar keine
      // gab (Glow bleibt); naechster Roll/Cancel raeumt.
      if (finishOnly && i142 === 0 && reg.keepCenter142)
        return;
      if (pair142[1]) el142.style.setProperty('--pc',
        pair142[1]);
      else if (el142.style.removeProperty)
        el142.style.removeProperty('--pc');
    });
    if (!finishOnly || !reg.keepCenter142)
      state._diePc142 = null;
  }
  function cancelDieRoll134() {
    dieRollGen133++;
    var r = state._dieRoll133;
    if (r) {
      (r.anims || []).forEach(function (a) {
        try { a.cancel(); } catch (e) {} });
      (r.timers || []).forEach(function (tm) {
        try { clearTimeout(tm); } catch (e) {} });
      restorePc142(r, false); // 142
      if (r.center && r.center.classList) {
        r.center.classList.remove('dice-rolling149');
        r.center.classList.remove('dice-rolling152');r.center.classList.remove('dice-rolling151');r.center.classList.remove('dice-rolling150');r.center.classList.remove('dice-rolling148'); // 153/KI20: nacktes center warf ReferenceError, Cancel brach vor Spark/Knock/State-Cleanup ab
        r.center.classList.remove('dice-rolling147');
        r.center.classList.remove('dice-rolling146');
        r.center.classList.remove('dice-rolling145');
        r.center.classList.remove('dice-rolling144');
        r.center.classList.remove('dice-rolling143');
        r.center.classList.remove('dice-rolling142');
        r.center.classList.remove('dice-rolling141');
        r.center.classList.remove('dice-rolling140');
        r.center.classList.remove('dice-rolling139');
        r.center.classList.remove('dice-rolling138');
        r.center.classList.remove('dice-rolling137');
        r.center.classList.remove('dice-rolling134');
        r.center.classList.remove('dice-rolling133');
      }
      if (r.die && r.die.classList)
        r.die.classList.remove('rolling');
      // 138: Scene-Schatten + rollingUntil mit weg, sonst
      // Sperre/Geist-Schatten im neuen Raum (wie games.js).
      if (r.scene134 && r.scene134.classList) {
        r.scene134.classList.remove('dice-rolling106');
        r.scene134.classList.remove('magic-die-bounce');
      }
      if (r.shadow153 && r.shadow153.parentNode)
        r.shadow153.parentNode.removeChild(r.shadow153);
      if (r.die && r.die.dataset)
        delete r.die.dataset.rollingUntil106;
      // 135: Funken + Knock-Klassen mit weg (sonst blieben
      // sie nach Abbruch/Raumwechsel im DOM stehen, weil
      // ihre Entfern-Timer oben gecancelt wurden).
      (r.sparks135 || []).forEach(function (sp) {
        if (sp.parentNode) sp.parentNode.removeChild(sp); });
      (r.knockToks135 || []).forEach(function (tok) {
        tok._knock133Gen = (tok._knock133Gen || 0) + 1;
        tok._knock130Gen = (tok._knock130Gen || 0) + 1; // 138
        if (tok.classList) {
          tok.classList.remove('dice-knocked149');
          tok.classList.remove('dice-knocked148');
          tok.classList.remove('dice-knocked147');
          tok.classList.remove('dice-knocked146');
          tok.classList.remove('dice-knocked145');
          tok.classList.remove('dice-knocked144');
          tok.classList.remove('dice-knocked143');
          tok.classList.remove('dice-knocked142');
          tok.classList.remove('dice-knocked141'); tok.classList.remove('dice-knocked140');
          tok.classList.remove('dice-knocked139');
          tok.classList.remove('dice-knocked134');
          tok.classList.remove('dice-knocked130');
          tok.classList.remove('dice-knocked129');
        }
        if (tok.style && tok.style.removeProperty) {
          tok.style.removeProperty('--knock130-delay');
          tok.style.removeProperty('--knock134-delay'); // 142
          tok.style.removeProperty('--knock139-delay');
          tok.style.removeProperty('--knock149-delay');
          tok.style.removeProperty('--knock148-delay');
          tok.style.removeProperty('--knock147-delay');
          tok.style.removeProperty('--knock146-delay');
          tok.style.removeProperty('--knock145-delay');
          tok.style.removeProperty('--knock144-delay');
          tok.style.removeProperty('--knock143-delay');
          tok.style.removeProperty('--knock142-delay'); // 142
          tok.style.removeProperty('--knock141-delay'); tok.style.removeProperty('--knock140-delay');
        }
      });
      if (r.prevTrans133) {
        if (r.center && r.center.style)
          r.center.style.transition = r.prevTrans133[0] || '';
        if (r.die && r.die.style)
          r.die.style.transition = r.prevTrans133[1] || '';
        if (r.scene134 && r.scene134.style)
          r.scene134.style.transition = r.prevTrans133[2] || '';
      }
      state._dieRoll133 = null;
    } else restorePc142(null, false); // 142 s. oben
    // 139: WebGL-Knock mit weg, sonst Geist-Umfallen
    // nach Abbruch/Raumwechsel zeitgleich zum naechsten
    // Queue-Schritt.
    state.knock129 = {};
  }
  var cancelDieRoll133 = cancelDieRoll134; // 134 Alias
  var cancelDieRoll135 = cancelDieRoll134; // 135 Alias
  var cancelDieRoll137 = cancelDieRoll134; // 137
  var cancelDieRoll138 = cancelDieRoll134; // 138
  var cancelDieRoll139 = cancelDieRoll134; // 139
  var cancelDieRoll140 = cancelDieRoll134; // 140
  var cancelDieRoll141 = cancelDieRoll134; // 141
  var cancelDieRoll142 = cancelDieRoll134; // 142
  function rollCenterDie134(box, opts) {
    opts = opts || {};
    if (!box || !box.querySelector) return false;
    var center = null, die = null;
    // 142: querySelector liefert Dokument-Reihenfolge,
    // nicht Selektor-Prioritaet - ein alter Dupe vor dem
    // echten Mitte-Wuerfel gewann (falsche Farbe/Tap,
    // aktiver wurde versteckt). Kandidaten bewerten:
    // aktiv > antippbar > sichtbar, nur mit .dice3d.
    var centerSel142 = '.ludo-center-die149,' + // 149 zuerst
      '.ludo-center-die148,' +
      '.ludo-center-die147,.ludo-center-die146,' +
      '.ludo-center-die145,.ludo-center-die144,' +
      '.ludo-center-die143,.ludo-center-die142,' +
      '.ludo-center-die141,.ludo-center-die140,' +
      '.ludo-center-die139,.ludo-center-die138,' +
      '.ludo-center-die137,.ludo-center-die135,' +
      '.ludo-center-die134,.ludo-center-die133,' +
      '.ludo-center-die130,.ludo-center-die129';
    try {
      var bestScore142 = -1;
      box.querySelectorAll(centerSel142).forEach(
        function (cand142) {
          var d142 = cand142.querySelector &&
            cand142.querySelector('.dice3d');
          if (!d142) return;
          var score142 = 0;
          if (cand142.classList &&
              cand142.classList.contains('active'))
            score142 += 4;
          var scene142 = d142.parentElement;
          if (scene142 && scene142.classList &&
              scene142.classList.contains('can-roll'))
            score142 += 2;
          if (!cand142.style ||
              cand142.style.display !== 'none')
            score142 += 1;
          if (score142 > bestScore142) {
            bestScore142 = score142;
            center = cand142; die = d142;
          }
        });
    } catch (e) { center = null; die = null; }
    if (!center || !die) return false;
    // 140: genau EIN sichtbarer Mitte-Wuerfel je Brett -
    // doppelte Mitte-Wuerfel im selben Box (Doppel-Raum/
    // Re-Render) verstecken, der erste (aktive) bleibt.
    try {
      box.querySelectorAll(centerSel142)
        .forEach(function (extra140) {
          if (extra140 === center) {
            // 141: Morph-Knoten war als Dupe versteckt
            // (140) und ist jetzt der EINZIGE Mitte-
            // Wuerfel - wieder sichtbar, sonst NULL
            // statt genau EIN Wuerfel in der Mitte.
            if (extra140.style &&
                extra140.style.display === 'none')
              extra140.style.display = '';
            if (extra140.dataset) {
              delete extra140.dataset.dieDupe149;
              delete extra140.dataset.dieDupe148;
              delete extra140.dataset.dieDupe147;
              delete extra140.dataset.dieDupe146;
              delete extra140.dataset.dieDupe145;
              delete extra140.dataset.dieDupe144;
              delete extra140.dataset.dieDupe143;
              delete extra140.dataset.dieDupe140;
              delete extra140.dataset.dieDupe141;
              delete extra140.dataset.dieDupe142; // 142
              delete extra140.dataset.houseDie149;
              delete extra140.dataset.houseDie148;
              delete extra140.dataset.houseDie142; // 142
            }
          } else if (extra140.style) {
            extra140.style.display = 'none';
            if (extra140.dataset) {
              extra140.dataset.dieDupe149 = '1';
              extra140.dataset.dieDupe148 = '1';
              extra140.dataset.dieDupe147 = '1';
              extra140.dataset.dieDupe146 = '1';
              extra140.dataset.dieDupe145 = '1';
              extra140.dataset.dieDupe144 = '1';
              extra140.dataset.dieDupe143 = '1';
              extra140.dataset.dieDupe140 = '1';
              extra140.dataset.dieDupe141 = '1';
              extra140.dataset.dieDupe142 = '1'; // 142
            }
          }
        });
    } catch (e) {}
    // 142: Haus-Wuerfel im selben Brett hart verstecken
    // (nicht nur per CSS) - genau EIN Wuerfel sichtbar,
    // auch wenn eine CSS-Schicht fehlt/veraltet ist.
    try {
      box.querySelectorAll('.ludo-house-die109').forEach(
        function (house142) {
          if (house142 === center || !house142.style)
            return;
          if (house142.classList &&
              (house142.classList.contains(
                'ludo-center-die149') ||
               house142.classList.contains(
                'ludo-center-die148') ||
               house142.classList.contains(
                'ludo-center-die147') ||
               house142.classList.contains(
                'ludo-center-die146') ||
               house142.classList.contains(
                'ludo-center-die145') ||
               house142.classList.contains(
                'ludo-center-die144') ||
               house142.classList.contains(
                'ludo-center-die143') ||
               house142.classList.contains(
                'ludo-center-die142') ||
               house142.classList.contains(
                'ludo-center-die141')))
            return; // Dupe oben schon behandelt
          house142.style.display = 'none';
          if (house142.dataset) {
            house142.dataset.houseDie149 = '1';
            house142.dataset.houseDie148 = '1';
            house142.dataset.houseDie142 = '1';
          }
        });
    } catch (e) {}
    cancelDieRoll134();
    var gen = dieRollGen133;
    // Ergebnis: opts.value oder data-end (rot+720) des DOM.
    var optVal140 = num120(opts.value); // 140 String ok
    var value = Number.isInteger(optVal140) &&
      optVal140 >= 1 && optVal140 <= 6 ? optVal140 : null;
    if (value == null && die.dataset) {
      // 142: Endpose modulo 360 lesen - Aufrufer mit
      // rot statt rot+720 (0/-90/180) zeigten sonst 1.
      function norm142(a142) {
        var n142 = ((Number(a142) % 360) + 360) % 360;
        return n142 > 180 ? n142 - 360 : n142;
      }
      var ex = norm142(die.dataset.endX106);
      var ey = norm142(die.dataset.endY106);
      for (var vv = 1; vv <= 6; vv++)
        if (DICE_ROT133[vv][0] === ex &&
            DICE_ROT133[vv][1] === ey) value = vv;
    }
    if (value == null) value = 1;
    if (die.classList) die.classList.remove('rolling');
    var layer = null, boardPx = 360;
    var boardW142 = 360, boardH142 = 360; // 142 je Achse
    try {
      layer = box.querySelector('.ludo-dice-layer109');
      var rectEl = layer || box;
      var rr = rectEl.getBoundingClientRect &&
        rectEl.getBoundingClientRect();
      // 142: echte Maße je Achse (auch <40px), kein
      // min()-Raten: Fahrt/Treffer sonst verzerrt.
      if (rr && isFinite(rr.width) && rr.width > 0)
        boardW142 = rr.width;
      if (rr && isFinite(rr.height) && rr.height > 0)
        boardH142 = rr.height;
      else boardH142 = boardW142;
      boardPx = Math.min(boardW142, boardH142);
    } catch (e) {}
    var plan = diceRollPlan134(value,
      { w: boardW142, h: boardH142 }); // 142
    var timers = [], anims = [];
    var scene134 = die.parentElement || null;
    state._dieRoll133 = { center: center, die: die,
      scene134: scene134, anims: anims, timers: timers,
      gen: gen, sparks135: [], knockToks135: [] };
    // 142: Endpose/Augen + aktive Farbe VOR Reduced/
    // Kein-WAAPI setzen. Vorher: Reduced ignorierte
    // opts.value/color, und nach dem Roll sprang der
    // Wuerfel auf die alte Inline-Pose zurueck, wenn
    // opts.value vom Dataset abwich.
    var rot142 = DICE_ROT133[value];
    if (die.style) {
      die.style.transform = 'rotateX(' + rot142[0] +
        'deg) rotateY(' + rot142[1] + 'deg)';
      if (die.style.setProperty)
        die.style.setProperty('--dice-end',
          'rotateX(' + (rot142[0] + 720) + 'deg) rotateY(' +
          (rot142[1] + 720) + 'deg)');
    }
    if (die.dataset) {
      die.dataset.endX106 = String(rot142[0] + 720);
      die.dataset.endY106 = String(rot142[1] + 720);
    }
    // 139/142 aktive Farbe: opts > --pc inline > computed,
    // jede Quelle validiert - kaputtes --pc (var()/Muell)
    // blockiert die Kette nicht mehr und wird nie gesetzt.
    var pc139 = validColor142(opts.color) ||
      validColor142(opts.pc);
    var pcFromOpts142 = !!pc139;
    if (!pc139) [center, die, box].forEach(
      function (el139) {
        if (!pc139 && el139 && el139.style &&
            el139.style.getPropertyValue)
          pc139 = validColor142(
            el139.style.getPropertyValue('--pc'));
      });
    if (!pc139 && typeof getComputedStyle === 'function')
      [center, die, box].forEach(function (el140) {
        if (pc139 || !el140) return;
        try {
          pc139 = validColor142(getComputedStyle(el140)
            .getPropertyValue('--pc'));
        } catch (e) {}
      });
    if (pc139) {
      var pcEls142 = [center, die, scene134];
      var prevPc142 = pcEls142.map(function (el142) {
        return [el142, el142 && el142.style &&
          el142.style.getPropertyValue
          ? (el142.style.getPropertyValue('--pc') || '')
          : '']; });
      pcEls142.forEach(function (el142, i142) {
        // Center nur bei Opts-Farbe anfassen (DOM-Farbe
        // erbt schon richtig, Inline wuerde stale).
        if (i142 === 0 && !pcFromOpts142) return;
        if (el142 && el142.style &&
            el142.style.setProperty)
          el142.style.setProperty('--pc', pc139);
      });
      state._dieRoll133.prevPc142 = prevPc142;
      state._dieRoll133.keepCenter142 =
        pcFromOpts142 && !prevPc142[0][1];
      state._diePc142 = state._dieRoll133;
    }
    if (opts.reduced || state.reduced ||
        !center.animate || !die.animate) {
      // Reduced: kein Rollen/Umwerfen, Ergebnis + Farbe
      // stehen klar (oben gesetzt). _diePc142 bleibt fuer
      // Cancel/naechsten Roll registriert (kein Stale).
      state._dieRoll133 = null; // 139 kein stale State
      return true;
    }
    if (center.classList) {
      center.classList.add('dice-rolling149');
      center.classList.add('dice-rolling148');
      center.classList.add('dice-rolling147');
      center.classList.add('dice-rolling146');
      center.classList.add('dice-rolling145');
      center.classList.add('dice-rolling144');
      center.classList.add('dice-rolling143');
      center.classList.add('dice-rolling142'); // 142
      center.classList.add('dice-rolling141');
      center.classList.add('dice-rolling140');
      center.classList.add('dice-rolling139');
      center.classList.add('dice-rolling138');
      center.classList.add('dice-rolling137');
      center.classList.add('dice-rolling134');
      center.classList.add('dice-rolling133');
    }
    if (die.classList) die.classList.add('rolling');
    if (scene134 && scene134.classList)
      scene134.classList.add('dice-rolling106');
    if (die.dataset)
      die.dataset.rollingUntil106 =
        String(Date.now() + plan.totalMs);
    // CSS-Transition auf transform wuerde die WAAPI-
    // Roll-Frames glaetten/verzoegern (Wuerfel schwimmt
    // statt zu rollen). Waehrend Fahrt aus, danach zurueck.
    var prevTrans133 = [center.style && center.style.transition,
      die.style && die.style.transition,
      scene134 && scene134.style && scene134.style.transition];
    if (center.style) center.style.transition = 'none';
    if (die.style) die.style.transition = 'none';
    if (scene134 && scene134.style)
      scene134.style.transition = 'none';
    state._dieRoll133.prevTrans133 = prevTrans133;
    // 153/KI20 Fahrt: gerade Bodenlinie + Parabel-Hoehe
    // (translateY -z, leicht groesser oben), Drehung als
    // Quaternion-Matrix, gleiche Offsets = synchron.
    var centerFrames = plan.samples.map(function (sm) {
      return { offset: sm.t,
        transform: 'translate(-50%,-50%) translate(' +
          ((sm.x - 50) / 100 * boardW142).toFixed(1) +
          'px,' + ((sm.y - 50) / 100 * boardH142)
            .toFixed(1) + 'px) translateY(' +
          (-sm.zPx).toFixed(1) + 'px) scale(' +
          sm.scale.toFixed(3) + ')' };
    });
    // Dynamischer Schatten am Bodenpunkt: oben kleiner/
    // blasser, Landung gross/dunkel, aktive Farbe als Tint.
    var shadow153 = null;
    try {
      var shadowHost153 = layer || box;
      if (shadowHost153 && shadowHost153.appendChild &&
          typeof document !== 'undefined') {
        shadow153 = document.createElement('span');
        shadow153.className = 'magic-die-shadow';
        shadow153.setAttribute('aria-hidden', 'true');
        if (pc139 && shadow153.style.setProperty)
          shadow153.style.setProperty('--pc', pc139);
        shadowHost153.appendChild(shadow153);
        state._dieRoll133.shadow153 = shadow153;
      }
    } catch (e) { shadow153 = null; }
    var dieFrames = plan.samples.map(function (sm) {
      return { offset: sm.t, transform: sm.matrix };
    });
    try {
      anims.push(center.animate(centerFrames,
        { duration: plan.travelMs, easing: 'linear',
          fill: 'forwards' }));
      anims.push(die.animate(dieFrames,
        { duration: plan.travelMs, easing: 'linear',
          fill: 'forwards' }));
      if (shadow153 && shadow153.animate)
        anims.push(shadow153.animate(plan.samples.map(
          function (sm) { return { offset: sm.t,
            opacity: sm.shadowOpacity,
            transform: 'translate(-50%,-50%) translate(' +
              ((sm.x - 50) / 100 * boardW142).toFixed(1) +
              'px,' + ((sm.y - 50) / 100 * boardH142)
                .toFixed(1) + 'px) scale(' +
              sm.shadowScale.toFixed(3) + ')' }; }),
          { duration: plan.travelMs, easing: 'linear',
            fill: 'forwards' }));
      // Landung/Bounce im Settle 720..980: squash, kleiner
      // Rueckprall, zweiter Mini-Bounce, exakt Endpose.
      if (scene134 && scene134.classList)
        scene134.classList.add('magic-die-bounce');
      if (scene134 && scene134.animate)
        anims.push(scene134.animate([
          { transform: 'translateY(0) scale(1.14,.8)',
            offset: 0 },
          { transform: 'translateY(-14px) scale(1.04,1.08)',
            offset: 0.32 },
          { transform: 'translateY(0) scale(1.07,.9)',
            offset: 0.58 },
          { transform: 'translateY(-6px) scale(1,1.03)',
            offset: 0.8 },
          { transform: 'translateY(0) scale(1)', offset: 1 }
        ], { duration: plan.settleMs, delay: plan.travelMs,
          easing: 'ease-out', fill: 'forwards' }));
    } catch (e) { cancelDieRoll134(); return false; }
    // Vibration nur Opt-in+Geraet (s. Helper), kurze
    // Pulse an Umkehr-/Endlandung, Cancel loescht Timer.
    if (magicDieVibrationAllowed(opts)) {
      timers.push(setTimeout(function () {
        if (gen === dieRollGen133)
          magicDieVibrate(opts, 12);
      }, plan.legMs));
      timers.push(setTimeout(function () {
        if (gen === dieRollGen133)
          magicDieVibrate(opts, [18, 40, 28]);
      }, plan.travelMs));
    }
    // Nach dem Queue-Schritt: Animationen weg, Inline-
    // Endpose des DOM (Ergebnis) steht klar in der Mitte.
    timers.push(setTimeout(function () {
      if (gen !== dieRollGen133) return;
      anims.forEach(function (a) {
        try { a.cancel(); } catch (e) {} });
      restorePc142(state._dieRoll133, true); // 142
      if (center.classList) {
        center.classList.remove('dice-rolling152');center.classList.remove('dice-rolling151');center.classList.remove('dice-rolling150');center.classList.remove('dice-rolling149');center.classList.remove('dice-rolling148'); // 153/KI20: 149 fehlte, pointer-events:none blieb nach Finish
        center.classList.remove('dice-rolling147');
        center.classList.remove('dice-rolling146');
        center.classList.remove('dice-rolling145');
        center.classList.remove('dice-rolling144');
        center.classList.remove('dice-rolling143');
        center.classList.remove('dice-rolling142'); // 142
        center.classList.remove('dice-rolling141');
        center.classList.remove('dice-rolling140');
        center.classList.remove('dice-rolling139');
        center.classList.remove('dice-rolling138');
        center.classList.remove('dice-rolling137');
        center.classList.remove('dice-rolling134');
        center.classList.remove('dice-rolling133');
      }
      if (die.classList) die.classList.remove('rolling');
      if (scene134 && scene134.classList) {
        scene134.classList.remove('dice-rolling106');
        scene134.classList.remove('magic-die-bounce');
      }
      if (shadow153 && shadow153.parentNode)
        shadow153.parentNode.removeChild(shadow153);
      if (die.dataset) delete die.dataset.rollingUntil106;
      if (center.style)
        center.style.transition = prevTrans133[0] || '';
      if (die.style)
        die.style.transition = prevTrans133[1] || '';
      if (scene134 && scene134.style)
        scene134.style.transition = prevTrans133[2] || '';
      if (state._dieRoll133 &&
          state._dieRoll133.gen === gen)
        state._dieRoll133 = null;
    }, plan.totalMs));
    // Funken exakt auf der geraden Roll-Linie, aktive
    // Farbe (--pc), Ende <=940ms < 980ms Queue-Schritt.
    if (layer && layer.appendChild &&
        typeof document !== 'undefined') {
      var pc = pc139; // 139 Fallback-Kette oben
      for (var spi = 4; spi < plan.samples.length - 4;
          spi += 4) { // 139 72 Samples, gleiche Funkenzahl
        var smp = plan.samples[spi];
        var spark = document.createElement('span');
        spark.className = 'magic-spark149 magic-spark148 magic-spark147 magic-spark146 magic-spark145 magic-spark144 magic-spark143 magic-spark142 magic-spark141 magic-spark140 magic-spark139 ' + // 142
          'magic-spark138 ' +
          'magic-spark137 ' +
          'magic-spark135 magic-spark134 ' +
          'magic-spark130 ' +
          'magic-spark129';
        spark.setAttribute('aria-hidden', 'true');
        spark.style.left = smp.x + '%';
        spark.style.top = smp.y + '%';
        spark.style.animationDelay = smp.ms + 'ms';
        if (pc && spark.style.setProperty)
          spark.style.setProperty('--pc', pc);
        layer.appendChild(spark);
        state._dieRoll133.sparks135.push(spark); // 135
        (function (el, ms) {
          timers.push(setTimeout(function () {
            if (el.parentNode) el.parentNode.removeChild(el);
          }, Math.min(940, ms + 300)));
        })(spark, smp.ms);
      }
    }
    // Figuren im Weg: Trefferzeiten Hin+Rueck aus der
    // Linie (diceHitTimes134). DOM: Klasse je Treffer
    // neu starten (240ms), WebGL: knock134-Liste mit
    // beiden Zeiten. Gleiches Feld: nichts bewegt sich
    // ausser der Kipp-Animation.
    var knockList = [];
    try {
      box.querySelectorAll('.ludo-token').forEach(
        function (tok) {
        var tx = parseFloat(tok.style && tok.style.left);
        var ty = parseFloat(tok.style && tok.style.top);
        if (!isFinite(tx) || !isFinite(ty)) return;
        // 140: Einheit entscheidet, nicht der Wert - px
        // <=100 (linke/obere Brettseite) wurde als % ge-
        // lesen, Figur verfehlt/falsch getroffen.
        var left140 = String(tok.style.left || '');
        var top140 = String(tok.style.top || '');
        if (/px\s*$/.test(left140) ||
            (!/%\s*$/.test(left140) && Math.abs(tx) > 100))
          tx = tx / boardW142 * 100; // 142
        if (/px\s*$/.test(top140) ||
            (!/%\s*$/.test(top140) && Math.abs(ty) > 100))
          ty = ty / boardH142 * 100; // 142
        if (tok.dataset && tok.dataset.preplaced110) {
          // 142: Browser serialisiert Transform mit
          // Leerzeichen ("translate(12px, 8px)") und ggf.
          // translate3d - Regex ohne \s* verfehlte den
          // Vorhalte-Versatz komplett (falsche Figur).
          var m = /translate(?:3d)?\(\s*(-?[\d.]+)px\s*,\s*(-?[\d.]+)px/
            .exec(tok.style.transform || '');
          if (m) {
            tx += Number(m[1]) / boardW142 * 100;
            ty += Number(m[2]) / boardH142 * 100;
          }
        }
        var hits134 = diceHitTimes134(plan, tx, ty);
        if (!hits134.length) return;
        var g2 = (tok._knock133Gen || 0) + 1;
        tok._knock133Gen = g2;
        state._dieRoll133.knockToks135.push(tok); // 135
        hits134.forEach(function (delay) {
          // Klasse erst zum Treffer setzen (Delay 0 in
          // CSS-Var), sonst laeuft die Animation schon
          // waehrend des Anlaufs; zwischen Hin/Rueck wird
          // sie entfernt = zweites Umfallen startet echt.
          timers.push(setTimeout(function () {
            if (tok._knock133Gen !== g2) return;
            if (tok.style && tok.style.setProperty) {
              tok.style.setProperty('--knock130-delay', '0ms');
              tok.style.setProperty('--knock139-delay', '0ms');
              tok.style.setProperty('--knock149-delay', '0ms'); tok.style.setProperty('--knock148-delay', '0ms'); tok.style.setProperty('--knock147-delay', '0ms'); tok.style.setProperty('--knock146-delay', '0ms'); tok.style.setProperty('--knock145-delay', '0ms'); tok.style.setProperty('--knock144-delay', '0ms'); tok.style.setProperty('--knock143-delay', '0ms'); tok.style.setProperty('--knock142-delay', '0ms'); tok.style.setProperty('--knock141-delay', '0ms'); tok.style.setProperty('--knock140-delay', '0ms');
            }
            if (tok.classList) {
              tok.classList.remove('dice-knocked149');
          tok.classList.remove('dice-knocked148');
              tok.classList.remove('dice-knocked147');
              tok.classList.remove('dice-knocked146');
              tok.classList.remove('dice-knocked145');
              tok.classList.remove('dice-knocked144');
              tok.classList.remove('dice-knocked143');
              tok.classList.remove('dice-knocked142'); // 142
              tok.classList.remove('dice-knocked141'); tok.classList.remove('dice-knocked140');
              tok.classList.remove('dice-knocked139');
              tok.classList.remove('dice-knocked134');
              tok.classList.remove('dice-knocked130');
              tok.classList.remove('dice-knocked129');
              void (tok.offsetWidth);
              tok.classList.add('dice-knocked149');
              tok.classList.add('dice-knocked148');
              tok.classList.add('dice-knocked147');
              tok.classList.add('dice-knocked146');
              tok.classList.add('dice-knocked145');
              tok.classList.add('dice-knocked144');
              tok.classList.add('dice-knocked143');
              tok.classList.add('dice-knocked142'); // 142
              tok.classList.add('dice-knocked141'); tok.classList.add('dice-knocked140');
              tok.classList.add('dice-knocked139');
              tok.classList.add('dice-knocked134');
              tok.classList.add('dice-knocked130');
              tok.classList.add('dice-knocked129');
            }
          }, delay));
          timers.push(setTimeout(function () {
            if (tok._knock133Gen !== g2) return;
            if (tok.classList) {
              tok.classList.remove('dice-knocked149');
          tok.classList.remove('dice-knocked148');
              tok.classList.remove('dice-knocked147');
              tok.classList.remove('dice-knocked146');
              tok.classList.remove('dice-knocked145');
              tok.classList.remove('dice-knocked144');
              tok.classList.remove('dice-knocked143');
              tok.classList.remove('dice-knocked142'); // 142
              tok.classList.remove('dice-knocked141'); tok.classList.remove('dice-knocked140');
              tok.classList.remove('dice-knocked139');
              tok.classList.remove('dice-knocked134');
              tok.classList.remove('dice-knocked130');
              tok.classList.remove('dice-knocked129');
            }
            if (tok.style && tok.style.removeProperty) {
              tok.style.removeProperty('--knock130-delay');
              tok.style.removeProperty('--knock134-delay'); // 142
              tok.style.removeProperty('--knock139-delay');
              tok.style.removeProperty('--knock149-delay');
          tok.style.removeProperty('--knock148-delay');
              tok.style.removeProperty('--knock147-delay');
              tok.style.removeProperty('--knock146-delay');
              tok.style.removeProperty('--knock145-delay');
              tok.style.removeProperty('--knock144-delay');
              tok.style.removeProperty('--knock143-delay');
              tok.style.removeProperty('--knock142-delay'); // 142
              tok.style.removeProperty('--knock141-delay'); tok.style.removeProperty('--knock140-delay');
            }
          }, delay + plan.knockMs));
          var piM = /token-(\d+)(?:\s|$)/.exec(tok.className || ''); // 142 token-10 != pi 1
          var tiN = tok.dataset && tok.dataset.token !== '' &&
            tok.dataset.token != null
            ? Number(tok.dataset.token) : NaN; // 140
          if (piM && Number(piM[1]) <= 3 &&
              Number.isInteger(tiN) && tiN >= 0 &&
              tiN <= 3 && !knockList.some(function (k139) {
                return k139.pi === Number(piM[1]) &&
                  k139.ti === tiN && k139.delay === delay;
              })) // 139 Doppel-DOM-Token = ein Treffer
            knockList.push({ pi: Number(piM[1]), ti: tiN,
              delay: delay });
        });
      });
    } catch (e) {}
    if (knockList.length && api.knock134)
      api.knock134(knockList);
    if (typeof opts.onKnock === 'function') {
      try { opts.onKnock(knockList); } catch (e) {}
    }
    return true;
  }
  var rollCenterDie133 = rollCenterDie134; // 134 Alias
  var rollCenterDie135 = rollCenterDie134; // 135 Alias
  var rollCenterDie137 = rollCenterDie134; // 137
  var rollCenterDie138 = rollCenterDie134; // 138
  var rollCenterDie139 = rollCenterDie134; // 139
  var rollCenterDie140 = rollCenterDie134; // 140
  var rollCenterDie141 = rollCenterDie134; // 141
  var rollCenterDie142 = rollCenterDie134; // 142
  api.rollCenterDie149 = rollCenterDie134; // 149
  api.rollCenterDie148 = rollCenterDie134; // 148
  api.rollCenterDie147 = rollCenterDie134; // 147
  api.rollCenterDie146 = rollCenterDie134; // 146
  api.rollCenterDie145 = rollCenterDie134; // 145
  api.rollCenterDie144 = rollCenterDie134; // 144
  api.rollCenterDie143 = rollCenterDie134; // 144
  api.rollCenterDie142 = rollCenterDie142; // 142
  api.rollCenterDie141 = rollCenterDie141;
  api.rollCenterDie140 = rollCenterDie140;
  api.rollCenterDie139 = rollCenterDie139;
  api.rollCenterDie138 = rollCenterDie138;
  api.rollCenterDie137 = rollCenterDie137;
  api.rollCenterDie135 = rollCenterDie135;
  api.rollCenterDie134 = rollCenterDie134;
  api.rollCenterDie133 = rollCenterDie134;
  api.cancelDieRoll149 = cancelDieRoll134; // 149
  api.cancelDieRoll148 = cancelDieRoll134; // 148
  api.cancelDieRoll147 = cancelDieRoll134; // 147
  api.cancelDieRoll146 = cancelDieRoll134; // 146
  api.cancelDieRoll145 = cancelDieRoll134; // 145
  api.cancelDieRoll144 = cancelDieRoll134; // 144
  api.cancelDieRoll143 = cancelDieRoll134; // 144
  api.cancelDieRoll142 = cancelDieRoll142; // 142
  api.cancelDieRoll141 = cancelDieRoll141;
  api.cancelDieRoll140 = cancelDieRoll140;
  api.cancelDieRoll139 = cancelDieRoll139;
  api.cancelDieRoll138 = cancelDieRoll138;
  api.cancelDieRoll137 = cancelDieRoll137;
  api.cancelDieRoll135 = cancelDieRoll135;
  api.cancelDieRoll134 = cancelDieRoll134;
  api.cancelDieRoll133 = cancelDieRoll134;
  function enqueueOwnDice109(input) {
    var fired = false;
    // 142: Roll startet mit dem Queue-Schritt (startFn),
    // nicht erst beim 1. rAF-Frame - WAAPI/Knock-Timer
    // liefen sonst bis 180ms in den Hopfen hinein.
    // Farbe des Werfers explizit mitgeben (DOM --pc kann
    // noch der vorige Spieler sein).
    var rollPi142 = input.justRolledPi133 >= 0
      ? input.justRolledPi133 : state.activePi133;
    var rollCol142 = rollPi142 >= 0 &&
      Array.isArray(state.colors)
      ? state.colors[rollPi142] : null;
    var diceRan153 = false;
    enqueueJob('dice', DUR109.dice, function (t) {
      diceRan153 = true; void t; // Roll ab Queue-Start
    }, function () { // 153 Landung, nur gestarteter Job
      if (diceRan153 && state.fx && state.fx.vibrate)
        state.fx.vibrate('land');
    }, function () {
      if (fired) return;
      fired = true;
      if (!rollCenterDie134(input.box || state.box133,
          { reduced: state.reduced, color: rollCol142 }) &&
          state.fx && state.fx.rollOwnDice)
        state.fx.rollOwnDice(input.justRolledSeat);
    });
  }

  function enqueueHop(input, m) {
    var steps = [];
    if (m.from === -1) {
      // 116: raus + weiter hopfen bis m.to (gedeckelt),
      // vorher Teleport von Feld 0 ans Ziel.
      steps = [0];
      for (var es116 = Math.max(1, m.to - 4);
          es116 <= m.to; es116++) steps.push(es116);
    }
    else {
      // 115: max. 6 Hopfen wie im Plan (Wuerfel max. 6).
      // Diff>6 (Poll hat Zuege verpasst) machte die Queue
      // laenger als Plan/Sperre/Countdown annahmen, ein
      // kaputter Riesen-Diff fror die Schleife ein. Erster
      // Schritt ist dann ein langer lustiger Sprung.
      var hopFrom115 = Math.max(m.from, m.to - 6);
      for (var s = hopFrom115 + 1; s <= m.to; s++) steps.push(s);
    }
    if (!steps.length) steps = [m.to]; // 111 kaputt/rueckwaerts
    var ms = m.from === -1
      ? DUR109.enter + (steps.length - 1) * DUR109.hopStep
      : Math.max(1, steps.length) * DUR109.hopStep;
    var key = m.seat + ':' + m.ti;
    var start122 = null; // 122 Stapel-Offset als Startpose
    var hopRan153 = false;
    enqueueJob('hop', ms, function (t) {
      hopRan153 = true;
      var pawn = state.pawns[key];
      if (!pawn) return;
      pawn._busy132 = t < 1; // 132 kein Ziel-Tanz daneben
      if (!start122) {
        start122 = { x: pawn.x, z: pawn.z };
        if (m.to < 40) pawn.inGoal = false; // 122 kein Tanz im Hopfen raus
      }
      var total = steps.length;
      var f = Math.min(total - 0.0001, t * total);
      var idx = Math.floor(f), local = f - idx;
      var fromPos = idx === 0 ? m.from : steps[idx - 1];
      var toPos = steps[idx];
      var a = pawnTargetInto111(_tgtA111, pawn, fromPos, 0, 1);
      if (idx === 0) { a.x = start122.x; a.z = start122.z; } // 122
      var b = pawnTargetInto111(_tgtB111, pawn, toPos, 0, 1);
      var e = easeInOut(local);
      pawn.x = a.x + (b.x - a.x) * e;
      pawn.z = a.z + (b.z - a.z) * e;
      pawn.y = 0.18 + Math.sin(local * Math.PI) * 0.55;
      pawn.scale = 1 + Math.sin(local * Math.PI) * 0.10;
      pawn.rotY = Math.sin(local * Math.PI * 2) * 0.25;
      if (t >= 1) {
        pawn.x = b.x; pawn.z = b.z; pawn.y = 0.18;
        pawn.scale = 1; pawn.rotY = 0; pawn.pos = m.to;
        pawn.inGoal = m.to >= 40;
      }
    }, function () { snapJob133(input, key);
      if (hopRan153 && state.fx && state.fx.vibrate)
        state.fx.vibrate('land'); }); // 153
  }

  function enqueueKick(input, attackerMove, victim,
      allVictims142) { // 142 alle Opfer zucken
    var burstDone110 = false; // 110: je Job, nicht statisch
    var atkKey = attackerMove
      ? attackerMove.seat + ':' + attackerMove.ti : null;
    var vicKey = victim.seat + ':' + victim.ti;
    var kickBuzz153 = false;
    enqueueJob('kick', DUR109.kick, function (t) {
      if (!kickBuzz153 && t >= 0.5) { kickBuzz153 = true;
        if (state.fx && state.fx.vibrate)
          state.fx.vibrate('kick'); } // 153 Treffer
      var atk = atkKey && state.pawns[atkKey];
      var vic = state.pawns[vicKey];
      if (atk) atk._busy132 = t < 1; // 132
      if (vic) vic._busy132 = t < 1; // 132
      if (atk) {
        // Ausholen (0-0.35), Arschtritt (0.35-0.55), zurueck.
        if (t < 0.35) {
          var e1 = easeOut(t / 0.35);
          atk.lean = -0.38 * e1; atk.kick = -0.25 * e1;
          atk.armRaise = 0.4 * e1; atk.scale = 1 + 0.06 * e1;
        } else if (t < 0.55) {
          var e2 = easeOut((t - 0.35) / 0.2);
          atk.lean = -0.38 + 0.62 * e2;
          atk.kick = -0.25 + 1.25 * e2;
          atk.armRaise = 0.4 + 0.6 * e2;
          atk.scale = 1.06 + 0.10 * e2;
          atk.y = 0.18 + Math.sin(e2 * Math.PI) * 0.22;
        } else {
          var e3 = easeInOut((t - 0.55) / 0.45);
          atk.lean = 0.24 * (1 - e3); atk.kick = 1 - e3;
          atk.armRaise = 1 - e3; atk.scale = 1.16 - 0.16 * e3;
          atk.y = 0.18;
        }
        if (t >= 1) {
          atk.lean = 0; atk.kick = 0; atk.armRaise = 0;
          atk.scale = 1; atk.y = 0.18;
        }
      }
      // 142: bei Mehrfach-Schlag zuckten nur Opfer[0], die
      // anderen flogen ohne Treffer-Reaktion los.
      var vicList142 = allVictims142 && allVictims142.length
        ? allVictims142 : [victim];
      vicList142.forEach(function (v142) {
        var vp142 = v142 &&
          state.pawns[v142.seat + ':' + v142.ti];
        if (!vp142) return;
        vp142._busy132 = t < 1;
        if (t >= 0.5 && t < 1) {
          var hit142 = Math.sin((t - 0.5) / 0.5 * Math.PI);
          vp142.scale = 1 + hit142 * 0.22;
          vp142.lean = hit142 * 0.5;
        } else if (t >= 1) {
          vp142.scale = 1; vp142.lean = 0; }
      });
      // 133: Funken nur im Tritt-Schritt. Spaeter Frame/
      // Endpose (t=1) feuerte sie in den Opfer-Flug hinein.
      if (t >= 0.52 && t <= 0.62 && !burstDone110) {
        burstDone110 = true;
        if (vic) burst(vic.x, 1.0, vic.z,
          [[1,0.85,0.2],[1,0.3,0.4],[1,1,1]], 22, 1.8,
          Math.min(0.36, (1 - t) * DUR109.kick / 1000));
      }
    }, function () {
      // 133: Pose immer zurueck (Abbruch/Reduced-Wechsel).
      var atk2 = atkKey && state.pawns[atkKey];
      var vic2 = state.pawns[vicKey];
      if (atk2) { atk2.lean = 0; atk2.kick = 0;
        atk2.armRaise = 0; atk2.scale = 1; atk2.y = 0.18;
        atk2._busy132 = false; }
      if (vic2) { vic2.scale = 1; vic2.lean = 0;
        vic2._busy132 = false; }
      (allVictims142 || []).forEach(function (v142b) {
        var vp142b = v142b &&
          state.pawns[v142b.seat + ':' + v142b.ti];
        if (vp142b) { vp142b.scale = 1; vp142b.lean = 0;
          vp142b._busy132 = false; } }); // 142
    });
  }

  function enqueueVictimFly(input, v) {
    var key = v.seat + ':' + v.ti;
    var start122 = null; // 122
    var vicRan153 = false;
    enqueueJob('victim-fly', DUR109.fly, function (t) {
      vicRan153 = true;
      var pawn = state.pawns[key];
      if (!pawn) return;
      pawn._busy132 = t < 1; // 132
      if (!start122) { start122 = { x: pawn.x, z: pawn.z };
        pawn.inGoal = false; } // 122 kein Ziel-Tanz im Flug
      var a = pawnTargetInto111(_tgtA111, pawn, v.from, 0, 1);
      a.x = start122.x; a.z = start122.z; // 122 kein Stapel-Pop
      var b = pawnTargetInto111(_tgtB111, pawn, -1, 0, 1);
      var e = easeInOut(t);
      pawn.x = a.x + (b.x - a.x) * e;
      pawn.z = a.z + (b.z - a.z) * e;
      pawn.y = 0.18 + Math.sin(t * Math.PI) * 2.6;
      pawn.rotY = t * Math.PI * 4; // Salto ins Haus
      pawn.lean = Math.sin(t * Math.PI * 2) * 0.6;
      pawn.scale = 1 + Math.sin(t * Math.PI) * 0.25;
      if (t >= 1) {
        pawn.x = b.x; pawn.z = b.z; pawn.y = 0.18;
        pawn.rotY = 0; pawn.lean = 0; pawn.scale = 1; pawn.pos = -1; pawn.inGoal = false;
      }
    }, function () { snapJob133(input, key);
      if (vicRan153 && state.fx && state.fx.vibrate)
        state.fx.vibrate('land'); }); // 153
  }

  function enqueueShatter(input, victim) {
    var fired110 = false; // 110: je Job (Abbruch haengt nicht)
    // 153/KI21: startFn feuert exakt am Queue-Start (wie
    // Wuerfel 142); 1. Frame konnte 180ms spaet sein und
    // das 1500ms-Scherben-Canvas lief in Jubel/Spruch.
    var fireShatter153 = function () {
      if (!fired110) {
        fired110 = true;
        // Ganzer Bildschirm zerbricht, Scherben fallen
        // (Vollbild-Canvas in games.js, Reduced = statisch).
        var pawn = victim && state.pawns[victim.seat + ':' + victim.ti];
        // 132: Ursprung = Schlagfeld (victim.from). Vorher
        // stand das Opfer nach dem Flug schon im Haus und
        // Bildschirmbruch/Burst kamen aus der Haus-Ecke.
        var org132 = victim && state.xyFn
          ? pawnTargetInto111({ x: 0, z: 0 },
              { pi: victim.pi, ti: victim.ti }, victim.from, 0, 1)
          : pawn;
        var sx = null, sy = null;
        // 133: veraltetes Rect/VP (Scroll/Ansichtwechsel im
        // selben Sync) = falscher Bruch-Ursprung. Dann ehrlich
        // Bildschirm-Mitte statt falscher Ecke.
        if (org132 && state.vp && state.canvas &&
            state.rect109 && !state.rectDirty109) {
          var sp = projectToScreen(org132.x, 1, org132.z, state.vp,
            state.rect109);
          if (sp) { sx = sp.x; sy = sp.y; }
        }
        if (state.fx && state.fx.shatter) state.fx.shatter(sx, sy);
        if (org132) burst(org132.x, 1.2, org132.z,
          [[0.75,0.85,1],[1,1,1],[0.6,0.4,1]], 26, 2.2, 1.25); // 133 endet im Schritt
      }
    };
    enqueueJob('shatter', DUR109.shatter, fireShatter153,
      null, fireShatter153);
  }

  function enqueueBlitz(input, blitz, done132) { // 132
    var key = blitz.seat + ':' + blitz.token;
    // 1) Blitz schlaegt ein (nur Blitz, Figur steht noch)
    var blitzBuzz153 = false;
    enqueueJob('blitz', DUR109.blitz, function (t) {
      if (!blitzBuzz153) { blitzBuzz153 = true;
        if (state.fx && state.fx.vibrate)
          state.fx.vibrate('blitz'); } // 153 Einschlag
      var pawn = state.pawns[key];
      if (pawn) pawn._busy132 = t < 1; // 132
      var tx = pawn ? pawn.x : 0, tz = pawn ? pawn.z : 0;
      if (!pawn && state.xyFn) {
        // 121: kaputte xyFn-Antwort darf den Blitz-Job
        // nicht werfen lassen (safeXY klemmt/ersetzt).
        var w = gridToWorld.apply(null,
          safeXY118(blitz.pi || 0, blitz.from || 0,
            blitz.token));
        tx = w[0]; tz = w[1];
      }
      var flicker = t < 0.15 ? t / 0.15
        : 0.65 + 0.35 * Math.sin(t * 40);
      state.lightning = { x: tx, y: 0.4, z: tz,
        alpha: Math.max(0, Math.min(1, flicker)) * (1 - t * 0.35),
        seed: 12345 + Math.floor(t * 7) * 977 };
      if (pawn) {
        pawn.scale = 1 + Math.sin(t * Math.PI) * 0.18;
        pawn.lean = Math.sin(t * 30) * 0.08 * (1 - t);
      }
      if (t >= 1) {
        state.lightning = null;
        if (pawn) { pawn.scale = 1; pawn.lean = 0; }
      }
    }, function () {
      // 133: Blitz/Pose immer weg (Abbruch/Overflow).
      state.lightning = null;
      var p2 = state.pawns[key];
      if (p2) { p2.scale = 1; p2.lean = 0;
        p2._busy132 = false; }
    });
    // 2) Erst danach fliegt die eigene Figur nach Hause.
    var start122 = null; // 122
    var blitzFlyRan153 = false;
    enqueueJob('blitz-fly', DUR109.fly, function (t) {
      blitzFlyRan153 = true;
      var pawn = state.pawns[key];
      if (!pawn) return;
      pawn._busy132 = t < 1; // 132
      if (!start122) { start122 = { x: pawn.x, z: pawn.z };
        pawn.inGoal = false; } // 122 kein Ziel-Tanz im Flug
      var from = Number.isInteger(blitz.from) ? blitz.from : pawn.pos;
      var a = pawnTargetInto111(_tgtA111, pawn, Math.max(0, from), 0, 1);
      a.x = start122.x; a.z = start122.z; // 122 kein Stapel-Pop
      var b = pawnTargetInto111(_tgtB111, pawn, -1, 0, 1);
      var e = easeInOut(t);
      pawn.x = a.x + (b.x - a.x) * e;
      pawn.z = a.z + (b.z - a.z) * e;
      pawn.y = 0.18 + Math.sin(t * Math.PI) * 2.4;
      pawn.rotY = t * Math.PI * 4;
      pawn.scale = 1 + Math.sin(t * Math.PI) * 0.2;
      if (t >= 1) {
        pawn.x = b.x; pawn.z = b.z; pawn.y = 0.18;
        pawn.rotY = 0; pawn.scale = 1; pawn.pos = -1; pawn.inGoal = false;
      }
    }, function () { snapJob133(input, key);
      if (blitzFlyRan153 && state.fx && state.fx.vibrate)
        state.fx.vibrate('land'); // 153
      if (!done132) return; var d132 = done132;
      done132 = null; d132(); }); // 132 genau einmal
  }

  function enqueueCheer(input, moves, isWinner) {
    // 112: Jubel-Ziele EINMAL rechnen (Pooling/60fps),
    // nicht filter/map in jedem rAF-Frame des Jobs.
    var targets = isWinner && input.winnerSeat != null
      ? state.pawnOrder.filter(function (k) {
          return state.pawns[k] &&
            String(state.pawns[k].seat) ===
            seatKey124(input.winnerSeat); }) // 124
      : moves.filter(function (m) {
          return m.from < 40 && m.to >= 40;
        }).map(function (m) { return m.seat + ':' + m.ti; });
    enqueueJob('cheer', DUR109.cheer, function (t) {
      targets.forEach(function (key, i) {
        var pawn = state.pawns[key];
        // 110: Ziel-Figuren jubeln EXTRA (groesserer Hupfer
        // ueber dem Dauertanz) - vorher lief der Jubel-Schritt
        // bei Ziel/Sieg leer, weil alle Ziele inGoal waren.
        if (!pawn) return;
        pawn._busy132 = t < 1; // 132 Jubel ohne Tanz daneben
        var ph = Math.max(0, Math.min(1, t * 1.25 - i * 0.06));
        pawn.y = 0.18 + Math.abs(Math.sin(ph * Math.PI * 2)) * 0.5;
        pawn.armRaise = Math.sin(ph * Math.PI);
        pawn.scale = 1 + Math.sin(ph * Math.PI) * 0.12;
        if (t >= 1) {
          pawn.y = 0.18; pawn.armRaise = 0; pawn.scale = 1;
        }
      });
    }, function () {
      // 111: nur Jubel-Figuren snappen, nicht alle (Teleport
      // eines schon angehaengten naechsten Zugs).
      // 115: auch Sieger-Figuren (targets) snappen, sonst
      // blieb ihre Jubel-Y-Pose ohne End-Frame stehen.
      targets.forEach(function (key115) {
        var cp = state.pawns[key115];
        if (cp) { cp._busy132 = false; cp.y = 0.18;
          cp.armRaise = 0; cp.scale = 1; } // 133
        snapJob133(input, key115); });
    });
  }
  function enqueueConfetti(input) {
    var fired110 = false; // 110: je Job, nicht statisch
    var fireConfetti153 = function () { // 153/KI21 s. Scherben
      if (!fired110) {
        fired110 = true;
        burst(0, 2.6, 0, (Array.isArray(state.colors)
          ? state.colors.slice(0, 8) : ['#ffffff']).map(hexRgb),
          70, 3.4, 1.55); // 133 endet im Schritt
      }
    };
    enqueueJob('confetti', DUR109.confetti, fireConfetti153,
      null, fireConfetti153);
  }

  // Spruch als eigener letzter Queue-Schritt: Bubble erscheint
  // erst, wenn alles davor fertig ist (nie zeitgleich).
  function enqueueSpruch109(input, fun, done132) { // 132
    var fired = false;
    // 153/KI21: Bubble exakt am Queue-Start (s. Scherben),
    // sonst 950/1600ms ab 1. Frame = Ueberhang nach Queue.
    var fireSpruch153 = function () {
      if (!fired) {
        fired = true;
        if (state.fx && state.fx.spruch) state.fx.spruch(fun);
      }
    };
    enqueueJob('spruch', DUR109.spruch, fireSpruch153,
      function () { if (!done132) return;
        var d132 = done132; done132 = null; d132(); },
      fireSpruch153); // 132/153
  }
  // Lokaler Blitz (Pflicht-Werfen verpasst, Server hat noch
  // keinen neuen Stand): Blitz-Job, dann Flug-Job, strikt
  // nacheinander in derselben Queue wie alles andere.
  api.blitzLocal = function (blitz, fun) {
    if (!state.lastInput || !blitz || !state.active)
      return state.queue.remainingMs(); // 118
    // 118: nur echte Figur des Raums, kein Doppel-Blitz
    // (zweiter Aufruf waehrend der Queue = Blitz+Flug+
    // Spruch ein zweites Mal hinterher).
    // 123: Pawn-Key ist gekuerzt (s. sanitize), Lang-ID sonst nie gefunden.
    var key118 = (seatKey124(blitz.seat) || '') + // 124
      ':' + blitz.token;
    // 119: kaputtes from / Figur schon im Haus = kein
    // Geister-/Doppel-Blitz; pi immer von der Figur.
    if (!Number.isInteger(blitz.token) || blitz.token < 0 ||
        blitz.token > 3 || !state.pawns[key118] ||
        !Number.isInteger(blitz.from) || blitz.from < 0 ||
        blitz.from > 43 || state.pawns[key118].pos === -1)
      return state.queue.remainingMs();
    blitz = { seat: state.pawns[key118].seat,
      token: blitz.token, pi: state.pawns[key118].pi,
      from: blitz.from };
    var sig118 = key118 + ':' + blitz.from;
    // 122: Dedupe nur fuer DIESE Blitz-Animation (Ablauf
    // = Queue-Ende) - spaeterer identischer Blitz (gleiche
    // Figur, gleiches Feld) waehrend fremder Queue wurde
    // sonst fuer immer als Duplikat geschluckt.
    // 132: Dedupe solange DIESER Blitz wirklich eingereiht
    // ist (Pending bis Flug/Spruch-Ende). Vorher lief die
    // Ablaufzeit waehrend fremder Queue ab und derselbe
    // Blitz wurde ein zweites Mal hinterher eingereiht.
    if (state._blitzLocalPending132 &&
        state._blitzLocal118 === sig118)
      return state.queue.remainingMs();
    state._blitzLocal118 = sig118;
    state._blitzLocalPending132 = true;
    state._blitzLocalSig133 = sig118; // 133 Server-Dedupe
    state._blitzLocalAt133 = Date.now();
    var done132 = function () {
      if (state._blitzLocal118 === sig118) {
        state._blitzLocal118 = null;
        state._blitzLocalPending132 = false;
      }
      // 142: Server-Dedupe-Fenster ab ENDE des Blitzes,
      // nicht ab Aufruf - hinter langer Queue (>4s) kam
      // derselbe Server-Blitz sonst als Geist hinterher.
      if (state._blitzLocalSig133 === sig118)
        state._blitzLocalAt133 = Date.now();
    };
    var fun132 = fun && typeof fun === 'object' &&
      typeof fun.event === 'string' ? fun : null; // 132
    // 133: End-Snap mit Ziel Haus. Vorher snapte der Flug
    // auf den alten Stand zurueck (Figur stand nach Blitz
    // wieder auf dem Feld, bis Server-Sync doppelt flog).
    var blitzInput133 = state.lastInput;
    try {
      var toks133 = {};
      Object.keys(state.lastInput.tokens || {})
        .forEach(function (k) {
          toks133[k] = (state.lastInput.tokens[k] || [])
            .slice(); });
      if (toks133[blitz.seat])
        toks133[blitz.seat][blitz.token] = -1;
      blitzInput133 = Object.assign({}, state.lastInput,
        { tokens: toks133 });
    } catch (e) {}
    enqueueBlitz(blitzInput133, blitz,
      fun132 ? null : done132);
    if (fun132) enqueueSpruch109(state.lastInput, fun132,
      done132);
    state._blitzLocalUntil122 = Date.now() +
      state.queue.remainingMs(); // 122 (Info, kein Dedupe)
    requestFrame();
    return state.queue.remainingMs();
  };
  api.perf = function () {
    return { targetFps: 60, emaMs: Math.round(state.perf109.emaMs * 10) / 10,
      dprScale: state.perf109.dprScale,
      shadowEvery: state.perf109.shadowEvery,
      frames: state.perf109.frames };
  };
  api.active = function () { return state.active; };
  api.failed = function () { return state.failed; };
  api.queueState = function () {
    return { busy: state.queue.busy(),
      remainingMs: state.queue.remainingMs(),
      current: state.queue.current(),
      pending: state.queue.pendingNames(),
      log: state.queue.log() };
  };
  api.setView = function (view) {
    if (view && typeof view === 'object') {
      // 118: NaN-Werte aus der Ansicht klemmen (s. sync).
      function n118(x, lo, hi, fb) { x = num120(x); // 121
        return isFinite(x) ? Math.max(lo, Math.min(hi, x)) : fb; }
      state.view = { mode: view.mode === '2d' ? '2d' : '3d',
        tilt: n118(view.tilt, 16, 46, 30),
        zoom: n118(view.zoom, 0.8, 1.3, 1),
        panX: n118(view.panX, -400, 400, 0),
        panY: n118(view.panY, -400, 400, 0) };
    }
    if (state.view.mode !== '3d') {
      state.active = false;
      state.queue.clear(); state.jobAnim = null;
      state.lastTokens = null; state.lightning = null;
      state.knock129 = {}; // 132
      cancelDieRoll133(); // 133
      state._blitzLocalPending132 = false; // 132
      state._blitzLocal118 = null; // 132
      state.particles = []; state.screenPawns = {}; // 119
      state.screenPawnCount112 = 0; state.screenDests = [];
      webglOn115(state.sceneEl, false);
      webglOn115(state.wrap, false);
      // 123: Failed-Banner darf in 2D nicht stehen bleiben.
      if (state.wrap && state.wrap.classList)
        state.wrap.classList.remove('webgl113-failed');
    } else if (state.wrap && initGL()) { // 122 Retry in initGL
      var canvas = ensureCanvas();
      if (canvas.parentNode !== state.wrap) state.wrap.appendChild(canvas);
      // 123: Erfolg raeumt das Failed-Banner (blieb sonst
      // ueber dem wieder laufenden 3D-Brett stehen).
      if (state.wrap.classList)
        state.wrap.classList.remove('webgl113-failed');
      // 115: hier stand undefiniertes wrap = Crash beim
      // Zurueckschalten auf 3D (active blieb aus).
      webglOn115(state.wrap, true);
      webglOn115(state.sceneEl, true);
      state.active = true;
    } else if (state.view.mode === '3d') {
      // 118: 3D gewuenscht, aber kein WebGL/Wrap - nicht
      // mit altem active=true und totem Canvas stehen.
      state.active = false;
      webglOn115(state.sceneEl, false);
      webglOn115(state.wrap, false);
    }
    requestFrame();
  };
  api.reset = function () {
    state.queue.clear(); state.jobAnim = null;
    state.animOnce113.reset(); // 113
    state.lastTokens = null; state.roomId = null;
    state.particles = []; state.lightning = null;
    // 118: Alt-Raum-Reste weg (blitzLocal nutzte sonst
    // lastInput/Figuren des verlassenen Raums).
    state.lastInput = null; state.pawns = {};
    state.pawnOrder = []; state.screenPawns = {};
    state.screenPawnCount112 = 0; state.screenDests = [];
    state.canMove = []; state.dests = [];
    state.selected = null; state.winnerSeat = null;
    state._blitzLocal118 = null;
    state._blitzLocalPending132 = false; // 132
    state._blitzLocalSig133 = null; // 133
    cancelDieRoll133(); // 133
    state.knock129 = {}; // 129/130
    state._blitzLocalUntil122 = 0; // 122
    state.rectDirty109 = true; state._lastFrame109 = 0; // 119
    state.active = false;
    webglOn115(state.sceneEl, false);
    webglOn115(state.wrap, false);
    // 123: kein Failed-Geist-Banner nach Raumwechsel/Reset.
    if (state.wrap && state.wrap.classList)
      state.wrap.classList.remove('webgl113-failed');
  };
  // 129: Figuren im Wuerfel-Weg umwerfen (nur Animation,
  // gleicher Punkt, Aufstehen inklusive, 520ms je Figur,
  // Delay = Trefferzeitpunkt auf dem Wuerfel-Pfad).
  api.knock134 = function (list) {
    // 132: nur aktiv (2D/Reset = kein Geist-Knock beim
    // spaeteren 3D-Wechsel), nur echte Figuren des Raums.
    if (!Array.isArray(list) || state.reduced ||
        !state.active) return;
    state.knock129 = state.knock129 || {};
    // 134: Delay 0-720 (Fahrt), Knock 240ms, letzter
    // Treffer 720+240=960 < 980 Queue-Schritt. Je Figur
    // max. 2 Treffer (Hin+Rueck), nahe Duplikate (<120ms,
    // Re-Render) werden einer - kein Verlaengern in den
    // Hopfen-Schritt hinein.
    var now130 = Date.now();
    Object.keys(state.knock129).forEach(function (k130) {
      var arr130 = state.knock129[k130];
      if (!Array.isArray(arr130)) arr130 = [arr130];
      arr130 = arr130.filter(function (at130) {
        return at130 > now130 - 980; });
      if (arr130.length) state.knock129[k130] = arr130;
      else delete state.knock129[k130];
    });
    list.slice(0, 32).forEach(function (k) {
      if (!k || !Number.isInteger(k.pi) || k.pi < 0 ||
          k.pi > 3 || !Number.isInteger(k.ti) ||
          k.ti < 0 || k.ti > 3) return;
      var real132 = state.pawnOrder.some(function (key132) {
        var pw132 = state.pawns[key132];
        return pw132 && pw132.pi === k.pi &&
          pw132.ti === k.ti; });
      if (!real132) return; // 132 Geist-Figur
      var delay129 = Math.max(0, Math.min(DICE134.travelMs,
        Math.round(num120(k.delay) || 0)));
      var key134 = k.pi + ':' + k.ti;
      var arr134 = state.knock129[key134] || [];
      if (!Array.isArray(arr134)) arr134 = [arr134];
      var at134 = now130 + delay129;
      var dup134 = arr134.some(function (old134) {
        return Math.abs(old134 - at134) < 120; });
      if (!dup134 && arr134.length < 2) {
        arr134.push(at134);
        arr134.sort(function (a, b) { return a - b; });
        state.knock129[key134] = arr134;
      }
    });
    requestFrame();
  };
  api.knock149 = api.knock134; // 149
  api.knock148 = api.knock134; // 148
  api.knock147 = api.knock134; // 147
  api.knock146 = api.knock134; // 146
  api.knock145 = api.knock134; // 145
  api.knock144 = api.knock134; // 144
  api.knock143 = api.knock134; // 144
  api.knock142 = api.knock134; // 142 Alias
  api.knock141 = api.knock134; // 141 Alias
  api.knock140 = api.knock134; // 140 Alias
  api.knock139 = api.knock134; // 139 Alias
  api.knock138 = api.knock134; // 138 Alias
  api.knock137 = api.knock134; // 137 Alias
  api.knock135 = api.knock134; // 135 Alias
  api.knock133 = api.knock134; // 134 Alias
  api.knock132 = api.knock133; // 133 Alias
  api.knock130 = api.knock133; // 132 Alias
  api.knock129 = api.knock133; // 132 Alias
  api.requestFrame = requestFrame;
})(typeof window !== 'undefined' ? window : this);
