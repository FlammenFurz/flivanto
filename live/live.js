(() => {
  'use strict';
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const app = $('#liveApp');
  const apiBase = (window.FLIVANTO_API_BASE || app?.dataset.apiBase || '/api').replace(/\/$/, '');
  /* 149 (KI4 10331-10340, Ziel -145): Fullscreen-Dialog-Umzug
     ohne Arm-/Fokus-Verlust, Grid20 stale Gast zaehlt nie als
     20.+1 (Server), 71 nur Live, Overlay-Tools/Gast-Balken,
     Wortfilter Alt-1-Zeichen wirkungslos, Rate auch Lobby/
     Poll/Events + Aktions-429 pausiert nur Poll/Heartbeat,
     Mute/Kick-Textflaechen + Aufraeumen, TURN-Host/IPv6/
     153 KI17: Unmute-Knopf (muted_ids nur Host/Mod),
     Haupt-Admin-Name NFKC/Zero-Width, Mute-Heartbeat ehrlich.
     Credential streng, Mic/Cam-Tipp schaltet ehrlich an,
     Shell-versteckt bleibt auch nach App-Vordergrund aus.
     TURN fehlt weiter ehrlich (kein Server eingerichtet). */
  const MAX_PEOPLE = 20; // Snapshot 127 (KI2, 8111-8120), Version 2027.01.01-123 (unveraendert)
  /* Vollstaendiger Live-Geschenk-Katalog, Preise exakt wie serverseitig
     (LIVE_GIFT_PRICES) geprueft; "Alle Geschenke" zeigt wirklich alle.
     Geschenke gibt es nur im Live, Abbuchung atomar auf dem Server. */
  const gifts = [
    ['Ich liebe dich','❤️',1],['Rose','🌹',1],['Kuss','💋',1],['Applaus','👏',1],
    ['2027','🎆',1],['Luftiges Herz','💗',1],['Umarmung','🤗',1],['Daumen hoch','👍',1],
    ['Glücksklee','🍀',3],['High Five','✋',3],
    ['Herzregen','💖',5],['Konfetti','🎉',5],['Weiße Rose','🤍',5],['Seifenblasen','🫧',5],['Emoji-Regen','😀',5],
    ['Rosa','🌸',10],['Luftballons','🎈',10],['Liebesbrief','💌',10],['Abstimmung Herz oder Feuer','🗳️',10],['Frage an den Host','❓',10],
    ['Regenbogen','🌈',15],['Herz-Challenge','💓',15],
    ['Feuerwerk','🎆',20],['Morgenblüte','🌺',20],['Tanzlicht','💃',20],['Umfrage starten','📊',20],['Countdown-Party','⏱️',20],
    ['Teddybär','🧸',25],['Musikwunsch','🎶',25],
    ['Sternenregen','✨',30],['Glücksrad','🎡',30],['Nebelmaschine','🌫️',40],
    ['Disco-Kugel','🪩',50],['Geburtstagstorte','🎂',50],['Tanz mit dem Host','🕺',50],
    ['Laser-Show','🔆',80],['Spotlight für Gast','🔦',80],
    ['Schmetterling','🦋',88],['Einhorn','🦄',88],['Flammenherz','🔥',99],
    ['Raketenstart','🚀',100],['Drache','🐉',100],['Phoenix','🐦‍🔥',100],['Galaxie','🌌',100],
    ['Song: Flivanto Herzbeat','🎵',199],['Song: Neon Nacht','🎵',199],['Song: Flammenherz','🎵',199],
    ['Song: Tanz im Licht','🎵',199],['Song: Sommerregen','🎵',199],['Song: Mondschein','🎵',199],
    ['Song: Party Alarm','🎵',199],['Song: Liebe laut','🎵',199],['Song: Bass im Blut','🎵',199],
    ['Song: Sternenflug','🎵',199],['Song: Gute Nacht','🎵',199],['Song: Live Fest Hymne','🎵',199],
    ['Song: Rosa Wolken','🎵',199],['Song: Mitternacht','🎵',199],['Song: Herz an Herz','🎵',199],
    ['Song: Flivanto Beat','🎵',199],
    ['Duett-Einladung','🎤',200],['Sieger-Podium','🏆',300],['Schatztruhe','💰',500],
    ['Ewige Rose','🥀',777],['Flammenherz Deluxe','❤️‍🔥',888],['Diamant-Rose','💎',1000],
    ['Mitternachts-Galaxie','🌠',1500],['Flivanto Live-Fest-Paket','🎁',2027],
    ['Regenbogen-Drache','🐲',3000],['Sternenschloss','🏰',5000],['Goldener Phönix','👑',10000]
  ];
  gifts.forEach(g=>Object.freeze(g)); Object.freeze(gifts); // 96 Katalog (71) unveraenderlich
  const state = {
    room: null, me: null, rooms: [], localStream: null, screenStream: null,
    facingMode: 'user', micOn: true, cameraOn: true, pollTimer: null, heartbeatTimer: null,
    afterSignal: 0, afterMessage: 0, peers: new Map(), iceServers: [{urls:'stun:stun.l.google.com:19302'}],
    guestRequested: false, hostFollow: null, turnConfigured: null, turnHintGen: -1, iceFailed145: '', /* 132 (8621) KRITISCH: 130-Kommentar fraß Rest der Zeile (layout/boardView/kniffelKept/ludoClock/lastDice/battleRooms u.a. fehlten -> Crash bei Spiel/Kniffel/Wuerfel, bei gespeichertem boardView schon beim Laden). TURN ehrlich: null=unbekannt, false=kein TURN. */ layout: 'host-right', tileOrder: [], arrangeMode: false, arrangePick: null, guestCheckAt: 0, mediaPromise: null, mediaRestarting: false, videoWatchdog: null, micAvailable: false, cameraAvailable: false, mediaNotice: '', likeQueue: 0, likeTimer: null, boardView:{mode:'3d',tilt:true,zoom:1,rot:0}, prevBoard:null, prevBoardType:'', prevGameKey:'', kniffelKept:[false,false,false,false,false], mauWishCard:null, prevMau:null, dominoPick:null, prevDomino:null, prevMemory:null, prevQuiz:null, quizAnswered:null, lastDice:{key:'',bySeat:{}}, diceAnimKey:'', ludoRollLockUntil:0, ludoRollLockTimer:null, ludoClock:{key:'',deadline:0,firedKey:'',tick:null,retries:0}, giftSig:'', busy: false, catalogSig:'', gameSig:'', battleSig:'', battleRooms:[], battleRoomsAt:0, battleRoomsError125:'',
    leaving:false, rejoining:false, rejoinToken:null, heartbeatPromise:null, heartbeatRoomId:null, giftSending:false, chatSending:false, gameBusy:'', likeErrorAt:0, leaveArmAt:0, roomsLoading:false,
    roomGen:0, mediaGen:0, followBusy:false, guestBusy:false, decideBusy:new Set(), decideApproving:new Set(), gameInvited:new Set(), gameInvitedKey:'', flipBusy:false,
    screenBusy:false, shareBusy:false, battleBusy:false, giftPending:{}, likeSince:0, leavePromise:null,
    playersSig:'', rankingSig:'', signalChain:Promise.resolve(), tapInFlight:0,
    polling:false, pollGen:0, roomsReload:false, heartbeatGen:0,
    currentLive:null, startArmAt:0, guestRequestedAt:0, guestStatusSeen:'', guestWaitCancelledFor:null, guestWaitTimedOutFor:null,
    removeArm:{id:0,at:0}, removeArmTimer:null, ludoCaptureSeen:null, chatPending:null, likesShown:0, pollFails:0, hostHeartHint:false, reconnectBusy:false,
    safetyBusy:new Set(), safetyArm:{kind:'',id:0,at:0}, safetyArmTimer:null, reportedIds:new Set(), // 97 Melden/Blockieren im Live
    modArm146:{kind:'',id:0,at:0}, modBusy146:new Set(), myMuted155:false, eventsAt146:0, eventsLoading146:false, // 146 Zusatz Host/Mod + Events
    mediaAutoRetryAt:0, hintTimer:null, giftArm:{name:'',at:0}, giftArmTimer:null,
    chatNew140:0, roomsRetryCount:0, roomsRetryTimer:null, roomsRetryPending:false, roomsAutoTimer:null, roomsUpdatedAt:0, roomsLoadedOnce:false, roomsRenderedOnce:false, roomsStale:false, roomsErrorShown:false, roomsAuthBlocked:false, roomsNextDelay:5000, roomsNextAttemptAt:0, lastPollErrorCode:'', premiumExtra:false, premiumCheckBusy:false, premiumCheckedAt:0, bgMediaToggles:null, shellHidden149:false, pollRateUntil149:0, heartbeatRateUntil149:0, rateLimitUntil:0, rateLimitStreak:0, pollingActive:false, voiceRecording:false, voiceStarting:false, voicePreview:false, voiceSending:false, // Snapshot 88/89/92/93
    // Interaktive Geschenke (Snapshot 44): Der Server erzeugt den
    // Effekt atomar mit der Buchung (room.gift_effects/song_queue).
    // ready=false bis der erste Raum-Poll durch ist, damit alte
    // Effekte beim Beitreten/Rejoin keine Toasts/Animation ausloesen.
    interactive:{ready:false,enterAt:0,seenPoll:0,seenQuestions:new Set(),answeredSeen:new Set(),
      seenEffects:new Set(),wheelAnimated:new Set(),wheelQueued:new Set(),myVotes:{},
      formGift:'',busy:'',sig:'',lastEffect:null,lastEffectAt:0}
  };

  try{ const savedView = localStorage.getItem('flivanto-board-view');
    if(savedView === '2d' || savedView === '3d'){ state.boardView.mode = savedView; state.boardView.tilt = savedView === '3d'; }
  }catch(e){}
  const els = {
    lobby: $('#lobbyView'), roomView: $('#roomView'), roomList: $('#roomList'), roomCount: $('#roomCount'), roomsAutoStatus: $('#roomsAutoStatus'),
    lobbyMessage: $('#lobbyMessage'), title: $('#liveTitle'), preview: $('#localPreview'), previewBg: $('#localPreviewBg'), previewWrap: $('#previewWrap'), previewEmpty: $('#previewEmpty'), previewEmptyTitle: $('#previewEmptyTitle'), previewEmptyText: $('#previewEmptyText'),
    mediaInfo: $('#mediaInfo'), connectionDot: $('#connectionDot'), connectionText: $('#connectionText'),
    roomTitle: $('#roomTitle'), roomMeta: $('#roomMeta'), roleBadge: $('#roleBadge'), likeCount: $('#likeCount'),
    stage: $('#stage'), grid: $('#videoGrid'), stageEmpty: $('#stageEmpty'), hearts: $('#heartLayer'),
    playerList: $('#playerList'), playerCount: $('#playerCount'), guestRequests: $('#guestRequests'),
    chatList: $('#chatList'), chatInput: $('#chatInput'), ranking: $('#rankingList'),
    gameCatalog: $('#gameCatalog'),
    activeGame: $('#activeGame'), gameStatus: $('#gameStatus'), giftDialog: $('#giftDialog'),
    giftGrid: $('#giftGrid'), giftMessage: $('#giftMessage'), toast: $('#toast'),
    battleBody: $('#battleBody'), battleStatus: $('#battleStatus'), giftStrip: $('#giftStrip'),
    gameHint: $('#gameHint'),
    micBtn: $('#micBtn'), cameraBtn: $('#cameraBtn'), guestBtn: $('#guestBtn'), endBtn: $('#endBtn'),
    hostAvatar: $('#hostAvatar'), hostName: $('#hostName'), hostHearts: $('#hostHearts'),
    followHostBtn: $('#followHostBtn'), viewerPill: $('#viewerPill'),
    rankChip: $('#rankChip'), guestReqChip: $('#guestReqChip'), guestReqBar: $('#guestReqBar'),
    viewerList: $('#viewerList'), viewerCount: $('#viewerCount'),
    interactiveChip: $('#interactiveChip'), interactivePanel: $('#interactivePanel'),
    interactiveBody: $('#interactiveBody'), interactiveStatus: $('#interactiveStatus'),
    interactiveCount: $('#interactiveCount'),
    giftAction: $('#giftAction'), giftActionTitle: $('#giftActionTitle'),
    giftActionNote: $('#giftActionNote'), giftActionForm: $('#giftActionForm'),
    giftActionError: $('#giftActionError'), giftDialogNote: $('#giftDialogNote'),
    reconnectBar: $('#reconnectBar'), reconnectText: $('#reconnectText'), rejoinBtn: $('#rejoinLiveBtn'),
    toolsBtn: $('#toolsBtn'), toolsMenu: $('#toolsMenu'),
    fullscreenBtn: $('#fullscreenBtn'), guestRequestBtn: $('#guestRequestBtn'), stageHint: $('#stageHint')
  };

  /* 112 (6611-6612): Live zeigt und sendet das rohe Kamerabild.
     Keine Overlay-/Farb-Auswahl, kein Sende-Canvas, keine
     Zusatz-Skripte. Alte gespeicherte Auswahl wird geloescht,
     damit nichts Unsichtbares weiterwirkt. */
  try{ localStorage.removeItem('flivantoCameraFilter'); }catch(e){}
  function esc(v){return String(v ?? '').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]))}
  /*153/12071-12078 BlindCoHost/PublikumsRegie/Highlight ehrlich:
    lokaler Speicher flv:ideen152 (wie Home), kein Server-Flag,
    keine Fake-Stimmen/Clips. TURN fehlt weiter (syncTurnHint135).*/
  function ideen153Load(){ try{ const v=JSON.parse(localStorage.getItem('flv:ideen152')||'{}');
    return v&&typeof v==='object'&&!Array.isArray(v)?v:{}; }catch(e){ return {}; } }
  function ideen153Save(o){ try{ localStorage.setItem('flv:ideen152',JSON.stringify(o)); return true; }catch(e){ return false; } }
  function blind153(){ return ideen153Load().blindCohost===true; }
  function regieDraft153(){ const d=ideen153Load().regie;
    if(!d||typeof d!=='object'||Array.isArray(d)) return null;
    const q=String(d.q||'').trim().slice(0,120);
    const opts=(Array.isArray(d.opts)?d.opts:[]).map(x=>String(x||'').trim().slice(0,40)).filter(Boolean).slice(0,4);
    const low=opts.map(x=>x.toLowerCase());
    return q.length>=3&&opts.length>=2&&new Set(low).size===low.length?{q,opts}:null; }
  function syncBlindBtn153(){ const b=document.getElementById('blindBtn153'); if(!b) return;
    const on=blind153(); b.setAttribute('aria-pressed',String(on));
    const sp=b.querySelector('span'); if(sp) sp.textContent=on?'Blind-CoHost: an (Kamera aus)':'Blind-CoHost: aus'; }
  const escAttr141 = v => String(v ?? '').replace(/["\\]/g,'\\$&'); // 141 Selector-sicher ohne CSS.escape (alte WebViews)
  /* 118 (7217): Jeden Track einzeln stoppen - ein werfender Track
     darf die restlichen (Kamera/Mikro/Bildschirm/Voice) nicht
     weiterlaufen lassen. */
  function stopAllTracks118(stream){
    try{ (stream?.getTracks?.() || []).forEach(t=>{
      try{ t.onended = null; t.onmute = null; t.onunmute = null; }catch(e){}
      try{ t.stop(); }catch(e){}
    }); }catch(e){}
  }
  // 104 (5812): Test-Bots gehen zum Testen live - sie muessen
  // ueberall als Bot erkennbar sein (Kachel/Liste/Chat/Spiel/
  // Anfrage/Rangliste laufen alle ueber nameOf), nie als Mensch
  // oder Support. Nur echtes true/1 zaehlt (kein "false"-String).
  function isTestBot(p){ const f=v=>v===true||v===1||v==='1'||v==='true'; /* 144 DB-Text-Flag */
    return f(p?.is_test_bot) || f(p?.host_is_test_bot); }
  function capText(v,max){ const s = String(v ?? '').slice(0,max);
    return /[\ud800-\udbff]$/.test(s) ? s.slice(0,-1) : s; } // 104 kein halbes Emoji
  function nameOf(p){ // 95: nur echte Strings, sonst crashte initial().trim()
    const n = typeof p?.display_name === 'string' && p.display_name.trim() ? p.display_name
      : typeof p?.username === 'string' && p.username.trim() ? p.username : '';
    const baseName = capText(n || 'Flivanto',80); // 102 Riesen-Name deckeln
    // Anzeigename "🤖 Test-Bot N" ist schon gekennzeichnet - nicht doppeln.
    if(!isTestBot(p) || /🤖\s*Test-Bot/i.test(baseName)) return baseName;
    return baseName + (baseName.includes('🤖') ? ' · Test-Bot' : ' · 🤖 Test-Bot'); /* 144 nur 1x */
  }
  // 93 100x: Zaehler vom Server nie als NaN/negativ anzeigen - ein
  // kaputter likes_count machte likesShown per Math.max(NaN) fuer die
  // ganze Sitzung zu "♥ NaN".
  function countOf(v){ // 146 (10046): nur echte Zahlen zaehlen - true/'7'/[] waren Fake-Zaehler (1/7/0)
    return typeof v === 'number' && Number.isFinite(v)
      ? Math.min(Number.MAX_SAFE_INTEGER,Math.max(0,Math.floor(v))) : 0; }
  /* 114 (6816): Zaehler/Status quasi live, aber ohne Flackern -
     Poll (2 s) / Auto-Liste (5 s) schreiben Text/Aria nur bei
     echter Aenderung ins DOM. */
  function setText(el,txt){ if(el && el.textContent !== txt) el.textContent = txt; }
  function setAriaLabel(el,txt){ if(el && el.getAttribute('aria-label') !== txt)
    el.setAttribute('aria-label',txt); }
  /* Snapshot 87 (KI2, 4114-4117): Widerspruch in der Server-Antwort
     (success:false/error/status failed neben ok:true) ist kein Erfolg.
     api() wirft nur bei ok===false/HTTP-Fehler; ohne diese Pruefung
     meldeten Geschenk/Chat/Battle/Umfrage Fake-Erfolge. */
  function echoBad(data){ return !data || typeof data !== 'object'
    || data.success === false || data.ok === false
    || (typeof data.error === 'string' && data.error !== '')
    || ['failed','error'].includes(String(data.status || '').toLowerCase()); }
  /* Snapshot 53 (KI3): Profilbilder (avatar_url) ueberall im Live –
     Host-Pille + Host-/Gast-Kacheln, Gaeste-/Zuschauerliste, Gast-
     Anfragen, Chat, Geschenke-/Spiele-Rangliste, Lobby-Karten.
     Kein Fake-Bild: nur echte avatar_url (https oder eigener Pfad,
     kein protokoll-relatives //), sonst Initialen. Laedt das Bild
     nicht, ersetzt der Fehler-Handler es durch die Initialen. */
  function initial(p){
    const words = nameOf(p).replace(/🤖/g,' ').trim().split(/\s+/).filter(Boolean); // 104 Initialen ohne Bot-Symbol
    const letters = words.slice(0,2).map(w=>[...w][0] || '').join('').toUpperCase();
    return letters || 'F';
  }
  function safeAvatarUrl(u){ // 104+144/9854: nur eigener Pfad, fremdes https = Tracking-Abruf
    const v = String(u ?? '').trim();
    if(!v || v.length > 2048 || /[\u0000-\u0020\u007f\\]/.test(v)) return '';
    if(/^\/(?!\/)/.test(v))
      return /^\/(api\/)?(media|profile\/(avatar|banner))\/[A-Za-z0-9]/.test(v)
        && !v.includes('//') && !v.split('/').includes('..') ? v : '';
    try{ const url = new URL(v);
      if(url.origin !== location.origin || url.username || url.password) return '';
      return safeAvatarUrl(url.pathname + url.search);
    }catch(e){ return ''; }
  }
  /* 135 (8951, Hats: Profilbild nur F): Live-Payload traegt
     avatar_url nur aus users.avatar_url (Alt-Spalte); das echte
     Bild liegt in profile_media und wird per Username serviert
     (/api/profile/avatar/<name>, Server prueft Block/Alter/
     Verifizierung, 404 ohne Bild). Fehlt avatar_url, ist der
     Username der ehrliche Fallback statt nur Initialen/F.
     404 (kein Bild) wird 5 Min. negativ gecacht, damit Listen
     nicht bei jedem Poll erneut anfragen; danach neuer Versuch
     (Bild kann inzwischen hochgeladen sein). Test-Bots ohne
     Bild fragen gar nicht erst an. */
  const avatarMiss135 = new Map(); // username -> bis wann kein Bild
  function avatarFallback135(p){
    /*147 Explizites avatar_url=null/'' (entfernt/privat)
      schlaegt Username-Fallback wie im Chat - sonst kam
      das entfernte Bild im Live zurueck. */
    if(p && 'avatar_url' in p && (p.avatar_url===null ||
      (typeof p.avatar_url==='string' && !p.avatar_url.trim()))) return '';
    const u = typeof p?.username === 'string' ? p.username.trim() : '';
    if(!/^[A-Za-z0-9][A-Za-z0-9._-]{0,63}$/.test(u) || isTestBot(p)) return '';
    if((avatarMiss135.get(u) || 0) > Date.now()) return '';
    return '/api/profile/avatar/' + u;
  }
  function avatarUrlOf(p){ return safeAvatarUrl(p?.avatar_url || p?.host_avatar_url)
    || avatarFallback135(p); }
  /* Gast-Anfragen/Spiele-Rangliste liefert der Server ohne avatar_url:
     echtes Bild dann aus der Teilnehmerliste holen, sonst Initialen. */
  function withAvatar(p){
    if(!p || typeof p !== 'object') return p;
    const parts = Array.isArray(state.room?.participants) ? state.room.participants : [];
    const part = parts.find(x=>x && typeof x === 'object'
      && String(x.user_id) === String(p.user_id)); // 104 Null-Zeile crasht nicht
    if(!part) return p;
    return {...p, username: p.username || part.username,
      avatar_url: avatarUrlOf(p) ? p.avatar_url : part.avatar_url,
      is_test_bot: isTestBot(p) || isTestBot(part), // 104 Bot-Kennzeichnung mitnehmen
      premium: p.premium === true || part.premium === true}; // 4216
  }
  function premiumMark(p){ return p?.premium === true ? ' ⭐' : ''; }
  /*153/12332: kleine Avatare (28-46px) als 96px-Thumbnail,
     grosse Kachel (bis 190px) behaelt das Hauptbild.*/
  const thumb153 = u => u && /\/profile\/avatar\//.test(u)
    && !/[?&]thumb=/.test(u)
    ? u + (u.includes('?') ? '&' : '?') + 'thumb=1' : u;
  function avatarHtml(p, cls = 'player-avatar'){
    const url = thumb153(avatarUrlOf(p));
    return `<div class="${cls}" aria-hidden="true">${url
      ? `<img src="${esc(url)}" alt="" loading="lazy" decoding="async" referrerpolicy="no-referrer" data-avatar-img data-initial="${esc(initial(p))}">`
      : esc(initial(p))}</div>`;
  }
  /* Kaputtes/fehlendes Bild -> Initialen statt leerem Kreis oder
     Broken-Image-Symbol. Capture, weil img-error nicht bubbelt. */
  document.addEventListener('error', e=>{
    const img = e.target;
    if(img?.tagName !== 'IMG' || !img.hasAttribute('data-avatar-img')
       || !img.parentElement) return;
    /* 135: Ein Ladefehler (Netz weg, Avatar-Endpunkt kurz 404,
       gecachte Fehlerantwort) wurde als Initialen/F fest
       gecacht: dataset.key/url + Render-Signaturen blieben
       gleich, also kam das Profilbild nie wieder, obwohl es
       da ist. Jetzt: bis 2 Retrys mit Cache-Bust (versionierte
       URL bleibt versioniert, nur r= umgeht die Fehler-Cache),
       erst dann Initialen - und Eltern-Key loeschen +
       Retry-Zeit setzen, damit Host-Pille/Kachel/Lobby-Karte
       beim naechsten Poll nach 30 s echt neu laden. */
    const tries = Number(img.dataset.avatarRetry || 0);
    const src = img.getAttribute('src') || '';
    /* Unversionierter Fallback in Listen/Chat: 404 heisst fast
       immer echt kein Bild - kein Retry-Spam fuer 100 Zuschauer,
       Negativ-Cache unten genuegt. Host/Kachel/Lobby + echte
       versionierte URLs bekommen die Retrys. */
    const maxTries135 = /[?&]v=/.test(src)
      || img.parentElement.matches('.host-avatar,.room-avatar,.avatar') ? 2 : 0;
    if(tries < maxTries135 && src){
      img.dataset.avatarRetry = String(tries + 1);
      /*153/11957: r= kannte der Server nicht - die Retry-URL
        galt mit ?v=<ETag> weiter als versioniert/immutable.
        flvretry= ist der bekannte Einmal-Buster (nie immutable),
        alte r=/flvbust= gleich mit raus. */
      const base = src.replace(/([?&])(r|flvretry|flvbust)=\d+&?/g,'$1')
        .replace(/[?&]$/,'');
      setTimeout(()=>{ if(img.isConnected)
        img.src = base + (base.includes('?') ? '&' : '?')
          + 'flvretry=' + Date.now(); }, tries ? 3000 : 800);
      return;
    }
    const m135 = /^\/api\/profile\/avatar\/([A-Za-z0-9][A-Za-z0-9._-]*)(\?|$)/.exec(src);
    if(m135 && !/[?&]v=/.test(src)) // unversionierter Fallback: kein Bild (5 Min. Ruhe)
      avatarMiss135.set(m135[1],Date.now() + 300000);
    const parent = img.parentElement;
    parent.textContent = img.dataset.initial || 'F';
    delete parent.dataset.url; delete parent.dataset.key;
    parent.dataset.avatarRetryAt = String(Date.now() + 30000);
  }, true);
  /* 107 (6118): "Interner Fehler" nie roh zeigen, egal aus welcher
     Quelle (API, Medien, Alt-Code): zentral im Toast entschaerfen,
     nicht nur in api(). Server-Interna (SQL/Stack/Exception) auch. */
  const SERVER_ERROR_TEXT = 'Der Live-Server meldet einen Fehler – nicht deine Schuld. Bitte gleich erneut tippen.';
  /* 112 (6619): Nicht pauschal - Status ehrlich nennen (500 =
     Serverfehler, 502/503/504 = gerade nicht erreichbar/ueberlastet),
     Roh-Interna (SQL/Stack) bleiben draussen, Retry steht dabei. */
  function serverErrorText(status){
    const n = Number(status);
    if(n === 502 || n === 503 || n === 504)
      return 'Der Live-Server ist gerade nicht erreichbar (' + n + ') – nicht deine Schuld. Wir versuchen es weiter, oder tippe erneut.';
    if(Number.isFinite(n) && n >= 500)
      return 'Der Live-Server meldet einen Fehler (' + n + ') – nicht deine Schuld. Bitte gleich erneut tippen.';
    return SERVER_ERROR_TEXT;
  }
  function safeErrorText(text){
    const t = String(text ?? '');
    return /interner fehler|internal[_ ]?(server )?error|sqlite|d1[_ ]?(error|exception)|stack ?trace|traceback|uncaught exception/i.test(t)
      ? SERVER_ERROR_TEXT : t;
  }
  function toast(text){
    els.toast.textContent = safeErrorText(text); els.toast.classList.add('show');
    clearTimeout(toast.t); toast.t = setTimeout(()=>els.toast.classList.remove('show'),3200);
  }
  /* 108 (6211): Animationen NIE zeitgleich, strikt Queue.
     Eine einzige Queue fuer alle Einmal-Animationen im Live
     (Herzen, Gluecksrad, Wuerfel, Figur, Arschtritt, Flug,
     Scherben, Blitz, Gewinn): der naechste Schritt startet erst,
     wenn der vorige VOLLSTAENDIG fertig ist (Dauer = echte
     Animationsdauer, nicht nur Start-Abstand). Spiel-/Blitz-/
     Rad-Schritte sind essential: sie springen vor wartende
     Herzen (nie vor den laufenden Schritt, nie untereinander
     vertauscht), damit ein Herz-Spam kein Spiel blockiert.
     Nicht-essential ist gedeckelt (Herzen max. 3 wartend,
     Ueberlauf verworfen, Zaehler zaehlt trotzdem). Raumwechsel
     (clearAnimQueue) verwirft alles Wartende der alten Sitzung
     und loest deren Promises ehrlich mit false. Dauerhafte
     Ambient-Loops (Ziel-Figuren-Tanz 6215, Pulsieren der
     ziehbaren Figur, Pulsieren) sind keine Einmal-Animation
     und laufen bewusst weiter - sie verdecken keinen Schritt.
     Reduced Motion: Schritte ohne Wartezeit, Reihenfolge bleibt. */
  function reducedMotion(){
    try{ return !!window.matchMedia?.('(prefers-reduced-motion: reduce)').matches; }
    catch(e){ return false; }
  }
  let animGen = 0, animRunning = null, animQueue108 = [];
  function animPendingCount(){ return animQueue108.length + (animRunning ? 1 : 0); }
  function animRemainingMs(){
    const now = Date.now();
    let ms = animRunning ? Math.max(0,animRunning.endsAt - now) : 0;
    // Nur Essential-Schritte zaehlen: Herzen dahinter blockieren
    // weder Wuerfel-Sperre noch 10s-Uhr (sie springen davor).
    animQueue108.forEach(j=>{ if(j.essential) ms += reducedMotion() ? 0 : j.ms; });
    return ms;
  }
  function pumpAnimQueue(){
    if(animRunning) return;
    while(animQueue108.length){
      const job = animQueue108.shift();
      if(job.gen !== animGen){ job.resolve(false); continue; }
      let guardOk = true;
      try{ guardOk = !job.guard || !!job.guard(); }catch(e){ guardOk = false; }
      if(!guardOk){ job.resolve(false); continue; }
      animRunning = job;
      job.endsAt = Date.now() + (reducedMotion() ? 0 : job.ms);
      let ok = true; let fnDone;
      try{ fnDone = Promise.resolve(job.fn()).catch(()=>{ ok = false; }); }
      catch(e){ ok = false; fnDone = Promise.resolve(); }
      const wait = reducedMotion() ? 0 : job.ms;
      const timer = wait > 0 ? new Promise(r=>setTimeout(r,wait)) : Promise.resolve();
      // 120 (7411): Ein haengender async Schritt (Promise loest nie
      // auf) darf Queue + Spiel-Gates nicht fuer immer blockieren.
      // Echte Schritte sind synchrone DOM-Animationen; nach
      // Dauer + 4 s gilt der Schritt ehrlich als fehlgeschlagen
      // und der naechste laeuft strikt danach, nie zeitgleich
      // mit einem noch sichtbaren Schritt.
      const fnCapped = Promise.race([fnDone,
        new Promise(r=>setTimeout(()=>{ ok = false; r(); }, wait + 4000))]);
      Promise.all([fnCapped,timer]).then(()=>{ if(animRunning === job) animRunning = null;
        job.resolve(ok); pumpAnimQueue(); }); // 108: async Schritt + Dauer, nie zeitgleich
      return;
    }
  }
  function enqueueAnim(label,ms,fn,opts = {}){
    if(typeof fn !== 'function') return Promise.resolve(false);
    const name = String(label || 'anim').slice(0,40);
    const essential = !!opts.essential;
    if(!essential){
      const same = animQueue108.filter(j=>j.label === name).length
        + (animRunning && animRunning.label === name ? 1 : 0);
      const maxSame = Number.isFinite(Number(opts.maxSame)) ? Number(opts.maxSame) : 6;
      if(same >= maxSame || animQueue108.length >= 12)
        return Promise.resolve(false);
    }
    if(essential && animQueue108.length >= 32){
      /* 114 (6818): Veraltete Schritte (alte Sitzung/Guard aus)
         rauswerfen, sie duerfen den Deckel nicht fuellen. Bleibt
         die Queue echt voll, meldet onReject synchron, damit das
         Board seine Gates oeffnet statt pausiert/unsichtbar
         (Gewinn-Banner) zu bleiben. */
      animQueue108 = animQueue108.filter(j=>{
        let keep = j.gen === animGen;
        if(keep && j.guard){ try{ keep = !!j.guard(); }catch(e){ keep = false; } }
        if(!keep) j.resolve(false);
        return keep;
      });
      if(animQueue108.length >= 32){
        // 116 (7017): Gate NICHT sofort oeffnen - das liefe
        // zeitgleich zur laufenden Animation.
        // 117 (7118): Auch nicht alle abgelehnten Gates auf
        // einmal nach Queue-Ende (Wuerfel+Figur+Tritt+Flug+
        // Scherben+Gewinn zeitgleich). Der onReject-Schritt
        // reiht sich nach dem Abfluss selbst wieder essential
        // in die Queue ein und laeuft dort strikt nacheinander
        // mit seiner echten Dauer; Guard entscheidet weiter,
        // ob der Schritt noch aktuell ist. Nur nach mehreren
        // vergeblichen Versuchen (Queue dauerhaft voll) oeffnet
        // das Gate direkt, damit nichts pausiert haengen bleibt.
        const reject117 = opts.onReject, guard117 = opts.guard;
        const retry117 = Math.max(0, Math.floor(Number(opts._rejectRetry) || 0));
        const gen118 = animGen; // 118: Clear/Raumwechsel verwirft auch wartende Reject-Timer
        if(reject117) setTimeout(()=>{
          if(gen118 !== animGen) return;
          let ok117 = true;
          try{ ok117 = !guard117 || !!guard117(); }catch(e){ ok117 = false; }
          if(!ok117) return;
          // 118 (7218): Gate NIE direkt oeffnen (auch nicht nach
          // vielen Versuchen) - das liefe zeitgleich zur laufenden
          // Animation. Immer wieder essential einreihen; die Queue
          // fliesst ab (jeder Schritt gedeckelt), Guard verwirft
          // Veraltetes. Abstand waechst gedeckelt gegen Timer-Spam.
          enqueueAnim(name,ms,()=>reject117(),
            {essential:true,guard:guard117,onReject:reject117,
             _rejectRetry:retry117 + 1});
        }, animRemainingMs() + 50 + Math.min(2000, retry117 * 250));
        return Promise.resolve(false); // 110/6477 Essential-Deckel
      }
    }
    return new Promise(resolve=>{
      const job = {label:name,essential,gen:animGen,guard:opts.guard,fn,resolve,
        ms:Math.max(0,Math.min(10000,Math.round(Number(ms) || 0))),endsAt:0};
      if(essential){
        const at = animQueue108.findIndex(j=>!j.essential);
        if(at < 0) animQueue108.push(job); else animQueue108.splice(at,0,job);
      }else animQueue108.push(job);
      pumpAnimQueue();
    });
  }
  function clearAnimQueue(){
    animGen++;
    const dropped = animQueue108; animQueue108 = [];
    dropped.forEach(j=>j.resolve(false));
    // 110 (6416): Auch der laufende Schritt der alten Sitzung wird
    // abgebrochen (Promise ehrlich false, Wartezeit faellt weg) -
    // sonst blockierte er bis 2,4 s (Gluecksrad) die erste Animation
    // des neuen Lives bzw. lief optisch in sie hinein. Sein Timer
    // laeuft leer aus: pumpAnimQueue prueft animRunning === job.
    if(animRunning){ const running = animRunning; animRunning = null;
      running.resolve(false); }
    // 126 (8012): Sichtbare Herz-/Blitz-Knoten der alten Sitzung
    // sofort raus, sonst liefen sie zeitgleich zur ersten
    // Animation des neuen Lives weiter.
    try{ els.hearts?.replaceChildren();
      els.activeGame?.querySelectorAll('.blitz108,.ludo-magic-sparks').forEach(el=>el.remove()); }catch(e){} // 129 Zauber-Funken nie in neue Sitzung
  }
  function clearFsState144(){ // 144 (9831) s. leaveRoom/pagehide
    document.body.classList.remove('fs140','fs141');
    const b = els.fullscreenBtn;
    if(b){ b.setAttribute('aria-pressed','false'); b.textContent = '⛶';
      b.setAttribute('aria-label','Vollbild'); b.title = 'Vollbild (F)';
      b.classList.remove('is-busy'); b.removeAttribute('aria-busy'); }
  }
  function exitFs(){ // 143 (9731): nur eigenes Live-Vollbild beenden, nie ein fremdes Element (z. B. Shell/Video) aus dem Vollbild werfen
    const fsEl143 = document.fullscreenElement || document.webkitFullscreenElement;
    if(fsEl143 !== els.roomView) return Promise.resolve();
    try{ const r=(document.exitFullscreen||document.webkitExitFullscreen)?.call(document); return r?.catch ? r.catch(()=>{}) : Promise.resolve(); }catch(e){ return Promise.resolve(); } } // 140 (9442) awaitbar, Aufrufer ohne await unveraendert
  function setBusy(btn,on){
    if(!btn) return;
    btn.disabled = !!on;
    btn.classList.toggle('is-busy',!!on);
    if(on) btn.setAttribute('aria-busy','true'); else btn.removeAttribute('aria-busy');
  }
  function setImmersive(on){
    // 120 (7419): Sanfter Neustart der Shell erkennt Live auch
    // ohne navCurrentSrc/immersive-Klasse (data-in-call), nie
    // mitten in Live/Spiel/Anruf neu laden.
    if(on) document.documentElement.dataset.inCall = 'true';
    else delete document.documentElement.dataset.inCall;
    document.documentElement.classList.toggle('in-room',!!on);
    document.body.classList.toggle('in-room',!!on);
    if(!on){ $$('.panel.sheet-open').forEach(el=>el.classList.remove('sheet-open')); syncBackStack(); }
    if(window.parent!==window)
      window.parent.postMessage({type:'flivanto:live-immersive',on:!!on},location.origin);
  }
  /* 112 (6612): Kein Fremd-Video-Code im Live. Die Shell erfaehrt
     ueber flivanto:live-immersive (setImmersive), dass ein Live
     laeuft, und stoppt eigene Wiedergabe selbst. */
  function openSheet(sel){
    const el=$(sel); if(!el) return null;
    if(els.toolsMenu) els.toolsMenu.hidden = true;
    els.toolsBtn?.setAttribute('aria-expanded','false');
    const ep = $('#emojiPicker'); if(ep) ep.hidden = true;
    const was=el.classList.contains('sheet-open');
    $$('.panel.sheet-open').forEach(el2=>el2.classList.remove('sheet-open'));
    if(!was) el.classList.add('sheet-open');
    syncBackStack(); // 71 (2512): Panel = eigene Zurueck-Ebene
    return was?null:el;
  }
  /* Snapshot 71 (KI2, 2511-2516): Handy-Zurueck = genau eins zurueck.
     Ebenen: Lobby (kein eigener Eintrag, Zurueck geht in den
     Shell-Verlauf bzw. beendet erst ganz am Anfang) -> Raum ->
     Anordnen/Emoji/Panel (auch Spielansicht)/Werkzeug-Menue ->
     Geschenk-Dialog -> Geschenk-Aktionsformular. Jede Ebene bekommt
     einen Verlaufseintrag im Live-iframe (joint history mit der
     Shell, deren Menue/Sheet-Eintrag darueber unberuehrt bleibt).
     Manuelles Schliessen verbraucht den Eintrag NICHT per
     history.back() (asynchron: schnelles Schliessen+Oeffnen, z. B.
     Geschenk-Dialog -> Aktions-Panel, wuerde den neuen Eintrag
     fressen): der Eintrag wird synchron als verbraucht markiert
     (replaceState) und ein Zurueck-Druck ueberspringt verbrauchte/
     veraltete Eintraege automatisch, bis genau eine sichtbare
     Ebene schliesst. Vorwaerts in eine geschlossene Ebene wird so
     neutralisiert statt sie wieder zu oeffnen. */
  let backStack = [], backClosing = false, backLeftRoomId = null;
  let cancelVoiceRecording = null; // 89: bind() setzt den Recorder-Abbruch (Zurueck/Verlassen/pagehide)
  let syncChatMode116 = null; // 116 (7015) bind() setzt Text/Voice-Sync, enterRoom ruft ihn
  let activeVoiceAudio = null, activeVoiceReset = null; // 90: nur eine Sprachnachricht gleichzeitig, Stopp bei Raumwechsel
  let voicePlaySeq124 = 0; // 124 (7813) Lade-Rennen: Alt-Ladevorgang spielt nie
  let stopVoicePreview127 = null; // 127 (8113) bind() setzt Vorschau-Pause (Chat-Voice/Vorschau nie zeitgleich)
  function stopVoicePlayback(){ voicePlaySeq124++; if(activeVoiceReset) activeVoiceReset(); }
  function backLevels(){
    if(!state.room) return [];
    const lv = ['room:' + state.room.id];
    if(state.arrangeMode) lv.push('arrange');
    const ep = $('#emojiPicker');
    if(ep && !ep.hidden) lv.push('emoji');
    const panel = $('.panel.sheet-open');
    if(state.voiceRecording || state.voiceStarting || (state.voicePreview && !state.voiceSending)) lv.push('voice'); // 93 auch Mikro-Startphase // 90/92: Aufnahme/Vorschau im Chat-Overlay unter Panel/Menue - Zurueck bricht/verwirft erst sie (nicht das Live); waehrend des Sendens keine Ebene (Upload laeuft sitzungsfest weiter)
    if(panel) lv.push('panel:' + (panel.id || 'panel'));
    if(els.toolsMenu && !els.toolsMenu.hidden) lv.push('tools');
    if(els.giftDialog?.open) lv.push('dialog');
    if(els.giftDialog?.open && state.interactive.formGift) lv.push('giftform');
    return lv;
  }
  function backUrl(){
    return state.room ? '#live/' + encodeURIComponent(state.room.id)
      : location.pathname + location.search;
  }
  function syncBackStack(){
    if(backClosing) return;
    const want = backLevels();
    let common = 0;
    while(common < want.length && common < backStack.length
      && want[common] === backStack[common]) common++;
    try{
      if(common < backStack.length || want.length < backStack.length){
        /* Ebene(n) manuell geschlossen/gewechselt: aktuellen Eintrag
           synchron als verbraucht markieren (Tiefe = neue Ebene). */
        history.replaceState({flvLive:1,depth:common,spent:1,
          level:want[common - 1] || 'lobby'},'',backUrl());
      }
      for(let i = common; i < want.length; i++)
        history.pushState({flvLive:1,depth:i + 1,level:want[i]},'',backUrl());
    }catch(e){ /* Verlauf nicht verfuegbar: Live bleibt nutzbar */ }
    backStack = want;
  }
  function closeBackLevel(level){
    if(level === 'giftform'){ closeGiftActionForm(); return; }
    if(level === 'dialog'){ if(els.giftDialog.open) els.giftDialog.close(); return; }
    if(level === 'tools'){
      if(els.toolsMenu) els.toolsMenu.hidden = true;
      els.toolsBtn?.setAttribute('aria-expanded','false'); return;
    }
    if(level === 'emoji'){
      const ep = $('#emojiPicker'); if(ep) ep.hidden = true;
      $('#emojiBtn')?.setAttribute('aria-expanded','false'); return;
    }
    if(level === 'arrange'){ setArrangeMode(false); return; }
    if(level === 'voice'){ cancelVoiceRecording?.(); return; } // 89
    if(level.startsWith('panel:')){
      /* Spielansicht/Panel schliessen beendet kein Spiel und kein
         Live: das Spiel laeuft serverseitig weiter, erneut oeffnen
         zeigt denselben Stand. */
      $$('.panel.sheet-open').forEach(el=>el.classList.remove('sheet-open'));
      return;
    }
  }
  function onLivePopState(){
    const entry = history.state;
    const toDepth = entry && entry.flvLive ? Number(entry.depth) || 0 : 0;
    const ui = backLevels();
    if(toDepth >= ui.length){
      /* Verbrauchter/veralteter Eintrag (manuell geschlossen) oder
         Vorwaerts in geschlossene Ebene: automatisch weiter, damit
         ein Druck genau eine sichtbare Ebene schliesst. In der
         Lobby fuehrt das in den Shell-Verlauf bzw. beendet erst
         am allerersten Eintrag (Anfang). */
      try{ history.back(); }catch(e){}
      return;
    }
    backClosing = true;
    try{
      /* Oberste Ebene(n) bis zur Ziel-Tiefe schliessen, Raum zuletzt. */
      for(let i = ui.length - 1; i >= Math.max(toDepth,1); i--){
        const level = ui[i];
        if((level === 'dialog' || level === 'giftform') && state.giftSending){ // 4027 Formular waehrend Buchung wie Dialog halten
          /* Wie Esc/X: waehrend der Buchung nicht schliessen, Ebene
             wieder eintragen, naechster Druck schliesst danach. */
          toast('Geschenk wird gerade gesendet – einen Moment bitte.');
          backStack = ui.slice(0,i);
          backClosing = false; syncBackStack(); return;
        }
        closeBackLevel(level);
      }
      if(toDepth === 0 && state.room){
        const roomId = state.room.id;
        const leaving = leaveRoom(false);
        if(state.room && sameRoomId(state.room.id,roomId)){
          /* Host-Schutz: erster Druck beendet nichts, er warnt nur
             (leaveRoom hat scharf gestellt). Raum-Ebene wieder
             eintragen, sonst beendete der naechste Druck die App
             statt das Live. Zweiter Druck im Zeitfenster beendet
             sauber, danach gilt wieder Lobby -> Shell-Verlauf. */
          backStack = [];
          backClosing = false; syncBackStack(); return;
        }
        backLeftRoomId = roomId; // Hash-Traversal darf nicht neu beitreten
        if(leaving && leaving.catch) leaving.catch(()=>{});
      }
      backStack = backLevels();
    }finally{ backClosing = false; }
  }
  function syncKeyboardInset(){
    // Manche Android-WebViews verkleinern das Fenster bei Tastatur nicht;
    // dann wuerde die Eingabezeile unter der Tastatur liegen. --kb hebt
    // Chat, Symbol-Spalte und Sheets an. Schrumpft das Fenster selbst
    // (interactive-widget=resizes-content), bleibt --kb 0 (kein Doppelhub).
    const vv = window.visualViewport;
    const kb = vv ? Math.max(0, Math.round(window.innerHeight - vv.height - vv.offsetTop)) : 0;
    document.documentElement.style.setProperty('--kb', (kb > 80 ? kb : 0) + 'px');
  }
  function loadLayoutPrefs(){
    try{
      const l = localStorage.getItem('flivanto-live-layout');
      if(['host-right','grid','host-top'].includes(l)) state.layout = l;
      const o = JSON.parse(localStorage.getItem('flivanto-live-tile-order') || '[]');
      if(Array.isArray(o)) state.tileOrder = [...new Set(o.map(Number).filter(id=>Number.isSafeInteger(id)&&id>0))].slice(0,20); // 148 Grid20: keine Doppel/Junk/Riesenliste
    }catch(e){}
    applyLayout();
  }
  function applyLayout(){
    els.stage.dataset.layout = state.layout;
    $$('[data-layout-btn]').forEach(b=>{
      const on = b.dataset.layoutBtn === state.layout;
      b.setAttribute('aria-checked',String(on));
      const check = b.querySelector('[data-layout-check]');
      if(check) check.textContent = on ? '✓' : '';
    });
  }
  function setLayout(mode){
    if(!['host-right','grid','host-top'].includes(mode)) return;
    state.layout = mode; applyLayout(); renderTiles();
    try{ localStorage.setItem('flivanto-live-layout',mode); }catch(e){}
    toast(mode === 'grid' ? 'Layout: Raster gleich groß.' : mode === 'host-top' ? 'Layout: Host oben, Gäste unten.' : 'Layout: Host groß, Gäste rechts.');
  }
  function saveTileOrder(){ // 91: Erfolg ehrlich melden, nicht raten
    try{ localStorage.setItem('flivanto-live-tile-order',JSON.stringify(state.tileOrder)); return true; }
    catch(e){ return false; }
  }
  function setArrangeMode(on){
    state.arrangeMode = !!on; state.arrangePick = null;
    els.stage.classList.toggle('arrange-mode',state.arrangeMode);
    const btn = $('#arrangeBtn');
    if(btn) btn.setAttribute('aria-pressed',String(state.arrangeMode));
    $$('.video-tile',els.grid).forEach(t=>t.classList.remove('arrange-pick'));
    if(state.arrangeMode) toast('Anordnen: zwei Gast-Kacheln antippen, sie tauschen den Platz.');
    syncBackStack(); // 71: Anordnen = eigene Zurueck-Ebene
  }
  function arrangeTap(tile){
    const id = Number(tile.dataset.userId);
    if(!id) return;
    if(tile.dataset.role === 'host'){
      // Host bleibt immer gross vorne; ein Tausch mit ihm wuerde
      // nichts aendern und darf nicht als gespeichert gemeldet werden.
      toast('Der Host bleibt groß vorne. Tippe zwei Gast-Kacheln an.');
      return;
    }
    if(state.arrangePick === null){
      state.arrangePick = id; tile.classList.add('arrange-pick');
      toast('Erste Kachel gewählt. Jetzt die zweite antippen.');
      return;
    }
    if(state.arrangePick === id){ setArrangeMode(false); toast('Anordnen beendet.'); return; }
    const current = $$('.video-tile',els.grid).map(t=>Number(t.dataset.userId));
    const a = current.indexOf(state.arrangePick), b = current.indexOf(id);
    if(a < 0){
      // Erste gewaehlte Person ist inzwischen weg: diese Kachel wird
      // ehrlich zur neuen ersten Wahl statt falschem "getauscht".
      state.arrangePick = id; tile.classList.add('arrange-pick');
      toast('Die erste Kachel ist weg. Diese ist jetzt gewählt – tippe die zweite an.');
      return;
    }
    if(b < 0){ setArrangeMode(false); renderTiles(); return; } // 91 kein Fake-Tausch
    [current[a],current[b]] = [current[b],current[a]];
    state.tileOrder = current;
    const saved = saveTileOrder();
    setArrangeMode(false); renderTiles();
    toast(saved ? 'Plätze getauscht und gespeichert.'
      : 'Plätze getauscht (Speichern ging hier nicht).');
  }
  function setConnection(ok,text){
    els.connectionDot.className = 'dot ' + (ok === true ? 'ok' : ok === false ? 'bad' : '');
    els.connectionText.textContent = text;
  }
  /* 98: Firewall-freundlich. Nach einem 429 (starke Rate-Limit-
     Firewall) wird lokal pausiert statt weiter zu feuern: Poll/
     Heartbeat/Listen/Aktionen warten ehrlich, nur Verlassen/
     Beenden geht immer raus (Sicherheit vor Drossel). Pause =
     Retry-After des Servers, sonst 5/10/20/40/60 s steigend. */
  function rateLimitWaitMs(){ return Math.max(0, state.rateLimitUntil - Date.now()); }
  function noteRateLimit(retryAfterSec){
    state.rateLimitStreak = Math.min(5,(state.rateLimitStreak || 0) + 1);
    const backoff = Math.min(60000, 5000 * 2 ** (state.rateLimitStreak - 1));
    const serverWait = Number.isFinite(retryAfterSec) && retryAfterSec > 0
      ? Math.min(300000, retryAfterSec * 1000) : 0;
    const wait = Math.max(backoff, serverWait);
    state.rateLimitUntil = Math.max(state.rateLimitUntil, Date.now() + wait);
    return wait;
  }
  function rateLimitError(){
    const sec = Math.max(1, Math.ceil(rateLimitWaitMs() / 1000));
    const err = new Error('Zu viele Anfragen gerade. Bitte ' + sec
      + ' s warten und dann erneut tippen.');
    err.status = 429; err.code = 'rate_limited'; err.retryAfterMs = rateLimitWaitMs();
    return err;
  }
  /* 105 (5911-5920): "Interner Fehler" (Server-500) nie roh zeigen -
     kein toter Text, keine Server-Interna, ehrlich: Server-Fehler,
     nicht die Schuld des Nutzers, erneut versuchen. Ausgang einer
     Aktion ist bei 500 genauso unsicher wie bei Netzfehler (kann
     schon gebucht/gesendet/gestartet sein): isUnsure() steuert
     ueberall denselben sicheren Retry (gleiche Idempotency-ID,
     Liste/Spielstand aktualisieren) statt Doppel-Aktion. Andere
     Server-Texte (4xx: Grund steht drin) bleiben, aber gedeckelt
     und ohne Steuerzeichen. */
  function apiErrorInfo(status,data){
    // 107 (6118): Fehlertext kann in error/message/detail stehen,
    // Code auch als internal/server_error - alles Server-Interna
    // wird zur ehrlichen Meldung, nie roh ("Interner Fehler").
    const raw = [data?.error,data?.message,data?.detail]
      .find(v=>typeof v === 'string' && v.trim()) || '';
    const server = Number(status) >= 500
      || /^(internal(_error)?|server_error)$/i.test(String(data?.code || ''))
      || safeErrorText(raw) !== raw;
    if(server) return {code:'server_error',serverError:true,
      message:serverErrorText(status)};
    const clean = capText(raw.replace(/[\u0000-\u001f\u007f]+/g,' ').trim(),200);
    const code = typeof data?.code === 'string' && /^[a-z0-9_:-]{1,64}$/i.test(data.code)
      ? data.code : undefined;
    return {code,serverError:false,message:clean};
  }
  function isUnsure(e){ return ['network','unconfirmed','server_error'].includes(e?.code); }
  async function api(path, options = {}){
    if(rateLimitWaitMs() > 0 && !/^\/live\/(leave|end)$/.test(path))
      throw rateLimitError();
    // Hartes Zeitlimit: kein ewiges Haengen bei schlechtem Netz, der
    // Fehler kommt ehrlich auf Deutsch und der naechste Poll versucht es neu.
    const ctrl = typeof AbortController !== 'undefined' ? new AbortController() : null;
    const timer = ctrl ? setTimeout(()=>ctrl.abort(), 15000) : null;
    let res;
    try{
      res = await fetch(apiBase + path, {
        ...options, // 122 (7620) Optionen duerfen CSRF/Content-Type nie ueberschreiben
        credentials:'include', cache:'no-store',
        headers:{...(options.headers||{}),'content-type':'application/json','x-flivanto-csrf':'1'}, // 123 (7711) erzwungene Header zuletzt
        signal: ctrl ? ctrl.signal : undefined,
        body: options.body && typeof options.body !== 'string' ? JSON.stringify(options.body) : options.body
      });
    }catch(e){
      if(timer) clearTimeout(timer);
      const err = new Error(e?.name === 'AbortError'
        ? 'Zeitüberschreitung. Bitte Verbindung prüfen und erneut tippen.'
        : 'Keine Verbindung zum Server. Bitte Internet prüfen und erneut tippen.');
      err.code = 'network'; throw err;
    }
    let data = {};
    // 121 (7512): Zeitlimit gilt auch fuer den Body - sonst hing
    // ein Poll bei halb offener Verbindung fuer immer (polling
    // blieb true, Auto-Live stand still, kein Retry).
    try{ const parsed = await res.json(); if(parsed && typeof parsed === 'object') data = parsed; }
    catch(e){ if(e?.name === 'AbortError'){ const err = new Error('Zeitüberschreitung. Bitte Verbindung prüfen und erneut tippen.'); err.code = 'network'; throw err; } }
    finally{ if(timer) clearTimeout(timer); }
    // 148: aktionsspezifisches Live-429 (Chat/Geschenk/...) pausiert
    // nicht global Poll/Heartbeat; nur Firewall-429 tut das.
    const actionRate148 = res.status === 429 && data.rate_scope === 'live_action';
    if(res.status === 429 && !actionRate148){
      const ra = Number(res.headers?.get?.('retry-after'));
      noteRateLimit(Number.isFinite(ra) ? ra : NaN);
    } else if(res.ok) state.rateLimitStreak = 0;
    // 90 (4417): Widerspruch ist nie Erfolg - auch zentral, nicht nur
    // an einzelnen Stellen (Follow/Spiel-Einladung/Moderation/Listen
    // meldeten sonst Fake-Erfolge). 'unconfirmed' = Ausgang unsicher,
    // Retry mit gleicher Idempotency-ID statt Doppel-Senden.
    // 93 (4718/4719): Leere/kaputte 200-Antwort ({}, HTML, kein ok)
    // ist nie Erfolg/Verbunden - alle Live-Endpunkte liefern ok:true.
    if(!res.ok || data.ok !== true || echoBad(data)){
      const info = apiErrorInfo(res.status,data); // 105 s. oben
      // 124 (7812): 410 = Funktion entfernt (Videochat/Filter/
      // Vorlagen/YouTube/eigene Videos) - ehrlich sagen, nie
      // "erneut tippen" raten, Ausgang ist sicher (nichts lief).
      const err = new Error(res.status === 410
        ? 'Diese Funktion gibt es nicht mehr (410). Live, Spiele und Geschenke im Live gehen weiter.'
        : actionRate148
        ? (info.message || 'Zu viele Aktionen. Bitte kurz warten.')
        : res.status === 429
        ? 'Zu viele Anfragen gerade. Bitte ' + Math.max(1,Math.ceil(rateLimitWaitMs()/1000)) + ' s warten und dann erneut tippen.'
        : info.message ? info.message
        : res.ok ? 'Nicht bestätigt. Bitte erneut tippen.'
        : 'Aktion gerade nicht möglich. Bitte erneut tippen.');
      err.status = res.status; err.code = res.status === 410 ? 'gone'
        : res.status === 429 ? 'rate_limited'
        : info.code || (res.ok ? 'unconfirmed' : undefined); err.data = data;
      err.serverError = info.serverError;
      if(res.status === 429) err.retryAfterMs = actionRate148 ? Math.max(1000,(Number(data.retry_after_seconds)||5)*1000) : rateLimitWaitMs(); // 148
      // Snapshot 69 (KI2, 2319): Block gilt im Live. Meldet der Server
      // eine Personen-Blockierung, sofort raus aus dem Raum
      // (Kamera/Mikro/Peers aus) statt Chat/Geschenke/Spiele weiter
      // anzubieten oder per recoverRoom wieder beizutreten.
      // Snapshot 77 (KI2, 3111-3120): Personen-Block meldet der
      // Server als 404 'live_unavailable' (kein Existenz-Oracle).
      // Code 'blocked' + 403 "🚫 Blockiert: ..." ist dagegen die
      // Content-Moderation (verbotenes Wort im Chat/Titel): die
      // Nachricht wird nicht gesendet, die Person bleibt im Live.
      // Vorher warf /block/ auch dafuer raus (Kamera aus, Spiel-
      // Sitz weg) - und der echte Personen-Block wurde hier gar
      // nicht erkannt, erst der naechste Poll raeumte den Raum.
      const blocked = data.code === 'live_unavailable'
        || /^(user_blocked|blocked_by|person_blocked)/.test(String(data.code || ''));
      if(blocked && state.room && !/^\/live\/(leave|end)$/.test(path)){
        const roomId = state.room.id, blockedGen = state.roomGen; // Snapshot 85: Alt-Block wirft nicht aus neuer Sitzung desselben Lives
        setTimeout(()=>{ if(sameSession(roomId,blockedGen)){
          toast('Du bist in diesem Live blockiert und wurdest entfernt.');
          leaveRoom(false,true);
        } },0);
      }
      throw err;
    }
    return data;
  }
  /* Snapshot 88 (KI2, 4213): Premium-Extras nur mit echtem Premium
     (/me/subscriptions aktiv+Ablauf Zukunft) oder Admin-Modus
     (/me can_admin = DB-Admin-Rang + Modus an, serverseitig
     entschieden, kein Badge/keine Anzeige). 97 ehrlich benannt:
     can_admin ist nicht als "nur Haupt-Admin" zu lesen, das
     entscheidet allein die DB. Definitiv Nein nur wenn beide
     Quellen gueltig antworten, sonst unbekannt=nichts aendern.
     Wallet nie anfassen. */
  function premiumExpiryOk(v){ // 96: auch Epoch (s/ms) + reines Datum
    if(v == null || v === '') return true;
    if(typeof v === 'number' || /^\d+$/.test(String(v).trim())){
      const n = Number(v); if(!Number.isFinite(n) || n <= 0) return false;
      return (n < 1e12 ? n * 1000 : n) > Date.now();
    }
    const str = String(v).trim();
    const t = Date.parse(/^\d{4}-\d{2}-\d{2}$/.test(str) ? str + 'T23:59:59Z'
      : str.includes('T') ? str : str.replace(' ','T') + 'Z');
    return Number.isFinite(t) && t > Date.now();
  }
  async function refreshPremiumExtras(){
    if(state.premiumCheckBusy) return state.premiumExtra;
    // 98: 2 Requests je Check - nicht bei jedem Sichtbar/Online
    // neu feuern (Firewall), 30 s Abstand reicht fuer Kauf/Ablauf.
    if(state.premiumCheckedAt && Date.now() - state.premiumCheckedAt < 30000)
      return state.premiumExtra;
    if(rateLimitWaitMs() > 0) return state.premiumExtra;
    state.premiumCheckBusy = true; state.premiumCheckedAt = Date.now(); // 93 Ablauf/Kauf periodisch neu pruefen
    try{
      const [subs,me] = await Promise.allSettled([api('/me/subscriptions'), api('/me')]);
      const subsValid = subs.status === 'fulfilled' && !echoBad(subs.value) && Array.isArray(subs.value.premium);
      const meValid = me.status === 'fulfilled' && !echoBad(me.value)
        && me.value.user && typeof me.value.user === 'object';
      const unlocked = (subsValid && subs.value.premium.some(p=>p && p.active === true && premiumExpiryOk(p.expires_at)))
        || (meValid && me.value.user.can_admin === true);
      if(!unlocked && !(subsValid && meValid)) return state.premiumExtra;
      state.premiumExtra = unlocked; // 112/122 Premium kennzeichnet nur Geschenke/Profil
      return unlocked;
    }finally{ state.premiumCheckBusy = false; }
  }
  function syncTurnHint135(){ // 135/138/139 folgt Server-Wahrheit
    // 138 (9247): null = noch nicht geprueft (Liste/API-Fehler),
    // nicht "kein TURN" behaupten, bevor der Server geantwortet hat.
    // 139 (9329): gleicher ehrlicher Stand im Raum (⋯-Menue),
    // vorher sah man TURN im Live erst beim Fehler-Toast.
    const txt139 = state.turnConfigured === null
      ? 'wird geprüft – ohne TURN kann Video in manchen Netzen scheitern.'
      : state.turnConfigured
        ? 'TURN eingerichtet.' // 145 (9945) eingerichtet != Relay erreicht/geprueft
        : 'kein TURN – Video kann in manchen Netzen scheitern.';
    const el = document.getElementById('explainerTurn');
    if(el && el.textContent !== txt139) el.textContent = txt139; // 143 (9737) kein DOM-Schreiben je Poll
    const menu139 = document.getElementById('turnStatus139');
    const menuTxt143 = 'Verbindung: ' + txt139;
    if(menu139 && menu139.textContent !== menuTxt143) menu139.textContent = menuTxt143;
  }
  function applyIceToPeers142(prevJson142){ // 142 (9637)
    // ICE-Liste hat sich geaendert (TURN dazu/weg, Zugangsdaten
    // rotiert): bestehende Peers behielten sonst fuer immer die
    // alte Konfiguration (z. B. STUN-only aus dem createPeer-
    // Fallback, obwohl der Poll TURN schon wieder meldet).
    // setConfiguration wirkt ab naechster Renegotiation/ICE-
    // Restart; kein restartIce hier (Viewer koennen kein Offer
    // senden, ein erzwungener Restart bliebe bei ihnen haengen -
    // failed Peers baut restartPeer ohnehin mit neuer Liste neu).
    if(JSON.stringify(state.iceServers) === prevJson142) return;
    state.peers.forEach(peer=>{
      try{ peer.pc?.setConfiguration?.({iceServers:state.iceServers,
        bundlePolicy:'max-bundle'}); }catch(e){}
    });
  }
  function stripTurn144(list){ // 144 (9837): TURN-URLs raus, STUN
    // desselben gemischten Eintrags bleibt (vorher flog der ganze
    // Eintrag und nur der Google-STUN-Fallback blieb uebrig).
    const out = [];
    for(const srv of (Array.isArray(list) ? list : [])){
      const urls = (Array.isArray(srv?.urls) ? srv.urls : [srv?.urls])
        .filter(u=>typeof u === 'string' && !/^turns?:/i.test(u)); // 146 (10048) TURN: gross zaehlt auch
      if(urls.length) out.push({urls: urls.length === 1 ? urls[0] : urls});
    }
    return out;
  }
  function rememberIce(data){
    const prevIceJson142 = JSON.stringify(state.iceServers); // 142 (9637)
    // 102 (5612): ICE-Liste pruefen, bevor sie in RTCPeerConnection
    // geht - ein kaputter Server-Stand (Riesenliste, Fremd-Schema,
    // Nicht-Strings) liess den Konstruktor werfen und riss
    // syncPeers/updateRoom/Poll mit. Nur stun/turn(s), max. 8.
    const servers = data?.ice_servers || data?.iceServers;
    if(!Array.isArray(servers)){
      // 130 (8429): Server sagt ehrlich turn_configured:false, aber
      // keine Liste - alte TURN-Eintraege einer frueheren Sitzung
      // duerfen nicht als vorhanden weiterleben.
      // 139 (9328): Auch turn_configured:true ohne nutzbare Liste
      // ist ehrlich KEIN TURN (alte Zugangsdaten koennen abgelaufen
      // sein) - vorher blieb null/Alt-Stand stehen und die Anzeige
      // sagte weiter "wird geprueft"/"aktiv", obwohl nichts nutzbar war.
      if(data?.turn_configured === false || data?.turn_configured === true){
        state.turnConfigured = false;
        state.iceServers = stripTurn144(state.iceServers); // 144 (9837)
        if(!state.iceServers.length)
          state.iceServers = [{urls:'stun:stun.l.google.com:19302'}];
        syncTurnHint135(); applyIceToPeers142(prevIceJson142); // 142 (9637)
      }
      return;
    }
    const clean = [];
    // 138 (9248): URL wirklich pruefen (Host/Port/Transport).
    // Vorher liess [^\s] z. B. turn:!!! oder Port 99999 durch -
    // RTCPeerConnection wirft dann und riss syncPeers/Poll mit.
    // TURN ohne username+credential wirft im Browser ebenfalls:
    // solche TURN-URLs raus, STUN desselben Eintrags bleibt.
    // Zugangsdaten bis 512 (ephemere Tokens >200 gingen verloren).
    const iceUrlOk138 = u => {
      if(typeof u !== 'string' || u.length > 300) return false;
      // 145 (9945): Schema/Host/Transport sind case-insensitiv
      // (TURN:HOST:3478?transport=UDP aus Env ist gueltig und
      // wurde vorher ehrlich falsch als kein TURN verworfen).
      const m = /^(stun|turn|turns):(\[(?:[0-9a-fA-F:]+|::ffff:(?:\d{1,3}\.){3}\d{1,3})\]|[A-Za-z0-9](?:[A-Za-z0-9.-]*[A-Za-z0-9])?)(?::(\d{1,5}))?(\?transport=(?:udp|tcp))?$/i.exec(u);
      if(!m) return false;
      // 148: IPv4-Oktette 0-255 wie Server (999... kein TURN)
      // 149: Hostname-Labels + IPv6-Gruppen echt pruefen wie
      // Server - a.-b.com / [1::2::3] / [:::] meldeten TURN,
      // RTCPeerConnection warf bzw. DNS scheiterte still.
      const host148 = m[2].replace(/^\[|\]$/g,'').replace(/^::ffff:/i,'');
      if(m[2].startsWith('[')){
        const v6 = m[2].slice(1,-1).toLowerCase();
        const v4tail = v6.startsWith('::ffff:') ? v6.slice(7) : '';
        if(v4tail){ if(!(/^(?:\d{1,3}\.){3}\d{1,3}$/.test(v4tail)
          && v4tail.split('.').every(o=>Number(o)<=255))) return false; }
        else{
          const halves = v6.split('::');
          if(halves.length > 2) return false;
          const groups = halves.flatMap(h=>h ? h.split(':') : []);
          if(groups.some(g=>!/^[0-9a-f]{1,4}$/.test(g))) return false;
          if(halves.length === 1 && groups.length !== 8) return false;
          if(halves.length === 2 && groups.length > 7) return false;
        }
      }else if(/^[0-9.]+$/.test(host148)){
        if(!(/^(?:\d{1,3}\.){3}\d{1,3}$/.test(host148) && host148.split('.').every(o=>Number(o)<=255))) return false;
      }else if(host148.length > 253 || host148.split('.').some(l=>!l
          || l.length > 63 || l.startsWith('-') || l.endsWith('-'))) return false;
      if(m[1].toLowerCase() === 'stun' && m[4]) return false; // STUN kennt kein ?transport
      // 146 (10048): turns (TLS) nur TCP - udp wirft in RTCPeerConnection
      if(m[1].toLowerCase() === 'turns' && /transport=udp/i.test(m[4] || '')) return false;
      if(m[3] !== undefined && (Number(m[3]) < 1 || Number(m[3]) > 65535)) return false;
      return !m[2].includes('..');
    };
    const iceNorm145 = u => u.replace(/^(stun|turn|turns):([^?]+)(\?transport=(?:udp|tcp))?$/i,
      (all,scheme,host,transport)=>scheme.toLowerCase() + ':' + host.toLowerCase()
        + (transport ? transport.toLowerCase() : ''));
    for(const srv of servers.slice(0,128)){ // 145 (9945) TURN auch hinter 32 STUN-Zeilen finden, Liste bleibt gedeckelt
      if(!srv || typeof srv !== 'object') continue;
      // 149: Leerzeichen am Rand = kaputte Zugangsdaten (Auth
      // scheitert, Anzeige sagte trotzdem TURN eingerichtet).
      const credOk149 = s => typeof s === 'string' && s.length >= 1
        && s.length <= 512 && s === s.trim()
        && !/[\u0000-\u001f\u007f]/.test(s);
      const hasCred138 = credOk149(srv.username) && credOk149(srv.credential);
      const urls = [...new Set((Array.isArray(srv.urls) ? srv.urls : [srv.urls])
        .filter(u=>iceUrlOk138(u) && (hasCred138 || !/^turns?:/i.test(u)))
        .map(iceNorm145))].slice(0,8); // 145 Dubletten fressen keine der 8 Plaetze
      if(!urls.length) continue;
      const entry = {urls: urls.length === 1 ? urls[0] : urls};
      if(hasCred138 && urls.some(u=>/^turns?:/.test(u))){
        entry.username = srv.username; entry.credential = srv.credential;
      }
      clean.push(entry);
    }
    // 130 (8429): Leere/kaputte Liste = kein TURN (und kein alter
    // Stand), nur ehrlicher STUN-Standard. TURN zaehlt nur mit
    // turn(s)-URL UND Zugangsdaten - eine URL ohne Credential
    // verbindet nichts und darf nicht als TURN gelten.
    // 133: TURN-Eintraege zuerst in die max. 8 uebernommenen,
    // sonst meldete turnConfigured ehrlich falsch, obwohl der
    // Server TURN geliefert hat (nur zu weit hinten).
    clean.sort((a,b)=>((Array.isArray(b.urls)?b.urls:[b.urls]).some(u=>/^turns?:/.test(u))?1:0)
      - ((Array.isArray(a.urls)?a.urls:[a.urls]).some(u=>/^turns?:/.test(u))?1:0));
    const kept133 = clean.slice(0,8);
    state.iceServers = kept133.length ? kept133
      : [{urls:'stun:stun.l.google.com:19302'}];
    state.turnConfigured = kept133.some(srv=>
      (Array.isArray(srv.urls) ? srv.urls : [srv.urls])
        .some(u=>/^turns?:/.test(u)) && srv.username && srv.credential);
    /* 135: Server sagt ausdruecklich turn_configured:false,
       liefert aber (Alt-/Fremd-)Liste mit TURN+Credentials:
       seine Aussage gewinnt, TURN-Eintraege raus - sonst
       meldete die App TURN als vorhanden, obwohl der Server
       es verneint (und Peers versuchten tote Relay-Server). */
    if(data?.turn_configured === false){
      state.turnConfigured = false;
      state.iceServers = stripTurn144(state.iceServers); // 144 (9837)
      if(!state.iceServers.length)
        state.iceServers = [{urls:'stun:stun.l.google.com:19302'}];
    }
    // 148: Lobby liefert keine TURN-Credentials mehr, meldet aber
    // turn_credentials_in_room - Anzeige bleibt ehrlich
    // "eingerichtet", volle ICE kommt erst Start/Join/Poll.
    if(data?.turn_configured === true && data?.turn_credentials_in_room === true
       && !state.turnConfigured) state.turnConfigured = true;
    // 145 (9945): Liste, mit der RTCPeerConnection schon geworfen
    // hat, nicht bei jedem Poll erneut als TURN einrichten -
    // sonst Peer-Fehler im Takt und Anzeige falsch. Andere/
    // rotierte Zugangsdaten (anderer Fingerabdruck) duerfen wieder.
    if(state.iceFailed145 && JSON.stringify(state.iceServers) === state.iceFailed145){
      state.turnConfigured = false;
      state.iceServers = stripTurn144(state.iceServers);
      if(!state.iceServers.length)
        state.iceServers = [{urls:'stun:stun.l.google.com:19302'}];
    }
    syncTurnHint135(); applyIceToPeers142(prevIceJson142); // 142 (9637)
  }

  function mediaError(e){
    const name = e?.name || '';
    if(name === 'NotAllowedError' || name === 'SecurityError') return new Error('Kamera oder Mikrofon wurde nicht erlaubt. Bitte in der App erlauben und erneut tippen.');
    if(name === 'NotFoundError' || name === 'DevicesNotFoundError') return new Error('Keine Kamera oder kein Mikrofon gefunden.');
    if(name === 'NotReadableError' || name === 'TrackStartError') return new Error('Kamera oder Mikrofon ist gerade belegt. Andere App schließen und erneut tippen.');
    if(name === 'OverconstrainedError' || name === 'ConstraintNotSatisfiedError') return new Error('Diese Kamera-Einstellung geht auf dem Gerät nicht. Bitte erneut tippen.');
    return new Error('Kamera konnte nicht gestartet werden. Bitte erneut tippen.');
  }
  function videoConstraints(level = 0){
    // 9:16 nur als Wunsch (ideal), niemals exact/min: exact zwingt den
    // Browser zu Crop-and-Scale auf dem Sensor -> schmaleres Sichtfeld,
    // Gesicht wirkt zu nah/abgeschnitten. resizeMode:'none' verbietet
    // zusaetzliches Zuschneiden. Das ganze Bild zeigt object-fit:contain.
    const base = {facingMode:{ideal:state.facingMode},aspectRatio:{ideal:9/16},resizeMode:{ideal:'none'}};
    // Snapshot 80 (KI2, 3411-3420): Kamera maximal (1080x1920 als
    // Ideal, Geraet waehlt das Naechste; Sende-Bitrate bleibt je
    // Teilnehmerzahl gedeckelt). Vorher deckelte ideal 720x1280 die
    // Vorschau/Filter auf HD, obwohl die Kamera mehr kann. Fallbacks
    // nur bei echtem Startfehler, nie exact/min (kein Crop-Zwang).
    if(level === 0) return {...base,width:{ideal:1080},height:{ideal:1920},frameRate:{ideal:30,max:60}};
    if(level === 1) return {...base,width:{ideal:720},height:{ideal:1280},frameRate:{ideal:30,max:60}};
    if(level === 2) return {...base,width:{ideal:540},height:{ideal:960},frameRate:{ideal:30}};
    if(level === 3) return {...base,width:{ideal:1280},height:{ideal:720},frameRate:{ideal:30}};
    return base;
  }
  async function resetCameraZoom(track){
    // Digitalzoom immer auf den kleinsten Wert zuruecksetzen, damit die
    // Frontkamera den normalen Abstand zeigt und nicht zu nah wirkt.
    try{
      const caps = track?.getCapabilities?.();
      if(caps?.zoom && Number.isFinite(caps.zoom.min)){
        await track.applyConstraints({advanced:[{zoom:caps.zoom.min}]});
      }
    }catch(e){ /* Zoom-Reset ist optional, Kamera laeuft weiter. */ }
  }
  function audioConstraints(level = 0){
    // Bewusst keine feste Sample-Rate/Kanalzahl: genau das löst auf manchen
    // Android-Geräten "Could not start audio source" aus.
    if(level === 0) return {echoCancellation:true,noiseSuppression:true,autoGainControl:true};
    return true;
  }
  // 149: Shell-versteckt synchron pruefen - der Intersection-
  // Timer kann im App-Hintergrund verfallen (document.hidden),
  // danach zeigte die Shell weiter Home (iframe display:none)
  // und Vordergrund startete Kamera unsichtbar. display:none
  // am iframe = keine Client-Rects im Live-Dokument.
  function shellGone149(){
    if(state.shellHidden149) return true;
    try{ return !!app && app.getClientRects().length === 0; }
    catch(e){ return false; }
  }
  function backgroundMediaError(){ return Object.assign(
    new Error('Kamera und Mikrofon bleiben im Hintergrund aus. Komm zurück ins Live und tippe erneut.'),
    {name:'AbortError',code:'background'}); }
  async function gum(constraints){
    // 101 (5518): Auch der Start selbst nie im Hintergrund - Retry-
    // Schleifen (tryAudio/tryVideo) und Direktwege riefen sonst
    // getUserMedia erneut auf, wenn der erste Versuch erst nach
    // dem App-Wechsel mit einem anderen Fehler endete.
    if(document.hidden || shellGone149()) throw backgroundMediaError(); // 149 Shell-versteckt = Hintergrund
    const stream = await navigator.mediaDevices.getUserMedia(constraints);
    // 100 (5418): Start, der erst im Hintergrund fertig wird
    // (Erlaubnis-Dialog/App-Wechsel waehrend getUserMedia), darf
    // Kamera/Mikro dort nicht anschalten. Tracks sofort stoppen,
    // kein Retry im Hintergrund (tryAudio/tryVideo brechen ab).
    if(document.hidden || shellGone149()){
      stopAllTracks118(stream); // 120 (7413) jeder Track einzeln
      throw backgroundMediaError();
    }
    return stream;
  }
  const delay = ms => new Promise(resolve=>setTimeout(resolve,ms));
  function liveTrack(kind){ return state.localStream?.getTracks().find(t=>t.kind===kind && t.readyState==='live') || null; }
  function detachLocalVideos(){
    // Erst alle lokalen Video-Elemente vom alten Stream loesen, damit die
    // Android-WebView Kamera/Decoder wirklich freigibt (sonst schwarz/belegt).
    if(els.preview?.srcObject) els.preview.srcObject = null;
    if(els.previewBg?.srcObject) els.previewBg.srcObject = null;
    $$('.video-tile.local video',els.grid).forEach(video=>{ video.srcObject = null; });
  }
  function stopTracks(kind = null){
    const stream = state.localStream;
    if(!stream) return;
    if(!kind || kind === 'video') detachLocalVideos();
    stream.getTracks().filter(t=>!kind || t.kind===kind).forEach(track=>{
      // 119 (7318): Wie stopAllTracks118 jeden Track einzeln -
      // ein werfender Handler/removeTrack darf die restlichen
      // Kamera-/Mikro-Tracks nicht weiterlaufen lassen.
      try{ track.onended = null; track.onmute = null; track.onunmute = null; }catch(e){}
      try{ track.stop(); }catch(e){}
      try{ stream.removeTrack(track); }catch(e){}
    });
    if(!kind || kind === 'audio') state.micAvailable = false;
    if(!kind || kind === 'video') state.cameraAvailable = false;
  }
  const audioSend120 = { chain: Promise.resolve() };
  function replaceAudioTrack(track){
    const chainGen121 = state.mediaGen; // 121 (7513) Alt-Kette nie auf neue Sitzung
    // 120 (7411/7413): Wie Video strikt nacheinander ueber eine
    // Kette - parallele Mikro-Wechsel (Neustart + Gast-Freigabe)
    // ueberholten sich auf den Sendern, der alte Track blieb
    // drauf. Wunsch erst bei Ausfuehrung pruefen: toter Track
    // (Verlassen/Stopp dazwischen) oder Zuschauer/20. Gast
    // sendet nie Mikro, auch nicht ueber recvonly-Transceiver.
    const run = async () => {
    if(chainGen121 !== state.mediaGen) return; // 121 sonst null auf neuem Mikro-Sender
    if(track && (!canSendMedia() || track.readyState !== 'live'
       || !(state.localStream?.getAudioTracks() || []).includes(track))) track = null;
    for(const peer of state.peers.values()){
      const transceiver = peer.pc.getTransceivers?.()
        .find(x=>x.sender && x.receiver?.track?.kind === 'audio');
      const sender = peer.pc.getSenders().find(x=>x.track?.kind === 'audio')
        || transceiver?.sender;
      // Snapshot 84 (KI2, 3811-3820): Peer wurde ohne Mikro als
      // recvonly angelegt - replaceTrack allein aendert die
      // Richtung nicht, das Mikro bliebe fuer immer stumm.
      if(track && transceiver && sender === transceiver.sender
         && ['recvonly','inactive'].includes(transceiver.direction))
        transceiver.direction = 'sendrecv';
      // 124 (7815): Werfender/geschlossener Peer (addTrack auf
      // closed pc) bricht die Kette nicht ab - restliche Peers
      // bekommen ihren Track trotzdem.
      try{
        if(sender) await Promise.race([sender.replaceTrack(track).catch(()=>{}),
          delay(3000)]); // 120 (7411): haengender Peer blockiert die Kette nicht
        else if(track && state.localStream && canSendMedia()) peer.pc.addTrack(track, state.localStream);
      }catch(e){}
    }
    };
    audioSend120.chain = audioSend120.chain.then(run,run);
    return audioSend120.chain;
  }
  async function tryAudioTrack(){
    let last;
    for(let level=0; level<2; level++){
      try{
        const stream = await gum({video:false,audio:audioConstraints(level)});
        const track = stream.getAudioTracks()[0];
        if(track){ // 120 (7413): Zusatz-Tracks nicht als Orphan laufen lassen
          stream.getTracks().forEach(t=>{ if(t !== track){ try{t.stop();}catch(e){} } });
          return track; }
        stopAllTracks118(stream);
      }catch(e){ last = e; if(e?.name === 'NotAllowedError' || e?.code === 'background' || document.hidden) break; await delay(250); }
    }
    if(last) throw last;
    return null;
  }
  async function tryVideoTrack(){
    let last;
    for(let level=0; level<5; level++){ // Snapshot 80: inkl. Max-Stufe + Basis-Fallback
      try{
        const stream = await gum({video:videoConstraints(level),audio:false});
        const track = stream.getVideoTracks()[0];
        if(track){ stream.getTracks().forEach(t=>{ if(t !== track){ try{t.stop();}catch(e){} } }); // 120 (7413)
          await resetCameraZoom(track); return track; }
        stopAllTracks118(stream);
      }catch(e){ last = e; if(e?.name === 'NotAllowedError' || e?.code === 'background' || document.hidden) break; await delay(250); }
    }
    if(last) throw last;
    return null;
  }
  function syncAvailability(){
    state.cameraAvailable = !!liveTrack('video');
    state.micAvailable = !!liveTrack('audio');
  }
  function finishMedia(stream, notice = ''){
    // 100 (5418): Auch direkte Wege (Flip/Neustart) enden hier -
    // im Hintergrund wird nichts als laufend uebernommen.
    if(document.hidden || shellGone149()){
      stopAllTracks118(stream); // 120 (7413)
      if(state.localStream === stream) state.localStream = null;
      state.micAvailable = false; state.cameraAvailable = false;
      throw backgroundMediaError();
    }
    stream.getVideoTracks().forEach(track=>{ resetCameraZoom(track); });
    state.localStream = stream;
    syncAvailability();
    if(!state.micAvailable) state.micOn = false;
    // 122 (7612): Stumm bleibt stumm - finishMedia schaltete das
    // Mikro bei Kamerawechsel/Video-Neustart/Watchdog heimlich
    // wieder an (Track enabled + Sender live). An geht es nur
    // ausdruecklich: Start-Default, Mikro-Neustart, Gast/Host-Tipp.
    state.mediaNotice = notice;
    stream.getTracks().forEach(track=>{
      track.onended = () => {
        if(state.localStream !== stream) return;
        syncAvailability(); attachPreview(); updateMediaInfo(); applyMediaState(); renderTiles();
      };
      track.onmute = () => {
        if(state.localStream !== stream) return;
        // Gemuteter Video-Track = schwarzes Bild. Kurz warten, dann einmal
        // nur die Kamera getrennt neu starten statt schwarz stehen zu bleiben.
        // Knoepfe/Badge sofort ehrlich auf aus (auch bei Audio-Mute).
        attachPreview(); renderTiles(); applyMediaState(); updateMediaInfo();
        if(track.kind === 'video' && state.cameraOn && !state.mediaRestarting){
          clearTimeout(state.videoWatchdog);
          state.videoWatchdog = setTimeout(()=>{
            if(track.readyState === 'live' && track.muted && state.cameraOn) restartKind('video').catch(()=>{});
          },1400);
        }
      };
      track.onunmute = () => {
        if(state.localStream !== stream) return;
        clearTimeout(state.videoWatchdog); syncAvailability();
        attachPreview(); updateMediaInfo(); applyMediaState(); renderTiles();
      };
    });
    applyMediaState(); attachPreview(); updateMediaInfo(); renderTiles();
    return stream;
  }
  async function startSeparateMedia(){
    // Kamera und Mikro IMMER getrennt und nacheinander starten. Ein
    // kombinierter Start loest auf Xiaomi/Android-WebView "Could not start
    // audio source" / NotReadableError aus und hinterlaesst tote Tracks.
    const stream = new MediaStream();
    let audioError = null, videoError = null;
    try{
      const audioTrack = await tryAudioTrack();
      if(audioTrack) stream.addTrack(audioTrack);
    }catch(e){ audioError = e; }
    await delay(200);
    try{
      const videoTrack = await tryVideoTrack();
      if(videoTrack) stream.addTrack(videoTrack);
    }catch(e){ videoError = e; }
    // 100 (5418): Mikro schon da, Kamera-Start endet im Hintergrund
    // -> gesammelte Tracks nicht als Orphan weiterlaufen lassen.
    if(document.hidden || audioError?.code === 'background' || videoError?.code === 'background'){
      stopAllTracks118(stream); // 120 (7413)
      throw backgroundMediaError();
    }
    if(!stream.getTracks().length) throw mediaError(videoError || audioError);
    const notice = !stream.getAudioTracks().length
      ? 'Kamera läuft. Mikrofon ist gerade nicht verfügbar – tippe unten auf „Mikro neu starten“.'
      : !stream.getVideoTracks().length
        ? 'Nur Mikrofon aktiv. Kamera ist gerade nicht verfügbar – tippe unten auf „Kamera neu starten“.'
        : '';
    return finishMedia(stream, notice);
  }
  async function fullMediaRestart(){
    if(state.mediaRestarting) return state.localStream;
    state.mediaRestarting = true;
    const gen0 = state.mediaGen;
    const keepMicOn = state.micOn, keepCameraOn = state.cameraOn;
    try{
      // Alle alten Tracks (auch Bildschirm) stoppen und Geraete freigeben
      // lassen, bevor getrennt neu gestartet wird.
      stopTracks();
      stopAllTracks118(state.screenStream); // 120 (7413)
      state.screenStream = null;
      state.localStream = null;
      attachPreview(); updateMediaInfo(); applyMediaState(); renderTiles();
      await delay(450);
      if(gen0 !== state.mediaGen) throw new Error('Live wurde verlassen. Kamera und Mikrofon sind aus.');
      const stream = await startSeparateMedia();
      if(gen0 !== state.mediaGen){ stopAllTracks118(stream); if(state.localStream===stream) state.localStream=null; throw new Error('Live wurde verlassen. Kamera und Mikrofon sind aus.'); } // 120 (7413)
      state.micOn = keepMicOn && state.micAvailable;
      state.cameraOn = keepCameraOn && state.cameraAvailable;
      await replaceAudioTrack(liveTrack('audio'));
      await replaceVideoTrack(liveTrack('video'));
      // 125 (7923): Hintergrund/Verlassen waehrend der Replace-
      // Kette (bis 3 s je Peer) stoppte die Tracks und zaehlte
      // mediaGen hoch - der tote Alt-Stream darf danach weder
      // einen neuen Stream ueberschreiben noch als laufend gelten.
      if(gen0 !== state.mediaGen){ stopAllTracks118(stream);
        if(state.localStream===stream) state.localStream=null;
        throw new Error('Live wurde verlassen. Kamera und Mikrofon sind aus.'); }
      finishMedia(stream, state.mediaNotice);
      return stream;
    }finally{ state.mediaRestarting = false; }
  }
  async function restartKind(kind){
    if(state.mediaRestarting) return state.localStream;
    state.mediaRestarting = true;
    const gen0 = state.mediaGen; // vor der Wartezeit: Live-Ende waehrenddessen darf keine Kamera mehr starten
    let addedRestart124 = null; // 124 (7816)
    try{
      if(!state.localStream) state.localStream = new MediaStream();
      stopTracks(kind);               // alte/tote Tracks dieser Art stoppen
      attachPreview(); updateMediaInfo(); applyMediaState(); renderTiles();
      await delay(400);                // Android Zeit zum Freigeben geben
      if(gen0 !== state.mediaGen) throw new Error('Live wurde verlassen. Kamera und Mikrofon sind aus.');
      const track = kind === 'audio' ? await tryAudioTrack() : await tryVideoTrack();
      if(gen0 !== state.mediaGen){ try{track?.stop();}catch(e){} throw new Error('Live wurde verlassen. Kamera und Mikrofon sind aus.'); }
      if(!track) throw new Error(kind === 'audio' ? 'Mikrofon nicht gefunden.' : 'Kamera nicht gefunden.');
      state.localStream.addTrack(track); addedRestart124 = track;
      if(kind === 'audio'){ state.micOn = true; await replaceAudioTrack(track); }
      else { state.cameraOn = true; await replaceVideoTrack(track); }
      // 125 (7923): s. fullMediaRestart - kein finishMedia auf
      // gestopptem Track/neuem Stream nach Hintergrund-Stopp.
      if(gen0 !== state.mediaGen)
        throw new Error('Live wurde verlassen. Kamera und Mikrofon sind aus.');
      state.mediaNotice = '';
      finishMedia(state.localStream);
      return state.localStream;
    }catch(e){
      // 124 (7816): Neuer Track ohne finishMedia (Handler/enabled)
      // darf nicht im Stream bleiben (Geister-Mikro/-Kamera).
      if(addedRestart124 && state.localStream?.getTracks().includes(addedRestart124)){
        try{addedRestart124.stop();}catch(_){}
        try{state.localStream.removeTrack(addedRestart124);}catch(_){} }
      // Getrennt ging nicht (belegt): einmal alles stoppen und getrennt neu.
      state.mediaRestarting = false;
      // Snapshot 85: Nach Verlassen (mediaGen gewechselt) kein Voll-Neustart - Kamera bliebe sonst in der Lobby an.
      if(['NotReadableError','TrackStartError'].includes(e?.name) && gen0 === state.mediaGen) return fullMediaRestart();
      throw e;
    }finally{ state.mediaRestarting = false; }
  }
  async function enableMedia(forceRestart = false){
    if(!navigator.mediaDevices?.getUserMedia) throw new Error('Kamera wird auf diesem Gerät nicht unterstützt.');
    const gen = state.mediaGen;
    if(state.mediaPromise){
      const stream = await state.mediaPromise;
      if(gen !== state.mediaGen){
        // 120 (7413): Alt-Start darf die Kamera eines inzwischen
        // betretenen neuen Lives (Host/Gast) nicht stoppen.
        if(!(state.room && isPublisher() && state.localStream === stream)) stopMedia();
        throw new Error('Live wurde verlassen. Kamera und Mikrofon sind aus.'); }
      return stream;
    }
    const ownPromise121 = (async () => {
      syncAvailability();
      if(forceRestart) return fullMediaRestart();
      if(state.cameraAvailable && state.micAvailable) return state.localStream;
      if(state.localStream?.getTracks().length){
        // Teilweise aktiv (z. B. Kamera schwarz / Mikro fehlt): nur das
        // Fehlende getrennt neu starten, nicht den kaputten Stand behalten.
        if(!state.micAvailable && state.cameraAvailable) return restartKind('audio');
        if(!state.cameraAvailable && state.micAvailable) return restartKind('video');
        return fullMediaRestart();
      }
      return startSeparateMedia();
    })();
    state.mediaPromise = ownPromise121; // 121 (7514)
    try{
      const stream = await ownPromise121;
      if(gen !== state.mediaGen){
        if(!(state.room && isPublisher() && state.localStream === stream)) stopMedia(); // 120 (7413) s.o.
        throw new Error('Live wurde verlassen. Kamera und Mikrofon sind aus.'); }
      return stream;
    }finally{ if(state.mediaPromise === ownPromise121) state.mediaPromise = null; } // 121 Alt-Waiter loescht neuen Start nicht
  }
  async function retryMicrophone(){
    const retryGen = state.mediaGen; // Snapshot 85: kein Erfolgs-Toast nach Verlassen
    const track = liveTrack('audio');
    if(state.micAvailable && track && !track.muted){ state.micOn = !state.micOn; applyMediaState(); updateMediaInfo(); return; }
    try{
      await restartKind('audio');
      if(retryGen === state.mediaGen) toast(state.micAvailable ? 'Mikrofon ist jetzt an.' : (state.mediaNotice || 'Mikrofon nicht verfügbar.'));
    }catch(e){ if(retryGen === state.mediaGen) toast(mediaError(e).message); attachPreview(); updateMediaInfo(); applyMediaState(); renderTiles(); }
  }
  async function retryCamera(){
    const retryGen = state.mediaGen; // Snapshot 85: s. retryMicrophone
    const track = liveTrack('video');
    if(state.cameraAvailable && track && !track.muted){ state.cameraOn = !state.cameraOn; applyMediaState(); renderTiles(); attachPreview(); updateMediaInfo(); return; }
    try{
      await restartKind('video');
      if(retryGen === state.mediaGen) toast(state.cameraAvailable ? 'Kamera ist jetzt an.' : (state.mediaNotice || 'Kamera nicht verfügbar.'));
    }catch(e){ if(retryGen === state.mediaGen) toast(mediaError(e).message); attachPreview(); updateMediaInfo(); applyMediaState(); renderTiles(); }
  }
  function attachPreview(){
    document.body.classList.toggle('rear-camera', state.facingMode !== 'user');
    const hasVideo = !!state.localStream?.getVideoTracks().some(t=>t.readyState === 'live' && !t.muted && t.enabled);
    if(els.preview?.style.filter) els.preview.style.filter = ''; // 143 (9738) Vorschau roh wie Kachel, kein Alt-Filter
    const previewStream121 = hasVideo ? state.localStream : null; // 121 (7515) gleicher Stream = kein Neu-Attach/Flackern
    if(els.preview.srcObject !== previewStream121) els.preview.srcObject = previewStream121;
    if(els.previewBg && els.previewBg.srcObject !== previewStream121) els.previewBg.srcObject = previewStream121;
    els.previewWrap?.classList.toggle('has-video', hasVideo);
    els.previewEmpty.hidden = hasVideo;
    if(els.previewWrap){
      const label = hasVideo
        ? 'Kamera läuft, noch nicht live. Antippen schaltet Kamera und Mikrofon aus'
        : 'Kamera und Mikrofon für die Vorschau einschalten';
      els.previewWrap.setAttribute('aria-label', label);
      els.previewWrap.title = hasVideo ? 'Antippen: Kamera und Mikrofon aus' : 'Kamera antippen';
    }
    if(!hasVideo && els.previewEmptyTitle){
      const audioOnly = !!state.localStream?.getAudioTracks()
        .some(t=>t.readyState === 'live' && !t.muted && t.enabled && state.micOn);
      els.previewEmptyTitle.textContent = audioOnly ? '🎙️' : '📷';
      els.previewEmptyText.textContent = audioOnly ? 'Nur Mikrofon' : 'Kamera antippen';
    }
    if(hasVideo && !document.hidden){ if(els.preview.paused) els.preview.play?.().catch(()=>{}); if(els.previewBg?.paused) els.previewBg.play?.().catch(()=>{}); } // 121
  }
  function updateMediaInfo(){
    // Ehrlich nach echtem Track-Zustand: aus/gemutet heisst aus, keine
    // Aufloesung und kein "Mikro an" fuer einen stummen Track.
    const vTrack = liveTrack('video'), aTrack = liveTrack('audio');
    const camOn = !!(vTrack && !vTrack.muted && state.cameraOn);
    const micOn = !!(aTrack && !aTrack.muted && state.micOn);
    const parts = [];
    if(vTrack && !camOn) parts.push('Kamera aus');
    if(aTrack && !micOn) parts.push('Mikro aus');
    els.mediaInfo.textContent = parts.join(' · ');
    els.mediaInfo.hidden = !parts.length;
  }
  function applyMediaState(){
    syncAvailability(); // Anzeige folgt dem echten Track, nicht alten Flags
    state.localStream?.getAudioTracks().forEach(t=>t.enabled = state.micOn && state.micAvailable);
    state.localStream?.getVideoTracks().forEach(t=>t.enabled = state.cameraOn && state.cameraAvailable);
    const aTrack = liveTrack('audio'), vTrack = liveTrack('video');
    const micLive = !!(aTrack && !aTrack.muted && state.micOn);
    const camLive = !!(vTrack && !vTrack.muted && state.cameraOn);
    els.micBtn.classList.toggle('off',!micLive);
    els.cameraBtn.classList.toggle('off',!camLive);
    els.micBtn.textContent = micLive ? '🎙️' : '🔇';
    els.cameraBtn.textContent = camLive ? '📷' : '📵';
    els.micBtn.setAttribute('aria-pressed', String(!micLive));
    els.cameraBtn.setAttribute('aria-pressed', String(!camLive));
    els.micBtn.setAttribute('aria-label', !aTrack ? 'Mikrofon neu starten' : aTrack.muted ? 'Mikrofon ist stummgeschaltet, antippen zum Neustart' : state.micOn ? 'Mikrofon ausschalten' : 'Mikrofon einschalten');
    els.cameraBtn.setAttribute('aria-label', !vTrack ? 'Kamera neu starten' : vTrack.muted ? 'Kamera liefert kein Bild, antippen zum Neustart' : state.cameraOn ? 'Kamera ausschalten' : 'Kamera einschalten');
    els.micBtn.title = els.micBtn.getAttribute('aria-label');
    els.cameraBtn.title = els.cameraBtn.getAttribute('aria-label');
    syncVideoSendTrack(); // 112 Kamera aus = kein Bild an Peers, an = roher Track
  }
  /* 112 (6611): Sende-Track ist immer roh: Bildschirm, sonst
     Kamera, bei Kamera aus null (Avatar statt Schwarzbild).
     Syncs laufen strikt nacheinander (Kette), Wunsch wird erst
     bei Ausfuehrung bestimmt - kein Ueberholen auf den Sendern. */
  const videoSend = { lastDesired: undefined, syncChain: Promise.resolve() };
  function syncVideoSendTrack(){
    const chainGen121 = state.mediaGen; // 121 (7513)
    const run = async () => {
      if(chainGen121 !== state.mediaGen) return; // neue Sitzung synct selbst
      const wanted119 = state.screenStream
        ? (state.screenStream.getVideoTracks()[0] || null)
        : !state.cameraOn ? null
        : liveTrack('video');
      // 119 (7318): Effektiver Sendewunsch erst nach der
      // 20er-Sperre merken - sonst galt der Kamera-Track als
      // gesendet, obwohl raw ihn als Zuschauer/20. Gast auf
      // null gesetzt hatte, und nach Freigabe griff der
      // Gleichheits-Guard statt wirklich zu senden.
      const desired = wanted119 && !canSendMedia() ? null : wanted119;
      if(desired === videoSend.lastDesired) return;
      videoSend.lastDesired = desired;
      await replaceVideoTrackRaw(desired);
    };
    videoSend.syncChain = videoSend.syncChain.then(run,run);
    return videoSend.syncChain;
  }
  async function replaceVideoTrack(track){
    // Snapshot 81 (KI2, 3511-3520): Laeuft die Bildschirmfreigabe,
    // bleibt sie der Sende-Track. Kamera-Flip/-Neustart daneben darf
    // den Screen-Sender nicht durch die Kamera ersetzen, waehrend
    // die UI weiter "Bildschirm wird geteilt" zeigt (Zuschauer saehen
    // ploetzlich die Kamera). Erst beim Beenden der Freigabe
    // (screenStream=null) wird wieder die Kamera gesendet.
    if(state.screenStream && track !== state.screenStream.getVideoTracks()[0]){
      attachPreview(); renderTiles(); return;
    }
    if(track && track === liveTrack('video') && !state.screenStream && !state.cameraOn)
      track = null; // Kamera aus: nichts senden statt Schwarzbild
    // 112: Auch der direkte Weg (Flip/Neustart/Screen) laeuft
    // ueber dieselbe Kette wie syncVideoSendTrack - parallel
    // konnten sich beide auf
    // den Sendern in falscher Reihenfolge ueberholen und der
    // falsche Track blieb drauf. Wunsch bei Ausfuehrung pruefen:
    // Kamera inzwischen aus / Screen inzwischen an gewinnt.
    const chainGen121 = state.mediaGen; // 121 (7513)
    const run = async () => {
      if(chainGen121 !== state.mediaGen) return; // Alt-Track/null nie ins neue Live
      let desired = track;
      if(state.screenStream && desired !== state.screenStream.getVideoTracks()[0]) return;
      // 120 (7413): Stopp/Verlassen waehrend die Kette wartet -
      // toter Track kommt nie auf einen Sender (Schwarzbild im
      // neuen Live), ehrlich null senden.
      if(desired && (desired.readyState !== 'live'
         || !(state.screenStream?.getVideoTracks() || []).includes(desired)
            && !(state.localStream?.getVideoTracks() || []).includes(desired)))
        desired = null;
      if(desired && desired === liveTrack('video') && !state.screenStream && !state.cameraOn)
        desired = null;
      if(desired && !canSendMedia()) desired = null; // 119 (7318) s. syncVideoSendTrack
      videoSend.lastDesired = desired;
      await replaceVideoTrackRaw(desired);
    };
    videoSend.syncChain = videoSend.syncChain.then(run,run);
    return videoSend.syncChain;
  }
  async function replaceVideoTrackRaw(track){
    if(track && !canSendMedia()) track = null; // Snapshot 83: s. replaceAudioTrack
    for(const peer of state.peers.values()){
      const transceiver = peer.pc.getTransceivers?.()
        .find(x=>x.sender && x.receiver?.track?.kind === 'video');
      const sender = peer.pc.getSenders().find(s=>s.track?.kind === 'video')
        || transceiver?.sender;
      // Snapshot 84: recvonly-Peer (ohne Kamera angelegt) sendet
      // erst mit Richtungswechsel, replaceTrack allein reicht nicht.
      if(track && transceiver && sender === transceiver.sender
         && ['recvonly','inactive'].includes(transceiver.direction))
        transceiver.direction = 'sendrecv';
      // 124 (7815): s. Audio; Bildschirm-Track gehoert zum
      // Screen-Stream (auch ohne lokalen Stream sendbar statt
      // Toast-Luege "wird geteilt").
      try{
        if(sender) await Promise.race([sender.replaceTrack(track).catch(()=>{}),
          delay(3000)]); // 120 (7411): haengender Peer blockiert die Video-Kette nicht
        else if(track && canSendMedia())
          peer.pc.addTrack(track, state.screenStream?.getVideoTracks().includes(track)
            ? state.screenStream : state.localStream);
      }catch(e){}
    }
    attachPreview(); renderTiles();
  }
  async function flipCamera(){
    // Snapshot 82 (KI2, 3611-3620): Kein Kamerawechsel waehrend
    // Start/Beitritt/Verlassen - er stoppte sonst den Video-Track,
    // den enableMedia gerade fuer den Start aufbaut (kein Bild im
    // neuen Live oder zwei Video-Tracks).
    if(state.flipBusy || state.busy || state.leaving) return;
    // Snapshot 84 (KI2, 3811-3820): Kein Wechsel in einen laufenden
    // Medienstart/-Neustart hinein (zwei Video-Tracks, falsche
    // Richtung zur schon gewaehlten Kamera).
    if(state.mediaPromise || state.mediaRestarting){ toast('Einen Moment, Kamera/Mikrofon startet schon …'); return; }
    state.flipBusy = true;
    setBusy($('#flipBtn'),true); setBusy($('#flipCameraBtn'),true);
    try{ await flipCameraInner(); }
    finally{ state.flipBusy = false; setBusy($('#flipBtn'),false); setBusy($('#flipCameraBtn'),false); }
  }
  async function flipCameraInner(){
    const gen = state.mediaGen;
    const previous = state.facingMode;
    state.facingMode = previous === 'user' ? 'environment' : 'user';
    if(!state.localStream?.active){ const keepCam122 = state.cameraOn, keepMic122 = state.micOn;
      try{ await enableMedia();
        // 122 (7612): Wechsel ohne laufenden Stream (z. B. nach
        // Hintergrund-Stopp mit Kamera/Mikro aus) schaltet nichts
        // heimlich an, nur die Richtung wechselt.
        state.cameraOn = keepCam122 && state.cameraAvailable;
        state.micOn = keepMic122 && state.micAvailable;
        applyMediaState(); attachPreview(); updateMediaInfo();
      }catch(e){ state.facingMode = previous; toast(e.message); } return; }
    const keepCameraOn121 = state.cameraOn; // 121 (7519) Wechsel schaltet aus-Kamera nie heimlich an
    // Nur Video neu holen, Mikro-Track behalten: ein zweiter Audio-Start
    // neben dem laufenden Mikrofon verursacht "Could not start audio source".
    stopTracks('video');
    attachPreview(); updateMediaInfo(); applyMediaState(); renderTiles();
    await delay(400);
    let addedFlip124 = null; // 124 (7816)
    try{
      const track = await tryVideoTrack();
      if(gen !== state.mediaGen){ try{track?.stop();}catch(e){} return; }
      if(!track) throw new Error('Kamera nicht gefunden.');
      state.localStream.addTrack(track); addedFlip124 = track;
      state.cameraAvailable = true; state.cameraOn = keepCameraOn121;
      await replaceVideoTrack(keepCameraOn121 ? track : null);
      // 125 (7923): Hintergrund waehrend Replace = Track schon
      // gestoppt, localStream evtl. neu/null - kein finishMedia/
      // Erfolgs-Toast auf totem Stand (Catch raeumt den Track weg).
      if(gen !== state.mediaGen)
        throw new Error('Live wurde verlassen. Kamera und Mikrofon sind aus.');
      finishMedia(state.localStream);
      toast((state.facingMode === 'user' ? 'Frontkamera' : 'Rückkamera') + (keepCameraOn121 ? ' an.' : ' gewählt, Kamera bleibt aus.'));
    }catch(e){
      // 124 (7816): Replace/Finish scheiterte nach addTrack -
      // Track (enabled!) raus, sonst zwei Video-Tracks bzw.
      // Kamera an trotz "aus" + Fallback daneben.
      if(addedFlip124){ try{addedFlip124.stop();}catch(_){}
        try{state.localStream?.removeTrack(addedFlip124);}catch(_){} }
      state.facingMode = previous;
      if(gen !== state.mediaGen || document.hidden) return; // 100: kein Kamera-Neustart im Hintergrund
      try{
        const track = await tryVideoTrack();
        // Snapshot 84: Live inzwischen verlassen - Fallback-Kamera
        // nicht nachtraeglich starten (Erfolgspfad pruefte das schon).
        if(gen !== state.mediaGen){ try{track?.stop();}catch(e){} return; }
        if(track){ state.localStream.addTrack(track); state.cameraAvailable = true; state.cameraOn = keepCameraOn121; await replaceVideoTrack(keepCameraOn121 ? track : null);
          if(gen !== state.mediaGen){ try{track.stop();}catch(__){} try{state.localStream?.removeTrack(track);}catch(__){} return; } // 125 (7923)
          finishMedia(state.localStream); } // 121
      }catch(_){ try{stopTracks('video');}catch(__){} attachPreview(); updateMediaInfo(); applyMediaState(); } // 124 (7816) Fallback-Track nicht als Orphan
      toast('Kamerawechsel nicht möglich. ' + mediaError(e).message);
    }
  }
  async function toggleScreen(){
    if(state.screenBusy || state.busy || state.leaving) return; // Snapshot 82: s. flipCamera
    state.screenBusy = true; setBusy($('#screenBtn'),true);
    try{ await toggleScreenInner(); }
    finally{ state.screenBusy = false; setBusy($('#screenBtn'),false); }
  }
  async function toggleScreenInner(){
    const gen = state.mediaGen;
    if(state.screenStream){
      const deadScreen118 = state.screenStream; state.screenStream = null;
      stopAllTracks118(deadScreen118);
      await replaceVideoTrack(state.localStream?.getVideoTracks()[0] || null);
      if(gen === state.mediaGen) toast('Bildschirmfreigabe beendet.'); return; // Snapshot 85
    }
    if(document.hidden || shellGone149()) return; // 101/149: Freigabe nie im Hintergrund starten
    // 123 (7712): Ohne Sende-Recht (publishing=false/20. Gast)
    // wuerde die Aufnahme nur lokal laufen und nie gesendet -
    // ehrlich gar nicht erst starten statt "wird geteilt".
    if(!canSendMedia()){ toast('Bildschirm teilen geht erst, wenn du als Host/Gast im Video bist.'); return; }
    if(!navigator.mediaDevices?.getDisplayMedia){ toast('Bildschirmfreigabe wird hier nicht unterstützt.'); return; }
    try{
      state.screenStream = await navigator.mediaDevices.getDisplayMedia({video:true,audio:false});
      // 100 (5418): Freigabe, die erst im Hintergrund startet, sofort aus.
      if(gen !== state.mediaGen || document.hidden || shellGone149() || !canSendMedia()){ const dead118 = state.screenStream; state.screenStream = null; stopAllTracks118(dead118); return; } // 123/149 Recht/Hintergrund waehrend Auswahl verloren
      const track = state.screenStream.getVideoTracks()[0]; // 115 (6917) kein Gesichtsfilter/Composite
      if(!track){ const dead118 = state.screenStream; state.screenStream = null; stopAllTracks118(dead118);
        if(gen === state.mediaGen) toast('Bildschirmfreigabe nicht möglich.'); return; } // 118 kein Crash ohne Video-Track
      const screenStream = state.screenStream;
      // Snapshot 84: Spaetes onended einer alten Freigabe darf eine
      // inzwischen neu gestartete Freigabe nicht beenden.
      track.onended = () => { if(state.screenStream !== screenStream) return;
        state.screenStream = null; replaceVideoTrack(state.localStream?.getVideoTracks()[0] || null); };
      await replaceVideoTrack(track);
      if(gen === state.mediaGen && state.screenStream === screenStream) toast('Bildschirm wird geteilt.'); // Snapshot 85
    }catch(e){ if(gen === state.mediaGen) toast(e.name === 'NotAllowedError' ? 'Bildschirmfreigabe wurde nicht erlaubt.' : 'Bildschirmfreigabe nicht möglich.'); }
  }
  function stopMedia(preserveToggles = false){
    const keepMic = state.micOn, keepCam = state.cameraOn;
    state.mediaGen++; // 115 (6917) rohes Bild, kein Filter-Stopp noetig
    clearTimeout(state.videoWatchdog);
    detachLocalVideos();
    const deadLocal118 = state.localStream, deadScreen118 = state.screenStream;
    state.localStream = null; state.screenStream = null; // 118 erst loesen, dann stoppen
    stopAllTracks118(deadLocal118); stopAllTracks118(deadScreen118); state.micAvailable = false; state.cameraAvailable = false; state.mediaNotice = '';
    // 98: Hintergrund-Stopp behaelt Stumm/Kamera-aus (nie heimlich
    // wieder an), sonst naechster Start frisch mit Kamera+Mikro an.
    state.micOn = preserveToggles ? keepMic : true;
    state.cameraOn = preserveToggles ? keepCam : true;
    videoSend.lastDesired = undefined; // 120 (7413): naechster Sync sendet wirklich, kein Gleichheits-Guard auf totem Track
    attachPreview(); updateMediaInfo(); applyMediaState();
  }

  /* 113 (6711-6720): Auto-Live-Status in der Uebersicht.
     Die Liste laeuft von selbst: alle 5 s frisch (Counts quasi
     live), ohne "Aktualisieren"-Knopf und ohne Filter. Pause bei
     verstecktem Tab, im Live und waehrend Start/Beitritt; bei
     Rueckkehr (sichtbar/online/Fokus) sofort frisch statt erst
     nach dem naechsten Takt. Fehler ehrlich: letzte echte Liste
     bleibt als veraltet gekennzeichnet stehen, neuer Versuch
     automatisch mit Abstand (10/20/30 s), 429-Pause und
     Anmeldung (30 s) werden respektiert statt dagegen zu feuern.
     Gerendert wird als Diff: Karten bleiben als DOM-Knoten
     stehen, nur geaenderte Texte/Zahlen werden ersetzt - kein
     Flackern, kein Scroll-/Fokus-Verlust bei jedem Takt. */
  const ROOMS_AUTO_MS = 5000;
  function nextRoomsAutoDelay(fails){
    const n = Math.max(0, Math.floor(Number(fails) || 0));
    return n === 0 ? ROOMS_AUTO_MS
      : Math.min(30000, ROOMS_AUTO_MS * 2 ** Math.min(n, 3)); // 10/20/30 s
  }
  function lobbyAutoActive(){
    return !document.hidden && !state.shellHidden149 && !state.room // 153 (12044): Shell-versteckt = Pause, kein Auto-Takt unsichtbar
      && !!els.lobby && !els.lobby.hidden;
  }
  function stopRoomsAuto(){
    clearTimeout(state.roomsAutoTimer); state.roomsAutoTimer = null;
  }
  function scheduleRoomsAuto(delay = ROOMS_AUTO_MS){
    stopRoomsAuto();
    if(!lobbyAutoActive()) return; // versteckt/im Live: Pause, Rueckkehr laedt sofort
    state.roomsAutoTimer = setTimeout(()=>{
      state.roomsAutoTimer = null;
      if(!lobbyAutoActive()) return;
      // Start/Beitritt/Laden laeuft: kurz vertagen statt in den
      // Vorgang hinein zu laden oder Anfragen zu stapeln.
      if(state.busy || state.roomsLoading){ scheduleRoomsAuto(1000); return; }
      loadRooms(false, {auto:true});
    // 145 (9944): Infinity/NaN aus Backoff-Werten darf den Takt
    // weder sofort feuern lassen (setTimeout-Overflow) noch toeten.
    }, Math.min(120000, Math.max(250, Number(delay) || ROOMS_AUTO_MS)));
  }
  function setRoomsAutoStatus(mode){
    const el = els.roomsAutoStatus; if(!el) return;
    el.hidden = false; // 137 (9185) Badge war hidden, nie sichtbar
    if(mode === 'auto' && (document.hidden || state.shellHidden149)) mode = 'paused'; // 153 (12044) // 120 (7418): im Hintergrund nie "Auto" behaupten
    const label = mode === 'stale' ? '⚪ Veraltet' // 144 (9835) 🟢/⚪/🔴
      : mode === 'error' ? '🔴 Fehler'
      : mode === 'loading' ? '⚪ Lädt' // 142 (9639) erster Ladevorgang
      : mode === 'paused' ? '⚪ Pause' : '🟢 Auto';
    if(el.textContent !== label) el.textContent = label;
    el.classList.toggle('is-stale', mode === 'stale' || mode === 'paused');
    el.classList.toggle('is-error', mode === 'error');
    const stand = state.roomsUpdatedAt
      ? ' Stand ' + new Date(state.roomsUpdatedAt)
          .toLocaleTimeString('de-DE') + '.' : '';
    const title114 = (mode === 'error'
      ? 'Liste nicht geladen. Neuer Versuch automatisch.'
      : mode === 'stale'
      ? 'Liste evtl. veraltet. Neuer Versuch automatisch.'
      : mode === 'paused' // 130 Pause ehrlich statt Auto-Text
      ? 'Pause im Hintergrund, bei Rückkehr sofort frisch.'
      : mode === 'loading' ? 'Echte Lives werden geladen.' // 142 (9639)
      : 'Aktualisiert sich alle paar Sekunden.')
      + stand;
    if(el.title !== title114) el.title = title114;
    // 142 (9639): Aria-Label OHNE Stand-Uhrzeit - sie aenderte
    // sich bei jedem 5-s-Poll und Screenreader meldeten den
    // Auto-Status staendig neu, obwohl sich nichts geaendert
    // hatte. Die Uhrzeit bleibt im title (Hover/langer Tipp).
    const aria137 = label.replace(/^[🟢⚪🔴] /u,'') + ': ' // 144 (9835)
      + title114.replace(/ Stand [^.]*\.$/,'');
    if(el.getAttribute('aria-label') !== aria137)
      el.setAttribute('aria-label',aria137); // 137 kein 5s-Spam
  }
  function clearRoomsRetry(){
    clearTimeout(state.roomsRetryTimer); state.roomsRetryTimer = null;
    state.roomsRetryCount = 0; state.roomsRetryPending = false;
  }
  async function loadRooms(manual = false, opts = {}){
    const auto = !!(opts && opts.auto);
    if(manual === true){ clearRoomsRetry(); state.roomsNextDelay = ROOMS_AUTO_MS; }
    if(auto && !lobbyAutoActive()){ stopRoomsAuto(); return; } // nie im Hintergrund/in ein Live hinein
    // 143 (9735): Auch manuelle Aufrufer (Verlassen/Start-Fehler/
    // Block) feuern versteckt keine Listen-Anfrage; Rueckkehr
    // laedt sofort frisch (onForeground), Badge ehrlich Pause.
    if(document.hidden){ stopRoomsAuto(); state.roomsRetryPending = true;
      if(!state.room) setRoomsAutoStatus('paused'); return; }
    if(!state.room && typeof navigator !== 'undefined' && navigator.onLine === false){ // 129 (8322) auch erster/manueller Ladeversuch offline ehrlich statt API ins Leere
      // Offline ehrlich als veraltet zeigen, aber keine Anfrage
      // ins Leere feuern; "online" laedt sofort neu.
      state.roomsStale = state.roomsLoadedOnce;
      setRoomsAutoStatus(state.roomsLoadedOnce ? 'stale' : 'error');
      if(!state.busy){
        els.lobbyMessage.textContent = 'Keine Verbindung zum Server.'
          + (state.rooms.length
            ? ' Die zuletzt geladene Live-Liste bleibt sichtbar, kann aber veraltet sein.'
            : '')
          + ' Sobald du wieder online bist, aktualisiert sie sich automatisch.';
        state.roomsErrorShown = true;
      }
      renderRooms();
      state.roomsNextAttemptAt = Date.now() + ROOMS_AUTO_MS; // 114
      scheduleRoomsAuto(ROOMS_AUTO_MS);
      return;
    }
    if(rateLimitWaitMs() > 0){ // 98: keine Anfrage in die Firewall-Pause
      state.roomsNextDelay = rateLimitWaitMs() + 500;
      if(!state.room){
        setConnection(false,'Kurze Pause');
        setRoomsAutoStatus(state.roomsLoadedOnce ? 'stale' : 'error');
        if(!state.busy){
          els.lobbyMessage.textContent = 'Zu viele Anfragen gerade. Die Liste versucht es in '
            + Math.max(1, Math.ceil(rateLimitWaitMs() / 1000))
            + ' s automatisch erneut – du musst nichts tippen.';
          state.roomsErrorShown = true;
        }
        renderRooms();
        state.roomsNextAttemptAt = Date.now() + state.roomsNextDelay; // 114
        scheduleRoomsAuto(state.roomsNextDelay);
      }
      return;
    }
    // Snapshot 85 (KI2, 3912): Laeuft schon ein Laden, nicht verwerfen -
    // Verlassen/Start-Fehler waehrenddessen brauchen danach eine frische
    // Liste/Rejoin, sonst blieb der alte Stand (falscher Rejoin-Knopf).
    if(state.roomsLoading){ state.roomsReload = true; return; }
    state.roomsLoading = true;
    // 142 (9639): Vor dem ersten echten Stand ehrlich "Laedt"
    // zeigen statt verstecktem Badge (Auto-Status fehlte ganz,
    // bis die erste Antwort da war). Spaetere Takte kippen
    // nicht auf Laedt (kein Flackern, s. Kommentar unten).
    if(!state.roomsLoadedOnce && !state.room) setRoomsAutoStatus('loading');
    state.roomsNextDelay = ROOMS_AUTO_MS;
    // Auto-Takt darf den Status nicht alle 5 s auf "Laedt" kippen
    // (Flackern); nur der erste/manuelle Ladevorgang zeigt es.
    if(!auto && !state.room && !state.busy) setConnection(null,'Lädt …'); // Snapshot 83: Liste ueberschreibt weder Raum-Status noch laufenden Start/Beitritt
    try{
      const data = await api('/live');
      // 93: Ohne echte Liste kein "Verbunden"/"niemand live" raten -
      // alte Liste bleibt, Fehler wird ehrlich gezeigt.
      if(!Array.isArray(data.live))
        throw Object.assign(new Error('Live-Liste nicht bestätigt.'),{code:'unconfirmed'});
      // 145 (9944): Eine kaputte Zeile (Alt-/Teilantwort) darf
      // nicht die ganze Auto-Liste als Fehler loeschen - sie
      // faellt unten raus, echte Lives bleiben quasi live.
      // 146 (10045): Beendete/kaputte Zeilen sind kein Live - Status
      // ended, Bool-/Objekt-ID oder Leer-ID fliegen raus, echte bleiben.
      data.live = data.live.filter(r=>r && typeof r === 'object'
        && (typeof r.id === 'string' ? r.id.trim() !== ''
          : Number.isSafeInteger(r.id) && r.id > 0)
        && (r.status == null || r.status === 'live'));
      if(data.current_live != null
         && (typeof data.current_live !== 'object'
           || !(typeof data.current_live.id === 'string'
             ? data.current_live.id.trim() !== ''
             : Number.isSafeInteger(data.current_live.id) && data.current_live.id > 0)
           || (data.current_live.status != null
             && data.current_live.status !== 'live')))
        data.current_live = null; // 146 (10045) kein Fake-Rejoin aus kaputter/beendeter Zeile
      rememberIce(data);
      // 113: Doppelte Server-Zeilen desselben Lives zaehlen/zeigen
      // nur einmal, sonst stimmte die Zahl oben nicht zur Liste.
      const seenIds = new Set(), seenHosts134 = new Set();
      state.rooms = data.live.filter(r=>{
        const id = String(r.id);
        if(seenIds.has(id)) return false;
        seenIds.add(id);
        // 134: genau 1 Live je Host in der Liste (Doppel-/
        // Alt-Zeile desselben Hosts nicht doppelt zeigen).
        const hid134 = Number(r.host_id);
        if(Number.isSafeInteger(hid134) && hid134 > 0){
          if(seenHosts134.has(hid134)) return false;
          seenHosts134.add(hid134);
        }
        return true;
      });
      state.roomsUpdatedAt = Date.now();
      state.roomsLoadedOnce = true; state.roomsStale = false;
      state.roomsAuthBlocked = false;
      const wasRoomsError = state.roomsErrorShown;
      state.roomsErrorShown = false;
      clearRoomsRetry(); // Liste da: kein Fehlerstand/Knopf mehr
      setRoomsAutoStatus('auto');
      // Rennen: Hash-Link/Beitritt kann inzwischen im Raum sein –
      // dann Lobby-Status/Rejoin nicht ueber den Raum schreiben.
      // Snapshot 82 (KI2, 3611-3620): Liste darf waehrend Start/
      // Beitritt laden, aber Status/Meldung der Lobby nicht ueber
      // den laufenden Vorgang schreiben ("Live wird geoeffnet …").
      if(!state.room && !state.busy) setConnection(true,'Verbunden');
      state.currentLive = data.current_live || null; // 153 (12045): vor Render, sonst 'niemand live' trotz eigenem Live
      if(!state.currentLive) state.startArmAt = 0; // 153 (12041) kein Alt-Arm ohne eigenes Live
      renderRooms();
      window.FlivantoLiveEvents146?.(); // 146 Events quasi live, gedrosselt
      if(els.rejoinBtn){
        const show = !!state.currentLive && !state.room;
        els.rejoinBtn.hidden = !show;
        if(show) els.rejoinBtn.textContent = state.currentLive.host_id && (Array.isArray(state.currentLive.participants) ? state.currentLive.participants : []).some(x=>x?.is_me && x.role==='host') // 102
          ? '↩️ Zurück in mein Live' : '↩️ Zurück ins Live';
      }
      if(!state.room && !state.busy){
        if(state.currentLive)
          els.lobbyMessage.textContent = 'Du bist bereits in einem Live. Tippe auf „Zurück ins Live“.';
        else if(wasRoomsError) els.lobbyMessage.textContent = ''; // fremde Hinweise (Start-Fehler) nicht wegwischen
      }
    }catch(e){
      const authError = e.status === 401 || e.status === 403;
      if(authError){
        state.rooms = []; state.currentLive = null; state.roomsAuthBlocked = true;
        if(els.rejoinBtn) els.rejoinBtn.hidden = true;
        state.roomsNextDelay = 30000; // nicht alle 5 s gegen die Anmeldung feuern
      }else if(e.status === 429){
        state.roomsNextDelay = Math.max(1000, rateLimitWaitMs() + 500);
      }else{
        state.roomsRetryCount++;
        state.roomsNextDelay = nextRoomsAutoDelay(state.roomsRetryCount);
      }
      // Netz-/Serverfehler: letzte echte Liste/Rejoin behalten statt
      // ehrlich bekannte Lives als "niemand live" zu loeschen; der
      // Stand ist alt und wird als veraltet gekennzeichnet.
      state.roomsStale = state.roomsLoadedOnce && !authError;
      if(!state.room && !state.busy) state.roomsErrorShown = true;
      renderRooms();
      // 117 (7112): Auto-Status auch waehrend Start/Beitritt ehrlich
      // (veraltet/Fehler), nur Meldung/Verbindung bleiben geschuetzt.
      if(!state.room)
        setRoomsAutoStatus(authError || !state.roomsLoadedOnce ? 'error' : 'stale');
      if(!state.room && !state.busy){ // Snapshot 82: Fehler der Liste ueberschreibt keinen laufenden Start/Beitritt
        setConnection(false, e.code === 'server_error' ? 'Server-Fehler' : 'Nicht verbunden'); // 105 ehrlich statt "deine Verbindung"
        const sec = Math.max(1, Math.round(state.roomsNextDelay / 1000));
        els.lobbyMessage.textContent = authError
          ? 'Bitte zuerst registrieren oder anmelden. Live ist ab 18.'
          : e.status === 429
          ? 'Zu viele Anfragen gerade.'
            + (state.rooms.length
              ? ' Die zuletzt geladene Live-Liste bleibt sichtbar, kann aber veraltet sein.'
              : '')
            + ' Automatischer neuer Versuch in ' + sec + ' s – du musst nichts tippen.'
          : e.message + (state.rooms.length
              ? ' Die zuletzt geladene Live-Liste bleibt sichtbar, kann aber veraltet sein.'
              : '')
            + ' Automatischer neuer Versuch in ' + sec + ' s'
            + '.'; // 118 kein manueller Knopf, Auto-Versuch laeuft
        state.roomsErrorShown = true;
      }
    }finally{
      state.roomsLoading = false;
      if(state.roomsReload){
        state.roomsReload = false;
        // Nachladen nur sichtbar; versteckt merkt es sich der
        // Sichtbar-Wechsel, statt im Hintergrund zu feuern.
        if(document.hidden) state.roomsRetryPending = true;
        else loadRooms();
      }else{
        state.roomsNextAttemptAt = Date.now() + state.roomsNextDelay; // 114 Fokus umgeht Backoff nicht
        scheduleRoomsAuto(state.roomsNextDelay); // 113 Takt laeuft von selbst weiter
      }
    }
  }
  /* 113: Diff-Render der Uebersicht. Karten werden per Live-ID
     wiederverwendet; unveraenderter Stand ruehrt das DOM gar
     nicht an (kein Flackern, Scroll/Fokus bleiben), geaenderte
     Zuschauer-/Video-Zahlen werden an Ort und Stelle ersetzt,
     neue Lives kommen dazu, beendete verschwinden. */
  const roomCardById = new Map();
  let roomsEmptyEl = null;
  function roomCardData(room){
    // Fehlt die Teilnehmerliste, ist die Zahl unbekannt – dann
    // ehrlich weglassen statt eine erfundene 0 anzuzeigen.
    const hasParts = Array.isArray(room.participants);
    const viewersTxt = hasParts || (Number.isSafeInteger(room.viewer_count) && room.viewer_count >= 0) // 146 (10046)
      ? ' · ' + viewerCountOf(room) + ' Zuschauer' : '';
    const videoTxt = hasParts ? ' · ' + publishers(room).length + '/20 im Live' : '';
    const hostPerson = {display_name: room.host_display_name, username: room.host_username,
      is_test_bot: room.host_is_test_bot,
      // 146 (10049): Avatar nur von der host_id-Zeile - eine Extra-
      // Host-Zeile (andere ID) zeigte sonst ein fremdes Bild als Host.
      avatar_url: room.host_avatar_url
        || (Array.isArray(room.participants) ? room.participants : [])
          .find(x=>x && typeof x === 'object'
            && Number(x.user_id) === Number(room.host_id)
            && Number(room.host_id) > 0)?.avatar_url}; // 102 Nicht-Array crasht Lobby nicht
    return {
      title: capText(typeof room.title === 'string' && room.title.trim() ? room.title : 'Flivanto Live',80),
      meta: nameOf(hostPerson) + viewersTxt + videoTxt,
      avatarUrl: thumb153(avatarUrlOf(hostPerson)), initial: initial(hostPerson)
    };
  }
  function fillRoomAvatar(wrap, data){
    wrap.textContent = '';
    if(!data.avatarUrl){ wrap.textContent = data.initial; return; }
    const img = document.createElement('img');
    img.src = data.avatarUrl; img.alt = ''; img.loading = 'lazy'; img.decoding = 'async'; img.referrerPolicy = 'no-referrer'; /*146*/
    img.setAttribute('data-avatar-img','');
    img.dataset.initial = data.initial; // kaputtes Bild -> Initialen (globaler Handler)
    wrap.appendChild(img);
  }
  function createRoomCard(room, data){
    const el = document.createElement('article');
    el.className = 'room-card';
    el.dataset.roomId = String(room.id);
    const avatar = document.createElement('div');
    avatar.className = 'player-avatar room-avatar';
    avatar.setAttribute('aria-hidden','true');
    fillRoomAvatar(avatar, data);
    const text = document.createElement('div');
    const h3 = document.createElement('h3');
    const p = document.createElement('p');
    text.append(h3, p);
    const btn = document.createElement('button');
    btn.className = 'primary compact'; btn.type = 'button';
    btn.dataset.join = String(room.id);
    btn.textContent = 'Beitreten';
    const joinId = room.id;
    btn.onclick = ()=>joinRoom(joinId);
    el.append(avatar, text, btn);
    return {el, avatar, h3, p, btn, sig:'', avatarKey:''};
  }
  function renderRooms(){
    // Snapshot 81 (KI2, 3511-3520): Liste, die waehrend Start/
    // Beitritt neu geladen wird, darf keine aktiven Beitreten-/
    // Rejoin-Knoepfe zeigen - der Tipp liefe stumm in den
    // busy-Guard. Freigabe im finally von startLive/joinRoom.
    if(els.rejoinBtn) setBusy(els.rejoinBtn,state.busy);
    const countTxt = String(state.rooms.length);
    if(els.roomCount.textContent !== countTxt) els.roomCount.textContent = countTxt;
    const list = els.roomList;
    const shown = state.rooms.slice(0,100); // 102 Anzeige deckeln, Rest steht in der Zahl oben
    const wantedIds = new Set(shown.map(r=>String(r.id)));
    const focusEl118 = list.contains(document.activeElement) ? document.activeElement : null; // 118 Fokus ueberlebt Umsortieren
    const activeJoinId = document.activeElement?.dataset?.join;
    const focusWillDrop = activeJoinId != null && !wantedIds.has(String(activeJoinId))
      && list.contains(document.activeElement);
    if(!shown.length){
      roomCardById.clear();
      if(!roomsEmptyEl){
        roomsEmptyEl = document.createElement('p');
        roomsEmptyEl.className = 'empty';
      }
      // Ehrlich: ohne je geladene Liste ist "niemand live" geraten.
      const emptyTxt = state.roomsAuthBlocked
        ? 'Melde dich an, dann erscheinen hier die echten Lives.'
        : state.currentLive // 153 (12045): eigenes laufendes Live ist nicht 'niemand live'
        ? 'Du bist bereits in einem Live. Tippe auf „Zurück ins Live“.'
        : state.busy
        ? 'Einen Moment …'
        : state.roomsLoadedOnce && !state.roomsStale && !state.roomsErrorShown
        ? 'Gerade ist niemand live. Starte das erste Live.'
        : state.roomsLoadedOnce || state.roomsErrorShown
        ? 'Gerade ist kein Live bestätigt. Die Liste versucht es automatisch erneut.'
        : 'Lives werden geladen …';
      if(roomsEmptyEl.textContent !== emptyTxt) roomsEmptyEl.textContent = emptyTxt;
      if(list.children.length !== 1 || list.firstElementChild !== roomsEmptyEl)
        list.replaceChildren(roomsEmptyEl);
      if(focusWillDrop) $('#roomsHeading')?.focus({preventScroll:true});
      state.roomsRenderedOnce = true;
      return;
    }
    if(roomsEmptyEl && roomsEmptyEl.parentElement === list) roomsEmptyEl.remove();
    const wanted = wantedIds;
    // Fokus retten, falls genau das fokussierte Live endet: auf
    // den naechsten Beitreten-Knopf bzw. die Ueberschrift, nie
    // kommentarlos an den Seitenanfang.
    const focusLost = focusWillDrop;
    for(const [id, card] of [...roomCardById]){
      if(!wanted.has(id)){ card.el.remove(); roomCardById.delete(id); }
    }
    shown.forEach((room, i)=>{
      const id = String(room.id);
      const data = roomCardData(room);
      let card = roomCardById.get(id);
      const isNew = !card;
      if(isNew){
        card = createRoomCard(room, data);
        card.avatarKey = data.avatarUrl + '|' + data.initial;
        roomCardById.set(id, card);
        // Nur echt neue Lives (nicht der erste Stand) sanft zeigen.
        if(state.roomsRenderedOnce){
          card.el.classList.add('is-new113');
          setTimeout(()=>card.el.classList.remove('is-new113'), 1500);
        }
      }
      const sig = [data.title, data.meta, data.avatarUrl, data.initial,
        state.busy ? 'busy' : ''].join('|');
      if(card.sig !== sig){
        const avatarKey = data.avatarUrl + '|' + data.initial;
        const avatarChanged = card.avatarKey !== avatarKey;
        card.avatarKey = avatarKey;
        if(card.h3.textContent !== data.title) card.h3.textContent = data.title;
        if(card.p.textContent !== data.meta) card.p.textContent = data.meta;
        if(avatarChanged && !isNew) fillRoomAvatar(card.avatar, data);
        card.btn.disabled = !!state.busy;
        if(state.busy) card.btn.setAttribute('aria-busy','true');
        else card.btn.removeAttribute('aria-busy');
        card.sig = sig;
      }
      if(data.avatarUrl && !card.avatar.querySelector('img') // 135 Fehler-F nicht cachen
         && Date.now() >= Number(card.avatar.dataset.avatarRetryAt || 0)
         && card.avatar.dataset.avatarRetryAt)
        fillRoomAvatar(card.avatar, data);
      // Reihenfolge nur anfassen, wenn sie sich wirklich aendert.
      if(list.children[i] !== card.el)
        list.insertBefore(card.el, list.children[i] || null);
    });
    // Fremde Alt-Knoten (z. B. Lade-Platzhalter aus dem HTML) raus.
    [...list.children].forEach(node=>{
      if(!node.dataset?.roomId || !wanted.has(node.dataset.roomId)) node.remove();
    });
    if(focusLost){
      const next = list.querySelector('[data-join]:not([disabled])')
        || $('#roomsHeading');
      next?.focus({preventScroll:true});
    }else if(focusEl118 && focusEl118.isConnected && !focusEl118.disabled
        && document.activeElement !== focusEl118){
      focusEl118.focus({preventScroll:true}); // 118 insertBefore darf Fokus nicht an den Anfang werfen
    }
    state.roomsRenderedOnce = true;
  }
  function uniquePeople(list){
    // Snapshot 69 (KI2, 2311): IDs numerisch normalisieren – '05' und 5
    // sind dieselbe Person, 0/negativ/Text zaehlt nicht als Gast und
    // darf keinen der 19 Gaesteplaetze belegen.
    // 2811: Doppelzeilen derselben Person: hoechste Rolle gewinnt
    // (host>guest>viewer), sonst zaehlte ein Gast mit alter
    // Viewer-Zeile doppelt bzw. der Host erschien als Gast.
    const rank = r => r === 'host' ? 3 : r === 'guest' ? 2 : r === 'viewer' ? 1 : 0;
    const byId = new Map();
    for(const p of (Array.isArray(list) ? list : [])){ // 126 (8013) kaputte Liste crasht Poll nicht
      const id = Number(p?.user_id); if(!(Number.isSafeInteger(id) && id > 0)) continue; // 102 keine Riesen-ID-Kollisionen
      const old = byId.get(id);
      if(!old){ byId.set(id,p); continue; }
      /* 130 (8422/8427): Doppelzeile - hoechste Rolle gewinnt,
         aber Identitaet geht nicht verloren. Stand is_me nur auf
         der alten Viewer-Zeile und die Gast-Zeile ohne is_me,
         galt man als fremd: eigene Kachel ohne lokales Bild,
         foundMe leer -> Rolle Zuschauer + Kamera/Mikro aus.
         is_me/Premium/Test-Bot werden verodert, Name/Avatar aus
         der Zeile gefuellt, die sie hat. publishing bleibt bei
         der hoechsten Rolle (kein Geist-Sender aus Alt-Zeile). */
      const win = rank(p.role) > rank(old.role) ? p : old;
      const lose = win === p ? old : p;
      byId.set(id,{...win,
        /* 132 (8624): Gleiche Rolle doppelt (z. B. 2x guest,
           erste Zeile publishing=false, zweite true): Person
           sendet echt, Kachel darf nicht fehlen. Nur gleiche
           Rolle verodern - Viewer-Altzeile macht nie Sender. */
        publishing: rank(p.role) === rank(old.role)
          ? !!(win.publishing || lose.publishing) : win.publishing,
        is_me: !!(win.is_me || lose.is_me),
        premium: win.premium === true || lose.premium === true ? true : win.premium,
        is_test_bot: win.is_test_bot === true || win.is_test_bot === 1
          || lose.is_test_bot === true || lose.is_test_bot === 1
          ? (win.is_test_bot ?? lose.is_test_bot) : win.is_test_bot,
        display_name: win.display_name || lose.display_name,
        username: win.username || lose.username,
        avatar_url: win.avatar_url || lose.avatar_url}); }
    return [...byId.values()];
  }
  function cappedPublisherIds(){
    return new Set(players().map(p=>Number(p.user_id)));
  }
  function canSendMedia(){
    // Nur Host + erste 19 Gaeste senden; ein 20. Gast (kaputter/
    // alter Server-Stand) bleibt Zuschauer-artig ohne Sender-Tracks.
    if(!isPublisher()) return false;
    const parts = Array.isArray(state.room?.participants) ? state.room.participants : [];
    // Fehlt die eigene Zeile in der Liste, ist die Liste unvollstaendig
    // und darf den Host/Gast nicht stumm schalten.
    if(parts.length && !parts.some(x=>Number(x?.user_id) === Number(state.me?.user_id))) return true; // 102 Null-Zeile
    return cappedPublisherIds().has(Number(state.me?.user_id));
  }
  // Snapshot 73 (KI2, 2711): Host + max. 19 Gaeste gilt auch, wenn
  // die Host-Zeile fehlt oder der Host gerade nicht publiziert –
  // sonst durften 20 Gaeste senden/erscheinen (slice(0,20) ohne Host).
  function capPeople(rawList,room = state.room){
    // 114 (6811): Auch direkt aufgerufen gilt Host+19 - Doppel-/
    // kaputte Zeilen zaehlen nie doppelt, stehlen keinen Platz.
    const list = uniquePeople((Array.isArray(rawList) ? rawList : [])
      .filter(p=>p && typeof p === 'object'));
    // 2812: host_id ist Wahrheit – Host-Zeile mit falscher Rolle
    // (guest/viewer) ist trotzdem Host, belegt keinen Gaesteplatz
    // und steht gross vorne statt als tauschbarer Gast.
    const hostId = Number(room?.host_id);
    /* 129 (8321): Host-Platz gehoert host_id. Fehlt seine Zeile,
       bleibt der Platz reserviert (19 Gaeste) - eine fremde
       Host-Zeile fuellt ihn nicht und zaehlt als Gast, sonst
       standen 20 Nicht-Hosts im Video und der echte Host
       draengte beim Beitritt einen Gast raus. Nur ohne gueltige
       host_id ist die Host-Zeile der Host. */
    let host = list.find(p=>hostId > 0 && Number(p.user_id) === hostId)
      || (hostId > 0 ? null : list.find(p=>p.role==='host'));
    if(host && host.role !== 'host') host = {...host,role:'host'};
    // 90 (4411): Nur echte Gaeste belegen die 19 Plaetze - eine
    // Zuschauer-/Fremdzeile in der Liste darf keinen Platz stehlen.
    // 120 (7412): Zweite Host-Zeile (kaputter Stand, andere ID)
    // ist Gast in den 20, nicht unsichtbar und kein 21. Sender.
    const guests = list.filter(p=>['guest','host'].includes(p.role)
        && Number(p.user_id) !== Number(host?.user_id))
      .slice(0,MAX_PEOPLE - 1)
      .map(p=>p.role === 'host' ? {...p,role:'guest'} : p);
    return host ? [host,...guests] : guests;
  }
  function publishers(room = state.room){
    /* 129 (8321): Gastplatz-Reihenfolge ZUERST (Host+19 wie
       players()), erst dann publishing filtern. Vorher deckelte
       publishers() nur unter den Publizierenden: sendeten die
       ersten Gaeste nicht, rueckte ein 20. Gast in Kachel/Peer/
       Zaehler nach, obwohl Liste/Spiele ihn ehrlich als
       Zuschauer fuehren und canSendMedia ihn sperrt. */
    return players(room).filter(p=>p.publishing === true || p.publishing === 1); // 153 (12043): 'false'-String ist kein Sender/Kachelplatz
  }
  function players(room = state.room){
    const hostId = Number(room?.host_id);
    // 130 (8422): Erst deduplizieren/mergen, dann filtern - sonst
    // fiel die Viewer-Doppelzeile mit is_me vor dem Merge weg und
    // die Gast-Zeile blieb fremd (keine lokale Kachel).
    return capPeople(uniquePeople(Array.isArray(room?.participants) ? room.participants : [])
      .filter(p=>['host','guest'].includes(p.role) || Number(p.user_id) === hostId),room); // 102 s. publishers
  }
  /* 114 (6811/6814): Spiele nur fuer Host+Gaeste INNERHALB der 20.
     Ein 20. Gast (kaputter Server-Stand) ist nicht im Video und
     spielt nicht mit. Fehlt die Zeile in unvollstaendiger Liste,
     wird niemand stumm gesperrt (wie canSendMedia). */
  function inLiveVideo(userId,room = state.room){
    const id = Number(userId);
    if(!(Number.isSafeInteger(id) && id > 0)) return false;
    const parts = Array.isArray(room?.participants) ? room.participants : [];
    if(!parts.length) return true; // 114 leere Liste = unvollstaendig
    // 124 (7820): Wer in der echten Liste fehlt, ist nicht in
    // den 20 (Geister-Spieler/Einladung) - vorher true fuer jeden.
    if(!parts.some(p=>Number(p?.user_id) === id)) return false;
    return players(room).some(p=>Number(p.user_id) === id);
  }
  function guestSlotsUsed(room = state.room){
    // Belegt ab Freigabe (role=guest, auch publishing=false). Der
    // Host belegt nie einen Gaesteplatz, auch bei kaputter Doppelzeile.
    const hostId = Number(room?.host_id);
    // 4021: Erst deduplizieren (hoechste Rolle gewinnt) - eine alte
    // Gast-Doppelzeile des Hosts darf keinen der 19 Plaetze belegen.
    // 130 (8427): Wie capPeople - ohne gueltige host_id ist die
    // Host-Zeile der Host und belegt keinen Gaesteplatz (vorher
    // zaehlte sie mit: 18 Gaeste + Host = "voll", 19. Platz tot).
    // Mit host_id bleibt eine fremde Host-Zeile Gast (120).
    const people130 = uniquePeople(Array.isArray(room?.participants) ? room.participants : []);
    const hostRowId130 = hostId > 0 ? hostId
      : Number(people130.find(p=>p.role === 'host')?.user_id) || 0;
    const used = people130.filter(p=>['guest','host'].includes(p.role) && Number(p.user_id) !== hostRowId130).length; // 102 + 120 (7412) Extra-Host belegt Gaesteplatz
    // 2712: Laufende Annehmen-Klicks reservieren ihren Platz sofort,
    // sonst ueberbucht schnelles Antippen mehrerer Anfragen die 19,
    // weil guestSlotsUsed bis zum naechsten Poll den alten Stand sieht.
    const reserving = room === state.room
      ? [...state.decideApproving].filter(id=>!uniquePeople(Array.isArray(room?.participants) ? room.participants : []).some(p=>(p.role==='guest' || (p.role==='host' && Number(p.user_id) !== hostId)) && Number(p.user_id) === id)).length : 0; // 102 + 133 Extra-Host-Zeile zaehlt schon als Gast, nicht doppelt reservieren
    return used + reserving;
  }
  function viewers(room = state.room){
    // 2811: Wer Host/Gast ist, ist kein Zuschauer (Doppelzeile).
    // 117 (7111): Aber nur Host+19 sind im Video. Ein Gast
    // jenseits der 20 (kaputter Server-Stand) schaut zu wie ein
    // Zuschauer und steht ehrlich in dieser Liste/Zahl, statt
    // unsichtbar zu verschwinden oder als "im Video" zu zaehlen.
    const parts = (Array.isArray(room?.participants) ? room.participants : [])
      .filter(p=>p && typeof p === 'object'); // 102 Null-Zeile crasht Poll nicht
    const inVideo = new Set(players(room).map(p=>Number(p.user_id)));
    return uniquePeople(parts).filter(p=>!inVideo.has(Number(p.user_id))
      && (p.role === 'viewer' || p.role === 'guest'
          || (p.role === 'host' && Number(p.user_id) !== Number(room?.host_id)))); // 120 (7412) 20. Extra-Host schaut ehrlich zu
  }
  function viewerCountOf(room = state.room){
    // Ehrlich zaehlen: Zuschauer sind nur role='viewer' (Host/Gaeste
    // zaehlen extra als x/20). Fallback viewer_count ist serverseitig
    // ebenfalls nur die Zuschauerzahl, keine Gesamt-/Fake-Zahl.
    // Teilnehmerliste da = sie ist die Wahrheit (eindeutige Zuschauer,
    // Host/Gaeste zaehlen nicht mit). Kein max() mit viewer_count: ein
    // groesserer Zaehler wuerde Leute zeigen, die nicht (mehr) da sind.
    if(Array.isArray(room?.participants)) return viewers(room).length;
    // 146 (10046): Fallback nur sichere ganze Zahl, nie true/'7'/1e20
    return Number.isSafeInteger(room?.viewer_count) && room.viewer_count >= 0
      ? room.viewer_count : 0;
  }
  function showReconnect(on,text){
    if(!els.reconnectBar) return;
    els.reconnectBar.hidden = !on;
    if(on && text && els.reconnectText) els.reconnectText.textContent = text;
  }
  // Snapshot 66 (KI2, 2011-2020): IDs typfest vergleichen (Server
  // liefert Zahlen, andere Quellen koennen Strings liefern) – sonst
  // waere der Host clientseitig kein Host (keine Spiele, Geschenk-
  // Sperre an sich selbst griffe nicht). >0 gegen null/null-Treffer.
  function isHost(){ const h = Number(state.room?.host_id), me = Number(state.me?.user_id);
    return h > 0 && h === me; }
  // Snapshot 67 (KI2, 2111-2120): Raum-IDs typfest vergleichen.
  // Server liefert Zahlen, Hash-Link (#live/<id>) und data-join
  // liefern Strings: strikt !== haette denselben Raum als fremd
  // gesehen -> gleicher Live-Link haette verlassen + neu beigetreten
  // (Host sogar mit Beenden-Bestaetigung). >0 gegen null/null.
  function sameRoomId(a,b){
    // 93 (4711-4720): Raum-IDs sind serverseitig TEXT (Hex-Token),
    // keine Zahlen. Number('a1b2…')=NaN machte jeden Vergleich falsch:
    // Beitritt galt als unbestaetigt, Poll/Chat/Geschenke/Spiele
    // verwarfen ihre Antworten als fremde Sitzung, Host-Zurueck
    // stellte die Ebene nicht wieder her. Exakt als Text vergleichen;
    // nur echte Zahlen-IDs (Host/User '05' vs 5) numerisch angleichen,
    // zwei Text-IDs nie (0123 und 123 waeren verschiedene Raeume).
    if(a == null || b == null) return false;
    const x = String(a), y = String(b);
    if(!x || !y) return false;
    if(x === y) return true;
    return (typeof a === 'number' || typeof b === 'number')
      && /^\d+$/.test(x) && /^\d+$/.test(y) && Number(x) === Number(y);
  }
  // Snapshot 84 (KI2, 3811-3820): Raum-ID allein reicht nicht -
  // verlassen + dasselbe Live erneut betreten ist eine neue Sitzung
  // (roomGen). Alte Antworten/Finallys duerfen dort nichts mehr
  // ueberschreiben, entsperren oder als beantwortet markieren.
  function sameSession(roomId,gen){ return sameRoomId(state.room?.id,roomId) && state.roomGen === gen; }
  let roomFetchSeq = 0, roomFetchApplied = 0; // Snapshot 84: Poll/Heartbeat-Reihenfolge
  function isPublisher(){ return !!state.me?.publishing && ['host','guest'].includes(state.me.role); }

  async function startLive(){
    backLeftRoomId = null;
    if(state.busy) return;
    if(state.room){ toast('Du bist schon in einem Live.'); return; }
    if(state.flipBusy){ toast('Einen Moment, die Kamera wechselt gerade. Dann erneut auf „Live starten“ tippen.'); return; } // Snapshot 82: Start nicht in den Kamerawechsel hinein
    const ownLiveRunning = state.currentLive
      && (Array.isArray(state.currentLive.participants) ? state.currentLive.participants : []).some(x=>x?.is_me && x.role === 'host'); // 102
    if(ownLiveRunning && Date.now() - state.startArmAt > 4000){
      state.startArmAt = Date.now();
      els.lobbyMessage.textContent = 'Du hast schon ein Live laufen. Tippe auf „Zurück ins Live“ – oder nochmal auf „Live starten“, dann endet das alte Live und ein neues beginnt.';
      toast('Altes Live läuft noch. Nochmal tippen startet neu.');
      return;
    }
    state.startArmAt = 0; // 153 (12041): Bestaetigung verbraucht - nie in spaeteren Start/Rejoin mitnehmen
    state.busy = true;
    const hadMedia = !!state.localStream?.active;
    $$('[data-join]',els.roomList).forEach(b=>setBusy(b,true));
    // Snapshot 82 (KI2, 3611-3620): Rejoin + Kamerawechsel in der
    // Lobby sofort sperren, nicht erst wenn renderRooms zufaellig
    // neu zeichnet - sonst aktiv wirkende Knoepfe, Tipp stumm im
    // busy-Guard bzw. Kamerawechsel in den Start hinein.
    setBusy(els.rejoinBtn,true); setBusy($('#flipCameraBtn'),true);
    const btn = $('#startLiveBtn');
    const oldText = btn?.textContent;
    if(btn){ btn.disabled = true; btn.classList.add('is-busy'); btn.setAttribute('aria-busy','true'); btn.textContent = '⏳ Live startet …'; }
    els.lobbyMessage.textContent = 'Kamera und Mikrofon werden gestartet …';
    try{
      if(state.leavePromise) await state.leavePromise;
      await enableMedia();
      state.cameraOn = state.cameraAvailable; state.micOn = state.micAvailable;
      applyMediaState(); attachPreview();
      els.lobbyMessage.textContent = 'Live wird geöffnet …';
      // 124 (7817): Titel einmal festhalten - gepruefter Titel
      // ist der gesendete (Tippen waehrend Moderation aendert nichts).
      const title124 = els.title.value.trim() || 'Flivanto Live';
      await api('/moderation/check-text',{method:'POST',body:{text:title124,context:'live-title'}});
      const data = await api('/live/start',{method:'POST',body:{title:title124,force_new:!!ownLiveRunning}});
      if(echoBad(data) || !data.room?.id
        || (Array.isArray(data.room.participants) && data.room.participants.length
          && !data.room.participants.some(x=>x?.is_me && (x.role === 'host' || Number(x.user_id) === Number(data.room.host_id)))))
        throw new Error('Live-Start nicht bestätigt. Bitte erneut tippen.'); // 4117
      rememberIce(data); enterRoom(data.room); toast(state.mediaNotice || 'Du bist live.');
      els.lobbyMessage.textContent = '';
    }catch(e){
      // Start fehlgeschlagen = kein Live: Kamera/Mikro wieder aus,
      // wenn sie nur fuer diesen Start angingen (Vorschau bleibt, wenn
      // der Nutzer sie vorher selbst aktiviert hatte). Bei Netzfehler
      // kann das Live serverseitig laufen – dann entscheidet die
      // aktualisierte Liste/Rejoin, die Kamera geht hier trotzdem aus.
      if(!hadMedia && !state.room) stopMedia();
      const msg = isUnsure(e)
        ? 'Nicht sicher, ob das Live gestartet ist. Die Liste wird aktualisiert – läuft es, tippe auf „Zurück ins Live“ statt neu zu starten.'
        : e.message;
      toast(msg); els.lobbyMessage.textContent = safeErrorText(msg); // 109 (6311)
      if(isUnsure(e) || e.code === 'already_live' || e.status === 409) loadRooms();
    }
    finally{ state.busy = false; $$('[data-join]',els.roomList).forEach(b=>setBusy(b,false));
      setBusy(els.rejoinBtn,false); setBusy($('#flipCameraBtn'),false); // Snapshot 81/82: Sperren loesen
      if(btn){ btn.disabled = false; btn.classList.remove('is-busy'); btn.removeAttribute('aria-busy'); btn.textContent = oldText; } }
  }
  async function joinRoom(roomId){
    backLeftRoomId = null; // ausdruecklicher Tipp darf wieder beitreten
    if(state.busy || !roomId) return;
    if(sameRoomId(state.room?.id,roomId)){ toast('Du bist schon in diesem Live.'); return; }
    if(state.flipBusy){ toast('Einen Moment, die Kamera wechselt gerade. Dann erneut beitreten.'); return; } // Snapshot 82
    state.busy = true;
    const btn = $$('[data-join]',els.roomList).find(b=>b.dataset.join === String(roomId));
    $$('[data-join]',els.roomList).forEach(b=>setBusy(b,true));
    setBusy($('#startLiveBtn'),true);
    setBusy(els.rejoinBtn,true); setBusy($('#flipCameraBtn'),true); // Snapshot 82: s. startLive
    if(btn) btn.textContent = 'Beitritt …';
    try{
      if(state.room && !(await leaveRoom(false,false))) return; // Host: erst bestaetigen, eigenes Live endet sonst still
      else if(state.leavePromise) await state.leavePromise;
      const known = state.rooms.find(r=>String(r.id) === String(roomId));
      // 124 (7817): Nicht-Array/Null-Zeile crashte Beitritt roh.
      const myRole = (Array.isArray(known?.participants) ? known.participants : [])
        .find(x=>x?.is_me)?.role;
      const data = await api('/live/join',{method:'POST',body:{room_id:roomId,role:myRole === 'guest' || myRole === 'host' ? 'guest' : 'viewer'}});
      if(echoBad(data) || !sameRoomId(data.room?.id,roomId)) throw new Error('Beitritt nicht bestätigt. Bitte erneut tippen.'); // 4117 kein fremder Raum als Beitritt
      rememberIce(data); enterRoom(data.room);
    }catch(e){
      const msg = isUnsure(e)
        ? 'Beitritt nicht sicher angekommen. Die Liste wird aktualisiert – bist du schon drin, tippe auf „Zurück ins Live“.'
        : e.message;
      toast(msg); els.lobbyMessage.textContent = safeErrorText(msg); // 109 (6311)
      if(isUnsure(e)) loadRooms();
    }
    finally{
      state.busy = false;
      $$('[data-join]',els.roomList).forEach(b=>{ setBusy(b,false); b.textContent = 'Beitreten'; });
      setBusy(els.rejoinBtn,false); setBusy($('#flipCameraBtn'),false); // Snapshot 81/82: Sperren loesen
      setBusy($('#startLiveBtn'),false);
    }
  }
  function enterRoom(room){
    state.roomGen++; closeAllPeers();
    state.playersSig = ''; state.rankingSig = ''; // giftPending bleibt: Retry-Key gegen Doppelabbuchung
    state.decideBusy.clear(); state.decideApproving.clear(); state.gameInvited.clear(); state.gameInvitedKey=''; state.chatSending = false; state.guestBusy = false; cancelVoiceRecording?.(true); stopVoicePlayback(); // 89/90
    state.safetyBusy.clear(); state.reportedIds.clear(); state.safetyArm = {kind:'',id:0,at:0}; clearTimeout(state.safetyArmTimer); state.safetyArmTimer = null; // 97 keine Alt-Bestaetigung ins neue Live
    state.giftSending = false; state.gameBusy = ''; state.battleBusy = false; state.followBusy = false; // 2814-2818: alte Vorgaenge sperren den neuen Raum nicht
    // Snapshot 82 (KI2, 3611-3620): Auch Teilen/Reconnect/Chat-
    // Senden-Knopf zuruecksetzen. chatSending war schon false,
    // aber der Knopf blieb aus dem alten Live deaktiviert (dessen
    // finally fasst den neuen Raum bewusst nicht an) - Tippen
    // zeigte einen toten Senden-Knopf. Alte finallys sind unten
    // raumfest, damit sie eine neue Sperre nicht loesen.
    state.shareBusy = false; state.reconnectBusy = false;
    state.rejoining = false; state.rejoinToken = null; // Snapshot 83: alter Recover sperrt/kickt den neuen Raum nicht
    setBusy($('#overlayShareBtn'),false); // 124 ein Teilen-Weg (Overlay)
    setBusy($('#reconnectBtn'),false); setBusy($('#overlaySendBtn'),false);
    els.hearts.innerHTML = ''; clearAnimQueue(); // 92/107: Herzen + Animations-Queue der alten Sitzung nicht ins neue Live mitnehmen
    clearLudoClock(); state.ludoBlitzSeen108 = undefined; state.diceAnimKey = ''; // 116 (7017/7018) alte 10s-Deadline/Wuerfel-Key nie ins neue Live
    state.room = room; state.afterSignal = 0; state.afterMessage = 0; state.guestRequested = false;
    state.leaving = false; state.leaveArmAt = 0; state.likeQueue = 0; state.likeSince = 0; clearTimeout(state.likeTimer);
    state.tapInFlight = 0; state.tapKeys120 = new Set(); state.polling = false; state.pollGen = (state.pollGen || 0) + 1; // 120 (7414) + 2913/2914 alte Vorgaenge blockieren neuen Raum nicht
    state.battleRooms = []; state.battleRoomsAt = 0; state.battleRoomsError125 = ''; state.gameSig = ''; state.catalogSig = ''; // 125
    state.prevBoard = null; state.prevBoardType = ''; state.prevGameKey = ''; state.ludoCaptureSeen = null; state.ludoRollLockUntil = 0; clearTimeout(state.ludoRollLockTimer); state.ludoRollLockTimer = null; state.kniffelKept = [false,false,false,false,false]; state.mauWishCard = null; state.prevMau = null; state.dominoPick = null; state.prevDomino = null; state.prevMemory = null; state.prevQuiz = null; state.quizAnswered = null; els.giftMessage.textContent = ''; state.giftArm = {name:'',at:0}; clearTimeout(state.giftArmTimer);
    state.likesShown = 0; state.pollFails = 0; state.hostHeartHint = false;
    state.guestRequestedAt = 0; state.guestStatusSeen = ''; state.myMuted155 = false; state.guestWaitCancelledFor = null; state.guestWaitTimedOutFor = null;
    state.guestCheckAt = 0; state.mediaAutoRetryAt = 0; // 4025 alte Cooldowns blockieren neue Sitzung nicht
    state.me = null; // Rolle aus dem alten Raum darf hier nichts ausloesen
    state.removeArm = {id:0,at:0}; clearTimeout(state.removeArmTimer); state.removeArmTimer = null; // Snapshot 85: Alt-Timer loescht keine neue Bestaetigung
    state.arrangeMode = false; state.arrangePick = null; els.stage.classList.remove('arrange-mode');
    $('#arrangeBtn')?.setAttribute('aria-pressed','false');
    if(els.toolsMenu) els.toolsMenu.hidden = true; els.toolsBtn?.setAttribute('aria-expanded','false');
    $$('.panel.sheet-open').forEach(el=>el.classList.remove('sheet-open'));
    showReconnect(false);
    state.interactive = {ready:false,enterAt:Date.now(),seenPoll:0,seenQuestions:new Set(),
      answeredSeen:new Set(),seenEffects:new Set(),wheelAnimated:new Set(),wheelQueued:new Set(),myVotes:{},
      formGift:'',busy:'',sig:'',lastEffect:null,lastEffectAt:0};
    closeGiftActionForm();
    if(els.rejoinBtn) els.rejoinBtn.hidden = true;
    clearRoomsRetry(); stopRoomsAuto(); // 105/113 im Live kein Lobby-Auto-Takt
    if(state.hostFollow && !sameRoomId(state.hostFollow.hostId,room.host_id)) state.hostFollow = null;
    els.chatInput.value = '';
    syncChatMode116?.(); // 116 (7015) leer = Voice waehlbar, kein alter Text-Modus/Dimmen im neuen Live
    const ep0 = $('#emojiPicker'); if(ep0) ep0.hidden = true;
    $('#emojiBtn')?.setAttribute('aria-expanded','false');
    const sb0 = $('#overlaySendBtn'); if(sb0) sb0.hidden = true;
    els.lobby.hidden = true; els.roomView.hidden = false; setImmersive(true); els.chatList.innerHTML = '<p class="empty" id="chatEmpty">💬</p>'; state.battleSig=''; state.chatNew140 = 0; syncChatNew140(); // 140 (9444) keine Neu-Pille aus altem Live
    if(els.stageHint){ els.stageHint.hidden = false;
      clearTimeout(state.hintTimer);
      state.hintTimer = setTimeout(()=>{ if(els.stageHint) els.stageHint.hidden = true; },4500); }
    updateRoom(room); renderGifts();
    // Snapshot 50 (KI2): Als Zuschauer nur anschauen = Kamera/Mikro aus.
    // Eine noch laufende Lobby-Vorschau darf nicht weiterlaufen (sie
    // wuerde zwar nicht gesendet, aber Kamera/Mikro blieben an).
    // Host/Gast behalten ihre Medien; Gast-Kamera startet erst nach
    // Freigabe ueber becomeGuest/maybeBecomeGuest.
    // Snapshot 51 (KI2): Auch bei unbekannter Rolle (kein is_me in der
    // Teilnehmerliste) ist man faktisch Zuschauer: Medien aus. Nur
    // bekannter Host/Gast behaelt Kamera/Mikro.
    if((!['host','guest'].includes(state.me?.role) || !inLiveVideo(state.me?.user_id)) && (state.localStream || state.screenStream)) stopMedia(); // 117 (7111) 20. Gast: Vorschau-Medien aus
    startPolling(); pollRoom();
    backLeftRoomId = null;
    syncBackStack(); // 71 (2511): Raum = eigene Ebene, Zurueck -> Lobby
  }
  async function leaveRoom(end = false, force = false){
    if(state.leaving){ if(state.leavePromise) await state.leavePromise; return true; }
    if(!force && state.room && isHost() && Date.now() - state.leaveArmAt > 3500){
      state.leaveArmAt = Date.now();
      toast(end ? 'Live wirklich beenden? Nochmal auf ⏹️ tippen.'
                : 'Als Host beendest du das Live für alle. Nochmal tippen zum Beenden.');
      return false;
    }
    state.leaving = true;
    cancelVoiceRecording?.(true); stopVoicePlayback(); // 89/90: Mikro/Recorder/Wiedergabe nicht mitnehmen
    const wasHost = isHost();
    const roomId = state.room?.id;
    const gen = ++state.roomGen;
    // Sofort, nicht erst nach der Server-Antwort: Kamera/Mikro wirklich
    // aus, Peers zu, zurueck in die Lobby. Kein Haengen bei schlechtem Netz.
    setImmersive(false); setArrangeMode(false); showReconnect(false); state.pollFails = 0;
    clearTimeout(state.hintTimer);
    if(document.fullscreenElement || document.webkitFullscreenElement) exitFs();
    clearFsState144(); // 144 (9831) kein fs-CSS in der Lobby
    stopPolling(); closeAllPeers(); stopMedia();
    clearTimeout(state.ensureRetry125); state.ensureRetry125 = null; // 125 kein Alt-Retry in Lobby/neues Live
    clearTimeout(state.likeTimer); state.likeQueue = 0; state.likeSince = 0; els.hearts.innerHTML = ''; clearAnimQueue(); // 92/107
    clearLudoClock(); state.ludoBlitzSeen108 = undefined; // 116 (7018) Uhr laeuft in der Lobby nicht weiter
    if(els.giftDialog.open) els.giftDialog.close();
    // Toast/Dialog koennen im Vollbild in den Raum umgehaengt sein:
    // zurueck in die App, sonst bleibt der "Live beendet"-Toast im
    // versteckten Raum unsichtbar, falls fullscreenchange ausbleibt.
    if(els.toast.parentElement === els.roomView) app.appendChild(els.toast);
    if(els.giftDialog.parentElement === els.roomView) app.appendChild(els.giftDialog);
    if(els.toolsMenu) els.toolsMenu.hidden = true;
    $$('.panel.sheet-open').forEach(el=>el.classList.remove('sheet-open'));
    state.room = null; state.me = null; state.guestRequested = false; state.leaveArmAt = 0;
    state.decideApproving.clear(); state.gameInvited.clear(); state.gameInvitedKey='';
    // 2714: Keine scharfe >=100-Coins-Bestaetigung und keine aktiv
    // wirkenden Geschenk-Karten aus dem verlassenen Live mitnehmen.
    state.giftArm = {name:'',at:0}; clearTimeout(state.giftArmTimer); state.giftSig=''; renderGifts(true);
    state.prevBoard = null; state.prevBoardType = ''; state.prevGameKey = ''; state.ludoCaptureSeen = null; state.ludoRollLockUntil = 0; clearTimeout(state.ludoRollLockTimer); state.ludoRollLockTimer = null; state.kniffelKept = [false,false,false,false,false]; state.gameSig = ''; state.catalogSig = '';
    state.interactive.ready = false; state.interactive.lastEffect = null; closeGiftActionForm();
    state.playersSig = ''; state.rankingSig = ''; // giftPending bleibt fuer sicheren Retry
    els.roomView.hidden = true; els.lobby.hidden = false;
    backLeftRoomId = roomId;
    syncBackStack(); // 71 (2515): alle Ebenen verbraucht, Lobby ohne eigenen Eintrag
    let serverOk = true;
    const leaveCall = (async()=>{
      try{
        if(roomId) await api(end && wasHost ? '/live/end' : '/live/leave',{method:'POST',body:{room_id:roomId}});
      }catch(e){ serverOk = false; }
    })();
    state.leavePromise = leaveCall;
    await leaveCall;
    if(state.leavePromise === leaveCall) state.leavePromise = null;
    state.leaving = false;
    if(gen !== state.roomGen || state.room) return;
    if(wasHost) toast(serverOk ? 'Live beendet.'
      : 'Live hier beendet. Der Server war nicht erreichbar, das Live endet dort spätestens nach kurzer Zeit von selbst.');
    else if(!serverOk && roomId) toast('Du bist raus. Der Server war nicht erreichbar und räumt dich gleich aus dem Live.');
    loadRooms();
    return true;
  }
  async function recoverRoom(roomId){
    // Teilnehmer-Eintrag kann ablaufen (Handy im Hintergrund, Timer
    // gedrosselt). Statt fuer immer "Verbindung pruefen": einmal neu
    // beitreten, Host/Gast-Rolle stellt der Server wieder her.
    const recoverGen = state.roomGen; // Snapshot 85: Recover gilt nur fuer diese Sitzung
    if(state.rejoining || state.leaving || !sameRoomId(state.room?.id,roomId)) return false;
    // Snapshot 83 (KI2, 3711-3720): Token statt nur Flag - ein alter
    // Recover darf das rejoining eines neuen Raums nicht loeschen,
    // und enterRoom setzt es zurueck (sonst meldete pollRoom im
    // neuen Live 'nicht mehr drin' und warf raus).
    const rejoinToken = {roomId}; state.rejoinToken = rejoinToken;
    state.rejoining = true;
    try{
      const role = state.me?.role === 'guest' ? 'guest' : 'viewer';
      const data = await api('/live/join',{method:'POST',body:{room_id:roomId,role}});
      if(!sameSession(roomId,recoverGen) || echoBad(data) || !sameRoomId(data.room?.id,roomId)) return false; // Snapshot 85/87
      rememberIce(data); closeAllPeers(); updateRoom(data.room);
      if(isPublisher() && !state.localStream?.active)
        await enableMedia().then(()=>{ if(sameSession(roomId,recoverGen)){ closeAllPeers(); syncPeers(); renderTiles(); } else if(!state.room || !isPublisher()) stopMedia(); }).catch(e=>{ if(sameSession(roomId,recoverGen)) toast(e.message); });
      if(!sameSession(roomId,recoverGen)) return false; // Snapshot 83/85: kein Erfolg-Toast in neuer Sitzung
      setConnection(true,'Live verbunden');
      toast('Verbindung wiederhergestellt.');
      return true;
    }catch(e){ return false; }
    finally{ if(state.rejoinToken === rejoinToken){ state.rejoining = false; state.rejoinToken = null; } } // Snapshot 83
  }
  function ensurePublisherMedia(){
    // Nach Bfcache/App-Wechsel hat pagehide Kamera/Mikro gestoppt.
    // Als Host/Gast dann einmal neu starten statt mit Avatar-Kachel
    // stehen zu bleiben. Cooldown verhindert Erlaubnis-Spam, wenn die
    // Kamera abgelehnt wird; manuell geht es jederzeit ueber 📷/🎙️.
    if(!state.room || state.leaving || !isPublisher()) return;
    if(document.hidden || shellGone149()) return; // 98/149: im Hintergrund nie Kamera/Mikro starten
    if(state.localStream?.active) return;
    if(state.mediaPromise || state.mediaRestarting || state.flipBusy){
      // 125 (7924): Rueckkehr aus dem Hintergrund, waehrend der
      // Alt-Start/-Neustart/-Wechsel noch abfliegt (er endet im
      // Hintergrund-Stopp): einmal vertagt erneut pruefen statt
      // Kamera/Mikro fuer immer aus zu lassen. Nur mit echtem
      // Hintergrund-Stand, kein Erlaubnis-Spam ohne ihn.
      const bgBusy125 = state.bgMediaToggles;
      if(bgBusy125 && sameSession(bgBusy125.roomId,bgBusy125.gen)
         && !state.ensureRetry125){
        state.ensureRetry125 = setTimeout(()=>{
          state.ensureRetry125 = null; ensurePublisherMedia();
        },700);
      }
      return;
    }
    // 98: Rueckkehr aus Hintergrund darf nicht an der 30-s-Sperre
    // scheitern (Kamera bliebe aus, obwohl Host/Gast zurueck ist).
    const bg = state.bgMediaToggles;
    const fromBackground = !!(bg && sameSession(bg.roomId,bg.gen));
    if(!fromBackground && Date.now() - state.mediaAutoRetryAt < 30000) return;
    state.mediaAutoRetryAt = Date.now();
    const roomId = state.room.id, ensureGen = state.roomGen; // Snapshot 85: Session statt nur Raum
    enableMedia().then(()=>{
      if(!sameSession(roomId,ensureGen)){ if(!state.room || !isPublisher()) stopMedia(); return; }
      if(fromBackground){ // Stumm/Kamera-aus von vor dem Hintergrund gilt weiter
        state.micOn = bg.mic && state.micAvailable;
        state.cameraOn = bg.cam && state.cameraAvailable;
        state.bgMediaToggles = null;
        applyMediaState(); attachPreview(); updateMediaInfo();
      }
      closeAllPeers(); syncPeers(); renderTiles();
    }).catch(e=>{ if(sameSession(roomId,ensureGen)) toast(e.message); });
  }
  /* 98: Firewall-freundliches Polling statt festem Intervall.
     Sichtbar: Raum-Poll alle 2 s (Chat/Signale), Heartbeat alle
     15 s (Server raeumt erst nach 45/60 s) = 34 Requests/Min.
     Versteckt: kein Poll, Heartbeat alle 20 s (Platz halten,
     Kamera/Mikro sind dann aus). Fehler: Abstand verdoppelt
     sich bis 30 s. 429: Pause laut Retry-After/Backoff (api()),
     ehrlich angezeigt, keine Endlosschleife. Jeder externe
     pollRoom()/heartbeat()-Aufruf setzt den Takt neu, statt
     zusaetzliche Timer zu stapeln. */
  function nextPollDelay(){
    const wait = Math.max(rateLimitWaitMs(), state.pollRateUntil149 - Date.now()); // 149 Aktions-429 nur Poll
    if(wait > 0) return wait + 250 + Math.random() * 500;
    if(state.pollFails > 0)
      return Math.min(30000, 2000 * 2 ** Math.min(state.pollFails,4)) + Math.random() * 500;
    return 2000;
  }
  function nextHeartbeatDelay(){
    const wait = Math.max(rateLimitWaitMs(), state.heartbeatRateUntil149 - Date.now()); // 149 Aktions-429 nur Heartbeat
    if(wait > 0) return wait + 250 + Math.random() * 500;
    return document.hidden ? 20000 : 15000;
  }
  function schedulePoll(delay){
    if(!state.pollingActive) return;
    clearTimeout(state.pollTimer);
    state.pollTimer = setTimeout(()=>{
      if(!state.pollingActive || !state.room) return;
      if(document.hidden){ schedulePoll(10000); return; } // kein Request im Hintergrund
      pollRoom();
    }, Math.max(250, delay));
  }
  function scheduleHeartbeat(delay){
    if(!state.pollingActive) return;
    clearTimeout(state.heartbeatTimer);
    state.heartbeatTimer = setTimeout(()=>{
      if(!state.pollingActive || !state.room) return;
      heartbeat();
    }, Math.max(250, delay));
  }
  function startPolling(){
    stopPolling();
    state.pollingActive = true;
    schedulePoll(2000);
    scheduleHeartbeat(15000);
  }
  function stopPolling(){
    state.pollingActive = false;
    clearTimeout(state.pollTimer); clearTimeout(state.heartbeatTimer);
    state.pollTimer = state.heartbeatTimer = null;
  }
  async function heartbeat(){
    const roomId = state.room?.id;
    if(!roomId || state.leaving) return;
    // Snapshot 83 (KI2, 3711-3720): Kein zweiter Heartbeat parallel
    // (Intervall 10 s, API-Timeout 15 s, plus Reconnect/online/
    // Sichtbarkeit): die aeltere Antwort konnte per updateRoom einen
    // neueren Poll-Stand ueberschreiben (Gast/Spiel/Rolle rueckwaerts)
    // und pollFails doppelt zaehlen. Gleicher Raum teilt denselben
    // laufenden Heartbeat, neuer Raum startet seinen eigenen.
    const gen = state.roomGen;
    // 4025: Dedupe nur in derselben Sitzung - Rejoin ins selbe Live
    // darf keinen Alt-Heartbeat teilen (neue Sitzung bliebe stumm).
    // 98: Seq erst nach Dedupe erhoehen, sonst verwarf ein
    // Doppel-Heartbeat gueltige Poll-Antworten als "alt".
    if(state.heartbeatPromise && sameRoomId(state.heartbeatRoomId,roomId)
       && state.heartbeatGen === gen)
      return state.heartbeatPromise;
    const seq = ++roomFetchSeq; // Snapshot 84: s. pollRoom
    const run = (async () => {
    try{
      const data = await api('/live/heartbeat',{method:'POST',body:{room_id:roomId,publishing:isPublisher()}});
      // 93: Heartbeat ohne passenden Raum ist kein Verbindungsbeweis.
      if(!sameRoomId(data.room?.id,roomId))
        throw Object.assign(new Error('Live nicht bestätigt.'),{code:'unconfirmed'});
      if(sameSession(roomId,gen) && !state.leaving && seq >= roomFetchApplied){
        roomFetchApplied = seq; updateRoom(data.room);
      }
    }catch(e){
      if(!sameSession(roomId,gen) || state.leaving || seq < roomFetchApplied) return;
      // 125 (7926): 410 ehrlich + raus statt ewig "Verbindung
      // pruefen" und 15-s-Hammern gegen eine entfernte Funktion.
      if(e.status === 410){ toast(e.message); leaveRoom(false,true); return; }
      // 77: live_unavailable = Personen-Block, ehrlich melden statt "beendet".
      if(e.status === 404){ toast(e.code === 'live_unavailable' ? 'Du bist in diesem Live blockiert und wurdest entfernt.' : 'Dieses Live ist beendet.'); leaveRoom(false,true); }
      else if(e.status === 403 && e.code === 'live_kicked'){ toast('Du wurdest aus diesem Live geworfen. Kamera und Mikrofon sind aus.'); leaveRoom(false,true); } // 147
      else if(e.status === 403 && e.code === 'not_in_live') recoverRoom(roomId);
      else if(e.status === 403 && e.code === 'live_muted'){ toast('Du bist in diesem Live stummgeschaltet. Kamera und Mikrofon sind aus.'); pollRoom(); } // 153
      else if(e.status === 403 && e.code === 'guest_not_approved') pollRoom();
      else if(e.status === 429){ // 98 ehrliche Pause statt Fake-verbunden
        // 149: Aktions-429 (live_action) pausiert global nichts -
        // Heartbeat selbst wartet retry_after statt alle 15 s
        // erneut gegen das Limit zu feuern.
        if(e.retryAfterMs) state.heartbeatRateUntil149 =
          Math.max(state.heartbeatRateUntil149, Date.now() + e.retryAfterMs);
        setConnection(false,'Kurze Pause');
        showReconnect(true,'Zu viele Anfragen gerade – kurze Pause, es geht automatisch weiter.');
      }
      else if(isUnsure(e)){
        state.pollFails++; state.lastPollErrorCode = e.code; // 105
        setConnection(false, e.code === 'server_error' ? 'Server-Fehler' : 'Verbindung prüfen'); // 93/105 ehrlich
        if(state.pollFails >= 2) showReconnect(true, e.code === 'server_error'
          ? 'Live-Server-Fehler – nicht deine Schuld. Wir versuchen es automatisch weiter, oder tippe auf „Erneut verbinden“.'
          : 'Verbindung unterbrochen. Wir versuchen es weiter – Chat und Herzen können gerade ausfallen.');
      }
    }
    })();
    state.heartbeatPromise = run; state.heartbeatRoomId = roomId; state.heartbeatGen = gen;
    try{ await run; }
    finally{
      if(state.heartbeatPromise === run){ state.heartbeatPromise = null; state.heartbeatRoomId = null; state.heartbeatGen = null; }
      if(sameSession(roomId,gen)) scheduleHeartbeat(nextHeartbeatDelay());
    }
  }
  async function pollRoom(){
    const roomId = state.room?.id;
    if(!roomId || state.polling || state.leaving) return; state.polling = true;
    const pollGen = state.pollGen || 0; // 2914 alter Poll gibt neuen Raum nicht frei/blockiert ihn nicht
    // Snapshot 84 (KI2, 3811-3820): Poll und Heartbeat laufen
    // parallel - wer spaeter gestartet ist, gewinnt den Raum-Stand.
    // Sonst ueberschrieb die aeltere Antwort einen neueren Stand
    // (Gast/Spiel/Rolle rueckwaerts, Kamera aus). Chat/Signale des
    // Polls bleiben gueltig (IDs wachsen), nur updateRoom faellt weg.
    // Session-Guard: Rejoin ins selbe Live ist eine neue Sitzung.
    const gen = state.roomGen, seq = ++roomFetchSeq;
    try{
      const q = new URLSearchParams({room_id:roomId,after_signal:state.afterSignal,after_message:state.afterMessage});
      const data = await api('/live/room?' + q);
      // 93: Nur der eigene Raum im Echo zaehlt als verbunden; fremder/
      // fehlender Raum darf weder Chat noch "Live verbunden" ausloesen.
      if(!sameRoomId(data.room?.id,roomId))
        throw Object.assign(new Error('Live nicht bestätigt.'),{code:'unconfirmed'});
      // Raumwechsel waehrend des Polls: alte Nachrichten/Signale duerfen
      // nicht im neuen Raum landen und afterMessage nicht verstellen.
      // 139 (9327): ICE/TURN erst NACH dem Session-Guard - ein alter
      // Poll ueberschrieb sonst den frischen TURN-Stand der neuen
      // Sitzung (Anzeige + Peer-ICE falsch).
      if(!sameSession(roomId,gen) || state.leaving) return;
      rememberIce(data);
      // 124 (7814): Null-Zeilen crashen den Poll nicht mehr,
      // Sortierung vor dem 200er-Deckel, sonst uebersprang der
      // Cursor unsortierte Rest-Nachrichten fuer immer.
      const msgs124 = (Array.isArray(data.messages) ? data.messages : [])
        .filter(m=>m && typeof m === 'object')
        .sort((a,b)=>(Number(a.id)||0)-(Number(b.id)||0)).slice(0,200);
      for(const message of msgs124){ // 102 + 123 (7713)
        if(Number.isFinite(Number(message.id))) state.afterMessage = Math.max(state.afterMessage,Number(message.id)); // 93 NaN-ID vergiftet den Cursor nicht
        addChat(message);
        // Kein Host-Auto-Start mehr: Interaktive Geschenk-Effekte
        // erzeugt der Server atomar (room.gift_effects), siehe
        // renderInteractive. Aus Chat-Nachrichten wird nichts mehr
        // zusaetzlich erzeugt (keine Doppelung).
      }
      if(data.room && seq >= roomFetchApplied){ roomFetchApplied = seq; updateRoom(data.room); }
      if(!sameSession(roomId,gen) || state.leaving) return; // Raum beendet/verlassen: nichts mehr verarbeiten
      state.interactive.ready = true;
      // Signale der Reihe nach, aber nicht im Poll-Weg: ein langsames
      // Offer/Answer darf Chat und Raum-Updates nicht blockieren.
      // Snapshot 84: Session mitgeben - ein angestautes Alt-Signal
      // darf nach Rejoin ins selbe Live keinen Peer mehr aufbauen.
      const sigs124 = (Array.isArray(data.signals) ? data.signals : [])
        .filter(x=>x && typeof x === 'object')
        .sort((a,b)=>(Number(a.id)||0)-(Number(b.id)||0)).slice(0,200); // 124 (7814) s. messages
      for(const signal of sigs124){ // 102 + 123 (7713)
        if(Number.isFinite(Number(signal.id))) state.afterSignal = Math.max(state.afterSignal,Number(signal.id)); // 93 s. afterMessage
        // 120 (7411): Signale strikt nacheinander, aber ein
        // haengendes Offer/Answer blockiert die Kette nicht
        // fuer immer (10 s sind fuer WebRTC grosszuegig).
        state.signalChain = state.signalChain.then(()=>Promise.race([
          handleSignal(signal,roomId,gen), delay(10000)])).catch(()=>{});
      }
      setConnection(true,'Live verbunden');
      state.pollFails = 0; state.lastPollErrorCode = ''; showReconnect(false);
      // 93: Premium-Ablauf/Kauf im laufenden Live spaetestens nach
      // 5 Min. neu pruefen (117: keine Filter im Live, Premium nur Kennzeichnung/Extras).
      if(Date.now() - state.premiumCheckedAt > 300000) refreshPremiumExtras();
      maybeBecomeGuest();
    }catch(e){
      if(!sameSession(roomId,gen) || state.leaving || seq < roomFetchApplied) return;
      if(e.status === 410){ toast(e.message); leaveRoom(false,true); return; } // 125 (7926) s. Heartbeat
      if(e.status === 429){ // 98: Backoff laeuft, ehrlich zeigen, kein Fehlerzaehler-Sturm
        // 149: Aktions-429 meldete "1 s" und pollte nach 2 s
        // weiter gegen das Limit. Jetzt echte Restzeit, nur
        // Poll pausiert (Chat/Geschenke bleiben moeglich).
        if(e.retryAfterMs) state.pollRateUntil149 =
          Math.max(state.pollRateUntil149, Date.now() + e.retryAfterMs);
        setConnection(false,'Kurze Pause');
        showReconnect(true,'Zu viele Anfragen gerade – kurze Pause ('
          + Math.max(1,Math.ceil(Math.max(rateLimitWaitMs(),
              state.pollRateUntil149 - Date.now())/1000))
          + ' s), es geht automatisch weiter.');
        return;
      }
      setConnection(false, e.code === 'server_error' ? 'Server-Fehler' : 'Verbindung prüfen'); // 105
      if(isUnsure(e)){ // 105 Server-500 zaehlt jetzt mit: Backoff statt 2-s-Hammern, Reconnect-Bar statt Schweigen
        state.pollFails++; state.lastPollErrorCode = e.code;
        if(state.pollFails >= 2) showReconnect(true, e.code === 'server_error'
          ? 'Live-Server-Fehler – nicht deine Schuld. Wir versuchen es automatisch weiter, oder tippe auf „Erneut verbinden“.'
          : 'Verbindung unterbrochen. Wir versuchen es weiter – Chat und Herzen können gerade ausfallen.');
      }
      // 77: live_unavailable = Personen-Block, ehrlich melden statt "beendet".
      if(e.status === 404){ toast(e.code === 'live_unavailable' ? 'Du bist in diesem Live blockiert und wurdest entfernt.' : 'Dieses Live ist beendet.'); leaveRoom(false,true); }
      else if(e.status === 403 && e.code === 'live_kicked'){ // 147 kein Recover/Rejoin
        toast('Du wurdest aus diesem Live geworfen. Kamera und Mikrofon sind aus.');
        leaveRoom(false,true);
      }
      else if(e.status === 403 && e.code === 'not_in_live'){
        if(!(await recoverRoom(roomId)) && sameSession(roomId,gen)){
          toast('Du bist nicht mehr in diesem Live.');
          leaveRoom(false,true);
        }
      }
    }finally{
      if((state.pollGen || 0) === pollGen){
        state.polling = false;
        if(state.room && !state.leaving) schedulePoll(nextPollDelay());
      }
    }
  }
  function normalizeGamePlayers(game){ // 102 (5616): Null-Zeile in Spielern crasht kein Brett; Platzhalter haelt Sitz-Indizes
    if(game && typeof game === 'object')
      game.players = (Array.isArray(game.players) ? game.players : [])
        .map(pl=>pl && typeof pl === 'object' ? pl : {});
    return game;
  }
  function updateRoom(room){
    if(room?.status === 'ended' && state.room && !state.leaving){
      toast('Dieses Live ist beendet. Kamera und Mikrofon sind aus.');
      leaveRoom(false,true); return;
    }
    // 102 (5611/5613): Kaputte Listen (String/Objekt/Null-Zeilen)
    // einmal normalisieren, statt in jedem Render zu crashen.
    if(room && typeof room === 'object'){
      room.participants = (Array.isArray(room.participants) ? room.participants : [])
        .filter(p=>p && typeof p === 'object');
      room.guest_requests = (Array.isArray(room.guest_requests) ? room.guest_requests : [])
        .filter(r=>r && typeof r === 'object');
      normalizeGamePlayers(room.game);
    }
    const beforePublishing = isPublisher();
    const beforeInVideo117 = !!state.me && (state.room?.participants || []).some(x=>Number(x?.user_id) === Number(state.me.user_id)) && inLiveVideo(state.me.user_id); // 117 (7111) nur echt vorher drin
    const beforeRole = state.me?.role || '';
    const beforeHost = isHost(); // Snapshot 82: Host-Wechsel im selben Raum, s. renderGifts unten
    const beforeHostId120 = state.room?.host_id; // 120 (7415)
    state.room = room;
    // 2811: eigene Doppelzeile – hoechste Rolle gewinnt, sonst
    // schaltete eine alte Viewer-Zeile Gast/Host stumm.
    // 130 (8422): Ueber alle Zeilen mergen - is_me nur auf der
    // Viewer-Doppelzeile + Gast-Zeile ohne is_me ergab sonst
    // foundMe=Viewer und stufte Gast/Host zu Zuschauer zurueck
    // (Kamera/Mikro aus). Gemergte Zeile traegt hoechste Rolle.
    const foundMe = uniquePeople(room.participants || []).find(p=>p.is_me);
    if(foundMe) state.me = Number(foundMe.user_id) === Number(room.host_id)
      && foundMe.role !== 'host' ? {...foundMe,role:'host'}
      // 125 (7925): Zweite Host-Zeile (andere ID) ist Gast in den
      // 20 (capPeople) - als 'host' blockierten Join/Zug/Chat-
      // Gastlogik sie, obwohl Kachel/Liste sie als Gast zeigen.
      : foundMe.role === 'host' && Number(foundMe.user_id) !== Number(room.host_id)
      ? {...foundMe,role:'guest'} : foundMe;
    else if(state.me && Array.isArray(room.participants))
      state.me = {...state.me, role:'viewer', publishing:false}; // nicht mehr gelistet = nicht mehr senden
    setText(els.roomTitle,capText(typeof room.title === 'string' && room.title.trim() ? room.title : 'Flivanto Live',80)); // 104/114
    setText(els.roomMeta,`${nameOf({display_name:room.host_display_name,username:room.host_username,is_test_bot:room.host_is_test_bot})} · ${viewerCountOf(room)} Zuschauer · ${publishers(room).length}/20 im Live`); // 114
    setText(els.roleBadge,isHost() ? 'Host' : state.me?.role === 'guest' && inLiveVideo(state.me?.user_id,room) ? 'Gast' : 'Zuschauer'); // 117 (7111) Gast jenseits Host+19 schaut zu
    state.likesShown = Math.max(state.likesShown,countOf(room.likes_count)); // 93
    setText(els.likeCount,'♥ ' + state.likesShown.toLocaleString('de-DE'));
    renderHostPill(room);
    // 146 Zusatz Wortfilter: nur Host sieht/setzt Stichworte (Server
    // liefert keywords nur dem Host); Tippen wird nie ueberschrieben.
    const kw146 = $('#liveKeywords146'), kwWrap146 = $('#liveKeywordsWrap146');
    if(kwWrap146) kwWrap146.hidden = !isHost();
    if(kw146 && isHost() && document.activeElement !== kw146
       && typeof room.keywords === 'string' && kw146.value !== room.keywords)
      kw146.value = room.keywords;
    setText(els.viewerPill,'👁 ' + viewerCountOf(room).toLocaleString('de-DE'));
    setAriaLabel(els.viewerPill,viewerCountOf(room) + ' Zuschauer anzeigen');
    const ogb = $('#overlayGuestsBtn');
    if(ogb) setAriaLabel(ogb,'Gäste anzeigen: ' + players(room).length + ' von 20 im Video, ' + viewerCountOf(room) + ' Zuschauer');
    // Gast-Status vom Server, sobald das Backend ihn liefert
    // (my_guest_status: pending|approved|declined). Bis dahin greift
    // der Heartbeat-Probe-Flow unten unveraendert.
    // 155: eigenes Stumm ehrlich anzeigen (vorher erst beim
    // Sendeversuch), einmal je Wechsel, Haupt-Admin nie (Server).
    const myMuted155 = room.my_muted === true;
    if(myMuted155 !== state.myMuted155){
      state.myMuted155 = myMuted155;
      if(myMuted155) toast('🔇 Du bist in diesem Live stummgeschaltet. Kamera und Mikrofon sind aus.');
      else if(state.room) toast('🔊 Du bist nicht mehr stummgeschaltet.');
    }
    const guestStatus = room.my_guest_status || room.guest_request_status || null;
    if(guestStatus && guestStatus !== state.guestStatusSeen){
      state.guestStatusSeen = guestStatus;
      if(guestStatus === 'pending' && !isHost() && state.me?.role !== 'guest'
         && !sameRoomId(state.guestWaitCancelledFor,room.id)){
        if(!state.guestRequested){ state.guestRequested = true; state.guestRequestedAt = Date.now(); }
      }else if(guestStatus === 'declined' && (state.guestRequested || sameRoomId(state.guestWaitTimedOutFor,room.id))){
        state.guestRequested = false; state.guestRequestedAt = 0; state.guestWaitTimedOutFor = null;
        toast('Der Host hat deine Gast-Anfrage abgelehnt. Du kannst erneut anfragen.');
      }else if(guestStatus === 'approved' && state.guestRequested){
        state.guestCheckAt = 0;
        const apprRoomId = room.id, apprGen = state.roomGen; // 4026
        setTimeout(()=>{ if(sameSession(apprRoomId,apprGen)) maybeBecomeGuest(); },0);
      }else if(guestStatus === 'approved' && sameRoomId(state.guestWaitTimedOutFor,room.id)
               && !isHost() && state.me?.role === 'viewer'){
        // Freigabe kam erst nach dem Warte-Timeout: Kamera NICHT
        // unerwartet starten, aber ehrlich melden statt still verfallen.
        state.guestWaitTimedOutFor = null;
        toast('Der Host hat dich als Gast angenommen. Tippe auf „Gast werden“, dann starten Kamera und Mikrofon.');
      }else if(guestStatus === 'approved' && sameRoomId(state.guestWaitCancelledFor,room.id)
               && !state.guestRequested && !isHost()){
        // Snapshot 70 (KI2, 2412): Warten abgebrochen, aber der
        // Server hatte die Anfrage noch offen und der Host hat sie
        // angenommen. Kamera NICHT automatisch starten (der Abbruch
        // versprach „Kamera bleibt aus“), ehrlich melden. Das Flag
        // bleibt stehen und sperrt unten den Auto-Medienstart,
        // bis die Person selbst 📷/🎙️ tippt oder das Live verlaesst.
        toast('Der Host hat dich doch als Gast angenommen. Deine Kamera bleibt aus – tippe auf 📷 oder 🎙️, wenn du gesehen/gehört werden willst. Mitspielen geht auch ohne Kamera.');
      }
    }
    els.endBtn.hidden = !isHost();
    // 141 (9538): 20. Gast (role=guest, aber ausserhalb Host+19)
    // sah nur "Zuschauer" und gar keinen Gast-Knopf - unerkaerlich.
    // Jetzt sichtbar, deaktiviert und ehrlich beschriftet; rueckt
    // ein Platz frei (in den 20), versteckt er sich wie bisher.
    // Nur bei echt gelisteter eigener Zeile (unvollstaendige Liste
    // darf niemanden als 20. Gast abstempeln).
    const meListed141 = !!state.me && (room.participants || [])
      .some(x=>Number(x?.user_id) === Number(state.me.user_id));
    const guestOutside141 = meListed141 && state.me?.role === 'guest'
      && !inLiveVideo(state.me.user_id,room);
    els.guestBtn.hidden = isHost() || (state.me?.role === 'guest' && !guestOutside141);
    // Snapshot 49: 20 im Video = Host + 19 Gaeste. Sind alle
    // Gaesteplaetze belegt, ist auch der ⋯-Menue-Knopf ehrlich aus
    // (wie der Knopf im Gaeste-Bereich), statt erst nach dem Tippen
    // mit einem Fehler zu antworten. Laufende Anfrage bleibt
    // abbrechbar.
    const guestsFull = guestSlotsUsed(room) >= MAX_PEOPLE - 1;
    // Snapshot 81 (KI2, 3511-3520): Poll (updateRoom) darf die
    // Gast-Sperre waehrend guestBusy nicht aufheben - sonst wirkten
    // beide Knoepfe aktiv, der Tipp lief stumm in den Guard und das
    // "Einen Moment …" wurde ueberschrieben. Busy-Klasse/Aria hier
    // mitsyncen, damit ein Raumwechsel keine alte Sperre stehen laesst.
    els.guestBtn.disabled = state.guestBusy || guestOutside141 || (guestsFull && !state.guestRequested);
    els.guestBtn.classList.toggle('is-busy',state.guestBusy);
    if(state.guestBusy) els.guestBtn.setAttribute('aria-busy','true');
    else els.guestBtn.removeAttribute('aria-busy');
    setText(els.guestBtn.querySelector('span'),state.guestBusy
      ? 'Einen Moment …'
      : guestOutside141 ? 'Plätze voll · du schaust zu'
      : state.guestRequested
      ? 'Anfrage läuft · abbrechen'
      : guestsFull ? 'Alle 19 Gästeplätze belegt' : 'Gast werden');
    if(els.guestRequestBtn){
      els.guestRequestBtn.hidden = isHost() || (state.me?.role === 'guest' && !guestOutside141);
      els.guestRequestBtn.disabled = state.guestBusy || guestOutside141 || (guestsFull && !state.guestRequested);
      els.guestRequestBtn.classList.toggle('is-busy',state.guestBusy);
      if(state.guestBusy) els.guestRequestBtn.setAttribute('aria-busy','true');
      else els.guestRequestBtn.removeAttribute('aria-busy');
      setText(els.guestRequestBtn,state.guestBusy
        ? '⏳ Einen Moment …'
        : guestOutside141 ? '🙋 Alle 19 Gästeplätze belegt · du schaust zu'
        : state.guestRequested
        ? '⏳ Anfrage läuft · Warten abbrechen'
        : (guestsFull ? '🙋 Alle 19 Gästeplätze belegt' : '🙋 Gast werden'));
    }
    // Snapshot 82 (KI2, 3611-3620): Host-Status wechselt im selben
    // Raum (Poll) - Geschenk-Karten/-Notiz folgten dem nicht und
    // blieben deaktiviert (Ex-Host) bzw. aktiv (neuer Host, Tipp
    // nur Fehler). renderGifts baut per Signatur nur dann neu.
    // 120 (7415): Host-Person wechselt (auch wenn ich weder alter
    // noch neuer Host bin): scharfe Bestaetigungen galten dem
    // alten Host/alten Stand - Geschenk (>=100, Empfaenger neu),
    // Entfernen, Melden/Blockieren (Folge aendert sich, wenn das
    // Ziel Host wird) und Beenden-Arm nie ohne neuen Hinweis
    // ausloesen. Gast-Anfrage als neuer Host ist erledigt.
    if(beforeHostId120 != null && room.host_id != null
       && String(beforeHostId120) !== String(room.host_id)){ // 124 (7819) NaN-IDs galten als gleich
      disarmGift();
      state.removeArm = {id:0,at:0}; clearTimeout(state.removeArmTimer); state.removeArmTimer = null;
      state.safetyArm = {kind:'',id:0,at:0}; clearTimeout(state.safetyArmTimer); state.safetyArmTimer = null;
      state.leaveArmAt = 0; state.playersSig = '';
      if(isHost()){ state.guestRequested = false; state.guestRequestedAt = 0; }
      if(state.interactive.formGift && !state.giftSending){
        closeGiftActionForm();
        toast('Der Host hat gewechselt – Geschenk bitte neu auswaehlen, nichts wurde gesendet.');
      }
      state.battleRoomsAt = 0; // Gegner-Liste als neuer Host frisch
    }
    if(beforeHost !== isHost()){
      // 116 (7013): Scharfe >=100-Coins-Bestaetigung/Formular aus
      // der Zeit als Nicht-Host darf als neuer Host (oder nach
      // Rueckwechsel innerhalb der 4 s) nie ohne neuen Warnhinweis
      // senden. Geschenke nur im Live und nie an sich selbst.
      disarmGift(); if(isHost()) closeGiftActionForm();
      renderGifts();
    }
    renderTiles(); renderPlayers(); renderRanking(); renderBattle(); renderGame(); renderInteractive(); syncPeers();
    // Snapshot 80 (KI2, 3411-3420): Rollenverlust zaehlt, nicht nur
    // publishing. Ein Gast mit publishing=false (Kamera aus/ohne
    // Kamera), der entfernt wurde, behielt vorher Kamera/Mikro an
    // und alte Peer-Sender konnten als Zuschauer weiter senden.
    if(['host','guest'].includes(beforeRole) && state.me
       && !['host','guest'].includes(state.me.role)){
      state.guestRequested = false; closeAllPeers(); stopMedia();
      renderTiles(); syncPeers(); // Empfangs-Peers sofort neu (recvonly)
      toast('Du bist kein Gast mehr in diesem Live. Kamera und Mikrofon sind aus.');
    }else if(beforeInVideo117 && !inLiveVideo(state.me?.user_id)
             && state.me?.role === 'guest'){
      // 117 (7111): Aus den 20 gefallen (kaputter Stand/Neusortierung):
      // Kamera/Mikro/Sender aus, Empfang bleibt wie Zuschauer.
      closeAllPeers(); stopMedia(); renderTiles(); syncPeers();
      toast('Alle 19 Gästeplätze sind belegt – du siehst zu, Kamera und Mikrofon sind aus.');
    }else if(!beforePublishing && isPublisher() && inLiveVideo(state.me?.user_id) && !document.hidden // 117 (7111) kein Auto-Kamerastart fuer 20. Gast
             && !(sameRoomId(state.guestWaitCancelledFor,room.id) && !state.guestRequested)){
      // Snapshot 70 (KI2, 2412): Nach abgebrochenem Warten kein
      // Auto-Kamerastart bei spaeter Freigabe (siehe oben).
      const mediaRoomId = room.id, mediaGen85 = state.roomGen; enableMedia().then(()=>{ if(sameSession(mediaRoomId,mediaGen85)){ closeAllPeers(); syncPeers(); renderTiles(); } else if(!state.room || !isPublisher()) stopMedia(); }).catch(e=>{ if(sameSession(mediaRoomId,mediaGen85)) toast(e.message); }); // 2919 + Snapshot 85 Session
    }
  }

  function hostPerson(){ return players().find(p => p.role === 'host') || null; }
  function renderHostPill(room){
    const name = nameOf({display_name:room.host_display_name,username:room.host_username,
      is_test_bot:room.host_is_test_bot}); // 104 Test-Bot-Host erkennbar
    setText(els.hostName,name + (room.host_premium === true ? ' ⭐' : '')); // 4216/114
    setText(els.hostHearts,'♥ ' + Math.max(state.likesShown,countOf(room.likes_count)).toLocaleString('de-DE')); // 93/114
    // 124 (7819): Echte Host-Zeile zuerst - Extra-Host-Zeile
    // davor zeigte sonst fremdes Avatar als Host.
    const hostPart = (room.participants || []).find(x=>String(x.user_id) === String(room.host_id))
      || (room.participants || []).find(x=>x.role === 'host');
    const url = thumb153(safeAvatarUrl(room.host_avatar_url) || avatarUrlOf(hostPart)
      || avatarFallback135({username:room.host_username,
        is_test_bot:room.host_is_test_bot})); // 135+153/12332 Host-Pille 38px = Thumb
    const hostAvatarKey122 = url + '|' + initial({display_name:name}); // 122 (7618)
    if(url){
      // Nur URL als Schluessel liess nach Bild-Fehler (Initialen im
      // DOM) bei Namenswechsel alte Initialen stehen; URL+Initialen
      // zeichnet dann frisch, gleicher Stand flackert nie.
      if(els.hostAvatar.dataset.url !== hostAvatarKey122
         || (!els.hostAvatar.querySelector('img') // 135 Fehler-F nicht cachen
             && Date.now() >= Number(els.hostAvatar.dataset.avatarRetryAt || 0))){
        els.hostAvatar.dataset.url = hostAvatarKey122;
        els.hostAvatar.innerHTML = '<img alt="" loading="lazy" decoding="async" referrerpolicy="no-referrer" data-avatar-img data-initial="'
          + esc(initial({display_name:name})) + '" src="' + esc(url) + '">'; /*153/12335*/
      }
    }else{
      delete els.hostAvatar.dataset.url;
      els.hostAvatar.textContent = initial({display_name:name});
    }
    const local = sameRoomId(state.hostFollow?.hostId,room.host_id) ? state.hostFollow : null;
    const following = local ? local.following
      : (typeof room.host_following_by_me === 'boolean' ? room.host_following_by_me : null);
    const requested = !!local?.requested;
    els.followHostBtn.hidden = isHost();
    els.followHostBtn.disabled = requested || state.followBusy;
    els.followHostBtn.classList.toggle('is-busy',state.followBusy);
    els.followHostBtn.classList.toggle('is-following', following === true || requested);
    // 146 (10042): kleines textfreies Symbol, Text nur Aria/Title
    setText(els.followHostBtn,requested ? '⏳' : following ? '✓' : '➕');
    setAriaLabel(els.followHostBtn,requested ? 'Follow angefragt'
      : following ? 'Du folgst dem Host, tippen zum Entfolgen' : 'Host folgen');
    els.followHostBtn.title = requested ? 'Angefragt' : following ? 'Folge ich' : 'Folgen';
    els.followHostBtn.dataset.following = following ? '1' : '0';
  }
  async function toggleFollowHost(){
    const room = state.room; if(!room || isHost() || state.followBusy) return;
    if(!(Number.isSafeInteger(Number(room.host_id)) && Number(room.host_id) > 0)) return; // 124 (7819) kein NaN-Follow
    const followGen = state.roomGen; // Snapshot 84: Session statt nur Raum-ID
    state.followBusy = true; renderHostPill(room);
    const unfollow = els.followHostBtn.dataset.following === '1';
    els.followHostBtn.disabled = true;
    try{
      const data = await api('/follow', {method:'POST',
        body:{following_id:Number(room.host_id), action:unfollow ? 'unfollow' : 'follow'}});
      // 93: Erfolg nur mit passendem Echo, nie aus leerer Antwort raten.
      if(typeof data.following !== 'boolean'
         || (unfollow && data.following !== false)
         || (!unfollow && data.following !== true && data.requested !== true))
        throw Object.assign(new Error('Follow nicht bestätigt. Bitte erneut tippen.'),{code:'unconfirmed'});
      if(sameSession(room.id,followGen) || !state.room) state.hostFollow = {hostId:room.host_id, following:!unfollow && !data.requested,
                          requested:!!data.requested}; // Snapshot 84: Alt-Antwort ueberschreibt neue Sitzung nicht
      if(sameSession(room.id,followGen)) toast(data.requested ? 'Follow-Anfrage gesendet.' : unfollow ? 'Entfolgt.' : 'Du folgst jetzt.');
    }catch(e){ if(sameSession(room.id,followGen)) toast(e.message); }
    if(!state.room || sameSession(room.id,followGen)) state.followBusy = false; // 2818 + Snapshot 84
    if(state.room) renderHostPill(state.room);
  }
  function renderTiles(){
    if(!state.room) return;
    const pubs = publishers();
    const host = hostPerson();
    // Host immer als grosse Kachel links (auch ohne Kamera: Avatar ehrlich
    // als Platzhalter), dazu nur echt publizierende Gaeste, keine Leer-Kacheln.
    const guests = pubs.filter(p => !host || Number(p.user_id) !== Number(host.user_id)) // Snapshot 68: String-/Zahl-IDs duerfen den Host nicht doppelt als Gast zeigen (20er-Grenze)
      .sort((x,y)=>{
        const ix = state.tileOrder.indexOf(Number(x.user_id));
        const iy = state.tileOrder.indexOf(Number(y.user_id));
        return (ix < 0 ? 999 : ix) - (iy < 0 ? 999 : iy);
      });
    const list = (host ? [host, ...guests] : guests).slice(0,MAX_PEOPLE);
    // 120 (7420): Nur echte Aenderung ins DOM (Poll-Flackern).
    const count120 = String(Math.max(1,list.length || 1));
    if(els.stage.dataset.count !== count120) els.stage.dataset.count = count120;
    const guests120 = String(Math.max(0,list.length - (host ? 1 : 0)));
    if(els.stage.dataset.guests !== guests120) els.stage.dataset.guests = guests120;
    const anyVideo = list.some(p=>{
      const st = p.is_me ? (state.screenStream || state.localStream) : state.peers.get(Number(p.user_id))?.stream; // Peers sind Number-keyed
      return !!st?.getVideoTracks().some(t=>t.readyState === 'live' && !t.muted && t.enabled);
    });
    els.stageEmpty.hidden = list.length > 0 || anyVideo;
    // 124 (7820): Doppelte DOM-Kacheln derselben ID: erste
    // behalten, Geister-Duplikate sofort loesen/entfernen.
    const existing = new Map();
    $$('.video-tile',els.grid).forEach(el=>{
      const k = String(el.dataset.userId);
      if(existing.has(k)){ el.querySelectorAll('video').forEach(v=>{ try{v.pause();}catch(e){} v.srcObject = null; }); el.remove(); }
      else existing.set(k,el);
    });
    const keep = new Set();
    list.forEach(person=>{
      const id = String(person.user_id); keep.add(id);
      let tile = existing.get(id);
      if(!tile){
        tile = document.createElement('div'); tile.className = 'video-tile'; tile.dataset.userId = id;
        tile.innerHTML = '<video class="tile-bg" autoplay muted playsinline aria-hidden="true" tabindex="-1"></video><video class="tile-video" autoplay playsinline></video><div class="avatar"></div><div class="tile-state"></div><div class="tile-label"></div>';
        els.grid.appendChild(tile);
      }
      tile.classList.toggle('local',!!person.is_me);
      tile.classList.toggle('screen-share',!!person.is_me && !!state.screenStream); // 130 Bildschirm nie gespiegelt (Text lesbar)
      tile.classList.toggle('is-host', person.role === 'host');
      tile.classList.toggle('is-guest', person.role !== 'host');
      if(tile.dataset.role !== person.role) tile.dataset.role = person.role; // 121 kein DOM-Schreiben im Poll
      tile.classList.toggle('arrange-pick', state.arrangePick === Number(person.user_id));
      // 142 (9633): Anordnen ging nur per Tipp - Tastatur/
      // Screenreader kamen an keine Kachel. Nur im Arrange-Modus
      // fokussierbar (sonst 20 zusaetzliche Tab-Stopps im Live),
      // Name als Label, Enter/Leertaste = arrangeTap (s. bind).
      const wantTab142 = state.arrangeMode ? 0 : -1;
      if(tile.tabIndex !== wantTab142) tile.tabIndex = wantTab142;
      // 143 (9733): aria-label auf div ohne Rolle wird von
      // Screenreadern ignoriert - im Arrange-Modus echter Knopf.
      if(state.arrangeMode){ if(tile.getAttribute('role') !== 'button') tile.setAttribute('role','button'); }
      else if(tile.hasAttribute('role')) tile.removeAttribute('role');
      if(state.arrangeMode){
        const tileLabel142 = 'Kachel ' + nameOf(person)
          + (state.arrangePick === Number(person.user_id)
            ? ', ausgewählt, Zielkachel wählen' : ', zum Tauschen wählen');
        if(tile.getAttribute('aria-label') !== tileLabel142)
          tile.setAttribute('aria-label',tileLabel142);
      }else if(tile.hasAttribute('aria-label')) tile.removeAttribute('aria-label');
      const wantIndex = list.indexOf(person);
      if(els.grid.children[wantIndex] !== tile)
        els.grid.insertBefore(tile, els.grid.children[wantIndex] || null);
      const tileAvatar = tile.querySelector('.avatar');
      const tileUrl = avatarUrlOf(person);
      const tileKey = tileUrl + '|' + initial(person);
      if(tileAvatar.dataset.key !== tileKey
         || (tileUrl && !tileAvatar.querySelector('img') // 135 s. Host-Pille
             && Date.now() >= Number(tileAvatar.dataset.avatarRetryAt || 0))){
        tileAvatar.dataset.key = tileKey;
        tileAvatar.innerHTML = tileUrl
          ? `<img src="${esc(tileUrl)}" alt="" loading="lazy" decoding="async" referrerpolicy="no-referrer" data-avatar-img data-initial="${esc(initial(person))}">`
          : esc(initial(person));
      }
      setText(tile.querySelector('.tile-label'),nameOf(person) + premiumMark(person) + (person.role === 'host' ? ' · Host' : ''));
      setText(tile.querySelector('.tile-state'),person.is_me ? 'Du' : person.role === 'host' ? '🔴 Host' : 'Gast');
      const video = tile.querySelector('.tile-video');
      const bg = tile.querySelector('.tile-bg');
      video.muted = !!person.is_me;
      if(video.className !== 'tile-video') video.className = 'tile-video'; // 112 rohes Bild + 120 (7420)
      if(video.style.filter) video.style.filter = '';
      if(bg && bg.style.filter !== 'blur(26px) saturate(1.25) brightness(.62)')
        bg.style.filter = 'blur(26px) saturate(1.25) brightness(.62)';
      const stream = person.is_me ? (state.screenStream || state.localStream) : state.peers.get(Number(person.user_id))?.stream;
      if(video.srcObject !== (stream || null)) video.srcObject = stream || null;
      const bgStream = list.length === 1 ? stream : null;
      if(bg && bg.srcObject !== (bgStream || null)) bg.srcObject = bgStream || null;
      tile.classList.toggle('has-video',!!stream?.getVideoTracks().some(t=>t.readyState === 'live' && !t.muted && t.enabled));
      // Snapshot 70 (KI2, 2411): play() nur wenn pausiert, nicht
      // bei jedem Poll fuer alle 20 Kacheln neu anstossen.
      if(!document.hidden && video.paused) video.play?.().catch(()=>{}); // 121 (7516) Hintergrund-Audio nie per Heartbeat neu starten
      if(!document.hidden && bgStream && bg?.paused) bg.play?.().catch(()=>{});
    });
    existing.forEach((tile,id)=>{ if(!keep.has(id)){
      tile.querySelectorAll('video').forEach(v=>{ try{v.pause();}catch(e){} v.srcObject = null; }); // 121 (7517) Geister-Kachel gibt Decoder/Audio frei
      tile.remove(); } });
  }
  /* 97: Melden/Blockieren direkt im Live (Backend live/report +
     live/block gab es, die Oberflaeche fehlte komplett - im Live
     konnte man niemanden melden oder blockieren). Nur andere
     echte Teilnehmer, nie man selbst. Zwei Schritte wie
     "Entfernen": erst scharf schalten (mit ehrlicher Folge),
     dann senden. Erfolg nur mit Server-ok (api() prueft das),
     Meldung ist nicht anonym und blockiert nicht, Blockieren
     gilt dauerhaft und trennt komplett - beim Host geht man
     selbst raus (Server entfernt einen aus dem Raum). */
  function safetyButtons(p){
    const id = Number(p?.user_id);
    // 100 (5417): Selbst-Schutz auch ohne is_me-Zeile ueber die eigene ID.
    if(!p || p.is_me || id === Number(state.me?.user_id)
       || !(Number.isSafeInteger(id) && id > 0)) return '';
    const busy = state.safetyBusy.has(id);
    const armed = kind => state.safetyArm.kind === kind && state.safetyArm.id === id;
    const reported = state.reportedIds.has(id);
    return `<button class="mini safety-btn${armed('report') ? ' is-armed' : ''}" type="button" data-safety-report="${id}" data-safety-name="${esc(nameOf(p))}" aria-label="${esc(nameOf(p))} melden" title="Melden" ${busy || reported ? 'disabled' : ''}>${reported ? '🚩✓' : armed('report') ? 'Melden?' : '🚩'}</button>`
      + `<button class="mini safety-btn${armed('block') ? ' is-armed' : ''}" type="button" data-safety-block="${id}" data-safety-name="${esc(nameOf(p))}" aria-label="${esc(nameOf(p))} blockieren" title="Blockieren" ${busy ? 'disabled' : ''}>${armed('block') ? 'Blockieren?' : '⛔'}</button>`;
  }
  function bindSafetyButtons(root){
    $$('[data-safety-report]',root).forEach(b=>b.onclick=()=>safetyAction('report',Number(b.dataset.safetyReport),b.dataset.safetyName || ''));
    $$('[data-safety-block]',root).forEach(b=>b.onclick=()=>safetyAction('block',Number(b.dataset.safetyBlock),b.dataset.safetyName || ''));
  }
  /* 153/KI38: Chat-Knoepfe folgen Arm/Busy/Gemeldet wie die Listen
     (renderPlayers baut nur Listen neu, Chat bleibt stehen). */
  function syncChatSafety153(userId){
    if(!els.chatList) return;
    const busy153 = state.safetyBusy.has(userId);
    const reported153 = state.reportedIds.has(userId);
    $$('[data-safety-report="' + userId + '"]',els.chatList).forEach(b=>{
      const armed153 = state.safetyArm.kind === 'report' && state.safetyArm.id === userId;
      b.disabled = busy153 || reported153;
      b.classList.toggle('is-armed',armed153);
      b.textContent = reported153 ? '🚩✓' : armed153 ? 'Melden?' : '🚩';
    });
    $$('[data-safety-block="' + userId + '"]',els.chatList).forEach(b=>{
      const armed153 = state.safetyArm.kind === 'block' && state.safetyArm.id === userId;
      b.disabled = busy153;
      b.classList.toggle('is-armed',armed153);
      b.textContent = armed153 ? 'Blockieren?' : '⛔';
    });
  }
  async function safetyAction(kind,userId,name){
    if(!state.room || !(Number.isSafeInteger(userId) && userId > 0)
       || userId === Number(state.me?.user_id) || state.safetyBusy.has(userId)) return; // 100: nie sich selbst
    const isHostTarget = Number(state.room.host_id) === userId;
    if(state.safetyArm.kind !== kind || state.safetyArm.id !== userId
       || Date.now() - state.safetyArm.at > 6000){
      state.safetyArm = {kind,id:userId,at:Date.now()};
      clearTimeout(state.safetyArmTimer);
      const armRoomId = state.room.id, armGen = state.roomGen, armedAt = state.safetyArm.at;
      state.safetyArmTimer = setTimeout(()=>{
        if(sameSession(armRoomId,armGen) && state.safetyArm.at === armedAt){
          state.safetyArm = {kind:'',id:0,at:0}; state.playersSig = '';
          if(state.room) renderPlayers();
        }
      },6100);
      toast(kind === 'report'
        ? `🚩 ${name} melden? Nochmal tippen. Die Meldung geht ans Team, ist nicht anonym und blockiert niemanden.`
        : isHostTarget
          ? `⛔ Host ${name} blockieren? Nochmal tippen. Gilt dauerhaft, trennt komplett und du gehst aus diesem Live raus.`
          : `⛔ ${name} blockieren? Nochmal tippen. Gilt dauerhaft, trennt komplett und die Person fliegt aus diesem Live.`);
      state.playersSig = ''; renderPlayers(); syncChatSafety153(userId); /*153/KI38*/
      return;
    }
    state.safetyArm = {kind:'',id:0,at:0}; clearTimeout(state.safetyArmTimer);
    state.safetyBusy.add(userId);
    const roomId = state.room.id, gen = state.roomGen;
    state.playersSig = ''; renderPlayers(); syncChatSafety153(userId); /*153/KI38*/
    try{
      const data = await api(kind === 'report' ? '/live/report' : '/live/block',
        {method:'POST',body:kind === 'report'
          ? {room_id:roomId,user_id:userId,reason:'Live gemeldet'}
          : {room_id:roomId,user_id:userId}});
      if(echoBad(data)) throw new Error(kind === 'report'
        ? 'Meldung nicht bestätigt. Bitte erneut tippen.'
        : 'Blockieren nicht bestätigt. Bitte erneut tippen.');
      if(kind === 'report'){
        if(sameSession(roomId,gen)){
          state.reportedIds.add(userId);
          toast(data.duplicate === true
            ? `🚩 ${name} war schon gemeldet.`
            : `🚩 Meldung zu ${name} ist beim Team.`);
        }
      }else if(sameSession(roomId,gen)){
        toast(`⛔ ${name} blockiert.`);
        if(isHostTarget){ leaveRoom(false,true); return; } // Server hat einen schon entfernt
        pollRoom();
      }
    }catch(e){
      if(sameSession(roomId,gen)) toast(isUnsure(e)
        ? (kind === 'report'
            ? 'Nicht sicher, ob die Meldung angekommen ist. Erneut melden erzeugt keine zweite Meldung.'
            : 'Nicht sicher, ob das Blockieren angekommen ist. Bitte erneut tippen.')
        : e.message);
    }finally{
      if(!state.room || sameSession(roomId,gen)){
        state.safetyBusy.delete(userId);
        state.playersSig = ''; if(state.room) renderPlayers();
        syncChatSafety153(userId); /*153/KI38*/
      }
    }
  }
  /* 146 Zusatz: Mute/Kick echt fuer Host/Mod, Mod ernennen nur Host.
     Server prueft Rechte/D1 (live/mute, live/kick, live/moderator);
     Erfolg nur mit passendem Echo, zwei Schritte wie Melden. */
  function moderatorIds146(){
    return new Set((Array.isArray(state.room?.moderator_ids)
      ? state.room.moderator_ids : [])
      .map(Number).filter(id=>Number.isSafeInteger(id) && id > 0));
  }
  function modButtons146(p){
    const id = Number(p?.user_id);
    if(!canModerate() || !p || p.is_me || id === Number(state.me?.user_id)
       || id === Number(state.room?.host_id)
       || String(p.username || '').normalize('NFKC').replace(/[\u00ad\u061c\u180e\u200b-\u200f\u202a-\u202e\u2060\u2066-\u2069\ufeff]/g,'').trim().toLowerCase() === 'mrflammenfurz' // 153 wie Server (148 Haupt-Admin nie Mute/Kick)
       || !(Number.isSafeInteger(id) && id > 0)) return '';
    const busy = state.modBusy146.has(id);
    const armed = kind => state.modArm146.kind === kind
      && state.modArm146.id === id && Date.now() - state.modArm146.at < 6000;
    const isMod = moderatorIds146().has(id);
    if(isMod && !isHost()) return ''; // 155 Mod stummt/wirft keinen Mod (Server), keine tote Taste
    const isMuted153 = (Array.isArray(state.room?.muted_ids) ? state.room.muted_ids : []).map(Number).includes(id); // 153 nur Host/Mod vom Server
    return (isMuted153
      ? `<button class="mini safety-btn${armed('unmute') ? ' is-armed' : ''}" type="button" data-mod-unmute="${id}" data-mod-name="${esc(nameOf(p))}" aria-label="${esc(nameOf(p))} Stummschaltung aufheben" title="Stumm aufheben" ${busy ? 'disabled aria-busy="true"' : ''}>${armed('unmute') ? 'Laut?' : '🔊'}</button>`
      : `<button class="mini safety-btn${armed('mute') ? ' is-armed' : ''}" type="button" data-mod-mute="${id}" data-mod-name="${esc(nameOf(p))}" aria-label="${esc(nameOf(p))} 10 Minuten stummschalten" title="10 Min. stumm" ${busy ? 'disabled aria-busy="true"' : ''}>${armed('mute') ? 'Stumm?' : '🔇'}</button>`)
      + `<button class="mini safety-btn${armed('kick') ? ' is-armed' : ''}" type="button" data-mod-kick="${id}" data-mod-name="${esc(nameOf(p))}" aria-label="${esc(nameOf(p))} aus diesem Live werfen" title="Rauswerfen" ${busy ? 'disabled aria-busy="true"' : ''}>${armed('kick') ? 'Raus?' : '🚪'}</button>`
      + (isHost() ? `<button class="mini safety-btn" type="button" data-mod-toggle="${id}" data-mod-name="${esc(nameOf(p))}" aria-label="${esc(nameOf(p))} ${isMod ? 'als Moderator entfernen' : 'zum Moderator machen'}" title="${isMod ? 'Mod entfernen' : 'Mod machen'}" ${busy ? 'disabled aria-busy="true"' : ''}>${isMod ? '🛡️✓' : '🛡️'}</button>` : '');
  }
  function bindModButtons146(root){
    if(!root) return;
    $$('[data-mod-mute]',root).forEach(b=>b.onclick=()=>modAction146('mute',Number(b.dataset.modMute),b.dataset.modName || ''));
    $$('[data-mod-unmute]',root).forEach(b=>b.onclick=()=>modAction146('unmute',Number(b.dataset.modUnmute),b.dataset.modName || '')); // 153
    $$('[data-mod-kick]',root).forEach(b=>b.onclick=()=>modAction146('kick',Number(b.dataset.modKick),b.dataset.modName || ''));
    $$('[data-mod-toggle]',root).forEach(b=>b.onclick=()=>modAction146('mod',Number(b.dataset.modToggle),b.dataset.modName || ''));
  }
  async function modAction146(kind,userId,name){
    if(!state.room || !canModerate() || state.modBusy146.has(userId)
       || !(Number.isSafeInteger(userId) && userId > 0)
       || userId === Number(state.room.host_id)
       || userId === Number(state.me?.user_id)) return;
    if(kind === 'mod' && !isHost()) return;
    if(kind !== 'mod' && !(state.modArm146.kind === kind
        && state.modArm146.id === userId
        && Date.now() - state.modArm146.at < 6000)){
      state.modArm146 = {kind,id:userId,at:Date.now()};
      state.playersSig = ''; renderPlayers();
      toast(kind === 'mute'
        ? `🔇 ${name} 10 Minuten stummschalten (kein Chat, keine Sprachnachricht, keine Frage/Geschenk-Text, kein Gast-Mikro)? Nochmal tippen.`
        : kind === 'unmute' ? `🔊 Stummschaltung von ${name} aufheben? Nochmal tippen.` // 153
        : `🚪 ${name} aus diesem Live werfen? Die Person kann diesem Live nicht wieder beitreten. Nochmal tippen.`);
      return;
    }
    state.modArm146 = {kind:'',id:0,at:0};
    state.modBusy146.add(userId);
    const roomId = state.room.id, gen = state.roomGen;
    const wasMod = moderatorIds146().has(userId);
    state.playersSig = ''; renderPlayers();
    try{
      const data = kind === 'mute' || kind === 'unmute'
        ? await api('/live/mute',{method:'POST',body:{room_id:roomId,user_id:userId,minutes:kind === 'unmute' ? 0 : 10}}) // 153 Unmute
        : kind === 'kick'
        ? await api('/live/kick',{method:'POST',body:{room_id:roomId,user_id:userId}})
        : await api('/live/moderator',{method:'POST',body:{room_id:roomId,user_id:userId,remove:wasMod}});
      if(echoBad(data)
         || (kind === 'mute' && data.minutes !== 10)
         || (kind === 'unmute' && (data.minutes !== 0 || data.unmuted !== true)) // 153
         || (kind === 'kick' && (data.kicked !== true || Number(data.user_id) !== userId)))
        throw new Error('Nicht bestätigt – bitte erneut tippen.');
      if(sameSession(roomId,gen)){
        toast(kind === 'mute' ? `🔇 ${name} ist 10 Minuten stumm.`
          : kind === 'unmute' ? `🔊 ${name} ist nicht mehr stumm.` // 153
          : kind === 'kick' ? `🚪 ${name} wurde aus dem Live geworfen.`
          : wasMod ? `🛡️ ${name} ist kein Moderator mehr.`
          : `🛡️ ${name} ist jetzt Moderator.`);
        pollRoom();
      }
    }catch(e){ if(sameSession(roomId,gen)) toast(e.message); }
    finally{
      if(!state.room || sameSession(roomId,gen)){
        state.modBusy146.delete(userId);
        state.playersSig = ''; if(state.room) renderPlayers();
      }
    }
  }
  function renderPlayers(){
    const list = players();
    const viewerList = viewers();
    // 102 (5613): Anfragen (Premium zuerst) vor der Signatur sortieren,
    // Sig nur ueber die angezeigten 50 + Gesamtzahl - nicht die ganze
    // Liste bei jedem Poll serialisieren.
    const reqsSorted = isHost() ? uniquePeople(Array.isArray(state.room?.guest_requests) ? state.room.guest_requests : [])
      .map((r,i)=>[r,i]).sort((a,b)=>((b[0].premium===true)-(a[0].premium===true)) || a[1]-b[1]).map(x=>x[0]) : [];
    const sig = JSON.stringify([isHost(),state.room?.game?.type,state.room?.game?.status,(state.room?.game?.players || []).map(p=>String(p.user_id)),
      list.map(p=>[p.user_id,p.role,p.publishing,p.gift_coins,nameOf(p),avatarUrlOf(p),p.premium===true,!!p.is_me]), // 130 is_me in Sig (Du/Entfernen/Melden sonst veraltet)
      viewerList.slice(0,100).map(p=>[p.user_id,p.gift_coins,nameOf(p),!!p.is_me,avatarUrlOf(p),p.premium===true]),viewerList.length,viewerCountOf(), // 101 Anzeige/Sig gedeckelt
      uniquePeople((state.room?.participants || []).filter(p=>['host','guest'].includes(p.role))).length,
      [...state.decideBusy],[...state.decideApproving],[...state.gameInvited],state.removeArm.id,state.gameBusy, // Snapshot 80: Einladen-Sperre folgt gameBusy
      [...state.safetyBusy],[...state.reportedIds],state.safetyArm.kind,state.safetyArm.id, // 97 Melden/Blockieren-Zustand
      canModerate(),isHost(),[...moderatorIds146()],(Array.isArray(state.room?.muted_ids)?state.room.muted_ids:[]),state.modArm146.kind,state.modArm146.id,[...state.modBusy146], // 153 muted_ids in Sig
      reqsSorted.slice(0,50).map(r=>[r.user_id,nameOf(r),avatarUrlOf(withAvatar(r)),r.premium===true,!!r.is_me]),reqsSorted.length,guestSlotsUsed() >= MAX_PEOPLE - 1]); // 102 Sig gedeckelt
    if(sig === state.playersSig && els.playerList.innerHTML) return;
    state.playersSig = sig;
    // 120 (7420): Neuzeichnen (z. B. Geschenk-Coins im Poll) darf
    // Scroll in Gaeste-/Zuschauerliste und Fokus nicht springen
    // lassen. Stand merken, unten wiederherstellen.
    const scroll120 = [els.playerList,els.viewerList,els.guestRequests]
      .map(el=>el ? el.scrollTop : 0);
    const focusBtn120 = document.activeElement?.closest?.('#playerList,#viewerList,#guestRequests,#guestReqBar')
      ? document.activeElement : null;
    const focusKey120 = focusBtn120 ? ['data-invite-game','data-remove-guest',
      'data-safety-report','data-safety-block','data-mod-mute','data-mod-unmute','data-mod-kick','data-mod-toggle','data-approve','data-decline',
      'data-approve-bar','data-decline-bar']
      .map(a=>focusBtn120.getAttribute(a) ? a + '=' + focusBtn120.getAttribute(a) : '')
      .find(Boolean) || '' : '';
    setText(els.playerCount,`${list.length}/20`);
    // Snapshot 68 (KI2, 2216): Einladen nur in der Spiel-Lobby, nur
    // Gaeste, die noch nicht mitspielen, und nur solange ein Platz
    // frei ist (max. 2 bzw. 4) – sonst tote/fehlerhafte Buttons.
    const inviteGame = state.room?.game;
    const inviteType = inviteGame?.type === 'tictactoe' ? 'tic-tac-toe' : inviteGame?.type === 'maumau' ? 'mau-mau' : inviteGame?.type;
    const inviteMax = ['vier-gewinnt','tic-tac-toe'].includes(inviteType) ? 2 : 4;
    const inviteIds = new Set((inviteGame?.players || []).map(x=>Number(x.user_id))); // Snapshot 69: ID-Typen
    // 2716: Eingeladene zaehlen gegen die Spielplaetze, auch wenn der
    // Server sie (noch) nicht in players fuehrt – sonst Einladungen
    // ueber max (2 bzw. 4) hinaus, die beim Beitritt scheitern.
    syncGameInvited(inviteGame,inviteType);
    const invitedIds = new Set([...state.gameInvited].filter(id=>!inviteIds.has(id)));
    const canInvite = p => isHost() && !p.is_me && p.role === 'guest' && inLiveVideo(p.user_id) // 115 (6915) 20. Gast nicht einladbar
      && inviteGame?.status === 'lobby' && LIVE_GAME_TYPES.includes(inviteType)
      && inviteIds.size + invitedIds.size < inviteMax
      && !inviteIds.has(Number(p.user_id)) && !invitedIds.has(Number(p.user_id));
    els.playerList.innerHTML = list.length ? list.map(p=>`
      <div class="player">
        ${avatarHtml(p)}
        <div><strong>${esc(nameOf(p))}${premiumMark(p)}</strong><small>${p.role === 'host' ? 'Host' : 'Gast'}${p.is_me ? ' · Du' : ''}${p.publishing ? ' · 🎥 im Video' : ' · ohne Kamera'}${countOf(p.gift_coins) > 0 ? ' · 🎁 ' + countOf(p.gift_coins).toLocaleString('de-DE') : ''}</small></div>
        <div class="player-actions">
          ${canInvite(p) ? `<button class="mini" data-invite-game="${p.user_id}" aria-label="${esc(nameOf(p))} zum Spiel einladen" ${state.gameBusy ? 'disabled aria-busy="true"' : ''}>🎮 Einladen</button>` : ''}
          ${modButtons146(p)}
          ${isHost() && !p.is_me && p.role === 'guest' ? `<button class="mini" data-remove-guest="${p.user_id}" aria-label="${esc(nameOf(p))} als Gast entfernen${state.removeArm.id === Number(p.user_id) ? ', nochmal tippen zum Bestätigen' : ''}" ${state.decideBusy.has(Number(p.user_id)) ? 'disabled aria-busy="true"' : ''}>${state.removeArm.id === Number(p.user_id) ? 'Wirklich entfernen?' : 'Entfernen'}</button>` : ''}
          ${safetyButtons(p)}
        </div>
      </div>`).join('')
      + (()=>{ const total = uniquePeople(state.room?.participants || []).filter(p=>['host','guest'].includes(p.role) || Number(p.user_id) === Number(state.room?.host_id)).length;
          // 4021: Fehlt die Host-Zeile, zeigt die Liste Host-Platz + 19
          // Gaeste - ein 20. Gast ist versteckt, auch wenn total=20 ist.
          return total > list.length ? `<p class="empty">+${total - list.length} weitere schauen zu (Video ist voll: Host + 19 Gäste).</p>` : ''; })() // 117 (7111) ehrlich, nicht "im Video"
      : '<p class="empty">Noch keine Spieler im Live.</p>';
    $$('[data-invite-game]',els.playerList).forEach(b=>b.onclick=()=>gameAction('invite',{user_id:Number(b.dataset.inviteGame)}));
    $$('[data-remove-guest]',els.playerList).forEach(b=>b.onclick=()=>removeGuest(Number(b.dataset.removeGuest),b));
    bindSafetyButtons(els.playerList); bindModButtons146(els.playerList); // 97 + 146
    if(els.viewerCount) setText(els.viewerCount,String(viewerCountOf()));
    // 101 (5511): Zuschauerliste deckeln (100) statt tausende Zeilen
    // bei jedem Poll neu zu bauen; Gesamtzahl steht oben, Rest rueckt nach.
    if(els.viewerList) els.viewerList.innerHTML = viewerList.length
      ? viewerList.slice(0,100).map(p=>`
        <div class="viewer-row">${avatarHtml(p)}
        <span class="viewer-meta"><strong>${esc(nameOf(p))}${premiumMark(p)}</strong><small>${p.is_me ? 'Du' : 'Zuschauer'}${countOf(p.gift_coins) > 0 ? ' · 🎁 ' + countOf(p.gift_coins).toLocaleString('de-DE') : ''}</small></span><span class="player-actions">${modButtons146(p)}${safetyButtons(p)}</span></div>`).join('')
        + (viewerList.length > 100 ? `<p class="empty">+${viewerList.length - 100} weitere Zuschauer – die Liste zeigt die ersten 100.</p>` : '')

      : '<p class="empty">Gerade keine Zuschauer.</p>';
    if(els.viewerList){ bindSafetyButtons(els.viewerList); bindModButtons146(els.viewerList); } // 97 + 146

    const reqs = reqsSorted; // 4217 Premium zuerst, stabil (102 oben sortiert)
    // 141 (9536/9537): Reservierte Annahme ehrlich deaktiviert
    // ("Angenommen ✓" statt aktivem Annehmen+Toast), alle Gast-
    // Knoepfe mit Namen im Aria-Label, Ablehnen bleibt Ausweg.
    const approveFull = guestSlotsUsed() >= MAX_PEOPLE - 1;
    // 100 (5413): Anzeige deckeln (Chip zeigt Gesamtzahl), Rest rueckt nach.
    els.guestRequests.innerHTML = (isHost() && !reqs.length ? '<p class="empty">Keine Gast-Anfragen. ' + Math.max(0,19 - guestSlotsUsed()) + ' von 19 Gästeplätzen frei. Zuschauer tippen auf „Gast werden“.</p>' : '') + reqs.slice(0,50).map(r=>`
      <div class="request">${avatarHtml(withAvatar(r),'player-avatar request-avatar')}<span class="request-name"><strong>${esc(nameOf(r))}${premiumMark(r)}</strong> <span class="request-want">möchte Gast werden</span></span>
      <button class="mini" data-approve="${r.user_id}" aria-label="${esc(nameOf(r))} als Gast annehmen" ${state.decideBusy.has(Number(r.user_id)) || state.decideApproving.has(Number(r.user_id)) ? 'disabled aria-busy="true" title="Annahme gesendet, Gästeplatz reserviert"' : approveFull ? 'disabled title="Alle 19 Gästeplätze belegt"' : ''}>${state.decideApproving.has(Number(r.user_id)) ? 'Angenommen ✓' : approveFull ? 'Plätze voll' : 'Annehmen'}</button>
      <button class="mini" data-decline="${r.user_id}" aria-label="${esc(nameOf(r))} als Gast ablehnen" ${state.decideBusy.has(Number(r.user_id)) ? 'disabled aria-busy="true"' : ''}>Ablehnen</button>${safetyButtons(r)}</div>`).join('')
      + (reqs.length > 50 ? `<p class="empty">+${reqs.length - 50} weitere Anfragen – sie rücken nach, sobald oben Plätze frei werden.</p>` : '');
    $$('[data-approve]',els.guestRequests).forEach(b=>b.onclick=()=>decideGuest(Number(b.dataset.approve),true,'approve'));
    $$('[data-decline]',els.guestRequests).forEach(b=>b.onclick=()=>decideGuest(Number(b.dataset.decline),false,'decline'));
    bindSafetyButtons(els.guestRequests); // 98: auch Anfragende melden/blockieren
    const reqsAll = reqs;
    els.guestReqChip.hidden = !isHost() || !reqsAll.length;
    setText(els.guestReqChip,'🙋 ' + reqsAll.length);
    setAriaLabel(els.guestReqChip,reqsAll.length + (reqsAll.length === 1 ? ' Gast-Anfrage' : ' Gast-Anfragen')
      + ', ' + Math.max(0,19 - guestSlotsUsed()) + ' von 19 Gästeplätzen frei, Gäste-Bereich öffnen'); // 141 (9537)
    els.guestReqBar.hidden = !isHost() || !reqsAll.length;
    els.guestReqBar.innerHTML = reqsAll.slice(0, 2).map(r => `
      <div class="request">${avatarHtml(withAvatar(r),'player-avatar request-avatar')}<span class="request-name"><strong>${esc(nameOf(r))}${premiumMark(r)}</strong> <span class="request-want">möchte Gast werden</span></span>
      <button class="mini" data-approve-bar="${r.user_id}" aria-label="${esc(nameOf(r))} als Gast annehmen" ${state.decideBusy.has(Number(r.user_id)) || state.decideApproving.has(Number(r.user_id)) ? 'disabled aria-busy="true" title="Annahme gesendet, Gästeplatz reserviert"' : approveFull ? 'disabled title="Alle 19 Gästeplätze belegt"' : ''}>${state.decideApproving.has(Number(r.user_id)) ? 'Angenommen ✓' : approveFull ? 'Plätze voll' : 'Annehmen'}</button>
      <button class="mini" data-decline-bar="${r.user_id}" aria-label="${esc(nameOf(r))} als Gast ablehnen" ${state.decideBusy.has(Number(r.user_id)) ? 'disabled aria-busy="true"' : ''}>Ablehnen</button></div>`).join('')
      + (reqsAll.length > 2 ? `<p class="guest-req-more">+${reqsAll.length - 2} weitere im Gäste-Bereich</p>` : '');
    $$('[data-approve-bar]', els.guestReqBar).forEach(b => b.onclick = () => decideGuest(Number(b.dataset.approveBar), true, 'approve'));
    $$('[data-decline-bar]', els.guestReqBar).forEach(b => b.onclick = () => decideGuest(Number(b.dataset.declineBar), false, 'decline'));
    [els.playerList,els.viewerList,els.guestRequests].forEach((el,i)=>{
      if(el && el.scrollTop !== scroll120[i]) el.scrollTop = scroll120[i]; }); // 120 (7420)
    if(focusKey120){
      const [attr,val] = focusKey120.split('=');
      const again = document.querySelector('[' + attr + '="' + val + '"]');
      if(again && !again.disabled && document.activeElement !== again)
        again.focus({preventScroll:true}); // 120 (7420)
    }
  }
  function renderRanking(){
    const rows = Array.isArray(state.room?.ranking) ? state.room.ranking.filter(p=>p && typeof p === 'object').slice(0,100) : []; // 96/100 kaputte/riesige Liste crasht Poll nicht
    const gameRows = Array.isArray(state.room?.game_ranking) ? state.room.game_ranking.filter(p=>p && typeof p === 'object').slice(0,100) : [];
    const sig = JSON.stringify([rows.map(p=>[p.user_id,p.gift_coins,nameOf(p),avatarUrlOf(withAvatar(p)),withAvatar(p).premium===true]),gameRows.map(p=>[p.user_id,p.points,p.wins,nameOf(p),avatarUrlOf(withAvatar(p)),withAvatar(p).premium===true]),state.room?.goal || null]);
    if(sig === state.rankingSig && els.ranking.innerHTML) return;
    state.rankingSig = sig;
    els.ranking.innerHTML = (rows.length
      ? rows.map(p=>`<li class="ranking-row">${avatarHtml(withAvatar(p),'player-avatar ranking-avatar')}<span><strong>${esc(nameOf(p))}${premiumMark(withAvatar(p))}</strong> · ${countOf(p.gift_coins).toLocaleString('de-DE')} Coins</span></li>`).join('')
      : '<li class="empty">Noch keine Geschenke.</li>')
      + (gameRows.length
        ? '<li class="empty">🎮 Spiele-Punkte</li>' + gameRows.map(p=>`<li class="ranking-row">${avatarHtml(withAvatar(p),'player-avatar ranking-avatar')}<span><strong>${esc(nameOf(p))}${premiumMark(withAvatar(p))}</strong> · ${countOf(p.points).toLocaleString('de-DE')} Punkte · ${countOf(p.wins).toLocaleString('de-DE')} Siege</span></li>`).join('')
        : '');
    const top = rows[0];
    const goal = state.room?.goal;
    // Server liefert goal:null, wenn kein Ziel gesetzt ist. Ein
    // gesetztes Ziel wird immer angezeigt - auch wenn der Host es
    // selbst "Creator-Ziel" genannt hat.
    const hasGoal = goal && countOf(goal.coins) > 0 && typeof goal.label === 'string' && goal.label.trim(); // 96 kein Infinity-Ziel 0/0
    setText(els.rankChip,top
      ? '🏆 ' + nameOf(top) + ' · ' + countOf(top.gift_coins).toLocaleString('de-DE') + ' Coins'
      : hasGoal
        ? '🎯 ' + goal.label + ' ' + countOf(goal.progress).toLocaleString('de-DE') + '/' + countOf(goal.coins).toLocaleString('de-DE')
        : '🎁 0');
  }
  function syncChatNew140(){ // 140 (9444) Neu-Pille nur wenn hochgescrollt
    const b = $('#chatNewBtn140'); if(!b) return;
    const n = state.chatNew140 || 0;
    b.hidden = !n;
    if(n){ b.textContent = '↓ ' + n; // 144 (9832) kleines textfreies Symbol
      const lbl144 = n + (n === 1 ? ' neue Nachricht' : ' neue Nachrichten') + ' anzeigen';
      if(b.getAttribute('aria-label') !== lbl144) b.setAttribute('aria-label',lbl144);
      b.title = lbl144; }
  }
  function addChat(m){
    // Nur mit echter ID deduplizieren: ohne ID wuerden alle weiteren
    // Nachrichten als Duplikat von "undefined" verworfen.
    if(!m || (m.id != null && [...els.chatList.children]
      .some(el=>el.dataset.messageId === String(m.id)))) return;
    $('#chatEmpty',els.chatList)?.remove();
    const div = document.createElement('div');
    const own140 = Number(m.user_id) > 0 && Number(m.user_id) === Number(state.me?.user_id);
    div.className = 'chat-message' + (m.kind === 'gift' ? ' gift' : m.kind !== 'chat' ? ' system' : '') + (own140 ? ' own140' : ''); // 140 (9445) eigene Nachricht erkennbar
    if(m.id != null) div.dataset.messageId = m.id;
    const name = nameOf(m); // 96 nie [object Object] als Name
    const chatUrl = thumb153(safeAvatarUrl(m.avatar_url)
      || avatarUrlOf((Array.isArray(state.room?.participants) ? state.room.participants : [])
        .find(x=>x && typeof x === 'object' && String(x.user_id) === String(m.user_id)))); // 104+153/12332 Chat-Avatar 28px = Thumb
    const avatar = chatUrl
      ? `<img src="${esc(chatUrl)}" alt="" loading="lazy" decoding="async" referrerpolicy="no-referrer" data-avatar-img data-initial="${esc(initial({display_name:name}))}">`
      : esc(initial({display_name:name}));
    div.innerHTML = `<span class="chat-avatar" aria-hidden="true">${avatar}</span><span class="chat-body"><strong>${esc(name)}</strong>${esc(typeof m.body === 'string' ? capText(m.body,2000) : '')}</span>`; // 102 Riesen-Body deckeln
    /* 153/KI38 12273-12274: Autor direkt an der Live-Chatnachricht
       melden/blockieren (Zuschauerliste zeigt nur 100, Autor kann
       schon gegangen sein). Nur fremde echte Chat-/Voice-Autoren,
       nie System/Geschenk/eigene Nachricht. */
    if(!own140 && m.kind !== 'gift' && m.kind !== 'system'){
      const safety153 = safetyButtons({user_id:m.user_id,display_name:name});
      if(safety153){
        const span153 = document.createElement('span');
        span153.className = 'chat-safety153'; span153.innerHTML = safety153;
        div.appendChild(span153); bindSafetyButtons(span153);
      }
    }
    const voiceId = Number(m.voice_id);
    if(Number.isSafeInteger(voiceId)&&voiceId>0){ // 88/89/90: Sprachnachricht abspielen/pausieren, ID auch als String
      const voiceRoomId = state.room?.id; // Raum der Nachricht, nicht spaeterer Raum
      const play=document.createElement('button');play.type='button';play.className='voice-play-btn';play.textContent='▶';play.setAttribute('aria-label','Sprachnachricht abspielen');
      let au=null, auUrl='';
      const resetPlay=()=>{ delete play.dataset.activeVoice121; if(au){ try{au.pause();}catch(e){} } if(activeVoiceAudio===au){activeVoiceAudio=null;activeVoiceReset=null;} if(auUrl)URL.revokeObjectURL(auUrl); au=null; auUrl=''; play.textContent='▶'; play.setAttribute('aria-label','Sprachnachricht abspielen'); delete play.dataset.busy; };
      play.onclick=async()=>{
        // 91: Wiedergabe gehoert zu dieser Sitzung. Verlassen/
        // Raumwechsel waehrend des Ladens darf sie nicht danach
        // unsichtbar in Lobby/neuem Live starten (stopVoicePlayback
        // beim Verlassen sah das noch nicht erzeugte Audio nicht).
        const voiceGen = state.roomGen;
        const stillHere = () => sameSession(voiceRoomId,voiceGen) && play.isConnected;
        if(au && !au.paused){ au.pause(); play.textContent='▶'; play.setAttribute('aria-label','Sprachnachricht weiter abspielen'); return; }
        if(au){ stopVoicePreview127?.(); if(activeVoiceAudio!==au) stopVoicePlayback(); activeVoiceAudio=au; activeVoiceReset=resetPlay; play.dataset.activeVoice121='1'; try{ await au.play(); if(!stillHere()){ resetPlay(); return; } play.textContent='⏸'; play.setAttribute('aria-label','Sprachnachricht pausieren'); }catch(e){ resetPlay(); if(stillHere()) toast('Sprachnachricht nicht verfügbar.'); } return; }
        if(play.dataset.busy)return;
        // 149: Direkt-Fetch umging die Firewall-429-Pause (api()).
        if(rateLimitWaitMs() > 0){ toast(rateLimitError().message); return; }
        stopVoicePreview127?.(); stopVoicePlayback(); const voiceSeq124 = ++voicePlaySeq124; play.dataset.busy='1';play.textContent='…'; // 124 (7813)
        const voiceCtrl121 = typeof AbortController !== 'undefined' ? new AbortController() : null; // 121 (7518) Lade-Haenger sperrt Knopf nicht ewig
        const voiceTimer121 = voiceCtrl121 ? setTimeout(()=>voiceCtrl121.abort(),15000) : null;
        try{ const r=await fetch(apiBase + '/live/voice-audio?room_id='+encodeURIComponent(voiceRoomId||'')+'&voice_id='+voiceId,{credentials:'include',cache:'no-store',signal:voiceCtrl121?.signal}); // 91 apiBase statt hart /api
          if(!stillHere() || voiceSeq124 !== voicePlaySeq124){ resetPlay(); return; } // 124 (7813)
          if(r.status===429){ const ra=Number(r.headers?.get?.('retry-after'));
            // 148: aktionsspezifisch != globale Pause (Poll weiter)
            const scope148=await r.clone().json().then(d=>d?.rate_scope).catch(()=>null);
            if(scope148!=='live_action'){ noteRateLimit(Number.isFinite(ra)?ra:NaN); throw rateLimitError(); }
            throw new Error('Zu viele Aktionen. Bitte '+(Number.isFinite(ra)&&ra>0?ra:5)+' Sekunden warten.'); }
          if(!r.ok)throw new Error('Sprachnachricht nicht verfügbar.');
          const blob=await r.blob();
          if(!stillHere() || voiceSeq124 !== voicePlaySeq124){ resetPlay(); return; } // 124 (7813)
          // 122 (7616): Server nimmt max. 1 MB Voice an - groesser
          // ist kaputt/fremd und darf den Handy-Speicher nicht fuellen.
          if(!blob.size || blob.size > 2000000 || (blob.type && !blob.type.startsWith('audio/')))throw new Error('Sprachnachricht nicht verfügbar.');
          if(voiceTimer121) clearTimeout(voiceTimer121);
          auUrl=URL.createObjectURL(blob); au=new Audio(auUrl); activeVoiceAudio=au; activeVoiceReset=resetPlay; play.dataset.activeVoice121='1'; // 121
          au.onended=resetPlay; au.onerror=()=>{ const here = stillHere(); resetPlay(); if(here) toast('Sprachnachricht nicht verfügbar.'); };
          await au.play(); if(!stillHere()){ resetPlay(); return; }
          play.textContent='⏸'; play.setAttribute('aria-label','Sprachnachricht pausieren');
        }catch(e){ if(voiceTimer121) clearTimeout(voiceTimer121); const here = stillHere(); resetPlay(); if(here) toast(e.message||'Sprachnachricht nicht verfügbar.')} }; // 121
      div.appendChild(play);
    }
    const nearBottom = els.chatList.scrollHeight - els.chatList.scrollTop - els.chatList.clientHeight < 90;
    const own = own140;
    els.chatList.appendChild(div);
    // 120 (7420): Alte Nachrichten oben wegwerfen darf den
    // Lese-Stand nicht springen lassen (Scroll um entfernte
    // Hoehe korrigieren, ausser man ist unten/eigene Nachricht).
    while(els.chatList.children.length > 120){
      const first120 = els.chatList.firstChild;
      if(first120.querySelector?.('[data-active-voice121]')) stopVoicePlayback(); // 121 (7518) spielende Voice nicht unsichtbar weiterlaufen lassen
      const h120 = first120.offsetHeight || 0;
      first120.remove();
      if(!nearBottom && !own && h120)
        els.chatList.scrollTop = Math.max(0,els.chatList.scrollTop - h120);
    }
    // 140 (9444): Hochgescrollt = Lese-Stand bleibt, Neu-Pille zaehlt;
    // unten/eigene Nachricht = ans Ende + Pille weg (nie still verpassen).
    if(nearBottom || own) state.chatNew140 = 0; else state.chatNew140 = (state.chatNew140 || 0) + 1;
    syncChatNew140();
    if(nearBottom || own){ const chatRoomId = state.room?.id, chatGen = state.roomGen; // 4029
      requestAnimationFrame(()=>{ if(sameSession(chatRoomId,chatGen)) els.chatList.scrollTop = els.chatList.scrollHeight; }); }
  }
  function insertEmoji(emoji){
    const input = els.chatInput;
    if(input.disabled) return; // 91 Text ODER Sprache: keine Emojis in gesperrte Textseite
    const start = input.selectionStart ?? input.value.length;
    const end = input.selectionEnd ?? input.value.length;
    const next = input.value.slice(0,start) + emoji + input.value.slice(end);
    if(next.length > 300){
      // Nicht still Text am Ende abschneiden (und kein Emoji halb
      // zerreissen): Nachricht bleibt unveraendert stehen.
      toast('Nachricht ist voll (300 Zeichen). Emoji passt nicht mehr hinein.');
      input.focus(); return;
    }
    input.value = next;
    const pos = Math.min(start + emoji.length, input.value.length);
    input.focus(); input.setSelectionRange(pos,pos);
    input.dispatchEvent(new Event('input',{bubbles:true}));
  }

  function createPeer(peerId, incoming = false){
    peerId = Number(peerId);
    let peer = state.peers.get(peerId);
    if(peer){ peer.incoming = peer.incoming || incoming; return peer; }
    let pc;
    try{
      pc = new RTCPeerConnection({iceServers:state.iceServers,bundlePolicy:'max-bundle'});
    }catch(e){
      // 138 (9249): Kaputte ICE-Liste darf Live/Chat/Geschenke
      // nicht mitreissen. Ehrlich auf STUN zurueck, TURN aus,
      // Hinweis einmal pro Sitzung - Video kann dann in
      // manchen Netzen scheitern, Rest laeuft weiter.
      state.iceFailed145 = JSON.stringify(state.iceServers); // 145 (9945) s. rememberIce
      state.iceServers = [{urls:'stun:stun.l.google.com:19302'}];
      state.turnConfigured = false; syncTurnHint135();
      if(state.turnHintGen !== state.roomGen && state.room){
        state.turnHintGen = state.roomGen;
        toast('Video-Verbindung nur direkt (kein TURN). Chat/Spiele gehen.');
      }
      pc = new RTCPeerConnection({iceServers:state.iceServers,bundlePolicy:'max-bundle'});
    }
    const peerRoomId = state.room?.id, peerGen = state.roomGen; // Snapshot 82/85: Signale gehoeren zu Raum+Sitzung
    peer = {pc,stream:null,pendingIce:[],incoming,makingOffer:false,ignoreOffer:false,polite:Number(state.me?.user_id || 0) > peerId};
    state.peers.set(peerId,peer);
    if(canSendMedia() && state.localStream){ // Snapshot 69: 20er-Cap auch fuer Sender-Tracks
      // 120 (7413): Nur lebende Tracks, einer je Art - toter/
      // doppelter Track auf neuem Peer = Schwarzbild/Stille.
      const seenKind120 = new Set();
      state.localStream.getTracks().forEach(track=>{
        if(track.readyState !== 'live' || seenKind120.has(track.kind)) return;
        seenKind120.add(track.kind); pc.addTrack(track,state.localStream); });
      // 120 (7413): Kamera-aus/Bildschirm hier direkt auf den
      // Sender gesetzt - Gleichheits-Guard des Video-Syncs darf
      // das spaetere Einschalten fuer diesen Peer nicht schlucken.
      if(state.screenStream || !state.cameraOn) videoSend.lastDesired = undefined;
      // 121 (7517): Fehlende Art als recvonly-Transceiver anlegen,
      // sonst kann spaeter gestartete Kamera/Mikro per replaceTrack
      // nie auf diesen Peer (addTrack ohne Renegotiation = stumm).
      ['audio','video'].forEach(kind121=>{
        if(!pc.getTransceivers().some(x=>x.receiver?.track?.kind === kind121))
          pc.addTransceiver(kind121,{direction:'recvonly'}); });
      if(state.screenStream){
        // 124 (7815): Ohne Kamera-Track ist der Video-Sender der
        // recvonly-Transceiver (track=null) - Bildschirm sonst
        // nie auf neuen Peer.
        const sender = pc.getSenders().find(s=>s.track?.kind === 'video')
          || pc.getTransceivers().find(x=>x.receiver?.track?.kind === 'video')?.sender;
        const tr124 = pc.getTransceivers().find(x=>x.sender === sender);
        if(tr124 && ['recvonly','inactive'].includes(tr124.direction)) tr124.direction = 'sendrecv';
        sender?.replaceTrack(state.screenStream.getVideoTracks()[0] || null).catch(()=>{});
      }else if(!state.cameraOn){
        const sender = pc.getSenders().find(s=>s.track?.kind === 'video');
        sender?.replaceTrack(null).catch(()=>{});
      } // 112 sonst bleibt der rohe Kamera-Track Sender
    }else{
      pc.addTransceiver('audio',{direction:'recvonly'});
      pc.addTransceiver('video',{direction:'recvonly'});
    }
    pc.ontrack = event => {
      if(state.peers.get(peerId) !== peer) return; // Snapshot 83: alter Peer (Raumwechsel/Restart) zeichnet nichts mehr
      const incoming121 = event.streams[0] || new MediaStream([event.track]); // 121 (7517)
      if(peer.stream && peer.stream !== incoming121){
        // Audio/Video in getrennten Streams: zusammenfuehren statt
        // Video-Stream durch Audio-Stream zu ersetzen (Bild weg).
        if(!peer.stream.getTracks().includes(event.track)) peer.stream.addTrack(event.track);
      }else peer.stream = incoming121;
      // 123 (7714): Genau ein Track je Art - alte/zusaetzliche
      // Tracks desselben Peers (Rejoin, kaputter Sender) liefen
      // sonst als Geister-Audio/-Bild im Stream weiter. Beendete
      // Tracks raus statt als Standbild/Stille haengen zu bleiben.
      peer.stream.getTracks().forEach(t=>{
        if(t !== event.track && (t.kind === event.track.kind || t.readyState === 'ended')){
          try{ peer.stream.removeTrack(t); }catch(e){}
        }});
      event.track.onended = () => {
        if(state.peers.get(peerId) !== peer) return;
        try{ peer.stream?.removeTrack(event.track); }catch(e){}
        renderTiles();
      };
      renderTiles();
    };
    pc.onicecandidate = event => {
      // Snapshot 85: Alter Peer (Restart/Rejoin ins selbe Live) sendet kein ICE mehr in die neue Sitzung.
      if(event.candidate && state.peers.get(peerId) === peer) sendSignal(peerId,'ice',event.candidate.toJSON(),peerRoomId,peerGen).catch(()=>{});
    };
    pc.onconnectionstatechange = () => {
      if(pc.connectionState === 'failed' && state.turnConfigured === false
         && state.turnHintGen !== state.roomGen && state.room){
        // 130 (8429): Ehrlich statt endlos still neu zu verbinden:
        // ohne TURN kann die direkte Verbindung in manchen Netzen
        // scheitern. Einmal pro Sitzung, Rest (Chat/Herzen/
        // Geschenke/Spiele) laeuft unabhaengig weiter.
        state.turnHintGen = state.roomGen;
        toast('Video geht nicht (kein TURN). Chat/Spiele gehen.');
      }
      if(['failed','disconnected'].includes(pc.connectionState)){
        setTimeout(()=>{ if(state.peers.get(peerId) === peer && ['failed','disconnected'].includes(pc.connectionState)) restartPeer(peerId); },2500); // 121 connecting/new nicht abreissen
      }
      if(pc.connectionState === 'closed' && state.peers.get(peerId) === peer) state.peers.delete(peerId); // Snapshot 83: alter Close loescht nicht den neuen Peer derselben Person
      renderTiles();
    };
    pc.onnegotiationneeded = async () => {
      // 121 (7517): Erst-Offer wie bisher (kleinere ID/Publisher),
      // Renegotiation (Kamera/Mikro spaeter an, Richtung sendrecv)
      // darf jeder Sender - sonst blieb spaetes Bild stumm, wenn
      // die groessere ID es startete. Kollision regelt polite.
      if(state.peers.get(peerId) !== peer || peer.makingOffer
         || !(shouldInitiate(peerId) || (pc.localDescription && canSendMedia()))) return;
      try{
        peer.makingOffer = true;
        await pc.setLocalDescription();
        if(state.peers.get(peerId) !== peer) return; // Snapshot 83: auch bei Rejoin ins selbe Live kein Alt-Offer
        await sendSignal(peerId,'offer',pc.localDescription,peerRoomId,peerGen); // Snapshot 82/85
      }catch(e){}finally{ peer.makingOffer = false; }
    };
    adaptBitrate(peer);
    return peer;
  }
  function shouldInitiate(peerId){
    // Nur Host/Gaeste senden Offers (Server lehnt Zuschauer-Offers ab).
    // Publisher -> Zuschauer immer, Publisher <-> Publisher die kleinere ID.
    if(!state.me || !canSendMedia()) return false; // Snapshot 69: jenseits Host+19 keine Offers
    const peer = uniquePeople(state.room?.participants || []).find(p=>Number(p.user_id) === Number(peerId)); // 4021 Doppelzeile: hoechste Rolle
    // 116 (7011): Gast jenseits Host+19 ist Empfaenger wie ein
    // Zuschauer - Publisher bieten ihm an, er selbst sendet nie
    // (canSendMedia/createPeer recvonly). Sonst sah er gar nichts,
    // weil beide Seiten aufs Offer der anderen warteten.
    if(!peer || !(peer.publishing && ['host','guest'].includes(peer.role)
      && cappedPublisherIds().has(Number(peerId)))) return true;
    return Number(state.me.user_id) < Number(peerId);
  }
  function adaptBitrate(peer){
    const count = Math.max(1,publishers().length);
    const maxBitrate = count <= 2 ? 2500000 : count <= 4 ? 1200000 : count <= 9 ? 650000 : count <= 16 ? 350000 : 220000;
    // Snapshot 70 (KI2, 2411): syncPeers laeuft bei jedem Poll
    // (1,5 s) fuer bis 20 Peers – setParameters nur bei echter
    // Aenderung der Stufe, nicht als Dauerfeuer.
    if(peer.bitrate === maxBitrate) return;
    const videoSenders = peer.pc.getSenders().filter(s=>s.track?.kind === 'video');
    // Snapshot 82 (KI2, 3611-3620): Stufe erst merken, wenn sie
    // wirklich auf einem Sender liegt. Ohne Video-Sender (recvonly/
    // Kamera aus) galt die Stufe sonst als gesetzt und wurde nach
    // dem Kamera-Start nie mehr angewendet (Bitrate ungedeckelt).
    if(!videoSenders.length) return;
    peer.bitrate = maxBitrate;
    videoSenders.forEach(sender=>{
      try{
        const params = sender.getParameters();
        params.encodings = params.encodings?.length ? params.encodings : [{}];
        params.encodings[0].maxBitrate = maxBitrate;
        // Snapshot 83 (KI2, 3711-3720): Scheitert setParameters,
        // Stufe nicht als gesetzt merken - sonst blieb die Bitrate
        // fuer immer ungedeckelt; naechster Poll versucht es neu.
        // getParameters-Fehler darf syncPeers/updateRoom nicht werfen.
        sender.setParameters(params).catch(()=>{
          if(peer.bitrate === maxBitrate) peer.bitrate = undefined;
        });
      }catch(e){ if(peer.bitrate === maxBitrate) peer.bitrate = undefined; }
    });
  }
  function syncPeers(){
    if(!state.room || !state.me) return;
    // Publisher verbinden sich zu allen Teilnehmern (auch Zuschauern,
    // sonst bekommt kein Zuschauer ein Offer/Video). Zuschauer halten
    // nur recvonly-Peers zu den Publishern und warten aufs Offer.
    // Snapshot 68: kaputte Teilnehmer-Zeilen ohne echte ID duerfen
    // keinen NaN-Peer erzeugen, der nie wieder aufgeraeumt wird.
    const validId = p => Number.isSafeInteger(Number(p?.user_id)) && Number(p.user_id) > 0; // 123 (7715) 1.5/Riesen-ID = kein Geister-Peer
    const capped = cappedPublisherIds();
    const desired = new Set((canSendMedia()
      // Snapshot 69 (2311): Zuschauer alle (sie empfangen), Host/Gaeste
      // nur bis Host+19 – sonst publizierte ein 20. Gast unsichtbar mit.
      // 4021: uniquePeople zuerst - sonst bekam ein 20. Gast mit alter
      // Viewer-Doppelzeile doch einen Peer (unsichtbar ueber Host+19).
      ? uniquePeople(state.room.participants || []).filter(p=>p.role === 'viewer' || p.role === 'guest' || p.role === 'host' || capped.has(Number(p.user_id))) // 116 (7011) 20. Gast als Empfaenger dabei, Sender bleibt er nie; 122 (7613) Host ohne Kamera (publishing=false) ist Empfaenger, sonst sah er keine Gaeste (kein Peer, kein Offer)
      : publishers()).filter(p=>!p.is_me && validId(p)).map(p=>Number(p.user_id)));
    const participantIds = new Set((state.room.participants || []).filter(validId).map(p=>Number(p.user_id)));
    for(const [id,peer] of [...state.peers]){
      // Snapshot 70 (KI2, 2411): Auch eingehende Peers schliessen,
      // wenn sie nicht mehr gewuenscht sind (Gast jenseits Host+19
      // oder Gast wurde Zuschauer und publiziert nicht mehr).
      // Sonst blieb ein unsichtbarer Peer mit Video/Bandbreite im
      // Raum. Gewuenschte Peers (Publisher<->Zuschauer/Gast) stehen
      // immer in desired, das schliesst keinen echten Peer.
      if(!participantIds.has(id) || !desired.has(id)
        || ['failed','closed'].includes(peer.pc.connectionState)){
        try{ peer.pc.close(); }catch(e){} state.peers.delete(id); // 120 (7413)
      }else adaptBitrate(peer);
    }
    desired.forEach(id=>{
      const peer = createPeer(id,false);
      if(shouldInitiate(id) && !peer.pc.localDescription && peer.pc.signalingState === 'stable'){
        peer.pc.dispatchEvent(new Event('negotiationneeded'));
      }
    });
  }
  function closeAllPeers(){ // 120 (7413): werfender Peer stoppt die anderen nicht
    state.peers.forEach(p=>{ try{ p.pc.close(); }catch(e){} p.stream = null; }); state.peers.clear();
    // 121 (7517): Remote-Kacheln sofort vom Stream loesen (kein
    // Geister-Audio/Decoder in Lobby/neuem Live), lokale bleibt.
    $$('.video-tile:not(.local) video',els.grid).forEach(v=>{ try{v.pause();}catch(e){} v.srcObject = null; }); }
  async function restartPeer(peerId){
    const old = state.peers.get(peerId);
    if(old){ try{ old.pc.close(); }catch(e){} state.peers.delete(peerId); } // 120 (7413)
    if((state.room?.participants || []).some(p=>Number(p.user_id) === peerId)) syncPeers();
  }
  async function sendSignal(recipientId,kind,payload,roomId,gen){
    // Snapshot 82 (KI2, 3611-3620): Raum festhalten statt den
    // aktuellen zu nehmen - ein ICE/Offer/Answer aus dem alten
    // Live (Callback nach Raumwechsel) ging sonst mit der neuen
    // room_id an eine Person aus dem alten Live. Nach dem Wechsel
    // wird das Signal ehrlich verworfen.
    const targetRoomId = roomId ?? state.room?.id;
    if(!targetRoomId || !sameRoomId(state.room?.id,targetRoomId)) return;
    if(gen !== undefined && gen !== state.roomGen) return; // Snapshot 85: Alt-Signal, neue Sitzung
    await api('/live/signal',{method:'POST',body:{room_id:targetRoomId,recipient_id:Number(recipientId),kind,payload:JSON.stringify(payload)}});
  }
  async function handleSignal(signal,roomId,gen){
    if(roomId && !sameRoomId(state.room?.id,roomId)) return;
    if(gen !== undefined && gen !== state.roomGen) return; // Snapshot 84: Alt-Signal, neue Sitzung
    const senderId = Number(signal.sender_id);
    // 100 (5412/Firewall): Nur echte Sender, bekannte Arten, begrenzte
    // Payload - sonst erzeugte ein kaputtes Signal NaN-Peers oder
    // fuellte pendingIce unbegrenzt.
    if(!Number.isSafeInteger(senderId) || senderId <= 0
       || senderId === Number(state.me?.user_id)
       || !['offer','answer','ice'].includes(signal.kind)
       || typeof signal.payload !== 'string' || signal.payload.length > 100000) return;
    // Keine PeerConnection fuer Fremde/ehemalige Teilnehmer und kein
    // Offer von Zuschauern (nur Host/Gaeste senden Video): sonst
    // haengt ein unsichtbarer Peer im Raum und frisst Verbindung.
    const parts = state.room?.participants;
    if(Array.isArray(parts)){
      const sender = uniquePeople(parts).find(x=>Number(x.user_id) === senderId); // 4021 s. syncPeers
      if(!sender) return;
      if(signal.kind === 'offer'
         && !(sender.publishing && ['host','guest'].includes(sender.role)
              && cappedPublisherIds().has(Number(sender.user_id)))) return; // Snapshot 69: kein Offer jenseits Host+19
    }
    let payload; try{ payload = JSON.parse(signal.payload); }catch(e){ return; }
    const peer = createPeer(senderId,true), pc = peer.pc;
    try{
      if(signal.kind === 'offer'){
        const collision = peer.makingOffer || pc.signalingState !== 'stable';
        peer.ignoreOffer = !peer.polite && collision;
        if(peer.ignoreOffer) return;
        await pc.setRemoteDescription(payload);
        for(const c of peer.pendingIce.splice(0)) await pc.addIceCandidate(c).catch(()=>{});
        await pc.setLocalDescription();
        await sendSignal(senderId,'answer',pc.localDescription,roomId,gen); // Snapshot 82/85: Answer nur in Raum+Sitzung des Offers
      }else if(signal.kind === 'answer'){
        if(pc.signalingState !== 'stable') await pc.setRemoteDescription(payload);
        for(const c of peer.pendingIce.splice(0)) await pc.addIceCandidate(c).catch(()=>{});
      }else if(signal.kind === 'ice'){
        if(pc.remoteDescription) await pc.addIceCandidate(payload).catch(()=>{});
        else if(peer.pendingIce.length < 100) peer.pendingIce.push(payload); // 100: ICE-Flut deckeln
      }
    }catch(e){
      // Snapshot 83: Fehler eines Alt-Offers darf keinen gesunden
      // Peer im neuen Live (gleiche Person) schliessen/neu starten.
      if(signal.kind === 'offer' && sameSession(roomId,gen)
         && state.peers.get(senderId) === peer) restartPeer(senderId); // Snapshot 85
    }
  }

  async function becomeGuest(){
    if(!state.room || isHost() || state.guestBusy) return;
    if(state.me?.role === 'guest'){ // 141 (9538) nie stiller toter Tipp
      if(!inLiveVideo(state.me.user_id))
        toast('Alle 19 Gästeplätze sind belegt – du schaust zu. Wird ein Platz frei, rückst du nach.');
      return;
    }
    if(state.guestRequested){
      // Warten abbrechen statt Sackgasse: Probe stoppt sofort lokal
      // (kein Auto-Beitritt mehr), Kamera bleibt aus. Ob der Server
      // die Anfrage geloescht hat, wird ehrlich gemeldet.
      const cancelRoomId = state.room.id, cancelGen = state.roomGen; // Snapshot 85: Session
      state.guestRequested = false; state.guestRequestedAt = 0;
      state.guestWaitCancelledFor = cancelRoomId;
      state.guestBusy = true; setBusy(els.guestBtn,true); setBusy(els.guestRequestBtn,true);
      try{
        const cancelData = await api('/live/guest/cancel',{method:'POST',body:{room_id:cancelRoomId}});
        if(echoBad(cancelData)) throw new Error('Abbrechen nicht bestätigt.'); // 4117
        if(state.room && !sameSession(cancelRoomId,cancelGen)) return; // Snapshot 85: kein Toast in neuer Sitzung
        toast('Gast-Anfrage abgebrochen. Tippe erneut auf „Gast werden“, wenn du wieder anfragen willst.');
      }catch(e){
        if(state.room && !sameSession(cancelRoomId,cancelGen)) return; // Snapshot 85
        toast('Warten hier gestoppt, aber der Server hat das Abbrechen nicht bestätigt. '
          + 'Die Anfrage kann dort noch offen sein – deine Kamera bleibt aus.');
      }finally{
        // 2919: Abbruch aus altem Live entsperrt keinen Gast-Vorgang im neuen.
        if(!state.room || sameSession(cancelRoomId,cancelGen)){ // Snapshot 85
          state.guestBusy = false; setBusy(els.guestBtn,false); setBusy(els.guestRequestBtn,false);
          if(state.room) updateRoom(state.room);
        }
      }
      return;
    }
    if(state.flipBusy){ toast('Einen Moment, die Kamera wechselt gerade. Dann erneut auf „Gast werden“ tippen.'); return; } // Snapshot 84
    if(guestSlotsUsed() >= MAX_PEOPLE - 1){
      toast('Alle 19 Gästeplätze sind belegt.'); return;
    }
    state.guestWaitCancelledFor = null; state.guestWaitTimedOutFor = null;
    const roomId = state.room.id, guestGen = state.roomGen; // Snapshot 85: Session statt nur Raum
    state.guestBusy = true;
    setBusy(els.guestBtn,true); setBusy(els.guestRequestBtn,true);
    const label = els.guestBtn.querySelector('span');
    if(label) label.textContent = 'Einen Moment …';
    try{
      // Erst Freigabe pruefen, Kamera bleibt aus, bis der Host freigegeben hat.
      let data;
      try{
        data = await api('/live/heartbeat',{method:'POST',body:{room_id:roomId,publishing:true}});
      }catch(e){
        if(e.code === 'guest_slots_full'){ if(sameSession(roomId,guestGen)) toast('Alle 19 Gästeplätze sind belegt.'); return; } // 4026 kein Alt-Toast in neuer Sitzung
        if(e.status !== 403 && e.code !== 'guest_not_approved') throw e;
        const reqData = await api('/live/guest/request',{method:'POST',body:{room_id:roomId}});
        if(echoBad(reqData) || (reqData.status && !['pending','approved'].includes(reqData.status))) throw new Error('Gast-Anfrage nicht bestätigt. Bitte erneut tippen.'); // 4117
        if(!sameSession(roomId,guestGen)) return; // Snapshot 85
        state.guestRequested = true; state.guestRequestedAt = Date.now(); state.playersSig = ''; updateRoom(state.room);
        toast('Gast-Anfrage gesendet. Der Host entscheidet. Kamera bleibt bis dahin aus.');
        return;
      }
      if(!sameSession(roomId,guestGen)) return; // Snapshot 85
      // 93: Gast nur mit Server-Echo role=guest/host im eigenen Raum,
      // eine leere/kaputte 200-Antwort startet keine Kamera als "Gast".
      if(!sameRoomId(data.room?.id,roomId) || !['guest','host'].includes(data.role))
        throw Object.assign(new Error('Gast-Freigabe nicht bestätigt. Bitte erneut tippen.'),{code:'unconfirmed'});
      const hadMedia = !!state.localStream?.active;
      let mediaError = null;
      /*153/12072 Blind: Kamera VOR Medienstart aus und bleibt aus,
        Mikro an; 📷-Tipp schaltet sie spaeter selbst ein.*/
      if(blind153()) state.cameraOn=false;
      try{ await enableMedia(); state.cameraOn = blind153() ? false : state.cameraAvailable; state.micOn = state.micAvailable; applyMediaState(); }
      catch(e){ if(!hadMedia) stopMedia(); mediaError = e; }
      if(!sameSession(roomId,guestGen)){ if(!state.room || !isPublisher()) stopMedia(); return; } // Snapshot 85
      // Snapshot 69 (KI2, 2316): Gast ohne Kamera/Mikro bleibt Gast
      // (mitspielen geht ohne Kamera) statt Rolle zurueckzusetzen.
      state.guestRequested = false; closeAllPeers();
      // Snapshot 70 (KI2, 2412): Freigabe-Antwort ohne Raum-Stand
      // darf nicht abstuerzen (updateRoom(undefined)); Poll holt ihn.
      if(data.room) updateRoom(data.room); else pollRoom();
      toast(mediaError ? 'Du bist Gast ohne Kamera und kannst mitspielen. Kamera/Mikro geht hier gerade nicht.'
        : blind153() ? '🎭 Blind-CoHost: Du bist Gast, Kamera bleibt aus, Mikro an. 📷 schaltet die Kamera ein.'
        : (state.mediaNotice || 'Du bist jetzt Gast im Live.'));
    }catch(e){
      if(sameSession(roomId,guestGen)) toast(isUnsure(e) // Snapshot 85/90
        ? 'Nicht sicher, ob die Gast-Anfrage angekommen ist. Tippe erneut auf „Gast werden“ – doppelt anfragen geht nicht.'
        : e.message);
    }
    finally{
      // 2818: Altes Live darf Gast-Vorgang im neuen Live nicht entsperren/ueberschreiben.
      if(!state.room || sameSession(roomId,guestGen)){ // Snapshot 85
        state.guestBusy = false; setBusy(els.guestBtn,false); setBusy(els.guestRequestBtn,false);
        if(state.room) updateRoom(state.room);
      }
    }
  }
  async function maybeBecomeGuest(){
    // Snapshot 84: Auto-Gast nicht in den Kamerawechsel hinein,
    // naechster Poll versucht es erneut.
    if(!state.guestRequested || isPublisher() || state.guestBusy || state.flipBusy) return;
    if(state.guestRequestedAt && Date.now() - state.guestRequestedAt > 120000){
      state.guestRequested = false; state.guestRequestedAt = 0;
      state.guestWaitTimedOutFor = state.room.id; // spaete Freigabe melden (updateRoom)
      if(state.room) updateRoom(state.room);
      toast('Noch keine Freigabe vom Host. Du kannst erneut auf „Gast werden“ tippen.');
      return;
    }
    if(Date.now() - state.guestCheckAt < 5000) return;
    state.guestCheckAt = Date.now();
    const roomId = state.room.id, guestGen = state.roomGen; // Snapshot 85: Session statt nur Raum
    // Snapshot 83 (KI2, 3711-3720): Auto-Gast-Flow sperrt wie der
    // manuelle. Vorher konnte man waehrend Probe/Medienstart
    // abbrechen ("Kamera bleibt aus") oder manuell parallel starten -
    // der Auto-Flow startete die Kamera danach trotzdem bzw. beide
    // Flows schlossen sich gegenseitig die Peers.
    state.guestBusy = true;
    setBusy(els.guestBtn,true); setBusy(els.guestRequestBtn,true);
    if(state.room) updateRoom(state.room);
    try{
      // Freigabe ohne Kamera pruefen (sonst blinkt die Kamera alle 5 s,
      // waehrend man wartet). Erst nach Freigabe Kamera/Mikro starten.
      const data = await api('/live/heartbeat',{method:'POST',body:{room_id:roomId,publishing:true}});
      if(!sameSession(roomId,guestGen)) return; // Snapshot 85
      // 93: s. becomeGuest - ohne Gast-Echo weiter ehrlich warten.
      if(!sameRoomId(data.room?.id,roomId) || !['guest','host'].includes(data.role))
        throw Object.assign(new Error('Gast-Freigabe nicht bestätigt.'),{code:'unconfirmed'});
      const hadMedia = !!state.localStream?.active;
      let mediaError = null;
      /*153/12072 Blind: Kamera VOR Medienstart aus und bleibt aus,
        Mikro an; 📷-Tipp schaltet sie spaeter selbst ein.*/
      if(blind153()) state.cameraOn=false;
      try{ await enableMedia(); state.cameraOn = blind153() ? false : state.cameraAvailable; state.micOn = state.micAvailable; applyMediaState(); }
      catch(e){ if(!hadMedia) stopMedia(); mediaError = e; }
      if(!sameSession(roomId,guestGen)){ if(!state.room || !isPublisher()) stopMedia(); return; } // Snapshot 85
      // Snapshot 69 (2316): Freigabe gilt auch ohne Kamera/Mikro.
      state.guestRequested = false; closeAllPeers();
      // Snapshot 70 (KI2, 2412): Freigabe-Antwort ohne Raum-Stand
      // darf nicht abstuerzen (updateRoom(undefined)); Poll holt ihn.
      if(data.room) updateRoom(data.room); else pollRoom();
      toast(mediaError ? 'Der Host hat dich als Gast angenommen – ohne Kamera kannst du mitspielen.'
        : blind153() ? '🎭 Blind-CoHost: Host hat dich angenommen, Kamera bleibt aus, Mikro an. 📷 schaltet die Kamera ein.'
        : (state.mediaNotice || 'Der Host hat dich als Gast angenommen.'));
    }catch(e){
      if(!sameSession(roomId,guestGen)) return; // Snapshot 85 // 2919 alter Fehler loescht keine neue Anfrage
      if(e.code === 'guest_slots_full'){ state.guestRequested = false; toast('Alle 19 Gästeplätze sind belegt.'); }
      else if(e.status === 403 || e.code === 'guest_not_approved'){ /* noch nicht freigegeben: still weiter warten, Kamera bleibt aus */ }
      else if(isUnsure(e)){ /* Netzfehler/unbestätigt: weiter warten, naechster Versuch kommt */ }
      else { state.guestRequested = false; toast(e.message); }
    }finally{
      if(!state.room || sameSession(roomId,guestGen)){ // Snapshot 85
        state.guestBusy = false; setBusy(els.guestBtn,false); setBusy(els.guestRequestBtn,false);
        if(state.room) updateRoom(state.room);
      }
    }
  }
  function removeGuest(userId,btn){
    userId = Number(userId); // 122 (7617) keine Selector-/NaN-Busy-Falle
    if(!(Number.isSafeInteger(userId) && userId > 0)) return;
    if(Date.now() - state.removeArm.at > 3500 || state.removeArm.id !== userId){
      state.removeArm = {id:userId,at:Date.now()};
      if(btn) btn.textContent = 'Wirklich entfernen?';
      clearTimeout(state.removeArmTimer);
      const armedAt = state.removeArm.at, armRoomId = state.room?.id, armGen = state.roomGen; // Snapshot 85
      state.removeArmTimer = setTimeout(()=>{
        // Abgelaufene Bestaetigung darf nicht als "Wirklich
        // entfernen?" stehen bleiben, obwohl der naechste Tipp
        // nur neu scharf schaltet.
        if(sameSession(armRoomId,armGen) && state.removeArm.id === userId && state.removeArm.at === armedAt){ // Snapshot 85
          state.removeArm = {id:0,at:0}; state.playersSig = '';
          if(state.room) renderPlayers();
        }
      },3600);
      toast('Gast wirklich entfernen? Nochmal tippen. Die Person bleibt als Zuschauer im Live.');
      return;
    }
    state.removeArm = {id:0,at:0}; clearTimeout(state.removeArmTimer);
    decideGuest(userId,false,'remove');
  }
  async function decideGuest(userId,approve,kind = ''){
    userId = Number(userId); // 122 (7617) s. removeGuest
    if(!(Number.isSafeInteger(userId) && userId > 0)) return;
    // 2813: Nur Host entscheidet, nie ueber sich selbst/den Host
    // (sonst reservierte eine Host-Annahme einen Gaesteplatz).
    if(!state.room || !isHost() || Number(userId) === Number(state.room.host_id)
       || state.decideBusy.has(Number(userId))) return;
    // 138 (9242): Schon angenommene/unsichere Annahme haelt ihren
    // Platz (s. finally) - kein zweites Decide, kein Doppelplatz.
    if(approve && state.decideApproving.has(Number(userId))){
      toast('Annahme schon gesendet – der Gästeplatz ist reserviert. Die Liste wird aktualisiert.');
      pollRoom(); return;
    }
    if(approve && guestSlotsUsed() >= MAX_PEOPLE - 1){
      toast('Alle 19 Gästeplätze sind belegt. Erst einen Gast entfernen, dann annehmen.');
      return;
    }
    // 141 (9539): Fokus-Knopf merken, BEVOR Busy ihn deaktiviert
    // (deaktiviert = Fokus faellt auf body, renderPlayers findet
    // danach nichts mehr zum Wiederherstellen).
    const focusAttr141 = ['data-approve','data-decline','data-approve-bar',
      'data-decline-bar','data-remove-guest']
      .find(a=>document.activeElement?.getAttribute?.(a) === String(userId)) || '';
    state.decideBusy.add(Number(userId));
    if(approve) state.decideApproving.add(Number(userId)); // 2712 Platz reserviert
    const decideRoomId = state.room.id, decideGen = state.roomGen; // Snapshot 70/84: Raum-/Sessionwechsel
    $$(`[data-approve="${userId}"],[data-decline="${userId}"],[data-approve-bar="${userId}"],[data-decline-bar="${userId}"],[data-remove-guest="${userId}"]`)
      .forEach(b=>setBusy(b,true));
    let decideOutcome138 = 'no'; // ok | unsure | no (sicheres Nein)
    try{
      const decideData = await api('/live/guest/decide',{method:'POST',body:{room_id:decideRoomId,user_id:userId,approve}});
      if(echoBad(decideData)) throw Object.assign(new Error('Entscheidung nicht bestätigt. Die Liste wird aktualisiert.'),{code:'unconfirmed'}); // 4117/4118 + 138 Ausgang unsicher, nicht sicher Nein
      decideOutcome138 = 'ok';
      // 138 (9242): Kamera-Start nicht versprechen (keine Kamera/
      // abgelehnt/Hintergrund moeglich) - Platz ist reserviert.
      if(sameSession(decideRoomId,decideGen)) toast(approve ? 'Gast angenommen. Der Platz ist reserviert – die Person kann jetzt Kamera/Mikro starten.'
        : kind === 'remove' ? 'Gast entfernt. Die Person ist jetzt Zuschauer.'
        : 'Gast-Anfrage abgelehnt.');
    }catch(e){
      if(isUnsure(e)) decideOutcome138 = 'unsure';
      if(sameSession(decideRoomId,decideGen)) toast(isUnsure(e)
        ? 'Nicht sicher, ob die Entscheidung angekommen ist. Die Liste wird aktualisiert.'
        : e.message);
    }
    finally{
      // 2813: Antwort aus altem Live darf Reservierung/Busy einer
      // neuen Entscheidung (gleiche Person, neues Live) nicht loeschen.
      if(!state.room || sameSession(decideRoomId,decideGen)){ // Snapshot 84: Alt-Entscheidung loescht neue Reservierung nicht
        state.decideBusy.delete(Number(userId));
        // 138 (9242): Server zaehlt approved als belegten Platz,
        // auch bevor die Person als Gast in participants steht.
        // Reservierung deshalb nach ok/unsicher behalten (sonst
        // zeigte die App freie Plaetze und der Host ueberbuchte,
        // bis der Server 409 meldet). Sicheres Nein, Ablehnen
        // und Entfernen geben den Platz frei. Ist die Person
        // erst Gast, zaehlt guestSlotsUsed sie nicht doppelt.
        if(!(approve && decideOutcome138 !== 'no'))
          state.decideApproving.delete(Number(userId));
        state.playersSig = ''; if(state.room) renderPlayers();
        // 141 (9539): Tastatur/Screenreader behaelt den Platz:
        // gleicher Knopf, sonst naechste Anfrage, sonst Chip/Kopf.
        // Nur wenn der Fokus wirklich auf dem Knopf war (kein
        // Fokus-Klau nach Maus-/Touch-Tipp ohne Fokus).
        if(focusAttr141 && sameSession(decideRoomId,decideGen)
           && (!document.activeElement || document.activeElement === document.body)){
          const again141 = document.querySelector('[' + focusAttr141 + '="' + userId + '"]:not(:disabled)')
            || document.querySelector('#guestRequests [data-approve]:not(:disabled),#guestReqBar [data-approve-bar]:not(:disabled)')
            || (!els.guestReqChip.hidden ? els.guestReqChip : null)
            || $('#playersHeading');
          again141?.focus?.({preventScroll:true});
        }
      }
      if(sameSession(decideRoomId,decideGen)) pollRoom(); // Snapshot 84
    }
  }

  function seasonalHeart(){
    const now = new Date(new Date().toLocaleString('en-US',{timeZone:'Europe/Berlin'}));
    const m = now.getMonth() + 1, d = now.getDate();
    if(m === 12 && d >= 24 && d <= 26) return '🎄';
    if((m === 12 && d === 31) || (m === 1 && d === 1)) return '🎆';
    if(m === 2 && d === 14) return '💘';
    if(m === 10 && d === 31) return '🎃';
    if(m >= 3 && m <= 5) return '🌸';
    if(m >= 6 && m <= 8) return '☀️';
    if(m >= 9 && m <= 11) return '🍂';
    return '❄️';
  }
  function flyHeart(x,y){
    // 108 (6211): Ein Herz fliegt allein (1,2 s = volle Flugdauer
    // in live.css), erst dann das naechste. Max. 3 wartend.
    const roomId = state.room?.id, gen = state.roomGen;
    enqueueAnim('heart',1200,()=>{
      if(!sameSession(roomId,gen)) return;
      while(els.hearts.children.length >= 40) els.hearts.firstChild.remove();
      const heart = document.createElement('span');
      heart.className = 'flying-heart'; heart.textContent = seasonalHeart();
      heart.style.left = x + 'px'; heart.style.top = y + 'px';
      heart.style.setProperty('--drift',(Math.random()*90-45) + 'px');
      els.hearts.appendChild(heart); setTimeout(()=>heart.remove(),1200); // 110 (6416) exakt Queue-Ende, kein 50-ms-Ueberhang
    },{maxSame:3});
  }
  function queueLike(){
    // 130 (8425): Rueckgabe ehrlich - Herz fliegt nur, wenn es
    // auch gezaehlt wird (Host eigene / volle 20er-Batch flogen
    // vorher sichtbar, zaehlten aber nicht).
    if(!state.room) return false;
    if(isHost()){ // eigene Herzen/Battle-Punkte zaehlen nicht
      if(!state.hostHeartHint){ state.hostHeartHint = true; toast('Deine eigenen Herzen zählen nicht mit – nur die der Zuschauer.'); }
      return false;
    }
    if(state.likeQueue >= 20) return false; // Batch voll, sendet gleich
    if(!state.likeQueue) state.likeSince = Date.now();
    state.likeQueue = Math.min(20,state.likeQueue + 1);
    clearTimeout(state.likeTimer);
    const roomId = state.room?.id, likeGen = state.roomGen; // Snapshot 85: Herzen nur in diese Sitzung zaehlen/anzeigen
    const wait = state.likeQueue >= 20 ? 0 : Math.max(0,Math.min(450,1800-(Date.now()-state.likeSince)));
    state.likeTimer = setTimeout(async()=>{
      const count = state.likeQueue; state.likeQueue = 0; state.likeSince = 0;
      if(!roomId || !sameSession(roomId,likeGen) || !count) return; // Snapshot 85
      try{
        // Bewusst kein Retry bei Netzfehler: ohne serverseitige
        // Batch-Idempotenz koennte ein Retry doppelt zaehlen.
        const data = await api('/live/like',{method:'POST',body:{room_id:roomId,count}});
        if(echoBad(data) || !(Number.isSafeInteger(data.likes_count) && data.likes_count >= 0)) throw new Error('Herzen nicht bestätigt.'); // 4115 + 146 (10044) true/'7' ist kein Echo
        if(!sameSession(roomId,likeGen)) return; // Snapshot 85: Alt-Stand nicht in neue Sitzung
        state.likesShown = Math.max(state.likesShown,countOf(data.likes_count)); // 146 (10046)
        setText(els.likeCount,'♥ ' + state.likesShown.toLocaleString('de-DE'));
        setText(els.hostHearts,els.likeCount.textContent);
      }catch(e){
        if(!sameSession(roomId,likeGen)) return; // 2915 + Snapshot 85
        if(Date.now() - state.likeErrorAt > 10000){
          state.likeErrorAt = Date.now();
          toast('Herzen konnten gerade nicht gezählt werden. Verbindung prüfen.');
        }
      }
    },wait);
    return true;
  }

  function giftCardHtml(name,icon,coins,attr){
    // Host kann sich selbst nichts senden: Karten ehrlich deaktiviert
    // statt erst nach dem Tippen mit Fehler zu antworten.
    // Snapshot 79 (KI2, 3311-3320): Karten, die waehrend einer
    // laufenden Buchung neu gebaut werden (Dialog erstmals oeffnen,
    // Schnellleiste neu zeichnen), muessen deaktiviert sein wie die
    // bestehenden - sonst wirken sie sendebereit und jeder Tipp
    // endet nur im "wird schon gesendet"-Toast. Das finally in
    // sendGift gibt alle Karten danach wieder frei.
    const off = !state.room ? ' disabled aria-disabled="true" title="Geschenke gibt es nur im Live"'
      : isHost() ? ' disabled aria-disabled="true" title="Im eigenen Live kannst du dir kein Geschenk senden"'
      : state.giftSending ? ' disabled aria-disabled="true" title="Geschenk wird gerade gesendet"' : '';
    const hint = INTERACTIVE_GIFT_HINTS[giftActionKind(name)] || '';
    const premiumGift = coins >= 500; // 4219 nur Optik-Klasse
    // 138 (9246): "Premium" suggerierte Mitgliedschaft/Kauf -
    // serverseitig gibt es kein Premium-Gate, nur Coins zaehlen.
    const label140 = name + ', ' + coins.toLocaleString('de-DE') + ' Coins'
      + (hint ? ', ' + hint : premiumGift ? ', großes Geschenk, kein Premium nötig' : '');
    return `<button class="gift-card${premiumGift ? ' is-premium-gift' : ''}" type="button" data-${attr}="${esc(name)}" data-gift-label="${esc(label140)}"${off} aria-label="${esc(label140)}">
        <span class="gift-icon" aria-hidden="true">${icon}</span><strong>${esc(name)}</strong><small>${coins.toLocaleString('de-DE')} Coins</small>${hint ? `<em>${hint}</em>` : premiumGift ? '<em>⭐ Großes Geschenk</em>' : ''}
      </button>`;
  }
  function renderGiftStrip(){
    if(!els.giftStrip) return;
    // 139 (9325): Schnellleiste ist Auswahl (12), alle 71 im Dialog -
    // Screenreader hoert das, Zahl aus echtem Katalog.
    els.giftStrip.setAttribute('aria-label',
      'Geschenk-Schnellauswahl, alle ' + gifts.length + ' über den Alle-Knopf');
    els.giftStrip.innerHTML = gifts.slice(0,12).map(([name,icon,coins])=>giftCardHtml(name,icon,coins,'strip-gift')).join('');
    $$('[data-strip-gift]',els.giftStrip).forEach(b=>b.onclick=()=>onGiftTap(b.dataset.stripGift));
    const note = $('#giftPanelNote');
    if(note) note.textContent = !state.room
      ? 'Geschenke gibt es nur im Live.' // 117 (7114) Lobby ehrlich, Karten deaktiviert
      : isHost()
      ? 'Du bist Host – Geschenke bekommst du.'
      : 'Geschenke = Battle-Punkte. Coins bis 0.'; // 99 voller Stand nutzbar
  }
  function syncGiftDialogNote141(){ // 141 (9535)
    const note = els.giftDialogNote; if(!note) return;
    const txt = !state.room ? 'Geschenke gibt es nur im Live.'
      : isHost() ? 'Du bist Host – Geschenke bekommst du von Zuschauern und Gästen. An dich selbst senden geht nicht.'
      : 'Nur an Host. Coins bis 0. Ab 100: 2× tippen.';
    if(note.textContent !== txt) note.textContent = txt;
  }
  function renderGifts(force = false){
    /* 71 Karten nicht bei jedem Oeffnen neu bauen (Flackern/Scroll-
       Sprung): nur bei Raum-/Host-Wechsel oder erzwungen. */
    // 4022/4025: Sitzung in die Signatur - Rejoin ins selbe Live baut
    // die 71 Karten frisch (keine deaktivierten Karten aus dem Verlassen).
    const sig = (state.room?.id || '') + '|' + state.roomGen + '|' + isHost(); // 113 keine Filter: immer alle Geschenke
    if(!force && sig === state.giftSig && els.giftGrid.children.length){
      // 118: Sperre immer frisch (nur Live/Host/Senden), auch ohne Neuzeichnen
      $$('[data-gift],[data-strip-gift]').forEach(b=>b.disabled = !state.room || isHost() || state.giftSending);
      // 139 (9325): Alle-Zaehler auch ohne Neuzeichnen aus Katalog.
      const ab139 = $('#allGiftsBtn'); if(ab139) ab139.textContent = 'Alle ' + gifts.length;
      const hd139 = $('#giftDialogHeading');
      if(hd139) hd139.textContent = 'Geschenk senden · ' + gifts.length;
      const gc139 = $('#giftCount'); if(gc139) gc139.textContent = String(gifts.length);
      syncGiftDialogNote141(); // 141 (9535) auch ohne Neuzeichnen
      renderGiftLabels(); return; }
    state.giftSig = sig;
    const gridTop140 = els.giftGrid.scrollTop || 0; // 140 (9447) Neuzeichnen != Scroll-Sprung
    const stripLeft140 = els.giftStrip?.scrollLeft || 0;
    renderGiftStrip();
    const allBtn = $('#allGiftsBtn'); if(allBtn) allBtn.textContent = 'Alle ' + gifts.length; // 137 kurz
    const heading = $('#giftDialogHeading'); if(heading) heading.textContent = 'Geschenk senden · ' + gifts.length;
    els.giftGrid.innerHTML = gifts.map(([name,icon,coins])=>giftCardHtml(name,icon,coins,'gift')).join(''); // 113 alle 71, ohne Filter
    $$('[data-gift]',els.giftGrid).forEach(b=>b.onclick=()=>onGiftTap(b.dataset.gift));
    // Neu gezeichnete Karten (Schnellleiste -> Dialog) muessen eine
    // laufende >=100-Coins-Bestaetigung sichtbar behalten, sonst
    // sendet der naechste Tipp ohne sichtbaren Warnhinweis.
    syncGiftDialogNote141(); // 141 (9535)
    renderGiftLabels();
    if(gridTop140) els.giftGrid.scrollTop = gridTop140;
    if(stripLeft140 && els.giftStrip) els.giftStrip.scrollLeft = stripLeft140;
  }
  function ensureGiftDialogHome142(){ // 142 (9634/9631)
    // Dialog zieht ins Vollbild-Element um (syncFs), aber war er
    // beim Vollbild-Ende offen, blieb er im dann versteckten
    // Raum haengen: naechstes showModal() aus der Lobby/neuem
    // Live war unsichtbar (display:none-Vorfahre). Vor jedem
    // Oeffnen und nach dem Schliessen Heimat pruefen: Vollbild
    // = Raum, sonst App. Offener Dialog wird nie umgehaengt.
    if(!els.giftDialog || els.giftDialog.open) return;
    const inFs142 = (document.fullscreenElement
      || document.webkitFullscreenElement) === els.roomView; // 143 (9731) fremdes Vollbild != Raum ist sichtbar
    const host142 = inFs142 ? els.roomView : app;
    if(host142 && els.giftDialog.parentElement !== host142)
      host142.appendChild(els.giftDialog);
  }
  function openGiftDialog(){
    if(!state.room){ toast('Geschenke gibt es nur im Live.'); return; }
    ensureGiftDialogHome142(); // 142 (9634)
    closeGiftActionForm();
    renderGifts();
    els.giftMessage.textContent = isHost() ? 'Du bist Host – Geschenke bekommst du.' : '';
    if(!els.giftDialog.open) els.giftDialog.showModal();
    els.giftGrid.focus({preventScroll:true}); // 140 (9447) Tastatur/Screenreader startet bei den 71, nicht nur beim X
    syncBackStack(); // 71: Dialog ueber dem Geschenk-Panel
  }
  function giftCoins(name){ const g = gifts.find(x=>x[0] === name); return g ? g[2] : 0; }
  // 153/12055: Unsicherer Gift-Vorgang (Key+Angaben-Sig) persistent
  // auf diesem Geraet - Reload/App-Neustart erzeugte sonst einen
  // neuen Key und konnte doppelt abbuchen. Key enthaelt Konto-ID,
  // fremdes Konto nutzt ihn nie. Nur Key/Sig, keine Texte.
  const GIFT_PENDING_KEY153 = 'flivanto-gift-pending153';
  function giftPendingLoad153(){
    try{ const o = JSON.parse(localStorage.getItem(GIFT_PENDING_KEY153) || '{}');
      if(o && typeof o === 'object' && !Array.isArray(o))
        for(const [k,v] of Object.entries(o))
          if(v && typeof v.key === 'string' && /^[A-Za-z0-9_-]{8,100}$/.test(v.key)
             && typeof v.sig === 'string' && v.sig.length <= 2000
             && !state.giftPending[k]) state.giftPending[k] = {key:v.key,sig:v.sig};
    }catch(e){}
  }
  function giftPendingSave153(){
    try{ localStorage.setItem(GIFT_PENDING_KEY153, JSON.stringify(state.giftPending)); }catch(e){}
  }
  function giftPendingDelete153(k,obj){
    if(state.giftPending[k] === obj){ delete state.giftPending[k]; giftPendingSave153(); }
  }
  function disarmGift(){
    state.giftArm = {name:'',at:0}; clearTimeout(state.giftArmTimer);
    $$('[data-gift],[data-strip-gift]').forEach(b=>b.classList.remove('is-armed'));
    renderGiftLabels();
    // 143 (9734): Arm-Stand auch in Geschenk-Abstimmung loeschen
    if(state.room){ state.interactive.sig = ''; renderInteractive(); }
  }
  function renderGiftLabels(){
    $$('[data-gift],[data-strip-gift]').forEach(b=>{
      const name = b.dataset.gift || b.dataset.stripGift;
      const small = b.querySelector('small'); if(!small) return;
      const armed = state.giftArm.name === name && Date.now() - state.giftArm.at < 4000;
      const label120 = armed ? 'Nochmal tippen zum Senden' : giftCoins(name).toLocaleString('de-DE') + ' Coins';
      if(small.textContent !== label120) small.textContent = label120; // 120 (7420)
      b.classList.toggle('is-armed',armed);
      // 140 (9446): Bestaetigung auch fuer Screenreader, nicht nur sichtbar.
      // 141 (9535): Sperr-Grund ebenfalls ins Label (title allein
      // wird von Screenreadern oft nicht vorgelesen).
      const offWhy141 = !state.room ? ', nur im Live sendbar'
        : isHost() ? ', im eigenen Live nicht an dich selbst sendbar'
        : state.giftSending ? ', ein Geschenk wird gerade gesendet' : '';
      b.setAttribute('aria-label',(armed
        ? name + ', ' + giftCoins(name).toLocaleString('de-DE') + ' Coins, nochmal tippen zum Senden'
        : (b.dataset.giftLabel || name)) + offWhy141);
    });
  }
  async function sendGift(name,opts = {}){
    if(!state.room){ toast('Geschenke gibt es nur im Live.'); return false; }
    if(state.giftSending){ toast('Geschenk wird schon gesendet …'); return false; }
    if(isHost()){ els.giftMessage.textContent = 'Du kannst dir im eigenen Live kein Geschenk senden.'; toast('Im eigenen Live kannst du dir kein Geschenk senden.'); return false; }
    const coins = giftCoins(name);
    if(!coins){ toast('Dieses Geschenk gibt es nicht im Live-Katalog.'); return false; }
    // opts.confirmed: Das Aktions-Formular zeigt Preis + Sende-Knopf,
    // das ist die ausdrueckliche Bestaetigung statt Doppel-Tippen.
    if(!opts.confirmed && coins >= 100 && !(state.giftArm.name === name && Date.now() - state.giftArm.at < 4000)){
      state.giftArm = {name,at:Date.now()}; renderGiftLabels();
      state.interactive.sig = ''; renderInteractive(); // 143 (9734) Poll-Knopf zeigt Bestaetigung
      clearTimeout(state.giftArmTimer);
      const armAt120 = state.giftArm.at, armRoom120 = state.room.id, armGen120 = state.roomGen;
      state.giftArmTimer = setTimeout(()=>{ // 120 (7416): Alt-Timer entwaffnet keine neue Bestaetigung
        if(sameSession(armRoom120,armGen120) && state.giftArm.at === armAt120) disarmGift();
      },4000);
      const msg = name + ' kostet ' + coins.toLocaleString('de-DE') + ' Coins. Nochmal tippen zum Senden.';
      els.giftMessage.textContent = safeErrorText(msg); toast(msg);
      return false; // 114 (6813): Bestaetigung abwarten, NICHT sofort senden
    }
    disarmGift();
    // Optionale Effekt-Eingaben (poll_question/poll_options/question/
    // song) gehen direkt mit dem Geschenk an den Server, der den
    // Effekt atomar mit der Buchung erzeugt. Kein zweiter Aufruf.
    const effectFields = (opts.effectFields && typeof opts.effectFields === 'object')
      ? opts.effectFields : {};
    // 145 (9943): Schluessel-Reihenfolge ist keine andere Angabe -
    // stabil sortiert, sonst blockierte derselbe Retry als
    // "geaendert" und der unsichere Vorgang blieb ungeklaert.
    const stable145 = v => Array.isArray(v) ? v.map(stable145)
      : v && typeof v === 'object'
        ? Object.fromEntries(Object.keys(v).sort().map(k=>[k,stable145(v[k])])) : v;
    const fieldsSig = JSON.stringify(stable145(effectFields));
    const giftRoomId = state.room.id, giftGen = state.roomGen; // Snapshot 84: Session, nicht nur Raum-ID
    // 145 (9948): Pending gehoert zum Konto - Konto-Wechsel im
    // selben Tab darf fremden Idempotency-Key nie wiederverwenden.
    const pendingKey = (Number(state.me?.user_id) || 0) + '|' + giftRoomId + '|' + name;
    giftPendingLoad153(); // 153/12055 Reload-Race
    const pending = state.giftPending[pendingKey];
    if(pending && pending.sig !== fieldsSig){
      // Ausgang des ersten Versuchs ist unsicher (Netzfehler /
      // gift_in_progress). Mit geaenderten Angaben wuerde der Server
      // entweder 409 melden (gleicher Key) oder doppelt abbuchen
      // (neuer Key). Ehrlich blockieren statt raten: erst denselben
      // Vorgang mit den urspruenglichen Angaben klaeren.
      const msg = 'Der erste Sende-Versuch ist noch nicht sicher geklärt. '
        + 'Sende bitte zuerst mit denselben Angaben erneut – so wird nichts doppelt abgebucht.';
      els.giftMessage.textContent = safeErrorText(msg); toast(msg);
      return false; // 114 (6813): geaenderte Angaben nie mit altem Key senden
    }
    const key = pending?.key
      || 'live-' + Date.now() + '-' + (globalThis.crypto?.randomUUID
        ? globalThis.crypto.randomUUID().replace(/-/g,'').slice(0,24)
        : Math.random().toString(36).slice(2,14)); // 145 (9948) Kollision = fremdes Duplicate
    const pendingObj = {key,sig:fieldsSig}; state.giftPending[pendingKey] = pendingObj; giftPendingSave153(); // 2911+153/12055
    // 141 (9534): Fokus-Quelle merken - Deaktivieren aller Karten
    // wirft Tastatur/Screenreader sonst auf body (71er-Grid weg).
    const focusGift141 = document.activeElement?.dataset?.gift
      ? '[data-gift="' + escAttr141(document.activeElement.dataset.gift) + '"]'
      : document.activeElement?.dataset?.stripGift
      ? '[data-strip-gift="' + escAttr141(document.activeElement.dataset.stripGift) + '"]' : '';
    state.giftSending = true;
    $$('[data-gift],[data-strip-gift]').forEach(b=>b.disabled = true);
    renderGiftLabels(); // 141 Sperr-Grund sofort im Label
    let sent = false;
    try{
      const data = await api('/live/gifts/send',{method:'POST',
        body:{...effectFields,room_id:giftRoomId,gift_name:name,idempotency_key:key}}); // 2719 feste Felder gewinnen
      // Snapshot 87 (4114): Nur echtes Server-Echo ist Erfolg -
      // gleiches Geschenk, gleicher Preis, Buchungs-ID. Widerspruch/
      // Fremd-Echo: Idempotency-Key behalten (Retry bucht nie doppelt,
      // Wallet bleibt sicher), ehrlich melden statt "gesendet".
      if(echoBad(data) || data.gift_name !== name || data.coins !== coins
        || !(Number.isSafeInteger(data.gift_event_id) && data.gift_event_id > 0)){ // 146 (10044) striktes Echo
        const msg = 'Nicht sicher, ob das Geschenk angekommen ist. Tippe dasselbe Geschenk mit denselben Angaben erneut – es wird nicht doppelt abgebucht.';
        if(sameSession(giftRoomId,giftGen)) els.giftMessage.textContent = safeErrorText(msg); // 109 (6311)
        toast(msg); return false;
      }
      // 2911: Nur eigenen Vorgang loeschen – bei Rejoin ins selbe Live
      // kann ein zweites Senden denselben Key nutzen; dessen unsicherer
      // Ausgang braucht den Key weiter gegen Doppelabbuchung (Wallet).
      giftPendingDelete153(pendingKey,pendingObj); // 153/12055 auch persistent weg
      sent = data;
      // Raumwechsel waehrend des Sendens: Buchung ist echt (Toast),
      // aber Effekt/Sheet/Message duerfen nicht im neuen Raum landen.
      const sameRoom = sameSession(giftRoomId,giftGen); // Snapshot 84
      // Snapshot 70 (KI2, 2413): Fehlt coins in der Antwort, den
      // echten Katalogpreis zeigen statt „undefined Coins“.
      const shownCoins = coins; // 146 (10044) Echo oben strikt geprueft = Katalogpreis
      if(sameRoom) els.giftMessage.textContent = data.duplicate
        ? `${name} war schon gesendet · ${shownCoins.toLocaleString('de-DE')} Coins, nicht doppelt abgebucht`
        : `${name} gesendet · ${shownCoins.toLocaleString('de-DE')} Coins`;
      toast('🎁 ' + name + ' gesendet');
      if(!sameRoom) return sent;
      pollRoom();
      // Interaktives Geschenk: Server-Effekt aus der Antwort anzeigen
      // (data.effect). Niemals zusaetzlich per /live/poll/create oder
      // /live/question erzeugen – das waere eine Doppelung.
      afterInteractiveGiftSent(name,data);
    }catch(e){
      // Key nur loeschen, wenn der Server sicher nichts gebucht hat
      // (400/402/403). Bei Netzfehler und gift_in_progress bleibt er:
      // Retry mit demselben Key + denselben Angaben, keine Doppel-
      // abbuchung und kein zweiter Effekt (Gluecksrad dreht nicht neu).
      // Snapshot 68 (KI2, Wallet): Nur ein sicherer Server-Nein-
      // Bescheid (400/401/402/403/404/422 = nichts gebucht) darf den
      // Idempotency-Key loeschen. 5xx/408/429/unbekannt koennte schon
      // gebucht sein – Key behalten, Retry bucht nie doppelt ab.
      const unsure = e.code === 'network' || e.code === 'gift_in_progress'
        || e.code === 'idempotency_conflict'
        || ![400,401,402,403,404,410,422].includes(Number(e.status)); // 124 (7812) 410 sicher nichts gebucht
      if(!unsure) giftPendingDelete153(pendingKey,pendingObj); // 2911+153/12055
      // 99 Wallet: Kompletter Stand nutzbar, darf 0 werden, nie
      // negativ, kein Auto-Auffuellen. Bei 402 immer eigener
      // sauberer Text statt Server-Wortlaut.
      const notEnough = Number(e.status) === 402
        || /insufficient|nicht genug|zu wenig/i.test(String(e.code || '') + ' ' + String(e.message || ''));
      const msg = Number(e.status) === 429
        ? 'Zu viele Aktionen gerade. Warte kurz und tippe dann dasselbe Geschenk mit denselben Angaben erneut – es wird nicht doppelt abgebucht.' // 153/12056 429 = nicht gebucht, Key bleibt
        : e.code === 'idempotency_conflict'
          ? 'Dieser Sende-Vorgang widerspricht einem früheren Versuch. Es wurde nichts erneut abgebucht – bitte nicht mit anderen Angaben weiterprobieren, sondern den Support fragen.'
        : (e.code === 'network' || (unsure && e.code !== 'gift_in_progress'))
        ? 'Nicht sicher, ob das Geschenk angekommen ist. Tippe dasselbe Geschenk mit denselben Angaben erneut – es wird nicht doppelt abgebucht.'
        : e.code === 'gift_in_progress'
          ? 'Dieses Geschenk wird gerade gebucht. Tippe gleich mit denselben Angaben erneut – es wird nicht doppelt abgebucht.'
          : notEnough
            ? 'Nicht genug Coins für dieses Geschenk (' + coins.toLocaleString('de-DE') + ' Coins). Dein kompletter Stand ist nutzbar und darf bis 0 gehen – es wurde nichts abgebucht.'
            : e.message;
      if(sameSession(giftRoomId,giftGen)) els.giftMessage.textContent = safeErrorText(msg); // 109 (6311) // Snapshot 84
      toast(msg);
    }
    finally{
      // 2814: Altes Senden darf neue Buchung im neuen Live nicht
      // entsperren (Doppel-Tipp) und deren Karten nicht freigeben.
      if(!state.room || sameSession(giftRoomId,giftGen)){ // Snapshot 84: Alt-Buchung entsperrt neue nicht
        state.giftSending = false;
        $$('[data-gift],[data-strip-gift]').forEach(b=>b.disabled = isHost() || !state.room);
        renderGifts(); // Snapshot 85: Signatur/Sperre ehrlich neu
        if(state.room) renderInteractive(); // Snapshot 81: Poll-Geschenk-Knoepfe sofort freigeben
        // 141 (9534): Fokus zurueck auf dieselbe Karte, wenn er
        // durchs Deaktivieren verloren ging und sie sichtbar ist
        // (Dialog offen bzw. Schnellleiste im offenen Sheet).
        if(focusGift141 && sameSession(giftRoomId,giftGen)
           && (!document.activeElement || document.activeElement === document.body
               || document.activeElement === els.giftDialog)){
          const card141 = document.querySelector(focusGift141);
          if(card141 && !card141.disabled && card141.getClientRects().length)
            card141.focus({preventScroll:true});
        }
      }
    }
    return sent;
  }

  /* ===== Interaktive Live-Geschenke (Snapshot 44, Integration) =====
     Der Server erzeugt den Effekt atomar mit der Buchung
     (live_gift_effects): Eingaben gehen als optionale Felder
     poll_question/poll_options/question/song direkt mit
     POST /live/gifts/send raus, Antwort + Raum-Poll liefern
     effect bzw. room.gift_effects / room.song_queue / room.poll /
     room.questions. Das Frontend erzeugt NIE zusaetzlich eine
     Abstimmung/Frage per /live/poll/create oder /live/question,
     wenn ein Backend-Effekt da ist (keine Doppelung, kein Host-
     Auto-Start aus Chat-Nachrichten, kein zweites Gluecksrad-
     Drehen: das Server-Ergebnis wird nur angezeigt).
     /live/poll/create bleibt nur fuer die eigene Umfrage des Hosts,
     /live/question/answer nur zum Beantworten. Host/Mod erledigt
     Song/Musikwunsch/Gluecksrad/Umfrage per
     POST /live/gifts/effects/complete. Keine Fake-Daten: Zaehler,
     Queue und Ergebnis kommen immer vom Server. */
  const INTERACTIVE_GIFT_HINTS = {
    vote:'🗳️ startet Abstimmung', question:'❓ Frage stellen',
    poll:'📊 eigene Umfrage', wheel:'🎡 Glücksrad-Ergebnis', song:'🎵 Song-Wunsch'
  };
  function giftActionKind(name){
    if(name === 'Abstimmung Herz oder Feuer') return 'vote';
    if(name === 'Frage an den Host') return 'question';
    if(name === 'Umfrage starten') return 'poll';
    if(name === 'Glücksrad') return 'wheel';
    if(name === 'Musikwunsch' || String(name || '').startsWith('Song: ')) return 'song';
    return null;
  }
  function canModerate(){ return isHost() || state.room?.is_moderator === true; } // 146 strikt, 'false' ist kein Mod
  function forceOpenSheet(sel){
    const el = $(sel); if(!el) return;
    // Snapshot 78 (KI2, 3211-3220): Auto-Panel (Gluecksrad/Song/
    // Frage per Poll, Geschenk-Aktion) liegt ueber dem Werkzeug-
    // Menue (Panel z30, Dock z20) - Menue wie bei openSheet
    // schliessen, sonst schloss Handy-Zurueck zuerst das verdeckte
    // Menue (sichtbar passierte nichts) statt genau eine sichtbare
    // Ebene. Emoji bleibt: es liegt unter dem Panel, die
    // Ebenen-Reihenfolge (emoji vor panel) stimmt dafuer schon.
    if(els.toolsMenu) els.toolsMenu.hidden = true;
    els.toolsBtn?.setAttribute('aria-expanded','false');
    $$('.panel.sheet-open').forEach(x=>{ if(x !== el) x.classList.remove('sheet-open'); });
    el.classList.add('sheet-open');
    syncBackStack(); // 71: auch automatisch geoeffnetes Panel ist eine Ebene
  }
  function effectType(e){ return e?.effect_type || e?.type || ''; }
  function effectSenderName(e){
    const n = typeof e?.sender?.display_name === 'string' && e.sender.display_name.trim() ? e.sender.display_name
      : typeof e?.sender?.username === 'string' && e.sender.username.trim() ? e.sender.username : '';
    return (n || 'Jemand').slice(0,80); // 102 nie [object Object]
  }
  function songQueueTitle(e){
    const p = e?.payload && typeof e.payload === 'object' ? e.payload : {};
    const t = [p.title,p.wish,p.song,e?.gift_name].find(v=>typeof v === 'string' && v.trim());
    return (t || 'Song-Wunsch').slice(0,160); // 102 nie [object Object]/Riesen-Titel
  }
  // Server-Effekte aus dem Raum-Poll; der gerade gesendete Effekt
  // (Antwort von gifts/send) wird bis zum naechsten Poll mitgefuehrt,
  // damit Sender Ergebnis/Queue sofort sieht. Raum-Version gewinnt,
  // danach wird lastEffect verworfen (kein Wiederauferstehen alter
  // Effekte, wenn sie aus den letzten 20 fallen).
  function roomGiftEffects(){
    const list = (Array.isArray(state.room?.gift_effects) ? state.room.gift_effects : [])
      .filter(e=>e && typeof e === 'object'); // 122 (7615)
    const ia = state.interactive, last = ia.lastEffect;
    if(!last) return list;
    if(list.some(e=>String(e.id) === String(last.id))){
      ia.lastEffect = null; return list;
    }
    if(Date.now() - ia.lastEffectAt > 60000){ ia.lastEffect = null; return list; }
    return [last,...list];
  }
  function roomSongQueue(effects){
    // Massgeblich ist room.song_queue (aelteste zuerst). Nur falls
    // das Feld fehlt (alter Server), aus den Server-Effekten ableiten.
    let queue = Array.isArray(state.room?.song_queue)
      ? state.room.song_queue.filter(e=>e && typeof e === 'object') // 122 (7615)
      : effects.filter(e=>['song','music_request'].includes(effectType(e))
          && e.status === 'queued').slice().reverse();
    const last = state.interactive.lastEffect;
    if(last && ['song','music_request'].includes(effectType(last))
       && last.status === 'queued'
       && !queue.some(e=>String(e.id) === String(last.id)))
      queue.push(last); // frisch gesendet = hinten in der Warteschlange
    return queue;
  }
  function onGiftTap(name){
    if(state.giftSending){ toast('Geschenk wird schon gesendet …'); return; } // 2814 kein Formular ueber laufender Buchung
    // 2713: Geschenke nur im Live, nur aus dem 71er-Katalog, nie an
    // sich selbst – auch ueber Abstimmungs-/Strip-Knoepfe direkt.
    if(!state.room){ toast('Geschenke gibt es nur im Live.'); return; }
    if(isHost()){ toast('Im eigenen Live kannst du dir kein Geschenk senden.'); return; }
    if(!giftCoins(name)){ toast('Dieses Geschenk gibt es nicht im Live-Katalog.'); return; }
    const kind = giftActionKind(name);
    if(kind === 'question' || kind === 'poll' || kind === 'song'){
      openGiftActionForm(name);
      return;
    }
    sendGift(name);
  }
  function afterInteractiveGiftSent(name,data){
    const kind = giftActionKind(name);
    if(!kind) return;
    const effect = data?.effect || null;
    const ia = state.interactive;
    if(effect){
      ia.lastEffect = effect; ia.lastEffectAt = Date.now();
      if(effect.id !== undefined) ia.seenEffects.add(String(effect.id));
      if(effect.poll_id) ia.seenPoll = effect.poll_id;
      if(effect.question_id) ia.seenQuestions.add(effect.question_id);
    }
    if(els.giftDialog.open) els.giftDialog.close();
    closeGiftActionForm();
    ia.sig = '';
    forceOpenSheet('#interactivePanel');
    if(!effect){
      // Ehrlich: Geschenk ist gebucht, aber der Server hat keine
      // Aktion zurueckgemeldet. Nichts selbst nachtraeglich erzeugen
      // (koennte doppeln), nur anzeigen, wo man nachschauen kann.
      toast('🎁 ' + name + ' gesendet, aber der Server hat keine Aktion '
        + 'zurückgemeldet. Schau ins Aktions-Panel und in den Chat.');
    }else if(kind === 'vote' || kind === 'poll'){
      toast(kind === 'vote' ? '🗳️ Abstimmung läuft – gleich hier abstimmen!'
        : '📊 Deine Umfrage läuft – alle stimmen hier ab!');
    }else if(kind === 'wheel'){
      const result = effect.payload?.result;
      toast(result ? '🎡 Glücksrad-Ergebnis: ' + result + '!'
        : '🎡 Glücksrad gesendet – Ergebnis steht im Aktions-Panel.');
    }else if(kind === 'song'){
      toast('🎵 In der Song-Warteschlange: ' + songQueueTitle(effect));
    }else if(kind === 'question'){
      toast('❓ Frage gesendet – der Host antwortet im Aktions-Panel.');
    }
    renderInteractive();
  }
  function closeGiftActionForm(){
    const wasForm141 = state.interactive.formGift; // 141 (9534)
    state.interactive.formGift = '';
    if(els.giftAction) els.giftAction.hidden = true;
    if(els.giftGrid) els.giftGrid.hidden = false;
    if(els.giftDialogNote) els.giftDialogNote.hidden = false;
    syncBackStack(); // 71: Formular-Ebene weg, Dialog bleibt
    // 141 (9534): Nur bei offenem Dialog (Abbrechen/Escape/Host-
    // Wechsel) Fokus auf die Karte zurueck; Raumwechsel/Erfolg
    // (Dialog schon zu) klaut keinen Fokus.
    if(wasForm141 && els.giftDialog?.open){
      const card141 = document.querySelector('[data-gift="' + escAttr141(wasForm141) + '"]');
      (card141 && !card141.disabled ? card141 : els.giftGrid)?.focus?.({preventScroll:true});
    }
  }
  function openGiftActionForm(name){
    if(!state.room){ toast('Geschenke gibt es nur im Live.'); return; }
    if(isHost()){ toast('Im eigenen Live kannst du dir kein Geschenk senden.'); return; } // Snapshot 69 (2313)
    if(!giftCoins(name)){ toast('Dieses Geschenk gibt es nicht im Live-Katalog.'); return; } // 117 (7114) kein Formular fuer Fremd-Geschenk
    const kind = giftActionKind(name), coins = giftCoins(name).toLocaleString('de-DE');
    state.interactive.formGift = name;
    if(!els.giftDialog.open){ ensureGiftDialogHome142(); // 142 (9634)
      renderGifts(); els.giftDialog.showModal(); }
    syncBackStack(); // 71: Aktionsformular = oberste Ebene
    els.giftGrid.hidden = true;
    if(els.giftDialogNote) els.giftDialogNote.hidden = true;
    els.giftAction.hidden = false;
    els.giftActionError.textContent = '';
    els.giftMessage.textContent = '';
    let fields = '';
    if(kind === 'question'){
      els.giftActionTitle.textContent = '❓ Frage an den Host';
      els.giftActionNote.textContent = 'Deine Frage erscheint sofort im Aktions-Panel, der Host antwortet dort. Erst wenn du sendest, werden ' + coins + ' Coins abgebucht. Dein kompletter Coin-Stand ist nutzbar und darf bis 0 gehen.';
      fields = '<textarea name="text" maxlength="300" required placeholder="Deine Frage an den Host …" aria-label="Deine Frage an den Host"></textarea>';
    }else if(kind === 'poll'){
      els.giftActionTitle.textContent = '📊 Deine Umfrage';
      els.giftActionNote.textContent = 'Deine Umfrage startet sofort im Live, alle stimmen im Aktions-Panel ab. Erst wenn du sendest, werden ' + coins + ' Coins abgebucht. Dein kompletter Coin-Stand ist nutzbar und darf bis 0 gehen.';
      fields = '<input name="question" maxlength="120" required placeholder="Umfrage-Frage" aria-label="Umfrage-Frage">'
        + '<input name="opt1" maxlength="40" required placeholder="Antwort 1" aria-label="Antwort 1">'
        + '<input name="opt2" maxlength="40" required placeholder="Antwort 2" aria-label="Antwort 2">'
        + '<input name="opt3" maxlength="40" placeholder="Antwort 3 (optional)" aria-label="Antwort 3 optional">'
        + '<input name="opt4" maxlength="40" placeholder="Antwort 4 (optional)" aria-label="Antwort 4 optional">';
    }else{
      const isWish = name === 'Musikwunsch';
      els.giftActionTitle.textContent = isWish ? '🎶 Musikwunsch' : '🎵 ' + name.slice('Song: '.length);
      els.giftActionNote.textContent = (isWish
        ? 'Dein Musikwunsch landet in der Song-Warteschlange des Hosts, er markiert ihn als erledigt.'
        : 'Dieser Song landet in der Song-Warteschlange des Hosts, er markiert ihn als erledigt.')
        + ' Erst wenn du sendest, werden ' + coins + ' Coins abgebucht. Dein kompletter Coin-Stand ist nutzbar und darf bis 0 gehen.';
      // Kein Gruss-Feld beim Song: Der Server speichert nur den
      // Songtitel aus dem Geschenknamen, ein Gruss kaeme nie an.
      fields = isWish
        ? '<input name="wish" maxlength="120" required placeholder="Songtitel oder Künstler" aria-label="Songtitel oder Künstler">'
        : '';
    }
    els.giftActionForm.innerHTML = fields
      + '<div class="gift-action-buttons">'
      + '<button class="primary compact" type="submit">Senden · ' + coins + ' Coins</button>'
      + '<button class="secondary compact" type="button" data-gift-action-cancel>Abbrechen</button></div>';
    (els.giftActionForm.querySelector('textarea,input')
      || els.giftActionForm.querySelector('[type="submit"]'))?.focus({preventScroll:true});
  }
  async function submitGiftAction(){
    const name = state.interactive.formGift;
    if(!name || state.interactive.busy) return;
    if(!state.room || isHost()){ // 117 (7114) nur im Live, nie an sich selbst
      closeGiftActionForm();
      toast(!state.room ? 'Geschenke gibt es nur im Live.'
        : 'Im eigenen Live kannst du dir kein Geschenk senden.');
      return;
    }
    const kind = giftActionKind(name);
    const val = n => (els.giftActionForm.querySelector('[name="' + n + '"]')?.value || '').trim();
    // Eingaben als optionale Felder direkt beim Geschenk-Senden
    // mitgeben; der Server erzeugt daraus atomar den Effekt.
    // Validierung hier nur als ehrliche Vorab-Meldung (nichts
    // abgebucht), der Server prueft verbindlich (400 = nichts gebucht).
    let effectFields = {};
    if(kind === 'question'){
      if(!val('text')){ els.giftActionError.textContent = 'Bitte erst deine Frage eintragen.'; return; }
      effectFields = {question:val('text')};
    }else if(kind === 'poll'){
      const q = val('question'), opts = [val('opt1'),val('opt2'),val('opt3'),val('opt4')].filter(Boolean);
      if(q.length < 3 || opts.length < 2){
        els.giftActionError.textContent = 'Frage (mindestens 3 Zeichen) und mindestens 2 Antworten nötig.'; return;
      }
      if(new Set(opts.map(o=>o.toLocaleLowerCase('de-DE'))).size !== opts.length){
        els.giftActionError.textContent = 'Die Antworten müssen verschieden sein.'; return;
      }
      effectFields = {poll_question:q,poll_options:opts};
    }else if(name === 'Musikwunsch'){
      if(!val('wish')){ els.giftActionError.textContent = 'Bitte Songtitel oder Künstler eintragen.'; return; }
      effectFields = {song:val('wish')};
    }else{
      effectFields = {song:name.slice('Song: '.length)};
    }
    const ia0 = state.interactive; state.interactive.busy = 'gift-action';
    const submitBtn = els.giftActionForm.querySelector('[type="submit"]');
    const cancelBtn = els.giftActionForm.querySelector('[data-gift-action-cancel]');
    setBusy(submitBtn,true); setBusy(cancelBtn,true);
    els.giftActionError.textContent = '';
    try{
      const sent = await sendGift(name,{confirmed:true,effectFields});
      if(!sent){
        // Formular + Eingaben bleiben stehen; Fehlertext kommt vom
        // Server (z. B. 400/402/403 = nichts abgebucht, nichts
        // gestartet; Netzfehler = mit denselben Angaben erneut).
        els.giftActionError.textContent = els.giftMessage.textContent
          || 'Geschenk konnte nicht gesendet werden.';
        return;
      }
      // Erfolg: afterInteractiveGiftSent hat Dialog/Formular schon
      // geschlossen und das Aktions-Panel mit dem Server-Effekt
      // geoeffnet. Kein zweiter Aufruf fuer den Inhalt.
    }finally{
      if(state.interactive === ia0){ // 2814 nicht Busy des neuen Lives loeschen
        state.interactive.busy = '';
        setBusy(submitBtn,false); setBusy(cancelBtn,false);
        state.interactive.sig = ''; renderInteractive();
        // 141 (9534): Fehler = Formular bleibt, Fokus zurueck auf
        // Senden (war deaktiviert), Eingaben bleiben stehen.
        if(state.interactive.formGift && els.giftDialog?.open
           && (!document.activeElement || document.activeElement === document.body))
          submitBtn?.focus?.({preventScroll:true});
      }
    }
  }
  // Nur fuer die eigene Umfrage des Hosts (kein Geschenk): Geschenk-
  // Umfragen/Abstimmungen erzeugt ausschliesslich der Server.
  async function createPoll(question,options){
    // Snapshot 70 (KI2, 2418): Eigene Umfrage nur Host, und eine
    // Antwort aus dem alten Live meldet/pollt nicht im neuen.
    if(!state.room || !isHost()) return false;
    const roomId = state.room.id, gen = state.roomGen; // Snapshot 84
    try{
      const pollData = await api('/live/poll/create',{method:'POST',body:{room_id:roomId,question,options}});
      if(echoBad(pollData) || !(Number(pollData.poll_id) > 0)) throw new Error('Umfrage nicht bestätigt.'); // 4116
      if(sameSession(roomId,gen)){ const d153=regieDraft153();
        if(d153&&d153.q===question){ const o153=ideen153Load(); delete o153.regie; ideen153Save(o153); }
        toast('📊 Umfrage läuft: ' + question); pollRoom(); }
      return sameSession(roomId,gen); // Snapshot 84: Eingaben neuer Sitzung nicht leeren
    }catch(e){
      if(sameSession(roomId,gen)) toast('Umfrage konnte nicht starten: ' + e.message);
      return false;
    }
  }
  // Host/Mod erledigt einen Server-Effekt (Song/Musikwunsch aus der
  // Queue, Gluecksrad-Ergebnis, Umfrage/Abstimmung schliessen).
  async function completeGiftEffect(effectId){
    if(!state.room || state.interactive.busy || !canModerate()) return; // Snapshot 70 (2418): nur Host/Mod
    const roomId = state.room.id, gen = state.roomGen, ia = state.interactive; // Snapshot 84
    state.interactive.busy = 'complete-' + effectId;
    state.interactive.sig = ''; renderInteractive();
    try{
      const data = await api('/live/gifts/effects/complete',{method:'POST',
        body:{room_id:roomId,effect_id:Number(effectId)}});
      if(echoBad(data) || (data.effect && Number(data.effect.id) !== Number(effectId)
        && Number(data.effect.gift_event_id) !== Number(effectId)))
        throw new Error('Erledigt nicht bestätigt.'); // 4116
      if(sameSession(roomId,gen)){
        toast(data.already_done ? '✅ War schon erledigt.' : '✅ Erledigt.');
        state.interactive.sig = ''; pollRoom();
      }
    }catch(e){
      if(sameSession(roomId,gen)) toast('Konnte nicht erledigt werden: ' + e.message);
    }finally{
      if(state.interactive === ia && sameSession(roomId,gen)){ state.interactive.busy = ''; renderInteractive(); } // Snapshot 84
    }
  }
  function questionKind(q){
    // Nur noch Anzeige alter Fragen mit Praefix (vor der Server-
    // Integration); neue Geschenk-Fragen stehen ohne Praefix in
    // room.questions. Erzeugt wird hier nichts mehr daraus.
    const body = String(q?.body || '');
    if(body.startsWith('📊 Umfrage:')) return 'poll';
    if(body.startsWith('🎵 Song-Wunsch:') || body.startsWith('🎶 Musikwunsch:')) return 'song';
    return 'question';
  }
  function questionText(q){
    return String(q?.body || '')
      .replace(/^📊 Umfrage:\s*/,'').replace(/^🎵 Song-Wunsch:\s*/,'').replace(/^🎶 Musikwunsch:\s*/,'');
  }
  async function votePoll(choice){
    const poll = state.room?.poll;
    if(poll && !Array.isArray(poll.options)) return; // 124 (7818)
    if(!poll || !state.room || state.interactive.busy) return;
    // 2713: Geschenk-Abstimmung ist keine freie Stimme – abstimmen
    // heisst das Geschenk senden (Coins zaehlen), nie poll/vote gratis.
    if(poll.kind === 'gift'){ toast('Abstimmen heißt: dieses Geschenk senden – die Coins zählen.'); return; }
    // Snapshot 70 (KI2, 2418): Nur echte Antwort-Indizes, und die
    // eigene Stimme aus dem alten Live markiert im neuen nichts.
    if(!Number.isInteger(choice) || choice < 0 || choice >= (poll.options || []).length) return;
    const roomId = state.room.id, gen = state.roomGen, ia = state.interactive; // Snapshot 84
    state.interactive.busy = 'vote';
    state.interactive.sig = ''; renderInteractive(); // Knöpfe sichtbar deaktiviert statt toter Zweit-Tipps
    try{
      const voteData = await api('/live/poll/vote',{method:'POST',body:{room_id:roomId,poll_id:poll.id,choice}});
      if(echoBad(voteData) || Number(voteData.poll_id) !== Number(poll.id) || Number(voteData.choice) !== choice) throw new Error('Stimme nicht bestätigt.'); // 4116
      if(sameSession(roomId,gen)){
        state.interactive.myVotes[poll.id] = choice;
        state.interactive.sig = '';
        toast('✅ Stimme gezählt: ' + (poll.options?.[choice] || ''));
        pollRoom();
      }
    }catch(e){ if(sameSession(roomId,gen)) toast('Stimme konnte nicht gezählt werden: ' + e.message); }
    finally{ if(state.interactive === ia && sameSession(roomId,gen)){ state.interactive.busy = ''; renderInteractive(); } } // Snapshot 84
  }
  async function answerQuestion(id,text){
    if(!state.room || !text || !canModerate()) return false; // Snapshot 70 (2418): nur Host/Mod antwortet
    const roomId = state.room.id, gen = state.roomGen; // Snapshot 84
    try{
      const ansData = await api('/live/question/answer',{method:'POST',
        body:{room_id:roomId,question_id:Number(id),answer:String(text).slice(0,300)}});
      if(echoBad(ansData)) throw new Error('Antwort nicht bestätigt.'); // 4116
      if(sameSession(roomId,gen)){ state.interactive.sig = ''; pollRoom(); }
      return sameSession(roomId,gen); // Snapshot 84: Eingabe neuer Sitzung nicht leeren
    }catch(e){
      if(sameSession(roomId,gen)) toast('Antwort konnte nicht gesendet werden: ' + e.message);
      return false;
    }
  }
  function wheelEffectHtml(e,animate){
    const p = e.payload || {};
    const segments = Array.isArray(p.segments) && p.segments.length ? p.segments : [];
    const idx = Number.isInteger(p.segment_index) ? p.segment_index : -1;
    const result = p.result || (idx >= 0 ? segments[idx] : '') || '';
    // Rad nur zur Anzeige des Server-Ergebnisses: Zielsegment steht
    // am Zeiger oben. Einmalige Dreh-Animation pro Effekt, danach
    // statisch – Ergebnis wird nie neu gezogen.
    let disc = '';
    if(segments.length && segments.length <= 24 && idx >= 0 && idx < segments.length){ // 124 (7818) Riesen-Segmente = Riesen-CSS/Freeze, Ergebnis bleibt Text
      const step = 360 / segments.length;
      const colors = ['#ff2e88','#7c3aed','#00cfff','#ffb020','#22c55e','#f43f5e','#38bdf8','#a3e635'];
      const stops = segments.map((s,i)=>
        colors[i % colors.length] + ' ' + (i * step) + 'deg ' + ((i + 1) * step) + 'deg').join(',');
      const turn = -(idx * step + step / 2);
      disc = '<div class="wheel-wrap" aria-hidden="true"><div class="wheel-pointer">▼</div>'
        + '<div class="wheel-disc' + (animate ? ' wheel-spin-once wheel-queued' : '') + '" data-wheel-id="' + esc(e.id) + '"'
        + ' style="background:conic-gradient(' + stops + ');--wheel-turn:' + turn + 'deg;transform:rotate(' + turn + 'deg)"></div></div>';
    }
    return '<div class="wheel-block"><h3>🎡 Glücksrad</h3>'
      + '<div class="wheel-row">' + disc + '<div class="wheel-info">'
      + (result
          ? '<p class="wheel-result">🎉 ' + esc(result) + '</p>'
          : '<p class="panel-note">Ergebnis steht noch nicht im Raum-Stand – gleich erneut schauen.</p>')
      + '<small>von ' + esc(effectSenderName(e)) + ' · Ergebnis vom Server</small>'
      + (segments.length
          ? '<div class="wheel-segments">' + segments.slice(0,24).map((s,i)=> // 102 Label-Liste deckeln
              '<span' + (i === idx ? ' class="is-result"' : '') + '>' + esc(typeof s === 'string' ? s.slice(0,60) : s) + '</span>').join('') + '</div>'
          : '')
      + (canModerate()
          ? '<div class="qa-actions"><button class="mini" type="button" data-effect-complete="' + esc(e.id) + '"'
            + (state.interactive.busy ? ' disabled' : '') + '>✅ Erledigt</button></div>'
          : '')
      + '</div></div></div>';
  }
  function renderInteractive(){
    if(!els.interactiveBody || !state.room) return;
    const ia = state.interactive;
    const poll = state.room.poll || null;
    const questions = (Array.isArray(state.room.questions) ? state.room.questions : [])
      .filter(q=>q && typeof q === 'object'); // 122 (7615) Null-Zeile crasht Poll nicht
    const openQs = questions.filter(q=>q.status !== 'answered');
    const effects = roomGiftEffects();
    const songQueue = roomSongQueue(effects);
    const activeWheels = effects.filter(e=>effectType(e) === 'wheel' && e.status === 'active');
    // Neue Ereignisse sichtbar machen (nicht beim ersten Raum-Stand).
    if(!ia.ready){
      ia.seenPoll = poll?.id || 0;
      questions.forEach(q=>{ ia.seenQuestions.add(q.id); if(q.status === 'answered') ia.answeredSeen.add(q.id); });
      effects.forEach(e=>{
        ia.seenEffects.add(String(e.id));
        if(effectType(e) === 'wheel') ia.wheelAnimated.add(String(e.id));
      });
    }else{
      if(poll && poll.id !== ia.seenPoll){
        ia.seenPoll = poll.id;
        toast((poll.kind === 'vote' ? '🗳️ Abstimmung läuft: '
          : poll.kind === 'gift' ? '🎁 Geschenk-Abstimmung läuft: '
          : '📊 Umfrage läuft: ') + (poll.question || ''));
        if(!els.giftDialog.open) forceOpenSheet('#interactivePanel');
      }
      // Frische Server-Effekte (aelteste zuerst): Gluecksrad-Ergebnis
      // allen zeigen, Song-Queue dem Host/Mod zeigen. Umfrage/Frage
      // melden sich ueber room.poll/room.questions (kein Doppel-Toast).
      const freshEffects = effects.filter(e=>!ia.seenEffects.has(String(e.id))).slice().reverse();
      freshEffects.forEach(e=>{
        ia.seenEffects.add(String(e.id));
        const type = effectType(e);
        if(type === 'wheel' && e.status === 'active'){
          toast('🎡 Glücksrad von ' + effectSenderName(e) + ': '
            + (e.payload?.result || 'Ergebnis im Aktions-Panel') + '!');
          if(!els.giftDialog.open) forceOpenSheet('#interactivePanel');
        }else if((type === 'song' || type === 'music_request') && e.status === 'queued'){
          toast('🎵 Song-Warteschlange: ' + songQueueTitle(e)
            + ' (von ' + effectSenderName(e) + ')');
          if(canModerate() && !els.giftDialog.open) forceOpenSheet('#interactivePanel');
        }
      });
      const newQs = openQs.filter(q=>!ia.seenQuestions.has(q.id));
      newQs.forEach(q=>ia.seenQuestions.add(q.id));
      if(newQs.length){
        const q = newQs[0], kind = questionKind(q);
        if(kind === 'song') toast('🎵 Song-Wunsch: ' + questionText(q));
        else if(kind === 'poll') toast('📊 Umfrage: ' + questionText(q));
        else if(canModerate()) toast('❓ Neue Frage von ' + nameOf(q) + ': ' + questionText(q));
        if(canModerate() && !els.giftDialog.open) forceOpenSheet('#interactivePanel');
      }
      questions.filter(q=>q.status === 'answered' && !ia.answeredSeen.has(q.id)).forEach(q=>{
        ia.answeredSeen.add(q.id);
        if(state.me?.username && q.username === state.me.username)
          toast('✅ Der Host hat geantwortet: ' + (q.answer || ''));
      });
    }
    // Kleines Symbol oben im Live, wenn etwas laeuft/offen ist.
    const chipCount = (poll ? 1 : 0) + openQs.length + songQueue.length
      + (activeWheels.length ? 1 : 0);
    if(els.interactiveChip){
      els.interactiveChip.hidden = chipCount === 0;
      els.interactiveChip.textContent = poll ? '🗳️' // 115 (6918) nur kleines Symbol
        : activeWheels.length ? '🎡'
        : songQueue.length ? '🎵 ' + songQueue.length
        : '❓ ' + chipCount;
      els.interactiveChip.setAttribute('aria-label',
        poll ? 'Abstimmung öffnen' : chipCount + ' offene Aktionen öffnen');
    }
    if(els.interactiveCount) els.interactiveCount.textContent = chipCount ? String(chipCount) : '';
    if(els.interactiveStatus) els.interactiveStatus.textContent = poll ? '🗳️ läuft'
      : songQueue.length ? '🎵 ' + songQueue.length + ' in der Queue'
      : openQs.length ? openQs.length + ' offen' : 'Bereit';
    // 102 (5614): Sig nur ueber Angezeigtes (Fragen 10, aktive/Queue-
    // Effekte 25, Song-Queue 20) + Gesamtzahlen, nicht ganze Listen.
    const sig = JSON.stringify([poll,
      questions.slice(0,10).map(q=>[q.id,q.status,q.answer,q.body,q.username,q.display_name]),questions.length,openQs.length,
      effects.filter(e=>e.status === 'active' || e.status === 'queued').slice(0,25).map(e=>[e.id,effectType(e),e.status,e.gift_name,effectSenderName(e),
        e.payload?.result,e.payload?.segment_index,Array.isArray(e.payload?.segments) ? e.payload.segments.slice(0,24) : e.payload?.segments]),effects.length,
      songQueue.slice(0,20).map(e=>[e.id,effectType(e),e.status,songQueueTitle(e),effectSenderName(e)]),songQueue.length,
      ia.lastEffect?.id || 0,isHost(),canModerate(),ia.myVotes,ia.busy,ia.ready,
      state.giftSending, // Snapshot 81: Poll-Geschenk-Knoepfe folgen der Buchung
      state.giftArm.name, // 143 (9734) >=100-Bestaetigung am Poll-Knopf sichtbar
      JSON.stringify(regieDraft153()), // 153 Regie-Entwurf zeichnet Formular neu
      !!els.interactivePanel?.classList.contains('sheet-open'),!!els.giftDialog?.open]); // Snapshot 81: Gluecksrad-Animation erst bei sichtbarem Panel, Sig-Wechsel beim Oeffnen zeichnet neu
    if(sig === ia.sig && els.interactiveBody.innerHTML) return;
    // Eingaben (Antwort/Host-Umfrage) beim Neuzeichnen behalten.
    const kept = {};
    $$('[data-keep]',els.interactiveBody).forEach(el=>{ kept[el.dataset.keep] = el.value; });
    const focusKeep = document.activeElement?.dataset?.keep;
    const focusPollGift143 = document.activeElement?.dataset?.pollGift; // 143 (9734) Neuzeichnen frisst Fokus nicht
    // Snapshot 70 (KI2, 2418): Offene Host-Umfrage bleibt offen,
    // wenn eine neue Frage/ein Effekt das Panel neu zeichnet –
    // sonst klappte sie beim Tippen zu (Fokus im geschlossenen
    // details, Eingaben unsichtbar).
    const hostPollOpen = !!els.interactiveBody.querySelector('.interactive-host-form[open]');
    ia.sig = sig;
    let html = '';
    // Gluecksrad: Server-Ergebnis anzeigen (max. 3 aktive), Animation
    // nur beim ersten Sehen dieses Effekts.
    activeWheels.slice(0,3).forEach(e=>{
      // Animation erst, wenn das Panel wirklich sichtbar ist, sonst
      // laeuft sie hinter dem Geschenk-Dialog ungesehen durch.
      // 108 (6212): Rad bleibt pausiert gerendert, bis sein Queue-
      // Schritt laeuft; Neuzeichnen waehrend des Wartens reiht es
      // nicht doppelt ein und startet es nicht vorzeitig.
      const animate = ia.ready && !ia.wheelAnimated.has(String(e.id))
        && els.interactivePanel?.classList.contains('sheet-open')
        && !els.giftDialog.open;
      html += wheelEffectHtml(e,animate);
    });
    if(poll){
      const options = (Array.isArray(poll.options) ? poll.options : []).slice(0,8); // 124 (7818) Riesen-Optionen deckeln
      const counts = (Array.isArray(poll.counts) ? poll.counts : []).slice(0,8); // 124 (7818)
      const total = counts.reduce((a,c)=>a + countOf(c),0); // 93 kein NaN-%-Balken
      const mine = ia.myVotes[poll.id];
      const pollEffect = effects.find(e=>(effectType(e) === 'poll' || effectType(e) === 'vote')
        && e.status === 'active' && String(e.poll_id) === String(poll.id));
      html += '<div class="poll-block"><h3>'
        + (poll.kind === 'gift' ? '🎁 Geschenk-Abstimmung'
          : poll.kind === 'vote' ? '🗳️ Abstimmung' : '📊 Umfrage')
        + '</h3><p><strong>' + esc(poll.question || '') + '</strong></p>'
        + (poll.kind === 'gift'
          ? '<p class="panel-note">Abstimmen heißt: dieses Geschenk senden, die Coins zählen.</p>'
          : '<p class="panel-note">Tippe auf eine Antwort. Du kannst deine Stimme ändern.</p>')
        + '<div class="poll-options">'
        + options.map((o,i)=>{
            const c = countOf(counts[i]), pct = total ? Math.round(c / total * 100) : 0; // 93
            const attr = poll.kind === 'gift'
              ? 'data-poll-gift="' + esc(o) + '"'
              : 'data-poll-choice="' + i + '"';
            const armed143 = poll.kind === 'gift' && state.giftArm.name === o
              && Date.now() - state.giftArm.at < 4000; // 143 (9734)
            return '<button class="poll-option' + (mine === i ? ' is-mine' : '')
              + (armed143 ? ' is-armed' : '') + '" type="button" ' + attr
              // Snapshot 70 (KI2, 2413): Geschenk-Abstimmung heisst
              // Geschenk senden – der Host kann sich selbst keins
              // senden, Knopf ehrlich aus statt Fehler nach dem Tipp.
              // Snapshot 81 (KI2, 3511-3520): Jede laufende Aktion
              // (nicht nur vote) und eine laufende Geschenk-Buchung
              // sperren auch neu gebaute Poll-Knoepfe - vorher aktiv
              // wirkend, Tipp stumm verworfen bzw. "wird schon gesendet".
              + (ia.busy || (poll.kind === 'gift' && (isHost() || state.giftSending)) ? ' disabled aria-busy="true"' : '') + '>'
              + '<span class="poll-bar" style="width:' + pct + '%"></span>'
              + '<span class="poll-label"><span>' + esc(o) + (mine === i ? ' ✓' : '')
              + (armed143 ? ' · Nochmal tippen zum Senden' : '') + '</span>'
              + '<span>' + c.toLocaleString('de-DE') + (poll.kind === 'gift' ? ' Coins' : '') + ' · ' + pct + '%</span></span></button>';
          }).join('')
        + '</div>'
        + (pollEffect && canModerate()
            ? '<div class="qa-actions"><button class="mini" type="button" data-effect-complete="'
              + esc(pollEffect.id) + '"' + (ia.busy ? ' disabled' : '') + '>'
              + (poll.kind === 'vote' ? '⏹️ Abstimmung schließen' : '⏹️ Umfrage schließen')
              + '</button></div>'
            : '')
        + '</div>';
    }else if(ia.lastEffect && (effectType(ia.lastEffect) === 'poll'
        || effectType(ia.lastEffect) === 'vote')){
      html += '<p class="panel-note">🗳️ Deine Aktion ist gebucht, der Raum-Stand '
        + 'mit der Abstimmung kommt gleich hier an.</p>';
    }
    if(songQueue.length){
      html += '<div class="qa-block"><h3>🎵 Song-Warteschlange</h3>'
        + songQueue.slice(0,20).map((e,i)=>{ // 102 Anzeige deckeln, Rest rueckt nach
            const type = effectType(e);
            return '<div class="qa-item"><strong>' + (i + 1) + '. '
              + (type === 'music_request' ? '🎶 ' : '🎵 ') + esc(songQueueTitle(e)) + '</strong>'
              + '<small>von ' + esc(effectSenderName(e))
              + (i === 0 ? ' · als Nächstes' : ' · wartet') + '</small>'
              + (canModerate()
                  ? '<div class="qa-actions"><button class="mini" type="button" data-effect-complete="'
                    + esc(e.id) + '"' + (ia.busy ? ' disabled' : '') + '>✅ Erledigt</button></div>'
                  : '')
              + '</div>';
          }).join('')
        + (songQueue.length > 20 ? '<p class="panel-note">+' + (songQueue.length - 20) + ' weitere in der Warteschlange – sie rücken nach.</p>' : '') // 102
        + '</div>';
    }
    if(questions.length){
      html += '<div class="qa-block"><h3>❓ Fragen an den Host</h3>'
        + questions.slice(0,10).map(q=>{
            const kind = questionKind(q);
            const icon = kind === 'poll' ? '📊' : kind === 'song' ? '🎵' : '❓';
            let actions = '';
            if(q.status !== 'answered' && canModerate()){
              actions += '<div class="qa-answer-row"><input data-keep="answer-' + esc(q.id) // 122 (7614) ID nie roh ins Attribut (XSS)
                + '" maxlength="300" placeholder="Antwort an ' + esc(nameOf(q)) + '" aria-label="Antwort">'
                + '<button class="mini" type="button" data-answer-q="' + esc(q.id) + '"' + (ia.busy ? ' disabled aria-busy="true"' : '') + '>Senden</button></div>'; // Snapshot 80 + 122 (7614)
            }
            return '<div class="qa-item"><strong>' + icon + ' ' + esc(questionText(q)) + '</strong>'
              + '<small>von ' + esc(nameOf(q)) + (q.status === 'answered' ? ' · beantwortet' : ' · offen') + '</small>'
              + (q.answer ? '<div class="qa-answer">💬 ' + esc(q.answer) + '</div>' : '')
              + actions + '</div>';
          }).join('')
        + '</div>';
    }
    if(isHost()){
      /*153/12075 PublikumsRegie-Entwurf vorbefuellen, aber nie
        getippte Eingaben (kept) ueberschreiben; Werte esc()t.*/
      const regie153 = regieDraft153();
      const pre153 = (keptKey,idx) => kept[keptKey] ? ''
        : regie153 ? ' value="' + esc(idx<0 ? regie153.q : (regie153.opts[idx]||'')) + '"' : '';
      html += '<details class="interactive-host-form"' + (hostPollOpen||regie153 ? ' open' : '') + '><summary>📊 Eigene Umfrage starten' + (regie153 ? ' (🎬 Regie-Entwurf)' : '') + '</summary><div class="host-poll-form" id="hostPollForm">'
        + '<input data-keep="hostPollQ" maxlength="120" placeholder="Umfrage-Frage" aria-label="Umfrage-Frage"' + pre153('hostPollQ',-1) + '>'
        + '<input data-keep="hostPoll1" maxlength="40" placeholder="Antwort 1" aria-label="Antwort 1"' + pre153('hostPoll1',0) + '>'
        + '<input data-keep="hostPoll2" maxlength="40" placeholder="Antwort 2" aria-label="Antwort 2"' + pre153('hostPoll2',1) + '>'
        + '<input data-keep="hostPoll3" maxlength="40" placeholder="Antwort 3 (optional)" aria-label="Antwort 3 optional"' + pre153('hostPoll3',2) + '>'
        + '<input data-keep="hostPoll4" maxlength="40" placeholder="Antwort 4 (optional)" aria-label="Antwort 4 optional"' + pre153('hostPoll4',3) + '>'
        + '<button class="primary compact" type="button" data-host-poll-start' + (ia.busy ? ' disabled aria-busy="true"' : '') + '>📊 Umfrage starten</button>' // Snapshot 80
        + '</div></details>'
        + '<p class="panel-note">Geschenk-Aktionen starten serverseitig automatisch: '
        + '🗳️📊 landen oben als Abstimmung/Umfrage, ❓ als Frage, 🎡 als Ergebnis, '
        + '🎵 in der Song-Warteschlange. Mit „Erledigt“/„Schließen“ räumst du sie ab.</p>';
    }else if(!poll && !questions.length && !songQueue.length && !activeWheels.length){
      html += '<p class="panel-note">Hier starten echte Aktionen per Geschenk: 🗳️ Abstimmung Herz oder Feuer, '
        + '❓ Frage an den Host, 📊 eigene Umfrage, 🎡 Glücksrad und 🎵 Song-Wünsche. '
        + 'Tippe oben auf 🎁 und wähle ein Geschenk mit Aktions-Hinweis.</p>';
    }
    els.interactiveBody.innerHTML = html;
    // 108 (6212): Gluecksraeder drehen strikt nacheinander aus
    // der Queue, jedes genau einmal (wheelQueued), auch wenn das
    // Panel zwischendurch neu zeichnet: der Schritt sucht die
    // aktuelle Scheibe per Effekt-ID statt tote Knoten zu halten.
    $$('.wheel-disc.wheel-queued',els.interactiveBody).forEach(disc=>{
      const wid = String(disc.dataset.wheelId || '');
      if(!wid || ia.wheelQueued.has(wid) || ia.wheelAnimated.has(wid)) return;
      ia.wheelQueued.add(wid);
      enqueueAnim('wheel',2400,()=>{
        ia.wheelQueued.delete(wid);
        const cur = $$('.wheel-disc.wheel-queued',els.interactiveBody)
          .find(x=>String(x.dataset.wheelId || '') === wid); // 122 (7614) kein Selector aus Server-ID
        // 110 (6416): Wurde das Panel waehrend des Wartens in der
        // Queue geschlossen (oder Geschenk-Dialog geoeffnet), dreht
        // das Rad nicht ungesehen durch und gilt nicht als animiert:
        // Sig leeren, beim naechsten Oeffnen reiht es sich neu ein.
        const visible110 = cur
          && els.interactivePanel?.classList.contains('sheet-open')
          && !els.giftDialog.open;
        if(!visible110){ ia.sig = ''; return; }
        ia.wheelAnimated.add(wid);
        cur.classList.remove('wheel-queued');
      },{essential:true,onReject:()=>{ // 117 (7118) Queue voll: Rad nicht fuer immer pausiert
        ia.wheelQueued.delete(wid); ia.sig = ''; renderInteractive();
      }});
    });
    $$('[data-keep]',els.interactiveBody).forEach(el=>{
      /*153/12075: leeres kept-Feld darf Regie-Vorbefuellung nicht
        bei jedem Neuzeichnen loeschen (Entwurf loeschen = Home).*/
      if(kept[el.dataset.keep] === '' && el.dataset.keep.startsWith('hostPoll')
         && el.value && regieDraft153()) return;
      if(kept[el.dataset.keep] !== undefined) el.value = kept[el.dataset.keep];
    });
    if(focusPollGift143 && (!document.activeElement
       || document.activeElement === document.body)){
      const pb143 = $$('[data-poll-gift]',els.interactiveBody)
        .find(x=>x.dataset.pollGift === focusPollGift143);
      if(pb143 && !pb143.disabled) pb143.focus({preventScroll:true});
    }
    if(focusKeep){
      const el = $$('[data-keep]',els.interactiveBody).find(x=>x.dataset.keep === focusKeep); // 122 (7614) kein Selector aus Server-ID (Crash/Injection)
      if(el){ el.focus({preventScroll:true}); el.setSelectionRange?.(el.value.length,el.value.length); }
    }
  }
  async function onInteractiveClick(e){
    const btn = e.target.closest('button');
    if(!btn || !state.room) return;
    if(btn.dataset.pollChoice !== undefined){ votePoll(Number(btn.dataset.pollChoice)); return; }
    if(btn.dataset.pollGift){ onGiftTap(btn.dataset.pollGift); return; }
    if(btn.dataset.effectComplete){ completeGiftEffect(btn.dataset.effectComplete); return; }
    if(btn.dataset.answerQ){
      if(state.interactive.busy) return; // Snapshot 80: kein Doppel-Senden bei Neuzeichnen
      const input = $$('[data-keep]',els.interactiveBody).find(x=>x.dataset.keep === 'answer-' + btn.dataset.answerQ); // 122 (7614)
      const text = (input?.value || '').trim();
      if(!text){ toast('Bitte erst eine Antwort eintragen.'); input?.focus(); return; }
      const iaA = state.interactive, roomA = state.room.id;
      iaA.busy = 'answer-' + btn.dataset.answerQ; iaA.sig = ''; renderInteractive();
      try{ if(await answerQuestion(btn.dataset.answerQ,text)){
        const again = $$('[data-keep]',els.interactiveBody).find(x=>x.dataset.keep === 'answer-' + btn.dataset.answerQ); // 122 (7614)
        if(again) again.value = '';
      } }finally{
        if(state.interactive === iaA && sameRoomId(state.room?.id,roomA)){ iaA.busy = ''; iaA.sig = ''; renderInteractive(); }
      }
      return;
    }
    if(btn.dataset.hostPollStart !== undefined){
      if(state.interactive.busy) return; // Snapshot 80: keine doppelte Umfrage bei Neuzeichnen
      const val = k => (els.interactiveBody.querySelector('[data-keep="' + k + '"]')?.value || '').trim();
      const q = val('hostPollQ'), opts = [val('hostPoll1'),val('hostPoll2'),val('hostPoll3'),val('hostPoll4')].filter(Boolean);
      if(!q || opts.length < 2){ toast('Frage und mindestens 2 Antworten nötig.'); return; }
      if(new Set(opts.map(o=>o.toLocaleLowerCase('de-DE'))).size !== opts.length){ toast('Die Antworten müssen verschieden sein.'); return; }
      const iaP = state.interactive, roomP = state.room.id;
      iaP.busy = 'host-poll'; iaP.sig = ''; renderInteractive();
      let ok = false;
      try{ ok = await createPoll(q,opts); }
      finally{
        if(state.interactive === iaP && sameRoomId(state.room?.id,roomP)){ iaP.busy = ''; iaP.sig = ''; renderInteractive(); }
      }
      if(ok) ['hostPollQ','hostPoll1','hostPoll2','hostPoll3','hostPoll4'].forEach(k=>{
        const el = els.interactiveBody.querySelector('[data-keep="' + k + '"]');
        if(el) el.value = '';
      });
    }
  }

  /* Snapshot 62 (KI2, 1611-1620): Im Live-Spiele-Menue gibt es
     genau acht Spiele: Mensch aergere dich nicht, Vier gewinnt,
     Tic-Tac-Toe, Kniffel, Mau-Mau, Domino, Memory und NEU Quiz
     (❓, 2-4 Spieler, type 'quiz' wie in der Engine, mit KI3/KI4
     ueber den Bericht abgestimmt). Alle anderen Spiele sind aus
     Auswahl/Start/Anzeige entfernt, keine Platzhalter, keine Bots
     (nur Host + Gaeste). Der Filter greift auch, falls eine alte
     games.js-Liste laedt. */
  // Snapshot 65 (KI2, 1911-1920): genau diese 8, kein neues Spiel;
  // toter Schach-/Dame-/Muehle-Code (boardHtml/legalTargets u. a.,
  // nie aufgerufen) entfernt, Alt-Staende zeigen nur 'neu gebaut'.
  const LIVE_GAME_TYPES = Object.freeze(['ludo','vier-gewinnt','tic-tac-toe','kniffel','mau-mau','domino','memory','quiz']); // 96 genau 8, kein 9. per Export
  const LIVE_GAME_TITLES = {ludo:'Mensch ärgere dich nicht','vier-gewinnt':'Vier gewinnt','tic-tac-toe':'Tic-Tac-Toe',kniffel:'Kniffel','mau-mau':'Mau-Mau',domino:'Domino',memory:'Memory',quiz:'Quiz'};
  function renderCatalog(){
    // Snapshot 68: Laeuft schon eine Lobby/Runde, darf ein Tipp auf
    // eine andere Karte sie nicht still ersetzen (Spieler weg).
    const gameBusy = ['lobby','active'].includes(state.room?.game?.status);
    // Snapshot 80 (KI2, 3411-3420): Laufende Spiel-Aktion in die
    // Signatur + Sperre - neu gebaute Karten waehrend gameBusy
    // wirkten sonst startbereit und jeder Tipp lief stumm ins Leere.
    const sig = 'ludo-vier-gewinnt-tictactoe-kniffel-mau-mau-domino-memory-quiz|' + isHost() + '|' + gameBusy + '|' + state.gameBusy
      + '|' + (state.me?.role || '') + '|' + inLiveVideo(state.me?.user_id); // 117 (7115) Rollen-/20er-Wechsel zeichnet Hinweis neu
    if(sig === state.catalogSig && els.gameCatalog.children.length) return;
    state.catalogSig = sig;
    const cardOff = isHost() && !gameBusy && !state.gameBusy ? '' : 'disabled';
    if(els.gameHint) els.gameHint.textContent = gameBusy
      ? 'Spiel läuft schon. Erst schließen, dann neu wählen.'
      : isHost()
      ? 'Spiel antippen = starten. Nur Host + Gäste spielen.'
      : state.me?.role === 'guest' && inLiveVideo(state.me?.user_id)
      ? 'Host startet, du kannst als Gast beitreten.'
      : state.me?.role === 'guest'
      ? '19 Gästeplätze voll – du siehst zu, bis Platz frei wird.' // 120 20. Gast ehrlich
      : 'Nur Host + Gäste spielen. 🙋 Gast werden, wenn Platz frei ist.'; // 117 (7115)
    // 90 (4419): Karten aus games.js (einzige Quelle), gefiltert auf
    // genau die 8 Typen in Vertrags-Reihenfolge - ein 9./fremder
    // Eintrag oder Doppelzeile wird nie gezeigt/startbar. Fehlt
    // games.js, ehrlicher Fallback mit denselben 8 Titeln.
    const catalog = (Array.isArray(window.FLIVANTO_LIVE_GAMES) ? window.FLIVANTO_LIVE_GAMES : [])
      .filter(g=>g && LIVE_GAME_TYPES.includes(g.type));
    const byType = new Map(catalog.map(g=>[g.type,g]));
    els.gameCatalog.innerHTML = LIVE_GAME_TYPES.map(type=>{
      const g = byType.get(type) || {type,title:LIVE_GAME_TITLES[type],icon:'🎮',min:2,max:type==='vier-gewinnt'||type==='tic-tac-toe'?2:4,desc:''};
      // 95: Katalogwerte nie ungeprueft anzeigen (NaN/undefined/99 Spieler).
      const maxP = type==='vier-gewinnt'||type==='tic-tac-toe' ? 2 : 4;
      const minP = Math.min(maxP,Math.max(2,Math.floor(Number(g.min)) || 2));
      const players = minP === maxP ? maxP + ' Spieler' : minP + '–' + maxP + ' Spieler';
      const cls = type === 'tic-tac-toe' ? 'tictactoe' : type;
      return `<button class="game-card game-card-${cls}" type="button" data-game="${esc(type)}" ${cardOff}>
        <span class="icon">${esc(typeof g.icon === 'string' && g.icon ? g.icon : '🎮')}</span><strong>${esc(typeof g.title === 'string' && g.title ? g.title : LIVE_GAME_TITLES[type])}</strong>
        <small>${players} · nur Multiplayer${typeof g.desc === 'string' && g.desc ? ' · ' + esc(g.desc) : ''}</small>
      </button>`;
    }).join('');
    $$('[data-game]',els.gameCatalog).forEach(b=>b.onclick=()=>startGame(b.dataset.game));
  }
  async function startGame(type){
    if(!LIVE_GAME_TYPES.includes(type)){ toast('Nur die 8 Spiele im Live.'); return; }
    if(!isHost()){ toast('Nur der Host startet ein Spiel.'); return; }
    if(['lobby','active'].includes(state.room?.game?.status)){ toast('Ein Spiel läuft schon. Erst beenden/schließen, dann ein neues wählen.'); return; }
    await gameAction('start',{type});
  }
  // 2716: Lokal gemerkte Einladungen gelten nur fuer genau diese
  // Lobby (Raum+Spieltyp); neue Lobby/Revanche = neue Zaehlung.
  function syncGameInvited(game,type){
    const key = state.room && game && game.status === 'lobby'
      ? state.room.id + '|' + (game.id ?? '') + '|' + (type || game.type || '') : '';
    if(key !== state.gameInvitedKey){ state.gameInvitedKey = key; state.gameInvited.clear(); }
    (game?.players || []).forEach(p=>state.gameInvited.delete(Number(p.user_id)));
    // Snapshot 78 (KI2, 3211-3220): Eingeladener Gast, der das Live
    // verlassen hat oder als Gast entfernt wurde (jetzt Zuschauer),
    // gibt seinen reservierten Spielplatz frei - sonst blieb der
    // Platz fuer immer belegt, der Host konnte niemanden mehr
    // einladen und eine 2er-Lobby nie starten. Nur mit echter
    // Teilnehmerliste urteilen, ohne Liste nichts wegwerfen.
    if(Array.isArray(state.room?.participants)){
      const guestIds = new Set(players().filter(p=>p.role === 'guest')
        .map(p=>Number(p.user_id))); // 116 (7014) nur Gaeste IN den 20 reservieren einen Spielplatz
      [...state.gameInvited].forEach(id=>{ if(!guestIds.has(id)) state.gameInvited.delete(id); });
    }
  }
  async function gameAction(action,extra = {}){
    if(!state.room) return;
    // 120 (7414/7417): Nur bekannte Aktionen raus - fremde/
    // kaputte data-game-action-Werte feuern keinen POST.
    if(!['start','join','begin','invite','move','roll','score','tap',
         'leave','finish','end','close','rematch'].includes(action)) return;
    const roomId = state.room.id, gameGen = state.roomGen; // Snapshot 84: Session statt nur Raum-ID
    const game = state.room.game;
    const gameType = game?.type === 'tictactoe' ? 'tic-tac-toe' : game?.type === 'maumau' ? 'mau-mau' : game?.type;
    const gameMax = ['vier-gewinnt','tic-tac-toe'].includes(gameType) ? 2 : 4;
    // 2717: Genau die 8 Live-Spiele; Alt-/Fremdtyp ist nicht spielbar.
    if(action !== 'start' && game && !LIVE_GAME_TYPES.includes(gameType)
       && !['finish','end','close'].includes(action)){
      toast('Im Live gibt es nur die 8 Spiele. Das alte Spiel erst schließen.'); return;
    }
    if(action === 'start'){
      // 2815: Auch direkt ausgeloest nur die 8 Spiele, nie eine
      // laufende Lobby/Runde still ersetzen.
      const t = extra.type === 'tictactoe' ? 'tic-tac-toe' : extra.type === 'maumau' ? 'mau-mau' : extra.type;
      if(!LIVE_GAME_TYPES.includes(t)){ toast('Nur die 8 Spiele im Live.'); return; }
      if(['lobby','active'].includes(game?.status)){ toast('Ein Spiel läuft schon. Erst beenden/schließen, dann ein neues wählen.'); return; }
    }
    if(action === 'join'){
      if(!game || game.status !== 'lobby'){ toast('Beitreten geht nur in der Spiel-Lobby.'); return; }
      if(game.is_player){ toast('Du spielst schon mit.'); return; }
      syncGameInvited(game,gameType);
      // 2815: Eingeladene Plaetze sind reserviert (ausser mein
      // eigener), Doppelzeilen zaehlen einmal – sonst stahl ein
      // uneingeladener Gast den Platz eines Eingeladenen.
      const playerIds = new Set((game.players || []).map(p=>Number(p.user_id)));
      const reserved = [...state.gameInvited].filter(id=>id !== Number(state.me?.user_id) && !playerIds.has(id)).length;
      if(playerIds.size + reserved >= gameMax){ toast('Die Spiel-Lobby ist voll (' + gameMax + ' Spieler). Du siehst zu.'); return; }
    }
    if(action === 'begin' || action === 'rematch'){
      // 117 (7115): Runde/Revanche nur mit Host+Gästen in den 20.
      // Ein Zuschauer/20. Gast in der Spielerliste (kaputter Stand)
      // startet nicht mit; ohne Teilnehmerliste wird nicht geraten.
      const gp117 = uniquePeople(game?.players || []);
      const parts125 = uniquePeople(state.room.participants || []);
      // 125 (7925): Extra-Host-Zeile zaehlt als Gast; inLiveVideo
      // gilt fuer beide Gast-Arten (kein Praezedenz-Schlupfloch).
      const guestLike125 = p => {
        const role125 = parts125.find(x=>Number(x.user_id) === Number(p.user_id))?.role;
        return (role125 === 'guest'
          || (role125 === 'host' && Number(p.user_id) !== Number(state.room.host_id)))
          && inLiveVideo(p.user_id);
      };
      if(Array.isArray(state.room.participants) && state.room.participants.length && gp117.some(p=>
          !(Number(p.user_id) === Number(state.room.host_id) || guestLike125(p)))){
        toast('Nur Host und Gäste im Video (bis 20) spielen mit. Erst die Lobby bereinigen.'); return;
      }
    }
    if(action === 'begin' || action === 'rematch'){ // 142 (9635)
      // Spielerzahl ehrlich pruefen: kaputter/alter Stand mit
      // 1 Spieler (Revanche nach Verlassen) oder mehr als
      // gameMax (5 in 2er-Spiel) startete bisher trotzdem -
      // Engine/Zugfolge liefen dann gegen eine falsche Liste.
      const n = new Set((game?.players || [])
        .map(p=>Number(p.user_id)).filter(id=>id > 0)).size;
      if(action === 'begin' && (!game || game.status !== 'lobby' || n < 2)){ toast('Zum Starten braucht es mindestens 2 Spieler in der Lobby.'); return; }
      if(action === 'rematch' && n < 2){ toast('Revanche braucht mindestens 2 Spieler. Erst Gäste einladen.'); return; }
      if(n > gameMax){ toast('Zu viele Spieler für dieses Spiel (' + n + ' von ' + gameMax + '). Erst die Lobby bereinigen.'); return; }
    }
    if(action === 'invite'){
      syncGameInvited(game,gameType);
      const targetId = Number(extra.user_id);
      const target = uniquePeople((state.room.participants || []).filter(p=>Number(p.user_id) === targetId))[0]; // 2811 hoechste Rolle
      const playerIds = new Set((game?.players || []).map(p=>Number(p.user_id)));
      if(!game || game.status !== 'lobby'){ toast('Einladen geht nur in der Spiel-Lobby.'); return; }
      // 125 (7925): Extra-Host-Zeile = Gast in den 20, einladbar.
      if(!target || !(target.role === 'guest' || (target.role === 'host' && targetId !== Number(state.room.host_id))) || !inLiveVideo(targetId)){ toast('Nur Gäste im Live (Host + 19) können eingeladen werden.'); return; }
      if(playerIds.has(targetId) || state.gameInvited.has(targetId)){ toast('Die Person ist schon eingeladen oder spielt mit.'); return; }
      if(playerIds.size + state.gameInvited.size >= gameMax){ toast('Alle Spielplätze sind belegt oder eingeladen (' + gameMax + ').'); return; }
    }
    // 2717: Zug nur als aktueller Host/Gast-Spieler; wer Gast-Status
    // verloren hat (Zuschauer), spielt nicht weiter, sieht nur zu.
    if(['move','roll','score'].includes(action)){
      if(!game || game.status !== 'active'){ toast('Gerade läuft keine Spielrunde.'); return; }
      if((!isHost() && state.me?.role !== 'guest') || !inLiveVideo(state.me?.user_id)){ toast('Nur Host und Gäste im Video (bis 20) spielen mit – Zuschauer sehen zu.'); return; } // 114
    }
    // Snapshot 70 (KI2, 2416): Nur Host + Gaeste spielen, keine
    // Bots/Zuschauer – auch wenn eine Aktion direkt ausgeloest
    // wird statt ueber den (dann deaktivierten) Knopf.
    if(action === 'join' && (state.me?.role !== 'guest' || !inLiveVideo(state.me?.user_id))){
      toast('Nur Gäste im Video (Host + 19) spielen mit. Tippe auf 🙋 Gast werden, dann kannst du beitreten.'); return; // 114
    }
    if(['start','begin','finish','end','close','rematch','invite'].includes(action) && !isHost()){
      toast('Das macht nur der Host.'); return;
    }
    if(['move','roll','score','leave'].includes(action)
       && state.room.game && !state.room.game.is_player){
      toast('Nur Host und Gäste spielen mit – Zuschauer sehen zu.'); return;
    }
    if(action === 'tap'){
      if(!game?.is_player || (!isHost() && state.me?.role !== 'guest') || !inLiveVideo(state.me?.user_id)){ toast('Nur Host und Gäste im Video (bis 20) spielen mit – Zuschauer sehen zu.'); return; } // 114
      if(state.tapInFlight >= 3) return;
      // 120 (7414): Doppel-Tipp auf dieselbe Karte/Zelle parallel
      // ist ein Zug, nicht zwei (verschiedene Taps bleiben frei).
      const tapKey120 = JSON.stringify(extra || {});
      state.tapKeys120 = state.tapKeys120 || new Set();
      if(state.tapKeys120.has(tapKey120)) return;
      state.tapKeys120.add(tapKey120);
      state.tapInFlight++;
      try{
        const data = await api('/live/game/tap',{method:'POST',body:{...extra,room_id:roomId}});
        // 93: Nur ein echtes Spiel-Echo der 8 Typen uebernehmen.
        if(!data.game || typeof data.game !== 'object'
           || !LIVE_GAME_TYPES.includes(data.game.type === 'tictactoe' ? 'tic-tac-toe' : data.game.type === 'maumau' ? 'mau-mau' : data.game.type))
          throw Object.assign(new Error('Spielzug nicht bestätigt.'),{code:'unconfirmed'});
        if(sameSession(roomId,gameGen)){ state.room.game = normalizeGamePlayers(data.game); renderGame(); } // Snapshot 84 + 102
        return data;
       }catch(e){ if(sameSession(roomId,gameGen)){ // 105 unsicher (auch Server-500): Stand holen statt doppelt tippen
          toast(isUnsure(e) ? 'Nicht sicher, ob der Spielzug angekommen ist. Der Spielstand wird aktualisiert – bitte nicht doppelt tippen.' : e.message);
          if(isUnsure(e)) pollRoom(); } } // Snapshot 70/84: kein fremder Toast in neuer Sitzung
      finally{ state.tapKeys120?.delete(tapKey120); // 120 (7414)
        if(gameGen === state.roomGen) state.tapInFlight = Math.max(0,state.tapInFlight - 1); } // Snapshot 84: Alt-Tap zaehlt neue Sitzung nicht runter
      // 119 (7315): Tap ist hier zu Ende - im Fehler-/Unsicher-
      // Pfad fiel der Code sonst in den generischen Zweig unten
      // und sendete denselben Spielzug ein zweites Mal an
      // /live/game/tap (Doppelzug trotz "nicht doppelt tippen").
      return;
    }
    // Snapshot 69 (Hats): Mensch-Wuerfeln erst nach Zugende -
    // auch ein direkt ausgeloester Klick waehrend der Animation
    // oder bei offenem Zug (awaiting_move) geht nicht raus.
    if(action === 'roll' && state.room?.game?.type === 'ludo'
       && !ludoCanRoll(state.room.game)){
      toast('Warten – der Zug läuft noch. Erst wenn er beendet ist, würfeln.');
      return;
    }
    if(state.gameBusy) return;
    state.gameBusy = action;
    // Snapshot 78 (KI2, 3211-3220): Nur vorher aktive Buttons als
    // Busy sperren und sie unten wieder freigeben. Erfolg mit
    // unveraendertem Spielstand (z. B. Einladen aendert die Host-
    // Sicht des Spiels nicht) laesst renderGame per Signatur
    // aussteigen - ohne Freigabe blieben Runde-starten/Verlassen
    // fuer immer deaktiviert. Nach echtem Neuzeichnen sind die
    // gemerkten Knoten losgeloest, die neuen tragen ihren eigenen
    // korrekten Disabled-Stand.
    const busyBtns = $$('[data-game-action],[data-c4-column],[data-ttt-cell],[data-kniffel-keep],[data-mau],[data-domino],[data-memory],[data-quiz]',els.activeGame).filter(b=>!b.disabled);
    busyBtns.forEach(b=>setBusy(b,true));
    $$('[data-game]',els.gameCatalog).forEach(b=>setBusy(b,true));
    let rendered = false;
    try{
      const data = await api('/live/game/' + action,{method:'POST',body:{...extra,room_id:roomId}}); // 2719 Raum fest
      // 93: Jede Spiel-Aktion liefert game im Echo (auch invite/close);
      // ohne passenden Typ der 8 Spiele kein Erfolg/Einladungs-Platz.
      if(!data.game || typeof data.game !== 'object'
         || !LIVE_GAME_TYPES.includes(data.game.type === 'tictactoe' ? 'tic-tac-toe' : data.game.type === 'maumau' ? 'mau-mau' : data.game.type))
        throw Object.assign(new Error('Spiel-Aktion nicht bestätigt. Bitte erneut tippen.'),{code:'unconfirmed'});
      if(action === 'invite' && sameSession(roomId,gameGen)){ state.gameInvited.add(Number(extra.user_id)); state.playersSig=''; }
      if(!sameSession(roomId,gameGen)) return data; // Snapshot 84: Alt-Stand ueberschreibt neue Sitzung nicht
      // Snapshot 80 (KI2, 3411-3420): Busy vor dem Neuzeichnen
      // loesen, sonst baut renderGame die frischen Knoepfe gleich
      // wieder deaktiviert (Busy-Sperre unten) und nichts gibt sie frei.
      if(state.gameBusy === action) state.gameBusy = '';
      if(data.game){ state.room.game = normalizeGamePlayers(data.game); if(data.game.type==='kniffel' && kniffelRollsLeft(data.game)===3) state.kniffelKept=[false,false,false,false,false]; renderGame(); rendered = true; state.playersSig = ''; renderPlayers(); }
      pollRoom(); return data;
     }catch(e){ if(sameSession(roomId,gameGen)){ // 105 s. Tap oben
          toast(isUnsure(e) ? 'Nicht sicher, ob die Spiel-Aktion angekommen ist. Der Spielstand wird aktualisiert – bitte nicht doppelt tippen.' : e.message);
          if(isUnsure(e)) pollRoom(); } } // Snapshot 70/84
    finally{
      // 2816: Altes Spiel darf Busy derselben Aktion im neuen Live nicht loeschen.
      if(state.gameBusy === action && (!state.room || sameSession(roomId,gameGen))) state.gameBusy = ''; // Snapshot 84
      /* Snapshot 58 Flackern: nach Erfolg NICHT nochmal alles neu
         zeichnen (Wuerfel-/Stein-Animationen starteten sonst doppelt,
         Scroll/Fokus sprangen). Nur bei Fehler/ohne Spielstand neu
         zeichnen, damit die Busy-Sperre ehrlich geloest wird. */
      if(!rendered && sameSession(roomId,gameGen)){ state.gameSig = ''; renderGame(); } // Snapshot 84
      // Snapshot 80: Einladen-Knoepfe, die waehrend gameBusy neu
      // gebaut wurden, nach dem Loesen sofort wieder freigeben
      // (nicht erst beim naechsten Poll).
      if(sameSession(roomId,gameGen)){ state.playersSig = ''; renderPlayers(); } // Snapshot 84
      if(!state.room || sameSession(roomId,gameGen)){ // Snapshot 84
        busyBtns.forEach(b=>setBusy(b,false)); // Snapshot 78: s. Busy-Sperre oben
        $$('[data-game]',els.gameCatalog).forEach(b=>setBusy(b,!isHost() || ['lobby','active'].includes(state.room?.game?.status))); // Snapshot 68
      }
    }
  }
  function playGameSound(freqs){
    // Echte Toene per WebAudio (nur nach Antippen, kein Autoplay).
    try{
      const Ctx = window.AudioContext || window.webkitAudioContext;
      if(!Ctx){ toast('Ton geht auf diesem Gerät nicht.'); return; }
      const ctx = playGameSound.ctx || (playGameSound.ctx = new Ctx());
      if(ctx.state === 'suspended') ctx.resume();
      freqs.slice(0,8).forEach((f,i)=>{
        const osc = ctx.createOscillator(), gain = ctx.createGain();
        osc.frequency.value = Math.max(40,Math.min(4000,Number(f) || 440));
        gain.gain.setValueAtTime(.18,ctx.currentTime + i * .28);
        gain.gain.exponentialRampToValueAtTime(.001,ctx.currentTime + i * .28 + .24);
        osc.connect(gain); gain.connect(ctx.destination);
        osc.start(ctx.currentTime + i * .28); osc.stop(ctx.currentTime + i * .28 + .25);
      });
    }catch(e){ toast('Ton konnte nicht abgespielt werden.'); }
  }
  function gameButton(label,action,extra = {},primary = false,disabled = false){
    return `<button type="button" class="${primary ? 'primary compact' : ''}" data-game-action="${action}" data-extra='${esc(JSON.stringify(extra))}'${disabled ? ' disabled' : ''}>${esc(label)}</button>`;
  }

  /* Snapshot 52 (KI2): echte Spielbretter mit 3D-Ansicht.
     Nur Anzeige: Spielstand, Zug und Ergebnis kommen vom Server
     (game.your_turn / game.movable / game.dice). Moegliche Felder
     leuchten nach denselben vereinfachten Regeln, die der Server
     prueft; gesendet wird erst beim Tippen aufs Zielfeld. */
  const TURN_GAMES = ['ludo','vier-gewinnt','tic-tac-toe','kniffel','mau-mau','domino','memory']; // Snapshot 62: zugbasiert; Quiz laeuft gleichzeitig fuer Host+Gaeste und sperrt sich selbst (quizCanAnswer)
  function myGameIdx(game){ return (Array.isArray(game?.players) ? game.players : []).findIndex(p=>p && Number(p.user_id) === Number(state.me?.user_id)); } // 126 (8019)
  /* Snapshot 58 (Hats): Jeder Spieler hat seine Farbe und seinen
     eigenen Wuerfel in genau dieser Farbe (Roter Spieler = roter
     Wuerfel, Blau = blau usw.), mit sichtbarem Ergebnis. Farben
     wie die Figuren/Punkte: Mensch/Kniffel Rot, Blau, Gruen, Gelb
     (+ Lila, Orange bei 5-6 Kniffel-Spielern), Vier gewinnt
     Rot/Gelb, Tic-Tac-Toe Pink/Blau. */
  const PLAYER_PALETTE = [['#ef4444','Rot'],['#3b82f6','Blau'],['#22c55e','Grün'],['#eab308','Gelb'],['#a855f7','Lila'],['#f97316','Orange']];
  function playerColor(game,pi){
    const i = ((Number(pi) || 0) % 6 + 6) % 6; // 2918 negativer Index (nicht gefunden) darf nicht abstuerzen
    if(game?.type === 'vier-gewinnt') return [PLAYER_PALETTE[0],PLAYER_PALETTE[3]][i % 2];
    if(game?.type === 'tic-tac-toe') return [['#f472b6','Pink'],['#38bdf8','Blau']][i % 2];
    return PLAYER_PALETTE[i];
  }
  function dieHtml(value,extraClass = '',color = null){
    const raw = Number(value);
    const style = color ? ` style="--die:${color[0]};--die-pip:${['#eab308','#f97316'].includes(color[0]) ? '#431407' : '#fff'}"` : '';
    if(!(Number.isInteger(raw) && raw >= 1 && raw <= 6)) // 126 (8014) 2.5 ist kein Wuerfel-Ergebnis
      return `<span class="die3d die-empty ${extraClass}"${style} role="img" aria-label="Würfel, noch kein Ergebnis">–</span>`;
    const v = Math.round(raw);
    const pips = {1:[4],2:[0,8],3:[0,4,8],4:[0,2,6,8],5:[0,2,4,6,8],6:[0,2,3,5,6,8]}[v];
    return `<span class="die3d ${extraClass}"${style} role="img" aria-label="${color ? esc(color[1]) + 'er ' : ''}Würfel ${v}">${Array.from({length:9},(_,i)=>`<i class="${pips.includes(i) ? 'pip' : ''}"></i>`).join('')}</span>`;
  }
  function kniffelDiceOf(game){
    const raw = game?.dice ?? game?.dice_values ?? game?.current_dice ?? game?.kniffel?.dice;
    return Array.isArray(raw) ? raw.map(Number).filter(v=>Number.isInteger(v) && v >= 1 && v <= 6).slice(0,5) : []; // 127 (8115) 2.5 ist kein Wuerfel
  }
  function kniffelRollsLeft(game){
    const v = Number(game?.rolls_left ?? game?.rollsLeft ?? game?.rolls_remaining ?? game?.kniffel?.rolls_left ?? 3);
    return Number.isFinite(v) ? Math.max(0,Math.min(3,v)) : 3;
  }
  /* Letztes echtes Wurf-Ergebnis je Spieler merken (nur Server-
     Staende, die wir gesehen haben, plus serverseitige Pro-Spieler-
     Felder falls geliefert). Kein erfundenes Ergebnis: wer noch
     nicht gewuerfelt hat, zeigt ehrlich "noch kein Wurf". */
  function observeDice(game){
    // 126 (8014): Kaputte Spielerliste (Objekt/Null-Zeilen) crasht
    // keinen Poll; doppelte Sitze teilen sich nie einen Wuerfel -
    // erster Sitz gewinnt, jeder Spieler genau ein eigener Wuerfel.
    const seenSeat126 = new Set();
    const players = (Array.isArray(game?.players) ? game.players : [])
      .filter(p=>p && typeof p === 'object')
      .filter(p=>{ const k = String(p.seat ?? ''); if(seenSeat126.has(k)) return false;
        seenSeat126.add(k); return true; });
    const key = (state.room?.id || '') + '|' + (game?.type || '') + '|' + (game?.id ?? '') // 126 (8014) + '|' + players.map(p=>(p.seat ?? '') + ':' + (p.user_id ?? '')).join(','); // 111 (6511) Sitz-Neubesetzung erbt keinen alten Wuerfel
    if(state.lastDice.key !== key) state.lastDice = {key,bySeat:{}};
    const bySeat = state.lastDice.bySeat;
    // 108 (6213): Alte Wuerfel weg - Sitze, die nicht mehr im
    // Spiel sind, verlieren ihren gemerkten Wuerfel sofort.
    const liveSeats = new Set(players.map(pl=>String(pl.seat)));
    Object.keys(bySeat).forEach(k=>{ if(!liveSeats.has(k)) delete bySeat[k]; });
    const maxDice = game?.type === 'kniffel' ? 5 : 1; // Mensch: genau 1 je Spieler
    const put = (seat,vals)=>{
      // Server-Formen: Zahl, Liste oder Objekt {value} / {dice:[...]}
      let v = vals;
      if(v && typeof v === 'object' && !Array.isArray(v)) v = v.dice ?? v.value ?? v.values ?? v.roll;
      const list = (Array.isArray(v) ? v : [v]).map(Number).filter(x=>Number.isInteger(x) && x >= 1 && x <= 6).slice(0,maxDice); // 127 (8115)
      if(seat != null && list.length) bySeat[String(seat)] = list; };
    const maps = [game?.dice_by_player,game?.kniffel?.dice_by_player,game?.ludo?.dice_by_player,
      game?.last_dice,game?.last_rolls,game?.kniffel?.last_rolls,game?.ludo?.last_rolls,game?.rolls_by_player];
    players.forEach(p=>{
      maps.forEach(m=>{
        if(Array.isArray(m)){ const e = m.find(x=>x && String(x.seat) === String(p.seat)); if(e) put(p.seat,e); }
        else if(m && typeof m === 'object') put(p.seat,m[p.seat] ?? m[p.user_id]);
      });
      put(p.seat,p.dice ?? p.last_dice ?? p.last_roll ?? p.last_rolls);
    });
    const owner = game?.dice_owner_seat ?? game?.dice_seat ?? game?.turn_seat;
    if(game?.type === 'ludo' && game.phase === 'move' && game.dice) put(owner,game.dice);
    if(game?.type === 'kniffel' && kniffelRollsLeft(game) < 3) put(owner,kniffelDiceOf(game));
    return bySeat;
  }
  function playerDiceHtml(game){
    if(!game || !['ludo','kniffel'].includes(game.type)
       || !(Array.isArray(game.players) ? game.players : []).length) return ''; // 126 (8014)
    const bySeat = observeDice(game);
    const count = game.type === 'kniffel' ? 5 : 1;
    /* 108 (6213): Genau ein Wuerfel(-Satz) je Spieler auf dem
       Schirm. Der Spieler am Zug hat seinen Wuerfel gross oben
       (Mensch: dice-row, Kniffel: 5 grosse Knoepfe) - in dieser
       Liste steht er deshalb ohne zweiten kleinen Wuerfel, nur
       mit Name/Ergebnis. Alle anderen: genau ihr letzter
       Wuerfel, beim naechsten Wurf ersetzt (alte weg). */
    const turnPlayer = (Array.isArray(game.players) ? game.players : []).find(pl=>pl && String(pl.seat) === String(game.turn_seat)); // 126 (8014)
    const bigDieShown = game.type === 'kniffel'
      || !!(turnPlayer && ((game.dice && game.phase !== 'roll')
        || (game.status === 'active' && game.phase === 'roll')));
    const seenRow126 = new Set();
    const rows = (Array.isArray(game.players) ? game.players : [])
      .filter(p=>p && typeof p === 'object')
      .filter(p=>{ const k = String(p.seat ?? ''); if(seenRow126.has(k)) return false; seenRow126.add(k); return true; }) // 126 (8014) ein Wuerfel je Sitz
      .map((p,pi)=>{
      const color = playerColor(game,pi);
      const vals = bySeat[String(p.seat)] || [];
      const turn = String(game.turn_seat) === String(p.seat) && game.status === 'active';
      const hideDie = game.type === 'ludo' || (bigDieShown && String(game.turn_seat) === String(p.seat)); // 109 (6313) Mensch: Wuerfel bei den Figuren am Haus
      const dice = hideDie ? '' : Array.from({length:count},(_,i)=>dieHtml(vals[i],'die-small',color)).join('');
      const result = hideDie
        ? (vals.length ? 'Ergebnis: ' + vals.join(' · ') + (game.type === 'ludo' ? ' · Würfel in der Mitte' : ' · Würfel oben groß') : game.type === 'ludo' ? 'Würfel in der Mitte' : 'Würfel oben groß')
        : vals.length
          ? 'Ergebnis: ' + vals.join(' · ') + (game.type === 'kniffel' ? ' = ' + vals.reduce((a,b)=>a+b,0) : '')
          : 'noch kein Wurf';
      return `<div class="player-dice${turn ? ' is-turn' : ''}${Number(p.user_id) === Number(state.me?.user_id) ? ' me' : ''}" style="--player:${color[0]}">
        <span class="player-dice-name"><i class="player-dot" style="background:${color[0]}"></i>${esc(nameOf(p))} · ${esc(color[1])}${turn ? ' · dran' : ''}</span>
        ${hideDie ? '' : `<span class="player-dice-set">${dice}</span>`}<small>${result}</small></div>`;
    }).join('');
    // 130 Nachpruefung 23:24: Mensch = nur Status-Zeilen,
    // der einzige Wuerfel steht in der Brettmitte.
    return `<div class="player-dice-list" aria-label="${game.type === 'ludo'
      ? 'Spieler-Status, der einzige Würfel steht in der Brettmitte'
      : 'Genau ein Würfel jedes Spielers in seiner Farbe mit Ergebnis'}">${rows}</div>`;
  }
  /* Wuerfel-Animation nur bei wirklich neuem Ergebnis, nicht bei
     jedem Neuzeichnen (Poll/Behalten/Ansicht-Wechsel = kein Flackern). */
  function diceAnimClass(game,vals){
    const key = [game.type,game.id ?? '',game.turn_seat ?? '',game.phase || '',
      kniffelRollsLeft(game),(vals || []).join(','),game.move_count ?? game.turn_number ?? '',
      game.roll_tries ?? '',JSON.stringify(game.last_move || game.ludo?.last_move || null),
      JSON.stringify(game.tokens || {})].join('|'); // 111 (6511) Extra-Wurf 6->6 animiert erneut
    if(key === state.diceAnimKey) return '';
    state.diceAnimKey = key;
    return 'die-roll';
  }
  /* Snapshot 58 (Hats): Umschalter "2D-Ansicht von oben" /
     "3D-Ansicht von oben" mit Klartext statt nur Symbol. Wechsel
     nur per CSS-Variablen/Klasse, ohne Neuzeichnen = kein Flackern;
     Auswahl bleibt auf dem Geraet gespeichert. */
  function boardViewHtml(inner,label){
    const v = state.boardView;
    const is3d = v.mode === '3d';
    /* 107 (6115): Kein Three.js im Live (kein Skript, kein
       WebGLRenderer) - sauberer Fallback ist das eigene CSS-3D-
       Brett (perspective/rotateX, 2D-Umschalter, Reduced Motion).
       Nie ein totes Canvas oder Lade-Fehler; falls Three.js je
       geladen wird, bleibt das Brett trotzdem spielbar (CSS),
       bis eine echte Anbindung das Brett ersetzt. */
    const renderer = typeof window.THREE !== 'undefined'
      ? 'css-3d-board' : 'css-3d-fallback';
    return `<div class="board-scene ${is3d ? 'is-3d' : 'is-2d'}" data-renderer="${renderer}" role="group" aria-label="${esc(label)}">
      <div class="board-tools" aria-label="Brett-Ansicht">
        <span class="board-view-switch" role="group" aria-label="Ansicht von oben">
          <button type="button" data-board-view="2d" aria-pressed="${!is3d}" title="2D-Ansicht von oben">2D von oben</button>
          <button type="button" data-board-view="3d" aria-pressed="${is3d}" title="3D-Ansicht von oben">3D von oben</button>
        </span>
        <button type="button" data-board-view="rot" aria-label="Brett drehen" title="Drehen">↻</button>
        <button type="button" data-board-view="out" aria-label="Brett kleiner" title="Kleiner">−</button>
        <button type="button" data-board-view="in" aria-label="Brett größer" title="Größer">+</button>
      </div>
      <div class="board-tilt" style="--brot:${v.rot}deg;--bzoom:${v.zoom};--btilt:${is3d ? 28 : 0}deg">${inner}</div>
    </div>`;
  }

  /* Snapshot 56 (KI2): Vier gewinnt im Live, echt spielbar.
     Protokoll wie frueher/Engine: type 'vier-gewinnt', 2 Spieler
     (Spieler 0 = Rot beginnt, Spieler 1 = Gelb), Zug per
     gameAction('move',{column:0..6}), Server entscheidet Zug,
     Fallreihe, Sieg/Unentschieden und Punkte. Anzeige liest den
     Server-Stand tolerant: board als 42er-Liste (Reihe 0 oben)
     oder 6x7, columns als 7 Spalten (unten zuerst), moves als
     Zugliste; Steinwerte 🔴/🟡, rot/gelb, red/yellow, r/y, 1/2
     oder Sitz-/User-ID der beiden Spieler. Kein Fake-Stand:
     ohne Server-Brett bleibt das Brett ehrlich leer (Lobby). */
  const C4_NAMES = ['Rot','Gelb'];
  function c4Disc(game,v){
    if(v == null || v === '' || v === 0 || v === '0' || v === '.' || v === false) return '';
    const t = String(v).trim().toLowerCase();
    if(['🔴','r','red','rot','1','x'].includes(t)) return 'r';
    if(['🟡','y','yellow','gelb','2','o'].includes(t)) return 'y';
    const players = game.players || [];
    for(let i=0;i<Math.min(2,players.length);i++){
      if(String(players[i].seat) === String(v) || String(players[i].user_id) === String(v))
        return i === 0 ? 'r' : 'y';
    }
    if(v && typeof v === 'object') return c4Disc(game,v.color ?? v.mark ?? v.seat ?? v.user_id ?? v.player);
    return '';
  }
  function c4Board(game){
    const out = Array(42).fill('');
    const raw = game.board ?? game.grid ?? game.cells;
    if(Array.isArray(raw) && raw.length === 42){
      raw.forEach((v,i)=>{ out[i] = c4Disc(game,v); });
      return out;
    }
    if(Array.isArray(raw) && raw.length === 6 && raw.every(r=>Array.isArray(r) && r.length === 7)){
      raw.forEach((row,r)=>row.forEach((v,c)=>{ out[r*7+c] = c4Disc(game,v); }));
      return out;
    }
    const cols = game.columns ?? game.cols
      ?? (Array.isArray(raw) && raw.length === 7 && raw.every(r=>Array.isArray(r)) ? raw : null);
    if(Array.isArray(cols) && cols.length === 7){
      cols.forEach((col,c)=>{
        const list = Array.isArray(col) ? col : [];
        // Spaltenlisten sind unten zuerst (Einwurf-Reihenfolge);
        // eine volle 6er-Spalte mit Luecke oben waere oben zuerst.
        const topFirst = list.length === 6 && !c4Disc(game,list[0]) && !!c4Disc(game,list[5]);
        list.slice(0,6).forEach((v,i)=>{
          const r = topFirst ? i : 5 - i;
          if(r >= 0 && r < 6) out[r*7+c] = c4Disc(game,v);
        });
      });
      return out;
    }
    if(Array.isArray(game.moves)){
      game.moves.forEach((m,i)=>{
        const c = Number(typeof m === 'object' && m !== null ? (m.column ?? m.col ?? m.c) : m);
        if(!(c >= 0 && c < 7)) return;
        const disc = (typeof m === 'object' && m !== null)
          ? (c4Disc(game,m.color ?? m.mark ?? m.seat ?? m.user_id ?? m.player) || (i % 2 ? 'y' : 'r'))
          : (i % 2 ? 'y' : 'r');
        for(let r=5;r>=0;r--) if(!out[r*7+c]){ out[r*7+c] = disc; break; }
      });
    }
    return out;
  }
  function c4WinLine(game,board){
    const raw = game.win_line ?? game.winning_line ?? game.winning_cells ?? game.win_cells ?? game.line;
    if(Array.isArray(raw) && raw.length >= 4){
      const cells = raw.map(v=>{
        if(Array.isArray(v) && v.length >= 2) return Number(v[0])*7 + Number(v[1]);
        if(v && typeof v === 'object') return Number(v.row ?? v.r)*7 + Number(v.column ?? v.col ?? v.c);
        return Number(v);
      }).filter(i=>i >= 0 && i < 42);
      if(cells.length >= 4) return cells;
    }
    for(let r=0;r<6;r++) for(let c=0;c<7;c++){
      const v = board[r*7+c]; if(!v) continue;
      for(const [dc,dr] of [[1,0],[0,1],[1,1],[1,-1]]){
        const cells = [0,1,2,3].map(k=>(r+dr*k)*7 + (c+dc*k));
        if(cells.every((i,k)=>{ const rr=r+dr*k, cc=c+dc*k;
          return rr>=0 && rr<6 && cc>=0 && cc<7 && board[i] === v; })) return cells;
      }
    }
    return [];
  }
  function c4LegalColumns(game,board){
    // Server-Vorgaben (actions/legal_columns) schlagen die Anzeige-
    // Rechnung; sonst: jede nicht volle Spalte ist einwerfbar.
    const fromActions = (game.actions || [])
      .filter(a=>(a.id || a.action) === 'move')
      .map(a=>Number(a.body?.column ?? a.column)).filter(c=>c >= 0 && c < 7);
    if(fromActions.length) return [...new Set(fromActions)];
    const listed = game.legal_columns ?? game.allowed_columns ?? game.movable_columns;
    if(Array.isArray(listed) && listed.length)
      return [...new Set(listed.map(Number).filter(c=>c >= 0 && c < 7))];
    const out = [];
    for(let c=0;c<7;c++) if(!board[c]) out.push(c); // oberste Reihe frei = nicht voll
    return out;
  }
  function c4Html(game,newCells){
    const board = c4Board(game);
    const win = new Set(c4WinLine(game,board));
    const myIdx = myGameIdx(game);
    const myDisc = myIdx === 0 ? 'r' : myIdx === 1 ? 'y' : '';
    const canPlay = game.status === 'active' && game.is_player && game.your_turn && !win.size;
    const legal = canPlay ? c4LegalColumns(game,board) : [];
    const landing = {};
    legal.forEach(c=>{ for(let r=5;r>=0;r--) if(!board[r*7+c]){ landing[c] = r*7+c; break; } });
    const turnPlayer = players126.find(p=>String(p.seat) === String(game.turn_seat)); // 126 (8015)
    const turnIdx = players126.indexOf(turnPlayer);
    let head = '';
    if(game.status === 'active'){
      head = canPlay
        ? `<p class="c4-note"><span class="c4-dot ${myDisc === 'r' ? 'is-red' : 'is-yellow'}"></span>Du bist ${C4_NAMES[myIdx]} – Spalte antippen, Stein faellt rein.</p>`
        : game.is_player && turnPlayer
          ? `<p class="c4-note"><span class="c4-dot ${turnIdx === 1 ? 'is-yellow' : 'is-red'}"></span>${esc(nameOf(turnPlayer))} (${C4_NAMES[turnIdx] || 'Rot'}) wirft ein …</p>`
          : `<p class="c4-note">👁 Zuschauer sehen zu. Rot beginnt, vier in einer Reihe gewinnen.</p>`;
    }else if(game.status === 'lobby'){
      head = '<p class="c4-note">🔴 Rot beginnt. Zweiter Spieler (Gast) beitreten, Host startet die Runde.</p>';
    }
    const drops = Array.from({length:7},(_,c)=>{
      const full = !!board[c];
      const enabled = canPlay && legal.includes(c);
      const label = full ? `Spalte ${c+1} voll`
        : enabled ? `Stein in Spalte ${c+1} werfen` : `Spalte ${c+1}`;
      return `<button type="button" class="c4-drop${enabled ? ' is-legal' : ''}${full ? ' is-full' : ''}" data-c4-column="${c}" ${enabled ? '' : 'disabled'} aria-label="${label}">${full ? '✕' : '▼'}</button>`;
    }).join('');
    const cells = board.map((v,i)=>{
      const r = Math.floor(i/7), c = i%7;
      const enabled = canPlay && legal.includes(c);
      const who = v === 'r' ? 'roter Stein' : v === 'y' ? 'gelber Stein' : 'leer';
      const disc = v
        ? `<span class="c4-disc ${v === 'r' ? 'is-red' : 'is-yellow'}${newCells.has(i) ? ' is-new' : ''}${win.has(i) ? ' is-win' : ''}" style="--drop-rows:${r+1}" aria-hidden="true"></span>`
        : (Object.values(landing).includes(i)
          ? `<span class="c4-ghost ${myDisc === 'r' ? 'is-red' : 'is-yellow'}" aria-hidden="true"></span>` : '');
      return `<button type="button" class="c4-cell${win.has(i) ? ' is-win' : ''}${enabled ? ' is-legal' : ''}" data-c4-column="${c}" data-c4-cell="${i}" ${enabled ? '' : 'disabled'} aria-label="Spalte ${c+1}, Reihe ${6-r}: ${who}${enabled ? ', antippen zum Einwerfen' : ''}">${disc}</button>`;
    }).join('');
    return head + boardViewHtml(
      `<div class="c4-wrap"><div class="c4-drops" role="group" aria-label="Spalte waehlen">${drops}</div>`
      + `<div class="c4-board board-3d" role="img" aria-label="Vier gewinnt Brett, 7 Spalten, 6 Reihen">${cells}</div></div>`,
      'Vier gewinnt Brett');
  }

  /* Snapshot 57 (KI2): Tic-Tac-Toe im Live, echt spielbar.
     Protokoll wie Vier gewinnt/Engine: type 'tic-tac-toe', 2 Spieler
     (Spieler 0 = X beginnt, Spieler 1 = O), Zug per
     gameAction('move',{cell,index,row,column}), Server entscheidet
     Zug, Sieg/Unentschieden und Punkte. Anzeige liest den Server-
     Stand tolerant: board als 9er-Liste (Reihe 0 oben) oder 3x3,
     moves als Zugliste; Werte X/O, x/o, 1/2 oder Sitz-/User-ID der
     beiden Spieler. Kein Fake-Stand: ohne Server-Brett bleibt das
     Brett ehrlich leer (Lobby). Nur Host/Gaeste spielen, Zuschauer
     sehen zu (Sperren in renderGame). */
  const TTT_MARKS = ['X','O'];
  const TTT_LINES = [[0,1,2],[3,4,5],[6,7,8],[0,3,6],[1,4,7],[2,5,8],[0,4,8],[2,4,6]];
  function tttMark(game,v){
    if(v == null || v === '' || v === 0 || v === '0' || v === '.' || v === false) return '';
    const t = String(v).trim().toLowerCase();
    if(['x','1','❌','✖️','✖'].includes(t)) return 'X';
    if(['o','2','⭕','○','◯'].includes(t)) return 'O';
    const players = game.players || [];
    for(let i=0;i<Math.min(2,players.length);i++){
      if(String(players[i].seat) === String(v) || String(players[i].user_id) === String(v))
        return TTT_MARKS[i];
    }
    if(v && typeof v === 'object') return tttMark(game,v.mark ?? v.symbol ?? v.seat ?? v.user_id ?? v.player);
    return '';
  }
  function tttBoard(game){
    const out = Array(9).fill('');
    const nest = game.ttt || game.tic_tac_toe || game.tictactoe || null;
    let raw = game.board ?? game.grid ?? game.field ?? game.cells ?? nest?.board ?? nest?.cells;
    if(typeof raw === 'string' && raw.replace(/[^XOxo12]/g,'').length <= 9)
      raw = raw.replace(/[^XOxo12.\-_ ]/g,'').padEnd(9,'.').slice(0,9).split('');
    if(Array.isArray(raw) && raw.length === 9){
      raw.forEach((v,i)=>{ out[i] = tttMark(game,v); });
      return out;
    }
    if(Array.isArray(raw) && raw.length === 3 && raw.every(r=>Array.isArray(r) && r.length === 3)){
      raw.forEach((row,r)=>row.forEach((v,c)=>{ out[r*3+c] = tttMark(game,v); }));
      return out;
    }
    if(Array.isArray(game.moves)){
      game.moves.forEach((m,i)=>{
        const cell = Number(typeof m === 'object' && m !== null ? (m.cell ?? m.index ?? m.field) : m);
        if(!(cell >= 0 && cell < 9) || out[cell]) return;
        out[cell] = (typeof m === 'object' && m !== null)
          ? (tttMark(game,m.mark ?? m.symbol ?? m.seat ?? m.user_id ?? m.player) || TTT_MARKS[i % 2])
          : TTT_MARKS[i % 2];
      });
    }
    return out;
  }
  function tttWinLine(game,board){
    const raw = game.win_line ?? game.winning_line ?? game.winning_cells ?? game.win_cells ?? game.line;
    if(Array.isArray(raw) && raw.length >= 3){
      const cells = raw.map(v=>{
        if(Array.isArray(v) && v.length >= 2) return Number(v[0])*3 + Number(v[1]);
        if(v && typeof v === 'object') return Number(v.row ?? v.r)*3 + Number(v.column ?? v.col ?? v.c);
        return Number(v);
      }).filter(i=>i >= 0 && i < 9);
      if(cells.length >= 3) return cells.slice(0,3);
    }
    for(const line of TTT_LINES){
      const v = board[line[0]];
      if(v && line.every(i=>board[i] === v)) return [...line];
    }
    return [];
  }
  function tttLegalCells(game,board){
    // Server-Vorgaben (actions/legal_cells) schlagen die Anzeige-
    // Rechnung; sonst: jedes freie Feld ist setzbar. Engine-Form
    // (Snapshot 57, KI10-Fix): actions id 'place', legal_cells als
    // Objekte {row,column,cell} – nicht nur Zahlen/'move'.
    const cellOf = v => {
      if(v && typeof v === 'object'){
        if(v.cell != null) return Number(v.cell);
        if(v.index != null) return Number(v.index);
        if(v.row != null && (v.column != null || v.col != null))
          return Number(v.row) * 3 + Number(v.column != null ? v.column : v.col);
        return NaN;
      }
      return Number(v);
    };
    const fromActions = (game.actions || [])
      .filter(a=>['place','move','mark'].includes(a.id || a.action))
      .map(a=>cellOf(a.body ?? a))
      .filter(c=>c >= 0 && c < 9 && !board[c]);
    if(fromActions.length) return [...new Set(fromActions)];
    const listed = game.legal_cells ?? game.ttt?.legal_cells
      ?? game.allowed_cells ?? game.movable_cells ?? game.legal_moves;
    if(Array.isArray(listed) && listed.length)
      return [...new Set(listed.map(cellOf).filter(c=>c >= 0 && c < 9 && !board[c]))];
    return board.map((v,i)=>v ? null : i).filter(x=>x !== null);
  }
  function tttHtml(game,newCells){
    const board = tttBoard(game);
    const win = new Set(tttWinLine(game,board));
    const myIdx = myGameIdx(game);
    const myMark = myIdx === 0 ? 'X' : myIdx === 1 ? 'O' : '';
    const canPlay = game.status === 'active' && game.is_player && game.your_turn && !win.size;
    const legal = canPlay ? tttLegalCells(game,board) : [];
    const turnPlayer = (game.players || []).find(p=>String(p.seat) === String(game.turn_seat));
    const turnIdx = (game.players || []).indexOf(turnPlayer);
    let head = '';
    if(game.status === 'active'){
      head = canPlay
        ? `<p class="ttt-note"><span class="ttt-mark is-${myMark.toLowerCase()}">${myMark}</span>Du bist ${myMark} – freies Feld antippen.</p>`
        : game.is_player && turnPlayer
          ? `<p class="ttt-note"><span class="ttt-mark is-${(TTT_MARKS[turnIdx] || 'X').toLowerCase()}">${TTT_MARKS[turnIdx] || 'X'}</span>${esc(nameOf(turnPlayer))} (${TTT_MARKS[turnIdx] || 'X'}) setzt …</p>`
          : `<p class="ttt-note">👁 Zuschauer sehen zu. X beginnt, drei in einer Reihe gewinnen.</p>`;
    }else if(game.status === 'lobby'){
      head = '<p class="ttt-note">❌ X beginnt. Zweiter Spieler (Gast) beitreten, Host startet die Runde.</p>';
    }
    const cells = board.map((v,i)=>{
      const enabled = canPlay && legal.includes(i);
      const label = `Feld ${i+1}${v ? ': ' + v : ', frei'}${enabled ? ', antippen zum Setzen von ' + myMark : ''}`;
      const inner = v
        ? `<span class="ttt-piece is-${v.toLowerCase()}${newCells.has(i) ? ' is-new' : ''}${win.has(i) ? ' is-win' : ''}" aria-hidden="true">${v === 'X' ? '✕' : '○'}</span>`
        : (enabled ? `<span class="ttt-ghost is-${myMark.toLowerCase()}" aria-hidden="true">${myMark === 'X' ? '✕' : '○'}</span>` : '');
      return `<button type="button" class="ttt-cell${win.has(i) ? ' is-win' : ''}${enabled ? ' is-legal' : ''}" data-ttt-cell="${i}" ${enabled ? '' : 'disabled'} aria-label="${label}">${inner}</button>`;
    }).join('');
    return head + boardViewHtml(
      `<div class="ttt-board board-3d" role="img" aria-label="Tic-Tac-Toe Brett, 3 mal 3 Felder">${cells}</div>`,
      'Tic-Tac-Toe Brett');
  }
  const LUDO_COLORS = ['#ef4444','#3b82f6','#22c55e','#eab308'];
  const LUDO_NAMES = ['Rot','Blau','Grün','Gelb'];
  /* Snapshot 55 (KI3): Mensch aergere dich nicht als echtes
     Kreuzbrett (11x11), KEINE Rechteck-/Umfang-Version mehr.
     40 Rundkurs-Felder auf dem Kreuz (Arme je 3 Felder breit),
     4 Eck-Haeuser mit je 4 Figurenplaetzen, je 4 Zielfelder
     (pos 40-43) in Spielerfarbe zur Mitte, Mitte = Ziel.
     Server-Stand unveraendert: pos -1 = Haus, 0-39 Rundkurs
     (absolut (Spieler*10+pos)%40, Startfelder absolut 2/12/22/32
     in Spielerfarbe, dort wird nicht geschlagen), 40-43 Ziel.
     Spieler 0 Rot oben, 1 Blau rechts, 2 Gruen unten, 3 Gelb
     links; Haeuser in den Ecken daneben (rot oben links, blau
     oben rechts, gruen unten rechts, gelb unten links).
     Koordinaten sind Zell-Indizes 0..10, Anzeige = Zellmitte. */
  const LUDO_TRACK = [
    [4,0],[5,0],[6,0],[6,1],[6,2],[6,3],[6,4],[7,4],[8,4],[9,4],
    [10,4],[10,5],[10,6],[9,6],[8,6],[7,6],[6,6],[6,7],[6,8],[6,9],
    [6,10],[5,10],[4,10],[4,9],[4,8],[4,7],[4,6],[3,6],[2,6],[1,6],
    [0,6],[0,5],[0,4],[1,4],[2,4],[3,4],[4,4],[4,3],[4,2],[4,1]
  ];
  const LUDO_GOAL = [
    [[5,1],[5,2],[5,3],[5,4]],
    [[9,5],[8,5],[7,5],[6,5]],
    [[5,9],[5,8],[5,7],[5,6]],
    [[1,5],[2,5],[3,5],[4,5]]
  ];
  const LUDO_HOUSE = [
    [[1,1],[2,1],[1,2],[2,2]],
    [[8,1],[9,1],[8,2],[9,2]],
    [[8,8],[9,8],[8,9],[9,9]],
    [[1,8],[2,8],[1,9],[2,9]]
  ];
  const LUDO_START_ABS = [2,12,22,32];
  /* Snapshot 87 (4111): Brett ist um 2 rotiert (Start Track-Index
     2/12/22/32 = Engine-absolut 0/10/20/30). Safe-Punkte Engine
     absolut 5/15/25/35 liegen deshalb auf Track 7/17/27/37 - vorher
     zeigten Schilder auf 5/15/25/35 (Engine 3/13/23/33, schlagbar!).
     Relativ zur Figur: pos%10===5 Safe, pos%10===0 Startfeld. */
  const LUDO_SAFE_TRACK = [7,17,27,37];
  function ludoSafeKind(playerIdx,pos){
    if(!Number.isInteger(pos) || pos < 0 || pos >= 40) return null;
    if(pos % 10 === 5) return 'safe';
    if(pos % 10 === 0) return 'start';
    return null;
  }
  /* Snapshot 87 (4113): Mehrere Figuren auf einem Feld (Safe/Start
     duerfen voll stehen) bekommen eigene Gruppenplaetze im Feld
     statt diagonal (stack-1)*7px aus dem Brett zu laufen.
     Rueckgabe [x%,y%,Skala] relativ zur Figurengroesse. */
  function ludoStackOffset(n,idx){
    if(n <= 1) return [0,0,1];
    if(n === 2) return [idx ? 24 : -24,2,.82];
    if(n === 3) return [[-25,18],[25,18],[0,-22]][idx].concat(.74);
    if(n === 4) return [[-25,-21],[25,-21],[-25,23],[25,23]][idx].concat(.7);
    const cols = n <= 9 ? 3 : 4, rows = Math.ceil(n / cols);
    const gapX = cols === 3 ? 32 : 25, gapY = rows <= 3 ? 32 : 25;
    return [((idx % cols) - (cols - 1) / 2) * gapX,
      (Math.floor(idx / cols) - (rows - 1) / 2) * gapY, cols === 3 ? .58 : .48];
  }
  function ludoXY(playerIdx,pos,tokenIdx){
    const pi = ((playerIdx % 4) + 4) % 4;
    if(pos < 0) return LUDO_HOUSE[pi][tokenIdx % 4];
    if(pos >= 40) return LUDO_GOAL[pi][Math.min(3,pos - 40)];
    return LUDO_TRACK[(LUDO_START_ABS[pi] + pos) % 40];
  }
  const ludoPct = v => ((v + .5) / 11 * 100).toFixed(2) + '%';
  /* 111 (6515): Pflichtwurf-Quelle einmal parsen (Brett, Auto-Zug
     und Figuren-Knoepfe muessen dieselbe Wahrheit zeigen). */
  function ludoCaptureSet(game){
    const set = new Set();
    const raw = game?.capture_tokens ?? game?.ludo?.capture_tokens
      ?? game?.capture_moves ?? game?.ludo?.capture_moves ?? [];
    (Array.isArray(raw) ? raw : []).forEach(c=>{
      const ti = Number(typeof c === 'object' && c !== null ? (c.token ?? c.token_index ?? c.index) : c);
      if(Number.isInteger(ti) && ti >= 0 && ti <= 3) set.add(ti);
    });
    return {set,must:!!(game?.must_capture || game?.ludo?.must_capture) && set.size > 0};
  }
  function ludoHtml(game,changed,captured,grabber,blitz108){
    // 126 (8015): Kaputter Server-Stand crasht das Brett nie und
    // landet nie roh im HTML: Wuerfel nur ganzzahlig 1-6 (vorher
    // XSS-/Text-Loch ueber game.dice), movable nur Figuren 0-3,
    // max. 4 Spieler (5. Spieler crashte Haus/Ziel), je Sitz nur
    // einer (eigener Wuerfel), Figuren nur -1..43, max. 4 je Spieler.
    game = game && typeof game === 'object' ? game : {};
    changed = changed instanceof Set ? changed : new Set();
    captured = captured instanceof Set ? captured : new Set();
    blitz108 = blitz108 instanceof Set ? blitz108 : new Set();
    const diceVal126 = Number.isInteger(Number(game.dice))
      && Number(game.dice) >= 1 && Number(game.dice) <= 6 ? Number(game.dice) : 0;
    const movable = game.your_turn && game.phase === 'move'
      ? [...new Set((Array.isArray(game.movable) ? game.movable : [])
          .map(Number).filter(ti=>Number.isInteger(ti) && ti >= 0 && ti <= 3))] : [];
    const seenSeat126 = new Set();
    const players126 = (Array.isArray(game.players) ? game.players : [])
      .filter(p=>p && typeof p === 'object')
      .filter(p=>{ const k = String(p.seat ?? ''); if(seenSeat126.has(k)) return false;
        seenSeat126.add(k); return true; }).slice(0,4);
    const tokensOf126 = p => {
      const raw = game.tokens && typeof game.tokens === 'object'
        ? (game.tokens[p.seat] || game.tokens[p.user_id] || []) : [];
      return (Array.isArray(raw) ? raw : []).slice(0,4).map(v=>{
        const n = Math.floor(Number(v));
        return Number.isFinite(n) ? Math.max(-1,Math.min(43,n)) : -1; }); };
    // 108 (6217): Pflichtwurf sichtbar - Server meldet must_capture
    // + capture_tokens; diese Figuren muessen werfen, jede andere
    // Wahl loest die Blitz-Strafe aus (Engine-Regel, hier ehrlich
    // markiert statt versteckt).
    const {set:captureSet,must:mustCapture} = ludoCaptureSet(game);
    let cells = '<span class="ludo-cross ludo-cross-v" aria-hidden="true"></span>'
      + '<span class="ludo-cross ludo-cross-h" aria-hidden="true"></span>';
    // 4 Eck-Haeuser mit je 4 Figurenplaetzen (auch ohne 4 Spieler:
    // das Brett ist immer das echte, leere Haeuser bleiben leer).
    for(let pi=0;pi<4;pi++){
      const hx = pi === 1 || pi === 2 ? 7 : 0, hy = pi >= 2 ? 7 : 0;
      cells += `<span class="ludo-house" style="left:${hx/11*100}%;top:${hy/11*100}%;--cell:${LUDO_COLORS[pi]}" aria-hidden="true"></span>`;
      LUDO_HOUSE[pi].forEach(([x,y])=>{
        cells += `<span class="ludo-home-slot" style="left:${ludoPct(x)};top:${ludoPct(y)};--cell:${LUDO_COLORS[pi]}" aria-hidden="true"></span>`;
      });
    }
    // 40 Rundkurs-Felder, Startfelder in Spielerfarbe.
    LUDO_TRACK.forEach(([x,y],a)=>{
      const startPi = LUDO_START_ABS.indexOf(a); const safe85 = LUDO_SAFE_TRACK.includes(a); // 4111
      cells += `<span class="ludo-cell${startPi >= 0 ? ' is-start' : ''}${safe85 ? ' is-safe85' : ''}" data-ludo-track="${a}"${safe85 ? ' data-ludo-safe="1" title="Safe-Punkt – hier wird man nicht geworfen"' : startPi >= 0 ? ' title="Startfeld – hier wird man nicht geworfen"' : ''} style="left:${ludoPct(x)};top:${ludoPct(y)}${startPi >= 0 ? ';--cell:' + LUDO_COLORS[startPi] : ''}" aria-hidden="true">${startPi >= 0 ? '★' : safe85 ? '🛡' : ''}</span>`;
    });
    // 16 Zielfelder zur Mitte, je Spieler 4 in seiner Farbe.
    LUDO_GOAL.forEach((lane,pi)=>lane.forEach(([x,y])=>{
      cells += `<span class="ludo-cell is-goal" style="left:${ludoPct(x)};top:${ludoPct(y)};--cell:${LUDO_COLORS[pi]}" aria-hidden="true"></span>`;
    }));
    // Snapshot 69 (Hats): Mitte = App-Logo (wie Home: 🔥 Fli<b>vanto</b>,
    // vanto pink) auf weissem Rundschild, Farbseiten zu den Zielreihen
    // des Live-Bretts: Rot oben, Blau rechts, Gruen unten, Gelb links
    // (CSS conic + 45deg-Raute, s. live.css).
    cells += '<span class="ludo-center" aria-hidden="true"><span class="ludo-center-badge">'
      + '<img class="ludo-center-logo85" src="/icon.svg?v=147" alt="" loading="lazy" decoding="async" width="512" height="512">' /*153/12335*/
      + '<span class="ludo-center-name">Fli<b>vanto</b></span></span></span>';
    // 106 (6012/6013): Bildschirm-Scherben als echte Splitter-
    // Flaechen (nicht nur Linien) + Arschtritt-Schild, nur bei
    // echtem Schlag (captured aus Server/Diff), nie als Deko.
    if((captured && captured.size) || (blitz108 && blitz108.size)) cells += '<span class="screen-crack85" aria-hidden="true"><svg viewBox="0 0 100 100" preserveAspectRatio="none">'
      + '<polygon points="50,50 50,4 86,14" fill="rgba(255,255,255,.16)"/><polygon points="50,50 97,48 82,88" fill="rgba(191,219,254,.18)"/>'
      + '<polygon points="50,50 48,97 14,84" fill="rgba(255,255,255,.13)"/><polygon points="50,50 3,46 18,12" fill="rgba(254,240,138,.15)"/>'
      + '<polygon points="38,30 62,28 50,50" fill="rgba(255,255,255,.22)"/><polygon points="58,62 40,64 50,50" fill="rgba(191,219,254,.2)"/>'
      + '<path d="M50 50 L50 4 M50 50 L86 14 M50 50 L97 48 M50 50 L82 88 M50 50 L48 97 M50 50 L14 84 M50 50 L3 46 M50 50 L18 12 M38 30 L62 28 L70 44 L58 62 L40 64 L30 46 Z M50 50 L70 44 M50 50 L30 46 M62 28 L86 14 M40 64 L14 84"/></svg></span>'
      + '<span data-ludo-kick-badge aria-hidden="true" style="position:absolute;left:50%;top:8%;transform:translateX(-50%) rotate(-4deg);z-index:21;pointer-events:none;background:linear-gradient(90deg,#f59e0b,#ef4444);color:#fff;font-weight:1000;font-size:clamp(13px,3.6vw,19px);padding:6px 12px;border-radius:999px;box-shadow:0 6px 18px rgba(0,0,0,.55);white-space:nowrap">' + (blitz108 && blitz108.size && !(captured && captured.size) ? '⚡ Blitz! Pflichtwurf verpasst – Figur ins Haus! 💥' : '🦶 Arschtritt! 💥 Scherben!') + '</span>';
    // Zielfeld-Markierung fuer jede bewegbare eigene Figur.
    const myIdx = players126.findIndex(p=>Number(p.user_id) === Number(state.me?.user_id)); // 126 (8015)
    if(myIdx >= 0 && movable.length){
      const myList = tokensOf126(players126[myIdx]);
      movable.forEach(ti=>{
        const pos = myList[ti]; if(pos === undefined) return;
        const dest = pos < 0 ? 0 : pos + diceVal126;
        if(dest > 43) return;
        const [x,y] = ludoXY(myIdx,dest,ti);
        cells += `<span class="ludo-dest" style="left:${ludoPct(x)};top:${ludoPct(y)}" aria-hidden="true"></span>`;
      });
    }
    const seen = {}, cellTotals = {};
    players126.forEach((p,pi)=>{ // 126 (8015)
      tokensOf126(p).forEach((pos,ti)=>{
        const [cx,cy] = ludoXY(pi,pos,ti); const k = cx + ',' + cy;
        cellTotals[k] = (cellTotals[k] || 0) + 1;
      });
    });
    const tokens = players126.map((p,pi)=>{ // 126 (8015)
      const list = tokensOf126(p);
      return list.map((pos,ti)=>{
        const [x,y] = ludoXY(pi,pos,ti);
        const key = x + ',' + y;
        const stackIdx = (seen[key] = (seen[key] || 0) + 1) - 1;
        const [offX,offY,stackScale] = ludoStackOffset(cellTotals[key] || 1,stackIdx); // 4113
        const mine = Number(p.user_id) === Number(state.me?.user_id);
        const can = mine && movable.includes(ti);
        const targetPos = pos < 0 ? 0 : pos + diceVal126; // 126 (8015)
        const style = `left:${ludoPct(x)};top:${ludoPct(y)};--pawn:${LUDO_COLORS[pi % 4]};--stack-scale:${stackScale};transform:translate(calc(-50% + ${offX}%),calc(-58% + ${offY}%)) scale(${stackScale})`;
        const safeKind = ludoSafeKind(pi,pos);
        const where = pos < 0 ? 'im Haus' : pos >= 43 ? 'im Ziel' : pos >= 40 ? 'auf Zielfeld ' + (pos - 39)
          : 'auf Feld ' + (pos + 1) + (safeKind === 'safe' ? ' (Safe-Punkt, nicht werfbar)' : safeKind === 'start' ? ' (Startfeld, nicht werfbar)' : '');
        const isCapture = can && mustCapture && captureSet.has(ti);
        const label = `${nameOf(p)} (${LUDO_NAMES[pi % 4]}) Figur ${ti+1}: ${where}${pos >= 40 ? ', tanzt im Ziel' : ''}${can ? ', ziehen auf ' + (targetPos >= 43 ? 'das Ziel' : targetPos >= 40 ? 'Zielfeld ' + (targetPos - 39) : 'Feld ' + (targetPos + 1)) : ''}${isCapture ? ', Pflichtwurf: wirft den Gegner (Arschtritt)' : can && mustCapture ? ', Achtung: andere Figur ziehen = Blitz-Strafe, Pflichtwurf verpasst' : ''}`;
        const grabbing85 = captured.size && grabber === pi + ':' + ti; // 4112 Packer aus Server/Diff, s. renderGame
        const inner = `<span class="pawn person85${grabbing85 ? ' grabbing85' : ''}" aria-hidden="true"><i class="p-head"></i><i class="p-arm p-arm-l"></i><i class="p-arm p-arm-r"></i><i class="p-body"></i><i class="p-leg p-leg-l"></i><i class="p-leg p-leg-r"></i><b>${ti+1}</b></span>`;
        const cls = 'ludo-token' + (can ? ' is-movable' : mine ? ' is-mine' : '')
          + (pos >= 40 ? ' is-goal-dance' : '') // 108 (6215) Ziel-Figuren tanzen dauerhaft
          + (isCapture ? ' is-capture108' : can && mustCapture ? ' is-blitz-risk108' : '')
          + ((captured.has(pi+':'+ti) || (blitz108 && blitz108.has(pi+':'+ti))) ? ' just-captured' : changed.has(pi+':'+ti) ? ' just-moved' : '');
        return can
          ? `<button type="button" class="${cls}" data-game-action="move" data-extra='{"token":${ti}}' data-pi="${pi}" data-ti="${ti}" style="${style}" aria-label="${esc(label)}">${inner}</button>`
          : `<span class="${cls}" data-pi="${pi}" data-ti="${ti}" style="${style}" role="img" aria-label="${esc(label)}">${inner}</span>`;
      }).join('');
    }).join('');
    // Jeder wuerfelt selbst und sichtbar: Wuerfel mit Name des
    // Wuerflers (Zug-Spieler), eigene Wuerfel-Aktion gross unten.
    const turnPlayer = (game.players || []).find(p=>String(p.seat) === String(game.turn_seat));
    const turnIdx = (game.players || []).indexOf(turnPlayer);
    const turnColor = turnIdx >= 0 ? playerColor(game,turnIdx) : null;
    let dice = '';
    if(diceVal126 && game.phase !== 'roll'){ // 126 (8015) nie roh ins HTML
      const who = game.phase === 'move' && turnPlayer
        ? (game.your_turn ? 'Du hast' : esc(nameOf(turnPlayer)) + ' hat') + ' ' + diceVal126 + ' gewürfelt'
          + (game.your_turn ? ' – leuchtende Figur ziehen' : '')
        : 'Gewürfelt: ' + diceVal126;
      dice = `<div class="dice-row ludo-dice"><span>${who}${turnColor ? ' · ' + esc(turnColor[1]) + 'er Würfel in der Mitte' : ''}</span></div>`; // 109 (6313) genau ein Wuerfel je Spieler
    }else if(game.status === 'active' && game.phase === 'roll' && turnPlayer){
      dice = `<div class="dice-row ludo-dice"><span>${game.your_turn ? 'Du bist dran – tippe auf den Würfel in der Mitte!' : esc(nameOf(turnPlayer)) + ' würfelt selbst …'}${turnColor ? ' (' + esc(turnColor[1]) + 'er Würfel in der Mitte)' : ''}</span></div>`; // 109 (6313)
    }
    /* 129 (8327, Hats 23:09/23:10): EIN Wuerfel passend in
       der Brettmitte (statt 4 Hausecken-Wuerfeln), klein und
       fest, Augen klar, verdeckt nur die Logo-Mitte - keine
       Haus-/Zielfigur (Abstand zur naechsten Zielfigur
       9,09 % Brett, Wuerfel-Halbbreite 3,4 %). Farbe = aktiver
       Spieler und leuchtet in seiner Farbe. Nur der aktive
       Spieler kann ihn antippen/nutzen (Knopf nur bei
       ludoCanRoll = eigener Zug, phase roll, keine laufende
       Animation; gameAction prueft zusaetzlich Host/Gast in
       den 20). Fuer alle anderen ist er reine Anzeige
       (pointer-events:none). Roll-Animation laeuft wie bisher
       als erster Queue-Schritt (anim-play-dice-Gate), nie
       zeitgleich mit Figur/Tritt/Flug/Scherben. */
    const diceBySeat109 = observeDice(game);
    // 130 Nachpruefung: bin ich dran (your_turn, phase roll),
    // ist der Mitte-Wuerfel meiner + antippbar, auch wenn
    // turn_seat kurz veraltet ist - kein Zweit-Knopf noetig.
    const me129 = (game.players || []).find(p=>Number(p.user_id) > 0
      && Number(p.user_id) === Number(state.me?.user_id));
    const active129 = game.status !== 'active' ? null
      : game.your_turn && game.phase === 'roll' && me129 ? me129
      : turnPlayer || null;
    const activeIdx129 = active129
      ? (game.players || []).indexOf(active129) : -1;
    const activeColor129 = activeIdx129 >= 0 ? playerColor(game,activeIdx129) : null;
    const centerVal129 = diceVal126 && game.phase !== 'roll' ? diceVal126
      : active129 ? (diceBySeat109[String(active129.seat)] || [])[0] : null;
    const centerAnim129 = diceVal126 && game.phase !== 'roll'
      ? diceAnimClass(game,[diceVal126]) : '';
    const canRoll129 = !!active129 && game.your_turn
      && Number(active129.user_id) > 0
      && Number(active129.user_id) === Number(state.me?.user_id)
      && ludoCanRoll(game) && !state.gameBusy;
    const centerDie129 = dieHtml(centerVal129,'die-small ' + centerAnim129,activeColor129);
    // 149: is-active stand hinter // im Kommentar und wurde
    // nie gesetzt (aktive Farbe ohne Outline im Live).
    const centerCls129 = 'ludo-center-die ludo-center-die149 ludo-center-die148 ludo-center-die147 ludo-center-die146 ludo-center-die139 ludo-center-die140'
      + (active129 ? ' is-active' : '')
      + (canRoll129 ? ' can-roll' : '');
    const centerStyle129 = activeColor129
      ? ` style="--active-die:${activeColor129[0]};--pc:${activeColor129[0]}"` : ''; // 140 (9448) --pc fuer Funken/Ring in aktiver Farbe
    const centerLabel129 = active129
      ? (canRoll129
        ? `Dein ${activeColor129[1]}er Würfel Mitte – antippen`
        : `${activeColor129[1]}er Würfel in der Mitte, ${nameOf(active129)} ist dran`
          + (centerVal129 ? ': ' + centerVal129 : ''))
      // 139 (9326): Wert auch ohne aktiven Spieler ansagen
      // (Spielende) - inneres role=img wird im aeusseren verschluckt.
      : 'Würfel in der Mitte' + (centerVal129 ? ': ' + centerVal129 : '');
    const centerDice129 = canRoll129
      ? `<button type="button" class="${centerCls129}" data-center-die data-center-die149 data-center-die148 data-center-die147 data-center-die140 data-game-action="roll"${centerStyle129} aria-label="${esc(centerLabel129)}">${centerDie129}</button>`
      : `<span class="${centerCls129}" data-center-die data-center-die149 data-center-die148 data-center-die147 data-center-die140${centerStyle129} role="img" aria-label="${esc(centerLabel129)}">${centerDie129}</span>`;
    return boardViewHtml(`<div class="ludo-board board-3d" role="group" aria-label="Mensch ärgere dich nicht Kreuzbrett: 40 Felder, 4 Eck-Häuser, Zielfelder zur Mitte mit Flivanto-Logo, Rot oben, Blau rechts, Grün unten, Gelb links">${cells}${tokens}${centerDice129}</div>`,'Mensch ärgere dich nicht Brett')
      + dice + ludoClockHtml(game) + ludoRulesHtml(game,captured);
  }
  /* Schritt-Animation ziehen/schlagen: Figuren laufen sichtbar
     Feld fuer Feld vom vorigen Server-Stand zum neuen (Web
     Animations, kein Fake-Stand: Endposition = Server). Geschlagene
     Figur fliegt zurueck ins Haus. Reduced Motion = keine Animation. */
  /* Snapshot 69 (Hats): Erst der Naechste wuerfeln, wenn der Zug
     beendet ist. Server-Signal (KI4): can_roll nur fuer den Spieler
     am Zug in phase 'roll', awaiting_move solange ein Zug offen ist
     (dann can_roll fuer jeden false). Alte Server ohne Signal:
     Fallback your_turn+phase. Zusaetzlich sperrt die sichtbare
     Zug-Animation (Figur huepft/fliegt noch) den Wuerfel-Knopf,
     bis sie zu Ende ist - auch beim Extra-Wurf nach einer 6. */
  function ludoServerCanRoll(game){
    if(!game || game.type !== 'ludo') return false;
    if(game.awaiting_move || game.ludo?.awaiting_move) return false;
    if(game.can_roll === false || game.ludo?.can_roll === false) return false;
    return true;
  }
  function ludoCanRoll(game){
    return !!(game && game.type === 'ludo' && game.status === 'active'
      && game.is_player && game.your_turn && game.phase === 'roll'
      && ludoServerCanRoll(game) && Date.now() >= state.ludoRollLockUntil);
  }
  function ludoRollWaiting(game){
    return !!(game && game.type === 'ludo' && game.status === 'active'
      && game.is_player && game.your_turn && game.phase === 'roll'
      && !ludoCanRoll(game));
  }
  /* Snapshot 106 (KI2, 6011-6020): Mensch-Regeln sichtbar im
     Live (Lobby + Runde), 10s-Zug-Uhr, Pflichtwurf-Blitz,
     Arschtritt/Scherben, Wuerfel echt fluessig.
     Wahrheit: Regeln wie Engine (6=Raus-Pflicht+nochmal, Ziel
     exakt, Safe/Start schlagfrei, kein eigenes Stapeln ausser
     Safe/Start, kein Ueberspringen eigener im Ziel). Die 10s-Uhr
     laeuft ab dem ersten Sehen der Phase (oder Server-Deadline,
     falls geliefert); nur der eigene Zug laeuft nach 10s auto-
     matisch (111/6514: Wurf, sonst Zug mit Pflichtwurf zuerst,
     dann 6-raus/Ziel/weiteste Figur). Fremde Zuege nie - kein
     Fake, der Server bestaetigt jeden Auto-Zug wie einen Tipp. */
  const LUDO_TURN_MS = 10000;
  /* 111 (6514/6515): Auto-Zug-Wahl, ehrlich aus Server-Stand:
     Pflichtwurf schlaegt alles, dann 6 = raus, dann Ziel-Einlauf,
     dann weiteste Figur. Nur eigene ziehbare Figuren, sonst null. */
  function ludoAutoToken(game){
    if(!game || game.type !== 'ludo' || game.status !== 'active'
       || !game.is_player || !game.your_turn || game.phase !== 'move') return null;
    const movable = [...new Set((Array.isArray(game.movable) ? game.movable : []).map(Number) // 126 (8019)
      .filter(ti=>Number.isInteger(ti) && ti >= 0 && ti <= 3))];
    if(!movable.length) return null;
    const {set:capSet,must} = ludoCaptureSet(game);
    if(must){ const hit = movable.find(ti=>capSet.has(ti)); if(hit !== undefined) return hit; }
    const myIdx = myGameIdx(game);
    const rawList126 = myIdx >= 0 && game.tokens && typeof game.tokens === 'object'
      ? (game.tokens[game.players[myIdx].seat]
         || game.tokens[game.players[myIdx].user_id] || []) : [];
    const list = Array.isArray(rawList126) ? rawList126 : []; // 126 (8019)
    const posOf = ti => Number.isFinite(Number(list[ti])) ? Number(list[ti]) : -1;
    if(Number(game.dice) === 6){ const out = movable.find(ti=>posOf(ti) < 0);
      if(out !== undefined) return out; }
    const goal = movable.filter(ti=>posOf(ti) >= 0 && posOf(ti) + Number(game.dice || 0) >= 40
      && posOf(ti) + Number(game.dice || 0) <= 43); // 111 Ziel exakt, kein Ueberschuss
    const pool = goal.length ? goal : movable;
    return pool.slice().sort((a,b)=>posOf(b) - posOf(a) || a - b)[0];
  }
  function ludoRulesHtml(game,captured){
    const kick = captured && captured.size
      ? '<p class="panel-note" role="status" style="font-weight:1000">🦶 Arschtritt! Geschlagene Figur fliegt ins Haus – 💥 Bildschirm-Scherben!</p>' : '';
    return kick + '<details class="panel-note rules134" data-ludo-rules><summary>📜 Regeln</summary><div style="line-height:1.55">'
      + '<strong>6=raus, Pflicht!</strong> + nochmal · Würfel Mitte, Spielerfarbe · '
      + '⏱️ <strong>10s</strong>/Wurf/Zug, dann ⚡ Auto (Pflichtwurf zuerst) · '
      + '🦶 Geschlagen = Arschtritt ins Haus, 💥 Scherben · '
      + '⚠️ Pflichtwurf: kannst du werfen, musst du – sonst ⚡ · '
      + '💃 Ziel-Figuren tanzen · 🛡 Safe/★ Start: kein Werfen · '
      + '🏠 Alle im Haus/Ziel: 3 Versuche für 6 · '
      + '🏁 Ziel exakt, eigene dort nicht überspringen · '
      + '👑 Alle 4 im Ziel = gewonnen.</div></details>';
  }
  function ludoClockKey(game){
    if(!game || game.type !== 'ludo' || game.status !== 'active') return '';
    const lm = game.last_move || game.ludo?.last_move || null;
    // 106: Wurf ohne Zug (6/keine Figur, 3 Haus-Versuche) bleibt
    // in phase 'roll' mit gleichen Figuren - dice/roll_tries/
    // Nachricht/Wurf-Historie unterscheiden die neue 10s-Phase,
    // sonst hinge die Uhr bei 0 und der Pflichtwurf feuerte nie.
    const rolls = game.last_rolls || game.ludo?.last_rolls;
    return [state.room?.id || '',game.id ?? '',game.turn_seat ?? '',game.phase || '',
      game.move_count ?? game.turn_number ?? '',game.dice ?? '',game.roll_tries ?? '',
      Array.isArray(rolls) ? rolls.length : '',game.message || '',
      lm ? [lm.seat,lm.token,lm.from,lm.to].join(':') : '',
      JSON.stringify(game.tokens || {})].join('|');
  }
  function ludoServerDeadline(game,now){
    const raw = Number(game?.turn_deadline_at ?? game?.deadline_at
      ?? game?.ludo?.turn_deadline_at ?? game?.ludo?.deadline_at);
    if(!Number.isFinite(raw) || raw <= 0) return 0;
    const ms = raw < 1e12 ? raw * 1000 : raw;
    // Kaputte/ferne Deadline nie uebernehmen; abgelaufene gibt
    // 1,5s Blitz-Gnadenfrist statt Sofort-Wurf beim Beitreten.
    if(ms > now + LUDO_TURN_MS) return 0;
    return Math.max(ms,now + 1500);
  }
  function clearLudoClock(){
    if(state.ludoClock.tick) clearInterval(state.ludoClock.tick);
    state.ludoClock = {key:'',deadline:0,firedKey:'',tick:null,retries:0};
  }
  function syncLudoClock(game){
    const key = ludoClockKey(game);
    if(!key){ if(state.ludoClock.key) clearLudoClock(); return; }
    if(state.ludoClock.key === key) return;
    if(state.ludoClock.tick) clearInterval(state.ludoClock.tick);
    const now = Date.now();
    state.ludoClock = {key,deadline:ludoServerDeadline(game,now) || now + LUDO_TURN_MS,
      firedKey:'',tick:setInterval(ludoClockTick,250),retries:0};
  }
  function ludoClockLeftMs(){ return Math.max(0,state.ludoClock.deadline - Date.now()); }
  function ludoClockHtml(game){
    if(!game || game.status !== 'active') return '';
    const left = state.ludoClock.key === ludoClockKey(game) ? ludoClockLeftMs() : LUDO_TURN_MS;
    const secs = Math.min(10,Math.ceil(left / 1000)); // 116 (7018) Animations-Verlaengerung zeigt nie 11-14s
    const roll = game.phase === 'roll';
    const label = roll
      ? (game.your_turn ? '⚡ Pflichtwurf in ' + secs + 's – oder selbst würfeln!' : '⚡ Pflichtwurf in ' + secs + 's')
      : (game.your_turn ? '⚡ Auto-Zug in ' + secs + 's – oder selbst ziehen!' : '⏱️ Zug-Uhr ' + secs + 's');
    return '<div data-ludo-clock role="timer" aria-label="10 Sekunden Zug-Uhr, noch ' + secs + ' Sekunden" '
      + 'style="display:flex;align-items:center;gap:8px;margin:8px 0;font-weight:1000">'
      + '<span data-ludo-clock-text>⏱️ ' + secs + 's</span>'
      + '<span aria-hidden="true" style="flex:1;height:10px;border-radius:999px;background:rgba(255,255,255,.14);overflow:hidden">'
      + '<i data-ludo-clock-bar style="display:block;height:100%;width:' + Math.min(100,Math.round(left / LUDO_TURN_MS * 100))
      + '%;border-radius:999px;background:linear-gradient(90deg,#22c55e,#eab308,#ef4444)"></i></span>'
      + '<span data-ludo-clock-label>' + esc(label) + '</span></div>';
  }
  function ludoClockTick(){
    const game = state.room?.game;
    const key = ludoClockKey(game?.type === 'tictactoe' ? {...game,type:'tic-tac-toe'} : game);
    if(!key || key !== state.ludoClock.key){ syncLudoClock(game); return; }
    const now = Date.now();
    // Hintergrund: Uhr ehrlich anhalten (mind. 3s Gnadenfrist bei
    // Rueckkehr), kein Ueberraschungs-Wurf aus dem Hintergrund.
    if(document.hidden){ state.ludoClock.deadline = Math.max(state.ludoClock.deadline,now + 3000); return; }
    const left = ludoClockLeftMs(), secs = Math.min(10,Math.ceil(left / 1000)); // 116 (7018) s. ludoClockHtml
    const box = $('[data-ludo-clock]',els.activeGame);
    if(box){
      const txt = $('[data-ludo-clock-text]',box), bar = $('[data-ludo-clock-bar]',box),
        lab = $('[data-ludo-clock-label]',box);
      if(txt) txt.textContent = (left <= 3000 ? '⚡ ' : '⏱️ ') + secs + 's';
      if(bar) bar.style.width = Math.min(100,Math.round(left / LUDO_TURN_MS * 100)) + '%'; // 116 (7018)
      box.setAttribute('aria-label','10 Sekunden Zug-Uhr, noch ' + secs + ' Sekunden');
      if(lab && left > 0) lab.textContent = game.phase === 'roll'
        ? (game.your_turn ? '⚡ Pflichtwurf in ' + secs + 's – oder selbst würfeln!' : '⚡ Pflichtwurf in ' + secs + 's')
        : (game.your_turn ? '⚡ Auto-Zug in ' + secs + 's – oder selbst ziehen!' : '⏱️ Zug-Uhr ' + secs + 's');
      if(lab && left <= 0) lab.textContent = game.phase === 'roll' ? '⚡ Pflichtwurf-Blitz!' : '⚡ Auto-Zug-Blitz!';
    }
    // Wurf-Knopf blitzt in den letzten 3s (nur Anzeige).
    $$('[data-game-action="roll"]',els.activeGame).forEach(b=>{
      b.style.boxShadow = left <= 3000 && game.your_turn ? '0 0 0 3px #facc15,0 0 22px #f59e0b' : '';
    });
    if(left > 0 || state.ludoClock.firedKey === key) return;
    /* 111 (6514): 10s Zug auto - Wurf UND Zug, aber nur eigener
       Zug, erst ⚡ als eigener Queue-Schritt, danach Server-Aktion
       wie ein Tipp (kein Fake-Stand). Key-Check nach dem Blitz:
       wer waehrenddessen selbst gezogen hat, dem wird die neue
       Phase nicht gestohlen. Fehler = 3s spaeter ehrlich retry. */
    const autoRoomId = state.room?.id, autoGen = state.roomGen;
    const autoRetry111 = () => { if(state.ludoClock.key === key
      && ludoClockKey(state.room?.game) === key
      && (state.ludoClock.retries = (state.ludoClock.retries || 0) + 1) <= 3){
        state.ludoClock.firedKey = '';
        state.ludoClock.deadline = Date.now() + 3000; } }; // 111 max 3x, kein Toast-Spam
    const autoAllowed111 = game.is_player && (isHost() || state.me?.role === 'guest')
      && inLiveVideo(state.me?.user_id); // 116 (7014/7018) 20. Gast: kein Blitz, kein Auto-Zug, keine Retry-Spam-Schleife
    if(game.phase === 'roll' && game.your_turn && autoAllowed111){
      if(!ludoCanRoll(game) || state.gameBusy) return; // naechster Tick
      state.ludoClock.firedKey = key;
      enqueueAnim('ludo-blitz',650,()=>showBlitz108(),{essential:true})
        .then(async ok117=>{
          if(!ok117){ autoRetry111(); return; } // 117 (7118) Blitz abgelehnt: kein Auto-Zug zeitgleich zur Animation
          if(!sameSession(autoRoomId,autoGen)) return;
          const g = state.room?.game;
          if(!g || ludoClockKey(g) !== key || g.phase !== 'roll'
             || !g.your_turn || !ludoCanRoll(g) || state.gameBusy) return;
          toast('⚡ Pflichtwurf-Blitz! 10s um – der Würfel rollt selbst.');
          if(!(await gameAction('roll'))) autoRetry111();
        });
    }else if(game.phase === 'move' && game.your_turn && autoAllowed111){
      if(state.gameBusy) return; // naechster Tick, kein Doppel-Zug
      const token111 = ludoAutoToken(game);
      state.ludoClock.firedKey = key;
      if(token111 === null){
        // 126 (8018): Uhr starb hier fuer immer (firedKey gesetzt,
        // kein Retry/Poll) - jetzt Blitz im Queue-Schritt, dann
        // Stand holen und max. 3x nach 3 s ehrlich erneut pruefen.
        enqueueAnim('ludo-blitz',650,()=>showBlitz108(),{essential:true})
          .then(ok126=>{ if(ok126 && sameSession(autoRoomId,autoGen)) pollRoom(); autoRetry111(); });
        toast('⚡ 10s um – aber keine Figur ziehbar.');
        return;
      }
      const must111 = ludoCaptureSet(game).must;
      enqueueAnim('ludo-blitz',650,()=>showBlitz108(),{essential:true})
        .then(async ok117=>{
          if(!ok117){ autoRetry111(); return; } // 117 (7118) Blitz abgelehnt: kein Auto-Zug zeitgleich zur Animation
          if(!sameSession(autoRoomId,autoGen)) return;
          const g = state.room?.game;
          if(!g || ludoClockKey(g) !== key || state.gameBusy) return;
          const token = ludoAutoToken(g);
          if(token === null) return;
          toast(must111
            ? '⚡ 10s um – Pflichtwurf automatisch: Figur ' + (token + 1) + ' wirft! 🦶'
            : '⚡ 10s um – Auto-Zug: Figur ' + (token + 1) + ' zieht.');
          if(!(await gameAction('move',{token}))) autoRetry111();
        });
    }else{
      state.ludoClock.firedKey = key; // fremder Zug: nie auto, kein Fake-Blitz
    }
  }
  /* Wuerfel echt fluessig: WAAPI-Tumble (drehen+springen, weich
     auslaufend) + Augen wechseln im Flug und landen exakt auf
     dem Server-Ergebnis (Aria-Label bleibt das echte Ergebnis).
     Nur bei neuem Wurf (die-roll-Klasse), Reduced Motion = aus. */
  /* 129 (Hats 23:12): Mitte-Wuerfel rollt fluessig ueber das
     Brett (Mitte -> links oben -> rechts unten -> Mitte),
     aktive Farbe leuchtet (CSS). Figuren im Weg fallen NUR
     als Animation um und stehen am exakt gleichen Punkt
     wieder auf: nur transform, left/top/Spielstand bleiben
     unveraendert, kein Server-Zug daraus. Strikt sequentiell
     in einem Queue-Schritt: erst rollt der Wuerfel zu Ende
     und landet in der Mitte, dann faellt jede getroffene
     Figur einzeln um + steht wieder auf, erst danach laeuft
     der naechste Queue-Schritt (Figur zieht). */
  const LUDO_ROLL_PATH129 = [[50,50],[78,22],[50,50]]; // 134 gerade Linie Mitte->Seite->dieselbe Linie zurueck, kein Kreisen/Dreieck
  const LUDO_ROLL_MS129 = 1250, /* 133 Rollen lesbar + Landen-Halt */ LUDO_KNOCK_MS129 = 260, LUDO_MAGIC_MS129 = 380; // 129 Zauber-Funken eigener Schritt
  function ludoRollHits129(){
    const board = els.activeGame?.querySelector('.ludo-board');
    if(!board) return [];
    const distSeg = (px,py,ax,ay,bx,by)=>{
      const dx = bx-ax, dy = by-ay, len2 = dx*dx + dy*dy || 1;
      const t = Math.max(0,Math.min(1,((px-ax)*dx + (py-ay)*dy) / len2));
      return {d:Math.hypot(px-(ax+t*dx),py-(ay+t*dy)),t};
    };
    const hits = [];
    $$('.ludo-token',board).forEach(el=>{
      const x = parseFloat(el.style.left), y = parseFloat(el.style.top);
      if(!Number.isFinite(x) || !Number.isFinite(y)) return;
      let best = null;
      for(let i=0;i<LUDO_ROLL_PATH129.length-1;i++){
        const [ax,ay] = LUDO_ROLL_PATH129[i], [bx,by] = LUDO_ROLL_PATH129[i+1];
        const r = distSeg(x,y,ax,ay,bx,by);
        if(!best || r.d < best.d) best = {d:r.d,order:i + r.t};
      }
      if(best && best.d < 6.5) hits.push({el,order:best.order});
    });
    return hits.sort((a,b)=>a.order-b.order).map(h=>h.el);
  }
  function ludoCenterRollMs129(){
    return LUDO_ROLL_MS129 + LUDO_MAGIC_MS129
      + ludoRollHits129().length * LUDO_KNOCK_MS129;
  }
  /* 129 (Hats 23:13 Zauber): Magische Funken in aktiver
     Spielerfarbe als eigener sequentieller Schritt - erst
     rollt der Wuerfel in die Mitte, dann Funken-Burst,
     dann fallen Figuren um/stehen auf. Nur Anzeige, kein
     Spielstand, Knoten wird danach entfernt. */
  function ludoMagicSparks129(){
    const board = els.activeGame?.querySelector('.ludo-board');
    const die = els.activeGame?.querySelector('.ludo-center-die');
    if(!board || !die) return Promise.resolve();
    board.querySelectorAll('.ludo-magic-sparks').forEach(el=>el.remove());
    const wrap = document.createElement('span');
    wrap.className = 'ludo-magic-sparks';
    wrap.setAttribute('aria-hidden','true');
    const color = die.style.getPropertyValue('--active-die') || '#facc15';
    wrap.style.setProperty('--spark',color);
    for(let i=0;i<12;i++){
      const spark = document.createElement('i');
      const angle = i * 30, dist = 34 + (i % 3) * 14;
      spark.textContent = i % 3 === 0 ? '✦' : '✧';
      spark.style.setProperty('--sx',Math.round(Math.cos(angle*Math.PI/180)*dist) + 'px');
      spark.style.setProperty('--sy',Math.round(Math.sin(angle*Math.PI/180)*dist) + 'px');
      spark.style.animationDelay = (i % 4) * 30 + 'ms';
      wrap.appendChild(spark);
    }
    board.appendChild(wrap);
    return new Promise(resolve=>setTimeout(()=>{
      wrap.remove(); resolve();
    },LUDO_MAGIC_MS129));
  }
  async function ludoKnockDown129(hits){
    for(const el of hits){ // einzeln, nie zeitgleich
      if(!el.isConnected || !el.animate) continue;
      const base = el.style.transform || 'translate(-50%,-58%)';
      const dir = Math.random() < .5 ? -1 : 1;
      try{
        await el.animate([
          {transform:base + ' rotate(0deg)'},
          {transform:base + ' rotate(' + (dir*82) + 'deg) translateY(6%)',offset:.45},
          {transform:base + ' rotate(' + (dir*82) + 'deg) translateY(6%)',offset:.62},
          {transform:base + ' rotate(' + (dir*-8) + 'deg)',offset:.88},
          {transform:base + ' rotate(0deg)'} // exakt gleicher Punkt
        ],{duration:LUDO_KNOCK_MS129,easing:'ease-in-out'}).finished;
      }catch(e){}
    }
  }

  /* 133 (8728, Hats 23:49): Zauber-Wuerfel ROLLT statt zu
     kreisen. Vorher: Weg im Dreieck + rotateX/Y/Z je 720deg
     + scale(1.12) + Zufalls-Augen = Kreisen/Taumeln in der
     Luft. Jetzt echtes Rollen ueber die Kante: je Wuerfel-
     breite Weg genau ein Kipp-Schritt (90deg), Drehachse
     senkrecht zur Fahrtrichtung (rotate3d, kein rotateZ-
     Spin, kein Scale, kein Abheben), alte Flaeche kippt
     0->45deg weg, neue Flaeche kommt -45->0 herunter,
     Augen wechseln genau am Kipp-Punkt auf die echte
     Nachbarflaeche (Gegenseiten Summe 7, Reihenfolge wie
     ein echter Wuerfel), Tempo nimmt ab (Offsets gebacken),
     landet flach in der Mitte und bleibt kurz klar stehen
     (Ergebnis = Server-Wert), erst dann Funken/Umfallen
     als eigene Queue-Schritte. */
  function ludoCenterRoll133(boardW,dieW,finalValue,endTransform){
    const pts = LUDO_ROLL_PATH129;
    const px = pct => (pct - 50) / 100 * boardW;
    const segs = [];
    let totalDist = 0;
    for(let i=0;i<pts.length-1;i++){
      const dx = px(pts[i+1][0]) - px(pts[i][0]);
      const dy = px(pts[i+1][1]) - px(pts[i][1]);
      const dist = Math.hypot(dx,dy);
      const tips = Math.max(2,Math.min(12,Math.round(dist / Math.max(12,dieW))));
      segs.push({x0:px(pts[i][0]),y0:px(pts[i][1]),dx,dy,dist,tips,
        ux:dist ? dx/dist : 1, uy:dist ? dy/dist : 0});
      totalDist += dist;
    }
    const totalTips = segs.reduce((a,g)=>a+g.tips,0);
    // Fahrtrichtung je Kipp-Schritt (West/Ost dominant):
    // Rollen nach West = neue Oberseite ist die Westflaeche.
    const dirs = [];
    segs.forEach(g=>{ for(let i=0;i<g.tips;i++) dirs.push(g.dx < 0 ? 'west' : 'east'); });
    const rollOnce = (o,dir) => dir === 'west'
      ? {top:o.west,bottom:o.east,east:o.top,west:o.bottom,north:o.north,south:o.south}
      : {top:o.east,bottom:o.west,east:o.bottom,west:o.top,north:o.north,south:o.south};
    // Startlage so waehlen, dass die echte Kipp-Folge exakt
    // auf dem Server-Ergebnis landet (Nord/Sued-Paar ohne
    // Ergebnis, Rest bildet den Ost-West-Zyklus).
    const pair = [[1,6],[2,5],[3,4]].find(pr=>!pr.includes(finalValue)) || [1,6];
    const rest = [1,2,3,4,5,6].filter(v=>!pair.includes(v));
    let orient = null, tops = null;
    for(const startTop of rest){
      let o = {top:startTop,bottom:7-startTop,
        east:rest.find(v=>v !== startTop && v !== 7-startTop),
        north:pair[0],south:pair[1]};
      o.west = 7 - o.east;
      const seq = [o.top];
      dirs.forEach(d=>{ o = rollOnce(o,d); seq.push(o.top); });
      if(seq[seq.length-1] === finalValue){ orient = o; tops = seq; break; }
    }
    if(!tops) tops = Array.from({length:totalTips+1},()=>finalValue);
    const frames = [], switches = [];
    // Landen: letzte 8 % flach stehen (Ergebnis klar lesbar),
    // davor Abbremsen ueber gebackene Offsets (linear WAAPI).
    const rollEnd = 0.92;
    // Ease-out: t = 1-(1-s)^0.65 - fruehe Kipp-Schritte
    // schnell, letzte langsam (Wuerfel rollt aus).
    const offsetOf = distDone => rollEnd * (1 - Math.pow(
      1 - (totalDist ? distDone/totalDist : 1), 0.65));
    let distDone = 0, tipIdx = 0;
    const frame = (x,y,ax,ay,deg,off) => ({transform:
      'translate(' + x.toFixed(1) + 'px,' + y.toFixed(1) + 'px)'
      + ' rotate3d(' + ax.toFixed(3) + ',' + ay.toFixed(3) + ',0,'
      + deg.toFixed(1) + 'deg)', offset:Math.min(1,Math.max(0,off))});
    segs.forEach(g=>{
      // Drehachse senkrecht zur Fahrt: omega = z x v
      const ax = -g.uy, ay = g.ux;
      for(let i=0;i<g.tips;i++){
        const f0 = i/g.tips, fm = (i+0.5)/g.tips, f1 = (i+1)/g.tips;
        const at = f => [g.x0 + g.dx*f, g.y0 + g.dy*f];
        if(tipIdx === 0) frames.push(frame(...at(f0),ax,ay,0,0));
        frames.push(frame(...at(fm),ax,ay,45,offsetOf(distDone + g.dist*fm)));
        // Augenwechsel genau am Kipp-Punkt (45/-45, gleiche
        // Verkürzung) auf die echte Nachbarflaeche.
        switches.push({offset:offsetOf(distDone + g.dist*fm),
          value:tops[tipIdx+1]});
        frames.push(frame(...at(fm),ax,ay,-45,offsetOf(distDone + g.dist*fm)));
        frames.push(frame(...at(f1),ax,ay,0,offsetOf(distDone + g.dist*f1)));
        tipIdx++;
      }
      distDone += g.dist;
    });
    frames.push({transform:'translate(0px,0px) ' + endTransform,offset:1});
    return {frames,switches,tops,totalTips,
      startValue:tops[0],finalValue};
  }
  function animateDiceFluid(){
    if(window.matchMedia?.('(prefers-reduced-motion: reduce)').matches) return;
    $$('.die3d.die-roll',els.activeGame).forEach(el=>{
      if(!el.animate || el.dataset.fluidDone) return;
      el.dataset.fluidDone = '1';
      el.style.animation = 'none'; // 110 (6417) nur WAAPI, nicht CSS+WAAPI zeitgleich am selben Wuerfel
      const end = state.boardView.mode === '2d' ? 'none' : 'rotateX(14deg) rotateZ(-7deg)';
      const center129 = el.closest('.ludo-center-die');
      if(center129){
        const board129 = els.activeGame?.querySelector('.ludo-board');
        const w129 = board129?.getBoundingClientRect?.().width || 320;
        const dieW133 = el.getBoundingClientRect?.().width || 30;
        const hits129 = ludoRollHits129();
        const cells133 = [...el.querySelectorAll('i')];
        const finalVal133 = cells133.filter(c=>c.classList.contains('pip')).length;
        const faces133 = {1:[4],2:[0,8],3:[0,4,8],4:[0,2,6,8],5:[0,2,4,6,8],6:[0,2,3,5,6,8]};
        const showFace133 = v => { const f = faces133[v] || [];
          cells133.forEach((c,ci)=>c.classList.toggle('pip',f.includes(ci))); };
        try{
          // 133: echtes Rollen (s. ludoCenterRoll133), Augen
          // nur am Kipp-Punkt auf Nachbarflaechen, Ergebnis
          // landet flach + bleibt stehen, dann Funken/Umfallen.
          const roll133 = ludoCenterRoll133(w129,dieW133,
            finalVal133 >= 1 && finalVal133 <= 6 ? finalVal133 : 6,end);
          if(cells133.length === 9) showFace133(roll133.startValue);
          const anim133 = el.animate(roll133.frames,
            {duration:LUDO_ROLL_MS129,easing:'linear'});
          if(cells133.length === 9){
            roll133.switches.forEach(sw=>setTimeout(()=>{
              if(el.isConnected) showFace133(sw.value);
            },Math.round(sw.offset * LUDO_ROLL_MS129)));
            setTimeout(()=>{ if(el.isConnected) showFace133(finalVal133); },
              LUDO_ROLL_MS129 - 60); // Ergebnis sicher = Server
          }
          // 140 (9449): Abgebrochen/neu gezeichnet/Raumwechsel = keine
          // Geister-Funken oder Umfaller auf dem neuen Brett.
          anim133.finished.then(()=>{
              if(el.isConnected && center129.isConnected
                && els.activeGame?.contains(center129)) return ludoMagicSparks129();
            }).then(()=>{ if(el.isConnected) return ludoKnockDown129(hits129); })
            .catch(()=>{});
        }catch(e){ if(cells133.length === 9) showFace133(finalVal133); }
      }else{
        try{ el.animate([
          {transform:'translateY(0) rotateX(0deg) rotateY(0deg) rotateZ(0deg) scale(1)'},
          {transform:'translateY(-34px) rotateX(260deg) rotateY(180deg) rotateZ(140deg) scale(1.14)',offset:.32},
          {transform:'translateY(4px) rotateX(520deg) rotateY(360deg) rotateZ(300deg) scale(.94)',offset:.62},
          {transform:'translateY(-12px) rotateX(650deg) rotateY(450deg) rotateZ(350deg) scale(1.05)',offset:.82},
          {transform:end}
        ],{duration:950,easing:'cubic-bezier(.15,.9,.25,1)'}); }catch(e){}
      }
      const cells = [...el.querySelectorAll('i')];
      if(cells.length !== 9) return;
      // 142 (9636): finalPips wurde NACH showFace(startValue)
      // gelesen - der Restore-Timer unten setzte damit die
      // STARTflaeche als Endergebnis (gleiche -60ms wie der
      // echte Ergebnis-Timer, aber spaeter registriert = er
      // gewann). Mitte-Wuerfel zeigte nach dem Rollen die
      // falsche Zahl, bis ein Poll neu zeichnete. Mitte hat
      // ihren eigenen Ergebnis-Timer, hier nichts wiederherstellen.
      if(center129) return;
      const finalPips = cells.map(c=>c.classList.contains('pip'));
      if(!finalPips.some(Boolean)) return;
      const faces = {1:[4],2:[0,8],3:[0,4,8],4:[0,2,6,8],5:[0,2,4,6,8],6:[0,2,3,5,6,8]};
      (center129 ? [] : [0,80,170,280,410,560]) /* 133 Mitte: keine Zufalls-Augen */.forEach((delay,i)=>{
        setTimeout(()=>{
          if(!el.isConnected) return;
          const face = faces[1 + ((i * 5 + Math.floor(Math.random() * 6)) % 6)];
          cells.forEach((c,ci)=>c.classList.toggle('pip',face.includes(ci)));
        },delay);
      });
      setTimeout(()=>{ if(el.isConnected)
        cells.forEach((c,ci)=>c.classList.toggle('pip',finalPips[ci])); },
        760); // Augen landen exakt auf Server-Ergebnis (142 Mitte s. oben)
    });
  }
  /* 108 (6216): Arschtritt/Flug/Scherben/Blitz sind getrennte
     Queue-Schritte, nie zeitgleich: erst Bein+Schild (kick),
     dann fliegt der Geschlagene (fly), dann erst Scherben
     (shatter, CSS-Gate .anim-play-shatter). Blitz ebenso erst
     ⚡-Overlay, dann Flug, dann Scherben. */
  function animateLudoKick(captured,grabber,phase = 'kick'){
    if(window.matchMedia?.('(prefers-reduced-motion: reduce)').matches) return;
    if(phase === 'kick'){
      const badge = $('[data-ludo-kick-badge]',els.activeGame);
      if(badge?.animate) try{ badge.animate([
        {transform:'translateX(-50%) rotate(-4deg) scale(.6)',opacity:0},
        {transform:'translateX(-50%) rotate(3deg) scale(1.18)',opacity:1,offset:.45},
        {transform:'translateX(-50%) rotate(-4deg) scale(1)',opacity:1}
      ],{duration:650,easing:'cubic-bezier(.2,1.4,.3,1)'}); }catch(e){}
      if(grabber){
        const [pi,ti] = String(grabber).split(':'); // 126 (8019)
        if(!/^[0-3]$/.test(pi) || !/^[0-3]$/.test(ti)) return;
        const leg = els.activeGame.querySelector(
          `.ludo-token[data-pi="${pi}"][data-ti="${ti}"] .p-leg-r`);
        if(leg?.animate) try{ leg.animate([
          {transform:'rotate(-9deg)'},{transform:'rotate(-98deg)',offset:.38},
          {transform:'rotate(34deg)',offset:.68},{transform:'rotate(-9deg)'}
        ],{duration:700,easing:'ease-in-out'}); }catch(e){}
      }
      return;
    }
    if(phase !== 'fly' || !captured || !captured.size) return;
    let flyDelay114 = 0; // 114 mehrere Geschlagene nacheinander
    captured.forEach(k=>{
      const [pi,ti] = String(k).split(':'); // 126 (8019)
      if(!/^[0-3]$/.test(pi) || !/^[0-3]$/.test(ti)) return; // kein Selector aus Fremd-Key
      const el = els.activeGame.querySelector(`.ludo-token[data-pi="${pi}"][data-ti="${ti}"]`);
      if(!el?.animate) return;
      const base = el.style.transform || 'translate(-50%,-58%)';
      try{ el.animate([
        {transform:base + ' rotate(0deg) scale(1)'},
        {transform:base + ' translateY(-46px) rotate(160deg) scale(1.22)',offset:.45},
        {transform:base + ' rotate(360deg) scale(1)'}
      ],{duration:900,delay:flyDelay114,fill:'backwards',easing:'cubic-bezier(.2,.8,.3,1)'}); }catch(e){}
      flyDelay114 += 900;
    });
  }
  function showBlitz108(){
    const board = els.activeGame?.querySelector('.ludo-board') || els.activeGame;
    if(!board) return;
    board.querySelectorAll('.blitz108').forEach(el=>el.remove());
    const bolt = document.createElement('span');
    bolt.className = 'blitz108'; bolt.setAttribute('aria-hidden','true');
    bolt.textContent = '⚡';
    board.appendChild(bolt);
    setTimeout(()=>bolt.remove(),650); // 110 (6416) exakt Queue-Ende
  }
  /* Dauer wie animateLudoTokens: je Figur min(1400, 260 +
     Schritte*170). 114 (6818): Mehrere geaenderte Figuren laufen
     NACHEINANDER, nie zeitgleich - Dauer ist die Summe, nicht das
     Maximum. Geschlagene/Blitz (exclude) fliegen erst im Flug. */
  function ludoTurnAnimMs(game,prevTokens,exclude114){
    if(!game || game.type !== 'ludo' || !prevTokens) return 0;
    if(window.matchMedia?.('(prefers-reduced-motion: reduce)').matches) return 0;
    let ms = 0;
    (Array.isArray(game.players) ? game.players : []).slice(0,4).forEach((p,pi)=>{ // 126 (8019)
      if(!p || typeof p !== 'object') return;
      const nowRaw = game.tokens && typeof game.tokens === 'object' ? (game.tokens[p.seat] || game.tokens[p.user_id] || []) : [];
      const wasRaw = prevTokens && typeof prevTokens === 'object' ? (prevTokens[p.seat] || prevTokens[p.user_id] || []) : [];
      const now = Array.isArray(nowRaw) ? nowRaw.slice(0,4) : [];
      const was = Array.isArray(wasRaw) ? wasRaw : [];
      now.forEach((pos,ti)=>{
        const before = was[ti];
        if(before === undefined || before === pos) return;
        if(exclude114 && exclude114.has(pi + ':' + ti)) return;
        const steps = (pos < 0 && before >= 0) || before < 0 ? 2
          : Math.max(2,pos - before + 1);
        ms += Math.min(1400,260 + steps * 170);
      });
    });
    return ms;
  }
  function animateLudoTokens(game,prevTokens,exclude108){
    if(!prevTokens || !els.activeGame) return;
    if(window.matchMedia?.('(prefers-reduced-motion: reduce)').matches) return;
    let delay114 = 0; // 114 Figuren nacheinander, nie zeitgleich
    (Array.isArray(game.players) ? game.players : []).slice(0,4).forEach((p,pi)=>{ // 126 (8019)
      if(!p || typeof p !== 'object') return;
      const nowRaw = game.tokens && typeof game.tokens === 'object' ? (game.tokens[p.seat] || game.tokens[p.user_id] || []) : [];
      const wasRaw = prevTokens && typeof prevTokens === 'object' ? (prevTokens[p.seat] || prevTokens[p.user_id] || []) : [];
      const now = Array.isArray(nowRaw) ? nowRaw.slice(0,4) : [];
      const was = Array.isArray(wasRaw) ? wasRaw : [];
      now.forEach((pos,ti)=>{
        const before = was[ti];
        if(before === undefined || before === pos) return;
        if(exclude108 && exclude108.has(pi + ':' + ti)) return; // 108 fliegt erst im Flug-Schritt
        const el = els.activeGame.querySelector(`.ludo-token[data-pi="${pi}"][data-ti="${ti}"]`);
        if(!el || !el.animate) return;
        const steps = [];
        if(pos < 0 && before >= 0){ // geschlagen: zurueck ins Haus
          steps.push(before,-1);
        }else if(before < 0){
          steps.push(-1,pos);
        }else{
          for(let q=before;q<=pos;q++) steps.push(q);
        }
        if(steps.length < 2) return;
        /* 109 (6315): Nur transform/opacity animieren (60 fps,
           kein Layout-Thrash durch left/top je Frame). Endposition
           steht schon im DOM (Server-Stand), der Lauf ist ein
           transform-Versatz von der alten zur neuen Zelle in
           Element-% (Figur = 10,5 % Brettbreite, Zelle = 100/11 %),
           Stapel-Versatz/Skalierung der Basis bleibt erhalten. */
        const base109 = el.style.transform || 'translate(-50%,-58%)';
        const scale109 = Number((base109.match(/scale\(([\d.]+)\)/) || [])[1]) || 1;
        const [fx109,fy109] = ludoXY(pi,steps[steps.length - 1],ti);
        const cellPct109 = (100 / 11) / 10.5 * 100 / scale109;
        const frames = steps.map((q,i)=>{
          const [x,y] = ludoXY(pi,q,ti);
          const hop109 = i > 0 && i < steps.length - 1 ? -24 : 0;
          return { offset: steps.length === 1 ? 1 : i/(steps.length-1),
            transform: base109 + ' translate(' + ((x - fx109) * cellPct109).toFixed(1)
              + '%,' + ((y - fy109) * cellPct109 + hop109).toFixed(1) + '%)' };
        });
        const dur114 = Math.min(1400,260 + steps.length*170);
        try{ el.animate(frames,{duration:dur114,delay:delay114,fill:'backwards',easing:'ease-in-out'}); }catch(e){}
        delay114 += dur114; // naechste Figur erst, wenn diese steht
      });
    });
  }
  /* Snapshot 59 (KI2, 1311-1320): Mau-Mau im Live, echt spielbar.
     Vertrag mit der Engine (KI4): State-View-Felder hand (nur eigene
     Karten-IDs wie 'herz-7'/'pik-bube'), hand_counts {seat:n},
     discard_top, discard_count, draw_count, current_suit,
     wished_suit, pending_draw, phase 'play'|'ended',
     legal_cards [IDs], can_draw, can_pass,
     last_move {seat,action,card}. Zuege ueber /live/game/move:
     {action:'play_card',card,wish?} (wish nur bei Bube),
     {action:'draw_card'}, {action:'pass'}. Nur Host + Gaeste
     spielen, keine Bots, Zuschauer sehen nur Karten-Anzahlen. */
  const MAU_SUITS = {
    herz:{sym:'♥',name:'Herz',red:true}, karo:{sym:'♦',name:'Karo',red:true},
    pik:{sym:'♠',name:'Pik',red:false}, kreuz:{sym:'♣',name:'Kreuz',red:false}
  };
  const MAU_RANKS = {'7':'7','8':'8','9':'9','10':'10',bube:'Bube',dame:'Dame',koenig:'König',ass:'Ass'};
  const MAU_RANK_SHORT = {'7':'7','8':'8','9':'9','10':'10',bube:'B',dame:'D',koenig:'K',ass:'A'};
  function mauCardId(c){
    if(c == null) return '';
    if(typeof c === 'string') return c;
    const suit = c.suit || c.s || '', rank = c.rank || c.r || '';
    return suit && rank ? suit + '-' + rank : '';
  }
  function parseMauCard(c){
    const id = mauCardId(c);
    const cut = id.indexOf('-');
    if(cut < 1) return {id,suit:'',rank:'',valid:false};
    let suit = id.slice(0,cut).toLowerCase(), rank = id.slice(cut + 1).toLowerCase();
    if(rank === 'könig') rank = 'koenig';
    return {id,suit,rank,valid:!!MAU_SUITS[suit] && !!MAU_RANKS[rank]};
  }
  function mauCardLabel(c){
    const p = parseMauCard(c);
    return p.valid ? MAU_SUITS[p.suit].name + ' ' + MAU_RANKS[p.rank] : (p.id || 'Karte');
  }
  function mauSuitLabel(suit){
    const s = MAU_SUITS[String(suit || '').toLowerCase()];
    return s ? s.sym + ' ' + s.name : '';
  }
  function mauFaceHtml(c){
    const p = parseMauCard(c);
    if(!p.valid) return `<span class="mau-face"><b>${esc(p.id || '?')}</b><span class="mau-center">🃏</span><i>${esc(p.id || '?')}</i></span>`;
    const s = MAU_SUITS[p.suit], corner = MAU_RANK_SHORT[p.rank] + s.sym;
    return `<span class="mau-face${s.red ? ' is-red' : ''}"><b>${corner}</b><span class="mau-center" aria-hidden="true">${s.sym}</span><i>${corner}</i></span>`;
  }
  function mauView(game){
    const nest = (game.mau_mau && typeof game.mau_mau === 'object') ? game.mau_mau
      : (game.maumau && typeof game.maumau === 'object') ? game.maumau : null;
    const pick = k => (nest && nest[k] !== undefined) ? nest[k] : game[k];
    return {
      hand:Array.isArray(pick('hand')) ? pick('hand').slice(0,32).map(mauCardId).filter(Boolean) : [], // 127 (8115) Mau-Deck=32, Junk-Liste friert kein Handy ein
      hand_counts:pick('hand_counts') || {},
      discard_top:mauCardId(pick('discard_top')) || null,
      discard_count:pick('discard_count'), draw_count:pick('draw_count'),
      current_suit:pick('current_suit') || null, wished_suit:pick('wished_suit') || null,
      pending_draw:Number(pick('pending_draw') || 0),
      phase:pick('phase') || (game.status === 'ended' ? 'ended' : 'play'),
      legal_cards:Array.isArray(pick('legal_cards')) ? pick('legal_cards').slice(0,32).map(mauCardId).filter(Boolean) : [], // 127 (8115)
      can_draw:!!pick('can_draw'), can_pass:!!pick('can_pass'),
      last_move:pick('last_move') || null
    };
  }
  function mauCount(view,p){
    const n = view.hand_counts?.[p.seat] ?? view.hand_counts?.[p.user_id];
    return n == null || !Number.isFinite(Number(n)) ? null : countOf(n); // 93
  }
  function mauIllegalHint(view){
    if(view.pending_draw > 0){
      const seven = view.legal_cards.some(id=>parseMauCard(id).rank === '7');
      return 'Gerade sind ' + view.pending_draw + ' Karten zu ziehen'
        + (seven ? ' – oder lege eine 7, um sie weiterzugeben.' : ' – tippe auf „Ziehen“.');
    }
    const suit = mauSuitLabel(view.wished_suit || view.current_suit);
    const top = parseMauCard(view.discard_top || '');
    const rank = top.valid ? MAU_RANKS[top.rank] : '';
    return 'Diese Karte passt nicht. Lege ' + (suit || 'die passende Farbe')
      + (rank ? ' oder ' + rank : '') + ' – oder einen Buben für eine Wunschfarbe.';
  }
  function mauHtml(game){
    const view = mauView(game);
    const players = game.players || [];
    const meIdx = myGameIdx(game);
    const ended = view.phase === 'ended' || game.status === 'ended';
    const active = game.status === 'active' && !ended;
    const myTurn = active && !!game.is_player && !!game.your_turn;
    const legal = new Set(myTurn ? view.legal_cards : []);
    /* Wunschfarbe-Auswahl nur fuer einen legalen Buben in der
       eigenen Hand am eigenen Zug, sonst ehrlich verwerfen. */
    if(state.mauWishCard && !(myTurn && legal.has(state.mauWishCard)
        && view.hand.includes(state.mauWishCard)
        && parseMauCard(state.mauWishCard).rank === 'bube'))
      state.mauWishCard = null;
    /* Animationen nur bei echtem Wechsel seit dem letzten Server-
       Stand (kein Neu-Animieren beim Poll/Wunschfarbe-Oeffnen). */
    const key = (state.room?.id || '') + '|' + players.map(p=>p.seat ?? p.user_id).join(',');
    const prev = state.prevMau && state.prevMau.key === key ? state.prevMau : null;
    const lastMoveKey = JSON.stringify(view.last_move || null);
    const discardChanged = !!prev && prev.discard !== view.discard_top && !!view.discard_top;
    const lastMoveChanged = !!prev && prev.lastMove !== lastMoveKey && !!view.last_move;
    const newHandIdx = new Set();
    if(prev){
      const was = [...prev.hand];
      view.hand.forEach((id,i)=>{
        const at = was.indexOf(id);
        if(at >= 0) was.splice(at,1); else newHandIdx.add(i);
      });
    }
    state.prevMau = {key,discard:view.discard_top,hand:[...view.hand],lastMove:lastMoveKey};
    const turnSeat = game.turn_seat;
    const others = players.filter((p,pi)=>pi !== meIdx);
    const othersHtml = others.map(p=>{
      const pi = players.indexOf(p), n = mauCount(view,p);
      const isTurn = active && String(turnSeat) === String(p.seat);
      const backs = n == null ? '' : Array.from({length:Math.min(n,7)},(_,i)=>
        `<i style="--i:${i}" aria-hidden="true"></i>`).join('');
      const justMoved = lastMoveChanged && String(view.last_move?.seat) === String(p.seat);
      return `<span class="mau-opponent${isTurn ? ' is-turn' : ''}${justMoved ? ' just-moved' : ''}" style="--player:${playerColor(game,pi)[0]}">
        <span class="mau-backs" aria-hidden="true">${backs}</span>
        <small><i class="player-dot" style="background:${playerColor(game,pi)[0]}"></i>${esc(nameOf(p))}${n == null ? '' : ' · ' + n + (n === 1 ? ' Karte – fast leer!' : ' Karten')}${isTurn ? ' · dran' : ''}</small>
      </span>`;
    }).join('');
    const canDraw = myTurn && view.can_draw;
    const drawPile = `<button type="button" class="mau-pile mau-draw-pile${lastMoveChanged && view.last_move?.action === 'draw_card' ? ' just-drawn' : ''}" data-mau="1" data-mau-move="draw_card" ${canDraw ? '' : 'disabled'} aria-label="Karte vom Ziehstapel ziehen${view.draw_count == null ? '' : ', noch ' + Number(view.draw_count) + ' Karten'}">
        <span class="mau-back-card" aria-hidden="true">🃏</span>
        <small>Ziehstapel${view.draw_count == null ? '' : ' · ' + Number(view.draw_count)}</small>
      </button>`;
    const discardPile = `<span class="mau-pile mau-discard-pile">
        ${view.discard_top
          ? `<span class="playing-card mau-discard${discardChanged ? ' is-played' : ''}" role="img" aria-label="Ablage: ${esc(mauCardLabel(view.discard_top))}">${mauFaceHtml(view.discard_top)}</span>`
          : '<span class="mau-empty-pile" aria-hidden="true">🃏</span>'}
        <small>Ablage${view.discard_count == null ? '' : ' · ' + Number(view.discard_count)}${view.discard_top ? ' · ' + esc(mauCardLabel(view.discard_top)) : ' · noch leer'}</small>
      </span>`;
    const suitNow = view.wished_suit || view.current_suit;
    const chips = [
      view.wished_suit ? `<span class="mau-chip is-wish">Wunschfarbe: ${esc(mauSuitLabel(view.wished_suit))}</span>`
        : suitNow ? `<span class="mau-chip">Farbe: ${esc(mauSuitLabel(suitNow))}</span>` : '',
      view.pending_draw > 0 && active ? `<span class="mau-chip is-pending">⚠️ ${view.pending_draw} Karten ziehen${view.legal_cards.some(id=>parseMauCard(id).rank === '7') && myTurn ? ' – oder 7 legen' : ''}</span>` : '',
      ended ? '<span class="mau-chip is-ended">🏁 Runde beendet</span>' : ''
    ].filter(Boolean).join('');
    let lastText = '';
    if(view.last_move && active || view.last_move && ended){
      const lm = view.last_move;
      const who = players.find(p=>String(p.seat) === String(lm.seat));
      const mine = who && Number(who.user_id) === Number(state.me?.user_id);
      const name = mine ? 'Du' : who ? esc(nameOf(who)) : 'Ein Spieler';
      if(lm.action === 'play_card' && lm.card)
        lastText = name + (mine ? ' legtest ' : ' legte ') + esc(mauCardLabel(lm.card)) + '.';
      else if(lm.action === 'draw_card')
        lastText = name + (mine ? ' zogst eine Karte.' : ' zog eine Karte.');
      else if(lm.action === 'pass')
        lastText = name + (mine ? ' setztest aus.' : ' setzte aus.');
    }
    const wishPicker = state.mauWishCard ? `<div class="mau-wish" role="group" aria-label="Wunschfarbe für ${esc(mauCardLabel(state.mauWishCard))} wählen">
        <strong>🃏 ${esc(mauCardLabel(state.mauWishCard))} legen – Wunschfarbe wählen:</strong>
        <div class="mau-wish-suits">${Object.entries(MAU_SUITS).map(([suit,s])=>
          `<button type="button" class="mau-wish-btn${s.red ? ' is-red' : ''}" data-mau="1" data-mau-wish="${suit}" aria-label="Wunschfarbe ${s.name}">${s.sym}<small>${s.name}</small></button>`).join('')}
          <button type="button" class="mau-wish-cancel" data-mau="1" data-mau-cancel="1">Abbrechen</button>
        </div>
      </div>` : '';
    let handHtml = '';
    if(game.is_player){
      if(view.hand.length){
        const cards = view.hand.map((id,i)=>{
          const rot = Math.max(-16,Math.min(16,(i - (view.hand.length - 1) / 2) * 3));
          const isLegal = legal.has(id);
          const cls = 'playing-card mau-hand-card'
            + (myTurn ? (isLegal ? ' is-legal' : ' is-illegal') : '')
            + (state.mauWishCard === id ? ' is-wish-pick' : '')
            + (newHandIdx.has(i) ? ' is-drawn' : '');
          const label = mauCardLabel(id)
            + (myTurn ? (isLegal ? (parseMauCard(id).rank === 'bube' ? ' – antippen, dann Wunschfarbe wählen' : ' – antippen zum Legen') : ' – passt gerade nicht') : '');
          return `<button type="button" class="${cls}" style="--fan:${rot}deg" data-mau="1" data-mau-card="${esc(id)}" aria-label="${esc(label)}" aria-disabled="${myTurn && !isLegal ? 'true' : 'false'}" ${myTurn ? '' : 'disabled'}>${mauFaceHtml(id)}</button>`;
        }).join('');
        handHtml = `<h4 class="mau-hand-title">Deine Karten (${view.hand.length})${view.hand.length === 1 && active ? ' · Mau! Nur noch eine Karte' : ''}${myTurn ? ' · leuchtende Karten kannst du legen' : ''}</h4>
          <div class="hand-fan mau-hand" aria-label="Deine Mau-Mau-Karten">${cards}</div>`;
      }else if(active && !ended){
        handHtml = '<p class="panel-note">🃏 Keine Karten mehr auf der Hand.</p>';
      }
    }else if(active){
      handHtml = '<p class="panel-note">👁 Zuschauen.</p>';
    }
    const moveButtons = myTurn ? `<div class="game-actions mau-actions">
        <button type="button" class="primary compact" data-mau="1" data-mau-move="draw_card" ${view.can_draw ? '' : 'disabled'}>🃏 Karte ziehen${view.pending_draw > 0 ? ' (' + view.pending_draw + ')' : ''}</button>
        ${view.can_pass ? '<button type="button" data-mau="1" data-mau-move="pass">⏭️ Aussetzen</button>' : ''}
      </div>` : '';
    let winnerHtml = '';
    if(ended && game.winner_seat == null && !game.winner && game.winner_id == null){
      const winner = players.find(p=>mauCount(view,p) === 0);
      if(winner) winnerHtml = `<p class="win-banner"><span aria-hidden="true">🎉🏆🎉</span><strong>Gewinner: ${esc(nameOf(winner))} – keine Karten mehr!</strong></p>`;
    }
    const lobbyNote = game.status === 'lobby'
      ? '<p class="panel-note">🃏 Gleiche Farbe oder Wert, Bube = Wunschfarbe.</p>' : '';
    return lobbyNote + winnerHtml
      + `<div class="card-table mau-table" aria-label="Mau-Mau Kartentisch">
          ${othersHtml ? `<div class="mau-opponents">${othersHtml}</div>` : ''}
          <div class="mau-center-piles">${drawPile}${discardPile}</div>
          ${chips ? `<div class="mau-chips">${chips}</div>` : ''}
          ${lastText ? `<p class="mau-last-move" aria-live="polite">${lastText}</p>` : ''}
        </div>`
      + wishPicker + handHtml + moveButtons
      + (active && game.is_player && !myTurn ? '<p class="panel-note">⏳ Warte auf deinen Zug.</p>' : '');
  }
  /* Snapshot 60 (KI2, 1411-1420): Domino im Live, echt spielbar,
     sechstes Spiel (type 'domino' wie in der Engine).
     Vertrag mit der Engine: State-View-Felder hand (nur eigene
     Steine, z. B. [3,5] oder '3-5'), hand_counts {seat:n},
     chain (gelegte Steine in Reihenfolge, orientiert),
     open_ends {left,right} (oder left_end/right_end; sonst aus
     der Kette abgeleitet), boneyard_count/draw_count,
     legal_tiles (oder legal_moves [{tile,side}]), can_draw,
     can_pass, phase 'play'|'ended'|'blocked',
     last_move {seat,action,tile,side}. Felder direkt am Spielstand
     oder verschachtelt unter domino. Zuege ueber /live/game/move:
     {action:'play_tile',tile:[a,b],tile_id:'a-b',side,end}
     (side/end 'left'|'right'; bei leerer Kette 'right'),
     {action:'draw_tile'}, {action:'pass'}.
     Nur Host + Gaeste spielen, keine Bots, Zuschauer sehen nur
     Stein-Anzahlen, nie fremde Steine. */
  function parseDominoTile(t){
    let a = null, b = null;
    if(Array.isArray(t) && t.length >= 2){ a = Number(t[0]); b = Number(t[1]); }
    else if(typeof t === 'string'){
      const m = t.trim().match(/^(\d{1,2})\s*[-|:,]\s*(\d{1,2})$/);
      if(m){ a = Number(m[1]); b = Number(m[2]); }
    }else if(t && typeof t === 'object'){
      if(Array.isArray(t.ends) && t.ends.length >= 2){ a = Number(t.ends[0]); b = Number(t.ends[1]); }
      else if(t.tile !== undefined) return parseDominoTile(t.tile);
      else if(t.id !== undefined && typeof t.id === 'string') return parseDominoTile(t.id);
      else{
        a = Number(t.a ?? t.left ?? t.x ?? t.first);
        b = Number(t.b ?? t.right ?? t.y ?? t.second);
      }
    }
    const valid = Number.isInteger(a) && Number.isInteger(b) && a >= 0 && b >= 0 && a <= 12 && b <= 12;
    return valid ? {a,b,id:a + '-' + b,key:Math.min(a,b) + '-' + Math.max(a,b),valid:true}
      : {a:null,b:null,id:'',key:'',valid:false};
  }
  function dominoTileLabel(t){
    const p = parseDominoTile(t);
    return p.valid ? 'Domino ' + p.a + ' zu ' + p.b : 'Domino-Stein';
  }
  function dominoView(game){
    const nest = (game.domino && typeof game.domino === 'object' && !Array.isArray(game.domino)) ? game.domino : null;
    const pick = k => (nest && nest[k] !== undefined) ? nest[k] : game[k];
    const tiles = v => Array.isArray(v) ? v.slice(0,28).map(parseDominoTile).filter(x=>x.valid) : []; // 127 (8115) Domino-Satz=28
    const chainRaw = pick('chain') ?? pick('line') ?? pick('table') ?? pick('placed')
      ?? pick('played_tiles') ?? pick('tiles_on_table') ?? pick('board');
    const chain = tiles(chainRaw);
    let left = null, right = null;
    const ends = pick('open_ends') ?? pick('ends');
    if(Array.isArray(ends) && ends.length >= 2){ left = Number(ends[0]); right = Number(ends[1]); }
    else if(ends && typeof ends === 'object'){ left = Number(ends.left); right = Number(ends.right); }
    if(!Number.isInteger(left)) left = Number(pick('left_end') ?? pick('end_left') ?? pick('left'));
    if(!Number.isInteger(right)) right = Number(pick('right_end') ?? pick('end_right') ?? pick('right'));
    if(!Number.isInteger(left) && chain.length) left = chain[0].a;
    if(!Number.isInteger(right) && chain.length) right = chain[chain.length - 1].b;
    const legalRaw = pick('legal_tiles') ?? pick('legal_moves') ?? pick('playable_tiles') ?? pick('playable');
    const legal = Array.isArray(legalRaw) ? legalRaw.slice(0,28).map(e=>{ // 127 (8115)
      const tile = parseDominoTile(e && typeof e === 'object' && e.tile !== undefined ? e.tile : e);
      const side = e && typeof e === 'object' ? (e.side || e.end || null) : null;
      return tile.valid ? {tile,side:['left','right'].includes(side) ? side : null} : null;
    }).filter(Boolean) : null;
    const drawCount = pick('boneyard_count') ?? pick('draw_count') ?? pick('stock_count')
      ?? pick('pile_count') ?? pick('remaining');
    return {
      hand:tiles(pick('hand')),
      hand_counts:pick('hand_counts') || {},
      chain,
      left_end:Number.isInteger(left) ? left : null,
      right_end:Number.isInteger(right) ? right : null,
      draw_count:drawCount == null || !Number.isFinite(Number(drawCount)) ? null : countOf(drawCount), // 93 kein 'NaN Steine'
      legal, legal_provided:Array.isArray(legalRaw),
      can_draw:pick('can_draw'), can_pass:pick('can_pass'),
      phase:pick('phase') || (game.status === 'ended' ? 'ended' : 'play'),
      blocked:!!pick('blocked') || pick('phase') === 'blocked',
      last_move:pick('last_move') || null
    };
  }
  function dominoSides(view,tile){
    const p = parseDominoTile(tile);
    if(!p.valid) return [];
    if(!view.chain.length) return ['right']; // erster Stein in die Mitte
    const out = [];
    if(view.left_end != null && (p.a === view.left_end || p.b === view.left_end)) out.push('left');
    if(view.right_end != null && (p.a === view.right_end || p.b === view.right_end)) out.push('right');
    if(view.legal_provided){
      const mine = view.legal.filter(e=>e.tile.key === p.key);
      if(!mine.length) return [];
      const restricted = mine.map(e=>e.side).filter(Boolean);
      if(restricted.length) return out.filter(side=>restricted.includes(side));
    }
    return out;
  }
  function dominoLegalKeys(view){
    if(view.legal_provided) return new Set(view.legal.map(e=>e.tile.key));
    return new Set(view.hand.filter(t=>dominoSides(view,t).length).map(t=>t.key));
  }
  function dominoHalfHtml(n){
    const pips = {0:[],1:[4],2:[0,8],3:[0,4,8],4:[0,2,6,8],5:[0,2,4,6,8],
      6:[0,2,3,5,6,8],7:[0,2,3,4,5,6,8],8:[0,1,2,3,5,6,7,8],9:[0,1,2,3,4,5,6,7,8]}[n];
    if(!pips) return `<span class="domino-half domino-num" aria-hidden="true">${n}</span>`;
    return `<span class="domino-half" aria-hidden="true">${Array.from({length:9},(_,i)=>
      `<i${pips.includes(i) ? ' class="pip"' : ''}></i>`).join('')}</span>`;
  }
  function dominoTileHtml(tile,extraClass = ''){
    const p = parseDominoTile(tile);
    if(!p.valid) return '';
    return `<span class="domino-face${p.a === p.b ? ' is-double' : ''}${extraClass ? ' ' + extraClass : ''}">${dominoHalfHtml(p.a)}<i class="domino-divider" aria-hidden="true"></i>${dominoHalfHtml(p.b)}</span>`;
  }
  function dominoCount(view,p){
    const n = view.hand_counts?.[p.seat] ?? view.hand_counts?.[p.user_id];
    return n == null || !Number.isFinite(Number(n)) ? null : countOf(n); // 93
  }
  function dominoHtml(game){
    const view = dominoView(game);
    const players = game.players || [];
    const meIdx = myGameIdx(game);
    const ended = view.phase === 'ended' || view.blocked || game.status === 'ended';
    const active = game.status === 'active' && !ended;
    const myTurn = active && !!game.is_player && !!game.your_turn;
    const legalKeys = myTurn ? dominoLegalKeys(view) : new Set();
    const hasLegal = view.hand.some(t=>legalKeys.has(t.key));
    /* Seiten-Wahl nur fuer einen legalen Stein in der eigenen Hand
       am eigenen Zug, sonst ehrlich verwerfen. */
    if(state.dominoPick && !(myTurn && view.hand.some(t=>t.id === state.dominoPick && legalKeys.has(t.key))))
      state.dominoPick = null;
    /* Animationen nur bei echtem Wechsel seit dem letzten Server-
       Stand (kein Neu-Animieren beim Poll/Seiten-Wahl-Oeffnen). */
    const key = (state.room?.id || '') + '|' + players.map(p=>p.seat ?? p.user_id).join(',');
    const prev = state.prevDomino && state.prevDomino.key === key ? state.prevDomino : null;
    const lastMoveKey = JSON.stringify(view.last_move || null);
    const chainGrew = !!prev && view.chain.length > prev.chainLength;
    const lastMoveChanged = !!prev && prev.lastMove !== lastMoveKey && !!view.last_move;
    const newHandIdx = new Set();
    if(prev){
      const was = [...prev.hand];
      view.hand.forEach((t,i)=>{
        const at = was.indexOf(t.key);
        if(at >= 0) was.splice(at,1); else newHandIdx.add(i);
      });
    }
    state.prevDomino = {key,chainLength:view.chain.length,hand:view.hand.map(t=>t.key),lastMove:lastMoveKey};
    const turnSeat = game.turn_seat;
    const others = players.filter((p,pi)=>pi !== meIdx);
    const othersHtml = others.map(p=>{
      const pi = players.indexOf(p), n = dominoCount(view,p);
      const isTurn = active && String(turnSeat) === String(p.seat);
      const backs = n == null ? '' : Array.from({length:Math.min(n,7)},(_,i)=>
        `<i style="--i:${i}" aria-hidden="true"></i>`).join('');
      const justMoved = lastMoveChanged && String(view.last_move?.seat) === String(p.seat);
      return `<span class="domino-opponent${isTurn ? ' is-turn' : ''}${justMoved ? ' just-moved' : ''}" style="--player:${playerColor(game,pi)[0]}">
        <span class="domino-backs" aria-hidden="true">${backs}</span>
        <small><i class="player-dot" style="background:${playerColor(game,pi)[0]}"></i>${esc(nameOf(p))}${n == null ? '' : ' · ' + n + (n === 1 ? ' Stein – fast leer!' : ' Steine')}${isTurn ? ' · dran' : ''}</small>
      </span>`;
    }).join('');
    const canDraw = myTurn && (view.can_draw !== undefined && view.can_draw !== null
      ? !!view.can_draw : (!hasLegal && (view.draw_count == null || view.draw_count > 0)));
    const canPass = myTurn && (view.can_pass !== undefined && view.can_pass !== null
      ? !!view.can_pass : (!hasLegal && view.draw_count === 0));
    const boneyard = `<button type="button" class="domino-pile${lastMoveChanged && view.last_move?.action === 'draw_tile' ? ' just-drawn' : ''}" data-domino="1" data-domino-move="draw_tile" ${canDraw ? '' : 'disabled'} aria-label="Stein vom Stapel ziehen${view.draw_count == null ? '' : ', noch ' + view.draw_count + ' Steine'}">
        <span class="domino-back" aria-hidden="true">🀄</span>
        <small>Stapel${view.draw_count == null ? '' : ' · ' + view.draw_count}</small>
      </button>`;
    const chainHtml = view.chain.length
      ? view.chain.map((t,i)=>`<span class="domino-tile${t.a === t.b ? ' is-double' : ''}${chainGrew && (i === 0 || i === view.chain.length - 1) ? ' is-played' : ''}" role="img" aria-label="${esc(dominoTileLabel(t))}">${dominoTileHtml(t)}</span>`).join('')
      : '<span class="domino-empty">Noch kein Stein gelegt – der erste Stein kommt in die Mitte.</span>';
    const chips = [
      view.chain.length && view.left_end != null ? `<span class="domino-chip">◀ Links offen: ${view.left_end}</span>` : '',
      view.chain.length && view.right_end != null ? `<span class="domino-chip">Rechts offen: ${view.right_end} ▶</span>` : '',
      view.blocked ? '<span class="domino-chip is-blocked">🧱 Blockiert – kein Stein passt mehr</span>' : '',
      ended && !view.blocked ? '<span class="domino-chip is-ended">🏁 Runde beendet</span>' : ''
    ].filter(Boolean).join('');
    let lastText = '';
    if(view.last_move && (active || ended)){
      const lm = view.last_move;
      const who = players.find(p=>String(p.seat) === String(lm.seat));
      const mine = who && Number(who.user_id) === Number(state.me?.user_id);
      const name = mine ? 'Du' : who ? esc(nameOf(who)) : 'Ein Spieler';
      if(lm.action === 'play_tile' && lm.tile)
        lastText = name + (mine ? ' legtest ' : ' legte ') + esc(dominoTileLabel(lm.tile))
          + (lm.side === 'left' ? ' links.' : lm.side === 'right' ? ' rechts.' : '.');
      else if(lm.action === 'draw_tile')
        lastText = name + (mine ? ' zogst einen Stein.' : ' zog einen Stein.');
      else if(lm.action === 'pass')
        lastText = name + (mine ? ' setztest aus.' : ' setzte aus.');
    }
    const pickTile = state.dominoPick ? view.hand.find(t=>t.id === state.dominoPick) : null;
    const sidePicker = pickTile ? `<div class="domino-side" role="group" aria-label="Seite für ${esc(dominoTileLabel(pickTile))} wählen">
        <strong>🀄 ${esc(dominoTileLabel(pickTile))} legen – an welches Ende?</strong>
        <div class="domino-side-btns">
          <button type="button" class="domino-side-btn" data-domino="1" data-domino-side="left" aria-label="Links an die ${view.left_end} legen">◀ Links<small>an die ${view.left_end}</small></button>
          <button type="button" class="domino-side-btn" data-domino="1" data-domino-side="right" aria-label="Rechts an die ${view.right_end} legen">Rechts ▶<small>an die ${view.right_end}</small></button>
          <button type="button" class="domino-side-cancel" data-domino="1" data-domino-cancel="1">Abbrechen</button>
        </div>
      </div>` : '';
    let handHtml = '';
    if(game.is_player){
      if(view.hand.length){
        const tiles = view.hand.map((t,i)=>{
          const rot = Math.max(-14,Math.min(14,(i - (view.hand.length - 1) / 2) * 2.5));
          const isLegal = legalKeys.has(t.key);
          const cls = 'domino-hand-tile'
            + (myTurn ? (isLegal ? ' is-legal' : ' is-illegal') : '')
            + (state.dominoPick === t.id ? ' is-side-pick' : '')
            + (newHandIdx.has(i) ? ' is-drawn' : '');
          const label = dominoTileLabel(t)
            + (myTurn ? (isLegal ? ' – antippen zum Legen' : ' – passt an kein offenes Ende') : '');
          return `<button type="button" class="${cls}" style="--fan:${rot}deg" data-domino="1" data-domino-tile="${t.id}" aria-label="${esc(label)}" aria-disabled="${myTurn && !isLegal ? 'true' : 'false'}" ${myTurn ? '' : 'disabled'}>${dominoTileHtml(t)}<small>${t.a} | ${t.b}</small></button>`;
        }).join('');
        handHtml = `<h4 class="domino-hand-title">Deine Steine (${view.hand.length})${view.hand.length === 1 && active ? ' · Nur noch ein Stein!' : ''}${myTurn ? ' · leuchtende Steine kannst du legen' : ''}</h4>
          <div class="hand-fan domino-hand" aria-label="Deine Domino-Steine">${tiles}</div>`;
      }else if(active && !ended){
        handHtml = '<p class="panel-note">🀄 Keine Steine mehr auf der Hand.</p>';
      }
    }else if(active){
      handHtml = '<p class="panel-note">👁 Zuschauen.</p>';
    }
    const moveButtons = myTurn ? `<div class="game-actions domino-actions">
        <button type="button" class="primary compact" data-domino="1" data-domino-move="draw_tile" ${canDraw ? '' : 'disabled'}>🀄 Stein ziehen${view.draw_count == null ? '' : ' (' + view.draw_count + ' übrig)'}</button>
        ${canPass ? '<button type="button" data-domino="1" data-domino-move="pass">⏭️ Aussetzen</button>' : ''}
      </div>` : '';
    let endHtml = '';
    if(ended && game.winner_seat == null && !game.winner && game.winner_id == null){
      const winner = players.find(p=>dominoCount(view,p) === 0);
      if(winner) endHtml = `<p class="win-banner"><span aria-hidden="true">🎉🏆🎉</span><strong>Gewinner: ${esc(nameOf(winner))} – keine Steine mehr!</strong></p>`;
      else if(view.blocked) endHtml = '<p class="win-banner"><span aria-hidden="true">🧱</span><strong>Blockiert – es gewinnt, wer die wenigsten Augen auf der Hand hat.</strong></p>';
    }
    const lobbyNote = game.status === 'lobby'
      ? '<p class="panel-note">🀄 Stein an ein offenes Ende, sonst ziehen/passen.</p>' : '';
    return lobbyNote + endHtml
      + `<div class="card-table domino-table" aria-label="Domino Tisch">
          ${othersHtml ? `<div class="domino-opponents">${othersHtml}</div>` : ''}
          <div class="domino-center">${boneyard}
            <div class="domino-chain" aria-label="Gelegte Domino-Kette">${chainHtml}</div>
          </div>
          ${chips ? `<div class="domino-chips">${chips}</div>` : ''}
          ${lastText ? `<p class="domino-last-move" aria-live="polite">${lastText}</p>` : ''}
        </div>`
      + sidePicker + handHtml + moveButtons
      + (active && game.is_player && !myTurn ? '<p class="panel-note">⏳ Warte auf deinen Zug.</p>' : '');
  }
  /* Snapshot 61 (KI2, 1511-1520): Memory im Live, echt spielbar,
     siebtes Spiel (type 'memory', mit KI3/KI4 abgestimmt).
     Vertrag mit der Engine: State-View-Felder cards (oder board/
     deck/tiles; Karte = null | 'Symbol' | {symbol|icon|value,
     face_up|flipped|open, matched|found, owner_seat}), flipped/
     open_cards [Index], matched/found [Index oder [i,j]-Paare],
     pairs/scores {seat:n}, total_pairs, phase
     'flip'|'ended', last_move {seat,action,index,matched}.
     Felder direkt am Spielstand oder verschachtelt unter memory.
     Zug ueber /live/game/move:
     {action:'flip_card',index,card_index,position,cell}.
     WICHTIG: Das Symbol einer verdeckten Karte wird NIE angezeigt
     (auch nicht im aria-label), selbst wenn der Server es mitschickt;
     sichtbar ist es nur bei face_up/matched. Nur Host + Gaeste
     spielen, keine Bots, Zuschauer sehen nur offene Karten. */
  function memoryIndexList(v){
    const out = new Set();
    const add = x => { const n = Number(x); if(Number.isInteger(n) && n >= 0) out.add(n); };
    if(Array.isArray(v)) v.forEach(e=>{
      if(Array.isArray(e)) e.forEach(add);
      else if(e && typeof e === 'object'){ add(e.index ?? e.card_index ?? e.position ?? e.cell); }
      else add(e);
    });
    else if(v && typeof v === 'object') Object.keys(v).forEach(k=>{ if(v[k]) add(k); });
    return out;
  }
  function memoryView(game){
    const nest = (game.memory && typeof game.memory === 'object' && !Array.isArray(game.memory)) ? game.memory : null;
    const pick = k => (nest && nest[k] !== undefined) ? nest[k] : game[k];
    const raw = pick('cards') ?? pick('board') ?? pick('deck') ?? pick('tiles');
    const flippedSet = memoryIndexList(pick('flipped') ?? pick('open_cards') ?? pick('face_up_cards') ?? pick('revealed'));
    const matchedSet = memoryIndexList(pick('matched') ?? pick('found') ?? pick('paired') ?? pick('matched_cards'));
    const cards = (Array.isArray(raw) ? raw.slice(0,48) : []).map((c,i)=>{ // 127 (8115) Memory max. 48 Karten
      let symbol = '', faceUp = flippedSet.has(i), matched = matchedSet.has(i), owner = null;
      if(typeof c === 'string') symbol = c;
      else if(c && typeof c === 'object'){
        symbol = String(c.symbol ?? c.icon ?? c.value ?? c.face ?? c.emoji ?? '');
        faceUp = faceUp || !!(c.face_up ?? c.flipped ?? c.open ?? c.revealed ?? c.is_open);
        matched = matched || !!(c.matched ?? c.found ?? c.paired ?? c.is_matched);
        owner = c.owner_seat ?? c.owner ?? c.found_by_seat ?? null;
      }
      if(matched) faceUp = true;
      /* Verdeckt = Symbol verwerfen, damit es nirgends (DOM/aria/
         Titel) auftaucht, auch wenn der Server es mitliefert. */
      return {index:i,symbol:faceUp ? symbol : '',face_up:faceUp,matched,owner_seat:owner};
    });
    const pairsRaw = pick('pairs') ?? pick('pairs_found') ?? game.scores ?? {};
    const pairs = {};
    if(pairsRaw && typeof pairsRaw === 'object')
      Object.entries(pairsRaw).forEach(([k,v])=>{ const n = Number(v?.pairs ?? v); if(Number.isFinite(n)) pairs[k] = n; });
    const players = game.players || [];
    const pairOf = p => pairs[p.seat] ?? pairs[p.user_id] ?? 0;
    const matchedCount = cards.filter(c=>c.matched).length;
    const totalPairs = Number(pick('total_pairs') ?? pick('pair_count'))
      || (cards.length ? Math.floor(cards.length / 2) : 0);
    const phase = pick('phase') || (game.status === 'ended' ? 'ended' : 'flip');
    const ended = phase === 'ended' || game.status === 'ended'
      || (totalPairs > 0 && matchedCount >= totalPairs * 2);
    const best = players.length ? Math.max(...players.map(pairOf)) : 0;
    const leaders = players.filter(p=>pairOf(p) === best && best > 0);
    return {cards,flipped:cards.filter(c=>c.face_up && !c.matched).map(c=>c.index),
      matched:cards.filter(c=>c.matched).map(c=>c.index),pairs,pairOf,
      total_pairs:totalPairs,found_pairs:Math.floor(matchedCount / 2),
      phase,ended,draw:ended && leaders.length > 1,leaders,best,
      can_flip:pick('can_flip'),last_move:pick('last_move') || null};
  }
  function memoryLegal(view,index){
    const c = view.cards[index];
    if(!c || view.ended || c.face_up || c.matched) return false;
    if(view.can_flip === false) return false;
    /* Zwei Karten offen (kein Paar): Server dreht sie zurueck bzw.
       wechselt den Zug; bis dahin ehrlich keine dritte Karte. */
    if(view.flipped.length >= 2) return false;
    return true;
  }
  function memoryColumns(n){
    if(n <= 12) return 4;
    if(n <= 16) return 4;
    if(n <= 20) return 5;
    return 6;
  }
  function memoryHtml(game){
    const view = memoryView(game);
    const players = game.players || [];
    const active = game.status === 'active' && !view.ended;
    const myTurn = active && !!game.is_player && !!game.your_turn;
    /* Animationen nur bei echtem Wechsel seit dem letzten Server-
       Stand (kein Neu-Animieren beim Poll). */
    const key = (state.room?.id || '') + '|' + players.map(p=>p.seat ?? p.user_id).join(',')
      + '|' + view.cards.length;
    const prev = state.prevMemory && state.prevMemory.key === key ? state.prevMemory : null;
    const wasOpen = new Set(prev ? prev.open : []);
    const lastMoveKey = JSON.stringify(view.last_move || null);
    const lastMoveChanged = !!prev && prev.lastMove !== lastMoveKey && !!view.last_move;
    state.prevMemory = {key,open:view.cards.filter(c=>c.face_up).map(c=>c.index),lastMove:lastMoveKey};
    const turnSeat = game.turn_seat;
    const scoreHtml = players.length ? `<div class="memory-scores" aria-label="Gefundene Paare je Spieler">`
      + players.map((p,pi)=>{
        const isTurn = active && String(turnSeat) === String(p.seat);
        const justMoved = lastMoveChanged && String(view.last_move?.seat) === String(p.seat);
        return `<span class="memory-score${isTurn ? ' is-turn' : ''}${justMoved ? ' just-moved' : ''}" style="--player:${playerColor(game,pi)[0]}">
          <i class="player-dot" style="background:${playerColor(game,pi)[0]}"></i>${esc(nameOf(p))}
          <strong>${view.pairOf(p)} ${view.pairOf(p) === 1 ? 'Paar' : 'Paare'}</strong>${isTurn ? '<small>dran</small>' : ''}
        </span>`;
      }).join('') + '</div>' : '';
    const chips = [
      view.total_pairs ? `<span class="memory-chip">🧠 ${view.found_pairs}/${view.total_pairs} Paare gefunden</span>` : '',
      active && view.flipped.length === 1 ? '<span class="memory-chip is-open-chip">Eine Karte offen – zweite suchen!</span>' : '',
      active && view.flipped.length >= 2 ? '<span class="memory-chip">Kein Paar – Karten drehen sich wieder um.</span>' : '',
      view.ended && !view.draw ? '<span class="memory-chip is-ended">🏁 Alle Paare gefunden</span>' : ''
    ].filter(Boolean).join('');
    let lastText = '';
    if(view.last_move && (active || view.ended)){
      const lm = view.last_move;
      const who = players.find(p=>String(p.seat) === String(lm.seat));
      const mine = who && Number(who.user_id) === Number(state.me?.user_id);
      const name = mine ? 'Du' : who ? esc(nameOf(who)) : 'Ein Spieler';
      if(lm.matched || lm.action === 'match')
        lastText = name + (mine ? ' fandest ein Paar – du bist nochmal dran!' : ' fand ein Paar und ist nochmal dran.');
      else if(lm.action === 'flip_card' || lm.action === 'flip' || lm.index != null)
        lastText = name + (mine ? ' decktest eine Karte auf.' : ' deckte eine Karte auf.');
    }
    const cols = memoryColumns(view.cards.length);
    const gridHtml = view.cards.length
      ? `<div class="memory-grid" style="--memory-cols:${cols}" role="group" aria-label="Memory-Karten, ${view.cards.length} Karten">`
        + view.cards.map(c=>{
          const legal = myTurn && memoryLegal(view,c.index);
          const justFlipped = !!prev && c.face_up && !wasOpen.has(c.index);
          const ownerIdx = c.owner_seat == null ? -1
            : players.findIndex(p=>String(p.seat) === String(c.owner_seat));
          const cls = 'memory-tile'
            + (c.matched ? ' is-matched' : c.face_up ? ' is-open' : ' is-hidden')
            + (legal ? ' is-legal' : '')
            + (justFlipped ? ' just-flipped' : '');
          const label = c.matched ? 'Gefundenes Paar: ' + (c.symbol || 'Karte')
            : c.face_up ? 'Offene Karte: ' + (c.symbol || 'Karte')
            : 'Verdeckte Karte ' + (c.index + 1) + (legal ? ' – antippen zum Aufdecken' : '');
          const style = ownerIdx >= 0 ? ` style="--player:${playerColor(game,ownerIdx)[0]}"` : '';
          return `<button type="button" class="${cls}"${style} data-memory="1" data-memory-card="${c.index}" aria-label="${esc(label)}" aria-disabled="${myTurn && !legal ? 'true' : 'false'}" ${myTurn ? '' : 'disabled'}><span class="memory-tile-inner" aria-hidden="true"><span class="memory-tile-back">✦</span><span class="memory-tile-face">${c.face_up ? esc(c.symbol || '🧠') : ''}</span></span></button>`;
        }).join('') + '</div>'
      : '<p class="panel-note">🧠 Die Karten werden gemischt …</p>';
    let endHtml = '';
    if(view.ended && game.winner_seat == null && !game.winner && game.winner_id == null && !view.draw){
      const winner = view.leaders.length === 1 ? view.leaders[0] : null;
      if(winner) endHtml = `<p class="win-banner"><span aria-hidden="true">🎉🏆🎉</span><strong>Gewinner: ${esc(nameOf(winner))} – ${view.best} ${view.best === 1 ? 'Paar' : 'Paare'}!</strong></p>`;
    }
    const lobbyNote = game.status === 'lobby'
      ? '<p class="panel-note">🧠 Zwei gleiche = Paar + nochmal.</p>' : '';
    return lobbyNote + endHtml
      + `<div class="card-table memory-table" aria-label="Memory Tisch">
          ${scoreHtml}
          ${gridHtml}
          ${chips ? `<div class="memory-chips">${chips}</div>` : ''}
          ${lastText ? `<p class="memory-last-move" aria-live="polite">${lastText}</p>` : ''}
        </div>`
      + (active && !game.is_player
        ? '<p class="panel-note">👁 Zuschauen.</p>'
        : active && game.is_player && !myTurn
        ? '<p class="panel-note">⏳ Warte auf deinen Zug.</p>' : '');
  }
  /* Snapshot 62 (KI2, 1611-1620): Quiz im Live, spielbar
     vorbereitet, achtes Spiel (type 'quiz', mit KI3/KI4 ueber
     den Bericht abgestimmt). Host + Gaeste (2-4) antworten
     GLEICHZEITIG auf dieselbe Frage, keine Bots, Zuschauer
     sehen Frage/Punkte/Aufloesung, koennen aber nicht antworten.
     Vertrag mit der Engine: State-View-Felder direkt am
     Spielstand oder verschachtelt unter quiz: question
     (Text oder {text,category,difficulty,options}), options/
     answers/choices [Text oder {text,index}], question_index
     (0-basiert) oder question_number, total_questions,
     category, difficulty, phase 'question'|'reveal'|'ended',
     revealed, correct_index + explanation NUR bei Aufloesung,
     my_answer_index, answered_seats (wer schon geantwortet
     hat, ohne Wahl), scores {seat:n}, correct_counts {seat:n},
     can_answer, can_next, seconds_left, last_move.
     Antwort ueber /live/game/move:
     {action:'answer',answer_index,index,choice,option_index,
     question_index}; Host weiter (nur Aufloesung):
     {action:'next_question'}.
     ANTI-LEAK wie Memory: Die richtige Antwort (Index/Text/
     Erklaerung) und die Wahl der anderen werden vor der
     Aufloesung verworfen und tauchen nirgends auf (DOM/aria/
     Titel), selbst wenn der Server sie mitschickt. Kuenftige
     Fragen aus einer questions-Liste werden nie gerendert. */
  function quizNum(v){
    if(v == null || v === '' || typeof v === 'boolean') return null;
    const n = Number(v);
    return Number.isFinite(n) ? n : null;
  }
  function quizSeatMap(raw){
    const out = {};
    if(raw && typeof raw === 'object' && !Array.isArray(raw))
      Object.entries(raw).forEach(([k,v])=>{
        const n = quizNum(v && typeof v === 'object' ? (v.points ?? v.score ?? v.correct ?? v.count ?? v.value) : v);
        if(n != null) out[k] = n;
      });
    return out;
  }
  function quizView(game){
    const nest = (game.quiz && typeof game.quiz === 'object' && !Array.isArray(game.quiz)) ? game.quiz : null;
    const pick = k => (nest && nest[k] !== undefined) ? nest[k] : game[k];
    const players = game.players || [];
    const qIndexRaw = quizNum(pick('question_index') ?? pick('current_question_index') ?? pick('question_idx'));
    /* Nur die aktuelle Frage lesen; eine komplette Fragenliste
       wuerde kuenftige Fragen/Loesungen verraten. */
    const qList = pick('questions');
    let qRaw = pick('question') ?? pick('current_question') ?? pick('prompt');
    if(qRaw == null && Array.isArray(qList) && qIndexRaw != null) qRaw = qList[qIndexRaw];
    const qObj = (qRaw && typeof qRaw === 'object') ? qRaw : null;
    const question = String((typeof qRaw === 'string' ? qRaw
      : qObj?.text ?? qObj?.question ?? qObj?.title ?? qObj?.prompt
      ?? pick('question_text') ?? pick('current_question_text') ?? '') || '').trim();
    const optionsRaw = qObj?.options ?? qObj?.answers ?? qObj?.choices
      ?? pick('options') ?? pick('answers') ?? pick('choices') ?? [];
    const options = (Array.isArray(optionsRaw) ? optionsRaw : []).map((o,i)=>{
      if(o && typeof o === 'object'){
        const idx = quizNum(o.index ?? o.answer_index ?? o.id);
        return {index:idx != null ? idx : i,
          text:String(o.text ?? o.label ?? o.title ?? o.value ?? o.name ?? '').trim()};
      }
      return {index:i,text:String(o ?? '').trim()};
    }).filter(o=>o.text).slice(0,6); // 127 (8115) Quiz A-F, Junk-Optionen deckeln
    const phase = String(pick('phase') || qObj?.phase
      || (game.status === 'ended' ? 'ended' : 'question')).toLowerCase();
    const ended = phase === 'ended' || phase === 'finished' || game.status === 'ended';
    const revealed = ended || pick('revealed') === true || qObj?.revealed === true
      || ['reveal','revealed','result','results','solution','answered'].includes(phase);
    /* Richtige Antwort erst bei Aufloesung uebernehmen. */
    let correctIndex = null, explanation = '';
    if(revealed){
      correctIndex = quizNum(pick('correct_index') ?? pick('correct_answer_index')
        ?? pick('solution_index') ?? qObj?.correct_index ?? qObj?.correct_answer_index);
      if(correctIndex == null){
        const ct = String(pick('correct_answer') ?? qObj?.correct_answer ?? '').trim();
        const hit = ct ? options.find(o=>o.text === ct) : null;
        if(hit) correctIndex = hit.index;
      }
      explanation = String(pick('explanation') ?? qObj?.explanation ?? '').trim();
    }
    const total = quizNum(pick('total_questions') ?? pick('question_count')
      ?? pick('questions_total') ?? pick('total_rounds') ?? pick('rounds_total'))
      || (Array.isArray(qList) ? qList.length : null);
    let number = quizNum(pick('question_number') ?? pick('current_question_number'));
    if(number == null && qIndexRaw != null)
      number = (total && qIndexRaw >= total) ? qIndexRaw : qIndexRaw + 1;
    if(number == null){
      const r = quizNum(pick('round'));
      if(r != null && r >= 1 && (!total || r <= total)) number = r;
    }
    const me = players.find(p=>Number(p.user_id) === Number(state.me?.user_id));
    const mySeat = pick('my_seat') ?? pick('your_seat') ?? me?.seat ?? null;
    const answersRaw = pick('answers_by_seat') ?? pick('player_answers');
    const answered = new Set();
    let answeredKnown = false;
    const addSeat = v => { if(v != null && v !== ''){ answered.add(String(v)); answeredKnown = true; } };
    const answeredList = pick('answered_seats') ?? pick('answered_players');
    if(Array.isArray(answeredList)) answeredList.forEach(e=>
      addSeat(e && typeof e === 'object' ? (e.seat ?? e.user_id) : e));
    if(answersRaw && typeof answersRaw === 'object' && !Array.isArray(answersRaw))
      Object.keys(answersRaw).forEach(addSeat);
    players.forEach(p=>{ if(p.answered === true || p.has_answered === true) addSeat(p.seat); });
    let myAnswer = quizNum(pick('my_answer_index') ?? pick('your_answer_index')
      ?? pick('my_choice') ?? pick('answered_index'));
    if(myAnswer == null){
      const ma = pick('my_answer') ?? pick('your_answer');
      myAnswer = quizNum(ma && typeof ma === 'object' ? (ma.index ?? ma.answer_index ?? ma.choice) : ma);
    }
    if(myAnswer == null && mySeat != null && answersRaw && typeof answersRaw === 'object'){
      const mine = answersRaw[mySeat] ?? answersRaw[String(mySeat)];
      myAnswer = quizNum(mine && typeof mine === 'object' ? (mine.index ?? mine.answer_index ?? mine.choice) : mine);
    }
    const key = (state.room?.id || '') + '|' + (number ?? '') + '|' + question;
    /* Eigene erfolgreich gesendete Antwort merken (kein Fake:
       nur nach Server-Erfolg gesetzt), falls die View
       my_answer_index (noch) nicht liefert. Server gewinnt. */
    if(myAnswer == null && state.quizAnswered && state.quizAnswered.key === key)
      myAnswer = state.quizAnswered.index;
    if(myAnswer != null && mySeat != null) addSeat(mySeat);
    const hasAnswered = myAnswer != null
      || pick('has_answered') === true || pick('answered') === true
      || (mySeat != null && answered.has(String(mySeat)));
    /* Wahl der anderen erst bei Aufloesung zeigen. */
    const revealedAnswers = {};
    if(revealed && answersRaw && typeof answersRaw === 'object' && !Array.isArray(answersRaw))
      Object.entries(answersRaw).forEach(([seat,v])=>{
        const n = quizNum(v && typeof v === 'object' ? (v.index ?? v.answer_index ?? v.choice) : v);
        if(n != null) revealedAnswers[seat] = n;
      });
    const scores = quizSeatMap(pick('scores') ?? game.scores ?? pick('points'));
    const correctCounts = quizSeatMap(pick('correct_counts') ?? pick('correct_by_seat'));
    const streaks = quizSeatMap(pick('streaks') ?? pick('streak_by_seat'));
    const scoreOf = p => scores[p.seat] ?? scores[p.user_id] ?? 0;
    const best = players.length ? Math.max(...players.map(scoreOf)) : 0;
    const leaders = players.filter(p=>scoreOf(p) === best);
    return {question,options,phase,ended,revealed,correct_index:correctIndex,
      explanation,number,total,question_index:qIndexRaw,
      category:String(qObj?.category ?? pick('category') ?? '').trim(),
      difficulty:String(qObj?.difficulty ?? pick('difficulty') ?? '').trim(),
      my_seat:mySeat,my_answer:myAnswer,has_answered:hasAnswered,
      answered,answered_known:answeredKnown,revealed_answers:revealedAnswers,
      scores,scoreOf,correct_counts:correctCounts,streaks,best,leaders,
      draw:ended && players.length > 1 && leaders.length > 1,
      can_answer:pick('can_answer'),can_next:pick('can_next'),
      seconds_left:quizNum(pick('seconds_left') ?? pick('time_left') ?? pick('time_remaining')),
      points_gained:revealed ? quizNum(pick('my_points_gained') ?? pick('points_gained')) : null,
      last_move:pick('last_move') || pick('last_result') || null,key};
  }
  function quizCanAnswer(view,game){
    if(!view || game.status !== 'active' || !game.is_player) return false;
    if(view.ended || view.revealed || view.has_answered) return false;
    if(!view.question || view.options.length < 2) return false;
    if(view.can_answer === false) return false;
    if(['lobby','waiting','reveal','result','ended'].includes(view.phase)) return false;
    /* Gleichzeitig ist der Normalfall: can_answer vom Server
       schlaegt ein your_turn=false. Nur wenn der Server gar
       kein can_answer liefert und ausdruecklich ein anderer
       Sitz am Zug ist (Zug-Variante), ehrlich sperren. */
    if(view.can_answer === undefined && game.your_turn === false
       && game.turn_seat != null && view.my_seat != null
       && String(game.turn_seat) !== String(view.my_seat)) return false;
    return true;
  }
  const QUIZ_LETTERS = ['A','B','C','D','E','F'];
  function quizHtml(game){
    const view = quizView(game);
    const players = game.players || [];
    const active = game.status === 'active' && !view.ended;
    const canAnswer = quizCanAnswer(view,game);
    /* Animationen nur bei echtem Wechsel (neue Frage/Aufloesung/
       Punkte), kein Neu-Animieren beim Poll. */
    const prev = state.prevQuiz && state.prevQuiz.room === (state.room?.id || '')
      ? state.prevQuiz : null;
    const newQuestion = !!prev && prev.key !== view.key && !!view.question;
    const justRevealed = !!prev && !prev.revealed && view.revealed;
    state.prevQuiz = {room:state.room?.id || '',key:view.key,revealed:view.revealed,
      scores:Object.fromEntries(players.map(p=>[String(p.seat),view.scoreOf(p)]))};
    const scoreHtml = players.length ? `<div class="quiz-scores" aria-label="Quiz-Punkte je Spieler">`
      + players.map((p,pi)=>{
        const answered = view.answered.has(String(p.seat));
        const rev = view.revealed_answers[String(p.seat)];
        const status = view.revealed && rev != null && view.correct_index != null
          ? (rev === view.correct_index ? '✓ richtig' : '✗ falsch')
          : active && view.answered_known
            ? (answered ? '✓ geantwortet' : '… wartet') : '';
        const correct = view.correct_counts[p.seat] ?? view.correct_counts[p.user_id];
        const streak = view.streaks[p.seat] ?? view.streaks[p.user_id];
        const gained = !!prev && prev.scores[String(p.seat)] !== undefined
          && view.scoreOf(p) > prev.scores[String(p.seat)];
        return `<span class="quiz-score${answered && active ? ' has-answered' : ''}${gained ? ' just-scored' : ''}" style="--player:${playerColor(game,pi)[0]}">
          <i class="player-dot" style="background:${playerColor(game,pi)[0]}"></i>${esc(nameOf(p))}
          <strong>${view.scoreOf(p).toLocaleString('de-DE')} Punkte</strong>${correct != null ? `<small>${correct} richtig</small>` : ''}${streak > 1 ? `<small>🔥 ${streak}</small>` : ''}${status ? `<small>${status}</small>` : ''}
        </span>`;
      }).join('') + '</div>' : '';
    const chips = [
      view.number ? `<span class="quiz-chip">❓ Frage ${view.number}${view.total ? ' von ' + view.total : ''}</span>` : '',
      view.category ? `<span class="quiz-chip">🏷️ ${esc(view.category)}</span>` : '',
      view.difficulty ? `<span class="quiz-chip">🎚️ ${esc(view.difficulty)}</span>` : '',
      active && !view.revealed && view.seconds_left != null
        ? `<span class="quiz-chip is-time">⏱️ ${Math.max(0,Math.ceil(view.seconds_left))} s</span>` : '',
      view.revealed && !view.ended ? '<span class="quiz-chip is-reveal">💡 Auflösung</span>' : '',
      view.ended ? '<span class="quiz-chip is-ended">🏁 Quiz beendet</span>' : ''
    ].filter(Boolean).join('');
    const progress = view.number && view.total
      ? `<div class="quiz-progress" role="progressbar" aria-label="Quiz-Fortschritt" aria-valuemin="1" aria-valuemax="${view.total}" aria-valuenow="${Math.min(view.number,view.total)}"><i style="width:${Math.min(100,Math.round(view.number / view.total * 100))}%"></i></div>` : '';
    let lastText = '';
    if(view.revealed && view.last_move && view.last_move.seat != null){
      const who = players.find(p=>String(p.seat) === String(view.last_move.seat));
      const mine = who && Number(who.user_id) === Number(state.me?.user_id);
      if(view.last_move.correct === true)
        lastText = (mine ? 'Du antwortetest' : who ? esc(nameOf(who)) + ' antwortete' : 'Ein Spieler antwortete') + ' richtig! 🎉';
      else if(view.last_move.correct === false)
        lastText = (mine ? 'Deine Antwort war' : who ? 'Die Antwort von ' + esc(nameOf(who)) + ' war' : 'Eine Antwort war') + ' leider falsch.';
    }
    const questionHtml = view.question
      ? `<div class="quiz-question${newQuestion ? ' is-new' : ''}"><span aria-hidden="true">❓</span><strong>${esc(view.question)}</strong></div>`
      : game.status === 'lobby' ? ''
      : '<p class="panel-note">❓ Die nächste Frage wird geladen …</p>';
    const optionsHtml = view.options.length
      ? `<div class="quiz-options" role="group" aria-label="Antworten">`
        + view.options.map((o,i)=>{
          const mine = view.my_answer != null && o.index === view.my_answer;
          const isCorrect = view.revealed && view.correct_index != null && o.index === view.correct_index;
          const isWrong = view.revealed && mine && view.correct_index != null && o.index !== view.correct_index;
          const cls = 'quiz-option quiz-option-' + (i % 4)
            + (mine ? ' is-mine' : '') + (isCorrect ? ' is-correct' : '')
            + (isWrong ? ' is-wrong' : '') + (view.revealed ? ' is-revealed' : '')
            + (justRevealed && isCorrect ? ' just-revealed' : '');
          const label = 'Antwort ' + (QUIZ_LETTERS[i] || i + 1) + ': ' + o.text
            + (mine ? ' (deine Antwort)' : '')
            + (isCorrect ? ' (richtig)' : isWrong ? ' (falsch)' : '');
          return `<button type="button" class="${cls}" data-quiz="1" data-quiz-answer="${o.index}" aria-label="${esc(label)}" aria-pressed="${mine}" ${canAnswer ? '' : 'disabled'}><span class="quiz-letter" aria-hidden="true">${QUIZ_LETTERS[i] || i + 1}</span><span class="quiz-option-text">${esc(o.text)}</span>${isCorrect ? '<span class="quiz-mark" aria-hidden="true">✓</span>' : isWrong ? '<span class="quiz-mark" aria-hidden="true">✗</span>' : mine ? '<span class="quiz-mark" aria-hidden="true">●</span>' : ''}</button>`;
        }).join('') + '</div>' : '';
    const myResult = view.revealed && view.my_answer != null && view.correct_index != null
      ? view.my_answer === view.correct_index
        ? `<p class="quiz-result is-right">🎉 Richtig!${view.points_gained ? ' +' + view.points_gained.toLocaleString('de-DE') + ' Punkte' : ''}</p>`
        : '<p class="quiz-result is-wrong">Leider falsch – die richtige Antwort leuchtet grün.</p>'
      : '';
    const explanationHtml = view.revealed && view.explanation
      ? `<p class="quiz-explanation">💡 ${esc(view.explanation)}</p>` : '';
    const nextHtml = active && view.revealed && isHost() && view.can_next !== false
      && (!view.total || !view.number || view.number < view.total)
      ? '<div class="game-actions quiz-actions"><button type="button" class="primary compact" data-quiz="1" data-quiz-next="1">▶ Nächste Frage</button></div>' : '';
    let endHtml = '';
    if(view.ended && game.winner_seat == null && !game.winner && game.winner_id == null && !view.draw){
      const winner = view.leaders.length === 1 ? view.leaders[0] : null;
      if(winner) endHtml = `<p class="win-banner"><span aria-hidden="true">🎉🏆🎉</span><strong>Gewinner: ${esc(nameOf(winner))} – ${view.best.toLocaleString('de-DE')} Punkte!</strong></p>`;
    }
    const lobbyNote = game.status === 'lobby'
      ? '<p class="panel-note">❓ Alle antworten gleichzeitig, richtig = Punkte.</p>' : '';
    const statusNote = !active ? ''
      : !game.is_player
        ? '<p class="panel-note">👁 Zuschauen.</p>'
        : canAnswer ? '<p class="panel-note">▶ Tippe deine Antwort an – nur eine Antwort pro Frage zählt.</p>'
        : view.has_answered && !view.revealed
          ? '<p class="panel-note">✓ Deine Antwort ist raus. Warte auf die anderen …</p>'
          : view.revealed ? '' : '<p class="panel-note">⏳ Warte auf die nächste Frage …</p>';
    return lobbyNote + endHtml
      + `<div class="card-table quiz-table" aria-label="Quiz Tisch">
          ${scoreHtml}
          ${chips ? `<div class="quiz-chips">${chips}</div>` : ''}
          ${progress}
          ${questionHtml}
          ${optionsHtml}
          ${myResult}
          ${explanationHtml}
          ${lastText ? `<p class="quiz-last-move" aria-live="polite">${lastText}</p>` : ''}
          ${nextHtml}
        </div>`
      + statusNote;
  }

  function renderGame(){
    renderCatalog();
    let game = state.room?.game;
    if(game?.type === 'tictactoe') game = {...game,type:'tic-tac-toe'}; // Alias alter Server-Staende
    if(game?.type === 'maumau') game = {...game,type:'mau-mau'}; // Alias alter Server-Staende
    /* Snapshot 58 Flackern: Poll alle 1,5 s darf das Spiel nicht neu
       zeichnen, wenn sich nur Zeitstempel o. ae. geaendert haben.
       Signatur ohne fluechtige Felder und mit sortierten Schluesseln. */
    // Snapshot 69 (KI2, 2317): Behalten-Auswahl gilt nur fuer den
    // eigenen laufenden Zug; neuer Zug (Wuerfe wieder 3) oder fremder
    // Zug darf keine alten Indizes in den ersten Wurf uebernehmen.
    if(game?.type === 'kniffel' && (!game.your_turn || kniffelRollsLeft(game) >= 3)
       && state.kniffelKept.some(Boolean))
      state.kniffelKept = [false,false,false,false,false];
    const volatileKeys = new Set(['updated_at','server_time','now','heartbeat_at','last_seen','expires_at']);
    const stable = v => Array.isArray(v) ? v.map(stable)
      : v && typeof v === 'object'
        ? Object.fromEntries(Object.keys(v).sort().filter(k=>!volatileKeys.has(k)).map(k=>[k,stable(v[k])]))
        : v;
    const sig = JSON.stringify(stable(game || null)) + '|' + isHost() + '|' + state.me?.user_id + '|' + (state.me?.role || '') + '|' + inLiveVideo(state.me?.user_id) + '|' // 116 (7014) Gast faellt aus den 20 / kommt zurueck: Steuerung muss folgen, sonst tote aktive Knoepfe // Snapshot 69 (2316): Rollenwechsel Zuschauer->Gast muss Beitreten zeigen
      + (state.mauWishCard || '') + '|' + (state.dominoPick || '') + '|' + state.gameBusy // Snapshot 80: Busy-Wechsel muss neu zeichnen (Sperre/Freigabe)
      + '#kept=' + state.kniffelKept.map(x=>x ? '1' : '0').join(''); // Snapshot 68: Marker am Ende, sonst traf das Ersetzen unten nie zu
    if(sig === state.gameSig) return; // unveraendert: kein Neuzeichnen, kein Flackern
    state.gameSig = sig;
    // 91: Neues Spiel (andere ID/Typ) oder gar kein Spiel = alter
    // Brettstand ist wertlos. Vorher blieb prevBoard nach dem
    // Schliessen stehen und ein neues Mensch-Spiel animierte alle
    // Figuren als "geschlagen" zurueck ins Haus (Fake-Riss).
    const gameKey = game ? game.type + '|' + (game.id ?? '') : '';
    if(game && state.prevGameKey && state.prevGameKey !== gameKey){
      state.prevBoard = null; state.prevBoardType = ''; state.ludoCaptureSeen = null;
      state.kniffelKept = [false,false,false,false,false];
      state.mauWishCard = null; state.dominoPick = null;
      state.prevMau = null; state.prevDomino = null; state.prevMemory = null;
      state.prevQuiz = null; state.quizAnswered = null;
    }
    els.activeGame.dataset.boardView = state.boardView.mode;
    setText(els.gameStatus,game ? `${LIVE_GAME_TITLES[game.type] || 'Spiel'} · ${game.status === 'lobby' ? 'Lobby' : game.status === 'active' ? 'läuft' : 'beendet'}` : 'Kein Spiel');
    if(!game){ els.activeGame.hidden = true; els.activeGame.innerHTML = ''; els.activeGame.classList.remove('anim-play-dice','anim-play-game','anim-play-win'); // 109 (6312)
      state.prevBoard = null; state.prevBoardType = ''; state.prevGameKey = '';
      state.ludoCaptureSeen = null; clearLudoClock(); return; }
    syncLudoClock(game); // 106: 10s-Uhr je Phase, sonst aus
    els.activeGame.hidden = false;
    // Zug-/Schlag-Animation fuer alle Mitspieler: geaenderte
    // Felder/Figuren seit dem letzten Server-Stand markieren.
    const changedCells = new Set(), changedTokens = new Set(), capturedTokens = new Set(), blitzTokens108 = new Set();
    let prevLudoTokens = game.type === 'ludo' && state.prevBoardType === 'ludo'
      && state.prevBoard && !Array.isArray(state.prevBoard)
      ? JSON.parse(JSON.stringify(state.prevBoard)) : null;
    const c4Now = game.type === 'vier-gewinnt' ? c4Board(game) : null;
    const tttNow = game.type === 'tic-tac-toe' ? tttBoard(game) : null;
    if(tttNow && state.prevBoardType === 'tic-tac-toe' && Array.isArray(state.prevBoard)
       && state.prevBoard.length === 9){
      const before = state.prevBoard.filter(Boolean).length;
      const after = tttNow.filter(Boolean).length;
      if(after > before) tttNow.forEach((v,i)=>{ if(v && !state.prevBoard[i]) changedCells.add(i); });
    }
    if(c4Now && state.prevBoardType === 'vier-gewinnt' && Array.isArray(state.prevBoard)
       && state.prevBoard.length === 42){
      // Nur wirklich neue Steine fallen animiert;
      // Neustart/leereres Brett animiert nichts.
      const before = state.prevBoard.filter(Boolean).length;
      const after = c4Now.filter(Boolean).length;
      if(after > before) c4Now.forEach((v,i)=>{ if(v && !state.prevBoard[i]) changedCells.add(i); });
    }
    if(Array.isArray(game.board) && state.prevBoardType === game.type && Array.isArray(state.prevBoard)
       && state.prevBoard.length === game.board.length && !['vier-gewinnt','tic-tac-toe'].includes(game.type)){
      // Snapshot 65: Alt-Spiele (Schach/Dame/Muehle) komplett entfernt,
      // hier zaehlen nur noch geaenderte Felder der 8 Live-Spiele.
      game.board.forEach((v,i)=>{
        if(String(state.prevBoard[i] || '') !== String(v || '')) changedCells.add(i); });
    }
    let ludoGrabber = null, diffGrabber = null;
    if(game.type === 'ludo'){
      if(state.prevBoardType === 'ludo' && state.prevBoard && !Array.isArray(state.prevBoard)){
        const diffs = [];
        (Array.isArray(game.players) ? game.players : []).slice(0,4).forEach((p,pi)=>{ // 126 (8020)
          if(!p || typeof p !== 'object') return;
          const nowRaw = game.tokens && typeof game.tokens === 'object' ? (game.tokens[p.seat] || game.tokens[p.user_id] || []) : [];
          const wasRaw = state.prevBoard[p.seat] || state.prevBoard[p.user_id] || []; // 4112
          const now = Array.isArray(nowRaw) ? nowRaw.slice(0,4) : [];
          const was = Array.isArray(wasRaw) ? wasRaw : [];
          now.forEach((pos,ti)=>{ if(was[ti] !== undefined && was[ti] !== pos)
            diffs.push({pi,ti,pos,was:was[ti]}); });
        });
        // 91: Ein echter Schlag = genau eine Figur vom Rundkurs ins
        // Haus UND eine Figur zieht vorwaerts (der Packer). Mehrere
        // Figuren ins Haus / kein Vorwaerts-Zug / Lobby = Neustart
        // oder Reset, kein Schlag: kein Riss, keine Flug-Animation,
        // keine Wuerfel-Sperre aus dem alten Stand.
        const capturedDiff = diffs.filter(d=>d.pos < 0 && d.was >= 0 && d.was < 40);
        const forward = diffs.filter(d=>(d.was < 0 && d.pos >= 0)
          || (d.was >= 0 && d.pos > d.was));
        const ludoReset = game.status !== 'active' || capturedDiff.length > 1
          || (capturedDiff.length > 0 && !forward.length);
        if(ludoReset) prevLudoTokens = null;
        else{
          diffs.forEach(d=>changedTokens.add(d.pi + ':' + d.ti));
          capturedDiff.forEach(d=>capturedTokens.add(d.pi + ':' + d.ti));
          // 91 Packer auch ohne Server-last_move: die Figur, die
          // jetzt auf dem absoluten Feld der geschlagenen steht.
          if(capturedDiff.length === 1){
            const cap = capturedDiff[0];
            const capAbs = (LUDO_START_ABS[cap.pi % 4] + cap.was) % 40;
            const mover = forward.find(d=>d.pos >= 0 && d.pos < 40
              && (LUDO_START_ABS[d.pi % 4] + d.pos) % 40 === capAbs);
            if(mover) diffGrabber = mover.pi + ':' + mover.ti;
          }
        }
      }
      /* Snapshot 87 (4112): Server-last_move ist die Wahrheit fuer
         Packen/Werfen + Bildschirm-Riss (captured_tokens), auch wenn
         ein Poll dazwischen fehlte. Einmalig je Zug (seen-Schluessel):
         Beitritt mitten im Spiel animiert keinen alten Schlag, ein
         Neuzeichnen desselben Standes reisst nicht erneut. */
      const lm = game.last_move || game.ludo?.last_move || null;
      const lmKey = lm ? [lm.seat,lm.token,lm.from,lm.to,
        (lm.captured_tokens || []).map(c=>c.seat + ':' + c.token).join(',')].join('|') : '';
      const firstLudoRender = state.ludoCaptureSeen === null;
      const freshMove = !!lmKey && !firstLudoRender && state.ludoCaptureSeen !== lmKey;
      state.ludoCaptureSeen = lmKey;
      if(freshMove && Array.isArray(lm.captured_tokens) && lm.captured_tokens.length){
        lm.captured_tokens.forEach(c=>{
          const pi = (game.players || []).findIndex(p=>String(p.seat) === String(c.seat));
          if(pi >= 0 && pi <= 3 && Number.isInteger(Number(c.token)) && Number(c.token) >= 0 && Number(c.token) <= 3) capturedTokens.add(pi + ':' + Number(c.token)); // 126 (8020) nur echte Figuren 0-3
        });
        const gpi = (game.players || []).findIndex(p=>String(p.seat) === String(lm.seat));
        if(gpi >= 0 && gpi <= 3 && Number.isInteger(Number(lm.token)) && Number(lm.token) >= 0 && Number(lm.token) <= 3) ludoGrabber = gpi + ':' + Number(lm.token); // 126 (8020)
      }else if(capturedTokens.size && lm && Array.isArray(lm.captured_tokens) && lm.captured_tokens.length){
        const gpi = (game.players || []).findIndex(p=>String(p.seat) === String(lm.seat));
        if(gpi >= 0 && gpi <= 3 && Number.isInteger(Number(lm.token)) && Number(lm.token) >= 0 && Number(lm.token) <= 3) ludoGrabber = gpi + ':' + Number(lm.token); // 126 (8020)
      }
      if(!ludoGrabber && capturedTokens.size) ludoGrabber = diffGrabber; // 91
      // 108 (6216/6217): Blitz-Strafe vom Server (last_event
      // lightning_self_throw) genau einmal animieren: ⚡ -> Flug
      // ins Haus -> Scherben. Kein alter Blitz beim Beitreten.
      const ev108 = game.last_event || game.event || game.ludo?.last_event || null;
      const evKey108 = ev108 && ev108.type === 'lightning_self_throw'
        ? [state.room?.id || '',game.id ?? '',ev108.id || '',ev108.seat ?? '',ev108.token ?? '',ev108.at ?? ''].join('|') : '';
      if(evKey108 && state.ludoBlitzSeen108 !== undefined
          && state.ludoBlitzSeen108 !== evKey108 && game.status === 'active'){
        const bpi = (game.players || []).findIndex(pl=>String(pl.seat) === String(ev108.seat));
        const bti = Number(ev108.token);
        if(bpi >= 0 && bpi <= 3 && Number.isInteger(bti) && bti >= 0 && bti <= 3){ // 126 (8020)
          blitzTokens108.add(bpi + ':' + bti);
          capturedTokens.delete(bpi + ':' + bti); // Blitz, kein Arschtritt
          changedTokens.add(bpi + ':' + bti);
        }
      }
      if(evKey108) state.ludoBlitzSeen108 = evKey108;
      else if(state.ludoBlitzSeen108 === undefined) state.ludoBlitzSeen108 = '';
    }else { state.ludoCaptureSeen = null; state.ludoBlitzSeen108 = undefined; }
    // Snapshot 69 (Hats): Laeuft die Zug-Animation noch, bleibt der
    // Wuerfel des Naechsten (oder Extra-Wurf nach 6) gesperrt und
    // wird per Timer automatisch freigegeben (Sig-Reset, sonst
    // wuerde der Poll-Gleichstand das Neuzeichnen schlucken).
    if(game.type === 'ludo' && prevLudoTokens){
      const animMs = ludoTurnAnimMs(game,prevLudoTokens,new Set([...capturedTokens,...blitzTokens108])); // 114
      if(animMs > 0){
        state.ludoRollLockUntil = Math.max(state.ludoRollLockUntil,Date.now() + animMs);
        clearTimeout(state.ludoRollLockTimer);
        const lockRoomId = state.room?.id, lockGen = state.roomGen; // Snapshot 85
        state.ludoRollLockTimer = setTimeout(()=>{
          state.ludoRollLockTimer = null;
          if(sameSession(lockRoomId,lockGen)
             && state.room?.game?.type === 'ludo'){ // Snapshot 85
            state.gameSig = ''; renderGame();
          }
        },Math.max(30,state.ludoRollLockUntil - Date.now() + 30));
      }
    }
    state.prevBoard = c4Now ? [...c4Now] : tttNow ? [...tttNow]
      : Array.isArray(game.board) ? [...game.board]
      : game.type === 'ludo' ? JSON.parse(JSON.stringify(game.tokens || {})) : null;
    state.prevBoardType = game.type || ''; state.prevGameKey = gameKey; // 91
    const playersHtml = /* 127 (8115) max. 4 Spieler */ (game.players || []).slice(0,4).map((p,pi)=>`<span class="game-player ${Number(p.user_id) === Number(state.me?.user_id) ? 'me' : ''}${String(game.turn_seat) === String(p.seat) && game.status === 'active' ? ' is-turn' : ''}"><i class="player-dot" style="background:${playerColor(game,pi)[0]}"></i>${esc(nameOf(p))}${countOf(game.scores?.[p.seat] ?? game.scores?.[p.user_id]) ? ' · ' + countOf(game.scores?.[p.seat] ?? game.scores?.[p.user_id]).toLocaleString('de-DE') + ' Punkte' : ''}</span>`).join('');
    let body = '';
    if(!LIVE_GAME_TYPES.includes(game.type)){
      // Alt-Spiel aus frueherer Version: nicht anzeigen/spielen,
      // Host kann es ehrlich schliessen, dann neu waehlen.
      els.activeGame.innerHTML = `<h3>Spiel wird neu gebaut</h3>
        <p class="game-message">Nur die 8 Spiele im Live.</p>
        <div class="game-players">${playersHtml}</div>
        <div class="game-actions">${isHost() ? gameButton('Altes Spiel schließen','finish') : ''}</div>`;
      $$('[data-game-action]',els.activeGame).forEach(b=>b.onclick=()=>{
        let extra = {}; try{ extra = JSON.parse(b.dataset.extra || '{}'); }catch(e){}
        gameAction(b.dataset.gameAction,extra);
      });
      return;
    }
    if(game.status === 'active' && !game.is_player)
      body += '<p class="panel-note">👁 Zuschauen – 🙋 Gast werden zum Mitspielen.</p>';
    // Snapshot 79 (KI2, 3311-3320): Gast-Status verloren (entfernt/
    // Zuschauer), aber noch Spieler im laufenden Spiel: Steuerung
    // unten ehrlich aus statt aktiver Knoepfe, die jeder Tipp nur
    // mit Fehler beantwortet (Server laesst nur Host/Gaeste ziehen).
    if(game.status === 'active' && game.is_player && !isHost() && (state.me?.role !== 'guest' || !inLiveVideo(state.me?.user_id))) // 115 (6915)
      body += '<p class="panel-note">👁 Du bist kein Gast mehr in diesem Live und siehst nur zu. Wirst du wieder Gast, kannst du weiterspielen.</p>';
    if(game.status === 'active' && TURN_GAMES.includes(game.type)){
      const turnPlayer = (game.players || []).find(p=>String(p.seat) === String(game.turn_seat));
      const mauPending = game.type === 'mau-mau' ? mauView(game).pending_draw : 0;
      body += game.your_turn
        ? '<p class="turn-note is-mine">▶ Du bist dran' + (game.type === 'ludo' && game.phase === 'roll' ? (ludoRollWaiting(game) ? ' – Zug läuft noch, gleich würfeln!' : ' – würfle selbst!') : game.type === 'vier-gewinnt' ? ' – Spalte antippen!' : game.type === 'tic-tac-toe' ? ' – freies Feld antippen!' : game.type === 'kniffel' ? (kniffelRollsLeft(game) > 0 ? ' – würfle selbst (bis 3-mal), dann Kategorie wählen!' : ' – Kategorie wählen!') : game.type === 'mau-mau' ? (mauPending > 0 ? ' – ' + mauPending + ' Karten ziehen oder passende 7 legen!' : ' – leuchtende Karte legen oder ziehen!') : game.type === 'domino' ? ' – leuchtenden Stein an ein offenes Ende legen oder ziehen!' : game.type === 'memory' ? (memoryView(game).flipped.length ? ' – zweite Karte antippen, finde das Paar!' : ' – verdeckte Karte antippen!') : '') + '</p>'
        : turnPlayer ? `<p class="turn-note">⏳ ${esc(nameOf(turnPlayer))} ist dran.</p>` : '';
    }
    if(game.type === 'vier-gewinnt') body += c4Html(game,changedCells);
    if(game.type === 'tic-tac-toe') body += tttHtml(game,changedCells);
    if(game.type === 'ludo'){
      body += ludoHtml(game,changedTokens,capturedTokens,ludoGrabber,blitzTokens108);
      const myPlayer = (game.players || []).find(p=>Number(p.user_id) === Number(state.me?.user_id));
      const myTokens = ((myPlayer && (game.tokens?.[myPlayer.seat] || game.tokens?.[myPlayer.user_id])) || []).slice(0,4); // 127 (8115) genau 4 Figuren
      body += playerDiceHtml(game);
      if(myTokens.length){ const cap111 = ludoCaptureSet(game);
        body += '<div class="answer-grid">' + myTokens.map((rawPos,i)=>{
        const pos = Number.isFinite(Number(rawPos)) ? Math.floor(Number(rawPos)) : -1; // 122 (7614) Position nie roh ins HTML
        const can = game.your_turn && game.phase === 'move' && i <= 3 && (Array.isArray(game.movable) ? game.movable : []).map(Number).includes(i); // 126 (8015) kaputtes movable crasht nicht
        const capMark111 = can && cap111.must && cap111.set.has(i) ? ' 🦶 Pflichtwurf!'
          : can && cap111.must ? ' ⚡ sonst Blitz-Strafe!' : '';
        return `<button type="button" class="${can ? 'is-movable-btn' : ''}${capMark111.includes('Pflichtwurf') ? ' is-capture-btn111' : capMark111 ? ' is-blitz-risk-btn111' : ''}" data-game-action="move" data-extra='{"token":${i}}' ${can ? '' : 'disabled'}>Figur ${i+1}: ${pos < 0 ? 'Haus' : pos >= 43 ? 'Ziel' : pos >= 40 ? 'Zielfeld ' + (pos - 39) : 'Feld ' + (pos + 1)}${can ? ' ▶ ziehen' : ''}${capMark111}</button>`;
      }).join('') + '</div>'; }
    }
    if(game.type === 'kniffel'){
      const rollsLeft = kniffelRollsLeft(game);
      const rolled = rollsLeft < 3;
      const turnIdx = (game.players || []).findIndex(p=>String(p.seat) === String(game.turn_seat));
      const turnColor = turnIdx >= 0 ? playerColor(game,turnIdx) : null;
      const turnPlayer = (game.players || [])[turnIdx];
      const diceVals = rolled ? kniffelDiceOf(game) : [];
      const anim = rolled ? diceAnimClass(game,diceVals) : '';
      const diceInner = '<div class="dice-row kniffel-dice">' + Array.from({length:5},(_,i)=>{
        const d = diceVals[i];
        if(!rolled || d === undefined)
          return `<span class="die-btn is-placeholder">${dieHtml(null,'',turnColor)}<small>noch nicht gewürfelt</small></span>`;
        return `<button type="button" class="die-btn${state.kniffelKept[i] ? ' is-kept' : ''}" data-kniffel-keep="${i}" aria-pressed="${!!state.kniffelKept[i]}" aria-label="${turnColor ? esc(turnColor[1]) + 'er ' : ''}Würfel ${d}${state.kniffelKept[i] ? ', behalten' : ', antippen zum Behalten'}" ${game.your_turn && rollsLeft > 0 ? '' : 'disabled'}>${dieHtml(d,state.kniffelKept[i] ? '' : anim,turnColor)}<small>${state.kniffelKept[i] ? '✓ behalten' : 'behalten?'}</small></button>`;
      }).join('') + '</div>';
      body += `<p>🎲 ${turnPlayer ? esc(nameOf(turnPlayer)) + (turnColor ? ' (' + esc(turnColor[1]) + ')' : '') + ' · ' : ''}Würfe übrig: ${rollsLeft}${rolled && rollsLeft > 0 ? ' · Würfel antippen zum Behalten' : rolled ? ' · jetzt Kategorie wählen' : ' · erst würfeln'}</p>`
        + boardViewHtml(`<div class="kniffel-table board-3d">${diceInner}</div>`,'Kniffel-Würfel')
        + playerDiceHtml(game)
        + (game.your_turn && rollsLeft > 0 ? `<div class="game-actions"><button type="button" class="primary compact" id="kniffelRollBtn" data-game-action="roll" data-extra='${esc(JSON.stringify({kept:state.kniffelKept}))}'>🎲 Selbst würfeln (${rollsLeft} übrig)</button></div>` : '');
      const catIds = ['ones','twos','threes','fours','fives','sixes','three_of_a_kind','four_of_a_kind','full_house','small_straight','large_straight','kniffel','chance'];
      const catLabels = ['Einer','Zweier','Dreier','Vierer','Fünfer','Sechser','Dreierpasch','Viererpasch','Full House','Kleine Straße','Große Straße','Kniffel','Chance'];
      const rawCats = (Array.isArray(game.kniffel?.categories) && game.kniffel.categories.length) ? game.kniffel.categories
        : (Array.isArray(game.categories) && game.categories.length ? game.categories : null);
      const cats = catIds.map((id,i)=>{
        const found = rawCats ? rawCats.find(c=>c && typeof c === 'object' && c.id === id) : null;
        return {id,label:(found && found.label) || catLabels[i]};
      });
      const sheets = game.sheets || game.kniffel?.sheets || game.scorecards || {};
      const myPlayer = (game.players || []).find(p=>Number(p.user_id) === Number(state.me?.user_id));
      const mine = sheets[myPlayer?.seat] || sheets[state.me?.user_id] || {};
      const canScore = game.status === 'active' && game.is_player && game.your_turn && rolled;
      body += '<h4>Deine Kategorien</h4><div class="answer-grid kniffel-cats">' + cats.map(c=>{
        const done = mine[c.id] !== undefined && mine[c.id] !== null;
        return `<button type="button" data-game-action="score" data-extra='${esc(JSON.stringify({category:c.id}))}' ${canScore && !done ? '' : 'disabled'}>${esc(c.label)}${done ? ' · ' + esc(mine[c.id]) + ' Punkte ✓' : ''}</button>`;
      }).join('') + '</div>'
        + (!game.is_player && game.status === 'active' ? '<p class="panel-note">👁 Zuschauen.</p>'
          : game.is_player && !game.your_turn && game.status === 'active' ? '<p class="panel-note">⏳ Warte auf deinen Zug.</p>'
          : game.your_turn && !rolled ? '<p class="panel-note">Erst würfeln, dann eine Kategorie wählen.</p>' : '')
        + '<div class="kniffel-totals">' + (game.players || []).slice(0,4).map((p,pi)=>{ // 127 (8115)
            const card = sheets[p.seat] || sheets[p.user_id] || {};
            const filled = cats.filter(c=>card[c.id] !== undefined && card[c.id] !== null).length;
            const total = game.scores?.[p.seat] ?? game.scores?.[p.user_id]
              ?? Object.values(card).reduce((a,b)=>a + (Number(b) || 0),0);
            return `<span><i class="player-dot" style="background:${playerColor(game,pi)[0]}"></i>${esc(nameOf(p))}: ${countOf(total).toLocaleString('de-DE')} Punkte · ${filled}/${cats.length} Kategorien</span>`;
          }).join('') + '</div>';
    }
    if(game.type === 'mau-mau') body += mauHtml(game);
    if(game.type === 'domino') body += dominoHtml(game);
    if(game.type === 'memory') body += memoryHtml(game);
    if(game.type === 'quiz') body += quizHtml(game);

    const actions = [];
    if(game.status === 'lobby'){
      const meta = ['ludo','kniffel','mau-mau','domino','memory','quiz'].includes(game.type) ? {min:2,max:4} : ['vier-gewinnt','tic-tac-toe'].includes(game.type) ? {min:2,max:2} : null;
      const count = new Set((game.players || []).map(p=>Number(p.user_id))).size; // 2815 Doppelzeilen zaehlen einmal
      // Snapshot 68 (KI2, 2216): Gast = Rolle, nicht Kamera an.
      // Ein Gast ohne Kamera (publishing=false) spielt trotzdem mit;
      // Zuschauer nie, keine Bots. Volle Lobby ehrlich melden.
      const isGuestRole = state.me?.role === 'guest' && inLiveVideo(state.me?.user_id); // 115 (6915)
      if(!game.is_player && !isHost() && isGuestRole && meta && count >= meta.max)
        body += '<p class="panel-note">Die Spiel-Lobby ist voll (' + count + '/' + meta.max + ' Spieler). Du siehst zu.</p>';
      else if(!game.is_player && !isHost() && isGuestRole) actions.push(gameButton(game.is_invited ? 'Einladung annehmen' : 'Spiel beitreten','join',{},true));
      else if(!game.is_player && !isHost()) body += '<p class="panel-note">Zuschauer sehen zu. Tippe auf 🙋 Gast werden – als Gast kannst du mitspielen, wenn der Host dich annimmt.</p>';
      if(isHost()) actions.push(gameButton(meta && count < meta.min
        ? 'Runde starten (' + count + '/' + meta.min + ' Spieler, Gast einladen)'
        : 'Runde starten (' + count + (meta ? '/' + meta.max : '') + ' Spieler)','begin',{},true,!!meta && count < meta.min));
    }
    if(game.status === 'active' && game.is_player){
      const map = {
        // 130 Nachpruefung 23:24 (Hats): kein zweiter
        // Wuerfel-Knopf - nur der Mitte-Wuerfel wuerfelt.
        ludo: []
        /* Vier gewinnt/Tic-Tac-Toe/Kniffel/Mau-Mau/Domino/Memory/Quiz haben ihre
           eigenen Bedienelemente am Brett/Tisch. */
      };
      (map[game.type] || []).forEach(([label,action,extra,disabled])=>actions.push(
        gameButton(label,action,extra || {}, game.type === 'ludo' && action === 'roll', !!disabled)));
      if(isHost()) actions.push(gameButton('Spiel beenden','finish'));
    }
    if(game.status !== 'ended'){
      if(game.is_player && !isHost()) actions.push(gameButton('Spiel verlassen','leave'));
      if(isHost() && game.status === 'lobby') actions.push(gameButton('Lobby schließen','end'));
    }else if(isHost()){
      // Snapshot 63: Gewinner bleibt sichtbar, Revanche/Schliessen.
      actions.push(gameButton('🔁 Revanche','rematch',{},true));
      actions.push(gameButton('Schließen','close'));
    }
    const winnerPlayer = (game.players || []).find(p=>
      (game.winner_seat != null && String(p.seat) === String(game.winner_seat))
      || (game.winner?.seat != null && String(p.seat) === String(game.winner.seat))
      || (game.winner_id != null && Number(p.user_id) === Number(game.winner_id)));
    if(winnerPlayer){
      body += `<p class="win-banner"><span aria-hidden="true">🎉🏆🎉</span><strong>Gewinner: ${esc(nameOf(winnerPlayer))}</strong></p>`;
    }else if(game.status === 'ended' && (game.draw
        || (game.type === 'vier-gewinnt' && c4Board(game).every(Boolean) && !c4WinLine(game,c4Board(game)).length)
        || (game.type === 'tic-tac-toe' && tttBoard(game).every(Boolean) && !tttWinLine(game,tttBoard(game)).length)
        || (game.type === 'memory' && memoryView(game).draw)
        || (game.type === 'quiz' && quizView(game).draw))){
      body += `<p class="win-banner"><span aria-hidden="true">🤝</span><strong>Unentschieden${game.type === 'memory' ? ' – gleich viele Paare' : game.type === 'quiz' ? ' – gleich viele Punkte' : ' – Brett voll, keine ' + (game.type === 'tic-tac-toe' ? 'Dreierreihe' : 'Viererreihe')}.</strong></p>`;
    }
    /* Scroll-Position des Spiel-Sheets + Fokus merken und danach
       wiederherstellen: kein Springen/Flackern beim Wechsel. */
    const gamePanel = els.activeGame.closest('.panel');
    const savedScroll = gamePanel ? gamePanel.scrollTop : 0;
    const focusKey = document.activeElement && els.activeGame.contains(document.activeElement)
      ? [...document.activeElement.attributes].find(a=>a.name.startsWith('data-')) : null;
    const focusSel = focusKey && typeof CSS !== 'undefined' && CSS.escape
      ? `[${focusKey.name}="${CSS.escape(focusKey.value)}"]` : ''; // 2918 alte WebViews ohne CSS.escape
    els.activeGame.classList.remove('anim-play-dice','anim-play-game','anim-play-win'); // 109 (6312) Gates neu, sonst liefen Wuerfel/Spiel/Gewinn sofort zeitgleich
    els.activeGame.innerHTML = `
      <h3>${esc(LIVE_GAME_TITLES[game.type] || 'Spiel')}</h3>
      <p class="game-message">${esc(safeErrorText(game.message || '') || (game.status === 'lobby' ? 'Warte auf Mitspieler. Nur Host und Gäste spielen.' : 'Spiel läuft.'))}</p>
      <div class="game-players">${playersHtml || '<span class="empty">Noch keine Spieler.</span>'}</div>
      ${body}
      <div class="game-actions">${actions.join('')}</div>`;
    if(gamePanel) gamePanel.scrollTop = savedScroll;
    if(focusSel){ const again = els.activeGame.querySelector(focusSel);
      if(again && !again.disabled) again.focus({preventScroll:true}); }
    /* 108 (6212/6216): Strikt nacheinander, nie zeitgleich -
       Wuerfel -> Figur laeuft -> Arschtritt (Bein) -> Flug ->
       Scherben -> Gewinn-Banner ZULETZT. Blitz: ⚡ -> Flug ->
       Scherben. Kein Schritt startet direkt beim Zeichnen
       (frueher: anim-play-game/-move sofort + Gewinn vor dem
       Zug); CSS-Animationen sind pausiert gerendert und werden
       nur vom jeweiligen Queue-Schritt freigegeben. */
    {
      const animKey = state.gameSig;
      const still = () => state.gameSig === animKey && els.activeGame.isConnected;
      const board108 = () => els.activeGame.querySelector('.ludo-board');
      const hasDice = !!els.activeGame.querySelector('.die3d.die-roll');
      const moveMs = game.type === 'ludo' ? ludoTurnAnimMs(game,prevLudoTokens,new Set([...capturedTokens,...blitzTokens108])) : 0; // 114
      const hasMoveAnim = game.type !== 'ludo'
        ? !!els.activeGame.querySelector(
            '.c4-disc.is-new,.ttt-piece.is-new,.mau-discard.is-played,'
            + '.mau-hand-card.is-drawn,.domino-tile.is-played,'
            + '.domino-hand-tile.is-drawn,.memory-tile.just-flipped,'
            + '.quiz-question.is-new,.quiz-option.just-revealed,'
            + '.just-moved,.just-captured,.memory-card,.mau-wish,.domino-side')
        : moveMs > 0 || !!els.activeGame.querySelector('.ludo-token.just-moved');
      const kickMs = game.type === 'ludo' && capturedTokens.size ? 700 : 0;
      const blitzMs = game.type === 'ludo' && blitzTokens108.size ? 650 : 0;
      const flyMs = kickMs || blitzMs ? 900 * Math.max(capturedTokens.size + blitzTokens108.size,1) : 0; // 114/126 (8016) Schlag+Blitz fliegen beide nacheinander, Dauer = Summe
      const shatterMs = flyMs ? 750 : 0;
      const gameMoveMs = game.type !== 'ludo' && hasMoveAnim ? 700 : 0;
      const ludoMoveMs = game.type === 'ludo' && hasMoveAnim ? Math.max(moveMs,600) : 0;
      const winMs = els.activeGame.querySelector('.win-banner') ? 800 : 0;
      const diceMs129 = hasDice
        ? (game.type === 'ludo' ? ludoCenterRollMs129() : 950) : 0; // 129 Rollen+Umfallen = ein Queue-Schritt
      const totalMs = diceMs129 + gameMoveMs + ludoMoveMs
        + kickMs + blitzMs + flyMs + shatterMs + winMs;
      if(hasDice) enqueueAnim('dice',diceMs129,()=>{
          els.activeGame.classList.add('anim-play-dice');
          animateDiceFluid();
        },{essential:true,guard:still,onReject:()=>{ els.activeGame.classList.add('anim-play-dice'); animateDiceFluid(); }}); // 114/126 (8017) Queue-voll: Wuerfel animiert trotzdem im eigenen Schritt
      if(gameMoveMs) enqueueAnim('game-move',gameMoveMs,()=>
          els.activeGame.classList.add('anim-play-game'),
          {essential:true,guard:still,onReject:()=>els.activeGame.classList.add('anim-play-game')});
      else if(game.type !== 'ludo') enqueueAnim('game-move',0,()=>
          els.activeGame.classList.add('anim-play-game'),
          {essential:true,guard:still,onReject:()=>els.activeGame.classList.add('anim-play-game')});
      if(ludoMoveMs) enqueueAnim('ludo-move',ludoMoveMs,()=>{
          board108()?.classList.add('anim-play-move');
          const excl = new Set([...capturedTokens,...blitzTokens108]);
          animateLudoTokens(game,prevLudoTokens,excl);
        },{essential:true,guard:still,onReject:()=>{ board108()?.classList.add('anim-play-move');
          animateLudoTokens(game,prevLudoTokens,new Set([...capturedTokens,...blitzTokens108])); }}); // 126 (8017)
      else if(game.type === 'ludo') enqueueAnim('ludo-move',0,()=>
          board108()?.classList.add('anim-play-move'),
          {essential:true,guard:still,onReject:()=>board108()?.classList.add('anim-play-move')});
      if(kickMs) enqueueAnim('ludo-kick',kickMs,()=>{
        board108()?.classList.add('anim-play-kick');
        animateLudoKick(capturedTokens,ludoGrabber,'kick');
      },{essential:true,guard:still,onReject:()=>{ board108()?.classList.add('anim-play-kick'); animateLudoKick(capturedTokens,ludoGrabber,'kick'); }}); // 126 (8017) Arschtritt auch bei voller Queue
      if(blitzMs) enqueueAnim('ludo-blitz',blitzMs,()=>{
        board108()?.classList.add('anim-play-blitz');
        showBlitz108();
      },{essential:true,guard:still,onReject:()=>{ board108()?.classList.add('anim-play-blitz'); showBlitz108(); }}); // 126 (8017) Blitz auch bei voller Queue
      if(flyMs) enqueueAnim('ludo-fly',flyMs,()=>{
        board108()?.classList.add('anim-play-fly');
        animateLudoKick(new Set([...capturedTokens,...blitzTokens108]),null,'fly'); // 126 (8016) Blitz-Figur flog sonst nie, wenn zeitgleich geschlagen wurde
      },{essential:true,guard:still,onReject:()=>{ board108()?.classList.add('anim-play-fly'); animateLudoKick(new Set([...capturedTokens,...blitzTokens108]),null,'fly'); }}); // 126 (8016/8017)
      if(shatterMs) enqueueAnim('ludo-shatter',shatterMs,()=>
          board108()?.classList.add('anim-play-shatter'),
          {essential:true,guard:still,onReject:()=>board108()?.classList.add('anim-play-shatter')});
      if(winMs) enqueueAnim('game-win',winMs,()=>
          els.activeGame.classList.add('anim-play-win'),
          {essential:true,guard:still,onReject:()=>els.activeGame.classList.add('anim-play-win')});
      if(game.type === 'ludo' && totalMs > 0 && !reducedMotion()){
        state.ludoRollLockUntil = Math.max(state.ludoRollLockUntil,
          Date.now() + animRemainingMs());
        clearTimeout(state.ludoRollLockTimer);
        const lockRoomId = state.room?.id, lockGen = state.roomGen;
        state.ludoRollLockTimer = setTimeout(()=>{
          state.ludoRollLockTimer = null;
          if(sameSession(lockRoomId,lockGen)
             && state.room?.game?.type === 'ludo'){
            state.gameSig = ''; renderGame();
          }
        },Math.max(30,state.ludoRollLockUntil - Date.now() + 30));
        // 108 (6217): 10s-Uhr startet erst NACH der Animation -
        // volle 10 s zum Wuerfeln/Ziehen, nicht ab Poll-Ankunft.
        if(state.ludoClock.key && game.status === 'active'
            && (hasDice || ludoMoveMs || kickMs || blitzMs))
          state.ludoClock.deadline = Math.max(state.ludoClock.deadline,
            Date.now() + animRemainingMs() + LUDO_TURN_MS);
      }
    }
    $$('[data-game-sound]',els.activeGame).forEach(b=>b.onclick=()=>
      playGameSound(b.dataset.gameSound.split(',').map(Number)));
    // Zuschauer im laufenden Spiel: Steuerung sichtbar, aber ehrlich
    // deaktiviert statt Fehler nach jedem Tippen (Ton bleibt an).
    if(game.status === 'active' && !game.is_player)
      $$('[data-game-action],[data-c4-column],[data-ttt-cell],[data-kniffel-keep],[data-mau],[data-domino],[data-memory],[data-quiz]',els.activeGame)
        .forEach(b=>{ b.disabled = true; });
    // Snapshot 79 (KI2, 3311-3320): Gast-Status verloren, noch
    // Spieler: wie Zuschauer aus (Verlassen + Picker-Abbrechen
    // bleiben moeglich), sonst tote aktive Knoepfe am eigenen Zug.
    if(game.status === 'active' && game.is_player && !isHost() && (state.me?.role !== 'guest' || !inLiveVideo(state.me?.user_id))) // 115 (6915)
      $$('[data-game-action],[data-c4-column],[data-ttt-cell],[data-kniffel-keep],[data-mau],[data-domino],[data-memory],[data-quiz]',els.activeGame)
        .forEach(b=>{ if(!['leave','finish','end'].includes(b.dataset.gameAction)
          && !b.hasAttribute('data-mau-cancel') && !b.hasAttribute('data-domino-cancel')) b.disabled = true; });
    // Jeder wuerfelt/zieht nur selbst am eigenen Zug: fremder Zug =
    // Steuerung ehrlich aus (Gegnerzug laeuft sichtbar animiert).
    if(game.status === 'active' && game.is_player && TURN_GAMES.includes(game.type) && !game.your_turn)
      $$('[data-game-action],[data-c4-column],[data-ttt-cell],[data-kniffel-keep],[data-mau],[data-domino],[data-memory],[data-quiz]',els.activeGame)
        .forEach(b=>{ if(!['leave','finish','end'].includes(b.dataset.gameAction)) b.disabled = true; });
    // Snapshot 80 (KI2, 3411-3420): Steuerung, die waehrend einer
    // laufenden Aktion neu gebaut wird (Poll: Quiz-Antwort eines
    // Mitspielers, Lobby-Beitritt), muss deaktiviert sein wie die
    // bestehenden Knoepfe - sonst aktiver Knopf, Tipp stumm verworfen.
    // Ansicht/Ton bleiben an; Freigabe ueber Busy in der Signatur.
    if(state.gameBusy)
      $$('[data-game-action],[data-c4-column],[data-ttt-cell],[data-kniffel-keep],[data-mau],[data-domino],[data-memory],[data-quiz]',els.activeGame)
        .forEach(b=>{ b.disabled = true; b.setAttribute('aria-busy','true'); });
    $$('[data-board-view]',els.activeGame).forEach(b=>b.onclick=()=>{
      /* Ansicht-Wechsel ohne Neuzeichnen: nur CSS-Variablen/Klassen,
         dadurch kein Flackern und keine Animations-Neustarts. */
      const v = state.boardView, kind = b.dataset.boardView;
      if(kind === 'rot') v.rot = (v.rot + 90) % 360;
      if(kind === '2d' || kind === '3d'){ v.mode = kind; v.tilt = kind === '3d';
        try{ localStorage.setItem('flivanto-board-view',kind); }catch(e){} }
      if(kind === 'in') v.zoom = Math.min(1.35,Math.round((v.zoom + .12)*100)/100);
      if(kind === 'out') v.zoom = Math.max(.72,Math.round((v.zoom - .12)*100)/100);
      els.activeGame.dataset.boardView = v.mode;
      $$('.board-scene',els.activeGame).forEach(el=>{
        el.classList.toggle('is-3d',v.mode === '3d');
        el.classList.toggle('is-2d',v.mode === '2d');
      });
      $$('.board-tilt',els.activeGame).forEach(el=>{
        el.style.setProperty('--brot',v.rot + 'deg');
        el.style.setProperty('--bzoom',v.zoom);
        el.style.setProperty('--btilt',(v.mode === '3d' ? 28 : 0) + 'deg');
      });
      $$('[data-board-view="2d"],[data-board-view="3d"]',els.activeGame).forEach(x=>
        x.setAttribute('aria-pressed',String(x.dataset.boardView === v.mode)));
    });
    $$('[data-game-action]',els.activeGame).forEach(b=>b.onclick=()=>{
      let extra = {}; try{ extra = JSON.parse(b.dataset.extra || '{}'); }catch(e){}
      gameAction(b.dataset.gameAction,extra);
    });
    $$('[data-kniffel-keep]',els.activeGame).forEach(b=>b.onclick=()=>{
      /* Behalten nur am Knopf selbst umschalten (kein Neuzeichnen =
         kein Flackern, Wuerfel-Animation startet nicht neu) und den
         Wurf-Knopf mit der neuen Auswahl fuettern. */
      const i = Number(b.dataset.kniffelKeep);
      state.kniffelKept[i] = !state.kniffelKept[i];
      b.classList.toggle('is-kept',state.kniffelKept[i]);
      b.setAttribute('aria-pressed',String(state.kniffelKept[i]));
      const small = b.querySelector('small');
      if(small) small.textContent = state.kniffelKept[i] ? '✓ behalten' : 'behalten?';
      const rollBtn = $('#kniffelRollBtn',els.activeGame);
      if(rollBtn) rollBtn.dataset.extra = JSON.stringify({kept:state.kniffelKept});
      const sigGame = state.room?.game;
      if(sigGame) state.gameSig = state.gameSig.replace(/#kept=[01]{5}$/,'#kept=' + state.kniffelKept.map(x=>x ? '1' : '0').join(''));
    });
    $$('[data-c4-column]',els.activeGame).forEach(b=>{
      const column = Number(b.dataset.c4Column); // Snapshot 69 (2317): mark() braucht column ausserhalb von onclick (ReferenceError bei Hover/Fokus)
      b.onclick=()=>{
        if(!(column >= 0 && column < 7) || b.disabled) return;
        if(c4LegalColumns(game,c4Board(game)).includes(column)) gameAction('move',{column});
        else toast('Spalte voll – andere Spalte tippen.');
      };
      const mark = on => $$('[data-c4-cell]',els.activeGame).forEach(cell=>{
        if(Number(cell.dataset.c4Column) === column) cell.classList.toggle('is-hover-col',on);
      });
      b.addEventListener('pointerenter',()=>mark(true));
      b.addEventListener('pointerleave',()=>mark(false));
      b.addEventListener('focus',()=>mark(true));
      b.addEventListener('blur',()=>mark(false));
    });
    $$('[data-ttt-cell]',els.activeGame).forEach(b=>b.onclick=()=>{
      const cell = Number(b.dataset.tttCell);
      if(!(cell >= 0 && cell < 9) || b.disabled) return;
      if(tttLegalCells(game,tttBoard(game)).includes(cell)) gameAction('move',{cell,index:cell,row:Math.floor(cell/3),column:cell%3});
      else toast('Feld ist schon belegt – freies Feld tippen.');
    });
    $$('[data-mau-card]',els.activeGame).forEach(b=>b.onclick=()=>{
      if(b.disabled) return;
      const card = b.dataset.mauCard, view = mauView(game);
      if(!game.is_player || !game.your_turn){ toast('Nur der Spieler am Zug legt eine Karte.'); return; }
      if(!view.legal_cards.includes(card)){ toast(mauIllegalHint(view)); return; }
      if(parseMauCard(card).rank === 'bube'){
        /* Bube erst antippen, dann Wunschfarbe waehlen (Picker
           ueber der Hand); erneutes Antippen bricht ab. */
        state.mauWishCard = state.mauWishCard === card ? null : card;
        state.gameSig = ''; renderGame(); return;
      }
      state.mauWishCard = null;
      gameAction('move',{action:'play_card',card});
    });
    $$('[data-mau-wish]',els.activeGame).forEach(b=>b.onclick=()=>{
      const card = state.mauWishCard, wish = b.dataset.mauWish;
      if(b.disabled || !card || !MAU_SUITS[wish]) return;
      state.mauWishCard = null;
      gameAction('move',{action:'play_card',card,wish});
    });
    $$('[data-mau-cancel]',els.activeGame).forEach(b=>b.onclick=()=>{
      state.mauWishCard = null; state.gameSig = ''; renderGame();
    });
    $$('[data-mau-move]',els.activeGame).forEach(b=>b.onclick=()=>{
      if(b.disabled) return;
      const action = b.dataset.mauMove;
      if(action !== 'draw_card' && action !== 'pass') return;
      state.mauWishCard = null;
      gameAction('move',{action});
    });
    $$('[data-domino-tile]',els.activeGame).forEach(b=>b.onclick=()=>{
      if(b.disabled) return;
      const view = dominoView(game), tile = parseDominoTile(b.dataset.dominoTile);
      if(!game.is_player || !game.your_turn){ toast('Nur der Spieler am Zug legt einen Stein.'); return; }
      if(!tile.valid || !dominoLegalKeys(view).has(tile.key)){
        toast(view.chain.length
          ? 'Dieser Stein passt nicht. Offen sind links die ' + view.left_end + ' und rechts die ' + view.right_end + ' – oder ziehe einen Stein.'
          : 'Dieser Stein kann gerade nicht gelegt werden.');
        return;
      }
      const sides = dominoSides(view,tile);
      if(sides.length > 1 && view.left_end !== view.right_end){
        /* Passt an beide Enden: erst antippen, dann Seite waehlen
           (Picker ueber der Hand); erneutes Antippen bricht ab. */
        state.dominoPick = state.dominoPick === tile.id ? null : tile.id;
        state.gameSig = ''; renderGame(); return;
      }
      state.dominoPick = null;
      const side = sides[0] || 'right';
      gameAction('move',{action:'play_tile',tile:[tile.a,tile.b],tile_id:tile.id,side,end:side});
    });
    $$('[data-domino-side]',els.activeGame).forEach(b=>b.onclick=()=>{
      const tile = parseDominoTile(state.dominoPick || ''), side = b.dataset.dominoSide;
      if(b.disabled || !tile.valid || !['left','right'].includes(side)) return;
      state.dominoPick = null;
      gameAction('move',{action:'play_tile',tile:[tile.a,tile.b],tile_id:tile.id,side,end:side});
    });
    $$('[data-domino-cancel]',els.activeGame).forEach(b=>b.onclick=()=>{
      state.dominoPick = null; state.gameSig = ''; renderGame();
    });
    $$('[data-domino-move]',els.activeGame).forEach(b=>b.onclick=()=>{
      if(b.disabled) return;
      const action = b.dataset.dominoMove;
      if(action !== 'draw_tile' && action !== 'pass') return;
      state.dominoPick = null;
      gameAction('move',{action});
    });
    $$('[data-memory-card]',els.activeGame).forEach(b=>{
      b.onclick=()=>{
        if(b.disabled) return;
        const index = Number(b.dataset.memoryCard), view = memoryView(game);
        if(!game.is_player || !game.your_turn){ toast('Nur der Spieler am Zug deckt Karten auf.'); return; }
        if(!memoryLegal(view,index)){
          toast(view.cards[index]?.matched ? 'Dieses Paar ist schon gefunden.'
            : view.cards[index]?.face_up ? 'Diese Karte liegt schon offen – tippe eine zweite verdeckte Karte an.'
            : 'Diese Karte kann gerade nicht aufgedeckt werden.');
          return;
        }
        gameAction('move',{action:'flip_card',index,card_index:index,position:index,cell:index});
      };
    });

    $$('[data-quiz-answer]',els.activeGame).forEach(b=>{
      b.onclick=async ()=>{
        if(b.disabled) return;
        const index = Number(b.dataset.quizAnswer), view = quizView(game);
        if(!game.is_player){ toast('Nur Host und Gäste antworten im Quiz.'); return; }
        if(view.has_answered){ toast('Deine Antwort ist schon raus – nur eine Antwort pro Frage.'); return; }
        if(!quizCanAnswer(view,game)){ toast('Gerade kannst du nicht antworten – warte auf die nächste Frage.'); return; }
        const extra = {action:'answer',answer_index:index,index,choice:index,option_index:index};
        if(view.question_index != null) extra.question_index = view.question_index;
        const quizRoomId = state.room?.id, quizGen = state.roomGen; // Snapshot 84
        const data = await gameAction('move',extra);
        // Snapshot 70 (KI2, 2416): Antwort aus dem alten Live darf
        // im neuen Live nichts als beantwortet markieren.
        if(data && sameSession(quizRoomId,quizGen)){ // Snapshot 84
          /* Eigene Antwort merken, falls die View sie noch nicht
             zeigt; der Server-Stand gewinnt immer (quizView). */
          state.quizAnswered = {key:view.key,index};
          state.gameSig = ''; renderGame();
        }
      };
    });
    $$('[data-quiz-next]',els.activeGame).forEach(b=>{
      b.onclick=()=>{
        if(b.disabled || !isHost()) return;
        gameAction('move',{action:'next_question'});
      };
    });
  }

  async function loadBattleOpponents(force = false){
    if(!state.room || !isHost()) return;
    if(!force && Date.now() - state.battleRoomsAt < 15000) return;
    state.battleRoomsAt = Date.now();
    const roomId = state.room.id, gen = state.roomGen; // Snapshot 84
    try{
      const data = await api('/live');
      // Snapshot 70 (KI2, 2418): Raumwechsel waehrend des Ladens –
      // die alte Liste koennte das neue eigene Live als Gegner
      // zeigen. Verwerfen, der neue Raum laedt seine eigene Liste.
      if(!sameSession(roomId,gen)) return; // Snapshot 84
      // 93: Kaputte Liste nicht als "kein Gegner-Live" zeigen, alte bleibt.
      if(!Array.isArray(data.live)) throw new Error('Live-Liste nicht bestätigt.');
      // 125 (7922): Doppelte Server-Zeilen nur einmal als Gegner.
      const seenBattle125 = new Set();
      state.battleRooms = data.live.filter(r=>{
        if(!r || r.id == null || sameRoomId(r.id,roomId)) return false;
        const id125 = String(r.id);
        if(seenBattle125.has(id125)) return false;
        seenBattle125.add(id125); return true;
      }).slice(0,50); // Snapshot 68/93 eigenes Live nie als Gegner; 102 Liste deckeln
      state.battleRoomsError125 = ''; state.battleRoomsAt = Date.now(); // 125 Drossel ab Antwort, kein Sofort-Refetch nach langem Fetch
      state.battleSig = ''; renderBattle();
    }catch(e){
      // 125 (7922): Fehler (auch 410) ehrlich zeigen statt stumm
      // "kein anderes Live" zu behaupten; Auto-Retry laeuft ueber
      // Poll + 15-s-Drossel weiter, kein manueller Knopf noetig.
      if(sameSession(roomId,gen)){
        state.battleRoomsError125 = e.message || 'Gegner-Liste nicht geladen.'; state.battleRoomsAt = Date.now(); // 125 s.o.
        state.battleSig = ''; renderBattle();
      }
    }
  }
  function battleTimeLeft(battle){
    if(!battle?.ends_at) return '';
    const ms = Date.parse(String(battle.ends_at).replace(' ','T') + (String(battle.ends_at).endsWith('Z') ? '' : 'Z')) - Date.now();
    if(!Number.isFinite(ms)) return '';
    if(ms <= 0) return 'Zeit um';
    const s = Math.ceil(ms/1000);
    return Math.floor(s/60) + ':' + String(s%60).padStart(2,'0') + ' übrig';
  }
  function renderBattle(){
    if(!els.battleBody || !state.room) return;
    const battle = state.room.battle || null;
    // Snapshot 83 (KI2, 3711-3720): Gegner-Liste auch bei stabiler
    // Signatur auffrischen, solange das Battle-Panel offen ist
    // (gedrosselt in loadBattleOpponents) - sonst blieben beendete
    // Lives als Gegner stehen und neue tauchten nie auf.
    if(!battle && isHost() && $('#battlePanel')?.classList.contains('sheet-open'))
      loadBattleOpponents();
    const timer = $('#battleTimer',els.battleBody);
    if(timer && battle) setText(timer,battleTimeLeft(battle));
    // Snapshot 80 (KI2, 3411-3420): Busy + Gegner-Name/Titel in die
    // Signatur - neu gebaute Battle-Knoepfe waehrend battleBusy
    // wirkten sonst aktiv (Tipp stumm verworfen), Titelwechsel stale.
    // 125 (7922): Fehlerstand in der Signatur, Gegner-Liste bleibt drin.
    const sig = JSON.stringify(battle) + '|' + isHost() + '|' + state.battleBusy + '|' + (state.battleRoomsError125 || '') + '|' + state.battleRooms.map(r=>[r.id,r.host_display_name||r.host_username||'',r.title||''].join(':')).join(',');
    if(sig === state.battleSig && els.battleBody.innerHTML) return;
    state.battleSig = sig;
    const oppName = battle?.opponent ? nameOf(battle.opponent) : 'Gegner'; // 104 Bot-Gegner erkennbar
    if(!battle){
      setText(els.battleStatus,'Kein Battle');
      loadBattleOpponents();
      // Snapshot 70 (KI2, 2418): Gegner-/Modus-Auswahl beim
      // Neuzeichnen (neues Live in der Liste) nicht verlieren.
      const keepOpponent = $('#battleOpponent',els.battleBody)?.value || '';
      const keepMode = $('#battleMode',els.battleBody)?.value || '';
      els.battleBody.innerHTML = `
        <p class="panel-note">5 Min. Geschenke = Punkte, Herzen ×3.</p>
        ${isHost() ? `<div class="battle-actions">
          <select id="battleOpponent" aria-label="Gegner-Live wählen">
            <option value="">Gegner-Live wählen …</option>
            ${state.battleRooms.map(r=>`<option value="${esc(r.id)}">${esc(nameOf({display_name:r.host_display_name,username:r.host_username,is_test_bot:r.host_is_test_bot}))} · ${esc(capText(typeof r.title === 'string' && r.title.trim() ? r.title : 'Live',80))}</option>`).join('')}
          </select>
          <select id="battleMode" aria-label="Battle-Modus" style="flex:0 1 150px">
            <option value="solo">Solo</option><option value="team">Team</option>
          </select>
          <button id="battleChallengeBtn" class="primary compact" type="button" ${state.battleBusy ? 'disabled aria-busy="true"' : ''}>⚔️ Battle anfragen</button>
        </div>${state.battleRoomsError125 ? '<p class="empty">' + esc(state.battleRoomsError125) + ' Neuer Versuch läuft automatisch.</p>' : state.battleRooms.length ? '' : '<p class="empty">Gerade ist kein anderes Live online, das du herausfordern kannst.</p>'}`
        : '<p class="empty">Der Host kann ein anderes Live zum Battle herausfordern. Du unterstützt mit Geschenken und Herzen.</p>'}`;
      const oppSel = $('#battleOpponent',els.battleBody);
      if(oppSel && keepOpponent && [...oppSel.options].some(o=>o.value === keepOpponent)) oppSel.value = keepOpponent;
      const modeSel = $('#battleMode',els.battleBody);
      if(modeSel && keepMode) modeSel.value = keepMode;
      const challenge = $('#battleChallengeBtn',els.battleBody);
      if(challenge) challenge.onclick = async () => {
        if(state.battleBusy || !state.room || !isHost()) return; // 2817 nur Host, auch bei altem Knopf
        const battleRoomId = state.room.id, battleGen = state.roomGen; // Snapshot 84: Session
        const opponent = $('#battleOpponent',els.battleBody).value;
        if(!opponent){ toast('Wähle zuerst ein Gegner-Live.'); return; }
        if(sameRoomId(opponent,battleRoomId)){ toast('Gegen das eigene Live geht kein Battle.'); return; }
        state.battleBusy = true; setBusy(challenge,true);
        try{
          const chData = await api('/live/battle/challenge',{method:'POST',body:{room_id:battleRoomId,opponent_room_id:opponent,mode:$('#battleMode',els.battleBody).value}});
          if(echoBad(chData) || !(Number(chData.battle_id) > 0)) throw new Error('Battle-Anfrage nicht bestätigt.'); // 4116
          if(sameSession(battleRoomId,battleGen)){ toast('⚔️ Battle angefragt. Der andere Host entscheidet.'); pollRoom(); }
        }catch(e){ if(sameSession(battleRoomId,battleGen)) toast(e.message); }
        finally{ if(!state.room || sameSession(battleRoomId,battleGen)){ state.battleBusy = false; setBusy(challenge,false); renderBattle(); } } // Snapshot 80: Busy-Freigabe sofort zeigen
      };
      return;
    }
    const phase = battle.phase || battle.status;
    setText(els.battleStatus,phase === 'pending' ? 'Anfrage läuft' : phase === 'active' ? 'Battle läuft' : phase === 'victory' ? 'Siegesrunde' : 'Battle beendet');
    if(phase === 'pending'){
      els.battleBody.innerHTML = battle.is_challenger
        ? `<p>⚔️ Anfrage an <strong>${esc(oppName)}</strong> gesendet. Warte auf die Entscheidung des anderen Hosts.</p>`
        : `<p>⚔️ <strong>${esc(oppName)}</strong> fordert dich zum Battle heraus!</p>
           ${isHost() ? `<div class="battle-actions">
             <button id="battleAcceptBtn" class="primary compact" type="button" ${state.battleBusy ? 'disabled aria-busy="true"' : ''}>Annehmen · 5 Min.</button>
             <button id="battleDeclineBtn" class="secondary compact" type="button" ${state.battleBusy ? 'disabled aria-busy="true"' : ''}>Ablehnen</button>
           </div>` : '<p class="empty">Der Host entscheidet über die Battle-Anfrage.</p>'}`;
      const decide = async accept => {
        if(state.battleBusy || !state.room || !isHost()) return; // 2817
        const battleRoomId = state.room.id, battleGen = state.roomGen; // Snapshot 84: Session
        state.battleBusy = true;
        $$('#battleAcceptBtn,#battleDeclineBtn',els.battleBody).forEach(b=>setBusy(b,true));
        try{
          const decData = await api('/live/battle/decide',{method:'POST',body:{room_id:battleRoomId,battle_id:battle.id,accept}});
          if(echoBad(decData)) throw new Error('Battle-Entscheidung nicht bestätigt.'); // 4116
          if(sameSession(battleRoomId,battleGen)){ toast(accept ? '⚔️ Battle startet!' : 'Battle abgelehnt.'); pollRoom(); }
        }catch(e){ if(sameSession(battleRoomId,battleGen)) toast(e.message); }
        finally{ if(!state.room || sameSession(battleRoomId,battleGen)){ state.battleBusy = false; $$('#battleAcceptBtn,#battleDeclineBtn',els.battleBody).forEach(b=>setBusy(b,false)); renderBattle(); } } // Snapshot 80: Busy-Freigabe sofort zeigen
      };
      const acc = $('#battleAcceptBtn',els.battleBody), dec = $('#battleDeclineBtn',els.battleBody);
      if(acc) acc.onclick = () => decide(true);
      if(dec) dec.onclick = () => decide(false);
      return;
    }
    const my = battle.my_score, opp = battle.opponent_score;
    const total = (Number(my)||0) + (Number(opp)||0);
    const pct = battle.fog ? 50 : total > 0 ? Math.round((Number(my)||0) / total * 100) : 50;
    const winnerText = battle.winner === 'me' ? '🏆 Ihr habt gewonnen!' : battle.winner === 'opponent' ? '🏆 ' + oppName + ' hat gewonnen.' : battle.winner === 'tie' ? '🤝 Unentschieden!' : '';
    els.battleBody.innerHTML = `
      <div class="battle-scores">
        <div><small>Dein Live</small><strong>${my == null || !Number.isFinite(Number(my)) ? '🌫️' : countOf(my).toLocaleString('de-DE')}</strong></div>
        <div><small id="battleTimer">${esc(battleTimeLeft(battle))}</small><strong>VS</strong></div>
        <div><small>${esc(oppName)}</small><strong>${opp == null || !Number.isFinite(Number(opp)) ? '🌫️' : countOf(opp).toLocaleString('de-DE')}</strong></div>
      </div>
      <div class="battle-bar" aria-hidden="true"><i style="width:${pct}%"></i></div>
      <p class="panel-note">${battle.fog ? '🌫️ Punkte sind gerade versteckt. ' : ''}${Number(battle.multiplier) > 1 ? '⚡ Punkte ×' + countOf(battle.multiplier) + '. ' : ''}Geschenke = Punkte, Herzen ×3.${battle.mode === 'team' && battle.team_scores ? ' Team A ' + Number(battle.team_scores.A||0) + ' · Team B ' + Number(battle.team_scores.B||0) + '.' : ''}</p>
      ${winnerText ? `<p><strong>${esc(winnerText)}</strong></p>` : ''}
      ${battle.can_rematch && isHost() ? '<div class="battle-actions"><button id="battleRematchBtn" class="primary compact" type="button"' + (state.battleBusy ? ' disabled aria-busy="true"' : '') + '>🔁 Revanche anfragen</button></div>' : ''}`;
    const rematch = $('#battleRematchBtn',els.battleBody);
      if(rematch) rematch.onclick = async () => {
      if(state.battleBusy || !state.room || !isHost()) return; // 2817
      const battleRoomId = state.room.id, battleGen = state.roomGen; // Snapshot 84: Session
      state.battleBusy = true; setBusy(rematch,true);
      try{
        const data = await api('/live/battle/rematch',{method:'POST',body:{room_id:battleRoomId,battle_id:battle.id}});
        if(echoBad(data) || !(Number(data.battle_id) > 0)) throw new Error('Revanche nicht bestätigt.'); // 4116
        if(sameSession(battleRoomId,battleGen)){ toast(data.message || 'Revanche angefragt.'); pollRoom(); }
      }catch(e){ if(sameSession(battleRoomId,battleGen)) toast(e.message); }
      finally{ if(!state.room || sameSession(battleRoomId,battleGen)){ state.battleBusy = false; setBusy(rematch,false); renderBattle(); } } // Snapshot 80: Busy-Freigabe sofort zeigen
    };
  }
  function sendHearts(){
    if(!state.room) return;
    const heartsRoomId = state.room.id, heartsGen = state.roomGen; // 2915 + Snapshot 85: Herzen nicht in naechste Sitzung fliegen lassen
    if(!queueLike()) return; // 130 (8425) nur gezaehlte Herzen fliegen
    const r = els.stage.getBoundingClientRect();
    for(let i=0;i<5;i++){ if(sameSession(heartsRoomId,heartsGen)) flyHeart(r.width - 50 - Math.random()*60, r.height - 70 - Math.random()*50); } // 107: Queue staffelt
  }
  function goFeature(feature){
    if(!state.room){
      const names = {games:'🎮 Spiele',gifts:'🎁 Geschenke',battle:'⚔️ Battle',guests:'🙋 Gäste',chat:'💬 Chat',hearts:'💖 Herzen',interactive:'🗳️ Aktion'};
      toast((names[feature] || 'Funktion') + ': Starte ein Live oder tritt einem Live bei – dort ist alles sichtbar.');
      els.roomList.scrollIntoView({behavior:'smooth',block:'start'});
      return;
    }
    if(feature === 'hearts'){ sendHearts(); return; }
    // Geschenke-Sheet (Schnellleiste + "Alle Geschenke" -> Dialog):
    // vorher war das Panel nie oeffnbar, seine Knoepfe waren tot.
    if(feature === 'gifts'){ renderGifts(); openSheet('#giftPanel'); return; }
    if(feature === 'chat'){ $$('.panel.sheet-open').forEach(el=>el.classList.remove('sheet-open')); syncBackStack();
      const chatRoomId = state.room.id, chatGen = state.roomGen; // 4029 Fokus nicht in neue Sitzung/Lobby
      setTimeout(()=>{ if(sameSession(chatRoomId,chatGen)) els.chatInput.focus({preventScroll:true}); },60); return; }
    if(feature === 'battle'){ const opened = openSheet('#battlePanel'); if(opened) renderBattle(); return; } // Snapshot 83: Liste beim Oeffnen frisch laden
    if(feature === 'interactive'){ renderInteractive(); }
    const target = {games:'#gamePanel',battle:'#battlePanel',guests:'#guestsPanel',ranking:'#rankingPanel',interactive:'#interactivePanel'}[feature];
    if(target) openSheet(target);
  }


  function bind(){
    /* Snapshot 64 (KI5, 1841-1850): Live kurz erklaeren am Anfang der
       Lobby (selbst starten, zuschauen, Gast bis 20, Geschenke nur im
       die Lobby danach einfach bleibt; jederzeit wieder oeffnen.
       Geschenke-Zahl kommt aus dem echten Katalog (71), nicht getippt. */
    const explainer = $('#liveExplainer'), explainerShow = $('#liveExplainerShowBtn');
    const setExplainer = hidden => {
      if(explainer) explainer.hidden = hidden;
      if(explainerShow) explainerShow.hidden = !hidden;
      try{ localStorage.setItem('flivanto-live-explainer-hidden', hidden ? '1' : '0'); }catch(e){}
    };
    let explainerHidden = false;
    try{ explainerHidden = localStorage.getItem('flivanto-live-explainer-hidden') === '1'; }catch(e){}
    if(explainer) explainer.hidden = explainerHidden;
    if(explainerShow) explainerShow.hidden = !explainerHidden;
    $('#liveExplainerHideBtn')?.addEventListener('click', () => setExplainer(true));
    explainerShow?.addEventListener('click', () => setExplainer(false));
    const giftCountTxt = String(gifts.length);
    const egc = $('#explainerGiftCount'); if(egc) egc.textContent = giftCountTxt;
    const gc = $('#giftCount'); if(gc) gc.textContent = giftCountTxt;
    // 108 (6218): Alle 71-Angaben aus dem echten Katalog, nie
    // getippt - Dialog-Kopf + Alle-Knopf gleich mitziehen.
    const gdh = $('#giftDialogHeading');
    if(gdh) gdh.textContent = 'Geschenk senden · ' + giftCountTxt;
    const agb = $('#allGiftsBtn');
    if(agb) agb.textContent = 'Alle ' + giftCountTxt; // 137 kurz
    $('#startLiveBtn').onclick = startLive;
    // 118: Kein manueller Aktualisieren-/Retry-Knopf - Liste laeuft automatisch.
    $('#flipCameraBtn').onclick = flipCamera;
    // Lobby-Vorschau antippen = Kamera+Mikro nur fuer die Vorschau an
    // (noch nicht live). Ehrlicher Fehler statt toter Flaeche; der
    // Kamera-Wechsel-Knopf darin loest das nicht mit aus.
    const previewTap = async e => {
      if(e.target.closest('button') || state.room || state.busy) return;
      // Snapshot 83 (KI2, 3711-3720): Kein Vorschau-Tipp in einen
      // laufenden Kamerawechsel/Medienstart hinein - er startete
      // parallel eine zweite Kamera (zwei Video-Tracks/falsche
      // Richtung) oder meldete 'an', waehrend der Wechsel lief.
      if(state.flipBusy || state.screenBusy){ toast('Einen Moment, die Kamera wechselt gerade.'); return; }
      if(state.mediaPromise || state.mediaRestarting){ toast('Einen Moment, Kamera/Mikrofon startet schon …'); return; }
      const hasVideo = !!state.localStream?.getVideoTracks()
        .some(t=>t.readyState === 'live' && !t.muted && t.enabled);
      if(hasVideo){
        // Ehrlich an/aus auch in der Lobby: zweiter Tipp stoppt
        // Kamera und Mikrofon wirklich (Tracks aus, nicht nur Bild weg).
        stopMedia();
        toast('Kamera und Mikrofon aus – noch nicht live.');
        return;
      }
      try{
        // Nur Mikro / Kamera gemutet oder beendet: Antippen darf
        // keine tote Flaeche sein, sondern startet die Kamera neu.
        if(state.localStream?.active && liveTrack('video')?.muted){
          await retryCamera();
          // Snapshot 84: inzwischen als Zuschauer beigetreten -
          // Kamera/Mikro duerfen nicht unsichtbar weiterlaufen.
          if(state.room && !['host','guest'].includes(state.me?.role)) stopMedia();
          return;
        }
        await enableMedia();
        // Snapshot 84: Beitritt waehrend des Vorschau-Starts -
        // als Zuschauer Medien aus, als Host/Gast kein Lobby-Toast.
        if(state.room){
          if(!['host','guest'].includes(state.me?.role)) stopMedia();
          return;
        }
        // Antippen heisst wirklich an: ein vorhandener, aber
        // ausgeschalteter Track darf nicht als "an" gemeldet werden,
        // waehrend die Vorschau leer bleibt.
        state.cameraOn = state.cameraAvailable; state.micOn = state.micAvailable;
        applyMediaState(); attachPreview();
        toast(state.mediaNotice || 'Kamera und Mikrofon an – noch nicht live.');
      }
      catch(err){ toast(err.message); els.lobbyMessage.textContent = safeErrorText(err.message); } // 107 (6118)
    };
    els.previewWrap?.addEventListener('click',previewTap);
    els.previewWrap?.addEventListener('keydown',e=>{
      // Snapshot 70 (KI2, 2419): Nur die Vorschau-Flaeche selbst,
      // nicht der Kamera-Wechsel-Knopf darin – sonst schluckte
      // preventDefault dessen Enter/Leertaste (Knopf per Tastatur tot).
      if(e.target !== els.previewWrap) return;
      if(e.key === 'Enter' || e.key === ' '){ e.preventDefault(); previewTap(e); }
    });
    // 124: Verlassen nur ueber x in der Buehne (closeLiveBtn)
    els.endBtn.onclick = () => leaveRoom(true);
    const viewerHint = () => { if(state.room && !isPublisher() && !state.guestRequested) toast('Nur für dich sichtbar. Tippe auf ⋯ → „Gast werden“, damit dich alle sehen.'); };
    // Zuschauer: Kamera/Mikro/Bildschirm wuerden nur unsichtbar lokal
    // starten (keine Kachel, kein Sender) – ehrlich stattdessen zum
    // Gast-Werden fuehren. Host/Gast (auch mit Kamera-Fehler) duerfen
    // jederzeit neu starten.
    const viewerMediaBlocked = (allowBecome = false) => {
      if(!state.room || isHost()) return false;
      if(state.me?.role === 'guest' && inLiveVideo(state.me?.user_id)) return false;
      if(state.me?.role === 'guest'){ toast('Alle 19 Gästeplätze sind belegt – du siehst zu, Kamera und Mikrofon bleiben aus.'); return true; } // 115 (6913) 20. Gast keine unsichtbare Kamera
      // Snapshot 77 (KI2): Freigabe kam erst nach Abbruch/Timeout -
      // Rolle ist noch Zuschauer, der Toast verspricht aber
      // "tippe auf 📷 oder 🎙️, Mitspielen geht auch ohne Kamera".
      // Kamera/Mikro-Tipp startet dann den Gast-Flow (Probe +
      // Medien, bei Fehler Gast ohne Kamera) statt Zuschauer-Block.
      // Nicht bei laufender Anfrage (becomeGuest wuerde abbrechen).
      const approved = (state.room.my_guest_status || state.room.guest_request_status) === 'approved';
      if(allowBecome && approved && !state.guestRequested && !state.guestBusy){
        becomeGuest(); return true;
      }
      toast(state.guestRequested
        ? 'Anfrage läuft. Kamera und Mikrofon starten, sobald der Host dich annimmt.'
        : 'Als Zuschauer ist deine Kamera aus. Tippe auf „Gast werden“, dann sehen und hören dich alle.');
      goFeature('guests');
      return true;
    };
    const mediaTapGuard = btn => {
      const now = Date.now();
      if(btn.dataset.tapAt && now - Number(btn.dataset.tapAt) < 300) return false;
      btn.dataset.tapAt = String(now);
      // Snapshot 84: Auch nicht in den Kamerawechsel hinein
      // (Kamera-Neustart daneben = zwei Video-Tracks).
      if(state.mediaPromise || state.mediaRestarting || state.flipBusy){ toast('Einen Moment, Kamera/Mikrofon startet schon …'); return false; }
      setBusy(btn,true); return true;
    };
    els.micBtn.onclick = async () => {
      if(viewerMediaBlocked(true)) return;
      if(!mediaTapGuard(els.micBtn)) return;
      try{
        if(!state.localStream?.active){ await enableMedia();
          // 149: Tipp heisst an - gemerkter Stumm-Stand aus dem
          // Hintergrund liess das Mikro aus, Toast sagte "an".
          state.micOn = state.micAvailable; applyMediaState(); attachPreview();
          const a149 = liveTrack('audio');
          toast(state.mediaNotice || (a149 && !a149.muted && state.micOn
            ? 'Mikrofon ist an.' : 'Mikrofon ist gerade nicht verfügbar.')); }
        else await retryMicrophone();
        state.guestWaitCancelledFor = null; // Snapshot 70 (2412): selbst gestartet = Abbruch-Sperre erledigt
        viewerHint();
      }catch(e){ toast(e.message); }
      finally{ setBusy(els.micBtn,false); applyMediaState(); }
    };
    els.cameraBtn.onclick = async () => {
      if(viewerMediaBlocked(true)) return;
      if(!mediaTapGuard(els.cameraBtn)) return;
      try{
        if(!state.localStream?.active){ await enableMedia();
          state.cameraOn = state.cameraAvailable; applyMediaState(); attachPreview(); renderTiles();
          const v149 = liveTrack('video');
          toast(state.mediaNotice || (v149 && !v149.muted && state.cameraOn
            ? 'Kamera ist an.' : 'Kamera ist gerade nicht verfügbar.')); }
        else await retryCamera();
        state.guestWaitCancelledFor = null; // Snapshot 70 (2412): selbst gestartet = Abbruch-Sperre erledigt
        viewerHint();
      }catch(e){ toast(e.message); }
      finally{ setBusy(els.cameraBtn,false); applyMediaState(); }
    };
    $('#flipBtn').onclick = () => { if(!viewerMediaBlocked()) flipCamera(); };
    $('#screenBtn').onclick = () => { if(!viewerMediaBlocked()) toggleScreen(); };
    els.guestBtn.onclick = becomeGuest;
    /*153/12073+12078 Tools: Blind-Schalter (wirkt sofort: Kamera
      aus) + Highlight-Marker (nur Zeit, kein Clip/Upload).*/
    syncBlindBtn153();
    const blindBtn153=document.getElementById('blindBtn153');
    if(blindBtn153) blindBtn153.onclick=()=>{ const o=ideen153Load();
      o.blindCohost=!(o.blindCohost===true);
      if(!ideen153Save(o)){ toast('⚠️ Blind-Einstellung konnte nicht gespeichert werden.'); return; }
      syncBlindBtn153();
      if(o.blindCohost&&state.room&&['host','guest'].includes(state.me?.role)&&state.cameraOn){
        state.cameraOn=false; applyMediaState(); renderTiles(); attachPreview(); }
      toast(o.blindCohost?(state.screenStream?'🎭 Blind an, Kamera aus – Bildschirm wird aber weiter geteilt (🖥️ beendet das).'
          :'🎭 Blind-CoHost an: Kamera bleibt als Gast aus, Mikro an. Nicht anonym – Host sieht Name/Avatar.')
        :'🎭 Blind-CoHost aus: Kamera startet als Gast normal.'); };
    const hlBtn153=document.getElementById('highlightBtn153');
    if(hlBtn153) hlBtn153.onclick=()=>{ if(!state.room){ toast('⭐ Highlight geht nur in einem Live.'); return; }
      const o=ideen153Load();
      const hs=(Array.isArray(o.highlights)?o.highlights:[]).slice(-50);
      const last=hs[hs.length-1];
      if(last&&typeof last==='object'&&last.at&&Date.now()-Date.parse(last.at)<3000){
        toast('⭐ Schon gerade markiert (kein Doppel).'); return; }
      const now=new Date();
      hs.push({at:now.toISOString(),label:now.toLocaleString('de-DE'),
        room:String(state.room.title||'Live').slice(0,80)});
      o.highlights=hs.slice(-50);
      toast(ideen153Save(o)?'⭐ Moment markiert (nur Zeit-Marker lokal, kein Video-Clip).'
        :'⚠️ Highlight konnte nicht gespeichert werden.'); };
    if(els.guestRequestBtn) els.guestRequestBtn.onclick = becomeGuest;
    if(els.fullscreenBtn){
      const fsEl = () => (document.fullscreenElement || document.webkitFullscreenElement) === els.roomView ? els.roomView : null; // 143 (9731) nur Raum-Vollbild zaehlt
      // 139 (9321): Standard- und WebKit-Weg getrennt pruefen -
      // vorher sperrte ein false-Flag des ANDEREN Wegs echtes
      // Vollbild aus (Knopf sagte faelschlich "geht hier nicht").
      // 145 (9941): Erlaubnis kann sich aendern (iframe/Shell) -
      // Methode bei jedem Tipp frisch waehlen, nicht beim Binden.
      const fsMethod145 = () => (!!els.roomView.requestFullscreen
          && document.fullscreenEnabled !== false) ? 'standard'
        : (!!els.roomView.webkitRequestFullscreen
          && document.webkitFullscreenEnabled !== false) ? 'webkit' : '';
      const fsOk = !!fsMethod145();
      // 107 (6111): Symbol bleibt immer sichtbar (klein, ohne
      // Text). Wo echtes Fullscreen fehlt (z. B. iPhone-Safari
      // fuer Elemente), fuellt das Live schon den ganzen Schirm
      // (immersives CSS) und der Tipp sagt das ehrlich, statt
      // dass der Knopf spurlos fehlt.
      els.fullscreenBtn.hidden = false;
      els.fullscreenBtn.dataset.fullscreenSupported = fsOk ? '1' : '0'; // 145 Anzeige, Tipp prueft frisch
      // Toast + Geschenk-Dialog liegen sonst ausserhalb des Vollbild-
      // Elements und waeren im Vollbild unsichtbar; Chat-Overlay ist
      // schon in der Buehne. Beim Verlassen zurueck in die App (Lobby-
      // Toasts brauchen sie ausserhalb des versteckten Raums).
      const syncFs = () => {
        let on = !!fsEl();
        // 153 (12042): Anfrage loest erst nach Verlassen auf - versteckter
        // Raum darf die Lobby nicht im Vollbild einsperren.
        if(on && (!state.room || els.roomView.hidden)){ exitFs(); on = false; }
        document.body.classList.toggle('fs140',on); // 140 (9443) CSS fuer Dialog/Chat/Dock im echten Vollbild
        document.body.classList.toggle('fs141',on); // 141 (9533) Gast-Balken/Tools/Querformat
        els.fullscreenBtn.setAttribute('aria-pressed',String(on));
        els.fullscreenBtn.textContent = on ? '🗗' : '⛶';
        els.fullscreenBtn.setAttribute('aria-label', on ? 'Vollbild beenden' : 'Vollbild');
        els.fullscreenBtn.title = on ? 'Vollbild beenden (F)' : 'Vollbild (F)'; // 141
        const host = on ? els.roomView : app;
        if(host && els.toast.parentElement !== host) host.appendChild(els.toast);
        if(host && els.giftDialog.parentElement !== host){
          // 148: offener Dialog zieht mit um (sonst unsichtbar im/
          // ausserhalb Vollbild), Formular-Stand bleibt im DOM.
          // 149: close() feuert den Close-Handler (async) - der
          // entwaffnete die >=100-Bestaetigung und schrieb den
          // Zurueck-Stack um, Fokus fiel auf body. Umzug markieren,
          // Handler ueberspringt ihn einmal, Fokus wiederherstellen.
          const wasOpen148 = els.giftDialog.open;
          const focus149 = wasOpen148 && els.giftDialog.contains(document.activeElement)
            ? document.activeElement : null;
          if(wasOpen148){ state.fsDialogMove149 = true; els.giftDialog.close(); }
          host.appendChild(els.giftDialog);
          if(wasOpen148 && !els.giftDialog.open){
            try{ els.giftDialog.showModal(); }
            catch(e){ state.fsDialogMove149 = false; }
            if(focus149 && focus149.isConnected && !focus149.disabled)
              focus149.focus({preventScroll:true});
          }
        }
      };
      let fsBusy139 = false; // 139 (9321) Doppel-Tipp-Rennen
      // 140 (9442): WebKit meldet Vollbild nur per Event (kein Promise) -
      // Sperre bis zum Event (max. 700ms), sonst Doppel-Tipp = Fehler-Toast.
      // 141 (9532): Zielzustand pruefen - Standard-Browser feuern das
      // Event oft VOR Promise-Ende, dann wartete der Knopf trotzdem
      // volle 700ms (Sperre+Listener-Leiche bis zum naechsten Event).
      // Jetzt: schon erreicht = sofort fertig, Listener immer aufgeraeumt.
      const waitFs141 = wantOn => new Promise(resolve=>{
        if(!!fsEl() === wantOn){ resolve(); return; }
        let done = false;
        const fin = ()=>{ if(done) return;
          // 145 (9941): Fremdes Vollbild-Event (Shell/Video) ist
          // nicht unser Zielzustand - weiter warten bis Timeout.
          if(!!fsEl() !== wantOn && !fin.timedOut145) return;
          done = true;
          document.removeEventListener('fullscreenchange',fin);
          document.removeEventListener('webkitfullscreenchange',fin);
          clearTimeout(timer141); resolve(); };
        const timer141 = setTimeout(()=>{ fin.timedOut145 = true; fin(); },700); // 145
        document.addEventListener('fullscreenchange',fin);
        document.addEventListener('webkitfullscreenchange',fin);
      });
      const toggleFs141 = async () => {
        if(fsBusy139) return; fsBusy139 = true;
        // 141 (9532): Busy sichtbar/hoerbar, aber Knopf nicht
        // deaktivieren (Fokus bliebe sonst auf body haengen).
        els.fullscreenBtn.classList.add('is-busy');
        els.fullscreenBtn.setAttribute('aria-busy','true');
        try{
          if(!state.room || els.roomView.hidden){ syncFs(); return; } // 153 (12042)
          if(fsEl()){ await exitFs(); await waitFs141(false); syncFs(); return; }
          const method145 = fsMethod145();
          els.fullscreenBtn.dataset.fullscreenSupported = method145 ? '1' : '0';
          if(!method145) throw new Error('fullscreen-unsupported');
          if(method145 === 'standard'){
            // navigationUI nur als Wunsch: lehnt der Browser die
            // Option ab, plain erneut versuchen statt aufgeben.
            // 145 (9941): Standard da, aber deaktiviert/abgelehnt
            // und WebKit erlaubt = WebKit-Fallback statt Fehler.
            try{ await els.roomView.requestFullscreen({navigationUI:'hide'}); }
            catch(e1){ if(!fsEl()){
              try{ await els.roomView.requestFullscreen(); }
              catch(e2){ if(!fsEl() && els.roomView.webkitRequestFullscreen
                  && document.webkitFullscreenEnabled !== false)
                els.roomView.webkitRequestFullscreen(); else throw e2; }
            } }
          }else els.roomView.webkitRequestFullscreen();
          await waitFs141(true); syncFs();
          // 141: spaetes WebKit-Event (>700ms) synct per Listener nach, kein Fehl-Toast
        }catch(e){ syncFs(); if(!fsEl()) toast('Vollbild geht hier nicht. Das Live füllt schon den ganzen Bildschirm.'); } // 145 spaetes Enter != Fehler
        finally{ fsBusy139 = false;
          els.fullscreenBtn.classList.remove('is-busy');
          els.fullscreenBtn.removeAttribute('aria-busy'); }
      };
      els.fullscreenBtn.onclick = toggleFs141;
      // 141 (9532): F = Vollbild an/aus (Desktop/Tastatur), nie
      // beim Tippen, nie ueber Dialog/Menue, nie mit Modifier.
      document.addEventListener('keydown',e=>{
        // 142 (9631): e.repeat - F gedrueckt halten toggelte
        // Vollbild im Sekundentakt an/aus (Busy-Sperre endet
        // nach jedem Wechsel). Sheet/Emoji sind Ebenen wie
        // Dialog/Menue: F darf nicht unter ihnen umschalten.
        if(e.repeat || e.isComposing || e.key?.toLowerCase() !== 'f' || e.ctrlKey || e.metaKey || e.altKey // 145 (9941) IME-F ist Tippen
           || !state.room || els.giftDialog?.open || !els.toolsMenu?.hidden
           || document.querySelector('.panel.sheet-open') || state.arrangeMode
           || !document.getElementById('emojiPicker')?.hidden) return; // 143 (9731) Anordnen ist eigene Ebene
        const t = e.target;
        if(t?.closest?.('input,textarea,select,[contenteditable]:not([contenteditable="false"]),[role="textbox"],[role="searchbox"]')) return; // 145 (9941) plaintext-only/Textbox
        e.preventDefault(); toggleFs141();
      });
      document.addEventListener('fullscreenchange',syncFs);
      document.addEventListener('webkitfullscreenchange',syncFs);
      // 130 (8421): Browser lehnt Vollbild ohne Tipp-Fehler ab
      // (z. B. iframe ohne Erlaubnis) - ehrlich sagen statt still.
      document.addEventListener('fullscreenerror',e146=>{
        // 146 (10041): Fremdes Vollbild (Shell/Video) meldet keinen
        // Live-Fehler und haengt Toast/Dialog nicht um.
        if(e146?.target && e146.target !== els.roomView) return;
        if(state.room) toast('Vollbild geht hier nicht. Das Live füllt schon den ganzen Bildschirm.');
        syncFs(); });
      syncFs();
    }
    // 124 (7811): Spiele/Battle/Aktion ueber ⋯; Geschenke/
    // Herzen/Chat/Gaeste nur Overlay (doppelte Wege entfernt).
    $('#gamesBtn').onclick = () => goFeature('games');
    $('#battleBtn').onclick = () => goFeature('battle');
    $('#allGiftsBtn').onclick = openGiftDialog;
    $$('[data-feature]').forEach(b=>b.onclick=()=>goFeature(b.dataset.feature));
    async function shareLive(){
      if(state.shareBusy) return;
      if(!state.room){ toast('Teilen geht erst im Live.'); return; }
      state.shareBusy = true;
      // Snapshot 81 (KI2, 3511-3520): Beide Teilen-Knoepfe sichtbar
      // sperren, sonst wirkten sie aktiv und der Tipp lief stumm
      // in den shareBusy-Guard.
      setBusy($('#overlayShareBtn'),true);
      const shareRoomId = state.room.id, shareGen = state.roomGen; // Snapshot 82/84: altes Teilen loest keine neue Sperre
      const url = location.origin + location.pathname + '#live/' + encodeURIComponent(state.room.id);
      // 146 Zusatz Share-Card echt: Titel/Host/Zahlen aus dem
      // laufenden Live, nichts erfunden (Zuschauer nur echt gezaehlt).
      const room146 = state.room;
      const title146 = capText(typeof room146.title === 'string' && room146.title.trim()
        ? room146.title : 'Flivanto Live',80);
      const host146 = nameOf({display_name:room146.host_display_name,
        username:room146.host_username,is_test_bot:room146.host_is_test_bot});
      const card146 = `🔴 ${title146} – ${host146} ist live auf Flivanto`
        + ` · ${viewerCountOf(room146).toLocaleString('de-DE')} Zuschauer`
        + ` · ${players(room146).length}/20 im Video`;
      try{
        /*146 Live-Share-Card: echtes Bild mit Host/Titel/
           Zuschauern, Fallback Link wie bisher. */
        let done146=false; /*151 kein Shadowing der Karte*/
        try{ if(window.parent!==window && window.parent.flvShareCard146){
          const r146=await window.parent.flvShareCard146({kind:'live',emoji:'🔴',
            title:[...String(state.room.title||'Flivanto Live')].slice(0,80).join(''),
            lines:['Live bei Flivanto – komm dazu!',
              state.room.host_display_name?('Host: '+[...String(state.room.host_display_name)].slice(0,40).join('')):'',
              Number.isSafeInteger(state.room.viewer_count)&&state.room.viewer_count>=0?(state.room.viewer_count+' Zuschauer'):''].filter(Boolean), /*153/12289 null != 0 Zuschauer*/
            url});
          done146=r146!=='aborted';
          if(r146==='downloaded') toast('Live-Karte heruntergeladen – bitte selbst senden.');
        }}catch(e146){ done146=false; }
        if(done146){ /* fertig */ }
        else if(window.flvShareCard) await window.flvShareCard({
          icon:'🔴', title:String(state.room.title||'Flivanto Live').slice(0,80),
          text:'Ich bin live bei Flivanto – komm dazu!', url});
        else if(navigator.share) await navigator.share({title:title146,text:card146,url});
        else if(navigator.clipboard?.writeText){ await navigator.clipboard.writeText(card146 + '\n' + url); toast('Live-Karte kopiert.'); }
        else toast(card146 + ' ' + url);
      }catch(e){
        if(e?.name === 'AbortError') return;
        try{ await navigator.clipboard.writeText(card146 + '\n' + url); toast('Live-Karte kopiert.'); }
        catch(e2){ toast(card146 + ' ' + url); }
      }
      finally{ if(!state.room || sameSession(shareRoomId,shareGen)){ state.shareBusy = false; setBusy($('#overlayShareBtn'),false); } } // Snapshot 82
    }
    $('#overlayShareBtn').onclick = shareLive;
    $('#overlayGuestsBtn').onclick = () => goFeature('guests');
    $('#overlayGiftBtn').onclick = () => goFeature('gifts');
    $('#overlayHeartBtn').onclick = sendHearts;
    $('#closeLiveBtn').onclick = () => leaveRoom(false);
    els.followHostBtn.onclick = toggleFollowHost;
    els.rankChip.onclick = () => goFeature('ranking');
    els.viewerPill.onclick = () => goFeature('guests');
    if(els.rejoinBtn) els.rejoinBtn.onclick = () => { if(state.currentLive) joinRoom(state.currentLive.id); };
    const reconnectBtn = $('#reconnectBtn');
    if(reconnectBtn) reconnectBtn.onclick = async () => {
      if(state.reconnectBusy || !state.room) return;
      const reconnectRoomId = state.room.id, reconnectGen = state.roomGen; // Snapshot 82/84: s. shareLive
      state.reconnectBusy = true; setBusy(reconnectBtn,true);
      try{
        await heartbeat(); await pollRoom();
        if(state.pollFails && sameSession(reconnectRoomId,reconnectGen)) toast(state.lastPollErrorCode === 'server_error'
          ? 'Immer noch Server-Fehler – nicht deine Schuld. Wir versuchen es automatisch weiter.'
          : 'Immer noch keine Verbindung. Internet prüfen, wir versuchen es weiter.'); // 105
      }finally{ if(!state.room || sameSession(reconnectRoomId,reconnectGen)){ state.reconnectBusy = false; setBusy(reconnectBtn,false); } }
    };
    els.guestReqChip.onclick = () => goFeature('guests');
    if(els.interactiveChip) els.interactiveChip.onclick = () => goFeature('interactive');
    if(els.interactiveBody) els.interactiveBody.addEventListener('click',onInteractiveClick);
    if(els.giftActionForm){
      els.giftActionForm.onsubmit = e => { e.preventDefault(); submitGiftAction(); };
      els.giftActionForm.addEventListener('click',e=>{
        if(!e.target.closest('[data-gift-action-cancel]')) return;
        if(state.giftSending || state.interactive.busy){
          toast('Geschenk wird gerade gesendet – Abbrechen geht erst danach.');
          return;
        }
        closeGiftActionForm();
      });
      // Esc/X waehrend des Sendens wuerde nur den Dialog schliessen,
      // die Buchung liefe weiter: ehrlich offen lassen bis Antwort da.
      els.giftDialog.addEventListener('cancel',e=>{
        if(state.giftSending){
          e.preventDefault();
          toast('Geschenk wird gerade gesendet – einen Moment bitte.');
        }
      });
      $('.gift-dialog .dialog-head button')?.addEventListener('click',e=>{
        if(state.giftSending){
          e.preventDefault();
          toast('Geschenk wird gerade gesendet – einen Moment bitte.');
        }
      });
    }
    const emojiPicker = $('#emojiPicker'), emojiBtn = $('#emojiBtn'), sendBtn = $('#overlaySendBtn');
    const syncSendBtn = () => { sendBtn.hidden = !els.chatInput.value.trim() && !state.chatSending; // 117 (7113) Senden = Text-Modus sichtbar
      // 108 (6220): Wahl Text ODER Voice eindeutig sichtbar:
      // Text im Feld = Text-Modus (➤ an, 🎙️ ehrlich gedimmt +
      // aria-disabled, Tipp erklaert statt aufzunehmen), leer =
      // Voice-Modus waehlbar (🎙️ an, kein ➤). Nie beides aktiv.
      const textMode = !!els.chatInput.value.trim() || state.chatSending; // 117 (7113)
      const form = $('#chatForm');
      if(form) form.dataset.mode = textMode ? 'text' : 'voice';
      const vb = $('#overlayVoiceBtn');
      if(vb && !state.voiceRecording && !state.voicePreview
         && !state.voiceStarting && !state.voiceSending){ // 117 (7113) Voice-Titel/-Zustand nicht ueberschreiben
        vb.classList.toggle('is-dimmed108',textMode);
        vb.setAttribute('aria-disabled',String(textMode));
        vb.title = textMode ? 'Erst Text senden oder löschen, dann 🎙️' : 'Sprachnachricht aufnehmen';
      }
      // 122 (7619): Waehrend Text-Senden Feld sperren - sonst tippte
      // man den naechsten Text hinein und der Fehler-Restore liess
      // den alten Text (mit Idempotency-Key) still verschwinden.
      els.chatInput.disabled = state.chatSending || state.voiceRecording
        || state.voiceStarting || state.voicePreview || state.voiceSending;
      els.chatInput.setAttribute('aria-label', textMode
        ? 'Live-Chat Nachricht, Text-Modus, ➤ sendet'
        : 'Live-Chat Nachricht, Text tippen oder 🎙️ Sprachnachricht wählen'); };
    syncChatMode116 = syncSendBtn; // 116 (7015)
    els.chatInput.addEventListener('input',syncSendBtn); syncSendBtn(); // 111 (6516) wiederhergestellter Text = Text-Modus ab Start
    emojiBtn.onclick = () => {
      emojiPicker.hidden = !emojiPicker.hidden;
      emojiBtn.setAttribute('aria-expanded',String(!emojiPicker.hidden));
      syncBackStack(); // 71: Emoji-Auswahl = eigene Ebene
      els.chatInput.focus({preventScroll:true});
    };
    $$('[data-emoji]',emojiPicker).forEach(b=>b.onclick=()=>insertEmoji(b.dataset.emoji));
    function setTools(open){
      els.toolsMenu.hidden = !open;
      els.toolsBtn.setAttribute('aria-expanded',String(open));
      syncBackStack(); // 71: Werkzeug-Menue = eigene Ebene
    }
    els.toolsBtn.onclick = e => { e.stopPropagation(); setTools(els.toolsMenu.hidden); };
    els.toolsMenu.addEventListener('click',() => setTools(false));
    document.addEventListener('click',e => {
      if(!els.toolsMenu.hidden && !e.target.closest('.control-dock')) setTools(false);
      // Snapshot 80 (KI2, 3411-3420): Tipp ins Panel (z30, ueber dem
      // Emoji-Picker) darf die verdeckte Emoji-Ebene nicht verbrauchen
      // (wie Escape-Reparatur Snapshot 79, hier fuer Klicks).
      // Snapshot 81 (KI2, 3511-3520): Gleiches fuer alle Ebenen ueber
      // dem Picker (Chat-Overlay z7): Werkzeug-Menue/Dock (z32),
      // Stage-Top (z8), Gast-Anfragen (z9), Reconnect (z10) und der
      // modale Geschenk-Dialog - ein Tipp dort schloss den verdeckten
      // Picker gleich mit (zwei Ebenen auf einen Tipp).
      if(!emojiPicker.hidden && !e.target.closest('#emojiPicker,#emojiBtn,.panel.sheet-open,.control-dock,.stage-top,.guest-req-bar,.reconnect-bar,#giftDialog')){
        emojiPicker.hidden = true; emojiBtn.setAttribute('aria-expanded','false');
        syncBackStack();
      }
    });
    document.addEventListener('keydown',e => {
      if(e.key !== 'Escape') return;
      // Snapshot 78 (KI2, 3211-3220): Offener Geschenk-Dialog geht
      // per Escape nativ zu (cancel-Handler oben) - Ebenen dahinter
      // (Panel/Menue) nicht zusaetzlich schliessen, sonst waeren es
      // zwei Ebenen auf einen Druck statt genau eins zurueck.
      // Snapshot 82 (KI2, 3611-3620): Mit offenem Aktionsformular
      // ist das Formular die oberste Ebene (wie Handy-Zurueck) -
      // Escape schloss sonst Formular UND Dialog auf einen Druck.
      if(els.giftDialog?.open){
        if(state.interactive.formGift && !state.giftSending){
          e.preventDefault(); closeGiftActionForm();
        }
        return;
      }
      if(!els.toolsMenu.hidden){ setTools(false); els.toolsBtn.focus(); return; }
      // Snapshot 79 (KI2, 3311-3320): Sichtbare Ebene zuerst - das
      // Panel (z30) liegt ueber dem Emoji-Picker (Chat-Overlay z7),
      // Escape schloss vorher den verdeckten Picker (sichtbar
      // passierte nichts) statt genau eine sichtbare Ebene, anders
      // als Handy-Zurueck (backLevels: emoji vor panel). Anordnen
      // ist die unterste Ebene und geht per Escape ebenfalls aus.
      const open = $('.panel.sheet-open');
      if(open){ open.classList.remove('sheet-open'); syncBackStack(); return; }
      // 91 gleiche Reihenfolge wie Handy-Zurueck (backLevels:
      // emoji unter voice): erst Aufnahme, dann Emoji-Auswahl.
      if(state.voiceRecording || state.voiceStarting || (state.voicePreview && !state.voiceSending)){ cancelVoiceRecording?.(); return; } // 92/93/95 wie Zurueck: waehrend Senden keine Voice-Ebene, Escape faellt durch
      if(!emojiPicker.hidden){ emojiPicker.hidden = true; emojiBtn.setAttribute('aria-expanded','false'); syncBackStack(); return; }
      if(state.arrangeMode) setArrangeMode(false);
    });
    $$('[data-sheet-close]').forEach(b=>b.onclick=()=>{
      b.closest('.panel')?.classList.remove('sheet-open');
      syncBackStack(); // 71: manuell geschlossen = Eintrag verbraucht
    });
    /* 71 (2511-2516): Basis-Eintrag der Lobby markieren (URL bleibt,
       z. B. #live/Direktlink), Zurueck hoeren. Kein
       Eintrag fuer die Lobby selbst: von hier geht Zurueck in den
       Shell-Verlauf und beendet erst am Anfang. Dialog-Schliessen
       per X/Esc meldet sich ueber 'close' (Formular-Ebene faellt
       mit), ausser waehrend des Sendens (cancel verhindert das). */
    try{ history.replaceState({flvLive:1,depth:0,level:'lobby'},''); }catch(e){}
    addEventListener('popstate',onLivePopState);
    els.giftDialog.addEventListener('close',()=>{
      // 149: Nur Vollbild-Umzug (Dialog gleich wieder offen) -
      // kein echtes Schliessen, Arm/Zurueck-Stack bleiben.
      if(state.fsDialogMove149){ state.fsDialogMove149 = false; return; }
      // 141 (9535): Dialog zu = Bestaetigung abgebrochen. Sonst
      // sendete Wieder-Oeffnen+Tipp innerhalb 4 s ein >=100-
      // Geschenk ohne frischen Warnhinweis (Meldung war geleert).
      if(state.giftArm.name && !state.giftSending) disarmGift();
      ensureGiftDialogHome142(); // 142 (9631) nach Vollbild-Ende zurueck in die App
      syncBackStack();
    });
    // 140 (9444): Neu-Pille tippen = ans Ende; selbst runter = Pille weg.
    $('#chatNewBtn140')?.addEventListener('click',()=>{
      state.chatNew140 = 0; syncChatNew140();
      els.chatList.scrollTop = els.chatList.scrollHeight;
    });
    els.chatList.addEventListener('scroll',()=>{
      if(state.chatNew140 && els.chatList.scrollHeight - els.chatList.scrollTop
        - els.chatList.clientHeight < 90){ state.chatNew140 = 0; syncChatNew140(); }
    },{passive:true});
    els.chatInput.addEventListener('focus',()=>{
      setTimeout(()=>{ els.chatList.scrollTop = els.chatList.scrollHeight; syncKeyboardInset(); },80);
    });
    els.chatInput.addEventListener('blur',()=>setTimeout(syncKeyboardInset,80));
    if(window.visualViewport){
      window.visualViewport.addEventListener('resize',syncKeyboardInset);
      window.visualViewport.addEventListener('scroll',syncKeyboardInset);
    }
    syncKeyboardInset();
    $$('[data-layout-btn]').forEach(b=>b.onclick=()=>setLayout(b.dataset.layoutBtn));
    $('#arrangeBtn').onclick = () => setArrangeMode(!state.arrangeMode);
    els.stage.addEventListener('keydown',e=>{ // 142 (9633)
      if(e.repeat || !state.arrangeMode || (e.key !== 'Enter' && e.key !== ' ')) return; // 143 (9733) Taste halten tauschte im Sekundentakt
      const tile = e.target.closest?.('.video-tile');
      if(!tile || e.target.closest('button,input,select,a')) return;
      e.preventDefault(); arrangeTap(tile);
    });
    els.stage.addEventListener('pointerdown',e=>{
      if(e.button != null && e.button !== 0) return; // 2920 Rechts-/Mittelklick = keine Herzen/kein Tausch
      if(state.arrangeMode){
        const tile = e.target.closest('.video-tile');
        if(tile && !e.target.closest('button,input,select,a,.live-chat-overlay,.stage-top')) arrangeTap(tile);
        return;
      }
      // Snapshot 82 (KI2, 3611-3620): Reconnect-Leiste wie Gast-
      // Anfragen ausnehmen - Tipp auf "Erneut verbinden" zaehlte
      // sonst per pointerdown zusaetzlich ein Herz.
      if(e.target.closest('button,input,select,a,.live-chat-overlay,.stage-top,.guest-req-bar,.reconnect-bar')) return;
      if(els.stageHint) els.stageHint.hidden = true;
      const r = els.stage.getBoundingClientRect();
      if(queueLike()) flyHeart(e.clientX-r.left,e.clientY-r.top); // 130 (8425)
    });
    $('#chatForm').onsubmit = async e => {
      e.preventDefault();
      const text = els.chatInput.value.trim(); if(!text || !state.room || state.chatSending) return;
      if(state.voiceRecording || state.voiceStarting || state.voicePreview || state.voiceSending){ toast('Sprachnachricht offen – erst ➤ senden oder ✕ verwerfen, dann Text.'); return; } // 90/92/95 Text ODER Sprache, auch Mikro-Startphase
      state.chatSending = true;
      const roomId = state.room.id, chatGen = state.roomGen; // Snapshot 84: Session
      // Gleiche Nachricht + gleicher Raum = gleicher client_msg_id, damit
      // ein erneutes Senden nach unsicherem Netzfehler serverseitig als
      // Duplikat erkannt werden kann (Backend-Vorschlag im Bericht).
      const pending = state.chatPending;
      const clientMsgId = pending && sameRoomId(pending.roomId,roomId) && pending.text === text
        ? pending.key
        : 'chat-' + Date.now() + '-' + Math.random().toString(36).slice(2,10);
      const chatPendingObj = {roomId,text,key:clientMsgId};
      state.chatPending = chatPendingObj; // 2912 Identitaet merken
      els.chatInput.value = ''; syncSendBtn(); setBusy(sendBtn,true);
      emojiPicker.hidden = true; emojiBtn.setAttribute('aria-expanded','false'); syncBackStack();
      try{
        const data = await api('/live/chat',{method:'POST',body:{room_id:roomId,body:text,client_msg_id:clientMsgId}});
        // 93: Nur positive Nachrichten-ID ist ein Sende-Echo.
        if(echoBad(data) || !(Number.isSafeInteger(Number(data.id)) && Number(data.id) > 0)) throw Object.assign(new Error('Nachricht nicht bestätigt. Sie steht wieder im Feld – sende sie erneut.'),{code:'network'}); // 4115 Pending/Text bleiben
        if(state.chatPending === chatPendingObj) state.chatPending = null; // 2912 neuer Vorgang bleibt
        if(data.duplicate && sameSession(roomId,chatGen)) toast('Nachricht war schon gesendet.');
        if(sameSession(roomId,chatGen)) pollRoom(); // Snapshot 84
      }catch(err){
        if(!isUnsure(err) && state.chatPending === chatPendingObj) state.chatPending = null; // 2912/90
        if(!sameSession(roomId,chatGen)) return; // Snapshot 84: Alt-Text nicht in neue Sitzung
        toast(isUnsure(err)
          ? 'Nicht sicher, ob die Nachricht angekommen ist. Sie steht wieder im Feld – sende sie erneut.'
          : err.message);
        if(sameSession(roomId,chatGen) && !els.chatInput.value){ els.chatInput.value = text; syncSendBtn(); }
      }
      finally{ if(!state.room || sameSession(roomId,chatGen)){ state.chatSending = false; setBusy(sendBtn,false); syncSendBtn(); } } // 2818 + Snapshot 84
    };
    // Snapshot 88/89/92 (Hats): Live Text ODER Sprachnachricht
    // aussuchen. Text: tippen + ➤. Sprache: 🎙️ aufnehmen (max.
    // 120 s, Timer im Feld), ⏹ stoppt in die Vorschau (Mikro ist
    // dann schon aus, kein Leak), ▶ anhoeren, ➤ senden, ✕/Zurueck
    // verwerfen - Abbruch verlaesst das Live nie. Erfolg nur mit
    // Server-Echo (voice_id), nie Fake-"gesendet". Retry nach
    // unsicherem Ausgang nutzt dieselbe client_msg_id (kein Duplikat).
    const VOICE_MAX_MS = 120000;
    const voiceBtn = $('#overlayVoiceBtn'), voiceCancelBtn = $('#overlayVoiceCancelBtn');
    const voicePreviewEl = $('#voicePreview'), voicePreviewTime = $('#voicePreviewTime');
    const voicePlayBtn = $('#voicePreviewPlayBtn'), voiceSendBtn = $('#voicePreviewSendBtn'),
      voiceDiscardBtn = $('#voicePreviewDiscardBtn');
    let voiceRec = null, voiceStarting = false, voiceSending = false, voiceStartSeq = 0;
    let voiceSendingGen = null; // 91 Upload gehoert zu seiner Sitzung
    let voicePreview = null; // {blob,dur,roomId,gen,msgId,url,audio}
    const fmtVoiceTime = ms => Math.floor(ms / 60000) + ':'
      + String(Math.floor(ms / 1000) % 60).padStart(2,'0');
    const syncVoiceUi = () => {
      const recording = !!(voiceRec && voiceRec.rec.state === 'recording');
      state.voiceRecording = recording; state.voiceStarting = voiceStarting; // 93 Zurueck/Escape auch in der Startphase
      // 92: Vorschau gehoert zu ihrer Sitzung - laeuft ihr Upload
      // noch, waehrend schon ein neues Live offen ist, bleibt sie
      // dort unsichtbar und sperrt nichts (Ende raeumt sie weg).
      const previewHere = !!voicePreview && voicePreview.gen === state.roomGen;
      state.voicePreview = previewHere;
      state.voiceSending = voiceSending && voiceSendingGen === state.roomGen;
      // 91: Laeuft der Upload noch aus dem verlassenen Live, sperrt
      // er Text/🎙️ im neuen Live nicht (neue 🎙️ wartet nur per
      // Toast, bis der alte Upload sicher geklaert ist).
      const sendingHere = state.voiceSending;
      if(voiceBtn){
        voiceBtn.hidden = previewHere;
        voiceBtn.textContent = sendingHere ? '…' : recording ? '⏹' : '🎙️';
        voiceBtn.setAttribute('aria-pressed',String(recording));
        voiceBtn.setAttribute('aria-label', sendingHere ? 'Sprachnachricht wird gesendet'
          : recording ? 'Aufnahme stoppen und Vorschau anhören'
          : 'Sprachnachricht aufnehmen, maximal 2 Minuten');
        voiceBtn.title = sendingHere ? 'Sprachnachricht wird gesendet'
          : recording ? 'Aufnahme stoppen und Vorschau anhören'
          : voiceStarting ? 'Mikrofon startet …'
          : 'Sprachnachricht aufnehmen'; // 114 Titel folgt Zustand
        voiceBtn.classList.toggle('recording',recording);
        setBusy(voiceBtn,sendingHere || voiceStarting);
      }
      if(voiceCancelBtn) voiceCancelBtn.hidden = !recording;
      if(voicePreviewEl) voicePreviewEl.hidden = !previewHere;
      if(voicePreview && voicePreviewTime)
        voicePreviewTime.textContent = sendingHere ? '…' : fmtVoiceTime(voicePreview.dur);
      if(voicePlayBtn) setBusy(voicePlayBtn,sendingHere);
      if(voiceSendBtn) setBusy(voiceSendBtn,sendingHere);
      if(voiceDiscardBtn) voiceDiscardBtn.hidden = sendingHere;
      // 90/92 (4416): Text ODER Sprachnachricht - waehrend Start/
      // Aufnahme/Vorschau/Senden ist die Textseite ehrlich gesperrt.
      const voiceBusy = recording || voiceStarting || sendingHere || previewHere;
      // 120 (7419): Aufnahme/Start/Vorschau/Senden fuer den
      // sanften Neustart der Shell sichtbar markieren - nie
      // mitten in der Aufnahme neu laden, auch nicht in der
      // Mikro-Startphase ohne .recording-Klasse.
      if(voiceBusy) document.documentElement.dataset.recording = 'true';
      else delete document.documentElement.dataset.recording;
      els.chatInput.disabled = voiceBusy;
      if(!recording) els.chatInput.placeholder = previewHere
        ? '🎙️ Vorschau: ▶ anhören, ➤ senden, ✕ verwerfen'
        : voiceBusy ? '🎙️ Einen Moment …' : 'Text oder 🎙️ …';
      if(emojiBtn) emojiBtn.disabled = voiceBusy;
      if(sendBtn) sendBtn.disabled = voiceBusy;
      if(voiceBusy && !emojiPicker.hidden){ emojiPicker.hidden = true; emojiBtn.setAttribute('aria-expanded','false'); }
      syncSendBtn(); // 117 (7113) nach Aufnahme/Vorschau Text/Voice-Wahl frisch zeigen
      syncBackStack(); // 93 Start/Aufnahme/Vorschau-Ebene immer synchron
    };
    const discardVoicePreview = () => {
      if(!voicePreview) return false;
      if(voicePreview.audio){ try{ voicePreview.audio.pause(); }catch(e){} }
      if(voicePreview.url) URL.revokeObjectURL(voicePreview.url);
      voicePreview = null;
      if(voicePlayBtn){ voicePlayBtn.textContent = '▶';
        voicePlayBtn.setAttribute('aria-label','Vorschau anhören'); }
      syncVoiceUi(); syncBackStack();
      return true;
    };
    stopVoicePreview127 = () => { // 127 (8113) nur Pause, Vorschau bleibt sendbar
      if(voicePreview?.audio && !voicePreview.audio.paused){
        try{ voicePreview.audio.pause(); }catch(e){}
        if(voicePlayBtn){ voicePlayBtn.textContent = '▶';
          voicePlayBtn.setAttribute('aria-label','Vorschau anhören'); } } };
    const finishVoiceRec = () => { // Tracks/Timer/UI immer sauber zu
      const rec = voiceRec; voiceRec = null;
      if(rec){ clearTimeout(rec.timer); clearInterval(rec.tick);
        stopAllTracks118(rec.stream); } // 118 jeder Track einzeln
      syncVoiceUi(); syncBackStack();
      return rec;
    };
    // silent=true: Verlassen/Raumwechsel/pagehide (kein Toast noetig).
    // Bricht Aufnahme ab ODER verwirft die Vorschau; das Live bleibt.
    cancelVoiceRecording = (silent = false) => {
      voiceStartSeq++; voiceStarting = false; // laufender Mikro-Dialog darf danach nicht starten
      if(voiceSending){ syncVoiceUi(); return; } // Upload laeuft sitzungsfest zu Ende
      if(!voiceRec){
        if(discardVoicePreview() && !silent)
          toast('🎙️ Sprachnachricht verworfen – nichts gesendet.');
        else syncVoiceUi();
        return;
      }
      voiceRec.cancelled = true;
      if(voiceRec.rec.state === 'recording'){ try{ voiceRec.rec.stop(); }catch(e){ finishVoiceRec(); } }
      else finishVoiceRec();
      // 97: Mikro sofort aus, nicht erst im asynchronen onstop -
      // bei Verlassen/pagehide/Zurueck blieb die Mikro-Anzeige sonst
      // bis zum onstop an (Leak-Fenster). Abgebrochen heisst: die
      // Chunks werden nie gebraucht, Tracks duerfen gleich sterben.
      stopAllTracks118(voiceRec?.stream); // 118
      if(!silent) toast('🎙️ Aufnahme abgebrochen – nichts gesendet.');
    };
    if(voiceCancelBtn) voiceCancelBtn.onclick = () => cancelVoiceRecording();
    if(voiceDiscardBtn) voiceDiscardBtn.onclick = () => cancelVoiceRecording();
    if(voicePlayBtn) voicePlayBtn.onclick = async () => {
      const pv = voicePreview;
      if(!pv || voiceSending) return;
      stopVoicePlayback(); // nie zwei Sprachnachrichten gleichzeitig
      if(!pv.audio){
        pv.url = URL.createObjectURL(pv.blob);
        pv.audio = new Audio(pv.url);
        pv.audio.onended = () => { if(voicePreview === pv){ voicePlayBtn.textContent = '▶';
          voicePlayBtn.setAttribute('aria-label','Vorschau anhören'); } };
      }
      const au = pv.audio;
      // 97: Tipp waehrend haengendem play() = Pause-Wunsch merken,
      // sonst startete ein zweites play() und die Vorschau lief
      // trotz Pausen-Tipp weiter.
      if(pv.playPending){ pv.pauseWanted = true; return; }
      if(!au.paused){ au.pause(); voicePlayBtn.textContent = '▶';
        voicePlayBtn.setAttribute('aria-label','Vorschau anhören'); return; }
      pv.playPending = true; pv.pauseWanted = false;
      try{ await au.play();
        // 95: Waehrend play() verworfen/verlassen -> nicht weiter
        // spielen und keinen ⏸-Zustand auf die naechste Vorschau setzen.
        if(voicePreview !== pv || pv.pauseWanted){ au.pause();
          if(voicePreview === pv){ voicePlayBtn.textContent = '▶';
            voicePlayBtn.setAttribute('aria-label','Vorschau anhören'); }
          return; }
        voicePlayBtn.textContent = '⏸';
        voicePlayBtn.setAttribute('aria-label','Vorschau pausieren'); }
      catch(e){ if(voicePreview === pv) toast('Vorschau geht hier nicht. ➤ senden oder ✕ verwerfen geht weiter.'); }
      finally{ pv.playPending = false; pv.pauseWanted = false; }
    };
    if(voiceSendBtn) voiceSendBtn.onclick = async () => {
      const pv = voicePreview;
      if(!pv || voiceSending) return;
      if(!sameSession(pv.roomId,pv.gen)){
        discardVoicePreview();
        toast('Live verlassen – Sprachnachricht nicht gesendet.'); return;
      }
      if(pv.audio) pv.audio.pause();
      voiceSending = true; voiceSendingGen = pv.gen; syncVoiceUi(); syncBackStack();
      try{
        const buf = new Uint8Array(await pv.blob.arrayBuffer());
        // 95: Verlassen waehrend des Lesens darf nicht doch noch in
        // das verlassene Live senden (Sitzung erneut pruefen).
        if(!sameSession(pv.roomId,pv.gen)){
          if(voicePreview === pv) discardVoicePreview();
          toast('Live verlassen – Sprachnachricht nicht gesendet.'); return;
        }
        let bin = ''; for(let i=0;i<buf.length;i+=8192) bin += String.fromCharCode(...buf.subarray(i,i+8192));
        const data = await api('/live/voice',{method:'POST',body:{room_id:pv.roomId,
          client_msg_id:pv.msgId,
          audio:{mime:pv.blob.type,data_base64:btoa(bin),
            duration_ms:Math.min(VOICE_MAX_MS,pv.dur)}}});
        // Nur echtes Echo zaehlt: positive voice_id, kein Widerspruch,
        // Raum (falls gemeldet) muss dieser Raum sein.
        if(echoBad(data) || !(Number.isSafeInteger(Number(data.voice_id)) && Number(data.voice_id) > 0)
          || (data.room_id != null && !sameRoomId(data.room_id,pv.roomId)))
          throw Object.assign(new Error('Sprachnachricht nicht bestätigt. Vorschau bleibt – ➤ sendet mit derselben ID erneut, ohne Duplikat.'),{code:'network'});
        if(voicePreview === pv) discardVoicePreview();
        toast('🎙️ gesendet'); if(sameSession(pv.roomId,pv.gen)) pollRoom();
      }catch(err){
        // Vorschau + msgId bleiben fuer den sicheren Retry, ausser
        // die Sitzung ist weg (dann nichts in ein neues Live tragen).
        if(!sameSession(pv.roomId,pv.gen) && voicePreview === pv) discardVoicePreview();
        toast(isUnsure(err)
          ? 'Nicht sicher, ob die Sprachnachricht angekommen ist. ➤ sendet mit derselben ID erneut – kein Duplikat.'
          : err.message || 'Sprachnachricht nicht gesendet.');
      }finally{ voiceSending = false; voiceSendingGen = null; syncVoiceUi(); syncBackStack(); }
    };
    if(voiceBtn) voiceBtn.onclick = async () => {
      if(voiceRec && voiceRec.rec.state === 'recording'){ try{ voiceRec.rec.stop(); }catch(e){ finishVoiceRec(); } return; } // 118 Mikro nie haengen lassen
      if(voiceRec){ toast('Einen Moment, Sprachnachricht wird gerade abgeschlossen …'); return; } // 89 kein Parallel-Recorder
      if(voicePreview){ toast('Vorschau offen – erst ➤ senden oder ✕ verwerfen.'); return; }
      if(voiceStarting || voiceSending){ toast('Einen Moment, Sprachnachricht läuft schon …'); return; }
      if(!state.room){ toast('Erst einem Live beitreten.'); return; }
      if(document.hidden || shellGone149()) return; // 102/149: Mikro nie im Hintergrund starten, auch nicht per Alt-Tipp
      if(state.chatSending){ toast('Text wird gerade gesendet – einen Moment.'); return; } // 90
      if(els.chatInput.value.trim()){ toast('Text steht noch im Feld – erst ➤ senden oder löschen, dann 🎙️.'); els.chatInput.focus({preventScroll:true}); return; } // 90 Text ODER Sprache
      stopVoicePlayback(); // 127 (8116) Aufnahme nie ueber laufender Sprachnachricht (Echo)
      if(!navigator.mediaDevices?.getUserMedia || typeof MediaRecorder === 'undefined'){
        toast(window.isSecureContext === false /* 110/6472 */
          ? 'Sprachnachricht geht nur über eine sichere Verbindung (https). Text geht weiter.'
          : 'Sprachnachricht geht auf diesem Gerät nicht. Text geht weiter.'); return; }
      // Raum/Sitzung VOR dem Mikro-Dialog festhalten: Verlassen
      // waehrend der Erlaubnis darf weder crashen noch Mikro-Tracks
      // leaken noch in einen anderen Raum aufnehmen.
      const roomId = state.room.id, gen = state.roomGen;
      const startSeq = ++voiceStartSeq;
      voiceStarting = true; syncVoiceUi();
      let stream;
      try{ // 97 wie Live-Mikro: Echo/Rauschen unterdruecken (sonst
        // hoert man das Live in der Sprachnachricht), Fallback pur.
        try{ stream = await navigator.mediaDevices.getUserMedia({audio:audioConstraints(0)}); }
        catch(e1){ if(e1?.name === 'NotAllowedError' || document.hidden || shellGone149()
            || startSeq !== voiceStartSeq) throw e1; // 101/149: kein Mikro-Fallback im Hintergrund/nach Abbruch
          stream = await navigator.mediaDevices.getUserMedia({audio:true}); }
      }
      catch(e){
        // 95: Abgebrochener Alt-Start darf einen inzwischen neu
        // gestarteten Mikro-Dialog nicht entwaffnen (voiceStarting/
        // Zurueck-Ebene/Text-Sperre) und keinen falschen Toast zeigen.
        if(startSeq !== voiceStartSeq) return;
        voiceStarting = false; syncVoiceUi();
        toast((e?.name === 'NotAllowedError' || e?.name === 'SecurityError' /* 110/6472 ehrlich */
          ? 'Mikrofon wurde nicht erlaubt. Bitte in der App erlauben.'
          : e?.name === 'NotFoundError' || e?.name === 'DevicesNotFoundError'
          ? 'Kein Mikrofon gefunden.'
          : e?.name === 'NotReadableError' || e?.name === 'TrackStartError'
          ? 'Mikrofon ist gerade belegt. Andere App schließen.'
          : 'Mikrofon ist nicht verfügbar.') + ' Es wurde nichts aufgenommen. Text geht weiter.');
        return;
      }
      if(startSeq !== voiceStartSeq || document.hidden || shellGone149()){ stopAllTracks118(stream); // 100/149: nie Aufnahme im Hintergrund
        if(startSeq === voiceStartSeq){ voiceStarting = false; syncVoiceUi(); } return; }
      voiceStarting = false;
      if(!sameSession(roomId,gen)){
        stopAllTracks118(stream); syncVoiceUi();
        toast('Live verlassen – Sprachnachricht nicht aufgenommen.'); return;
      }
      const audioTracks110 = stream.getAudioTracks ? stream.getAudioTracks() : []; /* 110/6472 */
      if(!audioTracks110.length || audioTracks110.every(tr=>tr.readyState === 'ended' || tr.muted)){
        stopAllTracks118(stream); syncVoiceUi();
        toast('Mikrofon ist nicht verfügbar. Es wurde nichts aufgenommen. Text geht weiter.'); return;
      }
      const mime = ['audio/webm;codecs=opus','audio/webm','audio/ogg;codecs=opus','audio/mp4']
        .find(x=>{ try{return MediaRecorder.isTypeSupported(x)}catch(e){return false} }) || '';
      let rec;
      try{
        // 24 kbit/s: volle 120 s bleiben sicher unter der
        // 512-KB-Grenze (ca. 360 KB), sonst scheiterte die
        // Maximal-Laenge immer erst beim Senden.
        rec = new MediaRecorder(stream, {...(mime ? {mimeType:mime} : {}),audioBitsPerSecond:24000});
      }catch(e){
        stopAllTracks118(stream); syncVoiceUi();
        toast('Sprachnachricht geht auf diesem Gerät nicht. Text geht weiter.'); return;
      }
      const chunks = [], started = Date.now();
      voiceRec = {rec, stream, cancelled:false, timer:null, tick:null};
      rec.ondataavailable = e => { if(e.data && e.data.size) chunks.push(e.data); };
      rec.onerror = () => { // 97 Recorder selbst auch stoppen, nicht nur Tracks
        try{ if(rec.state === 'recording') rec.stop(); }catch(e){}
        const was = finishVoiceRec(); if(was && !was.cancelled) toast('Aufnahme fehlgeschlagen – nichts gesendet.'); };
      rec.onstop = () => {
        const was = finishVoiceRec(); // Mikro-Tracks hier schon aus
        if(!was || was.cancelled) return; // abgebrochen: nie senden
        const dur = Math.min(VOICE_MAX_MS, Date.now() - started);
        if(dur < 500){ toast('Zu kurz. 🎙️ länger aufnehmen.'); return; }
        if(!sameSession(roomId,gen)){ toast('Live verlassen – Sprachnachricht nicht gesendet.'); return; }
        const blob = new Blob(chunks,{type:(rec.mimeType||mime||'audio/webm').split(';')[0]});
        if(blob.size < 512){ toast('Sprachnachricht leer. Bitte nochmal aufnehmen.'); return; }
        if(blob.size > 1000000 /* 103/KI2: wie Server, 120s auch bei ignorierter Bitrate */){ toast('Sprachnachricht zu groß. Bitte kürzer aufnehmen.'); return; }
        voicePreview = {blob, dur, roomId, gen, url:'', audio:null,
          msgId:'voice-'+Date.now()+'-'+Math.random().toString(36).slice(2,10)};
        syncVoiceUi(); syncBackStack(); // Vorschau = eigene Zurueck-Ebene
        toast('🎙️ Vorschau bereit – ▶ anhören, ➤ senden, ✕ verwerfen.');
      };
      try{ rec.start(); }
      catch(e){ finishVoiceRec(); toast('Aufnahme geht hier nicht. Text geht weiter.'); return; }
      syncVoiceUi(); syncBackStack(); // Aufnahme = eigene Zurueck-Ebene
      const showTick = () => { els.chatInput.placeholder =
        '🎙️ ' + fmtVoiceTime(Math.min(VOICE_MAX_MS,Date.now() - started))
        + ' / 2:00 · ⏹ Vorschau, ✕ abbrechen'; };
      showTick();
      voiceRec.tick = setInterval(showTick,250);
      toast('🎙️ Aufnahme läuft (max. 2 Min.) – ⏹ Vorschau, ✕ abbrechen.');
      voiceRec.timer = setTimeout(()=>{ if(rec.state==='recording'){ try{ rec.stop(); }catch(e){ finishVoiceRec(); } } }, VOICE_MAX_MS); // 118
    };
    const titleCount = $('#liveTitleCount');
    const syncTitleCount = () => { if(titleCount) titleCount.textContent = els.title.value.length + '/80'; };
    els.title.addEventListener('input',syncTitleCount); syncTitleCount();
    els.title.addEventListener('keydown',e=>{ if(e.key === 'Enter'){ e.preventDefault(); startLive(); } });
    // 146 Zusatz Events ehrlich: echte Liste vom Server, leer =
    // leer, Fehler = Fehler (nie Fake-Events, nie geraten leer).
    async function loadEvents146(force = false){
      const list146 = $('#liveEventsList146');
      if(!list146 || state.eventsLoading146 || state.room) return;
      if(!force && Date.now() - state.eventsAt146 < 30000) return;
      state.eventsLoading146 = true;
      try{
        const data = await api('/live/events');
        if(echoBad(data) || !Array.isArray(data.events))
          throw new Error('Events nicht bestätigt.');
        state.eventsAt146 = Date.now();
        const evsAll153 = data.events.filter(e=>e && typeof e === 'object'
          && Number.isSafeInteger(e.id) && e.id > 0);
        const evs146 = evsAll153.slice(0,10); /*153/12286 Kappung ehrlich unten*/
        list146.innerHTML = evs146.length ? evs146.map(e=>{
          const when146 = Number.isFinite(Date.parse(e.starts_at))
            ? new Date(e.starts_at).toLocaleString('de-DE',
              {weekday:'short',day:'2-digit',month:'2-digit',hour:'2-digit',minute:'2-digit'})
            : '';
          return `<div class="request"><span class="request-name"><strong>${esc(capText(typeof e.title === 'string' ? e.title : 'Live-Event',80))}</strong> <span class="request-want">${esc(nameOf(e))}${when146 ? ' · ' + esc(when146) : ''}</span></span>`
            + `<button class="mini" type="button" data-event-remind146="${e.id}" ${e.reminded === true ? 'disabled aria-pressed="true"' : ''} aria-label="Event merken">${e.reminded === true ? '🔔✓' : '🔔'}</button></div>`;
        }).join('') + ((data.truncated===true||evsAll153.length>10)
          ? '<p class="empty">Es gibt weitere Live-Events – gezeigt werden die nächsten 10.</p>' : '')
          + (evsAll153.length<data.events.length
          ? '<p class="empty">Einige Events konnten nicht sicher angezeigt werden.</p>' : '')
          : (data.events.length
            ? '<p class="empty">Events konnten nicht sicher angezeigt werden.</p>'
            : '<p class="empty">Keine Live-Events geplant.</p>'); /*153 nie fake-leer*/
        $$('[data-event-remind146]',list146).forEach(b=>b.onclick=async()=>{
          setBusy(b,true);
          try{
            const d146 = await api('/live/events/remind',{method:'POST',
              body:{event_id:Number(b.dataset.eventRemind146)}});
            if(echoBad(d146)||d146.event_id!==Number(b.dataset.eventRemind146)||d146.reminded!==true) throw new Error('Nicht bestätigt.'); /*153 Echo echt*/
            b.disabled = true; b.textContent = '🔔✓';
            b.setAttribute('aria-pressed','true'); toast('🔔 Event gemerkt.');
          }catch(err){ setBusy(b,false); toast(err.message); }
        });
      }catch(e){
        list146.innerHTML = '<p class="empty">Events konnten nicht geladen werden – automatischer neuer Versuch.</p>';
      }finally{ state.eventsLoading146 = false; }
    }
    window.FlivantoLiveEvents146 = loadEvents146;
    loadEvents146(true);
    // 146 Zusatz Wortfilter speichern (nur Host, Server prueft).
    const kwSave146 = $('#liveKeywordsSave146');
    if(kwSave146) kwSave146.onclick = async () => {
      if(!state.room || !isHost()){ toast('Stichworte setzt nur der Host.'); return; }
      const kw146 = $('#liveKeywords146');
      const roomId = state.room.id, gen = state.roomGen;
      setBusy(kwSave146,true);
      try{
        const data = await api('/live/settings',{method:'POST',
          body:{room_id:roomId,keywords:String(kw146?.value || '').slice(0,1000)}});
        if(echoBad(data)) throw new Error('Nicht bestätigt.');
        if(sameSession(roomId,gen)) toast('🚫 Stichwort-Filter gespeichert.');
      }catch(e){ if(sameSession(roomId,gen)) toast(e.message); }
      finally{ setBusy(kwSave146,false); }
    };
    function applyHash(){
      const h = location.hash.slice(1);
      // Geteilter Live-Link (#live/<id>): direkt als Zuschauer beitreten,
      // statt in der Lobby zu landen.
      const m = h.match(/^live\/(.+)$/);
      if(m){
        // Snapshot 66 (KI2): kaputter Link (#live/%E0%A4%A) darf die
        // Initialisierung nicht abbrechen – decodeURIComponent wirft
        // sonst und Katalog/Geschenke/Raumliste blieben leer.
        let id; try{ id = decodeURIComponent(m[1]); }catch(e){ return; }
        /* 71: Zurueck aus dem Raum landet ggf. auf dem Direktlink-
           Eintrag (#live/<id>) – das darf nicht sofort neu beitreten.
           Ausdrueckliches Antippen (joinRoom/startLive) loescht die Sperre. */
        if(!state.room && sameRoomId(backLeftRoomId,id)) return;
        if(!sameRoomId(state.room?.id,id)) joinRoom(id); // 112 Hash zurueck ins laufende Live: nichts neu starten
        return;
      }
      // 124 (7811): Alt-Hashes (#videochat/#live/#games/#battle/
      // #gifts) landen ehrlich im Live-Kern - kein Videochat-/
      // Tab-Menue mehr, Live ist der eine Video-Weg.
      if(['games','battle','gifts'].includes(h)) goFeature(h);
      else if(h === 'live' || h === 'videochat')
        (state.room ? els.stage : els.previewWrap)?.scrollIntoView({behavior:'smooth'});
    }
    addEventListener('hashchange',applyHash);
    // Seite weg (Reload, App-Wechsel, Bfcache): Kamera/Mikro sofort aus,
    // aber KEIN Leave senden. Sonst beendete ein Reload das eigene Host-Live
    // und Rejoin waere unmoeglich. Der Server raeumt Teilnehmer nach 45 s
    // und den Raum nach 60 s ohne Heartbeat selbst weg; explizites
    // Beenden/Verlassen laeuft weiter ueber leaveRoom.
    window.addEventListener('pagehide',()=>{
      /* 71: Verlauf hier nicht umschreiben (Bfcache-Rueckkehr soll
         dieselben Ebenen sehen); Panel-Klassen bleiben wie sie sind,
         nur Shell-Vollbild aus. */
      document.documentElement.classList.remove('in-room');
      delete document.documentElement.dataset.inCall; // 120 (7419)
      delete document.documentElement.dataset.recording;
      document.body.classList.remove('in-room');
      if(window.parent!==window)
        window.parent.postMessage({type:'flivanto:live-immersive',on:false},location.origin);
      if(document.fullscreenElement || document.webkitFullscreenElement) exitFs();
      clearFsState144(); // 144 (9831) Bfcache-Rueckkehr ohne fs-CSS-Rest
      clearTimeout(state.likeTimer); state.likeQueue = 0; state.likeSince = 0; // 144 (9840) keine Alt-Herzen nach App-Wechsel senden
      cancelVoiceRecording?.(true); stopVoicePlayback(); // 89/90
      stopRoomsAuto(); // 113 Liste pausiert, Rueckkehr laedt sofort
      // 143 (9736): Stumm/Kamera-aus merken wie visibilitychange -
      // stopMedia() setzte micOn/cameraOn auf true, Bfcache-
      // Rueckkehr schaltete stummes Mikro heimlich wieder an.
      if(state.localStream || state.screenStream || state.mediaPromise
         || state.mediaRestarting)
        state.bgMediaToggles = {mic:state.micOn, cam:state.cameraOn,
          roomId:state.room?.id || null, gen:state.roomGen};
      stopPolling(); closeAllPeers(); stopMedia(true);
    });
    window.addEventListener('pageshow',e=>{
      if(e.persisted && !state.room){ state.bgMediaToggles = null; // 143 (9736) Lobby-Vorschau bleibt ehrlich aus
        // 113 Bfcache-Rueckkehr: Stand sofort frisch
        const wait116 = (state.roomsNextAttemptAt || 0) - Date.now();
        if(wait116 > 0 && (state.roomsAuthBlocked || state.roomsErrorShown || state.roomsStale))
          scheduleRoomsAuto(wait116); // 116 (7012) 429/Auth/Fehler-Pause auch hier respektieren
        else loadRooms();
      }
      if(e.persisted && state.room){
        setImmersive(true); startPolling();
        const roomId = state.room.id;
        recoverRoom(roomId).then(ok=>{
          if(!ok && sameRoomId(state.room?.id,roomId)){ heartbeat(); pollRoom(); ensurePublisherMedia(); }
        });
      }
    });
    /* 98: Tabwechsel/Hintergrund = Kamera/Mikro/Bildschirm und
       Sprachaufnahme sicher AUS (kein Leak), Stumm-Stand gemerkt.
       Poll pausiert versteckt (schedulePoll), Heartbeat haelt nur
       den Platz. Rueckkehr: Host/Gast startet wieder mit altem
       Stumm-Stand, Lobby-Vorschau bleibt ehrlich aus (antippen). */
    const onBackground = ()=>{
      $$('.video-tile video',els.grid).forEach(v=>{ try{v.pause();}catch(e){} }); // 121 (7516) Remote-Audio im Hintergrund aus
      stopRoomsAuto(); // 113 versteckter Tab = keine Listen-Anfragen
      if(!state.room) setRoomsAutoStatus('paused'); // 117 (7112) Pause ehrlich zeigen, Rueckkehr laedt sofort
      cancelVoiceRecording?.(true); stopVoicePlayback();
      if(state.localStream || state.screenStream){
        state.bgMediaToggles = {mic:state.micOn, cam:state.cameraOn,
          roomId:state.room?.id || null, gen:state.roomGen};
        stopMedia(true);
        if(state.room) renderTiles();
      }else if(state.mediaPromise || state.mediaRestarting || state.flipBusy || state.screenBusy){
        // 100 (5418): Medienstart laeuft noch ohne Stream. Stumm-Stand
        // merken (Rueckkehr stellt ihn wieder her); der Start selbst
        // wird beim Fertigwerden im Hintergrund gestoppt (gum/
        // finishMedia), statt hier den Erlaubnis-Dialog abzuwuergen.
        // 144 (9836): Alt-Stand anderer Sitzung ueberschreiben,
        // sonst stellte die Rueckkehr fremdes Stumm/Kamera-aus her
        // bzw. ensurePublisherMedia sah keine Hintergrund-Sitzung.
        if(!state.bgMediaToggles
           || !sameSession(state.bgMediaToggles.roomId,state.bgMediaToggles.gen))
          state.bgMediaToggles = {mic:state.micOn, cam:state.cameraOn,
            roomId:state.room?.id || null, gen:state.roomGen};
      }
    };
    const onForeground130 = ()=>{ // 130 (8428) auch nach freeze/resume
      // 149: App-Vordergrund, aber Shell zeigt weiter Home
      // (iframe display:none) - Kamera/Mikro duerfen nicht
      // unsichtbar starten, Intersection feuert nicht erneut.
      if(document.hidden || shellGone149()) return;
      refreshPremiumExtras(); // 93 Premium-Kauf/Ablauf nach Rueckkehr pruefen
      if(state.room){ heartbeat(); pollRoom(); ensurePublisherMedia(); renderTiles(); } // 121 Rueckkehr: Kacheln spielen wieder
      else { state.bgMediaToggles = null;
        state.roomsRetryPending = false;
        const wait115 = (state.roomsNextAttemptAt || 0) - Date.now();
        if(wait115 > 0 && (state.roomsAuthBlocked || state.roomsErrorShown || state.roomsStale)) scheduleRoomsAuto(wait115); // 115 (6911) Pause respektieren
        else loadRooms(); } // 113 Rueckkehr: Liste sofort frisch
    };
    document.addEventListener('visibilitychange',()=>{
      if(document.hidden){ onBackground(); return; }
      onForeground130();
    });
    document.addEventListener('freeze', onBackground);
    // 130 (8428): freeze stoppte Kamera/Mikro, aber ohne resume-
    // Handler blieben sie nach dem Auftauen aus (visibilitychange
    // feuert dann nicht immer) bzw. Lobby-Liste blieb pausiert.
    document.addEventListener('resume', onForeground130);
    // 146 (10047): Shell-Tabwechsel versteckt das Live-iframe oft
    // ohne visibilitychange (document.hidden bleibt false) -
    // Kamera/Mikro liefen dann im Hintergrund weiter. Buehne
    // dauerhaft unsichtbar (Intersection 0, 300 ms entprellt) =
    // Hintergrund-Stopp wie visibilitychange; sichtbar zurueck =
    // Vordergrund-Neustart mit gemerktem Stumm-Stand. Nur im Raum,
    // Lobby-Vorschau bleibt unberuehrt.
    let shellHidden146 = false, shellHideTimer146 = null;
    // 148: auch Lobby-Vorschau aus, wenn Shell das iframe versteckt
    // (vorher nur Raum-Buehne beobachtet, Vorschau-Kamera lief).
    // App-Element beobachten: verstecktes iframe = Intersection 0,
    // Scrollen in der Lobby bleibt sichtbar/intersecting.
    if(typeof IntersectionObserver !== 'undefined' && (app || els.stage)){
      new IntersectionObserver(entries146=>{
        const vis146 = entries146.some(en=>en.isIntersecting
          && en.intersectionRatio > 0);
        if(vis146){
          clearTimeout(shellHideTimer146); shellHideTimer146 = null;
          state.shellHidden149 = false; // 149
          if(shellHidden146){ shellHidden146 = false;
            if(!document.hidden) onForeground130(); } // 148 Lobby: Vorschau bleibt aus, Liste frisch
          return;
        }
        if(shellHidden146 || shellHideTimer146) return;
        shellHideTimer146 = setTimeout(()=>{
          shellHideTimer146 = null;
          if(document.hidden) return; // hidden = onBackground schon gelaufen
          shellHidden146 = true; state.shellHidden149 = true; onBackground(); // 149
        },300);
      },{threshold:[0,0.01]}).observe(app || els.stage);
    }
    window.addEventListener('focus',()=>{ // 113
      if(lobbyAutoActive() && !state.busy && !state.roomsLoading
         && Date.now() >= (state.roomsNextAttemptAt || 0) // 114 429/Auth-Backoff auch bei Fokus
         && Date.now() - state.roomsUpdatedAt > ROOMS_AUTO_MS)
        loadRooms(false,{auto:true});
    });
    // 93 (4718): Offline sofort ehrlich zeigen statt bis zum naechsten
    // Poll-Timeout weiter "Live verbunden"/"Verbunden" stehen zu lassen.
    window.addEventListener('offline',()=>{
      setConnection(false,'Nicht verbunden');
      state.lastPollErrorCode = 'network'; // 105
      if(state.room) showReconnect(true,'Keine Verbindung. Wir versuchen es weiter – Chat und Herzen können gerade ausfallen.');
      else { /* 129 (8322): Lobby-Banner sofort ehrlich statt
         weiter "● Auto"/"Lives werden geladen …" bis zum Takt. */
        state.roomsStale = state.roomsLoadedOnce;
        setRoomsAutoStatus(state.roomsLoadedOnce ? 'stale' : 'error');
        if(!state.busy){
          els.lobbyMessage.textContent = 'Keine Verbindung zum Server.'
            + (state.rooms.length
              ? ' Die zuletzt geladene Live-Liste bleibt sichtbar, kann aber veraltet sein.'
              : '')
            + ' Sobald du wieder online bist, aktualisiert sie sich automatisch.';
          state.roomsErrorShown = true;
        }
        renderRooms();
      }
    });
    // 112 (6619): Online zurueck = ehrlich neu pruefen statt
    // weiter "nicht verbunden" zu zeigen (Retry ohne Doppel-Senden).
    window.addEventListener('online',()=>{ refreshPremiumExtras();
      if(state.room){ setConnection(null,'Verbindung da, prüfe Live …'); heartbeat(); pollRoom(); }
      else { const wait115 = (state.roomsNextAttemptAt || 0) - Date.now();
        /* 129 (8322): Online-Ereignis laedt sofort; nur echte
           Auth-/429-Pausen bleiben respektiert (Offline-Fehler
           ist kein Backoff-Grund mehr, sobald Netz da ist). */
        if(wait115 > 0 && (state.roomsAuthBlocked || rateLimitWaitMs() > 0)) scheduleRoomsAuto(wait115);
        else loadRooms(); } });
    applyHash();
  }

  bind(); loadLayoutPrefs(); renderGifts(); renderCatalog(); loadRooms(); refreshPremiumExtras();
  window.FlivantoLive = {loadRooms,scheduleRoomsAuto,stopRoomsAuto,renderRooms,roomsAutoMs:ROOMS_AUTO_MS,nextRoomsAutoDelay,refreshPremiumExtras,premiumExtra:()=>state.premiumExtra,startLive,joinRoom,leaveRoom,enableMedia,retryMicrophone,retryCamera,flipCamera,fullMediaRestart,state,liveGameTypes:LIVE_GAME_TYPES,giftCount:gifts.length,gifts,maxPeople:MAX_PEOPLE,turnConfigured:()=>state.turnConfigured,rememberIce,avatarUrlOf,queueLike,players,publishers,guestSlotsUsed,capPeople,inLiveVideo,safeErrorText,serverErrorText,animQueue:{enqueue:enqueueAnim,pending:animPendingCount,running:()=>animRunning?animRunning.label:'',labels:()=>animQueue108.map(j=>j.label),remainingMs:animRemainingMs,clear:clearAnimQueue},rateLimitWaitMs,nextPollDelay,nextHeartbeatDelay,apiErrorInfo,isUnsure,clearRoomsRetry,backLevels,syncBackStack,onLivePopState,tictactoe:{board:tttBoard,winLine:tttWinLine,legalCells:tttLegalCells},kniffel:{diceOf:kniffelDiceOf,rollsLeft:kniffelRollsLeft},maumau:{parseCard:parseMauCard,view:mauView,html:mauHtml,cardLabel:mauCardLabel},domino:{parseTile:parseDominoTile,view:dominoView,html:dominoHtml,tileLabel:dominoTileLabel,sides:dominoSides},memory:{view:memoryView,html:memoryHtml,legal:memoryLegal,columns:memoryColumns},quiz:{view:quizView,html:quizHtml,canAnswer:quizCanAnswer},playerColor,dieHtml,playerDiceHtml,observeDice,ludo:{canRoll:ludoCanRoll,rollWaiting:ludoRollWaiting,serverCanRoll:ludoServerCanRoll,turnAnimMs:ludoTurnAnimMs,goal:LUDO_GOAL,colors:LUDO_COLORS,safeTrack:LUDO_SAFE_TRACK.slice(),safeKind:ludoSafeKind,stackOffset:ludoStackOffset,html:ludoHtml,rulesHtml:ludoRulesHtml,clockHtml:ludoClockHtml,clockKey:ludoClockKey,turnMs:LUDO_TURN_MS,serverDeadline:ludoServerDeadline,syncClock:syncLudoClock,clockTick:ludoClockTick,clearClock:clearLudoClock,centerRoll:ludoCenterRoll133,rollMs:LUDO_ROLL_MS129,showBlitz:showBlitz108,kick:animateLudoKick,autoToken:ludoAutoToken,captureSet:ludoCaptureSet},diceAnimClass};
})();

/* Snapshot 37: Logo fuehrt ueber die Shell nach Home, nicht Shell in Shell. */
// 104 (5817): Support & Bug-Reports auch aus dem Live erreichbar
// (Profil #support, Kategorie Live waehlen). Shell-Protokoll
// open-src, allein geoeffnet dieselbe URL. Weggehen stoppt
// Kamera/Mikro per pagehide, beendet das Live aber nicht
// (Rejoin bleibt moeglich) - kein Fake-Versand hier.
(function(){var b=document.getElementById('supportBtn');if(!b)return;
b.addEventListener('click',function(){
  if(parent!==window)parent.postMessage(
    {type:'flivanto:open-src',src:'profile/index.html#support'},location.origin);
  else location.href='../profile/index.html#support';});})();
(function(){var b=document.getElementById('brandHome');if(!b)return;b.addEventListener('click',function(e){e.preventDefault();if(parent!==window)parent.postMessage('flivanto:open-home',location.origin);else location.href='../';});})();
