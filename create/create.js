'use strict';
/* Flivanto Erstellen – neu gebaut. Eigener Stil, keine fremden Marken/Bilder.
   Snapshot 28 (Hats): keine Video-Datei-Auswahl mehr, stattdessen
   YouTube (Link einfuegen, offiziell per youtube-nocookie einbetten,
   merken/teilen, Suche/Kategorien ehrlich extern ohne API-Schluessel).
   Eigene Aufnahmen/Entwuerfe bleiben lokal (IndexedDB). */
const $=s=>document.querySelector(s), $$=s=>[...document.querySelectorAll(s)];
const FILTERS=[
 ['original','Original','none'],['schoenheit','Schönheit','brightness(1.08) contrast(1.03) saturate(1.12)'],
 ['glatt','Glatt','brightness(1.1) saturate(1.05) blur(.4px)'],['warm','Warm','sepia(.35) saturate(1.25) brightness(1.05)'],
 ['kalt','Kalt','hue-rotate(18deg) saturate(1.1) brightness(1.04)'],['vintage','Vintage','sepia(.6) contrast(.92) brightness(1.02)'],
 ['sw','Schwarz-Weiß','grayscale(1) contrast(1.1)'],['neon','Neon','saturate(1.9) contrast(1.2) hue-rotate(-12deg)'],
 ['rosa','Rosa','hue-rotate(-18deg) saturate(1.35) brightness(1.07)'],['blau','Blau','hue-rotate(28deg) saturate(1.3)'],
 ['gold','Gold','sepia(.5) saturate(1.6) brightness(1.08)'],['feuer','Feuer','sepia(.45) hue-rotate(-22deg) saturate(1.8)'],
 ['herz','Herz','saturate(1.45) brightness(1.08)'],['sterne','Sterne','brightness(1.12) contrast(1.12) saturate(1.2)'],
 ['glitzer','Glitzer','brightness(1.16) saturate(1.35) contrast(1.06)'],['regenbogen','Regenbogen','hue-rotate(45deg) saturate(1.7)'],
 ['nacht','Nacht','brightness(.82) contrast(1.18) saturate(1.1) hue-rotate(12deg)'],
 ['sonnenuntergang','Sonnenuntergang','sepia(.4) hue-rotate(-16deg) saturate(1.55) brightness(1.04)'],
 ['party','Party','saturate(1.8) contrast(1.15) hue-rotate(20deg)'],['comic','Comic','contrast(1.35) saturate(1.7)'],
 ['anime','Anime','brightness(1.13) saturate(1.55) contrast(1.08)'],['retro','Retro','sepia(.45) contrast(.95) saturate(1.15)'],
 ['film','Film','contrast(1.12) saturate(.88) brightness(.98)'],['weich','Weichzeichner','blur(1.2px) brightness(1.06)'],
 ['schaerfe','Schärfe','contrast(1.28) saturate(1.12)'],['kontrast','Kontrast','contrast(1.45)'],
 ['saettigung','Sättigung','saturate(2)']];
const EFFECTS=[['none','Ohne',''],['hearts','💗 Herzen','💗'],['stars','⭐ Sterne','⭐'],['confetti','🎉 Konfetti','🎉'],['fire','🔥 Feuer','🔥'],['snow','❄️ Schnee','❄️'],['bubbles','🫧 Blasen','🫧'],['notes','🎵 Musik','🎵']];
let state={effect:localStorage.getItem('flivantoEffect')||'none',filter:localStorage.getItem('flivantoFilter')||'original',stream:null,facing:'user',duration:60,speed:1,timer:0,
 recorder:null,chunks:[],blob:null,blobUrl:null,kind:null,draftId:null,fileName:'flivanto-video.webm',recStarted:0,recTimer:null,soundFile:null,timerIv:null,discardRec:false,afterSound:null,camGen:0,camStarting:false};
