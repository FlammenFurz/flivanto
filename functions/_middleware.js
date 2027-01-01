import { staticGoneResponse } from './_src/firewall.js';
// 134/8871-8880, Version 2027.01.01-130: Geloeschte
// statische Bereiche ehrlich 410, jede Methode. Kern +
// games/mensch3d134.js durch next(), mensch3d133/alt 410.
// Integrator kopiert src -> functions/_src (Deploy),
// KI8 haelt beide synchron. Kein Captcha hier.
export const onRequest=async(context)=>{
  let pathname;
  try{pathname=new URL(context.request.url).pathname}
  catch{return context.next()}
  if(typeof context.next!=='function')return staticGoneResponse(pathname)
    ||new Response('Nicht gefunden.',{status:404});
  const r=staticGoneResponse(pathname);
  return r||context.next();
};
