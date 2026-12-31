// Flivanto Spiel-Engine (Snapshot 57, KI4, Aufgaben 1131-1140):
// Aktiv/angebotbar sind NUR drei Spiele: "Mensch aergere dich nicht"
// (type 'ludo'), "Vier gewinnt" (type 'vier-gewinnt') und NEU
// "Tic-Tac-Toe" (type 'tic-tac-toe', hier komplett neu echt gebaut).
// Alle anderen Spiel-IDs sind geloescht/deaktiviert:
// Sie stehen nicht in GAMES (Katalog/Start in Spiele-Raeumen ohne
// Stream und im Live laufen ueber GAMES) und jeder Versuch, sie zu
// starten/zu spielen, bekommt den ehrlichen Fehler 'game_rebuilding'
// statt eines kaputten Fake-Spiels. Keine Fake-Spiele, keine
// Fake-Menschen: Bots sind user_id null, is_ai true, "Bot Tim"/
// "Bot Lisa" usw., Staerke nur leicht|normal (Standard normal = wie ein
// normaler Spieler, keine ueberstarke KI, kein Hellsehen).
//
// Sitz-basiert: Jeder Spielplatz hat eine stabile seat-ID; Punkte,
// Figuren und Zugreihenfolge haengen am Sitz, nicht am Menschen.
// Uebernimmt ein Mensch einen Bot-Platz (oder umgekehrt), bleibt der
// komplette Sitz-Zustand (Figuren/Punkte/Zug/Wuerfel) unveraendert.
//
// --- Positions-Kodierung Ludo (Frontend: echtes Kreuzbrett) ---
// st.tokens[seat] = [pos, pos, pos, pos], pos relativ zum eigenen
// Start, Spieler-Index = Reihenfolge in st.players (0..3):
//   -1     Haus (eigene Ecke, 4 Plaetze; Figur-Index = Hausplatz)
//    0     eigenes Startfeld, absolut (idx*10 + 0) % 40
//   1..39  Laufstrecke (40 Felder gesamt), absolut (idx*10 + pos) % 40;
//          pos 39 ist das Feld direkt vor dem eigenen Startfeld
//  40..43  eigene Zielfelder a..d (40 aussen, 43 innen/tiefstes Feld);
//          nur eigene Figuren, kein Schlagen, kein Stapeln
// Andere Werte gibt es nicht. Startfelder absolut: 0, 10, 20, 30.
// Ziel-Einlauf: von 39 mit 1 auf 40, mit 4 auf 43; ueber 43 hinaus
// geht nie (exakte Zahl noetig). Gewonnen: alle 4 Figuren auf 40..43.
//
// --- Brett-Kodierung Vier gewinnt (Frontend: 7x6-Raster) ---
// st.board = 6 Reihen x 7 Spalten, board[reihe][spalte]:
//   reihe 0 = oben, reihe 5 = unten (Boden), spalte 0..6 links->rechts
//   Wert: null (leer) oder seat-ID des Spielers, dem der Stein gehoert
// Zug: action 'drop', body {column: 0..6}; der Stein faellt serverseitig
// auf die unterste freie Reihe der Spalte, volle Spalte wird abgelehnt.
// Spieler-Index 0 = rot (beginnt), Index 1 = gelb (players[i].color).
// st.last_move = {seat, column, row} | null, st.winning_line =
// [{row, column} x4] | null, st.legal_columns = freie Spalten,
// st.move_count = gelegte Steine (0..42), st.round = Zug-Runde 1..21
// (beide haben je einmal gelegt), st.draw = Unentschieden (Brett voll).
// Sieg: 4 eigene Steine waagerecht/senkrecht/diagonal (+25 Punkte),
// Unentschieden: je +5 Punkte. Punkte/Runden/Gewinner nur serverseitig.
//
// --- Brett-Kodierung Tic-Tac-Toe (Frontend: 3x3-Raster) ---
// st.board = 3 Reihen x 3 Spalten, board[reihe][spalte] (0 = oben/links),
// Wert: null (leer) oder seat-ID. Spieler-Index 0 = X (beginnt),
// Index 1 = O (players[i].symbol = 'X'|'O'). Zug: action 'place'
// (Aliase 'move'/'mark'), body {row: 0..2, column: 0..2} oder
// {cell: 0..8} (cell = reihe*3+spalte). Besetztes Feld wird abgelehnt.
// st.legal_cells = freie Felder [{row, column, cell}], st.last_move =
// {seat, row, column, cell, symbol} | null, st.winning_line =
// [{row, column, cell} x3] | null, st.move_count = Zeichen (0..9),
// st.round = Zug-Runde 1..5, st.draw = Unentschieden (Brett voll).
// Sieg: 3 eigene Zeichen waagerecht/senkrecht/diagonal (+15 Punkte),
// Unentschieden: je +5 Punkte. Alles nur serverseitig entschieden.
export const BOT_NAMES = ['Bot Tim', 'Bot Lisa', 'Bot Max', 'Bot Mia', 'Bot Ben', 'Bot Emma', 'Bot Paul', 'Bot Lena', 'Bot Finn', 'Bot Sara', 'Bot Leon', 'Bot Anna', 'Bot Jonas', 'Bot Marie', 'Bot Luca', 'Bot Sophie', 'Bot Noah', 'Bot Laura', 'Bot Elias', 'Bot Nina'];
export const GAMES = {
  ludo: { title: 'Mensch ärgere dich nicht', icon: '🎲', min: 2, max: 4 },
  'vier-gewinnt': { title: 'Vier gewinnt', icon: '🔴', min: 2, max: 2 },
  'tic-tac-toe': { title: 'Tic-Tac-Toe', icon: '❌', min: 2, max: 2 },
};
export const ACTIVE_GAME_TYPES = ['ludo', 'vier-gewinnt', 'tic-tac-toe'];
export const GAME_REBUILDING_MESSAGE = 'Dieses Spiel wird neu gebaut und ist gerade nicht spielbar. Aktiv sind nur Mensch ärgere dich nicht, Vier gewinnt und Tic-Tac-Toe.';
export function isActiveGameType(type) { return Object.prototype.hasOwnProperty.call(GAMES, type); }
export const LUDO = { house: -1, track: 40, tokens: 4, goalStart: 40, goalEnd: 43, starts: [0, 10, 20, 30] };
// Vier gewinnt: 7 Spalten (0..6) x 6 Reihen. Brett-Kodierung s. unten.
export const VIER = { cols: 7, rows: 6, connect: 4 };
export const VIER_GEWINNT = VIER;
// Tic-Tac-Toe: 3x3, X beginnt, O zieht danach abwechselnd.
export const TTT = { size: 3, connect: 3, symbols: ['X', 'O'] };
export const TIC_TAC_TOE = TTT;
// Kompatibilitaet fuer alte Importe: Es gibt keine Quiz-Spiele mehr.
export const QUIZ_TYPES = [];
export const AI_STRENGTHS = ['leicht', 'normal'];
export function normalizeStrength(strength) {
  return strength === 'leicht' ? 'leicht' : 'normal'; // Standard + Obergrenze: normaler Spieler
}
export function gameRandom(max) { const a = new Uint32Array(1); crypto.getRandomValues(a); return a[0] % max; }
export function gamePlayer(u, i) {
  return { seat: String(u.seat ?? u.id), user_id: u.user_id ?? u.id ?? null, username: u.username ?? null, display_name: u.display_name, is_ai: !!u.is_ai, color: ['rot', 'blau', 'grün', 'gelb'][i % 4] };
}
const playerName = (p) => p ? (p.display_name || p.username || (p.is_ai ? 'Bot' : 'Spieler')) : null;
const isActive = (st) => isActiveGameType(st?.type); // nur die 3 aktiven Spiele
const isLudo = (st) => st?.type === 'ludo';
const isVier = (st) => st?.type === 'vier-gewinnt';
const isTtt = (st) => st?.type === 'tic-tac-toe';
// Geheimnisse alter, deaktivierter Spielstaende: nie in Views, beim
// Startversuch aus dem Zustand entfernt.
const SECRET_KEYS = ['secret', 'solution', 'hands', 'deck', 'discard_pile', 'ships', 'cards', 'seen', 'q_index', 'bot_last', 'invited', 'last_tick'];
function stripSecrets(st) { for (const k of SECRET_KEYS) delete st[k]; }