function toast(m){const t=$('#toast');t.textContent=m;t.hidden=false;clearTimeout(t._h);t._h=setTimeout(()=>t.hidden=true,3400)}
function show(id){['hubView','cameraView','editView','draftsView'].forEach(v=>$('#'+v).hidden=v!==id);
 if(id!=='hubView'&&typeof stopYoutube==='function')stopYoutube();
 if(id!=='editView'){const ev=$('#editVideo');if(ev)ev.pause()}
 }
function filterCss(){return (FILTERS.find(f=>f[0]===state.filter)||FILTERS[0])[2]}
function applyFilter(){const css=filterCss();['#camVideo','#editVideo','#editImg'].forEach(s=>{const e=$(s);if(e)e.style.filter=css});
 $$('.filter').forEach(b=>b.classList.toggle('active',b.dataset.f===state.filter))}
function applyEffect(){const e=EFFECTS.find(x=>x[0]===state.effect)||EFFECTS[0];
 ['#fxLayer','#fxLayerEdit'].forEach(s=>{const l=$(s);if(!l)return;l.innerHTML='';
  if(e[2])for(let i=0;i<18;i++){const sp=document.createElement('span');sp.textContent=e[2];
   sp.style.left=(i*53%96)+'%';sp.style.animationDelay=(i%9*.35)+'s';sp.style.fontSize=(20+i%4*8)+'px';l.appendChild(sp)}});
 $$('.effect').forEach(b=>b.classList.toggle('active',b.dataset.e===state.effect))}
function buildEffects(){['#effectBar','#effectBarCam','#effectBarEdit'].forEach(sel=>{const bar=$(sel);if(!bar)return;bar.innerHTML='';
 EFFECTS.forEach(([id,name])=>{const b=document.createElement('button');b.className='filter effect';b.dataset.e=id;b.textContent=name;
  b.onclick=()=>{state.effect=id;localStorage.setItem('flivantoEffect',id);applyEffect();toast('Effekt: '+name)};bar.appendChild(b)})});applyEffect()}
function buildFilters(){['#filterBar','#filterBarCam','#filterBarEdit'].forEach(sel=>{const bar=$(sel);bar.innerHTML='';
 FILTERS.forEach(([id,name])=>{const b=document.createElement('button');b.className='filter';b.dataset.f=id;
  b.innerHTML='<i style="filter:'+FILTERS.find(f=>f[0]===id)[2]+'"></i>'+name;b.onclick=()=>{state.filter=id;localStorage.setItem('flivantoFilter',id);applyFilter();if(!$('#editView').hidden)adjust()};bar.appendChild(b)})});applyFilter()}

/* ---------- Eigene Gesichtsfilter (face-filters.js) ----------
   Erkennung/Zeichnen nur auf diesem Gerät, keine Gesichtsdaten
   hochladen/speichern. Overlay in der Kamera-Vorschau (object-fit:contain
   wie in create.css – Snapshot 27 KI4: vorher stand hier faelschlich
   'cover', dadurch sass der Filter bei Nicht-9:16-Kameras daneben),
   in Aufnahme und Foto wird der Filter ins Bild eingebaut.
   Snapshot 28: Frontkamera-Vorschau gespiegelt wie ein Spiegel
   (mirror folgt der Kamerawahl, Neigung kehrt sich korrekt um),
   Aufnahme/Foto bleiben ungespiegelt wie andere dich sehen. */
const faceCtrl=window.FlivantoFaceFilters?window.FlivantoFaceFilters.create({
 video:()=>$('#camVideo'),
 surfaces:[{parent:$('#cameraView .stage'),anchor:$('#cameraView .stage'),fit:'contain',mirror:()=>state.facing==='user',
  visible:()=>!!state.stream&&!$('#cameraView').hidden}],
 onChange:(id,f)=>toast(id==='none'?'Gesichtsfilter aus.':'Gesichtsfilter: '+f.name)
}):null;
if(faceCtrl){faceCtrl.buildPicker($('#faceFilterPickerHub'));faceCtrl.buildPicker($('#faceFilterPickerCam'))}
$('#faceBtn').onclick=()=>{const el=$('#faceFilterPickerCam');el.hidden=!el.hidden;
 $('#faceBtn').classList.toggle('active',!el.hidden);
 $('#faceBtn').setAttribute('aria-expanded',String(!el.hidden));
 if(faceCtrl)faceCtrl.refresh()};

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
 if(state.stream&&!force){show('cameraView');if(faceCtrl)faceCtrl.refresh();return}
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
 const v=$('#camVideo');v.srcObject=state.stream;v.hidden=false;
 v.classList.toggle('mirror',state.facing==='user');
 const vt=state.stream.getVideoTracks()[0];if(vt)noCropZoom(vt);
 v.onloadedmetadata=()=>{fitStage(v);camMeta();if(faceCtrl)faceCtrl.refresh()};
 fitStage(v);camMeta();applyFilter();if(faceCtrl)faceCtrl.refresh()}
