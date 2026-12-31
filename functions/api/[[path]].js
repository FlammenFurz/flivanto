// Cloudflare Pages Functions entry. Bind D1 as DB, set APP_ORIGIN,
// EMAIL_FROM and BREVO_API_KEY (or RESEND_API_KEY) as Pages secrets.
import { handleRequest } from '../../src/router.js';
export const onRequest = ({ request, env }) => handleRequest(request, env);
