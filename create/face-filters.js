'use strict';
/* Flivanto Gesichtsfilter – komplett selbst gebaut (eigene SVG-Formen,
   keine fremden Assets, keine TikTok-Filter).
   Datenschutz: Erkennung und Zeichnen laufen nur auf diesem Gerät.
   Es werden keine Gesichtsdaten hochgeladen oder gespeichert; gespeichert
   wird lokal nur die Filter-Wahl und die Regler-Position.
   Gesichtserkennung: window.FaceDetector (Shape Detection API), wenn das
   Gerät sie anbietet. Sonst ehrlicher Fallback: festes Overlay, das man
   mit Reglern (links/rechts, hoch/runter, Größe) aufs Gesicht schiebt.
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
    { id: 'feuerkrone', name: 'Feuerkrone', icon: '👑', box: { dx: -.12, dy: -.62, w: 1.24, h: .68 }, shapes: [
      P(flame(16, 34, 26), '#ff3d00'), P(flame(84, 34, 26), '#ff3d00'),
      P(flame(33, 26, 30), '#ff9100'), P(flame(67, 26, 30), '#ff9100'),
      P(flame(50, 20, 34), '#ffc400'), P(flame(50, 30, 20), '#fff176'),
      P('M8 80 L14 40 L32 60 L50 32 L68 60 L86 40 L92 80 Z', '#ffb300', '#ff6f00', 2.5),
      P('M8 80 H92 V92 H8 Z', '#ff8f00', '#e65100', 2),
      C(14, 36, 4.5, '#ffd54f'), C(50, 28, 5, '#ffd54f'), C(86, 36, 4.5, '#ffd54f'),
      C(30, 86, 4, '#e91e63'), C(50, 86, 4.5, '#00bcd4'), C(70, 86, 4, '#e91e63')
    ] },
    { id: 'teufel', name: 'Teufelshörner', icon: '😈', box: { dx: -.18, dy: -.5, w: 1.36, h: .6 }, shapes: [
      P('M32 92 C12 82 4 48 15 10 C19 42 29 58 45 67 C37 74 33 83 32 92 Z', '#c62828', '#7f0000', 2.5),
      P('M68 92 C88 82 96 48 85 10 C81 42 71 58 55 67 C63 74 67 83 68 92 Z', '#c62828', '#7f0000', 2.5),
      P('M26 78 C16 68 12 46 17 26 C20 48 27 60 36 67 C31 70 28 74 26 78 Z', '#ef5350', 'none', 0, .8),
      P('M74 78 C84 68 88 46 83 26 C80 48 73 60 64 67 C69 70 72 74 74 78 Z', '#ef5350', 'none', 0, .8)
    ] },
    { id: 'katze', name: 'Katzenohren', icon: '🐱', box: { dx: -.08, dy: -.45, w: 1.16, h: .55 }, shapes: [
      P('M12 94 L18 14 L54 60 C40 72 24 86 12 94 Z', '#7c3aed', '#4c1d95', 2.5),
      P('M88 94 L82 14 L46 60 C60 72 76 86 88 94 Z', '#7c3aed', '#4c1d95', 2.5),
      P('M22 78 L25 34 L44 58 C36 66 28 73 22 78 Z', '#ff8fb3'),
      P('M78 78 L75 34 L56 58 C64 66 72 73 78 78 Z', '#ff8fb3')
    ] },
    { id: 'sonnenbrille', name: 'Sonnenbrille', icon: '🕶️', box: { dx: -.1, dy: .16, w: 1.2, h: .38 }, shapes: [
      P('M4 34 L0 22 M96 34 L100 22', 'none', '#111111', 5),
      P('M5 28 H45 V56 C45 76 37 88 25 88 C13 88 5 76 5 56 Z', '#14141f', '#000000', 3),
      P('M55 28 H95 V56 C95 76 87 88 75 88 C63 88 55 76 55 56 Z', '#14141f', '#000000', 3),
      P('M45 36 Q50 28 55 36', 'none', '#111111', 6),
      P('M12 76 L30 36 H39 L21 76 Z', '#ffffff', 'none', 0, .28),
      P('M62 76 L80 36 H89 L71 76 Z', '#ffffff', 'none', 0, .28)
    ] },
    { id: 'herzchen', name: 'Herzchen', icon: '💗', box: { dx: -.38, dy: -.32, w: 1.76, h: 1.55 }, anim: 'bob', shapes: [
      P(heart(14, 22, 17), '#ff2e88'), P(heart(86, 20, 15), '#ff5ca8'),
      P(heart(8, 52, 12), '#ff8fb3'), P(heart(93, 54, 13), '#e91e63'),
      P(heart(24, 8, 11), '#ff8fb3'), P(heart(76, 7, 10), '#ff2e88'),
      P(heart(14, 84, 12), '#e91e63'), P(heart(87, 86, 11), '#ff5ca8'),
      P(sparkle(34, 14, 6), '#ffd54f'), P(sparkle(66, 12, 5), '#ffd54f')
    ] },
    { id: 'clown', name: 'Clownnase', icon: '🤡', box: { dx: .3, dy: .4, w: .4, h: .34 }, shapes: [
      { circle: [50, 52, 36], fill: '#e53935', stroke: '#b71c1c', sw: 3, op: 1 },
      E(37, 38, 11, 6.5, '#ffffff', .55, -25)
    ] },
    { id: 'bart', name: 'Bart', icon: '🧔', box: { dx: -.06, dy: .46, w: 1.12, h: .74 }, shapes: [
      P('M8 14 C5 54 20 93 50 97 C80 93 95 54 92 14 C83 31 71 38 62 31 C58 42 42 42 38 31 C29 38 17 31 8 14 Z', '#4e342e', '#3e2723', 2),
      E(38, 30, 14, 6, '#3e2723', 1, 18), E(62, 30, 14, 6, '#3e2723', 1, -18),
      P('M24 52 C26 68 34 80 44 86 M76 52 C74 68 66 80 56 86 M50 58 V88', 'none', '#6d4c41', 3, .7),
      P('M42 46 Q50 51 58 46', 'none', '#8d2f39', 3.5)
    ] },
    { id: 'glitzer', name: 'Glitzer', icon: '✨', box: { dx: -.32, dy: -.28, w: 1.64, h: 1.45 }, anim: 'twinkle', shapes: [
      P(sparkle(12, 18, 11), '#ffd54f'), P(sparkle(88, 16, 10), '#ff8fb3'),
      P(sparkle(6, 48, 8), '#67e8f9'), P(sparkle(94, 50, 9), '#ffd54f'),
      P(sparkle(22, 6, 7), '#ffffff'), P(sparkle(78, 5, 8), '#67e8f9'),
      P(sparkle(14, 82, 8), '#ff8fb3'), P(sparkle(86, 84, 7), '#ffffff'),
      P(sparkle(30, 92, 6), '#ffd54f'), P(sparkle(70, 93, 6), '#ff8fb3'),
      C(34, 16, 2.6, '#ffd54f'), C(66, 14, 2.4, '#ffffff'), C(8, 68, 2.4, '#ffd54f'), C(92, 70, 2.6, '#67e8f9')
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
    return { x: pos.cx - w / 2, y: pos.cy - h / 2, w: w, h: h, detected: false };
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
  var pathCache = {};
  function drawFilter(ctx, id, face, W, H, now) {
    var f = byId(id), r = filterRect(id, face, W, H);
    if (!r) return false;
    ctx.save();
    ctx.translate(r.x, r.y);
    if (f.anim === 'bob') ctx.translate(0, Math.sin((now || Date.now()) / 320) * r.h * .03);
    if (f.anim === 'twinkle') ctx.globalAlpha = .78 + .22 * Math.sin((now || Date.now()) / 260);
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
    var pos = { cx: .5, cy: .36, size: .46 };
    try {
      var saved = JSON.parse(load('flivantoFacePos', 'null'));
      if (saved && isFinite(saved.cx) && isFinite(saved.cy) && isFinite(saved.size))
        pos = { cx: clamp(saved.cx, .05, .95), cy: clamp(saved.cy, .05, .95), size: clamp(saved.size, .15, .95) };
    } catch (e) {}
    var manual = false;
    var detector = null, detectorFailed = false, detecting = false;
    var face = null, faceSeenAt = 0, statusText = '';
    var pickers = [], overlays = [], raf = 0, timer = 0, destroyed = false;

    function videoEl() { return typeof opts.video === 'function' ? opts.video() : opts.video; }
    function detectorAvailable() { return !detectorFailed && typeof global.FaceDetector === 'function'; }
    function usingDetector() { return !manual && detectorAvailable(); }

    function faceBox() {
      var v = videoEl();
      var vw = v && v.videoWidth, vh = v && v.videoHeight;
      if (usingDetector() && face && Date.now() - faceSeenAt < 4000) return face;
      return fallbackBox(pos, vw, vh);
    }
    function status() {
      if (filterId === 'none') return 'Gesichtsfilter aus. Tippe ein Symbol an.';
      if (manual) return 'Manuell: Filter mit den Reglern aufs Gesicht schieben. Nur auf diesem Gerät.';
      if (!detectorAvailable())
        return 'Dieses Gerät kann hier kein Gesicht erkennen – Filter mit den Reglern aufs Gesicht schieben. Nur auf diesem Gerät, keine Gesichtsdaten werden hochgeladen.';
      if (face && Date.now() - faceSeenAt < 2500)
        return 'Gesicht erkannt – Filter folgt dir. Erkennung nur auf diesem Gerät, keine Gesichtsdaten werden hochgeladen.';
      return 'Gesichtserkennung an (nur auf diesem Gerät) – schau in die Kamera. Bis dahin kannst du den Filter mit den Reglern schieben.';
    }
    function refreshPickers() {
      var st = status();
      var showSliders = filterId !== 'none' &&
        (!usingDetector() || !(face && Date.now() - faceSeenAt < 2500));
      pickers.forEach(function (p) {
        p.buttons.forEach(function (b) {
          var on = b.dataset.faceFilter === filterId;
          b.classList.toggle('active', on);
          b.setAttribute('aria-pressed', String(on));
        });
        if (p.status.textContent !== st) p.status.textContent = st;
        p.sliders.hidden = !showSliders;
        p.manualBtn.hidden = filterId === 'none' || !detectorAvailable();
        p.manualBtn.textContent = manual ? '🤖 Automatisch erkennen' : '✋ Manuell schieben';
        p.inputs.cx.value = Math.round(pos.cx * 100);
        p.inputs.cy.value = Math.round(pos.cy * 100);
        p.inputs.size.value = Math.round(pos.size * 100);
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
      [['cx', '↔ Links–rechts'], ['cy', '↕ Hoch–runter'], ['size', '⤢ Größe']].forEach(function (cfg) {
        var label = document.createElement('label');
        var span = document.createElement('span'); span.textContent = cfg[1];
        var input = document.createElement('input');
        input.type = 'range'; input.min = cfg[0] === 'size' ? 15 : 5; input.max = 95;
        input.setAttribute('aria-label', 'Gesichtsfilter ' + cfg[1]);
        input.addEventListener('input', function () {
          pos[cfg[0]] = Number(input.value) / 100;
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
        var faceDisp = mirror
          ? { x: 1 - (box.x + box.w), y: box.y, w: box.w, h: box.h }
          : box;
        var r = filterRect(filterId, faceDisp, dispW, dispH);
        if (!r) { o.div.hidden = true; return; }
        if (o.shownId !== filterId) {
          o.div.innerHTML = svgFor(filterId);
          o.div.className = 'ff-overlay' + (f.anim ? ' ff-' + f.anim : '');
          o.shownId = filterId;
        }
        o.div.hidden = false;
        o.div.style.width = r.w + 'px';
        o.div.style.height = r.h + 'px';
        o.div.style.transform = 'translate(' + (offX + r.x) + 'px,' + (offY + r.y) + 'px)';
      });
    }
    function loop() {
      if (destroyed) return;
      if (filterId !== 'none' && !document.hidden) layoutOverlays();
      else overlays.forEach(function (o) { o.div.hidden = true; });
      raf = requestAnimationFrame(loop);
    }
    function detectTick() {
      if (destroyed || filterId === 'none' || !usingDetector() || detecting || document.hidden) return;
      var v = videoEl();
      if (!v || !v.videoWidth || v.readyState < 2 || v.paused || v.ended) return;
      try {
        if (!detector) detector = new global.FaceDetector({ fastMode: true, maxDetectedFaces: 1 });
      } catch (e) { detectorFailed = true; refreshPickers(); return; }
      detecting = true;
      detector.detect(v).then(function (faces) {
        detecting = false;
        if (faces && faces.length && faces[0].boundingBox) {
          var b = faces[0].boundingBox, vw = v.videoWidth, vh = v.videoHeight;
          var next = {
            x: clamp(b.x / vw, -.2, 1), y: clamp(b.y / vh, -.2, 1),
            w: clamp(b.width / vw, .05, 1.2), h: clamp(b.height / vh, .05, 1.2),
            detected: true
          };
          face = face && Date.now() - faceSeenAt < 1000
            ? { x: face.x + (next.x - face.x) * .5, y: face.y + (next.y - face.y) * .5,
                w: face.w + (next.w - face.w) * .5, h: face.h + (next.h - face.h) * .5, detected: true }
            : next;
          faceSeenAt = Date.now();
        }
        if (status() !== statusText) refreshPickers();
      }).catch(function () {
        detecting = false; detectorFailed = true; refreshPickers();
      });
    }
    function setFilter(id) {
      filterId = byId(id).id;
      save('flivantoFaceFilter', filterId);
      refreshPickers(); layoutOverlays();
      if (typeof opts.onChange === 'function') opts.onChange(filterId, byId(filterId));
    }

    buildOverlays();
    if (typeof document !== 'undefined') {
      raf = requestAnimationFrame(loop);
      timer = setInterval(function () { detectTick(); if (status() !== statusText) refreshPickers(); }, 160);
    }
    return {
      buildPicker: buildPicker,
      setFilter: setFilter,
      getFilter: function () { return filterId; },
      getFilterName: function () { return byId(filterId).name; },
      faceBox: faceBox,
      isDetecting: function () { return usingDetector() && !!face && Date.now() - faceSeenAt < 2500; },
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
        cancelAnimationFrame(raf); clearInterval(timer);
        overlays.forEach(function (o) { o.div.remove(); });
      }
    };
  }

  var api = {
    FILTERS: FILTERS, byId: byId, svgFor: svgFor, create: create,
    _internals: { fallbackBox: fallbackBox, filterRect: filterRect, drawFilter: drawFilter }
  };
  global.FlivantoFaceFilters = api;
  if (typeof module !== 'undefined' && module.exports) module.exports = api;
})(typeof window !== 'undefined' ? window : globalThis);
