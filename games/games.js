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
    mill: 'Vorschau unten = echter Mühle-Plan mit allen 24 Punkten. Im Live wird das Brett aktuell als Raster gezeigt – die Punkte liegen dort in derselben Reihenfolge wie auf dem Plan.',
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
    if (p && BOT_NAMES.indexOf(p.name) >= 0) return p.name;
    var i = p && Number.isInteger(p.aiIndex) ? p.aiIndex : 0;
    return BOT_NAMES[i] || 'Bot ' + (i + 1);
  }
  function displayName(p) {
    if (!p) return '';
    if (p.is_system || p.kind === 'system') return '📣 Flivanto';
    if (p.kind === 'ai' || p.is_ai) return '🤖 ' + botName(p) + ' (KI)';
    return '👤 ' + (p.name || p.display_name || p.username || 'Spieler');
  }
  // 523: Server-Codes sind genau 6 Zeichen A-Z/2-9. Einladungs-Link,
  // Leerzeichen und Bindestriche beim Einfuegen sind okay.
  function extractCode(raw) {
    var s = String(raw || '').trim();
    var m = /#raum=([A-Za-z2-9]{6})/.exec(s) || /[?&]raum=([A-Za-z2-9]{6})/.exec(s);
    var code = (m ? m[1] : s.replace(/[\s-]/g, '')).toUpperCase();
    return /^[A-Z2-9]{6}$/.test(code) ? code : '';
  }
  async function roomApi(path, method, body) {
    var r = await fetch('/api/game-rooms' + path, {
      method: method || 'GET', credentials: 'same-origin', cache: 'no-store',
      headers: { 'content-type': 'application/json', 'x-flivanto-csrf': '1' },
      body: body ? JSON.stringify(body) : undefined
    });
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
  function setRoomBusy(b) {
    roomBusy = b;
    ['roomCreate', 'roomJoin', 'roomStart', 'roomLeave', 'roomEnd',
     'roomRoleSwitch', 'publicRoomsRefresh', 'roomReopen'].forEach(function (id) {
      var el = $(id); if (el) el.setAttribute('aria-busy', b ? 'true' : 'false');
    });
  }
  function meInRoom() {
    return currentRoom && (currentRoom.players || []).find(function (p) { return p.id === roomMeId; });
  }
  function normalizeRoom(r) {
    if (!r) return null;
    var aiIdx = 0;
    var players = (r.members || []).map(function (m) {
      var ai = !!m.is_ai;
      var rawBot = ai ? String(m.display_name || '').replace(/ \(Computer\)$/, '') : '';
      return { id: ai ? 'ai-' + aiIdx : m.user_id,
        name: ai ? (BOT_NAMES.indexOf(rawBot) >= 0 ? rawBot
                    : (BOT_NAMES[aiIdx] || 'Bot ' + (aiIdx + 1)))
                 : (m.display_name || m.username || 'Spieler'),
        kind: ai ? 'ai' : 'human', aiIndex: ai ? aiIdx++ : null,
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
    var log = $('chatLog');
    var nearBottom = log.scrollHeight - log.scrollTop - log.clientHeight < 60;
    log.innerHTML = chatMsgs.map(function (m) {
      var t = m.created_at ? new Date(m.created_at) : null;
      var time = t && !isNaN(t) ? ' <span class="chattime">' +
        t.toLocaleTimeString('de-DE', { hour: '2-digit', minute: '2-digit' }) + '</span>' : '';
      return '<p class="chatmsg' + (m.is_system ? ' system' : '') + '"><strong>' + esc(displayName(m)) +
        (m.role === 'spectator' ? ' 👁' : '') + ':</strong> ' + esc(m.text) + time + '</p>';
    }).join('') || '<p class="chatmsg system">Noch keine Nachrichten. Schreib die erste!</p>';
    if (nearBottom) log.scrollTop = log.scrollHeight;
  }
  function renderRoom() {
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
      return '<li class="' + (p.kind === 'ai' ? 'botseat' : '') + '"><span>' + esc(displayName(p)) +
        (p.kind === 'ai' ? ' <span class="botbadge">Bot – kein Mensch</span>' : '') +
        (p.isHost ? ' 👑 Host' : '') +
        (p.id === roomMeId ? ' (du)' : '') +
        (p.aiSlot != null ? ' · hat Bot-Platz ' + p.aiSlot + ' übernommen' : '') +
        (p.score != null ? ' · ' + p.score + ' Punkte' : '') + '</span>' +
        (p.kind === 'ai' && canTakeover
          ? (room.status === 'playing' && p.seat
            ? '<button type="button" class="detailbtn" data-takeover-seat="' + esc(p.seat) +
              '" data-takeover-bot="' + esc(botName(p)) + '">Platz von ' + esc(botName(p)) +
              ' übernehmen (Punkte/Hand bleiben)</button>'
            : '<button type="button" class="detailbtn" data-takeover-seat="" data-takeover-bot="">' +
              'Bot-Platz übernehmen (ein Bot weniger)</button>') : '') + '</li>';
    }).join('');
    for (var i = 0; i < free; i++)
      seatHtml += '<li class="freeseat"><span>○ Freier Platz – Code teilen oder Bot hinzufügen</span></li>';
    $('playerList').innerHTML = seatHtml || '<li>Noch keine Spieler im Raum.</li>';
    $('spectatorList').innerHTML = spectators.map(function (p) {
      return '<li><span>' + esc(displayName(p)) + ' 👁 Zuschauer' +
        (p.id === roomMeId ? ' (du)' : '') + '</span></li>';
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
  }
  // Engine-Anbindung: state.message/actions/ranking/winner/your_turn
  // echt vom Server; Klick -> POST /api/game-rooms/:id/action.
  function seatLabel(room, seat) {
    var p = (room.players || []).find(function (x) { return x.seat === seat; });
    if (p) return displayName(p);
    var r = (room.ranking || []).find(function (x) { return x.seat === seat; });
    return r ? (r.is_ai ? '🤖 ' + (BOT_NAMES.indexOf(r.name) >= 0 ? r.name : 'Bot') + ' (KI)'
                       : '👤 ' + (r.name || 'Spieler')) : 'Mitspieler';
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
    var html = '<div class="gamestate" aria-live="polite">';
    html += '<p class="gamemsg">' + esc(st.message || 'Spiel läuft.') + '</p>';
    html += '<p class="roomhint">Runde ' + esc(st.round == null ? (room.round || 1) : st.round) +
      (st.your_turn ? ' · <strong>👉 Du bist dran!</strong>'
        : (st.waiting_for && st.waiting_for.length
          ? ' · Warten auf: ' + st.waiting_for.map(function (x) { return esc(seatLabel(room, x)); }).join(', ')
          : '')) + '</p>';
    if (st.question && st.question.q) html += '<p class="gameq">' + esc(st.question.q) + '</p>';
    if (st.phrase) html += '<p class="gameq">Satz: ' + esc(st.phrase) + '</p>';
    if (st.scrambled) html += '<p class="gameq">Buchstaben: ' + esc(st.scrambled) + '</p>';
    if (st.masked) html += '<p class="gameq">' + esc(st.masked) +
      (st.wrong && st.wrong.length ? ' · Falsch: ' + esc(st.wrong.join(', ')) : '') + '</p>';
    if (st.categories && st.categories.length)
      html += '<p class="roomhint">Kategorien: ' + esc(st.categories.join(', ')) + '</p>';
    if (st.clues && st.clues.length)
      html += '<ol class="gameclues">' + st.clues.map(function (c) {
        return '<li>' + esc(c.clue) + ' (' + esc(c.len) + ')' +
          (c.solved_by ? ' ✓ ' + esc(c.answer || '') : '') + '</li>';
      }).join('') + '</ol>';
    if (Array.isArray(st.board) && st.board.length && st.board.every(function (v) {
        return v == null || typeof v !== 'object'; }))
      html += '<p class="gameboard">' + st.board.map(function (v, i) {
        return '<span>' + esc(v === '' || v == null ? '·' : v) + '<small>' + (i + 1) + '</small></span>';
      }).join('') + '</p>';
    if (st.my_hand && st.my_hand.length)
      html += '<p class="roomhint">Deine Hand: ' + st.my_hand.map(function (c, i) {
        return (i + 1) + '. ' + esc(Array.isArray(c) ? c.join('|')
          : (c && typeof c === 'object' ? ((c.r || '') + (c.s || c.c || '')) : c));
      }).join(' · ') + '</p>';
    if (st.my_card && st.my_card.length)
      html += '<p class="roomhint">Deine Bingo-Karte: ' + esc(st.my_card.join(', ')) + '</p>';
    if (st.dice && st.dice.length)
      html += '<p class="roomhint">Würfel: ' + esc(st.dice.join(', ')) + '</p>';
    var winner = room.winner || st.winner;
    if (winner)
      html += '<p class="gamewinner">🏆 Gewinner: ' + esc(seatLabel(room, winner.seat)) + '</p>';
    else if (room.status === 'finished')
      html += '<p class="gamewinner">🏁 Spiel beendet – kein Gewinner (z. B. Gleichstand/Abstimmung).</p>';
    var ranking = room.ranking || st.ranking;
    if (ranking && ranking.length)
      html += '<ol class="gameranking" aria-label="Rangliste">' + ranking.map(function (r) {
        return '<li>' + esc(r.rank) + '. ' + esc(seatLabel(room, r.seat)) +
          ' – ' + esc(r.score) + ' Punkte' + (r.seat === room.mySeat ? ' (du)' : '') + '</li>';
      }).join('') + '</ol>';
    var actions = Array.isArray(st.actions) ? st.actions : [];
    if (room.status === 'playing' && me && me.spectator)
      html += '<p class="roomhint">👁 Du bist Zuschauer: zusehen + Chat. Mitspielen geht über ' +
        '„Bot-Platz übernehmen“ an einem Bot-Platz oben – Punkte und Hand des Platzes bleiben.</p>';
    else if (room.status === 'playing' && !me)
      html += '<p class="roomhint">Du bist noch nicht Mitglied – erst als Zuschauer beitreten, ' +
        'dann kannst du einen Bot-Platz übernehmen.</p>';
    else if (room.status === 'playing' && actions.length)
      html += '<div class="roombtns">' + actions.map(function (a, i) {
        return '<button type="button" class="detailbtn" data-game-action="' + i + '"' +
          (roomBusy ? ' disabled' : '') + '>' + esc(a.label || a.id) + '</button>';
      }).join('') + '</div>';
    else if (room.status === 'playing')
      html += '<p class="roomhint">Gerade kein Zug für dich – der Stand aktualisiert sich automatisch.</p>';
    html += '</div>';
    box.innerHTML = html;
    box.querySelectorAll('[data-game-action]').forEach(function (b) {
      b.onclick = function () { return sendGameAction(actions[Number(b.dataset.gameAction)]); };
    });
  }
  function actionBody(room, a) {
    if (a.body && typeof a.body === 'object') return a.body;
    var t = room.gameType, ask = function (q) {
      return typeof prompt === 'function' ? prompt(q) : null;
    }, v;
    if (t === 'guess' && a.id === 'guess') {
      v = ask('Deine Zahl (1–100):'); if (v == null) return null;
      return { number: Number(v) };
    }
    if ((t === 'word' || t === 'hangman' || t === 'typing') &&
        (a.id === 'guess' || a.id === 'submit')) {
      v = ask(t === 'hangman' ? 'Ein Buchstabe:' : 'Deine Antwort:');
      if (v == null || !v.trim()) return null;
      return { text: v.trim() };
    }
    if (t === 'citycountry' && a.id === 'submit') {
      v = ask('Antworten mit Komma trennen (' +
        ((room.state.categories || []).join(', ')) + '):');
      if (v == null) return null;
      return { answers: v.split(',').map(function (x) { return x.trim(); }) };
    }
    if (t === 'crossword' && a.id === 'submit') {
      var idx = ask('Hinweis-Nummer (1 = erster):'); if (idx == null) return null;
      v = ask('Dein Wort:'); if (v == null || !v.trim()) return null;
      return { index: Number(idx) - 1, text: v.trim() };
    }
    if (t === 'battleship' && a.id === 'move') {
      v = ask('Feld-Nummer (0–63):'); if (v == null) return null;
      return { cell: Number(v) };
    }
    if ((t === 'chess' || t === 'checkers') && a.id === 'move') {
      var from = ask('Von Feld (0–63):'); if (from == null) return null;
      v = ask('Nach Feld (0–63):'); if (v == null) return null;
      return { from: Number(from), to: Number(v) };
    }
    if (t === 'mill' && a.id === 'remove') {
      v = ask('Feld des Gegnersteins (0–23):'); if (v == null) return null;
      return { cell: Number(v) };
    }
    if (t === 'mill' && a.id === 'move') {
      var mf = ask('Von Feld (leer lassen = neu setzen):'); if (mf == null) return null;
      v = ask('Nach Feld (0–23):'); if (v == null) return null;
      return mf.trim() === '' ? { to: Number(v) } : { from: Number(mf), to: Number(v) };
    }
    if (t === 'kniffel' && a.id === 'score') {
      v = ask('Kategorie (z. B. Einser, Dreierpasch, Kniffel):');
      if (v == null || !v.trim()) return null;
      return { category: v.trim() };
    }
    if (['maumau', 'stack', 'domino'].indexOf(t) >= 0 && a.id === 'play') {
      v = ask('Nummer aus deiner Hand (siehe oben):'); if (v == null) return null;
      var body = { index: Number(v) - 1 };
      if (t === 'domino') {
        var side = ask('Seite: links oder rechts? (leer = rechts)');
        if (side == null) return null;
        body.side = /links/i.test(side) ? 'left' : 'right';
      }
      return body;
    }
    if (t === 'sudoku' && a.id === 'move') {
      var cell = ask('Feld-Nummer (0–80):'); if (cell == null) return null;
      v = ask('Zahl (1–9):'); if (v == null) return null;
      return { cell: Number(cell), value: Number(v) };
    }
    if (t === 'racing' && a.id === 'steer') {
      v = ask('Spur (0, 1 oder 2):'); if (v == null) return null;
      return { lane: Number(v) };
    }
    return {};
  }
  async function sendGameAction(a) {
    if (!currentRoom || !a || roomBusy) return;
    var body = actionBody(currentRoom, a);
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
              is_system: !!m.is_system,
              name: m.is_ai ? '' : (m.display_name || m.username),
              role: m.role, text: m.body, created_at: m.created_at });
        });
        if (!md.truncated) break;
      }
      renderChat();
    } catch (e) { /* Chat-Fehler zeigt pollRoom als veralteten Stand */ }
  }
  async function pollRoom() {
    if (!currentRoom || document.hidden) return;
    try {
      var d = await roomApi('/' + currentRoom.id, 'GET');
      if (d.room) { currentRoom = normalizeRoom(d.room); pollFails = 0; }
      await pollChat();
      renderRoom();
      if (currentRoom && currentRoom.status === 'finished' && roomPoll) clearInterval(roomPoll);
    } catch (e) {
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
    if (roomBusy) return;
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
        var botTxt = bots ? ' · 🤖 ' + BOT_NAMES.slice(0, bots).join(', ') + ' (KI)' : '';
        var mine = currentRoom && currentRoom.id === r.id;
        var full = (r.players || 0) + bots >= (r.max_players || 0);
        // Laufendes Spiel: Einstieg nur ueber Bot-Platz (Server-Regel).
        var canPlay = !mine && (r.status === 'playing' ? bots > 0 : (!full || bots > 0));
        return '<li><span>' + esc(g ? g.icon + ' ' + g.title : r.game_type) +
          (r.title ? ' · ' + esc(r.title) : '') + '<br>👤 Host: ' + esc(r.host_username || '?') +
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
            name: d.message.display_name || d.message.username,
            role: d.message.role, text: d.message.body, created_at: d.message.created_at });
        renderChat();
      } else pollChat();
    } catch (e) { roomError(e, 'Chat-Nachricht senden'); } // Entwurf bleibt stehen
    finally { setRoomBusy(false); renderRoom(); }
  }
  $('chatSend').onclick = sendChat;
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