export function ludoAbsolute(playerIdx, pos) {
  return pos >= 0 && pos < LUDO.track ? (playerIdx * 10 + pos) % LUDO.track : null;
}
function ludoDest(pos, dice) {
  if (pos === LUDO.house) return dice === 6 ? 0 : null; // Rauskommen nur bei 6
  const dest = pos + dice;
  return dest <= LUDO.goalEnd ? dest : null; // Ziel nur mit exakter Zahl
}
// Erlaubte Figur-Indizes fuer einen Wurf. Regeln:
// - Rauskommen nur bei 6, dann ist Rauskommen Pflicht (wenn moeglich).
// - Startfeld frei machen: Steht eine eigene Figur auf dem Startfeld
//   und warten Figuren im Haus, muss diese Figur zuerst ziehen.
//   (Anti-Deadlock: Ist ihr Zielfeld durch eine eigene Figur blockiert,
//   duerfen ausnahmsweise andere Figuren ziehen; Rauskommen geht dann
//   nicht, weil das Startfeld eigen besetzt ist.)
// - Kein Stapeln auf eigener Figur (Laufstrecke, Start- und Zielfeld).
// - Im Ziel kein Ueberspringen eigener Figuren.
// - Auf der Laufstrecke darf uebersprungen werden; Schlagen s. gamePlay.
export function ludoMovable(st, idx, dice) {
  const p = st.players?.[idx];
  if (!p || !(dice >= 1 && dice <= 6)) return [];
  const tokens = st.tokens?.[p.seat] || [];
  const legal = [];
  tokens.forEach((pos, t) => {
    const dest = ludoDest(pos, dice);
    if (dest === null) return;
    if (tokens.some((other, ot) => ot !== t && other === dest)) return; // eigene Figur blockiert
    if (dest >= LUDO.goalStart) { // kein Ueberspringen im Ziel
      for (let f = Math.max(pos + 1, LUDO.goalStart); f < dest; f++) if (tokens.includes(f)) return;
    }
    legal.push(t);
  });
  const house = tokens.map((pos, t) => pos === LUDO.house ? t : -1).filter((t) => t >= 0);
  const startToken = tokens.indexOf(0);
  if (house.length && startToken >= 0) {
    return legal.includes(startToken) ? [startToken] : legal; // Startfeld frei machen
  }
  if (dice === 6 && house.length) return house.filter((t) => legal.includes(t)); // Rauskommen Pflicht
  return legal;
}
function ludoCaptured(st, idx, dest) {
  if (dest === null || dest >= LUDO.track) return [];
  const abs = ludoAbsolute(idx, dest), out = [];
  st.players.forEach((p, pi) => {
    if (pi === idx) return;
    (st.tokens?.[p.seat] || []).forEach((op, ot) => {
      // Keine sicheren Felder: auch auf Startfeldern wird geschlagen.
      if (op >= 0 && op < LUDO.track && ludoAbsolute(pi, op) === abs) out.push([p.seat, ot]);
    });
  });
  return out;
}

// ---------- Vier gewinnt: Brett-Helfer (rein, ohne Zustand) ----------
export function vierEmptyBoard() {
  return Array.from({ length: VIER.rows }, () => Array(VIER.cols).fill(null));
}
// Unterste freie Reihe einer Spalte, null wenn voll/ungueltig.
export function vierDropRow(board, column) {
  if (!Number.isInteger(column) || column < 0 || column >= VIER.cols) return null;
  for (let row = VIER.rows - 1; row >= 0; row--) if (!board?.[row]?.[column]) return row;
  return null;
}
export function vierLegalColumns(board) {
  const out = [];
  for (let c = 0; c < VIER.cols; c++) if (vierDropRow(board, c) !== null) out.push(c);
  return out;
}
const VIER_DIRS = [[0, 1], [1, 0], [1, 1], [1, -1]]; // waagerecht, senkrecht, diagonal /, diagonal \
// Vierer-Linie durch (row, column) fuer seat, als [{row, column} x4]
// in Linien-Reihenfolge, sonst null. Der gelegte Stein liegt in der Linie.
export function vierWinningLine(board, seat, row, column) {
  if (!seat || board?.[row]?.[column] !== seat) return null;
  for (const [dr, dc] of VIER_DIRS) {
    const cells = [{ row, column }];
    for (const sign of [1, -1]) {
      for (let k = 1; k < VIER.connect; k++) {
        const r = row + sign * dr * k, c = column + sign * dc * k;
        if (r < 0 || r >= VIER.rows || c < 0 || c >= VIER.cols || board[r][c] !== seat) break;
        if (sign > 0) cells.push({ row: r, column: c }); else cells.unshift({ row: r, column: c });
      }
    }
    if (cells.length >= VIER.connect) {
      const at = cells.findIndex((x) => x.row === row && x.column === column);
      const start = Math.max(0, Math.min(at, cells.length - VIER.connect));
      return cells.slice(start, start + VIER.connect);
    }
  }
  return null;
}
// Irgendeine Vierer-Linie von seat auf dem Brett (Altbestand pruefen).
export function vierFindLine(board, seat) {
  for (let r = 0; r < VIER.rows; r++) for (let c = 0; c < VIER.cols; c++) {
    const line = vierWinningLine(board, seat, r, c);
    if (line) return line;
  }
  return null;
}
// Brett bereinigen: nur seat-IDs der beiden Spieler, Schwerkraft
// wiederherstellen (Steine je Spalte nach unten kompaktieren).
function vierNormalizeBoard(st) {
  const seats = new Set(st.players.slice(0, 2).map((p) => p.seat));
  const raw = Array.isArray(st.board) ? st.board : [];
  const board = vierEmptyBoard();
  for (let c = 0; c < VIER.cols; c++) {
    const stack = [];
    for (let r = 0; r < VIER.rows; r++) {
      const v = raw[r]?.[c];
      if (v != null && seats.has(String(v))) stack.push(String(v));
    }
    stack.forEach((seat, i) => { board[VIER.rows - stack.length + i][c] = seat; });
  }
  st.board = board;
  st.move_count = board.flat().filter(Boolean).length;
  st.round = Math.min(21, Math.floor(st.move_count / 2) + 1);
  st.legal_columns = st.game_over ? [] : vierLegalColumns(board);
  const lm = st.last_move;
  st.last_move = lm && seats.has(String(lm.seat)) && Number.isInteger(lm.column) && Number.isInteger(lm.row)
    && board[lm.row]?.[lm.column] === String(lm.seat)
    ? { seat: String(lm.seat), column: lm.column, row: lm.row } : null;
}

