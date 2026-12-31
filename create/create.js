'use strict';
/* Flivanto Erstellen – neu gebaut. Eigener Stil, keine fremden Marken/Bilder.
   Veröffentlichen: nur wenn window.FLIVANTO_UPLOAD_ENDPOINT gesetzt ist (Server-Speicher).
   Sonst ehrlich blockiert, Entwurf bleibt lokal (IndexedDB). */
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
 recorder:null,chunks:[],blob:null,blobUrl:null,kind:null,draftId:null,fileName:'flivanto-video.webm',recStarted:0,recTimer:null,soundFile:null,timerIv:null,discardRec:false,publishing:false,afterSound:null};
function toast(m){const t=$('#toast');t.textContent=m;t.hidden=false;clearTimeout(t._h);t._h=setTimeout(()=>t.hidden=true,3400)}
function show(id){['hubView','cameraView','editView','draftsView'].forEach(v=>$('#'+v).hidden=v!==id);
 if(id!=='editView'){const ev=$('#editVideo');if(ev)ev.pause()}
 if(id!=='cameraView'){const pv=$('#previewVideo');if(pv)pv.pause()}
 $$('.bottomNav button').forEach(b=>b.classList.toggle('active',b.dataset.nav===(id==='cameraView'?'camera':'create')))}
