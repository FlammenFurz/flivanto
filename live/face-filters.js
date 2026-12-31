'use strict';
/* Flivanto Gesichtsfilter – komplett selbst gebaut (eigene SVG-Formen,
   keine fremden Assets, keine TikTok-Filter).
   Datenschutz: Erkennung und Zeichnen laufen nur auf diesem Gerät.
   Es werden keine Gesichtsdaten hochgeladen oder gespeichert; gespeichert
   wird lokal nur die Filter-Wahl und die Regler-Position.
   Gesichtserkennung (Snapshot 25, Tracking):
   1. window.FaceDetector (Shape Detection API), wenn das Gerät sie
      anbietet – inkl. Landmarks: Neigung/Drehung aus der Augenlinie,
      Mitte/Größe aus Augen/Nase/Mund verfeinert.
   2. Sonst eigene, einfache lokale Erkennung ohne Kosten und ohne
      fremde Modelle/Assets: Hautflächen-Segmentierung (YCbCr) auf einem
      stark verkleinerten Bild, größte plausible Fläche, Kinn-Linie und
      Neigung aus der Flächenform. Ehrlich ungefähr – bei schlechtem
      Licht/Hintergrund kann sie danebenliegen oder nichts finden.
   3. Ehrlicher Fallback: festes Overlay, das man mit Reglern
      (links/rechts, hoch/runter, Größe, Neigung) aufs Gesicht schiebt.
   Tracking: zeitbasierte Glättung (adaptiv, Totzone gegen Zittern,
   Größe logarithmisch), Geschwindigkeits-Vorhersage zwischen zwei
   Erkennungen, Ausreißer-Tor gegen Sprünge, weiches Zurückgleiten auf
   die Regler-Position, wenn das Gesicht verloren geht. Position,
   Größe und Neigung folgen so Kopf/Gesicht in Live und Erstellen
   (Overlay gespiegelt inkl. umgekehrter Neigung, Aufnahme/Senden im
   Canvas ungespiegelt).
   Diese Datei liegt identisch in live/ und create/. */
