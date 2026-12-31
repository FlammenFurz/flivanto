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
 recorder:null,chunks:[],blob:null,blobUrl:null,kind:null,fileName:'flivanto-video.webm',recStarted:0,recTimer:null,soundFile:null};
function toast(m){const t=$('#toast');t.textContent=m;t.hidden=false;clearTimeout(t._h);t._h=setTimeout(()=>t.hidden=true,3400)}
function show(id){['hubView','cameraView','editView','draftsView'].forEach(v=>$('#'+v).hidden=v!==id);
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
  b.innerHTML='<i></i>'+name;b.onclick=()=>{state.filter=id;localStorage.setItem('flivantoFilter',id);applyFilter()};bar.appendChild(b)})});applyFilter()}

/* ---------- Kamera: maximale Auflösung, maximaler Sound ---------- */
async function startCamera(){stopCamera();show('cameraView');
 const sizes=[[4320,7680],[2160,3840],[1440,2560],[1080,1920],[720,1280]];
 const audios=[{sampleRate:192000,sampleSize:24,channelCount:2},{sampleRate:96000,channelCount:2},
  {sampleRate:48000,channelCount:2},{sampleRate:48000,channelCount:1},true];
 let lastErr=null;
 for(const [w,h] of sizes){for(const a of audios){
  try{const audio=a===true?{echoCancellation:true,noiseSuppression:true,autoGainControl:true}
    :{...a,echoCancellation:true,noiseSuppression:true,autoGainControl:true};
   state.stream=await navigator.mediaDevices.getUserMedia({video:{facingMode:{ideal:state.facing},
    width:{ideal:w},height:{ideal:h},frameRate:{ideal:60,max:60}},audio});
   const v=$('#camVideo');v.srcObject=state.stream;v.hidden=false;$('#previewImg').hidden=true;$('#previewVideo').hidden=true;
   const vt=state.stream.getVideoTracks()[0],at=state.stream.getAudioTracks()[0],vs=vt.getSettings(),as=at?at.getSettings():{};
   $('#metaInfo').textContent=`${vs.width||'?'}×${vs.height||'?'} · ${Math.round(vs.frameRate||0)} fps`+
    (as.sampleRate?` · ${(as.sampleRate/1000)} kHz${as.channelCount===2?' Stereo':' Mono'}`:'');
   applyFilter();return;
  }catch(e){lastErr=e;if(e.name==='NotAllowedError')break}
 }if(lastErr&&lastErr.name==='NotAllowedError')break}
 $('#metaInfo').textContent='Kamera nicht verfügbar';
 toast(lastErr&&lastErr.name==='NotAllowedError'?'Kamera/Mikrofon nicht erlaubt. Bitte in den Einstellungen erlauben.':'Keine Kamera gefunden. Du kannst ein Video hochladen.')}
function stopCamera(){if(state.recorder&&state.recorder.state!=='inactive')state.recorder.stop();
 if(state.stream){state.stream.getTracks().forEach(t=>t.stop());state.stream=null}
 const v=$('#camVideo');if(v)v.srcObject=null;$('#metaInfo').textContent='Kamera aus'}
document.addEventListener('visibilitychange',()=>{if(document.hidden&&!state.recorder)stopCamera()});
window.addEventListener('pagehide',stopCamera);

