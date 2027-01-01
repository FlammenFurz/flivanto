# AUDIT127 KI3 (Aufgaben 8121–8130, Spieleliste)

Nur geändert: `games/games.js`, `games/games.css`,
`games/index.html` + diese Datei. Nicht veröffentlicht,
kein Deploy, kein Git. `games/mensch3d126.js` **nicht**
umbenannt und nicht angefasst (md5
`c8753e44035bf1e81fba039c4a76f771`, wie vor der Arbeit;
Umbenennen macht der Integrator). Refs bleiben `?v=122`
(Integrator bumpt). Genau **8 Spiele**, kein neues:
Mensch ärgere dich nicht, Vier gewinnt, Tic-Tac-Toe,
Kniffel, Mau-Mau, Domino, Memory, Quiz.

Ausgangslage: Die 126-Zusatz-Arbeit (schönere Karten,
Kniffel-Vorschau eine Reihe, gleich hoch, Suche/Filter
zuklappbar standard zu, Navigation unten frei) war schon
im Stand. Geprüft und echte Restfehler repariert:

## Entfernt

- 5-Würfel-Kniffel-Icon (🎲🎲🎲🎲🎲 aus dem Live-Katalog)
  in der 42-px-Kartenkachel – lief über bzw. wurde
  abgeschnitten. Kachel zeigt jetzt 2 Würfel (kleiner
  gesetzt, unterscheidet sich vom Mensch-Würfel); die
  5 echten Würfel zeigt weiter die Vorschau im Detail.
- `nth-child`-Akzentfarben (Farbe eines Spiels wechselte
  beim Suchen/Filtern), 15-px-Suchfeld (iOS zoomte beim
  Antippen ins Feld), versteckt seitlich scrollende
  Filter-Chips, abgeschnittene Zähler-Zeile auf dem Handy,
  doppelte „🎮 Spiele-Raum“-Zeile über der Überschrift
  auf dem Handy (Liste kommt früher ins Bild).

## Hinzugefügt

- Feste Akzentfarbe je Spiel per `data-type` an der Karte
  (8 Farben, bleibt beim Filtern gleich), Kartentitel als
  echte `<h3>`, `scroll-padding-bottom` (Fokus/Anker
  landet nie unter der unteren Navigation), Live-Icons
  werden auf genau 1 Zeichen begrenzt (Segmenter, hält
  ZWJ-/VS16-Emoji zusammen), kompaktere Handy-Karten
  (min. 140 px, 8-px-Abstand, alle 8 in 2 Spalten).

## Repariert

1. **Deep-Link `#spiel=kniffel` crashte die ganze
   Spiele-Seite:** Vorschau öffnet schon beim Laden,
   `DICE_PIP_POS104` war aber erst ~5.500 Zeilen später
   definiert (`var` gehoistet, Wert `undefined`) →
   TypeError in `dicePips104`, `games.js` brach ab.
   Definition jetzt früh bei `kniffelPreview`, Funktion
   zusätzlich defensiv. Alle 8 Deep-Links geprüft.
2. **Kniffel-Würfel in der Karte kein Überlauf:** Icon
   s. o.; Vorschau bleibt eine schrumpfende 5er-Reihe
   (`repeat(5,minmax(0,1fr))`, `overflow:hidden` an
   Vorschau/Detail), Wertungsblock-Spalten schrumpfen.
3. **Kartentitel abgeschnitten:** „Mensch ärgere dich
   nicht“ braucht auf schmalem Handy 3 Zeilen, feste
   42-px-Zeile + 2-Zeilen-Klemme schnitt ihn ab. Jetzt
   Zeile `minmax(42px,auto)` + 3-Zeilen-Klemme; Karten
   bleiben gleich hoch (`grid-auto-rows:1fr`,
   `height:100%`, Knöpfe unten bündig, exakt 44 px).
4. **Suche/Filter zuklappbar, standard zu:** Panel
   `hidden` + `aria-expanded="false"` im HTML, Zustand
   gemerkt (localStorage + Session-Fallback, wie Chat),
   Aktiv-Punkt + aria-Hinweis bei aktiver Suche/Filter.
   Repariert: zweites Esc im leeren Suchfeld klappt jetzt
   zu (vorher passierte nichts), gelöschter Storage-
   Eintrag in anderem Tab klappt ehrlich zu (statt alter
   Zustand), Inline-Script prüft Session auch dann, wenn
   `localStorage` wirft (kein Aufblitzen/Springen).
   Filter-Chips brechen jetzt um statt seitlich zu
   scrollen, Suchfeld 16 px (kein iOS-Zoom).
5. **Alle auf dem Handy sichtbar, Navigation frei:**
   2 Spalten, Suche/Filter standard zu, kompakter
   Vorspann, `body`-Padding unten 96 px + Safe-Area,
   `main` zusätzlich 24 px + Safe-Area, Druck ohne
   dieses Padding.

## Tests (100× pingelig)

- `node --check games/games.js` + `games/mensch3d126.js` OK.
- Eigene Suite `/tmp/test127ki3.js` (DOM-Stub, echtes
  `live/games.js` mit 5-Würfel-Icon + `mensch3d126.js` +
  `games.js` geladen): **3.377 Checks, 0 Fehler** –
  33 Checks × 100 Runden (genau 8 Spiele/Karten/
  3×8 Knöpfe mit Symbolen, Kniffel-Kachel 2 statt
  5 Würfel, standard zu, Auf-/Zuklappen + Merken,
  Esc zweistufig, Storage-Event inkl. Löschung/Junk,
  Aktiv-Punkt, Filter/Reset, Selbsttest `ok` inkl.
  Kniffel 13 Kategorien) + statische CSS/HTML-Checks
  (8 feste Akzente, gleich hoch, Vorschau-Raster,
  16-px-Suche, Navigation frei, Refs unverändert) +
  Layout-Rechnung 280/320/360/390/430/560/768/1024 px
  (Karte/Knopf/Würfelreihe/Titel immer in der Karte) +
  alle 8 Deep-Links `#spiel=…` (Detail + Vorschau,
  Kniffel 5 Würfel mit 30 sichtbaren Augen) +
  gemerkt-offen/zu/Session-Fallback beim Laden.
- Kein echter Browser/Handy verfügbar: Sichtprüfung auf
  dem Handy nach Veröffentlichung offen.
