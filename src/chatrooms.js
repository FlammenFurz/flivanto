// Flivanto Snapshot 27 (KI1): Echte Text-Chaträume (Backend-Modul).
//
// Eigenständiges Modul, wird vom Koordinator in src/router.js eingehängt
// (Ziel: src/chatrooms.js). Es ändert keine bestehende Datei und legt
// seine Tabellen idempotent selbst an (CREATE TABLE IF NOT EXISTS),
// zusätzlich gibt es migration-snapshot27-chatraeume.sql.
//
// Regeln (wie im Rest der App):
// - Nur echt registrierte, E-Mail-verifizierte Nutzer, Alter 18-120
//   nach Europe/Berlin, nicht gesperrt/deaktiviert. Keine Testpersonen,
//   keine Fake-Nutzer, Identität nur aus der Server-Session.
// - Session-Cookie wie src/legacy.js: HTTPS nur __Host-flivanto_session,
//   lokales HTTP nur auf localhost flivanto_session; in der DB steht nur
//   der SHA-256-Hash (sessions.token_hash).
// - CSRF bei jeder Mutation (POST/DELETE): Header x-flivanto-csrf: 1
//   Pflicht, Origin (falls vorhanden) muss eigene Origin oder
//   env.APP_ORIGIN sein, Sec-Fetch-Site: cross-site wird abgelehnt.
// - Blockierte Nutzer (blocks-Tabelle): ihre Nachrichten werden für den
//   Blockierenden ausgeblendet (Polling-Lücken bei IDs sind normal).
// - Admins sind nicht öffentlich erkennbar: Antworten enthalten nie
//   globale Rollen/E-Mail/Stadt anderer Nutzer, nur die Raum-Rolle.
//
// API (alle Pfade unter /api/, Antworten immer JSON {ok:true,...} oder
// {ok:false,code,error}):
//   GET    chat-rooms?q=&mine=1&limit=&offset=        Räume listen/suchen
//   POST   chat-rooms {name,description?,max_members?} Raum erstellen (201)
//   GET    chat-rooms/:id                             Raum-Detail
//   DELETE chat-rooms/:id                             Raum löschen (Ersteller/Admin)
//   POST   chat-rooms/:id/join                        Beitreten (idempotent)
//   POST   chat-rooms/:id/leave                       Verlassen (Ersteller: 409)
//   GET    chat-rooms/:id/members?limit=&offset=      Teilnehmerliste (Mitglieder/Mod/Admin)
//   GET    chat-rooms/:id/messages?after_id=&before_id=&limit=
//                                                     Nachrichten/Polling (Mitglieder/Mod/Admin)
//   POST   chat-rooms/:id/messages {body,client_msg_id?}
//                                                     Senden (idempotent, 201/200 duplicate)
//   DELETE chat-rooms/:id/messages/:messageId         Nachricht löschen (soft, eigene/Mod/Admin)
//   POST   chat-rooms/:id/read {last_read_message_id} Lesestand setzen
//   POST   chat-rooms/:id/members/:userId/remove {ban?,reason?}
//                                                     Entfernen (Ersteller/Raum-Mod/Mod/Admin)
//   POST   chat-rooms/:id/members/:userId/ban {reason?}
//                                                     Sperren (auch ohne Mitgliedschaft)
//   POST   chat-rooms/:id/members/:userId/unban       Entsperren
//   POST   chat-rooms/:id/moderators/:userId          Raum-Moderator ernennen (Ersteller/Admin)
//   DELETE chat-rooms/:id/moderators/:userId          Raum-Moderator absetzen (Ersteller/Admin)
//   POST   chat-rooms/:id/report {reason,details?,message_id?,reported_user_id?}
//                                                     Raum/Nachricht/Nutzer melden
//   GET    chat-rooms/blocks                          Eigene Blockliste
//   POST   chat-rooms/blocks {target_user_id}         Nutzer blockieren
//   DELETE chat-rooms/blocks/:userId                  Blockierung aufheben
//
// Integration (Koordinator): in src/router.js z. B.
//   import { handleChatRooms } from './chatrooms.js';
//   if (path === 'chat-rooms' || path.startsWith('chat-rooms/'))
//     return handleChatRooms(request, env, path);
// handleChatRooms normalisiert den Pfad selbst (mit/ohne /api/-Präfix)
// und antwortet 404 für unbekannte chat-rooms-Routen.

const SESSION_COOKIE = '__Host-flivanto_session';
const MAX_BODY_BYTES = 16384;
const ROOM_NAME_MIN = 3, ROOM_NAME_MAX = 60;
const ROOM_DESC_MAX = 200;
const MESSAGE_MAX = 500;
const MAX_MEMBERS_CAP = 200, MAX_MEMBERS_MIN = 2;
const REPORT_REASONS = ['spam', 'harassment', 'fake_profile', 'underage_suspected', 'sexual_content', 'scam', 'other'];
const ROLES = ['user', 'moderator', 'admin', 'superadmin'];

// ---------- kleine Helfer (Muster wie src/legacy.js / src/app.js) ----------
function json(data, status = 200, extraHeaders = {}) {
  const headers = new Headers({
    'content-type': 'application/json; charset=utf-8',
    'cache-control': 'no-store',
    'x-content-type-options': 'nosniff',
  });
  for (const [k, v] of Object.entries(extraHeaders)) headers.set(k, v);
  return new Response(JSON.stringify(data), { status, headers });
}
const fail = (status, code, error, extra = {}) => json({ ok: false, code, error, ...extra }, status);

async function sha256(text) {
  const b = await crypto.subtle.digest('SHA-256', new TextEncoder().encode(text));
  return [...new Uint8Array(b)].map(x => x.toString(16).padStart(2, '0')).join('');
}
function cleanText(v, max) {
  if (typeof v !== 'string') return '';
  return v.replace(/[\u0000-\u0008\u000B-\u001F\u007F]/g, '').trim().slice(0, max);
}
// Wie cleanText, aber ohne Kürzen: für Längen-Validierung (ablehnen statt abschneiden).
function rawClean(v) {
  if (typeof v !== 'string') return null;
  return v.replace(/[\u0000-\u0008\u000B-\u001F\u007F]/g, '').trim();
}
const posInt = v => {
  const n = Number(v);
  return Number.isSafeInteger(n) && n >= 1 ? n : null;
};
function clampLimit(v, def, max) {
  const n = Number(v);
  if (!Number.isFinite(n) || n < 1) return def;
  return Math.min(Math.floor(n), max);
}
function clampOffset(v) {
  const n = Number(v);
  return Number.isFinite(n) && n > 0 ? Math.min(Math.floor(n), 100000) : 0;
}