function stopTracks(){if(state.stream){state.stream.getTracks().forEach(t=>t.stop());state.stream=null}}
function stopCamera(discard){state.camGen++;state.camStarting=false;
 clearInterval(state.timerIv);state.timerIv=null;
 if(discard)state.discardRec=true;
 if(state.recorder&&state.recorder.state!=='inactive')state.recorder.stop();
 else state.discardRec=false;
 stopTracks();
 const v=$('#camVideo');if(v)v.srcObject=null;$('#metaInfo').textContent='Kamera aus'}
document.addEventListener('visibilitychange',()=>{if(document.hidden&&!(state.recorder&&state.recorder.state==='recording'))stopCamera()});
window.addEventListener('pagehide',()=>stopCamera(true));

/* ---------- Aufnahme mit Filter (Canvas) + Ton ---------- */
function record(){if(state.recorder&&state.recorder.state==='recording')return stopRecord();
 if(state.duration==='photo')return takePhoto();
 if(state.duration==='text'){state.draftId=null;setBlob(null,'text');openEdit();return}
 if(!state.stream)return startCamera();
 const begin=()=>{if(!state.stream)return toast('Kamera ist aus – Aufnahme abgebrochen.');
  const v=$('#camVideo'),c=document.createElement('canvas');
  c.width=v.videoWidth||720;c.height=v.videoHeight||1280;const ctx=c.getContext('2d');
  let drawing=true;
  const draw=()=>{if(!drawing||!state.recorder||state.recorder.state==='inactive')return;
   ctx.filter=filterCss();ctx.drawImage(v,0,0,c.width,c.height);
   ctx.filter='none';if(faceCtrl)faceCtrl.draw(ctx,c.width,c.height);
   const fx=(EFFECTS.find(x=>x[0]===state.effect)||[])[2];
   if(fx){ctx.filter='none';ctx.font=`${Math.round(c.width/12)}px system-ui`;
    for(let i=0;i<14;i++){const x=(i*53%96)/100*c.width,y=c.height-((Date.now()/14+i*173)%(c.height+120));
     ctx.fillText(fx,x,y)}}
   const txt=$('#overlayText').textContent;if(txt){ctx.filter='none';ctx.fillStyle='#fff';ctx.textAlign='center';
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
 const ctx=c.getContext('2d');ctx.filter=filterCss();ctx.drawImage(v,0,0,c.width,c.height);
 ctx.filter='none';if(faceCtrl)faceCtrl.draw(ctx,c.width,c.height);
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
 $('#editOverlay').textContent=$('#textInput').value||$('#overlayText').textContent||'';applyFilter();adjust()}
function adjust(){const b=$('#brightRange').value,c=$('#contrastRange').value,s=$('#satRange').value;
 const base=filterCss()==='none'?'':filterCss()+' ';
 ['#editVideo','#editImg'].forEach(sel=>{const e=$(sel);e.style.filter=`${base}brightness(${b}%) contrast(${c}%) saturate(${s}%)`})}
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
  trimStart:$('#trimStart').value,trimEnd:$('#trimEnd').value,effect:state.effect,
  soundName:state.soundFile?state.soundFile.name:'',sound:state.soundFile||null,
  filter:state.filter,faceFilter:faceCtrl?faceCtrl.getFilter():'none',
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
   `<div><b></b><small>${new Date(it.at).toLocaleString('de-DE')} · ${it.blob?(it.blob.size/1048576).toFixed(1)+' MB':'Text'} · nur dieses Gerät${it.faceFilter&&it.faceFilter!=='none'?' · Gesichtsfilter':''}</small></div>`;
  row.querySelector('b').textContent=it.desc||it.name;
  const open=document.createElement('button');open.className='ghost';open.style.width='auto';open.textContent='Öffnen';
  open.onclick=()=>{setBlob(it.blob||null,it.kind,it.name);state.draftId=it.id;state.filter=it.filter||'original';
   state.effect=it.effect||'none';state.soundFile=it.sound||null;
   if(faceCtrl&&it.faceFilter)faceCtrl.setFilter(it.faceFilter);localStorage.setItem('flivantoFilter',state.filter);
   $('#descInput').value=it.desc||'';$('#textInput').value=it.text||'';$('#subsInput').value=it.subs||'';
   $('#trimStart').value=it.trimStart||'0';$('#trimEnd').value=it.trimEnd||'';
   state.speed=it.speed||1;
   $('#brightRange').value=it.bright||100;$('#contrastRange').value=it.contrast||100;$('#satRange').value=it.sat||100;
   applyEffect();openEdit()};
  const del=document.createElement('button');del.className='ghost';del.style.width='auto';del.textContent='Löschen';
  del.onclick=async()=>{if(!confirm('Entwurf wirklich löschen?'))return;const dd=await db();await new Promise(res=>{const tx=dd.transaction('drafts','readwrite');
   tx.objectStore('drafts').delete(it.id);tx.oncomplete=res;tx.onerror=res});if(state.draftId===it.id)state.draftId=null;listDrafts()};
  row.append(open,del);list.appendChild(row)})}

