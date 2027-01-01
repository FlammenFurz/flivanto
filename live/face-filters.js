'use strict';
/* Flivanto Gesichtsfilter – komplett selbst gebaut (eigene SVG-Formen,
   keine fremden Assets, keine TikTok-Filter).
   Datenschutz: Erkennung und Zeichnen laufen nur auf diesem Gerät.
   Es werden keine Gesichtsdaten hochgeladen oder gespeichert; gespeichert
   wird lokal nur die Filter-Wahl und die Regler-Position.
   Gesichtserkennung (Snapshot 26: 18 eigene Filter, ruhigeres Tracking):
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
   Snapshot 28 (KI4, nur create/): weniger Nachziehen bei gleicher Ruhe
   (kuerzere Zeitkonstanten + laengere Geschwindigkeits-Vorhersage,
   Totzonen/Freeze bleiben), Erkennung auf max. 640px verkleinert statt
   Vollbild (schneller, haeufiger, ganzes Bild ohne Crop), kleinere
   schoenere Symbol-Auswahl, Regler zweispaltig + Zuruecksetzen.
   Snapshot 65 (KI2, 1911-1920) geprueft: live/ ist neuer als create/
   (Akku-Schonung: keine Dauer-RAF/80ms-Takte ohne Filter/versteckte
   Seite, nur Symbol-Picker, keine manuelle Position aus Erstellen);
   18 Filter + 'Ohne', IDs in live/ und create/ identisch.
   Snapshot 27 (KI4): seitenverhaeltnis-korrekte Abstaende (x ist in
   Video-Breiten, y in Video-Hoehen normiert – vertikale Bewegung
   zaehlte bisher zu wenig), Augenpunkte per Cluster statt Haelften,
   Nase/Mund als Median, dunklere Hauttoene/schwaches Licht in der
   lokalen Erkennung, laengeres Halten bei kurzem Erkennungsverlust,
   Auswahl-Leiste mit zweizeiligen Namen + Pfeiltasten.
   Filter-IDs/Namen in live/ und create/ identisch (Snapshot 65).
   Snapshot 88 (KI2, 4211-4214): +6 Premium-Filter nur im Live. */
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
  function star(cx, cy, r, rot) {
    var pts = [], a0 = (rot || -90) * Math.PI / 180;
    for (var i = 0; i < 10; i++) {
      var rr = i % 2 ? r * .46 : r, a = a0 + i * Math.PI / 5;
      pts.push((i ? 'L' : 'M') + (cx + rr * Math.cos(a)).toFixed(1) + ' ' + (cy + rr * Math.sin(a)).toFixed(1));
    }
    return pts.join(' ') + ' Z';
  }
  function snowflake(cx, cy, r) {
    var d = '', k, a, ex, ey;
    for (k = 0; k < 6; k++) {
      a = k * Math.PI / 3; ex = cx + r * Math.cos(a); ey = cy + r * Math.sin(a);
      d += 'M' + cx + ' ' + cy + ' L' + ex.toFixed(1) + ' ' + ey.toFixed(1) + ' ';
      d += 'M' + (cx + r * .58 * Math.cos(a)).toFixed(1) + ' ' + (cy + r * .58 * Math.sin(a)).toFixed(1) +
        ' L' + (cx + r * .82 * Math.cos(a - .5)).toFixed(1) + ' ' + (cy + r * .82 * Math.sin(a - .5)).toFixed(1) + ' ';
      d += 'M' + (cx + r * .58 * Math.cos(a)).toFixed(1) + ' ' + (cy + r * .58 * Math.sin(a)).toFixed(1) +
        ' L' + (cx + r * .82 * Math.cos(a + .5)).toFixed(1) + ' ' + (cy + r * .82 * Math.sin(a + .5)).toFixed(1) + ' ';
    }
    return d;
  }
  function P(d, fill, stroke, sw, op) { return { d: d, fill: fill || 'none', stroke: stroke || 'none', sw: sw || 0, op: op == null ? 1 : op }; }
  function C(cx, cy, r, fill, op) { return { circle: [cx, cy, r], fill: fill, stroke: 'none', sw: 0, op: op == null ? 1 : op }; }
  function E(cx, cy, rx, ry, fill, op, rot) { return { ellipse: [cx, cy, rx, ry, rot || 0], fill: fill, stroke: 'none', sw: 0, op: op == null ? 1 : op }; }

  function flowerShapes(cx, cy, r, petal, center) {
    var out = [], i, a;
    for (i = 0; i < 5; i++) {
      a = -Math.PI / 2 + i * 2 * Math.PI / 5;
      out.push(E(cx + r * .52 * Math.cos(a), cy + r * .52 * Math.sin(a), r * .42, r * .58, petal, .95, a * 180 / Math.PI + 90));
    }
    out.push(C(cx, cy, r * .34, center));
    out.push(C(cx - r * .1, cy - r * .1, r * .12, '#ffffff', .8));
    return out;
  }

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
      ] },
    { id: 'engel', name: 'Engelsring', icon: '😇',
      box: { dx: -.10, dy: -.54, w: 1.20, h: .50 }, anim: 'bob',
      anchor: { point: 'forehead', ax: .5, ay: .04, pivot: [50, 96], offsetX: 0, offsetY: 0,
        scale: { w: 1.20, h: .50 }, rotateWithHead: true, rotateFactor: .85 },
      shapes: [
        E(16, 84, 15, 7, '#ffffff', .92, -28), E(84, 84, 15, 7, '#ffffff', .92, 28),
        E(11, 74, 12, 6, '#e0f2fe', .9, -38), E(89, 74, 12, 6, '#e0f2fe', .9, 38),
        P('M14 42 A36 14 0 1 0 86 42 A36 14 0 1 0 14 42', 'none', '#f59e0b', 7, .55),
        P('M14 42 A36 14 0 1 0 86 42 A36 14 0 1 0 14 42', 'none', '#fde68a', 4),
        P('M24 33 A30 10 0 0 1 62 29', 'none', '#fffbeb', 2.5, .95),
        P(sparkle(8, 24, 6), '#fde68a'), P(sparkle(92, 22, 6), '#fde68a'),
        P(sparkle(50, 8, 5), '#ffffff', 'none', 0, .95)
      ] },
    { id: 'hasenohren', name: 'Hasenohren', icon: '🐰',
      box: { dx: -.08, dy: -.78, w: 1.16, h: .86 },
      anchor: { point: 'forehead', ax: .5, ay: .05, pivot: [50, 98], offsetX: 0, offsetY: 0,
        scale: { w: 1.16, h: .86 }, rotateWithHead: true, rotateFactor: 1 },
      shapes: [
        P('M28 98 C12 70 10 28 22 4 C36 22 40 62 40 96 Z', '#f8fafc', '#cbd5e1', 2.5),
        P('M72 98 C88 70 90 28 78 4 C64 22 60 62 60 96 Z', '#f8fafc', '#cbd5e1', 2.5),
        P('M29 88 C20 64 20 34 26 16 C33 34 35 62 35 86 Z', '#f9a8d4'),
        P('M71 88 C80 64 80 34 74 16 C67 34 65 62 65 86 Z', '#f9a8d4'),
        P('M30 76 C25 58 25 40 28 28', 'none', '#f472b6', 2, .7),
        P('M70 76 C75 58 75 40 72 28', 'none', '#f472b6', 2, .7),
        P('M16 97 Q50 72 84 97', 'none', '#ec4899', 6),
        P(heart(50, 88, 11), '#ec4899'), E(46, 84, 2.6, 1.6, '#ffffff', .7, -25)
      ] },
    { id: 'partyhut', name: 'Partyhut', icon: '🥳',
      box: { dx: .04, dy: -.82, w: .92, h: .90 },
      anchor: { point: 'forehead', ax: .5, ay: .05, pivot: [50, 98], offsetX: 0, offsetY: 0,
        scale: { w: .92, h: .90 }, rotateWithHead: true, rotateFactor: 1 },
      shapes: [
        P('M50 8 L86 96 L14 96 Z', '#7c3aed', '#4c1d95', 2.5),
        P('M50 8 L86 96 L50 96 Z', '#6d28d9', 'none', 0, .55),
        P('M37 48 L63 48 L69 64 L31 64 Z', '#ff2e88'),
        P('M27 74 L73 74 L79 88 L21 88 Z', '#ffd54f'),
        P(star(50, 36, 9), '#ffd54f', '#f59e0b', 1.5),
        C(38, 80, 3, '#67e8f9'), C(62, 80, 3, '#ffffff'), C(50, 56, 3, '#ffffff', .9),
        P('M12 96 H88 V100 H12 Z', '#ff2e88'),
        C(50, 8, 9, '#ffd54f'), C(46, 5, 3, '#fff7cc'),
        P(sparkle(10, 30, 6), '#67e8f9'), P(sparkle(90, 26, 6), '#ff8fb3'),
        C(14, 58, 3, '#ffd54f'), C(88, 62, 3, '#67e8f9')
      ] },
    { id: 'blumenkranz', name: 'Blumenkranz', icon: '🌸',
      box: { dx: -.14, dy: -.34, w: 1.28, h: .52 },
      anchor: { point: 'forehead', ax: .5, ay: .08, pivot: [50, 92], offsetX: 0, offsetY: 0,
        scale: { w: 1.28, h: .52 }, rotateWithHead: true, rotateFactor: 1 },
      shapes: [
        P('M6 84 Q50 18 94 84', 'none', '#2e7d32', 5, .9),
        E(20, 58, 9, 4, '#43a047', .95, -35), E(80, 58, 9, 4, '#43a047', .95, 35),
        E(34, 38, 9, 4, '#66bb6a', .95, -18), E(66, 38, 9, 4, '#66bb6a', .95, 18)
      ].concat(
        flowerShapes(10, 78, 13, '#ff8fb3', '#ffd54f'),
        flowerShapes(28, 50, 14, '#ffffff', '#ffb300'),
        flowerShapes(50, 36, 15, '#ff5ca8', '#fff59d'),
        flowerShapes(72, 50, 14, '#c4b5fd', '#ffd54f'),
        flowerShapes(90, 78, 13, '#ff8fb3', '#ffd54f')) },
    { id: 'herzbrille', name: 'Herzbrille', icon: '😍',
      box: { dx: -.12, dy: .16, w: 1.24, h: .44 },
      anchor: { point: 'eyes', ax: .5, ay: .36, pivot: [50, 44], offsetX: 0, offsetY: 0,
        scale: { w: 1.24, h: .44 }, rotateWithHead: true, rotateFactor: 1 },
      shapes: [
        P('M8 34 L0 24 M92 34 L100 24', 'none', '#ad1457', 5),
        P(heart(26, 52, 42), '#e91e63', '#880e4f', 3),
        P(heart(74, 52, 42), '#e91e63', '#880e4f', 3),
        P(heart(26, 54, 32), '#ff5ca8', 'none', 0, .75),
        P(heart(74, 54, 32), '#ff5ca8', 'none', 0, .75),
        E(15, 38, 7, 3.5, '#ffffff', .7, -28), E(63, 38, 7, 3.5, '#ffffff', .7, -28),
        P('M45 40 Q50 34 55 40', 'none', '#880e4f', 6),
        P(sparkle(6, 14, 5), '#ffd54f'), P(sparkle(94, 14, 5), '#ffd54f')
      ] },
    { id: 'pirat', name: 'Piratenklappe', icon: '🏴‍☠️',
      box: { dx: -.13, dy: .02, w: 1.26, h: .72 },
      anchor: { point: 'eyes', ax: .5, ay: .36, pivot: [50, 48], offsetX: 0, offsetY: 0,
        scale: { w: 1.26, h: .72 }, rotateWithHead: true, rotateFactor: 1 },
      shapes: [
        P('M2 6 L98 62', 'none', '#111827', 7),
        P('M2 6 L98 62', 'none', '#374151', 2.5, .8),
        E(72, 58, 21, 24, '#000000', .18),
        P('M50 42 Q72 30 94 42 Q96 74 72 82 Q48 74 50 42 Z', '#111827', '#000000', 3),
        P('M56 48 Q72 40 88 48 Q88 68 72 74 Q56 68 56 48 Z', '#1f2937', 'none', 0, .9),
        P(star(72, 58, 11), '#f8fafc'),
        C(72, 58, 3, '#111827'),
        P(sparkle(14, 84, 5), '#ffd54f', 'none', 0, .9)
      ] },
    { id: 'schnurrbart', name: 'Schnurrbart', icon: '🥸',
      box: { dx: .16, dy: .56, w: .68, h: .30 },
      anchor: { point: 'nose', ax: .5, ay: .66, pivot: [50, 30], offsetX: 0, offsetY: 0,
        scale: { w: .68, h: .30 }, rotateWithHead: true, rotateFactor: 1 },
      shapes: [
        P('M50 26 C38 8 12 6 3 28 C14 30 16 44 6 56 C24 62 42 52 50 38 C58 52 76 62 94 56 C84 44 86 30 97 28 C88 6 62 8 50 26 Z', '#263238', '#10181d', 2.5),
        P('M44 34 C34 20 18 18 12 30 M56 34 C66 20 82 18 88 30', 'none', '#546e7a', 3, .8),
        P('M40 44 C30 52 20 54 14 50 M60 44 C70 52 80 54 86 50', 'none', '#78909c', 2.5, .65),
        E(50, 24, 7, 4, '#37474f', .9),
        P(sparkle(8, 82, 6), '#ffd54f', 'none', 0, .9), P(sparkle(92, 82, 6), '#ffd54f', 'none', 0, .9)
      ] },
    { id: 'schmetterling', name: 'Schmetterling', icon: '🦋',
      box: { dx: .20, dy: .32, w: .60, h: .46 }, anim: 'bob',
      anchor: { point: 'nose', ax: .5, ay: .56, pivot: [50, 55], offsetX: 0, offsetY: 0,
        scale: { w: .60, h: .46 }, rotateWithHead: true, rotateFactor: .9 },
      shapes: [
        P('M48 34 Q34 12 20 10 M52 34 Q66 12 80 10', 'none', '#4c1d95', 3),
        C(19, 10, 4, '#ff5ca8'), C(81, 10, 4, '#ff5ca8'),
        E(27, 42, 22, 15, '#7c3aed', .95, -28), E(73, 42, 22, 15, '#7c3aed', .95, 28),
        E(30, 68, 17, 12, '#ff5ca8', .95, 30), E(70, 68, 17, 12, '#ff5ca8', .95, -30),
        E(24, 38, 10, 6, '#c4b5fd', .85, -28), E(76, 38, 10, 6, '#c4b5fd', .85, 28),
        C(24, 66, 4.5, '#ffd54f'), C(76, 66, 4.5, '#ffd54f'),
        C(16, 48, 3, '#67e8f9'), C(84, 48, 3, '#67e8f9'),
        E(50, 56, 6, 24, '#312e81'), C(50, 32, 7, '#312e81'),
        C(47, 30, 1.8, '#ffffff'), C(53, 30, 1.8, '#ffffff')
      ] },
    { id: 'alien', name: 'Alien-Antennen', icon: '👽',
      box: { dx: -.12, dy: -.62, w: 1.24, h: .74 },
      anchor: { point: 'forehead', ax: .5, ay: .06, pivot: [50, 96], offsetX: 0, offsetY: 0,
        scale: { w: 1.24, h: .74 }, rotateWithHead: true, rotateFactor: 1 },
      shapes: [
        P('M34 96 Q22 58 16 30 M66 96 Q78 58 84 30', 'none', '#2e7d32', 6),
        P('M34 96 Q22 58 16 30 M66 96 Q78 58 84 30', 'none', '#81c784', 2.5),
        C(15, 24, 13, '#69f0ae', .35), C(85, 24, 13, '#69f0ae', .35),
        C(15, 24, 9, '#00c853', 1), C(85, 24, 9, '#00c853', 1),
        C(12, 20, 3, '#e8fff2'), C(82, 20, 3, '#e8fff2'),
        P('M14 97 Q50 74 86 97', 'none', '#2e7d32', 6),
        P(star(50, 86, 8), '#b9f6ca', '#2e7d32', 1.5),
        P(sparkle(38, 18, 5), '#b9f6ca'), P(sparkle(62, 14, 4.5), '#ffffff', 'none', 0, .9)
      ] },
    { id: 'schnee', name: 'Wintermütze', icon: '❄️',
      box: { dx: -.16, dy: -.46, w: 1.32, h: .62 }, anim: 'twinkle',
      anchor: { point: 'forehead', ax: .5, ay: .06, pivot: [50, 94], offsetX: 0, offsetY: 0,
        scale: { w: 1.32, h: .62 }, rotateWithHead: true, rotateFactor: 1 },
      shapes: [
        P(snowflake(8, 18, 7), 'none', '#e0f2fe', 2.5, .95),
        P(snowflake(92, 16, 7), 'none', '#e0f2fe', 2.5, .95),
        P(snowflake(18, 44, 5), 'none', '#ffffff', 2, .85),
        P(snowflake(83, 42, 5), 'none', '#ffffff', 2, .85),
        P('M16 88 C16 44 34 24 50 24 C66 24 84 44 84 88 Z', '#0288d1', '#01579b', 2.5),
        P('M50 24 C66 24 84 44 84 88 L50 88 Z', '#0277bd', 'none', 0, .55),
        P('M28 78 C30 56 38 40 48 34 M72 78 C70 56 62 40 52 34', 'none', '#81d4fa', 3, .7),
        P(star(50, 58, 10), '#e1f5fe'),
        P('M10 82 H90 V96 H10 Z', '#f8fafc', '#cbd5e1', 2),
        P('M18 89 H82', 'none', '#bae6fd', 3, .9),
        C(50, 20, 11, '#ffffff', 1), C(45, 15, 3.5, '#e0f2fe')
      ] },
    /* Snapshot 88 (KI2, 4211): 6 besondere Premium-Filter (premium:true),
       nur mit echtem Premium/Haupt-Admin waehlbar. Eigene SVG-Formen. */
    { id: 'diamantkrone', name: 'Diamantkrone', icon: '💎', premium: true, anim: 'twinkle',
      box: { dx: -.16, dy: -.58, w: 1.32, h: .68 },
      anchor: { point: 'forehead', ax: .5, ay: .04, pivot: [50, 94], offsetX: 0, offsetY: 0, scale: { w: 1.32, h: .68 }, rotateWithHead: true, rotateFactor: 1 },
      shapes: [P(sparkle(8,20,6),'#a5f3fc'),P(sparkle(92,20,6),'#a5f3fc'),P(sparkle(50,6,5),'#ffffff','none',0,.95),
        P('M6 84 L14 38 L32 62 L50 30 L68 62 L86 38 L94 84 Z','#f59e0b','#92400e',2.5),
        P('M50 30 L68 62 L86 38 L94 84 L50 84 Z','#d97706','none',0,.5),
        P('M6 84 H94 V95 H6 Z','#b45309','#78350f',2),
        P('M50 44 L63 60 L50 78 L37 60 Z','#67e8f9','#0e7490',2),
        P('M37 60 H63 M50 44 L44 60 L50 78 L56 60','none','#ecfeff',1.6,.9),
        C(14,34,4.5,'#fde68a'),C(86,34,4.5,'#fde68a'),C(24,70,3.4,'#f472b6'),C(76,70,3.4,'#f472b6')] },
    { id: 'neonflammen', name: 'Neonflammen', icon: '❤️‍🔥', premium: true, anim: 'bob',
      box: { dx: -.22, dy: -.64, w: 1.44, h: .76 },
      anchor: { point: 'forehead', ax: .5, ay: .05, pivot: [50, 96], offsetX: 0, offsetY: 0, scale: { w: 1.44, h: .76 }, rotateWithHead: true, rotateFactor: 1 },
      shapes: [P(flame(16,58,30),'#0891b2','none',0,.9),P(flame(84,58,30),'#0891b2','none',0,.9),
        P(flame(30,50,36),'#db2777'),P(flame(70,50,36),'#db2777'),
        P(flame(50,42,42),'#7c3aed'),P(flame(50,54,27),'#ff2e88'),
        P(flame(50,64,15),'#ffb020'),P(flame(50,70,7),'#fff7ed'),
        P(sparkle(10,18,5),'#67e8f9'),P(sparkle(90,18,5),'#f9a8d4'),
        P('M14 94 Q50 80 86 94','none','#22d3ee',3.5,.9)] },
    { id: 'galaxie', name: 'Galaxie', icon: '🌌', premium: true, anim: 'twinkle',
      box: { dx: -.30, dy: -.56, w: 1.60, h: .72 },
      anchor: { point: 'forehead', ax: .5, ay: .05, pivot: [50, 94], offsetX: 0, offsetY: 0, scale: { w: 1.60, h: .72 }, rotateWithHead: true, rotateFactor: 1 },
      shapes: [E(50,62,44,15,'#312e81',.55,-12),E(50,62,36,11,'#6d28d9',.6,-12),E(50,62,27,8,'#db2777',.55,-12),
        C(50,58,15,'#1e1b4b'),C(50,58,11,'#7c3aed'),C(46,53,4,'#c4b5fd'),
        P(star(18,30,8),'#fde68a'),P(star(82,26,7),'#a5f3fc'),
        P(sparkle(32,14,6),'#ffffff'),P(sparkle(68,12,5),'#f9a8d4'),
        C(10,56,3,'#67e8f9'),C(90,52,3,'#fde68a'),C(24,84,2.6,'#ffffff'),C(76,86,2.6,'#ffffff'),C(50,90,3.2,'#f472b6')] },
    { id: 'regenbogendrache', name: 'Regenbogen-Drache', icon: '🐲', premium: true, anim: 'bob',
      box: { dx: -.18, dy: -.60, w: 1.36, h: .72 },
      anchor: { point: 'forehead', ax: .5, ay: .05, pivot: [50, 96], offsetX: 0, offsetY: 0, scale: { w: 1.36, h: .72 }, rotateWithHead: true, rotateFactor: 1 },
      shapes: [P('M12 92 C6 52 20 26 42 16 C30 34 28 58 34 82 Z','#16a34a','#14532d',2.5),
        P('M88 92 C94 52 80 26 58 16 C70 34 72 58 66 82 Z','#16a34a','#14532d',2.5),
        P('M20 76 C18 52 26 36 38 28 C32 44 32 60 36 76 Z','#f472b6','none',0,.85),
        P('M80 76 C82 52 74 36 62 28 C68 44 68 60 64 76 Z','#38bdf8','none',0,.85),
        P('M18 92 Q50 62 82 92','none','#ef4444',6,.95),P('M24 92 Q50 68 76 92','none','#f59e0b',5,.95),
        P('M31 92 Q50 74 69 92','none','#22c55e',5,.95),P('M38 92 Q50 80 62 92','none','#38bdf8',5,.95),
        P(sparkle(50,20,7),'#fde68a'),C(14,18,3.4,'#f9a8d4'),C(86,18,3.4,'#a5f3fc')] },
    { id: 'goldphoenix', name: 'Goldener Phönix', icon: '🐦‍🔥', premium: true, anim: 'bob',
      box: { dx: -.26, dy: -.62, w: 1.52, h: .78 },
      anchor: { point: 'forehead', ax: .5, ay: .05, pivot: [50, 97], offsetX: 0, offsetY: 0, scale: { w: 1.52, h: .78 }, rotateWithHead: true, rotateFactor: 1 },
      shapes: [P('M48 78 C28 84 10 70 6 44 C20 58 34 62 46 58 C34 52 26 38 28 22 C38 38 46 46 48 58 Z','#d97706','#92400e',2.5),
        P('M52 78 C72 84 90 70 94 44 C80 58 66 62 54 58 C66 52 74 38 72 22 C62 38 54 46 52 58 Z','#d97706','#92400e',2.5),
        P('M44 72 C32 74 22 66 18 54 C28 62 38 62 44 60 Z','#fbbf24','none',0,.9),
        P('M56 72 C68 74 78 66 82 54 C72 62 62 62 56 60 Z','#fbbf24','none',0,.9),
        P(flame(50,52,34),'#ea580c'),P(flame(50,62,21),'#f59e0b'),P(flame(50,70,11),'#fde68a'),
        P(sparkle(16,16,5),'#fde68a'),P(sparkle(84,16,5),'#fde68a')] },
    { id: 'sternenschloss', name: 'Sternenschloss', icon: '🏰', premium: true, anim: 'twinkle',
      box: { dx: -.14, dy: -.62, w: 1.28, h: .74 },
      anchor: { point: 'forehead', ax: .5, ay: .04, pivot: [50, 96], offsetX: 0, offsetY: 0, scale: { w: 1.28, h: .74 }, rotateWithHead: true, rotateFactor: 1 },
      shapes: [P(star(12,18,7),'#fde68a'),P(star(88,18,7),'#a5f3fc'),P(sparkle(50,8,5),'#ffffff'),
        P('M14 96 V52 H26 V42 H38 V96 Z','#6d28d9','#3b0764',2.5),
        P('M62 96 V42 H74 V52 H86 V96 Z','#6d28d9','#3b0764',2.5),
        P('M38 96 V34 H62 V96 Z','#7c3aed','#3b0764',2.5),
        P('M34 36 L50 14 L66 36 Z','#db2777','#831843',2.5),
        P('M10 54 L20 38 L30 54 Z','#0891b2','#164e63',2),
        P('M70 54 L80 38 L90 54 Z','#0891b2','#164e63',2),
        P('M43 96 V76 Q50 68 57 76 V96 Z','#fbbf24','#92400e',2),
        C(50,50,5,'#fde68a'),C(20,66,3.6,'#a5f3fc'),C(80,66,3.6,'#f9a8d4')] }
  ];
  FILTERS.forEach(function (f) { if (f.shapes) Object.freeze(f.shapes); Object.freeze(f); });
  Object.freeze(FILTERS); // 96: 18 frei + 6 Premium, Basis nie nachtraeglich sperrbar/entsperrbar
  function byId(id) { for (var i = 0; i < FILTERS.length; i++) if (FILTERS[i].id === id) return FILTERS[i]; return FILTERS[0]; }

  function svgFor(id, preview) {
    var f = byId(id);
    var inner = f.shapes.map(function (s) {
      var common = ' fill="' + s.fill + '" stroke="' + s.stroke + '" stroke-width="' + s.sw +
        '" stroke-linejoin="round" stroke-linecap="round" opacity="' + s.op + '"';
      if (s.circle) return '<circle cx="' + s.circle[0] + '" cy="' + s.circle[1] + '" r="' + s.circle[2] + '"' + common + '/>';
      if (s.ellipse) return '<ellipse cx="' + s.ellipse[0] + '" cy="' + s.ellipse[1] + '" rx="' + s.ellipse[2] + '" ry="' + s.ellipse[3] +
        '" transform="rotate(' + s.ellipse[4] + ' ' + s.ellipse[0] + ' ' + s.ellipse[1] + ')"' + common + '/>';
      return '<path d="' + s.d + '"' + common + '/>';
    }).join('');
    if (preview && !inner)
      inner = '<circle cx="50" cy="50" r="34" fill="none" stroke="#fda4af" stroke-width="7"/>' +
        '<path d="M27 73 L73 27" stroke="#fda4af" stroke-width="7" stroke-linecap="round"/>';
    return '<svg viewBox="' + (preview ? '-9 -9 118 118' : '0 0 100 100') + '" preserveAspectRatio="' + (preview ? 'xMidYMid meet' : 'none') +
      '" aria-hidden="true" focusable="false">' + inner + '</svg>';
  }

  /* Gesichts-Rechteck (normiert, rohe Video-Koordinaten) aus Reglern. */
  function fallbackBox(pos, vw, vh) {
    var w = pos.size, h = w * 1.25 * ((vw || 720) / (vh || 1280));
    return { x: pos.cx - w / 2, y: pos.cy - h / 2, w: w, h: h,
      angle: (pos.rot || 0) * Math.PI / 180, detected: false, source: 'fallback',
      asp: (vh || 1280) / (vw || 720) };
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
     'landmarks' | 'box' | 'skin' | 'fallback'. */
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
      detected: !!b.detected, source: b.source || 'box', confidence: b.confidence,
      asp: b.asp } : null;
  }
  function boxCenter(b) { return { x: b.x + b.w / 2, y: b.y + b.h / 2 }; }
  /* Abstand in Video-Breiten: dy ist in Video-Hoehen normiert und wird
     mit asp=Hoehe/Breite umgerechnet, sonst zaehlt vertikale Bewegung
     im Hochformat (asp~1,78) fast halb so viel wie horizontale und
     Totzone/Freeze/Ausreisser-Tor wirken richtungsabhaengig falsch. */
  function aspOf(a, b) { return (a && a.asp) || (b && b.asp) || 1; }
  function centerDist(a, b) {
    var ca = boxCenter(a), cb = boxCenter(b), asp = aspOf(a, b);
    var dx = ca.x - cb.x, dy = (ca.y - cb.y) * asp;
    return Math.sqrt(dx * dx + dy * dy);
  }
  /* Ein Glättungsschritt cur -> next. Adaptiv: große Bewegung = kurze
     Zeitkonstante (folgt schnell), kleine = lange (kein Zittern);
     Totzone schluckt Erkennungsrauschen; Größe logarithmisch, damit
     Näherkommen/Weggehen gleichmäßig wirkt; Neigung auf kürzestem Weg. */
  function smoothStep(cur, next, dtMs, tauMs) {
    if (!cur) return cloneBox(next);
    var c = boxCenter(cur), n = boxCenter(next);
    var dx = n.x - c.x, dy = n.y - c.y, asp = aspOf(cur, next);
    var logW = Math.log(next.w / cur.w), logH = Math.log(next.h / cur.h);
    var err = Math.sqrt(dx * dx + dy * asp * dy * asp) + Math.abs(logW);
    /* Unsichere Messung (Hautfläche / niedrige Confidence) = ruhiger.
       Snapshot 26: insgesamt längere Zeitkonstanten als 25 (210 statt
       170 ms in Ruhe), große echte Bewegung folgt weiter schnell. */
    var calm = next.source === 'skin' ? 1.6 : 1;
    if (next.confidence != null && next.confidence < .6) calm *= 1.25;
    var tau = tauMs || clamp(178 - err * 330, 62, 178) * calm;
    var a = smoothAlpha(clamp(dtMs, 0, 500), tau);
    /* Totzonen pro Kanal: Erkennungsrauschen unter ~1 px Anzeige,
       ~0,4 % Größe und ~0,3 Grad Neigung bewegt gar nichts. */
    var ax = Math.abs(dx) < .0022 ? 0 : a;
    var ay = Math.abs(dy) * asp < .0022 ? 0 : a;
    /* Größe extra träge (kein Pulsieren), Neigung am trägsten. Breite/
       Höhe leicht gekoppelt, damit das Filter-Seitenverhältnis nicht
       durch einseitiges Erkennungsrauschen pulsiert (Neigung ändert
       die projizierte Höhe echt, darum nur 25 % Kopplung). */
    var aSize = tauMs ? a : smoothAlpha(clamp(dtMs, 0, 500), tau * 1.45);
    var logWc = .75 * logW + .25 * logH, logHc = .75 * logH + .25 * logW;
    var nw = Math.abs(logWc) < .004 ? cur.w : cur.w * Math.exp(logWc * aSize);
    var nh = Math.abs(logHc) < .004 ? cur.h : cur.h * Math.exp(logHc * aSize);
    var aErr = Math.abs(angleDelta(cur.angle || 0, next.angle || 0));
    var tauA = tauMs ? tauMs * 1.3 : clamp(225 - aErr * 340, 82, 225) * (next.source === 'skin' ? 1.7 : 1);
    var aa = aErr < .005 ? 0 : smoothAlpha(clamp(dtMs, 0, 500), tauA);
    return { x: c.x + dx * ax - nw / 2, y: c.y + dy * ay - nh / 2, w: nw, h: nh,
      angle: lerpAngle(cur.angle || 0, next.angle || 0, aa),
      detected: next.detected !== false, source: next.source || cur.source || 'box',
      confidence: next.confidence, asp: asp };
  }
  /* Anzeige-Schritt pro Frame: weich (tau 82 ms), aber der Schritt ist
     begrenzt, damit auch die Erst-Erfassung gleitet statt zu springen. */
  function displayStep(disp, target, dtMs) {
    if (!disp) return cloneBox(target);
    /* Ruhe-Freeze: Liegt das Ziel praktisch auf der Anzeige, bleibt die
       Anzeige exakt stehen (kein Kriechen/Zittern um Bruchteile eines
       Pixels). Erst echte Bewegung über der Schwelle löst sie wieder. */
    if (centerDist(disp, target) < .0014 &&
        Math.abs(Math.log(target.w / disp.w)) < .0035 &&
        Math.abs(angleDelta(disp.angle || 0, target.angle || 0)) < .0045) {
      var frozen = cloneBox(disp);
      frozen.detected = target.detected; frozen.source = target.source;
      return frozen;
    }
    var next = smoothStep(disp, target, dtMs, 56);
    var step = centerDist(disp, next), cap = .95 * Math.max(0, dtMs) / 1000;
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
      detected: false, source: b.source || 'fallback', asp: aspOf(a, b) };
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
      angle: 0, detected: true, source: 'box', asp: vh / vw };
    var eyes = [], noses = [], mouths = [];
    (det.landmarks || []).forEach(function (lm) {
      (lm.locations || []).forEach(function (p) {
        if (!p || !isFinite(p.x) || !isFinite(p.y)) return;
        var pt = { x: p.x, y: p.y };
        if (lm.type === 'eye') eyes.push(pt);
        else if (lm.type === 'nose') noses.push(pt);
        else if (lm.type === 'mouth') mouths.push(pt);
      });
    });
    if (eyes.length < 2) return box;
    eyes.sort(function (p, q) { return p.x - q.x; });
    /* Punkte je Auge als Median. Snapshot 27: Cluster an der groessten
       x-Luecke trennen statt stur halbieren – bei 3 Punkten (2+1) nahm
       die Haelften-Logik die aeussersten Punkte und verzerrte Abstand/
       Neigung; ohne echte Luecke (nur ein Auge) ehrlich nur die Box. */
    function medianPt(pts) {
      var xs = pts.map(function (q) { return q.x; }).sort(function (a, b) { return a - b; });
      var ys = pts.map(function (q) { return q.y; }).sort(function (a, b) { return a - b; });
      var m = Math.floor(pts.length / 2);
      return { x: pts.length % 2 ? xs[m] : (xs[m - 1] + xs[m]) / 2,
               y: pts.length % 2 ? ys[m] : (ys[m - 1] + ys[m]) / 2 };
    }
    var split = 1, gap = -1;
    for (var ei = 1; ei < eyes.length; ei++)
      if (eyes[ei].x - eyes[ei - 1].x > gap) { gap = eyes[ei].x - eyes[ei - 1].x; split = ei; }
    if (gap < .12 * b.width) return box;
    var e1 = medianPt(eyes.slice(0, split)), e2 = medianPt(eyes.slice(split));
    var nose = noses.length ? medianPt(noses) : null;
    var mouth = mouths.length ? medianPt(mouths) : null;
    var dxPx = e2.x - e1.x, dyPx = e2.y - e1.y;
    var eyeDist = Math.sqrt(dxPx * dxPx + dyPx * dyPx);
    if (!(eyeDist > .18 * b.width && eyeDist < 1.1 * b.width)) return box;
    var angle = clamp(Math.atan2(dyPx, dxPx), -.75, .75);
    var ratio = clamp((eyeDist / .42) / b.width, .75, 1.33);
    var wPx = b.width * Math.exp(Math.log(ratio) * .22); /* gedämpft: Größe pulsiert nicht */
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
    cxPx += shiftX * .3; cyPx += shiftY * .3; /* gedämpft gegen Landmarken-Rauschen */
    return { x: clamp(cxPx / vw - wPx / vw / 2, -.25, 1),
      y: clamp(cyPx / vh - hPx / vh / 2, -.25, 1),
      w: clamp(wPx / vw, .04, 1.2), h: clamp(hPx / vh, .04, 1.2),
      angle: angle, detected: true, source: 'landmarks', asp: vh / vw };
  }

  /* Bei mehreren Gesichtern: das bisher verfolgte (nahe + ähnliche
     Größe) gewinnt, sonst das größte – kein Springen zwischen Personen. */
  function pickDetection(faces, vw, vh, prev) {
    var best = null, bestScore = -Infinity;
    (faces || []).forEach(function (det) {
      var box = faceFromDetection(det, vw, vh);
      if (!box) return;
      var score = Math.log(box.w * box.h + 1e-9);
      if (prev) score -= centerDist(prev, box) * 3.2 + Math.abs(Math.log(box.w / prev.w)) * .8;
      if (score > bestScore) { bestScore = score; best = box; }
    });
    return best;
  }

  /* Eigene lokale Erkennung ohne FaceDetector: Hautfarbe in YCbCr
     (bereichsweit für viele Hauttöne, verwirft z. B. sattes Rot),
     größte plausible zusammenhängende Fläche. Kinn = Zeile unter der
     breitesten Stelle, ab der die Fläche schmal wird (Hals); Neigung
     aus dem Versatz von Stirn- zu Kinn-Schwerpunkt. Läuft auf einem
     ~96 px breiten Bild, rein lokal, nichts wird gespeichert. */
  function isSkin(r, g, b) {
    /* Snapshot 27: Schwellen gesenkt, damit dunklere Hauttoene und
       schwaches Licht nicht von vornherein ausgeschlossen sind; die
       Cb/Cr-Fenster bleiben die eigentliche Hautfarben-Pruefung. */
    if (r < 42 || g < 24 || b < 12 || r <= g || r <= b || r - g <= 5) return false;
    var mx = Math.max(r, g, b), mn = Math.min(r, g, b);
    if (mx - mn < 10) return false;
    var cb = 128 - .168736 * r - .331264 * g + .5 * b;
    var cr = 128 + .5 * r - .418688 * g - .081312 * b;
    return cb > 68 && cb < 138 && cr > 124 && cr < 184;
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
      var ddx = c.cx / w - prior.x, ddy = (c.cy / h - prior.y) * (h / w);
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
      angle: angle, detected: true, source: 'skin', asp: h / w,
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
        /* Geschwindigkeit träge schätzen; steht der Kopf, klingt sie
           schnell ab, damit die Vorhersage nicht nachschiebt.
           Snapshot 28: inst misst die geglaettete Bewegung und
           unterschaetzt die echte Kopfgeschwindigkeit um etwa den
           Glaettungsfaktor - Verstaerkung, damit die Vorhersage das
           Nachziehen wirklich ausgleicht (Deckel in sample()). */
        inst.x = clamp(inst.x * 2, -1.4, 1.4); inst.y = clamp(inst.y * 2, -1.4, 1.4);
        inst.a = clamp(inst.a * 2, -3, 3);
        inst.w = clamp(inst.w * 1.6, -1.8, 1.8); inst.h = clamp(inst.h * 1.6, -1.8, 1.8);
        var still = Math.sqrt(inst.x * inst.x + inst.y * inst.y) < .06;
        ['x', 'y', 'w', 'h', 'a'].forEach(function (k) {
          vel[k] = vel[k] * (still ? .35 : .68) + inst[k] * (still ? .12 : .32);
        });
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
        var angleJump = Math.abs(angleDelta(cur.angle || 0, next.angle || 0));
        if (now - seenAt < 900 && (jump > .34 || ratio > 1.9 || ratio < .52 || angleJump > .6)) {
          if (pending && now - pendingAt < 700 && centerDist(pending, next) < .18) {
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
        if (age > 2100) return cloneBox(fallback || cur);
        /* Vorhersage als Integral abklingender Geschwindigkeit:
           wächst monoton auf einen Deckel zu und läuft nie rückwärts
           (das alte Abklingen ließ den Filter zwischen Erkennungen
           vor- und zurückfedern). Deckel ~55 ms Weg. */
        var ps = .075 * (1 - Math.exp(-Math.max(0, age) / 75));
        var c = boxCenter(cur);
        var predDx = clamp(vel.x * ps, -.07, .07),
            predDy = clamp(vel.y * ps, -.07 / (cur.asp || 1), .07 / (cur.asp || 1));
        var w = cur.w * Math.exp(vel.w * ps), h = cur.h * Math.exp(vel.h * ps);
        var out = { x: c.x + predDx - w / 2, y: c.y + predDy - h / 2, w: w, h: h,
          angle: clamp((cur.angle || 0) + vel.a * ps, -.8, .8),
          detected: age < 1500, source: cur.source, confidence: cur.confidence,
          age: age, asp: cur.asp };
        /* Snapshot 27: erst ab 1100 ms (vorher 750) zur Regler-Position
           gleiten – kurze Erkennungsaussetzer (Blinzeln/Wegschauen)
           liessen den Filter sonst sichtbar zur Mitte wandern. */
        if (age > 1100 && fallback) {
          var t = Math.min(1, (age - 1100) / 1000); t = t * t * (3 - 2 * t);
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
    '@keyframes ffBob{50%{translate:0 -6px}}@keyframes ffTw{50%{opacity:.55}}',
    '.ff-picker{display:block;max-width:100%}',
    /* Nur kleine Symbole in einer wischbaren Leiste, keine Namen/Texte
       darunter (Name nur in aria-label/title), aktiver Filter mit Ring. */
    '.ff-row{position:relative;display:flex;gap:2px;flex-wrap:nowrap;overflow-x:auto;overflow-y:hidden;padding:7px 6px 5px;scroll-snap-type:x proximity;scrollbar-width:none;-webkit-overflow-scrolling:touch;overscroll-behavior-x:contain;background:linear-gradient(135deg,rgba(255,46,136,.10),rgba(124,58,237,.10) 55%,rgba(0,207,255,.10));border:1px solid rgba(255,255,255,.14);border-radius:18px;backdrop-filter:blur(10px);-webkit-backdrop-filter:blur(10px);mask-image:linear-gradient(90deg,transparent,#000 14px,#000 calc(100% - 14px),transparent);-webkit-mask-image:linear-gradient(90deg,transparent,#000 14px,#000 calc(100% - 14px),transparent)}',
    '.ff-row::-webkit-scrollbar{display:none}',
    '.ff-btn{position:relative;flex:0 0 56px;width:56px;min-height:56px;justify-content:center;border:0;background:transparent;color:#fff;display:flex;flex-direction:column;align-items:center;gap:2px;cursor:pointer;padding:0;scroll-snap-align:start;-webkit-tap-highlight-color:transparent}',
    '.ff-ico{width:38px;height:38px;border-radius:50%;display:grid;place-items:center;border:2px solid rgba(255,255,255,.22);background:radial-gradient(circle at 35% 28%,rgba(255,255,255,.20),rgba(10,9,28,.66) 74%);box-shadow:inset 0 1px 0 rgba(255,255,255,.18);transition:transform .15s ease,border-color .15s ease,box-shadow .15s ease;overflow:hidden}',
    '.ff-ico svg{width:31px;height:31px;display:block}',
    '.ff-btn:hover .ff-ico,.ff-btn:focus-visible .ff-ico{border-color:rgba(255,255,255,.65)}',
    '.ff-btn:focus-visible{outline:2px solid #67e8f9;outline-offset:2px;border-radius:12px}',
    '.ff-btn.active .ff-ico{border-color:transparent;background:linear-gradient(rgba(20,12,40,.88),rgba(20,12,40,.88)) padding-box,linear-gradient(135deg,#ff2e3e,#ff2e88,#7c3aed) border-box;box-shadow:0 0 0 2px rgba(255,46,136,.45),0 4px 14px rgba(255,46,136,.35);transform:translateY(-2px) scale(1.06)}',
    '.ff-btn.is-premium .ff-ico{border-color:rgba(251,191,36,.85);box-shadow:0 0 0 1px rgba(251,191,36,.45),0 2px 10px rgba(251,191,36,.35)}',
    '.ff-btn.is-locked .ff-ico{opacity:.55;filter:saturate(.55)}',
    '.ff-lock{position:absolute;top:-2px;right:1px;font-size:13px;line-height:1;pointer-events:none;text-shadow:0 1px 4px rgba(0,0,0,.8)}',
    '@media (prefers-reduced-motion:reduce){.ff-ico{transition:none}.ff-overlay.ff-bob,.ff-overlay.ff-twinkle{animation:none}}',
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
    /* 4213: Premium erst nach echtem Check frei; gespeicherte
       Premium-Wahl bis dahin nur merken, nicht zeigen/loeschen. */
    var premiumUnlocked = opts.premium === true;
    var storedFilter = byId(load('flivantoFaceFilter', 'none'));
    var pendingPremium = storedFilter.premium && !premiumUnlocked ? storedFilter.id : '';
    var filterId = pendingPremium ? 'none' : storedFilter.id;
    function isLockedFilter(f) { return !!(f && f.premium && !premiumUnlocked); }
    /* Auto-Tracking: keine gespeicherte manuelle Position aus
       Erstellen uebernehmen. pos ist nur der neutrale Start-/Fallback-
       Punkt, bis die Erkennung das Gesicht findet. */
    var pos = { cx: .5, cy: .36, size: .46, rot: 0 };
    var detector = null, detectorFailed = false, detecting = false;
    var detectorCanvas = null, detectorCtx = null, detectorVideoOnly = false;
    var skinFailed = false, skinCanvas = null, skinCtx = null;
    var skinCandidate = null, skinCandidateAt = 0;
    var tracker = createTracker(); // 90: lastSource war toter Code (nie gelesen)
    var disp = null, dispAt = 0, statusText = '';
    var pickers = [], overlays = [], raf = 0, timer = 0, destroyed = false;

    function videoEl() { return typeof opts.video === 'function' ? opts.video() : opts.video; }
    function detectorAvailable() { return !detectorFailed && typeof global.FaceDetector === 'function'; }
    /* 'detector' | 'skin' (eigene lokale Erkennung) | 'none'
       (90: manueller Modus war toter Code - nie einschaltbar,
       Filter folgen immer automatisch dem Gesicht.) */
    function mode() {
      if (detectorAvailable()) return 'detector';
      return skinFailed ? 'none' : 'skin';
    }
    function trackingRecent() {
      return mode() !== 'none' && Date.now() - tracker.lastSeen() < 1500;
    }

    /* Angezeigte Box: Tracker-Ziel (mit Vorhersage) plus Anzeige-
       Glättung pro Frame, damit es zwischen Erkennungen weich läuft
       statt zu springen. Manuell = sofort (Regler-Feedback). */
    function faceBox(now) {
      now = now || Date.now();
      var v = videoEl();
      var fb = fallbackBox(pos, v && v.videoWidth, v && v.videoHeight);
      var target = mode() === 'none' ? fb : tracker.sample(now, fb);
      if (!disp || now - dispAt > 600) disp = cloneBox(target);
      else if (now > dispAt) disp = displayStep(disp, target, now - dispAt);
      dispAt = now;
      var out = cloneBox(disp);
      out.detected = target.detected;
      out.source = target.source;
      return out;
    }
    function status() {
      /* Nur interner Aenderungs-Schluessel, keine Anzeige im Live:
         Filter sind nur kleine Symbole, ohne Texte/Regler. */
      return filterId + '|' + mode() + '|' + (trackingRecent() ? '1' : '0');
    }
    function refreshPickers() {
      statusText = status();
      pickers.forEach(function (p) {
        p.buttons.forEach(function (b) {
          var f = byId(b.dataset.faceFilter), on = b.dataset.faceFilter === filterId;
          var locked = isLockedFilter(f);
          b.classList.toggle('active', on);
          b.classList.toggle('is-premium', !!f.premium);
          b.classList.toggle('is-locked', locked);
          b.setAttribute('aria-pressed', String(on));
          b.setAttribute('aria-disabled', String(locked));
          b.setAttribute('aria-label', 'Gesichtsfilter ' + f.name
            + (f.premium ? (locked ? ', Premium, gesperrt' : ', Premium') : ''));
          var lock = b.querySelector('.ff-lock');
          if (lock) lock.textContent = locked ? '🔒' : '⭐';
        });
      });
    }
    function buildPicker(el) {
      if (!el) return null;
      // 2819: Erneutes Bauen ins selbe Element ersetzt den alten
      // Picker, sonst blieben tote Knoepfe in refresh/scroll.
      pickers = pickers.filter(function (p) { return p.el !== el; });
      el.innerHTML = '';
      var wrap = document.createElement('div'); wrap.className = 'ff-picker';
      var row = document.createElement('div'); row.className = 'ff-row';
      row.setAttribute('role', 'group'); row.setAttribute('aria-label', 'Gesichtsfilter');
      var buttons = FILTERS.map(function (f) {
        var b = document.createElement('button');
        b.type = 'button'; b.className = 'ff-btn'; b.dataset.faceFilter = f.id;
        /* Nur Symbol, kein Name/Tooltip darunter (Name nur aria-label). */
        b.innerHTML = '<span class="ff-ico" aria-hidden="true">' + svgFor(f.id, true) + '</span>'
          + (f.premium ? '<span class="ff-lock" aria-hidden="true">⭐</span>' : '');
        if (f.premium) b.dataset.premium = '1';
        b.setAttribute('aria-label', 'Gesichtsfilter ' + f.name + (f.premium ? ', Premium' : ''));
        b.removeAttribute('title'); // 2715 nur Symbol, kein Namens-Tooltip
        b.onclick = function () { setFilter(f.id); };
        row.appendChild(b); return b;
      });
      /* Pfeiltasten/Home/End: Fokus + Auswahl wie bei einer Radiogruppe,
         statt 19 einzelner Tab-Stopps ohne Richtungssteuerung. */
      row.addEventListener('keydown', function (e) {
        var idx = buttons.indexOf(document.activeElement);
        if (idx < 0) return;
        var next = null;
        if (e.key === 'ArrowRight' || e.key === 'ArrowDown') next = (idx + 1) % buttons.length;
        else if (e.key === 'ArrowLeft' || e.key === 'ArrowUp')
          next = (idx - 1 + buttons.length) % buttons.length;
        else if (e.key === 'Home') next = 0;
        else if (e.key === 'End') next = buttons.length - 1;
        if (next == null) return;
        e.preventDefault();
        buttons[next].focus();
        setFilter(buttons[next].dataset.faceFilter);
      });
      wrap.append(row);
      el.appendChild(wrap);
      var picker = { buttons: buttons, row: row, el: el };
      pickers.push(picker); refreshPickers();
      // 2715: Gespeicherter Filter kann weit rechts stehen – aktives
      // Symbol gleich in Sicht scrollen (nur die Leiste, nicht Seite).
      if (typeof requestAnimationFrame === 'function')
        requestAnimationFrame(function () { scrollActiveIntoView(); });
      return picker;
    }

    function buildOverlays() {
      (opts.surfaces || []).forEach(function (surface) {
        var parent = typeof surface.parent === 'function' ? surface.parent() : surface.parent;
        if (!parent) return;
        /* Overlay ist absolut positioniert und seine Offsets sind auf den
           Elternteil gerechnet – der muss dafuer positioniert sein, sonst
           landet der Filter am naechsten positionierten Vorfahren. */
        try {
          if (typeof getComputedStyle === 'function' &&
              getComputedStyle(parent).position === 'static')
            parent.style.position = 'relative';
        } catch (e) {}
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
        var visible = filterId !== 'none' && !isLockedFilter(f) && anchor && /* 97 gesperrt = nie zeigen */
          (typeof o.surface.visible !== 'function' || o.surface.visible());
        if (!visible) { o.div.hidden = true; return; }
        /* 109 (6315): Rects nur 4x/s lesen statt je rAF-Frame
           (Layout-Thrash); relative Lage Anker/Eltern aendert sich
           nur bei Resize/Layout, 250 ms Cache reicht dafuer.
           Transform wird weiter je Frame geschrieben (Compositor). */
        var now109 = Date.now();
        if (!o.rect109 || now109 - o.rect109.at > 250 || o.rect109.anchor !== anchor) {
          var ar = anchor.getBoundingClientRect(), pr = o.parent.getBoundingClientRect();
          o.rect109 = { at: now109, anchor: anchor,
            a: { left: ar.left, top: ar.top, width: ar.width, height: ar.height },
            p: { left: pr.left, top: pr.top } };
        }
        var a = o.rect109.a, p = o.rect109.p;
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
        if (Math.abs((o.lastW || 0) - r.w) > .5) { o.div.style.width = r.w + 'px'; o.lastW = r.w; }
        if (Math.abs((o.lastH || 0) - r.h) > .5) { o.div.style.height = r.h + 'px'; o.lastH = r.h; }
        /* Drehung um die Gesichtsmitte; gespiegelt kehrt overlayTransform
           die Neigung um, passend zum gespiegelten Vorschaubild. */
        var origin109 = r.originX + 'px ' + r.originY + 'px';
        if (o.lastOrigin109 !== origin109) { o.div.style.transformOrigin = origin109; o.lastOrigin109 = origin109; }
        var tf109 = 'translate(' + r.x + 'px,' + r.y + 'px) rotate(' + r.rotateDeg + 'deg)';
        if (o.lastTf109 !== tf109) { o.div.style.transform = tf109; o.lastTf109 = tf109; } // 109 nur bei Aenderung schreiben
      });
    }
    function loop() {
      raf = 0;
      if (destroyed) return;
      if (filterId === 'none' || document.hidden) {
        overlays.forEach(function (o) { o.div.hidden = true; });
        return; /* syncLoops startet bei Filterwahl/Sichtbarkeit neu */
      }
      layoutOverlays();
      raf = requestAnimationFrame(loop);
    }
    /* Keine Dauer-RAF/80ms-Takte, wenn kein Filter an ist oder die
       Seite versteckt ist (Akku/CPU auf dem Handy). Auto-Tracking
       startet sofort wieder, sobald ein Filter gewaehlt wird. */
    function syncLoops() {
      var should = !destroyed && filterId !== 'none' && !isLockedFilter(byId(filterId)) && /* 97 */
        typeof document !== 'undefined' && !document.hidden;
      if (should) {
        if (!raf && typeof requestAnimationFrame === 'function')
          raf = requestAnimationFrame(loop);
        if (!timer)
          timer = setInterval(function () {
            detectTick(); if (status() !== statusText) refreshPickers();
          }, 80);
      } else {
        if (raf && typeof cancelAnimationFrame === 'function')
          cancelAnimationFrame(raf);
        raf = 0;
        if (timer) clearInterval(timer);
        timer = 0;
        overlays.forEach(function (o) { o.div.hidden = true; });
      }
    }
    function onVisibility() { syncLoops(); }
    function feedTracker(next, v) {
      var now = Date.now();
      tracker.seed(fallbackBox(pos, v.videoWidth, v.videoHeight), now);
      tracker.update(next, now);
      if (status() !== statusText) refreshPickers();
    }
    /* Eigene lokale Erkennung: Video stark verkleinert in ein Canvas,
       Hautfläche suchen. Erster Treffer braucht eine Bestätigung im
       nächsten Bild, damit kein Hintergrund-Fleck den Filter klaut. */
    function skinTick(v) {
      try {
        var sw = 96, sh = clamp(Math.round(sw * v.videoHeight / v.videoWidth), 48, 170); /* ganzes Bild, kein Crop */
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
      if (destroyed || filterId === 'none' || detecting || document.hidden) return;
      var m = mode();
      if (m === 'none') return;
      var v = videoEl();
      if (!v || !v.videoWidth || v.readyState < 2 || v.paused || v.ended) return;
      if (m === 'skin') { skinTick(v); return; }
      try {
        if (!detector) detector = new global.FaceDetector({ fastMode: true, maxDetectedFaces: 3 });
      } catch (e) { detectorFailed = true; refreshPickers(); return; }
      /* Erkennung auf max. 640px (ganzes Bild, kein Crop) statt auf
         dem vollen Kamerabild: schneller/haeufiger, Filter folgt
         enger. Normierte Koordinaten bleiben gleich. */
      var src = v, sw = v.videoWidth, sh = v.videoHeight;
      if (!detectorVideoOnly && Math.max(sw, sh) > 640) {
        try {
          var sc = 640 / Math.max(sw, sh);
          if (!detectorCanvas) { detectorCanvas = document.createElement('canvas');
            detectorCtx = detectorCanvas.getContext('2d', { willReadFrequently: true }); }
          var dw = Math.max(2, Math.round(sw * sc)), dh = Math.max(2, Math.round(sh * sc));
          if (detectorCanvas.width !== dw || detectorCanvas.height !== dh) {
            detectorCanvas.width = dw; detectorCanvas.height = dh; }
          detectorCtx.drawImage(v, 0, 0, dw, dh);
          src = detectorCanvas; sw = dw; sh = dh;
        } catch (e) { detectorVideoOnly = true; src = v; sw = v.videoWidth; sh = v.videoHeight; }
      }
      detecting = true;
      var detectFilter = filterId, detectVideo = v; // 2916 Stand merken
      detector.detect(src).then(function (faces) {
        detecting = false;
        // 2916: Filter aus/gewechselt oder Kamera gewechselt waehrend
        // der Erkennung -> altes Gesicht darf Tracker nicht fuettern.
        if (destroyed || filterId === 'none' ||
            filterId !== detectFilter || videoEl() !== detectVideo) return;
        if (faces && faces.length) {
          var prevBox = trackingRecent() ? tracker.sample(Date.now(), null)
            : fallbackBox(pos, v.videoWidth, v.videoHeight);
          var next = pickDetection(faces, sw, sh, prevBox);
          if (next) feedTracker(next, v);
        }
        if (status() !== statusText) refreshPickers();
      }).catch(function () {
        if (destroyed || filterId !== detectFilter) { detecting = false; return; } // 2916
        /* Verkleinertes Bild abgelehnt -> einmal aufs volle Video
           zurueck, erst danach eigene lokale Erkennung. */
        if (src !== v && !detectorVideoOnly) { detecting = false; detectorVideoOnly = true; return; }
        /* Eingebaute Erkennung kaputt -> eigene lokale Erkennung (skin)
           übernimmt ab dem nächsten Takt, Status sagt es ehrlich. */
        detecting = false; detectorFailed = true; refreshPickers();
      });
    }
    function scrollActiveIntoView() {
      pickers.forEach(function (p) {
        var btn = null;
        p.buttons.forEach(function (b) { if (b.dataset.faceFilter === filterId) btn = b; });
        if (btn && p.row && p.row.clientWidth > 0 && p.row.scrollWidth > p.row.clientWidth) // 2819 versteckte Leiste nicht scrollen
          p.row.scrollTo({ left: Math.max(0, btn.offsetLeft - p.row.clientWidth / 2 + btn.offsetWidth / 2),
            behavior: (typeof matchMedia === 'function' &&
              matchMedia('(prefers-reduced-motion: reduce)').matches) ? 'auto' : 'smooth' });
      });
    }
    function setFilter(id, quiet) {
      var next = byId(id), nextId = next.id;
      if (isLockedFilter(next)) { // 4214 nie aktiv, ehrlich melden
        refreshPickers();
        if (typeof opts.onLocked === 'function') opts.onLocked(next);
        return false;
      }
      pendingPremium = '';
      if (nextId === filterId) { refreshPickers(); scrollActiveIntoView(); return true; }
      filterId = nextId;
      save('flivantoFaceFilter', filterId);
      if (filterId !== 'none') {
        var v = videoEl();
        tracker.seed(fallbackBox(pos, v && v.videoWidth, v && v.videoHeight), Date.now());
      }
      refreshPickers(); syncLoops(); layoutOverlays(); scrollActiveIntoView();
      if (!quiet && typeof opts.onChange === 'function') opts.onChange(filterId, byId(filterId));
      return true;
    }
    function setPremium(unlocked) { // 4213/4214
      premiumUnlocked = unlocked === true;
      if (premiumUnlocked && pendingPremium && filterId === 'none') {
        var restore = pendingPremium; pendingPremium = '';
        setFilter(restore, true);
      } else if (!premiumUnlocked) {
        pendingPremium = '';
        if (byId(filterId).premium) setFilter('none', true);
        else if (byId(load('flivantoFaceFilter', 'none')).premium)
          save('flivantoFaceFilter', filterId);
      }
      refreshPickers(); syncLoops(); layoutOverlays();
      return premiumUnlocked;
    }

    buildOverlays();
    if (typeof document !== 'undefined') {
      document.addEventListener('visibilitychange', onVisibility);
      syncLoops();
    }
    return {
      buildPicker: buildPicker,
      setFilter: setFilter,
      setPremium: setPremium,
      isPremiumUnlocked: function () { return premiumUnlocked; },
      isLocked: function (id) { return isLockedFilter(byId(id)); },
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
      scrollActiveIntoView: scrollActiveIntoView,
      /* Filter ins Aufnahme-/Sende-Canvas zeichnen (rohe Video-Koordinaten,
         ganzes Bild, kein Crop). */
      draw: function (ctx, W, H) {
        /* 97: Premium-Gate auch im Sende-Canvas selbst pruefen -
           ein gesperrter Filter wird nie gesendet, egal wie er
           aktiv wurde. Basis-Filter bleiben gratis zeichnbar. */
        if (filterId === 'none' || isLockedFilter(byId(filterId))) return false;
        return drawFilter(ctx, filterId, faceBox(), W, H, Date.now());
      },
      destroy: function () {
        destroyed = true;
        if (typeof document !== 'undefined')
          document.removeEventListener('visibilitychange', onVisibility);
        if (raf && typeof cancelAnimationFrame === 'function') cancelAnimationFrame(raf);
        raf = 0;
        if (timer) clearInterval(timer);
        timer = 0;
        overlays.forEach(function (o) { o.div.remove(); });
      }
    };
  }

  /* ---------- 98 (5211-5220): 27 eigene Kamera-Filter ----------
     Farb-/Licht-Effekte als eigene CSS-Filter-Kombinationen (keine
     fremden Assets/Presets). 'none' (Ohne) zaehlt nicht mit:
     27 Effekte + Ohne. Alle gratis (Basis), Premium bleibt nur
     die 6 besonderen Gesichtsfilter oben. Picker zeigt nur
     Symbole, Name nur in aria-label/title. Der Effekt wird in
     live.js auf Vorschau/eigene Kachel UND ins Sende-Canvas
     (ctx.filter) gelegt, damit Zuschauer ihn wirklich sehen. */
  var CAMERA_FILTERS = [
    { id: 'none', name: 'Ohne Kamera-Filter', icon: '🚫', css: 'none', sw: 'linear-gradient(135deg,#334155,#0f172a)' },
    { id: 'warm', name: 'Warm', icon: '🌅', css: 'sepia(.32) saturate(1.35) hue-rotate(-8deg) brightness(1.05)', sw: 'linear-gradient(135deg,#f59e0b,#ef4444)' },
    { id: 'kuehl', name: 'Kühl', icon: '🧊', css: 'saturate(1.1) hue-rotate(12deg) brightness(1.04) contrast(1.05)', sw: 'linear-gradient(135deg,#67e8f9,#2563eb)' },
    { id: 'mono', name: 'Schwarz-Weiß', icon: '◐', css: 'grayscale(1) contrast(1.12)', sw: 'linear-gradient(135deg,#f8fafc,#111827)' },
    { id: 'vintage', name: 'Vintage', icon: '📻', css: 'sepia(.55) contrast(.92) brightness(1.06) saturate(.85)', sw: 'linear-gradient(135deg,#d6a35c,#7c4a21)' },
    { id: 'knallig', name: 'Knallig', icon: '🌈', css: 'saturate(1.85) contrast(1.12)', sw: 'linear-gradient(135deg,#ff2e88,#ffb020,#22c55e)' },
    { id: 'weich', name: 'Weich', icon: '☁️', css: 'brightness(1.12) contrast(.88) saturate(1.08)', sw: 'linear-gradient(135deg,#fbcfe8,#bae6fd)' },
    { id: 'hell', name: 'Hell', icon: '☀️', css: 'brightness(1.28) saturate(1.1)', sw: 'linear-gradient(135deg,#fef08a,#f59e0b)' },
    { id: 'kino', name: 'Kino', icon: '🎬', css: 'contrast(1.28) saturate(.82) brightness(.94)', sw: 'linear-gradient(135deg,#1e293b,#b45309)' },
    { id: 'neon', name: 'Neon', icon: '💜', css: 'saturate(2.1) hue-rotate(18deg) contrast(1.18)', sw: 'linear-gradient(135deg,#7c3aed,#ff2e88,#00cfff)' },
    { id: 'rosa', name: 'Rosa', icon: '🌸', css: 'sepia(.22) hue-rotate(-22deg) saturate(1.45) brightness(1.08)', sw: 'linear-gradient(135deg,#f9a8d4,#ff2e88)' },
    { id: 'minze', name: 'Minze', icon: '🌿', css: 'hue-rotate(38deg) saturate(1.25) brightness(1.05)', sw: 'linear-gradient(135deg,#6ee7b7,#0d9488)' },
    { id: 'gold', name: 'Gold', icon: '👑', css: 'sepia(.48) saturate(1.6) hue-rotate(-12deg) contrast(1.08)', sw: 'linear-gradient(135deg,#fde68a,#d97706)' },
    { id: 'nachtblau', name: 'Nachtblau', icon: '🌙', css: 'brightness(.88) hue-rotate(24deg) saturate(1.3) contrast(1.1)', sw: 'linear-gradient(135deg,#1e3a8a,#0ea5e9)' },
    { id: 'kontrast', name: 'Kontrast', icon: '⬛', css: 'contrast(1.45) saturate(1.15)', sw: 'linear-gradient(135deg,#000,#fff)' },
    { id: 'blass', name: 'Blass', icon: '🕊️', css: 'saturate(.45) brightness(1.14) contrast(.9)', sw: 'linear-gradient(135deg,#e2e8f0,#94a3b8)' },
    { id: 'sepia', name: 'Sepia', icon: '🟤', css: 'sepia(.85) contrast(1.02)', sw: 'linear-gradient(135deg,#b45309,#451a03)' },
    { id: 'feuer', name: 'Feuer', icon: '🔥', css: 'sepia(.35) hue-rotate(-18deg) saturate(2) contrast(1.15)', sw: 'linear-gradient(135deg,#ffb020,#ff2e3e)' },
    { id: 'ozean', name: 'Ozean', icon: '🌊', css: 'hue-rotate(32deg) saturate(1.5) brightness(1.02)', sw: 'linear-gradient(135deg,#22d3ee,#1d4ed8)' },
    { id: 'wald', name: 'Wald', icon: '🌲', css: 'hue-rotate(52deg) saturate(1.35) contrast(1.06)', sw: 'linear-gradient(135deg,#4ade80,#14532d)' },
    { id: 'lila', name: 'Lila', icon: '🍇', css: 'hue-rotate(46deg) saturate(1.55) brightness(1.03)', sw: 'linear-gradient(135deg,#c4b5fd,#6d28d9)' },
    { id: 'pfirsich', name: 'Pfirsich', icon: '🍑', css: 'sepia(.28) hue-rotate(-14deg) saturate(1.3) brightness(1.12)', sw: 'linear-gradient(135deg,#fed7aa,#fb7185)' },
    { id: 'silber', name: 'Silber', icon: '🪩', css: 'grayscale(.72) brightness(1.12) contrast(1.18)', sw: 'linear-gradient(135deg,#f1f5f9,#64748b)' },
    { id: 'invertiert', name: 'Invertiert', icon: '🙃', css: 'invert(1) hue-rotate(180deg)', sw: 'linear-gradient(135deg,#0ea5e9,#f43f5e)' },
    { id: 'traum', name: 'Traum', icon: '💭', css: 'brightness(1.18) saturate(1.35) hue-rotate(-10deg) contrast(.92)', sw: 'linear-gradient(135deg,#f0abfc,#93c5fd)' },
    { id: 'herbst', name: 'Herbst', icon: '🍂', css: 'sepia(.42) hue-rotate(-16deg) saturate(1.5) contrast(1.05)', sw: 'linear-gradient(135deg,#f59e0b,#991b1b)' },
    { id: 'fruehling', name: 'Frühling', icon: '🌷', css: 'saturate(1.45) hue-rotate(10deg) brightness(1.1)', sw: 'linear-gradient(135deg,#f9a8d4,#86efac)' },
    { id: 'mitternacht', name: 'Mitternacht', icon: '🦉', css: 'brightness(.76) contrast(1.22) saturate(1.05) hue-rotate(14deg)', sw: 'linear-gradient(135deg,#020617,#312e81)' }
  ];
  CAMERA_FILTERS.forEach(function (f) { Object.freeze(f); });
  Object.freeze(CAMERA_FILTERS);
  function cameraById(id) {
    for (var i = 0; i < CAMERA_FILTERS.length; i++)
      if (CAMERA_FILTERS[i].id === id) return CAMERA_FILTERS[i];
    return CAMERA_FILTERS[0];
  }
  /* Symbol-Picker fuer Kamera-Filter (Lobby + Werkzeug-Menue teilen
     denselben Stand ueber getId/onPick in live.js). Kein Text im
     Knopf, nur Symbol auf Farbkreis. */
  function mountCameraPicker(el, getId, onPick) {
    if (!el || typeof document === 'undefined') return function () {};
    injectCss();
    el.classList.add('ff-picker');
    el.innerHTML = '';
    var row = document.createElement('div');
    row.className = 'ff-row'; row.setAttribute('role', 'group');
    row.setAttribute('aria-label', 'Kamera-Filter');
    var buttons = CAMERA_FILTERS.map(function (f) {
      var b = document.createElement('button');
      b.type = 'button'; b.className = 'ff-btn'; b.dataset.cameraFilter = f.id;
      b.setAttribute('aria-label', 'Kamera-Filter ' + f.name);
      b.removeAttribute('title'); // 101 (5515): nur Symbol, kein Namens-Tooltip wie beim Gesichtsfilter
      var ico = document.createElement('span');
      ico.className = 'ff-ico'; ico.style.background = f.sw;
      ico.textContent = f.icon; ico.setAttribute('aria-hidden', 'true');
      b.appendChild(ico);
      b.addEventListener('click', function () { onPick(f.id, f); });
      row.appendChild(b);
      return b;
    });
    /* 102 (5615): Pfeiltasten/Home/End wie beim Gesichtsfilter-Picker,
       statt 28 einzelner Tab-Stopps ohne Richtungssteuerung. */
    row.addEventListener('keydown', function (e) {
      var idx = buttons.indexOf(document.activeElement);
      if (idx < 0) return;
      var next = null;
      if (e.key === 'ArrowRight' || e.key === 'ArrowDown') next = (idx + 1) % buttons.length;
      else if (e.key === 'ArrowLeft' || e.key === 'ArrowUp')
        next = (idx - 1 + buttons.length) % buttons.length;
      else if (e.key === 'Home') next = 0;
      else if (e.key === 'End') next = buttons.length - 1;
      if (next == null) return;
      e.preventDefault();
      buttons[next].focus();
      onPick(buttons[next].dataset.cameraFilter,
        CAMERA_FILTERS.filter(function (f) { return f.id === buttons[next].dataset.cameraFilter; })[0]);
    });
    el.appendChild(row);
    function refresh() {
      var cur = getId();
      buttons.forEach(function (b) {
        var on = b.dataset.cameraFilter === cur;
        b.classList.toggle('active', on);
        b.setAttribute('aria-pressed', String(on));
      });
    }
    refresh();
    return refresh;
  }

  var api = {
    FILTERS: FILTERS, byId: byId, svgFor: svgFor, create: create,
    CAMERA_FILTERS: CAMERA_FILTERS, cameraById: cameraById,
    mountCameraPicker: mountCameraPicker,
    PREMIUM_FILTERS: Object.freeze(FILTERS.filter(function (f) { return f.premium; })),
    _internals: { fallbackBox: fallbackBox, filterRect: filterRect, drawFilter: drawFilter,
      normAngle: normAngle, angleDelta: angleDelta, lerpAngle: lerpAngle,
      smoothAlpha: smoothAlpha, smoothStep: smoothStep, blendBox: blendBox, displayStep: displayStep,
      faceFromDetection: faceFromDetection, isSkin: isSkin,
      skinFaceFromPixels: skinFaceFromPixels, createTracker: createTracker, pickDetection: pickDetection,
      overlayTransform: overlayTransform, centerDist: centerDist }
  };
  global.FlivantoFaceFilters = api;
  if (typeof module !== 'undefined' && module.exports) module.exports = api;
})(typeof window !== 'undefined' ? window : globalThis);