// ---------- Alter 18-120 nach Europe/Berlin (identisch zu legacy.js) ----------
const isLeapYear = y => y % 4 === 0 && (y % 100 !== 0 || y % 400 === 0);
const daysInMonth = (y, m) => [31, isLeapYear(y) ? 29 : 28, 31, 30, 31, 30, 31, 31, 30, 31, 30, 31][m - 1] || 0;
function parseBirthdate(bd) {
  if (typeof bd !== 'string') return null;
  const m = /^(\d{4})-(\d{2})-(\d{2})$/.exec(bd);
  if (!m) return null;
  const year = +m[1], month = +m[2], day = +m[3];
  if (month < 1 || month > 12 || day < 1 || day > daysInMonth(year, month)) return null;
  return { year, month, day };
}
function berlinToday(now = new Date()) {
  const parts = {};
  new Intl.DateTimeFormat('de-DE', { timeZone: 'Europe/Berlin', year: 'numeric', month: '2-digit', day: '2-digit' })
    .formatToParts(now).forEach(p => { if (p.type !== 'literal') parts[p.type] = +p.value; });
  return parts;
}
function ageFromBirthdate(bd, now = new Date()) {
  const birth = parseBirthdate(bd);
  if (!birth) return null;
  const today = berlinToday(now);
  let age = today.year - birth.year;
  if (today.month < birth.month || (today.month === birth.month && today.day < birth.day)) age--;
  return age >= 0 && age <= 120 ? age : null;
}
const formatYmd = ({ year, month, day }) =>
  String(year).padStart(4, '0') + '-' + String(month).padStart(2, '0') + '-' + String(day).padStart(2, '0');
function shiftYearsClamped(ymd, years) {
  const year = ymd.year + years;
  return { year, month: ymd.month, day: Math.min(ymd.day, daysInMonth(year, ymd.month)) };
}
function addDaysYmd(ymd, days) {
  const d = new Date(0);
  d.setUTCHours(0, 0, 0, 0);
  d.setUTCFullYear(ymd.year, ymd.month - 1, ymd.day);
  d.setUTCDate(d.getUTCDate() + days);
  return { year: d.getUTCFullYear(), month: d.getUTCMonth() + 1, day: d.getUTCDate() };
}
// SQL-Gate für andere Nutzer (Ersteller/Absender/Teilnehmer): nur echte,
// E-Mail-verifizierte, nicht gesperrte/deaktivierte Nutzer mit Alter
// 18-120 nach Europe/Berlin. Alias ist eine feste Whitelist, interpoliert
// werden nur selbst erzeugte Kalenderdaten (kein User-Input).
function eligibleSql(alias) {
  if (!['u', 'cu', 'su', 'mu'].includes(alias)) throw new Error('eligibleSql: unbekannter Alias');
  const today = berlinToday();
  const earliest = formatYmd(addDaysYmd(shiftYearsClamped(today, -121), 1));
  const latest = formatYmd(shiftYearsClamped(today, -18));
  return `${alias}.email_verified_at IS NOT NULL AND COALESCE(${alias}.is_banned,0)=0
    AND ${alias}.deactivated_at IS NULL AND ${alias}.birthdate IS NOT NULL
    AND date(${alias}.birthdate)=${alias}.birthdate
    AND ${alias}.birthdate BETWEEN '${earliest}' AND '${latest}'`;
}

// ---------- Session / Auth (wie src/legacy.js) ----------
function cookieValue(request, name) {
  const raw = request.headers.get('cookie') || '';
  for (const part of raw.split(';')) {
    const i = part.indexOf('=');
    if (i > 0 && part.slice(0, i).trim() === name) return part.slice(i + 1).trim();
  }
  return null;
}
function sessionToken(request) {
  // HTTPS: nur __Host--Cookie (Subdomain könnte sonst ein unpräfixiertes
  // Cookie für die Parent-Domain setzen). Plain-Name nur lokales HTTP-Dev.
  let url;
  try { url = new URL(request.url); } catch (e) { return null; }
  if (url.protocol === 'https:') return cookieValue(request, SESSION_COOKIE);
  if (url.protocol === 'http:' && (url.hostname === 'localhost' || url.hostname === '127.0.0.1' || url.hostname === '[::1]'))
    return cookieValue(request, 'flivanto_session');
  return null;
}
function sessionClearCookie(url) {
  const name = url.protocol === 'https:' ? SESSION_COOKIE : 'flivanto_session';
  const secure = url.protocol === 'https:' ? '; Secure' : '';
  return `${name}=; HttpOnly${secure}; SameSite=Lax; Path=/; Max-Age=0`;
}
const isMainAdmin = u => !!u && (u.is_main_admin === 1 || u.is_main_admin === true ||
  (typeof u.username === 'string' && u.username.toLowerCase() === 'mrflammenfurz' && !!u.is_admin));
function effectiveRole(u) {
  if (isMainAdmin(u)) return 'superadmin';
  if (u && ROLES.includes(u.role)) return u.role;
  return u && u.is_admin ? 'admin' : 'user';
}
const roleRank = role => Math.max(0, ROLES.indexOf(role));

async function getSessionUser(request, env) {
  const token = sessionToken(request);
  if (!token) return null;
  const tokenHash = await sha256(token);
  let user = null;
  try {
    user = await env.DB.prepare(
      `SELECT u.id,u.username,u.display_name,u.avatar_url,u.is_admin,u.is_banned,
              u.email_verified_at,u.birthdate,u.role,u.is_main_admin,u.deactivated_at
         FROM sessions s JOIN users u ON u.id=s.user_id
        WHERE s.token_hash=? AND s.expires_at>datetime('now')`).bind(tokenHash).first();
  } catch (e) {
    // Altbestand ohne role/is_main_admin/deactivated_at-Spalten.
    try {
      user = await env.DB.prepare(
        `SELECT u.id,u.username,u.display_name,u.avatar_url,u.is_admin,u.is_banned,
                u.email_verified_at,u.birthdate,NULL AS role,NULL AS is_main_admin,NULL AS deactivated_at
           FROM sessions s JOIN users u ON u.id=s.user_id
          WHERE s.token_hash=? AND s.expires_at>datetime('now')`).bind(tokenHash).first();
    } catch (e2) {
      user = await env.DB.prepare(
        `SELECT u.id,u.username,u.display_name,u.avatar_url,u.is_admin,u.is_banned,
                u.email_verified_at,NULL AS birthdate,NULL AS role,NULL AS is_main_admin,NULL AS deactivated_at
           FROM sessions s JOIN users u ON u.id=s.user_id
          WHERE s.token_hash=? AND s.expires_at>datetime('now')`).bind(tokenHash).first();
    }
  }
  if (!user) return null;
  if (user.is_banned || !user.email_verified_at || user.deactivated_at)
    await env.DB.prepare('DELETE FROM sessions WHERE token_hash=?').bind(tokenHash).run().catch(() => {});
  return user;
}