(function (global) {

  /* ---------- Eigene SVG-Formen (viewBox 0 0 100 100) ---------- */
  function heart(cx, cy, s) {
    return 'M ' + cx + ' ' + (cy + s * .38) +
      ' C ' + (cx - s * .55) + ' ' + (cy + s * .02) + ' ' + (cx - s * .42) + ' ' + (cy - s * .38) + ' ' + (cx - s * .16) + ' ' + (cy - s * .38) +
      ' C ' + (cx - s * .05) + ' ' + (cy - s * .38) + ' ' + cx + ' ' + (cy - s * .28) + ' ' + cx + ' ' + (cy - s * .18) +
      ' C ' + cx + ' ' + (cy - s * .28) + ' ' + (cx + s * .05) + ' ' + (cy - s * .38) + ' ' + (cx + s * .16) + ' ' + (cy - s * .38) +
      ' C ' + (cx + s * .42) + ' ' + (cy - s * .38) + ' ' + (cx + s * .55) + ' ' + (cy + s * .02) + ' ' + cx + ' ' + (cy + s * .38) + ' Z';
  }
  function sparkle(cx, cy, s) {
    var q = s * .14;
    return 'M ' + cx + ' ' + (cy - s) + ' Q ' + (cx + q) + ' ' + (cy - q) + ' ' + (cx + s) + ' ' + cy +
      ' Q ' + (cx + q) + ' ' + (cy + q) + ' ' + cx + ' ' + (cy + s) +
      ' Q ' + (cx - q) + ' ' + (cy + q) + ' ' + (cx - s) + ' ' + cy +
      ' Q ' + (cx - q) + ' ' + (cy - q) + ' ' + cx + ' ' + (cy - s) + ' Z';
  }
  function flame(cx, cy, s) {
    return 'M ' + cx + ' ' + (cy - s) +
      ' C ' + (cx + s * .34) + ' ' + (cy - s * .34) + ' ' + (cx + s * .5) + ' ' + cy + ' ' + (cx + s * .5) + ' ' + (cy + s * .12) +
      ' C ' + (cx + s * .54) + ' ' + (cy + s * .46) + ' ' + (cx + s * .3) + ' ' + (cy + s * .72) + ' ' + cx + ' ' + (cy + s * .72) +
      ' C ' + (cx - s * .3) + ' ' + (cy + s * .72) + ' ' + (cx - s * .54) + ' ' + (cy + s * .46) + ' ' + (cx - s * .5) + ' ' + (cy + s * .12) +
      ' C ' + (cx - s * .46) + ' ' + (cy - s * .2) + ' ' + (cx - s * .22) + ' ' + (cy - s * .34) + ' ' + (cx - s * .18) + ' ' + (cy - s * .66) +
      ' C ' + (cx - s * .06) + ' ' + (cy - s * .46) + ' ' + (cx + s * .04) + ' ' + (cy - s * .42) + ' ' + cx + ' ' + (cy - s) + ' Z';
  }
  function P(d, fill, stroke, sw, op) { return { d: d, fill: fill || 'none', stroke: stroke || 'none', sw: sw || 0, op: op == null ? 1 : op }; }
  function C(cx, cy, r, fill, op) { return { circle: [cx, cy, r], fill: fill, stroke: 'none', sw: 0, op: op == null ? 1 : op }; }
  function E(cx, cy, rx, ry, fill, op, rot) { return { ellipse: [cx, cy, rx, ry, rot || 0], fill: fill, stroke: 'none', sw: 0, op: op == null ? 1 : op }; }

  /* box: Lage relativ zum Gesichts-Rechteck.
     dx/w in Gesichts-Breiten, dy/h in Gesichts-Höhen. */
  var FILTERS = [
    { id: 'none', name: 'Ohne', icon: '🚫', box: null, shapes: [] },
    { id: 'feuerkrone', name: 'Feuerkrone', icon: '👑',
      box: { dx: -.14, dy: -.57, w: 1.28, h: .66 },
      anchor: { point: 'forehead', ax: .5, ay: .04, pivot: [50, 92], offsetX: 0, offsetY: 0,
        scale: { w: 1.28, h: .66 }, rotateWithHead: true, rotateFactor: 1 },
      shapes: [
        P(flame(14, 40, 24), '#d84315'), P(flame(86, 40, 24), '#d84315'),
        P(flame(30, 32, 28), '#ff6d00'), P(flame(70, 32, 28), '#ff6d00'),
        P(flame(50, 26, 32), '#ff9100'), P(flame(50, 34, 19), '#ffc400'),
        P(flame(50, 40, 10), '#fff59d'),
        P('M6 82 L12 42 L30 62 L50 36 L70 62 L88 42 L94 82 Z', '#ffb300', '#e65100', 2.5),
        P('M50 36 L70 62 L88 42 L94 82 L50 82 Z', '#f57c00', 'none', 0, .45),
        P('M6 82 H94 V93 H6 Z', '#ff8f00', '#bf360c', 2),
        P('M10 86 H90', 'none', '#ffe082', 2, .8),
        C(12, 38, 4.5, '#ffd54f'), C(50, 32, 5, '#ffd54f'), C(88, 38, 4.5, '#ffd54f'),
        C(10.5, 36.5, 1.4, '#fff8e1'), C(48.5, 30.5, 1.6, '#fff8e1'), C(86.5, 36.5, 1.4, '#fff8e1'),
        P('M30 66 L35 73 L30 80 L25 73 Z', '#e91e63', '#ad1457', 1.5),
        P('M50 63 L56 72 L50 81 L44 72 Z', '#00acc1', '#006064', 1.5),
        P('M70 66 L75 73 L70 80 L65 73 Z', '#e91e63', '#ad1457', 1.5),
        C(28.5, 70, 1.3, '#ffffff', .85), C(48, 68.5, 1.5, '#ffffff', .85), C(68.5, 70, 1.3, '#ffffff', .85)
      ] },
    { id: 'teufel', name: 'Teufelshörner', icon: '😈',
      box: { dx: -.15, dy: -.49, w: 1.30, h: .58 },
      anchor: { point: 'forehead', ax: .5, ay: .06, pivot: [50, 94], offsetX: 0, offsetY: 0,
        scale: { w: 1.30, h: .58 }, rotateWithHead: true, rotateFactor: 1 },
      shapes: [
        E(30, 93, 16, 5, '#000000', .18), E(70, 93, 16, 5, '#000000', .18),
        P('M34 94 C14 88 4 54 12 8 C16 38 26 58 46 68 C38 75 34 84 34 94 Z', '#b71c1c', '#5f0000', 2.5),
        P('M66 94 C86 88 96 54 88 8 C84 38 74 58 54 68 C62 75 66 84 66 94 Z', '#b71c1c', '#5f0000', 2.5),
        P('M27 80 C17 70 13 46 17 24 C20 48 28 61 38 68 C33 71 29 75 27 80 Z', '#e53935', 'none', 0, .85),
        P('M73 80 C83 70 87 46 83 24 C80 48 72 61 62 68 C67 71 71 75 73 80 Z', '#e53935', 'none', 0, .85),
        P('M20 58 Q28 62 34 70 M16 40 Q23 46 30 55', 'none', '#7f0000', 2, .55),
        P('M80 58 Q72 62 66 70 M84 40 Q77 46 70 55', 'none', '#7f0000', 2, .55),
        P(sparkle(13, 12, 4), '#ffcdd2', 'none', 0, .9), P(sparkle(87, 12, 4), '#ffcdd2', 'none', 0, .9)
      ] },
    { id: 'katze', name: 'Katzenohren', icon: '🐱',
      box: { dx: -.09, dy: -.49, w: 1.18, h: .56 },
      anchor: { point: 'forehead', ax: .5, ay: .05, pivot: [50, 96], offsetX: 0, offsetY: 0,
        scale: { w: 1.18, h: .56 }, rotateWithHead: true, rotateFactor: 1 },
      shapes: [
        P('M14 97 Q50 56 86 97', 'none', '#4c1d95', 5, .9),
        P('M10 96 L16 12 L56 58 C42 72 24 88 10 96 Z', '#7c3aed', '#3b1470', 2.5),
        P('M90 96 L84 12 L44 58 C58 72 76 88 90 96 Z', '#7c3aed', '#3b1470', 2.5),
        P('M21 80 L24 32 L45 57 C37 66 28 74 21 80 Z', '#ff8fb3'),
        P('M79 80 L76 32 L55 57 C63 66 72 74 79 80 Z', '#ff8fb3'),
        P('M26 70 L28 44 L40 57 C35 62 30 67 26 70 Z', '#f06292', 'none', 0, .8),
        P('M74 70 L72 44 L60 57 C65 62 70 67 74 70 Z', '#f06292', 'none', 0, .8),
        P('M25 85 L29 76 L33 85 L37 77 L41 85', 'none', '#ede9fe', 2.5, .9),
        P('M75 85 L71 76 L67 85 L63 77 L59 85', 'none', '#ede9fe', 2.5, .9),
        C(16, 14, 3, '#ffd54f'), C(84, 14, 3, '#ffd54f'),
        C(15, 13, 1, '#fff8e1'), C(83, 13, 1, '#fff8e1')
      ] },
    { id: 'sonnenbrille', name: 'Sonnenbrille', icon: '🕶️',
      box: { dx: -.11, dy: .19, w: 1.22, h: .40 },
      anchor: { point: 'eyes', ax: .5, ay: .36, pivot: [50, 42], offsetX: 0, offsetY: 0,
        scale: { w: 1.22, h: .40 }, rotateWithHead: true, rotateFactor: 1 },
      shapes: [
        P('M6 36 L0 26 M94 36 L100 26', 'none', '#0a0a12', 5),
        E(26, 90, 20, 4, '#000000', .18), E(74, 90, 20, 4, '#000000', .18),
        P('M6 30 Q6 24 13 24 H39 Q46 24 46 31 V54 C46 74 38 86 26 86 C14 86 6 74 6 54 Z', '#12121e', '#000000', 3),
        P('M54 31 Q54 24 61 24 H87 Q94 24 94 30 V54 C94 74 86 86 74 86 C62 86 54 74 54 54 Z', '#12121e', '#000000', 3),
        P('M11 32 H41 V53 C41 68 35 79 26 79 C17 79 11 68 11 53 Z', '#233247', 'none', 0, .65),
        P('M59 32 H89 V53 C89 68 83 79 74 79 C65 79 59 68 59 53 Z', '#233247', 'none', 0, .65),
        P('M15 74 L31 34 H38 L22 74 Z', '#ffffff', 'none', 0, .22),
        P('M24 76 L38 40 H41 L28 76 Z', '#ffffff', 'none', 0, .14),
        P('M63 74 L79 34 H86 L70 74 Z', '#ffffff', 'none', 0, .22),
        P('M72 76 L86 40 H89 L76 76 Z', '#ffffff', 'none', 0, .14),
        P('M9 28 H43 M57 28 H91', 'none', '#ffd54f', 2.5, .9),
        P('M46 38 Q50 31 54 38', 'none', '#0a0a12', 6),
        P('M46 35 Q50 29 54 35', 'none', '#ffd54f', 2),
        E(47, 52, 2.5, 4, '#374151', .9, 15), E(53, 52, 2.5, 4, '#374151', .9, -15),
        C(7, 34, 2.6, '#ffd54f'), C(93, 34, 2.6, '#ffd54f')
      ] },
    { id: 'herzchen', name: 'Herzchen', icon: '💗',
      box: { dx: -.40, dy: -.32, w: 1.80, h: 1.60 }, anim: 'bob',
      anchor: { point: 'faceCenter', ax: .5, ay: .5, pivot: [50, 50], offsetX: 0, offsetY: -.02,
        scale: { w: 1.80, h: 1.60 }, rotateWithHead: true, rotateFactor: .35 },
      shapes: [
        P(heart(12, 16, 16), '#ff2e88'), P(heart(88, 14, 14), '#ff5ca8'),
        P(heart(7, 44, 11), '#ff8fb3', 'none', 0, .92), P(heart(93, 46, 12), '#e91e63', 'none', 0, .92),
        P(heart(16, 74, 12), '#e91e63'), P(heart(85, 76, 13), '#ff2e88'),
        P(heart(30, 6, 9), '#ff8fb3', 'none', 0, .9), P(heart(70, 5, 8), '#ff5ca8', 'none', 0, .9),
        P(heart(50, 3, 7), '#ff2e88', 'none', 0, .85),
        P(heart(10, 92, 9), '#ff5ca8', 'none', 0, .9), P(heart(90, 93, 9), '#ff8fb3', 'none', 0, .9),
        E(8, 11, 3, 1.8, '#ffffff', .65, -25), E(84.5, 9.5, 2.6, 1.6, '#ffffff', .65, -25),
        E(81.5, 71.5, 2.6, 1.6, '#ffffff', .6, -25),
        P(sparkle(26, 18, 5), '#ffd54f'), P(sparkle(74, 20, 4.5), '#ffd54f'),
        P(sparkle(20, 58, 4), '#ffffff', 'none', 0, .9), P(sparkle(81, 60, 4.5), '#ffffff', 'none', 0, .9),
        C(38, 10, 2.2, '#ff8fb3', .9), C(62, 9, 2, '#ffd54f', .9),
        C(6, 62, 2.2, '#ff2e88', .8), C(95, 64, 2.2, '#ff5ca8', .8)
      ] },
    { id: 'clown', name: 'Clownnase', icon: '🤡',
      box: { dx: .29, dy: .40, w: .42, h: .36 },
      anchor: { point: 'nose', ax: .5, ay: .58, pivot: [50, 50], offsetX: 0, offsetY: 0,
        scale: { w: .42, h: .36 }, rotateWithHead: true, rotateFactor: 1 },
      shapes: [
        E(50, 90, 24, 5, '#000000', .15),
        { circle: [50, 50, 38], fill: '#d32f2f', stroke: '#8e0000', sw: 3, op: 1 },
        C(42, 42, 27, '#ef5350', .85),
        C(38, 36, 16, '#ff8a80', .55),
        P('M24 72 Q50 92 76 72', 'none', '#8e0000', 3, .45),
        E(35, 30, 11, 6, '#ffffff', .75, -28),
        C(30, 26, 3, '#ffffff', .9),
        P(sparkle(80, 18, 6), '#ffd54f'), P(sparkle(18, 76, 4.5), '#fff176', 'none', 0, .9)
      ] },
    { id: 'bart', name: 'Bart', icon: '🧔',
      box: { dx: -.07, dy: .47, w: 1.14, h: .72 },
      anchor: { point: 'cheeks', ax: .5, ay: .56, pivot: [50, 12], offsetX: 0, offsetY: 0,
        scale: { w: 1.14, h: .72 }, rotateWithHead: true, rotateFactor: 1 },
      shapes: [
        P('M7 10 C4 52 18 94 50 98 C82 94 96 52 93 10 C84 28 72 36 62 28 C58 40 42 40 38 28 C28 36 16 28 7 10 Z', '#4e342e', '#2d1b12', 2.5),
        P('M18 44 C20 72 32 90 50 93 C68 90 80 72 82 44 C76 68 66 82 50 84 C34 82 24 68 18 44 Z', '#3e2723', 'none', 0, .65),
        P('M12 24 C10 44 15 62 24 74 M88 24 C90 44 85 62 76 74', 'none', '#8d6e63', 3, .6),
        P('M24 50 C26 66 33 78 42 85 M36 56 C37 70 41 80 46 87 M50 60 V88 M64 56 C63 70 59 80 54 87 M76 50 C74 66 67 78 58 85', 'none', '#795548', 2.5, .7),
        P('M30 54 C32 68 37 78 43 84 M70 54 C68 68 63 78 57 84', 'none', '#bcaaa4', 2, .5),
        E(37, 30, 15, 6.5, '#3e2723', 1, 16), E(63, 30, 15, 6.5, '#3e2723', 1, -16),
        E(37, 27, 12, 3.5, '#6d4c41', .8, 16), E(63, 27, 12, 3.5, '#6d4c41', .8, -16),
        P('M41 42 Q50 48 59 42', 'none', '#a34a52', 4),
        P('M45 49 Q50 52 55 49', 'none', '#c06a70', 2.5, .8)
      ] },
    { id: 'glitzer', name: 'Glitzer', icon: '✨',
      box: { dx: -.34, dy: -.28, w: 1.68, h: 1.52 }, anim: 'twinkle',
      anchor: { point: 'faceCenter', ax: .5, ay: .5, pivot: [50, 50], offsetX: 0, offsetY: -.02,
        scale: { w: 1.68, h: 1.52 }, rotateWithHead: true, rotateFactor: .35 },
      shapes: [
        P(sparkle(11, 14, 11), '#ffd54f'), P(sparkle(89, 12, 10), '#ff8fb3'),
        P(sparkle(6, 42, 8), '#67e8f9'), P(sparkle(94, 44, 9), '#ffd54f'),
        P(sparkle(24, 5, 7), '#ffffff'), P(sparkle(76, 4, 8), '#67e8f9'),
        P(sparkle(50, 3, 5), '#ffd54f', 'none', 0, .9),
        P(sparkle(13, 76, 8), '#ff8fb3'), P(sparkle(87, 78, 7), '#ffffff'),
        P(sparkle(30, 94, 6), '#ffd54f'), P(sparkle(70, 95, 6), '#ff8fb3'),
        P(sparkle(5, 64, 5.5), '#ffffff', 'none', 0, .9), P(sparkle(95, 66, 5.5), '#67e8f9', 'none', 0, .9),
        P(heart(18, 28, 7), '#ff5ca8', 'none', 0, .9), P(heart(83, 30, 6), '#ff2e88', 'none', 0, .9),
        C(34, 12, 2.6, '#ffd54f'), C(66, 10, 2.4, '#ffffff'),
        C(9, 58, 2.4, '#ffd54f', .9), C(91, 60, 2.6, '#67e8f9', .9),
        C(20, 88, 2.2, '#ffffff', .85), C(80, 90, 2.2, '#ffd54f', .85),
        C(42, 96, 2, '#67e8f9', .8), C(58, 97, 2, '#ff8fb3', .8)
      ] }
  ];
  function byId(id) { for (var i = 0; i < FILTERS.length; i++) if (FILTERS[i].id === id) return FILTERS[i]; return FILTERS[0]; }

  function svgFor(id) {
    var f = byId(id);
    var inner = f.shapes.map(function (s) {
      var common = ' fill="' + s.fill + '" stroke="' + s.stroke + '" stroke-width="' + s.sw +
        '" stroke-linejoin="round" stroke-linecap="round" opacity="' + s.op + '"';
      if (s.circle) return '<circle cx="' + s.circle[0] + '" cy="' + s.circle[1] + '" r="' + s.circle[2] + '"' + common + '/>';
      if (s.ellipse) return '<ellipse cx="' + s.ellipse[0] + '" cy="' + s.ellipse[1] + '" rx="' + s.ellipse[2] + '" ry="' + s.ellipse[3] +
        '" transform="rotate(' + s.ellipse[4] + ' ' + s.ellipse[0] + ' ' + s.ellipse[1] + ')"' + common + '/>';
      return '<path d="' + s.d + '"' + common + '/>';
    }).join('');
    return '<svg viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true" focusable="false">' + inner + '</svg>';
  }

  /* Gesichts-Rechteck (normiert, rohe Video-Koordinaten) aus Reglern. */
  function fallbackBox(pos, vw, vh) {
    var w = pos.size, h = w * 1.25 * ((vw || 720) / (vh || 1280));
    return { x: pos.cx - w / 2, y: pos.cy - h / 2, w: w, h: h,
      angle: (pos.rot || 0) * Math.PI / 180, detected: false, source: 'manual' };
  }
  /* Filter-Rechteck in Pixeln eines Ziels der Größe W×H. */
  function filterRect(id, face, W, H) {
    var f = byId(id); if (!f.box || !face) return null;
    return {
      x: (face.x + f.box.dx * face.w) * W,
      y: (face.y + f.box.dy * face.h) * H,
      w: f.box.w * face.w * W,
      h: f.box.h * face.h * H
    };
  }
  /* ---------- Tracking-Mathe (rein, ohne DOM – in Node testbar) ----------
     Gesichts-Box: {x,y,w,h} normiert aufs rohe Video (x/w in Video-
     Breiten, y/h in Video-Höhen), angle = Kopfneigung in Radiant
     (positiv = im Uhrzeigersinn im ungespiegelten Bild), source =
     'landmarks' | 'box' | 'skin' | 'manual'. */
  function normAngle(a) { return Math.atan2(Math.sin(a), Math.cos(a)); }
  function angleDelta(from, to) { return normAngle(to - from); }
  function lerpAngle(a, b, t) { return normAngle(a + angleDelta(a, b) * t); }
  /* Zeitbasierte Glättung: Anteil, der nach dtMs bei Zeitkonstante tauMs
     vom Restfehler abgebaut wird. Unabhängig von der Erkennungsrate. */
  function smoothAlpha(dtMs, tauMs) {
    if (!(dtMs > 0)) return 0;
    return 1 - Math.exp(-dtMs / Math.max(1, tauMs));
  }
  function cloneBox(b) {
    return b ? { x: b.x, y: b.y, w: b.w, h: b.h, angle: b.angle || 0,
      detected: !!b.detected, source: b.source || 'box', confidence: b.confidence } : null;
  }
  function boxCenter(b) { return { x: b.x + b.w / 2, y: b.y + b.h / 2 }; }
  function centerDist(a, b) {
    var ca = boxCenter(a), cb = boxCenter(b);
    return Math.sqrt((ca.x - cb.x) * (ca.x - cb.x) + (ca.y - cb.y) * (ca.y - cb.y));
  }
  /* Ein Glättungsschritt cur -> next. Adaptiv: große Bewegung = kurze
     Zeitkonstante (folgt schnell), kleine = lange (kein Zittern);
     Totzone schluckt Erkennungsrauschen; Größe logarithmisch, damit
     Näherkommen/Weggehen gleichmäßig wirkt; Neigung auf kürzestem Weg. */
  function smoothStep(cur, next, dtMs, tauMs) {
    if (!cur) return cloneBox(next);
    var c = boxCenter(cur), n = boxCenter(next);
    var dx = n.x - c.x, dy = n.y - c.y;
    var err = Math.sqrt(dx * dx + dy * dy) + Math.abs(Math.log(next.w / cur.w));
    var skin = next.source === 'skin' ? 1.35 : 1;
    var tau = tauMs || clamp(170 - err * 420, 55, 170) * skin;
    var a = smoothAlpha(clamp(dtMs, 0, 500), tau);
    var ap = (Math.abs(dx) < .0018 && Math.abs(dy) < .0018) ? 0 : a;
    var nw = cur.w * Math.exp(Math.log(next.w / cur.w) * a);
    var nh = cur.h * Math.exp(Math.log(next.h / cur.h) * a);
    var aErr = Math.abs(angleDelta(cur.angle || 0, next.angle || 0));
    var tauA = tauMs ? tauMs * 1.15 : clamp(210 - aErr * 320, 70, 210) * (next.source === 'skin' ? 1.4 : 1);
    var aa = aErr < .003 ? 0 : smoothAlpha(clamp(dtMs, 0, 500), tauA);
    return { x: c.x + dx * ap - nw / 2, y: c.y + dy * ap - nh / 2, w: nw, h: nh,
      angle: lerpAngle(cur.angle || 0, next.angle || 0, aa),
      detected: next.detected !== false, source: next.source || cur.source || 'box',
      confidence: next.confidence };
  }
  /* Anzeige-Schritt pro Frame: weich (tau 65 ms), aber der Schritt ist
     begrenzt, damit auch die Erst-Erfassung gleitet statt zu springen. */
  function displayStep(disp, target, dtMs) {
    if (!disp) return cloneBox(target);
    var next = smoothStep(disp, target, dtMs, 65);
    var step = centerDist(disp, next), cap = 1.1 * Math.max(0, dtMs) / 1000;
    if (step > cap && step > 0) next = blendBox(disp, next, cap / step);
    next.detected = target.detected; next.source = target.source;
    return next;
  }
  function blendBox(a, b, t) {
    var ca = boxCenter(a), cb = boxCenter(b);
    var w = a.w * Math.exp(Math.log(b.w / a.w) * t);
    var h = a.h * Math.exp(Math.log(b.h / a.h) * t);
    return { x: ca.x + (cb.x - ca.x) * t - w / 2, y: ca.y + (cb.y - ca.y) * t - h / 2,
      w: w, h: h, angle: lerpAngle(a.angle || 0, b.angle || 0, t),
      detected: false, source: b.source || 'manual' };
  }

  /* FaceDetector-Ergebnis -> Box mit Neigung. Landmarks (Augen/Nase/Mund)
     liefern die Augenlinie (Neigung), den Augenabstand (Größe, Soll
     ~0,42 Gesichts-Breiten) und die Gesichtsmitte. Alles gedämpft und
     begrenzt, damit eine einzelne schlechte Landmarke nichts verreißt.
     Ohne brauchbare Augen bleibt die reine Bounding-Box (angle 0). */
  function faceFromDetection(det, vw, vh) {
    if (!det || !det.boundingBox || !(vw > 0) || !(vh > 0)) return null;
    var b = det.boundingBox;
    var box = { x: clamp(b.x / vw, -.25, 1), y: clamp(b.y / vh, -.25, 1),
      w: clamp(b.width / vw, .04, 1.2), h: clamp(b.height / vh, .04, 1.2),
      angle: 0, detected: true, source: 'box' };
    var eyes = [], nose = null, mouth = null;
    (det.landmarks || []).forEach(function (lm) {
      (lm.locations || []).forEach(function (p) {
        if (!p || !isFinite(p.x) || !isFinite(p.y)) return;
        var pt = { x: p.x, y: p.y };
        if (lm.type === 'eye') eyes.push(pt);
        else if (lm.type === 'nose' && !nose) nose = pt;
        else if (lm.type === 'mouth' && !mouth) mouth = pt;
      });
    });
    if (eyes.length < 2) return box;
    eyes.sort(function (p, q) { return p.x - q.x; });
    var e1 = eyes[0], e2 = eyes[eyes.length - 1];
    var dxPx = e2.x - e1.x, dyPx = e2.y - e1.y;
    var eyeDist = Math.sqrt(dxPx * dxPx + dyPx * dyPx);
    if (!(eyeDist > .18 * b.width && eyeDist < 1.1 * b.width)) return box;
    var angle = clamp(Math.atan2(dyPx, dxPx), -.75, .75);
    var ratio = clamp((eyeDist / .42) / b.width, .75, 1.33);
    var wPx = b.width * Math.exp(Math.log(ratio) * .35);
    var hPx = b.height * (wPx / b.width);
    var u = { x: Math.cos(angle), y: Math.sin(angle) };   /* Gesichts-rechts */
    var v = { x: -Math.sin(angle), y: Math.cos(angle) };  /* Gesichts-unten */
    /* Soll-Lage der Landmarken in der Box (Anteil von Breite/Höhe). */
    var refs = [{ p: { x: (e1.x + e2.x) / 2, y: (e1.y + e2.y) / 2 }, lx: .5, ly: .40, wt: 2 }];
    if (nose) refs.push({ p: nose, lx: .5, ly: .58, wt: 1 });
    if (mouth) refs.push({ p: mouth, lx: .5, ly: .78, wt: 1 });
    var sx = 0, sy = 0, sw = 0;
    refs.forEach(function (r) {
      sx += (r.p.x - u.x * (r.lx - .5) * wPx - v.x * (r.ly - .5) * hPx) * r.wt;
      sy += (r.p.y - u.y * (r.lx - .5) * wPx - v.y * (r.ly - .5) * hPx) * r.wt;
      sw += r.wt;
    });
    var cxPx = b.x + b.width / 2, cyPx = b.y + b.height / 2;
    var shiftX = sx / sw - cxPx, shiftY = sy / sw - cyPx;
    var shiftLen = Math.sqrt(shiftX * shiftX + shiftY * shiftY), maxShift = .1 * wPx;
    if (shiftLen > maxShift) { shiftX *= maxShift / shiftLen; shiftY *= maxShift / shiftLen; }
    cxPx += shiftX * .45; cyPx += shiftY * .45;
    return { x: clamp(cxPx / vw - wPx / vw / 2, -.25, 1),
      y: clamp(cyPx / vh - hPx / vh / 2, -.25, 1),
      w: clamp(wPx / vw, .04, 1.2), h: clamp(hPx / vh, .04, 1.2),
      angle: angle, detected: true, source: 'landmarks' };
  }

  /* Eigene lokale Erkennung ohne FaceDetector: Hautfarbe in YCbCr
     (bereichsweit für viele Hauttöne, verwirft z. B. sattes Rot),
     größte plausible zusammenhängende Fläche. Kinn = Zeile unter der
     breitesten Stelle, ab der die Fläche schmal wird (Hals); Neigung
     aus dem Versatz von Stirn- zu Kinn-Schwerpunkt. Läuft auf einem
     ~72 px breiten Bild, rein lokal, nichts wird gespeichert. */
  function isSkin(r, g, b) {
    if (r < 60 || g < 30 || b < 15 || r <= g || r <= b || r - g <= 8) return false;
    var mx = Math.max(r, g, b), mn = Math.min(r, g, b);
    if (mx - mn < 14) return false;
    var cb = 128 - .168736 * r - .331264 * g + .5 * b;
    var cr = 128 + .5 * r - .418688 * g - .081312 * b;
    return cb > 72 && cb < 132 && cr > 128 && cr < 180;
  }
  function skinFaceFromPixels(data, w, h, prev) {
    if (!data || !(w > 8) || !(h > 8) || data.length < w * h * 4) return null;
    var n = w * h, mask = new Uint8Array(n), label = new Int32Array(n), i;
    for (i = 0; i < n; i++) {
      label[i] = -1;
      if (isSkin(data[i * 4], data[i * 4 + 1], data[i * 4 + 2])) mask[i] = 1;
    }
    var comps = [], stack = new Int32Array(n);
    for (i = 0; i < n; i++) {
      if (!mask[i] || label[i] >= 0) continue;
      var id = comps.length, sp = 0, count = 0;
      var minx = w, maxx = 0, miny = h, maxy = 0, sumx = 0, sumy = 0;
      stack[sp++] = i; label[i] = id;
      while (sp > 0) {
        var p = stack[--sp], px = p % w, py = (p - px) / w;
        count++; sumx += px; sumy += py;
        if (px < minx) minx = px; if (px > maxx) maxx = px;
        if (py < miny) miny = py; if (py > maxy) maxy = py;
        if (px > 0 && mask[p - 1] && label[p - 1] < 0) { label[p - 1] = id; stack[sp++] = p - 1; }
        if (px < w - 1 && mask[p + 1] && label[p + 1] < 0) { label[p + 1] = id; stack[sp++] = p + 1; }
        if (py > 0 && mask[p - w] && label[p - w] < 0) { label[p - w] = id; stack[sp++] = p - w; }
        if (py < h - 1 && mask[p + w] && label[p + w] < 0) { label[p + w] = id; stack[sp++] = p + w; }
      }
      comps.push({ count: count, minx: minx, maxx: maxx, miny: miny, maxy: maxy,
        cx: sumx / count, cy: sumy / count });
    }
    var prior = prev ? boxCenter(prev) : { x: .5, y: .42 };
    var best = null, bestScore = 0;
    comps.forEach(function (c, idx) {
      var bw = c.maxx - c.minx + 1, bh = c.maxy - c.miny + 1;
      var fill = c.count / (bw * bh);
      if (c.count < .015 * n || bw < .14 * w || bh < .12 * h || bw > .95 * w || fill < .32) return;
      var ddx = c.cx / w - prior.x, ddy = c.cy / h - prior.y;
      var score = c.count * Math.exp(-Math.sqrt(ddx * ddx + ddy * ddy) * (prev ? 2.2 : 1.1));
      if (score > bestScore) { bestScore = score; best = c; best.id = idx; best.fill = fill; }
    });
    if (!best) return null;
    var rows = new Float64Array(h), cols = new Float64Array(w);
    for (i = 0; i < n; i++) if (label[i] === best.id) { cols[i % w]++; rows[(i - i % w) / w]++; }
    function percentile(hist, total, q) {
      var acc = 0, target = total * q;
      for (var k = 0; k < hist.length; k++) { acc += hist[k]; if (acc >= target) return k; }
      return hist.length - 1;
    }
    var x1 = percentile(cols, best.count, .015), x2 = percentile(cols, best.count, .985);
    var top = percentile(rows, best.count, .01);
    var widest = top, widestW = 0, y;
    for (y = top; y < h; y++) {
      var rw = rows[y] + (rows[y - 1] || 0) + (rows[y + 1] || 0);
      if (rw > widestW) { widestW = rw; widest = y; }
    }
    var chin = percentile(rows, best.count, .96), narrow = 0;
    for (y = widest + 1; y < h; y++) {
      var wRow = rows[y] + (rows[y - 1] || 0) + (rows[y + 1] || 0);
      if (wRow < .52 * widestW) { if (++narrow >= 2) { chin = y - 1; break; } }
      else narrow = 0;
    }
    if (chin - top < .1 * h) chin = Math.min(h - 1, top + .1 * h);
    var faceW = (x2 - x1 + 1) * 1.1;
    var skinH = chin - top + 1;
    var faceH = skinH * 1.22;
    var aspect = faceH / faceW;
    if (aspect < .9 || aspect > 1.6) faceH = faceW * clamp(aspect, .9, 1.6);
    var cx = (x1 + x2) / 2, cy = top - .12 * faceH + faceH / 2;
    /* Neigung: Stirn-Band gegen Kinn-Band (gedämpft, begrenzt). */
    var band = Math.max(2, Math.round(skinH * .25));
    var tSum = 0, tCnt = 0, bSum = 0, bCnt = 0;
    for (i = 0; i < n; i++) {
      if (label[i] !== best.id) continue;
      var ix = i % w, iy = (i - ix) / w;
      if (iy < top + band) { tSum += ix; tCnt++; }
      if (iy > chin - band) { bSum += ix; bCnt++; }
    }
    var angle = 0;
    if (tCnt > 20 && bCnt > 20 && skinH > 12)
      angle = clamp(Math.atan2(tSum / tCnt - bSum / bCnt, skinH - band) * .7, -.4, .4);
    return { x: clamp(cx / w - faceW / w / 2, -.25, 1),
      y: clamp(cy / h - faceH / h / 2, -.25, 1),
      w: clamp(faceW / w, .05, 1.1), h: clamp(faceH / h, .05, 1.1),
      angle: angle, detected: true, source: 'skin',
      confidence: clamp(.35 + best.fill * .5 + Math.min(.2, best.count / n), 0, 1) };
  }

  /* Tracker: hält die geglättete Box + Geschwindigkeit, sagt die Lage
     zwischen Erkennungen kurz voraus (gegen Nachziehen) und gleitet bei
     Verlust weich auf die Regler-Position zurück statt zu springen.
     Ausreißer (Sprung/Größenwechsel) brauchen eine Bestätigung. */
  function createTracker() {
    var cur = null, vel = { x: 0, y: 0, w: 0, h: 0, a: 0 };
    var lastAt = 0, seenAt = 0, pending = null, pendingAt = 0;
    function accept(next, now, dtMs) {
      var before = cur, dtSec = Math.max(.016, dtMs / 1000);
      cur = smoothStep(cur, next, dtMs);
      if (before) {
        var cb = boxCenter(before), ca = boxCenter(cur);
        var inst = { x: clamp((ca.x - cb.x) / dtSec, -1.2, 1.2),
          y: clamp((ca.y - cb.y) / dtSec, -1.2, 1.2),
          w: clamp(Math.log(cur.w / before.w) / dtSec, -1.5, 1.5),
          h: clamp(Math.log(cur.h / before.h) / dtSec, -1.5, 1.5),
          a: clamp(angleDelta(before.angle || 0, cur.angle || 0) / dtSec, -2.5, 2.5) };
        ['x', 'y', 'w', 'h', 'a'].forEach(function (k) { vel[k] = vel[k] * .55 + inst[k] * .45; });
      }
      lastAt = now; seenAt = now;
      return true;
    }
    return {
      update: function (next, now) {
        if (!next) return false;
        if (!cur) { cur = cloneBox(next); lastAt = seenAt = now; pending = null; return true; }
        var dt = clamp(now - lastAt, 16, 400);
        var ratio = next.w / cur.w;
        var jump = centerDist(cur, next);
        if (now - seenAt < 900 && (jump > .34 || ratio > 1.9 || ratio < .52)) {
          if (pending && now - pendingAt < 700 && centerDist(pending, next) < .14) {
            pending = null;
            return accept(next, now, Math.max(dt, 260)); /* bestätigt: zügig hinübergleiten */
          }
          pending = cloneBox(next); pendingAt = now;
          return false;
        }
        pending = null;
        return accept(next, now, dt);
      },
      /* Startpunkt fürs Hingleiten (Regler-Position), wenn nichts
         Aktuelles da ist – verhindert den Sprung beim ersten Treffer. */
      seed: function (box, now) {
        if (cur && now - seenAt <= 1800) return;
        cur = cloneBox(box); vel = { x: 0, y: 0, w: 0, h: 0, a: 0 };
        /* seenAt bewusst >1500 ms alt: noch nichts erkannt (Status/
           Regler ehrlich), aber <1800 ms, damit der erste Treffer von
           hier aus gleitet statt zu springen. */
        lastAt = now - 140; seenAt = now - 1600; pending = null;
      },
      sample: function (now, fallback) {
        if (!cur) return cloneBox(fallback);
        var age = now - seenAt;
        if (age > 1800) return cloneBox(fallback || cur);
        var predMs = age <= 130 ? age * .65 : 130 * .65 * Math.exp(-(age - 130) / 350);
        var ps = predMs / 1000, c = boxCenter(cur);
        var w = cur.w * Math.exp(vel.w * ps), h = cur.h * Math.exp(vel.h * ps);
        var out = { x: c.x + vel.x * ps - w / 2, y: c.y + vel.y * ps - h / 2, w: w, h: h,
          angle: clamp((cur.angle || 0) + vel.a * ps, -.8, .8),
          detected: age < 1500, source: cur.source, confidence: cur.confidence, age: age };
        if (age > 750 && fallback) {
          var t = (age - 750) / 1050; t = t * t * (3 - 2 * t);
          var blended = blendBox(out, fallback, t);
          blended.age = age;
          return blended;
        }
        return out;
      },
      lastSeen: function () { return seenAt; },
      state: function () { return { cur: cloneBox(cur), vel: { x: vel.x, y: vel.y, w: vel.w, h: vel.h, a: vel.a }, seenAt: seenAt }; },
      reset: function () { cur = null; seenAt = 0; lastAt = 0; pending = null; }
    };
  }

  /* Overlay-Geometrie (Vorschau): Filter-Rechteck in Anzeige-Pixeln,
     Drehung um die Gesichtsmitte. Gespiegelt kehrt sich die Neigung um. */
  function overlayTransform(id, face, dispW, dispH, mirror, offX, offY) {
    var faceDisp = mirror ? { x: 1 - (face.x + face.w), y: face.y, w: face.w, h: face.h } : face;
    var r = filterRect(id, faceDisp, dispW, dispH);
    if (!r) return null;
    var cx = (faceDisp.x + faceDisp.w / 2) * dispW;
    var cy = (faceDisp.y + faceDisp.h / 2) * dispH;
    return { x: offX + r.x, y: offY + r.y, w: r.w, h: r.h,
      rotateDeg: (face.angle || 0) * ((byId(id).anchor||{}).rotateFactor==null?1:byId(id).anchor.rotateFactor) * (mirror ? -1 : 1) * 180 / Math.PI,
      originX: cx - r.x, originY: cy - r.y };
  }

  var pathCache = {};
  function drawFilter(ctx, id, face, W, H, now) {
    var f = byId(id), r = filterRect(id, face, W, H);
    if (!r) return false;
    ctx.save();
    if (face.alpha != null) ctx.globalAlpha *= clamp(face.alpha, 0, 1);
    /* Drehung um die Gesichtsmitte (Aufnahme/Senden: ungespiegelt). */
    var fcx = (face.x + face.w / 2) * W, fcy = (face.y + face.h / 2) * H;
    ctx.translate(fcx, fcy);
    if (face.angle) ctx.rotate(face.angle * ((f.anchor||{}).rotateFactor==null?1:f.anchor.rotateFactor));
    ctx.translate(-fcx, -fcy);
    ctx.translate(r.x, r.y);
    if (f.anim === 'bob') ctx.translate(0, Math.sin((now || Date.now()) / 320) * r.h * .03);
    if (f.anim === 'twinkle') ctx.globalAlpha *= .78 + .22 * Math.sin((now || Date.now()) / 260);
    ctx.scale(r.w / 100, r.h / 100);
    var baseAlpha = ctx.globalAlpha;
    f.shapes.forEach(function (s) {
      ctx.globalAlpha = baseAlpha * s.op;
      ctx.fillStyle = s.fill; ctx.strokeStyle = s.stroke;
      ctx.lineWidth = s.sw; ctx.lineJoin = 'round'; ctx.lineCap = 'round';
      ctx.beginPath();
      if (s.circle) ctx.arc(s.circle[0], s.circle[1], s.circle[2], 0, Math.PI * 2);
      else if (s.ellipse) ctx.ellipse(s.ellipse[0], s.ellipse[1], s.ellipse[2], s.ellipse[3], s.ellipse[4] * Math.PI / 180, 0, Math.PI * 2);
      else {
        if (!pathCache[s.d] && typeof Path2D !== 'undefined') pathCache[s.d] = new Path2D(s.d);
        if (pathCache[s.d]) { if (s.fill !== 'none') ctx.fill(pathCache[s.d]); if (s.stroke !== 'none' && s.sw) ctx.stroke(pathCache[s.d]); return; }
        return;
      }
      if (s.fill !== 'none') ctx.fill();
      if (s.stroke !== 'none' && s.sw) ctx.stroke();
    });
    ctx.restore();
    return true;
  }

  /* ---------- Styles (einmalig, eigene Klassen ff-*) ---------- */
  var CSS = [
    '.ff-overlay{position:absolute;left:0;top:0;pointer-events:none;z-index:4;will-change:transform}',
    '.ff-overlay svg{width:100%;height:100%;display:block;overflow:visible}',
    '.ff-overlay.ff-bob{animation:ffBob 1.6s ease-in-out infinite}',
    '.ff-overlay.ff-twinkle{animation:ffTw 1.3s ease-in-out infinite}',
    '@keyframes ffBob{50%{margin-top:-6px}}@keyframes ffTw{50%{opacity:.55}}',
    '.ff-picker{display:block}',
    '.ff-row{display:flex;gap:6px;flex-wrap:wrap}',
    '.ff-btn{width:40px;height:40px;flex:0 0 40px;border-radius:50%;border:1px solid rgba(255,255,255,.28);background:rgba(10,9,28,.55);color:#fff;font-size:19px;display:grid;place-items:center;cursor:pointer;padding:0}',
    '.ff-btn.active{border-color:#ff2e88;box-shadow:0 0 0 2px #ff2e88;background:rgba(255,46,136,.25)}',
    '.ff-status{font-size:11px;line-height:1.4;opacity:.85;margin:6px 0 0}',
    '.ff-sliders{display:grid;gap:2px;margin-top:6px}',
    '.ff-sliders label{display:flex;align-items:center;gap:8px;font-size:11px;margin:0}',
    '.ff-sliders label span{flex:0 0 74px;opacity:.9}',
    '.ff-sliders input[type=range]{flex:1;min-width:0;accent-color:#ff2e88;margin:2px 0}',
    '.ff-manual{margin-top:6px;border:1px solid rgba(255,255,255,.28);background:rgba(255,255,255,.08);color:#fff;border-radius:99px;padding:5px 11px;font-size:11px;font-weight:700;cursor:pointer}'
  ].join('\n');
  function injectCss() {
    if (typeof document === 'undefined' || document.getElementById('ff-style')) return;
    var st = document.createElement('style'); st.id = 'ff-style'; st.textContent = CSS;
    document.head.appendChild(st);
  }

  function clamp(v, a, b) { return Math.min(b, Math.max(a, v)); }
  function load(key, fallback) {
    try { var v = global.localStorage && global.localStorage.getItem(key); return v == null ? fallback : v; }
    catch (e) { return fallback; }
  }
  function save(key, v) { try { if (global.localStorage) global.localStorage.setItem(key, v); } catch (e) {} }

  /* ---------- Controller ----------
     opts: {
       video: Element oder () => Element (Kamera-Video),
       surfaces: [{parent, anchor (Element|()=>Element), fit:'contain'|'cover',
                   mirror: bool|()=>bool, visible: ()=>bool}],
       onChange: (id, filter) => {}
     } */
  function create(opts) {
    opts = opts || {};
    injectCss();
    var filterId = byId(load('flivantoFaceFilter', 'none')).id;
    var pos = { cx: .5, cy: .36, size: .46, rot: 0 };
    try {
      var saved = JSON.parse(load('flivantoFacePos', 'null'));
      if (saved && isFinite(saved.cx) && isFinite(saved.cy) && isFinite(saved.size))
        pos = { cx: clamp(saved.cx, .05, .95), cy: clamp(saved.cy, .05, .95),
          size: clamp(saved.size, .15, .95), rot: clamp(saved.rot || 0, -40, 40) };
    } catch (e) {}
    var manual = false;
    var detector = null, detectorFailed = false, detecting = false;
    var skinFailed = false, skinCanvas = null, skinCtx = null;
    var skinCandidate = null, skinCandidateAt = 0;
    var tracker = createTracker(), lastSource = '';
    var disp = null, dispAt = 0, statusText = '';
    var pickers = [], overlays = [], raf = 0, timer = 0, destroyed = false;

    function videoEl() { return typeof opts.video === 'function' ? opts.video() : opts.video; }
    function detectorAvailable() { return !detectorFailed && typeof global.FaceDetector === 'function'; }
    /* 'detector' | 'skin' (eigene lokale Erkennung) | 'none' | 'manual' */
    function mode() {
      if (manual) return 'manual';
      if (detectorAvailable()) return 'detector';
      return skinFailed ? 'none' : 'skin';
    }
    function trackingRecent() {
      return !manual && mode() !== 'none' && Date.now() - tracker.lastSeen() < 1500;
    }

    /* Angezeigte Box: Tracker-Ziel (mit Vorhersage) plus Anzeige-
       Glättung pro Frame, damit es zwischen Erkennungen weich läuft
       statt zu springen. Manuell = sofort (Regler-Feedback). */
    function faceBox(now) {
      now = now || Date.now();
      var v = videoEl();
      var fb = fallbackBox(pos, v && v.videoWidth, v && v.videoHeight);
      var target = manual || mode() === 'none' ? fb : tracker.sample(now, fb);
      if (!disp || manual || now - dispAt > 600) disp = cloneBox(target);
      else if (now > dispAt) disp = displayStep(disp, target, now - dispAt);
      dispAt = now;
      var out = cloneBox(disp);
      out.detected = target.detected;
      out.source = target.source;
      return out;
    }
    function status() {
      if (filterId === 'none') return 'Gesichtsfilter aus. Tippe ein Symbol an.';
      var m = mode();
      if (m === 'manual') return 'Manuell: Filter mit den Reglern aufs Gesicht schieben und neigen. Nur auf diesem Gerät.';
      if (m === 'none')
        return 'Gesichtserkennung geht auf diesem Gerät hier nicht – Filter mit den Reglern aufs Gesicht schieben. Nur auf diesem Gerät, keine Gesichtsdaten werden hochgeladen.';
      if (m === 'skin') {
        if (trackingRecent())
          return 'Einfache lokale Erkennung (Hautfläche) – Filter folgt dir ungefähr, auch bei Neigung. Nur auf diesem Gerät, keine Gesichtsdaten werden hochgeladen.';
        return 'Dieses Gerät hat keine eingebaute Gesichtserkennung. Flivanto versucht eine einfache lokale Erkennung (Hautfläche, nur auf diesem Gerät, nichts wird hochgeladen) – schau in die Kamera, gutes Licht hilft. Klappt sie nicht, Filter mit den Reglern schieben.';
      }
      if (trackingRecent())
        return lastSource === 'landmarks'
          ? 'Gesicht erkannt – Filter folgt deinem Kopf, auch bei Neigung. Erkennung nur auf diesem Gerät, keine Gesichtsdaten werden hochgeladen.'
          : 'Gesicht erkannt – Filter folgt dir. Dieses Gerät liefert keine Augenpunkte, Neigung geht hier nicht. Erkennung nur auf diesem Gerät, keine Gesichtsdaten werden hochgeladen.';
      return 'Gesichtserkennung an (nur auf diesem Gerät) – schau in die Kamera. Bis dahin kannst du den Filter mit den Reglern schieben.';
    }
    function refreshPickers() {
      var st = status();
      var showSliders = filterId !== 'none' && !trackingRecent();
      pickers.forEach(function (p) {
        p.buttons.forEach(function (b) {
          var on = b.dataset.faceFilter === filterId;
          b.classList.toggle('active', on);
          b.setAttribute('aria-pressed', String(on));
        });
        if (p.status.textContent !== st) p.status.textContent = st;
        p.sliders.hidden = !showSliders;
        p.manualBtn.hidden = filterId === 'none' || mode() === 'none';
        p.manualBtn.textContent = manual ? '🤖 Automatisch erkennen' : '✋ Manuell schieben';
        p.inputs.cx.value = Math.round(pos.cx * 100);
        p.inputs.cy.value = Math.round(pos.cy * 100);
        p.inputs.size.value = Math.round(pos.size * 100);
        p.inputs.rot.value = Math.round(pos.rot || 0);
      });
      statusText = st;
    }
    function buildPicker(el) {
      if (!el) return null;
      el.innerHTML = '';
      var wrap = document.createElement('div'); wrap.className = 'ff-picker';
      var row = document.createElement('div'); row.className = 'ff-row';
      row.setAttribute('role', 'group'); row.setAttribute('aria-label', 'Gesichtsfilter');
      var buttons = FILTERS.map(function (f) {
        var b = document.createElement('button');
        b.type = 'button'; b.className = 'ff-btn'; b.dataset.faceFilter = f.id;
        b.textContent = f.icon; b.title = f.name; b.setAttribute('aria-label', 'Gesichtsfilter ' + f.name);
        b.onclick = function () { setFilter(f.id); };
        row.appendChild(b); return b;
      });
      var statusEl = document.createElement('p'); statusEl.className = 'ff-status';
      statusEl.setAttribute('role', 'status');
      var sliders = document.createElement('div'); sliders.className = 'ff-sliders';
      var inputs = {};
      [['cx', '↔ Links–rechts'], ['cy', '↕ Hoch–runter'], ['size', '⤢ Größe'], ['rot', '⟳ Neigung']].forEach(function (cfg) {
        var label = document.createElement('label');
        var span = document.createElement('span'); span.textContent = cfg[1];
        var input = document.createElement('input');
        input.type = 'range';
        if (cfg[0] === 'rot') { input.min = -40; input.max = 40; }
        else { input.min = cfg[0] === 'size' ? 15 : 5; input.max = 95; }
        input.setAttribute('aria-label', 'Gesichtsfilter ' + cfg[1]);
        input.addEventListener('input', function () {
          pos[cfg[0]] = cfg[0] === 'rot' ? Number(input.value) : Number(input.value) / 100;
          save('flivantoFacePos', JSON.stringify(pos));
          refreshPickers();
        });
        inputs[cfg[0]] = input;
        label.append(span, input); sliders.appendChild(label);
      });
      var manualBtn = document.createElement('button');
      manualBtn.type = 'button'; manualBtn.className = 'ff-manual';
      manualBtn.onclick = function () { manual = !manual; refreshPickers(); };
      wrap.append(row, statusEl, sliders, manualBtn);
      el.appendChild(wrap);
      var picker = { buttons: buttons, status: statusEl, sliders: sliders, inputs: inputs, manualBtn: manualBtn };
      pickers.push(picker); refreshPickers();
      return picker;
    }

    function buildOverlays() {
      (opts.surfaces || []).forEach(function (surface) {
        var parent = typeof surface.parent === 'function' ? surface.parent() : surface.parent;
        if (!parent) return;
        var div = document.createElement('div');
        div.className = 'ff-overlay'; div.hidden = true; div.setAttribute('aria-hidden', 'true');
        parent.appendChild(div);
        overlays.push({ surface: surface, parent: parent, div: div, shownId: null });
      });
    }
    function layoutOverlays() {
      var f = byId(filterId), v = videoEl();
      var vw = (v && v.videoWidth) || 720, vh = (v && v.videoHeight) || 1280;
      var box = faceBox();
      overlays.forEach(function (o) {
        var anchor = typeof o.surface.anchor === 'function' ? o.surface.anchor() : (o.surface.anchor || o.parent);
        var visible = filterId !== 'none' && anchor &&
          (typeof o.surface.visible !== 'function' || o.surface.visible());
        if (!visible) { o.div.hidden = true; return; }
        var a = anchor.getBoundingClientRect(), p = o.parent.getBoundingClientRect();
        if (!a.width || !a.height) { o.div.hidden = true; return; }
        var scale = o.surface.fit === 'cover'
          ? Math.max(a.width / vw, a.height / vh)
          : Math.min(a.width / vw, a.height / vh);
        var dispW = vw * scale, dispH = vh * scale;
        var offX = a.left - p.left + (a.width - dispW) / 2;
        var offY = a.top - p.top + (a.height - dispH) / 2;
        var mirror = typeof o.surface.mirror === 'function' ? o.surface.mirror() : !!o.surface.mirror;
        var r = overlayTransform(filterId, box, dispW, dispH, mirror, offX, offY);
        if (!r) { o.div.hidden = true; return; }
        if (o.shownId !== filterId) {
          o.div.innerHTML = svgFor(filterId);
          o.div.className = 'ff-overlay' + (f.anim ? ' ff-' + f.anim : '');
          o.shownId = filterId;
        }
        o.div.hidden = false;
        o.div.style.width = r.w + 'px';
        o.div.style.height = r.h + 'px';
        /* Drehung um die Gesichtsmitte; gespiegelt kehrt overlayTransform
           die Neigung um, passend zum gespiegelten Vorschaubild. */
        o.div.style.transformOrigin = r.originX + 'px ' + r.originY + 'px';
        o.div.style.transform = 'translate(' + r.x + 'px,' + r.y + 'px) rotate(' + r.rotateDeg + 'deg)';
      });
    }
    function loop() {
      if (destroyed) return;
      if (filterId !== 'none' && !document.hidden) layoutOverlays();
      else overlays.forEach(function (o) { o.div.hidden = true; });
      raf = requestAnimationFrame(loop);
    }
    function feedTracker(next, v) {
      var now = Date.now();
      lastSource = next.source || '';
      tracker.seed(fallbackBox(pos, v.videoWidth, v.videoHeight), now);
      tracker.update(next, now);
      if (status() !== statusText) refreshPickers();
    }
    /* Eigene lokale Erkennung: Video stark verkleinert in ein Canvas,
       Hautfläche suchen. Erster Treffer braucht eine Bestätigung im
       nächsten Bild, damit kein Hintergrund-Fleck den Filter klaut. */
    function skinTick(v) {
      try {
        var sw = 72, sh = clamp(Math.round(sw * v.videoHeight / v.videoWidth), 40, 128);
        if (!skinCanvas) {
          skinCanvas = document.createElement('canvas');
          skinCtx = skinCanvas.getContext('2d', { willReadFrequently: true });
        }
        if (skinCanvas.width !== sw || skinCanvas.height !== sh) {
          skinCanvas.width = sw; skinCanvas.height = sh;
        }
        skinCtx.drawImage(v, 0, 0, sw, sh);
        var img = skinCtx.getImageData(0, 0, sw, sh);
        var now = Date.now();
        var prev = trackingRecent() ? tracker.sample(now, null) : fallbackBox(pos, v.videoWidth, v.videoHeight);
        var cand = skinFaceFromPixels(img.data, sw, sh, prev);
        if (!cand) {
          if (now - skinCandidateAt > 700) skinCandidate = null;
          return;
        }
        if (trackingRecent() ||
            (skinCandidate && now - skinCandidateAt < 700 && centerDist(skinCandidate, cand) < .13)) {
          skinCandidate = null;
          feedTracker(cand, v);
        } else {
          skinCandidate = cand; skinCandidateAt = now;
        }
      } catch (e) {
        skinFailed = true; refreshPickers();
      }
    }
    function detectTick() {
      if (destroyed || filterId === 'none' || manual || detecting || document.hidden) return;
      var m = mode();
      if (m === 'none') return;
      var v = videoEl();
      if (!v || !v.videoWidth || v.readyState < 2 || v.paused || v.ended) return;
      if (m === 'skin') { skinTick(v); return; }
      try {
        if (!detector) detector = new global.FaceDetector({ fastMode: true, maxDetectedFaces: 1 });
      } catch (e) { detectorFailed = true; refreshPickers(); return; }
      detecting = true;
      detector.detect(v).then(function (faces) {
        detecting = false;
        if (destroyed || manual) return;
        if (faces && faces.length) {
          var next = faceFromDetection(faces[0], v.videoWidth, v.videoHeight);
          if (next) feedTracker(next, v);
        }
        if (status() !== statusText) refreshPickers();
      }).catch(function () {
        /* Eingebaute Erkennung kaputt -> eigene lokale Erkennung (skin)
           übernimmt ab dem nächsten Takt, Status sagt es ehrlich. */
        detecting = false; detectorFailed = true; refreshPickers();
      });
    }
    function setFilter(id) {
      filterId = byId(id).id;
      save('flivantoFaceFilter', filterId);
      if (filterId !== 'none') {
        var v = videoEl();
        tracker.seed(fallbackBox(pos, v && v.videoWidth, v && v.videoHeight), Date.now());
      }
      refreshPickers(); layoutOverlays();
      if (typeof opts.onChange === 'function') opts.onChange(filterId, byId(filterId));
    }

    buildOverlays();
    if (typeof document !== 'undefined') {
      raf = requestAnimationFrame(loop);
      timer = setInterval(function () { detectTick(); if (status() !== statusText) refreshPickers(); }, 110);
    }
    return {
      buildPicker: buildPicker,
      setFilter: setFilter,
      getFilter: function () { return filterId; },
      getFilterName: function () { return byId(filterId).name; },
      faceBox: faceBox,
      isDetecting: trackingRecent,
      /* Ehrlicher Tracking-Stand für Anzeige/Tests. */
      getTracking: function () {
        var box = faceBox();
        return { mode: mode(), detected: trackingRecent(), source: box.source,
          angleDeg: Math.round((box.angle || 0) * 180 / Math.PI * 10) / 10, box: box };
      },
      hasDetector: detectorAvailable,
      refresh: function () { refreshPickers(); layoutOverlays(); },
      /* Filter ins Aufnahme-/Sende-Canvas zeichnen (rohe Video-Koordinaten,
         ganzes Bild, kein Crop). */
      draw: function (ctx, W, H) {
        if (filterId === 'none') return false;
        return drawFilter(ctx, filterId, faceBox(), W, H, Date.now());
      },
      destroy: function () {
        destroyed = true;
        if (typeof cancelAnimationFrame === 'function') cancelAnimationFrame(raf);
        clearInterval(timer);
        overlays.forEach(function (o) { o.div.remove(); });
      }
    };
  }

  var api = {
    FILTERS: FILTERS, byId: byId, svgFor: svgFor, create: create,
    _internals: { fallbackBox: fallbackBox, filterRect: filterRect, drawFilter: drawFilter,
      normAngle: normAngle, angleDelta: angleDelta, lerpAngle: lerpAngle,
      smoothAlpha: smoothAlpha, smoothStep: smoothStep, blendBox: blendBox, displayStep: displayStep,
      faceFromDetection: faceFromDetection, isSkin: isSkin,
      skinFaceFromPixels: skinFaceFromPixels, createTracker: createTracker,
      overlayTransform: overlayTransform, centerDist: centerDist }
  };
  global.FlivantoFaceFilters = api;
  if (typeof module !== 'undefined' && module.exports) module.exports = api;
})(typeof window !== 'undefined' ? window : globalThis);