/* ---------- YouTube (Snapshot 28, statt Video-Datei-Auswahl) ----------
   Nur offiziell einbetten (youtube-nocookie), nichts herunterladen.
   Player laedt erst nach Tipp auf Play. Suche/Kategorien ohne
   API-Schluessel ehrlich extern auf YouTube. Karten nur aus echten
   gemerkten/eingefuegten Links, keine erfundenen Zahlen/Titel.
   Backend-Vorschlag steht im KI4-Bericht Snapshot 28. */
const YT_CATS=[['🎵 Musik','Musik'],['🎮 Gaming','Gaming'],['🔴 Live','Live-Streams'],['😄 Comedy','Comedy'],['🎙 Podcasts','Podcasts']];
let ytCurrent=null,ytShowAll=false;
function ytIdFromLink(raw){if(!raw)return null;let t=String(raw).trim();if(!t)return null;
 if(/^[A-Za-z0-9_-]{11}$/.test(t))return t;
 if(/^(www\.|m\.|music\.)?(youtube\.com|youtube-nocookie\.com|youtu\.be)\//i.test(t))t='https://'+t;
 let u;try{u=new URL(t)}catch(e){return null}
 const host=u.hostname.toLowerCase();
 const idOk=id=>/^[A-Za-z0-9_-]{11}$/.test(id||'')?id:null;
 if(host==='youtu.be')return idOk(u.pathname.split('/')[1]);
 if(!/(^|\.)youtube\.com$/.test(host)&&!/(^|\.)youtube-nocookie\.com$/.test(host))return null;
 if(u.pathname==='/watch')return idOk(u.searchParams.get('v'));
 const m=u.pathname.match(/^\/(shorts|live|embed|v)\/([A-Za-z0-9_-]{11})/);
 return m?idOk(m[2]):null}
function ytCanonical(id){return 'https://youtu.be/'+id}
function ytSaved(){try{const l=JSON.parse(localStorage.getItem('flivantoYoutubeSaved')||'[]');
 return Array.isArray(l)?l.filter(x=>x&&/^[A-Za-z0-9_-]{11}$/.test(x.id)):[]}catch(e){return[]}}
function ytStore(l){try{localStorage.setItem('flivantoYoutubeSaved',JSON.stringify(l.slice(0,50)))}catch(e){}}
async function ytFetchTitle(id){try{
  const ctl=window.AbortController?new AbortController():null;
  const to=ctl?setTimeout(()=>ctl.abort(),4000):null;
  const r=await fetch('https://www.youtube.com/oembed?url='+encodeURIComponent(ytCanonical(id))+'&format=json',
   {signal:ctl?ctl.signal:undefined});
  if(to)clearTimeout(to);if(!r.ok)return null;const j=await r.json();
  return {title:j.title||'',author:j.author_name||''}}catch(e){return null}}
function ytShowMeta(){const t=$('#ytTitle'),c=$('#ytChannel');
 if(!ytCurrent){t.hidden=c.hidden=true;$('#ytActions').hidden=true;return}
 t.hidden=false;t.textContent=ytCurrent.title||'YouTube-Video';
 c.hidden=!ytCurrent.author;c.textContent=ytCurrent.author||'';
 $('#ytActions').hidden=false}
async function ytCheck(id){try{const r=await fetch('/api/youtube/check',{method:'POST',credentials:'same-origin',headers:{'content-type':'application/json','x-flivanto-csrf':'1'},body:JSON.stringify({video_id:id})});const j=await r.json().catch(()=>({}));if(!r.ok){ytStore(ytSaved().filter(x=>x.id!==id));ytRenderSaved();toast(j.error||'Dieses Video ist in Flivanto nicht erlaubt.');return false}return true}catch(e){return true}}
async function ytLoadChecked(id,title,author,play){if(!await ytCheck(id)){ytCurrent=null;$('#ytPlayer').innerHTML='';$('#ytBigPlay').hidden=true;ytShowMeta();return}ytLoad(id,title,author);if(play)ytPlay()}
function ytLoad(id,title,author){ytCurrent={id,title:title||'',author:author||''};
 const pl=$('#ytPlayer');pl.innerHTML='';
 const img=document.createElement('img');img.className='ytThumb';
 img.src='https://i.ytimg.com/vi/'+id+'/hqdefault.jpg';img.alt='';
 img.onerror=()=>{img.remove()};pl.appendChild(img);
 $('#ytBigPlay').hidden=false;$('#ytStageHint').hidden=true;ytShowMeta();
 if(!title)ytFetchTitle(id).then(m=>{if(!m){ytCurrent=null;$('#ytPlayer').innerHTML='';$('#ytBigPlay').hidden=true;ytShowMeta();return}if(!ytCurrent||ytCurrent.id!==id)return;
  ytCurrent.title=m.title;ytCurrent.author=m.author;ytShowMeta();
  const l=ytSaved(),e=l.find(x=>x.id===id);
  if(e&&m.title){e.title=m.title;e.author=m.author;ytStore(l);ytRenderSaved()}})}
function ytPlay(){if(!ytCurrent)return toast('Erst einen YouTube-Link einfügen.');
 const pl=$('#ytPlayer');pl.innerHTML='';
 const f=document.createElement('iframe');
 f.src='https://www.youtube-nocookie.com/embed/'+ytCurrent.id+'?rel=0&playsinline=1&autoplay=1';
 f.title=ytCurrent.title||'YouTube-Video';f.loading='lazy';
 f.allow='accelerometer; autoplay; encrypted-media; picture-in-picture; web-share';
 f.allowFullscreen=true;f.referrerPolicy='strict-origin-when-cross-origin';
 pl.appendChild(f);$('#ytBigPlay').hidden=true;$('#ytStageHint').hidden=true}
function stopYoutube(){const pl=$('#ytPlayer');if(pl)pl.innerHTML='';
 const bp=$('#ytBigPlay');if(bp)bp.hidden=false;
 const h=$('#ytStageHint');if(h)h.hidden=!!ytCurrent;
 if(ytCurrent)ytLoad(ytCurrent.id,ytCurrent.title,ytCurrent.author)}
async function ytShare(id,title){const url=ytCanonical(id);
 if(navigator.share){try{await navigator.share({title:title||'YouTube-Video',url});return}catch(e){if(e.name==='AbortError')return}}
 try{await navigator.clipboard.writeText(url);toast('YouTube-Link kopiert: '+url)}
 catch(e){const i=$('#ytLinkInput');i.value=url;i.focus();i.select();
  toast('Link steht oben – bitte kopieren.')}}
async function ytOpenSearch(q){const t=String(q||'').trim();if(!t)return toast('Erst einen Suchbegriff eingeben.');
 const box=$('#ytResults');box.innerHTML='<p class="hint">Suche in Flivanto …</p>';
 try{const r=await fetch('/api/youtube/search',{method:'POST',credentials:'same-origin',headers:{'content-type':'application/json','x-flivanto-csrf':'1'},body:JSON.stringify({q:t})});
  const j=await r.json().catch(()=>({}));
  if(!r.ok){box.innerHTML='';const pp=document.createElement('p');pp.className='hint';pp.textContent=j.error||'Suche gerade nicht möglich.';box.appendChild(pp);toast(j.error||'Suche gerade nicht möglich.');return}
  box.innerHTML='';
  if(!j.results||!j.results.length){box.innerHTML='<p class="hint">Keine Treffer.</p>';return}
  const grid=document.createElement('div');grid.className='ytGrid';
  j.results.forEach(it=>{const card=document.createElement('article');card.className='ytCardItem';
   const thumb=document.createElement('button');thumb.className='ytCardThumb';thumb.setAttribute('aria-label','Ansehen: '+(it.title||'YouTube-Video'));
   const img=document.createElement('img');img.loading='lazy';img.alt='';img.src=it.thumb||('https://i.ytimg.com/vi/'+it.video_id+'/hqdefault.jpg');img.onerror=()=>{img.remove()};
   const play=document.createElement('span');play.className='ytCardPlay';play.textContent='▶';thumb.append(img,play);
   thumb.onclick=()=>{$('#ytLinkInput').value=ytCanonical(it.video_id);ytLoadChecked(it.video_id,it.title,it.author,true);$('#youtubeSection').scrollIntoView({behavior:'smooth',block:'start'})};
   const title=document.createElement('b');title.textContent=it.title||'YouTube-Video';
   const small=document.createElement('small');small.textContent=it.author||'';
   card.append(thumb,title,small);grid.appendChild(card)});
  box.appendChild(grid);
 }catch(e){box.innerHTML='<p class="hint">Suche gerade nicht möglich.</p>'}}
function ytRenderSaved(){const list=ytSaved(),box=$('#ytSavedList');box.innerHTML='';
 $('#ytAllBtn').hidden=list.length<=4||ytShowAll;
 if(!list.length){box.innerHTML='<p class="hint ytEmpty">Noch keine gemerkten Videos. Link oben einfügen, ansehen und ♥ Merken tippen.</p>';return}
 (ytShowAll?list:list.slice(0,4)).forEach(it=>{
  const card=document.createElement('article');card.className='ytCardItem';
  const thumb=document.createElement('button');thumb.className='ytCardThumb';
  thumb.setAttribute('aria-label','Ansehen: '+(it.title||'YouTube-Video'));
  const img=document.createElement('img');img.loading='lazy';img.alt='';
  img.src='https://i.ytimg.com/vi/'+it.id+'/hqdefault.jpg';
  img.onerror=()=>{img.remove()};
  const play=document.createElement('span');play.className='ytCardPlay';play.textContent='▶';
  thumb.append(img,play);
  thumb.onclick=()=>{$('#ytLinkInput').value=ytCanonical(it.id);
   ytLoadChecked(it.id,it.title,it.author,false);
   $('#youtubeSection').scrollIntoView({behavior:'smooth',block:'start'})};
  const title=document.createElement('b');title.textContent=it.title||'YouTube-Video';
  const small=document.createElement('small');
  small.textContent=(it.author?it.author+' · ':'')+'youtu.be/'+it.id+
   (it.at?' · gemerkt '+new Date(it.at).toLocaleDateString('de-DE'):'');
  const row=document.createElement('div');row.className='ytCardBtns';
  const sh=document.createElement('button');sh.textContent='Teilen';sh.title='Link teilen/kopieren';
  sh.onclick=()=>ytShare(it.id,it.title);
  const del=document.createElement('button');del.textContent='✕';del.title='Nicht mehr merken';
  del.setAttribute('aria-label','Video nicht mehr merken');
  del.onclick=()=>{ytStore(ytSaved().filter(x=>x.id!==it.id));ytRenderSaved();fetch('/api/youtube/saved?video_id='+it.id,{method:'DELETE',credentials:'same-origin',headers:{'x-flivanto-csrf':'1'}}).catch(()=>{});toast('Video nicht mehr gemerkt.')};
  row.append(sh,del);card.append(thumb,title,small,row);box.appendChild(card)})}
function ytInit(){const cats=$('#ytCats');
 YT_CATS.forEach(([label,q],i)=>{const b=document.createElement('button');
  b.className='ytPill'+(i===0?' active':'');b.textContent=label;
  b.title='„'+q+'“ in Flivanto suchen';
  b.onclick=()=>{$$('.ytPill').forEach(x=>x.classList.remove('active'));
   b.classList.add('active');ytOpenSearch(q)};cats.appendChild(b)});
 $('#ytWatchBtn').onclick=()=>{const id=ytIdFromLink($('#ytLinkInput').value);
  if(!id)return toast('Das ist kein YouTube-Video-Link. Beispiel: youtu.be/… oder youtube.com/watch?v=…');
  ytLoadChecked(id);toast('Video bereit – Tipp auf ▶ zum Abspielen.')};
 $('#ytLinkInput').addEventListener('keydown',e=>{if(e.key==='Enter')$('#ytWatchBtn').click()});
 $('#ytBigPlay').onclick=ytPlay;
 $('#ytSaveBtn').onclick=()=>{if(!ytCurrent)return toast('Erst einen YouTube-Link ansehen.');
  const cur=ytCurrent;
  fetch('/api/youtube/saved',{method:'POST',credentials:'same-origin',headers:{'content-type':'application/json','x-flivanto-csrf':'1'},body:JSON.stringify({video_id:cur.id})})
   .then(async r=>{if(r.ok){const l=ytSaved().filter(x=>x.id!==cur.id);l.unshift({id:cur.id,title:cur.title||'',author:cur.author||'',at:new Date().toISOString()});ytStore(l);ytRenderSaved();toast('Video in deinem Konto gemerkt.')}else{const j=await r.json().catch(()=>({}));if(r.status===403){ytStore(ytSaved().filter(x=>x.id!==cur.id));ytRenderSaved();ytCurrent=null;$('#ytPlayer').innerHTML='';$('#ytBigPlay').hidden=true;ytShowMeta()}toast(j.error||'Merken gerade nicht möglich.')}})
   .catch(()=>{const l=ytSaved().filter(x=>x.id!==cur.id);l.unshift({id:cur.id,title:cur.title||'',author:cur.author||'',at:new Date().toISOString()});ytStore(l);ytRenderSaved();toast('Video auf diesem Gerät gemerkt.')})};
 $('#ytShareBtn').onclick=()=>ytCurrent&&ytShare(ytCurrent.id,ytCurrent.title);
 $('#ytSearchBtn').onclick=()=>ytOpenSearch($('#ytSearchInput').value);
 $('#ytSearchInput').addEventListener('keydown',e=>{if(e.key==='Enter')ytOpenSearch(e.target.value)});
 $('#ytAllBtn').onclick=()=>{ytShowAll=true;ytRenderSaved()};
 ytRenderSaved();
 fetch('/api/youtube/saved',{credentials:'same-origin'}).then(r=>r.ok?r.json():null).then(d=>{
  if(!d||!Array.isArray(d.saved)||!d.saved.length)return;
  const have=new Set(ytSaved().map(x=>x.id)),add=d.saved.filter(x=>!have.has(x.video_id))
   .map(x=>({id:x.video_id,title:x.title||'',author:x.author||'',at:x.created_at}));
  if(add.length){ytStore([...ytSaved(),...add]);ytRenderSaved()}}).catch(()=>{})}

/* ---------- Verdrahtung ---------- */
function openLive(){stopYoutube();stopCamera(true);document.dispatchEvent(new CustomEvent('flivanto:open-live'));
 if(parent!==window)parent.postMessage('flivanto:open-live','*');else location.href='../live/index.html'}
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
 const cur=t.getSettings().torch;await t.applyConstraints({advanced:[{torch:!cur}]}).catch(()=>toast('Blitz geht gerade nicht.'))};