function filterCss(){return (FILTERS.find(f=>f[0]===state.filter)||FILTERS[0])[2]}
function applyFilter(){const css=filterCss();['#camVideo','#previewImg','#previewVideo','#editVideo','#editImg'].forEach(s=>{const e=$(s);if(e)e.style.filter=css});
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
   in Aufnahme und Foto wird der Filter ins Bild eingebaut. */
const faceCtrl=window.FlivantoFaceFilters?window.FlivantoFaceFilters.create({
 video:()=>$('#camVideo'),
 surfaces:[{parent:$('#cameraView .stage'),anchor:$('#cameraView .stage'),fit:'contain',mirror:false,
  visible:()=>!!state.stream&&!$('#cameraView').hidden}],
 onChange:(id,f)=>toast(id==='none'?'Gesichtsfilter aus.':'Gesichtsfilter: '+f.name)
}):null;
if(faceCtrl){faceCtrl.buildPicker($('#faceFilterPickerHub'));faceCtrl.buildPicker($('#faceFilterPickerCam'))}
$('#faceBtn').onclick=()=>{const el=$('#faceFilterPickerCam');el.hidden=!el.hidden;
 $('#faceBtn').classList.toggle('active',!el.hidden);
 $('#faceBtn').setAttribute('aria-expanded',String(!el.hidden));
 if(faceCtrl)faceCtrl.refresh()};

/* ---------- Kamera: maximale Auflösung, maximaler Sound ---------- */
async function startCamera(force){if(state.recorder&&state.recorder.state==='recording')return toast('Aufnahme läuft – erst stoppen.');
 if(state.stream&&!force){show('cameraView');if(faceCtrl)faceCtrl.refresh();return}
 stopTracks();show('cameraView');
 const tries=[
  {video:{facingMode:{ideal:state.facing},width:{ideal:4320},height:{ideal:7680},frameRate:{ideal:60,max:60}},
   audio:{sampleRate:{ideal:192000},sampleSize:{ideal:24},channelCount:{ideal:2},echoCancellation:true,noiseSuppression:true,autoGainControl:true}},
  {video:{facingMode:{ideal:state.facing},width:{ideal:1920},height:{ideal:1080}},audio:true},
  {video:true,audio:true},{video:true,audio:false}];
 let lastErr=null;
 for(const c of tries){
  try{state.stream=await navigator.mediaDevices.getUserMedia(c);break}
  catch(e){lastErr=e;if(e.name==='NotAllowedError'||e.name==='SecurityError')break}}
 if(!state.stream){$('#metaInfo').textContent='Kamera nicht verfügbar';
  return toast(lastErr&&(lastErr.name==='NotAllowedError'||lastErr.name==='SecurityError')
   ?'Kamera/Mikrofon nicht erlaubt. Bitte in den Einstellungen erlauben.'
   :'Keine Kamera gefunden. Du kannst ein Video hochladen.')}
 const v=$('#camVideo');v.srcObject=state.stream;v.hidden=false;$('#previewImg').hidden=true;$('#previewVideo').hidden=true;
 const vt=state.stream.getVideoTracks()[0],at=state.stream.getAudioTracks()[0],vs=vt.getSettings(),as=at?at.getSettings():{};
 $('#metaInfo').textContent=`${vs.width||'?'}×${vs.height||'?'} · ${Math.round(vs.frameRate||0)} fps`+
  (as.sampleRate?` · ${(as.sampleRate/1000)} kHz${as.channelCount===2?' Stereo':' Mono'}`:' · ohne Ton');
 applyFilter();if(faceCtrl)faceCtrl.refresh()}
function stopTracks(){if(state.stream){state.stream.getTracks().forEach(t=>t.stop());state.stream=null}}
function stopCamera(discard){clearInterval(state.timerIv);state.timerIv=null;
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
  const draw=()=>{if(!state.recorder||state.recorder.state==='inactive')return;
   ctx.filter=filterCss();ctx.drawImage(v,0,0,c.width,c.height);
   ctx.filter='none';if(faceCtrl)faceCtrl.draw(ctx,c.width,c.height);
   const fx=(EFFECTS.find(x=>x[0]===state.effect)||[])[2];
   if(fx){ctx.filter='none';ctx.font=`${Math.round(c.width/12)}px system-ui`;
    for(let i=0;i<14;i++){const x=(i*53%96)/100*c.width,y=c.height-((Date.now()/14+i*173)%(c.height+120));
     ctx.fillText(fx,x,y)}}
   const txt=$('#overlayText').textContent;if(txt){ctx.filter='none';ctx.fillStyle='#fff';ctx.textAlign='center';
    ctx.font=`900 ${Math.round(c.width/14)}px system-ui`;ctx.shadowColor='#000';ctx.shadowBlur=14;
    ctx.fillText(txt,c.width/2,c.height-70)}requestAnimationFrame(draw)};
  const tracks=[...c.captureStream(60).getVideoTracks(),...state.stream.getAudioTracks()];
  const mime=['video/webm;codecs=vp9,opus','video/webm;codecs=vp8,opus','video/webm','video/mp4']
   .find(m=>window.MediaRecorder&&MediaRecorder.isTypeSupported(m))||'';
  state.chunks=[];state.recorder=new MediaRecorder(new MediaStream(tracks),
   {mimeType:mime||undefined,videoBitsPerSecond:12000000,audioBitsPerSecond:256000});
  state.recorder.ondataavailable=e=>e.data.size&&state.chunks.push(e.data);
  state.recorder.onstop=()=>{const type=(state.recorder&&state.recorder.mimeType)||mime||'video/webm';
   state.recorder=null;clearInterval(state.recTimer);$('#recordBtn').classList.remove('rec');
   $('#recordBtn').setAttribute('aria-pressed','false');
   if(state.discardRec){state.discardRec=false;state.chunks=[];return}
   setBlob(new Blob(state.chunks,{type}),'video','flivanto-video.'+(type.includes('mp4')?'mp4':'webm'));openEdit()};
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

/* ---------- Upload / Galerie ---------- */
function handleFile(file){if(!file)return;
 if(state.recorder&&state.recorder.state==='recording')return toast('Aufnahme läuft – erst stoppen, dann Datei wählen.');
 if(!file.type.startsWith('image/')&&!file.type.startsWith('video/'))return toast('Bitte ein Video oder Foto wählen.');
 if(!file.size)return toast('Diese Datei ist leer.');
 if(file.size>1073741824)return toast('Datei zu groß (über 1 GB) – bitte ein kürzeres Video wählen.');
 const kind=file.type.startsWith('image/')?'image':'video';state.draftId=null;
 setBlob(file,kind,file.name);openEdit();
 if(kind==='video'){const v=$('#editVideo');v.onloadedmetadata=()=>{
  $('#publishNotice').textContent=`Video: ${v.videoWidth}×${v.videoHeight}, ${Math.round(v.duration)} Sek., ${(file.size/1048576).toFixed(1)} MB. `+
  (window.FLIVANTO_UPLOAD_ENDPOINT?'Bereit zum Veröffentlichen.':'Ohne Server-Speicher wird nichts hochgeladen – Entwurf bleibt auf diesem Gerät.')}}}
$('#fileInput').addEventListener('change',e=>{handleFile(e.target.files[0]);e.target.value=''});

/* ---------- Bearbeiten ---------- */
function openEdit(){stopTracks();const cv=$('#camVideo');if(cv)cv.srcObject=null;
 $('#metaInfo').textContent='Kamera aus';show('editView');const v=$('#editVideo'),img=$('#editImg');
 $('#publishNotice').textContent=window.FLIVANTO_UPLOAD_ENDPOINT
  ?'Bereit zum Veröffentlichen.'
  :'Veröffentlichen braucht Video-Speicher auf dem Server. Ohne Speicher wird nichts hochgeladen – dein Entwurf bleibt sicher auf diesem Gerät.';
 v.hidden=state.kind!=='video';img.hidden=state.kind!=='image';
 if(state.kind==='video'&&state.blobUrl){v.src=state.blobUrl;v.playbackRate=state.speed}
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
async function saveDraft(){if(!state.blob&&state.kind!=='text')return toast('Noch nichts aufgenommen oder hochgeladen.'),false;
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
  visibility:$('#visibility').value,at:new Date().toISOString()};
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
   `<div><b></b><small>${new Date(it.at).toLocaleString('de-DE')} · ${it.blob?(it.blob.size/1048576).toFixed(1)+' MB':'Text'}</small></div>`;
  row.querySelector('b').textContent=it.desc||it.name;
  const open=document.createElement('button');open.className='ghost';open.style.width='auto';open.textContent='Öffnen';
  open.onclick=()=>{setBlob(it.blob||null,it.kind,it.name);state.draftId=it.id;state.filter=it.filter||'original';
   state.effect=it.effect||'none';state.soundFile=it.sound||null;
   if(faceCtrl&&it.faceFilter)faceCtrl.setFilter(it.faceFilter);localStorage.setItem('flivantoFilter',state.filter);
   $('#descInput').value=it.desc||'';$('#textInput').value=it.text||'';$('#subsInput').value=it.subs||'';
   $('#trimStart').value=it.trimStart||'0';$('#trimEnd').value=it.trimEnd||'';
   $('#visibility').value=it.visibility||'public';applyEffect();openEdit()};
  const del=document.createElement('button');del.className='ghost';del.style.width='auto';del.textContent='Löschen';
  del.onclick=async()=>{if(!confirm('Entwurf wirklich löschen?'))return;const dd=await db();await new Promise(res=>{const tx=dd.transaction('drafts','readwrite');
   tx.objectStore('drafts').delete(it.id);tx.oncomplete=res;tx.onerror=res});if(state.draftId===it.id)state.draftId=null;listDrafts()};
  row.append(open,del);list.appendChild(row)})}