// Nur registrierte, E-Mail-verifizierte Erwachsene (18-120, Berlin).
async function requireAdult(request, env) {
  const user = await getSessionUser(request, env);
  if (!user) return { error: fail(401, 'login_required', 'Bitte zuerst anmelden') };
  if (user.is_banned) return { error: fail(403, 'account_banned', 'Dieses Konto ist gesperrt') };
  if (!user.email_verified_at)
    return { error: fail(403, 'email_not_verified', 'Bitte bestätige zuerst deine E-Mail-Adresse.') };
  if (user.deactivated_at) return { error: fail(403, 'deactivated', 'Dieses Konto ist deaktiviert.') };
  const age = ageFromBirthdate(user.birthdate);
  if (age === null || age < 18) {
    // Fail-closed wie legacy.js requireAdult: Session widerrufen,
    // Cookie löschen, statt sie als Zombie weiterleben zu lassen.
    try {
      const token = sessionToken(request);
      if (token) await env.DB.prepare('DELETE FROM sessions WHERE token_hash=?').bind(await sha256(token)).run();
    } catch (e) { /* Ablehnung bleibt bestehen */ }
    return {
      error: json(
        { ok: false, code: 'age_not_eligible', error: 'Flivanto ist nur für Personen von 18 bis 120 Jahren. Mit diesem Konto ist keine Anmeldung möglich.' },
        403, { 'set-cookie': sessionClearCookie(new URL(request.url)) }),
    };
  }
  return { user };
}

// ---------- CSRF (Header + Origin + Sec-Fetch-Site) ----------
function csrfOk(request, env) {
  if (request.headers.get('x-flivanto-csrf') !== '1') return false;
  if (request.headers.get('sec-fetch-site') === 'cross-site') return false;
  const origin = request.headers.get('origin');
  if (!origin) return true;
  const allowed = new Set([new URL(request.url).origin]);
  if (env.APP_ORIGIN) allowed.add(String(env.APP_ORIGIN).replace(/\/$/, ''));
  return allowed.has(origin.replace(/\/$/, ''));
}

async function readBody(request) {
  const len = Number(request.headers.get('content-length') || 0);
  if (len > MAX_BODY_BYTES) return { error: fail(413, 'body_too_large', 'Anfrage zu groß.') };
  const text = await request.text();
  if (text.length > MAX_BODY_BYTES) return { error: fail(413, 'body_too_large', 'Anfrage zu groß.') };
  if (!text) return { body: {} };
  try {
    const body = JSON.parse(text);
    if (!body || typeof body !== 'object' || Array.isArray(body))
      return { error: fail(400, 'invalid_json', 'Ungültige Anfrage.') };
    return { body };
  } catch (e) {
    return { error: fail(400, 'invalid_json', 'Ungültige Anfrage.') };
  }
}

// ---------- Tabellen (idempotent, wie Migration/Schema-Snippet) ----------
let tablesReady = false;
async function ensureChatRoomTables(env) {
  if (tablesReady) return;
  const stmts = [
    `CREATE TABLE IF NOT EXISTS chat_rooms (
       id INTEGER PRIMARY KEY AUTOINCREMENT,
       creator_id INTEGER NOT NULL REFERENCES users(id) ON DELETE CASCADE,
       name TEXT NOT NULL CHECK(length(trim(name)) BETWEEN 3 AND 60),
       description TEXT NOT NULL DEFAULT '' CHECK(length(description)<=200),
       max_members INTEGER NOT NULL DEFAULT 200 CHECK(max_members BETWEEN 2 AND 200),
       last_message_at TEXT,
       created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP,
       updated_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP)`,
    `CREATE INDEX IF NOT EXISTS idx_chat_rooms_last_message ON chat_rooms(last_message_at DESC,id DESC)`,
    `CREATE INDEX IF NOT EXISTS idx_chat_rooms_creator ON chat_rooms(creator_id,id DESC)`,
    `CREATE TABLE IF NOT EXISTS chat_room_members (
       room_id INTEGER NOT NULL REFERENCES chat_rooms(id) ON DELETE CASCADE,
       user_id INTEGER NOT NULL REFERENCES users(id) ON DELETE CASCADE,
       role TEXT NOT NULL DEFAULT 'member' CHECK(role IN ('creator','moderator','member')),
       last_read_message_id INTEGER NOT NULL DEFAULT 0,
       joined_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP,
       PRIMARY KEY(room_id,user_id))`,
    `CREATE INDEX IF NOT EXISTS idx_chat_room_members_user ON chat_room_members(user_id,room_id)`,
    `CREATE TABLE IF NOT EXISTS chat_room_bans (
       room_id INTEGER NOT NULL REFERENCES chat_rooms(id) ON DELETE CASCADE,
       user_id INTEGER NOT NULL REFERENCES users(id) ON DELETE CASCADE,
       banned_by INTEGER NOT NULL REFERENCES users(id) ON DELETE CASCADE,
       reason TEXT CHECK(reason IS NULL OR length(reason)<=200),
       created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP,
       PRIMARY KEY(room_id,user_id))`,
    `CREATE TABLE IF NOT EXISTS chat_room_messages (
       id INTEGER PRIMARY KEY AUTOINCREMENT,
       room_id INTEGER NOT NULL REFERENCES chat_rooms(id) ON DELETE CASCADE,
       sender_id INTEGER NOT NULL REFERENCES users(id) ON DELETE CASCADE,
       body TEXT NOT NULL CHECK((deleted_at IS NULL AND length(body) BETWEEN 1 AND 500)
         OR (deleted_at IS NOT NULL AND length(body)<=500)),
       client_msg_id TEXT CHECK(client_msg_id IS NULL OR length(client_msg_id) BETWEEN 1 AND 64),
       deleted_at TEXT,
       deleted_by INTEGER REFERENCES users(id) ON DELETE SET NULL,
       created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP)`,
    `CREATE INDEX IF NOT EXISTS idx_chat_room_messages_room ON chat_room_messages(room_id,id)`,
    `CREATE UNIQUE INDEX IF NOT EXISTS idx_chat_room_msg_client
       ON chat_room_messages(room_id,sender_id,client_msg_id) WHERE client_msg_id IS NOT NULL`,
    // Eigene Meldetabelle statt reports.context zu erweitern: reports hat
    // CHECK(context IN ('dating','chat','profile')), ein Umbau der
    // Bestandstabelle wäre nötig. Hier mit Raum-/Nachrichten-Bezug.
    `CREATE TABLE IF NOT EXISTS chat_room_reports (
       id INTEGER PRIMARY KEY AUTOINCREMENT,
       reporter_id INTEGER NOT NULL REFERENCES users(id) ON DELETE CASCADE,
       room_id INTEGER NOT NULL REFERENCES chat_rooms(id) ON DELETE CASCADE,
       reported_user_id INTEGER REFERENCES users(id) ON DELETE SET NULL,
       message_id INTEGER REFERENCES chat_room_messages(id) ON DELETE SET NULL,
       reason TEXT NOT NULL CHECK(reason IN ('spam','harassment','fake_profile','underage_suspected','sexual_content','scam','other')),
       details TEXT CHECK(details IS NULL OR length(details)<=500),
       status TEXT NOT NULL DEFAULT 'open' CHECK(status IN ('open','reviewing','actioned','dismissed')),
       created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP,
       resolved_at TEXT,
       resolved_by INTEGER REFERENCES users(id) ON DELETE SET NULL)`,
    `CREATE INDEX IF NOT EXISTS idx_chat_room_reports_status ON chat_room_reports(status,created_at)`,
    `CREATE INDEX IF NOT EXISTS idx_chat_room_reports_room ON chat_room_reports(room_id,id DESC)`,
    // Dedupe: pro Melder/Raum/Ziel/Nachricht nur eine offene Meldung.
    `CREATE UNIQUE INDEX IF NOT EXISTS idx_chat_room_reports_open_dedupe
       ON chat_room_reports(reporter_id,room_id,COALESCE(reported_user_id,0),COALESCE(message_id,0))
       WHERE status IN ('open','reviewing')`,
    // Bestehende Tabellen nur sicherstellen (Definitionen wie schema.sql).
    `CREATE TABLE IF NOT EXISTS blocks (
       blocker_id INTEGER NOT NULL REFERENCES users(id) ON DELETE CASCADE,
       blocked_id INTEGER NOT NULL REFERENCES users(id) ON DELETE CASCADE,
       created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP,
       PRIMARY KEY(blocker_id,blocked_id), CHECK(blocker_id<>blocked_id))`,
    `CREATE TABLE IF NOT EXISTS rate_limits (
       bucket TEXT NOT NULL, window_start INTEGER NOT NULL,
       count INTEGER NOT NULL DEFAULT 0, PRIMARY KEY(bucket,window_start))`,
    `CREATE TABLE IF NOT EXISTS sessions (
       id INTEGER PRIMARY KEY AUTOINCREMENT,
       user_id INTEGER NOT NULL REFERENCES users(id) ON DELETE CASCADE,
       token_hash TEXT NOT NULL UNIQUE, expires_at TEXT NOT NULL,
       created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP)`,
  ];
  for (const sql of stmts) await env.DB.prepare(sql).run();
  tablesReady = true;
}

