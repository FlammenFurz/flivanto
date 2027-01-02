/* Flivanto Fehlerdatei 141 (KI10 9591-9600):
   automatisch,
   nur lokal, keine privaten Inhalte. Erfasst JS-, Lade-,
   Promise-, Konsolen- und Offline-Fehler von selbst, sendet
   nichts. Jede Nachricht wird vor dem Speichern bereinigt
   (Passwoerter, Tokens, E-Mail, Telefon, IBAN, Standort,
   Links, zitierte Inhalte, @Namen, Benutzername=...);
   Klartext-Namen kann keine Bereinigung sicher erkennen,
   darum meldet die App selbst keine Namen/Inhalte mit.
   Auch alte Eintraege
   werden beim Laden/Export erneut bereinigt und zurueck-
   geschrieben, damit nichts Privates in der Datei bleibt. */
(function(){'use strict';var K='flivanto:errorLog:v1',V='2027.01.02-137',timer=0,queue=[];
var AREAS=['Home','Chat/Dating','Live','Spiele','Profil','Wallet','Support','Admin','News'];
function clean(v){var s=String(v==null?'':v);
 s=s.replace(/[\u0000-\u001f\u007f]/g,' ')
 .replace(/https?:\/\/\S+/gi,'[Link]').replace(/\bwww\.\S+/gi,'[Link]')
 .replace(/[\w.+-]+@[\w-]+(\.[\w-]+)+/g,'[E-Mail]')
 .replace(/Bearer\s+\S+/gi,'Bearer [entfernt]')
 .replace(/\b[0-9a-f]{8}-[0-9a-f-]{27,}\b/gi,'[entfernt]')
 .replace(/\b[0-9a-f]{16,}\b/gi,'[entfernt]')
 .replace(/\b(passwort|password|passwd|pwd|token|secret|geheim|api[_-]?key|pin)\b\s+(ist|lautet|heißt|heisst|is)\s+("[^"]*"|'[^']*'|\S+)/gi,'$1=[entfernt]') /* 141/KI7-9566 */
 .replace(/-?\b\d{1,3},\d{3,}\s*[,;\/]\s*-?\d{1,3},\d{3,}\b/g,'[Standort]') /* 141/KI7 Komma-Koordinaten */
 .replace(/\+?\b0\d{2,4}(?:\.\d{3,}){1,3}\b/g,function(m){return m.replace(/\D/g,'').length>=9?'[Telefon]':m}) /* 141/KI7 Telefon Punkte */
 .replace(/\b(passwort|password|passwd|pwd|token|access[_-]?token|refresh[_-]?token|secret|geheim|api[_-]?key|auth|cookie|session|pin|iban|adresse|address|telefon|phone|handy|geburtsdatum|birthdate|e-?mail|benutzername|username)\b\s*[:=]?\s*("[^"]*"|'[^']*'|(?![\]\[])\S+)/gi,'$1=[entfernt]')
 .replace(/\b(code|user|uid|id|konto|account)\s*[:=]\s*(?![\]\[])\S+/gi,'$1=[entfernt]')
 .replace(/"[^"\n]*"/g,'"[Inhalt]"').replace(/„[^“\n]*“/g,'„[Inhalt]“')
 .replace(/«[^»\n]*»/g,'«[Inhalt]»')
 .replace(/(^|\s)'[^'\n]{4,80}'(?=\s|$|[.,;:!?)\]])/g,"$1'[Inhalt]'")
 .replace(/@[A-Za-z0-9_.-]{2,}/g,'[Name]')
 .replace(/\b[A-Z]{2}\d{2}(?:[ ]?[A-Z0-9]{4}){3,7}\b/gi,'[IBAN]')
 .replace(/\b(?:\d{4}[ -]){3}\d{4}\b/g,'[Karte]')
 .replace(/\b\d{1,3}(?:\.\d{1,3}){3}\b/g,'[IP]')
 .replace(/-?\b\d{1,3}\.\d{3,}\b/g,'[Standort]')
 .replace(/\+?\d[\d\s\/()-]{6,}\d/g,function(m){return m.replace(/\D/g,'').length>=7?'[Telefon]':m})
 .replace(/\b\d{7,}\b/g,'[Nummer]')
 .replace(/[A-Za-z0-9+/=_-]{24,}/g,function(m){return /^[A-Za-z]+$/.test(m)?m:'[entfernt]'})
 .replace(/\?[^\s'"]*/g,'').replace(/#[^\s'"]*/g,'')
 .replace(/\s+/g,' ').trim().slice(0,300);return s}
function area(){var p=location.pathname;return p.indexOf('/chat')===0||p.indexOf('/dating')===0?'Chat/Dating':p.indexOf('/live')===0?'Live':p.indexOf('/games')===0?'Spiele':p.indexOf('/profile')===0?'Profil':p.indexOf('/wallet')===0?'Wallet':p.indexOf('/support')===0?'Support':p.indexOf('/admin')===0?'Admin':p.indexOf('/news')===0?'News':'Home'}
function device(){var ua=navigator.userAgent||'';return (/Android/i.test(ua)?'Android':/iPhone|iPad/i.test(ua)?'iOS':'Web')+' '+(screen.width||0)+'x'+(screen.height||0)+' '+(navigator.onLine?'online':'offline')}
function sane(e){if(!e||typeof e!=='object')return null;
 var msg=clean(e.msg);if(!msg)return null;
 var t=new Date(e.t);if(isNaN(t))t=new Date();
 return{t:t.toISOString(),area:AREAS.indexOf(e.area)>=0?e.area:'Home',
  kind:/^[a-z0-9_-]{1,20}$/i.test(e.kind||'')?String(e.kind):'fehler',
  msg:msg,version:/^[\d.-]{1,20}$/.test(e.version||'')?String(e.version):V,
  device:/^(Android|iOS|Web) \d+x\d+ (online|offline)$/.test(e.device||'')?String(e.device):device(),
  n:Math.min(9999,Math.max(1,parseInt(e.n,10)||1))}}
function load(){try{var raw=localStorage.getItem(K)||'[]',a=JSON.parse(raw);
 if(!Array.isArray(a))a=[];a=a.map(sane).filter(Boolean).slice(-100);
 if(JSON.stringify(a)!==raw)try{localStorage.setItem(K,JSON.stringify(a))}catch(e){}
 return a}catch(e){return[]}}
function flush(){try{var a=load();queue.forEach(function(e){var old=null;
 for(var i=0;i<a.length;i++)if(a[i].kind===e.kind&&a[i].area===e.area&&a[i].msg===e.msg)old=a[i];
 if(old){old.n=Math.min(9999,(old.n||1)+1);old.t=e.t}else a.push(e)});
 a=a.slice(-100);queue=[];
 try{localStorage.setItem(K,JSON.stringify(a))}
 catch(e){try{localStorage.setItem(K,JSON.stringify(a.slice(-20)))}catch(e2){}}
 var b=document.getElementById('errCount');if(b)b.textContent=a.length?' ('+a.length+')':''
 }catch(e){}}
function fmt(x){if(x==null)return String(x);
 if(typeof x==='string'||typeof x==='number'||typeof x==='boolean')return String(x);
 if(x.message)return String(x.message);if(x.name)return String(x.name);return '[Objekt]'}
window.flvCleanError=clean;window.flvErrorList=load;
window.flvLogError=function(kind,msg,areaOpt){try{var m=clean(msg)||'Unbekannter Fehler';
 if(/avatar|profilbild/i.test(m)&&/404|lädt nicht/i.test(m))return;
 var am={home:'Home',start:'Home',app:'Home',chat:'Chat/Dating',dating:'Chat/Dating',live:'Live',games:'Spiele',spiele:'Spiele',profile:'Profil',profil:'Profil',wallet:'Wallet',support:'Support',admin:'Admin',mod:'Admin',news:'News'};
 var ar=AREAS.indexOf(areaOpt)>=0?areaOpt:(am[String(areaOpt||'').toLowerCase().split('/')[0]]||area());
 queue.push({t:new Date().toISOString(),area:ar,
  kind:/^[a-z0-9_-]{1,20}$/i.test(kind||'')?String(kind):'fehler',
  msg:m,version:V,device:device(),n:1});
 if(!timer)timer=setTimeout(function(){timer=0;flush()},50)}catch(e){}};
function asset(t){var p='';try{p=new URL(t.src||t.href||'',location.href).pathname}catch(e){}
 if(/^\/(index\.html|fehler\.js|sw\.js|manifest\.webmanifest|logo\.svg|icon[^/]*)$/.test(p))return p;
 var ext=(p.match(/\.[a-z0-9]{2,5}$/i)||[''])[0];return ext?'Datei ('+ext+')':'Datei'}
addEventListener('error',function(e){var t=e&&e.target;
 if(t&&t!==window&&t.tagName){window.flvLogError('laden',
  t.tagName.toLowerCase()+' lädt nicht: '+asset(t));return}
 var f=e&&e.filename?String(e.filename).split('/').pop():'';
 if(!/^[a-z][a-z0-9-]*\d*\.js$/i.test(f)||f.length>24)f='Skript';
 window.flvLogError('js',((e&&e.message)||'JavaScript-Fehler')+' '+f+':'+(e&&e.lineno||''))},true);
addEventListener('unhandledrejection',function(e){
 window.flvLogError('js',fmt(e&&e.reason)||'Unbehandelter Fehler')});
addEventListener('offline',function(){window.flvLogError('netz','Offline')});
addEventListener('pagehide',flush);
document.addEventListener('visibilitychange',function(){if(document.hidden)flush()});
var ce=console.error;console.error=function(){try{
 window.flvLogError('console',Array.prototype.map.call(arguments,fmt).join(' '))
 }catch(e){}return ce.apply(console,arguments)};
window.flvErrorText=function(){var a=load();
 return 'Flivanto Fehlerdatei\nVersion: '+V+'\nGerät: '+device()+
 '\nErstellt: '+new Date().toLocaleString('de-DE')+
 '\nKeine Passwörter, keine privaten Inhalte.\n\n'+
 (a.length?a.slice().reverse().map(function(e){
  return '['+new Date(e.t).toLocaleString('de-DE')+'] '+e.area+' · '+e.kind+
  ' · Version '+e.version+' · '+e.device+((e.n||1)>1?' · '+e.n+'x':'')+'\n'+e.msg
 }).join('\n\n'):'Keine Fehler gespeichert.')};
})();
