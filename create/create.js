'use strict';
/* Flivanto Erstellen – neu gebaut. Eigener Stil, keine fremden Marken/Bilder.
   Snapshot 28 (Hats): keine Video-Datei-Auswahl mehr, stattdessen
   YouTube (Link einfuegen, offiziell per youtube-nocookie einbetten,
   merken/teilen, Suche bleibt in Flivanto, ohne API-Schluessel ehrliche Meldung).
   Eigene Aufnahmen/Entwuerfe bleiben lokal (IndexedDB). */
const $=s=>document.querySelector(s), $$=s=>[...document.querySelectorAll(s)];
let state={stream:null,facing:'user',duration:60,speed:1,timer:0,
 recorder:null,chunks:[],blob:null,blobUrl:null,kind:null,draftId:null,fileName:'flivanto-video.webm',recStarted:0,recTimer:null,soundFile:null,timerIv:null,discardRec:false,camGen:0,camStarting:false};
function toast(m){const t=$('#toast');t.textContent=m;t.hidden=false;clearTimeout(t._h);t._h=setTimeout(()=>t.hidden=true,3400)}
let currentView='hubView';
function rawShow(id){currentView=id;
 ['hubView','cameraView','editView','draftsView'].forEach(v=>$('#'+v).hidden=v!==id);
 if(id!=='editView'){const ev=$('#editVideo');if(ev)ev.pause()}}
/* Snapshot 71 (2541-2550, KI5): Zurueck einmal = genau ein Schritt
   zurueck, nicht App beenden. Erst am Anfang (YT-Start ohne
   Unteransicht bzw. Home) geht Zurueck in den Shell-Verlauf und
   kann dort die App beenden. Unteransichten (YT-Suchergebnisse/
   Suche-Hinweis, gemerkte Videos „Alle“, Kamera, Bearbeiten,
   Entwuerfe) bekommen je genau einen eigenen Verlaufseintrag
   (pushState, gleiche Seite); Zurueck schliesst nur diese eine
   Ebene: YT-Unteransicht -> YT-Start -> Shell-Verlauf.
   Knoepfe, die eine Ebene schliessen (Weniger anzeigen, ✕,
   ← Zurueck, Kamera stoppen), verbrauchen ihren Eintrag gleich
   mit (history.back mit Unterdrueckung) - sonst waere der
   naechste Zurueck-Druck ein toter Druck ohne sichtbare Aenderung.
   Eine neue Suche ersetzt die Ergebnis-Ebene statt pro Suche
   einen Eintrag zu stapeln. Abspielen ist KEINE Ebene: Zurueck
   vom YT-Start stoppt den Mini-Player nicht (Reiterwechsel-Regel),
   erst Live stoppt ihn. */
let backReady=false,backStack=[],backIdx=0,applyingBack=false,
 suppressPop=false,suppressHashUntil=0,ytResOpen=false,backInitialHash=null,
 backConsumePending=false,backConsumeAt=0,backConsumeTarget=-1,
 backReplaceNext=false; /* 73 (2709) + 86 (4099): ein Verbrauch zur Zeit */
