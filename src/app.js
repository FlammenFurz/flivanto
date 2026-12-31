// Flivanto backend core: registration, login, security, wallet, admin.
// Runtime-agnostic: Cloudflare Pages Functions + D1 in production,
// Node dev-server with node:sqlite locally. env.DB must offer the D1
// interface: prepare(sql).bind(...).first()/.all()/.run(), batch([...]).
//
// Rules baked in (owner requirements):
// - Only "Ich bin kein Roboter" checkbox, no captcha/Turnstile.
// - Birthday required, age 18-120 (Europe/Berlin calendar date).
// - City is server-detected only (request.cf.city), never client input,
//   not changeable, private unless show_city=1 opt-in.
// - Email confirmation link signs the user straight into the app;
//   the GET link itself consumes nothing (mail-scanner safe), the
//   landing page POSTs the token once.
// - Login by username OR email, multi-device sessions allowed.
// - Only email-verified, adult, non-banned users are visible/usable.
// - Admins are publicly unrecognizable (no role/badge in public payloads).
// - Main admin (is_main_admin, operator-set) cannot be banned/demoted/
//   deleted via API and his wallet floor is never lowered.
// - No fake money: real-money top-up is not implemented here and the
//   API says so honestly (503) until a payment provider is connected.
// Snapshot 50 (KI7): Spielraeume ohne Live (Warteraum/Code/Chat/
// Zuschauer/KI-Fueller klar als KI markiert, Staerke Standard
// "normal" = normales Spielerniveau, keine ueberstarke KI).
import { moderate, classifyText } from './moderation.js';
// Snapshot 51 (KI4): Spiel-Engine (57 Spiele) an Spiele-Raeume ohne
// Stream angebunden - gleiche Engine wie im Live (legacy.js).
import { GAMES as ENGINE_GAMES, BOT_NAMES, gamePlayer, gameInit, gamePlay, gameView, runBots, parseState } from './game-engine.js';

export const WALLET_FLOOR = { coins: 6711409396, diamonds: 55500000000 }; // main admin only
const ROLES = { user: 0, moderator: 1, admin: 2, superadmin: 3 };
// Haupt-Admin-Identitaet einheitlich in beiden Backends (Snapshot 24):
// is_main_admin=1 ODER (MrFlammenfurz UND Admin-Flag/Rang in der DB).
// Der Name allein vergibt nichts; aber keine der beiden Schreibweisen
// darf am Floor/Schutz vorbeifuehren, nur weil das andere Flag fehlt.
const MAIN_ADMIN_USERNAME = 'mrflammenfurz';
function isMainAdmin(u) {
  if (!u) return false;
  if (u.is_main_admin === 1 || u.is_main_admin === true) return true;
  return String(u.username || '').toLowerCase() === MAIN_ADMIN_USERNAME
    && (u.is_admin === 1 || u.is_admin === true || ROLES[u.role] >= ROLES.admin);
}
function roleOf(u) {
  if (isMainAdmin(u)) return 'superadmin';
  const r = u && u.role in ROLES ? u.role : 'user';
  // Legacy-Flag is_admin zaehlt wie in moderation.js als mind. admin,
  // sonst bliebe ein Flag-Admin ohne role-Spaltenwert ausgesperrt.
  return u && (u.is_admin === 1 || u.is_admin === true) && ROLES[r] < ROLES.admin ? 'admin' : r;
}
const SESSION_DAYS = 30;
const TOKEN_HOURS = 24;
const PBKDF2_ITER = 120000;
// Snapshot 48: Dummy-Hash, damit Login bei unbekanntem Konto dieselbe
// PBKDF2-Zeit kostet wie bei falschem Passwort (keine Timing-Enumeration).
const DUMMY_PASSWORD_HASH = `pbkdf2$${PBKDF2_ITER}$AAAAAAAAAAAAAAAAAAAAAA$AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA`;
const isStr = (v) => typeof v === 'string';
// Snapshot 51 (KI9): einheitliche Moderations-Antwort mit ehrlicher
// Verwarnungs-/Strike-Zahl statt pauschal 'blocked' (Spielraeume,
// Profil). Haupt-Admin: Inhalt blockiert, nie Verwarnung/Sperre.
function moderationFail(mod) {
  const cat = mod.cls?.category === 'extremismus' ? 'rechtsextreme Inhalte'
    : mod.cls?.category === 'csam' ? 'schwer verbotene Inhalte' : 'pornografische Inhalte';
  if (mod.main_admin) return fail(403, 'blocked', `🚫 Blockiert: ${cat} sind in Flivanto verboten. (Haupt-Admin: keine Verwarnung, keine Sperre.)`);
  if (mod.permanent) return fail(403, 'permanent_ban', `🚫 Konto dauerhaft gesperrt: ${cat} sind in Flivanto verboten. Einspruch ist in der App möglich.`);
  if (mod.strike) return fail(403, 'strike', `🚫 Strike ${mod.strike}: Konto gesperrt${mod.days ? ` für ${mod.days} Tag${mod.days > 1 ? 'e' : ''}` : ' dauerhaft'}${mod.until ? ` (bis ${new Date(mod.until).toLocaleString('de-DE')})` : ''} – 3 Verwarnungen wegen ${cat}. Einspruch ist in der App möglich.`);
  if (mod.warned) return fail(403, 'warning', mod.deduped
    ? `⚠️ Blockiert: ${cat} sind in Flivanto verboten. Deine Verwarnung ${mod.warnings}/3 gilt weiter – bei 3 Verwarnungen gibt es eine Sperre (1 Tag, dann 7, dann 30, dann dauerhaft).`
    : `⚠️ Verwarnung ${mod.warnings}/3: ${cat} sind in Flivanto verboten. Bei 3 Verwarnungen gibt es eine Sperre (1 Tag, dann 7, dann 30, dann dauerhaft).`);
  return fail(403, 'blocked', `🚫 Blockiert: ${cat} sind in Flivanto verboten.`);
}
const MAX_BODY = 32768;

// ---------- small helpers ----------
const enc = new TextEncoder();
const nowIso = () => new Date().toISOString();
const addMs = (ms) => new Date(Date.now() + ms).toISOString();
const norm = (s) => String(s ?? '').trim().toLowerCase();
const isEmail = (s) => /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(s) && s.length <= 254;
const isUsername = (s) => /^[a-z0-9._-]{3,30}$/.test(s);
// Snapshot 52 (KI7): keine Steuer-/Bidi-/Zero-Width-Zeichen in Namen,
// Bio und Raumtiteln (Spoofing/unsichtbare Zeichen in Listen/Chats).
const hasControlChars = (s) => /[\u0000-\u001f\u007f-\u009f\u200b-\u200f\u202a-\u202e\u2060-\u2064\ufeff]/.test(s);

function b64url(bytes) {
  let bin = '';
  for (const b of bytes) bin += String.fromCharCode(b);
  return btoa(bin).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
}
function unb64url(s) {
  s = s.replace(/-/g, '+').replace(/_/g, '/');
  while (s.length % 4) s += '=';
  const bin = atob(s);
  return Uint8Array.from(bin, (c) => c.charCodeAt(0));
}
const randomToken = (n = 32) => b64url(crypto.getRandomValues(new Uint8Array(n)));

async function sha256hex(text) {
  const buf = await crypto.subtle.digest('SHA-256', enc.encode(text));
  return [...new Uint8Array(buf)].map((b) => b.toString(16).padStart(2, '0')).join('');
}
function timingSafeEqual(a, b) {
  const x = enc.encode(String(a)), y = enc.encode(String(b));
  if (x.length !== y.length) return false;
  let diff = 0;
  for (let i = 0; i < x.length; i++) diff |= x[i] ^ y[i];
  return diff === 0;
}

async function hashPassword(password) {
  const salt = crypto.getRandomValues(new Uint8Array(16));
  const key = await crypto.subtle.importKey('raw', enc.encode(password), 'PBKDF2', false, ['deriveBits']);
  const bits = await crypto.subtle.deriveBits(
    { name: 'PBKDF2', hash: 'SHA-256', salt, iterations: PBKDF2_ITER }, key, 256);
  return `pbkdf2$${PBKDF2_ITER}$${b64url(salt)}$${b64url(new Uint8Array(bits))}`;
}
async function verifyPassword(password, stored) {
  if (!stored || typeof stored !== 'string') return false;
  const [scheme, iter, salt, hash] = stored.split('$');
  // Snapshot 47: kaputter/Alt-Hash darf nie 500 oder Endlos-PBKDF2
  // ausloesen - ehrlich "falsch" statt Fehler (Iterationen begrenzt).
  const iterations = Number(iter);
  if (scheme !== 'pbkdf2' || !Number.isSafeInteger(iterations)
      || iterations < 1000 || iterations > 1000000 || !salt || !hash) return false;
  try {
    const key = await crypto.subtle.importKey('raw', enc.encode(password), 'PBKDF2', false, ['deriveBits']);
    const bits = await crypto.subtle.deriveBits(
      { name: 'PBKDF2', hash: 'SHA-256', salt: unb64url(salt), iterations }, key, 256);
    return timingSafeEqual(b64url(new Uint8Array(bits)), hash);
  } catch { return false; }
}

// Age by Europe/Berlin calendar date; strict YYYY-MM-DD real date.
export function berlinToday(date = new Date()) {
  const parts = new Intl.DateTimeFormat('en-CA', {
    timeZone: 'Europe/Berlin', year: 'numeric', month: '2-digit', day: '2-digit',
  }).formatToParts(date);
  const get = (t) => Number(parts.find((p) => p.type === t).value);
  return { y: get('year'), m: get('month'), d: get('day') };
}
export function ageFromBirthdate(birthdate, today = berlinToday()) {
  const m = /^(\d{4})-(\d{2})-(\d{2})$/.exec(String(birthdate ?? ''));
  if (!m) return null;
  const [y, mo, d] = [Number(m[1]), Number(m[2]), Number(m[3])];
  const probe = new Date(Date.UTC(y, mo - 1, d));
  if (probe.getUTCFullYear() !== y || probe.getUTCMonth() !== mo - 1 || probe.getUTCDate() !== d) return null;
  let age = today.y - y;
  if (today.m < mo || (today.m === mo && today.d < d)) age--;
  return age;
}
const adultOk = (birthdate) => { const a = ageFromBirthdate(birthdate); return a !== null && a >= 18 && a <= 120; };

function json(status, obj, extraHeaders = {}) {
  return new Response(JSON.stringify(obj), {
    status,
    headers: {
      'content-type': 'application/json; charset=utf-8',
      'cache-control': 'no-store',
      'x-content-type-options': 'nosniff',
      'referrer-policy': 'no-referrer',
      ...extraHeaders,
    },
  });
}
const fail = (status, code, error, extra) => json(status, { ok: false, code, error, ...(extra || {}) });

// ---------- DB helpers ----------
const first = (env, sql, ...bind) => env.DB.prepare(sql).bind(...bind).first();
const all = async (env, sql, ...bind) => (await env.DB.prepare(sql).bind(...bind).all()).results ?? [];
const run = (env, sql, ...bind) => env.DB.prepare(sql).bind(...bind).run();

async function rateLimit(env, bucket, limit, windowSec) {
  const windowStart = Math.floor(Date.now() / 1000 / windowSec) * windowSec;
  const key = `${bucket}`;
  await run(env,
    `INSERT INTO rate_limits(bucket, window_start, count) VALUES(?1,?2,1)
     ON CONFLICT(bucket, window_start) DO UPDATE SET count = count + 1`, key, windowStart);
  const row = await first(env, 'SELECT count FROM rate_limits WHERE bucket=?1 AND window_start=?2', key, windowStart);
  // Snapshot 48: alte Sekunden-Fenster (>2 Tage) weg, sonst waechst die
  // Tabelle mit jedem IP-/E-Mail-Hash ewig. window_start>1e9 schont die
  // Minuten-Fenster der Moderation (gleiche Tabelle, andere Einheit).
  try {
    await run(env, 'DELETE FROM rate_limits WHERE window_start>?1 AND window_start<?2',
      1e9, Math.floor(Date.now() / 1000) - 2 * 86400);
  } catch { /* Aufraeumen darf nie den Request kippen */ }
  return (row?.count ?? 0) <= limit;
}
// Snapshot 48: X-Forwarded-For ist faelschbar - nur Cloudflares
// cf-connecting-ip zaehlt, XFF nur lokal im Dev-Modus.
const ipOf = (env, req) => req.headers.get('cf-connecting-ip')
  || (env.DEV_MODE === '1' ? req.headers.get('x-forwarded-for')?.split(',')[0]?.trim() : '')
  || 'local';
async function limitBy(env, req, name, subject, limit, windowSec) {
  const h = await sha256hex(`${name}:${ipOf(env, req)}:${subject}`);
  return rateLimit(env, `${name}:${h}`, limit, windowSec);
}

// ---------- sessions ----------
function cookieName(req) {
  return new URL(req.url).protocol === 'https:' ? '__Host-flivanto_session' : 'flivanto_session';
}
function sessionCookie(req, token, maxAgeSec) {
  const secure = new URL(req.url).protocol === 'https:' ? '; Secure' : '';
  return `${cookieName(req)}=${token}; Path=/; HttpOnly; SameSite=Lax; Max-Age=${maxAgeSec}${secure}`;
}
function readCookie(req) {
  // HTTPS: nur __Host- (Subdomain kann es nicht setzen/ueberschreiben).
  // Plain-Name nur lokales HTTP-Dev, nie Produktion.
  const url = new URL(req.url);
  const wanted = url.protocol === 'https:' ? '__Host-flivanto_session'
    : (url.protocol === 'http:' && ['localhost', '127.0.0.1', '[::1]'].includes(url.hostname) ? 'flivanto_session' : null);
  if (!wanted) return null;
  const raw = req.headers.get('cookie') || '';
  for (const part of raw.split(';')) {
    const [k, ...v] = part.trim().split('=');
    if (k === wanted) {
      const token = v.join('=');
      // Snapshot 48: echtes Token ist 43 Zeichen base64url - alles
      // andere gar nicht erst hashen/vergleichen.
      return /^[A-Za-z0-9_-]{20,100}$/.test(token) ? token : null;
    }
  }
  return null;
}
async function createSession(env, req, userId) {
  // Snapshot 48: abgelaufene Sitzungen des Kontos gleich mit raeumen.
  try { await run(env, "DELETE FROM sessions WHERE user_id=?1 AND replace(expires_at,' ','T')<=?2", userId, nowIso()); } catch { /* egal */ }
  const token = randomToken();
  await run(env,
    'INSERT INTO sessions(user_id, token_hash, user_agent, expires_at, last_seen_at) VALUES(?1,?2,?3,?4,?5)',
    userId, await sha256hex(token), (req.headers.get('user-agent') || '').slice(0, 200),
    addMs(SESSION_DAYS * 86400e3), nowIso());
  // Snapshot 50: Multi-Device bleibt, aber kein unbegrenztes
  // Session-Wachstum per Login-Schleife (aelteste ueber 100 weg).
  try {
    await run(env, `DELETE FROM sessions WHERE user_id=?1 AND id NOT IN
      (SELECT id FROM sessions WHERE user_id=?1 ORDER BY id DESC LIMIT 100)`, userId);
  } catch { /* egal */ }
  return token;
}
async function currentUser(env, req) {
  const token = readCookie(req);
  if (!token) return null;
  const row = await first(env,
    `SELECT u.*, s.id AS session_id, s.last_seen_at AS session_last_seen_at, p.account_visibility AS account_visibility,
            p.show_city AS profile_show_city, p.show_distance AS profile_show_distance
     FROM sessions s JOIN users u ON u.id = s.user_id
     LEFT JOIN profiles p ON p.user_id = u.id
     WHERE s.token_hash = ?1 AND replace(s.expires_at,' ','T') > ?2`, await sha256hex(token), nowIso());
  if (!row) return null;
  // Snapshot 51: Haupt-Admin wird nie gesperrt (auch bei gesetztem
  // is_banned/suspended_until). Gesperrte behalten ihre Sitzung fuer
  // den Einspruch (Snapshot 50) - sie hier zu loeschen machte den
  // Einspruch unerreichbar, sobald irgendeine App-Route lief.
  if ((row.is_banned && !isMainAdmin(row)) || row.deactivated_at || !row.email_verified_at || !adultOk(row.birthdate)) {
    if (!row.is_banned || row.deactivated_at || !row.email_verified_at || !adultOk(row.birthdate))
      await run(env, 'DELETE FROM sessions WHERE id=?1', row.session_id);
    return null;
  }
  // Snapshot 48: last_seen_at ehrlich fortschreiben (gedrosselt auf
  // 1x/Stunde), sonst zeigte die Geraete-Liste immer die Anmeldezeit.
  const seenRaw = String(row.session_last_seen_at || '').replace(' ', 'T');
  const seenMs = seenRaw ? Date.parse(/(Z|[+-]\d{2}:?\d{2})$/.test(seenRaw) ? seenRaw : seenRaw + 'Z') : 0;
  if (!seenMs || Date.now() - seenMs > 3600e3) {
    try { await run(env, 'UPDATE sessions SET last_seen_at=?1 WHERE id=?2', nowIso(), row.session_id); } catch { /* egal */ }
  }
  return row;
}
const requireUser = async (env, req) => {
  const user = await currentUser(env, req);
  return user || null;
};
function requireRole(user, minRole) {
  return user && ROLES[roleOf(user)] >= ROLES[minRole];
}

