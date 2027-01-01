// Snapshot 107 (KI3, Aufgaben 6121-6130): Mensch-ärgere-dich-
// nicht als echtes WebGL-Brett im UE5-Look (Three.js-Stil:
// Scene/Camera/Mesh/Lichter/Schatten, aber eigene kompakte
// lokale Engine statt ~600 KB Three.js-Vendor oder CDN -
// geht offline, kein Fremd-Code, kein Tracking). Glas-Brett
// mit Neon-Kanten, Punktlichtern (Magenta/Cyan), Richtungs-
// licht mit Schattenkarte, Fresnel-Rim + Spiegelglanz,
// 3D-Figuren (Hoodie, Kopf, Arme, Beine, Arschtritt-Bein),
// Glas-Wuerfel in Spielerfarbe, Safe-Ringe leuchten gruen,
// Mitte = Flivanto-Diamant. Handy-fluessig: DPR gedeckelt,
// geteilte Geometrien, Schattenkarte 1024, Pause im
// Hintergrund, Render nur wenn das Brett sichtbar ist.
// ALLE Spiel-Animationen laufen strikt NACHEINANDER ueber
// eine Animations-Queue (Wuerfel -> Hopfen -> Arschtritt ->
// Opfer-Flug -> Bildschirm-Scherben -> Jubel; Blitz ->
// Flug nach Hause -> naechster Zug). Nie zwei gleichzeitig,
// auch nicht Wuerfel+Figur. Erst wenn die Queue leer ist,
// gibt games.js den naechsten Wurf frei und startet den
// sichtbaren 10-s-Countdown. Reduced Motion: statisches
// Bild, keine Bewegung, Scherben nur als statischer Riss
// (games.js). Kein WebGL / Kontext verloren / 2D-Ansicht:
// ehrlicher 2D/CSS-Fallback in games.js (gleiches Spiel,
// gleiche Queue-Reihenfolge, nur ohne WebGL-Bild).
(function (global) {
  'use strict';

  // Feste Animations-Dauern (ms). games.js plant die Sperre
  // (anderer erst wuerfeln, wenn fertig) + Countdown-Start
  // mit genau diesen Werten, die Queue spielt sie ab.
  var DUR107 = { dice: 980, hopStep: 240, enter: 550, kick: 780,
    fly: 1050, shatter: 1500, blitz: 650, cheer: 900,
    confetti: 1800 };

  // ---- Animations-Queue: strikt nacheinander ----
  // Ein Job laeuft, alle anderen warten. enqueue() gibt die
  // Gesamt-Wartezeit bis zum Ende dieses Jobs zurueck, damit
  // die Sperre exakt bis zum Queue-Ende reicht. Scheduler
  // ist injizierbar (Tests mit virtueller Uhr, 100x).
  function createQueue107(opts) {
    opts = opts || {};
    var now = opts.now || function () { return Date.now(); };
    var schedule = opts.schedule || function (fn, ms) {
      return setTimeout(fn, ms); };
    var cancel = opts.cancel || function (id) { clearTimeout(id); };
    var jobs = [], running = null, timer = null, endsAt = 0;
    var log = [];
    function pump() {
      if (running || !jobs.length) return;
      running = jobs.shift();
      running.startedAt = now();
      log.push({ name: running.name, start: running.startedAt,
        ms: running.ms, end: running.startedAt + running.ms });
      if (log.length > 60) log.shift();
      try { if (running.run) running.run(); } catch (e) {}
      if (running.ms <= 0) { finish(); return; }
      timer = schedule(finish, running.ms);
    }
    function finish() {
      if (timer != null) { try { cancel(timer); } catch (e) {} }
      timer = null;
      var done = running; running = null;
      if (done && done.onDone) { try { done.onDone(); } catch (e) {} }
      if (!jobs.length) endsAt = 0;
      pump();
    }
    return {
      enqueue: function (name, ms, run, onDone) {
        ms = Math.max(0, Math.round(Number(ms) || 0));
        var t = now();
        var startAt = Math.max(t, endsAt || t);
        endsAt = startAt + ms;
        jobs.push({ name: String(name || 'anim'), ms: ms,
          run: run, onDone: onDone });
        pump();
        return Math.max(0, endsAt - t);
      },
      busy: function () { return !!running || jobs.length > 0; },
      remainingMs: function () {
        return endsAt ? Math.max(0, endsAt - now()) : 0; },
      current: function () {
        return running ? { name: running.name, ms: running.ms,
          startedAt: running.startedAt } : null; },
      pendingNames: function () {
        return (running ? [running.name] : []).concat(
          jobs.map(function (j) { return j.name; })); },
      log: function () { return log.slice(); },
      clear: function () {
        jobs = []; endsAt = 0;
        if (timer != null) { try { cancel(timer); } catch (e) {} }
        timer = null; running = null;
      }
    };
  }

  // Reine Plan-Rechnung (keine Seiteneffekte): welche Schritte
  // in welcher Reihenfolge, wie lange gesamt. input:
  // {dice, blitz, moves:[{steps,enter}], captures, cheer,
  //  confetti, reduced}
  function planSteps107(input) {
    input = input || {};
    var steps = [];
    function add(name, ms) {
      steps.push({ name: name, ms: input.reduced ? 0 : ms }); }
    if (input.dice) add('dice', DUR107.dice);
    if (input.blitz) {
      add('blitz', DUR107.blitz);
      add('blitz-fly', DUR107.fly);
    }
    (input.moves || []).forEach(function (m, i) {
      if (!m) return;
      add('hop' + i, m.enter ? DUR107.enter
        : Math.max(1, m.steps || 1) * DUR107.hopStep);
    });
    var cap = Math.max(0, Math.floor(Number(input.captures) || 0));
    if (cap > 0) {
      add('kick', DUR107.kick);
      for (var c = 0; c < cap; c++) add('victim-fly' + c, DUR107.fly);
      add('shatter', DUR107.shatter);
    }
    if (input.cheer) add('cheer', DUR107.cheer);
    if (input.confetti) add('confetti', DUR107.confetti);
    var ms = steps.reduce(function (s, x) { return s + x.ms; }, 0);
    return { steps: steps, ms: ms };
  }

  // Wuerfel: welche Zahl liegt oben bei Rotation (rx, ry) in
  // Grad (Vielfache von 90)? Flaechen wie CSS-Wuerfel in
  // games.js: vorne 1, hinten 6, rechts 3, links 4, oben 2,
  // unten 5 (Gegenseiten = 7). Ziel-Rotation je Server-Wert
  // steht in DICE_ROT107; Test prueft alle 6 Werte 100x.
  var DICE_FACE107 = { front: 1, back: 6, right: 3, left: 4,
    top: 2, bottom: 5 };
  // [rx, ry, rz] je Wert: oben liegt exakt der Server-Wert.
  var DICE_ROT107 = { 1: [-90, 0, 0], 2: [0, 0, 0], 3: [0, 0, 90],
    4: [0, 0, -90], 5: [180, 0, 0], 6: [90, 0, 0] };
  function diceTopValue107(rx, ry, rz) {
    var D = Math.PI / 180;
    var M = mTRS(0, 0, 0, rx * D, (ry || 0) * D, (rz || 0) * D, 1, 1, 1);
    var faces = { front: [0,0,1], back: [0,0,-1], right: [1,0,0],
      left: [-1,0,0], top: [0,1,0], bottom: [0,-1,0] };
    var best = null, bestY = -2;
    Object.keys(faces).forEach(function (k) {
      var v = faces[k];
      var y = M[1]*v[0] + M[5]*v[1] + M[9]*v[2];
      if (y > bestY) { bestY = y; best = k; }
    });
    return DICE_FACE107[best];
  }

  function webglSupported107(doc) {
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
  function mMul(a, b) {
    var o = new Array(16);
    for (var c = 0; c < 4; c++) for (var r = 0; r < 4; r++) {
      var s = 0;
      for (var k = 0; k < 4; k++) s += a[k * 4 + r] * b[c * 4 + k];
      o[c * 4 + r] = s;
    }
    return o;
  }
  function mPersp(fovy, aspect, near, far) {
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
  function mTRS(px, py, pz, rx, ry, rz, sx, sy, sz) {
    var cx = Math.cos(rx), sxn = Math.sin(rx);
    var cy = Math.cos(ry), syn = Math.sin(ry);
    var cz = Math.cos(rz), szn = Math.sin(rz);
    var m = mMul(
      [cy,0,-syn,0, 0,1,0,0, syn,0,cy,0, 0,0,0,1],
      mMul([1,0,0,0, 0,cx,sxn,0, 0,-sxn,cx,0, 0,0,0,1],
        [cz,szn,0,0, -szn,cz,0,0, 0,0,1,0, 0,0,0,1]));
    m = mMul(m, [sx,0,0,0, 0,sy,0,0, 0,0,sz,0, 0,0,0,1]);
    m[12] = px; m[13] = py; m[14] = pz;
    return m;
  }
  function hexRgb(hex) {
    var n = parseInt(String(hex || '#ffffff').replace('#', ''), 16);
    if (!isFinite(n)) n = 0xffffff;
    return [((n >> 16) & 255) / 255, ((n >> 8) & 255) / 255,
      (n & 255) / 255];
  }
  function easeOut(t) { return 1 - Math.pow(1 - t, 3); }
  function easeInOut(t) {
    return t < 0.5 ? 2 * t * t : 1 - Math.pow(-2 * t + 2, 2) / 2; }
  function clamp01(t) { return Math.max(0, Math.min(1, t)); }

  var api = { DUR: DUR107, createQueue: createQueue107,
    planSteps: planSteps107, diceTopValue: diceTopValue107,
    diceRot: DICE_ROT107, supported: function () {
      return typeof document !== 'undefined' &&
        webglSupported107(document); },
    _test: { mMul: mMul, mPersp: mPersp, mLookAt: mLookAt,
      mTRS: mTRS, hexRgb: hexRgb, webglSupported: webglSupported107 } };

  if (typeof module !== 'undefined' && module.exports) {
    module.exports = api;
    return;
  }
  global.FlivantoMensch3D107 = api;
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
    ' vec3 neon = vec3(1.0,0.16,0.55)*a1*1.15 + vec3(0.1,0.65,1.0)*a2*1.05;',
    ' float fres = pow(1.0 - max(dot(N,V),0.0), 3.0);',
    ' float sh = shadowF();',
    ' vec3 col = uColor * (0.34 + 0.85*diff*sh) + neon * (0.35+0.65*sh)',
    '   + vec3(1.0,0.98,0.95) * spec * sh',
    '   + vec3(0.55,0.35,1.0) * fres * uRim + uEmissive;',
    // sanfter Licht-Sweep ueber Glasflaechen (Reflexion)
    ' float sweep = pow(max(0.0, 1.0 - abs(vWorld.x*0.55 + vWorld.z*0.35',
    '   - sin(uTime*0.35)*7.0) / 2.6), 3.0);',
    ' col += vec3(0.7,0.8,1.0) * sweep * uRim * 0.35;',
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
    if (!v || !f) return null;
    var p = gl.createProgram();
    gl.attachShader(p, v); gl.attachShader(p, f);
    gl.linkProgram(p);
    if (!gl.getProgramParameter(p, gl.LINK_STATUS)) return null;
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
    queue: createQueue107(), jobAnim: null, jobStart: 0,
    pawns: {}, pawnOrder: [], lastTokens: null, roomId: null,
    dice: { value: null, pi: 0, x: 4.6, y: 0.55, z: 4.6,
      rx: 0, ry: 0, rz: 0, scale: 1, visible: false },
    view: { mode: '3d', tilt: 30, zoom: 1, panX: 0, panY: 0 },
    reduced: false, canMove: [], selected: null, dests: [],
    mySeat: null, colors: ['#ff2e55', '#2255ff', '#1fae4e', '#f5b800'],
    xyFn: null, stackFn: null, onTokenTap: null, onDestTap: null,
    onDiceTap: null, canRollMine: false, fx: null,
    lightning: null, particles: [], shards: [], time0: Date.now(),
    screenPawns: {}, screenDests: [], screenDice: null,
    camPos: [0, 13, 10], vp: null, winnerSeat: null
  };

  function ensureCanvas() {
    if (state.canvas) return state.canvas;
    var c = document.createElement('canvas');
    c.className = 'mensch3d107-canvas';
    c.setAttribute('aria-hidden', 'true');
    c.addEventListener('webglcontextlost', function (e) {
      e.preventDefault();
      state.failed = true; state.active = false;
      if (state.sceneEl) state.sceneEl.classList.remove('webgl107-on');
      if (state.wrap) state.wrap.classList.add('webgl107-failed');
    });
    // Tipp-Erkennung (Ziehen dreht weiter das Brett per DOM):
    var down = null;
    c.addEventListener('pointerdown', function (e) {
      down = { x: e.clientX, y: e.clientY, t: Date.now() };
    });
    c.addEventListener('pointerup', function (e) {
      if (!down) return;
      var moved = Math.hypot(e.clientX - down.x, e.clientY - down.y);
      var held = Date.now() - down.t;
      down = null;
      if (moved > 10 || held > 600) return;
      handleTap(e.clientX, e.clientY);
    });
    state.canvas = c;
    return c;
  }
  function handleTap(cx, cy) {
    if (!state.active || state.queue.busy()) return;
    var best = null, bestD = 52;
    state.screenDests.forEach(function (d) {
      var dist = Math.hypot(d.x - cx, d.y - cy);
      if (dist < bestD) { bestD = dist; best = { kind: 'dest', token: d.token }; }
    });
    Object.keys(state.screenPawns).forEach(function (k) {
      var p = state.screenPawns[k];
      if (!p.movable) return;
      var dist = Math.hypot(p.x - cx, p.y - cy);
      if (dist < bestD) { bestD = dist; best = { kind: 'token', token: p.token }; }
    });
    if (state.canRollMine && state.screenDice) {
      var dd = Math.hypot(state.screenDice.x - cx,
        state.screenDice.y - cy);
      if (dd < 56 && dd < bestD) best = { kind: 'dice' };
    }
    if (!best) return;
    if (best.kind === 'token' && state.onTokenTap) state.onTokenTap(best.token);
    else if (best.kind === 'dest' && state.onDestTap) state.onDestTap(best.token);
    else if (best.kind === 'dice' && state.onDiceTap) state.onDiceTap();
  }

  function initGL() {
    if (state.gl) return true;
    if (state.failed) return false;
    var c = ensureCanvas();
    var gl = null;
    try {
      gl = c.getContext('webgl2', { antialias: true, alpha: false,
        powerPreference: 'high-performance' }) ||
        c.getContext('webgl', { antialias: true, alpha: false }) ||
        c.getContext('experimental-webgl', { antialias: true });
    } catch (e) { gl = null; }
    if (!gl) { state.failed = true; return false; }
    state.gl = gl;
    state.prog = program(gl, VS, FS);
    state.progDepth = program(gl, VS_DEPTH, FS_DEPTH);
    state.progLine = program(gl, VS_LINE, FS_LINE);
    if (!state.prog || !state.progDepth || !state.progLine) {
      state.failed = true; return false;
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
      var depth = gl.createRenderbuffer();
      gl.bindRenderbuffer(gl.RENDERBUFFER, depth);
      gl.renderbufferStorage(gl.RENDERBUFFER, gl.DEPTH_COMPONENT16,
        1024, 1024);
      gl.framebufferRenderbuffer(gl.FRAMEBUFFER, gl.DEPTH_ATTACHMENT,
        gl.RENDERBUFFER, depth);
      if (gl.checkFramebufferStatus(gl.FRAMEBUFFER) !==
          gl.FRAMEBUFFER_COMPLETE) state.shadowFbo = null;
      gl.bindFramebuffer(gl.FRAMEBUFFER, null);
    } catch (e) { state.shadowFbo = null; }
    return true;
  }

  function gridToWorld(gx, gy) {
    return [(gx - 5) * 1.02, (gy - 5) * 1.02];
  }

  // Szene aufbauen: Liste von Meshes {geo, m, color, emissive,
  // alpha, shine, rim, cast}
  function buildScene(now) {
    var meshes = [], lines = [];
    var t = (now - state.time0) / 1000;
    var idlePulse = state.reduced || state.queue.busy()
      ? 0.5 : 0.5 + 0.5 * Math.sin(t * 3.2);
    function add(geo, m, color, opt) {
      opt = opt || {};
      meshes.push({ geo: geo, m: m, color: color,
        emissive: opt.emissive || [0, 0, 0],
        alpha: opt.alpha == null ? 1 : opt.alpha,
        shine: opt.shine || 42, rim: opt.rim == null ? 0.35 : opt.rim,
        cast: !!opt.cast });
    }
    var D = Math.PI / 180;
    // Boden: dunkle Spiegel-Flaeche (Reflexions-Glanz)
    add('box', mTRS(0, -0.62, 0, 0, 0, 0, 30, 0.1, 30),
      [0.05, 0.02, 0.13], { shine: 90, rim: 0.8 });
    // Brett-Korpus: Glas/Chrome-Kante + dunkle Platte
    add('box', mTRS(0, -0.34, 0, 0, 0, 0, 12.3, 0.5, 12.3),
      [0.16, 0.07, 0.34], { shine: 110, rim: 1.0 });
    add('box', mTRS(0, -0.06, 0, 0, 0, 0, 11.9, 0.14, 11.9),
      [0.10, 0.05, 0.24], { shine: 95, rim: 0.85 });
    // Neon-Kanten (4 Seiten, Magenta/Cyan/Violett)
    var edgeCols = [[1,0.16,0.55],[0.13,0.4,1],[0.1,0.9,0.45],[1,0.72,0.05]];
    [[0,-6.02,12.1,0.09],[0,6.02,12.1,0.09],
     [-6.02,0,0.09,12.1],[6.02,0,0.09,12.1]].forEach(function (e, i) {
      var c = edgeCols[i];
      add('box', mTRS(e[0], 0.02, e[1], 0, 0, 0, e[2], 0.07, e[3]),
        c, { emissive: [c[0]*0.75, c[1]*0.75, c[2]*0.75], rim: 0.6 });
    });
    // Haeuser: farbige Glas-Wannen in den Ecken
    var houseXY = [[-3.6,-3.6],[3.6,-3.6],[3.6,3.6],[-3.6,3.6]];
    for (var pi = 0; pi < 4; pi++) {
      var col = hexRgb(state.colors[pi]);
      add('box', mTRS(houseXY[pi][0], 0.05, houseXY[pi][1], 0, 0, 0,
        3.7, 0.16, 3.7), col,
        { alpha: 0.5, shine: 120, rim: 0.9,
          emissive: [col[0]*0.22, col[1]*0.22, col[2]*0.22] });
      add('box', mTRS(houseXY[pi][0], 0.16, houseXY[pi][1], 0, 0, 0,
        3.85, 0.05, 3.85), col,
        { alpha: 0.28, shine: 130, rim: 1.0 });
    }
    // Felder: Laufstrecke + Zielreihen (Positionen von games.js)
    if (state.trackXY) {
      state.trackXY.forEach(function (xy, i) {
        var w = gridToWorld(xy[0], xy[1]);
        var startPi = i % 10 === 0 ? i / 10 : -1;
        var safe = state.safePoints && state.safePoints.indexOf(i) >= 0;
        var c = startPi >= 0 ? hexRgb(state.colors[startPi])
          : safe ? [0.15, 0.95, 0.4] : [0.93, 0.92, 0.98];
        add('cyl', mTRS(w[0], 0.09, w[1], 0, 0, 0, 0.86, 0.17, 0.86), c,
          { shine: 85, rim: 0.55,
            emissive: safe ? [0.05, 0.55 + 0.3 * idlePulse, 0.16]
              : startPi >= 0 ? [c[0]*0.3, c[1]*0.3, c[2]*0.3] : [0,0,0] });
        if (safe) // Safe-Ring leuchtet gruen (Schild-Feld)
          add('cyl', mTRS(w[0], 0.2, w[1], 0, 0, 0, 0.98, 0.045, 0.98),
            [0.2, 1, 0.45],
            { alpha: 0.75, emissive: [0.1, 0.8, 0.3], rim: 0.8 });
      });
    }
    if (state.homeXY) {
      state.homeXY.forEach(function (row, pi2) {
        var c2 = hexRgb(state.colors[pi2]);
        row.forEach(function (xy) {
          var w = gridToWorld(xy[0], xy[1]);
          add('cyl', mTRS(w[0], 0.09, w[1], 0, 0, 0, 0.86, 0.17, 0.86),
            c2, { shine: 85, rim: 0.55,
              emissive: [c2[0]*0.25, c2[1]*0.25, c2[2]*0.25] });
        });
      });
    }
    // Mitte: Flivanto-Diamant (gedreht, leuchtet)
    var spin = state.reduced ? 45 * D : (45 + Math.sin(t * 0.7) * 4) * D;
    add('box', mTRS(0, 0.34, 0, 0, spin, 0, 1.55, 0.42, 1.55),
      [0.42, 0.12, 0.95],
      { alpha: 0.82, shine: 140, rim: 1.2,
        emissive: [0.30, 0.06, 0.55] });
    add('box', mTRS(0, 0.62, 0, 0, spin, 0, 1.05, 0.16, 1.05),
      [1, 0.35, 0.25],
      { alpha: 0.9, shine: 140, rim: 1.2,
        emissive: [0.65, 0.16, 0.05] });
    // Ziel-Ringe der ziehbaren Figuren (nur wenn Queue leer)
    if (!state.queue.busy()) {
      state.dests.forEach(function (d) {
        var w = gridToWorld(d.xy[0], d.xy[1]);
        var c = d.capture ? [1, 0.18, 0.33]
          : d.safe ? [0.2, 1, 0.45] : [0.15, 0.85, 1];
        var s = 1.06 + 0.13 * idlePulse;
        add('cyl', mTRS(w[0], 0.22, w[1], 0, 0, 0, s, 0.05, s), c,
          { alpha: 0.85, emissive: [c[0]*0.8, c[1]*0.8, c[2]*0.8],
            rim: 0.9 });
      });
    }
    // Figuren
    state.pawnOrder.forEach(function (key) {
      var p = state.pawns[key];
      if (!p || p.visible === false) return;
      buildPawn(add, p, idlePulse, t);
    });
    // Wuerfel (Glas, Spielerfarbe, weisse Augen)
    if (state.dice.visible && state.dice.value) buildDice(add);
    // Blitz: gezackte Linie + Leucht-Kugel am Einschlag
    if (state.lightning) {
      var L = state.lightning;
      var pts = [], x = L.x, z = L.z;
      var seed = L.seed || 1;
      function rnd() { seed = (seed * 16807) % 2147483647;
        return seed / 2147483647; }
      pts.push([x + (rnd()-0.5)*1.6, 8.5, z + (rnd()-0.5)*1.6]);
      for (var i2 = 1; i2 < 9; i2++) {
        var f = i2 / 9;
        pts.push([x + (rnd()-0.5) * 1.5 * (1-f),
          8.5 * (1-f) + L.y * f, z + (rnd()-0.5) * 1.5 * (1-f)]);
      }
      pts.push([x, L.y, z]);
      for (var j = 0; j < pts.length - 1; j++)
        lines.push({ a: pts[j], b: pts[j+1],
          color: [0.75, 0.9, 1, L.alpha] });
      add('sphere', mTRS(x, L.y + 0.4, z, 0, 0, 0,
        1.7 * L.alpha + 0.4, 1.7 * L.alpha + 0.4, 1.7 * L.alpha + 0.4),
        [0.8, 0.92, 1],
        { alpha: 0.4 * L.alpha, emissive: [0.7, 0.85, 1], rim: 1.4 });
    }
    // Partikel (Jubel/Konfetti/Scherben-Glitzer in 3D)
    state.particles.forEach(function (pt) {
      add('box', mTRS(pt.x, pt.y, pt.z, pt.rx, pt.ry, 0,
        pt.s, pt.s * 0.4, pt.s), pt.color,
        { alpha: pt.alpha, emissive: [pt.color[0]*0.5,
          pt.color[1]*0.5, pt.color[2]*0.5], rim: 0.8 });
    });
    return { meshes: meshes, lines: lines };
  }

  function buildPawn(add, p, idlePulse, t) {
    var col = hexRgb(state.colors[p.pi]);
    var dark = [col[0]*0.55, col[1]*0.55, col[2]*0.55];
    var skin = [0.96, 0.76, 0.58];
    var x = p.x, y = p.y, z = p.z, s = p.scale || 1;
    var lean = p.lean || 0; // Arschtritt: zuruecklehnen + treten
    var movable = p.movable && !state.queue.busy();
    var bob = movable && !state.reduced ? Math.sin(t * 5 + p.ti) * 0.05 : 0;
    var baseY = y + bob;
    // Schatten-Blob (zusaetzlich zur Schattenkarte, weich)
    add('disc', mTRS(x, 0.19, z, 0, 0, 0, 0.92*s, 0.03, 0.92*s),
      [0, 0, 0], { alpha: Math.max(0.12, 0.42 - y * 0.07), rim: 0 });
    // Fuss-Ring in Spielerfarbe, beweglich = leuchtet
    add('cyl', mTRS(x, baseY + 0.10*s, z, 0, 0, 0, 0.78*s, 0.2*s, 0.78*s),
      col, { cast: true, shine: 95, rim: 0.8,
        emissive: movable
          ? [col[0]*(0.35+0.45*idlePulse), col[1]*(0.35+0.45*idlePulse),
             col[2]*(0.35+0.45*idlePulse)]
          : [col[0]*0.14, col[1]*0.14, col[2]*0.14] });
    // Beine (rechtes Bein tritt beim Arschtritt aus)
    var kick = p.kick || 0;
    add('cyl', mTRS(x - 0.13*s, baseY + 0.34*s, z, lean*0.4, 0, 0.12,
      0.2*s, 0.42*s, 0.2*s), dark, { cast: true, shine: 60 });
    add('cyl', mTRS(x + 0.13*s + kick*0.42*s,
      baseY + (0.34 + kick*0.34)*s, z - kick*0.1*s,
      lean*0.4 - kick*1.9, 0, -0.12 - kick*0.5,
      0.2*s, 0.46*s, 0.2*s), dark, { cast: true, shine: 60 });
    // Hoodie-Koerper (Kegel) + Arme
    add('cone', mTRS(x, baseY + 0.78*s, z, lean, p.rotY || 0, 0,
      0.72*s, 0.85*s, 0.72*s), col,
      { cast: true, shine: 75, rim: 0.75,
        emissive: [col[0]*0.10, col[1]*0.10, col[2]*0.10] });
    var armRaise = p.armRaise || 0;
    add('cyl', mTRS(x - 0.36*s, baseY + (0.78 + armRaise*0.3)*s, z,
      0, 0, 0.65 + armRaise*1.9, 0.17*s, 0.55*s, 0.17*s), col,
      { cast: true, shine: 70 });
    add('cyl', mTRS(x + 0.36*s, baseY + (0.78 + armRaise*0.3)*s, z,
      0, 0, -0.65 - armRaise*1.9, 0.17*s, 0.55*s, 0.17*s), col,
      { cast: true, shine: 70 });
    // Kopf + Kapuze
    add('sphere', mTRS(x, baseY + 1.38*s, z + 0.05*s, lean*0.6, 0, 0,
      0.52*s, 0.56*s, 0.52*s), skin, { cast: true, shine: 55, rim: 0.5 });
    add('sphere', mTRS(x, baseY + 1.46*s, z - 0.10*s, lean*0.6, 0, 0,
      0.60*s, 0.62*s, 0.60*s), col,
      { cast: true, shine: 80, rim: 0.85, alpha: 0.96,
        emissive: [col[0]*0.12, col[1]*0.12, col[2]*0.12] });
    // Augen (zwei dunkle Punkte Richtung Kamera-Sueden)
    add('sphere', mTRS(x - 0.10*s, baseY + 1.40*s, z + 0.28*s, 0, 0, 0,
      0.07*s, 0.09*s, 0.05*s), [0.08,0.05,0.08], { rim: 0.2 });
    add('sphere', mTRS(x + 0.10*s, baseY + 1.40*s, z + 0.28*s, 0, 0, 0,
      0.07*s, 0.09*s, 0.05*s), [0.08,0.05,0.08], { rim: 0.2 });
    if (p.selected && !state.queue.busy())
      add('cyl', mTRS(x, baseY + 0.05*s, z, 0, 0, 0,
        1.12*s, 0.05*s, 1.12*s), [1,1,1],
        { alpha: 0.9, emissive: [0.8,0.8,0.8], rim: 1 });
  }

  var PIP107 = { 1: [[0,0]], 2: [[-1,-1],[1,1]],
    3: [[-1,-1],[0,0],[1,1]], 4: [[-1,-1],[1,-1],[-1,1],[1,1]],
    5: [[-1,-1],[1,-1],[0,0],[-1,1],[1,1]],
    6: [[-1,-1],[1,-1],[-1,0],[1,0],[-1,1],[1,1]] };
  function buildDice(add) {
    var d = state.dice;
    var col = hexRgb(state.colors[d.pi]);
    var s = 0.92 * (d.scale || 1);
    var D = Math.PI / 180;
    var rotM = mTRS(d.x, d.y, d.z, d.rx * D, d.ry * D, (d.rz||0) * D, s, s, s);
    add('box', rotM, col, { cast: true, alpha: 0.88, shine: 150,
      rim: 1.25, emissive: [col[0]*0.30, col[1]*0.30, col[2]*0.30] });
    // Augen auf allen 6 Flaechen (lokal, dann rotiert)
    var faces = [
      { v: 1, n: [0,0,1], u: [1,0,0], w: [0,1,0] },
      { v: 6, n: [0,0,-1], u: [-1,0,0], w: [0,1,0] },
      { v: 3, n: [1,0,0], u: [0,0,-1], w: [0,1,0] },
      { v: 4, n: [-1,0,0], u: [0,0,1], w: [0,1,0] },
      { v: 2, n: [0,1,0], u: [1,0,0], w: [0,0,-1] },
      { v: 5, n: [0,-1,0], u: [1,0,0], w: [0,0,1] }
    ];
    faces.forEach(function (f) {
      PIP107[f.v].forEach(function (pip) {
        var lx = (f.n[0]*0.51 + f.u[0]*pip[0]*0.27 + f.w[0]*pip[1]*0.27);
        var ly = (f.n[1]*0.51 + f.u[1]*pip[0]*0.27 + f.w[1]*pip[1]*0.27);
        var lz = (f.n[2]*0.51 + f.u[2]*pip[0]*0.27 + f.w[2]*pip[1]*0.27);
        var local = mTRS(lx, ly, lz, 0, 0, 0, 0.17, 0.17, 0.17);
        add('sphere', mMul(rotM, local), [1,1,1],
          { emissive: [0.55,0.55,0.55], shine: 60, rim: 0.5 });
      });
    });
    // Glow-Schatten unter dem Wuerfel
    add('disc', mTRS(d.x, 0.20, d.z, 0, 0, 0,
      1.25*(d.scale||1), 0.03, 1.25*(d.scale||1)), col,
      { alpha: 0.35, emissive: [col[0]*0.4, col[1]*0.4, col[2]*0.4] });
  }

  function cameraMats(w, h) {
    var tilt = state.view.mode === '2d' ? 8
      : Math.max(16, Math.min(46, state.view.tilt || 30));
    var zoom = Math.max(0.8, Math.min(1.3, state.view.zoom || 1));
    var dist = 19.5 / zoom; // Brett passt bei Zoom 1 ganz ins Bild
    var elev = (90 - tilt) * Math.PI / 180; // 30 Grad Neigung = 60 hoch
    var eye = [state.view.panX * -0.01,
      Math.sin(elev) * dist,
      Math.cos(elev) * dist + state.view.panY * 0.01];
    // Kamera schaut von Sueden (Z+) aufs Brett: Rot links,
    // Blau oben wie 2D-Brett (gy klein = Norden = Z negativ).
    eye = [eye[0], eye[1], Math.abs(eye[2])];
    state.camPos = eye;
    var view = mLookAt(eye, [0, 0, 0.2], [0, 1, 0]);
    var proj = mPersp(46 * Math.PI / 180, w / Math.max(1, h),
      0.1, 60);
    return { vp: mMul(proj, view), eye: eye };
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
    if (u.uMVP) gl.uniformMatrix4fv(u.uMVP, false,
      new Float32Array(mMul(vp, mesh.m)));
    if (u.uModel) gl.uniformMatrix4fv(u.uModel, false,
      new Float32Array(mesh.m));
    if (u.uLightMVP) gl.uniformMatrix4fv(u.uLightMVP, false,
      new Float32Array(lightVP));
    if (u.uColor) gl.uniform3fv(u.uColor, mesh.color);
    if (u.uEmissive) gl.uniform3fv(u.uEmissive, mesh.emissive);
    if (u.uAlpha) gl.uniform1f(u.uAlpha, mesh.alpha);
    if (u.uShine) gl.uniform1f(u.uShine, mesh.shine);
    if (u.uRim) gl.uniform1f(u.uRim, mesh.rim);
    if (u.uCam) gl.uniform3fv(u.uCam, state.camPos);
    if (u.uShadowOn) gl.uniform1f(u.uShadowOn, shadowOn ? 1 : 0);
    if (u.uTime) gl.uniform1f(u.uTime, (now - state.time0) / 1000);
    gl.drawElements(gl.TRIANGLES, geo.count, gl.UNSIGNED_SHORT, 0);
  }

  function projectToScreen(x, y, z, vp, rect) {
    var m = vp;
    var cx = m[0]*x + m[4]*y + m[8]*z + m[12];
    var cy = m[1]*x + m[5]*y + m[9]*z + m[13];
    var cw = m[3]*x + m[7]*y + m[11]*z + m[15];
    if (!cw) return null;
    return { x: rect.left + (cx / cw * 0.5 + 0.5) * rect.width,
      y: rect.top + (0.5 - cy / cw * 0.5) * rect.height };
  }

  function render(now) {
    if (!state.active || !state.gl || !state.canvas) return;
    var gl = state.gl, c = state.canvas;
    var rect = c.getBoundingClientRect();
    if (rect.width < 10 || rect.height < 10) return;
    var dprCap = (navigator.hardwareConcurrency || 4) <= 4 ? 1.5 : 1.75;
    var dpr = Math.min(dprCap, global.devicePixelRatio || 1);
    var W = Math.round(rect.width * dpr), H = Math.round(rect.height * dpr);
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
    // Licht-Matrix fuer Schattenkarte
    var lightEye = [-7, 13, 5];
    var lightVP = mMul(mOrtho(-9, 9, -9, 9, 1, 32),
      mLookAt(lightEye, [0, 0, 0], [0, 1, 0]));
    gl.enable(gl.DEPTH_TEST);
    gl.enable(gl.BLEND);
    gl.blendFunc(gl.SRC_ALPHA, gl.ONE_MINUS_SRC_ALPHA);
    // 1) Schattenkarte (nur Werfer: Figuren + Wuerfel)
    var shadowOn = false;
    if (state.shadowFbo) {
      gl.bindFramebuffer(gl.FRAMEBUFFER, state.shadowFbo);
      gl.viewport(0, 0, 1024, 1024);
      gl.clearColor(1, 1, 1, 1);
      gl.clear(gl.COLOR_BUFFER_BIT | gl.DEPTH_BUFFER_BIT);
      gl.useProgram(state.progDepth.p);
      scene.meshes.forEach(function (mesh) {
        if (mesh.cast && mesh.alpha > 0.5)
          drawMesh(gl, state.progDepth, mesh, lightVP, lightVP, false, now);
      });
      gl.bindFramebuffer(gl.FRAMEBUFFER, null);
      shadowOn = true;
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
    // Undurchsichtig zuerst, dann Glas/Glow (sortiert nach Alpha)
    var opaque = scene.meshes.filter(function (m) { return m.alpha >= 0.99; });
    var glass = scene.meshes.filter(function (m) { return m.alpha < 0.99; });
    opaque.forEach(function (mesh) {
      drawMesh(gl, state.prog, mesh, cam.vp, lightVP, shadowOn, now);
    });
    gl.depthMask(false);
    glass.forEach(function (mesh) {
      drawMesh(gl, state.prog, mesh, cam.vp, lightVP, shadowOn, now);
    });
    gl.depthMask(true);
    // Blitz-Linien additiv obendrauf
    if (scene.lines.length) {
      gl.useProgram(state.progLine.p);
      gl.blendFunc(gl.SRC_ALPHA, gl.ONE);
      var verts = [];
      scene.lines.forEach(function (l) {
        verts.push(l.a[0], l.a[1], l.a[2], l.b[0], l.b[1], l.b[2]);
      });
      var buf = gl.createBuffer();
      gl.bindBuffer(gl.ARRAY_BUFFER, buf);
      gl.bufferData(gl.ARRAY_BUFFER, new Float32Array(verts),
        gl.STREAM_DRAW);
      gl.enableVertexAttribArray(state.progLine.aPos);
      gl.vertexAttribPointer(state.progLine.aPos, 3, gl.FLOAT, false, 0, 0);
      gl.uniformMatrix4fv(state.progLine.uni.uMVP, false,
        new Float32Array(cam.vp));
      gl.uniform4fv(state.progLine.uni.uColor,
        scene.lines[0].color);
      gl.lineWidth(3);
      gl.drawArrays(gl.LINES, 0, verts.length / 3);
      gl.deleteBuffer(buf);
      gl.blendFunc(gl.SRC_ALPHA, gl.ONE_MINUS_SRC_ALPHA);
    }
    // Bildschirm-Positionen fuer Tipps merken
    state.screenPawns = {};
    state.pawnOrder.forEach(function (key) {
      var p = state.pawns[key];
      if (!p) return;
      var sp = projectToScreen(p.x, p.y + 0.8, p.z, cam.vp, rect);
      if (sp) state.screenPawns[key] =
        { x: sp.x, y: sp.y, token: p.ti, movable: !!p.movable };
    });
    state.screenDests = state.dests.map(function (d) {
      var w = gridToWorld(d.xy[0], d.xy[1]);
      var sp = projectToScreen(w[0], 0.3, w[1], cam.vp, rect);
      return sp ? { x: sp.x, y: sp.y, token: d.token } : null;
    }).filter(Boolean);
    state.screenDice = state.dice.visible
      ? projectToScreen(state.dice.x, state.dice.y, state.dice.z,
          cam.vp, rect) : null;
  }

  function loop(now) {
    state.raf = 0;
    if (!state.active) return;
    if (document.hidden) return; // Pause im Hintergrund
    if (!state.canvas || !state.canvas.isConnected) {
      state.active = false; return;
    }
    render(now || performance.now());
    // Reduced Motion: nur ein statisches Bild, kein Dauer-Loop
    // (neue Staende rufen requestFrame()).
    if (state.reduced && !state.queue.busy()) return;
    state.raf = requestAnimationFrame(loop);
  }
  function requestFrame() {
    if (!state.raf && state.active)
      state.raf = requestAnimationFrame(loop);
  }
  document.addEventListener('visibilitychange', function () {
    if (!document.hidden) requestFrame();
  });

  function updateParticles(now) {
    if (!state.particles.length) return;
    var dt = Math.min(0.05, (now - (state._lastP || now)) / 1000);
    state._lastP = now;
    state.particles = state.particles.filter(function (pt) {
      pt.life -= dt;
      pt.vy -= 6.5 * dt;
      pt.x += pt.vx * dt; pt.y += pt.vy * dt; pt.z += pt.vz * dt;
      pt.rx += pt.spin * dt; pt.ry += pt.spin * 0.7 * dt;
      pt.alpha = Math.max(0, Math.min(1, pt.life));
      return pt.life > 0 && pt.y > -1;
    });
  }
  function burst(x, y, z, colors, n, power, lifeCap) {
    if (state.reduced) return;
    for (var i = 0; i < n; i++) {
      var a = Math.random() * Math.PI * 2;
      var r = (0.4 + Math.random()) * power;
      state.particles.push({ x: x, y: y, z: z,
        vx: Math.cos(a) * r, vy: 2.2 + Math.random() * 2.6,
        vz: Math.sin(a) * r, rx: Math.random() * 3,
        ry: Math.random() * 3, spin: 4 + Math.random() * 7,
        s: 0.10 + Math.random() * 0.13,
        life: Math.min(lifeCap || 1.8, 0.7 + Math.random() * 0.9),
        alpha: 1, color: colors[i % colors.length] });
    }
    if (state.particles.length > 220)
      state.particles.splice(0, state.particles.length - 220);
  }

  // ---- Jobs: jeder setzt state.jobAnim, Queue ruft sie
  // strikt nacheinander auf. Ende = Queue-Timer (gleiche ms).
  function enqueueJob(name, ms, update, onDone) {
    return state.queue.enqueue(name, state.reduced ? 0 : ms,
      function () {
        state.jobAnim = { ms: state.reduced ? 0 : ms, update: update };
        state.jobStart = performance.now();
        if (state.reduced) { try { update(1); } catch (e) {}
          state.jobAnim = null; }
        requestFrame();
      }, onDone);
  }

  function pawnTarget(p, pos, stackIdx, stackN) {
    var xy = state.xyFn(p.pi, pos, p.ti);
    if (pos !== -1 && stackN > 1 && state.stackFn) {
      var off = state.stackFn(stackN, stackIdx);
      xy = [xy[0] + off[0], xy[1] + off[1]];
    }
    var w = gridToWorld(xy[0], xy[1]);
    return { x: w[0], z: w[1], xy: xy };
  }

  function snapAll(input) {
    state.pawns = {}; state.pawnOrder = [];
    var occ = {}, occTotal = {};
    input.players.forEach(function (pl) {
      (input.tokens[pl.seat] || []).forEach(function (pos, ti) {
        if (pos === -1) return;
        var xy = state.xyFn(pl.pi, pos, ti);
        var k = Math.round(xy[0]*10) + ',' + Math.round(xy[1]*10);
        occTotal[k] = (occTotal[k] || 0) + 1;
      });
    });
    input.players.forEach(function (pl) {
      (input.tokens[pl.seat] || []).forEach(function (pos, ti) {
        var xy = state.xyFn(pl.pi, pos, ti);
        var k = Math.round(xy[0]*10) + ',' + Math.round(xy[1]*10);
        var idx = occ[k] || 0; occ[k] = idx + 1;
        var key = pl.seat + ':' + ti;
        var pawn = { key: key, seat: pl.seat, pi: pl.pi, ti: ti,
          pos: pos, x: 0, y: 0.18, z: 0, scale: 1, rotY: 0,
          lean: 0, kick: 0, armRaise: 0, visible: true,
          movable: false, selected: false };
        var tg = pawnTarget(pawn, pos, idx, pos === -1 ? 1 : occTotal[k]);
        pawn.x = tg.x; pawn.z = tg.z;
        state.pawns[key] = pawn;
        state.pawnOrder.push(key);
      });
    });
    if (input.diceValue) {
      state.dice.value = input.diceValue;
      state.dice.pi = input.dicePi || 0;
      var rot = DICE_ROT107[input.diceValue] || [0, 0];
      state.dice.rx = rot[0]; state.dice.ry = rot[1]; state.dice.rz = rot[2] || 0;
      state.dice.y = 0.68; state.dice.visible = true;
      placeDice(input);
    }
  }
  function placeDice(input) {
    // Wuerfel liegt in der Ecke des Spielers, der dran ist/
    // gewuerfelt hat (wie Vorschau unten rechts).
    var corners = [[-4.9, 4.9], [-4.9, -4.9], [4.9, -4.9], [4.9, 4.9]];
    var c = corners[(input.dicePi || 0) % 4];
    state.dice.x = c[0]; state.dice.z = c[1];
  }

  // Haupt-Einstieg von games.js bei jedem Mensch-Render.
  // Gibt {active, ms, steps} zurueck: ms = Queue-Restzeit,
  // games.js sperrt Wuerfeln/Ziehen + Countdown so lange.
  api.sync = function (input) {
    input = input || {};
    state.view = input.view || state.view;
    state.reduced = !!input.reduced;
    state.colors = input.colors || state.colors;
    state.xyFn = input.xyFn || state.xyFn;
    state.stackFn = input.stackFn || state.stackFn;
    state.trackXY = input.trackXY || state.trackXY;
    state.homeXY = input.homeXY || state.homeXY;
    state.safePoints = input.safePoints || state.safePoints;
    state.canMove = input.canMove || [];
    state.selected = input.selected;
    state.dests = input.dests || [];
    state.mySeat = input.mySeat;
    state.onTokenTap = input.onTokenTap;
    state.onDestTap = input.onDestTap;
    state.onDiceTap = input.onDiceTap;
    state.canRollMine = !!input.canRollMine;
    state.fx = input.fx || state.fx;
    state.lastInput = input;
    var wantActive = state.view.mode === '3d' && !state.failed;
    var wrap = input.box && input.box.querySelector
      ? input.box.querySelector('[data-mensch3d107]') : null;
    var sceneEl = input.box && input.box.querySelector
      ? input.box.querySelector('[data-view-kind="ludo"]') : null;
    state.wrap = wrap; state.sceneEl = sceneEl;
    if (wantActive && wrap && initGL()) {
      var canvas = ensureCanvas();
      if (canvas.parentNode !== wrap) wrap.appendChild(canvas);
      wrap.classList.remove('webgl107-failed');
      wrap.classList.add('webgl107-on');
      if (sceneEl) sceneEl.classList.add('webgl107-on');
      state.active = true;
    } else {
      state.active = false;
      if (wrap) {
        wrap.classList.remove('webgl107-on');
        if (state.failed && state.view.mode === '3d')
          wrap.classList.add('webgl107-failed');
      }
      if (sceneEl) sceneEl.classList.remove('webgl107-on');
    }
    // Beweglich/Auswahl an Figuren spiegeln (auch im Fallback
    // fuer den Fall, dass WebGL spaeter angeht).
    var roomChanged = state.roomId !== String(input.roomId);
    if (roomChanged) {
      state.queue.clear(); state.jobAnim = null;
      state.particles = []; state.lightning = null;
      state.lastTokens = null; state.winnerSeat = null;
      state.roomId = String(input.roomId);
    }
    if (!input.players || !input.tokens || !state.xyFn)
      return { active: state.active, ms: state.queue.remainingMs(),
        steps: [] };
    if (!state.active) {
      // 2D-Ansicht / kein WebGL: Modell nur still mitziehen
      // (keine Jobs - die DOM-Queue in games.js spielt die
      // Animationen ab, nie beide gleichzeitig). Beim
      // Umschalten auf UE5-3D steht alles am richtigen Platz.
      snapAll(input);
      state.lastTokens = JSON.parse(JSON.stringify(input.tokens));
      if (input.winnerSeat != null) state.winnerSeat = input.winnerSeat;
      markMovable(input);
      return { active: false, ms: 0, steps: [] };
    }
    if (!state.lastTokens) {
      snapAll(input);
      state.lastTokens = JSON.parse(JSON.stringify(input.tokens));
      markMovable(input);
      requestFrame();
      return { active: state.active, ms: 0, steps: [] };
    }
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
    var victims = changes.filter(function (ch) {
      return ch.to === -1 && ch.from >= 0 &&
        !(blitz && String(blitz.seat) === String(ch.seat) &&
          blitz.token === ch.ti);
    });
    var moves = changes.filter(function (ch) {
      return victims.indexOf(ch) < 0 &&
        !(blitz && String(blitz.seat) === String(ch.seat) &&
          blitz.token === ch.ti && ch.to === -1);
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
    if (input.winnerSeat != null) state.winnerSeat = input.winnerSeat;
    var plan = planSteps107({
      dice: !!input.justRolledSeat && !!input.diceValue,
      blitz: !!blitz,
      moves: moves.map(function (m) {
        return { enter: m.from === -1,
          steps: Math.max(1, m.to - m.from) }; }),
      captures: victims.length,
      cheer: cheer || newWinner,
      confetti: newWinner,
      reduced: state.reduced
    });
    // Endstand merken, Jobs spielen die Wege dorthin ab.
    state.lastTokens = JSON.parse(JSON.stringify(input.tokens));
    var self = this;
    void self;
    if (input.justRolledSeat && input.diceValue)
      enqueueDice(input);
    if (blitz) enqueueBlitz(input, blitz);
    moves.forEach(function (m) { enqueueHop(input, m); });
    if (victims.length) {
      enqueueKick(input, moves[0], victims[0]);
      victims.forEach(function (v) { enqueueVictimFly(input, v); });
      enqueueShatter(input, victims[0]);
    }
    if (cheer || newWinner) enqueueCheer(input, moves, newWinner);
    if (newWinner) enqueueConfetti(input);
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
    });
  }
  function snapPositions(input) {
    // Nur Positionen angleichen (Stapel-Offsets), keine Animation.
    var occ = {}, occTotal = {};
    input.players.forEach(function (pl) {
      (input.tokens[pl.seat] || []).forEach(function (pos, ti) {
        if (pos === -1) return;
        var xy = state.xyFn(pl.pi, pos, ti);
        var k = Math.round(xy[0]*10) + ',' + Math.round(xy[1]*10);
        occTotal[k] = (occTotal[k] || 0) + 1;
      });
    });
    input.players.forEach(function (pl) {
      (input.tokens[pl.seat] || []).forEach(function (pos, ti) {
        var pawn = state.pawns[pl.seat + ':' + ti];
        if (!pawn) { snapAll(input); return; }
        var xy = state.xyFn(pl.pi, pos, ti);
        var k = Math.round(xy[0]*10) + ',' + Math.round(xy[1]*10);
        var idx = occ[k] || 0; occ[k] = idx + 1;
        var tg = pawnTarget(pawn, pos, idx,
          pos === -1 ? 1 : occTotal[k]);
        pawn.x = tg.x; pawn.z = tg.z; pawn.y = 0.18;
        pawn.pos = pos; pawn.lean = 0; pawn.kick = 0;
        pawn.armRaise = 0; pawn.scale = 1;
      });
    });
  }

  function enqueueDice(input) {
    var value = input.diceValue, pi = input.dicePi || 0;
    var endRot = DICE_ROT107[value] || [0, 0];
    enqueueJob('dice', DUR107.dice, function (t) {
      state.dice.visible = true;
      state.dice.value = value; state.dice.pi = pi;
      placeDice(input);
      var e = easeOut(t);
      // Hochwerfen, drehen, abfedern - Endlage = Server-Wert.
      var bounce = Math.abs(Math.sin(t * Math.PI * 2.2)) *
        (1 - t) * 1.5;
      state.dice.y = 0.68 + bounce + Math.sin(t * Math.PI) * 0.9;
      state.dice.rx = endRot[0] + (1 - e) * 720;
      state.dice.ry = endRot[1] + (1 - e) * 540;
      state.dice.rz = (endRot[2] || 0) + (1 - e) * 360;
      state.dice.scale = 1 + Math.sin(t * Math.PI) * 0.18;
      if (t >= 1) {
        state.dice.rx = endRot[0]; state.dice.ry = endRot[1];
        state.dice.rz = endRot[2] || 0;
        state.dice.y = 0.68; state.dice.scale = 1;
      }
    });
  }

  function enqueueHop(input, m) {
    var steps = [];
    if (m.from === -1) steps = [0];
    else for (var s = m.from + 1; s <= m.to; s++) steps.push(s);
    var ms = m.from === -1 ? DUR107.enter
      : Math.max(1, steps.length) * DUR107.hopStep;
    var key = m.seat + ':' + m.ti;
    enqueueJob('hop', ms, function (t) {
      var pawn = state.pawns[key];
      if (!pawn) return;
      var total = steps.length;
      var f = Math.min(total - 0.0001, t * total);
      var idx = Math.floor(f), local = f - idx;
      var fromPos = idx === 0 ? m.from : steps[idx - 1];
      var toPos = steps[idx];
      var a = pawnTarget(pawn, fromPos, 0, 1);
      var b = pawnTarget(pawn, toPos, 0, 1);
      var e = easeInOut(local);
      pawn.x = a.x + (b.x - a.x) * e;
      pawn.z = a.z + (b.z - a.z) * e;
      pawn.y = 0.18 + Math.sin(local * Math.PI) * 0.55;
      pawn.scale = 1 + Math.sin(local * Math.PI) * 0.10;
      pawn.rotY = Math.sin(local * Math.PI * 2) * 0.25;
      if (t >= 1) {
        pawn.x = b.x; pawn.z = b.z; pawn.y = 0.18;
        pawn.scale = 1; pawn.rotY = 0; pawn.pos = m.to;
      }
    }, function () { snapPositions(input); });
  }

  function enqueueKick(input, attackerMove, victim) {
    var atkKey = attackerMove
      ? attackerMove.seat + ':' + attackerMove.ti : null;
    var vicKey = victim.seat + ':' + victim.ti;
    enqueueJob('kick', DUR107.kick, function (t) {
      var atk = atkKey && state.pawns[atkKey];
      var vic = state.pawns[vicKey];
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
      if (vic && t >= 0.5 && t < 1) {
        // Opfer zuckt beim Treffer (fliegt erst im naechsten Job)
        var hit = Math.sin((t - 0.5) / 0.5 * Math.PI);
        vic.scale = 1 + hit * 0.22;
        vic.lean = hit * 0.5;
      } else if (vic && t >= 1) { vic.scale = 1; vic.lean = 0; }
      if (t >= 0.52 && !enqueueKick._burst) {
        enqueueKick._burst = true;
        if (vic) burst(vic.x, 1.0, vic.z,
          [[1,0.85,0.2],[1,0.3,0.4],[1,1,1]], 22, 1.8, 0.36);
      }
      if (t >= 1) enqueueKick._burst = false;
    });
  }

  function enqueueVictimFly(input, v) {
    var key = v.seat + ':' + v.ti;
    enqueueJob('victim-fly', DUR107.fly, function (t) {
      var pawn = state.pawns[key];
      if (!pawn) return;
      var a = pawnTarget(pawn, v.from, 0, 1);
      var b = pawnTarget(pawn, -1, 0, 1);
      var e = easeInOut(t);
      pawn.x = a.x + (b.x - a.x) * e;
      pawn.z = a.z + (b.z - a.z) * e;
      pawn.y = 0.18 + Math.sin(t * Math.PI) * 2.6;
      pawn.rotY = t * Math.PI * 4; // Salto ins Haus
      pawn.lean = Math.sin(t * Math.PI * 2) * 0.6;
      pawn.scale = 1 + Math.sin(t * Math.PI) * 0.25;
      if (t >= 1) {
        pawn.x = b.x; pawn.z = b.z; pawn.y = 0.18;
        pawn.rotY = 0; pawn.lean = 0; pawn.scale = 1; pawn.pos = -1;
      }
    }, function () { snapPositions(input); });
  }

  function enqueueShatter(input, victim) {
    enqueueJob('shatter', DUR107.shatter, function (t) {
      if (t === 0 || (t > 0 && !enqueueShatter._fired)) {
        enqueueShatter._fired = true;
        // Ganzer Bildschirm zerbricht, Scherben fallen
        // (Vollbild-Canvas in games.js, Reduced = statisch).
        var pawn = victim && state.pawns[victim.seat + ':' + victim.ti];
        var sx = null, sy = null;
        if (pawn && state.vp && state.canvas) {
          var rect = state.canvas.getBoundingClientRect();
          var sp = projectToScreen(pawn.x, 1, pawn.z, state.vp, rect);
          if (sp) { sx = sp.x; sy = sp.y; }
        }
        if (state.fx && state.fx.shatter) state.fx.shatter(sx, sy);
        if (pawn) burst(pawn.x, 1.2, pawn.z,
          [[0.75,0.85,1],[1,1,1],[0.6,0.4,1]], 26, 2.2, 1.4);
      }
      if (t >= 1) enqueueShatter._fired = false;
    });
  }

  function enqueueBlitz(input, blitz) {
    var key = blitz.seat + ':' + blitz.token;
    // 1) Blitz schlaegt ein (nur Blitz, Figur steht noch)
    enqueueJob('blitz', DUR107.blitz, function (t) {
      var pawn = state.pawns[key];
      var tx = pawn ? pawn.x : 0, tz = pawn ? pawn.z : 0;
      if (!pawn && state.xyFn) {
        var w = gridToWorld.apply(null,
          state.xyFn(blitz.pi || 0, blitz.from || 0, blitz.token));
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
    });
    // 2) Erst danach fliegt die eigene Figur nach Hause.
    enqueueJob('blitz-fly', DUR107.fly, function (t) {
      var pawn = state.pawns[key];
      if (!pawn) return;
      var from = Number.isInteger(blitz.from) ? blitz.from : pawn.pos;
      var a = pawnTarget(pawn, Math.max(0, from), 0, 1);
      var b = pawnTarget(pawn, -1, 0, 1);
      var e = easeInOut(t);
      pawn.x = a.x + (b.x - a.x) * e;
      pawn.z = a.z + (b.z - a.z) * e;
      pawn.y = 0.18 + Math.sin(t * Math.PI) * 2.4;
      pawn.rotY = t * Math.PI * 4;
      pawn.scale = 1 + Math.sin(t * Math.PI) * 0.2;
      if (t >= 1) {
        pawn.x = b.x; pawn.z = b.z; pawn.y = 0.18;
        pawn.rotY = 0; pawn.scale = 1; pawn.pos = -1;
      }
    }, function () { snapPositions(input); });
  }

  function enqueueCheer(input, moves, isWinner) {
    enqueueJob('cheer', DUR107.cheer, function (t) {
      var targets = isWinner && input.winnerSeat != null
        ? state.pawnOrder.filter(function (k) {
            return String(state.pawns[k].seat) ===
              String(input.winnerSeat); })
        : moves.map(function (m) { return m.seat + ':' + m.ti; });
      targets.forEach(function (key, i) {
        var pawn = state.pawns[key];
        if (!pawn) return;
        var ph = Math.max(0, Math.min(1, t * 1.25 - i * 0.06));
        pawn.y = 0.18 + Math.abs(Math.sin(ph * Math.PI * 2)) * 0.5;
        pawn.armRaise = Math.sin(ph * Math.PI);
        pawn.scale = 1 + Math.sin(ph * Math.PI) * 0.12;
        if (t >= 1) {
          pawn.y = 0.18; pawn.armRaise = 0; pawn.scale = 1;
        }
      });
    }, function () { snapPositions(input); });
  }
  function enqueueConfetti(input) {
    enqueueJob('confetti', DUR107.confetti, function (t) {
      if (t > 0 && !enqueueConfetti._fired) {
        enqueueConfetti._fired = true;
        burst(0, 2.6, 0, state.colors.map(hexRgb), 70, 3.4, 1.7);
      }
      if (t >= 1) enqueueConfetti._fired = false;
    });
  }

  // Lokaler Blitz (Pflicht-Werfen verpasst, Server hat noch
  // keinen neuen Stand): Blitz-Job, dann Flug-Job, strikt
  // nacheinander in derselben Queue wie alles andere.
  api.blitzLocal = function (blitz) {
    if (!state.lastInput || !blitz) return 0;
    enqueueBlitz(state.lastInput, blitz);
    requestFrame();
    return state.queue.remainingMs();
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
    state.view = view || state.view;
    if (state.view.mode !== '3d') {
      state.active = false;
      state.queue.clear(); state.jobAnim = null;
      state.lastTokens = null; state.lightning = null;
      if (state.sceneEl) state.sceneEl.classList.remove('webgl107-on');
      if (state.wrap) state.wrap.classList.remove('webgl107-on');
    } else if (!state.failed && state.wrap && initGL()) {
      var canvas = ensureCanvas();
      if (canvas.parentNode !== state.wrap) state.wrap.appendChild(canvas);
      state.wrap.classList.add('webgl107-on');
      if (state.sceneEl) state.sceneEl.classList.add('webgl107-on');
      state.active = true;
    }
    requestFrame();
  };
  api.reset = function () {
    state.queue.clear(); state.jobAnim = null;
    state.lastTokens = null; state.roomId = null;
    state.particles = []; state.lightning = null;
    state.active = false;
    if (state.sceneEl) state.sceneEl.classList.remove('webgl107-on');
  };
  api.requestFrame = requestFrame;
})(typeof window !== 'undefined' ? window : this);