/* ---------- Aufnahme mit Filter (Canvas) + Ton ---------- */
function record(){if(state.duration==='photo')return takePhoto();
 if(state.duration==='text'){setBlob(null,'text');openEdit();return}
 if(!state.stream)return startCamera();
 if(state.recorder&&state.recorder.state==='recording')return stopRecord();
 const begin=()=>{const v=$('#camVideo'),c=document.createElement('canvas');
  c.width=v.videoWidth||720;c.height=v.videoHeight||1280;const ctx=c.getContext('2d');
  const draw=()=>{if(!state.recorder||state.recorder.state==='inactive')return;
   ctx.filter=filterCss();ctx.drawImage(v,0,0,c.width,c.height);
   const txt=$('#overlayText').textContent;if(txt){ctx.filter='none';ctx.fillStyle='#fff';ctx.textAlign='center';
    ctx.font=`900 ${Math.round(c.width/14)}px system-ui`;ctx.shadowColor='#000';ctx.shadowBlur=14;
    ctx.fillText(txt,c.width/2,c.height-70)}requestAnimationFrame(draw)};
  const tracks=[...c.captureStream(30).getVideoTracks(),...state.stream.getAudioTracks()];
  const mime=['video/webm;codecs=vp9,opus','video/webm;codecs=vp8,opus','video/webm','video/mp4']
   .find(m=>window.MediaRecorder&&MediaRecorder.isTypeSupported(m))||'';
  state.chunks=[];state.recorder=new MediaRecorder(new MediaStream(tracks),
   {mimeType:mime||undefined,videoBitsPerSecond:12000000,audioBitsPerSecond:256000});
  state.recorder.ondataavailable=e=>e.data.size&&state.chunks.push(e.data);
  state.recorder.onstop=()=>{clearInterval(state.recTimer);$('#recordBtn').classList.remove('rec');
   const type=state.recorder.mimeType||'video/webm';
   setBlob(new Blob(state.chunks,{type}),'video','flivanto-video.'+(type.includes('mp4')?'mp4':'webm'));openEdit()};
  state.recorder.start(250);draw();state.recStarted=Date.now();$('#recordBtn').classList.add('rec');
  state.recTimer=setInterval(()=>{const s=(Date.now()-state.recStarted)/1000;
   $('#metaInfo').textContent='● Aufnahme '+s.toFixed(0)+' / '+state.duration+' Sek.';
   if(s>=state.duration)stopRecord()},250)};
 if(state.timer>0){let n=state.timer;toast('Aufnahme in '+n+' …');
  const iv=setInterval(()=>{n--;if(n<=0){clearInterval(iv);begin()}else toast('Aufnahme in '+n+' …')},1000)}
 else begin()}
function stopRecord(){if(state.recorder&&state.recorder.state==='recording')state.recorder.stop()}
function takePhoto(){const v=$('#camVideo');if(!state.stream)return startCamera();
 const c=document.createElement('canvas');c.width=v.videoWidth||720;c.height=v.videoHeight||1280;
 const ctx=c.getContext('2d');ctx.filter=filterCss();ctx.drawImage(v,0,0,c.width,c.height);
 c.toBlob(b=>{setBlob(b,'image','flivanto-foto.jpg');openEdit()},'image/jpeg',.95)}
function setBlob(blob,kind,name){state.blob=blob;state.kind=kind;if(name)state.fileName=name;
 if(state.blobUrl)URL.revokeObjectURL(state.blobUrl);state.blobUrl=blob?URL.createObjectURL(blob):null}

/* ---------- Upload / Galerie ---------- */
function handleFile(file){if(!file)return;const kind=file.type.startsWith('image/')?'image':'video';
 setBlob(file,kind,file.name);openEdit();
 if(kind==='video'){const v=$('#editVideo');v.onloadedmetadata=()=>{
  $('#publishNotice').textContent=`Video: ${v.videoWidth}×${v.videoHeight}, ${Math.round(v.duration)} Sek., ${(file.size/1048576).toFixed(1)} MB. `+
  (window.FLIVANTO_UPLOAD_ENDPOINT?'Bereit zum Veröffentlichen.':'Ohne Server-Speicher wird nichts hochgeladen – Entwurf bleibt auf diesem Gerät.')}}}
$('#fileInput').addEventListener('change',e=>handleFile(e.target.files[0]));