// Public payload: never role / is_main_admin / email / birthdate / exact city.
function publicUser(u, { self = false, canSee = null } = {}) {
  // Kanonisch ist profiles.account_visibility/show_city (Einstellungen
  // schreiben dorthin); users.visibility/show_city sind Alt-Felder.
  const visibility = ['public', 'followers', 'private'].includes(u.account_visibility)
    ? u.account_visibility : (u.visibility || 'public');
  const showCity = u.profile_show_city != null ? u.profile_show_city === 1 || u.profile_show_city === true
    : !!u.show_city;
  const showDistance = u.profile_show_distance != null
    ? u.profile_show_distance === 1 || u.profile_show_distance === true : !!u.show_distance;
  const visible = self || (canSee != null ? canSee : visibility === 'public');
  const base = {
    id: u.id, username: u.username, display_name: u.display_name,
    bio: visible ? u.bio : '',
    visibility,
    city: (self || (visible && showCity)) ? u.city : null,
    show_city: showCity, show_distance: showDistance,
    created_at: u.created_at,
  };
  if (self) Object.assign(base, {
    email: u.email, birthdate: u.birthdate,
    email_verified: !!u.email_verified_at,
    // capability flags only for the owner; nothing public marks an admin
    can_moderate: ROLES[roleOf(u)] >= ROLES.moderator,
    can_admin: ROLES[roleOf(u)] >= ROLES.admin,
    // Snapshot 42: eigener Rang nur fuer das eigene Konto (Admin-UI
    // sperrt Gleich-/Hoeherrang-Ziele ehrlich statt aktiver Buttons,
    // die der Server ablehnt). Fremde Payloads enthalten nie role.
    role: roleOf(u),
  });
  return base;
}

