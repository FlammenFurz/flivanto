import { staticGoneResponse } from './_src/firewall.js';
// 133/8779: Geloeschte statische Bereiche ehrlich 410,
// jede Methode. Kern + games/mensch3d133.js durch next().
// Integrator kopiert src -> functions/_src (Deploy).
export const onRequest=async(context)=>{
  let pathname;
  try{pathname=new URL(context.request.url).pathname}
  catch{return context.next()}
  if(typeof context.next!=='function')return staticGoneResponse(pathname)
    ||new Response('Nicht gefunden.',{status:404});
  const r=staticGoneResponse(pathname);
  return r||context.next();
};