/* ---------- Veröffentlichen: ehrlich ---------- */
async function publish(){if(state.publishing)return;
 if(!state.blob&&state.kind!=='text')return toast('Noch nichts aufgenommen oder hochgeladen.');
 if(!validTrim())return;
 const ep=window.FLIVANTO_UPLOAD_ENDPOINT;
 if(!ep){if(await saveDraft())toast('Video-Upload ist noch nicht aktiviert. Entwurf wurde auf diesem Gerät gespeichert, nichts veröffentlicht.');return}
 state.publishing=true;
 const fd=new FormData();if(state.blob)fd.append('file',state.blob,state.fileName);
 fd.append('description',$('#descInput').value);fd.append('visibility',$('#visibility').value);
 fd.append('filter',state.filter);fd.append('text',$('#textInput').value);
 fd.append('subtitles',$('#subsInput').value);fd.append('effect',state.effect);
 if(state.soundFile)fd.append('sound',state.soundFile,state.soundFile.name);
 if(!state.blob)fd.append('text_only','1');
 fd.append('trim_start',$('#trimStart').value||'0');fd.append('trim_end',$('#trimEnd').value||'');
 $('#publishBtn').disabled=true;$('#publishBtn').textContent='Wird hochgeladen …';
 try{const r=await fetch(ep,{method:'POST',body:fd,credentials:'include',headers:{'x-flivanto-csrf':'1'}});
  const j=await r.json().catch(()=>({}));
  if(!r.ok)throw new Error(j.error||'Upload fehlgeschlagen');
  toast('Veröffentlicht.');show('hubView');
 }catch(e){if(await saveDraft())toast(e.message+' Entwurf bleibt auf diesem Gerät.')}
 finally{state.publishing=false;$('#publishBtn').disabled=false;$('#publishBtn').textContent='Veröffentlichen'}}

