// Snapshot 44: Spiele-Raum. Katalog = window.FLIVANTO_LIVE_GAMES aus
// ../live/games.js (dieselbe Quelle wie der Spiele-Bereich im Live,
// exakt gleiche Namen/IDs/Spielerzahlen). Hier wird nichts gespielt
// und nichts erfunden: Der Button führt ins Live, dort startet der
// Host das Spiel und Gäste spielen mit.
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

  // Kategorie-Chips mit echten Anzahlen aus dem Katalog.
  var chips = $('catChips');
  chips.innerHTML = CATS.map(function (c) {
    var n = c[0] === 'all' ? games.length
      : games.filter(function (g) { return g.category === c[0]; }).length;
    return '<button type="button" class="chip' + (c[0] === cat ? ' on' : '') +
      '" data-cat="' + c[0] + '" aria-pressed="' + (c[0] === cat) + '">' +
      esc(c[1]) + ' (' + n + ')</button>';
  }).join('');
  chips.querySelectorAll('[data-cat]').forEach(function (b) {
    b.onclick = function () {
      cat = b.dataset.cat;
      chips.querySelectorAll('[data-cat]').forEach(function (x) {
        var on = x.dataset.cat === cat;
        x.classList.toggle('on', on);
        x.setAttribute('aria-pressed', String(on));
      });
      render();
    };
  });

  function render() {
    var q = norm($('gameSearch').value.trim());
    var list = games.filter(function (g) {
      return (cat === 'all' || g.category === cat) && (!q || norm(g.title).includes(q));
    });
    $('gameCount').textContent = list.length + ' von ' + games.length +
      ' Spielen · alle nur Multiplayer im Live (Host + Gäste)';
    $('gameEmpty').hidden = list.length > 0;
    $('gameGrid').innerHTML = list.map(function (g) {
      return '<button type="button" class="game" data-game="' + esc(g.type) + '"' +
        ' aria-label="' + esc(g.title) + ' im Live spielen: ' + g.min + ' bis ' + g.max + ' Spieler">' +
        '<span class="ico" aria-hidden="true">' + esc(g.icon) + '</span>' +
        '<span class="h">' + esc(g.title) + '</span>' +
        '<span class="meta">' + g.min + '–' + g.max + ' Spieler · ' +
        esc(CAT_LABEL[g.category] || g.category) + '</span>' +
        '<span class="btn">Im Live spielen →</span></button>';
    }).join('');
    $('gameGrid').querySelectorAll('[data-game]').forEach(function (b) {
      b.onclick = goLive;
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