// ---------- Tic-Tac-Toe: Brett-Helfer (rein, ohne Zustand) ----------
export function tttEmptyBoard() {
  return Array.from({ length: TTT.size }, () => Array(TTT.size).fill(null));
}
export function tttLegalCells(board) {
  const out = [];
  for (let row = 0; row < TTT.size; row++) for (let column = 0; column < TTT.size; column++) {
    if (!board?.[row]?.[column]) out.push({ row, column, cell: row * TTT.size + column });
  }
  return out;
}
const TTT_LINES = [
  [[0, 0], [0, 1], [0, 2]], [[1, 0], [1, 1], [1, 2]], [[2, 0], [2, 1], [2, 2]],
  [[0, 0], [1, 0], [2, 0]], [[0, 1], [1, 1], [2, 1]], [[0, 2], [1, 2], [2, 2]],
  [[0, 0], [1, 1], [2, 2]], [[0, 2], [1, 1], [2, 0]],
];
// Dreier-Linie von seat als [{row, column, cell} x3], sonst null.
export function tttWinningLine(board, seat) {
  if (!seat) return null;
  for (const line of TTT_LINES) {
    if (line.every(([r, c]) => board?.[r]?.[c] === seat)) {
      return line.map(([row, column]) => ({ row, column, cell: row * TTT.size + column }));
    }
  }
  return null;
}
// Brett bereinigen: nur seat-IDs der beiden Spieler, Rest leer.
function tttNormalizeBoard(st) {
  const seats = new Set(st.players.slice(0, 2).map((p) => p.seat));
  const raw = Array.isArray(st.board) ? st.board : [];
  st.board = tttEmptyBoard();
  for (let r = 0; r < TTT.size; r++) for (let c = 0; c < TTT.size; c++) {
    const v = raw[r]?.[c];
    if (v != null && seats.has(String(v))) st.board[r][c] = String(v);
  }
  st.move_count = st.board.flat().filter(Boolean).length;
  st.round = Math.min(5, Math.floor(st.move_count / 2) + 1);
  const lm = st.last_move;
  st.last_move = lm && seats.has(String(lm.seat)) && Number.isInteger(lm.row) && Number.isInteger(lm.column)
    && st.board[lm.row]?.[lm.column] === String(lm.seat)
    ? { seat: String(lm.seat), row: lm.row, column: lm.column, cell: lm.row * TTT.size + lm.column,
        symbol: TTT.symbols[st.players.findIndex((p) => p.seat === String(lm.seat))] || null }
    : null;
  st.legal_cells = st.game_over ? [] : tttLegalCells(st.board);
}

// Altbestand normalisieren (idempotent): Sitz-IDs, kaputte Ludo-/
// Vier-gewinnt-Werte reparieren, entschiedene Spiele ehrlich beenden.
export function normalizeState(st) {
  if (!st || typeof st !== 'object') return { players: [], scores: {} };
  st.players = Array.isArray(st.players) ? st.players : [];
  st.players.forEach((p, i) => {
    if (p.seat == null) p.seat = String(p.user_id ?? `seat-${i}`);
    p.seat = String(p.seat);
    if (p.user_id === undefined) p.user_id = null;
    p.is_ai = !!p.is_ai;
  });
  if (st.winner_seat === undefined) st.winner_seat = st.winner_id != null ? String(st.winner_id) : null;
  delete st.winner_id;
  st.scores = st.scores || {};
  st.round = st.round || 1;
  st.disabled = !isActive(st);
  if (isLudo(st) && st.tokens) {
    st.tokens = st.tokens || {};
    for (const p of st.players) {
      const list = Array.isArray(st.tokens[p.seat]) ? st.tokens[p.seat] : [];
      st.tokens[p.seat] = [0, 1, 2, 3].map((t) => {
        const v = Number(list[t]);
        return Number.isInteger(v) && v >= -1 && v <= LUDO.goalEnd ? v : LUDO.house;
      });
    }
    st.turn = Number.isInteger(st.turn) && st.turn >= 0 && st.turn < st.players.length ? st.turn : 0;
    st.phase = st.phase === 'move' ? 'move' : 'roll';
    st.dice = Number.isInteger(st.dice) && st.dice >= 1 && st.dice <= 6 ? st.dice : null;
    st.roll_tries = Number.isInteger(st.roll_tries) ? Math.max(0, Math.min(2, st.roll_tries)) : 0;
    st.movable = st.phase === 'move' && st.dice ? ludoMovable(st, st.turn, st.dice) : [];
    if (!st.game_over) {
      const winner = st.players.find((p) => st.tokens[p.seat].every((x) => x >= LUDO.goalStart));
      if (winner && st.players.length >= 2) {
        st.winner_seat = winner.seat; st.game_over = true; st.phase = 'ended'; st.movable = [];
        st.message = `🏆 ${playerName(winner)} gewinnt Mensch ärgere dich nicht!`;
      }
    }
  }
  if (isVier(st)) {
    // Feste Stein-Farben je Sitz: Spieler 1 rot (beginnt), Spieler 2 gelb.
    if (st.players[0]) st.players[0].color = 'rot';
    if (st.players[1]) st.players[1].color = 'gelb';
    vierNormalizeBoard(st);
    st.turn = Number.isInteger(st.turn) && st.turn >= 0 && st.turn < Math.max(1, Math.min(2, st.players.length))
      ? st.turn : st.move_count % 2;
    // Wer gegangen ist, blockiert den Zug nicht (Live): Gegner zieht weiter.
    if (!st.game_over && st.players[st.turn]?.left && st.players[1 - st.turn] && !st.players[1 - st.turn].left) {
      st.turn = 1 - st.turn;
    }
    if (!st.game_over && st.players.length >= 2) {
      // Entschiedenes Brett (Altbestand/kaputt) ehrlich beenden,
      // ohne Punkte nachzutragen (die vergibt nur der echte Zug).
      const winner = st.players.slice(0, 2).find((p) => vierFindLine(st.board, p.seat));
      if (winner) {
        st.winner_seat = winner.seat; st.game_over = true; st.draw = false;
        st.winning_line = vierFindLine(st.board, winner.seat);
        st.message = `🏆 ${playerName(winner)} gewinnt Vier gewinnt!`;
      } else if (st.move_count >= VIER.rows * VIER.cols) {
        st.winner_seat = null; st.game_over = true; st.draw = true; st.winning_line = null;
        st.message = '🤝 Unentschieden – das Brett ist voll.';
      }
    }
    st.draw = !!st.draw && !!st.game_over && !st.winner_seat;
    if (st.game_over && st.winner_seat && !Array.isArray(st.winning_line)) {
      st.winning_line = vierFindLine(st.board, st.winner_seat);
    }
    if (!st.game_over) st.winning_line = null;
    st.phase = st.game_over ? 'ended' : 'drop';
    st.legal_columns = st.game_over ? [] : vierLegalColumns(st.board);
  }
  if (isTtt(st)) {
    // Feste Zeichen je Sitz: Spieler 1 = X (beginnt), Spieler 2 = O.
    if (st.players[0]) st.players[0].symbol = 'X';
    if (st.players[1]) st.players[1].symbol = 'O';
    tttNormalizeBoard(st);
    st.turn = Number.isInteger(st.turn) && st.turn >= 0 && st.turn < Math.max(1, Math.min(2, st.players.length))
      ? st.turn : st.move_count % 2;
    if (!st.game_over && st.players[st.turn]?.left && st.players[1 - st.turn] && !st.players[1 - st.turn].left) {
      st.turn = 1 - st.turn; // gegangen: Gegner zieht weiter (Live)
    }
    if (!st.game_over && st.players.length >= 2) {
      // Entschiedenes Brett (Altbestand/kaputt) ehrlich beenden,
      // ohne Punkte nachzutragen (die vergibt nur der echte Zug).
      const winner = st.players.slice(0, 2).find((p) => tttWinningLine(st.board, p.seat));
      if (winner) {
        st.winner_seat = winner.seat; st.game_over = true; st.draw = false;
        st.winning_line = tttWinningLine(st.board, winner.seat);
        st.message = `🏆 ${playerName(winner)} gewinnt Tic-Tac-Toe!`;
      } else if (st.move_count >= TTT.size * TTT.size) {
        st.winner_seat = null; st.game_over = true; st.draw = true; st.winning_line = null;
        st.message = '🤝 Unentschieden – das Brett ist voll.';
      }
    }
    st.draw = !!st.draw && !!st.game_over && !st.winner_seat;
    if (st.game_over && st.winner_seat && !Array.isArray(st.winning_line)) {
      st.winning_line = tttWinningLine(st.board, st.winner_seat);
    }
    if (!st.game_over) st.winning_line = null;
    st.phase = st.game_over ? 'ended' : 'place';
    st.legal_cells = st.game_over ? [] : tttLegalCells(st.board);
  }
  return st;
}
export function parseState(raw) {
  try { return normalizeState(JSON.parse(raw)); } catch { return { players: [], scores: {} }; }
}

