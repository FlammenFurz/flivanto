// Cloudflare Pages Functions entry (Snapshot 126, KI9,
// Version 2027.01.01-123). Bind D1 as DB; set APP_ORIGIN,
// FIREWALL_SALT (eigener IP-Hash-Salt, sonst Server-Secret-
// Fallback in firewall.js),
// EMAIL_FROM and BREVO_API_KEY (or RESEND_API_KEY) as Pages
// secrets - never in code. Router/Firewall do all checks;
// this entry only guarantees an honest JSON error (reason/
// retryable, no internals, no raw IP) if the router itself
// ever throws before answering. Deploy (make-deploy.sh)
// kopiert src/ nach functions/_src/ (Unterstrich = keine
// Route, nie oeffentlich /src) und schreibt den Import
// unten im Deploy-Ordner auf ../_src/router.js um.
import { handleRequest } from '../../src/router.js';
// Snapshot 129 (KI9): Spiele-Raum-Regel (Hats 23:08) - Tabwechsel/
// App-Hintergrund/Back = Raum verlassen, Host geht = Raum beendet/
// geloescht, Gast = Bot uebernimmt Sitz/Platz frei, genau 1 Raum,
// Liste keine alten Raeume. Leave-Handler: handleGameRoomLeave in
// src/game-engine.js (Router verdrahtet ihn VOR app.js, Firewall
// bleibt davor - hier KEIN zweiter Import, make-deploy schreibt
// nur den Router-Import auf ../_src/ um, ein Engine-Import hier
// wuerde im Deploy brechen). Was hier live geht: vor der Raum-
// Liste alte Raeume (>2 h ohne Aktivitaet, Schwelle wie
// GAME_ROOM_LEAVE.stale_after_ms in der Engine) loeschen, damit
// die Liste keine alten Raeume zeigt, auch wenn ein Leave-Beacon
// nie ankam. Feste SQL ohne Nutzereingabe, best effort, Router/
// Firewall/Auth entscheiden danach wie bisher ueber die Antwort.
async function cleanupStaleGameRooms129(env) {
  if (!env?.DB) return;
  // 130/KI6: >2h nur Nur-Host/ohne (Host-)Mitglied loeschen -
  // Raeume mit Gaesten nie nach 2h (Join/Chat setzen updated_at
  // nicht), mit anderen Menschen erst >24h ohne Aktivitaet.
  const cutoff = new Date(Date.now() - 2 * 3600 * 1000).toISOString();
  const dayCutoff = new Date(Date.now() - 24 * 3600 * 1000).toISOString();
  const { results } = await env.DB.prepare(
    `SELECT r.id FROM game_rooms r
      LEFT JOIN game_room_state st ON st.room_id=r.id
      WHERE r.status IN ('waiting','playing')
        AND ((replace(COALESCE(r.updated_at,r.created_at),' ','T') < ?
              AND NOT EXISTS(SELECT 1 FROM game_room_members m
                             WHERE m.room_id=r.id AND m.user_id<>r.host_id))
             OR (replace(COALESCE(r.updated_at,r.created_at),' ','T') < ?
                 AND replace(COALESCE(st.updated_at,r.created_at),' ','T') < ?))
      ORDER BY id ASC LIMIT 100`).bind(cutoff, dayCutoff, dayCutoff).all();
  for (const row of results || []) {
    for (const sql of [
      'DELETE FROM game_voice_messages WHERE room_id=?',
      'DELETE FROM game_room_messages WHERE room_id=?',
      'DELETE FROM game_room_state WHERE room_id=?',
      'DELETE FROM game_room_members WHERE room_id=?',
      'DELETE FROM game_rooms WHERE id=?']) {
      try { await env.DB.prepare(sql).bind(row.id).run(); }
      catch (e) {
        if (!/no such table/i.test(String(e?.message || e))) throw e;
      }
    }
  }
}
// 123/7787: fehlender Context darf nicht vor dem try werfen -
// ehrlich 503 retryable statt unformatiertem Runtime-Fehler.
export const onRequest = async (context) => {
  const { request, env } = context || {};
  try {
    // 129/KI9: nur die Spiele-Raum-Liste, keine anderen Routen.
    if (request?.method === 'GET' && env?.DB) {
      try {
        if (new URL(request.url).pathname.replace(/\/+$/, '')
            === '/api/game-rooms')
          await cleanupStaleGameRooms129(env);
      } catch { /* Liste selbst meldet DB-Fehler ehrlich */ }
    }
    const response = await handleRequest(request, env);
    // 114/6879: nie eine Nicht-Response an Pages durchreichen.
    if (!(response instanceof Response)) throw new Error('no response');
    return response;
  } catch {
    return new Response(JSON.stringify({
      ok: false, code: 'temporarily_unavailable',
      reason: 'temporarily_unavailable',
      error: 'Gerade nicht möglich. Bitte gleich noch einmal versuchen.',
      retryable: true, retry_after: 30,
    }), { status: 503, headers: {
      'content-type': 'application/json; charset=utf-8',
      'cache-control': 'no-store', 'retry-after': '30',
      'x-content-type-options': 'nosniff',
      'referrer-policy': 'no-referrer', 'x-frame-options': 'DENY',
      'content-security-policy': "default-src 'none'; sandbox; frame-ancestors 'none'",
      'permissions-policy': 'camera=(), microphone=(), geolocation=(), payment=(), usb=()',
      'cross-origin-opener-policy': 'same-origin-allow-popups',
      'cross-origin-resource-policy': 'same-site',
      'x-permitted-cross-domain-policies': 'none',
      'x-robots-tag': 'noindex, nofollow',
      // 117/7180: HSTS auch im Entry-Fehlerpfad (https).
      ...(String(request?.url || '').startsWith('https:')
        ? { 'strict-transport-security':
            'max-age=31536000; includeSubDomains' } : {}),
    } });
  }
};