const backDescEq=(a,b)=>!!a&&!!b&&a.view===b.view&&!!a.res===!!b.res&&!!a.all===!!b.all;
function backUrl(d){return d.view==='cameraView'?'#camera'
 :d.view==='draftsView'?'#drafts':d.view==='editView'?'#edit'
 /* 77 (3141): auch Deep-Link #youtube&v=/&link= ist YT-Start;
    Unteransicht-Eintrag traegt nur #youtube, Zurueck auf den
    Deep-Link-Eintrag spielt nicht neu (popstate + suppressHash). */
 :(/^#youtube(?:&|$)/.test(location.hash)||d.res||d.all)?'#youtube':location.pathname+location.search}
function backPush(d){
 if(!backReady||applyingBack)return;
 const cur=backStack[backIdx];
 if(backDescEq(cur,d)){cur.q=d.q||cur.q||'';
  try{history.replaceState({flvBack:backIdx,flvDesc:cur},'')}catch(e){}return}
 backStack=backStack.slice(0,backIdx+1);backStack.push(d);backIdx++;
 /* 86 (4099): #camera/#drafts per Hashchange hat schon einen
    Verlaufseintrag gelegt - den ersetzen statt einen zweiten
    darueberzulegen, sonst ist der erste Zurueck-Druck tot. */
 try{if(backReplaceNext){backReplaceNext=false;
   history.replaceState({flvBack:backIdx,flvDesc:d},'',backUrl(d))}
  else history.pushState({flvBack:backIdx,flvDesc:d},'',backUrl(d))}catch(e){}}
function backVisualKey(){const box=$('#ytResults'),n=$('#ytNotice');
 return currentView+'|'+ytResOpen+'|'+(typeof ytShowAll!=='undefined'&&ytShowAll)
  +'|'+(box?box.children.length:0)+'|'+(n?n.hidden:'')}
function applyBackDesc(d){
 if(!d)return;
 if(d.view!==currentView){
  if(currentView==='cameraView'){
   const wasRec=state.recorder&&state.recorder.state==='recording';
   stopCamera(true);if(wasRec)toast('Aufnahme verworfen.')}
  if(d.view==='draftsView')listDrafts();
  else{rawShow(d.view);
   if(d.view==='cameraView'&&!state.stream)startCamera();
   if(d.view==='hubView'&&(d.res||d.all))setTimeout(ytScroll,50)}}
 if(!d.res&&ytResOpen){ytResOpen=false;ytSearchSeq++;
  const btn=$('#ytSearchBtn');if(btn)btn.disabled=false;
  const box=$('#ytResults');if(box)box.innerHTML='';
  ytSyncPills(null);ytNotice('')}
 else if(d.res)ytResOpen=true;
 if(typeof ytShowAll!=='undefined'&&!!d.all!==ytShowAll){
  ytShowAll=!!d.all;ytRenderSaved()}}
function backConsumeTo(n){
 /* Snapshot 73 (2709, KI1): Doppel-Tipp auf Zurueck/Schliessen
    verbrauchte zwei Ebenen, aber nur einen Verlaufseintrag -
    Ansicht und Verlauf liefen auseinander (naechstes Zurueck
    tot oder Ebene kam wieder). Solange der eigene Popstate
    aussteht, kein zweiter Verbrauch. */
 if(backConsumePending)return true;
 const old=backIdx;backIdx=n;applyingBack=true;
 try{applyBackDesc(backStack[n])}finally{applyingBack=false}
 /* Eintrag nur verbrauchen, wenn er wirklich oben liegt - liegt
    ein Shell-Overlay darueber, wuerde history.back() das Overlay
    schliessen statt unsere Ebene (2549). */
 try{if(history.state&&history.state.flvBack===old){
  backConsumePending=true;suppressPop=true;
  backConsumeAt=Date.now();backConsumeTarget=n;
  suppressHashUntil=Date.now()+400;history.back();
  /* 86 (4099): kommt der eigene Popstate nie (Overlay/Standalone),
     darf suppressPop nicht den naechsten echten Zurueck-Druck
     schlucken; ein spaeter eigener Popstate wird unten erkannt. */
  setTimeout(()=>{backConsumePending=false;suppressPop=false},1000)}}catch(e){
  backConsumePending=false}
 return true}
function backOne(fallback){
 if(backReady&&backIdx>0){backConsumeTo(backIdx-1);return true}
 if(fallback)fallback();return false}
/* Ebene schliessen, die nicht (mehr) oben liegt: Eintraege im
   Stapel ehrlich als geschlossen markieren, statt spaeter einen
   toten Zurueck-Druck zu erzeugen. */
function backMarkClosed(key){backStack.forEach(d=>{d[key]=false});
 try{if(history.state&&history.state.flvDesc)
  history.replaceState({flvBack:backIdx,flvDesc:backStack[backIdx]},'')}catch(e){}}
function closeResLayer(){
 if(!ytResOpen)return;ytResOpen=false;
 const top=backStack[backIdx];
 if(backReady&&backIdx>0&&top&&top.res&&!backStack[backIdx-1].res&&top.view===currentView)backConsumeTo(backIdx-1);
 else{backMarkClosed('res');
  const box=$('#ytResults');if(box)box.innerHTML='';ytSyncPills(null)}}
function closeAllLayer(){
 const top=backStack[backIdx];
 if(backReady&&backIdx>0&&top&&top.all&&!backStack[backIdx-1].all&&top.view===currentView)backConsumeTo(backIdx-1);
 else{backMarkClosed('all');ytShowAll=false;ytRenderSaved()}}
addEventListener('popstate',e=>{
 if(suppressPop){suppressPop=false;backConsumePending=false;return}
 /* 86 (4099): spaeter eigener Popstate nach Knopf-Schliessen
    (Ziel = schon gezeigte Ebene) ist kein neuer Zurueck-Druck. */
 if(e.state&&typeof e.state.flvBack==='number'
  &&e.state.flvBack===backConsumeTarget&&e.state.flvBack===backIdx
  &&Date.now()-backConsumeAt<2500){backConsumeAt=0;return}
 backConsumeAt=0;
 if(!backReady)return;
 const st=e.state;
 /* Fremder Eintrag (Shell-Overlay/anderer Bereich): nicht unserer,
    nichts anfassen - die Shell schliesst ihr Overlay selbst. */
 if(!st||typeof st.flvBack!=='number'||!st.flvDesc)return;
 const target=st.flvBack,old=backIdx,before=backVisualKey();
 suppressHashUntil=Date.now()+400; // popstate regelt, hashchange danach nicht doppelt
 backIdx=target;backStack[target]=st.flvDesc;
 applyingBack=true;
 try{applyBackDesc(st.flvDesc)}finally{applyingBack=false}
 /* Toter Eintrag (Ebene war schon per Knopf geschlossen, Eintrag
    lag unter einem Overlay): ein Druck geht gleich einen echten
    Schritt weiter statt sichtbar nichts zu tun. Nur rueckwaerts. */
 if(target<=old&&backVisualKey()===before){ // auch doppelte Basis (Anker-Eintrag) ueberspringen
  suppressHashUntil=Date.now()+400;try{history.back()}catch(err){}}});
function backInit(){
 /* Basis = YT-Start/Hub ohne Unteransicht. Deep-Link #camera/
    #drafts: Basis-URL ohne Anker, die Unteransicht bekommt
    danach ihren eigenen Eintrag - Zurueck fuehrt erst zum
    Hub/YT-Start, dann in den Shell-Verlauf (2548). Reload auf
    einem Unteransicht-Eintrag: Inhalt ist weg, Eintrag wird
    ehrlich zur Basis statt toter Druck. */
 const h=location.hash.slice(1);backInitialHash=h; // applyHash braucht ihn noch, URL wird normalisiert
 const hLow=h.toLowerCase(); // 86 (4099): #Camera/#DRAFTS wie #camera/#drafts
 const base={view:'hubView',res:false,all:false,q:''};
 backStack=[base];backIdx=0;backReady=true;
 try{history.replaceState({flvBack:0,flvDesc:base},'',
  (hLow==='camera'||hLow==='drafts'||hLow==='edit')
   ?location.pathname+location.search:location.href)}catch(e){}}
function show(id){
 const prev=currentView;rawShow(id);
 if(!backReady||applyingBack||id===prev)return;
 if(backIdx>0&&backStack[backIdx]&&backStack[backIdx].view===prev
  &&backStack[backIdx-1].view===id){backConsumeTo(backIdx-1);return}
 backPush({view:id,res:ytResOpen,all:!!ytShowAll,q:''})}
/* 87 (Hats): entfernte Bereiche komplett weg, Kamera/YouTube bleiben. */
/* ---------- Kamera: maximale Auflösung, maximaler Sound ---------- */
/* Snapshot 28: maximal, aber ohne Crop-Zoom. Frueher 4320x7680
   gefordert - das kann Geraete in einen zugeschnittenen/zoomenden
   Modus zwingen. Jetzt: Orientierung des Geraets, hoechste Stufe
   2160x3840 (bzw. quer), resizeMode 'none' verbietet Zuschneiden,
   danach Digitalzoom ausdruecklich auf Minimum. object-fit:contain
   + Stage im echten Video-Seitenverhaeltnis zeigen das ganze Bild. */
function fitStage(el,maxH){if(!el||!el.videoWidth||!el.videoHeight)return;
 const stage=el.closest('.stage');if(!stage)return;const r=el.videoWidth/el.videoHeight;
 stage.style.aspectRatio=String(r);
 stage.style.width=`min(100%, calc(${maxH||'50dvh'} * ${r}))`;stage.style.maxHeight=maxH||'50dvh'}
async function noCropZoom(track){try{const caps=track.getCapabilities?track.getCapabilities():{};
 const adv=[];
 if(caps.zoom&&Number.isFinite(caps.zoom.min))adv.push({zoom:caps.zoom.min});
 if(caps.focusMode&&caps.focusMode.includes('continuous'))adv.push({focusMode:'continuous'});
 if(caps.exposureMode&&caps.exposureMode.includes('continuous'))adv.push({exposureMode:'continuous'});
 if(caps.whiteBalanceMode&&caps.whiteBalanceMode.includes('continuous'))adv.push({whiteBalanceMode:'continuous'});
 if(adv.length)await track.applyConstraints({advanced:adv})}catch(e){/* Geraet kann es nicht - Bild bleibt trotzdem ganz (contain) */}}
function camMeta(){const v=$('#camVideo'),vt=state.stream&&state.stream.getVideoTracks()[0];
 const at=state.stream&&state.stream.getAudioTracks()[0];if(!vt)return;
 const vs=vt.getSettings(),as=at?at.getSettings():{};
 const w=v.videoWidth||vs.width,h=v.videoHeight||vs.height;
 $('#metaInfo').textContent=`${w||'?'}×${h||'?'} · ${Math.round(vs.frameRate||0)} fps · ganzes Bild`+
  (as.sampleRate?` · ${(as.sampleRate/1000)} kHz${as.channelCount===2?' Stereo':' Mono'}`:' · ohne Ton')}
async function startCamera(force){if(state.recorder&&state.recorder.state==='recording')return toast('Aufnahme läuft – erst stoppen.');
 if(state.camStarting)return toast('Kamera startet schon …');
 if(state.stream&&!force){show('cameraView');return}
 stopTracks();show('cameraView');
 const gen=++state.camGen;state.camStarting=true;
 const portrait=!window.matchMedia||matchMedia('(orientation: portrait)').matches;
 const sizes=[[2160,3840],[1440,2560],[1080,1920]].map(([a,b])=>portrait?[a,b]:[b,a]);
 const audioMax={sampleRate:{ideal:192000},sampleSize:{ideal:24},channelCount:{ideal:2},
  echoCancellation:false,noiseSuppression:false,autoGainControl:false};
 const tries=[];
 sizes.forEach(([w,h],i)=>tries.push({video:{facingMode:{ideal:state.facing},width:{ideal:w},height:{ideal:h},
  frameRate:{ideal:60},resizeMode:{ideal:'none'}},audio:i===0?audioMax:true}));
 tries.push({video:{facingMode:{ideal:state.facing},resizeMode:{ideal:'none'}},audio:true},
  {video:true,audio:true},{video:true,audio:false});
 let lastErr=null,stream=null;
 try{
  for(const c of tries){
   try{stream=await navigator.mediaDevices.getUserMedia(c);break}
   catch(e){lastErr=e;if(e.name==='NotAllowedError'||e.name==='SecurityError')break}}
 }finally{if(gen===state.camGen)state.camStarting=false}
 if(gen!==state.camGen){if(stream)stream.getTracks().forEach(t=>t.stop());return}
 state.stream=stream;
 if(!state.stream){$('#metaInfo').textContent='Kamera nicht verfügbar';
  return toast(lastErr&&(lastErr.name==='NotAllowedError'||lastErr.name==='SecurityError')
   ?'Kamera/Mikrofon nicht erlaubt. Bitte in den Einstellungen erlauben.'
   :'Keine Kamera gefunden. YouTube geht trotzdem im Erstellen-Bereich.')}
 syncFlashBtn(false);const v=$('#camVideo');v.srcObject=state.stream;v.hidden=false; // 87 (4187): neue Kamera = Blitz aus
 v.classList.toggle('mirror',state.facing==='user');
 const vt=state.stream.getVideoTracks()[0];if(vt)noCropZoom(vt);
 v.onloadedmetadata=()=>{fitStage(v);camMeta()};
 fitStage(v);camMeta()}
function stopTracks(){if(state.stream){state.stream.getTracks().forEach(t=>t.stop());state.stream=null}}
function syncFlashBtn(on){const b=$('#flashBtn');if(!b)return; /* 87 (4187) */
 if(on==null)b.removeAttribute('aria-pressed');else b.setAttribute('aria-pressed',String(!!on));
 b.classList.toggle('active',!!on)}
function stopCamera(discard){state.camGen++;state.camStarting=false;syncFlashBtn(false);
 clearInterval(state.timerIv);state.timerIv=null;
 if(discard)state.discardRec=true;
 if(state.recorder&&state.recorder.state!=='inactive')state.recorder.stop();
 else state.discardRec=false;
 stopTracks();
 const v=$('#camVideo');if(v)v.srcObject=null;$('#metaInfo').textContent='Kamera aus'}
document.addEventListener('visibilitychange',()=>{if(document.hidden&&!(state.recorder&&state.recorder.state==='recording'))stopCamera()});
window.addEventListener('pagehide',()=>stopCamera(true));

/* ---------- Aufnahme (Canvas) + Ton ---------- */
function record(){if(state.recorder&&state.recorder.state==='recording')return stopRecord();
 if(state.duration==='photo')return takePhoto();
 if(state.duration==='text'){state.draftId=null;setBlob(null,'text');openEdit();return}
 if(!state.stream)return startCamera();
 const begin=()=>{if(!state.stream)return toast('Kamera ist aus – Aufnahme abgebrochen.');
  ytPauseForOwnMedia(); // 68 (2243): kein YT-Ton in der Aufnahme
  const v=$('#camVideo'),c=document.createElement('canvas');
  c.width=v.videoWidth||720;c.height=v.videoHeight||1280;const ctx=c.getContext('2d');
  let drawing=true;
  const draw=()=>{if(!drawing||!state.recorder||state.recorder.state==='inactive')return;
   ctx.drawImage(v,0,0,c.width,c.height);
   const txt=$('#overlayText').textContent;if(txt){ctx.fillStyle='#fff';ctx.textAlign='center';
    ctx.font=`900 ${Math.round(c.width/14)}px system-ui`;ctx.shadowColor='#000';ctx.shadowBlur=14;
    ctx.fillText(txt,c.width/2,c.height-70)}
   if(v.requestVideoFrameCallback)v.requestVideoFrameCallback(draw);else requestAnimationFrame(draw)};
  const tracks=[...c.captureStream(60).getVideoTracks(),...state.stream.getAudioTracks()];
  const mime=['video/webm;codecs=vp9,opus','video/webm;codecs=vp8,opus','video/webm','video/mp4']
   .find(m=>window.MediaRecorder&&MediaRecorder.isTypeSupported(m))||'';
  if(!window.MediaRecorder)return toast('Aufnahme kann dieses Gerät hier nicht – Foto geht.');
  /* Bitrate nach Bildgroesse (4K mit 12 Mbit/s waere Matsch). */
  const vbps=Math.round(Math.min(45000000,Math.max(8000000,c.width*c.height*4.5)));
  state.chunks=[];
  try{state.recorder=new MediaRecorder(new MediaStream(tracks),
   {mimeType:mime||undefined,videoBitsPerSecond:vbps,audioBitsPerSecond:256000})}
  catch(e){try{state.recorder=new MediaRecorder(new MediaStream(tracks))}
   catch(e2){drawing=false;return toast('Aufnahme startet auf diesem Gerät nicht – nichts aufgenommen.')}}
  state.recorder.ondataavailable=e=>e.data.size&&state.chunks.push(e.data);
  state.recorder.onerror=()=>toast('Aufnahme-Fehler – bitte noch einmal versuchen.');
  state.recorder.onstop=()=>{drawing=false;
   const type=(state.recorder&&state.recorder.mimeType)||mime||'video/webm';
   state.recorder=null;clearInterval(state.recTimer);$('#recordBtn').classList.remove('rec');
   $('#recordBtn').setAttribute('aria-pressed','false');
   if(state.discardRec){state.discardRec=false;state.chunks=[];return}
   const blob=new Blob(state.chunks,{type});state.chunks=[];
   if(!blob.size)return toast('Aufnahme war leer – nichts gespeichert. Bitte noch einmal.');
   state.draftId=null;setBlob(blob,'video','flivanto-video.'+(type.includes('mp4')?'mp4':'webm'));openEdit()};
  state.recorder.start(250);draw();state.recStarted=Date.now();$('#recordBtn').classList.add('rec');$('#recordBtn').setAttribute('aria-pressed','true');
  state.recTimer=setInterval(()=>{const s=(Date.now()-state.recStarted)/1000;
   $('#metaInfo').textContent='● Aufnahme '+s.toFixed(0)+' / '+state.duration+' Sek.';
   if(s>=state.duration)stopRecord()},250)};
 if(state.timer>0){let n=state.timer;toast('Aufnahme in '+n+' …');
  clearInterval(state.timerIv);
  state.timerIv=setInterval(()=>{n--;if(n<=0){clearInterval(state.timerIv);state.timerIv=null;begin()}else toast('Aufnahme in '+n+' …')},1000)}
 else begin()}
function stopRecord(){if(state.recorder&&state.recorder.state==='recording')state.recorder.stop()}
function takePhoto(){const v=$('#camVideo');if(!state.stream)return startCamera();
 if(!v.videoWidth)return toast('Kamera lädt noch – kurz warten.');
 const c=document.createElement('canvas');c.width=v.videoWidth||720;c.height=v.videoHeight||1280;
 const ctx=c.getContext('2d');ctx.drawImage(v,0,0,c.width,c.height);
 c.toBlob(b=>{if(!b)return toast('Foto hat nicht geklappt.');state.draftId=null;setBlob(b,'image','flivanto-foto.jpg');openEdit()},'image/jpeg',.95)}
function setBlob(blob,kind,name){state.blob=blob;state.kind=kind;if(name)state.fileName=name;
 if(state.blobUrl)URL.revokeObjectURL(state.blobUrl);state.blobUrl=blob?URL.createObjectURL(blob):null}

/* ---------- Bearbeiten ---------- */
function openEdit(){stopTracks();const cv=$('#camVideo');if(cv)cv.srcObject=null;
 $('#metaInfo').textContent='Kamera aus';show('editView');const v=$('#editVideo'),img=$('#editImg');
 v.hidden=state.kind!=='video';img.hidden=state.kind!=='image';
 if(state.kind==='video'&&state.blobUrl){v.src=state.blobUrl;v.playbackRate=state.speed;
  v.onloadedmetadata=()=>fitStage(v,'62dvh');fitStage(v,'62dvh')}
 if(state.kind==='image'&&state.blobUrl)img.src=state.blobUrl;
 $('#editOverlay').textContent=$('#textInput').value||$('#overlayText').textContent||'';adjust()}
function adjust(){const b=$('#brightRange').value,c=$('#contrastRange').value,s=$('#satRange').value;
 ['#editVideo','#editImg'].forEach(sel=>{const e=$(sel);if(e)e.style.filter=`brightness(${b}%) contrast(${c}%) saturate(${s}%)`})}
['brightRange','contrastRange','satRange'].forEach(id=>$('#'+id).addEventListener('input',adjust));
$('#textInput').addEventListener('input',e=>{$('#editOverlay').textContent=e.target.value;$('#overlayText').textContent=e.target.value});

/* ---------- Entwürfe: IndexedDB, nur dieses Gerät ---------- */
function db(){return new Promise((res,rej)=>{const r=indexedDB.open('flivanto-create',1);
 r.onupgradeneeded=()=>r.result.createObjectStore('drafts',{keyPath:'id'});
 r.onsuccess=()=>res(r.result);r.onerror=()=>rej(r.error)})}
function validTrim(){const a=parseFloat(String($('#trimStart').value).replace(',','.'));
 const endRaw=$('#trimEnd').value.trim();
 const b=endRaw===''?null:parseFloat(endRaw.replace(',','.'));
 if(!isFinite(a)||a<0)return toast('Schnitt-Start: bitte eine Zahl ab 0 angeben.'),false;
 if(b!==null&&(!isFinite(b)||b<=a))return toast('Schnitt-Ende muss größer als der Start sein (oder leer = Schluss).'),false;
 return true}
async function saveDraft(){if(!state.blob&&state.kind!=='text')return toast('Noch nichts aufgenommen.'),false;
 if(state.kind==='text'&&!$('#textInput').value.trim()&&!$('#descInput').value.trim())
  return toast('Text-Entwurf ist leer – bitte erst etwas schreiben.'),false;
 if(!validTrim())return false;
 try{
 const d=await db();if(!state.draftId)state.draftId=Date.now();
 const item={id:state.draftId,blob:state.blob,kind:state.kind,name:state.fileName,
  desc:$('#descInput').value,text:$('#textInput').value,subs:$('#subsInput').value,
  trimStart:$('#trimStart').value,trimEnd:$('#trimEnd').value,
  soundName:state.soundFile?state.soundFile.name:'',sound:state.soundFile||null,
  speed:state.speed,
  bright:$('#brightRange').value,contrast:$('#contrastRange').value,sat:$('#satRange').value,
  at:new Date().toISOString()};
 await new Promise((res,rej)=>{const tx=d.transaction('drafts','readwrite');tx.objectStore('drafts').put(item);
  tx.oncomplete=res;tx.onerror=()=>rej(tx.error)});toast('Entwurf auf diesem Gerät gespeichert.');return true;
 }catch(e){toast('Entwurf konnte nicht gespeichert werden (Geräte-Speicher voll?).');return false}}
let draftUrls=[];
async function listDrafts(){show('draftsView');
 draftUrls.forEach(u=>URL.revokeObjectURL(u));draftUrls=[];
 let d;try{d=await db()}catch(e){$('#draftList').innerHTML='<p class="hint">Entwürfe konnten nicht geladen werden.</p>';return}
 const items=await new Promise(res=>{const rq=d.transaction('drafts').objectStore('drafts').getAll();
  rq.onsuccess=()=>res(rq.result.sort((a,b)=>b.id-a.id))});
 const list=$('#draftList');list.innerHTML=items.length?'':'<p class="hint">Noch keine Entwürfe.</p>';
 items.forEach(it=>{const url=it.blob?URL.createObjectURL(it.blob):'';if(url)draftUrls.push(url);const row=document.createElement('div');row.className='draft';
  row.innerHTML=(it.kind==='image'?`<img src="${url}">`:it.kind==='video'?`<video src="${url}" muted playsinline></video>`:'<div style="width:44px;text-align:center;font-size:26px">✍️</div>')+
   `<div><b></b><small>${new Date(it.at).toLocaleString('de-DE')} · ${it.blob?(it.blob.size/1048576).toFixed(1)+' MB':'Text'} · nur dieses Gerät</small></div>`;
  row.querySelector('b').textContent=it.desc||it.name;
  const open=document.createElement('button');open.className='ghost';open.style.width='auto';open.textContent='Öffnen';
  open.onclick=()=>{setBlob(it.blob||null,it.kind,it.name);state.draftId=it.id;state.soundFile=(it.sound&&/^audio\//.test(it.sound.type||'')&&!/\.(mp4|webm|mov|mkv|avi|m4v|3gp|3g2|flv|wmv|mpg|mpeg|ts|m2ts|mts|ogv|rm|rmvb|asf|vob|divx)$/i.test(it.sound.name||''))?it.sound:null; // 69: kein Video als Sound aus altem Entwurf
   $('#descInput').value=it.desc||'';$('#textInput').value=it.text||'';$('#subsInput').value=it.subs||'';
   $('#trimStart').value=it.trimStart||'0';$('#trimEnd').value=it.trimEnd||'';
   state.speed=it.speed||1;
   $('#brightRange').value=it.bright||100;$('#contrastRange').value=it.contrast||100;$('#satRange').value=it.sat||100;
   openEdit()};
  const del=document.createElement('button');del.className='ghost';del.style.width='auto';del.textContent='Löschen';
  del.onclick=async()=>{if(!confirm('Entwurf wirklich löschen?'))return;const dd=await db();await new Promise(res=>{const tx=dd.transaction('drafts','readwrite');
   tx.objectStore('drafts').delete(it.id);tx.oncomplete=res;tx.onerror=res});if(state.draftId===it.id)state.draftId=null;listDrafts()};
  row.append(open,del);list.appendChild(row)})}

/* ---------- YouTube (Snapshot 50, KI4, Aufgaben 431-440) ----------
   Suche und Ansehen bleiben IN Flivanto, nichts oeffnet sich aussen.
   Nur offiziell einbetten (youtube-nocookie), nichts herunterladen,
   rotes Play-Zeichen. Jedes Video wird VOR dem Anzeigen serverseitig
   geprueft (/api/youtube/check, Titel/Kanal + Moderation); schlaegt
   die Pruefung fehl oder ist der Server nicht erreichbar, wird NICHTS
   geladen (fail-closed, kein Umgehen ueber lokale Titel-Abfrage).
   Ohne YOUTUBE_API_KEY ehrliche Meldung im Hinweis-Bereich, Link
   einfuegen und Merken geht trotzdem. Keine erfundenen Zahlen.
   Snapshot 50 (KI4): In der App spielt NUR der Mini-Player der
   Shell ({type:'flivanto:yt-play',videoId,title,start}); hier wird
   nichts zweites eingebettet (kein doppelter Ton/Neustart). Das
   Lied laeuft beim Reiterwechsel weiter und stoppt nur bei Live
   (anschauen = Shell, selbst starten = openLive), ausdruecklichem
   Stopp oder wenn genau das laufende Video moderiert wird
   ({type:'flivanto:yt-stop',videoId,reason}). Shell-Ack:
   'flivanto:yt-pause', Stopp-Meldung: 'flivanto:yt-stopped',
   Zustand: 'flivanto:yt-state'. Standalone wird lokal eingebettet;
   bestaetigt die Shell nicht, Fallback lokal mit ehrlichem Hinweis.
   Snapshot 54 (KI5, Aufgaben 841-850) geprueft/ergaenzt: YT bleibt
   in Flivanto (nur youtube-nocookie, kein Aussen-Link/Teilen-Menue),
   Reiterwechsel laeuft im Shell-Mini-Player weiter (kein zweites
   Embed = kein Doppelton), Live anschauen/starten stoppt immer,
   Link einfuegen + ♥ Merken, Suche ohne YOUTUBE_API_KEY ehrlich
   (Hinweis, Link/Merken geht, keine Fake-Treffer), kein Video-
   Upload, keine Beispielvideos, rotes Play-Zeichen auch auf der
   leeren Buehne, Moderation bei Suche/Link/Merken fail-closed.
   Snapshot 55 (KI5, Aufgaben 941-950) geprueft/ergaenzt: Startzeit
   (t=) bleibt auch beim Merken, Link-Kopieren und Wiederherstellen
   erhalten; Kanal-/Playlist-Links werden ueberall ehrlich als
   solche abgelehnt; erneutes Play auf das schon laufende Lied
   startet es nicht neu (kein Doppelton/Neustart); Shell-Meldung
   Live/Stopp beendet auch einen lokalen Fallback-Embed. Suche:
   ohne YOUTUBE_API_KEY ehrlicher Hinweis (Link + ♥ Merken geht),
   mit Schluessel echte Server-Treffer; safeSearch=strict ist
   Server-Sache (hier wird nichts ueberschrieben, kein Schluessel
   im Frontend).
   Snapshot 56 (KI6, Aufgaben 1051-1060) geprueft/ergaenzt: YT
   bleibt in Flivanto (youtube-nocookie-Embed ohne Popups/
   Top-Navigation/Picture-in-Picture nach aussen, kein Teilen-
   Menue, nur Link kopieren), Reiterwechsel laeuft im Shell-
   Mini-Player weiter, erneutes Play startet auch einen lokalen
   Fallback-Embed nicht neu (kein Doppelton), Live anschauen/
   selbst starten stoppt (Shell-Meldung + openLive), Suche ohne
   YOUTUBE_API_KEY ehrlich (keine aktive Kategorie, keine Fake-
   Treffer, Link + ♥ Merken geht), rotes Play-Zeichen, kein
   Video-Upload, keine Beispielvideos.
   Snapshot 57 (KI5, Aufgaben 1141-1150) geprueft/ergaenzt:
   Wechsel in die Live-Lobby stoppt den Mini-Player nicht mehr
   (erst Live anschauen/selbst starten stoppt, Meldung aus dem
   Live-Bereich an die Shell); „Ansehen“ und Tipp auf ein
   gemerktes Video spielen direkt ab statt nur bereitzuliegen;
   Suche unterscheidet fehlenden und ungueltigen Schluessel
   ehrlich und zeigt bei keinem Fehler eine aktive Kategorie.
   Snapshot 58 (KI5, Aufgaben 1241-1250) geprueft/ergaenzt:
   Netz-/Serverfehler loeschen kein Video mehr (nur Moderation
   403 raeumt ab, fail-closed bleibt), Merken offline nur nach
   Server-Pruefung, Mini-State beendet lokalen Embed (kein
   Doppelton), lokales Embed-Ende zeigt rotes Play-Zeichen,
   Kategorie-/Merk-Knoepfe immer synchron, Konto-Abgleich ohne
   Race + bei Online/Rueckkehr, Link-Parsing (&amp;, time_continue,
   Reihenfolge im Text), Vorschaubilder ohne Referrer, Einfuegen
   spielt nur den eingefuegten Link. Regeln unveraendert: YT in
   Flivanto (youtube-nocookie), Reiterwechsel Mini-Player, Live
   stoppt, Suche ohne Schluessel ehrlich, kein Upload/Beispiele.
   Snapshot 59 (KI6, Aufgaben 1351-1360) geprueft/ergaenzt: kein
   No-Key-Cache mehr (jede Suche geht durch die Server-Moderation,
   sonst bliebe eine verbotene Suche 10 Min. ohne Verwarnung),
   Doppel-Tipp auf dieselbe Suche/dasselbe Video zaehlt nur einmal,
   ein gesperrtes (403) Video stoppt auch dann, wenn es gerade im
   Mini-Player/lokal laeuft und ein anderes geladen ist, und seine
   Karten verschwinden; ein voruebergehender Pruef-Fehler fuer ein
   anderes Video toetet das laufende Lied nicht mehr; erneuter Tipp
   auf das lokal laufende Lied startet es nicht neu; veraltete
   Shell-Zustands-/Stopp-Meldungen waehrend einer Play-Uebernahme
   stoppen das neue Lied nicht mehr; lokaler Embed versteht beide
   Zustands-Formate der YouTube-API; Server-Texte typgeprueft.
   Snapshot 60 (KI5, Aufgaben 1441-1450) geprueft/ergaenzt: YT
   bleibt in Flivanto, Reiterwechsel Mini-Player ohne Doppelton,
   Live anschauen/starten stoppt, Suche ohne YOUTUBE_API_KEY
   ehrlich, Link + ♥ Merken geht, kein Upload/keine Beispiel-
   videos, rotes Play-Zeichen. Neu: Such-Dedupe als Token (eine
   veraltete Suche loescht die Markierung der neuen nicht mehr,
   nach Stopp/Link ist dieselbe Suche kein toter Tipp mehr),
   Konto-Abgleich loescht kein frisch wieder Gemerktes per altem
   Pending-Delete, Ergebnis-Zaehler stimmt auch nach einem
   403-Entfernen, „Video laeuft“ nur wenn es wirklich laeuft.
   Snapshot 61 (KI5, Aufgaben 1541-1550) geprueft/ergaenzt: YT
   bleibt in Flivanto, Reiterwechsel Mini-Player ohne Doppelton,
   Live anschauen/starten stoppt, Suche ohne YOUTUBE_API_KEY
   ehrlich, Link + ♥ Merken geht, kein Upload/keine Beispiel-
   videos, rotes Play-Zeichen, Moderation fail-closed. Neu:
   gesperrter Link wird aus Link-/Suchfeld entfernt (kein
   versehentliches erneutes Pruefen = keine zweite Verwarnung
   fuer denselben Tipp), eine spaet eintreffende Suche loescht/
   ueberschreibt keinen neueren Moderations-Hinweis mehr (und
   umgekehrt), Stopp bleibt erreichbar, wenn der Mini-Player
   ohne geladenes Video uebernommen wurde, Konto-Abgleich
   gewinnt auch die Rennen waehrend eines laufenden Delete/
   Uploads (frisch Gemerktes bleibt, frisch Entferntes kommt
   nicht zurueck), paralleles Merken an der 200er-Grenze
   verdraengt nichts still, lokaler Titel/Kanal bleibt beim
   Abgleich erhalten, wenn der Server keinen liefert.
   Snapshot 62 (KI5, Aufgaben 1641-1650) geprueft/ergaenzt: YT
   bleibt in Flivanto, Reiterwechsel Mini-Player ohne Doppelton,
   Live anschauen/starten stoppt, Suche ohne YOUTUBE_API_KEY
   ehrlich, Link + ♥ Merken geht, kein Upload/keine Beispiel-
   videos, rotes Play-Zeichen, Moderation fail-closed. Neu:
   eine ueberholte, aber noch laufende Suche wird bei erneutem
   Tipp derselben Suche uebernommen statt ein zweites Mal an
   den Server zu gehen (keine doppelte Verwarnung, kein toter
   Tipp, Ergebnis wird gezeigt); ein ausdruecklicher Startzeit-
   Sprung (t=) auf das schon im Mini-Player laufende Video wird
   wirklich ausgefuehrt statt ignoriert; Merken prueft die
   200er-Grenze und „schon gemerkt“ nach der Server-Pruefung
   noch einmal (anderer Tab/Abgleich kann inzwischen gefuellt
   haben, sonst verdraengte das Speichern still das aelteste).
   Snapshot 64 (1851-1860, KI6): YT bleibt in Flivanto, Reiter-
   wechsel Mini-Player ohne Doppelton, Live anschauen/starten
   stoppt, Suche ohne YOUTUBE_API_KEY ehrlich, Link + ♥ Merken
   geht, kein Upload/keine Beispielvideos, Moderation fail-
   closed. Neu: eine Antwort mit ok:false zaehlt nie als Erfolg,
   auch nicht bei HTTP 200 (wie Home getJson) - sonst waere ein
   ungeprueftes Video als geprueft abgespielt/gemerkt worden
   oder eine fehlgeschlagene Suche als „keine Treffer“ gezeigt.
   Snapshot 65 (1941-1950, KI5): Home-Karte zeigt laufendes/
   pausiertes/beendetes Video mit Titel (Shell meldet yt-state
   mit Titel nach jedem Reiterwechsel, Mini-iframe bleibt
   bestehen), Live-/Session-Stopp wird auch ohne Mini-Player
   gemeldet (lokaler Fallback + Home-Anzeige raeumen ab),
   abgelehntes yt-play im Live meldet den Stopp zurueck.
   Regeln unveraendert: YT in Flivanto, Reiterwechsel laeuft
   weiter, Live stoppt, kein Upload/keine Beispielvideos.
   Snapshot 66 (2041-2050, KI5): Home-/Shell-Zustand (yt-state
   nach Reiterwechsel/Pause) loescht die bekannte Startzeit des
   laufenden Videos nicht mehr (Startzeit-Sprung nach Mini-Pause
   geht wieder), ein moderiertes (403) Video kommt per Konto-
   Abgleich/Suche in dieser Sitzung nicht zurueck, der Fallback-
   Hinweis verschwindet bei spaeter Mini-Ack, Pause-API pausiert
   ehrlich nur den lokalen Embed statt Mini zu faken, und ein
   Sync-Ueberhang ueber 200 (Konto voll + localOnly) wird nicht
   still abgeschnitten. Regeln unveraendert.
   Snapshot 67 (2141-2150, KI5): Startzeit t=1h30 = 1 Std. 30 Min.
   (vorher 1 Std. 30 Sek.), Startzeiten immer ganzzahlig; ein
   moderiertes Video wird auch im Konto geloescht (Pending-Delete,
   sonst kam es naechste Sitzung zurueck), Pending-Deletes werden
   nicht mehr bei 50 abgeschnitten, Konto-voll (409) beim Merken
   behaelt das Video ehrlich nur auf diesem Geraet, Konto-Abgleich
   geht bei Merken-Busy/parallel nicht mehr verloren (Queue).
   Regeln unveraendert: YT in Flivanto, Reiterwechsel laeuft im
   Mini-Player weiter, Live stoppt, kein Upload/Beispiele.
   Snapshot 68 (2241-2250, KI5): Konto-Sperre (403 ohne
   Moderations-Code) loescht/stoppt kein unschuldiges Video mehr
   (nur echte Moderation 403 raeumt ab, fail-closed bleibt);
   Link-Parsing versteht Markdown-Klammern, Emoji/Semikolon direkt
   hinter der ID, t=90:00 und t=1:2, Startzeit bis 24 Std. wie in
   der Shell, kaputtes t= verdeckt kein gueltiges start= mehr;
   Live-/Session-Stopp raeumt auch einen lokalen Embed mit
   fremder ID ab; eigene Aufnahme/Edit-Wiedergabe pausiert/
   stoppt YouTube (kein Doppelton, kein YT-Ton in der Aufnahme);
   verbotene Suche leert das Suchfeld (keine zweite Verwarnung
   per Enter), alter Treffer-Stand bleibt bei abgelehntem Link
   nicht stehen, Ergebnisse-Link sucht den Begriff in Flivanto;
   YT-Anfragen haengen auch beim Body-Lesen nicht ewig.
   Regeln unveraendert: YT in Flivanto (youtube-nocookie),
   Reiterwechsel Mini-Player, Live stoppt, Suche ohne
   YOUTUBE_API_KEY ehrlich, kein Upload/keine Beispielvideos.
   Snapshot 69 (2341-2350, KI5): Redirect-/Ergebnisse-Link geht
   in Flivanto weiter, Clip ehrlich abgelehnt; yt-state waehrend
   der Mini-Uebernahme bestaetigt statt Fallback-Doppelton,
   ausdruecklicher Startzeit-Sprung geht auch bei unbekannter
   Mini-Startzeit, Mini ohne geladenes Video wird uebernommen;
   lokaler Embed pausiert nur nach Ready (sonst Stopp statt
   Ton in Aufnahme/Edit); verbotene Suche >120 Zeichen bleibt
   nicht im Feld, kaputte Such-/Merk-Antworten sind kein Erfolg/
   loeschen nichts; wiederhergestelltes Video zeigt Titel/Bild
   erst nach Server-Pruefung; Konto-Sperre/Session-Ende stoppt
   auch das laufende Video (Merkliste bleibt); falsche video_id
   in Check/Merken zaehlt nie als geprueft. Regeln unveraendert.
   Snapshot 70 (2441-2450, KI5): Subdomain-/kodierte Links gehen
   in Flivanto weiter, fehlendes playing im Shell-Zustand ist
   ehrlich unbekannt statt „laeuft“, Embed-Fehler stoppt ehrlich
   statt Fake-„laeuft“, verbotene Suche bleibt auch in anderer
   Schreibweise nicht im Feld, mehr Video-Endungen als Sound
   abgelehnt, Konto-Stopp meldet reason account, DELETE ohne
   deleted zaehlt nicht als geloescht, Sync nach Fehler nicht
   gedrosselt, ungepruefter Titel wird bei leerer Server-Antwort
   nicht gezeigt/gespeichert. Regeln unveraendert.
   Snapshot 74 (2841-2850, KI5): alter Einbett-Link /e/<id> geht
   in Flivanto weiter (Host/ID/Server-Check wie sonst); Home:
   Live-/Session-Stopp und Konto-Sperre raeumen/stoppen immer.
   Regeln unveraendert: YT in Flivanto, Reiterwechsel Mini-Player
   ohne Doppelton, Live stoppt, Suche ohne YOUTUBE_API_KEY
   ehrlich, Link + ♥ Merken geht, kein Upload/Beispielvideos,
   Moderation blockt Extrem/Porno fail-closed.
   Snapshot 75 (2941-2950, KI5): Playlist-/Kanal-Live-Einbett-
   Links (Embed-Playlist videoseries, Embed-Kanal-Live
   live_stream) sind keine Video-IDs mehr (ehrlich abgelehnt
   statt Server-Pruefung auf
   ein erfundenes Video), oEmbed-Link loest in Flivanto aufs
   echte Video auf, Karten-Vorschaubild nur zum eigenen Video,
   Stopp-Gruende close/account raeumen Anzeige/Mini ehrlich ab.
   Regeln unveraendert.
   Snapshot 77 (3141-3150, KI5): YouTube-Profil-Link oeffnet in
   Flivanto. Shell navigiert zu create/index.html#youtube&v=
   VIDEOID (11 Zeichen) oder #youtube&link=<urlencoded echte
   YouTube-URL>. Hier wird das genauso streng geparst wie in
   der Shell (genau ein Parameter, https, nur youtube.com-/
   youtube-nocookie.com-Subdomains oder youtu.be, kein
   Userinfo/Port/Redirect, Link exakt urlencoded; 78 (3247):
   tv./music./nocookie-Links sind echtes YouTube und spielen
   hier in Flivanto - navigiert wird nie auf den Host, nur die
   Video-ID wird nach Server-Pruefung eingebettet) - ein
   manipulierter Hash
   oeffnet nie etwas Externes. Video: YT-Bereich oeffnen,
   /api/youtube/check (Moderation fail-closed), dann in
   Flivanto abspielen (Mini-Player, Reiterwechsel laeuft
   weiter, Live stoppt). Kanal-/Playlist-/Clip-/Uebersichts-
   Link: ehrliche Meldung im YT-Bereich statt extern. Kein
   eigener Verlaufseintrag fuer das Oeffnen (Zurueck geht
   genau eins zurueck), Doppel-Oeffnen/Reload startet ein
   schon laufendes Video nicht neu (kein Doppelton, keine
   Schleife: der Hash wird hier nie umgeschrieben).
   Snapshot 78 (3241-3250, KI5): Home-Karte oeffnet genau das
   Mini-Video; Deep-Link/YT-Tab waehrend Aufnahme verwirft sie
   ehrlich statt Edit-Hijack; YT-Start waehrend Aufnahme/
   Entwurf-Wiedergabe blockiert (kein Doppelton, auch Mini-
   Resume per Shell-Zustand und unbekannter Mini bei Aufnahme-
   Start); Shell-Stopp (close/live/session/account) bricht
   eine pending Pruefung ab (kein Neustart danach); Stopp
   waehrend Suche laesst keine leere Ebene als toten Zurueck-
   Schritt; verbotene Suche raeumt auch Ergebnisse-Link im
   Link-Feld + Verlauf-Eintrag ab (keine zweite Verwarnung);
   Fokus nach Stopp/Hinweis-Schliessen bleibt bedienbar.
   Snapshot 79 (3341-3350, KI5): Home-Session-Ende stoppt den
   Mini-Player (feed); moderiertes Video wird in dieser Sitzung
   nie erneut geprueft (keine zweite Verwarnung per erneutem
   Einfuegen/Suchfeld-Link/Merken); Suche-Identitaet normalisiert
   Zero-Width/Steuerzeichen/NFKC wie der Server; Suchbegriff-
   Kuerzung ohne kaputtes Surrogat; Link-Kopieren-Fallback
   loescht keinen getippten Link; Fokus bleibt bei Ergebnisse-
   Schliessen/Merklisten-Rendern/Such-Knopf bedienbar; Ack-
   Fallback startet keinen unsichtbaren Embed hinter Kamera-/
   Edit-Ansicht oder im Hintergrund.
   Snapshot 80 (3441-3450, KI5): ausdrueckliches t=0 springt
   an den Anfang (Link ohne t= startet Laufendes nicht neu);
   Konto-Sperre bricht auch eine pending Pruefung/Suche ab,
   wenn noch nichts spielt, und der Merk-Abgleich macht nach
   einer Sperre keine weiteren Konto-Aufrufe; Suche-Identitaet
   wie der Server (Umlaut/Prozent/Entity, Zero-Width verbindet
   statt zu trennen), lone Surrogate geht nie an den Server;
   Fokus bleibt bei Play/Stopp/Ansehen-Knopf, Verlauf-Loeschen
   und moderierter Karte bedienbar; Home meldet Offline sofort
   und eine Sperre (suspended) aus jedem Stand-Job stoppt den
   Mini-Player mit ehrlichem Status (feed).
   Regeln unveraendert: YT in Flivanto, Reiterwechsel Mini-
   Player ohne Doppelton, Live anschauen/starten stoppt,
   Lobby nicht, Suche ohne YOUTUBE_API_KEY ehrlich, Link +
   Merken geht, kein Upload/keine Beispielvideos, Moderation
   fail-closed.
   Snapshot 81 (3541-3550, KI5): Suche-Identitaet wie die
   Server-Token (Satzzeichen trennen, Leet/Homoglyphen/
   Wiederholungen/%u/! falten - keine zweite Verwarnung fuer
   dieselbe Suche in anderer Schreibweise); ein spaeter
   Check-/Merk-Fehler ueberschreibt keinen neueren Hinweis
   (Verwarnung bleibt stehen); Deep-Link mit ausdruecklichem
   t=0 geht waehrend einer laufenden Oeffnung nicht verloren;
   Fehler-Zustand eines alten Mini-Videos meldet kein anderes
   geladenes Video als kaputt; Fokus geht nach Schliessen/
   Entfernen an Knoepfe/Kopf statt in Eingabefelder (kein
   Tastatur-Popup auf dem Handy, kein Sprung nach oben).
   Snapshot 82 (3641-3650, KI5): Suche-Identitaet auch fuer
   Stern-Zensur/Symbole/Emoji/c18 wie der Server (U+2060
   trennt), Satzzeichen-Suchen eigene Identitaet, A-B-A
   parallel eine Anfrage je Suche; verspaetete verbotene
   Suche meldet die Verwarnung noch und raeumt Feld/Verlauf
   ab; YT-Bereich/Deep-Link verwirft laufende Suche statt
   Treffer-Ebene ueber dem Video; Einfuegen/Zwischenablage
   startet nicht nach Live-Stopp/Edit/Ansichtswechsel;
   Startzeit mit Leerzeichen/Plus echt statt Sprung auf 0;
   Ablehnungs-Grund ehrlich (Kanal-Live auch /user//c/,
   ungueltige Video-ID); Fokus bleibt auf gemerkter Karte
   beim Neu-Rendern; lange Kanal-/Mini-Titel umbrechen.
   Snapshot 83 (3741-3750, KI5): Deep-Link wie Einfuegen
   (Ergebnisse sucht in Flivanto, oEmbed/Attribution loest
   aufs Video auf, Schraegstrich am Ende ist kein kaputter
   Link); spaete Shell-Ack nach Ansichtswechsel/Hintergrund
   toetet den Mini-Player nicht mehr; ausdruecklicher
   Startzeit-Sprung auch auf die urspruengliche Startzeit;
   uebernommene Suche meldet ihre Verwarnung, verspaetete
   Konto-Sperre stoppt; Ende waehrend der Mini-Uebernahme
   startet nichts neu; Kategorie in anderer Schreibweise
   bleibt aktiv; Leerzeichen-Titel/Kanal ehrlich leer.
   Regeln unveraendert: YT in Flivanto, Reiterwechsel Mini-
   Player ohne Doppelton, Live stoppt, Suche ohne
   YOUTUBE_API_KEY ehrlich, Link + Merken geht, kein
   Upload/keine Beispielvideos, Moderation fail-closed.
   Snapshot 84 (3841-3850, KI5): Deep-Link-Grossschreibung
   geht, veralteter Fallback-/Bestaetigungs-Hinweis raeumt
   bei Stopp/Ende/none ab, gesperrtes Mini wird per Shell-
   Zustand nicht uebernommen (gezielter Stopp), Kategorie
   wird durch blosses Tippen nicht aktiv, Titel-/Such-
   Kuerzung ohne lone Surrogate, Karten-Link-Titel da.
   Snapshot 85 (3941-3950, KI5): Startzeit mit Sekunden-
   bruchteil, Link-Pfad/-Parameter in jeder Schreibweise,
   Zero-Width-Titel/Suche/Link ehrlich sauber, Fokus bleibt
   bei Hinweis-/Embed-/Dating-Abraeumen bedienbar, leere
   Ergebnis-Ebene nach Sperre ehrlich benannt, Zwischen-
   ablage-Fehler klaut keinen Fokus, YT-Logo wie Home.
   Regeln unveraendert.
   Snapshot 89 (4381-4390, KI9): geprueft - YT bleibt in
   Flivanto, keine Vorlagen/Filter/Effekte/Gesichtsfilter
   (auch keine Reste/Routen/Cache-Hinweise), kein Upload/
   keine Beispielvideos, kein Text-Kommentar-Senden hier
   (ausserhalb Live/Spiele nur Sprachnachricht), toter Code
   entfernt (ytParseStart, openArea). Regeln unveraendert.
   Snapshot 90 (4491-4500, KI10): keine Vorlagen/Filter/Effekte/
   Gesichtsfilter bei YouTube (Kamera-Edit-Regler wirken nur auf
   die eigene Aufnahme), kein Upload/keine Beispielvideos (auch
   Datei-Einfuegen geblockt), Links in jeder Schreibweise intern
   (Vollbreite/ideografischer Punkt, Bare-Host mit Port,
   watch;v=, App-Schema youtube://ID bzw. vnd.youtube:ID,
   Deep-Link genauso), Mini-Player ohne Doppelton (Ack-Fallback
   fragt erst die Shell, statt blind lokal daneben zu starten;
   ein Start in einem anderen Browser-Tab stoppt hier),
   Suche ohne YOUTUBE_API_KEY ehrlich (Link/Merken geht),
   Kommentare nur per Sprachnachricht (kein Text-Kommentar
   unter YouTube-Videos). Regeln unveraendert.
   Snapshot 91 (4581-4590, KI9): keine Effekt-Animation an
   YouTube-Karten (create/feed), Datei-Einfuegen auch auf Home
   geblockt, Links jeder Schreibweise intern (HTML-Entities
   wie &#x2F;/&#38;, video_id=/videoId=, Playlist-Link mit v=,
   watch;feature=…&v=, Attribution mit absoluter URL, doppelte
   v=-Parameter = erster gueltiger; Deep-Link genauso),
   Mini-Player kein Doppelton auch per BroadcastChannel
   (falls localStorage blockiert), Suche ohne Schluessel und
   bei Quota/Rate ehrlich (Link/Merken geht). Regeln
   unveraendert: YT in Flivanto, kein Upload/Beispiele. */
const YT_CATS=[['🎵 Musik','Musik Hits'],['🔥 Hardtekk','Hardtekk Mix'],['🎮 Gaming','Gaming'],['🔴 Live','Live-Streams'],['😄 Comedy','Comedy'],['🎙 Podcasts','Podcasts'],['📰 Nachrichten','Nachrichten heute'],['🎬 Doku','Dokumentation']];
let ytCurrent=null,ytShowAll=false,ytSearchSeq=0,ytLoadSeq=0,ytLoadPending=false,ytPlayingId=null,ytPlayingStart=null,ytMiniActive=false,ytMiniPaused=false,ytMiniUnknown=false,ytAckTimer=null,ytMiniTitle='',ytLocalReady=false,ytExplicitJump=null; // 69/70: Ready, Sprung, unbekannter Mini-Zustand
let ytStopGen=0; // 82 (3644): Stopp/Live seit dem Einfuegen = kein Auto-Start mehr
let ytAckOtherId=null; // 90 (4495): Shell meldete waehrend der Uebernahme ein anderes laufendes Mini-Video
const ytTabId=Math.random().toString(36).slice(2)+Date.now().toString(36); // 90 (4496)
/* 91 (4586): BroadcastChannel als zweiter Weg - ist
   localStorage blockiert/voll, meldete sich ein Start sonst
   gar nicht an andere Tabs (Doppelton). */
const ytTabChan=(()=>{try{return typeof BroadcastChannel!=='undefined'
 ?new BroadcastChannel('flivanto-youtube'):null}catch(e){return null}})();
function ytAnnounceTabPlay(id){const msg={tab:ytTabId,id:id,at:Date.now()};
 try{localStorage.setItem('flivantoYoutubeTabPlay',JSON.stringify(msg))}catch(e){}
 try{if(ytTabChan)ytTabChan.postMessage(msg)}catch(e){}}
// Snapshot 53 (KI6): ytCurrentChecked nur nach Server-Pruefung true.
// Ein aus localStorage wiederhergestelltes Video ist ungeprueft und
// wird vor dem Abspielen erneut geprueft (fail-closed, Moderation
// kann sich geaendert haben) statt direkt in den Mini-Player zu gehen.
let ytCurrentChecked=false;
// Snapshot 59 (1351): laufende Pruefung/Suche merken, damit ein
// Doppel-Tipp nicht zwei Verwarnungen fuer dieselbe Aktion gibt.
const ytCheckInFlight=new Map();let ytSearchInFlight=null;
const ytSearchFlights=new Map(); // 82 (3647): A-B-A parallel = eine Anfrage je Suche
// Snapshot 58 (1242): IDs, die der Server in dieser Sitzung schon
// geprueft hat (Check/Suche/Konto-Liste). Nur die duerfen offline
// als localOnly gemerkt werden - ein Karten-Objekt mit gleicher ID
// wie das ungepruefte aktuelle Video umging die Pruefung sonst.
const ytCheckedIds=new Set();let ytSaveGen=0,ytSyncAt=0;
// Snapshot 66 (2048): in dieser Sitzung moderierte (403) Videos.
// Ein Konto-Abgleich, der vor dem Block gestartet ist, oder eine
// spaete Suche darf sie nicht wieder in Merkliste/Treffer holen.
const ytBlockedIds=new Set();
/* 79 (3343/3344): Suche-Identitaet wie der Server normalisieren
   (NFKC, Zero-Width/Steuerzeichen weg) - sonst war dieselbe
   verbotene Suche mit Zero-Width ein zweiter Server-Gang mit
   zweiter Verwarnung und das Feld wurde nicht geleert. Und
   Kuerzen darf kein Surrogat-Paar zerreissen (Emoji an der
   120er-Grenze = lone surrogate, Server-encodeURIComponent
   waere geplatzt). */
/* 80 (3444): Identitaet weiter wie der Server (normalizeText):
   Prozent-/Entity-Kodierung dekodieren, Zero-Width VERBINDET
   (Server entfernt es, ersetzt es nicht durch Leerzeichen),
   Umlaute/ß und Akzente gleichziehen - sonst war dieselbe
   verbotene Suche in anderer Schreibweise ein zweiter Server-
   Gang mit zweiter Verwarnung. Nur Identitaet, keine Listen. */
function ytNormQuery(v){let t=String(v||'').normalize('NFKC').toLowerCase();
 for(let i=0;i<4;i++){const before=t;
  t=t.replace(/(?:%[0-9a-f]{2})+/g,m=>{try{return decodeURIComponent(m)}catch(e){
   return m.replace(/%([0-9a-f]{2})/g,(x,h)=>{const c=parseInt(h,16);
    return c>=32&&c<127?String.fromCharCode(c):x})}});
  t=t.replace(/%u([0-9a-f]{4})/g,(m,h)=>String.fromCharCode(parseInt(h,16))); // 81 (3541): wie Server
  if(t===before)break}
 t=t.replace(/&#(\d{1,7});?/g,(m,n)=>{const c=+n;
   return c>=32&&c<0x110000?String.fromCodePoint(c):m})
  .replace(/&#x([0-9a-f]{1,6});?/g,(m,h)=>{const c=parseInt(h,16);
   return c>=32&&c<0x110000?String.fromCodePoint(c):m});
 /* 81 (3541): Identitaet wie die Server-Tokenisierung - der
    Server faltet Homoglyphen (kyrillisch/griechisch wie
    lateinisch), !/€ zwischen Buchstaben, Leetspeak in Tokens
    mit Buchstaben und Buchstaben-Wiederholungen, und trennt
    Tokens an jedem Satzzeichen. Vorher waren 'hardtekk+mix',
    'h4rdtekk' oder 'haaardtekk' parallel eine zweite Suche
    (doppelte Verwarnungs-Gefahr, Feld blieb stehen). Nur
    Identitaet (Dedupe/Feld/Verlauf), keine Listen hier. */
 const homo={'а':'a','е':'e','о':'o','р':'p','с':'c','у':'y','х':'x','і':'i','ї':'i','ј':'j','һ':'h','к':'k','м':'m','н':'h','т':'t','в':'b','α':'a','ο':'o','ρ':'p','τ':'t','υ':'u','χ':'x','ι':'i','κ':'k','ν':'v','ε':'e'};
 /* 82 (3641): auch die Symbol-/Stern-/Emoji-Faltung und c18
    wie der Server - sonst waren 's*x'/'sex', 'c18'/'combat
    achtzehn', Symbol/Wort und Emoji/Token parallel je eine
    zweite Suche (doppelte Verwarnungs-Gefahr, Feld blieb
    stehen). Nur Identitaet, keine Listen hier. U+2060/Bidi-
    Zeichen entfernt der Server NICHT (sie trennen Tokens),
    also hier auch nicht verbinden. */
 t=t.replace(/[卐卍]/g,' hakenkreuz ')
  .replace(/ᛋᛋ|⚡⚡/g,' ss runen ')
  .replace(/ᛟ/g,' odal rune ').replace(/ᛋ/g,' sigrune ');
 t=t.replace(/[аеорсухіјһкмнтвαορτυχικνε]/g,c=>homo[c]||c);
 t=t.replace(/[\u200b-\u200f\ufeff]/g,'')
  .replace(/[\u0000-\u001f\u007f]/g,' ')
  .replace(/(?<=[a-z])!(?=[a-z])/g,'i').replace(/(?<=[a-z])€(?=[a-z])/g,'e')
  .replace(/p\*+rn/g,'porn').replace(/\bs\*+x\b/g,'sex')
  .replace(/f\*+ck/g,'fuck').replace(/n\*+zi/g,'nazi')
  .replace(/h\*+tler/g,'hitler').replace(/h\*+il/g,'heil')
  .replace(/onlyf\*+ns/g,'onlyfans').replace(/xvid\*+os/g,'xvideos')
  .replace(/pornh\*+b/g,'pornhub')
  .replace(/n\*+ckt/g,'nackt').replace(/f\*+cken/g,'ficken')
  .replace(/🍆/g,' emojia ').replace(/🍑/g,' emojib ')
  .replace(/ä/g,'ae').replace(/ö/g,'oe').replace(/ü/g,'ue').replace(/ß/g,'ss')
  .normalize('NFD').replace(/[\u0300-\u036f]/g,'')
  .replace(/\bc18\b/g,' combat achtzehn ')
  .replace(/[a-z0-9@$!]+/g,m=>/[a-z]/.test(m)?m.replace(/0/g,'o').replace(/1/g,'i')
   .replace(/3/g,'e').replace(/4/g,'a').replace(/5/g,'s').replace(/7/g,'t')
   .replace(/@/g,'a').replace(/\$/g,'s'):m)
  .replace(/(.)\1{2,}/g,(m,c)=>c==='x'?'xxx':c==='k'?'kkk':c);
 return t.replace(/[^a-z0-9]+/g,' ').trim().replace(/\s+/g,' ')}
/* 82 (3647): Satzzeichen-/Symbol-Suchen haben keine Token-
   Identitaet ('' fuer '!!!' und '???') - sie galten als
   dieselbe Suche (falsches Dedupe, falsches Feld-Leeren).
   Rohform als Identitaet, gleiche Suche dedupe weiter. */
function ytSearchKey(v){const n=ytNormQuery(v);
 return n||('raw:'+String(v||'').trim().toLowerCase())}
/* 83 (3748): Titel/Kanal nur Leerzeichen ist ehrlich leer -
   sonst stand eine leere Titel-/Kanal-Zeile auf der Buehne
   und „Ansehen:   “ auf der Karte statt YouTube-Video. */
/* 85 (3943): nur Zero-Width/Steuerzeichen ist ehrlich leer
   (unsichtbare Titel-/Kanal-Zeile, Aria ohne Namen) -
   wie Leerzeichen in 83, plus Zeilenumbrueche zusammen. */
function ytCleanMeta(v,n){return typeof v==='string'
 ?ytSlice(v.replace(/[\u0000-\u001f\u007f\u200b-\u200f\u202a-\u202e\ufeff\u2060\u2066-\u2069]/g,' ')
   .replace(/\s+/g,' ').trim(),n).trimEnd():''} // 84 (3848): kein lone Surrogate
function ytSlice(v,n){let t=String(v||'').slice(0,n);
 if(t&&/[\ud800-\udbff]$/.test(t))t=t.slice(0,-1);
 // 80 (3444): lone Surrogate auch mitten im Begriff raus -
 // sonst platzt serverseitig encodeURIComponent (500 statt
 // ehrlicher Suche/Kein-Key-Meldung).
 return t.replace(/[\ud800-\udbff](?![\udc00-\udfff])|(?<![\ud800-\udbff])[\udc00-\udfff]/g,'')}
// Snapshot 53 (KI6): keine YT-Anfrage haengt ewig (Knopf bliebe
// deaktiviert, Merken-Busy fuer immer). 12 s, dann ehrlicher Fehler.
async function ytFetch(url,opts){const c=new AbortController();
 const t=setTimeout(()=>c.abort(),12000);
 try{const r=await fetch(url,{...(opts||{}),signal:c.signal});
  // 68 (2248): Zeitlimit gilt auch fuer das Body-Lesen - vorher
  // wurde der Timer nach den Headern geloescht und ein haengender
  // Body liess Knopf/Merken/Suche fuer immer im Lade-Zustand.
  const origJson=r.json.bind(r);
  r.json=async()=>{try{return await origJson()}finally{clearTimeout(t)}};
  return r}
 catch(e){clearTimeout(t);throw e}}
// 68 (2249): Nur echte Moderation (Server-Code blocked/warning/
// strike bzw. moderation-Objekt) raeumt ein Video ab. Eine Konto-
// Sperre antwortet auch mit 403 (suspended/permanent_ban ohne
// moderation) - vorher wurden dann unschuldige gemerkte Videos
// geloescht (Pending-Delete) und das laufende Lied gestoppt,
// obwohl das Video nie geprueft wurde. Fail-closed bleibt:
// abgespielt/gemerkt wird bei jedem Fehler trotzdem nichts.
function ytModerationBlocked(r,j){return !!(r&&r.status===403&&j
 &&(j.moderation||['blocked','warning','strike'].includes(j.code)))}
// 64: Erfolg nur bei HTTP ok UND ohne ok:false im Koerper.
// 68 (2249): ok:true muss ausdruecklich da sein - ein verlorener/
// kaputter Body ({}) bei HTTP 200 galt sonst als bestandene
// Pruefung und das Video waere ungeprueft abgespielt worden.
function ytRespOk(r,j){return !!(r&&r.ok&&j&&j.ok===true)}
// 69 (2349): Konto-Sperre/Session-Ende ist kein Video-Fehler,
// aber YouTube darf dann auch nicht weiterlaufen: ein schon
// laufendes anderes Video stoppt mit, die Merkliste bleibt
// (kein Pending-Delete wie bei echter Video-Moderation, 68).
function ytAccountBlocked(r,j){return !!(r&&(r.status===401
 ||(r.status===403&&j&&['suspended','permanent_ban','account_banned'].includes(j.code))))}
function ytStopForAccount(r,j){if(!ytAccountBlocked(r,j))return false;
 // 69 (2349): Stopp OHNE videoId (wie Live) - mit ID wuerde die
 // Shell ihn als veraltet ignorieren, wenn ihr Mini-Player schon
 // ein anderes Video zeigt, und das liefe trotz Sperre weiter.
 // 80 (3442): immer ueber stopYoutube - auch wenn hier noch
 // nichts spielt. Sonst startete eine schon laufende Pruefung
 // das Video direkt nach der Sperre (oder eine laufende Suche
 // zeigte Treffer), weil nur die Shell gestoppt wurde, die
 // pending Vorgaenge hier aber weiterliefen. Mini kann dieser
 // Seite auch unbekannt sein (yt-query offen): der unbedingte
 // Stopp ohne ID erreicht ihn trotzdem.
 stopYoutube('account');
 return true}
function ytScroll(){const el=$('#youtubeSection');if(!el)return;
 el.scrollIntoView({behavior:matchMedia('(prefers-reduced-motion: reduce)').matches?'auto':'smooth',block:'start'})}
function ytPersist(){try{if(ytCurrent)localStorage.setItem('flivantoYoutubeCurrent',
 JSON.stringify({id:ytCurrent.id,title:ytCurrent.title,author:ytCurrent.author,start:ytCurrent.start||0}));
 else localStorage.removeItem('flivantoYoutubeCurrent')}catch(e){}}
function ytSyncPlayUi(){const b=$('#ytStopBtn');if(b)b.hidden=!ytPlayingId;
 ytSetMiniHint(!!ytPlayingId&&ytMiniActive);
 // Snapshot 54 (KI5): Laeuft der Mini-Player, ist Stopp hier immer
 // erreichbar - auch wenn (noch) kein aktuelles Video geladen ist
 // (Rueckkehr in den Reiter, yt-state von der Shell). Merken/Link
 // kopieren beziehen sich aufs aktuelle Video und bleiben dann weg.
 const act=$('#ytActions');
 if(act){act.hidden=!ytCurrent&&!ytPlayingId;
  const sv=$('#ytSaveBtn'),sh=$('#ytShareBtn');
  if(sv)sv.hidden=!ytCurrent;if(sh)sh.hidden=!ytCurrent}
 const st=$('#ytStage');if(st)st.dataset.empty=String(!ytCurrent);
 const bp=$('#ytBigPlay');
 // 69 (2342/2350): Mini ohne geladenes Video ehrlich auf der
 // Buehne benennen statt „Link einfügen“ daneben stehen zu lassen.
 if(!ytCurrent){const h=$('#ytStageHint');
  if(h){h.hidden=false;h.textContent=ytPlayingId&&ytMiniActive
   ?(ytMiniPaused?'Pausiert im Mini-Player – rotes Play-Zeichen startet weiter':ytMiniUnknown?'Im Mini-Player – Reiterwechsel geht, Live stoppt':'Läuft im Mini-Player – Reiterwechsel geht, Live stoppt')
   :'YouTube-Link unten einfügen und hier ansehen'}
  if(bp)bp.hidden=false}
 if(bp)bp.setAttribute('aria-label',ytCurrent
  ?(ytPlayingId===ytCurrent.id&&ytMiniActive
   ?(ytMiniPaused?'Weiter abspielen: ':ytMiniUnknown?'Im Mini-Player: ':'Läuft im Mini-Player: ')+(ytCurrentChecked?(ytCurrent.title||'YouTube-Video'):'YouTube-Video')
   :(ytCurrentChecked?'Abspielen: '+(ytCurrent.title||'YouTube-Video'):'Video prüfen und abspielen'))
  // Snapshot 61 (1542): Mini-Player laeuft ohne geladenes Video
  // (Rueckkehr in den Reiter) - ehrlich benennen statt Link fordern.
  :(ytPlayingId&&ytMiniActive
   ?(ytMiniPaused?'Pausiert im Mini-Player':ytMiniUnknown?'Im Mini-Player':'Läuft im Mini-Player')
   :'Erst einen YouTube-Link einfügen'));
 /* 80 (3445): Versteckt sich der fokussierte Knopf (Stopp nach
    Shell-/Live-/Ende-Stopp, Merken/Link nach Moderation), darf
    der Fokus nicht auf body fallen - rotes Play-Zeichen bzw.
    Link-Feld uebernimmt. Spielt nichts, ist das Play-Zeichen
    immer sichtbar (startbereit). */
 if(bp&&!ytPlayingId)bp.hidden=false;
 const ae=document.activeElement;
 if(ae&&b&&ae===b&&b.hidden&&bp)bp.focus();
 else if(ae&&(ae===$('#ytSaveBtn')||ae===$('#ytShareBtn'))&&ae.hidden)
  // 81 (3545): Knopf statt Link-Feld (kein Tastatur-Popup).
  ((b&&!b.hidden)?b:bp).focus()}
function ytSetMiniHint(on){const h=$('#ytMiniHint');if(!h)return;h.hidden=!on;
 // Snapshot 51 (KI6): Pause im Mini-Player ehrlich zeigen statt
 // weiter "laeuft weiter" zu behaupten.
 const other=ytMiniTitle&&(!ytCurrent||ytCurrent.id!==ytPlayingId)
  ?' „'+ytMiniTitle+'“':''; // 65 (1947): ehrlich, welches Lied laeuft
 h.textContent=ytMiniPaused
  ?'⏸ Pausiert im Mini-Player unten'+other+' – ▶ dort startet weiter. Reiterwechsel geht, Live (anschauen oder selbst starten) stoppt.'
  :ytMiniUnknown // 70 (2442): Shell meldete kein playing - nicht „laeuft“ behaupten
  ?'▶ Im Mini-Player unten'+other+' – Reiterwechsel geht. Stoppt nur bei Live (anschauen oder selbst starten) oder mit Stopp.'
  :'▶ Läuft im Mini-Player weiter'+other+', auch wenn du den Reiter wechselst. Stoppt nur bei Live (anschauen oder selbst starten) oder mit Stopp.'}
// Start an die Shell melden (Mini-Player-Uebernahme beim
// Reiterwechsel). Nur in der Shell (iframe), standalone nichts.
function ytNotifyPlay(){if(parent===window||!ytCurrent)return;
 try{parent.postMessage({type:'flivanto:yt-play',videoId:ytCurrent.id,
  title:ytCleanMeta(ytCurrent.title,200)||'YouTube-Video', // 84 (3848) + 85 (3943)
  start:ytCurrent.start||0},location.origin)}catch(e){}}
// Ausdruecklicher Stopp (Stopp-Knopf, Live starten, aktuell
// laufendes Video wird moderiert). NICHT bei Reiter-/Ansichts-
// wechsel, Hintergrund oder blossem Laden eines anderen Videos -
// dann laeuft das Lied im Mini-Player der Shell weiter (Hats).
function ytNotifyStop(reason){clearTimeout(ytAckTimer);ytAckTimer=null;ytExplicitJump=null; // 69
 ytClearFallbackNotice(); // 84 (3842): gestoppt = kein „laeuft hier“-Hinweis mehr
 if(!ytPlayingId){ytMiniActive=false;ytMiniPaused=false;ytMiniUnknown=false;ytMiniTitle='';ytPlayingStart=null;ytSyncPlayUi();
  // Snapshot 51 (KI6): Live-Start stoppt auch dann, wenn diese
  // Seite den Mini-Player (noch) nicht kennt (Rueckkehr in den
  // YT-Reiter, Antwort auf yt-query steht noch aus).
  if((reason==='live'||reason==='account')&&parent!==window)
   try{parent.postMessage({type:'flivanto:yt-stop',reason:reason},location.origin)}catch(e){}
  return}
 const id=ytPlayingId;ytPlayingId=null;ytPlayingStart=null;ytMiniActive=false;ytMiniPaused=false;ytMiniUnknown=false;ytMiniTitle='';ytSyncPlayUi();
 if(parent===window)return;
 // Snapshot 52 (KI4): Live stoppt IMMER - ohne videoId senden, sonst
 // ignoriert die Shell den Stopp, wenn ihre Mini-ID von unserer
 // (veralteten) abweicht, und der Ton liefe im Live weiter.
 // 69 (2349): Konto-Sperre/Session-Ende genauso unbedingt.
 try{parent.postMessage((reason==='live'||reason==='account')?{type:'flivanto:yt-stop',reason:reason}
  :{type:'flivanto:yt-stop',videoId:id,reason:reason||'stop'},location.origin)}catch(e){}}
// Shell-Mini-Player hat uebernommen (Ack auf yt-play): hier wird
// NICHTS eingebettet (kein doppelter Ton, keine Position verloren),
// die Buehne zeigt Vorschaubild + rotes Play-Zeichen.
function ytMiniAck(id){
 // Snapshot 58 (1243): Ack fuer ein Video, das hier schon gestoppt
 // wurde (Stopp/Live waehrend der Uebernahme): Shell-Mini sonst
 // unbekannt weiterlaufend ohne Stopp-Knopf - gezielt stoppen.
 if(id&&id!==ytPlayingId){
  if(parent!==window)try{parent.postMessage({type:'flivanto:yt-stop',videoId:id,reason:'stop'},location.origin)}catch(e){}
  return}
 if(!ytPlayingId)return;
 /* 84 (3843): gesperrtes Video nie per Ack uebernehmen. */
 if(id&&ytBlockedIds.has(id)){
  if(parent!==window)try{parent.postMessage({type:'flivanto:yt-stop',videoId:id,reason:'stop'},location.origin)}catch(e){}
  ytMiniStopped(id,'stop');
  ytNotice('Dieses Video ist in Flivanto nicht erlaubt. Nichts öffnet sich außen – bitte ein anderes Video versuchen.','err');return}
 clearTimeout(ytAckTimer);ytAckTimer=null;ytMiniActive=true;ytMiniPaused=false;ytMiniUnknown=false;
 ytClearFallbackNotice(); // 66: spaete Ack = Hinweis war ueberholt
 if(ytCurrent&&ytCurrent.id===ytPlayingId)ytMiniTitle=ytCurrent.title||'';
 // Lokalen Fallback-Embed immer ersetzen (auch wenn inzwischen ein
 // anderes Video geladen ist), sonst Doppelton Mini + lokal.
 if(ytCurrent)ytShowThumb();else{const pl=$('#ytPlayer');
  const hf=ytPlayerHadFocus(pl);if(pl)pl.innerHTML='';
  if(hf)$('#ytBigPlay').focus()} // 85 (3947)
 ytSyncPlayUi()}
// Snapshot 51 (KI6): Zustand von der Shell uebernehmen, auch wenn
// diese Seite neu geladen wurde (Reiterwechsel zurueck auf YT):
// sonst fehlten Stopp-Knopf + Hinweis, obwohl der Mini-Player
// laeuft, und ein Live-Start haette nichts zu stoppen gewusst.
function ytMiniStateFromShell(d){const id=d&&d.videoId;
 const shellTitle=ytCleanMeta(d.title,200); // 84 (3848) + 85 (3943)
 // Snapshot 59 (1356): Antwort auf ein yt-query von VOR dem letzten
 // Play darf den neuen Zustand nicht ueberschreiben (sonst stoppte
 // das danach eintreffende Ack das neue Lied). 69 (2342): Meldet
 // die Shell aber genau das gerade gestartete Video, ist das die
 // Bestaetigung - vorher wurde sie ignoriert und der Ack-Timer
 // legte 700 ms spaeter einen lokalen Embed daneben (Doppelton).
 if(ytAckTimer&&!(id&&id===ytPlayingId)){
  /* 90 (4495): laeuft in der Shell ein anderes Video, darf der
     Ack-Fallback kein lokales Embed daneben starten (Doppelton). */
  if(/^[A-Za-z0-9_-]{11}$/.test(id||'')&&!d.ended&&d.error!==true)ytAckOtherId=id;
  return} // 83 (3746): auch Ende desselben Videos gilt
 /* 84 (3843): Shell meldet ein hier schon gesperrtes Video
    (Mini war dieser Seite noch unbekannt, als die Sperre
    kam) - nicht uebernehmen/startbereit machen, gezielt
    in der Shell stoppen. Anderes geladenes Video bleibt. */
 if(/^[A-Za-z0-9_-]{11}$/.test(id||'')&&ytBlockedIds.has(id)){
  if(parent!==window)try{parent.postMessage({type:'flivanto:yt-stop',videoId:id,reason:'stop'},location.origin)}catch(e){}
  if(!ytPlayingId||ytPlayingId===id)ytMiniStopped(id,'stop');
  if(!ytCurrent||ytCurrent.id===id)
   ytNotice('Dieses Video ist in Flivanto nicht erlaubt. Nichts öffnet sich außen – bitte ein anderes Video versuchen.','err');
  return}
 if(d.error===true&&/^[A-Za-z0-9_-]{11}$/.test(id||'')){
  /* 81 (3544): Fehler eines alten Mini-Videos, waehrend hier
     ein anderes Video geladen ist und nichts spielt: keine
     Meldung, die das geladene Video kaputt aussehen laesst.
     Spielt der Mini (ytPlayingId) oder ist es das geladene
     Video, wird ehrlich gemeldet wie bisher. */
  if(ytCurrent&&ytCurrent.id!==id&&ytPlayingId!==id)return;
  /* 80: Embed-Fehler ehrlich melden, nicht als Ende/startbereit
     in eine Fehlerschleife schicken. */
  if(!ytCurrent){ytCurrent={id,title:shellTitle,author:'',start:0};
   ytCurrentChecked=false;ytPersist();$('#ytLinkInput').value=ytCanonical(id,0)}
  ytMiniStopped(id,'error');if(ytCurrent)ytShowMeta();
  ytNotice((shellTitle&&ytCurrent&&ytCurrent.id!==id
   ?'„'+shellTitle+'“ konnte in Flivanto nicht abgespielt werden. '
   :'Dieses Video konnte in Flivanto nicht abgespielt werden. ')
   +'Bitte ein anderes Video versuchen.','info');return}
 if(!/^[A-Za-z0-9_-]{11}$/.test(id||'')||d.ended){
  if(!id||!ytPlayingId||id===ytPlayingId){
   // 69 (2342): beendetes Mini-Video ohne geladenes Video als
   // startbereit uebernehmen (ungeprueft: Play prueft erst),
   // sonst versprach Home „startet wieder“ vor leerer Buehne.
   if(d.ended&&/^[A-Za-z0-9_-]{11}$/.test(id||'')&&!ytCurrent){
    ytCurrent={id,title:shellTitle,author:'',start:0};ytCurrentChecked=false;ytPersist();$('#ytLinkInput').value=ytCanonical(id,0)}
   ytMiniStopped(id||null,'ended');if(ytCurrent)ytShowMeta()}return} // 83 (3746)
 clearTimeout(ytAckTimer);ytAckTimer=null;
 // 66 (2047): Zustand fuer DASSELBE laufende Video (Pause/Play-
 // Broadcast, Reiterwechsel) darf die hier bekannte Startzeit
 // nicht loeschen - sonst wurde ein ausdruecklicher Startzeit-
 // Sprung nach Mini-Pause ignoriert (Shell ignoriert start bei
 // gleichem Video). Nur ein fremdes Video ist unbekannt (62).
 const sameId=id===ytPlayingId;
 if(!sameId)ytPlayingStart=null;
 ytPlayingId=id;ytMiniActive=true;ytMiniPaused=d.playing===false;
 ytMiniUnknown=typeof d.playing!=='boolean'; // 70 (2442): fehlendes playing ehrlich unbekannt
 ytClearFallbackNotice();
 ytMiniTitle=shellTitle||(sameId?ytMiniTitle
   :(ytCurrent&&ytCurrent.id===id?(ytCurrent.title||''):'')); // 65/66/68/69: Titel ehrlich benennen
 // 69 (2342): Mini laeuft, aber hier ist kein Video geladen
 // (z. B. Buehne gerauemt) - uebernehmen statt leerer Buehne
 // mit laufendem Ton; ungeprueft, Play/Merken prueft erst.
 if(!ytCurrent){ytCurrent={id,title:ytMiniTitle,author:'',start:0};
  ytCurrentChecked=false;ytPersist();$('#ytLinkInput').value=ytCanonical(id,0);ytShowMeta()}
 // Snapshot 58 (1243): Mini laeuft = lokaler Embed muss weg, auch
 // wenn er ein anderes Video zeigt (sonst Doppelton).
 if(ytCurrent)ytShowThumb();else{const pl=$('#ytPlayer');if(pl)pl.innerHTML=''}
 ytSyncPlayUi();
 /* 78 (3243): Shell-Mini wurde waehrend Aufnahme/Entwurf-
    Wiedergabe (wieder) gestartet - kein YT-Ton in der
    Aufnahme, kein Doppelton. Pausiert darf er bleiben. */
 if(ytOwnMediaBusy()&&!ytMiniPaused){
  stopYoutube('stop');toast('YouTube gestoppt – kein Doppelton in Aufnahme/Entwurf.')}}
// Ende: Hinweis ehrlich aus, Video bleibt hier startbereit.
function ytMiniStopped(id,reason){
 // Snapshot 59 (1356): 'none' ist nur die Antwort auf yt-query
 // (kein Mini-Player) von vor dem letzten Play - kein echter Stopp.
 // Echte Stopps (Live/Session/Schliessen) gelten auch dann.
 if(ytAckTimer&&(!reason||reason==='none'))return;
 // 68 (2243): Live/Session stoppt immer - auch einen lokalen
 // Fallback-Embed, dessen ID von der Shell-Meldung abweicht
 // (sonst liefe sein Ton im Live weiter). Ein blosser Stopp mit
 // fremder ID bleibt dagegen veraltet und wird ignoriert (67).
 // 75 (2945): Konto-Sperre (account) genauso unbedingt; Mini-
 // Schliessen (close) raeumt den Mini-Zustand auch bei abwei-
 // chender ID ab (Shell-Mini ist weg, Anzeige waere sonst
 // „laeuft“ ohne Player) - ein lokaler Fallback-Embed mit
 // anderer ID laeuft dagegen ehrlich weiter (kein Mini aktiv).
 if(id&&ytPlayingId&&id!==ytPlayingId
  &&reason!=='live'&&reason!=='session'&&reason!=='account'
  &&!(reason==='close'&&ytMiniActive))return;
 if(reason==='live'||reason==='session'||reason==='account'||reason==='close')ytStopGen++; // 82 (3644)
 const wasPlayingId=ytPlayingId;
 clearTimeout(ytAckTimer);ytAckTimer=null;ytPlayingId=null;ytPlayingStart=null;ytMiniActive=false;ytMiniPaused=false;ytMiniUnknown=false;ytMiniTitle='';ytExplicitJump=null; // 69/70
 /* 78 (3244): Echter Shell-Stopp (Mini geschlossen, Live,
    Session, Konto) bricht eine noch laufende Pruefung ab -
    sonst startete das gerade gepruefte Video direkt nach dem
    Stopp neu (Ton nach Live/Schliessen). 'none' (yt-query
    ohne Mini) und Ende brechen dagegen nichts ab. Suche nur
    bei live/session/account (Ergebnisse nach Mini-Schliessen
    sind harmlos und bleiben ehrlich da). */
 if(reason==='live'||reason==='session'||reason==='account'
  ||(reason==='close'&&id&&id===wasPlayingId)){
  ytLoadSeq++;if(ytLoadPending)ytSetLoadPending(false);
  if(reason!=='close'){ytSearchSeq++;
   const sbtn=$('#ytSearchBtn');if(sbtn)sbtn.disabled=false;
   if(ytSearchInFlight){const box=$('#ytResults');
    if(box)box.innerHTML='';ytSyncPills(null);
    ytResOpen=false;backMarkClosed('res')}}}
 if(ytCurrent)ytShowThumb();
 else{const pl=$('#ytPlayer');const hf=ytPlayerHadFocus(pl);
  if(pl)pl.innerHTML='';ytLocalReady=false;
  if(hf){const bp=$('#ytBigPlay');if(bp){bp.hidden=false;bp.focus()}}} // 85 (3947)
 ytClearFallbackNotice(); // 84 (3842): none/Ende/Stopp = Hinweis ueberholt
 ytSyncPlayUi()}
// 66 (2050): Pause ehrlich - nur der lokale Embed kann hier
// pausiert werden. Vorher tat ytMiniAck so, als haette der
// Shell-Mini-Player uebernommen (Embed weg, Hinweis „laeuft im
// Mini-Player“, Play ein toter Tipp), obwohl gar kein Mini lief.
// Mini-Pause gehoert der Shell (Knopf unten), hier kein Fake.
function ytPauseLocal(){const f=$('#ytPlayer iframe');
 // 69 (2343/2350): Pause-Kommando vor Embed-Ready verpufft und
 // das Autoplay startete danach in Aufnahme/Edit hinein - dann
 // lieber ehrlich stoppen (ytPauseForOwnMedia) statt Fake-Pause.
 if(!ytPlayingId||ytMiniActive||ytAckTimer||!ytLocalReady||!f||!f.contentWindow)return false;
 try{f.contentWindow.postMessage(JSON.stringify(
  {event:'command',func:'pauseVideo',args:[]}),
  'https://www.youtube-nocookie.com')}catch(e){return false}
 ytMiniPaused=true;ytSyncPlayUi();return true}
// 68 (2243): Eigene Aufnahme/Edit-Wiedergabe = kein Doppelton.
// Lokaler Embed pausiert (Position bleibt), Mini-Player stoppt
// ehrlich mit Hinweis - sonst nahm das Mikrofon den YT-Ton mit
// auf bzw. Entwurf und Video liefen gleichzeitig. Blosser
// Ansichts-/Reiterwechsel ruft das NICHT auf (Mini laeuft weiter).
/* 78 (3243): laeuft eigene Aufnahme/Entwurf-Wiedergabe, darf
   YouTube nicht daneben starten (Check fertig, waehrend der
   Nutzer schon aufnimmt/Entwurf hoert) - ehrlich blockieren
   statt Doppelton bzw. YT-Ton in der Aufnahme. */
function ytOwnMediaBusy(){
 if(state.recorder&&state.recorder.state==='recording')return'Aufnahme';
 const ev=$('#editVideo');
 if(ev&&!$('#editView').hidden&&ev.paused===false&&!ev.ended)return'Entwurf-Wiedergabe';
 return null}
function ytPauseForOwnMedia(){
 ytStopGen++; // 82 (3644): kein Paste-Auto-Start in Aufnahme/Edit
 if(!ytPlayingId){
  /* 78 (3243): Mini kann dieser Seite noch unbekannt sein
     (Rueckkehr in den Reiter, yt-query offen) und trotzdem
     laufen - Aufnahme/Entwurf wuerde ihn mit aufnehmen bzw.
     doppelt klingen. Unbedingt stoppen wie Live/Konto; ohne
     Mini ist das ein No-op in der Shell. */
  if(parent!==window)try{parent.postMessage(
   {type:'flivanto:yt-stop',reason:'stop'},location.origin)}catch(e){}
  return}
 if(ytPauseLocal())toast('YouTube pausiert – kein Doppelton.');
 else if(ytMiniActive||ytAckTimer||ytMiniUnknown||$('#ytPlayer iframe')){ // 83 (3742): unbekannter Mini kann laufen
  stopYoutube('stop');toast('YouTube gestoppt – kein Doppelton.')}}
function ytClearFallbackNotice(){const n=$('#ytNotice'),t=$('#ytNoticeText');
 if(n&&t&&!n.hidden&&t.textContent.startsWith('Mini-Player nicht verfügbar'))
  ytNotice('')}
function ytNotice(msg,kind){const n=$('#ytNotice');if(!n)return;
 // Snapshot 61 (1544/1548): Generation am Funktionsobjekt, damit
 // eine noch laufende Suche/ein noch laufendes Laden erkennen
 // kann, ob inzwischen ein neuerer Hinweis (z. B. Moderation)
 // kam - den darf sie nicht loeschen oder ueberschreiben.
 if(msg)ytNotice.gen=(ytNotice.gen||0)+1;
 if(!msg){const ae=document.activeElement;n.hidden=true;
  /* 85 (3945): Hinweis raeumt sich selbst ab (Stopp/Ende/
     Erfolg), waehrend sein Schliessen-Knopf fokussiert ist -
     Fokus an den Ansehen-Knopf statt auf body (kein
     Eingabefeld, kein Tastatur-Popup). */
  if(ae&&ae===$('#ytNoticeClose')){const w=$('#ytWatchBtn');if(w)w.focus()}
  return}
 n.className='ytNotice'+(kind?' '+kind:'');$('#ytNoticeText').textContent=msg;n.hidden=false}
/* 81 (3542): Asynchrone Fehler duerfen einen inzwischen neueren
   Hinweis nicht ueberschreiben (61-Prinzip, bisher nur Suche):
   ein spaeter Check-/Merk-Fehler loeschte die Verwarnung einer
   inzwischen verbotenen Suche. Nur ein eigener Fehler (err)
   darf einen neueren Info-Hinweis ersetzen, nie umgekehrt
   und nie einen neueren Fehler. */
function ytNoticeFresh(gen,msg,kind){const n=$('#ytNotice');
 if((ytNotice.gen||0)!==gen&&n&&!n.hidden
  &&!(kind==='err'&&!String(n.className||'').includes('err')))return false;
 ytNotice(msg,kind);return true}
function ytStartValue(t){const cap=v=>Number.isFinite(v)&&v>0?Math.min(Math.floor(v),24*3600):0; // 68: 24 Std. wie Shell-Mini
 /* 82 (3645): t=+90 / t=%2090s%20 / t=1m%2030s - Leerzeichen
    (Plus in der Query) machten aus der Startzeit einen
    ausdruecklichen Sprung auf 0 statt auf 90. */
 const str=String(t||'').trim().replace(/\s+/g,'').replace(/^\+/,'');
 // 68 (2241): t=90:00 (langer Mix) und t=1:2 meinen 90 Min. bzw.
 // 1:02 - vorher fiel beides auf 0 und das Lied startete vorn.
 // Mit Stunden muessen Min./Sek. dagegen unter 60 bleiben.
 /* 85 (3941): t=90.5 / 1m30.5s / 1:30.5 - Sekundenbruchteil
    faellt weg (Embed-Start ganzzahlig), statt auf 0 zu fallen. */
 const colon=str.match(/^(?:(\d{1,3}):([0-5]?\d):([0-5]?\d(?:\.\d+)?)|(\d{1,4}):([0-5]?\d(?:\.\d+)?))$/);
 if(colon)return colon[1]!=null
  ?cap((+colon[1])*3600+(+colon[2])*60+(+colon[3]))
  :cap((+colon[4])*60+(+colon[5]));
 const m=str.match(/^(?:(\d+(?:\.\d+)?)h)?(?:(\d+(?:\.\d+)?)m)?(\d+(?:\.\d+)?)?(s)?$/i); // 85 (3941) + 87 (4184): 1H2M3S
 if(!m||(!m[1]&&!m[2]&&!m[3]))return 0;
 // 67 (2141): t=1h30 meint 1 Std. 30 Min. (nackte Zahl nach h =
 // Minuten, wie t=1m30 nackt Sekunden meint) - vorher wurde daraus
 // 1 Std. 30 Sek. und das Lied sprang an die falsche Stelle.
 if(m[1]&&!m[2]&&m[3]&&!m[4])return cap((+m[1])*3600+(+m[3])*60);
 return cap((+m[1]||0)*3600+(+m[2]||0)*60+(+m[3]||0))}
/* 80 (3441): ausdrueckliche Startzeit erkennen, auch t=0 -
   "von vorn" ist ein echter Sprung, kein fehlendes t=. Nur
   gueltige Werte zaehlen (t=abc ist keine Startzeit). */
function ytStartExplicit(raw){const s=String(raw||'').trim().replace(/\s+/g,'').replace(/^\+/,''); // 82 (3645)
 return /^(?:\d{1,3}:[0-5]?\d:[0-5]?\d(?:\.\d+)?|\d{1,4}:[0-5]?\d(?:\.\d+)?|(?:\d+(?:\.\d+)?h)?(?:\d+(?:\.\d+)?m)?(?:\d+(?:\.\d+)?)?s?)$/i.test(s) // 85 (3941) + 87 (4184)
  &&/\d/.test(s)}
function ytParseStartInfo(u){
 // Snapshot 47: auch 't=1:30' / 't=1:02:03' (so schreiben Menschen
 // Startzeiten oft) und absurd grosse Werte kappen statt sie als
 // Start ans Embed zu geben (Video wuerde sonst nie starten).
 // 68 (2241): kaputtes t= verdeckt kein gueltiges start= mehr.
 let explicit=false;
 for(const k of['t','T','start','START','time_continue','TIME_CONTINUE']){ // 85 (3942)
  const raw=u.searchParams.get(k);
  if(raw!=null&&ytStartExplicit(raw))explicit=true;
  const v=ytStartValue(raw||'');if(v)return{start:v,explicit:true}}
 /* 86 (4092): ;t=90 (alte Schreibweise) zaehlt auch. */
 const semi=String(u.search||'').match(/[;](?:t|start|time_continue)=([^&#;]+)/i);
 if(semi){let raw=semi[1];try{raw=decodeURIComponent(raw)}catch(e){}
  if(ytStartExplicit(raw))explicit=true;
  const v=ytStartValue(raw);if(v)return{start:v,explicit:true}}
 const h=String(u.hash||'').match(/(?:^|[&#;])t=([^&#;]+)/i); // 87 (4184): #T=
 if(!h)return{start:0,explicit};
 let raw=h[1];try{raw=decodeURIComponent(h[1])}catch(e){}
 if(ytStartExplicit(raw))explicit=true;
 return{start:ytStartValue(raw),explicit}}
/* 90 (4493/4499): eine Normalisierung fuer jede Link-
   Schreibweise, von Link-/Suchfeld, Ergebnisse-/Ablehnungs-
   Erkennung und Deep-Link gemeinsam benutzt: Vollbreite
   (NFKC: ｙｏｕｔｕｂｅ．ｃｏｍ／…), ideografischer Punkt
   (youtube。com) und Backslash statt Schraegstrich. Nur die
   Schreibweise wird gleichgezogen, Host/ID pruefen die
   Aufrufer danach unveraendert streng. */
function ytLinkNorm(v){return String(v||'').normalize('NFKC')
 /* 91 (4583): aus HTML kopierte Links mit Entities
    (https:&#x2F;&#x2F;…/watch?v=…&#38;t=90, &sol;/&colon;)
    oeffnen intern statt „kein Link“. Nur Zeichen-Entities
    werden lesbar gemacht, Host/ID pruefen die Aufrufer. */
 .replace(/&#x([0-9a-f]{1,6});?/gi,(m,h)=>{const c=parseInt(h,16);
   return c>=32&&c<0x110000?String.fromCodePoint(c):m})
 .replace(/&#(\d{1,7});?/g,(m,n)=>{const c=+n;
   return c>=32&&c<0x110000?String.fromCodePoint(c):m})
 .replace(/&(amp|sol|colon|quest|equals|percnt|num|commat);/gi,
   (m,n)=>({amp:'&',sol:'/',colon:':',quest:'?',equals:'=',
     percnt:'%',num:'#',commat:'@'})[n.toLowerCase()])
 .replace(/[\u3002\uff61\u2024]/g,'.')
 /* 91 (4583): gebrochener geteilter Link mit Leerzeichen um
    den Schraegstrich (youtube.com / watch?v=…, youtu.be / ID). */
 .replace(/((?:[A-Za-z0-9-]+\.)*(?:youtube(?:-nocookie)?\.com|youtubekids\.com|youtu\.be))\.?\s+\/\s+/gi,'$1/')
 .replace(/((?:[A-Za-z0-9-]+\.)*(?:youtube(?:-nocookie)?\.com|youtubekids\.com|youtu\.be))\.?\\/gi,'$1/')
 .replace(/(https?:)\\\\/gi,'$1//')}
function ytParseLink(raw,depth){if(!raw||depth>4)return null;
 // Snapshot 58 (1247): aus HTML kopierte Links (&amp;) wieder lesbar.
 // 86 (4091-4093): jede Schreibweise - www./Subdomain vor youtu.be,
 // youtu.be/shorts|live|embed|watch, watch#v=, kodierte ID im Pfad,
 // Backslash statt /, doppelt kodiert und Wrapper-Links
 // (Google/Facebook-Redirect mit kodiertem YouTube-Ziel). Nur die
 // Video-ID wird in Flivanto geoeffnet, nie auf den Wrapper/Host
 // navigiert; Fremd-Domains fallen weiter durch die Host-Pruefung.
 const t=ytLinkNorm(String(raw).trim().slice(0,4000).replace(/&amp;/gi,'&')
  .replace(/[\u200b-\u200f\ufeff\u2060]/g,''));if(!t)return null; // 85 (3944): Zero-Width
 if(/^[A-Za-z0-9_-]{11}$/.test(t))return{id:t,start:0};
 /* 90 (4493): App-Schema aus geteilten Links (youtube://ID,
    youtube://watch?v=ID, vnd.youtube:ID) oeffnet intern -
    nur die ID wird geprueft/eingebettet, nie die App geoeffnet.
    youtube://www.youtube.com/… faellt hier durch (keine ID
    direkt hinter dem Schema) und geht den normalen Weg. */
 const app=t.match(/(?:^|[\s(<\[])(?:vnd\.)?youtube:(?:\/\/)?(?:watch\?v=|watch\/|shorts\/|live\/|embed\/)?([A-Za-z0-9_-]{11})(?![A-Za-z0-9_-])/i);
 if(app){const rest=t.slice(app.index+app[0].length);
  const tm=rest.match(/^[?&#;](?:t|start)=([^&\s#;]+)/i);
  let rawT=tm?tm[1]:'';try{rawT=decodeURIComponent(rawT)}catch(e){}
  return{id:app[1],start:ytStartValue(rawT),explicitStart:ytStartExplicit(rawT)}}
 const found=[];let m;
 const urlRe=/https?:\/\/[^\s<>"'()\[\]]+/gi;
 while((m=urlRe.exec(t)))found.push([m.index,m[0]]);
 const bareRe=/(?<![A-Za-z0-9.-])(?:(?:[A-Za-z0-9-]+\.)*(?:youtube\.com|youtube-nocookie\.com|youtubekids\.com|youtu\.be))\.?(?::\d{1,5})?\/[^\s<>"'()\[\]]+/gi; // 90 (4493): Bare-Host mit Port
 while((m=bareRe.exec(t)))found.push([m.index,m[0]]);
 found.sort((a,b)=>a[0]-b[0]);
 const candidates=found.map(x=>x[1]);
 if(!candidates.length)candidates.push(t);
 const idOk=id=>/^[A-Za-z0-9_-]{11}$/.test(id||'')?id:null;
 const idPrefix=v=>{const mm=String(v||'').match(/^([A-Za-z0-9_-]{11})(?![A-Za-z0-9_-])/);
  return mm?mm[1]:null};
 const decSeg=v=>{try{return decodeURIComponent(v)}catch(e){return v}};
 const hashParam=(u,k)=>{const h=String(u.hash||'').replace(/^#/,'');
  for(let part of h.split(/[&;]/)){ /* 87 (4183): /tv#/watch?v=ID */
   if(part.includes('?'))part=part.slice(part.lastIndexOf('?')+1);
   const eq=part.indexOf('=');
   if(eq>0&&part.slice(0,eq).toLowerCase()===k){
    let v=part.slice(eq+1);try{v=decodeURIComponent(v)}catch(e){}return v}}return null};
 const segId=(segs,i)=>segs[i]!=null?idPrefix(decSeg(segs[i])):null;
 /* 91 (4584): ID aus der Query in jeder Schreibweise -
    v=/V=/video_id=/videoId=, bei doppelten Parametern der
    erste gueltige (watch?v=kaputt&v=ID oeffnete sonst nicht). */
 const queryId=u=>{for(const k of['v','V','video_id','VIDEO_ID','videoId','VideoId'])
   for(const v of u.searchParams.getAll(k)){const id=idPrefix(v);if(id)return id}
  return idPrefix(hashParam(u,'v')||hashParam(u,'video_id')||'')}
 for(let cand of candidates){
  cand=cand.replace(/[)\].,!?…}»]+$/,'');
  if(/^((?:[A-Za-z0-9-]+\.)*(youtube\.com|youtube-nocookie\.com|youtubekids\.com|youtu\.be))\.?(?::\d{1,5})?\//i.test(cand))cand='https://'+cand; // 90 (4493)
  let u;try{u=new URL(cand)}catch(e){continue}
  const host=u.hostname.toLowerCase().replace(/\.$/,'');let id=null;
  const path=u.pathname.toLowerCase();
  const segs=u.pathname.split('/').filter(Boolean);
  const seg0=(segs[0]||'').toLowerCase();
  /* 90 (4493): watch;v=ID (Semikolon-Schreibweise) - ID aus dem
     Original-Segment (Gross-/Kleinschreibung zaehlt). */
  const semiV=(segs[0]||'').match(/^watch;(?:[^&]*&)?[\w-]*v=([A-Za-z0-9_-]{11})(?![A-Za-z0-9_-])/i); // 91 (4584): watch;feature=share&v=
  if(semiV&&(/(^|\.)youtu\.be$/.test(host)||/(^|\.)youtube\.com$/.test(host)
   ||/(^|\.)youtube-nocookie\.com$/.test(host)||/(^|\.)youtubekids\.com$/.test(host)))id=semiV[1];
  else if(/(^|\.)youtu\.be$/.test(host)){
   id=segId(segs,0);if(id==='videoseries'||id==='live_stream')id=null;
   if(!id&&['shorts','live','embed','v','e','watch','video','videos'].includes(seg0))
    id=segId(segs,1);
   if(!id)id=queryId(u)} // 91 (4584)
  else if(/(^|\.)youtube\.com$/.test(host)||/(^|\.)youtube-nocookie\.com$/.test(host)||/(^|\.)youtubekids\.com$/.test(host)){ /* 87 (4181): YouTube-Kids-Link oeffnet in Flivanto */
   if(path==='/watch'||path==='/watch/'||path==='/tv'||path==='/tv/'
    ||path==='/live_chat'||seg0==='tv'
    /* 91 (4584): Playlist-Link mit v= ist ein einzelnes Video
       in der Playlist; embed/apiplayer mit video_id= genauso.
       Playlist ohne v= bleibt ehrlich abgelehnt (ytRejectLink). */
    ||path==='/playlist'||path==='/embed'||path==='/apiplayer')
    id=queryId(u);
   else if(path==='/attribution_link'){const inner=u.searchParams.get('u')||u.searchParams.get('U')||'';
    /* 91 (4584): Attribution auch mit absoluter YouTube-URL
       im u= (nicht nur /watch?…). Nur die ID wird geoeffnet. */
    const sub=ytParseLink(/^\/(?!\/)/.test(inner)
     ?'https://www.youtube.com'+inner:inner,(depth||0)+1);
    if(sub)return sub}
   else if(path==='/redirect'){const q=u.searchParams.get('q')||u.searchParams.get('Q')||'';
    if(q){const sub=ytParseLink(/^\/(?!\/)/.test(q)?'https://www.youtube.com'+q:q,(depth||0)+1);if(sub)return sub}}
   else if(path==='/oembed'){const inner=u.searchParams.get('url')||u.searchParams.get('URL')||'';
    if(inner){const sub=ytParseLink(inner,(depth||0)+1);
     if(sub){const si=ytParseStartInfo(u);
      return{id:sub.id,start:sub.start||si.start,
       explicitStart:!!sub.explicitStart||si.explicit}}}}
   else if(['shorts','live','embed','v','e','watch','video','videos'].includes(seg0)){
    const candId=segId(segs,1);
    id=candId&&candId!=='videoseries'&&candId!=='live_stream'?candId:null}}
  if(id){const si=ytParseStartInfo(u);
   return{id,start:si.start,explicitStart:si.explicit}}}
 /* 86 (4093): kodiert/Wrapper - einmal dekodieren und erneut
    pruefen (Rekursion prueft Host/ID, Fremd-Ziele fallen raus).
    Deckt doppelt kodierte Links, google.com/url?q=…,
    l.facebook.com/l.php?u=… und watch%3Fv%3D… ab. */
 if((depth||0)<4&&/%(?:2f|3a|3f|3d|25)/i.test(t)){
  try{const dec=decodeURIComponent(t);
   if(dec!==t&&/youtube|youtu\.be/i.test(dec)){
    const sub=ytParseLink(dec,(depth||0)+1);if(sub)return sub}}catch(e){}}
 return null}
function ytIdFromLink(raw){const p=ytParseLink(raw);return p?p.id:null}
// Snapshot 55 (KI5): Startzeit im kanonischen Link behalten, sonst
// ginge t= beim Merken/Kopieren/Wiederherstellen verloren und das
// Lied startete wieder bei 0.
function ytCanonical(id,start){const s=Math.min(Math.max(0,Math.floor(+start||0)),86400);
 return 'https://youtu.be/'+id+(s?'?t='+s:'')}
// Snapshot 55 (KI5): Kanal-/Playlist-Links ehrlich als solche
// ablehnen (nicht nur "kein Video-Link") - im Link-Feld, beim
// Einfuegen und im Suchfeld. Nur aufgerufen, wenn ytParseLink kein
// Video gefunden hat (watch?v=...&list=... bleibt ein Video).
// 68 (2241): Grund ehrlich benennen statt alles „Kanal/Playlist“
// zu nennen (Such-/Uebersichtsseiten und Live-/Shorts-Uebersicht
// sind etwas anderes und brauchen einen anderen naechsten Schritt).
// 69 (2341): Ergebnisse-Link -> Suchbegriff fuer die Suche IN
// Flivanto (Link- und Suchfeld), nie extern oeffnen.
function ytResultsQuery(raw,depth){let t=ytLinkNorm(raw); // 90 (4493/4499)
 /* 86 (4095): Ergebnisse-Link auch kodiert/Wrapper/Backslash -
    Begriff wird in Flivanto gesucht, nie extern geoeffnet. */
 if(!/(?<![A-Za-z0-9.-])(?:[A-Za-z0-9-]+\.)*(?:youtube\.com|youtube-nocookie\.com|youtubekids\.com)\.?(?::\d{1,5})?\/results[?#]/i.test(t)){
  if((depth||0)<3&&/%(?:2f|3a|3f|3d|25)/i.test(t)){
   try{const dec=decodeURIComponent(t);
    if(dec!==t)return ytResultsQuery(dec,(depth||0)+1)}catch(e){}}
  return null}
 const qm=t.match(/[?&#;]search_query=([^&\s#;]+)/i);if(!qm)return null; // 85 (3942) + 86
 // 69 (2341): Markdown-/Satz-Klammer hinter dem Link ist kein
 // Teil des Suchbegriffs (sonst Suche nach „hardtekk)“).
 let q=qm[1].replace(/[)\]}»]+$/,'').replace(/\+/g,' ');try{q=decodeURIComponent(q)}catch(e){}
 q=ytSlice(ytCleanMeta(q,120),120);return q||null} // 84 (3848) + 85 (3943/3944)
function ytRejectLink(raw){const t=ytLinkNorm(raw); // 86 (4095) + 90 (4499)
 const msg=/(?<![A-Za-z0-9.-])(?:[A-Za-z0-9-]+\.)*(?:youtube\.com|youtube-nocookie\.com|youtubekids\.com)\.?\/(?:clip|post)\//i.test(t)
  ?'Das ist ein Clip-/Beitrag-Link ohne einzelnes Video – bitte den Link zu einem einzelnen Video einfügen (youtu.be/… oder youtube.com/watch?v=…).'
  :/(?<![A-Za-z0-9.-])(?:[A-Za-z0-9-]+\.)*(?:youtube\.com|youtube-nocookie\.com|youtubekids\.com)\.?\/(?:(?:@[^/\s]+|channel\/[^/\s]+|c\/[^/\s]+|user\/[^/\s]+)\/live|embed\/live_stream)(?:[/?#.]|$)/i.test(t) // 75 (2941) + 82 (3646): auch /user//c/
  ?'Das ist eine Live-Übersicht eines Kanals ohne einzelnes Video – bitte den Link zu einem einzelnen Video einfügen.'
  :/(?<![A-Za-z0-9.-])(?:[A-Za-z0-9-]+\.)*(?:youtube\.com|youtube-nocookie\.com|youtubekids\.com)\.?\/(?:channel\/|c\/|user\/|@)/i.test(t)
  ?'Das ist ein Kanal-Link – bitte einen einzelnen Video-Link einfügen (youtu.be/… oder youtube.com/watch?v=…).'
  /* 82 (3646): kaputte Video-ID ehrlich benennen statt
     Playlist/Uebersicht - sonst sucht der Nutzer den Fehler
     an der falschen Stelle. Nur hier (Parse fand kein Video). */
  :/(?<![A-Za-z0-9.-])(?:[A-Za-z0-9-]+\.)*(?:youtube\.com|youtube-nocookie\.com|youtubekids\.com)\.?\/(?:watch\?[^\s]*(?:\bv=|video_id=|videoId=)|(?:shorts|live|v|e)\/[^/?#\s]+|embed\/(?!videoseries(?:[/?#]|$)|live_stream(?:[/?#]|$))[^/?#\s]+)/i.test(t) // 91 (4584)
   ||/(?<![A-Za-z0-9.-])(?:[A-Za-z0-9-]+\.)*youtu\.be\.?\/[^/?#\s]+/i.test(t) // 86 (4091): www.youtu.be
  ?'Die Video-ID in diesem Link ist ungültig (11 Zeichen) – bitte den Link zu einem einzelnen Video einfügen (youtu.be/… oder youtube.com/watch?v=…).'
  :/(?<![A-Za-z0-9.-])(?:[A-Za-z0-9-]+\.)*(?:youtube\.com|youtube-nocookie\.com|youtubekids\.com)\.?\/(?:playlist(?:[/?#]|$)|embed\/videoseries(?:[/?#]|$)|watch\?[^\s]*\blist=)/i.test(t) // 75 (2941)
  ?'Das ist ein Playlist-Link – bitte einen einzelnen Video-Link einfügen (youtu.be/… oder youtube.com/watch?v=…).'
  :/(?<![A-Za-z0-9.-])(?:[A-Za-z0-9-]+\.)*(?:youtube\.com|youtube-nocookie\.com|youtubekids\.com)\.?\/(?:results\?|feed\/|trending|subscriptions|history|library|hashtag\/)/i.test(t) // 90 (4493): Hashtag-Seite ehrlich als Uebersicht
  ?'Das ist eine YouTube-Übersichts-/Suchseite – Suchbegriff unten in Flivanto eingeben oder einen einzelnen Video-Link einfügen.'
  :/(?<![A-Za-z0-9.-])(?:[A-Za-z0-9-]+\.)*(?:youtube\.com|youtube-nocookie\.com|youtubekids\.com)\.?\/(?:live|shorts)(?:[/?#.]|$)/i.test(t)
  ?'Das ist eine Live-/Shorts-Übersicht ohne einzelnes Video – bitte den Link zu einem einzelnen Video einfügen.'
  :'Das ist kein YouTube-Video-Link. Beispiel: youtu.be/… oder youtube.com/watch?v=…';
 ytNotice(msg,'info');toast(msg)}
/* Snapshot 77 (3141-3150, KI5): Deep-Link aus Profil/Bereich.
   Protokoll: #youtube&v=VIDEOID oder #youtube&link=<urlencoded
   echte YouTube-URL>, sonst nichts. Streng wie die Shell
   (ytOpenVideoId/ytOpenLink/ytOpenSrcOk dort): genau ein
   Parameter, https, nur youtube.com-/youtube-nocookie.com-
   Subdomains oder youtu.be (78 (3247): tv./music./nocookie
   inklusive, wie die Shell sie sendet - nur die ID wird nach
   Server-Pruefung in Flivanto eingebettet, nie auf den Host
   navigiert), kein Userinfo/Port, kein /redirect, Link muss
   exakt encodeURIComponent(kanonische URL) sein - unkodiert/
   doppelt kodiert/manipuliert wird ehrlich abgelehnt statt
   geraten. ytParseLink (geteilter
   Text, Bare-Domains, Redirect/oEmbed-Aufloesung) wird hier
   bewusst NICHT benutzt: der Deep-Link muss selbst eine echte
   YouTube-URL sein, kein Text mit einem Link darin. */
const ytDeepHostOk=h=>{h=String(h||'').toLowerCase().replace(/\.+$/,'');return /(^|\.)youtu\.be$/.test(h)||/(^|\.)youtube\.com$/.test(h)||/(^|\.)youtube-nocookie\.com$/.test(h)||/(^|\.)youtubekids\.com$/.test(h)}; // 86 (4094) + 87 (4182) + 88 (4282): www.youtu.be, Kids, Punkt am Host-Ende
/* 86 (4094): Deep-Link in jeder Schreibweise oeffnet in Flivanto:
   http/https, ohne Schema, unkodiert/einfach/doppelt kodiert,
   www.youtu.be, youtu.be/shorts|watch, watch#v=, kodierte ID,
   &t= daneben. Streng bleibt: echter YouTube-Host, kein
   Userinfo/Port, kein /redirect, nur ein einzelnes Video -
   nur die ID wird nach Server-Pruefung eingebettet. */
function ytDeepVideoFromUrl(u){
 const idOk=v=>/^[A-Za-z0-9_-]{11}$/.test(v||'')?v:null;
 const decSeg=v=>{try{return decodeURIComponent(v||'')}catch(e){return v||''}};
 const segs=u.pathname.split('/').filter(Boolean);
 const host=u.hostname.toLowerCase().replace(/\.+$/,''); // 88 (4282)
 const seg0=(segs[0]||'').toLowerCase(),path=u.pathname.toLowerCase();
 const semiV=(segs[0]||'').match(/^watch;(?:[^&]*&)?[\w-]*v=([A-Za-z0-9_-]{11})(?![A-Za-z0-9_-])/i); // 90 (4494) + 91 (4585)
 const hashV=(()=>{for(let part of String(u.hash||'').replace(/^#/,'').split(/[&;]/)){
  if(part.includes('?'))part=part.slice(part.lastIndexOf('?')+1); /* 87 (4183) */
  const eq=part.indexOf('=');if(eq>0&&part.slice(0,eq).toLowerCase()==='v')
   return decSeg(part.slice(eq+1))}return null})();
 /* 91 (4585): Deep-Link-ID aus der Query wie im Link-Feld -
    v=/video_id=/videoId=, erster gueltiger bei Duplikaten. */
 const queryId=()=>{for(const k of['v','V','video_id','VIDEO_ID','videoId','VideoId'])
   for(const v of u.searchParams.getAll(k))if(idOk(v))return v;
  return idOk(hashV)};
 let id=semiV?semiV[1]:null;
 if(id){}
 else if(/(^|\.)youtu\.be$/.test(host)){
  id=idOk(decSeg(segs[0]));
  if(!id&&['shorts','live','embed','v','e','watch','video','videos'].includes(seg0))
   id=idOk(decSeg(segs[1]));
  if(!id)id=queryId()}
 else if(path==='/watch'||path==='/watch/'||path==='/tv'||path==='/tv/'
  ||path==='/live_chat'||seg0==='tv'
  ||path==='/playlist'||path==='/embed'||path==='/apiplayer') /* 87 (4183) + 91 (4585) */
  id=queryId();
 else if(['shorts','live','embed','v','e','watch','video','videos'].includes(seg0))
  id=idOk(decSeg(segs[1]));
 if(id==='videoseries'||id==='live_stream')id=null;
 if(!id)return null;
 const si=ytParseStartInfo(u);
 return{id,start:si.start,explicitStart:si.explicit}}
function ytDeepInnerVideo(raw){
 let u;try{u=new URL(String(raw||''))}catch(e){return null}
 if(!/^https?:$/.test(u.protocol)||u.username||u.password||u.port
  ||!ytDeepHostOk(u.hostname)||u.pathname.toLowerCase()==='/redirect'
  ||u.pathname.toLowerCase().startsWith('/redirect/'))return null;
 return ytDeepVideoFromUrl(u)}
function ytDeepInvalid(msg){return{kind:'invalid',msg:msg
 ||'Dieser YouTube-Link aus dem Profil ist ungültig – nichts öffnet sich außen. Bitte einen einzelnen Video-Link oben einfügen (youtu.be/… oder youtube.com/watch?v=…).'}}
function ytParseDeepLink(h){
 const s=String(h||'');
 if(/^youtube$/i.test(s))return{kind:'youtube'};
 if(!/^youtube(?![A-Za-z0-9])/i.test(s))return null;
 const m=s.match(/^youtube&(.+)$/i);if(!m)return ytDeepInvalid();
 let rest=m[1],startOverride=null;
 const tm=rest.match(/^(.*?)&(t|start)=([^&]+)$/i);
 /* &t= nur abtrennen, wenn davor v=/link= steht und das t nicht
    schon Teil eines unkodierten watch-Links mit eigenem v ist -
    in dem Fall ist es dieselbe Startzeit, Abtrennen ist ok. */
 if(tm&&/^(v|link)=/i.test(tm[1])){rest=tm[1];
  let tv=tm[3];try{tv=decodeURIComponent(tv)}catch(e){}
  if(ytStartExplicit(tv))startOverride={start:ytStartValue(tv),explicit:true}}
 const p=rest.match(/^(v|link)=(.+)$/i);
 if(!p)return ytDeepInvalid();
 if(p[1].toLowerCase()==='v'){
  let vid=p[2];try{vid=decodeURIComponent(vid)}catch(e){}
  vid=ytLinkNorm(vid); // 90 (4494): Vollbreite-ID
  return /^[A-Za-z0-9_-]{11}$/.test(vid)
   ?{kind:'video',id:vid,start:startOverride?startOverride.start:0,
     explicitStart:!!startOverride}
   :ytDeepInvalid('Dieser YouTube-Link aus dem Profil hat keine gültige Video-ID (11 Zeichen) – nichts öffnet sich außen. Bitte einen einzelnen Video-Link oben einfügen.')}
 let decoded=p[2];
 for(let i=0;i<3;i++){let d;try{d=decodeURIComponent(decoded)}catch(e){break}
  if(d===decoded)break;decoded=d;
  if(/^https?:\/\//i.test(decoded)||/^(?:[A-Za-z0-9-]+\.)*(?:youtube(?:-nocookie)?\.com|youtubekids\.com|youtu\.be)\.?[\\/]/i.test(decoded))break}
 decoded=ytLinkNorm(decoded.trim()); // 90 (4494/4499)
 if(/^[A-Za-z0-9_-]{11}$/.test(decoded))
  return{kind:'video',id:decoded,start:startOverride?startOverride.start:0,
   explicitStart:!!startOverride};
 /* 90 (4494): App-Schema aus dem Profil oeffnet intern statt
    „kein echter Link“ - nur die ID, nach Server-Pruefung. */
 const appDeep=decoded.match(/^(?:vnd\.)?youtube:(?:\/\/)?(?:watch\?v=|watch\/|shorts\/|live\/|embed\/)?([A-Za-z0-9_-]{11})(?![A-Za-z0-9_-])(?:[?&#;](?:t|start)=([^&\s#;]+))?$/i);
 if(appDeep){let rawT=appDeep[2]||'';try{rawT=decodeURIComponent(rawT)}catch(e){}
  return{kind:'video',id:appDeep[1],
   start:startOverride?startOverride.start:ytStartValue(rawT),
   explicitStart:!!startOverride||ytStartExplicit(rawT)}}
 if(!decoded||decoded.length>2048||/[\s\u0000-\u001f\u007f]/.test(decoded))
  return ytDeepInvalid();
 if(/^\/\/(?:[A-Za-z0-9-]+\.)*(?:youtube(?:-nocookie)?\.com|youtubekids\.com|youtu\.be)\.?\//i.test(decoded))
  decoded='https:'+decoded; /* 87 (4185): //youtube.com/… aus Profil */
 else if(/^(?:[A-Za-z0-9-]+\.)*(?:youtube(?:-nocookie)?\.com|youtubekids\.com|youtu\.be)\.?(?::\d{1,5})?\//i.test(decoded))
  decoded='https://'+decoded; // 90 (4494): Bare-Host mit Port
 let u;try{u=new URL(decoded)}catch(e){return ytDeepInvalid()}
 if(!/^https?:$/.test(u.protocol)||u.username||u.password||u.port
  ||!ytDeepHostOk(u.hostname))
  return ytDeepInvalid('Das ist kein echter YouTube-Link (nur youtube.com oder youtu.be) – nichts öffnet sich außen. Bitte einen einzelnen Video-Link oben einfügen.');
 const path=u.pathname.toLowerCase();
 if(path==='/redirect'||path.startsWith('/redirect/'))
  return ytDeepInvalid();
 const vid=ytDeepVideoFromUrl(u);
 if(vid)return{kind:'video',id:vid.id,
  start:startOverride?startOverride.start:vid.start,
  explicitStart:!!startOverride||vid.explicitStart,link:u.href};
 if(/^\/(shorts|live|embed|v|e|watch|video|videos)\/.+/i.test(u.pathname)
  &&!/^\/embed\/(videoseries|live_stream)$/i.test(u.pathname)
  &&!(/(^|\.)youtu\.be$/.test(u.hostname.replace(/\.+$/,''))&&u.pathname.split('/').filter(Boolean).length===1))
  return ytDeepInvalid('Dieser YouTube-Link aus dem Profil hat keine gültige Video-ID (11 Zeichen) – nichts öffnet sich außen. Bitte einen einzelnen Video-Link oben einfügen.');
 if(path==='/results'){
  const q=ytCleanMeta(u.searchParams.get('search_query')
   ||u.searchParams.get('SEARCH_QUERY')||'',120);
  if(q)return{kind:'search',q,link:u.href}}
 if(path==='/oembed'||path==='/attribution_link'){
  const inner=path==='/oembed'?(u.searchParams.get('url')||u.searchParams.get('URL'))
   :(()=>{const v=u.searchParams.get('u')||u.searchParams.get('U')||'';
     return /^\/(?!\/)/.test(v)?'https://www.youtube.com'+v:v})();
  const sub=inner?ytDeepInnerVideo(inner):null;
  if(sub){const si=ytParseStartInfo(u);
   return{kind:'video',id:sub.id,
    start:startOverride?startOverride.start:(sub.start||si.start),
    explicitStart:!!startOverride||!!sub.explicitStart||si.explicit,link:u.href}}}
 return{kind:'reject',link:u.href}}
/* YT-Bereich zeigen (YT-Start, keine Unteransicht). Kein
   Verlaufseintrag: das Oeffnen ist der eine Shell-Schritt,
   Zurueck geht genau eins zurueck (71). */
/* 78 (3242): YT oeffnen (Deep-Link/YT-Tab) waehrend einer
   Aufnahme verwarf sie nicht, sondern der Recorder-Stop
   oeffnete danach die Edit-Ansicht ueber dem YT-Bereich
   (Hijack, Video lief darunter). Wie Zurueck/Kamera-Stopp:
   ehrlich verwerfen + sagen. Gibt zurueck, ob verworfen
   wurde (Deep-Link-Meldung haengt es an). */
function stopCameraForNav(){
 const wasRec=!!(state.recorder&&state.recorder.state==='recording');
 stopCamera(true);
 if(wasRec)toast('Aufnahme verworfen.');
 return wasRec}
function ytOpenArea(){
 const wasRec=stopCameraForNav();
 if(currentView!=='hubView'||ytResOpen||ytShowAll){
  ytResOpen=false;ytShowAll=false;
  /* 82 (3643): laufende Suche mit verwerfen - sonst oeffneten
     spaete Treffer/der Kein-Key-Hinweis eine Ergebnis-Ebene
     ueber dem Deep-Link-Video, ohne eigenen Zurueck-Schritt.
     Flug bleibt fuer erneuten gleichen Tipp uebernehmbar. */
  ytSearchSeq++;const sbtn=$('#ytSearchBtn');if(sbtn)sbtn.disabled=false;
  const box=$('#ytResults');if(box)box.innerHTML='';ytSyncPills(null);
  rawShow('hubView');ytRenderSaved();
  backStack=[{view:'hubView',res:false,all:false,q:''}];backIdx=0;
  try{history.replaceState({flvBack:0,flvDesc:backStack[0]},'')}catch(e){}}
 else show('hubView');
 setTimeout(ytScroll,50);return wasRec}
let ytDeepInFlight=null; // 77: gleiche Oeffnung laeuft schon
function ytOpenDeepLink(h){
 const d=ytParseDeepLink(h);const wasRec=ytOpenArea();
 const recNote=wasRec?'Aufnahme verworfen. ':'';
 if(!d||d.kind==='youtube')return;
 if(d.kind==='invalid'){ytNotice(d.msg,'info');toast(recNote+d.msg);return}
 if(d.kind==='reject'){ytRejectLink(d.link);
  if(wasRec)toast(recNote+$('#ytNoticeText').textContent);return}
 if(d.kind==='search'){ // 83 (3741): Begriff in Flivanto suchen
  $('#ytSearchInput').value=d.q;ytOpenSearch(d.q);
  if(wasRec)toast(recNote+'Suche in Flivanto …');return}
 // In dieser Sitzung schon moderiert: nicht noch einmal durch
 // die Pruefung schicken (keine zweite Verwarnung per Doppel-
 // Oeffnen/Reload-Schleife), ehrlich melden, nichts spielen.
 if(ytBlockedIds.has(d.id)){
  const msg='Dieses Video ist in Flivanto nicht erlaubt. Nichts öffnet sich außen – bitte ein anderes Video versuchen.';
  ytNotice(msg,'err');toast(recNote+msg);return}
 const sig=d.id+'|'+d.start+'|'+(d.explicitStart?1:0); // 81 (3543): t=0 ist eine andere Oeffnung
 if(ytDeepInFlight===sig)return; // Doppel-Oeffnen, Pruefung laeuft
 /* Laeuft genau dieses Video schon so (Mini-Player/lokal,
    geprueft geladen, nicht pausiert, kein neuer Startzeit-
    Sprung): nur Bereich zeigen, nicht neu pruefen/starten -
    kein Doppelton, kein Neustart von vorn. Pausiert oder
    ungeprueft wiederhergestellt geht dagegen durch die
    Server-Pruefung (fail-closed) und ytPlay startet weiter
    bzw. laesst es laufen, ohne es neu zu laden. */
 if(ytPlayingId===d.id&&!ytMiniPaused&&ytCurrentChecked
  &&ytCurrent&&ytCurrent.id===d.id
  &&(ytMiniActive||ytAckTimer||$('#ytPlayer iframe'))
  &&(!d.explicitStart||(d.start>0&&d.start===(ytCurrent.start||0)))){ // 80 (3441): t=0 nie Abkuerzung
  toast(recNote+(ytMiniUnknown?'Schon im Mini-Player – Reiterwechsel geht, Live stoppt.'
   :'Läuft schon in Flivanto – Reiterwechsel geht, Live stoppt.'));return}
 $('#ytLinkInput').value=ytCanonical(d.id,d.start);
 ytDeepInFlight=sig;
 ytLoadChecked(d.id,'','',true,d.start,d.explicitStart).then(ok=>{
  if(ytDeepInFlight===sig)ytDeepInFlight=null;
  if(ok&&ytPlayingId===d.id&&!ytMiniPaused&&!ytMiniUnknown)
   toast(recNote+'Video läuft in Flivanto – Reiterwechsel geht, Live stoppt.');
  else if(wasRec&&!ok)toast(recNote.trim())})}
function ytSaved(){try{const l=JSON.parse(localStorage.getItem('flivantoYoutubeSaved')||'[]');
 if(!Array.isArray(l))return[];
 // Snapshot 47: doppelte IDs (z. B. alter/fehlerhafter Local-Stand)
 // nur einmal zeigen und zaehlen, Titel/Kanal begrenzen - sonst
 // stimmt der Zaehler nicht und ein Tipp auf 'Gemerkt' wirkt wie
 // ein zweites Video. 66 (2049): Lese-/Speicherdeckel 400 statt
 // 200, damit ein Sync-Ueberhang (Konto mit 200 voll + offline
 // gemerktes localOnly) nicht still ein Konto-Video aus der
 // lokalen Liste schneidet; Merken selbst bleibt bei 200 ehrlich
 // begrenzt (ytToggleSave), Zaehler zeigt den echten Stand.
 const seen=new Set(),out=[];
 for(const x of l){if(!x||!/^[A-Za-z0-9_-]{11}$/.test(x.id)||seen.has(x.id)
   ||ytBlockedIds.has(x.id))continue; // 66 (2048)
  seen.add(x.id);out.push({...x,title:ytCleanMeta(x.title,200), // 83 (3748)
   author:ytCleanMeta(x.author,120),
   start:Math.min(Math.max(0,Math.floor(+x.start||0)),86400)});if(out.length>=400)break}
 return out}catch(e){return[]}}
function ytStore(l){try{localStorage.setItem('flivantoYoutubeSaved',JSON.stringify(l.slice(0,400)))}catch(e){}}
function ytIsSaved(id){return ytSaved().some(x=>x.id===id)}
function ytShowMeta(){const t=$('#ytTitle'),c=$('#ytChannel');
 // Snapshot 61 (1542): ohne geladenes Video die Aktionen nicht
 // pauschal verstecken - laeuft der uebernommene Mini-Player,
 // muss der Stopp-Knopf erreichbar bleiben (ytSyncPlayUi
 // entscheidet, Merken/Link bleiben dann versteckt).
 if(!ytCurrent){t.hidden=c.hidden=true;ytSyncPlayUi();return}
 // 69 (2349): ungeprueft (wiederhergestellt/uebernommen) keinen
 // Titel/Kanal zeigen - erst die Server-Pruefung gibt ihn frei.
 if(!ytCurrentChecked){t.hidden=c.hidden=true;$('#ytActions').hidden=false;ytSyncSaveBtn();return}
 t.hidden=false;t.textContent=ytCleanMeta(ytCurrent.title,200)||'YouTube-Video'; // 83 (3748)
 c.hidden=!ytCleanMeta(ytCurrent.author,120);c.textContent=ytCleanMeta(ytCurrent.author,120);
 $('#ytActions').hidden=false;ytSyncSaveBtn()}
function ytSyncSaveBtn(){const b=$('#ytSaveBtn');if(!b||!ytCurrent)return;
 const saved=ytIsSaved(ytCurrent.id);
 b.textContent=saved?'♥ Gemerkt':'♥ Merken';
 b.classList.toggle('saved',saved);b.setAttribute('aria-pressed',String(saved));
 b.title=saved?'Tippen zum Entfernen':'Video merken'}
function ytClearStage(id){if(ytPlayingId&&(id===ytPlayingId||(!id&&ytCurrent&&ytCurrent.id===ytPlayingId)))ytNotifyStop('blocked');
 const pl=$('#ytPlayer'),hf=ytPlayerHadFocus(pl); // 85 (3947)
 ytCurrent=null;ytCurrentChecked=false;ytPersist();pl.innerHTML='';
 // Rotes Play-Zeichen bleibt auch auf der leeren Buehne sichtbar
 // (Tipp sagt ehrlich: erst Link einfuegen, kein Fake-Video).
 $('#ytBigPlay').hidden=false;$('#ytStageHint').hidden=false;ytShowMeta();ytSyncPlayUi();
 if(hf)$('#ytBigPlay').focus()}
// Snapshot 59 (1353): Server sagt 403 (moderiert) - das Video
// verschwindet ueberall und stoppt auch, wenn es gerade laeuft
// (Mini-Player oder lokaler Embed) und ein anderes geladen ist.
// Vorher lief ein gesperrtes Lied weiter, wenn nur eine Karte
// davon angetippt/gemerkt wurde, waehrend ein anderes geladen war.
function ytBlocked(id){ytCheckedIds.delete(id);ytBlockedIds.add(id); // 66 (2048)
 const aeBlocked=document.activeElement;let cardFocusLost=false,cardFocusTarget=null; // 80 (3446)
 // Snapshot 61 (1548): gesperrten Link auch aus Link-/Suchfeld
 // nehmen - sonst schickt ein erneuter Ansehen-/Such-Tipp genau
 // dieses Video noch einmal durch die Moderation und gibt eine
 // zweite Verwarnung fuer denselben, schon erklaerten Fall.
 ['#ytLinkInput','#ytSearchInput'].forEach(sel=>{const inp=$(sel);
  if(inp&&typeof inp.value==='string'&&inp.value&&ytIdFromLink(inp.value)===id)inp.value=''});
 ytStore(ytSaved().filter(x=>x.id!==id));
 // 67 (2149): Konto-Kopie auch loeschen (Pending-Delete, Abgleich
 // fuehrt es aus) - sonst kam das moderierte Video in der naechsten
 // Sitzung per Konto-Liste in die Merkliste zurueck.
 ytSetPendingDelete(id,true);
 $$('[data-yt-save="'+id+'"]').forEach(b=>{
  const card=b.closest('.ytCardItem');
  if(card){if(aeBlocked&&(card===aeBlocked||card.contains(aeBlocked))){cardFocusLost=true;
    /* 81 (3545): Fokus bleibt im Bereich der Karte (Ergebnisse-
       Schliessen bzw. Merklisten-Kopf), nicht ins Link-Feld
       (Tastatur-Popup + Sprung nach oben). */
    const resBox=$('#ytResults');
    cardFocusTarget=(resBox&&resBox.contains&&resBox.contains(card)
     ?$('#ytResults .ytResultsHead button'):null)
     ||$('#ytAllBtn')&&!$('#ytAllBtn').hidden&&$('#ytAllBtn')
     ||$('#ytSavedHead')||$('#ytBigPlay')}
   card.remove()}});
 // Snapshot 60 (1448): Ergebnis-Zaehler ehrlich nachziehen, sonst
 // steht da weiter "(5)", obwohl die gesperrte Karte weg ist.
 const rHead=$('#ytResults .ytResultsHead b');
 if(rHead&&typeof rHead.textContent==='string'){const n=$$('#ytResults .ytCardItem').length;
  rHead.textContent=rHead.textContent.replace(/ \(\d+\)$/,n?' ('+n+')':'');
  /* 85 (3948): letztes Treffer-Video gesperrt - keine leere
     Ebene mit nur Kopf/Schliessen stehen lassen. */
  if(!n){const grid=$('#ytResults .ytGrid');
   if(grid&&!grid.dataset.emptyHint){grid.dataset.emptyHint='1';
    const p=document.createElement('p');p.className='hint';
    p.textContent='Keine erlaubten Treffer in Flivanto. Anderen Begriff versuchen oder Link oben einfügen.';
    grid.appendChild(p)}}}
 ytRenderSaved();
 const wasPlaying=ytPlayingId===id;
 if(wasPlaying)ytNotifyStop('blocked');
 if(ytCurrent&&ytCurrent.id===id)ytClearStage(id);
 else if(wasPlaying&&$('#ytPlayer iframe')){
  // Lokaler Embed des gesperrten Videos raus, geladenes Video
  // zeigt wieder sein Vorschaubild mit rotem Play-Zeichen.
  if(ytCurrent)ytShowThumb();else $('#ytPlayer').innerHTML=''}
 ytSyncPlayUi();
 // 80 (3446): fokussierte Karte wurde entfernt - Fokus bleibt
 // bedienbar (81: im Karten-Bereich, kein Eingabefeld).
 if(cardFocusLost&&cardFocusTarget)cardFocusTarget.focus()}
// Server-Pruefung: liefert {ok,title,author} oder zeigt den Grund
// (Verwarnung/Sperre/nicht erreichbar) als bleibenden Hinweis.
// Snapshot 59 (1352): gleiche ID gleichzeitig = eine Anfrage,
// sonst gaebe ein Doppel-Tipp zwei Verwarnungen.
function ytCheck(id){
 /* 79 (3342): In dieser Sitzung schon moderiert - nie erneut
    durch die Pruefung schicken (erneutes Einfuegen/Suchfeld-
    Link/Merken gab eine zweite Verwarnung fuer denselben,
    schon erklaerten Fall; Deep-Link hatte den Schutz schon).
    Fail-closed bleibt: nichts spielt, nichts wird gemerkt. */
 if(ytBlockedIds.has(id)){
  ytNotice('Dieses Video ist in Flivanto nicht erlaubt. Nichts öffnet sich außen – bitte ein anderes Video versuchen.','err');
  return Promise.resolve({ok:false,blocked:true,status:403})}
 const running=ytCheckInFlight.get(id);
 if(running)return running;
 const p=ytCheckOnce(id);ytCheckInFlight.set(id,p);
 p.finally(()=>{if(ytCheckInFlight.get(id)===p)ytCheckInFlight.delete(id)});
 return p}
async function ytCheckOnce(id){let r,j;const noticeGen=ytNotice.gen||0; // 81 (3542)
 try{r=await ytFetch('/api/youtube/check',{method:'POST',credentials:'same-origin',
   headers:{'content-type':'application/json','x-flivanto-csrf':'1'},
   body:JSON.stringify({video_id:id})});
  j=await r.json().catch(()=>({}))}
 catch(e){ytNoticeFresh(noticeGen,'Prüfung gerade nicht möglich (keine Verbindung) – das Video wird nicht geladen. Bitte gleich noch einmal versuchen.','err');
  return{ok:false,blocked:false}}
 // 69 (2349): ok:true fuer eine ANDERE video_id ist keine
 // bestandene Pruefung fuer dieses Video (fail-closed).
 if(!ytRespOk(r,j)||(j.video_id&&j.video_id!==id)){
  // Snapshot 58 (1241): nur Moderation (403) raeumt Video/Merkliste
  // ab. Netz-/Serverfehler (429/5xx/401) sind voruebergehend: nichts
  // wird abgespielt/gemerkt (fail-closed), aber das Video bleibt
  // startbereit stehen statt geloescht zu werden.
  const modBlocked=ytModerationBlocked(r,j); // 68 (2249)
  if(modBlocked)ytBlocked(id);
  ytStopForAccount(r,j); // 69: Sperre/Session stoppt auch Laufendes
  ytNoticeFresh(noticeGen,(!ytRespOk(r,j)&&typeof j.error==='string'&&j.error)||(modBlocked?'Dieses Video ist in Flivanto nicht erlaubt.'
   :'Prüfung gerade nicht möglich – das Video wird nicht geladen. Bitte gleich noch einmal versuchen.'),
   r.status===403?'err':'info');
  return{ok:false,blocked:modBlocked,status:r.status}}
 ytCheckedIds.add(id);
 return{ok:true,title:ytCleanMeta(j.title,200), // 83 (3748)
  author:ytCleanMeta(j.author,120)}}
let ytWatchHadFocus=false; // 80 (3445)
function ytSetLoadPending(on){ytLoadPending=on;
 const b=$('#ytWatchBtn');
 if(b){if(on&&document.activeElement===b)ytWatchHadFocus=true;
  b.disabled=on;
  // Deaktivieren warf den Fokus auf body - danach zurueck zum
  // Ansehen-Knopf, wenn er ihn hatte und nichts anderes fokussiert ist.
  if(!on&&ytWatchHadFocus){ytWatchHadFocus=false;
   if(!document.activeElement||document.activeElement===document.body)b.focus()}}
 const st=$('#ytStage');if(st)st.setAttribute('aria-busy',String(on))}
async function ytLoadChecked(id,title,author,play,start,explicitStart){ // 69: ausdruecklicher Sprung
 const seq=++ytLoadSeq;ytSetLoadPending(true);
 const noticeGen=ytNotice.gen||0; // 61: neueren Hinweis nicht loeschen
 const wasChecked=!!(ytCurrent&&ytCurrent.id===id&&ytCurrentChecked);
 const chk=await ytCheck(id);
 if(seq!==ytLoadSeq)return false; // neueres Video/Ansichtwechsel/Hintergrund
 ytSetLoadPending(false);
 if(!chk.ok){
  // Snapshot 59 (1354): 403 hat ytBlocked schon abgeraeumt (inkl.
  // Stopp des laufenden Videos). Ein voruebergehender Fehler
  // (Netz/429/5xx) laesst Buehne und laufendes Lied unveraendert -
  // vorher ersetzte das Vorschaubild den lokalen Embed und das
  // Lied war tot, nur weil ein ANDERES Video nicht pruefbar war.
  // Fail-closed bleibt: das neue Video wird nicht geladen/gespielt.
  if(!chk.blocked&&ytCurrent&&ytCurrent.id===id&&!wasChecked)
   ytCurrentChecked=false; // wiederhergestellt: rotes Play prueft erneut
  ytShowMeta();ytSyncPlayUi();return false}
 if((ytNotice.gen||0)===noticeGen||($('#ytNotice')&&$('#ytNotice').hidden))ytNotice('');
 ytLoad(id,chk.title,chk.author,start,explicitStart); // 70 (2449): leerer Server-Titel zeigt keinen ungeprueften Karten-/Restore-Titel
 if(play)ytPlay();return true}
function ytLoad(id,title,author,start,explicitStart){ // 69
 // Anderes Video nur laden/ansehen stoppt das laufende Lied NICHT;
 // erst Abspielen ersetzt es (Shell tauscht dann das Mini-Video).
 // Ausnahme standalone/Fallback: das Vorschaubild ersetzt den lokalen
 // Embed wirklich - Zustand dann ehrlich auf gestoppt (Snapshot 52).
 if(id!==ytPlayingId&&$('#ytPlayer iframe')){ytPlayingId=null;ytMiniActive=false;ytMiniPaused=false;ytMiniUnknown=false}
 // Snapshot 59 (1355): Tipp auf die Karte des gerade lokal
 // laufenden Liedes (gleiche Startzeit) ersetzt den Embed nicht
 // durchs Vorschaubild - sonst stoppte/neustartete es, obwohl
 // erneutes Play ausdruecklich nicht neu starten soll. Andere
 // Startzeit (t=) ist ein ausdruecklicher Sprung und laedt neu.
 // 67 (2141): Startzeit immer ganzzahlig/gedeckelt (Karte/Restore
 // konnte 30.5 liefern - Embed-Start waere ungueltig gewesen).
 start=Math.min(Math.max(0,Math.floor(+start||0)),86400);
 const keepLocal=id===ytPlayingId&&!!$('#ytPlayer iframe')
  &&ytCurrent&&ytCurrent.id===id&&start===(ytCurrent.start||0)
  &&!explicitStart; // 83 (3743): ausdruecklicher Sprung auch auf dieselbe Startzeit (80: t=0)
 // 69 (2342): ausdruecklicher Startzeit-Sprung (Link/Karte mit
 // t=>0) auf das Mini-Video merken - bei unbekannter Mini-
 // Startzeit (Rueckkehr in den Reiter) sprang er sonst nicht.
 ytExplicitJump=(explicitStart&&id===ytPlayingId
  &&(ytMiniActive||ytAckTimer||$('#ytPlayer iframe'))) // 80 (3441): auch t=0/lokal
  ?{id,start}:null;
 ytCurrent={id,title:ytCleanMeta(title,200),author:ytCleanMeta(author,120),start};ytCurrentChecked=true; // 83 (3748)
 if(id===ytPlayingId&&ytMiniActive&&ytCurrent.title)ytMiniTitle=ytCurrent.title; // 70 (2447) + 84 (3848): gepruefter, getrimmter Titel
 ytPersist();
 if(!keepLocal)ytShowThumb();
 ytShowMeta();ytSyncPlayUi()}
/* 85 (3947): Fokus im lokalen Embed (ins Video getippt/
   getabbt) darf beim Abraeumen des Embeds nicht auf body
   fallen - rotes Play-Zeichen uebernimmt. */
function ytPlayerHadFocus(pl){const ae=document.activeElement;
 return !!(ae&&pl&&pl.contains&&pl.contains(ae))}
function ytShowThumb(){if(!ytCurrent)return;const pl=$('#ytPlayer');
 const hadFocus=ytPlayerHadFocus(pl);pl.innerHTML='';ytLocalReady=false; // 69
 // 69 (2349): Vorschaubild erst nach Server-Pruefung laden -
 // ein wiederhergestelltes, inzwischen gesperrtes Video zeigte
 // sonst Bild+Titel, bevor irgendwer geprueft hatte.
 if(!ytCurrentChecked){const bp0=$('#ytBigPlay');bp0.hidden=false;
  const h0=$('#ytStageHint');h0.hidden=false;
  h0.textContent=(ytPlayingId===ytCurrent.id&&ytMiniActive)
   ?(ytMiniPaused?'Pausiert im Mini-Player – rotes Play-Zeichen startet weiter':ytMiniUnknown?'Im Mini-Player – Reiterwechsel geht, Live stoppt':'Läuft im Mini-Player – Reiterwechsel geht, Live stoppt') // 73: unbekannt != laeuft
   :'Video bereit – rotes Play-Zeichen prüft und startet in Flivanto.';
  if(hadFocus)bp0.focus();return} // 85 (3947)
 const img=document.createElement('img');img.className='ytThumb';
 img.referrerPolicy='no-referrer';img.decoding='async';
 img.src='https://i.ytimg.com/vi/'+ytCurrent.id+'/hqdefault.jpg';img.alt='';
 img.onerror=()=>{img.remove()};pl.appendChild(img);
 const bp=$('#ytBigPlay');bp.hidden=false;
 bp.setAttribute('aria-label','Abspielen: '+(ytCurrent.title||'YouTube-Video'));
 $('#ytStageHint').hidden=true;
 if(hadFocus)bp.focus()} // 85 (3947)
function ytEmbedLocal(){const pl=$('#ytPlayer');pl.innerHTML='';ytLocalReady=false; // 69: erst onReady = pausierbar
 const f=document.createElement('iframe');
 // Snapshot 58 (1244): enablejsapi nur fuer Ende/Pause-Meldung des
 // lokalen Embeds (Origin unten geprueft), bleibt youtube-nocookie.
 f.src='https://www.youtube-nocookie.com/embed/'+ytCurrent.id+'?rel=0&playsinline=1&autoplay=1&enablejsapi=1&origin='+encodeURIComponent(location.origin)+(ytCurrent.start?'&start='+ytCurrent.start:'');
 f.title=ytCurrent.title||'YouTube-Video';f.loading='lazy';
 // Snapshot 56 (KI6): YouTube bleibt in Flivanto - kein Picture-
 // in-Picture-Fenster ueber anderen Apps und per Sandbox keine
 // Popups/Top-Navigation aus dem Embed heraus (Logo-/Titel-Tipp
 // oeffnet keine externe YouTube-App/-Seite). Vollbild bleibt.
 f.allow='accelerometer; autoplay; encrypted-media; fullscreen';
 f.setAttribute('sandbox','allow-scripts allow-same-origin allow-presentation');
 f.allowFullscreen=true;f.referrerPolicy='strict-origin-when-cross-origin';
 f.addEventListener('load',()=>{try{f.contentWindow.postMessage(
  JSON.stringify({event:'listening',id:'flivanto-yt-local'}),
  'https://www.youtube-nocookie.com')}catch(e){}});
 pl.appendChild(f);
 // 80 (3445): BigPlay versteckt sich - hatte es den Fokus
 // (Enter auf dem roten Play-Zeichen), geht er an den Stopp-Knopf.
 const bpHadFocus=document.activeElement===$('#ytBigPlay');
 $('#ytBigPlay').hidden=true;$('#ytStageHint').hidden=true;
 if(bpHadFocus){const sb=$('#ytStopBtn');if(sb){sb.hidden=false;sb.focus()}}}
// Snapshot 58 (1244): lokaler Embed zu Ende = Stopp-Zustand ehrlich
// aus, Vorschaubild + rotes Play-Zeichen fuer Neustart. Nur echte
// Meldungen des eigenen Embeds (Origin + Absender-Fenster).
addEventListener('message',e=>{
 if(e.origin!=='https://www.youtube-nocookie.com')return;
 const f=$('#ytPlayer iframe');if(!f||e.source!==f.contentWindow)return;
 let d=e.data;if(typeof d==='string'){try{d=JSON.parse(d)}catch(err){return}}
 // 70 (2443): Einbettung gesperrt/Video weg - ehrlich stoppen statt
 // „laeuft“ vor schwarzer Flaeche (Stopp-Knopf allein reicht nicht).
 if(d&&d.event==='onError'){
  if(!ytMiniActive&&!ytAckTimer){ytPlayingId=null;ytPlayingStart=null;
   ytMiniPaused=false;ytMiniUnknown=false;ytLocalReady=false;
   if(ytCurrent)ytShowThumb();ytSyncPlayUi();
   ytNotice('Dieses Video kann in Flivanto nicht abgespielt werden (Einbettung gesperrt oder Video nicht verfügbar). Nichts öffnet sich außen – bitte ein anderes Video oder einen anderen Link versuchen.','err')}
  return}
 if(d&&d.event==='onReady'){ytLocalReady=true; // 69 (2350)
  try{f.contentWindow.postMessage(
   JSON.stringify({event:'command',func:'addEventListener',args:['onStateChange']}),
   'https://www.youtube-nocookie.com')}catch(err){}return}
 // Snapshot 59 (1357): YouTube meldet den Zustand je nach Weg als
 // info-Zahl (onStateChange) oder info.playerState (infoDelivery) -
 // beide lesen, sonst blieb Ende/Pause des lokalen Embeds unsichtbar.
 const st=d&&typeof d.info==='number'?d.info
  :(d&&d.info&&typeof d.info==='object'?d.info.playerState:null);
 if(st===0){ytPlayingId=null;ytMiniActive=false;ytMiniPaused=false;ytMiniUnknown=false;
  ytClearFallbackNotice(); // 84 (3842): Ende = kein „laeuft hier“-Hinweis
  if(ytCurrent)ytShowThumb();ytSyncPlayUi();
  toast('Video zu Ende – rotes Play-Zeichen startet wieder.')}
 else if(st===2){ytMiniPaused=true;ytMiniUnknown=false;ytSyncPlayUi()}
 else if(st===1){ytMiniPaused=false;ytMiniUnknown=false;ytSyncPlayUi()}});
/* 90 (4496): Start in einem anderen Browser-Tab stoppt hier
   (Mini-Player/lokaler Embed), sonst Doppelton aus zwei Tabs.
   Nur ein echter Start meldet sich; der Stopp meldet nichts
   zurueck (keine Schleife). Reiterwechsel in derselben App
   ist kein Tab-Wechsel und laeuft weiter wie bisher. */
function ytTabPlayHeard(d){
 if(!d||d.tab===ytTabId||!/^[A-Za-z0-9_-]{11}$/.test(d.id||''))return;
 if(ytPlayingId||ytAckTimer||$('#ytPlayer iframe')){
  stopYoutube('stop');
  toast('YouTube läuft in einem anderen Tab – hier gestoppt, kein Doppelton.')}}
addEventListener('storage',e=>{
 if(!e||e.key!=='flivantoYoutubeTabPlay'||!e.newValue)return;
 let d;try{d=JSON.parse(e.newValue)}catch(err){return}
 ytTabPlayHeard(d)});
if(ytTabChan)ytTabChan.onmessage=e=>ytTabPlayHeard(e&&e.data); // 91 (4586)
function ytPlay(){
 /* 78 (3243): Kein YT-Start in Aufnahme/Entwurf-Wiedergabe
    hinein (Pruefung kann fertig werden, nachdem der Nutzer
    schon aufnimmt/Entwurf hoert). Video bleibt startbereit,
    rotes Play-Zeichen startet danach. */
 const ownBusy=ytOwnMediaBusy();
 if(ownBusy){const msg=ownBusy+' läuft – YouTube startet erst danach. '
   +'Rotes Play-Zeichen danach tippen, kein Doppelton.';
  ytNotice(msg,'info');toast(msg);return}
 /* 90 (4496): auch „laeuft schon“-Tipp meldet sich an andere
    Tabs - lief dort inzwischen ein anderes Video, stoppt es
    dort statt Doppelton aus zwei Tabs. */
 if(ytPlayingId&&(ytMiniActive||ytAckTimer||$('#ytPlayer iframe')))
  ytAnnounceTabPlay(ytPlayingId);
 // 69 (2350): pausierter Mini ohne geladenes Video startet hier
 // weiter (gleiches Video an die Shell, Position bleibt) statt
 // nur auf den Mini-Knopf unten zu verweisen.
 if(!ytCurrent&&ytPlayingId&&ytMiniActive&&ytMiniPaused&&parent!==window){
  const resumeId=ytPlayingId;
  try{parent.postMessage({type:'flivanto:yt-play',videoId:resumeId,
   title:ytCleanMeta(ytMiniTitle,200)||'YouTube-Video',start:0},location.origin)}catch(e){} // 84 (3848) + 85 (3943)
  ytMiniPaused=false;ytMiniUnknown=false;ytSyncPlayUi();ytAnnounceTabPlay(resumeId); // 90 (4496)
  // 70 (2450): ohne Shell-Ack nicht ewig „laeuft“ behaupten -
  // Zustand ehrlich unbekannt + frisch bei der Shell abfragen.
  clearTimeout(ytAckTimer);
  ytAckTimer=setTimeout(()=>{ytAckTimer=null;
   if(ytPlayingId!==resumeId||!ytMiniActive)return;
   ytMiniUnknown=true;ytSyncPlayUi();
   try{parent.postMessage({type:'flivanto:yt-query'},location.origin)}catch(e){}},700);
  return toast('Läuft im Mini-Player weiter.')}
 if(!ytCurrent)return toast(ytPlayingId&&ytMiniActive
  ?(ytMiniUnknown?'Schon im Mini-Player – Reiterwechsel geht, Live stoppt.' // 73
   :'Läuft schon im Mini-Player – Reiterwechsel geht, Live stoppt.')
  :'Erst einen YouTube-Link einfügen.');
 if(!ytCurrentChecked){ytLoadChecked(ytCurrent.id,ytCurrent.title,ytCurrent.author,true,ytCurrent.start);return}
 const playId=ytCurrent.id;
 // Snapshot 55 (KI5): Laeuft genau dieses Lied schon (Mini-Player,
 // Start an die Shell unterwegs oder lokaler Embed), startet ein
 // erneuter Tipp es NICHT neu und erzeugt keinen zweiten Ton - es
 // laeuft einfach weiter. Pausiert im Mini-Player darf der Tipp
 // dagegen weiter abspielen (yt-play an die Shell wie bisher).
 // Snapshot 56 (KI6): auch der lokale Fallback-Embed IN der Shell
 // (Mini-Player nicht uebernommen) zaehlt als laufend - vorher
 // startete erneutes Play ihn ueber die Shell neu (Neustart/
 // Doppelton-Gefahr), statt ihn einfach weiterlaufen zu lassen.
 // 1244: pausierter lokaler Embed wird nicht neu gestartet
 // (Position bliebe verloren), nur Mini-Pause darf weiterlaufen.
 // Snapshot 62 (1642/1645): ausdruecklicher Startzeit-Sprung
 // (Karte/Link mit anderem t=) auf das schon im Mini-Player
 // laufende Video. Die Shell laedt gleiches Video nicht neu und
 // ignoriert start sonst (nur nach Ende springt sie) - der Tipp
 // waere wirkungslos gewesen. Gezielt stoppen und mit der neuen
 // Startzeit neu an die Shell geben; gleicher Start laeuft
 // weiter wie bisher (kein Neustart, kein Doppelton). Unbekannte
 // Startzeit (Mini von der Shell uebernommen) wird nicht geraten.
 const explicitJump=!!(ytExplicitJump&&ytExplicitJump.id===playId
  &&ytExplicitJump.start===(ytCurrent.start||0));ytExplicitJump=null; // 69
 if(ytPlayingId===playId&&(ytMiniActive||ytAckTimer)
  &&((ytPlayingStart!==null&&(ytCurrent.start||0)!==ytPlayingStart)
   ||explicitJump)){ // 83 (3743): Sprung auch auf die urspruengliche Startzeit, nicht nur t=0/unbekannt (80/69)
  ytNotifyStop('stop');
  toast('Springe zur Startzeit – Video läuft in Flivanto weiter.')}
 if(ytPlayingId===playId&&!(ytMiniPaused&&ytMiniActive)
  &&!(explicitJump&&(ytCurrent.start||0)===0) // 80 (3441): t=0 neu starten statt "laeuft schon"
  &&(ytMiniActive||ytAckTimer||$('#ytPlayer iframe')))
  return toast(ytMiniActive||ytAckTimer
   ?(ytMiniUnknown?'Schon im Mini-Player – Reiterwechsel geht, Live stoppt.' // 73
    :'Läuft schon im Mini-Player – Reiterwechsel geht, Live stoppt.')
   :(ytMiniPaused?'Pausiert hier in Flivanto – ins Video tippen zum Weiterlaufen.'
    :'Läuft schon hier in Flivanto.'));
 ytPlayingId=playId;ytPlayingStart=ytCurrent.start||0;ytMiniPaused=false;ytMiniUnknown=false;ytMiniActive=false;ytMiniTitle=ytCurrent.title||'';ytPersist();
 ytAckOtherId=null;ytAnnounceTabPlay(playId); // 90 (4495/4496)
 if(parent===window){ytMiniActive=false;ytEmbedLocal();ytSyncPlayUi();return}
 // In der App spielt der Mini-Player der Shell (bleibt beim
 // Reiterwechsel bestehen). Hier kein zweites Embed = kein
 // doppelter Ton und kein Neustart von vorn.
 ytShowThumb();ytNotifyPlay();ytSyncPlayUi();
 const noticeGen=ytNotice.gen||0; // 83 (3742): neueren Hinweis nicht ueberschreiben
 clearTimeout(ytAckTimer);
 /* 90 (4495): Ack-Fallback zweistufig - erst die Shell fragen,
    ob sie doch uebernommen hat (Ack nur verloren/verzoegert),
    statt nach 700 ms blind ein lokales Embed neben den
    laufenden Mini-Player zu setzen (Doppelton). Antwortet die
    Shell mit diesem Video, raeumt ytMiniStateFromShell den
    Timer ab; antwortet sie „kein Mini“, startet Stufe 2 hier;
    laeuft ein anderes Mini-Video, startet hier nichts. */
 ytAckTimer=setTimeout(()=>{
  if(ytPlayingId!==playId||ytMiniActive){ytAckTimer=null;return}
  try{parent.postMessage({type:'flivanto:yt-query'},location.origin)}catch(e){}
  ytAckTimer=setTimeout(()=>{ytAckTimer=null;
  if(ytPlayingId!==playId||ytMiniActive)return;
  if(ytCurrent&&ytCurrent.id===playId&&currentView==='hubView'&&!document.hidden&&!ytAckOtherId){
   // Shell hat nicht uebernommen (alte Version/kein Mini-Player):
   // ehrlich hier abspielen statt stumm stehen zu bleiben.
   // 79 (3347): aber nie unsichtbar hinter Kamera-/Edit-Ansicht
   // oder im Hintergrund (Ton ohne sichtbaren Stopp-Knopf).
   ytEmbedLocal();ytSyncPlayUi();
   ytNoticeFresh(noticeGen,'Mini-Player nicht verfügbar – das Video läuft hier in Flivanto.','info')}
  else{ /* 83 (3742): Ansichtswechsel/Hintergrund/andere
     Buehne ist kein Stopp - die Shell kann den Mini-Player
     schon uebernommen haben, nur die Ack fehlt noch. Vorher
     wurde playingId geloescht und die spaete Ack stoppte
     den laufenden Mini-Player gezielt. Jetzt ehrlich
     unbekannt + Zustand abfragen; spaete Ack/State wird
     uebernommen, 'none' raeumt ab, Stopp/Play bleibt
     erreichbar. Kein unsichtbarer Embed (79 bleibt). */
   ytMiniUnknown=true;ytMiniPaused=false;ytSyncPlayUi();
   try{parent.postMessage({type:'flivanto:yt-query'},location.origin)}catch(e){}
   ytNoticeFresh(noticeGen,'Mini-Player nicht verfügbar – Bestätigung fehlt noch. Rotes Play-Zeichen startet hier in Flivanto, Stopp beendet.','info')}},700)},700)}
function stopYoutube(reason){
 // Nur ausdruecklicher Stopp oder Live (anschauen/selbst starten
 // meldet die Shell bzw. openLive). Reiterwechsel, Kamera-/
 // Edit-Ansicht und Hintergrund rufen das NICHT mehr auf.
 ytStopGen++; // 82 (3644)
 ytClearFallbackNotice(); // 84 (3842)
 ytNotifyStop(reason||'stop');
 // Snapshot 62 (1644/1648): laufende Suche NICHT vergessen -
 // sonst ginge dieselbe Suche bei erneutem Tipp ein zweites Mal
 // an den Server (doppelte Verwarnungs-Gefahr), waehrend die
 // erste noch laeuft. ytOpenSearch uebernimmt sie stattdessen.
 ytLoadSeq++;ytSearchSeq++;
 const btn=$('#ytSearchBtn');if(btn)btn.disabled=false;
 const box=$('#ytResults');
 // 73: abgebrochene Suche (Stopp/Live/Konto) laesst keine aktive
 // Kategorie stehen; fertige Treffer bleiben dagegen ehrlich da.
 // 78 (3245): Lade-Ebene gleich mit schliessen (als geschlossen
 // markiert, kein history.back gegen eine Shell-Navigation) -
 // sonst blieb eine leere Ebene als toter Zurueck-Schritt stehen.
 if(ytSearchInFlight||(box&&box.textContent.includes('Suche in Flivanto'))){
  if(box)box.innerHTML='';ytSyncPills(null);
  if(ytResOpen){ytResOpen=false;backMarkClosed('res')}}
 if(ytLoadPending){ytSetLoadPending(false);
  // 70 (2449): Konto-/Live-Grund nicht mit Lade-Abbruch ueberschreiben
  if(reason!=='account'&&reason!=='live')
   ytNotice('Video-Laden abgebrochen. Link steht oben – „Ansehen“ tippen zum erneuten Prüfen.','info')}
 const pl=$('#ytPlayer'),hf=ytPlayerHadFocus(pl); // 85 (3947)
 if(pl)pl.innerHTML='';ytLocalReady=false; // 69
 if(ytCurrent)ytShowThumb();
 else{const bp=$('#ytBigPlay');if(bp)bp.hidden=false;
  const h=$('#ytStageHint');if(h)h.hidden=false}
 ytSyncPlayUi();
 if(hf)$('#ytBigPlay').focus()}
async function ytShare(id,title,start){const url=ytCanonical(id,start);
 // Snapshot 44: kein Teilen-Menue (oeffnet externe Apps) - nur
 // Link kopieren, YouTube bleibt komplett in Flivanto.
 try{await navigator.clipboard.writeText(url);toast('YouTube-Link kopiert: '+url)}
 catch(e){const i=$('#ytLinkInput');
  /* 79 (3345): getippten Link nicht ueberschreiben - nur ein
     leeres/gleiches Feld bekommt den Link zum Kopieren, sonst
     steht er ehrlich im Hinweis und der Tipp bleibt stehen. */
  if((!i.value||i.value===url)&&currentView==='hubView'){i.value=url;i.focus();i.select();
   toast('Link steht oben – bitte kopieren.')} // 85 (3949): kein Fokus ins versteckte Feld
  else{ytNotice('Link kopieren geht hier nicht automatisch – bitte kopieren: '+url,'info');
   toast('Link steht im Hinweis – bitte kopieren.')}}}
/* Merken / Entfernen (Konto + dieses Geraet). Offline nur Geraet,
   als localOnly markiert, damit der Konto-Abgleich es nicht loescht. */
const ytSaveBusy=new Set();
// 69 (2348): echte Zahl nennen - Sync-Ueberhang kann ueber 200
// liegen, „voll (200 Videos)“ war dann schlicht falsch.
function ytFullMsg(){return 'Merkliste ist voll ('+ytSaved().length+' Videos, Grenze 200). Bitte erst gemerkte Videos entfernen, dann geht Merken wieder.'}
let ytSaveReserved=0; // Snapshot 61 (1545): laufende Merken-Vorgaenge zaehlen an der 200er-Grenze mit
function ytPendingDeletes(){try{const l=JSON.parse(localStorage.getItem('flivantoYoutubePendingDelete')||'[]');
 // 67 (2148): doppelte/kaputte Eintraege raus, Deckel wie Merkliste
 // (400) statt 50 - vorher fiel ab dem 51. Offline-Loeschen das
 // neue Pending-Delete still weg und das Video kam per Abgleich
 // wieder, obwohl es entfernt war.
 return Array.isArray(l)?[...new Set(l.filter(x=>/^[A-Za-z0-9_-]{11}$/.test(x)))].slice(-400):[]}catch(e){return[]}}
function ytSetPendingDelete(id,on){const l=ytPendingDeletes().filter(x=>x!==id);if(on)l.push(id);
 try{localStorage.setItem('flivantoYoutubePendingDelete',JSON.stringify(l.slice(-400)))}catch(e){}}
async function ytToggleSave(it){
 if(ytSaveBusy.has(it.id))return;
 // Snapshot 61 (1545): zwei parallele Merken-Tipps an der
 // 200er-Grenze (199 gemerkt) kamen beide durch die Pruefung in
 // ytToggleSaveInner und das aelteste Video wurde offline still
 // verdraengt (ytStore deckelt auf 200). Laufende Merken-
 // Vorgaenge reservieren ihren Platz, ehrliche Meldung statt
 // stillem Verlust. Entfernen geht immer.
 const adding=!ytIsSaved(it.id);
 if(adding&&ytSaved().length+ytSaveReserved>=200){
  ytNotice(ytSaved().length>=200
   ?ytFullMsg()
   :'Merkliste wird gerade voll (200 Videos) – bitte kurz warten oder erst gemerkte Videos entfernen.','info');
  ytSyncAllSaveBtns();if(ytCurrent)ytSyncSaveBtn();return}
 if(adding)ytSaveReserved++;
 ytSaveBusy.add(it.id);ytSaveGen++;
 try{await ytToggleSaveInner(it)}
 finally{if(adding)ytSaveReserved--;
  ytSaveBusy.delete(it.id);ytSaveGen++;
  // Snapshot 58 (1249): alle Merk-Knoepfe (Buehne, Ergebnisse,
  // Gemerkte, Duplikate) auf denselben Stand, auch bei Fehlern.
  ytSyncAllSaveBtns();if(ytCurrent)ytSyncSaveBtn()}}
async function ytToggleSaveInner(it){const noticeGen=ytNotice.gen||0; // 81 (3542)
 if(ytIsSaved(it.id)){
  ytStore(ytSaved().filter(x=>x.id!==it.id));ytRenderSaved();ytSyncSaveBtn();
  try{const r=await ytFetch('/api/youtube/saved?video_id='+it.id,{method:'DELETE',credentials:'same-origin',headers:{'x-flivanto-csrf':'1'}});
   const j=await r.json().catch(()=>({}));
   ytSetPendingDelete(it.id,!(ytRespOk(r,j)&&j.deleted!==false)); // 70 (2448): ok ohne deleted ist kein Loeschen
   // 69 (2349): Konto-Sperre/Session-Ende auch beim Entfernen -
   // laufendes Video stoppt, Merkliste/Pending-Delete bleibt.
   if(ytStopForAccount(r,j))ytNoticeFresh(noticeGen,(typeof j.error==='string'&&j.error)
    ||'Konto gesperrt – YouTube ist gestoppt.','err')}catch(e){ytSetPendingDelete(it.id,true)}
  toast('Video nicht mehr gemerkt.');return}
 // Snapshot 51 (KI6): 200er-Grenze auch offline ehrlich melden,
 // statt das aelteste gemerkte Video still zu verdraengen.
 if(ytSaved().length>=200)
  return ytNotice(ytFullMsg(),'info');
 // Snapshot 54 (KI5): Ein aus dem Geraete-Speicher wiederhergestelltes,
 // noch ungeprueftes Video wird vor dem Merken serverseitig geprueft
 // (Moderation, fail-closed). Sonst koennte es offline als localOnly
 // in der Merkliste landen, ohne je geprueft worden zu sein.
 // Snapshot 58 (1242): nicht nur das identische Objekt, jede noch
 // ungepruefte ID wird vor dem Merken serverseitig geprueft - sonst
 // landete sie offline als localOnly ungeprueft in der Merkliste.
 if(!ytCheckedIds.has(it.id)){
  const chk=await ytCheck(it.id);
  if(!chk.ok){if(chk.blocked&&ytCurrent&&ytCurrent.id===it.id)ytClearStage(it.id);
   return}
  it.title=chk.title;it.author=chk.author; // 70 (2449): kein ungepruefter Titel in die Merkliste
  if(ytPlayingId===it.id&&ytMiniActive&&chk.title)ytMiniTitle=chk.title; // 70 (2447)
  if(ytCurrent&&ytCurrent.id===it.id){ytCurrentChecked=true;
   ytCurrent.title=chk.title;ytCurrent.author=chk.author;
   ytPersist();ytShowMeta();
   if(!$('#ytPlayer iframe'))ytShowThumb();ytSyncPlayUi()}} // 69 + 83 (3749): Mini-Aria/Hinweis wieder ehrlich
 // Snapshot 62 (1645): waehrend der Pruefung kann ein anderer
 // Tab/der Konto-Abgleich die Liste gefuellt oder genau dieses
 // Video schon gemerkt haben. Dann ehrlich melden statt doppelt
 // zu posten oder beim Speichern das aelteste Video still zu
 // verdraengen (ytStore deckelt auf 200).
 if(ytIsSaved(it.id)){ytRenderSaved();ytSyncSaveBtn();
  toast('Video ist schon gemerkt.');return}
 if(ytSaved().length>=200)
  return ytNoticeFresh(noticeGen,ytFullMsg(),'info');
 ytSetPendingDelete(it.id,false);
 let r,j;try{r=await ytFetch('/api/youtube/saved',{method:'POST',credentials:'same-origin',
   headers:{'content-type':'application/json','x-flivanto-csrf':'1'},
   body:JSON.stringify({video_id:it.id})});j=await r.json().catch(()=>({}))}
 catch(e){const l=ytSaved();
  // 62: auch offline an der Grenze ehrlich statt still verdraengen.
  if(l.length>=200&&!l.some(x=>x.id===it.id))
   return ytNoticeFresh(noticeGen,'Merkliste ist voll ('+l.length+' Videos, Grenze 200) und das Konto ist gerade nicht erreichbar. Bitte erst gemerkte Videos entfernen, dann geht Merken wieder.','info');
  if(!l.some(x=>x.id===it.id))l.unshift({id:it.id,title:it.title||'',author:it.author||'',start:it.start||0,at:new Date().toISOString(),localOnly:true});
  ytStore(l);ytRenderSaved();ytSyncSaveBtn();toast('Video auf diesem Gerät gemerkt (Konto gerade nicht erreichbar).');return}
 if(ytRespOk(r,j)&&(!j.video_id||j.video_id===it.id)){const l=ytSaved().filter(x=>x.id!==it.id); // 69: falsche ID = kein Erfolg
  l.unshift({id:it.id,title:ytCleanMeta(j.title,200)||ytCleanMeta(it.title,200),author:ytCleanMeta(j.author,120)||ytCleanMeta(it.author,120),start:it.start||0,at:new Date().toISOString()}); // 83 (3748)
  ytStore(l);ytRenderSaved();ytSyncSaveBtn();toast('Video in deinem Konto gemerkt.')}
 else if(r.status===409){ // 67 (2148): Konto voll (anderes Geraet) -
  // geprueftes Video ehrlich nur auf diesem Geraet behalten statt
  // es ganz zu verlieren; Abgleich laedt es hoch, sobald Platz ist.
  const l=ytSaved();
  if(l.length<200&&!l.some(x=>x.id===it.id)){
   l.unshift({id:it.id,title:it.title||'',author:it.author||'',start:it.start||0,at:new Date().toISOString(),localOnly:true});
   ytStore(l);ytRenderSaved();ytSyncSaveBtn();
   ytNoticeFresh(noticeGen,'Merkliste im Konto ist voll (200). Video bleibt nur auf diesem Gerät gemerkt – bitte erst gemerkte Videos entfernen, dann landet es im Konto.','info')}
  else ytNoticeFresh(noticeGen,ytFullMsg(),'info')}
 else{if(ytModerationBlocked(r,j))ytBlocked(it.id); // 68 (2249)
  ytStopForAccount(r,j); // 69
  ytNoticeFresh(noticeGen,(!ytRespOk(r,j)&&typeof j.error==='string'&&j.error)||'Merken gerade nicht möglich.',r.status===403?'err':'')}}
function ytCard(it,opts){opts=opts||{};
 const card=document.createElement('article');card.className='ytCardItem';card.dataset.ytId=it.id; // 82 (3648)
 const thumb=document.createElement('button');thumb.className='ytCardThumb';thumb.dataset.ytRole='thumb'; // 82 (3648)
 thumb.setAttribute('aria-label','Ansehen: '+(ytCleanMeta(it.title,200)||'YouTube-Video')); // 83 (3748)
 const img=document.createElement('img');img.loading='lazy';img.alt='';
 img.referrerPolicy='no-referrer';img.decoding='async';
 // 75 (2944): Vorschaubild nur, wenn es zu genau diesem Video
 // gehoert (/vi/<id>/ bzw. /vi_webp/<id>/) - ein fremdes
 // ytimg-Bild auf der Karte waere ein falsches (ggf. gesperrtes)
 // Video als Aushang; sonst das eigene Bild zur ID.
 img.src=new RegExp('^https://i\\.ytimg\\.com/vi(_webp)?/'+it.id+'/').test(it.thumb||'')?it.thumb:('https://i.ytimg.com/vi/'+it.id+'/hqdefault.jpg');
 img.onerror=()=>{img.remove()};
 const play=document.createElement('span');play.className='ytCardPlay';play.innerHTML='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M7 4 L20 12 L7 20 Z" fill="#fff"/></svg>';
 play.setAttribute('aria-hidden','true');
 thumb.append(img,play);
 const open=()=>{$('#ytLinkInput').value=ytCanonical(it.id,it.start);
  ytLoadChecked(it.id,it.title,it.author,!!opts.play,it.start||0,(it.start||0)>0); // 69: Karten-Startzeit = Sprung
  ytScroll()};
 thumb.onclick=open;
 const titleBtn=document.createElement('button');titleBtn.className='ytCardTitle';titleBtn.dataset.ytRole='title'; // 82 (3648)
 const title=document.createElement('b');title.textContent=ytCleanMeta(it.title,200)||'YouTube-Video'; // 83 (3748)
 titleBtn.appendChild(title);titleBtn.onclick=open;
 const small=document.createElement('small');
 const dlabel=(v,prefix)=>{const d=v?new Date(v):null;
  return d&&isFinite(d)?prefix+d.toLocaleDateString('de-DE'):''};
 small.textContent=[ytCleanMeta(it.author,120),dlabel(it.published_at,'vom '), // 83 (3748)
  opts.saved?dlabel(it.at,'gemerkt '):''].filter(Boolean).join(' · ');
 const row=document.createElement('div');row.className='ytCardBtns';
 const save=document.createElement('button');save.dataset.ytSave=it.id;save.dataset.ytRole='save'; // 82 (3648)
 const sync=()=>{const s=ytIsSaved(it.id);save.textContent=s?'♥ Gemerkt':'♥ Merken';
  save.classList.toggle('saved',s);save.setAttribute('aria-pressed',String(s))};
 sync();save.onclick=async()=>{await ytToggleSave(it);sync()};
 const sh=document.createElement('button');sh.dataset.ytRole='share';sh.textContent='Link kopieren'; // 82 (3648)
 sh.title='YouTube-Link kopieren (bleibt in Flivanto)'; // 84 (3849): stand im Kommentar
 sh.onclick=()=>ytShare(it.id,it.title,it.start);
 row.append(save,sh);card.append(thumb,titleBtn,small,row);return card}
/* Zuletzt gesucht: nur erlaubte, erfolgreiche Suchen, nur Geraet. */
function ytRecentList(){try{const l=JSON.parse(localStorage.getItem('flivantoYoutubeRecent')||'[]');
 if(!Array.isArray(l))return[];
 // Snapshot 58 (1248): alter/manipulierter Verlauf gedeckelt,
 // ohne Duplikate (Zaehler/Anzeige ehrlich).
 const seen=new Set(),out=[];
 for(const x of l){if(typeof x!=='string')continue;
  // 80 (3444): Duplikate in Server-Identitaet (Umlaut/Zero-Width)
  const q=ytCleanMeta(x,120),key=ytSearchKey(q); // 82 (3647) + 85 (3944): kein unsichtbarer Verlauf
  if(!q||seen.has(key))continue;
  seen.add(key);out.push(q);if(out.length>=6)break}
 return out}catch(e){return[]}}
function ytRecentAdd(q){const key=ytSearchKey(q); // 82 (3647)
 const l=[q,...ytRecentList().filter(x=>ytSearchKey(x)!==key)].slice(0,6);
 try{localStorage.setItem('flivantoYoutubeRecent',JSON.stringify(l))}catch(e){}ytRenderRecent()}
function ytRenderRecent(){const box=$('#ytRecent');if(!box)return;const l=ytRecentList();
 // 80 (3446): Neu-Rendern (Verlauf loeschen, verbotene Suche
 // raeumt Eintrag ab) darf den Fokus nicht auf body werfen.
 // 81 (3545): aber auch nicht ins Suchfeld (Tastatur-Popup) -
 // gleicher Verlauf-Chip behaelt den Fokus, sonst Such-Knopf.
 const ae=document.activeElement;
 const hadFocus=!!(ae&&box.contains&&box.contains(ae));
 const aeText=hadFocus?ae.textContent:'';
 box.innerHTML='';box.hidden=!l.length;
 if(!l.length){if(hadFocus)$('#ytSearchBtn').focus();return}
 const lab=document.createElement('span');lab.textContent='Zuletzt:';box.appendChild(lab);
 const chips=[];
 l.forEach(q=>{const b=document.createElement('button');b.textContent=q;b.title='„'+q+'“ in Flivanto suchen';
  b.onclick=()=>{$('#ytSearchInput').value=q;ytOpenSearch(q)};box.appendChild(b);chips.push(b)});
 const clr=document.createElement('button');clr.textContent='✕ Verlauf';clr.title='Suchverlauf auf diesem Gerät löschen';
 clr.onclick=()=>{try{localStorage.removeItem('flivantoYoutubeRecent')}catch(e){}ytRenderRecent()};
 box.appendChild(clr);
 if(hadFocus&&(!document.activeElement||document.activeElement===document.body
  ||document.activeElement===ae)){
  const same=chips.find(b=>b.textContent===aeText);
  (same||$('#ytSearchBtn')).focus()}}
// Snapshot 58 (1245): Kategorie-Aktivzustand an einer Stelle,
// inkl. aria-pressed. null = keine aktive Kategorie.
function ytSyncPills(q){const key=q!=null?ytSearchKey(q):null; // 83 (3747): Schreibweise egal
 $$('.ytPill').forEach(x=>{const on=!!key&&ytSearchKey(x.dataset.q)===key;
 x.classList.toggle('active',on);x.setAttribute('aria-pressed',String(on))})}
/* Verbotenen Begriff aus Such-/Link-Feld und Verlauf nehmen,
   sonst gibt ein versehentliches Enter/ein Verlauf-Tipp eine
   zweite Verwarnung fuer dieselbe Suche (68/78). */
function ytClearForbiddenSearch(flightKey){
 const norm=v=>ytSearchKey(ytSlice(String(v||'').trim(),120));
 const inp=$('#ytSearchInput');
 if(inp&&norm(inp.value)===flightKey)inp.value='';
 const linkInp=$('#ytLinkInput');
 if(linkInp&&norm(ytResultsQuery(linkInp.value))===flightKey)linkInp.value='';
 const recent=ytRecentList().filter(x=>norm(x)!==flightKey);
 try{localStorage.setItem('flivantoYoutubeRecent',JSON.stringify(recent))}catch(e){}
 ytRenderRecent()}
async function ytOpenSearch(q){
 /* 85 (3944): Zero-Width/Steuerzeichen sind kein Suchbegriff
    (ging sonst an den Server und in den Verlauf) und zerreissen
    keinen echten Begriff/Link mehr. */
 const raw=ytSlice(String(q||'').replace(/[\u200b-\u200f\ufeff]/g,'')
  // U+2060/Bidi trennen wie beim Server (82), sie verbinden nicht.
  .replace(/[\u0000-\u001f\u007f\u202a-\u202e\u2060\u2066-\u2069]/g,' ').trim(),4000);
 const t=ytSlice(raw.replace(/\s+/g,' '),120).trim(); // 79 (3344): wie Server, ohne kaputtes Surrogat
 if(!t)return toast('Erst einen Suchbegriff eingeben.');
 // Nur echter Link im Suchfeld oeffnet ein Video; ein 11-Zeichen-
 // Suchwort (z. B. 'hardtekkmix') bleibt eine Suche. Bare Video-ID
 // geht im Link-Feld oben.
 const rawNorm=ytLinkNorm(raw); // 90 (4493): Vollbreite/App-Schema auch im Suchfeld
 const asLink=(/youtube|youtu\.be/i.test(rawNorm))?ytParseLink(rawNorm):null;
 // 68 (2244): YouTube-Ergebnisse-Link sucht den Begriff ehrlich
 // in Flivanto (durch die Server-Moderation) statt ihn als
 // Kanal-/Playlist-Link abzuweisen.
 const resultsQ=!asLink?ytResultsQuery(rawNorm):null; // 69: gemeinsamer Helfer
 if(resultsQ){$('#ytSearchInput').value=resultsQ;return ytOpenSearch(resultsQ)}
 if(!asLink&&/(^|[\s/])((?:[A-Za-z0-9-]+\.)*(youtube\.com|youtube-nocookie\.com|youtubekids\.com|youtu\.be))[\\/]/i.test(rawNorm)){ // 70 + 86 (4095)
  ytSyncPills(null);
  // 68: alte Treffer nicht unter dem abgelehnten Link stehen lassen
  ytSearchSeq++;$('#ytSearchBtn').disabled=false;closeResLayer();$('#ytResults').innerHTML='';ytRejectLink(rawNorm);
  return} // Snapshot 59: kein Fokus-Klau (Tastatur sprang auf)
 if(asLink){ytSyncPills(null);ytSearchSeq++;$('#ytSearchBtn').disabled=false;$('#ytLinkInput').value=ytCanonical(asLink.id,asLink.start);closeResLayer();$('#ytResults').innerHTML='';
  ytLoadChecked(asLink.id,'','',true,asLink.start,!!asLink.explicitStart); // 69 + 80 (3441)
  ytScroll();return}
 // Snapshot 59 (1351): KEIN No-Key-Cache mehr. Der Server moderiert
 // jede Suche VOR der Schluessel-Pruefung; ein lokaler 10-Min.-
 // Cache haette eine verbotene Suche in dem Fenster ohne
 // Verwarnung durchgelassen. Jede Suche geht an den Server, ohne
 // YOUTUBE_API_KEY kommt die ehrliche Meldung zurueck (Link
 // einfuegen, ansehen und ♥ Merken geht trotzdem).
 // Snapshot 59 (1352): dieselbe Suche laeuft schon (Doppel-Tipp) -
 // nicht noch einmal senden (keine doppelte Verwarnung).
 // Snapshot 60 (1444): Markierung als Token mit Sequenz, die alte
 // Anfrage darf im finally die Markierung der neuen nicht loeschen.
 // Snapshot 62 (1644/1648): Wurde die laufende Suche ueberholt
 // (Stopp, Link im Suchfeld) und dieselbe Suche erneut getippt,
 // ging sie ein zweites Mal an den Server, waehrend die erste
 // noch lief - doppelte Verwarnungs-Gefahr fuer denselben Tipp.
 // Jetzt wird die laufende Anfrage uebernommen (Sequenz frisch,
 // Ergebnis wird gezeigt): eine Anfrage, kein toter Tipp.
 const box=$('#ytResults'),btn=$('#ytSearchBtn');
 const btnHadFocus=document.activeElement===btn; // 79 (3348)
 // 69 (2344): gleiche Suche in anderer Schreibweise ist dieselbe
 // Suche - kein zweiter Server-Gang (doppelte Verwarnungs-Gefahr).
 const flightKey=ytSearchKey(t); // 82 (3647) // 79 (3343): Zero-Width/NFKC = dieselbe Suche
 const runningFlight=ytSearchFlights.get(flightKey); // 82 (3647)
 if(runningFlight){
   if(runningFlight.seq!==ytSearchSeq){
   runningFlight.seq=++ytSearchSeq;ytSearchInFlight=runningFlight;ytSyncPills(t);
   runningFlight.noticeGen=ytNotice.gen||0; // 83 (3744): erneut gefragt = Meldung darf zeigen
   btn.disabled=true;box.innerHTML='<p class="hint">Suche in Flivanto …</p>';
   ytResOpen=true;backPush({view:'hubView',res:true,all:!!ytShowAll,q:t})} // 71: Ebene nach Zurueck-Schliessen wieder da
  return toast('Suche läuft schon in Flivanto …')}
 ytSyncPills(t);
 const flight={q:t,key:flightKey,seq:++ytSearchSeq,noticeGen:ytNotice.gen||0};ytSearchInFlight=flight;ytSearchFlights.set(flightKey,flight); // 82 (3647) + 83 (3744)
 const noticeGen=ytNotice.gen||0; // 61: neueren Hinweis nicht ueberschreiben/loeschen
 const noticeStale=()=>(ytNotice.gen||0)!==noticeGen&&!($('#ytNotice')&&$('#ytNotice').hidden);
 btn.disabled=true;box.innerHTML='<p class="hint">Suche in Flivanto …</p>';
 // 71 (2541/2546): Suche = eine Unteransicht-Ebene (auch Lade-/
 // Fehler-/Kein-Schluessel-Hinweis). Zurueck bricht sie ab und
 // geht zum YT-Start; spaete Treffer oeffnen sie nicht neu
 // (ytSearchSeq wird beim Schliessen erhoeht). Neue Suche
 // ersetzt dieselbe Ebene statt zu stapeln (2547).
 ytResOpen=true;
 backPush({view:'hubView',res:true,all:!!ytShowAll,q:t});
 try{const r=await ytFetch('/api/youtube/search',{method:'POST',credentials:'same-origin',
   headers:{'content-type':'application/json','x-flivanto-csrf':'1'},
   body:JSON.stringify({q:t})});
  const j=await r.json().catch(()=>({}));
  if(flight.seq!==ytSearchSeq){
   /* 82 (3642): Ueberholte Suche, aber die Verwarnung ist echt
      passiert - sie darf nicht unsichtbar bleiben, nur weil
      schon eine neuere Suche lief (sonst steht der verbotene
      Begriff weiter in Feld/Verlauf und gibt per Enter/Tipp
      die zweite Verwarnung). Neuerer Fehler bleibt stehen
      (ytNoticeFresh), neuerer Info-Hinweis weicht. */
   if(ytModerationBlocked(r,j)){
    ytNoticeFresh(flight.noticeGen,(typeof j.error==='string'&&j.error)
     ||'Diese Suche ist in Flivanto nicht erlaubt.','err');
    ytClearForbiddenSearch(flightKey)}
   /* 83 (3745): Verspaetete Konto-Sperre/Session ist echt,
      auch wenn schon eine neuere Suche lief/erfolgreich war -
      vorher lief das Video weiter und Treffer blieben stehen,
      obwohl das Konto gesperrt ist. */
   else if(ytAccountBlocked(r,j)){
    if(ytResOpen)closeResLayer();box.innerHTML='';ytSyncPills(null);
    ytStopForAccount(r,j);
    ytNotice((typeof j.error==='string'&&j.error)
     ||'Konto gesperrt – YouTube ist gestoppt.','err')}
   return}
  if(!ytRespOk(r,j)){box.innerHTML='';
   const noKey=['youtube_key_missing','youtube_key_invalid',
    'youtube_not_configured','youtube_search_not_configured'].includes(j.code); // 90 (4497)
   /* 91 (4588): Quota/Rate ehrlich benennen statt generisch -
      auch ohne Server-Text; Link/Merken geht weiter. */
   ytNoticeFresh(flight.noticeGen,noKey
     ?(j.code==='youtube_key_invalid'
       ?'YouTube-Suche in Flivanto ist noch nicht freigeschaltet (Schlüssel wird geprüft). Link oben einfügen, ansehen und ♥ Merken geht schon.'
       :'YouTube-Suche in Flivanto ist noch nicht freigeschaltet (kein YouTube-Schlüssel). Link oben einfügen, ansehen und ♥ Merken geht schon.')
     :j.code==='youtube_quota'
       ?'YouTube-Suche heute ausgeschöpft. Link oben einfügen, ansehen und ♥ Merken geht schon.'
     :j.code==='youtube_rate'
       ?'YouTube-Suche gerade zu oft genutzt. Bitte kurz warten – Link oben einfügen, ansehen und ♥ Merken geht schon.'
     :((typeof j.error==='string'&&j.error)||'Suche gerade nicht möglich. Link einfügen und Merken geht weiter.'),r.status===403?'err':'info');
   // Snapshot 57: bei keinem Fehler eine Kategorie als aktiv zeigen,
   // wenn keine Treffer kamen (keine vorgetaeuschte Suche).
   // Snapshot 59: kein Fokus-Klau ins Link-Feld (Tastatur sprang
   // bei jedem Kategorie-Tipp auf), der Hinweis erklaert es.
   ytSyncPills(null);ytStopForAccount(r,j); // 69: Sperre stoppt Laufendes
   // 68 (2249): verbotenen Begriff aus dem Feld nehmen, sonst
   // gibt ein versehentliches Enter eine zweite Verwarnung fuer
   // dieselbe Suche (wie 61 beim gesperrten Link). Konto-Sperre
   // (403 ohne Moderation) laesst den unschuldigen Begriff stehen.
   // 69/70/78: Feld/Link-Feld/Verlauf in jeder Schreibweise
   // und auch >120 Zeichen abraeumen (ytClearForbiddenSearch).
   if(ytModerationBlocked(r,j))ytClearForbiddenSearch(flightKey);
   return}
  // 69 (2344): ok:true ohne Treffer-Liste ist kein ehrliches
  // „keine Treffer“ und kein Verlauf-Eintrag - Fehler zeigen.
  if(!Array.isArray(j.results)){box.innerHTML='';ytSyncPills(null);
   ytNoticeFresh(flight.noticeGen,'Suche gerade nicht möglich. Link einfügen und Merken geht weiter.','info');return}
  if(!noticeStale())ytNotice('');ytRecentAdd(t);box.innerHTML='';
  const seen=new Set(),results=(Array.isArray(j.results)?j.results:[])
   // Nur echte Treffer mit Titel zeigen - kein titelloser Platzhalter
   // als erfundenes 'YouTube-Video' (Snapshot 54, KI5).
   .filter(it=>it&&/^[A-Za-z0-9_-]{11}$/.test(it.video_id||'')&&String(it.title||'').trim()&&!ytBlockedIds.has(it.video_id)&&!seen.has(it.video_id)&&seen.add(it.video_id)); // 66 (2048)
  const head=document.createElement('div');head.className='ytResultsHead';
  const hb=document.createElement('b');
  hb.textContent='Ergebnisse für „'+t+'“'+(results.length?' ('+results.length+')':'');
  const clr=document.createElement('button');clr.textContent='✕ Schließen';
  clr.onclick=()=>{const hadFocus=document.activeElement===clr;closeResLayer();box.innerHTML='';ytSyncPills(null);
   if(hadFocus)$('#ytSearchBtn').focus()}; // 71 (2547) + 79 (3346) + 81 (3545): Knopf statt Suchfeld
  head.append(hb,clr);box.appendChild(head);
  if(!results.length){const p=document.createElement('p');
   p.className='hint';p.textContent=j.results.length?'Keine erlaubten Treffer in Flivanto. Anderen Begriff versuchen oder Link oben einfügen.':'Keine Treffer in Flivanto. Anderen Begriff versuchen oder Link oben einfügen.'; // 70 (2444)
   box.appendChild(p);return}
  const grid=document.createElement('div');grid.className='ytGrid';
  // Snapshot 58 (1248): Server-Treffer typ-/laengengeprueft zeigen,
  // keine Objekte als '[object Object]'; Treffer sind geprueft (1242).
  results.forEach(it=>{ytCheckedIds.add(it.video_id);
   grid.appendChild(ytCard(
   {id:it.video_id,title:ytCleanMeta(it.title,200), // 83 (3748)
    author:ytCleanMeta(it.author,120),
    thumb:typeof it.thumb==='string'?it.thumb:'',
    published_at:typeof it.published_at==='string'?it.published_at:''},
   {play:true}))});
  box.appendChild(grid);
 }catch(e){if(flight.seq===ytSearchSeq){box.innerHTML='';ytSyncPills(null); // 73: Netzfehler = keine aktive Kategorie
   ytNoticeFresh(flight.noticeGen,'Suche gerade nicht möglich (keine Verbindung). Link einfügen und Merken geht weiter.','info')}}
 finally{if(ytSearchInFlight===flight)ytSearchInFlight=null;
  if(ytSearchFlights.get(flightKey)===flight)ytSearchFlights.delete(flightKey); // 82 (3647)
  if(flight.seq===ytSearchSeq){btn.disabled=false;
   /* 79 (3348): Deaktivieren warf den Fokus auf body - nach
      der Suche zurueck zum Such-Knopf, wenn er ihn hatte. */
   if(btnHadFocus&&(!document.activeElement||document.activeElement===document.body))btn.focus()}}}
// Alle Merken-Knoepfe (Ergebnisse + Gemerkte) auf denselben Stand:
// sonst zeigt eine Karte noch "Merken", obwohl schon gemerkt ist,
// und der Tipp wuerde unerwartet wieder entfernen.
function ytSyncAllSaveBtns(){$$('[data-yt-save]').forEach(b=>{
 const s=ytIsSaved(b.dataset.ytSave);
 b.textContent=s?'♥ Gemerkt':'♥ Merken';
 b.classList.toggle('saved',s);b.setAttribute('aria-pressed',String(s))})}
function ytRenderSaved(){const list=ytSaved(),box=$('#ytSavedList');
 /* 79 (3346): Neu-Rendern (Abgleich/Entfernen) darf den Fokus
    nicht auf body werfen, wenn ein Merk-Knopf der Liste
    fokussiert war - gleicher Knopf bekommt ihn zurueck.
    82 (3648): auch Bild-/Titel-/Link-Knopf derselben Karte,
    nicht nur Merken - Abgleich warf den Fokus sonst auf body. */
 const ae=document.activeElement;
 const focusCard=ae&&box.contains&&box.contains(ae)&&ae.closest?ae.closest('.ytCardItem'):null;
 const focusId=focusCard&&focusCard.dataset?focusCard.dataset.ytId:null;
 const focusRole=ae&&ae.dataset?ae.dataset.ytRole:null;
 const focusSaveId=ae&&ae.dataset&&box.contains&&box.contains(ae)?ae.dataset.ytSave:null;
 box.innerHTML='';
 const wasAll=ytShowAll;
 if(list.length<=4)ytShowAll=false; // 59: sonst klappt die Liste spaeter ungefragt auf
 // 71 (2542): faellt „Alle“ von selbst weg (<=4 gemerkt), darf
 // kein toter Zurueck-Eintrag fuer die Ebene bleiben.
 if(wasAll&&!ytShowAll&&backReady&&!applyingBack
  &&backStack[backIdx]&&backStack[backIdx].all
  &&currentView==='hubView')setTimeout(closeAllLayer,0);
 const cnt=$('#ytSavedCount');if(cnt)cnt.textContent=list.length?'('+list.length+')':'';
 const all=$('#ytAllBtn');all.hidden=list.length<=4;
 all.textContent=ytShowAll?'Weniger anzeigen ‹':'Alle ansehen ›';
 all.setAttribute('aria-expanded',String(ytShowAll));
 if(!list.length){box.innerHTML='<p class="hint ytEmpty">Noch keine gemerkten Videos. Link oben einfügen, ansehen und ♥ Merken tippen.</p>';ytSyncAllSaveBtns();
  if(focusSaveId||focusId)$('#ytSavedHead').focus();return} // 79 (3346) + 81 (3545): Kopf statt Link-Feld
 (ytShowAll?list:list.slice(0,4)).forEach(it=>box.appendChild(ytCard(it,{saved:true,play:true}))); // 57: Tipp spielt direkt
 ytSyncAllSaveBtns();
 if(focusId&&focusRole){ // 82 (3648): gleicher Knopf derselben Karte
  const card=[...box.children].find(c=>c.dataset&&c.dataset.ytId===focusId);
  const nb=card?[...card.querySelectorAll('button')].find(b=>b.dataset&&b.dataset.ytRole===focusRole):null;
  if(nb)nb.focus();
  else if(!document.activeElement||document.activeElement===document.body
   ||document.activeElement===ae)(all&&!all.hidden?all:$('#ytSavedHead')).focus()}
 else if(focusSaveId){const nb=$$('[data-yt-save]').find(b=>b.dataset.ytSave===focusSaveId&&box.contains(b));
  if(nb)nb.focus();
  else if(!document.activeElement||document.activeElement===document.body
   ||document.activeElement===ae)(all&&!all.hidden?all:$('#ytSavedHead')).focus()}
 // 81 (3545): „Alle ansehen“ versteckt sich (Liste auf <=4
 // geschrumpft), waehrend es fokussiert war - Kopf uebernimmt.
 if(all&&all.hidden&&document.activeElement===all)$('#ytSavedHead').focus()}
function ytWatchFromInput(){const p=ytParseLink($('#ytLinkInput').value);
 if(!p){const q=ytResultsQuery($('#ytLinkInput').value); // 69 (2341)
  if(q){$('#ytSearchInput').value=q;ytOpenSearch(q);ytScroll();return}
  return ytRejectLink($('#ytLinkInput').value)}
 ytLoadChecked(p.id,'','',true,p.start,!!p.explicitStart).then(ok=>{ // 80 (3441)
  // Snapshot 60 (1449): nur behaupten, wenn es wirklich laeuft -
  // ein pausierter lokaler Embed bleibt pausiert (Tipp ins Video).
  if(ok&&ytPlayingId===p.id&&!ytMiniPaused&&!ytMiniUnknown) // 73: unbekannt != laeuft
   toast('Video läuft in Flivanto – Reiterwechsel geht, Live stoppt.')} )}
function ytInit(){
 // Snapshot 58 (1242): im Konto bestaetigt gemerkte Videos waren
 // schon geprueft (offline wieder merken geht), localOnly nicht.
 ytSaved().forEach(x=>{if(!x.localOnly)ytCheckedIds.add(x.id)});
 const cats=$('#ytCats');
 YT_CATS.forEach(([label,q])=>{const b=document.createElement('button');
  b.className='ytPill';b.textContent=label;b.dataset.q=q;
  b.title='„'+q+'“ in Flivanto suchen';
  b.setAttribute('aria-pressed','false');
  b.onclick=()=>{ytSyncPills(q);
   $('#ytSearchInput').value=q;ytOpenSearch(q)};cats.appendChild(b)});
 $('#ytWatchBtn').onclick=ytWatchFromInput;
 $('#ytLinkInput').addEventListener('keydown',e=>{if(e.key==='Enter')ytWatchFromInput()});
 // Snapshot 58 (1250): nur der eingefuegte Text selbst startet -
 // vorher konnte alter Feldinhalt + Einfuegen das falsche (alte)
 // Video abspielen, und ein noch zu bearbeitendes Einfuegen wurde
 // sofort als ungueltig abgelehnt. Ungueltig meldet erst Ansehen.
 /* 82 (3644): Auto-Start nach Einfuegen nur, wenn dazwischen
    kein Stopp/Live kam, der Nutzer das Feld nicht editiert
    und die Ansicht nicht gewechselt hat - sonst startete das
    Video im Live bzw. ueberschrieb den eigenen Text. Der Link
    steht dann bereit im Feld, „Ansehen“ startet manuell. */
 let ytPasteSeq=0;
 $('#ytLinkInput').addEventListener('input',e=>{
  if(!e||e.inputType!=='insertFromPaste')ytPasteSeq++});
 $('#ytLinkInput').addEventListener('paste',e=>{
  const pasted=((e.clipboardData&&e.clipboardData.getData('text'))||'').trim();
  if(pasted&&(ytParseLink(pasted)||ytResultsQuery(pasted))){
   const gen=ytStopGen,seq=++ytPasteSeq,view=currentView;
   setTimeout(()=>{if(seq!==ytPasteSeq)return; // editiert/neuer Paste
    $('#ytLinkInput').value=pasted;
    if(gen!==ytStopGen||view!==currentView)
     return toast('Link steht oben – „Ansehen“ tippen zum Starten in Flivanto.');
    ytWatchFromInput()},50)}}); // 69
 $('#ytPasteBtn').onclick=async()=>{
  const gen=ytStopGen,view=currentView,before=$('#ytLinkInput').value;
  try{const t=await navigator.clipboard.readText();
   if(!t)return toast('Zwischenablage ist leer.');
   if($('#ytLinkInput').value!==before)
    return toast('Feld wurde geändert – Zwischenablage nicht eingefügt.');
   $('#ytLinkInput').value=t.trim();
   if(gen!==ytStopGen||view!==currentView)
    return toast('Link steht oben – „Ansehen“ tippen zum Starten in Flivanto.');
   ytWatchFromInput()}
  catch(e){if(currentView===view)$('#ytLinkInput').focus(); // 85 (3949)
   toast('Einfügen geht hier nicht automatisch – bitte ins Feld tippen und einfügen.')}};
 $('#ytNoticeClose').onclick=e=>{ // 71 (2546): Suche-Hinweis schliessen verbraucht seine Ebene
  const box=$('#ytResults');const wasRes=ytResOpen;
  if(ytResOpen&&box&&!box.children.length)closeResLayer();
  ytNotice('');
  // 78 (3248): Fokus nicht auf body fallen lassen (Knopf ist weg).
  // 81 (3545): Knopf statt Eingabefeld (kein Tastatur-Popup).
  if(document.activeElement===e.currentTarget)
   (wasRes?$('#ytSearchBtn'):$('#ytWatchBtn')).focus()};
 $('#ytBigPlay').onclick=ytPlay;
 $('#ytSaveBtn').onclick=()=>{if(!ytCurrent)return toast('Erst einen YouTube-Link ansehen.');
  ytToggleSave(ytCurrent)};
 $('#ytShareBtn').onclick=()=>ytCurrent&&ytShare(ytCurrent.id,ytCurrent.title,ytCurrent.start);
 $('#ytSearchBtn').onclick=()=>ytOpenSearch($('#ytSearchInput').value);
 $('#ytSearchInput').addEventListener('keydown',e=>{if(e.key==='Enter')ytOpenSearch(e.target.value)});
 $('#ytSearchInput').addEventListener('input',e=>{
  /* 84 (3844): Tippen aktiviert keine Kategorie (ohne
     Suche/Schluessel waere „aktiv“ erfunden) - es nimmt
     die aktive nur weg, wenn der Text nicht mehr passt. */
  const key=ytSearchKey(e.target.value.trim());
  $$('.ytPill').forEach(x=>{if(x.classList.contains('active')
   &&ytSearchKey(x.dataset.q)!==key){x.classList.remove('active');
   x.setAttribute('aria-pressed','false')}})});
 $('#ytAllBtn').onclick=()=>{ // 71 (2542): „Alle“ ist eine Ebene, „Weniger“ verbraucht sie
  if(ytShowAll){closeAllLayer();return}
  ytShowAll=true;ytRenderSaved();
  backPush({view:'hubView',res:ytResOpen,all:true,q:''})};
 const ev=$('#editVideo');if(ev)ev.addEventListener('play',ytPauseForOwnMedia); // 68 (2243)
 ytRenderSaved();ytRenderRecent();
 try{const last=JSON.parse(localStorage.getItem('flivantoYoutubeCurrent')||'null');
  if(last&&/^[A-Za-z0-9_-]{11}$/.test(last.id||'')){
   ytCurrentChecked=false; // erst Server-Pruefung, dann Abspielen
   ytCurrent={id:last.id,title:ytCleanMeta(last.title,200), // 83 (3748)
    author:ytCleanMeta(last.author,120),
    start:Number.isFinite(+last.start)?Math.min(Math.max(0,Math.floor(+last.start)),86400):0}; // 67: ganzzahlig
   $('#ytLinkInput').value=ytCanonical(last.id,ytCurrent.start);ytShowThumb();ytShowMeta()}}catch(e){}
 ytSyncPlayUi();
 // Shell hat mit dem Mini-Player uebernommen (Reiterwechsel, Seite
 // bleibt geladen): lokaler Player pausiert, kein doppelter Ton.
 // Nur echte Shell-Nachrichten (gleiche Herkunft, Absender=Parent).
 addEventListener('message',e=>{
  if(parent===window||e.origin!==location.origin||e.source!==parent)return;
  const type=e.data&&e.data.type,id=e.data&&e.data.videoId;
  if(type==='flivanto:yt-pause'||type==='flivanto:yt-mini'||type==='flivanto:yt-takeover')
   ytMiniAck(id);
  else if(type==='flivanto:yt-stopped'||type==='flivanto:yt-mini-closed')
   ytMiniStopped(id,e.data&&e.data.reason);
  // Snapshot 55 (KI5): Live anschauen (Shell) beendet YouTube auch
  // hier - inklusive lokalem Fallback-Embed, den die Shell sonst
  // nicht stoppen koennte (Ton liefe im Live weiter).
  else if(type==='flivanto:yt-stop'||type==='flivanto:open-live'||type==='flivanto:live-open')
   stopYoutube('live');
  else if(type==='flivanto:yt-state')ytMiniStateFromShell(e.data)});
 // Snapshot 51 (KI6): Laeuft der Mini-Player schon (Rueckkehr in
 // den YT-Reiter)? Shell antwortet mit yt-state/yt-stopped, dann
 // stimmen Stopp-Knopf und Hinweis wieder. Kein Autoplay hier.
 if(parent!==window)
  try{parent.postMessage({type:'flivanto:yt-query'},location.origin)}catch(e){}
 const stopBtn=$('#ytStopBtn');
 if(stopBtn)stopBtn.onclick=()=>{const hadFocus=document.activeElement===stopBtn;
  stopYoutube('stop');toast('YouTube gestoppt. Rotes Play-Zeichen startet wieder.');
  // 78 (3248): Stopp-Knopf versteckt sich selbst - Fokus ans
  // rote Play-Zeichen statt auf body (Tastatur/Screenreader).
  if(hadFocus)$('#ytBigPlay').focus()};
 // Snapshot 58 (1246): nach Offline/Rueckkehr Abgleich + Mini-
 // Zustand auffrischen (gedrosselt), statt bis Reload veraltet.
 const refresh=()=>{if(Date.now()-ytSyncAt>15000)ytSyncSaved();
  if(parent!==window)try{parent.postMessage({type:'flivanto:yt-query'},location.origin)}catch(e){}};
 addEventListener('online',refresh);
 document.addEventListener('visibilitychange',()=>{
  if(document.visibilityState==='visible')refresh()});
 ytSyncSaved()}
let ytSyncRunning=false,ytSyncQueued=false,ytSyncTimer=null;
async function ytSyncSaved(retry){
 // 67 (2148): Abgleich geht nicht mehr verloren. Vorher: war beim
 // Retry (1,2 s) Merken noch busy, kam nie ein weiterer Versuch;
 // zwei parallele Abgleiche konnten sich gegenseitig ueberholen.
 // Jetzt: einer laeuft, weitere Wuensche stehen in der Queue.
 if(ytSyncRunning){ytSyncQueued=true;return}
 // Snapshot 52 (KI4): laeuft gerade Merken/Entfernen, wuerde der
 // Abgleich dessen frischen Stand mit aelterem Server-Stand loeschen.
 if(ytSaveBusy.size){if(!ytSyncTimer)ytSyncTimer=setTimeout(
   ()=>{ytSyncTimer=null;ytSyncSaved(true)},1200);return}
 ytSyncRunning=true;
 try{await ytSyncSavedInner()}
 finally{ytSyncRunning=false;
  if(ytSyncQueued){ytSyncQueued=false;
   setTimeout(()=>ytSyncSaved(true),300)}}}
async function ytSyncSavedInner(){
 // Snapshot 58 (1246): Generation merken - aendert sich Merken
 // waehrend des Abgleichs, nicht mit altem Server-Stand ueber-
 // schreiben, sondern neu abgleichen.
 const gen=ytSaveGen; // 70 (2448): Drossel erst nach Erfolg, sonst blockiert ein Offline-Fehler den Online-Abgleich
 const noticeGen=ytNotice.gen||0; // 61: neueren Hinweis nicht ueberschreiben
 // Konto-Abgleich: Server ist Wahrheit (anderes Geraet/Moderation).
 // Offline geloeschte Videos werden nachtraeglich im Konto entfernt
 // (sonst kaemen sie beim Abgleich wieder), offline gemerkte
 // (localOnly) werden ins Konto hochgeladen statt nur lokal zu bleiben.
 let d;try{const r=await ytFetch('/api/youtube/saved',{credentials:'same-origin',cache:'no-store',headers:{'x-flivanto-csrf':'1'}});
  d=await r.json().catch(()=>null);
  if(!ytRespOk(r,d)){ // 69 (2348/2349): Sperre stoppt Laufendes,
   if(ytStopForAccount(r,d)){const msg=(d&&typeof d.error==='string'&&d.error)||'Konto gesperrt – YouTube ist gestoppt.';
    if(!$('#ytNoticeText')||$('#ytNoticeText').textContent!==msg)ytNoticeFresh(noticeGen,msg,'err')}
   return}}catch(e){return}
 if(!d||!Array.isArray(d.saved))return;
 // 69 (2348): kaputter Eintrag in der Konto-Liste darf die
 // lokale Merkliste nicht still leeren - Abgleich abbrechen.
 if(d.saved.some(x=>!x||!/^[A-Za-z0-9_-]{11}$/.test(x.video_id||'')))return;
 ytSyncAt=Date.now(); // 70 (2448)
 if(gen!==ytSaveGen||ytSaveBusy.size){setTimeout(()=>ytSyncSaved(true),600);return}
 const pending=new Set(ytPendingDeletes());
 for(const id of pending){
  // Snapshot 60 (1445): Wurde waehrend des Abgleichs etwas
  // gemerkt/entfernt (z. B. genau dieses Video frisch wieder
  // gemerkt), kein altes Pending-Delete mehr ausfuehren - es
  // wuerde das frisch Gemerkte im Konto loeschen und der naechste
  // Abgleich naehme es auch hier weg. Stattdessen neu abgleichen.
  if(gen!==ytSaveGen||ytSaveBusy.size){setTimeout(()=>ytSyncSaved(true),600);return}
  try{const r=await ytFetch('/api/youtube/saved?video_id='+id,
   {method:'DELETE',credentials:'same-origin',headers:{'x-flivanto-csrf':'1'}});
  const j=await r.json().catch(()=>({}));
  // 69 (2349): Sperre mitten im Abgleich - Laufendes stoppt,
  // Abgleich bricht ab statt mit weiteren Konto-Aufrufen und
  // altem Stand weiterzumachen (Pending-Delete bleibt stehen).
  if(ytStopForAccount(r,j))return;
  if(ytRespOk(r,j)&&j.deleted!==false)ytSetPendingDelete(id,false)}catch(e){} // 70 (2448)
  // Snapshot 61 (1545): Rennen WAEHREND des Deletes - wurde genau
  // dieses Video frisch wieder gemerkt, waehrend das Delete schon
  // unterwegs war, hat das Delete es im Konto entfernt (das
  // Merken-POST war frueher da). Lokal gemerkt = Wahrheit hier:
  // wieder ins Konto legen, sonst naehme der naechste Abgleich
  // es auch lokal weg. Scheitert das, bleibt es als localOnly
  // fuer den naechsten Abgleich stehen statt still zu fehlen.
  if(ytSaved().some(x=>x.id===id)){
   let restored=false,accountStop=false;
   try{const r=await ytFetch('/api/youtube/saved',{method:'POST',credentials:'same-origin',
     headers:{'content-type':'application/json','x-flivanto-csrf':'1'},
     body:JSON.stringify({video_id:id})});
    const j=await r.json().catch(()=>({}));
    if(ytRespOk(r,j)&&(!j.video_id||j.video_id===id))restored=true; // 69
    else if(ytModerationBlocked(r,j))ytBlocked(id);
    else accountStop=ytStopForAccount(r,j)}catch(e){} // 68 (2249), 69 (2349)
   // 80 (3443): Sperre beim Wiederherstellen - als localOnly
   // behalten (sonst naehme der naechste Abgleich es weg, weil
   // die Konto-Kopie schon geloescht ist) und abbrechen statt
   // weitere Konto-Aufrufe zu machen.
   if(accountStop){if(ytSaved().some(x=>x.id===id)){
     ytStore(ytSaved().map(x=>x.id===id?{...x,localOnly:true}:x));ytRenderSaved()}
    return}
   if(!restored&&ytSaved().some(x=>x.id===id)){
    ytStore(ytSaved().map(x=>x.id===id?{...x,localOnly:true}:x));ytRenderSaved()}
   // Wurde es waehrend des Wiederherstellens erneut entfernt,
   // darf die Konto-Kopie nicht als Wiederkehr enden.
   if(restored&&!ytSaved().some(x=>x.id===id)){
    ytSetPendingDelete(id,true);setTimeout(()=>ytSyncSaved(true),600);return}
   if(gen!==ytSaveGen||ytSaveBusy.size){setTimeout(()=>ytSyncSaved(true),600);return}}}
 // Snapshot 55 (KI5): lokal gemerkte Startzeit (t=) beim Abgleich
 // nicht verlieren - der Server speichert nur die Video-ID.
 // Snapshot 61 (1545): auch lokalen Titel/Kanal behalten, wenn
 // der Server keinen liefert - sonst steht nach dem Abgleich
 // nur noch der Platzhalter „YouTube-Video“ auf der Karte.
 const localMeta=new Map(ytSaved().map(x=>[x.id,x]));
 const seenSrv=new Set();
 const server=d.saved
  .filter(x=>x&&/^[A-Za-z0-9_-]{11}$/.test(x.video_id||'')
   &&!ytBlockedIds.has(x.video_id) // 66 (2048): kein Wiederkommen per Abgleich
   &&!seenSrv.has(x.video_id)&&seenSrv.add(x.video_id))
  .map(x=>({id:x.video_id,
   title:ytCleanMeta(x.title,200)||ytCleanMeta((localMeta.get(x.video_id)||{}).title,200), // 83 (3748)
   author:ytCleanMeta(x.author,120)||ytCleanMeta((localMeta.get(x.video_id)||{}).author,120),
   start:(localMeta.get(x.video_id)||{}).start||0,
   at:typeof x.created_at==='string'?x.created_at:''}))
  .filter(x=>!pending.has(x.id));
 const serverIds=new Set(server.map(x=>x.id));
 const localOnly=[];
 for(const x of ytSaved().filter(v=>v.localOnly&&!serverIds.has(v.id)&&!pending.has(v.id))){
  // Snapshot 61 (1545): wie bei den Pending-Deletes - wurde
  // waehrend des Abgleichs etwas gemerkt/entfernt, kein Upload
  // mehr aus dem alten Stand (ein gerade entferntes Video kaeme
  // sonst ins Konto zurueck), sondern neu abgleichen.
  if(gen!==ytSaveGen||ytSaveBusy.size){setTimeout(()=>ytSyncSaved(true),600);return}
  try{const r=await ytFetch('/api/youtube/saved',{method:'POST',credentials:'same-origin',
    headers:{'content-type':'application/json','x-flivanto-csrf':'1'},
    body:JSON.stringify({video_id:x.id})});
   const j=await r.json().catch(()=>({}));
   if(ytRespOk(r,j)&&(!j.video_id||j.video_id===x.id)&&!ytSaved().some(v=>v.id===x.id)){ // 69
    // Waehrend des Uploads entfernt: Konto-Kopie muss wieder
    // raus (Pending-Delete + Neu-Abgleich), nicht wiederkommen.
    ytSetPendingDelete(x.id,true);setTimeout(()=>ytSyncSaved(true),600);return}
   if(ytRespOk(r,j)&&(!j.video_id||j.video_id===x.id)){
    server.unshift({id:x.id,title:ytCleanMeta(j.title,200)||ytCleanMeta(x.title,200),author:ytCleanMeta(j.author,120)||ytCleanMeta(x.author,120),start:x.start||0,at:x.at||new Date().toISOString()})} // 83 (3748)
   else if(r.status===409){localOnly.push(x);
    if((ytNotice.gen||0)===noticeGen)ytNotice('Merkliste im Konto ist voll (200). Offline gemerktes Video bleibt auf diesem Gerät – bitte erst gemerkte Videos entfernen.','info')}
   else if(ytModerationBlocked(r,j))ytBlocked(x.id); // 59/68: nur moderiert = raus + Stopp
   // 80 (3443): Konto-Sperre = Abgleich sofort abbrechen statt
   // jedes weitere localOnly-Video noch ans Konto zu schicken.
   // Lokale Liste bleibt unveraendert (localOnly) stehen.
   else if(ytStopForAccount(r,j))return;
   else localOnly.push(x)
  }catch(e){localOnly.push(x)}}
 if(gen!==ytSaveGen||ytSaveBusy.size){setTimeout(()=>ytSyncSaved(true),600);return}
 server.forEach(x=>ytCheckedIds.add(x.id));
 const pendingNow=new Set(ytPendingDeletes());
 ytStore([...localOnly,...server.filter(x=>!pendingNow.has(x.id))]
  .filter(x=>!ytBlockedIds.has(x.id))); // 66 (2048)
 ytRenderSaved();ytSyncSaveBtn()}

/* ---------- Verdrahtung ---------- */
function openLive(){/* Snapshot 57: nur in die Live-Lobby wechseln stoppt
   YouTube nicht; erst Live anschauen/selbst starten meldet den Stopp
   an die Shell. Standalone endet der lokale Embed durch den Wechsel. */
 stopCamera(true);document.dispatchEvent(new CustomEvent('flivanto:open-live'));
 if(parent!==window)parent.postMessage('flivanto:open-live',location.origin);else location.href='../live/index.html'}
$('#liveBigBtn').onclick=openLive;
$('#newVideoBtn').onclick=startCamera;
$('#draftsCamBtn').onclick=()=>{if(state.recorder&&state.recorder.state==='recording')return toast('Aufnahme läuft – Entwürfe danach.');stopCamera();listDrafts()};
$('#recordBtn').onclick=record;
$('#stopCamBtn').onclick=()=>{const wasRec=state.recorder&&state.recorder.state==='recording';stopCamera(true);show('hubView');if(wasRec)toast('Aufnahme verworfen.')};
$('#flipBtn').onclick=()=>{if(state.camStarting)return toast('Kamera startet schon …');
 if(state.recorder&&state.recorder.state==='recording')return toast('Aufnahme läuft – Kamerawechsel geht danach.');
 state.facing=state.facing==='user'?'environment':'user';startCamera(true)};
$('#flashBtn').onclick=async()=>{if(!state.stream)return toast('Erst Kamera starten.');
 const t=state.stream.getVideoTracks()[0];
 const caps=t&&t.getCapabilities?t.getCapabilities():{};
 if(!caps.torch)return toast('Blitz/Taschenlampe kann dieses Gerät hier nicht.');
 /* 87 (4187): kein Fake-Erfolg - Zustand nach dem Umschalten
    vom Geraet zuruecklesen und nur den ehrlich zeigen. */
 const want=!t.getSettings().torch;
 try{await t.applyConstraints({advanced:[{torch:want}]})}
 catch(e){syncFlashBtn(!!t.getSettings().torch);return toast('Blitz geht gerade nicht.')}
 const now=t.getSettings().torch;
 if(typeof now==='boolean'){syncFlashBtn(now);
  toast(now?'Blitz/Taschenlampe an.':want?'Blitz geht hier nicht an – Gerät meldet aus.':'Blitz/Taschenlampe aus.')}
 else{syncFlashBtn(null);toast('Blitz umgeschaltet – Gerät meldet keinen Zustand.')}};
$('#timerBtn').onclick=e=>{state.timer=state.timer===0?3:state.timer===3?10:0;
 const b=e.currentTarget; /* 87 (4187): Timer am Symbol sichtbar */
 b.textContent=state.timer?'⏱'+state.timer:'⏱';
 b.setAttribute('aria-pressed',String(!!state.timer));
 b.setAttribute('aria-label',state.timer?'Timer: '+state.timer+' Sekunden':'Timer aus');
 b.classList.toggle('active',!!state.timer);
 toast(state.timer?'Timer: '+state.timer+' Sek.':'Timer aus')};
$('#speedBtn').onclick=e=>{state.speed=state.speed>=2?.5:state.speed*2;e.currentTarget.textContent=state.speed+'×';
 const v=$('#editVideo');if(v)v.playbackRate=state.speed;toast('Geschwindigkeit '+state.speed+'× (Wiedergabe/Schnitt)')};
/* 86 (4096): Kein Upload, keine Beispielvideos - eine ins Fenster
   gezogene Datei oeffnet/laedt nichts (Browser wuerde sonst zur
   Datei navigieren); Text-/Link-Drop ins Feld bleibt moeglich.
   Sound fuer die eigene Aufnahme bleibt lokal auf dem Geraet. */
addEventListener('dragover',e=>{
 if(e.dataTransfer&&[...(e.dataTransfer.types||[])].includes('Files')){
  e.preventDefault();e.dataTransfer.dropEffect='none'}});
addEventListener('drop',e=>{
 if(e.dataTransfer&&e.dataTransfer.files&&e.dataTransfer.files.length){
  e.preventDefault();
  toast('Kein Upload in Flivanto – YouTube-Link oben einfügen, er öffnet sich hier.')}});
/* 90 (4492): auch eine eingefuegte Datei (Strg+V) laedt nichts
   hoch und oeffnet nichts - Text-/Link-Einfuegen bleibt. */
addEventListener('paste',e=>{
 if(e.clipboardData&&e.clipboardData.files&&e.clipboardData.files.length){
  e.preventDefault();
  toast('Kein Upload in Flivanto – YouTube-Link oben einfügen, er öffnet sich hier.')}});
$('#soundBtn').onclick=()=>{const i=document.createElement('input');i.type='file';
 i.accept='audio/*,.mp3,.m4a,.aac,.ogg,.oga,.wav,.flac,.opus,.weba';
 i.onchange=()=>{const f=i.files[0]||null;
  // Kein Video-Upload: auch Dateien ohne MIME-Typ (manche Geraete)
  // nur mit echter Sound-Endung annehmen, sonst ehrlich ablehnen.
  // 69 (2345): Video-Container-Endung gewinnt auch gegen einen
  // Audio-MIME-Typ (umbenannte Videodatei) - kein Video-Upload.
  const okAudio=f&&!/\.(mp4|webm|mov|mkv|avi|m4v|3gp|3g2|flv|wmv|mpg|mpeg|ts|m2ts|mts|ogv|rm|rmvb|asf|vob|divx)$/i.test(f.name||'')
   &&((f.type&&f.type.startsWith('audio/'))
   ||(!f.type&&/\.(mp3|m4a|aac|ogg|oga|wav|flac|opus|weba)$/i.test(f.name||'')));
  if(f&&!okAudio){state.soundFile=null;
   toast('Nur Sound geht hier – kein Video-Upload in Flivanto. YouTube-Link im Erstellen-Bereich einfügen.');return}
  state.soundFile=f;toast(state.soundFile?'Sound gewählt: '+state.soundFile.name:'Kein Sound gewählt');
};i.click()};
$$('#durationChips .chip').forEach(c=>c.onclick=()=>{if(state.recorder&&state.recorder.state==='recording')return toast('Aufnahme läuft – Dauerwechsel geht danach.');
 $$('#durationChips .chip').forEach(x=>x.classList.remove('active'));
 c.classList.add('active');state.duration=c.dataset.dur==='photo'||c.dataset.dur==='text'?c.dataset.dur:+c.dataset.dur});
$$('.tool').forEach(b=>b.onclick=()=>{const t=b.dataset.tool;
 if(t==='photo'){$$('#durationChips .chip').forEach(x=>x.classList.toggle('active',x.dataset.dur==='photo'));
  state.duration='photo';startCamera()}
 if(t==='text'){state.draftId=null;setBlob(null,'text');openEdit();$('#textInput').focus()}
 if(t==='autocut'){if(state.blob)openEdit();
  else{toast('Erst ein Video aufnehmen – Schnitt danach hier.');startCamera()}}
 if(t==='subs'){if(state.blob){openEdit();$('#subsInput').focus()}
  else{toast('Erst ein Video aufnehmen – Untertitel danach hier.');startCamera()}}});
$('#saveDraftBtn').onclick=saveDraft;
$('#downloadBtn').onclick=()=>{if(!state.blob)return toast('Text-Entwurf: nichts zum Herunterladen – Entwurf speichern.');
 const a=document.createElement('a');a.href=state.blobUrl;a.download=String(state.fileName||'flivanto').split(/[\\/]/).pop();a.click()};
$('#backHubBtn').onclick=()=>backOne(()=>show('hubView'));$('#draftsBtn').onclick=listDrafts;
$('#draftsBackBtn').onclick=()=>backOne(()=>show('hubView')); // 71 (2543): genau eine Ebene zurueck
ytInit();
window.FlivantoCreate={startCamera,stopCamera,show,
 back:{one:backOne,idx:()=>backIdx,stack:()=>backStack.map(d=>({...d})),view:()=>currentView},
 youtube:{idFromLink:ytIdFromLink,parseLink:ytParseLink,load:ytLoadChecked,play:ytPlay,pause:ytPauseLocal,stop:stopYoutube,saved:ytSaved,search:ytOpenSearch,playingId:()=>ytPlayingId,parseDeepLink:ytParseDeepLink,openDeepLink:ytOpenDeepLink}};
function applyHash(fromHashChange){let h=location.hash.slice(1);
 if(backInitialHash!==null){h=backInitialHash;backInitialHash=null}
 if(!h&&!fromHashChange){try{h=localStorage.getItem('flivantoCreateIntent')||'';localStorage.removeItem('flivantoCreateIntent')}catch(e){}}
 const hLow=h.toLowerCase(); // 86 (4099): Schreibweise egal
 /* 86 (4099): Hashchange legt selbst einen Eintrag - Kamera/
    Entwuerfe ersetzen ihn (backReplaceNext), sonst waere der
    erste Zurueck-Druck tot und der zweite ginge zu weit. */
 if(hLow==='camera'){if(fromHashChange)backReplaceNext=true;startCamera();
  backReplaceNext=false}
 else if(hLow==='drafts'){if(fromHashChange)backReplaceNext=true;listDrafts();
  backReplaceNext=false}
 else if(hLow==='edit'&&(state.blob||state.kind))openEdit();
 else if(hLow==='live')openLive();
 else if(hLow==='youtube'){
  /* 71 (2548): YT-Reiter aus einer Unteransicht = zum YT-Start.
     Der Anker-Eintrag der Shell wird zur Basis; darunter liegende
     eigene Eintraege bleiben ehrlich im Verlauf (Zurueck geht
     dann sichtbar dorthin, danach zur Basis, dann Shell). */
  ytOpenArea()}
 else if(/^youtube(?![A-Za-z0-9])/i.test(h)){
  /* 77 (3141): Profil-YouTube-Link #youtube&v=/&link= (oder
     ungueltige YT-Parameter): YT-Bereich oeffnen, streng
     parsen, Video nach Server-Pruefung in Flivanto spielen
     bzw. ehrliche Meldung im YT-Bereich. Kein eigener
     Verlaufseintrag, Hash wird nicht umgeschrieben (keine
     Schleife), Zurueck geht genau eins zurueck. */
  ytOpenDeepLink(h)}
 else if(fromHashChange&&!h){
  /* 71 (2544): Zurueck ueber den #youtube-Anker-Eintrag am
     YT-Start ohne Unteransicht: nicht auf dem Hub stehen
     bleiben (toter Druck), sondern einen echten Schritt in
     den Shell-Verlauf weiter. Mit Unteransicht schliesst
     dieser Druck nur sie. Mini-Player laeuft weiter. */
  if(backIdx>0||currentView!=='hubView'||ytResOpen||ytShowAll)
   backOne(()=>{stopCameraForNav();rawShow('hubView')});
  else{stopCameraForNav();suppressHashUntil=Date.now()+400;
   try{history.back()}catch(e){}}}
 else{stopCameraForNav();show('hubView')}}
addEventListener('hashchange',()=>{
 if(Date.now()<suppressHashUntil)return; // eigener Eintrag, popstate regelt
 applyHash(true)});
backInit();applyHash();