export function gameInit(st) {
  normalizeState(st);
  st.scores = st.scores || {};
  st.winner_seat = null; st.round = 1; st.bot_last = {};
  if (!isActive(st)) { // deaktiviert/geloescht: ehrlich nicht startbar
    stripSecrets(st);
    st.disabled = true; st.game_over = true; st.movable = [];
    st.message = GAME_REBUILDING_MESSAGE;
    return st;
  }
  const meta = GAMES[st.type];
  if (st.players.length < meta.min || st.players.length > meta.max) {
    st.game_over = true; st.movable = []; st.legal_columns = []; st.legal_cells = [];
    st.message = `${meta.title} braucht ${meta.min} bis ${meta.max} Spieler.`;
    return st;
  }
  st.disabled = false; st.game_over = false;
  st.players.forEach((p) => { st.scores[p.seat] = Number(st.scores[p.seat] || 0); });
  if (isTtt(st)) {
    delete st.tokens; delete st.dice; delete st.movable; delete st.roll_tries; delete st.legal_columns;
    st.players[0].symbol = 'X'; st.players[1].symbol = 'O';
    st.board = tttEmptyBoard();
    st.turn = Math.max(0, st.players.findIndex((p) => !p.left));
    st.phase = 'place'; st.move_count = 0; st.round = 1;
    st.last_move = null; st.winning_line = null; st.draw = false;
    st.legal_cells = tttLegalCells(st.board);
    const first = st.players[st.turn];
    st.message = `${playerName(first)} beginnt (${first.symbol}) – Feld wählen`;
    return st;
  }
  if (isVier(st)) {
    delete st.tokens; delete st.dice; delete st.movable; delete st.roll_tries; delete st.legal_cells;
    st.board = vierEmptyBoard();
    st.turn = Math.max(0, st.players.findIndex((p) => !p.left));
    st.phase = 'drop'; st.move_count = 0; st.round = 1;
    st.last_move = null; st.winning_line = null; st.draw = false;
    st.legal_columns = vierLegalColumns(st.board);
    const first = st.players[st.turn];
    st.message = `${playerName(first)} beginnt (${first.color === 'gelb' ? '🟡 gelb' : '🔴 rot'}) – Spalte wählen`;
    return st;
  }
  delete st.board; delete st.last_move; delete st.winning_line; delete st.legal_columns; delete st.legal_cells;
  st.tokens = {};
  st.players.forEach((p) => { st.tokens[p.seat] = [-1, -1, -1, -1]; });
  st.turn = Math.max(0, st.players.findIndex((p) => !p.left));
  st.phase = 'roll'; st.dice = null; st.movable = []; st.roll_tries = 0;
  st.message = `${playerName(st.players[st.turn])} beginnt – würfeln (6 zum Rauskommen)`;
  return st;
}

function nextTurn(st) {
  const n = st.players.length;
  let guard = 0;
  do { st.turn = (st.turn + 1) % n; } while (st.players[st.turn]?.left && guard++ < n);
  st.roll_tries = 0;
}

