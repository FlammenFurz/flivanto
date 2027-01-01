import { staticGoneResponse } from './_src/firewall.js';
export const onRequest=async(context)=>{const r=staticGoneResponse(new URL(context.request.url).pathname);return r||context.next();};
