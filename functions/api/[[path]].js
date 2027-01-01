// Cloudflare Pages Functions entry (Snapshot 123, KI9,
// Version 2027.01.01-119). Bind D1 as DB; set APP_ORIGIN,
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
// 123/7787: fehlender Context darf nicht vor dem try werfen -
// ehrlich 503 retryable statt unformatiertem Runtime-Fehler.
export const onRequest = async (context) => {
  const { request, env } = context || {};
  try {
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