// awards: [seat, punkte, sieg] fuer die Handler (Wallet/Punkte).
export function gamePlay(st, seat, isHost, action, body = {}, awards = []) {
  normalizeState(st);
  const fail = (m, c = 400, code) => ({ error: { status: c, code: code || (c === 403 ? 'forbidden' : 'invalid_move'), error: m } });
  const idx = st.players.findIndex((p) => p.seat === String(seat));
  if (!isActive(st)) {
    if (action === 'finish' && isHost) { // alten Raum ehrlich schliessen, kein Gewinner/Punkte
      stripSecrets(st);
      st.game_over = true; st.winner_seat = null; st.message = GAME_REBUILDING_MESSAGE;
      return { ok: true, status: 'ended' };
    }
    return fail(GAME_REBUILDING_MESSAGE, 410, 'game_rebuilding');
  }
  if (idx < 0 && !(isHost && action === 'finish')) return fail('Du hast keinen Spielplatz in diesem Spiel.', 403, 'not_a_player');
  if (st.game_over) return fail('Das Spiel ist schon beendet.', 409, 'game_over');
  const me = st.players[idx];
  if (me?.left && action !== 'finish') return fail('Du hast dieses Spiel verlassen.', 403, 'player_left');
  if (action === 'finish') {
    if (!isHost) return fail('Nur der Host beendet das Spiel.', 403);
    const sorted = st.players.map((p) => [p.seat, Number(st.scores[p.seat] || 0)]).sort((a, b) => b[1] - a[1]);
    const tie = sorted.length > 1 && sorted[0][1] === sorted[1][1];
    st.winner_seat = sorted[0] && !tie ? sorted[0][0] : null;
    st.message = st.winner_seat
      ? `🏆 ${playerName(st.players.find((p) => p.seat === st.winner_seat))} gewinnt mit ${sorted[0][1]} Punkten`
      : 'Spiel beendet';
    if (st.winner_seat) { st.scores[st.winner_seat] = Number(st.scores[st.winner_seat] || 0) + 5; awards.push([st.winner_seat, 5, true]); }
    st.game_over = true; st.phase = 'ended'; st.movable = []; st.legal_columns = []; st.legal_cells = [];
    return { ok: true, status: 'ended' };
  }
  if (isTtt(st)) {
    // Zug = Feld ('place', Aliase 'move'/'mark'), body {row, column}
    // oder {cell: 0..8}. Zuschauer haben keinen Sitz (oben abgelehnt).
    if (action !== 'place' && action !== 'move' && action !== 'mark') {
      return fail('Spiel-Aktion nicht gefunden.', 404, 'action_not_found');
    }
    if (st.players.length !== 2) return fail('Tic-Tac-Toe braucht genau 2 Spieler.', 409, 'not_enough_players');
    if (st.turn !== idx) return fail('Du bist nicht am Zug.', 409, 'not_your_turn');
    const intOf = (v) => typeof v === 'number' ? v
      : (typeof v === 'string' && /^-?\d+$/.test(v.trim()) ? Number(v.trim()) : NaN);
    let row = intOf(body.row ?? body.reihe), column = intOf(body.column ?? body.col ?? body.spalte);
    const cell = intOf(body.cell ?? body.index ?? body.feld);
    if ((!Number.isInteger(row) || !Number.isInteger(column)) && Number.isInteger(cell)) {
      row = Math.floor(cell / TTT.size); column = cell % TTT.size;
    }
    if (!Number.isInteger(row) || !Number.isInteger(column)
      || row < 0 || row >= TTT.size || column < 0 || column >= TTT.size) {
      return fail('Feld bitte Reihe und Spalte 0 bis 2 (oder cell 0 bis 8).', 400, 'invalid_cell');
    }
    if (st.board[row][column]) return fail('Dieses Feld ist schon besetzt.', 409, 'cell_taken');
    const symbol = TTT.symbols[idx];
    st.board[row][column] = me.seat;
    st.last_move = { seat: me.seat, row, column, cell: row * TTT.size + column, symbol };
    st.move_count = (st.move_count || 0) + 1;
    st.round = Math.min(5, Math.floor(st.move_count / 2) + 1);
    const line = tttWinningLine(st.board, me.seat);
    if (line) { // 3 waagerecht/senkrecht/diagonal
      st.winner_seat = me.seat; st.winning_line = line; st.draw = false;
      st.scores[me.seat] = Number(st.scores[me.seat] || 0) + 15;
      awards.push([me.seat, 15, true]);
      st.game_over = true; st.phase = 'ended'; st.legal_cells = [];
      st.message = `🏆 ${playerName(me)} gewinnt Tic-Tac-Toe!`;
      return { ok: true, status: 'ended', seat: me.seat, row, column, cell: row * TTT.size + column,
        symbol, points: 15, winner_seat: me.seat, winning_line: line };
    }
    if (st.move_count >= TTT.size * TTT.size) { // volles Brett: Unentschieden
      st.winner_seat = null; st.winning_line = null; st.draw = true;
      for (const p of st.players) {
        st.scores[p.seat] = Number(st.scores[p.seat] || 0) + 5;
        awards.push([p.seat, 5, false]);
      }
      st.game_over = true; st.phase = 'ended'; st.legal_cells = [];
      st.message = '🤝 Unentschieden – das Brett ist voll.';
      return { ok: true, status: 'ended', seat: me.seat, row, column, cell: row * TTT.size + column,
        symbol, draw: true, points: 5 };
    }
    // Gegner ist dran; ist er gegangen (Live), zieht man selbst weiter.
    st.turn = st.players[1 - idx].left ? idx : 1 - idx;
    st.phase = 'place';
    st.legal_cells = tttLegalCells(st.board);
    const next = st.players[st.turn];
    st.message = `${playerName(next)} ist am Zug (${next.symbol})`;
    return { ok: true, seat: me.seat, row, column, cell: row * TTT.size + column, symbol };
  }
  if (isVier(st)) {
    // Zug = Spalte 0..6 ('drop', 'move' als Alias), Stein faellt auf
    // die unterste freie Reihe. Zuschauer haben keinen Sitz und sind
    // oben schon mit not_a_player abgelehnt.
    if (action !== 'drop' && action !== 'move') return fail('Spiel-Aktion nicht gefunden.', 404, 'action_not_found');
    if (st.players.length !== 2) return fail('Vier gewinnt braucht genau 2 Spieler.', 409, 'not_enough_players');
    if (st.turn !== idx) return fail('Du bist nicht am Zug.', 409, 'not_your_turn');
    const raw = body.column ?? body.col ?? body.spalte;
    const column = typeof raw === 'number' ? raw
      : (typeof raw === 'string' && /^[0-6]$/.test(raw.trim()) ? Number(raw.trim()) : NaN);
    if (!Number.isInteger(column) || column < 0 || column >= VIER.cols) {
      return fail('Spalte bitte 0 bis 6.', 400, 'invalid_column');
    }
    const row = vierDropRow(st.board, column);
    if (row === null) return fail('Diese Spalte ist voll.', 409, 'column_full');
    st.board[row][column] = me.seat;
    st.last_move = { seat: me.seat, column, row };
    st.move_count = (st.move_count || 0) + 1;
    st.round = Math.min(21, Math.floor(st.move_count / 2) + 1);
    const line = vierWinningLine(st.board, me.seat, row, column);
    if (line) { // 4 waagerecht/senkrecht/diagonal
      st.winner_seat = me.seat; st.winning_line = line; st.draw = false;
      st.scores[me.seat] = Number(st.scores[me.seat] || 0) + 25;
      awards.push([me.seat, 25, true]);
      st.game_over = true; st.phase = 'ended'; st.legal_columns = [];
      st.message = `🏆 ${playerName(me)} gewinnt Vier gewinnt!`;
      return { ok: true, status: 'ended', seat: me.seat, column, row, points: 25, winner_seat: me.seat, winning_line: line };
    }
    if (st.move_count >= VIER.rows * VIER.cols) { // volles Brett: Unentschieden
      st.winner_seat = null; st.winning_line = null; st.draw = true;
      for (const p of st.players) {
        st.scores[p.seat] = Number(st.scores[p.seat] || 0) + 5;
        awards.push([p.seat, 5, false]);
      }
      st.game_over = true; st.phase = 'ended'; st.legal_columns = [];
      st.message = '🤝 Unentschieden – das Brett ist voll.';
      return { ok: true, status: 'ended', seat: me.seat, column, row, draw: true, points: 5 };
    }
    // Gegner ist dran; ist er gegangen (Live), zieht man selbst weiter.
    st.turn = st.players[1 - idx].left ? idx : 1 - idx;
    st.phase = 'drop';
    st.legal_columns = vierLegalColumns(st.board);
    const next = st.players[st.turn];
    st.message = `${playerName(next)} ist am Zug (${next.color === 'gelb' ? '🟡 gelb' : '🔴 rot'})`;
    return { ok: true, seat: me.seat, column, row };
  }
  if (action === 'roll') {
    if (st.turn !== idx || st.phase !== 'roll') return fail('Du bist nicht am Würfeln.', 409);
    st.dice = 1 + gameRandom(6);
    st.movable = ludoMovable(st, idx, st.dice);
    if (st.movable.length) {
      st.phase = 'move';
      st.message = `🎲 ${st.dice} – ${playerName(me)} wählt eine Figur`;
      return { ok: true, dice: st.dice, movable: st.movable };
    }
    // Keine Figur kann ziehen. Bei 6: nochmal wuerfeln. Steht keine
    // eigene Figur auf der Laufstrecke (alle im Haus/Ziel): bis zu
    // 3 Versuche pro Zug, sonst geht der Zug weiter.
    const tokens = st.tokens[me.seat];
    const noTrack = tokens.every((x) => x < 0 || x >= LUDO.goalStart);
    st.phase = 'roll';
    if (st.dice === 6) {
      st.roll_tries = 0;
      st.message = `🎲 6 – keine Figur kann ziehen, ${playerName(me)} würfelt nochmal`;
    } else if (noTrack && st.roll_tries < 2) {
      st.roll_tries++;
      st.message = `🎲 ${st.dice} – keine 6, Versuch ${st.roll_tries + 1} von 3 für ${playerName(me)}`;
    } else {
      st.message = `🎲 ${st.dice} – keine Figur kann ziehen, nächster Spieler`;
      nextTurn(st);
    }
    return { ok: true, dice: st.dice, movable: [] };
  }
  if (action === 'move') {
    const t = Number(body.token);
    // Erlaubte Figuren immer frisch aus den Regeln, nie Client-Angaben.
    st.movable = st.phase === 'move' && st.dice ? ludoMovable(st, idx, st.dice) : [];
    if (st.turn !== idx || st.phase !== 'move' || !Number.isInteger(t) || !st.movable.includes(t)) {
      return fail('Diese Figur kann nicht ziehen.', 409);
    }
    const tokens = st.tokens[me.seat];
    const from = tokens[t];
    const dest = ludoDest(from, st.dice);
    const captured = ludoCaptured(st, idx, dest);
    tokens[t] = dest;
    for (const [seatId, ot] of captured) st.tokens[seatId][ot] = LUDO.house; // geschlagen: zurueck ins Haus
    let points = 0;
    if (captured.length) { points = 3 * captured.length; st.scores[me.seat] = (st.scores[me.seat] || 0) + points; awards.push([me.seat, points, false]); }
    const cameOut = from === LUDO.house;
    const enteredGoal = from < LUDO.goalStart && dest >= LUDO.goalStart;
    if (tokens.every((x) => x >= LUDO.goalStart)) { // alle 4 im Ziel
      st.winner_seat = me.seat;
      st.message = `🏆 ${playerName(me)} gewinnt Mensch ärgere dich nicht!`;
      st.scores[me.seat] = (st.scores[me.seat] || 0) + 25;
      awards.push([me.seat, 25, true]);
      st.game_over = true; st.phase = 'ended'; st.movable = [];
      return { ok: true, status: 'ended', captured: captured.length };
    }
    // Extra-Wurf nur bei 6 (nicht fuer Schlagen/Ziel-Einlauf).
    const extra = st.dice === 6;
    const what = captured.length ? '💥 Figur geschlagen! ' : cameOut ? 'Figur rausgekommen. ' : enteredGoal ? 'Figur im Ziel! ' : '';
    st.phase = 'roll'; st.movable = []; st.roll_tries = 0;
    if (!extra) nextTurn(st);
    st.message = what + (extra ? `${playerName(me)} würfelt nochmal (6)` : `${playerName(st.players[st.turn])} ist am Zug`);
    return { ok: true, captured: captured.length, points };
  }
  return fail('Spiel-Aktion nicht gefunden.', 404, 'action_not_found');
}

