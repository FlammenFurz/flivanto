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
      '<p class="meta">' + g.min + '–' + g.max + ' Spieler · ' + esc(CAT_LABEL[g.category] || g.category) + ' · nur Multiplayer im Live' +
      // 225: Echte Position in der aktuell gefilterten Liste.
      (idx >= 0 ? ' · Spiel ' + (idx + 1) + ' von ' + currentList.length + ' in dieser Liste' : '') + '</p>' +
      '<p class="rule"><strong>So geht’s:</strong> ' + esc(RULES[g.type] || 'Regel wird im Live erklärt.') + '</p>' +
      (preview ? '<div class="preview">' + preview + '</div>' : '') +
      (NOTES[g.type] ? '<p class="note">ℹ️ ' + esc(NOTES[g.type]) + '</p>' : '') +
      '<p class="note">👥 Nur Host und Gäste spielen mit: Der Host startet das Spiel in seinem Live und lädt Gäste ein. Zuschauer sehen zu und können als Gast mitspielen, wenn der Host sie annimmt. Es gibt keinen Einzelspieler-Modus und keine Computer-Gegner.</p>' +
      '<p class="note">🏆 Punkte und Gewinner gibt es nur echt im laufenden Spiel im Live: Die Punkte stehen dort bei den Spielern, und der Server speichert Punkte und Siege je Live-Raum echt ab. Hier im Spiele-Raum gibt es keine Rangliste und keine Punkte-Anzeige.</p>' +
      '<p class="note">🔁 Revanche: Nach dem Spielende startet der Host dasselbe Spiel im Live einfach neu aus dem Spiele-Bereich, die Gäste treten wieder bei. Einen eigenen Revanche-Knopf gibt es nur beim Live-Battle, nicht bei den Spielen.</p>' +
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
      '<p class="copymsg" id="detailCopyMsg" role="status" aria-live="polite"></p>' +
      '<button type="button" class="livebtn" id="detailLive" aria-label="' + esc(g.title) +
      ' im Live spielen: ' + g.min + ' bis ' + g.max + ' Spieler, nur Host und Gäste">Im Live spielen →</button>';
    el.hidden = false;
    $('detailClose').onclick = function () { closeDetail(true); };
    if (prev) $('detailPrev').onclick = function () { openDetail(prev, 'detailPrev'); };
    if (next) $('detailNext').onclick = function () { openDetail(next, 'detailNext'); };
    $('detailFav').onclick = function () { toggleFav(g.type); };
    $('detailLive').onclick = goLive;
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
        ' Gespielt wird nur im Live: Host startet, Gäste spielen mit.');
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
    $('detailCopy').onclick = async function () {
      var btn = $('detailCopy'), msg = $('detailCopyMsg');
      var link = location.href && location.href.indexOf('http') === 0
        ? '\n' + location.href.split('#')[0] + '#spiel=' + g.type : '';
      var text = g.icon + ' ' + g.title + ' (' + g.min + '–' + g.max + ' Spieler, nur Multiplayer im Live)\n' +
        'So geht’s: ' + (RULES[g.type] || '') +
        (NOTES[g.type] ? '\n' + NOTES[g.type] : '') +
        '\nGespielt wird im Live bei Flivanto: Host startet, Gäste spielen mit, Zuschauer sehen zu.' + link;
      async function copyText() {
        if (navigator.clipboard && navigator.clipboard.writeText) {
          await navigator.clipboard.writeText(text); return true;
        }
        var ta = document.createElement('textarea');
        ta.value = text; ta.setAttribute('readonly', '');
        ta.style.position = 'fixed'; ta.style.opacity = '0';
        document.body.appendChild(ta); ta.select();
        var ok = false;
        try { ok = document.execCommand('copy'); } catch (e) {}
        ta.remove();
        return ok;
      }
      try {
        if (navigator.share) {
          try { await navigator.share({ title: g.title, text: text }); return; }
          catch (e) { if (e && e.name === 'AbortError') return; /* sonst kopieren */ }
        }
        if (!(await copyText())) throw new Error('copy failed');
        btn.textContent = '✓ Kopiert';
        msg.textContent = '';
        setTimeout(function () { btn.textContent = '📋 Regeln kopieren / teilen'; }, 2000);
      } catch (e) {
        msg.textContent = 'Kopieren ging auf diesem Gerät nicht – die Regel steht oben und kann markiert werden.';
      }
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
    currentList = filterGames(games, {
      q: q, cat: cat, size: size, sort: sortMode, favOnly: favOnly, favs: favs,
      players: players
    });
    var list = currentList;
    $('gameCount').textContent = catalogOk
      ? list.length + ' von 57 Spielen · alle nur Multiplayer im Live (Host + Gäste)'
      : '⚠️ Spiele-Katalog unvollständig geladen (' + games.length + ' von 57) – Seite neu laden.';
    // 226: Aktive Filter ehrlich zählen + Reset direkt in den Tools
    // (vorher gab es Reset nur im Leerzustand).
    var active = (q ? 1 : 0) + (cat !== 'all' ? 1 : 0) + (size !== 'all' ? 1 : 0) +
      (sortMode !== 'catalog' ? 1 : 0) + (favOnly ? 1 : 0) + (players ? 1 : 0);
    $('activeFilters').textContent = catalogOk && active
      ? active + (active === 1 ? ' Filter aktiv' : ' Filter aktiv') + ' – ' + list.length + ' von 57 Spielen sichtbar.'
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
        '<span class="cardbtns">' +
        '<button type="button" class="detailbtn" data-detail="' + esc(g.type) + '"' +
        ' aria-controls="gameDetail" aria-expanded="' + (currentDetail === g.type) +
        '" aria-label="Regeln und Details zu ' + esc(g.title) + '">Regeln</button>' +
        '<button type="button" class="playbtn" data-game="' + esc(g.type) + '"' +
        ' aria-label="' + esc(g.title) + ' im Live spielen: ' + g.min + ' bis ' + g.max + ' Spieler, nur Host und Gäste">' +
        'Im Live spielen →</button></span></article>';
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
          ' gerade – oder starte selbst eins und spiele als Host.'
        : 'Gerade kein Live – starte selbst eins und spiele als Host mit deinen Gästen.') +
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
