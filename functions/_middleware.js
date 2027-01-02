import { staticGoneResponse } from './_src/firewall.js';
// 143/9771-9780, Version 2027.01.02-139: Geloeschte
// statische Bereiche ehrlich 410, jede Methode. Kern +
// games/mensch3d143.js durch next(), mensch3d142/alt 410
// (firewall.js isStaticGonePath, KI8/Integrator). Kein
// Captcha hier, kein Update-Banner/Pause.
export const onRequest=async(context)=>{
  let pathname;
  try{pathname=new URL(context.request.url).pathname}
  catch{return context.next()}
  if(typeof context.next!=='function')return staticGoneResponse(pathname)
    ||new Response('Nicht gefunden.',{status:404});
  const r=staticGoneResponse(pathname);
  return r||context.next();
};