/* ---------- Bearbeiten ---------- */
function openEdit(){show('editView');const v=$('#editVideo'),img=$('#editImg');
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
async function saveDraft(){if(!state.blob)return toast('Noch nichts aufgenommen oder hochgeladen.');
 const d=await db();const item={id:Date.now(),blob:state.blob,kind:state.kind,name:state.fileName,
  desc:$('#descInput').value,text:$('#textInput').value,filter:state.filter,visibility:$('#visibility').value,at:new Date().toISOString()};
 await new Promise((res,rej)=>{const tx=d.transaction('drafts','readwrite');tx.objectStore('drafts').put(item);
  tx.oncomplete=res;tx.onerror=()=>rej(tx.error)});toast('Entwurf auf diesem Gerät gespeichert.')}
async function listDrafts(){show('draftsView');const d=await db();
 const items=await new Promise(res=>{const rq=d.transaction('drafts').objectStore('drafts').getAll();
  rq.onsuccess=()=>res(rq.result.sort((a,b)=>b.id-a.id))});
 const list=$('#draftList');list.innerHTML=items.length?'':'<p class="hint">Noch keine Entwürfe.</p>';
 items.forEach(it=>{const url=URL.createObjectURL(it.blob);const row=document.createElement('div');row.className='draft';
  row.innerHTML=(it.kind==='image'?`<img src="${url}">`:`<video src="${url}" muted playsinline></video>`)+
   `<div><b></b><small>${new Date(it.at).toLocaleString('de-DE')} · ${(it.blob.size/1048576).toFixed(1)} MB</small></div>`;
  row.querySelector('b').textContent=it.desc||it.name;
  const open=document.createElement('button');open.className='ghost';open.style.width='auto';open.textContent='Öffnen';
  open.onclick=()=>{setBlob(it.blob,it.kind,it.name);state.filter=it.filter||'original';
   $('#descInput').value=it.desc||'';$('#textInput').value=it.text||'';openEdit()};
  const del=document.createElement('button');del.className='ghost';del.style.width='auto';del.textContent='Löschen';
  del.onclick=async()=>{const dd=await db();dd.transaction('drafts','readwrite').objectStore('drafts').delete(it.id);listDrafts()};
  row.append(open,del);list.appendChild(row)})}

/* ---------- Veröffentlichen: ehrlich ---------- */
async function publish(){if(!state.blob)return toast('Noch nichts aufgenommen oder hochgeladen.');
 const ep=window.FLIVANTO_UPLOAD_ENDPOINT;
 if(!ep){await saveDraft();toast('Video-Upload ist noch nicht aktiviert. Entwurf wurde auf diesem Gerät gespeichert, nichts veröffentlicht.');return}
 const fd=new FormData();fd.append('file',state.blob,state.fileName);
 fd.append('description',$('#descInput').value);fd.append('visibility',$('#visibility').value);
 fd.append('filter',state.filter);fd.append('text',$('#textInput').value);
 fd.append('subtitles',$('#subsInput').value);
 fd.append('trim_start',$('#trimStart').value||'0');fd.append('trim_end',$('#trimEnd').value||'');
 $('#publishBtn').disabled=true;$('#publishBtn').textContent='Wird hochgeladen …';
 try{const r=await fetch(ep,{method:'POST',body:fd,credentials:'include'});
  const j=await r.json().catch(()=>({}));
  if(!r.ok)throw new Error(j.error||'Upload fehlgeschlagen');
  toast('Veröffentlicht.');show('hubView');
 }catch(e){await saveDraft();toast(e.message+' Entwurf bleibt auf diesem Gerät.')}
 finally{$('#publishBtn').disabled=false;$('#publishBtn').textContent='Veröffentlichen'}}

/* ---------- Verdrahtung ---------- */
$('#newVideoBtn').onclick=startCamera;
$('#uploadBtn').onclick=()=>$('#fileInput').click();
$('#galleryBtn').onclick=()=>$('#fileInput').click();
$('#recordBtn').onclick=record;
$('#stopCamBtn').onclick=()=>{stopCamera();show('hubView')};
$('#flipBtn').onclick=()=>{state.facing=state.facing==='user'?'environment':'user';startCamera()};
$('#flashBtn').onclick=async()=>{const t=state.stream&&state.stream.getVideoTracks()[0];
 const caps=t&&t.getCapabilities?t.getCapabilities():{};
 if(!caps.torch)return toast('Blitz/Taschenlampe kann dieses Gerät hier nicht.');
 const cur=t.getSettings().torch;await t.applyConstraints({advanced:[{torch:!cur}]}).catch(()=>toast('Blitz geht gerade nicht.'))};
$('#timerBtn').onclick=()=>{state.timer=state.timer===0?3:state.timer===3?10:0;toast(state.timer?'Timer: '+state.timer+' Sek.':'Timer aus')};
$('#speedBtn').onclick=e=>{state.speed=state.speed>=2?.5:state.speed*2;e.currentTarget.textContent=state.speed+'×';
 const v=$('#editVideo');if(v)v.playbackRate=state.speed;toast('Geschwindigkeit '+state.speed+'× (Wiedergabe/Schnitt)')};
$('#soundBtn').onclick=()=>{const i=document.createElement('input');i.type='file';i.accept='audio/*';
 i.onchange=()=>{state.soundFile=i.files[0]||null;toast(state.soundFile?'Sound gewählt: '+state.soundFile.name:'Kein Sound gewählt')};i.click()};
$$('#durationChips .chip').forEach(c=>c.onclick=()=>{$$('#durationChips .chip').forEach(x=>x.classList.remove('active'));
 c.classList.add('active');state.duration=c.dataset.dur==='photo'||c.dataset.dur==='text'?c.dataset.dur:+c.dataset.dur});
$$('.tpl').forEach(b=>b.onclick=()=>{const t=b.dataset.t;
 if(t==='fire'){state.filter='feuer';$('#overlayText').textContent='🔥';$('#textInput').value='🔥'}
 if(t==='heart'){state.filter='herz';$('#overlayText').textContent='💗';$('#textInput').value='💗'}
 if(t==='evening'){state.filter='sonnenuntergang'}
 if(t==='music'){$('#soundBtn').click();return}
 localStorage.setItem('flivantoFilter',state.filter);applyFilter();startCamera()});
$$('.tool').forEach(b=>b.onclick=()=>{const t=b.dataset.tool;
 if(t==='photo'||t==='crop'){$('#fileInput').accept='image/*,video/*';$('#fileInput').click()}
 if(t==='autocut'){toast('AutoCut: Video wählen, dann Start/Ende im Schnitt setzen.');$('#fileInput').click()}
 if(t==='subs'){if(state.blob)openEdit();else{$('#fileInput').click();toast('Video wählen, Untertitel danach eintragen.')}}});
$('#publishBtn').onclick=publish;$('#saveDraftBtn').onclick=saveDraft;
$('#downloadBtn').onclick=()=>{if(!state.blob)return toast('Noch nichts da.');
 const a=document.createElement('a');a.href=state.blobUrl;a.download=state.fileName;a.click()};
$('#draftsBtn2').onclick=listDrafts;
$('#backHubBtn').onclick=()=>show('hubView');$('#draftsBtn').onclick=listDrafts;
$('#draftsBackBtn').onclick=()=>show('hubView');
$('#closeBtn').onclick=()=>{stopCamera();document.dispatchEvent(new CustomEvent('flivanto:close-create'));show('hubView')};
$$('.bottomNav button').forEach(b=>b.onclick=()=>{const n=b.dataset.nav;
 if(n==='camera')startCamera();else if(n==='create'){stopCamera();show('hubView')}
 else{stopCamera();document.dispatchEvent(new CustomEvent('flivanto:open-live'));if(parent!==window)parent.postMessage('flivanto:open-live','*');toast('Live öffnet die Haupt-App.')}});
buildFilters();buildEffects();
window.FlivantoCreate={startCamera,stopCamera,show,handleFile,FILTERS,EFFECTS};
function applyHash(){const h=location.hash.slice(1);
 if(h==='camera')startCamera();else if(h==='drafts')listDrafts();
 else if(h==='upload'){$('#uploadBtn').click()}else{stopCamera();show('hubView')}}
addEventListener('hashchange',applyHash);applyHash();