// Erlaubte Aktionen fuer einen Sitz (Frontend-Knoepfe, body = Vorgaben).
export function gameActions(st, seat, isHost) {
  normalizeState(st);
  const A = (id, label, body) => ({ id, label, ...(body ? { body } : {}) });
  const finish = isHost && !st.game_over ? [A('finish', '🏁 Spiel beenden (Gewinner nach Punkten)')] : [];
  if (!isActive(st)) return finish; // deaktiviert: nur Host kann alten Raum schliessen
  const idx = st.players.findIndex((p) => p.seat === String(seat));
  if (idx < 0 || st.game_over || st.players[idx].left) return finish;
  if (st.turn !== idx) return finish;
  if (isTtt(st)) {
    if (st.players.length !== 2) return finish;
    // Label 1-basiert fuer Menschen, body 0-basiert fuer die API.
    return [...tttLegalCells(st.board).map((f) => A('place',
      `Feld Reihe ${f.row + 1}, Spalte ${f.column + 1}`,
      { row: f.row, column: f.column, cell: f.cell })), ...finish];
  }
  if (isVier(st)) {
    if (st.players.length !== 2) return finish;
    // Label 1-basiert fuer Menschen, body.column 0-basiert fuer die API.
    return [...vierLegalColumns(st.board).map((c) => A('drop', `Spalte ${c + 1}`, { column: c })), ...finish];
  }
  if (st.phase === 'roll') return [A('roll', '🎲 Würfeln'), ...finish];
  return [...(st.movable || []).map((x) => A('move', `Figur ${x + 1} ziehen`, { token: x })), ...finish];
}

