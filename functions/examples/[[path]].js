// Beispielvideos nur ueber /api/examples/ (Login+18+). Direktzugriff sperren.
export const onRequest = () => new Response(JSON.stringify({ok:false,error:"Video nicht gefunden"}),{status:404,headers:{"content-type":"application/json","cache-control":"no-store"}});