/* ---------- Verdrahtung ---------- */
function openLive(){stopCamera(true);document.dispatchEvent(new CustomEvent('flivanto:open-live'));
 if(parent!==window)parent.postMessage('flivanto:open-live','*');else location.href='../live/index.html'}
$('#liveBigBtn').onclick=openLive;
$('#newVideoBtn').onclick=startCamera;
$('#uploadBtn').onclick=()=>{$('#fileInput').accept='video/*,image/*';$('#fileInput').click()};
$('#galleryBtn').onclick=()=>{$('#fileInput').accept='video/*,image/*';$('#fileInput').click()};
$('#recordBtn').onclick=record;
$('#stopCamBtn').onclick=()=>{const wasRec=state.recorder&&state.recorder.state==='recording';stopCamera(true);show('hubView');if(wasRec)toast('Aufnahme verworfen.')};
$('#flipBtn').onclick=()=>{if(state.recorder&&state.recorder.state==='recording')return toast('Aufnahme läuft – Kamerawechsel geht danach.');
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
 if(t==='photo'){$('#fileInput').accept='image/*,video/*';$('#fileInput').click()}
 if(t==='text'){state.draftId=null;setBlob(null,'text');openEdit();$('#textInput').focus()}
 if(t==='autocut'){toast('Schnitt: Video wählen, dann Start/Ende setzen.');$('#fileInput').accept='video/*';$('#fileInput').click()}
 if(t==='subs'){if(state.blob)openEdit();else{$('#fileInput').accept='video/*';$('#fileInput').click();toast('Video wählen, Untertitel danach eintragen.')}}});
$('#publishBtn').onclick=publish;$('#saveDraftBtn').onclick=saveDraft;
$('#downloadBtn').onclick=()=>{if(!state.blob)return toast('Text-Entwurf: nichts zum Herunterladen – Entwurf speichern.');
 const a=document.createElement('a');a.href=state.blobUrl;a.download=String(state.fileName||'flivanto').split(/[\\/]/).pop();a.click()};
$('#draftsBtn2').onclick=listDrafts;
$('#backHubBtn').onclick=()=>show('hubView');$('#draftsBtn').onclick=listDrafts;
$('#draftsBackBtn').onclick=()=>show('hubView');
$('#closeBtn').onclick=()=>{stopCamera(true);document.dispatchEvent(new CustomEvent('flivanto:close-create'));
 if(parent!==window)parent.postMessage('flivanto:close-create','*');else location.href='../feed/index.html'};
$$('.bottomNav button').forEach(b=>b.onclick=()=>{const n=b.dataset.nav;
 if(n==='camera')startCamera();else if(n==='create'){stopCamera(true);show('hubView')}
 else openLive()});
buildFilters();buildEffects();
window.FlivantoCreate={startCamera,stopCamera,show,handleFile,FILTERS,EFFECTS,faceFilters:faceCtrl};
function applyHash(){let h=location.hash.slice(1);
 if(!h){try{h=localStorage.getItem('flivantoCreateIntent')||'';localStorage.removeItem('flivantoCreateIntent')}catch(e){}}
 if(h==='camera')startCamera();else if(h==='drafts')listDrafts();
 else if(h==='live')openLive();
 else if(h==='upload'){stopCamera();show('hubView');toast('Tippe auf „Video oder Foto hochladen“.')}
 else{stopCamera();show('hubView')}}
addEventListener('hashchange',applyHash);applyHash();
