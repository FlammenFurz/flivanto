import { staticGoneResponse } from './_src/firewall.js';
// 132/8679: Geloeschte statische Bereiche (YouTube/Filter/
// Feed/Create/Videochat/Social/Captcha) ehrlich 410 statt
// SPA/302, jede Methode. Kern-Dateien gehen durch next().
// src/ wird von make-deploy.sh als functions/_src kopiert.
export const onRequest=async(context)=>{
  let pathname;
  try{pathname=new URL(context.request.url).pathname}
  catch{return context.next()}
  const r=staticGoneResponse(pathname);
  return r||context.next();
};