$('#timerBtn').onclick=()=>{state.timer=state.timer===0?3:state.timer===3?10:0;toast(state.timer?'Timer: '+state.timer+' Sek.':'Timer aus')};
$('#speedBtn').onclick=e=>{state.speed=state.speed>=2?.5:state.speed*2;e.currentTarget.textContent=state.speed+'×';
 const v=$('#editVideo');if(v)v.playbackRate=state.speed;toast('Geschwindigkeit '+state.speed+'× (Wiedergabe/Schnitt)')};
$('#soundBtn').onclick=()=>{const i=document.createElement('input');i.type='file';i.accept='audio/*';
 i.onchange=()=>{state.soundFile=i.files[0]||null;toast(state.soundFile?'Sound gewählt: '+state.soundFile.name:'Kein Sound gewählt');
  if(state.afterSound){state.afterSound=false;if(state.soundFile)startCamera()}};i.click()};
$$('#durationChips .chip').forEach(c=>c.onclick=()=>{if(state.recorder&&state.recorder.state==='recording')return toast('Aufnahme läuft – Dauerwechsel geht danach.');
 $$('#durationChips .chip').forEach(x=>x.classList.remove('active'));
 c.classList.add('active');state.duration=c.dataset.dur==='photo'||c.dataset.dur==='text'?c.dataset.dur:+c.dataset.dur});