// ---------- Rate-Limits (rate_limits-Tabelle, festes Zeitfenster) ----------
// Günstig: ein Upsert pro Aktion; alte Fenster des Buckets werden im
// selben Aufruf über den PK (bucket,window_start) weggeräumt.
async function rateLimit(env, userId, action, limit, windowSec) {
  const nowSec = Math.floor(Date.now() / 1000);
  const windowStart = Math.floor(nowSec / windowSec) * windowSec;
  const bucket = `chatroom:${action}:${userId}:${windowSec}`;
  const row = await env.DB.prepare(
    `INSERT INTO rate_limits (bucket,window_start,count) VALUES (?,?,1)
     ON CONFLICT(bucket,window_start) DO UPDATE SET count=count+1
     RETURNING count`).bind(bucket, windowStart).first();
  await env.DB.prepare('DELETE FROM rate_limits WHERE bucket=? AND window_start<?')
    .bind(bucket, windowStart - 2 * 86400).run().catch(() => {});
  if (row && row.count <= limit) return null;
  return fail(429, 'rate_limited', 'Zu viele Anfragen. Bitte kurz warten.',
    { retry_after_seconds: Math.max(1, windowStart + windowSec - nowSec) });
}

// ---------- Ansichten / Laden ----------
function roomView(r, meId) {
  return {
    id: r.id,
    name: r.name,
    description: r.description || '',
    max_members: r.max_members,
    member_count: Number(r.member_count || 0),
    creator: { id: r.creator_id, username: r.creator_username, display_name: r.creator_display_name },
    is_creator: r.creator_id === meId,
    joined: !!r.my_role,
    my_role: r.my_role || null,
    unread_count: Number(r.unread_count || 0),
    last_message_at: r.last_message_at || null,
    created_at: r.created_at,
  };
}
const ROOM_SELECT = `
  SELECT r.id,r.creator_id,r.name,r.description,r.max_members,r.last_message_at,r.created_at,
         cu.username AS creator_username,cu.display_name AS creator_display_name,
         (SELECT COUNT(*) FROM chat_room_members m JOIN users mu ON mu.id=m.user_id
           WHERE m.room_id=r.id AND ${'ELIGIBLE_MU'}) AS member_count,
         (SELECT m.role FROM chat_room_members m WHERE m.room_id=r.id AND m.user_id=?) AS my_role,
         (SELECT COUNT(*) FROM chat_room_messages msg
            JOIN chat_room_members mm ON mm.room_id=r.id AND mm.user_id=?
           WHERE msg.room_id=r.id AND msg.id>mm.last_read_message_id
             AND msg.sender_id<>? AND msg.deleted_at IS NULL
             AND NOT EXISTS (SELECT 1 FROM blocks b WHERE b.blocker_id=? AND b.blocked_id=msg.sender_id)
         ) AS unread_count
    FROM chat_rooms r JOIN users cu ON cu.id=r.creator_id`;

async function loadRoom(env, roomId, meId) {
  const sql = ROOM_SELECT.replace('ELIGIBLE_MU', eligibleSql('mu')) +
    ` WHERE r.id=? AND (${eligibleSql('cu')} OR r.creator_id=?)`;
  return env.DB.prepare(sql).bind(meId, meId, meId, meId, roomId, meId).first();
}
async function myMembership(env, roomId, userId) {
  return env.DB.prepare('SELECT role,last_read_message_id,joined_at FROM chat_room_members WHERE room_id=? AND user_id=?')
    .bind(roomId, userId).first();
}
async function isRoomBanned(env, roomId, userId) {
  const row = await env.DB.prepare('SELECT 1 AS x FROM chat_room_bans WHERE room_id=? AND user_id=?')
    .bind(roomId, userId).first();
  return !!row;
}
// Darf der Akteur Teilnehmer entfernen/sperren/Nachrichten löschen?
// Ersteller, Raum-Moderator, globaler Moderator/Admin. Raum-Moderatoren
// und globale Moderatoren dürfen keine Moderatoren/Ersteller anfassen,
// das bleibt Ersteller/Admin vorbehalten (siehe remove/ban unten).
function actorPower(me, room, membership) {
  const globalRank = roleRank(effectiveRole(me));
  const isCreator = room.creator_id === me.id;
  const isRoomMod = !!membership && membership.role === 'moderator';
  return {
    isCreator,
    isAdmin: globalRank >= roleRank('admin'),
    isGlobalMod: globalRank >= roleRank('moderator'),
    isRoomMod,
    canModerate: isCreator || isRoomMod || globalRank >= roleRank('moderator'),
    canManageMods: isCreator || globalRank >= roleRank('admin'),
  };
}

