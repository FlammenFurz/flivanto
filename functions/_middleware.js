import { firewallGuard } from './_src/firewall.js';
// 147/10191-10200, Version 2027.01.02-144:
// Statik durch den Firewall-Guard - Scanner/Source/
// Migrationen/Doku 403, geloeschte Bereiche + alte
// Mensch-Dateien ehrlich 410, Kern + aktuelle Mensch-
// Datei (CURRENT_MENSCH_FILE) + exakt /app-version.json
// + HEAD/OPTIONS durch next().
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
