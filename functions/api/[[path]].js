// Cloudflare Pages Functions entry (Snapshot 115, KI8,
// Version 2027.01.01-111). Bind D1 as DB; set APP_ORIGIN,
// EMAIL_FROM and BREVO_API_KEY (or RESEND_API_KEY) as Pages
// secrets - never in code. Router/Firewall do all checks;
// this entry only guarantees an honest JSON error (reason/
// retryable, no internals, no raw IP) if the router itself
// ever throws before answering.
import { handleRequest } from '../../src/router.js';
export const onRequest = async ({ request, env }) => {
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
    } });
  }
};