// ---------- Handler ----------
export async function handleChatRooms(request, env, path) {
  if (!env || !env.DB) return fail(503, 'db_unavailable', 'Datenbank nicht verfügbar.');
  const url = new URL(request.url);
  let p = typeof path === 'string' && path ? path : url.pathname;
  p = p.split('?')[0].replace(/^\/+/, '').replace(/^api\//, '').replace(/\/+$/, '');
  if (p !== 'chat-rooms' && !p.startsWith('chat-rooms/'))
    return fail(404, 'not_found', 'Route nicht gefunden');
  const rest = p === 'chat-rooms' ? '' : p.slice('chat-rooms/'.length);
  const seg = rest ? rest.split('/') : [];
  const method = request.method.toUpperCase();

  if (method !== 'GET' && method !== 'POST' && method !== 'DELETE')
    return fail(405, 'method_not_allowed', 'Methode nicht erlaubt.');
  if (method !== 'GET' && !csrfOk(request, env))
    return fail(403, 'csrf', 'Anfrage abgelehnt. Bitte App neu laden.');

  await ensureChatRoomTables(env);
  const auth = await requireAdult(request, env);
  if (auth.error) return auth.error;
  const me = auth.user;

  // ----- Blockliste (vor :id-Routen, 'blocks' ist keine Zahl) -----
  if (seg[0] === 'blocks') {
    if (method === 'GET' && seg.length === 1) {
      const { results } = await env.DB.prepare(
        `SELECT u.id,u.username,u.display_name,u.avatar_url,b.created_at AS blocked_at
           FROM blocks b JOIN users u ON u.id=b.blocked_id
          WHERE b.blocker_id=? AND ${eligibleSql('u')}
          ORDER BY b.created_at DESC LIMIT 200`).bind(me.id).all();
      return json({ ok: true, blocks: results || [] });
    }
    if (method === 'POST' && seg.length === 1) {
      const rl = await rateLimit(env, me.id, 'block', 20, 60);
      if (rl) return rl;
      const { body, error } = await readBody(request);
      if (error) return error;
      const targetId = posInt(body.target_user_id);
      if (!targetId || targetId === me.id) return fail(400, 'invalid_user', 'Ungültiger Nutzer');
      const target = await env.DB.prepare(
        `SELECT u.id FROM users u WHERE u.id=? AND ${eligibleSql('u')}`).bind(targetId).first();
      if (!target) return fail(404, 'user_not_found', 'Nutzer nicht gefunden');
      // Nur blocks-Zeile: kein Unmatch/Unfollow wie beim Dating-Block,
      // beide bleiben ggf. im Raum, Nachrichten werden ausgeblendet.
      await env.DB.prepare('INSERT OR IGNORE INTO blocks (blocker_id,blocked_id) VALUES (?,?)')
        .bind(me.id, targetId).run();
      return json({ ok: true, blocked_user_id: targetId });
    }
    if (method === 'DELETE' && seg.length === 2) {
      const targetId = posInt(seg[1]);
      if (!targetId) return fail(400, 'invalid_user', 'Ungültiger Nutzer');
      await env.DB.prepare('DELETE FROM blocks WHERE blocker_id=? AND blocked_id=?')
        .bind(me.id, targetId).run();
      return json({ ok: true, unblocked_user_id: targetId });
    }
    return fail(404, 'not_found', 'Route nicht gefunden');
  }

  // ----- Raumliste / Raum erstellen -----
  if (seg.length === 0) {
    if (method === 'GET') {
      const limit = clampLimit(url.searchParams.get('limit'), 50, 100);
      const offset = clampOffset(url.searchParams.get('offset'));
      const mine = url.searchParams.get('mine') === '1';
      const q = cleanText(url.searchParams.get('q') || '', 60);
      const like = q ? '%' + q.replace(/[\\%_]/g, c => '\\' + c) + '%' : null;
      const sql = ROOM_SELECT.replace('ELIGIBLE_MU', eligibleSql('mu')) + `
        WHERE (${eligibleSql('cu')} OR r.creator_id=?)
          AND NOT EXISTS (SELECT 1 FROM chat_room_bans bn WHERE bn.room_id=r.id AND bn.user_id=?)
          ${mine ? 'AND EXISTS (SELECT 1 FROM chat_room_members mm WHERE mm.room_id=r.id AND mm.user_id=?)' : ''}
          ${like ? "AND (r.name LIKE ? ESCAPE '\\' OR r.description LIKE ? ESCAPE '\\')" : ''}
        ORDER BY COALESCE(r.last_message_at,r.created_at) DESC, r.id DESC
        LIMIT ? OFFSET ?`;
      const binds = [me.id, me.id, me.id, me.id, me.id, me.id];
      if (mine) binds.push(me.id);
      if (like) binds.push(like, like);
      binds.push(limit, offset);
      const { results } = await env.DB.prepare(sql).bind(...binds).all();
      return json({ ok: true, rooms: (results || []).map(r => roomView(r, me.id)) });
    }
    if (method === 'POST') {
      const { body, error } = await readBody(request);
      if (error) return error;
      const name = rawClean(body.name);
      if (!name || name.length < ROOM_NAME_MIN || name.length > ROOM_NAME_MAX)
        return fail(400, 'invalid_name', `Raumname: ${ROOM_NAME_MIN} bis ${ROOM_NAME_MAX} Zeichen.`);
      const description = body.description === undefined || body.description === null
        ? '' : rawClean(body.description);
      if (description === null || description.length > ROOM_DESC_MAX)
        return fail(400, 'invalid_description', `Beschreibung: maximal ${ROOM_DESC_MAX} Zeichen.`);
      let maxMembers = MAX_MEMBERS_CAP;
      if (body.max_members !== undefined && body.max_members !== null) {
        maxMembers = Number(body.max_members);
        if (!Number.isInteger(maxMembers) || maxMembers < MAX_MEMBERS_MIN || maxMembers > MAX_MEMBERS_CAP)
          return fail(400, 'invalid_max_members', `Maximal ${MAX_MEMBERS_CAP} Mitglieder (mindestens ${MAX_MEMBERS_MIN}).`);
      }
      // Rate-Limit erst nach der Validierung (Tippfehler zählen nicht),
      // aber vor dem Insert.
      const rl = (await rateLimit(env, me.id, 'create', 2, 60)) ||
                 (await rateLimit(env, me.id, 'create_day', 10, 86400));
      if (rl) return rl;
      // Raum anlegen, Ersteller-Mitgliedschaft direkt danach; schlägt sie
      // fehl, wird der Raum wieder entfernt (kein verwaister Raum).
      const roomIdRow = await env.DB.prepare(
        'INSERT INTO chat_rooms (creator_id,name,description,max_members) VALUES (?,?,?,?) RETURNING id')
        .bind(me.id, name, description, maxMembers).first();
      try {
        await env.DB.prepare(
          "INSERT INTO chat_room_members (room_id,user_id,role) VALUES (?,?,'creator')")
          .bind(roomIdRow.id, me.id).run();
      } catch (e) {
        await env.DB.prepare('DELETE FROM chat_rooms WHERE id=?').bind(roomIdRow.id).run().catch(() => {});
        throw e;
      }
      const room = await loadRoom(env, roomIdRow.id, me.id);
      return json({ ok: true, room: roomView(room, me.id) }, 201);
    }
    return fail(404, 'not_found', 'Route nicht gefunden');
  }

  // ----- Alles ab hier: /chat-rooms/:id/... -----
  const roomId = posInt(seg[0]);
  if (!roomId) return fail(404, 'not_found', 'Route nicht gefunden');
  const room = await loadRoom(env, roomId, me.id);
  const membership = room ? await myMembership(env, roomId, me.id) : null;
  const power = room ? actorPower(me, room, membership) : null;

  if (seg.length === 1) {
    if (method === 'GET') {
      if (!room) return fail(404, 'room_not_found', 'Raum nicht gefunden');
      if (!membership && !power.canModerate && await isRoomBanned(env, roomId, me.id))
        return fail(403, 'room_banned', 'Du bist in diesem Raum gesperrt.');
      return json({ ok: true, room: roomView(room, me.id) });
    }
    if (method === 'DELETE') {
      if (!room) return fail(404, 'room_not_found', 'Raum nicht gefunden');
      // Nur Ersteller oder Admin (kein Moderator, kein Raum-Mod).
      if (!power.isCreator && !power.isAdmin)
        return fail(403, 'forbidden', 'Nur der Ersteller oder ein Admin kann den Raum löschen.');
      const rl = await rateLimit(env, me.id, 'delete_room', 10, 60);
      if (rl) return rl;
      // CASCADE entfernt Mitglieder/Nachrichten/Sperren/Meldungen.
      await env.DB.prepare('DELETE FROM chat_rooms WHERE id=?').bind(roomId).run();
      return json({ ok: true, deleted_room_id: roomId });
    }
    return fail(404, 'not_found', 'Route nicht gefunden');
  }

  if (!room) return fail(404, 'room_not_found', 'Raum nicht gefunden');
  const action = seg[1];

  // ----- Beitreten / Verlassen -----
  if (method === 'POST' && action === 'join' && seg.length === 2) {
    if (membership) return json({ ok: true, already_member: true, room: roomView(room, me.id) });
    const rl = await rateLimit(env, me.id, 'join', 30, 60);
    if (rl) return rl;
    // Atomar: kein Beitritt bei Sperre oder vollem Raum, kein Race
    // zwischen Kapazitätsprüfung und Insert (ein Statement).
    const r = await env.DB.prepare(
      `INSERT OR IGNORE INTO chat_room_members (room_id,user_id,role)
       SELECT ?,?,'member'
        WHERE EXISTS (SELECT 1 FROM chat_rooms WHERE id=?)
          AND NOT EXISTS (SELECT 1 FROM chat_room_bans WHERE room_id=? AND user_id=?)
          AND (SELECT COUNT(*) FROM chat_room_members WHERE room_id=?)
              < (SELECT max_members FROM chat_rooms WHERE id=?)`)
      .bind(roomId, me.id, roomId, roomId, me.id, roomId, roomId).run();
    if (!r.meta || !r.meta.changes) {
      if (await isRoomBanned(env, roomId, me.id))
        return fail(403, 'room_banned', 'Du bist in diesem Raum gesperrt.');
      const again = await myMembership(env, roomId, me.id);
      if (again) return json({ ok: true, already_member: true, room: roomView(await loadRoom(env, roomId, me.id), me.id) });
      return fail(409, 'room_full', 'Dieser Raum ist voll.');
    }
    return json({ ok: true, joined: true, room: roomView(await loadRoom(env, roomId, me.id), me.id) });
  }
  if (method === 'POST' && action === 'leave' && seg.length === 2) {
    if (!membership) return fail(409, 'not_member', 'Du bist nicht in diesem Raum.');
    if (power.isCreator)
      return fail(409, 'creator_must_delete', 'Als Ersteller kannst du den Raum nur löschen, nicht verlassen.');
    await env.DB.prepare('DELETE FROM chat_room_members WHERE room_id=? AND user_id=?')
      .bind(roomId, me.id).run();
    return json({ ok: true, left_room_id: roomId });
  }

  // ----- Teilnehmerliste -----
  if (method === 'GET' && action === 'members' && seg.length === 2) {
    if (!membership && !power.canModerate)
      return fail(403, 'not_member', 'Nur Teilnehmer sehen die Teilnehmerliste.');
    const limit = clampLimit(url.searchParams.get('limit'), 100, 200);
    const offset = clampOffset(url.searchParams.get('offset'));
    const { results } = await env.DB.prepare(
      `SELECT u.id AS user_id,u.username,u.display_name,u.avatar_url,m.role,m.joined_at,
              EXISTS(SELECT 1 FROM blocks b WHERE b.blocker_id=? AND b.blocked_id=u.id) AS blocked_by_me
         FROM chat_room_members m JOIN users u ON u.id=m.user_id
        WHERE m.room_id=? AND (${eligibleSql('u')} OR u.id=?)
        ORDER BY CASE m.role WHEN 'creator' THEN 0 WHEN 'moderator' THEN 1 ELSE 2 END,
                 m.joined_at ASC, u.id ASC
        LIMIT ? OFFSET ?`).bind(me.id, roomId, me.id, limit, offset).all();
    const members = (results || []).map(m => ({
      user_id: m.user_id, username: m.username, display_name: m.display_name,
      avatar_url: m.avatar_url || null, role: m.role, joined_at: m.joined_at,
      is_me: m.user_id === me.id, blocked_by_me: !!m.blocked_by_me,
    }));
    return json({ ok: true, members, member_count: room.member_count });
  }

  // ----- Nachrichten: Polling / Senden / Löschen / Lesestand -----
  if (action === 'messages') {
    if (method === 'GET' && seg.length === 2) {
      if (!membership && !power.canModerate)
        return fail(403, 'not_member', 'Nur Teilnehmer sehen die Nachrichten.');
      const limit = clampLimit(url.searchParams.get('limit'), 50, 100);
      const afterId = url.searchParams.get('after_id') === null ? null : posInt(url.searchParams.get('after_id'));
      const beforeId = url.searchParams.get('before_id') === null ? null : posInt(url.searchParams.get('before_id'));
      if (url.searchParams.get('after_id') !== null && afterId === null && url.searchParams.get('after_id') !== '0')
        return fail(400, 'invalid_after_id', 'Ungültige after_id.');
      // after_id=0 = von Anfang an (Polling-Start ohne Historie-Fenster).
      const after = url.searchParams.get('after_id') === '0' ? 0 : afterId;
      const base = `
        SELECT msg.id,msg.sender_id,msg.body,msg.client_msg_id,msg.deleted_at,msg.created_at,
               su.username AS sender_username,su.display_name AS sender_display_name,
               su.avatar_url AS sender_avatar_url
          FROM chat_room_messages msg JOIN users su ON su.id=msg.sender_id
         WHERE msg.room_id=?
           AND (${eligibleSql('su')} OR msg.sender_id=?)
           AND NOT EXISTS (SELECT 1 FROM blocks b WHERE b.blocker_id=? AND b.blocked_id=msg.sender_id)`;
      let rows;
      if (after !== null) {
        // Polling: alles Neue nach after_id, aufsteigend.
        const { results } = await env.DB.prepare(base + ' AND msg.id>? ORDER BY msg.id ASC LIMIT ?')
          .bind(roomId, me.id, me.id, after, limit + 1).all();
        rows = results || [];
      } else {
        // Start/Historie: neuestes Fenster (ggf. vor before_id), dann umdrehen.
        const { results } = await env.DB.prepare(
          base + (beforeId ? ' AND msg.id<?' : '') + ' ORDER BY msg.id DESC LIMIT ?')
          .bind(...(beforeId ? [roomId, me.id, me.id, beforeId, limit + 1] : [roomId, me.id, me.id, limit + 1])).all();
        rows = (results || []).reverse();
      }
      const hasMore = rows.length > limit;
      if (hasMore) rows = after !== null ? rows.slice(0, limit) : rows.slice(rows.length - limit);
      const messages = rows.map(m => ({
        id: m.id,
        sender: {
          id: m.sender_id, username: m.sender_username,
          display_name: m.sender_display_name, avatar_url: m.sender_avatar_url || null,
        },
        mine: m.sender_id === me.id,
        body: m.deleted_at ? null : m.body,
        deleted: !!m.deleted_at,
        client_msg_id: m.sender_id === me.id ? m.client_msg_id : undefined,
        created_at: m.created_at,
      }));
      return json({
        ok: true, messages, has_more: hasMore,
        next_after_id: messages.length ? messages[messages.length - 1].id : (after || 0),
      });
    }
    if (method === 'POST' && seg.length === 2) {
      if (!membership) return fail(403, 'not_member', 'Nur Teilnehmer können schreiben.');
      const { body, error } = await readBody(request);
      if (error) return error;
      const text = rawClean(body.body);
      if (!text || text.length > MESSAGE_MAX)
        return fail(400, 'invalid_message', `Nachricht: 1 bis ${MESSAGE_MAX} Zeichen.`);
      let clientMsgId = null;
      if (body.client_msg_id !== undefined && body.client_msg_id !== null && body.client_msg_id !== '') {
        if (typeof body.client_msg_id !== 'string' ||
            !/^[A-Za-z0-9._:-]{1,64}$/.test(body.client_msg_id))
          return fail(400, 'invalid_client_msg_id', 'Ungültige client_msg_id.');
        clientMsgId = body.client_msg_id;
        const dup = await env.DB.prepare(
          'SELECT id,created_at FROM chat_room_messages WHERE room_id=? AND sender_id=? AND client_msg_id=?')
          .bind(roomId, me.id, clientMsgId).first();
        if (dup) return json({ ok: true, id: dup.id, duplicate: true, created_at: dup.created_at });
      }
      const rl = (await rateLimit(env, me.id, 'message', 30, 60)) ||
                 (await rateLimit(env, me.id, 'message_day', 1000, 86400));
      if (rl) return rl;
      // Insert nur mit noch bestehender Mitgliedschaft (Kick-Race-sicher).
      const r = await env.DB.prepare(
        `INSERT OR IGNORE INTO chat_room_messages (room_id,sender_id,body,client_msg_id)
         SELECT ?,?,?,?
          WHERE EXISTS (SELECT 1 FROM chat_room_members WHERE room_id=? AND user_id=?)`)
        .bind(roomId, me.id, text, clientMsgId, roomId, me.id).run();
      if (!r.meta || !r.meta.changes) {
        if (clientMsgId) {
          const dup = await env.DB.prepare(
            'SELECT id,created_at FROM chat_room_messages WHERE room_id=? AND sender_id=? AND client_msg_id=?')
            .bind(roomId, me.id, clientMsgId).first();
          if (dup) return json({ ok: true, id: dup.id, duplicate: true, created_at: dup.created_at });
        }
        return fail(403, 'not_member', 'Nur Teilnehmer können schreiben.');
      }
      const id = r.meta.last_row_id;
      await env.DB.prepare(
        'UPDATE chat_rooms SET last_message_at=CURRENT_TIMESTAMP,updated_at=CURRENT_TIMESTAMP WHERE id=?')
        .bind(roomId).run();
      const saved = await env.DB.prepare('SELECT created_at FROM chat_room_messages WHERE id=?')
        .bind(id).first();
      return json({ ok: true, id, duplicate: false, created_at: saved ? saved.created_at : null }, 201);
    }
    if (method === 'DELETE' && seg.length === 3) {
      const messageId = posInt(seg[2]);
      if (!messageId) return fail(404, 'message_not_found', 'Nachricht nicht gefunden');
      const msg = await env.DB.prepare(
        'SELECT id,sender_id,deleted_at FROM chat_room_messages WHERE id=? AND room_id=?')
        .bind(messageId, roomId).first();
      if (!msg) return fail(404, 'message_not_found', 'Nachricht nicht gefunden');
      if (msg.sender_id !== me.id && !power.canModerate)
        return fail(403, 'forbidden', 'Diese Nachricht darfst du nicht löschen.');
      if (!msg.deleted_at) {
        // Soft-Delete: Polling-Clients sehen deleted:true und entfernen sie;
        // Meldungen behalten ihren Nachrichten-Bezug.
        await env.DB.prepare(
          "UPDATE chat_room_messages SET body='',deleted_at=CURRENT_TIMESTAMP,deleted_by=? WHERE id=? AND deleted_at IS NULL")
          .bind(me.id, messageId).run();
      }
      return json({ ok: true, deleted_message_id: messageId });
    }
    return fail(404, 'not_found', 'Route nicht gefunden');
  }
  if (method === 'POST' && action === 'read' && seg.length === 2) {
    if (!membership) return fail(403, 'not_member', 'Nur Teilnehmer können den Lesestand setzen.');
    const { body, error } = await readBody(request);
    if (error) return error;
    const lastRead = Number(body.last_read_message_id);
    if (!Number.isSafeInteger(lastRead) || lastRead < 0)
      return fail(400, 'invalid_last_read', 'Ungültige last_read_message_id.');
    // Nur vorwärts, nie über die neueste Nachricht des Raums hinaus.
    await env.DB.prepare(
      `UPDATE chat_room_members
          SET last_read_message_id=MIN(MAX(last_read_message_id,?),
              COALESCE((SELECT MAX(id) FROM chat_room_messages WHERE room_id=?),0))
        WHERE room_id=? AND user_id=?`).bind(lastRead, roomId, roomId, me.id).run();
    const updated = await myMembership(env, roomId, me.id);
    return json({ ok: true, last_read_message_id: updated ? updated.last_read_message_id : lastRead });
  }

  // ----- Moderation: entfernen / sperren / entsperren -----
  if (method === 'POST' && action === 'members' && seg.length === 4 &&
      ['remove', 'ban', 'unban'].includes(seg[3])) {
    const targetId = posInt(seg[2]);
    if (!targetId) return fail(400, 'invalid_user', 'Ungültiger Nutzer');
    if (!power.canModerate)
      return fail(403, 'forbidden', 'Nur Ersteller oder Moderatoren können Teilnehmer entfernen oder sperren.');
    if (targetId === me.id)
      return fail(400, 'invalid_user', 'Du kannst dich nicht selbst entfernen oder sperren.');
    if (targetId === room.creator_id)
      return fail(403, 'forbidden', 'Der Ersteller kann nicht entfernt oder gesperrt werden.');
    const rl = await rateLimit(env, me.id, 'moderate', 30, 60);
    if (rl) return rl;
    const { body, error } = await readBody(request);
    if (error) return error;
    const targetMember = await myMembership(env, roomId, targetId);
    // Moderatoren (Raum/global) fassen keine Raum-Moderatoren an;
    // das dürfen nur Ersteller/Admin.
    if (targetMember && targetMember.role === 'moderator' && !power.canManageMods)
      return fail(403, 'forbidden', 'Moderatoren kann nur der Ersteller oder ein Admin entfernen.');
    const verb = seg[3];
    if (verb === 'unban') {
      await env.DB.prepare('DELETE FROM chat_room_bans WHERE room_id=? AND user_id=?')
        .bind(roomId, targetId).run();
      return json({ ok: true, unbanned_user_id: targetId });
    }
    const wantBan = verb === 'ban' || body.ban === true;
    if (verb === 'remove' && !targetMember && !wantBan)
      return fail(404, 'not_member', 'Dieser Nutzer ist nicht im Raum.');
    const target = await env.DB.prepare('SELECT id FROM users WHERE id=?').bind(targetId).first();
    if (!target) return fail(404, 'user_not_found', 'Nutzer nicht gefunden');
    const reason = body.reason === undefined || body.reason === null ? null : cleanText(body.reason, 200) || null;
    const stmts = [
      env.DB.prepare('DELETE FROM chat_room_members WHERE room_id=? AND user_id=?').bind(roomId, targetId),
    ];
    if (wantBan) {
      stmts.push(env.DB.prepare(
        `INSERT INTO chat_room_bans (room_id,user_id,banned_by,reason) VALUES (?,?,?,?)
         ON CONFLICT(room_id,user_id) DO UPDATE SET banned_by=excluded.banned_by,
           reason=excluded.reason,created_at=CURRENT_TIMESTAMP`)
        .bind(roomId, targetId, me.id, reason));
    }
    await env.DB.batch(stmts);
    return json({ ok: true, removed_user_id: targetId, banned: wantBan });
  }

  // ----- Raum-Moderatoren ernennen/absetzen (Ersteller/Admin) -----
  if (action === 'moderators' && seg.length === 3 && (method === 'POST' || method === 'DELETE')) {
    const targetId = posInt(seg[2]);
    if (!targetId) return fail(400, 'invalid_user', 'Ungültiger Nutzer');
    if (!power.canManageMods)
      return fail(403, 'forbidden', 'Nur der Ersteller oder ein Admin kann Moderatoren ernennen.');
    if (targetId === room.creator_id)
      return fail(400, 'invalid_user', 'Der Ersteller ist bereits Raum-Inhaber.');
    const targetMember = await myMembership(env, roomId, targetId);
    if (!targetMember) return fail(404, 'not_member', 'Dieser Nutzer ist nicht im Raum.');
    const newRole = method === 'POST' ? 'moderator' : 'member';
    await env.DB.prepare(
      "UPDATE chat_room_members SET role=? WHERE room_id=? AND user_id=? AND role<>'creator'")
      .bind(newRole, roomId, targetId).run();
    return json({ ok: true, user_id: targetId, role: newRole });
  }

  // ----- Melden -----
  if (method === 'POST' && action === 'report' && seg.length === 2) {
    if (!membership && !power.canModerate)
      return fail(403, 'not_member', 'Nur Teilnehmer können hier melden.');
    // Rate-Limit vor jedem Lookup (Probes zählen mit, wie legacy report).
    const rl = (await rateLimit(env, me.id, 'report', 3, 60)) ||
               (await rateLimit(env, me.id, 'report_day', 10, 86400));
    if (rl) return rl;
    const { body, error } = await readBody(request);
    if (error) return error;
    const reason = REPORT_REASONS.includes(body.reason) ? body.reason : null;
    if (!reason) return fail(400, 'invalid_reason', 'Ungültiger Meldegrund.');
    const details = body.details === undefined || body.details === null
      ? null : cleanText(body.details, 500) || null;
    let messageId = null, reportedId = null;
    if (body.message_id !== undefined && body.message_id !== null) {
      messageId = posInt(body.message_id);
      if (!messageId) return fail(400, 'invalid_message', 'Ungültige Nachricht.');
      const msg = await env.DB.prepare(
        'SELECT sender_id FROM chat_room_messages WHERE id=? AND room_id=?')
        .bind(messageId, roomId).first();
      if (!msg) return fail(404, 'message_not_found', 'Nachricht nicht gefunden');
      reportedId = msg.sender_id; // Absender serverseitig, kein Framing.
    }
    if (body.reported_user_id !== undefined && body.reported_user_id !== null) {
      const given = posInt(body.reported_user_id);
      if (!given) return fail(400, 'invalid_user', 'Ungültiger Nutzer');
      if (reportedId !== null && given !== reportedId)
        return fail(400, 'invalid_user', 'Gemeldeter Nutzer passt nicht zur Nachricht.');
      reportedId = given;
    }
    if (reportedId === me.id)
      return fail(400, 'invalid_user', 'Du kannst dich nicht selbst melden.');
    if (reportedId !== null) {
      const target = await env.DB.prepare('SELECT id FROM users WHERE id=?').bind(reportedId).first();
      if (!target) return fail(404, 'user_not_found', 'Nutzer nicht gefunden');
    }
    // INSERT OR IGNORE + Dedupe-Index: offene Doppelmeldung wird
    // nicht vervielfacht, Antwort bleibt ehrlich (duplicate-Flag).
    const r = await env.DB.prepare(
      `INSERT OR IGNORE INTO chat_room_reports
         (reporter_id,room_id,reported_user_id,message_id,reason,details)
       VALUES (?,?,?,?,?,?)`)
      .bind(me.id, roomId, reportedId, messageId, reason, details).run();
    const inserted = !!(r.meta && r.meta.changes);
    return json({ ok: true, reported: true, duplicate: !inserted,
                  report_id: inserted ? r.meta.last_row_id : null }, inserted ? 201 : 200);
  }

  return fail(404, 'not_found', 'Route nicht gefunden');
}

export default handleChatRooms;
