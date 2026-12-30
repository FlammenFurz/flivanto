// Runde 27: Beispiel-MP4/JPG sind keine oeffentlichen Direktlinks mehr.
// Diese Function schattet die statischen Assets unter /examples/* und
// antwortet fuer alle gleich mit 404 (kein Oracle, Admins nicht
// erkennbar). Eingeloggte, verifizierte Erwachsene bekommen die Dateien
// nur ueber /api/examples/<datei> hinter requireAdult.
// Vor Deploy live verifizieren, dass /examples/* wirklich 404 liefert
// (Pages-Routing); dauerhaft sauberer waere ein privates R2-Bucket.
export function onRequest() {
  return new Response(
    JSON.stringify({ ok: false, error: 'Video nicht gefunden' }),
    {
      status: 404,
      headers: {
        'content-type': 'application/json; charset=utf-8',
        'cache-control': 'no-store',
        'x-content-type-options': 'nosniff',
      },
    },
  );
}