// ---------- email ----------
function emailConfigured(env) {
  return !!(env.BREVO_API_KEY || env.RESEND_API_KEY) && !!env.EMAIL_FROM;
}
async function sendEmail(env, to, subject, html) {
  if (env.BREVO_API_KEY) {
    const r = await fetch('https://api.brevo.com/v3/smtp/email', {
      method: 'POST',
      headers: { 'api-key': env.BREVO_API_KEY, 'content-type': 'application/json' },
      body: JSON.stringify({ sender: { email: env.EMAIL_FROM, name: 'Flivanto' }, to: [{ email: to }], subject, htmlContent: html }),
    });
    if (!r.ok) throw new Error('brevo_failed');
    return;
  }
  if (env.RESEND_API_KEY) {
    const r = await fetch('https://api.resend.com/emails', {
      method: 'POST',
      headers: { authorization: `Bearer ${env.RESEND_API_KEY}`, 'content-type': 'application/json' },
      body: JSON.stringify({ from: env.EMAIL_FROM, to, subject, html }),
    });
    if (!r.ok) throw new Error('resend_failed');
    return;
  }
  throw new Error('email_not_configured');
}
const escapeHtml = (s) => String(s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
// Snapshot 50: JSON in <script> muss </script> im Wert entschaerfen -
// JSON.stringify allein liess ?token=</script><script>... als
// reflektiertes XSS auf der App-Origin durch (beide Mail-Seiten).
const scriptJson = (v) => JSON.stringify(v).replace(/[<>&\u2028\u2029]/g,
  (c) => '\\u' + c.charCodeAt(0).toString(16).padStart(4, '0'));
const LANDING_CSP = "default-src 'none'; script-src 'unsafe-inline'; style-src 'unsafe-inline'; connect-src 'self'; frame-ancestors 'none'; base-uri 'none'; form-action 'self'";

async function issueEmailToken(env, user, purpose) {
  const token = randomToken();
  const res = await run(env,
    'INSERT INTO email_tokens(user_id, purpose, token_hash, expires_at) VALUES(?1,?2,?3,?4)',
    user.id, purpose, await sha256hex(token), addMs(TOKEN_HOURS * 3600e3));
  return { token, id: res.meta?.last_row_id };
}
async function mailTokenLink(env, user, purpose) {
  // Snapshot 49: alten Link erst nach erfolgreichem Versand entwerten.
  // Vorher loeschte issueEmailToken ihn sofort - schlug der Versand
  // fehl, war der alte Link tot und der neue nie angekommen.
  const { token, id } = await issueEmailToken(env, user, purpose);
  const dropOthers = () => run(env,
    'DELETE FROM email_tokens WHERE user_id=?1 AND purpose=?2 AND used_at IS NULL AND id<>?3',
    user.id, purpose, id);
  if (env.DEV_MODE === '1' && !emailConfigured(env)) { await dropOthers(); return token; } // local dev: no mail sent
  const origin = (env.APP_ORIGIN || '').replace(/\/$/, '');
  // Snapshot 50: ohne gueltige APP_ORIGIN waere der Mail-Link relativ
  // und unbrauchbar - ehrlich fehlschlagen (alter Link bleibt, s. u.)
  // statt ein Konto zu erzeugen, das nie bestaetigt werden kann.
  let originOk = false;
  try { const u = new URL(origin); originOk = u.protocol === 'https:' || u.hostname === 'localhost' || u.hostname === '127.0.0.1'; } catch { /* ungueltig */ }
  if (!originOk) throw new Error('app_origin_not_configured');
  const path = purpose === 'verify' ? '/api/verify-email' : '/api/password-reset/confirm-page';
  const link = `${origin}${path}?token=${encodeURIComponent(token)}`;
  const subject = purpose === 'verify'
    ? 'Flivanto – Bitte bestätige deine E-Mail-Adresse'
    : 'Flivanto – Passwort zurücksetzen';
  const text = purpose === 'verify'
    ? 'Bestätige deine E-Mail-Adresse, danach bist du direkt in der App angemeldet:'
    : 'Setze dein Passwort zurück:';
  // No postal address in outgoing mail (owner privacy rule).
  try {
    await sendEmail(env, user.email, subject,
      `<p>Hallo ${escapeHtml(user.display_name)},</p><p>${text}</p><p><a href="${link}">${link}</a></p><p>Der Link gilt ${TOKEN_HOURS} Stunden.</p>`);
  } catch (e) {
    // Neuer Token ist nie angekommen: weg damit, alter Link bleibt.
    try { await run(env, 'DELETE FROM email_tokens WHERE id=?1', id); } catch { /* egal */ }
    throw e;
  }
  await dropOthers();
  return token;
}

// ---------- request parsing / CSRF ----------
async function readBody(req) {
  const len = Number(req.headers.get('content-length') || 0);
  if (len > MAX_BODY) return { error: fail(413, 'body_too_large', 'Anfrage zu groß.') };
  // Snapshot 52 (KI7): Body gestreamt mit harter Kappe lesen - vorher
  // lud req.text() einen Body ohne Content-Length erst komplett in
  // den Speicher und pruefte die Groesse erst danach.
  let text = '';
  if (req.body && typeof req.body.getReader === 'function') {
    const reader = req.body.getReader();
    const chunks = []; let total = 0;
    for (;;) {
      const { done, value } = await reader.read();
      if (done) break;
      total += value.byteLength;
      if (total > MAX_BODY) { try { await reader.cancel(); } catch { /* egal */ }
        return { error: fail(413, 'body_too_large', 'Anfrage zu groß.') }; }
      chunks.push(value);
    }
    const buf = new Uint8Array(total); let off = 0;
    for (const c of chunks) { buf.set(c, off); off += c.byteLength; }
    text = new TextDecoder().decode(buf);
  } else {
    text = await req.text();
    if (enc.encode(text).length > MAX_BODY) return { error: fail(413, 'body_too_large', 'Anfrage zu groß.') };
  }
  if (!text) return { body: {} };
  // Snapshot 48: Body muss ehrlich JSON sein (leerer Body bleibt ok,
  // z. B. Logout ohne Payload).
  const ctype = (req.headers.get('content-type') || '').split(';')[0].trim().toLowerCase();
  if (ctype !== 'application/json') return { error: fail(415, 'unsupported_media_type', 'Bitte JSON senden.') };
  try {
    const body = JSON.parse(text);
    // Snapshot 45: null/Array/Zahl sind kein gueltiger Body - ehrlich
    // 400 statt 500 durch body.<feld> auf null.
    if (!body || typeof body !== 'object' || Array.isArray(body)) {
      return { error: fail(400, 'invalid_json', 'Ungültige Anfrage.') };
    }
    return { body };
  } catch { return { error: fail(400, 'invalid_json', 'Ungültige Anfrage.') }; }
}
function csrfOk(req, env) {
  // Mutations need a custom header (simple cross-site forms cannot set it)
  // and, when an Origin is present, it must match APP_ORIGIN / own origin.
  if (req.headers.get('x-flivanto-csrf') !== '1') return false;
  // Snapshot 49: wie legacy/chatrooms - cross-site Fetch-Metadata
  // ablehnen, auch wenn ein Origin-Header fehlt/uneindeutig ist.
  if (req.headers.get('sec-fetch-site') === 'cross-site') return false;
  const origin = req.headers.get('origin');
  if (!origin) return true;
  const allowed = new Set([new URL(req.url).origin]);
  if (env.APP_ORIGIN) allowed.add(env.APP_ORIGIN.replace(/\/$/, ''));
  return allowed.has(origin.replace(/\/$/, ''));
}
const humanOk = (body) => body.human === true && !body.website; // checkbox + honeypot, no captcha

// ---------- auth ----------
async function register(env, req, body) {
  if (!humanOk(body)) return fail(403, 'human_required', 'Bitte bestätige: Ich bin kein Roboter.');
  // Snapshot 48: strikt wie Profil-PATCH - keine Typ-Coercion
  // ({} wurde "[object Object]", Zahl-Passwort wurde Text) und kein
  // stilles Abschneiden ueberlanger Namen.
  if (!isStr(body.username) || !isStr(body.email) || !isStr(body.password)
      || (body.display_name != null && !isStr(body.display_name)) || !isStr(body.birthdate)) {
    return fail(400, 'invalid_fields', 'Bitte alle Felder als Text eingeben.');
  }
  const username = norm(body.username), email = norm(body.email);
  const displayName = (body.display_name || body.username).trim();
  const password = body.password;
  if (!isUsername(username)) return fail(400, 'invalid_username', 'Benutzername: 3-30 Zeichen, Buchstaben/Zahlen/._-');
  if (!isEmail(email)) return fail(400, 'invalid_email', 'Bitte gültige E-Mail-Adresse eingeben.');
  if (!displayName || [...displayName].length > 50 || hasControlChars(displayName)) return fail(400, 'invalid_name', 'Name: bitte 1 bis 50 Zeichen.');
  // Snapshot 51: kein rechtsextremer/pornografischer/CSAM-Name bei der
  // Registrierung (nur ablehnen - noch kein Konto, keine Verwarnung).
  if (classifyText(username + ' ' + displayName, 'profile').action !== 'allow')
    return fail(400, 'name_not_allowed', 'Dieser Name ist in Flivanto nicht erlaubt. Bitte wähle einen anderen Namen.');
  if (password.length < 8 || password.length > 200) return fail(400, 'weak_password', 'Passwort mindestens 8 Zeichen.');
  const age = ageFromBirthdate(body.birthdate);
  if (age === null) return fail(400, 'invalid_birthdate', 'Bitte gültiges Geburtsdatum eingeben.');
  if (age < 18 || age > 120) return fail(403, 'age_not_eligible', 'Flivanto ist nur ab 18 Jahren.');
  // City: server-side only. Body city is ignored on purpose.
  const devHost = ['localhost', '127.0.0.1', '[::1]'].includes(new URL(req.url).hostname);
  // Snapshot 52 (KI7): DEV_CITY nur lokal im Dev-Modus - eine falsch
  // gesetzte Produktions-Variable darf die Auto-Stadt nicht ersetzen.
  const city = String(req.cf?.city || (env.DEV_MODE === '1' && devHost ? env.DEV_CITY : '') || '').trim().slice(0, 100);
  if (!city) return fail(400, 'city_not_detected', 'Deine Stadt konnte nicht automatisch ermittelt werden. Bitte später erneut versuchen.');
  if (!(await limitBy(env, req, 'register', email, 5, 3600))) return fail(429, 'rate_limited', 'Zu viele Versuche. Bitte später erneut.');
  if (!(await limitBy(env, req, 'register-ip', '', 20, 3600))) return fail(429, 'rate_limited', 'Zu viele Versuche. Bitte später erneut.');
  const devMode = env.DEV_MODE === '1';
  if (!emailConfigured(env) && !devMode) return fail(503, 'email_not_configured', 'E-Mail-Bestätigung ist noch nicht aktiviert.');
  if (emailConfigured(env) && !devMode && !env.APP_ORIGIN) return fail(503, 'email_not_configured', 'E-Mail-Bestätigung ist noch nicht aktiviert.');
  const existing = await first(env, 'SELECT id FROM users WHERE username=?1 OR email=?2', username, email);
  if (existing) return fail(409, 'already_registered', 'Benutzername oder E-Mail ist bereits registriert.');
  const passwordHash = await hashPassword(password);
  let user;
  try {
    const res = await run(env,
      `INSERT INTO users(username, display_name, email, password_hash, birthdate, city)
       VALUES(?1,?2,?3,?4,?5,?6)`, username, displayName, email, passwordHash, body.birthdate, city);
    const id = res.meta?.last_row_id;
    try {
      await run(env, 'INSERT INTO wallets(user_id, coins, diamonds) VALUES(?1,0,0)', id);
      user = await first(env, 'SELECT * FROM users WHERE id=?1', id);
    } catch (e2) {
      // Snapshot 52 (KI7): kein verwaistes, nie bestaetigbares Konto
      // (Retry waere sonst fuer immer 409 already_registered).
      try { await run(env, 'DELETE FROM users WHERE id=?1', id); } catch { /* egal */ }
      throw e2;
    }
  } catch (e) {
    if (String(e?.message || '').includes('UNIQUE')) return fail(409, 'already_registered', 'Benutzername oder E-Mail ist bereits registriert.');
    throw e;
  }
  let devToken = null;
  try {
    const token = await mailTokenLink(env, user, 'verify');
    // Snapshot 50: Dev-Token nie an eine fremde Origin herausgeben,
    // selbst wenn DEV_MODE in Produktion falsch gesetzt waere.
    const host = new URL(req.url).hostname;
    if (devMode && !emailConfigured(env) && ['localhost', '127.0.0.1', '[::1]'].includes(host)) devToken = token;
  } catch {
    // Roll back: no orphan unverified account the user can never confirm.
    await run(env, 'DELETE FROM users WHERE id=?1', user.id);
    return fail(503, 'email_failed', 'Bestätigungs-E-Mail konnte nicht gesendet werden. Bitte erneut versuchen.');
  }
  return json(201, { ok: true, message: 'Bitte bestätige deine E-Mail-Adresse. Der Link meldet dich direkt in der App an.', ...(devToken ? { dev_token: devToken } : {}) });
}

function verifyLandingPage(token) {
  // Scanner-safe: GET changes nothing; page POSTs once and lands in the app.
  const html = `<!doctype html><html lang="de"><meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<title>Flivanto – E-Mail bestätigen</title>
<body style="font-family:system-ui;background:#0b0614;color:#fff;text-align:center;padding:3rem 1rem">
<h1>Flivanto</h1><p id="s">E-Mail wird bestätigt …</p>
<script>
fetch('/api/verify-email',{method:'POST',headers:{'content-type':'application/json','x-flivanto-csrf':'1'},
body:JSON.stringify({token:${scriptJson(token)}})})
.then(r=>r.json()).then(d=>{ if(d.ok){ location.href='/'; }
else{const s=document.getElementById('s');s.textContent=d.error||'Link ungültig oder abgelaufen.';const a=document.createElement('a');a.href='/';a.style.color='#ff8fbf';a.textContent='Zur Anmeldung – dort kannst du eine neue Bestätigungs-E-Mail anfordern';s.append(document.createElement('br'),document.createElement('br'),a);} })
.catch(()=>document.getElementById('s').textContent='Fehler. Bitte Link erneut öffnen.');
</script></body></html>`;
  return new Response(html, { headers: { 'content-type': 'text/html; charset=utf-8', 'cache-control': 'no-store', 'x-content-type-options': 'nosniff', 'referrer-policy': 'no-referrer', 'content-security-policy': LANDING_CSP } });
}

// Snapshot 48: erst ansehen + Berechtigung pruefen, dann verbrauchen -
// sonst verbrannte ein gesperrtes/deaktiviertes Konto seinen Link und
// kam nach Entsperrung/Reaktivierung nie mehr rein.
async function peekEmailToken(env, token, purpose) {
  if (!token || typeof token !== 'string' || token.length > 200) return null;
  const hash = await sha256hex(token);
  return first(env,
    `SELECT t.*, u.username, u.is_admin, u.is_main_admin, u.role, u.is_banned, u.birthdate, u.deactivated_at, u.email_verified_at FROM email_tokens t
     JOIN users u ON u.id=t.user_id
     WHERE t.token_hash=?1 AND t.purpose=?2 AND t.used_at IS NULL AND replace(t.expires_at,' ','T')>?3`,
    hash, purpose, nowIso());
}
async function consumeEmailToken(env, row) {
  // Atomic single use: only the request that flips used_at wins.
  const res = await run(env, 'UPDATE email_tokens SET used_at=?1 WHERE id=?2 AND used_at IS NULL', nowIso(), row.id);
  return !!res.meta?.changes;
}

async function verifyEmail(env, req, body) {
  // Snapshot 49: Token-Endpunkte waren ungedrosselt (Token-Raten/
  // Session-Erzeugung per Direkt-API). Grosszuegig pro IP, echte
  // Mail-Klicks treffen das nie.
  if (!(await limitBy(env, req, 'verify-email', '', 30, 3600))) return fail(429, 'rate_limited', 'Zu viele Versuche. Bitte später erneut.');
  const row = await peekEmailToken(env, body.token, 'verify');
  if (!row) return fail(400, 'invalid_token', 'Link ungültig oder abgelaufen.');
  if ((row.is_banned && !isMainAdmin(row)) || row.deactivated_at || !adultOk(row.birthdate)) return fail(403, 'not_eligible', 'Konto kann nicht aktiviert werden.'); // Haupt-Admin nie gesperrt
  if (!(await consumeEmailToken(env, row))) return fail(400, 'invalid_token', 'Link ungültig oder abgelaufen.');
  await run(env, `UPDATE users SET email_verified_at=COALESCE(email_verified_at,?1), updated_at=?1 WHERE id=?2`, nowIso(), row.user_id);
  const user = await first(env, 'SELECT * FROM users WHERE id=?1', row.user_id);
  const token = await createSession(env, req, user.id); // straight into the app, signed in
  return json(200, { ok: true, user: publicUser(user, { self: true }) },
    { 'set-cookie': sessionCookie(req, token, SESSION_DAYS * 86400) });
}

async function resendVerification(env, req, body) {
  const email = norm(body.email);
  const generic = json(202, { ok: true, message: 'Wenn ein Konto existiert, wurde ein neuer Link gesendet.' });
  if (!isEmail(email)) return generic;
  // Snapshot 50: auch pro IP, sonst Mail-Bombing vieler Adressen /
  // Brevo-Kontingent per Direkt-API (Antwort bleibt generisch).
  if (!(await limitBy(env, req, 'resend-ip', '', 10, 3600))) return generic;
  if (!(await limitBy(env, req, 'resend', email, 3, 3600))) return generic;
  const user = await first(env, 'SELECT * FROM users WHERE email=?1 AND email_verified_at IS NULL', email);
  if (user && (!user.is_banned || isMainAdmin(user)) && emailConfigured(env)) { try { await mailTokenLink(env, user, 'verify'); } catch { /* generic answer */ } }
  return generic;
}

async function login(env, req, body) {
  if (!humanOk(body)) return fail(403, 'human_required', 'Bitte bestätige: Ich bin kein Roboter.');
  const loginRaw = body.login ?? body.email ?? body.username;
  if (!isStr(loginRaw) || !isStr(body.password)) return fail(400, 'missing_fields', 'Bitte Login und Passwort eingeben.');
  const loginId = norm(loginRaw);
  const password = body.password;
  if (!loginId || !password) return fail(400, 'missing_fields', 'Bitte Login und Passwort eingeben.');
  if (!(await limitBy(env, req, 'login-ip', '', 50, 900))) {
    return json(429, { ok: false, code: 'rate_limited', error: 'Zu viele Anmeldeversuche. Bitte 15 Minuten warten.' }, { 'retry-after': '900' });
  }
  if (!(await limitBy(env, req, 'login', loginId, 10, 900))) {
    return json(429, { ok: false, code: 'rate_limited', error: 'Zu viele Anmeldeversuche. Bitte 15 Minuten warten.' }, { 'retry-after': '900' });
  }
  const user = await first(env, 'SELECT * FROM users WHERE username=?1 OR email=?1', loginId);
  // Same answer AND same PBKDF2 time for unknown user / wrong
  // password (no enumeration, also not via timing).
  const passwordOk = await verifyPassword(password, user ? user.password_hash : DUMMY_PASSWORD_HASH);
  if (!user || !passwordOk) {
    return fail(401, 'invalid_login', 'Login oder Passwort falsch.');
  }
  if (!user.email_verified_at) return fail(403, 'email_not_verified', 'Bitte zuerst deine E-Mail-Adresse bestätigen.');
  if (user.is_banned && !isMainAdmin(user)) return fail(403, 'banned', '🚫 Dieses Konto ist dauerhaft gesperrt.'); // Haupt-Admin nie gesperrt
  if (!isMainAdmin(user) && user.suspended_until && String(user.suspended_until).replace(' ', 'T') > nowIso()) return fail(403, 'suspended', '🚫 Konto gesperrt bis ' + new Date(user.suspended_until).toLocaleString('de-DE') + '.');
  if (!adultOk(user.birthdate)) return fail(403, 'age_not_eligible', 'Flivanto ist nur ab 18 Jahren.');
  // Snapshot 49: Deaktivieren verspricht "durch erneute Anmeldung
  // wieder aktiviert" (legacy createSession tut das), der App-Login
  // blockierte aber fuer immer. Nach Passwort+allen Checks oben
  // reaktivieren; Dating bleibt aus, Matches bleiben beendet.
  if (user.deactivated_at) {
    await run(env, 'UPDATE users SET deactivated_at=NULL, updated_at=?1 WHERE id=?2', nowIso(), user.id);
    user.deactivated_at = null;
  }
  const token = await createSession(env, req, user.id); // multi-device: old sessions stay valid
  return json(200, { ok: true, user: publicUser(user, { self: true }) },
    { 'set-cookie': sessionCookie(req, token, SESSION_DAYS * 86400) });
}

async function passwordResetRequest(env, req, body) {
  const email = norm(body.email);
  const generic = json(202, { ok: true, message: 'Wenn ein Konto existiert, wurde ein Link gesendet.' });
  if (!isEmail(email)) return generic;
  if (!(await limitBy(env, req, 'pwreset-ip', '', 10, 3600))) return generic;
  if (!(await limitBy(env, req, 'pwreset', email, 3, 3600))) return generic;
  const user = await first(env, 'SELECT * FROM users WHERE email=?1 AND email_verified_at IS NOT NULL', email);
  if (user && (!user.is_banned || isMainAdmin(user)) && emailConfigured(env)) { try { await mailTokenLink(env, user, 'password_reset'); } catch { /* generic */ } }
  return generic;
}
async function passwordResetConfirm(env, req, body) {
  // Snapshot 50: Die Checkbox auf der Reset-Seite war Dekoration
  // (wurde nicht gesendet/geprueft) - jetzt echt wie Login/Register.
  if (!humanOk(body)) return fail(403, 'human_required', 'Bitte bestätige: Ich bin kein Roboter.');
  if (!(await limitBy(env, req, 'pwreset-confirm', '', 30, 3600))) return fail(429, 'rate_limited', 'Zu viele Versuche. Bitte später erneut.');
  const password = isStr(body.password) ? body.password : '';
  if (password.length < 8 || password.length > 200) return fail(400, 'weak_password', 'Passwort mindestens 8 Zeichen.');
  const row = await peekEmailToken(env, body.token, 'password_reset');
  if (!row) return fail(400, 'invalid_token', 'Link ungültig oder abgelaufen.');
  // Snapshot 48: Reset nur fuer verifizierte, erwachsene, aktive Konten
  // (vorher wechselte auch ein gesperrtes/deaktiviertes Konto sein
  // Passwort) - und der Link bleibt bei Ablehnung gueltig.
  if (!row.email_verified_at || (row.is_banned && !isMainAdmin(row)) || row.deactivated_at || !adultOk(row.birthdate)) {
    return fail(403, 'not_eligible', 'Konto kann so nicht wiederhergestellt werden.');
  }
  if (!(await consumeEmailToken(env, row))) return fail(400, 'invalid_token', 'Link ungültig oder abgelaufen.');
  await run(env, 'UPDATE users SET password_hash=?1, updated_at=?2 WHERE id=?3', await hashPassword(password), nowIso(), row.user_id);
  await run(env, 'DELETE FROM sessions WHERE user_id=?1', row.user_id);
  return json(200, { ok: true, message: 'Passwort geändert. Bitte neu anmelden.' });
}

// ---------- account ----------
async function patchProfile(env, req, user, body) {
  const allowed = ['display_name', 'bio', 'show_city', 'show_distance', 'visibility'];
  const keys = Object.keys(body);
  const foreign = keys.filter((k) => !allowed.includes(k));
  if (foreign.length) return fail(400, 'field_not_changeable', `Nicht änderbar: ${foreign.slice(0, 5).map((k) => k.slice(0, 40)).join(', ')}`);
  const sets = [], vals = [];
  let i = 1;
  // Snapshot 47: strikt wie Legacy-Validierung - keine Typ-Coercion
  // ("false" ist kein Stadt-Opt-in, {} wird nicht "[object Object]")
  // und kein stilles Abschneiden ueberlanger Werte.
  if ('display_name' in body) {
    if (typeof body.display_name !== 'string') return fail(400, 'invalid_name', 'Bitte Namen eingeben.');
    const v = body.display_name.trim();
    if (!v || [...v].length > 50 || hasControlChars(v)) return fail(400, 'invalid_name', 'Anzeigename: bitte 1 bis 50 Zeichen.');
    sets.push(`display_name=?${i++}`); vals.push(v);
  }
  if ('bio' in body) {
    if (body.bio !== null && typeof body.bio !== 'string') return fail(400, 'invalid_bio', 'Bio: bitte Text eingeben.');
    const v = body.bio === null ? '' : body.bio.trim();
    if ([...v].length > 200 || hasControlChars(v.replace(/\n/g, ''))) return fail(400, 'invalid_bio', 'Bio: bitte höchstens 200 Zeichen.');
    sets.push(`bio=?${i++}`); vals.push(v);
  }
  for (const field of ['show_city', 'show_distance']) {
    if (field in body) {
      if (typeof body[field] !== 'boolean') return fail(400, 'invalid_visibility', 'Sichtbarkeit muss an oder aus sein.');
      sets.push(`${field}=?${i++}`); vals.push(body[field] ? 1 : 0);
    }
  }
  if ('visibility' in body) {
    if (!['public', 'followers', 'private'].includes(body.visibility)) return fail(400, 'invalid_visibility', 'Ungültige Sichtbarkeit.');
    sets.push(`visibility=?${i++}`); vals.push(body.visibility);
  }
  if (!sets.length) return fail(400, 'nothing_to_change', 'Nichts zu ändern.');
  // Snapshot 51: Anzeigename/Bio serverseitig moderieren (Direkt-API
  // ging vorher ungeprueft durch). Nur mitgesendete Felder, bei Block
  // wird nichts gespeichert; Verwarnung/Strike wie ueberall.
  const modText = [('display_name' in body ? body.display_name.trim() : ''),
    ('bio' in body && body.bio ? body.bio.trim() : '')].filter(Boolean).join(' ');
  if (modText) {
    const mod = await moderate(env, user, modText, 'profile');
    if (!mod.allowed) return moderationFail(mod);
  }
  sets.push(`updated_at=?${i++}`); vals.push(nowIso(), user.id);
  await run(env, `UPDATE users SET ${sets.join(',')} WHERE id=?${i}`, ...vals);
  // Kanonisch ist profiles.* (Einstellungen/legacy schreiben dorthin):
  // Alt-Feld-Schreibzugriff darf keinen veralteten Stand hinterlassen.
  try {
    await run(env, 'INSERT OR IGNORE INTO profiles(user_id) VALUES(?1)', user.id);
    if ('visibility' in body) await run(env, 'UPDATE profiles SET account_visibility=?1 WHERE user_id=?2', body.visibility, user.id);
    if ('show_city' in body) await run(env, 'UPDATE profiles SET show_city=?1 WHERE user_id=?2', body.show_city ? 1 : 0, user.id);
    if ('show_distance' in body) await run(env, 'UPDATE profiles SET show_distance=?1 WHERE user_id=?2', body.show_distance ? 1 : 0, user.id);
  } catch { /* profiles-Tabelle legt der Router an; users-Stand bleibt */ }
  const fresh = await first(env,
    `SELECT u.*, p.account_visibility AS account_visibility,
            p.show_city AS profile_show_city, p.show_distance AS profile_show_distance
     FROM users u LEFT JOIN profiles p ON p.user_id = u.id WHERE u.id=?1`, user.id);
  return json(200, { ok: true, user: publicUser(fresh, { self: true }) });
}

async function changePassword(env, req, user, body) {
  if (!(await rateLimit(env, `pwchange:${user.id}`, 10, 900))) return fail(429, 'rate_limited', 'Zu viele Versuche. Bitte später erneut.');
  if (!(await verifyPassword(isStr(body.current_password) ? body.current_password : '', user.password_hash))) {
    return fail(401, 'invalid_password', 'Aktuelles Passwort falsch.');
  }
  const password = isStr(body.new_password) ? body.new_password : '';
  if (password.length < 8 || password.length > 200) return fail(400, 'weak_password', 'Passwort mindestens 8 Zeichen.');
  await run(env, 'UPDATE users SET password_hash=?1, updated_at=?2 WHERE id=?3', await hashPassword(password), nowIso(), user.id);
  await run(env, 'DELETE FROM sessions WHERE user_id=?1 AND id<>?2', user.id, user.session_id);
  // Snapshot 50: auch die eigene Sitzung rotieren - ein vorher
  // abgegriffenes Cookie wird mit dem Passwortwechsel wertlos.
  const freshToken = randomToken();
  const rotated = await run(env, 'UPDATE sessions SET token_hash=?1, last_seen_at=?2 WHERE id=?3',
    await sha256hex(freshToken), nowIso(), user.session_id);
  if (emailConfigured(env)) {
    try { await sendEmail(env, user.email, 'Flivanto – Passwort geändert', '<p>Dein Flivanto-Passwort wurde geändert. Andere Geräte wurden abgemeldet.</p>'); } catch { /* non-fatal */ }
  }
  return json(200, { ok: true, message: 'Passwort geändert, andere Geräte abgemeldet.' },
    rotated.meta?.changes ? { 'set-cookie': sessionCookie(req, freshToken, SESSION_DAYS * 86400) } : {});
}

async function exportData(env, user) {
  const w = await getWallet(env, user); const wallet = { coins: w.coins, diamonds: w.diamonds };
  const tx = await all(env, 'SELECT kind, coins_delta, diamonds_delta, created_at FROM wallet_transactions WHERE user_id=?1 ORDER BY id DESC LIMIT 1001', user.id);
  // Snapshot 47: Kappung ehrlich melden statt still abschneiden.
  const truncated = tx.length > 1000;
  return json(200, { ok: true, export: { profile: publicUser(user, { self: true }), wallet,
    transactions: tx.slice(0, 1000), transactions_truncated: truncated } });
}

async function deactivateOrDelete(env, req, user, body, mode) {
  if (isMainAdmin(user)) return fail(403, 'main_admin_protected', 'Das Haupt-Admin-Konto kann so nicht entfernt werden.');
  if (!(await rateLimit(env, `account-remove:${user.id}`, 10, 900))) return fail(429, 'rate_limited', 'Zu viele Versuche. Bitte später erneut.');
  if (!(await verifyPassword(isStr(body.password) ? body.password : '', user.password_hash))) return fail(401, 'invalid_password', 'Passwort falsch.');
  // Snapshot 47: Bestaetigungswort auch serverseitig erzwingen (wie
  // Legacy-Pfad), nicht nur im Profil-Formular.
  const word = mode === 'deactivate' ? 'DEAKTIVIEREN' : 'LÖSCHEN';
  if ((isStr(body.confirm) ? body.confirm : '').trim().toUpperCase() !== word) {
    return fail(400, 'confirm_required', `Bitte zur Bestätigung ${word} eingeben.`);
  }
  if (mode === 'deactivate') {
    await run(env, 'UPDATE users SET deactivated_at=?1 WHERE id=?2', nowIso(), user.id);
    // Wie UI versprochen: Dating aus, Matches/Chats beenden (legacy-Pfad
    // tat das, dieser hier nicht). Fehlende Tabellen ehrlich ueberspringen.
    for (const sql of [
      'UPDATE profiles SET dating_visible=0 WHERE user_id=?1',
      `UPDATE matches SET unmatched_at=datetime('now'), unmatched_by=?1
       WHERE unmatched_at IS NULL AND (user_a_id=?1 OR user_b_id=?1)`,
    ]) { try { await run(env, sql, user.id); } catch { /* Tabelle fehlt */ } }
    await run(env, 'DELETE FROM sessions WHERE user_id=?1', user.id);
  } else {
    // Tabellen ohne FK auf users (Live/Moderation/YouTube) wuerden sonst
    // verwaiste Zeilen mit der geloeschten user_id behalten.
    const cleanup = [
      'DELETE FROM live_play_queue WHERE user_id=?1',
      'DELETE FROM live_wishes WHERE host_id=?1',
      'DELETE FROM live_messages WHERE user_id=?1',
      'DELETE FROM live_gift_events WHERE sender_id=?1 OR host_id=?1',
      'DELETE FROM live_gift_effects WHERE sender_id=?1 OR host_id=?1',
      'DELETE FROM live_memberships WHERE user_id=?1 OR host_id=?1',
      'DELETE FROM live_moderators WHERE user_id=?1',
      'DELETE FROM live_mutes WHERE user_id=?1',
      'DELETE FROM live_guest_requests WHERE user_id=?1',
      'DELETE FROM live_questions WHERE user_id=?1',
      'DELETE FROM live_poll_votes WHERE user_id=?1',
      'DELETE FROM live_team_members WHERE user_id=?1',
      'DELETE FROM live_game_scores WHERE user_id=?1',
      'DELETE FROM live_battle_scores WHERE user_id=?1',
      'DELETE FROM live_treasure_claims WHERE user_id=?1',
      'DELETE FROM live_reports WHERE reporter_id=?1 OR reported_user_id=?1',
      'DELETE FROM live_events WHERE host_id=?1',
      'DELETE FROM live_event_reminders WHERE user_id=?1',
      'DELETE FROM live_participants WHERE user_id=?1',
      'DELETE FROM live_signals WHERE sender_id=?1 OR recipient_id=?1',
      'DELETE FROM live_games WHERE host_id=?1',
      'DELETE FROM live_extra_charges WHERE user_id=?1',
      'DELETE FROM video_saves WHERE user_id=?1',
      'DELETE FROM video_reposts WHERE user_id=?1',
      'DELETE FROM video_shares WHERE user_id=?1',
      'DELETE FROM video_view_events WHERE viewer_id=?1',
      'DELETE FROM feed_feedback WHERE user_id=?1 OR creator_id=?1',
      'DELETE FROM follow_events WHERE follower_id=?1 OR following_id=?1',
      'DELETE FROM moderation_warnings WHERE user_id=?1',
      'DELETE FROM moderation_strikes WHERE user_id=?1',
      'DELETE FROM moderation_appeals WHERE user_id=?1',
      'DELETE FROM youtube_saved WHERE user_id=?1',
    ];
    for (const sql of cleanup) { try { await run(env, sql, user.id); } catch { /* Tabelle fehlt */ } }
    await run(env, 'DELETE FROM users WHERE id=?1', user.id); // cascades wallet/sessions/tokens
  }
  return json(200, { ok: true }, { 'set-cookie': sessionCookie(req, '', 0) });
}

// ---------- wallet ----------
const COIN_EUR = 0.0149, DIAMOND_EUR = 0.01; // 100 coins = 1.49 EUR, 100 diamonds = 1 EUR
function walletView(w) {
  const coinsEur = w.coins * COIN_EUR, diamondsEur = w.diamonds * DIAMOND_EUR;
  return {
    coins: w.coins, diamonds: w.diamonds,
    coins_eur: Math.round(coinsEur * 100) / 100,
    diamonds_eur: Math.round(diamondsEur * 100) / 100,
    total_eur: Math.round((coinsEur + diamondsEur) * 100) / 100,
    real_money_topup_enabled: false, // honest until PayPal/Stripe connected
  };
}
async function getWallet(env, user) {
  await run(env, 'INSERT OR IGNORE INTO wallets(user_id) VALUES(?1)', user.id);
  if (isMainAdmin(user)) {
    // Floor auch ohne Migration durchsetzen: nur MAX-anhebend, nie senkend.
    await run(env,
      `UPDATE wallets SET coins=MAX(coins,?1), diamonds=MAX(diamonds,?2), updated_at=?3
       WHERE user_id=?4 AND (coins<?1 OR diamonds<?2)`,
      WALLET_FLOOR.coins, WALLET_FLOOR.diamonds, nowIso(), user.id);
  }
  return first(env, 'SELECT * FROM wallets WHERE user_id=?1', user.id);
}
const idemKeyOk = (k) => typeof k === 'string' && /^[A-Za-z0-9_-]{8,100}$/.test(k);
// Atomic balance change with main-admin floor, in ONE D1 batch
// (transaction): the ledger row is the claim - it is inserted only if
// the post-delta balance stays >= floor and the idempotency key is new;
// the wallet update runs only if that claim row exists. A retry with
// the same key+amount is a duplicate, same key+different amount/kind
// is a conflict, insufficient/floor returns null. No partial state.
async function applyWalletDelta(env, user, coinsDelta, diamondsDelta, kind, idempotencyKey, meta = {}) {
  if (!Number.isSafeInteger(coinsDelta) || !Number.isSafeInteger(diamondsDelta)) return null;
  const key = idempotencyKey || `sys-${randomToken(16)}`;
  const existing = await first(env,
    'SELECT * FROM wallet_transactions WHERE user_id=?1 AND idempotency_key=?2', user.id, key);
  if (existing) {
    const same = existing.kind === kind
      && Number(existing.coins_delta) === coinsDelta
      && Number(existing.diamonds_delta) === diamondsDelta;
    return same
      ? { duplicate: true, tx: existing, wallet: await getWallet(env, user) }
      : { conflict: true, tx: existing, wallet: await getWallet(env, user) };
  }
  await getWallet(env, user); // row exists, main-admin floor raised first
  const floorCoins = isMainAdmin(user) ? WALLET_FLOOR.coins : 0;
  const floorDiamonds = isMainAdmin(user) ? WALLET_FLOOR.diamonds : 0;
  const results = await env.DB.batch([
    env.DB.prepare(
      `INSERT INTO wallet_transactions(user_id, kind, coins_delta, diamonds_delta, coins_after, diamonds_after, idempotency_key, meta)
       SELECT ?1,?2,?3,?4,w.coins+?3,w.diamonds+?4,?5,?6 FROM wallets w
       WHERE w.user_id=?1 AND w.coins+?3>=?7 AND w.diamonds+?4>=?8
         AND NOT EXISTS(SELECT 1 FROM wallet_transactions t WHERE t.user_id=?1 AND t.idempotency_key=?5)`)
      .bind(user.id, kind, coinsDelta, diamondsDelta, key, JSON.stringify(meta), floorCoins, floorDiamonds),
    env.DB.prepare(
      `UPDATE wallets SET coins=coins+?1, diamonds=diamonds+?2, updated_at=?3
       WHERE user_id=?4 AND coins+?1>=?5 AND diamonds+?2>=?6
         AND EXISTS(SELECT 1 FROM wallet_transactions t WHERE t.user_id=?4 AND t.idempotency_key=?7)`)
      .bind(coinsDelta, diamondsDelta, nowIso(), user.id, floorCoins, floorDiamonds, key),
  ]);
  if (results[0].meta?.changes && !results[1].meta?.changes) {
    // Snapshot 52 (KI7): Ledger-Claim ohne Wallet-Buchung darf nicht
    // stehen bleiben - ein Retry saehe sonst 'duplicate', ohne dass
    // je gebucht wurde. Claim loeschen, ehrlich als Fehlschlag melden.
    try { await run(env, 'DELETE FROM wallet_transactions WHERE user_id=?1 AND idempotency_key=?2', user.id, key); } catch { /* egal */ }
    return null;
  }
  if (!results[0].meta?.changes) {
    // Lost an idempotency race, or insufficient/floor: tell them apart.
    const raced = await first(env,
      'SELECT * FROM wallet_transactions WHERE user_id=?1 AND idempotency_key=?2', user.id, key);
    if (raced) {
      const same = raced.kind === kind && Number(raced.coins_delta) === coinsDelta
        && Number(raced.diamonds_delta) === diamondsDelta;
      return same
        ? { duplicate: true, tx: raced, wallet: await getWallet(env, user) }
        : { conflict: true, tx: raced, wallet: await getWallet(env, user) };
    }
    return null;
  }
  return { duplicate: false, wallet: await getWallet(env, user) };
}

async function walletExchange(env, req, user, body) {
  // Snapshot 48: Betrag strikt als Zahl ("100"/true/[100] sind kein Betrag).
  const direction = body.direction, amount = typeof body.amount === 'number' ? body.amount : NaN;
  if (!['coins_to_diamonds', 'diamonds_to_coins'].includes(direction)) return fail(400, 'invalid_direction', 'Ungültige Richtung.');
  if (!Number.isSafeInteger(amount) || amount <= 0 || amount > 1e12) return fail(400, 'invalid_amount', 'Ungültiger Betrag.');
  const key = typeof body.idempotency_key === 'string' ? body.idempotency_key.trim() : '';
  if (!idemKeyOk(key)) return fail(400, 'idempotency_key_invalid', 'Tausch konnte nicht sicher gestartet werden. Bitte erneut versuchen.');
  if (!(await rateLimit(env, `wallet-exchange:${user.id}`, 30, 60))) return fail(429, 'rate_limited', 'Zu viele Tausche in kurzer Zeit. Bitte kurz warten.');
  // 10% spread both ways: a round trip can never create value.
  let coinsDelta, diamondsDelta;
  if (direction === 'coins_to_diamonds') {
    diamondsDelta = Math.floor(amount * (COIN_EUR / DIAMOND_EUR) * 0.9);
    coinsDelta = -amount;
    if (diamondsDelta <= 0) return fail(400, 'amount_too_small', 'Betrag zu klein.');
  } else {
    coinsDelta = Math.floor(amount * (DIAMOND_EUR / COIN_EUR) * 0.9);
    diamondsDelta = -amount;
    if (coinsDelta <= 0) return fail(400, 'amount_too_small', 'Betrag zu klein.');
  }
  const result = await applyWalletDelta(env, user, coinsDelta, diamondsDelta, 'exchange', key, { direction });
  if (result?.conflict) return fail(409, 'idempotency_conflict', 'Dieser Tausch wurde bereits anders gestartet.');
  if (!result) {
    return isMainAdmin(user)
      ? fail(402, 'wallet_floor_protected', 'Guthaben darf nicht unter die geschützte Grenze fallen.')
      : fail(402, 'insufficient_balance', 'Nicht genug Guthaben.');
  }
  return json(200, { ok: true, duplicate: result.duplicate, wallet: walletView(result.wallet) });
}

// ---------- reports / moderation / admin ----------
async function createReport(env, req, user, body) {
  // Snapshot 48: strikt statt Coercion/Kappen ({} wurde "[object Object]"
  // als Meldungsgrund, target_type war freier Text in der Admin-Liste).
  if (!isStr(body.reason) || (body.details != null && !isStr(body.details))
      || (body.target_username != null && !isStr(body.target_username))) {
    return fail(400, 'invalid_report', 'Bitte Meldung als Text eingeben.');
  }
  const reason = body.reason.trim();
  if (!reason) return fail(400, 'reason_required', 'Bitte Grund angeben.');
  if ([...reason].length > 60) return fail(400, 'reason_too_long', 'Grund: bitte höchstens 60 Zeichen.');
  const details = (body.details || '').trim();
  if ([...details].length > 1000) return fail(400, 'details_too_long', 'Details: bitte höchstens 1000 Zeichen.');
  const targetType = body.target_type == null ? 'user' : body.target_type;
  if (!isStr(targetType) || !/^[a-z_]{1,30}$/.test(targetType)) return fail(400, 'invalid_target_type', 'Ungültiges Meldeziel.');
  if (body.target_id != null && !isStr(body.target_id) && !Number.isSafeInteger(body.target_id)) {
    return fail(400, 'invalid_target', 'Ungültiges Meldeziel.');
  }
  const context = body.context == null ? 'profile' : body.context;
  if (!['dating', 'chat', 'profile'].includes(context)) return fail(400, 'invalid_context', 'Ungültiger Melde-Kontext.');
  if (!body.target_username) return fail(400, 'target_required', 'Bitte gemeldeten Nutzer angeben.');
  if (!(await limitBy(env, req, 'report', String(user.id), 20, 3600))) return fail(429, 'rate_limited', 'Zu viele Meldungen.');
  let targetId = null;
  if (body.target_username) {
    const t = await first(env, 'SELECT id FROM users WHERE username=?1', norm(body.target_username));
    if (!t || t.id === user.id) return json(202, { ok: true }); // generic, no leak
    targetId = t.id;
  }
  try {
    // Snapshot 48: reported_id/context sind NOT NULL im Schema - ohne
    // sie endete jede Meldung hier mit 500 statt 202.
    await run(env,
      `INSERT INTO reports(reporter_id, reported_id, context, target_user_id, target_type, target_id, reason, details)
       VALUES(?1,?2,?3,?2,?4,?5,?6,?7)`,
      user.id, targetId, context, targetType,
      body.target_id != null ? String(body.target_id).slice(0, 100) : null,
      reason, details);
  } catch (e) {
    if (!String(e?.message || '').includes('UNIQUE')) throw e; // duplicate open report: silently ok
  }
  return json(202, { ok: true, message: 'Meldung erhalten.' });
}

async function audit(env, actor, action, targetId, details = {}) {
  await run(env, 'INSERT INTO admin_audit(actor_id, action, target_user_id, details) VALUES(?1,?2,?3,?4)',
    actor.id, action, targetId ?? null, JSON.stringify(details));
}
function adminUserView(u, actor) {
  // Admin list: no email/city/birthdate/wallet sums of others by default.
  // Snapshot 26: is_main_admin only for superadmins (like legacy), so a
  // plain admin cannot single out the main admin from the user list.
  return {
    id: u.id, username: u.username, display_name: u.display_name, role: roleOf(u),
    ...(actor && roleOf(actor) === 'superadmin' ? { is_main_admin: isMainAdmin(u) } : {}),
    is_banned: !!u.is_banned,
    email_verified: !!u.email_verified_at, created_at: u.created_at,
  };
}
async function adminTarget(env, actor, id) {
  const target = await first(env, 'SELECT * FROM users WHERE id=?1', Number(id));
  if (!target) return { error: fail(404, 'not_found', 'Nutzer nicht gefunden.') };
  if (isMainAdmin(target) && actor.id !== target.id) return { error: fail(403, 'main_admin_protected', 'Haupt-Admin ist geschützt.') };
  if (actor.id !== target.id && ROLES[roleOf(actor)] <= ROLES[roleOf(target)]) {
    return { error: fail(403, 'rank_too_low', 'Nur gegen niedrigere Ränge möglich.') };
  }
  return { target };
}


// ---------- Spielraeume ohne Live (Snapshot 50 KI7 + 51 KI4) ----------
// Warteraum + Beitritt per Raum/Code + Zuschauer + Spiel-Chat +
// KI-Fueller + Spiel-Engine (game-engine.js, alle 57 Spiele):
// Spielzuege/Punkte/Runden/Gewinner serverseitig, Bots Tim/Lisa
// (Standard normal = normaler Spieler) ziehen selbst, ein Mensch
// kann einen Bot-Platz mitten im Spiel uebernehmen (Sitz-Zustand
// inkl. Punkte/Hand/Zug bleibt), Chat + Spiel-Texte moderiert.
// KI-Fueller sind KEINE Fake-Menschen: keine user_id, kein Profil,
// in jeder Antwort is_ai:true + "Bot Tim (Computer)" usw.
// Kommt ein Mensch dazu, ersetzt er einen KI-Platz (auch mitten im
// Spiel): ai_fillers-1, Raumstatus/Chat/Mitglieder bleiben, der
// uebernommene Platz steht als ai_slot am Mitglied (Zustand/Punkte
// des Platzes bleiben damit zuordenbar, sobald die Spiel-Engine
// an diese Raeume angebunden ist).
// KI-Staerke: Standard "normal" = normales Spielerniveau wie jeder
// andere Spieler; erlaubt nur leicht|normal, keine ueberstarke KI.
const AI_STRENGTHS = ['leicht', 'normal'];
// Snapshot 51 (KI5, 541-550): Katalog-Grenzen auch serverseitig.
// Vorher nahm die API jedes game_type-Muster an (z. B. "gibtsnicht")
// und z. B. Schach mit max_players=20/19 Bots, obwohl das Spiel nur
// zu zweit geht. Quelle der Zahlen: live/games.js (57 Spiele).
const GAME_ROOM_CATALOG = {
  ludo:[2,4],wheel:[2,20],quiz:[2,20],vote:[2,20],heart:[2,20],countdown:[2,20],dice:[2,20],rps:[2,20],guess:[2,20],
  bingo:[2,20],memory:[2,4],reaction:[2,20],word:[2,20],truefalse:[2,20],emoji:[2,20],music:[2,20],tictactoe:[2,2],
  connect4:[2,2],battleship:[2,2],hangman:[2,20],citycountry:[2,20],card:[2,20],coin:[2,20],slot:[2,20],typing:[2,20],
  color:[2,20],songtitle:[2,20],filmemoji:[2,20],math:[2,20],general:[2,20],battlepoints:[2,20],chess:[2,2],
  checkers:[2,2],mill:[2,2],kniffel:[2,6],maumau:[2,6],stack:[2,8],domino:[2,4],sudoku:[2,20],crossword:[2,20],
  picture:[2,20],sound:[2,20],country:[2,20],footballquiz:[2,20],filmquiz:[2,20],billiard:[2,4],bowling:[2,8],
  darts:[2,8],minigolf:[2,8],racing:[2,20],snake:[2,8],blocks:[2,8],flappy:[2,20],labyrinth:[2,8],penalty:[2,20],
  basketball:[2,20],fishing:[2,20],
};
const GAME_ROOM_DDL = [
  `CREATE TABLE IF NOT EXISTS game_rooms(id INTEGER PRIMARY KEY AUTOINCREMENT,host_id INTEGER NOT NULL REFERENCES users(id) ON DELETE CASCADE,game_type TEXT NOT NULL,title TEXT NOT NULL DEFAULT '',visibility TEXT NOT NULL DEFAULT 'code' CHECK(visibility IN ('public','code')),join_code TEXT NOT NULL UNIQUE,status TEXT NOT NULL DEFAULT 'waiting' CHECK(status IN ('waiting','playing','ended')),max_players INTEGER NOT NULL DEFAULT 4,ai_fillers INTEGER NOT NULL DEFAULT 0,ai_strength TEXT NOT NULL DEFAULT 'normal' CHECK(ai_strength IN ('leicht','normal')),created_at TEXT NOT NULL DEFAULT (datetime('now')),updated_at TEXT NOT NULL DEFAULT (datetime('now')),started_at TEXT,ended_at TEXT)`,
  `CREATE TABLE IF NOT EXISTS game_room_members(room_id INTEGER NOT NULL REFERENCES game_rooms(id) ON DELETE CASCADE,user_id INTEGER NOT NULL REFERENCES users(id) ON DELETE CASCADE,role TEXT NOT NULL DEFAULT 'player' CHECK(role IN ('player','spectator')),ai_slot INTEGER,joined_at TEXT NOT NULL DEFAULT (datetime('now')),PRIMARY KEY(room_id,user_id))`,
  `CREATE TABLE IF NOT EXISTS game_room_messages(id INTEGER PRIMARY KEY AUTOINCREMENT,room_id INTEGER NOT NULL REFERENCES game_rooms(id) ON DELETE CASCADE,user_id INTEGER REFERENCES users(id) ON DELETE CASCADE,kind TEXT NOT NULL DEFAULT 'chat' CHECK(kind IN ('chat','system')),body TEXT NOT NULL,created_at TEXT NOT NULL DEFAULT (datetime('now')))`,
  `CREATE INDEX IF NOT EXISTS idx_game_room_messages_room ON game_room_messages(room_id,id)`,
  `CREATE INDEX IF NOT EXISTS idx_game_rooms_status ON game_rooms(status,visibility,id)`,
  // Snapshot 51: Engine-Zustand je Raum (Sitze/Punkte/Runde/Gewinner),
  // version fuer optimistisches Sperren bei gleichzeitigen Zuegen.
  `CREATE TABLE IF NOT EXISTS game_room_state(room_id INTEGER PRIMARY KEY REFERENCES game_rooms(id) ON DELETE CASCADE,state TEXT NOT NULL,version INTEGER NOT NULL DEFAULT 1,updated_at TEXT NOT NULL DEFAULT (datetime('now')))`,
];
// Snapshot 52 (KI7): wie Router-Compat je DB-Objekt statt global.
const gameTablesByDb = new WeakMap();
function ensureGameTables(env) {
  let gameTablesReady = gameTablesByDb.get(env.DB);
  if (!gameTablesReady) {
    gameTablesReady = (async () => {
      for (const sql of GAME_ROOM_DDL) await run(env, sql);
      // Altbestand: game_room_messages.user_id war NOT NULL und ohne
      // kind - fuer System-Nachrichten (user_id NULL) einmal umbauen.
      const cols = await all(env, 'PRAGMA table_info(game_room_messages)');
      const uid = cols.find((c) => c.name === 'user_id');
      if (uid && uid.notnull) {
        await run(env, 'ALTER TABLE game_room_messages RENAME TO game_room_messages_old51');
        await run(env, `CREATE TABLE game_room_messages(id INTEGER PRIMARY KEY AUTOINCREMENT,room_id INTEGER NOT NULL REFERENCES game_rooms(id) ON DELETE CASCADE,user_id INTEGER REFERENCES users(id) ON DELETE CASCADE,kind TEXT NOT NULL DEFAULT 'chat' CHECK(kind IN ('chat','system')),body TEXT NOT NULL,created_at TEXT NOT NULL DEFAULT (datetime('now')))`);
        await run(env, `INSERT INTO game_room_messages(id,room_id,user_id,kind,body,created_at)
          SELECT id,room_id,user_id,'chat',body,created_at FROM game_room_messages_old51`);
        await run(env, 'DROP TABLE game_room_messages_old51');
        await run(env, 'CREATE INDEX IF NOT EXISTS idx_game_room_messages_room ON game_room_messages(room_id,id)');
      } else if (!cols.some((c) => c.name === 'kind')) {
        await run(env, `ALTER TABLE game_room_messages ADD COLUMN kind TEXT NOT NULL DEFAULT 'chat'`);
      }
    })()
      .catch((e) => { gameTablesByDb.delete(env.DB); throw e; });
    gameTablesByDb.set(env.DB, gameTablesReady);
  }
  return gameTablesReady;
}
const joinCode = () => {
  const alphabet = 'ABCDEFGHJKMNPQRSTUVWXYZ23456789'; // ohne 0/O/1/I/L
  // Snapshot 52 (KI7): Rejection-Sampling statt Modulo-Bias.
  const limit = 256 - (256 % alphabet.length); let out = '';
  while (out.length < 6) {
    for (const b of crypto.getRandomValues(new Uint8Array(12))) {
      if (b < limit && out.length < 6) out += alphabet[b % alphabet.length];
    }
  }
  return out;
};
function aiStrengthOf(body, fallback = 'normal') {
  const v = body.ai_strength == null ? fallback : body.ai_strength;
  return AI_STRENGTHS.includes(v) ? v : null; // 'stark' ehrlich abgelehnt
}

// ----- Engine-Anbindung (Snapshot 51, KI4) -----
async function loadGameState(env, roomId) {
  const row = await first(env, 'SELECT state,version FROM game_room_state WHERE room_id=?1', roomId);
  return row ? { st: parseState(row.state), version: row.version } : null;
}
async function systemMessage(env, roomId, body) {
  try {
    await run(env, `INSERT INTO game_room_messages(room_id,user_id,kind,body) VALUES(?1,NULL,'system',?2)`, roomId, body);
  } catch { /* System-Nachricht darf nie einen Zug kippen */ }
}
const seatOfUser = (st, userId) => st?.players.find((x) => !x.is_ai && x.user_id === userId) || null;
// Host darf Runden weiterklicken; ist der Host kein Spieler (Zuschauer),
// darf es ein sitzender Mensch, damit das Spiel nicht haengt.
function canAdvance(room, st, user) {
  if (room.host_id === user.id) return true;
  return !!seatOfUser(st, user.id) && !st.players.some((x) => !x.is_ai && x.user_id === room.host_id);
}
// Zustand versioniert speichern; Raumstatus bei Spielende mitziehen.
// Gibt false bei Versionskonflikt (Aufrufer laedt neu und versucht es).
async function saveGameState(env, room, st, version, ended) {
  const res = await run(env,
    `UPDATE game_room_state SET state=?1,version=version+1,updated_at=?2 WHERE room_id=?3 AND version=?4`,
    JSON.stringify(st), nowIso(), room.id, version);
  if (!res.meta?.changes) return false;
  const bots = st.players.filter((x) => x.is_ai && !x.left).length;
  if (ended) {
    await run(env, `UPDATE game_rooms SET status='ended',ended_at=?1,updated_at=?1,ai_fillers=?2 WHERE id=?3 AND status='playing'`,
      nowIso(), bots, room.id);
    const w = st.players.find((x) => x.seat === st.winner_seat);
    await systemMessage(env, room.id, w
      ? `🏆 Spiel beendet – Gewinner: ${w.display_name || w.username}${w.is_ai ? ' (KI)' : ''} mit ${st.scores?.[w.seat] || 0} Punkten.`
      : '🏁 Spiel beendet.');
  } else {
    await run(env, 'UPDATE game_rooms SET ai_fillers=?1,updated_at=?2 WHERE id=?3', bots, nowIso(), room.id);
  }
  return true;
}
// Mutation mit Retry: laden -> fn(st) -> Bots ziehen -> versioniert
// speichern. fn gibt {error:{status,code,error}} oder {result,ended}.
async function mutateGameState(env, room, fn) {
  for (let attempt = 0; attempt < 4; attempt++) {
    const loaded = await loadGameState(env, room.id);
    if (!loaded) return { error: { status: 409, code: 'game_not_started', error: 'Das Spiel wurde noch nicht gestartet.' } };
    const out = fn(loaded.st);
    if (out?.error) return out;
    let ended = out?.ended || out?.result?.status === 'ended';
    let botMoves = [];
    if (!ended) {
      const bots = runBots(loaded.st, room.ai_strength || 'normal');
      botMoves = bots.moves;
      if (bots.status === 'ended') ended = true;
    }
    if (out?.tickOnly && !botMoves.length && !ended) {
      return { ...out, ended, bot_moves: botMoves, st: loaded.st }; // kein Schreiben ohne Bot-Zug
    }
    if (await saveGameState(env, room, loaded.st, loaded.version, ended)) {
      return { ...out, ended, bot_moves: botMoves, st: loaded.st };
    }
  }
  return { error: { status: 409, code: 'state_conflict', error: 'Spielstand hat sich geändert – bitte nochmal tippen.' } };
}

async function gameRoomView(env, room, viewer) {
  const members = await all(env,
    `SELECT m.user_id,m.role,m.ai_slot,m.joined_at,u.username,u.display_name
     FROM game_room_members m JOIN users u ON u.id=m.user_id
     WHERE m.room_id=?1 ORDER BY CASE m.role WHEN 'player' THEN 0 ELSE 1 END, m.joined_at, m.user_id`,
    room.id);
  const mine = members.find((m) => m.user_id === viewer.id) || null;
  const players = members.filter((m) => m.role === 'player').length;
  const loaded = room.status === 'waiting' ? null : await loadGameState(env, room.id);
  const st = loaded?.st || null;
  const mySeat = st ? seatOfUser(st, viewer.id) : null;
  const stateView = st ? gameView(st, mySeat?.seat ?? '', room.status, canAdvance(room, st, viewer)) : null;
  // Bots: im Spiel echte Sitze aus dem Engine-Zustand (Punkte inklusive),
  // im Warteraum die geplanten KI-Fueller (Bot Tim, Bot Lisa, ...).
  const ai = st
    ? st.players.filter((x) => x.is_ai).map((x) => ({
        user_id: null, username: null, display_name: `${x.display_name} (Computer)`,
        role: 'player', is_ai: true, ai_strength: room.ai_strength, is_host: false,
        seat: x.seat, score: Number(st.scores?.[x.seat] || 0), left: !!x.left,
      }))
    : Array.from({ length: room.ai_fillers }, (_, i) => ({
        user_id: null, username: null, display_name: `${BOT_NAMES[i] || `Bot ${i + 1}`} (Computer)`,
        role: 'player', is_ai: true, ai_strength: room.ai_strength, is_host: false,
        seat: `ai-${i + 1}`, score: null,
      }));
  return {
    id: room.id, game_type: room.game_type, title: room.title,
    visibility: room.visibility, status: room.status,
    waiting_room: room.status === 'waiting',
    max_players: room.max_players, players, spectators: members.length - players,
    ai_fillers: room.ai_fillers, ai_strength: room.ai_strength,
    host_id: room.host_id, is_host: room.host_id === viewer.id,
    my_role: mine ? mine.role : null, my_user_id: viewer.id,
    // Code nur fuer Mitglieder (zum Weitergeben), nie in Listen/oeffentlich.
    ...(mine ? { join_code: room.join_code } : {}),
    members: members.map((m) => {
      const seat = st ? seatOfUser(st, m.user_id) : null;
      return {
        user_id: m.user_id, username: m.username, display_name: m.display_name,
        role: m.role, is_ai: false, is_host: m.user_id === room.host_id,
        ai_slot: m.ai_slot ?? null, joined_at: m.joined_at,
        seat: seat?.seat ?? null, score: seat ? Number(st.scores?.[seat.seat] || 0) : null,
      };
    }).concat(ai),
    // Engine-Stand: Zuege (actions), Punkte, Runde, Gewinner, Rangliste.
    game: ENGINE_GAMES[room.game_type]
      ? { type: room.game_type, ...ENGINE_GAMES[room.game_type] } : { type: room.game_type },
    state: stateView,
    round: stateView?.round ?? null,
    scores: stateView?.scores ?? null,
    ranking: stateView?.ranking ?? null,
    winner: stateView?.winner ?? null,
    my_seat: mySeat?.seat ?? null,
    created_at: room.created_at, started_at: room.started_at, ended_at: room.ended_at,
  };
}
async function loadGameRoom(env, id) {
  await ensureGameTables(env);
  // Verlassene Warteraeume ehrlich beenden statt ewig "offen" zeigen.
  try {
    await run(env, `UPDATE game_rooms SET status='ended',ended_at=?1
      WHERE status='waiting' AND replace(created_at,' ','T')<?2`,
      nowIso(), new Date(Date.now() - 24 * 3600e3).toISOString());
  } catch { /* egal */ }
  return first(env, 'SELECT * FROM game_rooms WHERE id=?1', id);
}
// Mensch ersetzt einen Bot-Platz mitten im Spiel: Der Sitz (Punkte,
// Hand, Zugreihenfolge, Spielstand) bleibt, nur die Identitaet
// wechselt von Bot zu Mensch. seat=null nimmt den ersten Bot-Platz.
async function takeoverBotSeat(env, user, room, seat) {
  let taken = null;
  const out = await mutateGameState(env, room, (st) => {
    if (seatOfUser(st, user.id)) return { error: { status: 409, code: 'already_seated', error: 'Du hast schon einen Spielplatz.' } };
    const target = seat
      ? st.players.find((x) => x.seat === seat)
      : st.players.find((x) => x.is_ai && !x.left);
    if (!target || !target.is_ai || target.left) {
      return { error: { status: 409, code: 'seat_taken', error: 'Dieser Bot-Platz ist nicht (mehr) frei.' } };
    }
    taken = { seat: target.seat, botName: target.display_name };
    target.is_ai = false;
    target.user_id = user.id;
    target.username = user.username;
    target.display_name = user.display_name;
    st.message = `${user.display_name || user.username} hat den Platz von ${taken.botName} übernommen`;
    return { result: { ok: true } };
  });
  if (out.error) return out;
  const slot = Number(String(taken.seat).replace('seat-', '')) + 1;
  await run(env, `INSERT INTO game_room_members(room_id,user_id,role,ai_slot) VALUES(?1,?2,'player',?3)
    ON CONFLICT(room_id,user_id) DO UPDATE SET role='player',ai_slot=excluded.ai_slot`,
    room.id, user.id, Number.isSafeInteger(slot) ? slot : null);
  await systemMessage(env, room.id,
    `🙋 ${user.display_name || user.username} hat den Platz von ${taken.botName} (KI) übernommen – Punkte und Spielstand bleiben.`);
  return { ok: true, seat: taken.seat, replaced_bot: taken.botName, bot_moves: out.bot_moves };
}
// Sitz eines gehenden Menschen wird Bot-Platz, Spiel laeuft weiter.
async function seatToBot(env, user, room) {
  let botName = null;
  const out = await mutateGameState(env, room, (st) => {
    const seat = seatOfUser(st, user.id);
    if (!seat) return { result: { ok: true } };
    const used = new Set(st.players.filter((x) => x.is_ai).map((x) => x.display_name));
    botName = BOT_NAMES.find((n) => !used.has(n)) || 'Bot Tim';
    seat.is_ai = true; seat.user_id = null; seat.username = null;
    seat.display_name = botName; seat.left = false;
    st.message = `${botName} (KI) spielt für ${user.display_name || user.username} weiter`;
    return { result: { ok: true } };
  });
  if (!out.error && botName) {
    await systemMessage(env, room.id, `🤖 ${botName} (KI) hat den Platz von ${user.display_name || user.username} übernommen.`);
  }
  return out;
}
async function joinGameRoom(env, user, room, mode, replaceAi = false) {
  if (room.status === 'ended') return fail(409, 'room_ended', 'Dieser Spielraum ist beendet.');
  const mine = await first(env, 'SELECT role,ai_slot FROM game_room_members WHERE room_id=?1 AND user_id=?2', room.id, user.id);
  // Mitten im Spiel als Spieler rein: nur ueber einen Bot-Platz.
  if (mode === 'player' && room.status === 'playing' && mine?.role !== 'player') {
    const out = await takeoverBotSeat(env, user, room, null);
    if (out.error) return fail(out.error.status, out.error.code, out.error.error);
    return json(200, { ok: true, replaced_ai: true, seat: out.seat, ai_slot: Number(String(out.seat).replace('seat-','')) + 1, replaced_bot: out.replaced_bot,
      room: await gameRoomView(env, await loadGameRoom(env, room.id), user) });
  }
  // Spieler wird Zuschauer mitten im Spiel: Sitz geht an einen Bot.
  if (mode === 'spectator' && room.status === 'playing' && mine?.role === 'player') {
    await seatToBot(env, user, room);
    await run(env, `UPDATE game_room_members SET role='spectator',ai_slot=NULL WHERE room_id=?1 AND user_id=?2`, room.id, user.id);
    return json(200, { ok: true, replaced_ai: false, room: await gameRoomView(env, await loadGameRoom(env, room.id), user) });
  }
  let replacedAiSlot = mine?.ai_slot ?? null; let aiDecremented = false;
  if (mode === 'player' && (!mine || mine.role !== 'player')) {
    const row = await first(env, `SELECT COUNT(*) AS c FROM game_room_members WHERE room_id=?1 AND role='player'`, room.id);
    const humans = row?.c ?? 0;
    if (humans >= room.max_players) return fail(409, 'room_full', 'Dieser Spielraum ist voll.');
    const mustReplace = humans + room.ai_fillers >= room.max_players;
    if (mustReplace || replaceAi) {
      if (room.ai_fillers <= 0) return fail(409, 'room_full', 'Dieser Spielraum ist voll.');
      const dec = await run(env,
        'UPDATE game_rooms SET ai_fillers=ai_fillers-1,updated_at=?1 WHERE id=?2 AND ai_fillers>0',
        nowIso(), room.id);
      if (!dec.meta?.changes) return fail(409, 'room_full', 'Dieser Spielraum ist voll.');
      replacedAiSlot = room.ai_fillers; aiDecremented = true;
      room = await loadGameRoom(env, room.id);
    }
  } else if (mode === 'spectator' && !mine) {
    const row = await first(env, `SELECT COUNT(*) AS c FROM game_room_members WHERE room_id=?1 AND role='spectator'`, room.id);
    if ((row?.c ?? 0) >= 100) return fail(409, 'room_full', 'Zuschauer-Plätze sind voll.');
  }
  // Snapshot 52 (KI7): Kapazitaet atomar im INSERT pruefen - Zaehlen
  // + Einfuegen als zwei Schritte liess parallele Beitritte den Raum
  // ueber max_players/Zuschauer-Kappe fuellen. Mitglieder duerfen
  // ihre Rolle weiter wechseln (EXISTS-Zweig).
  const cap = mode === 'player' ? room.max_players : 100;
  const ins = await run(env, `INSERT INTO game_room_members(room_id,user_id,role,ai_slot)
    SELECT ?1,?2,?3,?4 WHERE EXISTS(SELECT 1 FROM game_room_members WHERE room_id=?1 AND user_id=?2 AND role=?3)
      OR (SELECT COUNT(*) FROM game_room_members WHERE room_id=?1 AND role=?3) < ?5
    ON CONFLICT(room_id,user_id) DO UPDATE SET role=excluded.role,ai_slot=excluded.ai_slot`,
    room.id, user.id, mode, mode === 'player' ? replacedAiSlot : null, cap);
  if (!ins.meta?.changes) {
    // Bot-Platz zurueckgeben, wenn der Beitritt doch nicht stattfand.
    if (aiDecremented) { try { await run(env, 'UPDATE game_rooms SET ai_fillers=ai_fillers+1,updated_at=?1 WHERE id=?2', nowIso(), room.id); } catch { /* egal */ } }
    return fail(409, 'room_full', 'Dieser Spielraum ist voll.');
  }
  return json(200, { ok: true, replaced_ai: replacedAiSlot != null && mode === 'player',
    ai_slot: mode === 'player' ? replacedAiSlot : null,
    room: await gameRoomView(env, room, user) });
}
async function gameRooms(env, req, user, body, path, method, url) {
  await ensureGameTables(env);
  if (path === '/api/game-rooms' && method === 'GET') {
    await loadGameRoom(env, -1); // Ablauf-Aufraeumen wie beim Laden
    const rows = await all(env,
      `SELECT r.*,u.username AS host_username,
        (SELECT COUNT(*) FROM game_room_members m WHERE m.room_id=r.id AND m.role='player') AS players,
        (SELECT COUNT(*) FROM game_room_members m WHERE m.room_id=r.id AND m.role='spectator') AS spectators
       FROM game_rooms r JOIN users u ON u.id=r.host_id
       WHERE r.visibility='public' AND r.status IN ('waiting','playing')
       ORDER BY r.id DESC LIMIT 51`);
    return json(200, { ok: true, truncated: rows.length > 50, rooms: rows.slice(0, 50).map((r) => ({
      id: r.id, game_type: r.game_type, title: r.title, status: r.status,
      waiting_room: r.status === 'waiting', host_username: r.host_username,
      max_players: r.max_players, players: r.players, spectators: r.spectators,
      ai_fillers: r.ai_fillers, ai_strength: r.ai_strength, created_at: r.created_at,
    })) }); // kein join_code in der Liste
  }
  if (path === '/api/game-rooms' && method === 'POST') {
    if (!(await rateLimit(env, `game-room-create:${user.id}`, 10, 3600))) return fail(429, 'rate_limited', 'Zu viele Spielräume in kurzer Zeit.');
    if (!isStr(body.game_type) || !GAME_ROOM_CATALOG[body.game_type]) return fail(400, 'invalid_game', 'Ungültiges Spiel. Bitte eines der 57 Spiele wählen.');
    const [gameMin, gameMax] = GAME_ROOM_CATALOG[body.game_type];
    const title = body.title == null ? '' : (isStr(body.title) ? body.title.trim() : null);
    if (title === null || [...title].length > 80 || hasControlChars(title)) return fail(400, 'invalid_title', 'Titel: bitte höchstens 80 Zeichen.');
    const visibility = body.visibility == null ? 'code' : body.visibility;
    if (!['public', 'code'].includes(visibility)) return fail(400, 'invalid_visibility', 'Ungültige Sichtbarkeit.');
    const maxPlayers = body.max_players == null ? gameMax : body.max_players;
    if (!Number.isSafeInteger(maxPlayers) || maxPlayers < gameMin || maxPlayers > gameMax) return fail(400, 'invalid_max_players', `Spielerzahl für dieses Spiel: ${gameMin} bis ${gameMax}.`);
    const aiFillers = body.ai_fillers == null ? 0 : body.ai_fillers;
    if (!Number.isSafeInteger(aiFillers) || aiFillers < 0 || aiFillers > maxPlayers - 1) return fail(400, 'invalid_ai_fillers', 'KI-Mitspieler: 0 bis Spielerzahl minus 1.');
    const aiStrength = aiStrengthOf(body);
    if (!aiStrength) return fail(400, 'ai_strength_not_allowed', 'KI-Stärke nur leicht oder normal (normales Spielerniveau) – keine überstarke KI.');
    if (title) {
      const mod = await moderate(env, user, title, 'chat');
      if (!mod.allowed) return moderationFail(mod);
    }
    let room = null;
    for (let attempt = 0; attempt < 5 && !room; attempt++) {
      try {
        const res = await run(env,
          `INSERT INTO game_rooms(host_id,game_type,title,visibility,join_code,max_players,ai_fillers,ai_strength)
           VALUES(?1,?2,?3,?4,?5,?6,?7,?8)`,
          user.id, body.game_type, title, visibility, joinCode(), maxPlayers, aiFillers, aiStrength);
        room = await first(env, 'SELECT * FROM game_rooms WHERE id=?1', res.meta?.last_row_id);
      } catch (e) { if (!String(e?.message || '').includes('UNIQUE')) throw e; }
    }
    if (!room) return fail(503, 'room_create_failed', 'Spielraum konnte nicht erstellt werden. Bitte erneut versuchen.');
    await run(env, `INSERT INTO game_room_members(room_id,user_id,role) VALUES(?1,?2,'player')`, room.id, user.id);
    return json(201, { ok: true, room: await gameRoomView(env, room, user) });
  }
  if (path === '/api/game-rooms/catalog' && method === 'GET') {
    return json(200, { ok: true, games: Object.entries(ENGINE_GAMES).map(([type, g]) => ({ type, ...g })) });
  }
  if (path === '/api/game-rooms/join' && method === 'POST') {
    // Code-Raten drosseln (pro Konto + IP), Antwort ohne Code-Leak.
    if (!(await rateLimit(env, `game-room-join:${user.id}`, 20, 3600))) return fail(429, 'rate_limited', 'Zu viele Beitrittsversuche. Bitte später erneut.');
    if (!(await limitBy(env, req, 'game-room-join-ip', '', 30, 3600))) return fail(429, 'rate_limited', 'Zu viele Beitrittsversuche. Bitte später erneut.');
    const code = isStr(body.code) ? body.code.trim().toUpperCase() : '';
    const mode = body.mode == null ? 'player' : body.mode;
    if (!['player', 'spectator'].includes(mode)) return fail(400, 'invalid_mode', 'Bitte als Spieler oder Zuschauer beitreten.');
    if (!/^[A-Z2-9]{6}$/.test(code)) return fail(404, 'room_not_found', 'Spielraum nicht gefunden. Bitte Code prüfen.');
    if (body.replace_ai != null && typeof body.replace_ai !== 'boolean') return fail(400, 'invalid_replace_ai', 'Ungültige Angabe.');
    const found = await first(env, 'SELECT id FROM game_rooms WHERE join_code=?1', code);
    if (!found) return fail(404, 'room_not_found', 'Spielraum nicht gefunden. Bitte Code prüfen.');
    return joinGameRoom(env, user, await loadGameRoom(env, found.id), mode, body.replace_ai === true);
  }
  const m = /^\/api\/game-rooms\/(\d+)(?:\/(join|leave|start|end|ai|messages|action|takeover))?$/.exec(path);
  if (!m) return fail(404, 'not_found', 'Nicht gefunden.');
  let room = await loadGameRoom(env, Number(m[1]));
  const action = m[2] || null;
  const allowed = !action ? ['GET'] : action === 'messages' ? ['GET', 'POST'] : ['POST'];
  if (!allowed.includes(method)) return json(405, { ok: false, code: 'method_not_allowed', error: 'Methode nicht erlaubt.' }, { allow: allowed.join(', ') });
  if (!room) return fail(404, 'room_not_found', 'Spielraum nicht gefunden.');
  const mine = await first(env, 'SELECT role FROM game_room_members WHERE room_id=?1 AND user_id=?2', room.id, user.id);
  if (!action && method === 'GET') {
    if (!mine && room.visibility !== 'public') return fail(404, 'room_not_found', 'Spielraum nicht gefunden.');
    // Faellige Bot-Zuege (Zeit-/Gleichzeitig-Spiele) beim Pollen
    // ausfuehren, damit Bot-Spiele auch fuer Zuschauer weiterlaufen.
    if (mine && room.status === 'playing') {
      await mutateGameState(env, room, () => ({ result: { ok: true, tick: true }, tickOnly: true }));
      room = await loadGameRoom(env, room.id);
    }
    return json(200, { ok: true, room: await gameRoomView(env, room, user) });
  }
  if (action === 'join') {
    if (!mine && room.visibility !== 'public') return fail(404, 'room_not_found', 'Spielraum nicht gefunden. Bitte Code prüfen.');
    const mode = body.mode == null ? 'player' : body.mode;
    if (!['player', 'spectator'].includes(mode)) return fail(400, 'invalid_mode', 'Bitte als Spieler oder Zuschauer beitreten.');
    if (body.replace_ai != null && typeof body.replace_ai !== 'boolean') return fail(400, 'invalid_replace_ai', 'Ungültige Angabe.');
    return joinGameRoom(env, user, room, mode, body.replace_ai === true);
  }
  if (!mine) return fail(403, 'not_a_member', 'Bitte zuerst dem Spielraum beitreten.');
  if (action === 'leave') {
    if (room.status === 'playing' && mine.role === 'player' && room.host_id !== user.id) {
      await seatToBot(env, user, room); // Bot spielt den Platz weiter
    }
    await run(env, 'DELETE FROM game_room_members WHERE room_id=?1 AND user_id=?2', room.id, user.id);
    if (room.host_id === user.id && room.status !== 'ended') {
      await run(env, `UPDATE game_rooms SET status='ended',ended_at=?1,updated_at=?1 WHERE id=?2`, nowIso(), room.id);
      return json(200, { ok: true, room_ended: true });
    }
    return json(200, { ok: true, room_ended: false });
  }
  if (action === 'messages' && method === 'GET') {
    const after = Number(url.searchParams.get('after') || 0);
    if (!Number.isSafeInteger(after) || after < 0) return fail(400, 'invalid_after', 'Ungültige Nachrichten-Position.');
    const rows = await all(env,
      `SELECT g.id,g.body,g.kind,g.created_at,u.username,u.display_name,m.role
       FROM game_room_messages g LEFT JOIN users u ON u.id=g.user_id
       LEFT JOIN game_room_members m ON m.room_id=g.room_id AND m.user_id=g.user_id
       WHERE g.room_id=?1 AND g.id>?2 ORDER BY g.id ASC LIMIT 101`, room.id, after);
    return json(200, { ok: true, truncated: rows.length > 100,
      messages: rows.slice(0, 100).map((r) => r.kind === 'system'
        ? { ...r, username: null, display_name: 'Flivanto', role: null, is_ai: false, is_system: true }
        : { ...r, is_ai: false, is_system: false }) });
  }
  if (action === 'messages' && method === 'POST') {
    if (room.status === 'ended') return fail(409, 'room_ended', 'Dieser Spielraum ist beendet.');
    if (!(await rateLimit(env, `game-room-chat:${user.id}`, 30, 60))) return fail(429, 'rate_limited', 'Zu viele Nachrichten in kurzer Zeit.');
    const text = isStr(body.body) ? body.body.trim() : isStr(body.text) ? body.text.trim() : '';
    if (!text || [...text].length > 500) return fail(400, 'invalid_message', 'Nachricht: bitte 1 bis 500 Zeichen.');
    // Gleiche Moderation wie Chatraeume (Verwarnung/Strike, Haupt-
    // Admin nur blockiert). KI schreibt hier nie als Mensch mit.
    const mod = await moderate(env, user, text, 'chat');
    if (!mod.allowed) return moderationFail(mod);
    const res = await run(env, 'INSERT INTO game_room_messages(room_id,user_id,body) VALUES(?1,?2,?3)', room.id, user.id, text);
    return json(201, { ok: true, message: { id: res.meta?.last_row_id, body: text, kind: 'chat', username: user.username, display_name: user.display_name, role: mine.role, is_ai: false, is_system: false, created_at: nowIso() } });
  }
  if (action === 'takeover') {
    if (room.status === 'ended') return fail(409, 'room_ended', 'Dieser Spielraum ist beendet.');
    if (mine.role === 'player') return fail(409, 'already_seated', 'Du hast schon einen Spielplatz.');
    const seat = isStr(body.seat) ? body.seat : isStr(body.seatId) ? body.seatId : null;
    if (room.status === 'waiting') {
      // Warteraum: Bot-Fueller-Platz uebernehmen = als Spieler rein, ein Bot weniger.
      return joinGameRoom(env, user, room, 'player', true);
    }
    const out = await takeoverBotSeat(env, user, room, seat);
    if (out.error) return fail(out.error.status, out.error.code, out.error.error);
    return json(200, { ok: true, replaced_ai: true, seat: out.seat, ai_slot: Number(String(out.seat).replace('seat-','')) + 1, replaced_bot: out.replaced_bot,
      room: await gameRoomView(env, await loadGameRoom(env, room.id), user) });
  }
  if (action === 'action') {
    if (room.status === 'ended') return fail(409, 'room_ended', 'Dieser Spielraum ist beendet.');
    if (room.status !== 'playing') return fail(409, 'game_not_started', 'Das Spiel wurde noch nicht gestartet.');
    if (!(await rateLimit(env, `game-room-action:${user.id}`, 300, 60))) return fail(429, 'rate_limited', 'Zu viele Spielzüge in kurzer Zeit.');
    const move = isStr(body.action) ? body.action : '';
    if (!/^[a-z]{2,12}$/.test(move)) return fail(400, 'invalid_action', 'Ungültiger Spielzug.');
    const params = (body.body && typeof body.body === 'object' && !Array.isArray(body.body)) ? body.body
      : (body.params && typeof body.params === 'object' && !Array.isArray(body.params)) ? body.params : body;
    // Text-Spielzuege (Wort/Stadt-Land-Fluss/Tippen) serverseitig
    // moderieren wie den Chat - direkter API-Aufruf umgeht nichts.
    // Snapshot 52 (KI7): Text-Zuege hart kappen, bevor sie im
    // Engine-Zustand landen (vorher bis 32-KB-Body je Zug/Antwort).
    if (Array.isArray(params.answers) && params.answers.length > 20) return fail(400, 'invalid_action', 'Zu viele Antworten.');
    const texts = [params.text, ...(Array.isArray(params.answers) ? params.answers : [])]
      .filter((x) => isStr(x) && x.trim());
    if (texts.some((x) => [...x].length > 500)) return fail(400, 'invalid_action', 'Spielzug-Text: bitte höchstens 500 Zeichen.');
    for (const text of texts) {
      const mod = await moderate(env, user, text.slice(0, 500), 'chat');
      if (!mod.allowed) return moderationFail(mod);
    }
    if (move === 'tick') {
      // Nur faellige Bot-Zuege ausloesen (auch Zuschauer duerfen das).
      const out = await mutateGameState(env, room, () => ({ result: { ok: true, tick: true }, tickOnly: true }));
      if (out.error) return fail(out.error.status, out.error.code, out.error.error);
      return json(200, { ok: true, bot_moves: out.bot_moves, ended: !!out.ended,
        room: await gameRoomView(env, await loadGameRoom(env, room.id), user) });
    }
    if (mine.role !== 'player') return fail(403, 'spectator_cannot_play', 'Zuschauer können zusehen und chatten, aber nicht spielen. Übernimm einen Bot-Platz, um mitzuspielen.');
    const out = await mutateGameState(env, room, (st) => {
      const seat = seatOfUser(st, user.id);
      if (!seat) return { error: { status: 403, code: 'not_a_player', error: 'Du hast keinen Spielplatz in diesem Spiel.' } };
      const result = gamePlay(st, seat.seat, canAdvance(room, st, user), move, params, []);
      return result?.error ? { error: result.error } : { result };
    });
    if (out.error) return fail(out.error.status, out.error.code, out.error.error);
    const { status: _s, ...result } = out.result || {};
    return json(200, { ok: true, result, bot_moves: out.bot_moves, ended: !!out.ended,
      room: await gameRoomView(env, await loadGameRoom(env, room.id), user) });
  }
  // Ab hier nur Host: Start/Ende/KI-Fueller einstellen.
  if (room.host_id !== user.id) return fail(403, 'host_only', 'Nur der Host kann das.');
  if (action === 'ai') {
    if (room.status !== 'waiting') return fail(409, 'game_already_started', 'KI-Mitspieler nur im Warteraum änderbar.');
    const aiFillers = body.ai_fillers == null ? room.ai_fillers : body.ai_fillers;
    const playersRow = await first(env, `SELECT COUNT(*) AS c FROM game_room_members WHERE room_id=?1 AND role='player'`, room.id);
    const roomCap = Math.min(room.max_players, GAME_ROOM_CATALOG[room.game_type]?.[1] ?? room.max_players);
    if (!Number.isSafeInteger(aiFillers) || aiFillers < 0 || (playersRow?.c ?? 0) + aiFillers > roomCap) {
      return fail(400, 'invalid_ai_fillers', 'KI-Mitspieler passen nicht in diesen Raum.');
    }
    const aiStrength = aiStrengthOf(body, room.ai_strength);
    if (!aiStrength) return fail(400, 'ai_strength_not_allowed', 'KI-Stärke nur leicht oder normal (normales Spielerniveau) – keine überstarke KI.');
    await run(env, 'UPDATE game_rooms SET ai_fillers=?1,ai_strength=?2,updated_at=?3 WHERE id=?4', aiFillers, aiStrength, nowIso(), room.id);
    return json(200, { ok: true, room: await gameRoomView(env, await loadGameRoom(env, room.id), user) });
  }
  if (action === 'start') {
    if (room.status !== 'waiting') return fail(409, 'not_waiting', 'Dieser Spielraum wartet nicht mehr.');
    const meta = ENGINE_GAMES[room.game_type];
    if (!meta) return fail(400, 'invalid_game', 'Ungültiges Spiel.');
    const humans = await all(env,
      `SELECT m.user_id,u.username,u.display_name FROM game_room_members m JOIN users u ON u.id=m.user_id
       WHERE m.room_id=?1 AND m.role='player'
       ORDER BY CASE WHEN m.user_id=?2 THEN 0 ELSE 1 END, m.joined_at, m.user_id`, room.id, room.host_id);
    const seated = humans.length + room.ai_fillers;
    if (seated < meta.min) return fail(409, 'not_enough_players', `Mindestens ${meta.min} Spieler nötig – oder KI-Mitspieler als Füller hinzufügen.`);
    if (seated > meta.max) return fail(409, 'too_many_players', `Dieses Spiel geht mit höchstens ${meta.max} Spielern.`);
    // Sitze: Menschen zuerst (Host zuerst), dann Bots Tim/Lisa/...
    const players = humans.map((h, i) => gamePlayer(
      { seat: `seat-${i}`, user_id: h.user_id, username: h.username, display_name: h.display_name }, i));
    for (let i = 0; i < room.ai_fillers; i++) {
      players.push(gamePlayer(
        { seat: `seat-${players.length}`, user_id: null, username: null, display_name: BOT_NAMES[i] || `Bot ${i + 1}`, is_ai: true },
        players.length));
    }
    const st = { type: room.game_type, title: meta.title, players, scores: {}, winner_seat: null, message: 'Spiel läuft' };
    gameInit(st);
    const bots = runBots(st, room.ai_strength || 'normal'); // Bots duerfen anfangen/mitziehen
    const ins = await run(env,
      `INSERT INTO game_room_state(room_id,state,version) VALUES(?1,?2,1)
       ON CONFLICT(room_id) DO NOTHING`, room.id, JSON.stringify(st));
    if (!ins.meta?.changes) return fail(409, 'already_started', 'Das Spiel läuft schon.');
    const upd = await run(env, `UPDATE game_rooms SET status='playing',started_at=?1,updated_at=?1 WHERE id=?2 AND status='waiting'`, nowIso(), room.id);
    if (!upd.meta?.changes) {
      await run(env, 'DELETE FROM game_room_state WHERE room_id=?1', room.id);
      return fail(409, 'already_started', 'Das Spiel läuft schon.');
    }
    if (bots.status === 'ended') {
      await saveGameState(env, { ...room, status: 'playing' }, st, 1, true);
    }
    const botNames = players.filter((x) => x.is_ai).map((x) => x.display_name);
    await systemMessage(env, room.id,
      `🎮 Spiel gestartet: ${meta.icon} ${meta.title}` +
      (botNames.length ? ` – mit ${botNames.join(', ')} (KI, Stärke ${room.ai_strength}, wie ein normaler Spieler). Ihren Platz kannst du übernehmen.` : '.'));
    return json(200, { ok: true, bot_moves: bots.moves,
      room: await gameRoomView(env, await loadGameRoom(env, room.id), user) });
  }
  if (action === 'end') {
    if (room.status === 'ended') return fail(409, 'room_ended', 'Dieser Spielraum ist schon beendet.');
    if (room.status === 'playing') {
      // Gewinner ehrlich nach Punkten bestimmen statt einfach abbrechen.
      const out = await mutateGameState(env, room, (st) => {
        const seat = seatOfUser(st, user.id);
        const result = gamePlay(st, seat?.seat ?? '', true, 'finish', {}, []);
        return result?.error ? { error: result.error } : { result, ended: true };
      });
      if (out.error) return fail(out.error.status, out.error.code, out.error.error);
    } else {
      await run(env, `UPDATE game_rooms SET status='ended',ended_at=?1,updated_at=?1 WHERE id=?2`, nowIso(), room.id);
    }
    return json(200, { ok: true, room: await gameRoomView(env, await loadGameRoom(env, room.id), user) });
  }
  return fail(404, 'not_found', 'Nicht gefunden.');
}

// ---------- router ----------
export async function handleRequest(req, env) {
  try {
    const url = new URL(req.url);
    // Snapshot 49: doppelte Slashes wie Router/Legacy normalisieren.
    const path = url.pathname.replace(/\/{2,}/g, '/').replace(/\/+$/, '') || '/';
    const method = req.method.toUpperCase();

    if (path === '/api/health' && method === 'GET') {
      let db = false;
      try { await first(env, 'SELECT 1 AS c FROM users LIMIT 1'); db = true; } catch { /* db false */ }
      // Snapshot 47: keine Nutzerzahl oeffentlich (Health ist ohne Login).
      // Snapshot 48: DB-Ausfall ehrlich 503 statt 200 mit ok:false.
      return json(db ? 200 : 503, {
        ok: db, app: 'Flivanto', db,
        email_verification: emailConfigured(env),
        real_money_topup_enabled: false,
        upload_enabled: false, // ehrlich: kein Video-Upload (YouTube-Bereich statt Upload)
        captcha: false, human_checkbox_only: true,
      });
    }
    if (path === '/api/verify-email' && method === 'GET') {
      return verifyLandingPage(url.searchParams.get('token') || '');
    }
    if (path === '/api/password-reset/confirm-page' && method === 'GET') {
      // Scanner-safe like verify: GET consumes nothing, the form POSTs
      // the token once with the new password, then lands on login.
      const token = url.searchParams.get('token') || '';
      const html = `<!doctype html><html lang="de"><meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<title>Flivanto – Neues Passwort</title>
<body style="font-family:system-ui;background:#0b0614;color:#fff;text-align:center;padding:3rem 1rem">
<h1>🔥 Flivanto</h1><p>Neues Passwort setzen (mind. 8 Zeichen):</p>
<form id="f" style="display:flex;flex-direction:column;gap:12px;max-width:340px;margin:0 auto">
<input id="p1" type="password" autocomplete="new-password" placeholder="Neues Passwort" required
 style="padding:13px;border-radius:14px;border:1px solid #ffffff33;background:#00000055;color:#fff;font-size:16px">
<input id="p2" type="password" autocomplete="new-password" placeholder="Passwort wiederholen" required
 style="padding:13px;border-radius:14px;border:1px solid #ffffff33;background:#00000055;color:#fff;font-size:16px">
<label style="font-size:14px"><input type="checkbox" id="human" required> Ich bin kein Roboter</label>
<button style="border:0;border-radius:999px;padding:14px;font-weight:800;font-size:16px;cursor:pointer;background:linear-gradient(90deg,#ff2e88,#7b2bff,#2255ff);color:#fff">Passwort speichern</button>
</form><p id="s" role="status"></p>
<script>
document.getElementById('f').onsubmit=async e=>{e.preventDefault();
 const s=document.getElementById('s'),p1=document.getElementById('p1').value,p2=document.getElementById('p2').value;
 if(p1.length<8){s.textContent='Passwort mindestens 8 Zeichen.';return}
 if(p1!==p2){s.textContent='Die Passwörter stimmen nicht überein.';return}
 s.textContent='Wird gespeichert …';
 try{const r=await fetch('/api/password-reset/confirm',{method:'POST',
  headers:{'content-type':'application/json','x-flivanto-csrf':'1'},
  body:JSON.stringify({token:${scriptJson(token)},password:p1,human:document.getElementById('human').checked})});
  const d=await r.json().catch(()=>({}));
  if(r.ok&&d.ok){s.textContent='Passwort geändert. Du wirst zur Anmeldung weitergeleitet …';
   setTimeout(()=>location.href='/',1200);}
  else{s.textContent=d.error||'Link ungültig oder abgelaufen.';const a=document.createElement('a');a.href='/';a.style.color='#ff8fbf';a.textContent='Zur Anmeldung – dort kannst du einen neuen Link anfordern';s.append(document.createElement('br'),document.createElement('br'),a);}
 }catch(err){s.textContent='Fehler. Bitte Link erneut öffnen.'}};
</script></body></html>`;
      return new Response(html, { headers: { 'content-type': 'text/html; charset=utf-8', 'cache-control': 'no-store', 'x-content-type-options': 'nosniff', 'referrer-policy': 'no-referrer', 'content-security-policy': LANDING_CSP } });
    }
    if (!path.startsWith('/api/')) return fail(404, 'not_found', 'Nicht gefunden.');

    // Snapshot 48: bekannter Pfad + falsche Methode ehrlich 405 mit
    // Allow statt irrefuehrend 401/404. Admin/Moderation bewusst NICHT
    // hier: ohne Rang bleibt der Bereich unsichtbar (404).
    const ROUTE_METHODS = {
      '/api/health': ['GET'], '/api/verify-email': ['GET', 'POST'],
      '/api/password-reset/confirm-page': ['GET'],
      '/api/register': ['POST'], '/api/login': ['POST'],
      '/api/resend-verification': ['POST'],
      '/api/password-reset/request': ['POST'], '/api/password-reset/confirm': ['POST'],
      '/api/wallet/topup': ['POST'], '/api/me': ['GET'],
      '/api/me/profile': ['PATCH'], '/api/me/password': ['POST'],
      '/api/me/export': ['GET'], '/api/me/deactivate': ['POST'],
      '/api/me/delete': ['POST'], '/api/logout': ['POST'],
      '/api/logout-all': ['POST'], '/api/me/sessions': ['GET'],
      '/api/me/sessions/revoke': ['POST'], '/api/wallet': ['GET'],
      '/api/wallet/transactions': ['GET'], '/api/wallet/exchange': ['POST'],
      '/api/report': ['POST'],
      '/api/game-rooms': ['GET', 'POST'], '/api/game-rooms/join': ['POST'], '/api/game-rooms/catalog': ['GET'],
    };
    const allowedMethods = ROUTE_METHODS[path]
      || (/^\/api\/users\/[a-z0-9._-]+$/.test(path) ? ['GET'] : null);
    if (allowedMethods && !allowedMethods.includes(method)) {
      return json(405, { ok: false, code: 'method_not_allowed', error: 'Methode nicht erlaubt.' },
        { allow: allowedMethods.join(', ') });
    }

    let body = {};
    if (method !== 'GET') {
      if (!csrfOk(req, env)) return fail(403, 'csrf', 'Anfrage abgelehnt. Bitte App neu laden.');
      const parsed = await readBody(req);
      if (parsed.error) return parsed.error;
      body = parsed.body;
    }

    // public auth
    if (path === '/api/register' && method === 'POST') return register(env, req, body);
    if (path === '/api/login' && method === 'POST') return login(env, req, body);
    if (path === '/api/verify-email' && method === 'POST') return verifyEmail(env, req, body);
    if (path === '/api/resend-verification' && method === 'POST') return resendVerification(env, req, body);
    if (path === '/api/password-reset/request' && method === 'POST') return passwordResetRequest(env, req, body);
    if (path === '/api/password-reset/confirm' && method === 'POST') return passwordResetConfirm(env, req, body);
    if (path === '/api/wallet/topup' && method === 'POST') {
      return fail(503, 'topup_not_enabled', 'Echtgeld-Aufladung ist noch nicht aktiviert. Es wurde nichts abgebucht.');
    }

    // everything below needs a verified adult session
    const user = await requireUser(env, req);
    if (!user) return fail(401, 'login_required', 'Bitte anmelden.');
    // Snapshot 52 (KI7): Strike-Sperre auch hier (Defense in Depth zum
    // Router-Gate) - bestehende Sitzung darf nicht weiter alles nutzen.
    // /api/me (Sperr-Anzeige/Einspruch) und Logout bleiben offen.
    if (!isMainAdmin(user) && user.suspended_until
        && String(user.suspended_until).replace(' ', 'T') > nowIso()
        && !((path === '/api/me' && method === 'GET') || path === '/api/logout' || path === '/api/logout-all')) {
      const until = new Date(String(user.suspended_until).replace(' ', 'T'));
      return fail(403, 'suspended', '🚫 Konto gesperrt' + (Number.isNaN(until.getTime()) ? '.' : ' bis ' + until.toLocaleString('de-DE') + '.'));
    }

    if (path === '/api/me' && method === 'GET') return json(200, { ok: true, user: publicUser(user, { self: true }) });
    if (path === '/api/me/profile' && method === 'PATCH') return patchProfile(env, req, user, body);
    if (path === '/api/me/password' && method === 'POST') return changePassword(env, req, user, body);
    if (path === '/api/me/export' && method === 'GET') return exportData(env, user);
    if (path === '/api/me/deactivate' && method === 'POST') return deactivateOrDelete(env, req, user, body, 'deactivate');
    if (path === '/api/me/delete' && method === 'POST') return deactivateOrDelete(env, req, user, body, 'delete');
    if (path === '/api/logout' && method === 'POST') {
      await run(env, 'DELETE FROM sessions WHERE id=?1', user.session_id);
      return json(200, { ok: true }, { 'set-cookie': sessionCookie(req, '', 0) });
    }
    if (path === '/api/logout-all' && method === 'POST') {
      await run(env, 'DELETE FROM sessions WHERE user_id=?1', user.id);
      return json(200, { ok: true }, { 'set-cookie': sessionCookie(req, '', 0) });
    }
    if (path === '/api/me/sessions' && method === 'GET') {
      const rows = await all(env,
        "SELECT id, user_agent, created_at, last_seen_at, expires_at FROM sessions WHERE user_id=?1 AND replace(expires_at,' ','T')>?2 ORDER BY CASE WHEN id=?3 THEN 0 ELSE 1 END, id DESC LIMIT 101", user.id, nowIso(), user.session_id);
      // Snapshot 47: begrenzt + ehrlich, aktuelles Geraet steht vorn.
      return json(200, { ok: true, truncated: rows.length > 100,
        sessions: rows.slice(0, 100).map((s) => ({ ...s, last_seen_at: s.last_seen_at || s.created_at, current: s.id === user.session_id })) });
    }
    if (path === '/api/me/sessions/revoke' && method === 'POST') {
      if (!Number.isSafeInteger(body.id) || body.id <= 0) return fail(400, 'invalid_id', 'Ungültige Sitzung.');
      const r = await run(env, 'DELETE FROM sessions WHERE id=?1 AND user_id=?2', body.id, user.id);
      if (!r.meta?.changes) return fail(404, 'not_found', 'Sitzung nicht gefunden.');
      return json(200, { ok: true });
    }

    const userMatch = /^\/api\/users\/([a-z0-9._-]+)$/.exec(path);
    if (userMatch && method === 'GET') {
      const target = await first(env,
        `SELECT u.*, p.account_visibility AS account_visibility,
                p.show_city AS profile_show_city, p.show_distance AS profile_show_distance
         FROM users u LEFT JOIN profiles p ON p.user_id = u.id
         WHERE u.username=?1 AND u.email_verified_at IS NOT NULL
         AND (u.is_banned=0 OR COALESCE(u.is_main_admin,0)=1 OR (lower(u.username)='mrflammenfurz' AND (COALESCE(u.is_admin,0)=1 OR u.role IN ('admin','superadmin'))))
         AND u.deactivated_at IS NULL`, userMatch[1]);
      if (!target || !adultOk(target.birthdate)) return fail(404, 'not_found', 'Profil nicht gefunden.');
      let canSee = target.id === user.id || (target.account_visibility || 'public') === 'public';
      if (!canSee && target.account_visibility === 'followers') {
        try {
          canSee = !!(await first(env,
            'SELECT 1 AS x FROM follows WHERE follower_id=?1 AND following_id=?2', user.id, target.id));
        } catch { canSee = false; }
      }
      return json(200, { ok: true, user: publicUser(target, { self: target.id === user.id, canSee }) });
    }

    if (path === '/api/wallet' && method === 'GET') {
      return json(200, { ok: true, wallet: walletView(await getWallet(env, user)) });
    }
    if (path === '/api/wallet/transactions' && method === 'GET') {
      // Snapshot 37: alle Buchungen an einer Stelle (Tausch/Admin, Shop,
      // Live-Geschenke gesendet/erhalten, Live-Extras). Jede Quelle einzeln
      // abgesichert, falls eine Tabelle in der Live-DB noch fehlt.
      const kind = url.searchParams.get('kind');
      const src = async (sql, ...a) => { try { return await all(env, sql, ...a); } catch (e) { return []; } };
      // Snapshot 47: kind-Filter in die Quellen druecken, sonst fallen
      // aeltere Buchungen der gesuchten Art hinter die 201er-Kappung
      // anderer Arten und fehlen trotz truncated-Hinweis ganz.
      const want = (...kinds) => !kind || kinds.includes(kind);
      let rows = kind
        ? await src('SELECT id,kind,coins_delta,diamonds_delta,coins_after,diamonds_after,created_at FROM wallet_transactions WHERE user_id=?1 AND kind=?2 ORDER BY id DESC LIMIT 201', user.id, kind)
        : await src('SELECT id,kind,coins_delta,diamonds_delta,coins_after,diamonds_after,created_at FROM wallet_transactions WHERE user_id=?1 ORDER BY id DESC LIMIT 201', user.id);
      const shop = want('shop') ? await src(`SELECT id,'shop' AS kind,
        (CASE WHEN pay_currency='coins' THEN -price_amount ELSE 0 END)
          + (CASE WHEN grant_type='coins' THEN grant_amount ELSE 0 END) AS coins_delta,
        (CASE WHEN pay_currency='diamonds' THEN -price_amount ELSE 0 END)
          + (CASE WHEN grant_type='diamonds' THEN grant_amount ELSE 0 END) AS diamonds_delta,
        NULL AS coins_after,NULL AS diamonds_after,created_at,item_id AS detail
        FROM shop_purchases WHERE user_id=?1 AND applied=1 ORDER BY id DESC LIMIT 201`, user.id) : [];
      const sent = want('live_gift_sent') ? await src(`SELECT id,'live_gift_sent' AS kind,-coins AS coins_delta,0 AS diamonds_delta,
        NULL AS coins_after,NULL AS diamonds_after,created_at,gift_name AS detail
        FROM live_gift_events WHERE sender_id=?1 AND applied=1 ORDER BY id DESC LIMIT 201`, user.id) : [];
      const recv = want('live_gift_received') ? await src(`SELECT id,'live_gift_received' AS kind,0 AS coins_delta,diamonds AS diamonds_delta,
        NULL AS coins_after,NULL AS diamonds_after,created_at,gift_name AS detail
        FROM live_gift_events WHERE host_id=?1 AND applied=1 ORDER BY id DESC LIMIT 201`, user.id) : [];
      const extra = want('live_extra') ? await src(`SELECT id,'live_extra' AS kind,-coins AS coins_delta,0 AS diamonds_delta,
        NULL AS coins_after,NULL AS diamonds_after,created_at,action AS detail
        FROM live_extra_charges WHERE user_id=?1 AND applied=1 ORDER BY id DESC LIMIT 201`, user.id) : [];
      const treasure = want('live_treasure') ? await src(`SELECT id,'live_treasure' AS kind,coins AS coins_delta,
        0 AS diamonds_delta,NULL AS coins_after,NULL AS diamonds_after,created_at,
        'Schatztruhe' AS detail
        FROM live_treasure_claims WHERE user_id=?1 AND applied=1 ORDER BY id DESC LIMIT 201`, user.id) : [];
      // Snapshot 42: Geschenk-Events (0 Delta, Entitlement) und alte
      // Legacy-Admin-Anpassungen gehoeren auch in den Verlauf.
      const giftSent = want('gift_sent') ? await src(`SELECT id,'gift_sent' AS kind,0 AS coins_delta,0 AS diamonds_delta,
        NULL AS coins_after,NULL AS diamonds_after,created_at,item_id AS detail
        FROM gift_events WHERE sender_id=?1 AND applied=1 ORDER BY id DESC LIMIT 201`, user.id) : [];
      const giftRecv = want('gift_received') ? await src(`SELECT id,'gift_received' AS kind,0 AS coins_delta,0 AS diamonds_delta,
        NULL AS coins_after,NULL AS diamonds_after,created_at,item_id AS detail
        FROM gift_events WHERE receiver_id=?1 AND applied=1 ORDER BY id DESC LIMIT 201`, user.id) : [];
      const legacyAdj = want('admin_adjust') ? await src(`SELECT id,'admin_adjust' AS kind,
        (CASE WHEN currency='coins' THEN delta ELSE 0 END) AS coins_delta,
        (CASE WHEN currency='diamonds' THEN delta ELSE 0 END) AS diamonds_delta,
        NULL AS coins_after,NULL AS diamonds_after,created_at,'Legacy' AS detail
        FROM admin_wallet_adjustments WHERE target_user_id=?1 AND applied=1 ORDER BY id DESC LIMIT 201`, user.id) : [];
      // Snapshot 45: Quelle je Zeile, IDs sind je Tabelle nur lokal
      // eindeutig ("Nr. 1" gaebe es sonst mehrfach in der Liste).
      const tag = (list, source) => list.map((r) => ({ ...r, source }));
      const sources = [rows, shop, sent, recv, extra, treasure, giftSent, giftRecv, legacyAdj];
      // Snapshot 47: eine Quelle mit 201 Zeilen heisst "es gibt aeltere",
      // auch wenn ein kind-Filter danach nur wenige Zeilen zeigt.
      const sourceTruncated = sources.some((l) => l.length > 200);
      rows = tag(rows, 'wallet').concat(tag(shop, 'shop'), tag(sent, 'live-gift'),
        tag(recv, 'live-gift'), tag(extra, 'live-extra'), tag(treasure, 'treasure'),
        tag(giftSent, 'gift'), tag(giftRecv, 'gift'), tag(legacyAdj, 'admin'))
        // Zeitformate mischen sich (ISO mit T vs. "YYYY-MM-DD HH:MM:SS"):
        // ohne Normalisierung sortiert T faelschlich vor Leerzeichen.
        .sort((a, b) => String(b.created_at || '').replace(' ', 'T')
          .localeCompare(String(a.created_at || '').replace(' ', 'T')) || (b.id - a.id));
      if (kind) rows = rows.filter(r => r.kind === kind);
      // Snapshot 46: Abschneiden ehrlich melden statt still kappen.
      const truncated = sourceTruncated || rows.length > 200;
      rows = rows.slice(0, 200);
      return json(200, { ok: true, transactions: rows, truncated });
    }
    if (path === '/api/wallet/exchange' && method === 'POST') return walletExchange(env, req, user, body);
    if (path === '/api/report' && method === 'POST') return createReport(env, req, user, body);
    // Spielraeume ohne Live: nur registrierte, verifizierte 18+ Nutzer
    // (requireUser oben + Sperr-Gate im Router).
    if (path === '/api/game-rooms' || path.startsWith('/api/game-rooms/')) return gameRooms(env, req, user, body, path, method, url);

    // moderation (moderator+) and admin (admin+); invisible to everyone else
    if (path.startsWith('/api/moderation/') || path.startsWith('/api/admin/')) {
      const isAdminArea = path.startsWith('/api/admin/');
      if (!requireRole(user, isAdminArea ? 'admin' : 'moderator')) return fail(404, 'not_found', 'Nicht gefunden.');

      if (path === '/api/moderation/reports' && method === 'GET') {
        const rows = await all(env,
          `SELECT r.id,r.reason,r.details,r.context,r.target_type,r.target_id,r.status,r.created_at,
                  rep.username AS reporter, tgt.username AS target
           FROM reports r JOIN users rep ON rep.id=r.reporter_id
           LEFT JOIN users tgt ON tgt.id=COALESCE(r.target_user_id,r.reported_id)
           WHERE r.status='open' ORDER BY r.id DESC LIMIT 201`);
        return json(200, { ok: true, reports: rows.slice(0, 200), truncated: rows.length > 200 });
      }
      const reportMatch = /^\/api\/moderation\/reports\/(\d+)\/resolve$/.exec(path);
      if (reportMatch && method === 'POST') {
        // Schema-CHECK kennt nur open/reviewing/actioned/dismissed.
        // Snapshot 48: ungueltiger Status ehrlich 400 statt still als
        // 'actioned' zu schliessen (Tippfehler = falsche Entscheidung).
        if (!['actioned', 'dismissed'].includes(body.status)) {
          return fail(400, 'invalid_status', 'Bitte erledigt oder verworfen wählen.');
        }
        const status = body.status;
        const r = await run(env, 'UPDATE reports SET status=?1, resolved_at=?2, resolved_by=?3 WHERE id=?4 AND status=\'open\'',
          status, nowIso(), user.id, Number(reportMatch[1]));
        if (!r.meta?.changes) return fail(409, 'already_closed', 'Diese Meldung ist schon geschlossen.');
        await audit(env, user, 'report_resolve', null, { report_id: Number(reportMatch[1]), status });
        return json(200, { ok: true });
      }
      if (!isAdminArea) return fail(404, 'not_found', 'Nicht gefunden.');

      if (path === '/api/admin/overview' && method === 'GET') {
        const stats = await first(env,
          `SELECT (SELECT COUNT(*) FROM users) AS users,
                  (SELECT COUNT(*) FROM users WHERE email_verified_at IS NOT NULL) AS verified,
                  (SELECT COUNT(*) FROM users WHERE is_banned=1) AS banned,
                  (SELECT COUNT(*) FROM reports WHERE status='open') AS open_reports,
                  (SELECT COUNT(*) FROM sessions WHERE replace(expires_at,' ','T')>?1) AS active_sessions`, nowIso());
        return json(200, { ok: true, stats, email_verification: emailConfigured(env), real_money_topup_enabled: false });
      }
      if (path === '/api/admin/users' && method === 'GET') {
        // Escape LIKE wildcards: q is a literal search, not a pattern.
        const q = `%${norm(url.searchParams.get('q') || '').slice(0, 80).replace(/[%_\\]/g, '\\$&')}%`;
        const rows = await all(env,
          `SELECT * FROM users WHERE username LIKE ?1 ESCAPE '\\' OR display_name LIKE ?1 ESCAPE '\\' ORDER BY id DESC LIMIT 101`, q);
        return json(200, { ok: true, truncated: rows.length > 100,
          users: rows.slice(0, 100).map((u) => adminUserView(u, user)) });
      }
      if (path === '/api/admin/audit' && method === 'GET') {
        // Akteur nur innerhalb des Admin-Panels (nie oeffentlich).
        const rows = await all(env,
          `SELECT a.*, u.username AS actor_username FROM admin_audit a
           LEFT JOIN users u ON u.id = a.actor_id ORDER BY a.id DESC LIMIT 201`);
        return json(200, { ok: true, audit: rows.slice(0, 200), truncated: rows.length > 200 });
      }
      const actionMatch = /^\/api\/admin\/users\/(\d+)\/(ban|unban|role|wallet-adjust)$/.exec(path);
      if (actionMatch && method === 'POST') {
        const { target, error } = await adminTarget(env, user, actionMatch[1]);
        if (error) return error;
        if (!(await rateLimit(env, `admin-action:${user.id}`, 60, 60))) return fail(429, 'rate_limited', 'Zu viele Admin-Aktionen in kurzer Zeit.');
        const action = actionMatch[2];
        if (action === 'ban') {
          if (target.id === user.id) return fail(403, 'self_ban', 'Du kannst dich nicht selbst sperren.');
          await run(env, 'UPDATE users SET is_banned=1, ban_reason=?1 WHERE id=?2', (isStr(body.reason) ? body.reason : '').slice(0, 200), target.id);
          await run(env, 'DELETE FROM sessions WHERE user_id=?1', target.id);
        } else if (action === 'unban') {
          await run(env, 'UPDATE users SET is_banned=0, ban_reason=NULL WHERE id=?1', target.id);
          // Snapshot 52 (KI7): Entsperren muss auch eine laufende
          // Strike-Sperre aufheben, sonst bleibt das Konto gesperrt.
          try { await run(env, 'UPDATE users SET suspended_until=NULL, suspension_kind=NULL WHERE id=?1', target.id); } catch { /* Spalten legt Router an */ }
        } else if (action === 'role') {
          const role = isStr(body.role) ? body.role : '';
          if (!(role in ROLES)) return fail(400, 'invalid_role', 'Ungültiger Rang.');
          if (isMainAdmin(target)) return fail(403, 'main_admin_protected', 'Haupt-Admin ist geschützt.');
          // Kein Gleichrang per API: auch ein Superadmin macht per API
          // keinen zweiten Superadmin (nur Operator-SQL).
          if (ROLES[role] >= ROLES[roleOf(user)]) return fail(403, 'rank_too_low', 'Rang zu hoch.');
          if (target.id === user.id && ROLES[role] < ROLES[roleOf(user)]) return fail(403, 'self_demote', 'Du kannst dich nicht selbst herabstufen.');
          // is_admin synchron halten, sonst bliebe ein degradierter Admin
          // im Legacy-Backend ueber das Flag weiter Admin.
          await run(env, 'UPDATE users SET role=?1, is_admin=?2 WHERE id=?3', role, ROLES[role] >= ROLES.admin ? 1 : 0, target.id);
        } else if (action === 'wallet-adjust') {
          const coinsDelta = typeof body.coins_delta === 'number' ? body.coins_delta : (body.coins_delta == null ? 0 : NaN);
          const diamondsDelta = typeof body.diamonds_delta === 'number' ? body.diamonds_delta : (body.diamonds_delta == null ? 0 : NaN);
          if (!Number.isSafeInteger(coinsDelta) || !Number.isSafeInteger(diamondsDelta) || (!coinsDelta && !diamondsDelta)
              || Math.abs(coinsDelta) > 1e12 || Math.abs(diamondsDelta) > 1e12) {
            return fail(400, 'invalid_amount', 'Ungültiger Betrag.');
          }
          const adjustKey = typeof body.idempotency_key === 'string' ? body.idempotency_key.trim() : '';
          if (!idemKeyOk(adjustKey)) return fail(400, 'idempotency_key_invalid', 'Bitte Idempotency-Key angeben.');
          if (!(await rateLimit(env, `admin-wallet-adjust:${user.id}`, 30, 60))) return fail(429, 'rate_limited', 'Zu viele Änderungen in kurzer Zeit.');
          const result = await applyWalletDelta(env, target, coinsDelta, diamondsDelta, 'admin_adjust',
            adjustKey, { by: user.username });
          if (result?.conflict) return fail(409, 'idempotency_conflict', 'Diese Änderung wurde bereits anders gestartet.');
          if (!result) return fail(402, 'wallet_floor_protected', 'Guthaben darf nicht unter die geschützte Grenze fallen.');
          if (!result.duplicate) await audit(env, user, 'wallet_adjust', target.id, { coinsDelta, diamondsDelta });
          return json(200, { ok: true, duplicate: result.duplicate, wallet: walletView(result.wallet) });
        }
        await audit(env, user, action, target.id,
          action === 'role' ? { role: body.role }
            : action === 'ban' ? { reason: (isStr(body.reason) ? body.reason : '').slice(0, 200) } : {});
        const fresh = await first(env, 'SELECT * FROM users WHERE id=?1', target.id);
        return json(200, { ok: true, user: adminUserView(fresh, user) });
      }
      return fail(404, 'not_found', 'Nicht gefunden.');
    }

    return fail(404, 'not_found', 'Nicht gefunden.');
  } catch (e) {
    console.error('app', e && e.message);
    // Always JSON, never an empty/HTML error (that broke login once).
    return json(500, { ok: false, code: 'internal_error', error: 'Interner Fehler. Bitte versuche es gleich erneut.' });
  }
}
