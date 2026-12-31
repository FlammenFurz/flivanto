// Snapshot 54 (KI3): Aufgaben 821-830 Spiele-Raum + 3D-Brett.
// 821 echtes Muehle-Brett (24 Punkte in Server-Reihenfolge statt
// 6er-Raster), 822 Schach/Dame Figuren ziehen + letzter Zug +
// Schlagen-Pop + Koordinaten, 823 Vier-gewinnt-Spaltenvorschau +
// Tic-Tac-Toe-Zeichen-Animation, 824 Ludo Farb-Basen/Zielgeraden
// + Schritt-/Schlagen-Flug, 825 eigener Wurf rollt sofort sichtbar
// (Ergebnis weiter vom Server) + Zug-Banner Bot wuerfelt/zieht
// selbst, 826 3D-Presets/Pinch/Doppeltipp + Brett-Tiefe, 827 Karten
// hochziehen zum Legen + Faecher, 828 Chat-Schnellnachrichten +
// eigene Nachricht markiert, 829 Selbsttest aller 57 (Katalog/
// Regeln/Raum-Auswahl, ehrlich nur auf diesem Geraet), 830
// Gewinner-Podium + Mobil/reduced-motion.
// Snapshot 53 (KI4): Aufgaben 731-740 Spiele/3D-Bretter.
// Profilbilder (avatar_url, nur eigener /api/media/-Pfad) bei
// Spielern/Zuschauern/Rangliste/Gewinner/Chat/Host; Bots immer
// klar Bot (Roboter-Zeichen statt Foto, Bot Tim/Lisa + (KI)).
// 3D-Reparaturen: Wuerfel-Endpose, unbekannter Wurf als ? statt
// falscher 1, Vier-gewinnt-Rot, Muehle-Setzen per einem Tipp,
// Brett-Ziehen auch ab Figuren, keine Animations-Wiederholung
// bei jedem Poll, Kniffel-Behalten per Wuerfel-Tipp.
// Snapshot 52 (KI3): Aufgaben 621-630 + 3D-Bretter (Hats-Wunsch
// Ludo-Screenshot): echte Spielbretter mit CSS-3D-Ansicht
// (drehen per Ziehen/Slider, Zoom), bewegbare Figuren antippen/
// ziehen, Zug-Animation, moegliche Felder leuchten. Zuege gehen
// weiter ueber die bestehende Server-API, Anzeige lokal.
// 621 Spielstand aller 57 vollstaendig anzeigen, 622 Aktions-
// Eingaben (Arcade/Kniffel/Wunschfarbe/Validierung), 623 Poll-
// Race + API-Timeout, 624 Busy/Fokus/Public-Refresh, 625 Chat
// sortiert+gedeckelt, 626 Code-Alphabet exakt wie Server,
// 627 Revanche-Raum, 628 lokaler KI-Test fair, 629 4 Vorschauen,
// 630 Mobil/A11y/Druck fuer Bretter.
// Snapshot 51 (KI3): Spiele-Raeume ohne Stream, Aufgaben 521-530
// (oeffentliche Raeume, Code, Warteraum, Zuschauer, Chat, Bots).
// Snapshot 50 (KI3): Spiele-Raum, Aufgaben 421-430 (auf 49 aufgebaut).
// 421 alle 57 per Skript getestet (Test-Haken unten), 422 aktive
// Filter mit Namen + Fokus nach Favorit-Entfernen, 423 Regeln aller
// 57 geprüft, 424 vier neue Vorschauen (27 gesamt), 425 „Geht mit
// N Spielern“-Hinweis, 426 Punkte-Text ehrlich bedingt (Abstimmung
// hat keinen Gewinner), 427 Mobil 320px (Knöpfe untereinander),
// 428 Touch-Ziele min. 44px auch Suche/Min-Breite, 429 eigener
// Link-Teilen-Knopf mit ehrlichem Fallback, 430 kaputter Katalog
// zeigt keine Karten mehr + Lade-Fehler-Fallback in index.html.
// Snapshot 49 (KI5): Spiele-Raum, Aufgaben 341-350 (auf 48 aufgebaut).
// 341 Suche Satzzeichen + Synonyme, 342 Relevanz bei Suche,
// 343 genaue Spielerzahl „Wir sind …“, 344 Favoriten zuerst,
// 345 alle Favoriten löschen (zwei Tipps), 346 vier neue Vorschauen,
// 347 ähnliche Spiele im Detail, 348 Hash-Wechsel + aria-expanded,
// 349 Regeln vorlesen (nur wenn das Gerät es kann), 350 Mobil/Druck.
// Snapshot 48 (KI3): Spiele-Raum, Aufgaben 221-230 (auf 47 aufgebaut).
// 221 Katalog streng validiert, 222 Suche Umlaut-Schreibweisen +
// Einschränkungen, 223 Favoriten ohne Duplikate, 224 Deep-Link
// #spiel=<id>, 225 Detail-Position + Pfeiltasten, 226 aktive Filter
// sichtbar + Reset in den Tools, 227 Kopieren/Teilen mit Fallback,
// 228 vier neue Vorschauen, 229 Live-Fehler behält letzten echten
// Stand, 230 Druckansicht + neue Vorschau-Styles.
// Katalog = window.FLIVANTO_LIVE_GAMES aus ../live/games.js (dieselbe
// Quelle wie im Live, exakt gleiche Namen/IDs). Hier wird nichts
// gespielt und nichts erfunden: Karten zeigen Kurzregel + ehrliche
// Einschränkung, die Detail-Ansicht erklärt den Ablauf, gespielt
// wird nur im Live (Host startet, Gäste spielen, Zuschauer sehen zu).
(function () {
  'use strict';
  var CATS = [
    ['all', 'Alle'],
    ['board', 'Brett & Karten'],
    ['quiz', 'Quiz & Wissen'],
    ['arcade', 'Arcade'],
    ['party', 'Glück & Party']
  ];
  var CAT_LABEL = { board: 'Brett & Karten', quiz: 'Quiz & Wissen', arcade: 'Arcade', party: 'Glück & Party' };

  // 77: Kurzregel je Spiel (alle 57). Vereinfachungen stehen ehrlich dabei.
  var RULES = {
    ludo: 'Würfeln, mit einer 6 raus und alle Figuren ins Ziel bringen.',
    wheel: 'Der Host dreht das Glücksrad, das Ergebnis gibt Punkte.',
    quiz: 'Frage lesen, richtige Antwort tippen, Auflösung abwarten.',
    vote: 'Alle stimmen ab, die Stimmen sind sofort sichtbar.',
    heart: 'In der Zeit so oft wie möglich Herzen tippen.',
    countdown: 'In der Countdown-Zeit so oft wie möglich tippen.',
    dice: 'Alle würfeln, die höchste Zahl gewinnt die Runde.',
    rps: 'Stein, Schere oder Papier wählen – Stein schlägt Schere.',
    guess: 'Eine Zahl von 1 bis 100 raten, Hinweise helfen weiter.',
    bingo: 'Der Host zieht Zahlen, volle Reihe auf der Karte = Bingo rufen.',
    memory: 'Karten aufdecken und gleiche Paare finden.',
    reaction: 'Warten bis GO erscheint, dann so schnell wie möglich tippen.',
    word: 'Das gesuchte Wort erraten, bevor es jemand anderes schafft.',
    truefalse: 'Aussage lesen und Wahr oder Falsch tippen.',
    emoji: 'Erraten, was das gezeigte Emoji bedeutet.',
    music: 'Musikfrage beantworten, richtige Antwort gibt Punkte.',
    tictactoe: 'Abwechselnd setzen, drei in einer Reihe gewinnen.',
    connect4: 'Steine in Spalten werfen, vier in einer Reihe gewinnen.',
    battleship: 'Auf Felder schießen und alle gegnerischen Schiffe versenken.',
    hangman: 'Buchstaben raten und das Wort vervollständigen.',
    citycountry: 'Zum Buchstaben Stadt, Land, Fluss und mehr eintragen.',
    card: 'Raten, ob die nächste Karte höher oder tiefer ist.',
    coin: 'Kopf oder Zahl wählen, dann wird die Münze geworfen.',
    slot: 'Drehen und gleiche Symbole sammeln – nur Punkte, kein Echtgeld.',
    typing: 'Den gezeigten Satz so schnell wie möglich abtippen.',
    color: 'Die Schriftfarbe nennen, nicht das geschriebene Wort.',
    songtitle: 'Den Song-Titel zur Frage erraten.',
    filmemoji: 'Den Film an den Emojis erkennen.',
    math: 'Rechenaufgabe lösen und die richtige Antwort tippen.',
    general: 'Allgemeinwissen-Frage richtig beantworten.',
    battlepoints: 'Im Team tippen, das Team mit mehr Tipps gewinnt.',
    chess: 'Figuren wie im Schach ziehen, vereinfacht: ohne Rochade und Schach-Ansage, König schlagen gewinnt.',
    checkers: 'Diagonal ziehen, überspringen schlägt den Stein, letzte Reihe wird Dame.',
    mill: '9 Steine setzen, drei in einer Reihe = Mühle und einen Gegnerstein entfernen.',
    kniffel: 'Bis zu 3-mal würfeln, Würfel antippen zum Behalten, dann eine Kategorie werten (z. B. Full House, Straße, Kniffel).',
    maumau: 'Passende Farbe oder Zahl legen, Bube wünscht eine Farbe, 7 = zwei ziehen.',
    stack: 'Passende Farbe oder Zahl legen, Wild-Karten wünschen eine Farbe.',
    domino: 'Passenden Stein links oder rechts an die Kette anlegen, sonst ziehen.',
    sudoku: 'Gemeinsames Sudoku: leeres Feld antippen, richtige Zahl gibt Punkte.',
    crossword: 'Hinweise lesen und die Lösungswörter eintragen.',
    picture: 'Erkennen, was auf dem Bild oder Emoji-Bild zu sehen ist.',
    sound: 'Geräusch anhören und erraten, was es war.',
    country: 'Länder-Frage richtig beantworten.',
    footballquiz: 'Fußball-Frage richtig beantworten.',
    filmquiz: 'Film-Frage richtig beantworten.',
    billiard: 'Mit Links/Gerade/Rechts stoßen und Kugeln versenken.',
    bowling: 'Mit Links/Mitte/Rechts werfen und Pins umwerfen.',
    darts: 'Auf Links/Mitte/Rechts werfen, näher an der Mitte gibt mehr Punkte.',
    minigolf: 'Mit Links/Gerade/Rechts schlagen und den Ball ins Loch bringen.',
    racing: 'Gas geben und auf die Spur ohne Hindernis wechseln.',
    snake: 'Schlange mit Richtungstasten steuern und Äpfel fressen.',
    blocks: 'Fallende Blöcke bewegen, drehen und Reihen füllen.',
    flappy: 'Tippen zum Fliegen, Hindernissen ausweichen.',
    labyrinth: 'Durchs Labyrinth laufen, Punkte sammeln, Geistern ausweichen.',
    penalty: 'Eine Ecke wählen und den Elfmeter verwandeln.',
    basketball: 'Flach, mittel oder steil werfen und den Korb treffen.',
    fishing: 'Auswerfen und im Biss-Moment einholen.'
  };

  // Ehrliche Einschränkungen (72-76 u. a.) – nur anzeigen, nichts vortäuschen.
  var NOTES = {
    domino: 'Beide Enden gehen: Im Live hat jeder Stein zwei Knöpfe – ◀ links anlegen oder rechts anlegen ▶. Die Kette zeigt dort ihr linkes und rechtes Ende.',
    kniffel: 'Würfel behalten geht im Live: Nach dem ersten Wurf Würfel antippen („✓ behalten“), dann wieder „Würfeln“ – nur die nicht behaltenen Würfel rollen neu. Maximal 3 Würfe, dann Kategorie wählen.',
    chess: 'Vorschau unten = Startaufstellung. Im Live tippst du erst die Figur, dann das Zielfeld. Vereinfachte Regeln: keine Rochade, keine Schach-Ansage.',
    checkers: 'Vorschau unten = Startaufstellung (Weiß unten). Im Live: Stein antippen, dann Zielfeld. Schlagen = über den Gegnerstein springen, danach darfst du nochmal.',
    mill: 'Vorschau unten = echter Mühle-Plan mit allen 24 Punkten. Im Raum ohne Live ist das Brett genauso aufgebaut: drei Quadrate, Punkte antippen oder Stein ziehen.',
    billiard: 'Steuerung im Live: drei Stoß-Knöpfe (links/gerade/rechts), keine freie Ziel-Linie und keine Animation. Die Vorschau zeigt nur, wie der Tisch aussieht.',
    bowling: 'Steuerung im Live: drei Wurf-Knöpfe (links/mitte/rechts), keine freie Steuerung und keine Animation. Die Vorschau zeigt nur die Pins.',
    darts: 'Steuerung im Live: drei Wurf-Knöpfe (links/mitte/rechts) mit Streuung – Mitte ist nicht immer 50. Keine freie Zielwahl, keine Animation.',
    minigolf: 'Steuerung im Live: drei Schlag-Knöpfe (links/gerade/rechts), keine freie Winkel-/Kraftwahl und keine Animation.',
    basketball: 'Steuerung im Live: drei Wurf-Knöpfe (flach/mittel/steil), keine freie Wurfkurve und keine Animation.',
    blocks: 'Steuerung im Live: Knöpfe für Bewegen, Drehen und Fallen lassen. Eine Brett-Anzeige gibt es im Live aktuell nicht – die Vorschau unten zeigt nur, wie das Spielfeld gedacht ist.',
    maumau: 'Ehrlich: Die Wunschfarbe nach einem Buben ist im Live noch nicht wählbar, es gilt dann ♥.',
    stack: 'Ehrlich: Die Wunschfarbe nach einer Wild-Karte ist im Live noch nicht wählbar, es gilt dann Rot.',
    wheel: 'Nur der Host dreht das Rad, Gäste sehen das Ergebnis.',
    vote: 'Ehrlich: Es gibt kein Auflösen und keinen Gewinner, die Stimmen zählen live sichtbar.',
    slot: 'Nur Spielpunkte, kein Echtgeld und kein Gewinn.',
    fishing: 'Ehrlich: Ein Biss-Signal in der Anzeige fehlt im Live noch, das Zeitfenster muss geraten werden.',
    flappy: 'Ehrlich: Das Spiel läuft nur weiter, wenn der Host „weiterlaufen lassen“ tippt.',
    snake: 'Ehrlich: Button-Steuerung ohne Spielfeld-Grafik im Live, die Position steht als Feldnummer da.',
    labyrinth: 'Ehrlich: Button-Steuerung, die Position steht im Live als Feldnummer da.',
    racing: 'Ehrlich: Die Strecke steht im Live als Zahl da, es gibt keine Renn-Grafik.'
  };

  // 341: Synonyme für die Suche (nur durchsuchbar, werden nicht als
  // Spielname angezeigt): Wer „Tetris“ oder „Mensch ärgere dich
  // nicht“ sucht, meint das Flivanto-Spiel daneben.
  var ALIASES = {
    ludo: 'mensch aergere dich nicht',
    blocks: 'tetris',
    connect4: 'vier in einer reihe',
    tictactoe: 'drei gewinnt kreuz kreis',
    stack: 'uno stapel',
    rps: 'schnick schnack schnuck',
    wheel: 'rad drehen',
    slot: 'spielautomat einarmiger bandit',
    snake: 'schlange',
    flappy: 'fliegen vogel',
    labyrinth: 'maze irrgarten',
    fishing: 'angeln fisch',
    billiard: 'pool',
    bowling: 'kegeln pins',
    darts: 'pfeile scheibe',
    minigolf: 'golf',
    racing: 'auto rennen',
    basketball: 'korb werfen',
    hangman: 'galgenmaennchen wort raten',
    sudoku: 'zahlenraetsel',
    crossword: 'raetsel woerter',
    memory: 'paare karten merken',
    guess: 'zahl raten',
    heart: 'herzen tippen',
    dice: 'wuerfel',
    kniffel: 'wuerfel',
    penalty: 'elfmeter fussball',
    footballquiz: 'fussball',
    citycountry: 'stadt land fluss',
    battleship: 'flotte schiffe',
    mill: 'muehle',
    chess: 'schachbrett koenig'
  };

  // Vorschauen (74-76, Domino/Kniffel): reine Anzeige, kein Spielstand.
  function board8(kind) {
    var back = ['♜', '♞', '♝', '♛', '♚', '♝', '♞', '♜'];
    var backW = ['♖', '♘', '♗', '♕', '♔', '♗', '♘', '♖'];
    var cells = '';
    for (var r = 0; r < 8; r++) for (var c = 0; c < 8; c++) {
      var dark = (r + c) % 2 === 1, label = '';
      if (kind === 'chess') {
        if (r === 0) label = back[c]; else if (r === 1) label = '♟';
        else if (r === 6) label = '♙'; else if (r === 7) label = backW[c];
      } else if (dark && r < 3) label = '⚫';
      else if (dark && r > 4) label = '⚪';
      cells += '<span class="pv-cell' + (dark ? ' dark' : '') + '">' + label + '</span>';
    }
    return '<div class="pv-board" aria-hidden="true">' + cells + '</div>';
  }
  function millPlan() {
    // 24 Punkte in der Reihenfolge des Servers (0-2 außen oben usw.).
    var pts = [[10,10],[100,10],[190,10],[40,40],[100,40],[160,40],[70,70],[100,70],[130,70],
      [10,100],[40,100],[70,100],[130,100],[160,100],[190,100],[70,130],[100,130],[130,130],
      [40,160],[100,160],[160,160],[10,190],[100,190],[190,190]];
    var lines = [[0,2],[3,5],[6,8],[9,11],[12,14],[15,17],[18,20],[21,23],
      [0,21],[3,18],[6,15],[1,7],[16,22],[8,17],[5,20],[2,23]];
    var s = '<svg class="pv-svg" viewBox="0 0 200 200" aria-hidden="true">';
    lines.forEach(function (l) {
      s += '<line x1="' + pts[l[0]][0] + '" y1="' + pts[l[0]][1] + '" x2="' + pts[l[1]][0] + '" y2="' + pts[l[1]][1] + '"/>';
    });
    pts.forEach(function (p) { s += '<circle cx="' + p[0] + '" cy="' + p[1] + '" r="5"/>'; });
    return s + '</svg>';
  }
  function blocksPreview() {
    var filled = { 62: '#ff2e88', 63: '#ff2e88', 64: '#22c8ff', 65: '#22c8ff', 66: '#ffd60a',
      70: '#7b2bff', 71: '#7b2bff', 72: '#ff2e88', 73: '#22c8ff', 74: '#22c8ff', 75: '#ffd60a', 76: '#2ee66b', 77: '#2ee66b' };
    var fall = { 13: '#ffd60a', 21: '#ffd60a', 22: '#ffd60a', 23: '#ffd60a' }; // T-Stein
    var cells = '';
    for (var i = 0; i < 80; i++) {
      var col = filled[i] || fall[i];
      cells += '<span class="pv-block"' + (col ? ' style="background:' + col + '"' : '') + '></span>';
    }
    return '<div class="pv-blocks" aria-hidden="true">' + cells + '</div>';
  }
  var PREVIEWS = {
    chess: function () { return board8('chess'); },
    checkers: function () { return board8('checkers'); },
    mill: millPlan,
    blocks: blocksPreview,
    domino: function () {
      return '<div class="pv-row" aria-hidden="true"><span class="pv-end">◀ links</span>' +
        '<span class="pv-tile">3 | 5</span><span class="pv-tile">5 | 5</span><span class="pv-tile">5 | 2</span>' +
        '<span class="pv-end">rechts ▶</span></div>';
    },
    kniffel: function () {
      return '<div class="pv-row" aria-hidden="true">' +
        ['⚀', '⚂', '⚂', '⚄', '⚅'].map(function (d, i) {
          return '<span class="pv-die' + (i === 1 || i === 2 ? ' kept' : '') + '">' + d + '</span>';
        }).join('') + '</div><p class="pv-cap">Beispiel: Die beiden grün markierten ⚂ sind behalten – im Live tippst du die Würfel dafür einfach an.</p>';
    },
    billiard: function () {
      return '<svg class="pv-svg wide" viewBox="0 0 300 150" aria-hidden="true"><rect x="8" y="8" width="284" height="134" rx="14" class="pv-table"/>' +
        [[20,20],[150,16],[280,20],[20,130],[150,134],[280,130]].map(function (p) {
          return '<circle cx="' + p[0] + '" cy="' + p[1] + '" r="9" class="pv-pocket"/>';
        }).join('') +
        '<circle cx="80" cy="75" r="10" fill="#fff"/><circle cx="205" cy="60" r="10" fill="#ffd60a"/>' +
        '<circle cx="228" cy="75" r="10" fill="#ff2e88"/><circle cx="205" cy="92" r="10" fill="#2255ff"/></svg>';
    },
    bowling: function () {
      var pins = [[150,22],[132,48],[168,48],[114,74],[150,74],[186,74],[96,100],[132,100],[168,100],[204,100]];
      return '<svg class="pv-svg wide" viewBox="0 0 300 150" aria-hidden="true"><rect x="60" y="6" width="180" height="138" rx="10" class="pv-lane"/>' +
        pins.map(function (p) { return '<circle cx="' + p[0] + '" cy="' + p[1] + '" r="11" fill="#fff"/><circle cx="' + p[0] + '" cy="' + (p[1] - 4) + '" r="4" fill="#ff2e88"/>'; }).join('') +
        '<circle cx="150" cy="134" r="12" fill="#7b2bff"/></svg>';
    },
    darts: function () {
      return '<svg class="pv-svg" viewBox="0 0 200 200" aria-hidden="true">' +
        [[92,'#12082e'],[72,'#fff'],[52,'#12082e'],[34,'#2ee66b'],[18,'#ff2e88']].map(function (r) {
          return '<circle cx="100" cy="100" r="' + r[0] + '" fill="' + r[1] + '"/>';
        }).join('') + '</svg>';
    },
    minigolf: function () {
      return '<svg class="pv-svg wide" viewBox="0 0 300 150" aria-hidden="true"><rect x="8" y="8" width="284" height="134" rx="40" class="pv-green"/>' +
        '<path d="M40 115 Q150 20 255 60" fill="none" stroke="#ffffff88" stroke-width="3" stroke-dasharray="7 7"/>' +
        '<circle cx="40" cy="115" r="9" fill="#fff"/><circle cx="255" cy="60" r="11" fill="#07031a"/>' +
        '<line x1="255" y1="60" x2="255" y2="18" stroke="#fff" stroke-width="3"/><path d="M255 18 l26 8 l-26 8 z" fill="#ff2e88"/></svg>';
    },
    basketball: function () {
      return '<svg class="pv-svg wide" viewBox="0 0 300 150" aria-hidden="true">' +
        '<path d="M45 120 Q150 5 238 62" fill="none" stroke="#ffffff88" stroke-width="3" stroke-dasharray="7 7"/>' +
        '<circle cx="45" cy="120" r="14" fill="#ff8a00"/><rect x="222" y="28" width="52" height="36" fill="none" stroke="#fff" stroke-width="4"/>' +
        '<ellipse cx="240" cy="72" rx="20" ry="6" fill="none" stroke="#ff2e88" stroke-width="5"/>' +
        '<path d="M224 74 l6 30 M240 78 v28 M256 74 l-6 30" stroke="#ffffffaa" stroke-width="2" fill="none"/></svg>';
    },
    // 178: Weitere Vorschauen (reine Beispiele, kein Spielstand).
    tictactoe: function () {
      var marks = ['✕', '', '◯', '', '✕', '', '◯', '', ''];
      return '<div class="pv-ttt" aria-hidden="true">' + marks.map(function (m) {
        return '<span class="pv-ttt-cell">' + m + '</span>';
      }).join('') + '</div><p class="pv-cap">Beispiel: Drei ✕ oder ◯ in einer Reihe gewinnen – waagerecht, senkrecht oder diagonal.</p>';
    },
    connect4: function () {
      var cells = '';
      for (var r = 0; r < 6; r++) for (var c = 0; c < 7; c++) {
        var cls = '';
        if (r === 5 && c < 3) cls = ' red';
        else if (r === 5 && c === 3) cls = ' yellow';
        else if (r === 4 && c === 1) cls = ' yellow';
        else if (r === 4 && c === 2) cls = ' red';
        cells += '<span class="pv-c4-cell' + cls + '"></span>';
      }
      return '<div class="pv-c4" aria-hidden="true">' + cells + '</div>' +
        '<p class="pv-cap">Beispiel: Steine fallen in die Spalten – vier gleiche in einer Reihe gewinnen.</p>';
    },
    memory: function () {
      var cards = ['🍓', '?', '🚀', '?', '?', '🍓', '?', '🚀'];
      return '<div class="pv-memory" aria-hidden="true">' + cards.map(function (m) {
        return '<span class="pv-mem-card' + (m === '?' ? ' down' : '') + '">' + m + '</span>';
      }).join('') + '</div><p class="pv-cap">Beispiel: Zwei gleiche Karten aufdecken gibt das Paar – die ?-Karten sind noch verdeckt.</p>';
    },
    bingo: function () {
      var nums = [3, 17, 32, 48, 63, 9, 22, 38, 51, 70, 5, 19, '★', 55, 66,
        12, 27, 41, 59, 74, 7, 24, 35, 46, 68];
      var marked = { 0: 1, 6: 1, 12: 1, 18: 1, 24: 1 };
      return '<div class="pv-bingo" aria-hidden="true">' + nums.map(function (n, i) {
        return '<span class="pv-bingo-cell' + (marked[i] ? ' marked' : '') + '">' + n + '</span>';
      }).join('') + '</div><p class="pv-cap">Beispielkarte: Volle Reihe markiert (hier diagonal) = Bingo rufen.</p>';
    },
    // 228: Weitere Vorschauen (reine Beispiele, kein Spielstand).
    battleship: function () {
      var hits = { 12: '💥', 13: '💥', 14: '🚢', 27: '•', 41: '•', 55: '🚢', 63: '•' };
      var cells = '';
      for (var i = 0; i < 64; i++)
        cells += '<span class="pv-sea-cell">' + (hits[i] || '') + '</span>';
      return '<div class="pv-sea" aria-hidden="true">' + cells + '</div>' +
        '<p class="pv-cap">Beispiel: 💥 = Treffer, • = daneben. Alle gegnerischen Schiffe versenken gewinnt.</p>';
    },
    sudoku: function () {
      var rows = ['530070000', '600195000', '098000060', '800060003', '400803001',
        '700020006', '060000280', '000419005', '000080079'];
      var cells = '';
      rows.forEach(function (row, r) {
        row.split('').forEach(function (ch, c) {
          var edge = (c % 3 === 2 && c < 8 ? ' vr' : '') + (r % 3 === 2 && r < 8 ? ' hb' : '');
          cells += '<span class="pv-sudoku-cell' + edge + '">' + (ch === '0' ? '' : ch) + '</span>';
        });
      });
      return '<div class="pv-sudoku" aria-hidden="true">' + cells + '</div>' +
        '<p class="pv-cap">Beispiel-Rätsel: Jede Zahl 1–9 kommt in Reihe, Spalte und 3×3-Block nur einmal vor.</p>';
    },
    hangman: function () {
      return '<div class="pv-row" aria-hidden="true">' +
        ['F', 'L', '_', 'V', '_', 'N', 'T', 'O'].map(function (ch) {
          return '<span class="pv-letter">' + ch + '</span>';
        }).join('') + '</div><p class="pv-cap">Beispiel: Buchstaben raten, bis das Wort komplett ist – hier fehlen noch zwei.</p>';
    },
    penalty: function () {
      return '<svg class="pv-svg wide" viewBox="0 0 300 150" aria-hidden="true">' +
        '<rect x="30" y="18" width="240" height="104" fill="none" stroke="#fff" stroke-width="5"/>' +
        '<path d="M30 50 H270 M30 88 H270 M110 18 V122 M190 18 V122" stroke="#ffffff55" stroke-width="2"/>' +
        '<circle cx="150" cy="70" r="13" fill="#fff"/><circle cx="150" cy="70" r="5" fill="#07031a"/>' +
        '<circle cx="52" cy="34" r="9" fill="none" stroke="#ffd60a" stroke-width="4"/></svg>' +
        '<p class="pv-cap">Beispiel: Eine Ecke wählen (gelb markiert) und den Elfmeter verwandeln.</p>';
    },
    // 346: Weitere Vorschauen (reine Beispiele, kein Spielstand).
    ludo: function () {
      return '<div class="pv-row" aria-hidden="true"><span class="pv-die">⚅</span>' +
        '<span class="pv-figure red">♟</span><span class="pv-figure blue">♟</span>' +
        '<span class="pv-figure green">♟</span><span class="pv-figure yellow">♟</span>' +
        '<span class="pv-tile">🏠 Ziel</span></div>' +
        '<p class="pv-cap">Beispiel: Mit einer 6 darf eine Figur raus – alle eigenen Figuren ins Ziel bringen gewinnt.</p>';
    },
    rps: function () {
      return '<div class="pv-row" aria-hidden="true"><span class="pv-tile">✊ Stein</span>' +
        '<span class="pv-tile">✌️ Schere</span><span class="pv-tile">✋ Papier</span></div>' +
        '<p class="pv-cap">Beispiel: Stein schlägt Schere, Schere schlägt Papier, Papier schlägt Stein.</p>';
    },
    wheel: function () {
      return '<div class="pv-wheel" aria-hidden="true"><span>🎡</span></div>' +
        '<p class="pv-cap">Beispiel: Nur der Host dreht das Glücksrad im Live, das Ergebnis gibt Punkte.</p>';
    },
    guess: function () {
      return '<div class="pv-row" aria-hidden="true"><span class="pv-tile">1</span>' +
        '<span class="pv-tile">25</span><span class="pv-tile">?</span>' +
        '<span class="pv-tile">75</span><span class="pv-tile">100</span></div>' +
        '<p class="pv-cap">Beispiel: Eine Zahl von 1 bis 100 raten – die Hinweise im Live helfen, sie einzugrenzen.</p>';
    },
    // 424: Weitere Vorschauen (reine Beispiele, kein Spielstand).
    dice: function () {
      return '<div class="pv-row" aria-hidden="true"><span class="pv-die">⚄</span>' +
        '<span class="pv-end">gegen</span><span class="pv-die">⚂</span></div>' +
        '<p class="pv-cap">Beispiel: Alle würfeln im Live, die höchste Zahl gewinnt die Runde.</p>';
    },
    coin: function () {
      return '<div class="pv-row" aria-hidden="true"><span class="pv-tile">🪙 Kopf</span>' +
        '<span class="pv-tile">🪙 Zahl</span></div>' +
        '<p class="pv-cap">Beispiel: Erst Kopf oder Zahl wählen, dann wird die Münze im Live geworfen.</p>';
    },
    maumau: function () {
      return '<div class="pv-row" aria-hidden="true"><span class="pv-card red">♥ 7</span>' +
        '<span class="pv-card">♠ Bube</span><span class="pv-card red">♦ 7</span></div>' +
        '<p class="pv-cap">Beispiel: Passende Farbe oder Zahl legen – auf ♥ 7 passt zum Beispiel ♦ 7.</p>';
    },
    snake: function () {
      var marks = { 9: '🍎', 17: '🟢', 18: '🟢', 19: '🐍' };
      var cells = '';
      for (var i = 0; i < 40; i++)
        cells += '<span class="pv-snake-cell">' + (marks[i] || '') + '</span>';
      return '<div class="pv-snake" aria-hidden="true">' + cells + '</div>' +
        '<p class="pv-cap">Beispiel: Schlange zum Apfel steuern. Ehrlich: Im Live gibt es dafür Knöpfe und die Feldnummer, keine Spielfeld-Grafik wie hier.</p>';
    },
    // 629: Weitere Vorschauen (reine Beispiele, kein Spielstand).
    color: function () {
      return '<div class="pv-row" aria-hidden="true"><span class="pv-tile pv-colorword" style="color:#3b82f6">Rot</span></div>' +
        '<p class="pv-cap">Beispiel: Das Wort heißt „Rot“, die Schrift ist aber blau – richtig ist die Schriftfarbe: Blau.</p>';
    },
    citycountry: function () {
      return '<div class="pv-row" aria-hidden="true"><span class="pv-tile">Buchstabe: B</span>' +
        '<span class="pv-tile">Stadt</span><span class="pv-tile">Land</span><span class="pv-tile">Fluss</span></div>' +
        '<p class="pv-cap">Beispiel: Zu einem Buchstaben Stadt, Land, Fluss, Tier und Beruf eintragen – im Raum steht der Buchstabe oben.</p>';
    },
    stack: function () {
      return '<div class="pv-row" aria-hidden="true"><span class="pv-card red">Rot 5</span>' +
        '<span class="pv-card">Blau 5</span><span class="pv-card">Wild Farbwahl</span></div>' +
        '<p class="pv-cap">Beispiel: Passende Farbe oder Zahl legen – auf Rot 5 passt Blau 5, Wild geht immer und wünscht eine Farbe.</p>';
    },
    reaction: function () {
      return '<div class="pv-row" aria-hidden="true"><span class="pv-tile">Warte …</span>' +
        '<span class="pv-tile pv-go">GO!</span></div>' +
        '<p class="pv-cap">Beispiel: Erst bei GO tippen – zu früh zählt nicht, am schnellsten nach GO gewinnt.</p>';
    }
  };

  var games = Array.isArray(window.FLIVANTO_LIVE_GAMES) ? window.FLIVANTO_LIVE_GAMES : [];
  // 221: Nicht nur zählen – Duplikate, fehlende Regeln, kaputte
  // Spielerzahlen oder unbekannte Kategorien sind auch ein kaputter
  // Katalog und zeigen den ehrlichen Fehlerzustand statt kaputter Karten.
  function validateCatalog(list) {
    if (!Array.isArray(list) || list.length !== 57) return false;
    var seen = {};
    return list.every(function (g) {
      if (!g || typeof g.type !== 'string' || !g.type || seen[g.type]) return false;
      seen[g.type] = true;
      return typeof g.title === 'string' && !!g.title &&
        typeof g.icon === 'string' && !!g.icon &&
        Number.isInteger(g.min) && Number.isInteger(g.max) &&
        g.min >= 2 && g.max >= g.min && g.max <= 20 &&
        !!CAT_LABEL[g.category] && !!RULES[g.type];
    });
  }
  var catalogOk = validateCatalog(games);
  var cat = 'all', size = 'all', sortMode = 'catalog', favOnly = false;
  var players = 0; // 343: genaue Spielerzahl, 0 = egal
  var currentList = [], currentDetail = null;

  // 173: Spielerzahl-Filter nach echter Maximalzahl aus dem Katalog.
  var SIZES = [
    ['all', 'Alle Größen', function () { return true; }],
    ['duo', 'Zu zweit', function (g) { return g.max === 2; }],
    ['small', 'Bis 8 Spieler', function (g) { return g.max <= 8; }],
    ['big', 'Große Runde bis 20', function (g) { return g.max === 20; }]
  ];

  function $(id) { return document.getElementById(id); }
  function esc(v) {
    return String(v == null ? '' : v).replace(/[&<>"']/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
    });
  }
  function norm(v) {
    // 222: Mühle = Muehle = Muhle. Umlaute erst ausschreiben, dann
    // ae/oe/ue auf a/o/u falten, damit alle Schreibweisen gleich sind.
    return String(v || '').toLowerCase()
      .replace(/ä/g, 'ae').replace(/ö/g, 'oe').replace(/ü/g, 'ue')
      .normalize('NFD').replace(/[\u0300-\u036f]/g, '')
      .replace(/ß/g, 'ss').replace(/ae/g, 'a').replace(/oe/g, 'o').replace(/ue/g, 'u')
      // 341: Satzzeichen sind egal („Schach,“ oder „Stadt-Land-Fluss“
      // findet dasselbe wie ohne Zeichen), Wörter bleiben getrennt.
      .replace(/[^a-z0-9]+/g, ' ');
  }
  // 171: Mehrwort-Suche – jedes Wort muss vorkommen, Reihenfolge egal
  // (vorher musste die ganze Phrase exakt im Text stehen).
  function matchesQuery(hay, q) {
    var h = norm(hay);
    return norm(q).split(/\s+/).filter(Boolean)
      .every(function (t) { return h.includes(t); });
  }
  // 171-174: Reine Filter-/Sortier-Logik (auch für den Test exportiert).
  function filterGames(list, opt) {
    var sizeFn = (SIZES.find(function (s) { return s[0] === opt.size; }) || SIZES[0])[2];
    var out = list.filter(function (g) {
      // 222: Auch ehrliche Einschränkung + ID durchsuchbar
      // (z. B. „schach rochade“ oder „kniffel behalten“).
      // 341: Dazu Synonyme („Tetris“ findet Flivanto-Blöcke).
      var hay = g.title + ' ' + g.type + ' ' + (CAT_LABEL[g.category] || '') + ' ' +
        (RULES[g.type] || '') + ' ' + (NOTES[g.type] || '') + ' ' + (ALIASES[g.type] || '');
      return (opt.cat === 'all' || g.category === opt.cat) && sizeFn(g) &&
        // 343: „Wir sind N“ – nur Spiele, die mit N Spielern gehen.
        (!opt.players || (g.min <= opt.players && opt.players <= g.max)) &&
        (!opt.favOnly || opt.favs.indexOf(g.type) >= 0) &&
        matchesQuery(hay, opt.q || '');
    });
    if (opt.sort === 'name')
      out.sort(function (a, b) { return a.title.localeCompare(b.title, 'de'); });
    else if (opt.sort === 'maxdesc' || opt.sort === 'maxasc')
      out.sort(function (a, b) {
        var d = opt.sort === 'maxdesc' ? b.max - a.max : a.max - b.max;
        return d || a.title.localeCompare(b.title, 'de');
      });
    else if (opt.sort === 'favfirst')
      // 344: Favoriten zuerst, darin bleibt die Katalog-Reihenfolge.
      out.sort(function (a, b) {
        return (opt.favs.indexOf(b.type) >= 0) - (opt.favs.indexOf(a.type) >= 0);
      });
    else if (opt.q && norm(opt.q).trim()) {
      // 342: Bei aktiver Suche (und Katalog-Sortierung) stehen die
      // besten Treffer oben: Titel-Treffer vor Regel-Treffern.
      var tokens = norm(opt.q).split(/\s+/).filter(Boolean);
      var score = function (g) {
        var title = norm(g.title), rule = norm((RULES[g.type] || '') + ' ' + (NOTES[g.type] || ''));
        var s = 0;
        tokens.forEach(function (t) {
          if (title.indexOf(t) === 0) s += 15;
          else if (title.includes(t)) s += 10;
          else if (norm(CAT_LABEL[g.category] || '').includes(t)) s += 3;
          else if (rule.includes(t)) s += 1;
        });
        return s;
      };
      out.sort(function (a, b) { return score(b) - score(a); });
    }
    return out;
  }
  window.FLIVANTO_GAMES_ROOM = { norm: norm, matchesQuery: matchesQuery, filterGames: filterGames };

  function go(msg, path) {
    if (parent !== window) parent.postMessage(msg, location.origin);
    else location.href = path;
  }
  // 180: Direkt (ohne Shell) gleich in den Spiele-Tab des Live (#games,
  // den applyHash dort kennt). In der Shell geht nur die Nachricht –
  // die Shell kennt kein Hash-Ziel, das wird hier nicht vorgetäuscht.
  function goLive() { go('flivanto:open-live', '../live/index.html#games'); }
  function goHome() { go('flivanto:open-feed', '../feed/index.html'); }

  // 224: Deep-Link #spiel=<id> öffnet direkt die Detail-Ansicht und
  // steht im kopierten Text. Ungültige IDs werden ehrlich ignoriert.
  function parseGameHash(hash) {
    var m = /^#spiel=([a-z0-9]+)$/.exec(String(hash || ''));
    return m && games.some(function (g) { return g.type === m[1]; }) ? m[1] : null;
  }
  function setGameHash(type) {
    try {
      var base = location.href.split('#')[0];
      history.replaceState(null, '', type ? base + '#spiel=' + type : base);
    } catch (e) {}
  }
  window.FLIVANTO_GAMES_ROOM.validateCatalog = validateCatalog;
  window.FLIVANTO_GAMES_ROOM.parseGameHash = parseGameHash;
  window.FLIVANTO_GAMES_ROOM.aliases = ALIASES;
  window.FLIVANTO_GAMES_ROOM.previewTypes = Object.keys(PREVIEWS);
  // 421/423: Test-Haken, damit ein Skript alle 57 Spiele, ihre
  // Regeln und den Katalog-Zustand ehrlich nachprüfen kann.
  window.FLIVANTO_GAMES_ROOM.catalogOk = catalogOk;
  window.FLIVANTO_GAMES_ROOM.gameTypes = games.map(function (g) { return g.type; });
  window.FLIVANTO_GAMES_ROOM.ruleTypes = Object.keys(RULES);

  // 174: Favoriten nur auf diesem Gerät (localStorage, ehrlich gesagt).
  var FAV_KEY = 'flivanto-games-favorites';
  var favs = [];
  try {
    var stored = JSON.parse(localStorage.getItem(FAV_KEY) || '[]');
    if (Array.isArray(stored))
      // 223: Duplikate im Speicher zählen nicht doppelt.
      favs = stored.filter(function (t, i) {
        return stored.indexOf(t) === i &&
          games.some(function (g) { return g.type === t; });
      });
  } catch (e) { favs = []; }
  function isFav(type) { return favs.indexOf(type) >= 0; }
  function saveFavs() {
    try { localStorage.setItem(FAV_KEY, JSON.stringify(favs)); } catch (e) {}
  }
  var clearArm = false; // 345: Löschen erst nach zweitem Tipp
  function syncFavToggle() {
    var b = $('favToggle');
    b.textContent = (favOnly ? '⭐' : '☆') + ' Favoriten (' + favs.length + ')';
    b.setAttribute('aria-pressed', String(favOnly));
    b.classList.toggle('on', favOnly);
    var c = $('clearFavs');
    c.hidden = !favs.length;
    c.textContent = clearArm
      ? '⚠️ Wirklich alle ' + favs.length + ' Favoriten löschen? Nochmal tippen'
      : '🗑 Alle Favoriten löschen';
  }
  function toggleFav(type) {
    clearArm = false;
    if (isFav(type)) favs = favs.filter(function (t) { return t !== type; });
    else favs.push(type);
    saveFavs();
    syncFavToggle();
    if (favOnly && !isFav(type) && currentDetail === type) closeDetail(false);
    render();
    // 422: Entfernter Favorit in der Favoriten-Liste nimmt seinen
    // Knopf mit – Fokus ehrlich zum Favoriten-Schalter zurückholen
    // statt ihn auf der Seite zu verlieren.
    if (favOnly && !isFav(type) && currentDetail !== type &&
        document.activeElement === document.body) $('favToggle').focus();
    if (currentDetail === type) {
      var g = games.find(function (x) { return x.type === type; });
      if (g && !$('gameDetail').hidden) openDetail(g, 'detailFav', true);
    }
  }

  $('backHome').onclick = goHome;
  $('backHome2').onclick = goHome;
  $('reloadCatalog').onclick = function () { location.reload(); };
  // 226: Ein Reset für Leerzustand und Tools-Zeile.
  function resetFilters(focusSearch) {
    $('gameSearch').value = '';
    cat = 'all'; size = 'all'; sortMode = 'catalog'; favOnly = false;
    players = 0; clearArm = false;
    $('gameSort').value = 'catalog';
    $('playerCount').value = '0';
    syncChips(); syncSizeChips(); syncFavToggle();
    closeDetail(false);
    render();
    if (focusSearch) $('gameSearch').focus();
  }
  $('resetSearch').onclick = function () { resetFilters(true); };
  $('resetFilters').onclick = function () { resetFilters(false); };
  $('clearSearch').onclick = function () {
    $('gameSearch').value = '';
    closeDetail(false);
    render();
    $('gameSearch').focus();
  };
  $('favToggle').onclick = function () {
    favOnly = !favOnly;
    clearArm = false;
    syncFavToggle();
    closeDetail(false);
    render();
  };
  // 345: Alle Favoriten löschen – erster Tipp fragt ehrlich nach,
  // zweiter löscht wirklich (nur lokal, kein Konto betroffen).
  $('clearFavs').onclick = function () {
    if (!clearArm) { clearArm = true; syncFavToggle(); return; }
    clearArm = false;
    favs = [];
    favOnly = false;
    saveFavs();
    syncFavToggle();
    closeDetail(false);
    render();
  };
  // 343: Genaue Spielerzahl 2–20 (0 = egal).
  var playerSel = $('playerCount');
  playerSel.innerHTML = '<option value="0">egal</option>' +
    Array.from({ length: 19 }, function (_, i) {
      return '<option value="' + (i + 2) + '">' + (i + 2) + ' Spieler</option>';
    }).join('');
  playerSel.onchange = function () {
    players = Number(playerSel.value) || 0;
    closeDetail(false);
    render();
  };
  $('gameSort').onchange = function () {
    sortMode = $('gameSort').value;
    closeDetail(false);
    render();
  };

  // Kategorie-Chips mit echten Anzahlen aus dem Katalog.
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

  // 173: Spielerzahl-Chips, Anzahlen echt aus dem Katalog gerechnet.
  var sizeChips = $('sizeChips');
  sizeChips.innerHTML = SIZES.map(function (s) {
    var n = games.filter(s[2]).length;
    return '<button type="button" class="chip' + (s[0] === size ? ' on' : '') +
      '" data-size="' + s[0] + '" aria-pressed="' + (s[0] === size) + '"' +
      (catalogOk ? '' : ' disabled') + '>' + esc(s[1]) + ' (' + n + ')</button>';
  }).join('');
  function syncSizeChips() {
    sizeChips.querySelectorAll('[data-size]').forEach(function (x) {
      var on = x.dataset.size === size;
      x.classList.toggle('on', on);
      x.setAttribute('aria-pressed', String(on));
    });
  }
  sizeChips.querySelectorAll('[data-size]').forEach(function (b) {
    b.onclick = function () { size = b.dataset.size; syncSizeChips(); closeDetail(false); render(); };
  });

  // 349: Regeln vorlesen, nur wenn das Gerät es wirklich kann.
  var speaking = false;
  function canSpeak() {
    return typeof window !== 'undefined' && 'speechSynthesis' in window &&
      typeof SpeechSynthesisUtterance !== 'undefined';
  }
  function stopSpeak() {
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
  function closeDetail(returnFocus) {
    stopSpeak();
    var el = $('gameDetail');
    if (el.hidden) { currentDetail = null; syncDetailButtons(); return; }
    var type = currentDetail;
    el.hidden = true;
    el.innerHTML = '';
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
  function openDetail(g, focusId, noScroll) {
    stopSpeak(); // 349: Kein Weiterlesen des vorigen Spiels
    var el = $('gameDetail');
    currentDetail = g.type;
    setGameHash(g.type); // 224
    el.setAttribute('aria-label', 'Details zu ' + g.title);
    var preview = PREVIEWS[g.type] ? PREVIEWS[g.type]() : '';
    var idx = currentList.findIndex(function (x) { return x.type === g.type; });
    var prev = idx > 0 ? currentList[idx - 1] : null;
    var next = idx >= 0 && idx < currentList.length - 1 ? currentList[idx + 1] : null;
    // 347: Ähnliche Spiele = gleiche Kategorie, Katalog-Reihenfolge.
    var similar = games.filter(function (x) {
      return x.category === g.category && x.type !== g.type;
    }).slice(0, 4);
    el.innerHTML =
      '<button type="button" class="back" id="detailClose">✕ Schließen</button>' +
      '<p class="detail-ico" aria-hidden="true">' + esc(g.icon) + '</p>' +
      '<h2>' + esc(g.title) + '</h2>' +
      '<p class="meta">' + g.min + '–' + g.max + ' Spieler · ' + esc(CAT_LABEL[g.category] || g.category) + ' · Multiplayer im Live oder im Raum ohne Live' +
      // 425: Bei gewählter Spielerzahl ehrlich sagen, ob es passt
      // (Detail kann über „ähnliche Spiele“ auch außerhalb der
      // gefilterten Liste geöffnet werden).
      (players ? (g.min <= players && players <= g.max
        ? ' · ✓ geht mit ' + players + ' Spielern'
        : ' · ✕ geht nicht mit ' + players + ' Spielern') : '') +
      // 225: Echte Position in der aktuell gefilterten Liste.
      (idx >= 0 ? ' · Spiel ' + (idx + 1) + ' von ' + currentList.length + ' in dieser Liste' : '') + '</p>' +
      '<p class="rule"><strong>So geht’s:</strong> ' + esc(RULES[g.type] || 'Regel wird im Live erklärt.') + '</p>' +
      (preview ? '<div class="preview">' + preview + '</div>' : '') +
      (NOTES[g.type] ? '<p class="note">ℹ️ ' + esc(NOTES[g.type]) + '</p>' : '') +
      '<p class="note">👥 Zwei Wege: im Live (Host startet, Gäste spielen mit, Zuschauer sehen zu) oder ohne Stream im Spiele-Raum oben auf dieser Seite – Raum erstellen, Code teilen, andere treten bei. Fehlen Mitspieler, kann der Host KI-Mitspieler als Füller einschalten; die heißen z. B. 🤖 „Bot Tim“ oder „Bot Lisa“, klar als Bot erkennbar, keine Fake-Menschen. Ihren Platz kannst du übernehmen, Punkte und Spielstand bleiben. Zuschauer können im Raum zusehen und im Chat mitschreiben.</p>' +
      '<p class="note">🏆 Punkte gibt es nur echt im laufenden Spiel (Live oder Server-Raum) und nur, wenn das Spiel Punkte vergibt – die Abstimmung hat zum Beispiel keinen Gewinner. Hier in der Übersicht gibt es keine Rangliste und keine Punkte-Anzeige; der lokale KI-Test zählt nur auf diesem Gerät und speichert nichts.</p>' +
      '<p class="note">🔁 Revanche: Nach dem Spielende startet der Host dasselbe Spiel einfach neu – im Live aus dem Spiele-Bereich oder im Raum ohne Live, die anderen treten wieder bei.</p>' +
      '<div class="detailnav">' +
      '<button type="button" class="detailbtn" id="detailPrev"' + (prev ? '' : ' disabled') +
      ' aria-label="' + (prev ? 'Vorheriges Spiel: ' + esc(prev.title) : 'Kein vorheriges Spiel') + '">← Vorheriges</button>' +
      '<button type="button" class="detailbtn" id="detailFav" aria-pressed="' + isFav(g.type) + '">' +
      (isFav(g.type) ? '⭐ Favorit' : '☆ Als Favorit merken') + '</button>' +
      '<button type="button" class="detailbtn" id="detailNext"' + (next ? '' : ' disabled') +
      ' aria-label="' + (next ? 'Nächstes Spiel: ' + esc(next.title) : 'Kein nächstes Spiel') + '">Nächstes →</button></div>' +
      (similar.length
        ? '<p class="similar-label">Ähnliche Spiele (' + esc(CAT_LABEL[g.category] || g.category) + '):</p>' +
          '<div class="similar">' + similar.map(function (x) {
            return '<button type="button" class="detailbtn" data-similar="' + esc(x.type) + '"' +
              ' aria-label="Regeln und Details zu ' + esc(x.title) + '">' +
              esc(x.icon) + ' ' + esc(x.title) + (isFav(x.type) ? ' ⭐' : '') + '</button>';
          }).join('') + '</div>'
        : '') +
      // 349: Vorlesen nur anbieten, wenn das Gerät es kann.
      '<button type="button" class="detailbtn copybtn" id="detailSpeak"' +
      (canSpeak() ? '' : ' disabled') + '>' +
      (canSpeak() ? '🔊 Regeln vorlesen' : '🔊 Vorlesen geht auf diesem Gerät nicht') + '</button>' +
      '<button type="button" class="detailbtn copybtn" id="detailCopy">📋 Regeln kopieren / teilen</button>' +
      '<button type="button" class="detailbtn copybtn" id="detailLink">🔗 Link zu diesem Spiel teilen</button>' +
      '<button type="button" class="detailbtn copybtn" id="detailRoom">🎮 Ohne Live: Raum für dieses Spiel</button>' +
      '<p class="copymsg" id="detailCopyMsg" role="status" aria-live="polite"></p>' +
      '<button type="button" class="livebtn" id="detailLive" aria-label="' + esc(g.title) +
      ' im Live spielen: ' + g.min + ' bis ' + g.max + ' Spieler">Im Live spielen →</button>';
    el.hidden = false;
    $('detailClose').onclick = function () { closeDetail(true); };
    if (prev) $('detailPrev').onclick = function () { openDetail(prev, 'detailPrev'); };
    if (next) $('detailNext').onclick = function () { openDetail(next, 'detailNext'); };
    $('detailFav').onclick = function () { toggleFav(g.type); };
    $('detailLive').onclick = goLive;
    $('detailRoom').onclick = function () { setupRoomFor(g.type); };
    el.querySelectorAll('[data-similar]').forEach(function (b) {
      b.onclick = function () {
        var x = games.find(function (y) { return y.type === b.dataset.similar; });
        if (x) openDetail(x);
      };
    });
    syncDetailButtons(); // 348
    // 349: Vorlesen starten/stoppen, deutscher Text aus Regel+Note.
    $('detailSpeak').onclick = function () {
      var btn = $('detailSpeak');
      if (speaking) { stopSpeak(); btn.textContent = '🔊 Regeln vorlesen'; return; }
      if (!canSpeak()) return;
      var u = new SpeechSynthesisUtterance(
        g.title + '. So geht’s: ' + (RULES[g.type] || '') +
        (NOTES[g.type] ? ' ' + NOTES[g.type] : '') +
        ' Gespielt wird im Live oder im Raum ohne Live, auf Wunsch mit Bots wie Bot Tim, deren Platz du übernehmen kannst.');
      u.lang = 'de-DE';
      u.onend = u.onerror = function () {
        speaking = false;
        if (currentDetail === g.type) btn.textContent = '🔊 Regeln vorlesen';
      };
      speaking = true;
      btn.textContent = '⏹ Vorlesen stoppen';
      window.speechSynthesis.speak(u);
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
      if (navigator.clipboard && navigator.clipboard.writeText) {
        await navigator.clipboard.writeText(value); return true;
      }
      var ta = document.createElement('textarea');
      ta.value = value; ta.setAttribute('readonly', '');
      ta.style.position = 'fixed'; ta.style.opacity = '0';
      document.body.appendChild(ta); ta.select();
      var ok = false;
      try { ok = document.execCommand('copy'); } catch (e) {}
      ta.remove();
      return ok;
    }
    async function shareOrCopy(btn, label, text, url) {
      var msg = $('detailCopyMsg');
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
        btn.textContent = '✓ Kopiert';
        msg.textContent = '';
        setTimeout(function () { btn.textContent = label; }, 2000);
      } catch (e) {
        msg.textContent = 'Kopieren ging auf diesem Gerät nicht – Text oben markieren oder Link aus der Adresszeile nehmen.';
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
    if (!noScroll) {
      var reduced = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      el.scrollIntoView({ behavior: reduced ? 'auto' : 'smooth', block: 'start' });
    }
    var focusEl = $(focusId || 'detailClose');
    if (focusEl && focusEl.disabled) focusEl = $('detailClose');
    if (focusEl) focusEl.focus({ preventScroll: true });
  }
  // 175+225: Escape schließt, ←/→ blättert im Detail (außer beim Tippen).
  document.addEventListener('keydown', function (e) {
    if ($('gameDetail').hidden) return;
    var t = e.target;
    if (t && (t.tagName === 'INPUT' || t.tagName === 'SELECT' || t.tagName === 'TEXTAREA')) return;
    if (e.key === 'Escape') { closeDetail(true); return; }
    if (e.key !== 'ArrowLeft' && e.key !== 'ArrowRight') return;
    var idx = currentList.findIndex(function (x) { return x.type === currentDetail; });
    if (idx < 0) return; // 348: Detail außerhalb der Liste (ähnliche Spiele)
    var target = currentList[idx + (e.key === 'ArrowRight' ? 1 : -1)];
    if (target) openDetail(target, e.key === 'ArrowRight' ? 'detailNext' : 'detailPrev');
  });

  function render() {
    var q = $('gameSearch').value.trim();
    $('clearSearch').hidden = !q;
    // 430: Kaputter Katalog = keine Karten (vorher standen trotz
    // Warnung spielbar wirkende Karten da).
    currentList = catalogOk ? filterGames(games, {
      q: q, cat: cat, size: size, sort: sortMode, favOnly: favOnly, favs: favs,
      players: players
    }) : [];
    var list = currentList;
    $('gameCount').textContent = catalogOk
      ? list.length + ' von 57 Spielen · Multiplayer im Live oder Raum ohne Live (KI-Füller möglich, klar gekennzeichnet)'
      : '⚠️ Spiele-Katalog unvollständig geladen (' + games.length + ' von 57) – Seite neu laden.';
    // 226: Aktive Filter ehrlich zählen + Reset direkt in den Tools
    // (vorher gab es Reset nur im Leerzustand).
    var activeNames = [];
    if (q) activeNames.push('Suche „' + q + '“');
    if (cat !== 'all') activeNames.push('Kategorie ' + (CAT_LABEL[cat] || cat));
    if (size !== 'all') activeNames.push((SIZES.find(function (x) { return x[0] === size; }) || [])[1] || size);
    if (players) activeNames.push('Wir sind ' + players);
    if (favOnly) activeNames.push('nur Favoriten');
    if (sortMode !== 'catalog') activeNames.push('Sortierung');
    var active = activeNames.length;
    $('activeFilters').textContent = catalogOk && active
      ? 'Aktiv: ' + activeNames.join(' · ') + ' – ' + list.length + ' von 57 Spielen sichtbar.'
      : '';
    $('resetFilters').hidden = !catalogOk || !active;
    $('gameEmpty').hidden = list.length > 0;
    // 177: Bei kaputtem Katalog ehrlich neu laden anbieten statt
    // eines Reset-Knopfs, der nichts reparieren kann.
    $('reloadCatalog').hidden = catalogOk;
    $('resetSearch').hidden = !catalogOk;
    $('emptyText').textContent = !catalogOk
      ? 'Der Spiele-Katalog konnte nicht vollständig geladen werden.'
      : favOnly && !favs.length
        ? 'Noch keine Favoriten. Tippe bei einem Spiel auf ☆, dann steht es hier.'
        : 'Kein Spiel gefunden. Suche, Kategorie oder Filter ändern.';
    $('gameGrid').innerHTML = list.map(function (g) {
      return '<article class="game">' +
        '<button type="button" class="favbtn" data-fav="' + esc(g.type) + '"' +
        ' aria-pressed="' + isFav(g.type) + '" aria-label="' + esc(g.title) +
        (isFav(g.type) ? ' aus Favoriten entfernen' : ' als Favorit merken') + '">' +
        (isFav(g.type) ? '⭐' : '☆') + '</button>' +
        '<span class="ico" aria-hidden="true">' + esc(g.icon) + '</span>' +
        '<span class="h">' + esc(g.title) + '</span>' +
        '<span class="meta">' + g.min + '–' + g.max + ' Spieler · ' +
        esc(CAT_LABEL[g.category] || g.category) + '</span>' +
        '<span class="rule">' + esc(RULES[g.type] || '') + '</span>' +
        // 425: Passt-Hinweis bei gewählter Spielerzahl, Duo-Hinweis sonst.
        (players ? '<span class="fit">✓ Geht mit ' + players + ' Spielern</span>'
          : g.max === 2 ? '<span class="fit">👥 Nur zu zweit</span>' : '') +
        '<span class="cardbtns">' +
        '<button type="button" class="detailbtn" data-detail="' + esc(g.type) + '"' +
        ' aria-controls="gameDetail" aria-expanded="' + (currentDetail === g.type) +
        '" aria-label="Regeln und Details zu ' + esc(g.title) + '">Regeln</button>' +
        '<button type="button" class="playbtn" data-game="' + esc(g.type) + '"' +
        ' aria-label="' + esc(g.title) + ' im Live spielen: ' + g.min + ' bis ' + g.max + ' Spieler">' +
        'Im Live spielen →</button>' +
        '<button type="button" class="detailbtn" data-room="' + esc(g.type) + '"' +
        ' aria-label="Raum ohne Live für ' + esc(g.title) + ' erstellen oder beitreten">🎮 Raum ohne Live</button></span></article>';
    }).join('');
    $('gameGrid').querySelectorAll('[data-game]').forEach(function (b) {
      b.onclick = goLive;
    });
    $('gameGrid').querySelectorAll('[data-detail]').forEach(function (b) {
      b.onclick = function () {
        var g = games.find(function (x) { return x.type === b.dataset.detail; });
        if (g) openDetail(g);
      };
    });
    $('gameGrid').querySelectorAll('[data-fav]').forEach(function (b) {
      b.onclick = function () { toggleFav(b.dataset.fav); };
    });
    $('gameGrid').querySelectorAll('[data-room]').forEach(function (b) {
      b.onclick = function () { setupRoomFor(b.dataset.room); };
    });
  }
  $('gameSearch').addEventListener('input', function () { closeDetail(false); render(); });
  $('gameSearch').addEventListener('keydown', function (e) {
    if (e.key === 'Escape' && $('gameSearch').value) {
      $('gameSearch').value = '';
      closeDetail(false);
      render();
    }
  });

  // 177: Ohne vollständigen Katalog keine toten Filter-Knöpfe.
  if (!catalogOk) {
    $('gameSearch').disabled = true;
    $('gameSort').disabled = true;
    $('favToggle').disabled = true;
    $('playerCount').disabled = true;
    $('clearFavs').disabled = true;
  }
  syncFavToggle();
  render();
  // 224: Mit #spiel=<id> direkt in die Detail-Ansicht (nur gültige ID).
  if (catalogOk) {
    var startType = parseGameHash(location.hash);
    if (startType) {
      var startGame = games.find(function (g) { return g.type === startType; });
      if (startGame) openDetail(startGame, 'detailClose', true);
    }
    // 348: Hash-Wechsel (Zurück/Vor, Link antippen) öffnet/schließt
    // das Detail passend, statt den alten Stand stehen zu lassen.
    if (window.addEventListener) window.addEventListener('hashchange', function () {
      var type = parseGameHash(location.hash);
      if (type && type !== currentDetail) {
        var g = games.find(function (x) { return x.type === type; });
        if (g) openDetail(g, 'detailClose', true);
      } else if (!location.hash && currentDetail) closeDetail(false);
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
  function roomMsg(t) { $('roomMsg').textContent = t || ''; }
  function aiStrength() {
    var v = $('roomAiStrength').value;
    return ['leicht', 'normal'].indexOf(v) >= 0 ? v : 'normal'; // Standard normal, keine ueberstarke KI
  }
  // 527: Ein Bot heisst IMMER Bot <Name> (KI), egal was der Server
  // als display_name schickt – nie wie ein Mensch, nie 👤.
  function botName(p) {
    var raw = p ? String(p.name || p.display_name || '')
      .replace(/ \((Computer|KI)\)$/, '').trim() : '';
    if (BOT_NAMES.indexOf(raw) >= 0) return raw;
    if (/^Bot [A-Za-zÄÖÜäöüß-]+$/.test(raw)) return raw; // klar Bot, Name vom Server
    var seatIdx = p && p.seat != null
      ? Number(String(p.seat).replace(/^(seat|ai)-/, '')) : NaN;
    var i = p && Number.isInteger(p.aiIndex) ? p.aiIndex
      : (Number.isInteger(seatIdx) && seatIdx >= 0 ? seatIdx : 0);
    return BOT_NAMES[i] || 'Bot ' + (i + 1);
  }
  function displayName(p) {
    if (!p) return '';
    if (p.is_system || p.kind === 'system') return '📣 Flivanto';
    if (p.kind === 'ai' || p.is_ai) return '🤖 ' + botName(p) + ' (KI)';
    return '👤 ' + (p.name || p.display_name || p.username || 'Spieler');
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
    if (!/^\/api\/media\/[A-Za-z0-9][A-Za-z0-9._/-]*$/.test(u) && !/^\/api\/profile\/avatar\/[a-z0-9._-]+(\?v=[0-9a-f]{8,64})?$/.test(u)) return null;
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
    var name = String(p.name || p.display_name || p.username || 'Spieler');
    var initial = esc((name.trim().charAt(0) || '?').toUpperCase());
    var url = safeAvatarUrl(p.avatar_url || p.host_avatar_url);
    if (!url) return '<span class="' + cls + '" aria-hidden="true">' + initial + '</span>';
    return '<span class="' + cls + '"><img data-avatar="1" data-initial="' + initial +
      '" src="' + esc(url) + '" alt="" loading="lazy" referrerpolicy="no-referrer"></span>';
  }
  // Kaputtes/fehlendes Bild ehrlich durch Initiale ersetzen.
  document.addEventListener('error', function (e) {
    var img = e && e.target;
    if (img && img.dataset && img.dataset.avatar && img.parentNode) {
      img.parentNode.textContent = img.dataset.initial || '?';
    }
  }, true);
  // 523: Server-Codes sind genau 6 Zeichen A-Z/2-9. Einladungs-Link,
  // Leerzeichen und Bindestriche beim Einfuegen sind okay.
  function extractCode(raw) {
    var s = String(raw || '').trim();
    // 626: Exaktes Server-Alphabet (ohne 0/1/I/L/O, Verwechslungen).
    var m = /#raum=([A-Za-z2-9]{6})/.exec(s) || /[?&]raum=([A-Za-z2-9]{6})/.exec(s);
    var code = (m ? m[1] : s.replace(/[\s-]/g, '')).toUpperCase();
    return /^[ABCDEFGHJKMNPQRSTUVWXYZ23456789]{6}$/.test(code) ? code : '';
  }
  async function roomApi(path, method, body) {
    // 623: Zeitlimit, sonst haengt „busy“ bei totem Netz ewig.
    var ctl = typeof AbortController !== 'undefined' ? new AbortController() : null;
    var timer = ctl ? setTimeout(function () { ctl.abort(); }, 12000) : null;
    var r;
    try {
      r = await fetch('/api/game-rooms' + path, {
        method: method || 'GET', credentials: 'same-origin', cache: 'no-store',
        headers: { 'content-type': 'application/json', 'x-flivanto-csrf': '1' },
        body: body ? JSON.stringify(body) : undefined,
        signal: ctl ? ctl.signal : undefined
      });
    } catch (e) {
      if (e && e.name === 'AbortError')
        throw new Error('Zeitüberschreitung – Verbindung prüfen und nochmal versuchen');
      throw e;
    } finally { if (timer) clearTimeout(timer); }
    var d = {}; try { d = await r.json(); } catch (e) {}
    if (!r.ok || d.ok === false) {
      var err = new Error(d.error || ('Server-Antwort ' + r.status));
      err.status = r.status; err.code = d.code || '';
      throw err;
    }
    return d;
  }
  // 523: Ehrliche Fehler je Server-Code statt pauschal
  // „nicht freigeschaltet“ (falscher Code ist kein Server-Ausfall).
  function roomErrorText(e, what) {
    if (e && e.status === 401) return '⚠️ ' + what + ' geht nur angemeldet – bitte erst auf der Startseite anmelden, dann hierher zurück.';
    if (e && e.code === 'room_not_found') return '⚠️ Raum nicht gefunden – Code prüfen (6 Zeichen) oder der Raum ist schon beendet/gelöscht. Nichts wurde geändert.';
    if (e && e.status === 429) return '⚠️ Zu viele Versuche in kurzer Zeit – bitte kurz warten und dann nochmal.';
    if (e && e.status === 404 && !e.code) return '⚠️ Server-Räume sind noch nicht freigeschaltet (' + what + ' geht erst, wenn der Server die Raum-Funktion hat). Nichts wurde erstellt.';
    return '⚠️ ' + what + ' ging gerade nicht: ' + (e && e.message ? e.message : 'Netzwerkfehler') + ' – bitte nochmal versuchen.';
  }
  function roomError(e, what) { roomMsg(roomErrorText(e, what)); }
  var publicRefreshQueued = false;
  function setRoomBusy(b) {
    roomBusy = b;
    // 624: Knoepfe echt deaktivieren (nicht nur aria-busy), sonst
    // Doppel-Tipps. Nach dem Freigeben stellt renderRoom die
    // korrekten Zustaende (Start/Chat/Bots) wieder her.
    ['roomCreate', 'roomJoin', 'roomStart', 'roomLeave', 'roomEnd',
     'roomRoleSwitch', 'publicRoomsRefresh', 'roomReopen', 'botPlus',
     'botMinus', 'chatSend', 'roomRematch'].forEach(function (id) {
      var el = $(id); if (!el) return;
      el.setAttribute('aria-busy', b ? 'true' : 'false');
      if (b) el.disabled = true;
      else if (['roomCreate', 'roomJoin', 'publicRoomsRefresh', 'roomReopen', 'roomLeave', 'roomRematch'].indexOf(id) >= 0)
        el.disabled = false;
    });
    if (!b && currentRoom) renderRoom();
    // 624: Refresh, der waehrend „busy“ angefordert wurde (z. B.
    // direkt nach Erstellen/Verlassen), wird nachgeholt statt
    // still verworfen zu werden.
    if (!b && publicRefreshQueued) { publicRefreshQueued = false; loadPublicRooms(); }
  }
  function meInRoom() {
    return currentRoom && (currentRoom.players || []).find(function (p) { return p.id === roomMeId; });
  }
  function normalizeRoom(r) {
    if (!r) return null;
    var aiIdx = 0, usedBotNames = {};
    var players = (r.members || []).map(function (m) {
      var ai = !!m.is_ai;
      var rawBot = ai ? String(m.display_name || '')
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
      } else name = m.display_name || m.username || 'Spieler';
      return { id: ai ? 'ai-' + aiIdx : m.user_id,
        user_id: ai ? null : (m.user_id == null ? null : m.user_id),
        username: ai ? null : (m.username || null),
        // Bot nie mit Foto, auch wenn der Server eins schickt.
        avatar_url: ai ? null : safeAvatarUrl(m.avatar_url),
        name: name,
        kind: ai ? 'ai' : 'human', is_ai: ai,
        aiIndex: ai ? aiIdx++ : null,
        spectator: m.role === 'spectator', isHost: !!m.is_host,
        seat: m.seat || null,
        aiSlot: m.ai_slot == null ? null : m.ai_slot,
        score: m.score == null ? null : Number(m.score) };
    });
    return { id: r.id, code: r.join_code || '', gameType: r.game_type,
      title: r.title || '', visibility: r.visibility || 'code',
      status: r.status === 'ended' ? 'finished' : r.status,
      players: players, hostId: r.host_id, aiFill: (r.ai_fillers || 0) > 0,
      aiFillers: r.ai_fillers || 0, aiStrength: r.ai_strength || 'normal',
      maxPlayers: r.max_players || 4, myRole: r.my_role || null,
      state: r.state || null, ranking: r.ranking || (r.state && r.state.ranking) || null,
      winner: r.winner || (r.state && r.state.winner) || null,
      round: r.round == null ? (r.state && r.state.round) : r.round,
      mySeat: r.my_seat || null };
  }
  function rememberRoom() {
    try {
      if (currentRoom) sessionStorage.setItem('flivanto-game-room', String(currentRoom.id));
      else sessionStorage.removeItem('flivanto-game-room');
    } catch (e) {}
    updateReopenBtn();
  }
  function updateReopenBtn() {
    var id = null;
    try { id = sessionStorage.getItem('flivanto-game-room'); } catch (e) {}
    $('roomReopen').hidden = !id || !!currentRoom;
  }
  function setRoom(d, keepChat) {
    var prevId = currentRoom && currentRoom.id;
    currentRoom = normalizeRoom(d.room);
    if (currentRoom && d.room.my_user_id) roomMeId = d.room.my_user_id;
    if (!keepChat || !currentRoom || currentRoom.id !== prevId) { chatMsgs = []; chatAfter = 0; }
    pollFails = 0;
    renderRoom(); rememberRoom();
    if (roomPoll) clearInterval(roomPoll);
    if (currentRoom && currentRoom.status !== 'finished') roomPoll = setInterval(pollRoom, 3000);
    if (currentRoom) pollChat();
  }
  function clearRoom() {
    currentRoom = null; roomMeId = null; chatMsgs = []; chatAfter = 0; pollFails = 0;
    if (roomPoll) clearInterval(roomPoll);
    renderRoom(); rememberRoom();
  }
  function renderChat() {
    // 625: Reihenfolge immer nach ID (Senden+Poll kann mischen),
    // Verlauf auf die letzten 300 deckeln (Cursor bleibt vorn).
    chatMsgs.sort(function (a, b) { return a.id - b.id; });
    if (chatMsgs.length > 300) chatMsgs = chatMsgs.slice(-300);
    var log = $('chatLog');
    var nearBottom = log.scrollHeight - log.scrollTop - log.clientHeight < 60;
    log.innerHTML = chatMsgs.map(function (m) {
      var t = m.created_at ? new Date(m.created_at) : null;
      var time = t && !isNaN(t) ? ' <span class="chattime">' +
        t.toLocaleTimeString('de-DE', { hour: '2-digit', minute: '2-digit' }) + '</span>' : '';
      // Profilbild: aus der Nachricht oder vom Raum-Mitglied.
      var who = m;
      if (!m.is_system && !safeAvatarUrl(m.avatar_url) && currentRoom) {
        var member = (currentRoom.players || []).find(function (p) {
          return p.kind !== 'ai' && ((m.user_id != null && p.id === m.user_id) ||
            (m.username && p.username === m.username));
        });
        if (member) who = { name: m.name, avatar_url: member.avatar_url };
      }
      return '<p class="chatmsg' + (m.is_system ? ' system' : '') +
        (roomMeId != null && m.user_id === roomMeId ? ' mine' : '') + '">' +
        avatarHtml(who, true) + '<span><strong>' + esc(displayName(m)) +
        (m.role === 'spectator' ? ' 👁' : '') + ':</strong> ' + esc(m.text) + time + '</span></p>';
    }).join('') || '<p class="chatmsg system">Noch keine Nachrichten. Schreib die erste!</p>';
    if (nearBottom) log.scrollTop = log.scrollHeight;
  }
  function renderRoom() {
    // 624: Poll baut Listen neu – Fokus (Tastatur) auf gleichem
    // Knopf wiederherstellen statt ihn alle 3 s zu verlieren.
    var ae = document.activeElement;
    var focusKey = ae && ae.dataset ? ae.dataset.focusKey : null;
    var room = currentRoom, box = $('waitingRoom');
    if (!room) { box.hidden = true; updateReopenBtn(); return; }
    box.hidden = false;
    var g = games.find(function (x) { return x.type === room.gameType; });
    var status = { waiting: 'Warteraum', playing: 'Spiel läuft', finished: 'Raum beendet' }[room.status] || room.status;
    $('waitingTitle').textContent = (g ? g.icon + ' ' + g.title : room.gameType) +
      (room.title ? ' · ' + room.title : '') + ' – ' + status;
    $('waitingCode').textContent = room.code || '(nur für Mitglieder sichtbar)';
    $('roomShare').disabled = !room.code || room.status === 'finished';
    var players = room.players || [];
    var seated = players.filter(function (p) { return !p.spectator; });
    var spectators = players.filter(function (p) { return p.spectator; });
    var humans = seated.filter(function (p) { return p.kind !== 'ai'; }).length;
    var bots = seated.filter(function (p) { return p.kind === 'ai'; });
    var free = Math.max(0, room.maxPlayers - seated.length);
    var me = meInRoom(), isHost = room.hostId === roomMeId;
    $('waitingHint').textContent =
      seated.length + ' von ' + room.maxPlayers + ' Spielerplätzen besetzt (' + humans +
      (humans === 1 ? ' echter Mensch' : ' echte Menschen') +
      (bots.length ? ', ' + bots.length + ' Bots: ' + bots.map(botName).join(', ') : ', keine Bots') +
      ', ' + free + ' frei) · ' + spectators.length + ' Zuschauer' +
      (room.visibility === 'public' ? ' · 🌍 öffentlich' : ' · 🔒 nur mit Code') +
      (room.aiFill ? ' · KI-Stärke: ' + room.aiStrength : '') +
      (me && me.spectator ? ' · Du bist Zuschauer: zusehen + Chat, nicht mitspielen.' : '') +
      (!me ? ' · Du bist noch nicht Mitglied dieses Raums.' : '') +
      (room.status === 'waiting' && seated.length < 2
        ? ' · Zum Starten fehlen Spieler: Code teilen, öffentlichen Beitritt abwarten oder Bot hinzufügen.' : '') +
      (room.status === 'finished' ? ' · Dieser Raum ist beendet, Chat und Start sind aus.' : '');
    $('roomStale').textContent = pollFails >= 2
      ? '⚠️ Verbindung zum Raum gerade unterbrochen – das ist der letzte echte Stand, wird automatisch neu versucht.' : '';
    // 524/527/528: Plaetze inkl. freier Plaetze; Bot-Platz nur
    // fuer Zuschauer/Platzlose uebernehmbar, klar als Bot benannt.
    // Ehrlich: Uebernahme nur als Mitglied/Zuschauer (Server-Regel);
    // Nicht-Mitglieder treten erst als Zuschauer bei (Knopf unten).
    var canTakeover = !!(me && me.spectator) && room.status !== 'finished';
    var seatHtml = seated.map(function (p) {
      return '<li class="' + (p.kind === 'ai' ? 'botseat' : '') + '"><span class="person">' +
        avatarHtml(p) + '<span>' + esc(displayName(p)) +
        (p.kind === 'ai' ? ' <span class="botbadge">Bot – kein Mensch</span>' : '') +
        (p.isHost ? ' 👑 Host' : '') +
        (p.id === roomMeId ? ' (du)' : '') +
        (p.aiSlot != null ? ' · hat Bot-Platz ' + p.aiSlot + ' übernommen' : '') +
        (p.score != null ? ' · ' + p.score + ' Punkte' : '') + '</span></span>' +
        (p.kind === 'ai' && canTakeover
          ? (room.status === 'playing' && p.seat
            ? '<button type="button" class="detailbtn" data-takeover-seat="' + esc(p.seat) +
              '" data-focus-key="takeover-' + esc(p.seat) + '" data-takeover-bot="' + esc(botName(p)) + '">Platz von ' + esc(botName(p)) +
              ' übernehmen (Punkte/Hand bleiben)</button>'
            : '<button type="button" class="detailbtn" data-focus-key="takeover-wait" data-takeover-seat="" data-takeover-bot="">' +
              'Bot-Platz übernehmen (ein Bot weniger)</button>') : '') + '</li>';
    }).join('');
    for (var i = 0; i < free; i++)
      seatHtml += '<li class="freeseat"><span>○ Freier Platz – Code teilen oder Bot hinzufügen</span></li>';
    $('playerList').innerHTML = seatHtml || '<li>Noch keine Spieler im Raum.</li>';
    $('spectatorList').innerHTML = spectators.map(function (p) {
      return '<li' + (r.rank === 1 ? ' class="rank-gold"' : '') + '><span class="person">' + avatarHtml(p) + '<span>' +
        esc(displayName(p)) + ' 👁 Zuschauer' +
        (p.id === roomMeId ? ' (du)' : '') + '</span></span></li>';
    }).join('') || '<li>Noch keine Zuschauer.</li>';
    $('playerList').querySelectorAll('[data-takeover-seat]').forEach(function (b) {
      b.onclick = function () { return takeoverSeat(b.dataset.takeoverSeat, b.dataset.takeoverBot); };
    });
    // 524: Host steuert Bots nur im Warteraum (Server-Regel).
    var hostBots = $('hostBots');
    hostBots.hidden = !(isHost && room.status === 'waiting');
    if (!hostBots.hidden) {
      $('botCount').textContent = bots.length + (bots.length === 1 ? ' Bot' : ' Bots') +
        (bots.length ? ' (' + bots.map(botName).join(', ') + ')' : '');
      $('botMinus').disabled = bots.length <= 0;
      $('botPlus').disabled = seated.length >= room.maxPlayers;
      $('hostAiStrength').value = room.aiStrength === 'leicht' ? 'leicht' : 'normal';
    }
    var startBtn = $('roomStart');
    startBtn.disabled = room.status !== 'waiting' || !isHost || seated.length < 2;
    startBtn.textContent = room.status === 'playing' ? 'Spiel läuft'
      : room.status === 'finished' ? 'Raum beendet'
      : !isHost ? 'Nur der Host startet'
      : seated.length < 2 ? 'Spiel starten (noch zu wenige Spieler)' : 'Spiel starten';
    // 525: Rollenwechsel ehrlich nach Server-Regeln.
    var sw = $('roomRoleSwitch'), swLabel = '';
    if (room.status !== 'finished') {
      if (!me) swLabel = room.status === 'playing'
        ? 'Als Zuschauer beitreten (dann Bot-Platz übernehmen)' : 'Als Spieler beitreten';
      else if (me.spectator && free > 0 && room.status === 'waiting') swLabel = 'Als Spieler mitspielen (freier Platz)';
      else if (!me.spectator && !isHost && room.status === 'waiting') swLabel = 'Als Zuschauer zusehen';
    }
    sw.hidden = !swLabel; sw.textContent = swLabel;
    $('roomEnd').hidden = !(isHost && room.status !== 'finished');
    var rematch = $('roomRematch');
    if (rematch) rematch.hidden = room.status !== 'finished';
    $('roomLeave').textContent = isHost && room.status !== 'finished'
      ? 'Raum verlassen (beendet ihn für alle)' : 'Raum verlassen';
    renderGameState(room, me);
    var chatOff = room.status === 'finished' || !me;
    $('chatInput').disabled = chatOff; $('chatSend').disabled = chatOff;
    $('chatHint').textContent = room.status === 'finished'
      ? 'Raum beendet – Chat ist nur noch lesbar.'
      : !me ? 'Erst beitreten, dann kannst du im Spiel-Chat schreiben.'
      : me.spectator ? 'Du bist Zuschauer und darfst mitschreiben, aber nicht mitspielen. Bots schreiben hier nicht als Menschen mit.'
      : 'Spieler und Zuschauer können schreiben. Bots schreiben hier nicht als Menschen mit.';
    renderChat();
    updateChatCount();
    if (focusKey && document.activeElement === document.body) {
      var again = box.querySelector('[data-focus-key="' + focusKey + '"]');
      if (again && !again.disabled) again.focus({ preventScroll: true });
    }
  }
  function seatPerson(room, seat, extra) {
    var p = (room.players || []).find(function (x) { return x.seat === seat; });
    if (p) {
      // Ranglisten-/Gewinner-Eintrag darf das Bild mitbringen.
      if (extra && p.kind !== 'ai' && safeAvatarUrl(extra.avatar_url))
        return { name: p.name, username: p.username, avatar_url: extra.avatar_url };
      return p;
    }
    var r = extra || (room.ranking || []).find(function (x) { return x.seat === seat; });
    if (!r) return null;
    return { name: r.name, username: r.username || null, seat: seat,
      is_ai: !!r.is_ai, kind: r.is_ai ? 'ai' : 'human',
      avatar_url: r.is_ai ? null : safeAvatarUrl(r.avatar_url) };
  }
  function seatLabel(room, seat) {
    var p = seatPerson(room, seat);
    return p ? displayName(p) : 'Mitspieler';
  }
  // ---- 3D-Bretter + Animationen (Snapshot 52, Hats-Wunsch) ----
  // Ansicht lokal: Neigung/Drehung/Zoom bleiben ueber Polls erhalten.
  var boardView = { tilt: 34, spin: 0, zoom: 1 };
  var selectedCell = null, selectedKey = '', prevTokens = {}, prevTokenRoom = '',
    prevDiceKey = '', prevDiceSeen = false, confettiKey = '';
  var kniffelKept = null, kniffelKeptKey = '';
  var PLAYER_COLORS = ['#ff2e55', '#2255ff', '#2ee66b', '#ffd60a'];
  function reducedMotion() {
    return window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  }
  function cardLabel(c) {
    if (Array.isArray(c)) return c.join(' | ');
    if (c && typeof c === 'object')
      return c.s ? (c.r + ' ' + c.s) : ((c.c || '') + ' ' + (c.n == null ? '' : c.n)).trim();
    return String(c == null ? '' : c);
  }
  function boardControls(label) {
    return '<div class="boardctl" aria-label="3D-Ansicht steuern">' +
      '<span>🧊 3D ' + esc(label) + ' – Brett ziehen zum Drehen</span>' +
      '<label>Neigung <input type="range" min="0" max="62" step="1" value="' + boardView.tilt + '" data-board="tilt" data-focus-key="board-tilt" aria-label="Brett-Neigung"></label>' +
      '<label>Drehen <input type="range" min="-70" max="70" step="1" value="' + boardView.spin + '" data-board="spin" data-focus-key="board-spin" aria-label="Brett drehen"></label>' +
      '<label>Zoom <input type="range" min="70" max="140" step="5" value="' + Math.round(boardView.zoom * 100) + '" data-board="zoom" data-focus-key="board-zoom" aria-label="Brett-Zoom"></label>' +
      '<button type="button" class="detailbtn" data-board-reset="1" data-focus-key="board-reset">Ansicht zurück</button>' +
      '<span class="boardpresets" role="group" aria-label="3D-Ansicht-Vorlagen">' +
      '<button type="button" class="detailbtn" data-board-preset="0,0,1" data-focus-key="board-top">⬆ Von oben</button>' +
      '<button type="button" class="detailbtn" data-board-preset="34,0,1" data-focus-key="board-iso">🧊 Schräg 3D</button>' +
      '<button type="button" class="detailbtn" data-board-preset="55,-25,1.05" data-focus-key="board-side">↗ Von der Seite</button></span>' +
      '<span>Zwei Finger = zoomen, Doppeltipp aufs Brett = Ansicht zurück</span></div>';
  }
  function boardWrap(inner, label) {
    return boardControls(label) +
      '<div class="board3d-scene"><div class="board3d" data-board3d="1" style="transform:rotateX(' +
      boardView.tilt + 'deg) rotateZ(' + boardView.spin + 'deg) scale(' + boardView.zoom + ')">' +
      inner + '</div></div>';
  }
  function applyBoardView(box) {
    var b = box.querySelector('[data-board3d]');
    if (b) b.style.transform = 'rotateX(' + boardView.tilt + 'deg) rotateZ(' +
      boardView.spin + 'deg) scale(' + boardView.zoom + ')';
    box.querySelectorAll('[data-board]').forEach(function (r) {
      r.value = r.dataset.board === 'zoom' ? Math.round(boardView.zoom * 100) : boardView[r.dataset.board];
    });
  }
  // 3D-Wuerfel: Ergebnis immer vom Server, Animation nur Anzeige.
  // [rotateX, rotateY] je Augenzahl; Gegenseiten ergeben 7.
  var DICE_ROT = { 1: [0, 0], 2: [-90, 0], 3: [0, -90],
    4: [0, 90], 5: [90, 0], 6: [0, 180] };
  var DICE_PIPS = { 1: '⚀', 2: '⚁', 3: '⚂', 4: '⚃', 5: '⚄', 6: '⚅' };
  function dice3d(value, rolling, canRoll, opts) {
    opts = opts || {};
    var known = value >= 1 && value <= 6;
    var v = known ? value : 1;
    var rot = DICE_ROT[v];
    // Roll-Animation endet auf der echten Server-Zahl (+720 Grad),
    // statt auf der 1 zu landen und dann sichtbar zu springen.
    var end = 'rotateX(' + (rot[0] + 720) + 'deg) rotateY(' + (rot[1] + 720) + 'deg)';
    var faces = [[1, 'front'], [6, 'back'], [3, 'right'], [4, 'left'], [2, 'top'], [5, 'bottom']]
      .map(function (f) {
        return '<span class="dice-face dice-' + f[1] + '">' +
          (known ? DICE_PIPS[f[0]] : '?') + '</span>';
      }).join('');
    var label = opts.label || (canRoll
      ? 'Würfel antippen oder ziehen zum Würfeln'
      : known ? 'Würfel zeigt ' + v : 'Noch nicht gewürfelt');
    return '<div class="dice-scene' + (canRoll ? ' can-roll' : '') +
      (known ? '' : ' unknown') + (opts.kept ? ' kept' : '') + '"' +
      (opts.index != null ? ' data-dice-index="' + opts.index + '"' : '') +
      (canRoll || opts.index != null
        ? ' data-dice-roll="1" role="button" tabindex="0" data-focus-key="dice-' +
          (opts.index != null ? opts.index : 'main') + '" aria-label="' + esc(label) + '"'
        : ' role="img" aria-label="' + esc(label) + '"') + '>' +
      '<div class="dice3d' + (rolling && !reducedMotion() ? ' rolling' : '') +
      '" style="--dice-end:' + end + ';transform:rotateX(' + rot[0] +
      'deg) rotateY(' + rot[1] + 'deg)">' + faces + '</div>' +
      (opts.kept ? '<span class="dice-kept" aria-hidden="true">✓</span>' : '') + '</div>';
  }
  // Ludo-Weg: 40 Felder im Kreis (11x11), Haus 40-43 zur Mitte,
  // Basis -1 in den Ecken. Absolute Position = Spieler-Offset.
  function ludoXY(playerIdx, pos, tokenIdx) {
    if (pos === -1) {
      var corners = [[1, 1], [9, 1], [9, 9], [1, 9]][playerIdx % 4];
      return [corners[0] + (tokenIdx % 2) * 0.9 - 0.45, corners[1] + Math.floor(tokenIdx / 2) * 0.9 - 0.45];
    }
    if (pos >= 40) { // Zielgerade zur Mitte
      var dir = [[1, 0], [0, 1], [-1, 0], [0, -1]][playerIdx % 4];
      var start = [[1, 5], [5, 1], [9, 5], [5, 9]][playerIdx % 4];
      var step = pos - 39;
      return [start[0] + dir[0] * step, start[1] + dir[1] * step];
    }
    var abs = (playerIdx * 10 + pos) % 40, path = [], i;
    for (i = 0; i <= 10; i++) path.push([i, 0]);
    for (i = 1; i <= 10; i++) path.push([10, i]);
    for (i = 9; i >= 0; i--) path.push([i, 10]);
    for (i = 9; i >= 1; i--) path.push([0, i]);
    return path[abs];
  }
  function ludoBoard(room, st, canMoveTokens) {
    var cells = '', pathSet = {}, laneSet = {}, i, x, y, pi2, pos2;
    for (i = 0; i < 40; i++) { var xy = ludoXY(0, i, 0); pathSet[xy[0] + ',' + xy[1]] = i; }
    // 824: Zielgerade + Startfeld in der Farbe des Spielers.
    for (pi2 = 0; pi2 < 4; pi2++) for (pos2 = 40; pos2 <= 43; pos2++) {
      var lxy = ludoXY(pi2, pos2, 0); laneSet[lxy[0] + ',' + lxy[1]] = pi2;
    }
    for (y = 0; y < 11; y++) for (x = 0; x < 11; x++) {
      var cls = 'ludo-cell', style = '';
      if (pathSet[x + ',' + y] != null) {
        cls += ' track';
        var startPi = [0, 10, 20, 30].indexOf(pathSet[x + ',' + y]);
        if (startPi >= 0) { cls += ' start'; style = 'background:' + PLAYER_COLORS[startPi]; }
      }
      if (laneSet[x + ',' + y] != null) {
        cls += ' lane'; style = 'background:' + PLAYER_COLORS[laneSet[x + ',' + y]] + '88';
      }
      if (x === 5 && y === 5) cls += ' home';
      var basePi = (x < 3 && y < 3) ? 0 : (x > 7 && y < 3) ? 1 :
        (x > 7 && y > 7) ? 2 : (x < 3 && y > 7) ? 3 : -1;
      if (basePi >= 0) { cls += ' base'; style = 'background:' + PLAYER_COLORS[basePi] + '55'; }
      cells += '<span class="' + cls + '"' + (style ? ' style="' + style + '"' : '') +
        '>' + (x === 5 && y === 5 ? '🏠' : '') + '</span>';
    }
    var tokens = '', occupied = {};
    (st.players || []).forEach(function (p, pi) {
      ((st.tokens || {})[p.seat] || []).forEach(function (pos, ti) {
        var xy2 = ludoXY(pi, pos, ti);
        // Figuren auf demselben Feld leicht versetzen statt
        // exakt uebereinander (sonst ist nur eine sichtbar).
        var occKey = Math.round(xy2[0] * 10) + ',' + Math.round(xy2[1] * 10);
        var occ = occupied[occKey] || 0; occupied[occKey] = occ + 1;
        if (occ && pos !== -1) {
          xy2 = [xy2[0] + (occ % 2 ? 0.24 : -0.24),
                 xy2[1] + (occ > 1 ? 0.24 : -0.24)];
        }
        var mine = p.seat === room.mySeat;
        var movable = mine && canMoveTokens.indexOf(ti) >= 0;
        var dest = movable ? ludoXY(pi, pos === -1 ? 0 : pos + (st.dice || 0), ti) : null;
        tokens += '<button type="button" class="ludo-token' + (movable ? ' movable' : '') +
          '" data-token="' + ti + '" data-seat="' + esc(p.seat) + '" data-pos="' + pos +
          '" style="left:' + (xy2[0] * 9.09 + 4.5) + '%;top:' + (xy2[1] * 9.09 + 4.5) +
          '%;background:' + PLAYER_COLORS[pi % 4] + '"' +
          (movable ? '' : ' disabled') +
          ' aria-label="Figur ' + (ti + 1) + ' von ' + esc(seatLabel(room, p.seat)) +
          (pos === -1 ? ' im Haus' : ' auf Feld ' + pos) +
          (movable ? ' – antippen oder ziehen zum Ziehen' : '') + '">' + (ti + 1) + '</button>';
        if (dest) tokens += '<span class="ludo-dest" style="left:' + (dest[0] * 9.09 + 4.5) +
          '%;top:' + (dest[1] * 9.09 + 4.5) + '%" aria-hidden="true"></span>';
      });
    });
    return '<div class="ludo-board">' + cells + tokens + '</div>' +
      '<p class="roomhint">Figuren: ' + (st.players || []).map(function (p, pi) {
        return '<span class="person inline">' + avatarHtml(seatPerson(room, p.seat), true) +
          '<span class="dot" style="background:' + PLAYER_COLORS[pi % 4] + '"></span>' +
          esc(seatLabel(room, p.seat)) + '</span>';
      }).join(' · ') + (canMoveTokens.length
        ? ' · <strong>Leuchtende Figur antippen/ziehen – Zielfeld leuchtet.</strong>' : '') + '</p>';
  }
  var CHESS_GLYPH = { K: '♚', Q: '♛', R: '♜', B: '♝', N: '♞', P: '♟' };
  var prevBoardKey = '', prevHandKey = '';
  // 822: Letzter Zug aus dem echten Stand-Wechsel (Diff zum vorigen
  // Server-Stand), keine erfundene Zug-Historie.
  function boardDiff(room, t, board) {
    var key = room.id + ':' + t + ':' + board.join('|');
    var sameRoom = prevBoardKey.indexOf(room.id + ':' + t + ':') === 0;
    var prev = sameRoom ? prevBoardKey.split(':').slice(2).join(':').split('|') : [];
    var changed = [];
    if (sameRoom && prevBoardKey !== key)
      board.forEach(function (v, i) { if (String(prev[i] || '') !== String(v || '')) changed.push(i); });
    prevBoardKey = key;
    return { changed: changed, prev: prev, fresh: sameRoom && prevBoardKey === key && changed.length > 0 };
  }
  // 821: Echtes Muehle-Brett: drei Quadrate + Verbindungslinien,
  // 24 Punkte in exakt der Server-Reihenfolge (wie millPlan).
  var MILL_PTS = [[10,10],[100,10],[190,10],[40,40],[100,40],[160,40],[70,70],[100,70],[130,70],
    [10,100],[40,100],[70,100],[130,100],[160,100],[190,100],[70,130],[100,130],[130,130],
    [40,160],[100,160],[160,160],[10,190],[100,190],[190,190]];
  var MILL_LINES = [[0,2],[3,5],[6,8],[9,11],[12,14],[15,17],[18,20],[21,23],
    [0,21],[3,18],[6,15],[1,7],[16,22],[8,17],[5,20],[2,23]];
  function millBoard(room, st, actions) {
    var board = st.board || [];
    if (!Array.isArray(board) || board.length !== 24) return '';
    var canTap = actions.some(function (a) { return ['move', 'remove'].indexOf(a.id) >= 0; });
    var diff = boardDiff(room, 'mill', board);
    var myIdx = (st.players || []).findIndex(function (p) { return p.seat === room.mySeat; });
    var myColor = myIdx === 0 ? 'w' : 'b';
    var lines = MILL_LINES.map(function (l) {
      return '<line x1="' + MILL_PTS[l[0]][0] / 2 + '" y1="' + MILL_PTS[l[0]][1] / 2 +
        '" x2="' + MILL_PTS[l[1]][0] / 2 + '" y2="' + MILL_PTS[l[1]][1] / 2 + '"/>';
    }).join('');
    var pts = board.map(function (v, i) {
      var cls = 'mill-point' + (v ? (v === 'w' ? ' piece-w' : ' piece-b') : ' empty') +
        (selectedCell === i ? ' selected' : '') +
        (diff.changed.indexOf(i) >= 0 ? ' last-move' : '');
      var own = canTap && v === myColor && st.phase !== 'remove' && st.phase !== 'place';
      return '<button type="button" class="' + cls + '" data-cell="' + i +
        '" data-focus-key="cell-' + i + '"' + (own ? ' data-draggable="1"' : '') +
        ' style="left:' + MILL_PTS[i][0] / 2 + '%;top:' + MILL_PTS[i][1] / 2 + '%"' +
        (canTap ? '' : ' disabled') + ' aria-label="Mühle-Punkt ' + (i + 1) +
        (v ? ': ' + (v === 'w' ? 'weißer' : 'schwarzer') + ' Stein' : ' frei') + '">' +
        (v ? '●' : '·') + '<small>' + (i + 1) + '</small></button>';
    }).join('');
    var hint = !canTap ? '' : st.phase === 'place'
      ? 'Freien Punkt antippen zum Setzen (ein Tipp genügt).'
      : st.phase === 'remove' ? '◎ Mühle! Gegnerstein antippen zum Entfernen.'
      : selectedCell == null ? 'Eigenen Stein antippen oder ziehen, dann Zielpunkt.'
      : 'Stein auf Punkt ' + (selectedCell + 1) + ' gewählt – jetzt Zielpunkt antippen.';
    return '<div class="mill-board"><svg viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">' +
      lines + '</svg>' + pts + '</div>' +
      (hint ? '<p class="roomhint">' + hint + '</p>' : '');
  }
  function gridBoard(room, st, actions) {
    var t = room.gameType, board = st.board, cols = 8;
    if (t === 'tictactoe') cols = 3;
    else if (t === 'connect4') cols = 7;
    else if (t === 'memory') cols = 4;
    else if (t === 'mill') cols = 6;
    else if (t === 'sudoku') { cols = 9; board = (st.puzzle || []).map(function (v, i) {
      return (st.filled || {})[i] || v || ''; }); }
    else if (t === 'battleship') {
      var shots = (room.mySeat && st.shots && st.shots[room.mySeat]) || [];
      board = Array.from({ length: 64 }, function (_, i) {
        var shot = shots.find(function (x) { return x.cell === i; });
        return shot ? (shot.hit ? '💥' : '🌊') : '';
      });
    }
    if (!Array.isArray(board) || !board.length) return '';
    var canTap = actions.some(function (a) { return ['move', 'flip', 'remove'].indexOf(a.id) >= 0; });
    // Fall-/Zug-Animation nur fuer den wirklich neuen Stein, nicht
    // bei jedem 3-s-Poll fuer alle Steine neu (822/823).
    var diff = boardDiff(room, t, board);
    var boardChanged = diff.changed.length > 0;
    var prevCells = diff.prev;
    var myIdxG = (st.players || []).findIndex(function (p) { return p.seat === room.mySeat; });
    var myColorG = myIdxG === 0 ? 'w' : 'b';
    var cells = board.map(function (v, i) {
      var label = v, cls = 'board-cell', cellTap = canTap;
      if ((t === 'chess' || t === 'checkers') && (Math.floor(i / 8) + i % 8) % 2 === 0) cls += ' light';
      if (t === 'chess' && v) label = CHESS_GLYPH[String(v).slice(1)] || v;
      if (t === 'chess' && v) cls += String(v)[0] === 'w' ? ' piece-w' : ' piece-b';
      if (t === 'checkers' && v) {
        label = v === 'W' || v === 'B' ? '♛' : '●'; // Dame erkennbar
        cls += v === 'w' || v === 'W' ? ' piece-w' : ' piece-b';
      }
      if (t === 'connect4' && v) {
        label = '●';
        // Server schickt 🔴/🟡 – Rot war vorher faelschlich gelb.
        cls += (String(v).indexOf('🔴') >= 0 || /rot|^r$/i.test(String(v)))
          ? ' disc-r' : ' disc-y';
        if (!boardChanged || prevCells[i] === String(v)) cls += ' no-anim';
      }
      if (t === 'mill') {
        label = v ? '●' : '·';
        if (v) cls += v === 'w' ? ' piece-w' : ' piece-b';
      }
      if (t === 'memory') {
        if (!v) label = '?';
        if ((st.matched || []).indexOf(i) >= 0) { cls += ' matched'; cellTap = false; }
        if ((st.flipped || []).indexOf(i) >= 0) cellTap = false;
      }
      if (t === 'tictactoe' && v) cellTap = false;
      if (t === 'battleship') {
        cls += v === '💥' ? ' shot-hit' : v ? ' shot-miss' : ' sea';
        if (v) cellTap = false;
      }
      if (t === 'sudoku' && (st.puzzle || [])[i]) { cls += ' given'; cellTap = false; }
      if (selectedCell === i) cls += ' selected';
      var isNew = diff.changed.indexOf(i) >= 0;
      if (isNew && (t === 'chess' || t === 'checkers' || t === 'tictactoe')) cls += ' last-move';
      // Schlagen: Feld war besetzt und ist jetzt anders besetzt.
      if (isNew && prevCells[i] && v && String(prevCells[i]) !== String(v) &&
          (t === 'chess' || t === 'checkers')) cls += ' capture-pop';
      if (isNew && t === 'tictactoe' && v) cls += ' mark-in';
      var ownPieceG = canTap && v && (t === 'chess'
        ? String(v)[0] === myColorG
        : t === 'checkers' ? String(v).toLowerCase() === myColorG : false);
      var coord = (t === 'chess' || t === 'checkers')
        ? 'abcdefgh'[i % 8] + (8 - Math.floor(i / 8)) : String(i + 1);
      var dropStyle = (t === 'connect4' && v && isNew)
        ? ' style="--drop:' + (Math.floor(i / 7) + 1) + '"' : '';
      return '<button type="button" class="' + cls + '" data-cell="' + i +
        '" data-col="' + (i % cols) + '" data-focus-key="cell-' + i + '"' +
        (ownPieceG ? ' data-draggable="1"' : '') + dropStyle +
        (cellTap ? '' : ' disabled') + ' aria-label="Feld ' + coord +
        (label ? ': ' + esc(label) : ' leer') + '">' + esc(label || '') +
        '<small>' + coord + '</small></button>';
    }).join('');
    var hint = '';
    if (canTap && t === 'mill' && st.phase === 'place')
      hint = 'Freien Punkt antippen zum Setzen (ein Tipp genügt).';
    else if (canTap && t === 'mill' && st.phase === 'remove')
      hint = 'Gegnerstein antippen zum Entfernen.';
    else if (canTap && (t === 'chess' || t === 'checkers' || t === 'mill'))
      hint = selectedCell == null
        ? 'Eigene Figur antippen oder ziehen, dann Zielfeld antippen.'
        : 'Figur auf Feld ' + (selectedCell + 1) + ' gewählt – jetzt Zielfeld antippen (erneut tippen = abwählen).';
    else if (canTap && t === 'battleship')
      hint = 'Feld antippen zum Schießen. 💥 = Treffer, 🌊 = Wasser.';
    else if (canTap && t === 'connect4') hint = 'Spalte antippen zum Werfen.';
    return '<div class="grid-board cols-' + cols + '">' + cells + '</div>' +
      (hint ? '<p class="roomhint">' + hint + '</p>' : '');
  }
  function cardsTable(room, st, canPlay) {
    var hand = st.my_hand || [];
    if (!hand.length && !st.discard && !st.chain) return '';
    // Geben-/Lege-Animation nur bei wirklich neuer Hand/Ablage,
    // nicht bei jedem 3-s-Poll neu.
    var handKey = room.id + ':' + hand.map(cardLabel).join('|') + ':' +
      cardLabel(st.discard || '') + ':' + (st.chain || []).length;
    var dealAnim = prevHandKey !== '' &&
      prevHandKey.split(':')[0] === String(room.id) && prevHandKey !== handKey;
    var firstHand = prevHandKey === '' || prevHandKey.split(':')[0] !== String(room.id);
    prevHandKey = handKey;
    var center = '';
    if (st.discard) center = '<div class="table-center"><span class="roomhint">Ablage' +
      (st.wish ? ' · Wunsch: ' + esc(st.wish) : '') + '</span>' +
      '<span class="playcard' + (dealAnim ? ' discard-pop' : '') + '">' + esc(cardLabel(st.discard)) + '</span></div>';
    if (st.chain && st.chain.length) center = '<div class="table-center"><span class="roomhint">Domino-Kette: ◀ ' +
      esc(cardLabel(st.chain[0])) + ' … ' + esc(cardLabel(st.chain[st.chain.length - 1])) + ' ▶</span>' +
      st.chain.map(function (d) { return '<span class="playcard small">' + esc(cardLabel(d)) + '</span>'; }).join('') + '</div>';
    var cards = hand.map(function (c, i) {
      return '<button type="button" class="playcard hand-card' +
        (dealAnim || firstHand ? '' : ' no-anim') + '" data-hand="' + i +
        '" data-focus-key="hand-' + i + '"' +
        ' style="animation-delay:' + (i * 60) + 'ms;--fan:' +
        ((i - (hand.length - 1) / 2) * 4) + 'deg"' + (canPlay ? '' : ' disabled') +
        ' aria-label="Karte ' + (i + 1) + ': ' + esc(cardLabel(c)) + (canPlay ? ' – antippen zum Legen' : '') +
        '">' + esc(cardLabel(c)) + '<small>' + (i + 1) + '</small></button>';
    }).join('');
    return '<div class="card-table">' + center +
      (hand.length ? '<p class="roomhint">Deine Hand' + (canPlay ? ' – Karte antippen oder hochziehen zum Legen:' : ':') +
        '</p><div class="hand-row">' + cards + '</div>' : '') + '</div>';
  }
  function stateLines(room, st) {
    var lines = [], t = room.gameType;
    var mine = room.mySeat;
    function dictLine(label, dict, fmt) {
      if (!dict || typeof dict !== 'object') return;
      var parts = Object.keys(dict).map(function (seat) {
        return seatLabel(room, seat) + ': ' + fmt(dict[seat]);
      });
      if (parts.length) lines.push(label + ' ' + parts.join(' · '));
    }
    if (st.letter) lines.push('🔤 Buchstabe: <strong>' + esc(st.letter) + '</strong>');
    if (t === 'color' && st.word)
      lines.push('🎨 <span class="color-word" style="color:' + esc(st.ink || '#fff') + '">' +
        esc(st.word) + '</span> – welche Farbe hat die Schrift?');
    if (st.current != null && t === 'card') lines.push('🂡 Aktuelle Karte: <strong>' + esc(st.current) + '</strong> – höher oder tiefer?');
    if (st.result != null && ['wheel', 'coin', 'slot'].indexOf(t) >= 0)
      lines.push('🎰 Ergebnis: <strong>' + esc(Array.isArray(st.result) ? st.result.join(' ') : st.result) + '</strong>');
    if (st.options && t === 'vote') {
      var counts = st.options.map(function () { return 0; });
      Object.keys(st.votes || {}).forEach(function (k) { if (counts[st.votes[k]] != null) counts[st.votes[k]]++; });
      lines.push('🗳️ Stimmen: ' + st.options.map(function (o, i) {
        return esc(o) + ' (' + counts[i] + ')'; }).join(' · '));
    }
    if (st.taps) dictLine('👆 Tipps:', st.taps, function (v) { return v; });
    if (st.ends_at) {
      var secs = Math.max(0, Math.round((Date.parse(st.ends_at) - Date.now()) / 1000));
      lines.push('⏱️ Noch ca. ' + secs + ' Sekunden (Stand vom Server).');
    }
    if (t === 'reaction') lines.push(st.go ? '⚡ <strong class="go-text">GO! Jetzt tippen!</strong>' : '⚡ Warte auf GO …');
    if (st.drawn && st.drawn.length) lines.push('🎱 Gezogen: ' + esc(st.drawn.join(', ')));
    if (st.guesses && st.guesses.length)
      lines.push('🔢 Bisher: ' + st.guesses.slice(-8).map(function (g) {
        return esc(g.name || '') + ' ' + esc(g.number != null ? g.number + ' (' + g.hint + ')' : g.text || '');
      }).join(' · '));
    if (t === 'hangman') lines.push('🪢 Fehler: ' + esc(st.wrong || 0) + '/8' +
      (st.guessed && st.guessed.length ? ' · Geraten: ' + esc(st.guessed.join(', ')) : ''));
    if (t === 'battleship') {
      if (st.my_ships && st.my_ships.length)
        lines.push('🚢 Deine Schiffe auf Feldern: ' + st.my_ships.map(function (c) { return c + 1; }).join(', '));
      var myShots = mine && st.shots ? st.shots[mine] : null;
      if (myShots && myShots.length) lines.push('💥 Deine Schüsse: ' + myShots.map(function (s) {
        return (s.cell + 1) + (s.hit ? ' Treffer' : ' daneben'); }).join(' · '));
    }
    if (t === 'kniffel') lines.push('🎲 Würfe übrig: ' + esc(st.rolls_left == null ? '?' : st.rolls_left) +
      (st.kept ? ' · Behalten: ' + st.kept.map(function (k, i) { return k ? (i + 1) : null; }).filter(Boolean).join(', ') || 'keine' : ''));
    if (st.deck_count != null) lines.push('🃏 Stapel: ' + esc(st.deck_count) + ' Karten');
    if (st.hand_counts) dictLine('✋ Karten:', st.hand_counts, function (v) { return v; });
    if (t === 'bowling' && st.pins) lines.push('🎳 Pins stehen: ' + st.pins.filter(Boolean).length + '/10');
    if (t === 'minigolf' && st.ball && st.hole)
      lines.push('⛳ Ball (' + Math.round(st.ball.x) + ',' + Math.round(st.ball.y) + ') · Loch (' +
        Math.round(st.hole.x) + ',' + Math.round(st.hole.y) + ')');
    if (t === 'billiard' && st.balls)
      lines.push('🎱 Kugeln übrig: ' + st.balls.filter(function (b) { return !b.pocket; }).length +
        ' · Weiß (' + Math.round(st.cue.x) + ',' + Math.round(st.cue.y) + ')');
    if (t === 'racing') {
      dictLine('🏎️ Strecke:', st.distance, function (v) { return v + '/' + (st.finish || 50); });
      if (mine && st.lanes) lines.push('Deine Spur: ' + (st.lanes[mine] + 1) +
        ' · Hindernis auf Spur ' + ((st.obstacle_lane || 0) + 1));
    }
    if (t === 'snake' && mine && st.snakes && st.snakes[mine])
      lines.push('🐍 Dein Kopf: Feld ' + (st.snakes[mine][st.snakes[mine].length - 1] + 1) +
        ' · Apfel: Feld ' + ((st.apple || 0) + 1));
    if (t === 'labyrinth' && mine && st.pos)
      lines.push('👾 Deine Position: Feld ' + (st.pos[mine] + 1) + ' · Geister: ' +
        (st.ghosts || []).map(function (g) { return g + 1; }).join(', ') +
        ' · Punkte übrig: ' + (st.pellets || []).length);
    if (t === 'flappy' && mine && st.birds && st.birds[mine])
      lines.push('🔥 Deine Höhe: ' + Math.round(st.birds[mine].y) + ' · Lücke bei ' +
        Math.round((st.obstacle || {}).gap || 0));
    if (t === 'blocks' && mine && st.pieces && st.pieces[mine])
      lines.push('🧱 Dein Stein: Spalte ' + (st.pieces[mine].x + 1) + ' · Reihen: ' +
        (((st.boards || {})[mine] || []).filter(Boolean).length) + ' Felder gefüllt');
    if (t === 'fishing') dictLine('🐟 Fänge:', st.catches, function (v) { return v; });
    if (st.throws) dictLine('🎯 Würfe:', st.throws, function (v) { return v + '/5'; });
    if (st.strokes) dictLine('⛳ Schläge:', st.strokes, function (v) { return v; });
    return lines.map(function (l) { return '<p class="roomhint state-line">' + l + '</p>'; }).join('');
  }
  function renderGameState(room, me) {
    var box = $('gameActions'), st = room.state;
    if (room.status === 'waiting') {
      box.innerHTML = '<p class="roomhint">🎮 Nach dem Start läuft hier das echte Spiel: ' +
        'Spielzüge, Punkte, Runden und Gewinner kommen vom Server, Bots ziehen selbst mit.</p>';
      return;
    }
    if (!st) {
      box.innerHTML = '<p class="roomhint">🎮 Spielstand wird vom Server geladen …</p>';
      return;
    }
    var actions = Array.isArray(st.actions) ? st.actions : [];
    var isPlayer = !!(me && !me.spectator);
    // Auswahl/Animationen gehoeren zu genau diesem Raum/Zug –
    // sonst zieht man mit alter Auswahl im neuen Stand.
    var stateKey = room.id + ':' + room.gameType + ':' +
      (st.turn_seat || '') + ':' + (st.round || '') + ':' + (st.phase || '');
    if (selectedKey !== stateKey) { selectedCell = null; selectedKey = stateKey; }
    if (prevTokenRoom !== String(room.id)) {
      prevTokens = {}; prevTokenRoom = String(room.id);
      prevDiceKey = ''; prevDiceSeen = false;
      prevBoardKey = ''; prevHandKey = '';
    }
    var html = '<div class="gamestate" aria-live="polite">';
    html += '<p class="gamemsg">' + esc(st.message || 'Spiel läuft.') + '</p>';
    // 825: Zug-Banner mit Avatar – Bot wuerfelt/zieht sichtbar selbst.
    if (room.status === 'playing' && st.turn_seat) {
      var turnPerson = seatPerson(room, st.turn_seat);
      var turnBot = !!(turnPerson && (turnPerson.kind === 'ai' || turnPerson.is_ai));
      var diceGame = ['ludo', 'kniffel', 'dice'].indexOf(room.gameType) >= 0;
      html += '<p class="turnbanner' + (st.your_turn ? ' mine' : '') + '">' +
        avatarHtml(turnPerson, true) + '<span>' + (st.your_turn
          ? '<strong>👉 Du bist dran</strong>' + (diceGame ? ' – du würfelst selbst!' : ' – dein Zug!')
          : esc(seatLabel(room, st.turn_seat)) + (turnBot
            ? (diceGame ? ' würfelt selbst' : ' zieht selbst') + '<span class="thinkdots" aria-hidden="true"><i>.</i><i>.</i><i>.</i></span>'
            : ' ist dran …')) + '</span></p>';
    }
    html += '<p class="roomhint">Runde ' + esc(st.round == null ? (room.round || 1) : st.round) +
      (st.your_turn ? ' · <strong>👉 Du bist dran!</strong>'
        : (st.waiting_for && st.waiting_for.length
          ? ' · Warten auf: ' + st.waiting_for.map(function (x) { return esc(seatLabel(room, x)); }).join(', ')
          : '')) + '</p>';
    if (st.question && st.question.q) html += '<p class="gameq">' + esc(st.question.q) + '</p>';
    if (st.question && st.question.sound && st.question.sound.length)
      html += '<button type="button" class="detailbtn" data-sound="1">🔊 Ton anhören</button>';
    if (st.phrase) html += '<p class="gameq">Satz: ' + esc(st.phrase) + '</p>';
    if (st.scrambled) html += '<p class="gameq">Buchstaben: ' + esc(st.scrambled) + '</p>';
    if (st.masked) html += '<p class="gameq">' + esc(st.masked) + '</p>';
    if (st.categories && st.categories.length)
      html += '<p class="roomhint">Kategorien: ' + esc(st.categories.join(', ')) + '</p>';
    if (st.clues && st.clues.length)
      html += '<ol class="gameclues">' + st.clues.map(function (c) {
        return '<li>' + esc(c.clue) + ' (' + esc(c.len) + ')' +
          (c.solved_by ? ' ✓ ' + esc(c.answer || '') : '') + '</li>';
      }).join('') + '</ol>';
    html += stateLines(room, st);
    // --- Bretter / Tisch / Wuerfel (3D, lokal animiert) ---
    var rollAction = actions.find(function (a) { return a.id === 'roll'; });
    var canRoll = !!(rollAction && isPlayer && room.status === 'playing');
    var diceVal = room.gameType === 'ludo' || room.gameType === 'kniffel'
      ? (Array.isArray(st.dice) ? st.dice[0] : st.dice) : null;
    if (room.gameType === 'ludo' && st.tokens) {
      var canMove = isPlayer && room.status === 'playing'
        ? actions.filter(function (a) { return a.id === 'move' && a.body; })
            .map(function (a) { return a.body.token; }) : [];
      html += boardWrap(ludoBoard(room, st, canMove), 'Ludo-Brett');
      var turnSeat = st.turn_seat;
      html += '<div class="dice-row">' + dice3d(diceVal, false, canRoll) +
        '<div><p class="roomhint">' + (canRoll
          ? '<strong>Du bist dran – würfle selbst!</strong> Würfel antippen/ziehen oder Knopf tippen. Ergebnis kommt vom Server.'
          : diceVal ? '🎲 Gewürfelt: <strong>' + diceVal + '</strong>' +
              (turnSeat ? ' · ' + esc(seatLabel(room, turnSeat)) + ' zieht' : '')
            : turnSeat ? esc(seatLabel(room, turnSeat)) + ' würfelt … (Bot würfelt selbst sichtbar)'
              : 'Warten aufs Würfeln …') + '</p>' +
        (canRoll ? '<button type="button" class="playbtn dice-btn" data-roll-btn="1" data-focus-key="roll-btn">🎲 Selbst würfeln</button>' : '') +
        '</div></div>';
    } else if (room.gameType === 'mill') {
      html += boardWrap(millBoard(room, st, isPlayer && room.status === 'playing' ? actions : []), 'Mühle-Brett');
    } else if (['chess', 'checkers', 'connect4', 'tictactoe', 'memory', 'sudoku', 'battleship'].indexOf(room.gameType) >= 0) {
      html += boardWrap(gridBoard(room, st, isPlayer && room.status === 'playing' ? actions : []),
        { chess: 'Schachbrett', checkers: 'Dame-Brett', mill: 'Mühle-Brett', connect4: 'Vier-gewinnt-Brett',
          tictactoe: 'Tic-Tac-Toe', memory: 'Memory-Tisch', sudoku: 'Sudoku',
          battleship: 'Schuss-Brett' }[room.gameType]);
    } else if (['maumau', 'stack', 'domino'].indexOf(room.gameType) >= 0) {
      var canPlay = isPlayer && room.status === 'playing' &&
        actions.some(function (a) { return a.id === 'play'; });
      html += boardWrap(cardsTable(room, st, canPlay), 'Kartentisch');
    } else if (room.gameType === 'kniffel' && Array.isArray(st.dice)) {
      // Behalten per Wuerfel-Tipp waehlen (wie in den Regeln),
      // gewuerfelt wird mit dem Knopf unten.
      var keptKey = room.id + ':' + (st.turn_seat || '') + ':' +
        st.dice.join(',') + ':' + st.rolls_left;
      if (kniffelKeptKey !== keptKey) {
        kniffelKeptKey = keptKey;
        kniffelKept = (st.kept || []).map(Boolean);
        while (kniffelKept.length < 5) kniffelKept.push(false);
      }
      var canKeep = canRoll && st.rolls_left != null && st.rolls_left < 3;
      html += '<div class="dice-row">' + st.dice.map(function (d, di) {
        return dice3d(d, false, false, { index: canKeep ? di : null,
          kept: !!(kniffelKept && kniffelKept[di]),
          label: 'Würfel ' + (di + 1) + ' zeigt ' + d +
            (canKeep ? ' – antippen zum ' +
              (kniffelKept[di] ? 'Nicht-mehr-Behalten' : 'Behalten') : '') });
      }).join('') + '</div>' +
        '<p class="roomhint">Würfel: ' + esc(st.dice.join(', ')) +
        (canKeep ? ' · <strong>Würfel antippen = behalten (✓)</strong>, dann unten „Würfeln“ – nur die anderen rollen neu.'
          : canRoll ? ' · <strong>Du würfelst selbst</strong> mit dem Knopf unten.'
          : '') + '</p>';
    } else if (room.gameType === 'dice') {
      var revealedRolls = st.revealed && st.rolls
        ? Object.keys(st.rolls).map(function (seat) {
            return esc(seatLabel(room, seat)) + ': ' + esc(st.rolls[seat]);
          }).join(' · ') : '';
      html += '<div class="dice-row">' + dice3d(st.my_roll || null, false, canRoll) +
        '<p class="roomhint">' + (canRoll ? '<strong>Du würfelst selbst!</strong> Würfel antippen/ziehen oder Knopf unten.'
          : st.my_roll ? 'Dein Wurf: ' + st.my_roll
          : revealedRolls ? 'Würfe: ' + revealedRolls
          : 'Warten auf Würfe …') +
        (revealedRolls && st.my_roll ? '<br>Würfe: ' + revealedRolls : '') + '</p></div>';
    } else if (Array.isArray(st.board) && st.board.length && st.board.every(function (v) {
        return v == null || typeof v !== 'object'; })) {
      html += '<p class="gameboard">' + st.board.map(function (v, i) {
        return '<span>' + esc(v === '' || v == null ? '·' : v) + '<small>' + (i + 1) + '</small></span>';
      }).join('') + '</p>';
    }
    if (st.my_card && st.my_card.length)
      html += '<p class="roomhint">Deine Bingo-Karte: ' + esc(st.my_card.map(function (n) {
        return (st.drawn || []).indexOf(n) >= 0 ? '[' + n + ']' : n; }).join(', ')) +
        ' ([ ] = schon gezogen)</p>';
    var winner = room.winner || st.winner;
    if (winner)
      html += '<p class="gamewinner person winner-pop">' +
        '<span class="trophy" aria-hidden="true">✨</span>' +
        avatarHtml(seatPerson(room, winner.seat, winner)) +
        '<span>🏆 Gewinner: ' + esc(seatLabel(room, winner.seat)) +
        ' – Revanche geht unten mit einem Tipp 🔁</span></p>';
    else if (room.status === 'finished')
      html += '<p class="gamewinner">🏁 Spiel beendet – kein Gewinner (z. B. Gleichstand/Abstimmung).</p>';
    var ranking = room.ranking || st.ranking;
    if (ranking && ranking.length)
      html += '<ol class="gameranking" aria-label="Rangliste">' + ranking.map(function (r) {
        return '<li><span class="person">' +
          avatarHtml(seatPerson(room, r.seat, r), true) +
          '<span>' + esc(r.rank) + '. ' + esc(seatLabel(room, r.seat)) +
          ' – ' + esc(r.score) + ' Punkte' + (r.seat === room.mySeat ? ' (du)' : '') +
          '</span></span></li>';
      }).join('') + '</ol>';
    if (room.status === 'playing' && me && me.spectator)
      html += '<p class="roomhint">👁 Du bist Zuschauer: zusehen + Chat. Mitspielen geht über ' +
        '„Bot-Platz übernehmen“ an einem Bot-Platz oben – Punkte und Hand des Platzes bleiben.</p>';
    else if (room.status === 'playing' && !me)
      html += '<p class="roomhint">Du bist noch nicht Mitglied – erst als Zuschauer beitreten, ' +
        'dann kannst du einen Bot-Platz übernehmen.</p>';
    else if (room.status === 'playing' && actions.length)
      html += '<div class="roombtns">' + actions.map(function (a, i) {
        return '<button type="button" class="detailbtn" data-game-action="' + i +
          '" data-focus-key="action-' + esc(a.id) + '-' + i + '"' +
          (roomBusy ? ' disabled' : '') + '>' + esc(a.label || a.id) + '</button>';
      }).join('') + '</div>';
    else if (room.status === 'playing')
      html += '<p class="roomhint">Gerade kein Zug für dich – der Stand aktualisiert sich automatisch.</p>';
    html += '</div>';
    box.innerHTML = html;
    box.querySelectorAll('[data-game-action]').forEach(function (b) {
      b.onclick = function () { return sendGameAction(actions[Number(b.dataset.gameAction)]); };
    });
    // 3D-Ansicht: Slider + Ziehen auf dem Brett (nicht auf Figuren).
    box.querySelectorAll('[data-board]').forEach(function (r) {
      r.addEventListener('input', function () {
        if (r.dataset.board === 'zoom') boardView.zoom = Number(r.value) / 100;
        else boardView[r.dataset.board] = Number(r.value);
        applyBoardView(box);
      });
    });
    var reset = box.querySelector('[data-board-reset]');
    if (reset) reset.onclick = function () {
      boardView = { tilt: 34, spin: 0, zoom: 1 }; applyBoardView(box);
    };
    box.querySelectorAll('[data-board-preset]').forEach(function (b) {
      b.onclick = function () {
        var v = b.dataset.boardPreset.split(',').map(Number);
        boardView = { tilt: v[0], spin: v[1], zoom: v[2] }; applyBoardView(box);
      };
    });
    var scene = box.querySelector('.board3d-scene');
    if (scene) {
      // Ziehen geht auch ab Figur/Feld (die bedecken das Brett);
      // erst ab 10 px ist es Drehen statt Tippen, der Klick danach
      // wird unterdrueckt, damit kein Zug ausgeloest wird.
      var drag = null, dragged = false, pinch = null;
      var pointers = {};
      scene.addEventListener('pointerdown', function (e) {
        // Figuren/Karten ziehen statt Brett drehen (822/824/827).
        if (e.target.closest('input,[data-draggable],.ludo-token.movable,.hand-card:not(:disabled)')) return;
        pointers[e.pointerId] = { x: e.clientX, y: e.clientY };
        var ids = Object.keys(pointers);
        if (ids.length === 2) {
          var a = pointers[ids[0]], b2 = pointers[ids[1]];
          pinch = { d: Math.hypot(a.x - b2.x, a.y - b2.y), zoom: boardView.zoom };
          drag = null; dragged = true; return;
        }
        drag = { x: e.clientX, y: e.clientY, spin: boardView.spin, tilt: boardView.tilt };
        dragged = false;
      });
      scene.addEventListener('pointermove', function (e) {
        if (pointers[e.pointerId]) pointers[e.pointerId] = { x: e.clientX, y: e.clientY };
        if (pinch && Object.keys(pointers).length === 2) {
          var ids = Object.keys(pointers), a = pointers[ids[0]], b2 = pointers[ids[1]];
          var d = Math.hypot(a.x - b2.x, a.y - b2.y);
          if (pinch.d > 0) boardView.zoom = Math.max(0.7, Math.min(1.4, pinch.zoom * d / pinch.d));
          applyBoardView(box); return;
        }
        if (!drag) return;
        if (!dragged && Math.hypot(e.clientX - drag.x, e.clientY - drag.y) < 10) return;
        dragged = true;
        boardView.spin = Math.max(-70, Math.min(70, drag.spin + (e.clientX - drag.x) / 3));
        boardView.tilt = Math.max(0, Math.min(62, drag.tilt + (e.clientY - drag.y) / 3));
        applyBoardView(box);
      });
      ['pointerup', 'pointercancel', 'pointerleave'].forEach(function (ev) {
        scene.addEventListener(ev, function (e) {
          delete pointers[e.pointerId];
          if (Object.keys(pointers).length < 2) pinch = null;
          drag = null;
        });
      });
      scene.addEventListener('dblclick', function () {
        boardView = { tilt: 34, spin: 0, zoom: 1 }; applyBoardView(box);
      });
      scene.addEventListener('click', function (e) {
        if (dragged) { e.preventDefault(); e.stopPropagation(); dragged = false; }
      }, true);
    }
    // Wuerfeln: nur Spieler am Zug, selbst tippen/ziehen.
    // Kniffel: Wuerfel-Tipp = Behalten waehlen, Knopf wuerfelt.
    function doRoll() {
      if (!rollAction || !canRoll || roomBusy) return;
      // Wuerfel rollt sofort sichtbar; die Zahl kommt vom Server,
      // hier wird kein Ergebnis vorgetaeuscht.
      if (!reducedMotion()) box.querySelectorAll('.dice-scene:not(.kept) .dice3d')
        .forEach(function (d) { d.classList.add('rolling'); });
      roomMsg('🎲 Würfel rollt – Ergebnis kommt vom Server …');
      sendGameAction(rollAction);
    }
    var rollBtn = box.querySelector('[data-roll-btn]');
    if (rollBtn) rollBtn.onclick = doRoll;
    box.querySelectorAll('[data-dice-roll]').forEach(function (d) {
      function activate() {
        if (d.dataset.diceIndex != null && room.gameType === 'kniffel') {
          var di = Number(d.dataset.diceIndex);
          if (!kniffelKept) kniffelKept = [false, false, false, false, false];
          kniffelKept[di] = !kniffelKept[di];
          renderRoom();
          return;
        }
        doRoll();
      }
      d.addEventListener('click', activate);
      d.addEventListener('keydown', function (e) {
        if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); activate(); }
      });
      var sx = null;
      d.addEventListener('pointerdown', function (e) { sx = e.clientX + e.clientY; });
      d.addEventListener('pointerup', function (e) {
        if (sx != null && Math.abs(e.clientX + e.clientY - sx) > 24 &&
            d.dataset.diceIndex == null) doRoll();
        sx = null;
      });
    });
    // Bot-/Fremd-Wurf sichtbar animieren, sobald Server-Ergebnis
    // da ist. Schluessel ueber ALLE Wuerfel + Wuerfe-uebrig, sonst
    // fehlte die Animation bei gleicher erster Zahl (Kniffel).
    var allDice = room.gameType === 'kniffel' && Array.isArray(st.dice)
      ? st.dice.join(',') + ':' + st.rolls_left
      : room.gameType === 'dice'
        ? String(st.my_roll || '') + ':' + (st.revealed ? 'offen' : '')
        : String(diceVal || '');
    var diceKey = room.id + ':' + room.gameType + ':' + allDice + ':' +
      (st.turn_seat || '') + ':' + (st.round || '') + ':' + (st.message || '');
    var hasDiceResult = room.gameType === 'kniffel'
      ? st.rolls_left != null && st.rolls_left < 3
      : room.gameType === 'dice' ? !!(st.my_roll || st.revealed) : !!diceVal;
    if (hasDiceResult && diceKey !== prevDiceKey) {
      // Nur der allererste Render mit Ergebnis animiert nicht
      // (Raum betreten); Wurf nach „noch kein Ergebnis“ schon.
      var first = !prevDiceSeen;
      prevDiceKey = diceKey;
      if (!first && !reducedMotion())
        box.querySelectorAll('.dice-scene:not(.kept) .dice3d').forEach(function (d) {
          d.classList.add('rolling');
          setTimeout(function () { d.classList.remove('rolling'); }, 950);
        });
    } else if (!hasDiceResult) prevDiceKey = '';
    prevDiceSeen = true;
    // Ludo-Figuren: antippen oder ziehen; Schritt-Animation +
    // Schlagen (Figur fliegt zurueck ins Haus).
    box.querySelectorAll('.ludo-token.movable').forEach(function (tok) {
      tok.onclick = function () {
        var act = actions.find(function (a) {
          return a.id === 'move' && a.body && a.body.token === Number(tok.dataset.token);
        });
        if (act) sendGameAction(act);
      };
      tok.addEventListener('pointerdown', function (e) { tok.dataset.sx = e.clientX; tok.dataset.sy = e.clientY; });
      tok.addEventListener('pointerup', function (e) {
        var dx = e.clientX - Number(tok.dataset.sx || e.clientX);
        var dy = e.clientY - Number(tok.dataset.sy || e.clientY);
        if (Math.hypot(dx, dy) > 28) tok.click();
      });
    });
    if (room.gameType === 'ludo' && st.tokens && !reducedMotion()) {
      box.querySelectorAll('.ludo-token').forEach(function (tok) {
        var key = tok.dataset.seat + ':' + tok.dataset.token;
        var now = Number(tok.dataset.pos), before = prevTokens[key];
        if (before != null && before !== now) {
          var pi = (st.players || []).findIndex(function (p) { return p.seat === tok.dataset.seat; });
          var steps = [], p;
          if (now === -1 && before >= 0) {
            tok.classList.add('captured');
            // Geschlagene Figur fliegt sichtbar zurueck ins Haus.
            if (tok.animate) {
              var fromXY = ludoXY(pi, before, Number(tok.dataset.token));
              var toXY = ludoXY(pi, -1, Number(tok.dataset.token));
              tok.animate([
                { left: (fromXY[0] * 9.09 + 4.5) + '%', top: (fromXY[1] * 9.09 + 4.5) + '%', transform: 'translate(-50%,-50%) translateZ(80px) scale(1.3)' },
                { left: (toXY[0] * 9.09 + 4.5) + '%', top: (toXY[1] * 9.09 + 4.5) + '%', transform: 'translate(-50%,-50%) translateZ(26px) scale(1)' }
              ], { duration: 750, easing: 'ease-in-out' });
            }
          }
          else if (before === -1) steps = [0];
          else for (p = before + 1; p <= now; p++) steps.push(p);
          if (steps.length >= 1 && now !== -1) {
            var idx = 0;
            var startXY = ludoXY(pi, before, Number(tok.dataset.token));
            tok.style.left = (startXY[0] * 9.09 + 4.5) + '%';
            tok.style.top = (startXY[1] * 9.09 + 4.5) + '%';
            var iv = setInterval(function () {
              if (idx >= steps.length || !tok.isConnected) { clearInterval(iv); return; }
              var xy = ludoXY(pi, steps[idx++], Number(tok.dataset.token));
              tok.style.left = (xy[0] * 9.09 + 4.5) + '%';
              tok.style.top = (xy[1] * 9.09 + 4.5) + '%';
            }, 220);
          }
        }
        prevTokens[key] = now;
      });
    } else if (room.gameType === 'ludo' && st.tokens) {
      box.querySelectorAll('.ludo-token').forEach(function (tok) {
        prevTokens[tok.dataset.seat + ':' + tok.dataset.token] = Number(tok.dataset.pos);
      });
    }
    // Brett-Felder antippen (Schach/Dame/Muehle/Vier/Tic/Memory/Sudoku).
    box.querySelectorAll('[data-cell]').forEach(function (cell) {
      cell.onclick = function () {
        var i = Number(cell.dataset.cell), t = room.gameType;
        if (!isPlayer || roomBusy) return;
        if (t === 'tictactoe' || t === 'memory') {
          var act = actions.find(function (a) { return a.body && a.body.cell === i; });
          if (act) sendGameAction(act);
          return;
        }
        if (t === 'connect4') {
          var col = i % 7;
          var act2 = actions.find(function (a) { return a.body && a.body.column === col; });
          if (act2) sendGameAction(act2);
          return;
        }
        if (t === 'sudoku' || t === 'battleship') {
          var move = actions.find(function (a) { return a.id === 'move'; });
          if (move) sendGameAction(move, { cell: i });
          return;
        }
        if (t === 'mill' && st.phase === 'remove') {
          var rem = actions.find(function (a) { return a.id === 'remove'; });
          if (rem) sendGameAction(rem, { cell: i });
          return;
        }
        if (t === 'mill' && st.phase === 'place') {
          // Setzen = ein Tipp auf den freien Punkt (vorher wurde
          // erst ein Feld „gewaehlt“ und auf den zweiten gesetzt).
          var place = actions.find(function (a) { return a.id === 'move'; });
          if (place && !st.board[i]) sendGameAction(place, { to: i });
          return;
        }
        // Schach/Dame/Muehle: nur eigene Figur waehlen, dann Ziel.
        var myIdx = (st.players || []).findIndex(function (p) {
          return p.seat === room.mySeat;
        });
        var myColor = myIdx === 0 ? 'w' : 'b';
        function ownPiece(cell) {
          var v = (st.board || [])[cell];
          if (!v) return false;
          if (t === 'chess') return String(v)[0] === myColor;
          return String(v).toLowerCase() === myColor;
        }
        if (selectedCell == null) {
          if (ownPiece(i)) { selectedCell = i; renderRoom(); }
          else roomMsg('Bitte zuerst eine eigene Figur antippen.');
          return;
        }
        if (selectedCell === i) { selectedCell = null; renderRoom(); return; }
        if (ownPiece(i)) { selectedCell = i; renderRoom(); return; }
        var mv = actions.find(function (a) { return a.id === 'move'; });
        var from = selectedCell; selectedCell = null;
        if (mv) sendGameAction(mv, { from: from, to: i });
      };
    });
    // 822: Figur ziehen (Schach/Dame/Muehle) = Auswahl + Ziel in
    // einem Zug; Tippen geht weiter wie bisher.
    var suppressClickUntil = 0;
    box.querySelectorAll('[data-draggable]').forEach(function (cell) {
      var start = null;
      cell.addEventListener('pointerdown', function (e) {
        start = { x: e.clientX, y: e.clientY };
      });
      cell.addEventListener('pointermove', function (e) {
        if (!start || reducedMotion()) return;
        var dx = e.clientX - start.x, dy = e.clientY - start.y;
        if (Math.hypot(dx, dy) > 8) {
          cell.classList.add('dragging');
          cell.style.transform = 'translate(' + dx + 'px,' + dy + 'px) translateZ(40px) scale(1.12)';
        }
      });
      cell.addEventListener('pointerup', function (e) {
        if (!start) return;
        var moved = Math.hypot(e.clientX - start.x, e.clientY - start.y) > 18;
        start = null; cell.classList.remove('dragging'); cell.style.transform = '';
        if (!moved) return;
        suppressClickUntil = Date.now() + 400;
        cell.style.pointerEvents = 'none';
        var under = document.elementFromPoint(e.clientX, e.clientY);
        cell.style.pointerEvents = '';
        var target = under && under.closest ? under.closest('[data-cell]') : null;
        if (target && target !== cell) {
          selectedCell = Number(cell.dataset.cell);
          suppressClickUntil = 0; target.click();
          suppressClickUntil = Date.now() + 400;
        }
      });
      cell.addEventListener('pointercancel', function () {
        start = null; cell.classList.remove('dragging'); cell.style.transform = '';
      });
    });
    box.querySelectorAll('[data-cell]').forEach(function (cell) {
      var orig = cell.onclick;
      if (orig) cell.onclick = function (e) {
        if (Date.now() < suppressClickUntil) return;
        return orig(e);
      };
    });
    // 823: Vier gewinnt – Spalte leuchtet, Geisterstein zeigt die
    // echte Landezeile (unterste freie Zelle der Spalte).
    if (room.gameType === 'connect4') {
      box.querySelectorAll('[data-cell]').forEach(function (cell) {
        function mark() {
          var col = cell.dataset.col, landing = -1;
          for (var r = 5; r >= 0; r--) if (!(st.board || [])[r * 7 + Number(col)]) { landing = r * 7 + Number(col); break; }
          box.querySelectorAll('[data-cell]').forEach(function (c) {
            c.classList.toggle('col-hover', c.dataset.col === col);
            c.classList.toggle('col-landing', Number(c.dataset.cell) === landing);
          });
        }
        cell.addEventListener('pointerover', mark);
        cell.addEventListener('focus', mark);
      });
    }
    // Karten antippen zum Legen.
    box.querySelectorAll('[data-hand]').forEach(function (card) {
      var cardStart = null, cardDragged = false;
      card.onclick = function () {
        if (cardDragged) { cardDragged = false; return; }
        var play = actions.find(function (a) { return a.id === 'play'; });
        if (play) sendGameAction(play, { index: Number(card.dataset.hand) });
      };
      card.addEventListener('pointerdown', function (e) {
        cardStart = { x: e.clientX, y: e.clientY }; cardDragged = false;
      });
      card.addEventListener('pointermove', function (e) {
        if (!cardStart || card.disabled) return;
        var dy = e.clientY - cardStart.y;
        if (dy < -12) card.style.transform = 'translateY(' + Math.max(dy, -90) + 'px) translateZ(40px) rotate(0deg)';
      });
      card.addEventListener('pointerup', function (e) {
        if (!cardStart) return;
        var dy = e.clientY - cardStart.y; cardStart = null;
        card.style.transform = '';
        if (dy < -45 && !card.disabled) {
          cardDragged = true;
          var play2 = actions.find(function (a) { return a.id === 'play'; });
          if (play2) sendGameAction(play2, { index: Number(card.dataset.hand) });
        }
      });
      card.addEventListener('pointercancel', function () {
        cardStart = null; card.style.transform = '';
      });
    });
    // Geraeusche-Quiz: Ton lokal abspielen (Frequenzen vom Server).
    var soundBtn = box.querySelector('[data-sound]');
    if (soundBtn) soundBtn.onclick = function () {
      try {
        var AC = window.AudioContext || window.webkitAudioContext;
        if (!AC) { roomMsg('Ton geht auf diesem Gerät nicht.'); return; }
        var ctx = new AC();
        (st.question.sound || []).forEach(function (freq, i) {
          var o = ctx.createOscillator(), g = ctx.createGain();
          o.frequency.value = freq; o.connect(g); g.connect(ctx.destination);
          g.gain.value = 0.12;
          o.start(ctx.currentTime + i * 0.28); o.stop(ctx.currentTime + i * 0.28 + 0.22);
        });
      } catch (e) { roomMsg('Ton ging gerade nicht.'); }
    };
    // Gewinnen: Konfetti nur bei echtem Server-Gewinner, einmalig.
    if (winner && room.status === 'finished' && !reducedMotion()) {
      var key2 = room.id + ':' + winner.seat;
      if (confettiKey !== key2) {
        confettiKey = key2;
        var conf = document.createElement('div');
        conf.className = 'confetti'; conf.setAttribute('aria-hidden', 'true');
        for (var ci = 0; ci < 60; ci++) {
          var piece = document.createElement('span');
          piece.style.left = Math.random() * 100 + '%';
          piece.style.background = PLAYER_COLORS[ci % 4];
          piece.style.animationDelay = (Math.random() * 0.6) + 's';
          conf.appendChild(piece);
        }
        document.body.appendChild(conf);
        setTimeout(function () { conf.remove(); }, 3600);
      }
    }
  }
  function actionBody(room, a, preset) {
    if (a.body && typeof a.body === 'object') return a.body;
    var t = room.gameType, ask = function (q) {
      return typeof prompt === 'function' ? prompt(q) : null;
    }, v;
    function num(q, min, max) {
      var raw = ask(q); if (raw == null) return null;
      var n = Number(String(raw).trim());
      if (!Number.isInteger(n) || n < min || n > max) {
        roomMsg('⚠️ Bitte eine ganze Zahl von ' + min + ' bis ' + max + ' eingeben – nichts gesendet.');
        return null;
      }
      return n;
    }
    if (t === 'guess' && a.id === 'guess') {
      v = num('Deine Zahl (1–100):', 1, 100); if (v == null) return null;
      return { number: v };
    }
    if ((t === 'word' || t === 'hangman' || t === 'typing') &&
        (a.id === 'guess' || a.id === 'submit')) {
      v = ask(t === 'hangman' ? 'Ein Buchstabe:' : 'Deine Antwort:');
      if (v == null || !v.trim()) return null;
      return { text: t === 'hangman' ? v.trim().slice(0, 1) : v.trim() };
    }
    if (t === 'citycountry' && a.id === 'submit') {
      var cats = (room.state && room.state.categories) || [];
      v = ask('Buchstabe ' + ((room.state && room.state.letter) || '?') +
        ' – Antworten mit Komma trennen (' + cats.join(', ') + '):');
      if (v == null) return null;
      var answers = v.split(',').map(function (x) { return x.trim(); });
      if (cats.length && answers.length !== cats.length) {
        roomMsg('⚠️ Bitte genau ' + cats.length + ' Antworten mit Komma trennen – nichts gesendet.');
        return null;
      }
      return { answers: answers };
    }
    if (t === 'crossword' && a.id === 'submit') {
      var clues = (room.state && room.state.clues) || [];
      var idx = num('Hinweis-Nummer (1–' + Math.max(1, clues.length) + '):', 1, Math.max(1, clues.length));
      if (idx == null) return null;
      v = ask('Dein Wort:'); if (v == null || !v.trim()) return null;
      return { index: idx - 1, text: v.trim() };
    }
    if (t === 'battleship' && a.id === 'move') {
      v = num('Feld-Nummer (1–64, wie auf dem Brett):', 1, 64); if (v == null) return null;
      return { cell: v - 1 };
    }
    if ((t === 'chess' || t === 'checkers') && a.id === 'move') {
      if (preset && preset.from != null) return preset;
      var from = num('Von Feld (1–64):', 1, 64); if (from == null) return null;
      v = num('Nach Feld (1–64):', 1, 64); if (v == null) return null;
      return { from: from - 1, to: v - 1 };
    }
    if (t === 'mill' && a.id === 'remove') {
      if (preset && preset.cell != null) return preset;
      v = num('Feld des Gegnersteins (1–24):', 1, 24); if (v == null) return null;
      return { cell: v - 1 };
    }
    if (t === 'mill' && a.id === 'move') {
      if (preset && preset.to != null) return preset;
      var mf = ask('Von Feld 1–24 (leer lassen = neu setzen):'); if (mf == null) return null;
      v = num('Nach Feld (1–24):', 1, 24); if (v == null) return null;
      if (mf.trim() === '') return { to: v - 1 };
      var mfn = Number(mf.trim());
      if (!Number.isInteger(mfn) || mfn < 1 || mfn > 24) {
        roomMsg('⚠️ Von-Feld bitte 1–24 oder leer – nichts gesendet.'); return null;
      }
      return { from: mfn - 1, to: v - 1 };
    }
    if (t === 'kniffel' && a.id === 'roll') {
      // Behalten per Wuerfel-Tipp gewaehlt (kniffelKept); die
      // Textfrage bleibt nur Fallback ohne Auswahl.
      if (room.state && room.state.rolls_left != null &&
          room.state.rolls_left < 3 && kniffelKept)
        return { kept: kniffelKept.slice(0, 5).map(Boolean) };
      if (room.state && room.state.rolls_left != null && room.state.rolls_left < 3) {
        v = ask('Welche Würfel behalten? Nummern 1–5 mit Komma (leer = keine): ' +
          (room.state.dice || []).join(', '));
        if (v == null) return null;
        var kept = [false, false, false, false, false];
        v.split(',').forEach(function (x) {
          var n = Number(x.trim()); if (n >= 1 && n <= 5) kept[n - 1] = true;
        });
        return { kept: kept };
      }
      return { kept: [false, false, false, false, false] };
    }
    if (t === 'kniffel' && a.id === 'score') {
      var cats2 = ['Einer', 'Zweier', 'Dreier', 'Vierer', 'Fünfer', 'Sechser',
        'Dreierpasch', 'Viererpasch', 'Full House', 'Kleine Straße', 'Große Straße', 'Kniffel', 'Chance'];
      v = ask('Kategorie genau so schreiben:\n' + cats2.join(', '));
      if (v == null || !v.trim()) return null;
      var match = cats2.find(function (c) { return c.toLowerCase() === v.trim().toLowerCase(); });
      if (!match) { roomMsg('⚠️ Kategorie gibt es so nicht – nichts gesendet.'); return null; }
      return { category: match };
    }
    if (['maumau', 'stack', 'domino'].indexOf(t) >= 0 && a.id === 'play') {
      var hand = (room.state && room.state.my_hand) || [];
      var index = preset && preset.index != null ? preset.index
        : num('Nummer aus deiner Hand (1–' + Math.max(1, hand.length) + '):', 1, Math.max(1, hand.length)) - 1;
      if (index == null || index < 0) return null;
      var body = { index: index };
      var card = hand[index];
      if (t === 'domino') {
        var side = ask('Seite: links oder rechts? (leer = rechts)');
        if (side == null) return null;
        body.side = /links/i.test(side) ? 'left' : 'right';
      }
      if (t === 'maumau' && card && card.r === 'B') {
        v = ask('Wunschfarbe: ♠ ♥ ♦ oder ♣ (leer = ♥)');
        if (v == null) return null;
        body.wish = ['♠', '♥', '♦', '♣'].indexOf(v.trim()) >= 0 ? v.trim() : '♥';
      }
      if (t === 'stack' && card && card.c === 'Wild') {
        v = ask('Wunschfarbe: Rot, Blau, Grün oder Gelb (leer = Rot)');
        if (v == null) return null;
        var wish = ['Rot', 'Blau', 'Grün', 'Gelb'].find(function (c) {
          return c.toLowerCase() === v.trim().toLowerCase(); });
        body.wish = wish || 'Rot';
      }
      return body;
    }
    if (t === 'sudoku' && a.id === 'move') {
      var cell = preset && preset.cell != null ? preset.cell + 1
        : num('Feld-Nummer (1–81):', 1, 81);
      if (cell == null) return null;
      v = num('Zahl (1–9):', 1, 9); if (v == null) return null;
      return { cell: cell - 1, value: v };
    }
    if (t === 'racing' && a.id === 'steer') {
      v = num('Spur (1, 2 oder 3):', 1, 3); if (v == null) return null;
      return { lane: v - 1 };
    }
    // Arcade: Richtung/Kraft selbst waehlen statt stiller Defaults.
    if (a.id === 'play' && ['billiard', 'bowling', 'darts', 'minigolf', 'basketball'].indexOf(t) >= 0) {
      var dir = ask(t === 'basketball' ? 'Wurf: flach, mittel oder steil? (leer = mittel)'
        : 'Richtung: links, gerade/mitte oder rechts? (leer = gerade)');
      if (dir == null) return null;
      var power = num('Kraft (10–100, leer geht nicht – z. B. 70):', 10, 100);
      if (power == null) return null;
      var d = dir.trim().toLowerCase();
      if (t === 'darts') return { x: d === 'links' ? -35 : d === 'rechts' ? 35 : 0,
        y: power >= 85 ? -30 : power <= 40 ? 30 : 0 };
      if (t === 'basketball') return { angle: d === 'flach' ? 38 : d === 'steil' ? 66 : 52, power: power };
      if (t === 'bowling') return { angle: d === 'links' ? -6 : d === 'rechts' ? 6 : 0, power: power };
      return { angle: d === 'links' ? -18 : d === 'rechts' ? 18 : 0, power: power };
    }
    return {};
  }
  async function sendGameAction(a, preset) {
    if (!currentRoom || !a || roomBusy) return;
    var body = actionBody(currentRoom, a, preset);
    if (body == null) return; // abgebrochen, nichts gesendet
    setRoomBusy(true);
    try {
      var d = await roomApi('/' + currentRoom.id + '/action', 'POST',
        { action: a.id, body: body });
      if (d.room) setRoom(d, true);
      if (d.ended) roomMsg('🏁 Spiel beendet – Gewinner und Rangliste stehen im Raum.');
      else if (d.bot_moves && d.bot_moves.length)
        roomMsg('✓ Zug gemacht – Bot hat schon geantwortet.');
    } catch (e) { roomError(e, 'Spielzug'); }
    finally { setRoomBusy(false); renderRoom(); }
  }
  function updateChatCount() {
    var n = $('chatInput').value.length;
    $('chatCount').textContent = n ? n + ' / 500 Zeichen' : '';
  }
  async function pollChat() {
    if (!currentRoom) return;
    var roomId = currentRoom.id;
    try {
      for (var page = 0; page < 5; page++) {
        var md = await roomApi('/' + roomId + '/messages?after=' + chatAfter, 'GET');
        if (!currentRoom || currentRoom.id !== roomId) return;
        (md.messages || []).forEach(function (m) {
          if (m.id > chatAfter) chatAfter = m.id;
          if (!chatMsgs.some(function (x) { return x.id === m.id; }))
            chatMsgs.push({ id: m.id, kind: m.is_system ? 'system' : (m.is_ai ? 'ai' : 'human'),
              is_system: !!m.is_system, is_ai: !!m.is_ai,
              user_id: m.user_id == null ? null : m.user_id,
              username: m.username || null,
              avatar_url: m.is_ai ? null : safeAvatarUrl(m.avatar_url),
              name: m.is_ai ? (m.display_name || '') : (m.display_name || m.username),
              role: m.role, text: m.body, created_at: m.created_at });
        });
        if (!md.truncated) break;
      }
      renderChat();
    } catch (e) { /* Chat-Fehler zeigt pollRoom als veralteten Stand */ }
  }
  async function pollRoom() {
    if (!currentRoom || document.hidden) return;
    var roomId = currentRoom.id;
    try {
      var d = await roomApi('/' + roomId, 'GET');
      // 623: Raum wurde inzwischen verlassen/gewechselt – alte
      // Antwort darf den neuen Stand nicht ueberschreiben.
      if (!currentRoom || currentRoom.id !== roomId) return;
      if (d.room) { currentRoom = normalizeRoom(d.room); pollFails = 0; }
      await pollChat();
      renderRoom();
      if (currentRoom && currentRoom.status === 'finished' && roomPoll) clearInterval(roomPoll);
    } catch (e) {
      if (!currentRoom || currentRoom.id !== roomId) return;
      pollFails++; renderRoom(); // letzten echten Stand behalten + markieren
    }
  }
  // 528 + Engine: Exakt diesen Bot-Sitz per takeover {seat}
  // uebernehmen (Punkte/Hand/Zug bleiben). Im Warteraum gibt es
  // noch keine Sitze – ehrlich generisch, ein Bot weniger.
  async function takeoverSeat(seat, botLabel) {
    if (!currentRoom || roomBusy) return;
    setRoomBusy(true);
    try {
      var d = await roomApi('/' + currentRoom.id + '/takeover', 'POST',
        seat ? { seat: seat } : {});
      setRoom(d, true);
      roomMsg('✓ Du hast den Platz von ' + (d.replaced_bot || botLabel || 'einem Bot') +
        ' übernommen – Punkte, Hand und Spielstand bleiben, das Spiel läuft weiter.');
    } catch (e) {
      roomError(e, botLabel ? 'Platz von ' + botLabel + ' übernehmen' : 'Bot-Platz übernehmen');
      pollRoom(); // ehrlich frischen Stand zeigen (Platz evtl. weg)
    }
    finally { setRoomBusy(false); }
  }
  async function joinRoomById(id, mode) {
    if (roomBusy) return;
    setRoomBusy(true); roomMsg('Beitreten …');
    try {
      var d = await roomApi('/' + id + '/join', 'POST',
        { mode: mode, replace_ai: false });
      setRoom(d);
      roomMsg(mode === 'spectator'
        ? '✓ Als Zuschauer drin: zusehen + Chat. Einen Bot-Platz kannst du unten übernehmen.'
        : d.replaced_ai ? '✓ Du hast einen Bot-Platz übernommen – der Bot ist raus, das Spiel läuft weiter.'
        : '✓ Du bist im Raum. Viel Spaß!');
      $('waitingTitle').scrollIntoView && $('waitingRoom').scrollIntoView({ block: 'start' });
    } catch (e) { roomError(e, 'Beitreten'); }
    finally { setRoomBusy(false); }
  }
  // 521: Oeffentliche Raeume – nur echte Server-Liste, kein Code
  // in der Liste, Beitritt als Spieler oder Zuschauer.
  async function loadPublicRooms() {
    if (roomBusy) { publicRefreshQueued = true; return; }
    setRoomBusy(true);
    $('publicRoomsHint').textContent = 'Öffentliche Räume werden geladen …';
    try {
      var d = await roomApi('', 'GET');
      publicRoomsLoaded = true;
      var rooms = d.rooms || [];
      $('publicRoomsHint').textContent = rooms.length
        ? rooms.length + (rooms.length === 1 ? ' öffentlicher Raum' : ' öffentliche Räume') +
          ' (echte Räume vom Server' + (d.truncated ? ', Liste gekürzt' : '') + ').'
        : 'Gerade keine öffentlichen Räume offen. Erstelle einen mit Sichtbarkeit „Öffentlich“ oder tritt per Code bei.';
      $('publicRooms').innerHTML = rooms.map(function (r) {
        var g = games.find(function (x) { return x.type === r.game_type; });
        var bots = r.ai_fillers || 0;
        // In der Liste kennt der Server nur die Bot-Zahl, nicht
        // welche (Tim/Lisa kann uebernommen sein) – ehrlich zaehlen.
        var botTxt = bots ? ' · 🤖 ' + bots + (bots === 1 ? ' Bot' : ' Bots') + ' (KI)' : '';
        var mine = currentRoom && currentRoom.id === r.id;
        var full = (r.players || 0) + bots >= (r.max_players || 0);
        // Laufendes Spiel: Einstieg nur ueber Bot-Platz (Server-Regel).
        var canPlay = !mine && (r.status === 'playing' ? bots > 0 : (!full || bots > 0));
        return '<li><span>' + esc(g ? g.icon + ' ' + g.title : r.game_type) +
          (r.title ? ' · ' + esc(r.title) : '') + '<br><span class="person inline">' +
          avatarHtml({ name: r.host_display_name || r.host_username,
            username: r.host_username,
            avatar_url: r.host_avatar_url || r.avatar_url }, true) +
          '<span>👤 Host: ' + esc(r.host_display_name || r.host_username || '?') + '</span></span>' +
          ' · ' + (r.status === 'playing' ? '🎮 Spiel läuft' : '⏳ Warteraum') +
          ' · ' + (r.players || 0) + ' Spieler' + botTxt + ' / ' + (r.max_players || '?') +
          ' Plätze · 👁 ' + (r.spectators || 0) + ' Zuschauer' +
          (r.status === 'playing' && bots ? ' · Mitspielen übernimmt einen Bot-Platz'
            : r.status === 'playing' ? ' · läuft ohne Bot, nur Zuschauen'
            : full && bots ? ' · Mitspielen ersetzt einen Bot' : full ? ' · voll, nur Zuschauen' : '') +
          '</span><span class="roombtns">' +
          '<button type="button" class="playbtn" data-join-room="' + r.id + '" data-join-mode="player"' +
          (canPlay ? '' : ' disabled') + '>' + (mine ? 'Du bist drin' : 'Mitspielen') + '</button>' +
          '<button type="button" class="detailbtn" data-join-room="' + r.id + '" data-join-mode="spectator"' +
          (mine ? ' disabled' : '') + '>Zuschauen</button></span></li>';
      }).join('');
      $('publicRooms').querySelectorAll('[data-join-room]').forEach(function (b) {
        b.onclick = function () { return joinRoomById(b.dataset.joinRoom, b.dataset.joinMode); };
      });
    } catch (e) {
      $('publicRoomsHint').textContent = roomErrorText(e, 'Öffentliche Räume laden');
      if (!publicRoomsLoaded) $('publicRooms').innerHTML = '';
    } finally { setRoomBusy(false); }
  }
  $('publicRoomsRefresh').onclick = loadPublicRooms;
  $('roomReopen').onclick = async function () {
    var id = null;
    try { id = sessionStorage.getItem('flivanto-game-room'); } catch (e) {}
    if (!id || roomBusy) return;
    setRoomBusy(true); roomMsg('Letzter Raum wird geöffnet …');
    try {
      var d = await roomApi('/' + id, 'GET');
      setRoom(d);
      roomMsg(currentRoom.myRole
        ? '✓ Raum wieder offen – du bist noch Mitglied.'
        : 'Raum wieder offen, aber du bist kein Mitglied (mehr) – unten kannst du beitreten.');
    } catch (e) {
      try { sessionStorage.removeItem('flivanto-game-room'); } catch (e2) {}
      updateReopenBtn(); roomError(e, 'Letzten Raum öffnen');
    } finally { setRoomBusy(false); }
  };
  function fillRoomMax() {
    var g = games.find(function (x) { return x.type === $('roomGame').value; });
    var sel = $('roomMax'), prev = Number(sel.value);
    if (!g) { sel.innerHTML = ''; return; }
    var html = '';
    for (var n = g.min; n <= g.max; n++)
      html += '<option value="' + n + '">' + n + ' Spielerplätze</option>';
    sel.innerHTML = html;
    sel.value = prev >= g.min && prev <= g.max ? prev : Math.min(g.max, Math.max(g.min, 4));
  }
  function setupRoomFor(type) {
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
  $('roomCreate').onclick = async function () {
    if (!catalogOk) { roomMsg('⚠️ Spiele-Katalog unvollständig – bitte Seite neu laden.'); return; }
    if (roomBusy) return;
    setRoomBusy(true); roomMsg('Raum wird erstellt …');
    try {
      var gg = games.find(function (x) { return x.type === $('roomGame').value; });
      var maxP = Number($('roomMax').value) || (gg ? gg.max : 4);
      var d = await roomApi('', 'POST', {
        game_type: $('roomGame').value,
        title: $('roomTitle').value.trim(),
        visibility: $('roomVisibility').value === 'public' ? 'public' : 'code',
        max_players: maxP,
        // KI fuellt zum Start auf (mind. 2 Plaetze); mehr Bots
        // stellt der Host im Warteraum ein.
        ai_fillers: $('roomAi').value === 'fill' ? Math.max(0, Math.min(maxP - 1, (gg ? gg.min : 2) - 1)) : 0,
        ai_strength: aiStrength()
      });
      if ($('roomSpectator').checked && d.room) {
        try {
          d = await roomApi('/' + d.room.id + '/join', 'POST', { mode: 'spectator', replace_ai: false });
        } catch (e2) {
          setRoom(d);
          roomMsg('✓ Raum erstellt (Code ' + currentRoom.code + '), aber Zuschauer-Wechsel ging nicht: ' +
            (e2.message || 'Fehler') + ' – du bist gerade Spieler/Host im Raum.');
          return;
        }
      }
      setRoom(d);
      roomMsg('✓ Raum erstellt' + (currentRoom.visibility === 'public'
        ? ' und öffentlich in der Liste sichtbar' : '') + '. Code ' + currentRoom.code +
        ' teilen, dann können andere beitreten' +
        (currentRoom.aiFill ? ' – fehlende Plätze füllt die KI (Bot Tim …, Stärke ' + aiStrength() + ').' : '.'));
      if (publicRoomsLoaded) loadPublicRooms();
    } catch (e) { roomError(e, 'Raum erstellen'); }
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
    setRoomBusy(true); roomMsg('Beitreten …');
    try {
      var mode = $('roomSpectator').checked ? 'spectator' : 'player';
      var d = await roomApi('/join', 'POST', { code: code, mode: mode, replace_ai: false });
      setRoom(d);
      roomMsg(mode === 'spectator'
        ? '✓ Als Zuschauer drin: zusehen + Chat. Einen Bot-Platz kannst du unten übernehmen.'
        : d.replaced_ai ? '✓ Du hast einen Bot-Platz übernommen – der Bot ist raus, das Spiel läuft weiter.'
        : '✓ Du bist im Raum. Viel Spaß!');
    } catch (e) { roomError(e, 'Beitreten'); }
    finally { setRoomBusy(false); }
  };
  $('roomCode').addEventListener('keydown', function (e) {
    if (e.key === 'Enter') $('roomJoin').onclick();
  });
  $('roomLeave').onclick = async function () {
    if (!currentRoom || roomBusy) return;
    var isHost = currentRoom.hostId === roomMeId;
    if (isHost && currentRoom.status !== 'finished' && typeof confirm === 'function' &&
        !confirm('Du bist Host: Verlassen beendet den Raum für alle. Wirklich verlassen?')) return;
    setRoomBusy(true);
    try {
      var d = await roomApi('/' + currentRoom.id + '/leave', 'POST', {});
      clearRoom();
      roomMsg(d.room_ended ? 'Raum verlassen und für alle beendet (du warst Host).' : 'Raum verlassen.');
      if (publicRoomsLoaded) loadPublicRooms();
    } catch (e) { roomError(e, 'Raum verlassen'); } // ehrlich: noch drin
    finally { setRoomBusy(false); }
  };
  $('roomEnd').onclick = async function () {
    if (!currentRoom || roomBusy) return;
    if (typeof confirm === 'function' && !confirm('Raum für alle beenden?')) return;
    setRoomBusy(true);
    try {
      var d = await roomApi('/' + currentRoom.id + '/end', 'POST', {});
      setRoom(d);
      roomMsg('Raum beendet. Chat bleibt lesbar, neuer Raum geht oben.');
      if (publicRoomsLoaded) loadPublicRooms();
    } catch (e) { roomError(e, 'Raum beenden'); }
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
    setRoomBusy(true);
    try {
      var d = await roomApi('/' + currentRoom.id + '/ai', 'POST',
        { ai_fillers: n, ai_strength: strength || currentRoom.aiStrength || 'normal' });
      setRoom(d, true);
      roomMsg(n ? '🤖 ' + BOT_NAMES.slice(0, n).join(', ') + ' (KI, Stärke ' +
        currentRoom.aiStrength + ') füllen Plätze – echte Spieler können jeden Bot-Platz übernehmen.'
        : 'Bots entfernt – nur echte Menschen im Raum.');
    } catch (e) { roomError(e, 'KI-Mitspieler einstellen'); renderRoom(); }
    finally { setRoomBusy(false); }
  }
  $('botPlus').onclick = function () { if (currentRoom) return setBots(currentRoom.aiFillers + 1); };
  $('botMinus').onclick = function () { if (currentRoom) return setBots(Math.max(0, currentRoom.aiFillers - 1)); };
  $('hostAiStrength').addEventListener('change', function () {
    if (currentRoom) setBots(currentRoom.aiFillers, this.value);
  });
  $('roomStart').onclick = async function () {
    if (!currentRoom || roomBusy) return;
    setRoomBusy(true);
    try {
      var d = await roomApi('/' + currentRoom.id + '/start', 'POST', {});
      setRoom(d, true);
      roomMsg('🎮 Spiel gestartet' + (currentRoom.aiFill
        ? ' – fehlende Plätze hat die KI übernommen (Bot-Namen in der Liste).' : '.'));
    } catch (e) { roomError(e, 'Spiel starten'); }
    finally { setRoomBusy(false); }
  };
  $('roomShare').onclick = async function () {
    if (!currentRoom || !currentRoom.code) return;
    var link = location.href && location.href.indexOf('http') === 0
      ? location.href.split('#')[0] + '#raum=' + currentRoom.code : '';
    var text = '🎮 Spiel mit mir bei Flivanto! Raum-Code: ' + currentRoom.code +
      (link ? '\n' + link : '');
    try {
      if (navigator.share) { await navigator.share({ title: 'Flivanto Spiele-Raum', text: text, url: link || undefined }); return; }
      throw new Error('no share');
    } catch (e) {
      if (e && e.name === 'AbortError') return;
      try {
        await navigator.clipboard.writeText(text);
        roomMsg('✓ Einladung kopiert – einfach an deine Mitspieler schicken.');
      } catch (e2) {
        roomMsg('Code zum Weitergeben: ' + currentRoom.code);
      }
    }
  };
  // 627: Revanche = neuer Raum gleiches Spiel/Einstellungen,
  // ehrlich mit neuem Code (alter Raum bleibt beendet).
  var rematchBtn = $('roomRematch');
  if (rematchBtn) rematchBtn.onclick = function () {
    if (!currentRoom) return;
    $('roomGame').value = currentRoom.gameType;
    fillRoomMax();
    $('roomMax').value = String(Math.min(Number($('roomMax').max || currentRoom.maxPlayers),
      currentRoom.maxPlayers));
    if (!$('roomMax').value) $('roomMax').selectedIndex = $('roomMax').options.length - 1;
    $('roomVisibility').value = currentRoom.visibility === 'public' ? 'public' : 'code';
    $('roomTitle').value = currentRoom.title || '';
    $('roomAi').value = currentRoom.aiFill ? 'fill' : 'off';
    $('roomAiStrength').value = currentRoom.aiStrength === 'leicht' ? 'leicht' : 'normal';
    roomMsg('🔁 Revanche vorbereitet: Einstellungen übernommen – „Raum erstellen“ tippen, ' +
      'dann den neuen Code teilen. Der alte Raum bleibt beendet.');
    var panel = $('roomPanel');
    if (panel.scrollIntoView) panel.scrollIntoView({ behavior: 'smooth', block: 'start' });
    $('roomCreate').focus({ preventScroll: true });
  };
  async function sendChat() {
    var input = $('chatInput'), text = input.value.trim();
    if (!currentRoom || !text || roomBusy) {
      if (currentRoom && !text) roomMsg('Bitte erst eine Nachricht schreiben.');
      return;
    }
    setRoomBusy(true); $('chatSend').disabled = true;
    try {
      var d = await roomApi('/' + currentRoom.id + '/messages', 'POST', { body: text });
      input.value = ''; updateChatCount();
      if (d.message) {
        if (d.message.id > chatAfter) chatAfter = d.message.id;
        if (!chatMsgs.some(function (x) { return x.id === d.message.id; }))
          chatMsgs.push({ id: d.message.id, kind: 'human',
            user_id: d.message.user_id == null ? roomMeId : d.message.user_id,
            username: d.message.username || null,
            avatar_url: safeAvatarUrl(d.message.avatar_url),
            name: d.message.display_name || d.message.username,
            role: d.message.role, text: d.message.body, created_at: d.message.created_at });
        renderChat();
      } else pollChat();
    } catch (e) { roomError(e, 'Chat-Nachricht senden'); } // Entwurf bleibt stehen
    finally { setRoomBusy(false); renderRoom(); }
  }
  $('chatSend').onclick = sendChat;
  // 828: Schnellnachrichten = echte Chat-Nachrichten von dir,
  // nur wenn du Mitglied bist (sendChat prueft das wie gehabt).
  document.querySelectorAll('[data-quick]').forEach(function (b) {
    b.onclick = function () {
      if (!currentRoom || !meInRoom()) {
        roomMsg('Erst einem Raum beitreten, dann geht der Spiel-Chat.');
        return;
      }
      $('chatInput').value = b.dataset.quick;
      sendChat();
    };
  });
  $('chatInput').addEventListener('keydown', function (e) {
    if (e.key === 'Enter') sendChat();
  });
  $('chatInput').addEventListener('input', updateChatCount);
  // Einladungs-Link #raum=CODE: Code eintragen, Beitreten bleibt
  // deine Entscheidung (Zuschauer-Wahl vorher moeglich).
  function applyRoomHash() {
    var code = extractCode(location.hash || '');
    if (code && /^#raum=/.test(location.hash || '')) {
      $('roomCode').value = code;
      roomMsg('Einladung zu Raum ' + code +
        ': Zuschauer-Häkchen prüfen, dann „Per Code beitreten“ tippen.');
    }
  }
  applyRoomHash();
  window.addEventListener('hashchange', applyRoomHash);
  document.addEventListener('visibilitychange', function () {
    if (!document.hidden && currentRoom) pollRoom();
  });
  // 829: Selbsttest aller 57 auf diesem Geraet: Katalog, Regeln,
  // Raum-Auswahl und Spielerzahlen. Kein Server-Test, kein Fake –
  // das Ergebnis sagt genau das.
  function selfTest57() {
    var types = games.map(function (g) { return g.type; });
    var unique = types.filter(function (t, i) { return types.indexOf(t) === i; });
    var roomSel = $('roomGame');
    var roomOpts = Array.from(roomSel.options || []).map(function (o) { return o.value; });
    if (!roomOpts.length && roomSel.innerHTML)
      roomOpts = Array.from(roomSel.innerHTML.matchAll(/value="([^"]+)"/g)).map(function (m) { return m[1]; });
    var missingRules = types.filter(function (t) { return !RULES[t]; });
    var missingRoom = types.filter(function (t) { return roomOpts.indexOf(t) < 0; });
    var badSizes = games.filter(function (g) {
      return !(g.min >= 1 && g.max >= g.min && g.max <= 20);
    }).map(function (g) { return g.type; });
    var ok = catalogOk && games.length === 57 && unique.length === 57 &&
      !missingRules.length && !missingRoom.length && !badSizes.length;
    return { ok: ok, count: games.length, unique: unique.length,
      previews: Object.keys(PREVIEWS).length,
      missingRules: missingRules, missingRoom: missingRoom, badSizes: badSizes };
  }
  window.FLIVANTO_GAMES_ROOM.selfTest57 = selfTest57;
  var selfBtn = $('selfTest57');
  if (selfBtn) selfBtn.onclick = function () {
    var r = selfTest57(), out = $('selfTestResult');
    if (!out) return;
    out.textContent = r.ok
      ? '✅ Selbsttest auf diesem Gerät: ' + r.count + '/57 Spiele im Katalog, alle mit Regeln, alle im Raum ohne Live wählbar, Spielerzahlen ok (' +
        r.previews + ' mit Vorschau). Echte Räume/Bots prüft erst der Server beim Erstellen.'
      : '⚠️ Selbsttest: ' + r.count + ' Spiele, ' + r.unique + ' eindeutig' +
        (r.missingRules.length ? ', Regeln fehlen: ' + r.missingRules.join(', ') : '') +
        (r.missingRoom.length ? ', im Raum fehlen: ' + r.missingRoom.join(', ') : '') +
        (r.badSizes.length ? ', Spielerzahl kaputt: ' + r.badSizes.join(', ') : '') +
        ' – bitte Seite neu laden.';
  };
  if (!catalogOk) { $('roomCreate').disabled = true; $('roomJoin').disabled = true; }
  renderRoom(); // Warteraum erst zeigen, wenn der Server einen Raum bestaetigt
  updateReopenBtn();


  // ---- Lokaler KI-Test (nur dieses Gerät, keine Server-Punkte) ----
  var local = null;
  function localRender(html, buttons) {
    $('localArea').innerHTML = html + (buttons ? '<div class="roombtns">' + buttons + '</div>' : '');
    $('localArea').querySelectorAll('[data-local-act]').forEach(function (b) {
      b.onclick = function () { localAct(b.dataset.localAct); };
    });
    var inp = $('localGuess');
    if (inp && inp.addEventListener) inp.addEventListener('keydown', function (e) {
      if (e.key === 'Enter') localAct('guess');
    });
  }
  function localScore() {
    return '<p class="roomhint">Stand (nur hier): Du ' + local.myScore + ' – ' +
      local.aiScore + ' 🤖 ' + local.aiName + ' (KI, Stärke ' + aiStrength() + ')</p>';
  }
  function startLocal(mode) {
    if (mode === 'spectate') {
      local = { mode: 'spectate', aName: 'Bot Tim', bName: 'Bot Lisa', aScore: 0, bScore: 0, round: 0 };
      localRender('<p>👁 Zuschauer-Modus lokal: 🤖 Bot Tim (KI) gegen 🤖 Bot Lisa (KI), Würfel-Duell. ' +
        'Du kannst jederzeit einen Platz übernehmen – Punkte bleiben.</p>' +
        '<p class="roomhint">Stand: Bot Tim 0 – 0 Bot Lisa</p>',
        '<button type="button" class="detailbtn" data-local-act="next">Nächste Runde ansehen</button>' +
        '<button type="button" class="detailbtn" data-local-act="take-a">Platz von Bot Tim übernehmen</button>' +
        '<button type="button" class="detailbtn" data-local-act="take-b">Platz von Bot Lisa übernehmen</button>');
      return;
    }
    local = { mode: mode, myScore: 0, aiScore: 0, aiName: 'Bot Tim', lastMove: null,
      secret: 1 + Math.floor(Math.random() * 100), lo: 1, hi: 100, tries: 0 };
    if (mode === 'rps') localRender('<p>✊ Stein-Schere-Papier gegen 🤖 Bot Tim (KI).</p>' + localScore(),
      ['Stein ✊', 'Schere ✌️', 'Papier ✋'].map(function (m, i) {
        return '<button type="button" class="detailbtn" data-local-act="rps-' + i + '">' + m + '</button>';
      }).join(''));
    else if (mode === 'dice') localRender('<p>🎲 Würfel-Duell gegen 🤖 Bot Tim (KI). Höhere Zahl gewinnt die Runde.</p>' + localScore(),
      '<button type="button" class="playbtn" data-local-act="roll">Würfeln</button>');
    else localRender('<p>🔢 Zahlen raten: Ich denke an eine Zahl von 1 bis 100. 🤖 Bot Tim (KI) rät auch mit – wer sie zuerst hat, bekommt den Punkt.</p>' + localScore(),
      '<input id="localGuess" type="number" min="1" max="100" placeholder="Deine Zahl" aria-label="Deine geratene Zahl">' +
      '<button type="button" class="playbtn" data-local-act="guess">Raten</button>');
  }
  function botGuess() {
    var s = aiStrength(), mid = Math.floor((local.lo + local.hi) / 2);
    if (s === 'leicht') return local.lo + Math.floor(Math.random() * (local.hi - local.lo + 1));
    if (s === 'normal' && Math.random() < 0.35) // normaler Spieler, nicht perfekt
      return Math.max(local.lo, Math.min(local.hi, mid + Math.floor(Math.random() * 21) - 10));
    return mid; // normal = wie ein normaler Spieler
  }
  function localAct(act) {
    if (!local) return;
    if (local.mode === 'spectate') {
      if (act === 'next') {
        var a = 1 + Math.floor(Math.random() * 6), b = 1 + Math.floor(Math.random() * 6);
        local.round++;
        if (a > b) local.aScore++; else if (b > a) local.bScore++;
        localRender('<p>Runde ' + local.round + ': 🤖 Bot Tim würfelt ' + a +
          ', 🤖 Bot Lisa würfelt ' + b + (a === b ? ' – unentschieden.' : '.') + '</p>' +
          '<p class="roomhint">Stand: Bot Tim ' + local.aScore + ' – ' + local.bScore + ' Bot Lisa</p>',
          '<button type="button" class="detailbtn" data-local-act="next">Nächste Runde ansehen</button>' +
          '<button type="button" class="detailbtn" data-local-act="take-a">Platz von Bot Tim übernehmen</button>' +
          '<button type="button" class="detailbtn" data-local-act="take-b">Platz von Bot Lisa übernehmen</button>');
      } else if (act === 'take-a' || act === 'take-b') {
        var mine = act === 'take-a';
        local = { mode: 'dice', myScore: mine ? local.aScore : local.bScore,
          aiScore: mine ? local.bScore : local.aScore,
          aiName: mine ? 'Bot Lisa' : 'Bot Tim', lastMove: null };
        localRender('<p>✓ Platz übernommen – deine ' + local.myScore +
          ' Punkte bleiben, Spiel läuft weiter gegen 🤖 ' + local.aiName + ' (KI).</p>' + localScore(),
          '<button type="button" class="playbtn" data-local-act="roll">Würfeln</button>');
      }
      return;
    }
    if (local.mode === 'rps' && act.indexOf('rps-') === 0) {
      var mine2 = Number(act.slice(4)), bot;
      var s = aiStrength();
      if (s === 'leicht' && Math.random() < 0.4) bot = (mine2 + 1) % 3; // Bot macht Fehler
      else if (false && local.lastMove !== null)
        bot = (local.lastMove + 2) % 3; // merkt sich deinen letzten Zug, nicht perfekt
      else bot = Math.floor(Math.random() * 3); // normal = wie normaler Spieler
      local.lastMove = mine2;
      var names = ['Stein ✊', 'Schere ✌️', 'Papier ✋'];
      var result = mine2 === bot ? 'Unentschieden.'
        : (mine2 + 1) % 3 === bot ? 'Du gewinnst die Runde!' : 'Bot Tim gewinnt die Runde.';
      if (result.indexOf('Du ') === 0) local.myScore++;
      else if (result.indexOf('Bot') === 0) local.aiScore++;
      localRender('<p>Du: ' + names[mine2] + ' · 🤖 Bot Tim (KI): ' + names[bot] + ' – ' + result + '</p>' + localScore(),
        names.map(function (m, i) {
          return '<button type="button" class="detailbtn" data-local-act="rps-' + i + '">' + m + '</button>';
        }).join(''));
    } else if (local.mode === 'dice' && act === 'roll') {
      var my = 1 + Math.floor(Math.random() * 6), ai = 1 + Math.floor(Math.random() * 6);
      if (my > ai) local.myScore++; else if (ai > my) local.aiScore++;
      localRender('<p>Du würfelst ' + my + ', 🤖 ' + local.aiName + ' (KI) würfelt ' + ai +
        (my === ai ? ' – unentschieden.' : my > ai ? ' – du gewinnst die Runde!' : ' – ' + local.aiName + ' gewinnt die Runde.') +
        '</p>' + localScore(),
        '<button type="button" class="playbtn" data-local-act="roll">Nochmal würfeln</button>');
    } else if (local.mode === 'guess' && act === 'guess') {
      var inp = $('localGuess'), guess = inp ? Number(inp.value) : NaN;
      if (!Number.isInteger(guess) || guess < 1 || guess > 100) {
        localRender('<p>⚠️ Bitte eine ganze Zahl von 1 bis 100 eingeben.</p>' + localScore(),
          '<input id="localGuess" type="number" min="1" max="100" placeholder="Deine Zahl" aria-label="Deine geratene Zahl">' +
          '<button type="button" class="playbtn" data-local-act="guess">Raten</button>');
        return;
      }
      local.tries++;
      if (guess === local.secret) {
        local.myScore++;
        localRender('<p>🎉 Richtig! Die Zahl war ' + local.secret + ' (Versuch ' + local.tries + ').</p>' + localScore(),
          '<button type="button" class="playbtn" data-local-act="again">Neue Zahl</button>');
        return;
      }
      var bg = botGuess();
      if (bg === local.secret) {
        local.aiScore++;
        localRender('<p>🤖 Bot Tim (KI) hat die ' + local.secret + ' zuerst geraten. Deine Zahl ' + guess + ' war ' +
          (guess < local.secret ? 'zu klein.' : 'zu groß.') + '</p>' + localScore(),
          '<button type="button" class="playbtn" data-local-act="again">Neue Zahl</button>');
        return;
      }
      // 628: Dein Hinweis gilt auch fuer den Bot (faires Rennen).
      if (guess < local.secret) local.lo = Math.max(local.lo, guess + 1);
      else local.hi = Math.min(local.hi, guess - 1);
      if (bg < local.secret) local.lo = Math.max(local.lo, bg + 1);
      else local.hi = Math.min(local.hi, bg - 1);
      localRender('<p>Deine Zahl ' + guess + ' ist ' + (guess < local.secret ? 'zu klein' : 'zu groß') +
        '. 🤖 Bot Tim (KI) riet ' + bg + ' (' + (bg < local.secret ? 'zu klein' : 'zu groß') + '). Weiter geht’s!</p>' + localScore(),
        '<input id="localGuess" type="number" min="1" max="100" placeholder="Deine Zahl" aria-label="Deine geratene Zahl">' +
        '<button type="button" class="playbtn" data-local-act="guess">Raten</button>');
    } else if (act === 'again') {
      var keepMy = local.myScore, keepAi = local.aiScore;
      startLocal('guess');
      local.myScore = keepMy; local.aiScore = keepAi;
      localRender('<p>🔢 Neue Zahl von 1 bis 100 – 🤖 Bot Tim (KI) rät wieder mit.</p>' + localScore(),
        '<input id="localGuess" type="number" min="1" max="100" placeholder="Deine Zahl" aria-label="Deine geratene Zahl">' +
        '<button type="button" class="playbtn" data-local-act="guess">Raten</button>');
    }
  }
  document.querySelectorAll('[data-local]').forEach(function (b) {
    b.onclick = function () { startLocal(b.dataset.local); };
  });
  function sendLocalChat() {
    var input = $('localChatInput'), text = input.value.trim();
    if (!text) return;
    input.value = '';
    var log = $('localChat');
    log.innerHTML += '<p class="chatmsg"><strong>👤 Du (nur hier):</strong> ' + esc(text) + '</p>';
    var reply = /hallo|hi|hey/i.test(text) ? 'Hallo! Ich bin Bot Tim, eine KI – kein echter Mensch. Bereit für eine Runde?'
      : /glück|viel spaß/i.test(text) ? 'Danke, dir auch viel Spaß!'
      : 'Verstanden! Ich bin nur die lokale KI auf diesem Gerät – echte Mitspieler kommen über den Raum-Code dazu.';
    log.innerHTML += '<p class="chatmsg"><strong>🤖 Bot Tim (KI):</strong> ' + esc(reply) + '</p>';
    while (log.children.length > 60) log.removeChild(log.firstChild);
    log.scrollTop = log.scrollHeight;
  }
  $('localChatSend').onclick = sendLocalChat;
  $('localChatInput').addEventListener('keydown', function (e) {
    if (e.key === 'Enter') sendLocalChat();
  });
  // Test-Haken fürs Skript (Raum + lokaler KI-Test).
  window.FLIVANTO_GAMES_ROOM.botNames = BOT_NAMES;
  window.FLIVANTO_GAMES_ROOM.displayName = displayName;
  window.FLIVANTO_GAMES_ROOM.aiStrength = aiStrength;
  window.FLIVANTO_GAMES_ROOM.room = {
    extractCode: extractCode, normalizeRoom: normalizeRoom,
    takeoverSeat: takeoverSeat, sendGameAction: sendGameAction,
    roomErrorText: roomErrorText, loadPublicRooms: loadPublicRooms,
    state: function () { return { room: currentRoom, meId: roomMeId, chatAfter: chatAfter, chat: chatMsgs }; }
  };
  window.FLIVANTO_GAMES_ROOM.board = { ludoXY: ludoXY, dice3d: dice3d,
    gridBoard: gridBoard, millBoard: millBoard, cardsTable: cardsTable, ludoBoard: ludoBoard,
    stateLines: stateLines, actionBody: actionBody, renderGameState: renderGameState, view: function () { return boardView; } };
  window.FLIVANTO_GAMES_ROOM.avatar = { safeAvatarUrl: safeAvatarUrl,
    avatarHtml: avatarHtml, seatPerson: seatPerson, botName: botName };
  window.FLIVANTO_GAMES_ROOM.local = {
    start: startLocal, act: localAct,
    state: function () { return local; }
  };
  window.FLIVANTO_GAMES_ROOM.ready = true;

  // 176: Echter Live-Stand aus der API (wie auf Home) – keine
  // Fake-Zahlen. Aktualisierbar per Knopf und alle 60 s, solange
  // die Seite sichtbar ist; Fehler ehrlich mit Stand-Zeit.
  var liveInFlight = false, liveLoadedAt = 0, lastLiveText = '';
  async function loadLiveStatus() {
    if (liveInFlight) return;
    liveInFlight = true;
    var el = $('liveStatus'), btn = $('refreshLive');
    btn.disabled = true;
    btn.setAttribute('aria-busy', 'true');
    var c = new AbortController(), t = setTimeout(function () { c.abort(); }, 6000);
    try {
      var r = await fetch('/api/live', {
        credentials: 'same-origin', cache: 'no-store',
        headers: { 'x-flivanto-csrf': '1' }, signal: c.signal
      });
      var d = {}; try { d = await r.json(); } catch (e) {}
      if (!r.ok || d.ok === false || !Array.isArray(d.live)) throw new Error('unvollständig');
      var n = d.live.length;
      liveLoadedAt = Date.now();
      var time = new Date(liveLoadedAt).toLocaleTimeString('de-DE');
      lastLiveText = (n
        ? '🔴 ' + (n >= 30 ? 'Mindestens ' : '') + n + (n === 1 ? ' echtes Live läuft' : ' echte Lives laufen') +
          ' gerade – oder starte selbst eins, oder spiele ohne Live im Raum oben.'
        : 'Gerade kein Live – starte selbst eins oder spiele ohne Live im Raum oben.') +
        ' (Stand ' + time + ')';
      el.textContent = lastLiveText;
    } catch (e) {
      // 229: Letzten echten Stand mit Zeit behalten statt ihn zu
      // löschen; ohne je geladenen Stand ehrlich „nicht ladbar“.
      el.textContent = lastLiveText
        ? lastLiveText + ' Aktualisierung gerade fehlgeschlagen – das ist der letzte echte Stand.'
        : 'Live-Stand gerade nicht ladbar. Alle Spiele bleiben über Live erreichbar – einfach nochmal aktualisieren.';
    } finally {
      clearTimeout(t);
      liveInFlight = false;
      btn.disabled = false;
      btn.removeAttribute('aria-busy');
    }
  }
  $('refreshLive').onclick = loadLiveStatus;
  loadLiveStatus();
  setInterval(function () {
    if (!document.hidden) loadLiveStatus();
  }, 60000);
  document.addEventListener('visibilitychange', function () {
    if (!document.hidden && Date.now() - liveLoadedAt > 60000) loadLiveStatus();
  });
})();
