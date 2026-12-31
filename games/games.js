// Snapshot 46 (KI3): Spiele-Raum, Aufgaben 121-130 (auf 45 aufgebaut).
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
    }
  };

  var games = Array.isArray(window.FLIVANTO_LIVE_GAMES) ? window.FLIVANTO_LIVE_GAMES : [];
  var cat = 'all';

  function $(id) { return document.getElementById(id); }
  function esc(v) {
    return String(v == null ? '' : v).replace(/[&<>"']/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
    });
  }
  function norm(v) {
    return String(v || '').toLowerCase().normalize('NFD')
      .replace(/[\u0300-\u036f]/g, '').replace(/ß/g, 'ss');
  }
  function go(msg, path) {
    if (parent !== window) parent.postMessage(msg, location.origin);
    else location.href = path;
  }
  function goLive() { go('flivanto:open-live', '../live/index.html'); }
  function goHome() { go('flivanto:open-feed', '../feed/index.html'); }

  $('backHome').onclick = goHome;
  $('backHome2').onclick = goHome;
  $('resetSearch').onclick = function () {
    $('gameSearch').value = '';
    cat = 'all';
    syncChips();
    render();
    $('gameSearch').focus();
  };

  // Kategorie-Chips mit echten Anzahlen aus dem Katalog.
  var chips = $('catChips');
  chips.innerHTML = CATS.map(function (c) {
    var n = c[0] === 'all' ? games.length
      : games.filter(function (g) { return g.category === c[0]; }).length;
    return '<button type="button" class="chip' + (c[0] === cat ? ' on' : '') +
      '" data-cat="' + c[0] + '" aria-pressed="' + (c[0] === cat) + '">' +
      esc(c[1]) + ' (' + n + ')</button>';
  }).join('');
  function syncChips() {
    chips.querySelectorAll('[data-cat]').forEach(function (x) {
      var on = x.dataset.cat === cat;
      x.classList.toggle('on', on);
      x.setAttribute('aria-pressed', String(on));
    });
  }
  chips.querySelectorAll('[data-cat]').forEach(function (b) {
    b.onclick = function () { cat = b.dataset.cat; syncChips(); render(); };
  });

  // 74-77/79: Detail-Ansicht je Spiel (Regel, Vorschau, Einschränkung,
  // Ablauf Host/Gäste, ehrliche Punkte-Info). Kein Spielstand, keine Punkte.
  function openDetail(g) {
    var el = $('gameDetail');
    var preview = PREVIEWS[g.type] ? PREVIEWS[g.type]() : '';
    el.innerHTML =
      '<button type="button" class="back" id="detailClose">✕ Schließen</button>' +
      '<p class="detail-ico" aria-hidden="true">' + esc(g.icon) + '</p>' +
      '<h2>' + esc(g.title) + '</h2>' +
      '<p class="meta">' + g.min + '–' + g.max + ' Spieler · ' + esc(CAT_LABEL[g.category] || g.category) + ' · nur Multiplayer im Live</p>' +
      '<p class="rule"><strong>So geht’s:</strong> ' + esc(RULES[g.type] || 'Regel wird im Live erklärt.') + '</p>' +
      (preview ? '<div class="preview">' + preview + '</div>' : '') +
      (NOTES[g.type] ? '<p class="note">ℹ️ ' + esc(NOTES[g.type]) + '</p>' : '') +
      '<p class="note">👥 Nur Host und Gäste spielen mit: Der Host startet das Spiel in seinem Live und lädt Gäste ein. Zuschauer sehen zu und können als Gast mitspielen, wenn der Host sie annimmt. Es gibt keinen Einzelspieler-Modus und keine Computer-Gegner.</p>' +
      '<p class="note">🏆 Punkte und Gewinner gibt es nur echt im laufenden Spiel im Live: Die Punkte stehen dort bei den Spielern, und der Server speichert Punkte und Siege je Live-Raum echt ab. Hier im Spiele-Raum gibt es keine Rangliste und keine Punkte-Anzeige.</p>' +
      '<p class="note">🔁 Revanche: Nach dem Spielende startet der Host dasselbe Spiel im Live einfach neu aus dem Spiele-Bereich, die Gäste treten wieder bei. Einen eigenen Revanche-Knopf gibt es nur beim Live-Battle, nicht bei den Spielen.</p>' +
      '<button type="button" class="livebtn" id="detailLive">Im Live spielen →</button>';
    el.hidden = false;
    $('detailClose').onclick = function () {
      el.hidden = true;
      var card = document.querySelector('[data-detail="' + g.type + '"]');
      if (card) card.focus();
    };
    $('detailLive').onclick = goLive;
    el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    $('detailClose').focus({ preventScroll: true });
  }

  function render() {
    var q = norm($('gameSearch').value.trim());
    var list = games.filter(function (g) {
      // 71: Suche findet Titel, Kategorie und Regel-Wörter.
      var hay = norm(g.title + ' ' + (CAT_LABEL[g.category] || '') + ' ' + (RULES[g.type] || ''));
      return (cat === 'all' || g.category === cat) && (!q || hay.includes(q));
    });
    $('gameCount').textContent = games.length === 57
      ? list.length + ' von 57 Spielen · alle nur Multiplayer im Live (Host + Gäste)'
      : '⚠️ Spiele-Katalog unvollständig geladen (' + games.length + ' von 57) – Seite neu laden.';
    $('gameEmpty').hidden = list.length > 0;
    $('gameGrid').innerHTML = list.map(function (g) {
      return '<article class="game">' +
        '<span class="ico" aria-hidden="true">' + esc(g.icon) + '</span>' +
        '<span class="h">' + esc(g.title) + '</span>' +
        '<span class="meta">' + g.min + '–' + g.max + ' Spieler · ' +
        esc(CAT_LABEL[g.category] || g.category) + '</span>' +
        '<span class="rule">' + esc(RULES[g.type] || '') + '</span>' +
        '<span class="cardbtns">' +
        '<button type="button" class="detailbtn" data-detail="' + esc(g.type) + '"' +
        ' aria-label="Regeln und Details zu ' + esc(g.title) + '">Regeln</button>' +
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
  }
  $('gameSearch').addEventListener('input', render);
  render();

  // Echter Live-Stand aus der API (wie auf Home) – keine Fake-Zahlen.
  (async function () {
    var el = $('liveStatus');
    try {
      var c = new AbortController(), t = setTimeout(function () { c.abort(); }, 6000);
      var r = await fetch('/api/live', {
        credentials: 'same-origin', cache: 'no-store',
        headers: { 'x-flivanto-csrf': '1' }, signal: c.signal
      });
      clearTimeout(t);
      var d = {}; try { d = await r.json(); } catch (e) {}
      if (!r.ok || d.ok === false || !Array.isArray(d.live)) throw new Error('unvollständig');
      var n = d.live.length;
      el.textContent = n
        ? '🔴 ' + (n >= 30 ? 'Mindestens ' : '') + n + (n === 1 ? ' echtes Live läuft' : ' echte Lives laufen') +
          ' gerade – oder starte selbst eins und spiele als Host.'
        : 'Gerade kein Live – starte selbst eins und spiele als Host mit deinen Gästen.';
    } catch (e) {
      el.textContent = 'Live-Stand gerade nicht ladbar. Alle Spiele bleiben über Live erreichbar.';
    }
  })();
})();