// Bereinigte Ansicht: keine Geheimnisse. Ludo hat keine geheimen
// Informationen (Figuren/Wuerfel sind oeffentlich); deaktivierte alte
// Spielstaende bekommen eine Minimal-Ansicht ohne Karten/Loesungen.
export function gameView(st, meSeat, status, isHost = false) {
  normalizeState(st);
  const ended = status === 'ended' || status === 'finished' || st.game_over;
  const scores = Object.fromEntries(st.players.map((p) => [p.seat, Number(st.scores?.[p.seat] || 0)]));
  const ranking = st.players.map((p) => ({
    seat: p.seat, user_id: p.user_id ?? null, name: playerName(p), is_ai: !!p.is_ai, score: scores[p.seat],
  })).sort((a, b) => b.score - a.score).map((r, i) => ({ ...r, rank: i + 1 }));
  const winner = st.players.find((p) => p.seat === st.winner_seat) || null;
  const winnerObj = winner && ended
    ? { seat: winner.seat, user_id: winner.user_id ?? null, name: playerName(winner), is_ai: !!winner.is_ai } : null;
  const base = {
    type: st.type, title: isActive(st) ? GAMES[st.type].title : (st.title || 'Spiel'),
    players: st.players, scores, ranking, status, round: st.round || 1,
    winner: winnerObj, round_winner: isVier(st) || isTtt(st) ? winnerObj : null,
    winner_seat: winnerObj ? winner.seat : null,
    winner_id: winnerObj && !winner.is_ai ? winner.user_id : null, // Live-Kompatibilitaet
    is_player: st.players.some((p) => p.seat === String(meSeat)),
    turn_seat: st.players[st.turn]?.seat ?? null,
    actions: status !== 'lobby' && status !== 'waiting' ? gameActions(st, meSeat, isHost) : [],
  };
  base.is_spectator = !base.is_player;
  if (!isActive(st)) {
    return { ...base, disabled: true, game_over: true, message: GAME_REBUILDING_MESSAGE, your_turn: false, waiting_for: [] };
  }
  const view = JSON.parse(JSON.stringify(st));
  stripSecrets(view);
  return {
    ...view, ...base, disabled: false,
    ...(isLudo(st) ? { ludo: { ...LUDO } } : {}), // Positions-Kodierung fuer das Frontend-Brett
    ...(isVier(st) ? {
      // Brett-Kodierung fuer das Frontend-Raster (s. Kopf-Kommentar):
      // board[0] = obere Reihe, board[5] = Boden, Werte null | seat.
      vier: {
        ...VIER, board: view.board, legal_columns: view.legal_columns,
        last_move: view.last_move, winning_line: view.winning_line,
        draw: !!view.draw, move_count: view.move_count,
        discs: st.players.slice(0, 2).map((p) => ({ seat: p.seat, color: p.color, name: playerName(p), is_ai: !!p.is_ai })),
      },
    } : {}),
    ...(isTtt(st) ? {
      // Brett-Kodierung fuer das Frontend-Raster (s. Kopf-Kommentar):
      // board[0] = obere Reihe, Werte null | seat, Zeichen X/O je Sitz.
      ttt: {
        ...TTT, board: view.board, legal_cells: view.legal_cells,
        last_move: view.last_move, winning_line: view.winning_line,
        draw: !!view.draw, move_count: view.move_count,
        symbols: st.players.slice(0, 2).map((p, i) => ({
          seat: p.seat, symbol: TTT.symbols[i], name: playerName(p), is_ai: !!p.is_ai,
        })),
      },
    } : {}),
    your_turn: base.is_player && !ended && st.players[st.turn]?.seat === String(meSeat),
    waiting_for: ended ? [] : (st.players[st.turn] ? [st.players[st.turn].seat] : []),
  };
}

// Vier-gewinnt-Bot (nur oeffentliches Brett): normal gewinnt, wenn er
// kann, blockt einen Gegner-Dreier mit offener Vierer-Chance und spielt
// sonst sinnvoll (Mitte, eigene Reihen verlaengern, Gegner-Reihen
// stoeren) mit Zufallsanteil - kein Tiefen-Suchlauf, nicht ueberstark.
// leicht wirft zufaellig in eine freie Spalte.
function vierBotColumn(st, idx, strength) {
  const legal = vierLegalColumns(st.board);
  if (!legal.length) return null;
  if (strength === 'leicht') return legal[gameRandom(legal.length)];
  const me = st.players[idx].seat, foe = st.players[1 - idx].seat;
  const winsIn = (seat) => legal.filter((c) => {
    const row = vierDropRow(st.board, c);
    st.board[row][c] = seat;
    const win = !!vierWinningLine(st.board, seat, row, c);
    st.board[row][c] = null;
    return win;
  });
  const pick = (list) => list[gameRandom(list.length)];
  const winning = winsIn(me);
  if (winning.length) return pick(winning); // Sieg nehmen
  const threats = winsIn(foe);
  if (threats.length) return pick(threats); // Gegner-Dreier blocken
  // Laengste eigene/fremde Reihe durch einen hypothetischen Stein.
  const runThrough = (seat, row, column) => {
    let best = 1;
    for (const [dr, dc] of VIER_DIRS) {
      let n = 1;
      for (const sign of [1, -1]) {
        for (let k = 1; k < VIER.connect; k++) {
          const r = row + sign * dr * k, c = column + sign * dc * k;
          if (r < 0 || r >= VIER.rows || c < 0 || c >= VIER.cols || st.board[r][c] !== seat) break;
          n++;
        }
      }
      best = Math.max(best, n);
    }
    return best;
  };
  let best = legal[0], bestScore = -Infinity;
  for (const c of legal) {
    const row = vierDropRow(st.board, c);
    let score = [0, 2, 4, 6, 4, 2, 0][c] + gameRandom(12); // Mitte bevorzugen + Streuung
    st.board[row][c] = me;
    const mine = runThrough(me, row, c);
    score += mine * mine * 3; // eigene Reihe verlaengern (Dreier aufbauen)
    // Nicht gern dem Gegner direkt darueber den Sieg schenken -
    // ein normaler Spieler sieht das meist, aber nicht immer.
    const above = vierDropRow(st.board, c);
    if (above !== null) {
      st.board[above][c] = foe;
      if (vierWinningLine(st.board, foe, above, c)) score -= 25;
      st.board[above][c] = null;
    }
    st.board[row][c] = foe;
    score += runThrough(foe, row, c) * 2; // Gegner-Reihe stoeren
    st.board[row][c] = null;
    if (score > bestScore) { bestScore = score; best = c; }
  }
  return best;
}