$$('.tpl').forEach(b=>b.onclick=()=>{const t=b.dataset.t;
 if(t==='fire'){state.filter='feuer';$('#overlayText').textContent='🔥';$('#textInput').value='🔥'}
 if(t==='heart'){state.filter='herz';$('#overlayText').textContent='💗';$('#textInput').value='💗'}
 if(t==='evening'){state.filter='sonnenuntergang'}
 if(t==='music'){state.afterSound=true;$('#soundBtn').click();return}
 localStorage.setItem('flivantoFilter',state.filter);applyFilter();startCamera()});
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
$('#backHubBtn').onclick=()=>show('hubView');$('#draftsBtn').onclick=listDrafts;
$('#draftsBackBtn').onclick=()=>show('hubView');
/* Untere Symbolleiste (Hats): Home/Live/YT/Chat/Profil, jedes ein
   eigener Button. Shell-Navigation integriert der Koordinator ueber
   die flivanto:open-*-Events; standalone geht es direkt weiter. */
function openArea(name,path){stopYoutube();stopCamera(true);
 const ev='flivanto:open-'+name;document.dispatchEvent(new CustomEvent(ev));
 if(parent!==window)parent.postMessage(ev,'*');else location.href=path}
buildFilters();buildEffects();ytInit();
window.FlivantoCreate={startCamera,stopCamera,show,FILTERS,EFFECTS,faceFilters:faceCtrl,
 youtube:{idFromLink:ytIdFromLink,load:ytLoad,play:ytPlay,stop:stopYoutube,saved:ytSaved}};
function applyHash(){let h=location.hash.slice(1);
 if(!h){try{h=localStorage.getItem('flivantoCreateIntent')||'';localStorage.removeItem('flivantoCreateIntent')}catch(e){}}
 if(h==='camera')startCamera();else if(h==='drafts')listDrafts();
 else if(h==='live')openLive();
 else if(h==='youtube'){stopCamera();show('hubView');
  setTimeout(()=>$('#youtubeSection').scrollIntoView({behavior:'smooth'}),50)}
 else{stopCamera();show('hubView')}}
addEventListener('hashchange',applyHash);applyHash();
