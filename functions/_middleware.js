import { firewallGuard } from './_src/firewall.js';
// 144/9871-9880, Version 2027.01.02-140: Statik durch den
// Firewall-Guard - Scanner/Source/Migrationen/Doku 403,
// geloeschte Bereiche + mensch3d143/alt ehrlich 410,
// Kern + games/mensch3d144.js + HEAD/OPTIONS durch next().
// /api nie hier anfassen (Router-Guard, Body/Rate einmal).
// Kein Captcha, kein Update-Banner/Pause.
export const onRequest = async (context) => {
  let pathname;
  try { pathname = new URL(context.request.url).pathname; }
  catch { return context.next(); }
  if (/^\/api(?=\/|$)/i.test(pathname)) return context.next();
  const r = await firewallGuard(context.request, context.env || {});
  if (!r.ok) return r.response;
  return context.next();
};