// Tic-Tac-Toe-Bot (nur oeffentliches Brett): normal nimmt den Sieg,
// blockt eine offene Gegner-Zweierreihe und spielt sonst sinnvoll
// (Mitte, Ecken, eigene Zweierreihe aufbauen) mit Zufallsanteil -
// kein Tiefen-Suchlauf, keine Gabel-Abwehr, nicht ueberstark.
// leicht setzt zufaellig auf ein freies Feld.
function tttBotCell(st, idx, strength) {
  const legal = tttLegalCells(st.board);
  if (!legal.length) return null;
  const pick = (list) => list[gameRandom(list.length)];
  if (strength === 'leicht') return pick(legal);
  const me = st.players[idx].seat, foe = st.players[1 - idx].seat;
  const winsIn = (seat) => legal.filter((f) => {
    st.board[f.row][f.column] = seat;
    const win = !!tttWinningLine(st.board, seat);
    st.board[f.row][f.column] = null;
    return win;
  });
  const winning = winsIn(me);
  if (winning.length) return pick(winning); // Sieg nehmen
  const threats = winsIn(foe);
  if (threats.length) return pick(threats); // Gegner-Zweierreihe blocken
  let best = legal[0], bestScore = -Infinity;
  for (const f of legal) {
    // Mitte am wertvollsten, dann Ecken, dann Kanten + Streuung.
    let score = (f.cell === 4 ? 30 : [0, 2, 6, 8].includes(f.cell) ? 18 : 8) + gameRandom(12);
    st.board[f.row][f.column] = me;
    // Eigene Zweierreihe mit offenem dritten Feld aufbauen.
    for (const line of TTT_LINES) {
      const vals = line.map(([r, c]) => st.board[r][c]);
      if (vals.filter((v) => v === me).length === 2 && vals.includes(null)) score += 14;
    }
    st.board[f.row][f.column] = null;
    if (score > bestScore) { bestScore = score; best = f; }
  }
  return best;
}

// ---------- Bot Tim/Lisa: Standard normal = normaler Spieler ----------
// Nur oeffentliche Figuren-Positionen. normal bevorzugt sinnvoll
// Rauskommen/Schlagen/Ziel und weicht Gefahr aus, aber mit Zufalls-
// Anteil (nicht ueberstark/perfekt); leicht zieht zufaellig erlaubt.
export function botMove(st, seat, strength = 'normal') {
  strength = normalizeStrength(strength);
  normalizeState(st);
  if (!isActive(st) || st.game_over) return null;
  const idx = st.players.findIndex((p) => p.seat === String(seat));
  if (idx < 0 || st.turn !== idx || st.players[idx].left) return null;
  const me = st.players[idx];
  if (isTtt(st)) {
    if (st.players.length !== 2) return null;
    const f = tttBotCell(st, idx, strength);
    return f === null ? null : { action: 'place', body: { row: f.row, column: f.column, cell: f.cell } };
  }
  if (isVier(st)) {
    if (st.players.length !== 2) return null;
    const column = vierBotColumn(st, idx, strength);
    return column === null ? null : { action: 'drop', body: { column } };
  }
  if (st.phase === 'roll') return { action: 'roll', body: {} };
  const movable = st.dice ? ludoMovable(st, idx, st.dice) : [];
  if (!movable.length) return null;
  if (strength === 'leicht') return { action: 'move', body: { token: movable[gameRandom(movable.length)] } };
  const tokens = st.tokens[me.seat];
  const inDanger = (abs) => st.players.some((p, pi) => pi !== idx &&
    (st.tokens[p.seat] || []).some((op) => {
      if (op < 0 || op >= LUDO.track) return false;
      const behind = (abs - ludoAbsolute(pi, op) + LUDO.track) % LUDO.track;
      return behind >= 1 && behind <= 6;
    }));
  let best = movable[0], bestScore = -Infinity;
  for (const t of movable) {
    const from = tokens[t], dest = ludoDest(from, st.dice);
    let score = dest * 0.5 + gameRandom(10); // Fortschritt + menschliche Streuung
    if (from === LUDO.house) score += 45; // rauskommen
    if (ludoCaptured(st, idx, dest).length) score += 60; // schlagen
    if (from < LUDO.goalStart && dest >= LUDO.goalStart) score += 40; // ins Ziel
    else if (from >= LUDO.goalStart) score += 25; // im Ziel vorruecken
    if (from === 0 && tokens.includes(LUDO.house)) score += 30; // Startfeld frei machen
    if (from >= 0 && from < LUDO.track && inDanger(ludoAbsolute(idx, from))) score += 18; // Gefahr verlassen
    if (dest < LUDO.track && inDanger(ludoAbsolute(idx, dest))) score -= 12; // nicht in Gefahr stellen
    if (score > bestScore) { bestScore = score; best = t; }
  }
  return { action: 'move', body: { token: best } };
}

// Bots ziehen selbst, sobald sie am Zug sind (Spiele-Raum ohne Stream
// und Live nutzen dieselbe Engine). Stoppt am menschlichen Zug.
export function runBots(st, strength = 'normal', maxMoves = 60) {
  normalizeState(st);
  strength = normalizeStrength(strength);
  const moves = [], awards = [];
  if (!isActive(st) || st.game_over) return { moves, awards, status: st.game_over ? 'ended' : null };
  let status = null;
  for (let step = 0; step < maxMoves && !status; step++) {
    const current = st.players[st.turn];
    if (!current?.is_ai || current.left) break;
    const move = botMove(st, current.seat, strength);
    if (!move) break;
    const r = gamePlay(st, current.seat, false, move.action, move.body, awards);
    if (r?.error) break;
    moves.push({ seat: current.seat, name: playerName(current), action: move.action });
    if (r.status === 'ended' || st.game_over) status = 'ended';
  }
  return { moves, awards, status };
}

// Spieler uebernimmt Bot-Platz (oder Bot einen Menschen-Platz): Nur die
// Identitaet am Sitz wechselt, Figuren/Punkte/Zug/Wuerfel bleiben.
export function takeoverSeat(st, seat, user) {
  normalizeState(st);
  if (!isActive(st) || st.game_over) return null;
  const target = seat
    ? st.players.find((x) => x.seat === String(seat))
    : st.players.find((x) => x.is_ai && !x.left);
  if (!target || !target.is_ai || target.left) return null;
  if (st.players.some((x) => !x.is_ai && x.user_id != null && x.user_id === user.id)) return null;
  const replaced = target.display_name;
  target.is_ai = false;
  target.user_id = user.id;
  target.username = user.username ?? null;
  target.display_name = user.display_name ?? user.username ?? 'Spieler';
  delete target.left;
  st.message = `${target.display_name} hat den Platz von ${replaced} übernommen`;
  return { seat: target.seat, replaced_bot: replaced };
}
export function seatToBot(st, seat) {
  normalizeState(st);
  if (!isActive(st) || st.game_over) return null;
  const target = st.players.find((x) => x.seat === String(seat));
  if (!target || target.is_ai) return null;
  const used = new Set(st.players.filter((x) => x.is_ai).map((x) => x.display_name));
  const botName = BOT_NAMES.find((n) => !used.has(n)) || 'Bot Tim';
  const replaced = target.display_name || target.username;
  target.is_ai = true;
  target.user_id = null;
  target.username = null;
  target.display_name = botName;
  delete target.left;
  st.message = `${botName} (KI) spielt für ${replaced} weiter`;
  return { seat: target.seat, bot_name: botName };
}
