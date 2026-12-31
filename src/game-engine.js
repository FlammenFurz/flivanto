// Flivanto Spiel-Engine (Snapshot 51, KI4; Snapshot 54, KI4, Aufgaben 831-840): EINE Engine fuer Live
// (legacy.js) und Spiele-Raeume ohne Stream (app.js game-rooms).
// Sitz-basiert: Jeder Spielplatz hat eine stabile seat-ID; Punkte,
// Hand, Zugreihenfolge haengen am Sitz, nicht am Menschen. Ersetzt
// ein Mensch einen Bot (oder umgekehrt), bleibt der Sitz-Zustand.
// Bots sind keine Fake-Menschen: user_id null, is_ai true, Name
// "Bot Tim"/"Bot Lisa" usw. Staerke nur leicht|normal (Standard
// normal = normales Spielerniveau, keine ueberstarke KI, kein
// Hellsehen: Bots nutzen nur oeffentliche Infos + Fehlerquoten).
import { classifyText } from './moderation.js'; // Snapshot 52: Freitext im Spiel moderieren (nur Block, Verwarnung braucht env/Nutzer im Handler)
export const BOT_NAMES=['Bot Tim','Bot Lisa','Bot Max','Bot Mia','Bot Ben','Bot Emma','Bot Paul','Bot Lena','Bot Finn','Bot Sara','Bot Leon','Bot Anna','Bot Jonas','Bot Marie','Bot Luca','Bot Sophie','Bot Noah','Bot Laura','Bot Elias','Bot Nina'];
// --- Live-Spiele: servergeführter, synchroner Spielstand (eigener Stil) ---
// Snapshot 44 (KI6): Definitionen exakt wie Frontend-Katalog
// (live/games.js): gleiche Namen/IDs/Icons/Spielerzahlen, max. 20
// wie im Live-Raum (Host + Gaeste). Spiele-Raum: games/index.html.
export const GAMES={
ludo:{title:'Ludo',icon:'🎲',min:2,max:4},wheel:{title:'Glücksrad',icon:'🎡',min:2,max:20},quiz:{title:'Quiz',icon:'🧠',min:2,max:20},vote:{title:'Abstimmung',icon:'🗳️',min:2,max:20},heart:{title:'Herz-Challenge',icon:'💖',min:2,max:20},countdown:{title:'Countdown-Party',icon:'⏱️',min:2,max:20},dice:{title:'Würfel-Duell',icon:'🎲',min:2,max:20},rps:{title:'Stein-Schere-Papier',icon:'✊',min:2,max:20},guess:{title:'Zahlen raten',icon:'🔢',min:2,max:20},
bingo:{title:'Bingo',icon:'🎱',min:2,max:20},memory:{title:'Memory',icon:'🃏',min:2,max:4},reaction:{title:'Reaktionsspiel',icon:'⚡',min:2,max:20},word:{title:'Wortspiel',icon:'🔤',min:2,max:20},truefalse:{title:'Wahr oder Falsch',icon:'✅',min:2,max:20},emoji:{title:'Emoji raten',icon:'😀',min:2,max:20},music:{title:'Musik-Quiz',icon:'🎵',min:2,max:20},
tictactoe:{title:'Tic-Tac-Toe',icon:'❌',min:2,max:2},connect4:{title:'Vier gewinnt',icon:'🔴',min:2,max:2},battleship:{title:'Schiffe versenken',icon:'🚢',min:2,max:2},hangman:{title:'Hangman',icon:'🪢',min:2,max:20},citycountry:{title:'Stadt-Land-Fluss',icon:'🏙️',min:2,max:20},card:{title:'Karten höher/tiefer',icon:'🂡',min:2,max:20},coin:{title:'Münzwurf',icon:'🪙',min:2,max:20},slot:{title:'Slot-Glück',icon:'🎰',min:2,max:20},typing:{title:'Tipp-Rennen',icon:'⌨️',min:2,max:20},color:{title:'Farb-Challenge',icon:'🎨',min:2,max:20},songtitle:{title:'Song-Titel raten',icon:'🎤',min:2,max:20},filmemoji:{title:'Film-Emoji',icon:'🎬',min:2,max:20},math:{title:'Mathe-Duell',icon:'➗',min:2,max:20},general:{title:'Allgemeinwissen',icon:'🌍',min:2,max:20},battlepoints:{title:'Battle-Punkte',icon:'⚔️',min:2,max:20},
chess:{title:'Schach',icon:'♟️',min:2,max:2},checkers:{title:'Dame',icon:'⚫',min:2,max:2},mill:{title:'Mühle',icon:'◎',min:2,max:2},kniffel:{title:'Kniffel',icon:'🎲',min:2,max:6},maumau:{title:'Mau-Mau',icon:'🃏',min:2,max:6},stack:{title:'Flivanto-Stapel',icon:'🌈',min:2,max:8},domino:{title:'Domino',icon:'🁣',min:2,max:4},sudoku:{title:'Sudoku-Duell',icon:'🔢',min:2,max:20},crossword:{title:'Kreuzwort',icon:'✏️',min:2,max:20},picture:{title:'Bilder raten',icon:'🖼️',min:2,max:20},sound:{title:'Geräusche raten',icon:'🔊',min:2,max:20},country:{title:'Länder-Quiz',icon:'🗺️',min:2,max:20},footballquiz:{title:'Fußball-Quiz',icon:'⚽',min:2,max:20},filmquiz:{title:'Film-Quiz',icon:'🍿',min:2,max:20},
billiard:{title:'Billard',icon:'🎱',min:2,max:4},bowling:{title:'Bowling',icon:'🎳',min:2,max:8},darts:{title:'Darts',icon:'🎯',min:2,max:8},minigolf:{title:'Minigolf',icon:'⛳',min:2,max:8},racing:{title:'Autorennen',icon:'🏎️',min:2,max:20},snake:{title:'Snake Arena',icon:'🐍',min:2,max:8},blocks:{title:'Flivanto-Blöcke',icon:'🧱',min:2,max:8},flappy:{title:'Flammen-Flug',icon:'🔥',min:2,max:20},labyrinth:{title:'Flivanto-Labyrinth',icon:'👾',min:2,max:8},penalty:{title:'Fußball-Elfmeter',icon:'⚽',min:2,max:20},basketball:{title:'Basketball-Wurf',icon:'🏀',min:2,max:20},fishing:{title:'Angelspiel',icon:'🎣',min:2,max:20}};
const QUIZ=[{q:'Wie viele Minuten hat ein Tag?',o:['720','1.440','2.400','600'],a:1},{q:'Welche Farbe entsteht aus Blau und Gelb?',o:['Orange','Lila','Grün','Braun'],a:2},{q:'Wie viele Beine hat eine Spinne?',o:['6','8','10','4'],a:1},{q:'Was ist 15 + 27?',o:['32','42','52','41'],a:1},{q:'Welcher Planet ist der Sonne am nächsten?',o:['Venus','Mars','Merkur','Erde'],a:2},{q:'Wie viele Sekunden hat eine Stunde?',o:['600','3.600','360','6.000'],a:1}];
const QUIZ_SETS={
truefalse:[{q:'Wahr oder falsch: Die Erde ist eine Scheibe.',o:['Wahr','Falsch'],a:1},{q:'Wahr oder falsch: Wasser gefriert bei 0 °C.',o:['Wahr','Falsch'],a:0},{q:'Wahr oder falsch: Ein Dreieck hat vier Seiten.',o:['Wahr','Falsch'],a:1},{q:'Wahr oder falsch: Berlin ist die Hauptstadt von Deutschland.',o:['Wahr','Falsch'],a:0}],
emoji:[{q:'😀 Was bedeutet dieses Emoji?',o:['Lachen','Schlafen','Weinen','Wütend'],a:0},{q:'🚀 Was ist das?',o:['Auto','Rakete','Schiff','Zug'],a:1},{q:'🍕 Was ist das?',o:['Kuchen','Pizza','Burger','Salat'],a:1},{q:'❄️ Was bedeutet das?',o:['Sonne','Regen','Schnee','Wind'],a:2}],
music:[{q:'Wie viele Saiten hat eine klassische Gitarre?',o:['4','5','6','7'],a:2},{q:'Welches Instrument hat Tasten und Saiten?',o:['Klavier','Trompete','Flöte','Trommel'],a:0},{q:'Was bedeutet „Tempo“ in der Musik?',o:['Lautstärke','Geschwindigkeit','Tonhöhe','Pause'],a:1},{q:'Wie heißt der tiefe Schlüssel oft?',o:['Violinschlüssel','Bassschlüssel','Altschlüssel','Notenschlüssel'],a:1}],
songtitle:[{q:'🎵 „Alle meine …“ – welches Wort fehlt?',o:['Entchen','Hunde','Autos','Freunde'],a:0},{q:'🎵 „Fuchs, du hast die … gestohlen“',o:['Gans','Kuh','Katze','Maus'],a:0},{q:'🎵 „Hänschen …“',o:['groß','klein','schnell','laut'],a:1},{q:'🎵 „Backe, backe …“',o:['Brot','Kuchen','Pizza','Keks'],a:1}],
filmemoji:[{q:'🦁👑 Welcher Film ist gemeint?',o:['König der Löwen','Findet Nemo','Oben','Cars'],a:0},{q:'🚢🧊 Welcher Film ist gemeint?',o:['Titanic','Avatar','Jaws','Rocky'],a:0},{q:'🕷️🧑 Welcher Held ist gemeint?',o:['Batman','Spider-Man','Superman','Hulk'],a:1},{q:'🧙‍♂️💍 Welcher Film ist gemeint?',o:['Herr der Ringe','Star Wars','Matrix','Shrek'],a:0}],
math:[{q:'Was ist 7 × 8?',o:['54','56','63','48'],a:1},{q:'Was ist 100 − 37?',o:['63','67','73','57'],a:0},{q:'Was ist 12 × 5?',o:['50','55','60','65'],a:2},{q:'Was ist 81 ÷ 9?',o:['7','8','9','11'],a:2}],
general:[{q:'Welche Farbe hat ein Smaragd?',o:['Rot','Grün','Blau','Gelb'],a:1},{q:'Wie viele Kontinente gibt es meist gezählt?',o:['5','6','7','8'],a:2},{q:'Welches Tier ist das größte Landsäugetier?',o:['Nilpferd','Giraffe','Afrikanischer Elefant',' Nashorn'],a:2},{q:'Wie heißt die Währung in Japan?',o:['Won','Yuan','Yen','Ringgit'],a:2}],
picture:[{q:'🖼️ 🌴🏖️☀️ Welcher Ort ist gemeint?',o:['Strand','Berg','Wüste','Stadt'],a:0},{q:'🖼️ 🎂🎈🎁 Was wird gefeiert?',o:['Hochzeit','Geburtstag','Silvester','Karneval'],a:1},{q:'🖼️ 🚑🏥 Was ist gemeint?',o:['Schule','Krankenhaus','Bahnhof','Hotel'],a:1},{q:'🖼️ ⚽🏟️👏 Was ist gemeint?',o:['Konzert','Fußballspiel','Kino','Markt'],a:1}],
sound:[{q:'🔊 Höre den Ton: Welches Geräusch ist es?',o:['Glocke','Alarm','Trommel','Hupe'],a:0,sound:[880,880,660]},{q:'🔊 Höre den Ton: Welches Geräusch ist es?',o:['Vogel','Alarm','Klavier','Regen'],a:1,sound:[440,880,440,880]},{q:'🔊 Höre den Ton: Welches Geräusch ist es?',o:['Hupe','Glocke','Trommel','Flöte'],a:2,sound:[120,90,120,90]},{q:'🔊 Höre den Ton: Welches Geräusch ist es?',o:['Alarm','Vogel','Hupe','Glocke'],a:1,sound:[1200,1600,1300,1800]}],
country:[{q:'Was ist die Hauptstadt von Frankreich?',o:['Rom','Paris','Madrid','Berlin'],a:1},{q:'Welches Land hat die Stadt Sydney?',o:['Kanada','Australien','Neuseeland','Südafrika'],a:1},{q:'Durch welches Land fließt der Nil hauptsächlich?',o:['Ägypten','Marokko','Algerien','Tunesien'],a:0},{q:'Was ist die Hauptstadt von Italien?',o:['Mailand','Venedig','Rom','Neapel'],a:2}],
footballquiz:[{q:'Wie viele Spieler einer Mannschaft stehen beim Fußball auf dem Feld?',o:['9','10','11','12'],a:2},{q:'Wie lange dauert ein normales Fußballspiel ohne Verlängerung?',o:['80 Minuten','90 Minuten','100 Minuten','120 Minuten'],a:1},{q:'Was bekommt ein Spieler für grobes Foul oft?',o:['Gelbe oder rote Karte','Ecke','Einwurf','Elfmeter für sich'],a:0},{q:'Von wo wird ein Elfmeter geschossen?',o:['5 Meter','9 Meter','11 Meter','16 Meter'],a:2}],
filmquiz:[{q:'Wer spielt oft den Zauberlehrling mit Blitznarbe?',o:['Harry Potter','Frodo','Luke','Shrek'],a:0},{q:'Welcher Film spielt auf einem sinkenden Schiff?',o:['Avatar','Titanic','Rocky','Cars'],a:1},{q:'Welche Farbe hat Shrek?',o:['Blau','Grün','Rot','Gelb'],a:1},{q:'Wer ist der Cowboy in Toy Story?',o:['Buzz','Woody','Rex','Slinky'],a:1}]};
export const QUIZ_TYPES=['quiz',...Object.keys(QUIZ_SETS)];
export function gameRandom(max){const a=new Uint32Array(1);crypto.getRandomValues(a);return a[0]%max}
function gameShuffle(a){a=[...a];for(let i=a.length-1;i>0;i--){const j=gameRandom(i+1);[a[i],a[j]]=[a[j],a[i]]}return a}
function gameNorm(t){return String(t||'').trim().toLowerCase().replace(/ä/g,'ae').replace(/ö/g,'oe').replace(/ü/g,'ue').replace(/ß/g,'ss').replace(/[^a-z0-9]/g,'')}
export function gamePlayer(u,i){return {seat:String(u.seat??u.id),user_id:u.user_id??u.id??null,username:u.username??null,display_name:u.display_name,is_ai:!!u.is_ai,color:['rot','blau','grün','gelb'][i%4]}}
function parseGameState(row){try{return JSON.parse(row.state)}catch(e){return {players:[],scores:{}}}}
function ludoMovable(st,idx,dice){
 const p=st.players[idx];if(!p)return[];const out=[];
 (st.tokens[p.seat]||[]).forEach((pos,t)=>{if(pos===-1){if(dice===6)out.push(t)}else if(pos<43&&pos+dice<=43)out.push(t)});
 return out;
}
export function gameInit(st){
 st.scores=st.scores||{};st.winner_seat=null;st.message='Spiel läuft';st.round=1;st.turn=0;st.game_over=false;st.bot_last={};st.taps_scored=false;delete st.discard_pile;delete st.seen;delete st.wrong_cells;delete st.passes;
 const ids=st.players.map(p=>p.seat);
 if(st.type==='ludo'){st.tokens={};st.players.forEach(p=>st.tokens[p.seat]=[-1,-1,-1,-1]);st.phase='roll';st.dice=null;st.movable=[];st.message=st.players[0].display_name||st.players[0].username}
 if(st.type==='wheel'){st.result=null;st.spins=0}
 if(QUIZ_TYPES.includes(st.type)){const set=st.type==='quiz'?QUIZ:QUIZ_SETS[st.type];st.q_index=gameRandom(set.length);st.question=set[st.q_index];st.answers={};st.revealed=false}
 if(st.type==='vote'){st.options=['❤️ Herz','🔥 Feuer','✨ Sterne','🎉 Party'];st.votes={}}
 if(st.type==='heart'||st.type==='countdown'||st.type==='battlepoints'){st.taps={};st.ends_at=new Date(Date.now()+(st.type==='heart'?30000:st.type==='battlepoints'?30000:15000)).toISOString();if(st.type==='battlepoints')st.teams=Object.fromEntries(ids.map((id,i)=>[id,i%2]))}
 if(st.type==='dice'){st.rolls={};st.revealed=false}
 if(st.type==='rps'){st.choices={};st.revealed=false}
 if(st.type==='guess'){st.secret=1+gameRandom(100);st.guesses=[]}
 if(st.type==='bingo'){st.cards={};ids.forEach(id=>{st.cards[id]=gameShuffle(Array.from({length:75},(_,i)=>i+1)).slice(0,25)});st.drawn=[];st.message='Host zieht Zahlen – Reihe voll? Bingo rufen!'}
 if(st.type==='memory'){const icons=['🔥','❤️','⭐','🎲','🍀','🎵','🚀','🐶'];st.board=gameShuffle([...icons,...icons]);st.flipped=[];st.matched=[];st.seen={};st.message='Zwei Karten aufdecken'}
 if(st.type==='reaction'){st.go_at=new Date(Date.now()+2000+gameRandom(4000)).toISOString();st.times={};st.revealed=false;st.message='Warte auf GO …'}
 if(st.type==='word'){const words=['FLIVANTO','CAMERA','FREUNDSCHAFT','LIVESTREAM','SCHMETTERLING','ABENTEUER'];st.secret=words[gameRandom(words.length)];st.scrambled=gameShuffle(st.secret.split('')).join('');st.guesses=[];st.message='Bringe die Buchstaben in die richtige Reihenfolge'}
 if(st.type==='hangman'){const words=['FLIVANTO','FREUNDSCHAFT','ABENTEUER','SCHMETTERLING','LIVESTREAM','GLUECK'];st.secret=words[gameRandom(words.length)];st.guessed=[];st.wrong=0;st.message='Rate Buchstaben, 8 Fehler sind erlaubt'}
 if(st.type==='citycountry'){st.letter='ABCDEFGHIJKLMNOPRSTW'[gameRandom(19)];st.categories=['Stadt','Land','Fluss','Tier','Beruf'];st.answers={};st.revealed=false;st.message='Alles mit '+st.letter}
 if(st.type==='tictactoe'){st.board=Array(9).fill('');st.message='X beginnt'}
 if(st.type==='connect4'){st.board=Array(42).fill('');st.message='Rot beginnt'}
 if(st.type==='battleship'){st.ships={};st.shots={};ids.forEach(id=>{const cells=new Set();while(cells.size<8)cells.add(gameRandom(64));st.ships[id]=[...cells];st.shots[id]=[]});st.message='Triff alle 8 Schiffsfelder des Gegners'}
 if(st.type==='card'){st.current=2+gameRandom(13);st.streaks={};st.last=null;st.message='Ist die nächste Karte höher oder tiefer?'}
 if(st.type==='coin'){st.choices={};st.revealed=false;st.result=null;st.message='Kopf oder Zahl?'}
 if(st.type==='slot'){st.symbols=['🍒','🔥','⭐','💎','🍀','🎲'];st.result=['❔','❔','❔'];st.spins={};st.message='Nur Punkte, kein Echtgeld'}
 if(st.type==='typing'){const phrases=['Flivanto macht Spaß','Wir spielen zusammen live','Schnell tippen gewinnt','Gute Laune im Live'];st.phrase=phrases[gameRandom(phrases.length)];st.started_at=Date.now();st.submissions={};st.message='Tippe den Satz genau ab'}
 if(st.type==='color'){const cols=[['Rot','#ef4444'],['Blau','#3b82f6'],['Grün','#22c55e'],['Gelb','#eab308'],['Lila','#a855f7']];const a=cols[gameRandom(cols.length)];let b=cols[gameRandom(cols.length)];if(b[0]===a[0])b=cols[(cols.indexOf(b)+1)%cols.length];st.word=a[0];st.ink=b[1];st.ink_name=b[0];st.options=gameShuffle(cols.map(c=>c[0]));st.answers={};st.revealed=false;st.message='Welche Farbe hat die Schrift?'}
 if(st.type==='chess'){st.board=Array(64).fill('');const back=['R','N','B','Q','K','B','N','R'];back.forEach((p,i)=>{st.board[i]='b'+p;st.board[8+i]='bP';st.board[48+i]='wP';st.board[56+i]='w'+p});st.message='Weiß beginnt · vereinfacht ohne Schach-Regeln wie Rochade'}
 if(st.type==='checkers'){st.board=Array(64).fill('');for(let r=0;r<8;r++)for(let c=0;c<8;c++){if((r+c)%2===1&&r<3)st.board[r*8+c]='b';if((r+c)%2===1&&r>4)st.board[r*8+c]='w'}st.message='Weiß beginnt'}
 if(st.type==='mill'){st.board=Array(24).fill('');st.placed={};ids.forEach(id=>st.placed[id]=0);st.phase='place';st.message='Abwechselnd 9 Steine setzen'}
 if(st.type==='kniffel'){st.dice=[1,1,1,1,1];st.kept=[false,false,false,false,false];st.rolls_left=3;st.scorecards={};ids.forEach(id=>st.scorecards[id]={});st.message='Bis zu 3-mal würfeln, dann Kategorie wählen'}
 if(st.type==='maumau'){const suits=['♠','♥','♦','♣'],ranks=['7','8','9','10','B','D','K','A'];let deck=gameShuffle(suits.flatMap(s=>ranks.map(r=>({s,r}))));st.hands={};ids.forEach(id=>st.hands[id]=deck.splice(0,5));st.discard=deck.pop();st.deck=deck;st.discard_pile=[st.discard];st.draw_penalty=0;st.wish=null;st.message='Passende Farbe oder Zahl legen'}
 if(st.type==='stack'){const cols=['Rot','Blau','Grün','Gelb'];let deck=[];cols.forEach(c=>{for(let n=0;n<=9;n++)deck.push({c,n:String(n)});deck.push({c,n:'Aussetzen'},{c,n:'Richtung'},{c,n:'+2'})});deck.push({c:'Wild',n:'Farbwahl'},{c:'Wild',n:'+4'});deck=gameShuffle(deck);st.hands={};ids.forEach(id=>st.hands[id]=deck.splice(0,7));st.discard=deck.find(x=>x.c!=='Wild')||deck[0];deck=deck.filter(x=>x!==st.discard);st.deck=deck;st.discard_pile=[st.discard];st.draw_penalty=0;st.direction=1;st.wish=null;st.message='Flivanto-Stapel: Farbe oder Zahl passen'}
 if(st.type==='domino'){let tiles=[];for(let a=0;a<=6;a++)for(let b=a;b<=6;b++)tiles.push([a,b]);tiles=gameShuffle(tiles);st.hands={};ids.forEach(id=>st.hands[id]=tiles.splice(0,7));st.chain=[tiles.pop()];st.deck=tiles;st.passes=0;st.message='Passenden Stein links oder rechts anlegen'}
 if(st.type==='sudoku'){const base=[1,2,3,4,5,6,7,8,9];const shift=gameRandom(9);st.solution=Array.from({length:81},(_,i)=>{const r=Math.floor(i/9),c=i%9;return base[(c+3*(r%3)+Math.floor(r/3)+shift)%9]});const blanks=new Set();while(blanks.size<36)blanks.add(gameRandom(81));st.puzzle=st.solution.map((v,i)=>blanks.has(i)?0:v);st.filled={};st.mistakes={};st.wrong_cells={};st.message='Gemeinsames Sudoku – richtige Zahl gibt Punkte'}
 if(st.type==='crossword'){const all=[{clue:'Hauptstadt von Deutschland',answer:'BERLIN'},{clue:'Tier mit Rüssel',answer:'ELEFANT'},{clue:'Farbe des Himmels',answer:'BLAU'},{clue:'Gerät zum Telefonieren',answer:'HANDY'},{clue:'Jahreszeit mit Schnee',answer:'WINTER'}];st.clues=gameShuffle(all).slice(0,4);st.solved={};st.message='Löse die Hinweise'}
 if(st.type==='billiard'){st.balls=[{x:70,y:50,n:1,pocket:false},{x:76,y:44,n:2,pocket:false},{x:76,y:56,n:3,pocket:false},{x:82,y:50,n:8,pocket:false}];st.cue={x:20,y:50};st.shots={};st.message='Winkel und Kraft wählen, Kugel versenken'}
 if(st.type==='bowling'){st.pins=Array(10).fill(true);st.throws={};st.message='Zielen und werfen – 5 Würfe pro Spieler'}
 if(st.type==='darts'){st.throws={};st.last=null;st.message='Zielpunkt wählen – Mitte gibt 50 Punkte, 5 Würfe'}
 if(st.type==='minigolf'){st.ball={x:10,y:50};st.hole={x:88,y:20+gameRandom(60)};st.strokes={};st.message='Winkel und Kraft – Ball ins Loch'}
 if(st.type==='racing'){st.distance={};st.lanes={};ids.forEach(id=>{st.distance[id]=0;st.lanes[id]=1});st.obstacle_lane=gameRandom(3);st.finish=50;st.message='Tippen zum Fahren, Spur wechseln, Hindernis ausweichen'}
 if(st.type==='snake'){st.snakes={};st.dirs={};ids.forEach((id,i)=>{st.snakes[id]=[i*2,10+i*2];st.dirs[id]='right'});st.apple=55;st.message='Richtung wählen – Apfel fressen gibt Punkte'}
 if(st.type==='blocks'){st.boards={};st.pieces={};ids.forEach(id=>{st.boards[id]=Array(160).fill('');st.pieces[id]={x:4,shape:gameRandom(4)}});st.message='Flivanto-Blöcke: bewegen, drehen, fallen lassen'}
 if(st.type==='flappy'){st.birds={};ids.forEach(id=>st.birds[id]={y:50,score:0,alive:true});st.obstacle={x:90,gap:30+gameRandom(40)};st.message='Flammen-Flug: flattern und durch die Lücke'}
 if(st.type==='labyrinth'){st.pos={};ids.forEach((id,i)=>st.pos[id]=i);st.pellets=Array.from({length:100},(_,i)=>i).filter(i=>i%3===0);st.ghosts=[55,66];st.message='Punkte fressen, Geistern ausweichen'}
 if(st.type==='penalty'){st.choices={};st.revealed=false;st.shooter=0;st.message='Schütze und Torwart wählen heimlich eine Ecke'}
 if(st.type==='basketball'){st.throws={};st.last=null;st.message='Winkel und Kraft – 5 Würfe pro Spieler'}
 if(st.type==='fishing'){st.casts={};st.catches={};st.message='Auswerfen, auf Biss warten, rechtzeitig einholen'}
 return st;
}

// Tipp-Spiele: Tipps einmalig in Punkte uebernehmen, damit Rangliste/
// Gewinner-Anzeige nicht 0 Punkte zeigt (Snapshot 54).
function scoreTaps(st){
 if(st.taps_scored||!st.taps)return;st.taps_scored=true;
 Object.entries(st.taps).forEach(([seat,n])=>{st.scores[seat]=(st.scores[seat]||0)+Number(n||0)});
}
function gamePlayCore(st,me,idx,isHost,action,body,awards){
 const fail=(m,c=400)=>({error:{status:c,code:c===404?'action_not_found':c===403?'forbidden':'invalid_move',error:m}});
 const ids=st.players.filter(p=>!p.left).map(p=>p.seat);
 const add=(uid,pts,win)=>{if(pts)st.scores[uid]=(st.scores[uid]||0)+pts;awards.push([uid,pts||0,!!win])};
 const nextTurn=(step=1)=>{const n=st.players.length;st.turn=((st.turn+step)%n+n)%n;let guard=0;while(st.players[st.turn]?.left&&guard++<st.players.length)st.turn=(st.turn+1)%n};
 const winGame=(uid,msg,pts=15)=>{st.winner_seat=uid;st.message=msg;add(uid,pts,true);return {ok:true,status:'ended'}};
 const myTurn=()=>st.turn===idx;
 // Quiz-like
 if(QUIZ_TYPES.includes(st.type)){
  if(action==='answer'){if(st.revealed)return fail('Schon aufgelöst.',409);if(st.answers[me.seat]!==undefined)return fail('Schon geantwortet.',409);st.answers[me.seat]=Math.max(0,Math.min(st.question.o.length-1,Number(body.choice)||0));
   if(Object.keys(st.answers).length>=ids.length){st.revealed=true;st.players.forEach(p=>{if(st.answers[p.seat]===st.question.a)add(p.seat,10)});st.message='Aufgelöst'}return {ok:true}}
  if(action==='next'){if(!isHost)return fail('Nur Host.',403);if(!st.revealed){st.revealed=true;st.players.forEach(p=>{if(st.answers[p.seat]===st.question.a)add(p.seat,10)});return {ok:true}}
   const set=st.type==='quiz'?QUIZ:QUIZ_SETS[st.type];st.round++;st.q_index=(st.q_index+1+gameRandom(set.length-1))%set.length;st.question=set[st.q_index];st.answers={};st.revealed=false;st.message='Neue Frage';return {ok:true}}
 }
 if(st.type==='bingo'){
  if(action==='draw'){if(!isHost)return fail('Nur Host zieht.',403);if(st.drawn.length>=75){st.message='🎱 Alle Zahlen gezogen – kein Bingo';return {ok:true,status:'ended'}}let n;do{n=1+gameRandom(75)}while(st.drawn.includes(n));st.drawn.push(n);st.message='🎱 Zahl '+n;return {ok:true,number:n}}
  if(action==='claim'){const card=st.cards[me.seat]||[],marked=card.map(n=>st.drawn.includes(n));let bingo=false;
   for(let r=0;r<5;r++)if([0,1,2,3,4].every(c=>marked[r*5+c]))bingo=true;
   for(let c=0;c<5;c++)if([0,1,2,3,4].every(r=>marked[r*5+c]))bingo=true;
   if([0,6,12,18,24].every(i=>marked[i])||[4,8,12,16,20].every(i=>marked[i]))bingo=true;
   if(!bingo)return fail('Noch keine volle Reihe.',409);return winGame(me.seat,'🏆 BINGO! '+(me.display_name||me.username),20)}
 }
 if(st.type==='memory'&&action==='flip'){
  if(!myTurn())return fail('Nicht dein Zug.',409);const i=Number(body.cell);
  if(!(i>=0&&i<16)||st.matched.includes(i)||st.flipped.includes(i))return fail('Karte geht nicht.',409);
  st.flipped.push(i);st.seen=st.seen||{};st.seen[i]=st.board[i];
  if(st.flipped.length===2){const [a,b]=st.flipped;
   if(st.board[a]===st.board[b]){st.matched.push(a,b);add(me.seat,5);st.message='✅ Paar gefunden!';if(st.matched.length===16){const best=Object.entries(st.scores).sort((x,y)=>y[1]-x[1])[0];return winGame(best[0],'🏆 Memory beendet',10)}}
   else{st.message='❌ Kein Paar';nextTurn()}
   st.flipped=[]}
  return {ok:true};
 }
 if(st.type==='reaction'){
  if(action==='tap'){if(st.times[me.seat]!==undefined)return fail('Schon getippt.',409);const ms=me.is_ai&&Number.isFinite(Number(body.ms))?Math.max(120,Math.min(10000,Number(body.ms))):Date.now()-Date.parse(st.go_at);st.times[me.seat]=ms;
   if(Object.keys(st.times).length>=ids.length){st.revealed=true;const valid=Object.entries(st.times).filter(([,v])=>v>=0).sort((a,b)=>a[1]-b[1]);if(valid[0]){add(valid[0][0],10,true);st.winner_seat=valid[0][0];st.message='⚡ Schnellste Reaktion: '+valid[0][1]+' ms'}else st.message='Alle zu früh!'}return {ok:true}}
  if(action==='next'){if(!isHost)return fail('Nur Host.',403);st.round++;st.go_at=new Date(Date.now()+2000+gameRandom(4000)).toISOString();st.times={};st.revealed=false;st.message='Warte auf GO …';return {ok:true}}
 }
 if(st.type==='word'&&action==='guess'){
  // Snapshot 52: Rateversuch wird allen gezeigt - verbotener Text
  // wird nicht gespeichert/angezeigt; Liste bleibt begrenzt.
  if(classifyText(String(body.text||''),'chat').action!=='allow')return fail('🚫 Blockiert: Dieser Text ist in Flivanto verboten.',403);
  if(st.guesses.length>=200)return fail('Zu viele Rateversuche.',409);
  const g=gameNorm(body.text);st.guesses.push({name:me.display_name||me.username,text:String(body.text||'').slice(0,40)});
  if(g===gameNorm(st.secret))return winGame(me.seat,'🏆 Wort erraten: '+st.secret,15);
  st.message='Nicht richtig – weiter raten';return {ok:true};
 }
 if(st.type==='hangman'&&action==='guess'){
  const letter=String(body.text||'').trim().toUpperCase().slice(0,1);if(!/[A-ZÄÖÜ]/.test(letter))return fail('Ein Buchstabe.');
  if(st.guessed.includes(letter))return fail('Buchstabe war schon.',409);st.guessed.push(letter);
  if(!st.secret.includes(letter)){st.wrong++;if(st.wrong>=8){st.message='💀 Verloren – Wort war '+st.secret;return {ok:true,status:'ended'}}}
  else add(me.seat,2);
  if(st.secret.split('').every(c=>st.guessed.includes(c)))return winGame(me.seat,'🏆 Wort gelöst: '+st.secret,10);
  st.message='Buchstabe '+letter+' · Fehler '+st.wrong+'/8';return {ok:true};
 }
 if(st.type==='citycountry'){
  if(action==='submit'){if(st.revealed)return fail('Schon aufgelöst.',409);const ans=Array.isArray(body.answers)?body.answers:[];
   // Snapshot 52: Antworten werden nach Aufloesung allen gezeigt.
   if(ans.some(a=>classifyText(String(a||''),'chat').action!=='allow'))return fail('🚫 Blockiert: Eine Antwort enthält verbotene Inhalte.',403);st.answers[me.seat]=st.categories.map((_,i)=>String(ans[i]||'').trim().slice(0,40));st.message='Antworten abgegeben: '+Object.keys(st.answers).length+'/'+ids.length;return {ok:true}}
  if(action==='next'){if(!isHost)return fail('Nur Host.',403);
   if(!st.revealed){st.revealed=true;st.categories.forEach((_,ci)=>{const vals={};Object.entries(st.answers).forEach(([uid,ans])=>{const v=gameNorm(ans[ci]);if(v&&gameNorm(ans[ci]).startsWith(gameNorm(st.letter)))vals[v]=(vals[v]||0)+1});
    Object.entries(st.answers).forEach(([uid,ans])=>{const v=gameNorm(ans[ci]);if(v&&v.startsWith(gameNorm(st.letter)))add(uid,vals[v]===1?10:5)})});st.message='Aufgelöst – Punkte vergeben';return {ok:true}}
   st.round++;st.letter='ABCDEFGHIJKLMNOPRSTW'[gameRandom(19)];st.answers={};st.revealed=false;st.message='Alles mit '+st.letter;return {ok:true}}
 }
 if(st.type==='tictactoe'&&action==='move'){
  if(!myTurn())return fail('Nicht dein Zug.',409);const i=Number(body.cell);if(!(i>=0&&i<9)||st.board[i])return fail('Feld belegt.',409);
  const mark=idx===0?'X':'O';st.board[i]=mark;const lines=[[0,1,2],[3,4,5],[6,7,8],[0,3,6],[1,4,7],[2,5,8],[0,4,8],[2,4,6]];
  if(lines.some(l=>l.every(x=>st.board[x]===mark)))return winGame(me.seat,'🏆 '+mark+' gewinnt!',15);
  if(st.board.every(Boolean)){st.message='Unentschieden';return {ok:true,status:'ended'}}nextTurn();return {ok:true};
 }
 if(st.type==='connect4'&&action==='move'){
  if(!myTurn())return fail('Nicht dein Zug.',409);const c=Number(body.column);if(!(c>=0&&c<7))return fail('Spalte 1–7.');
  let row=-1;for(let r=5;r>=0;r--)if(!st.board[r*7+c]){row=r;break}if(row<0)return fail('Spalte voll.',409);
  const mark=idx===0?'🔴':'🟡';st.board[row*7+c]=mark;
  const dirs=[[1,0],[0,1],[1,1],[1,-1]];let won=false;
  for(const [dc,dr] of dirs)for(let k=-3;k<=0;k++){let ok=true;for(let j=0;j<4;j++){const cc=c+dc*(k+j),rr=row+dr*(k+j);if(cc<0||cc>6||rr<0||rr>5||st.board[rr*7+cc]!==mark)ok=false}if(ok)won=true}
  if(won)return winGame(me.seat,'🏆 Vier gewinnt!',20);
  if(st.board.every(Boolean)){st.message='Unentschieden';return {ok:true,status:'ended'}}nextTurn();return {ok:true};
 }
 if(st.type==='battleship'&&action==='move'){
  if(!myTurn())return fail('Nicht dein Zug.',409);const cell=Number(body.cell);if(!(cell>=0&&cell<64))return fail('Feld wählen.');
  const opp=st.players[1-idx];if(!opp)return fail('Gegner fehlt.',409);
  if(st.shots[me.seat].some(s=>s.cell===cell))return fail('Schon geschossen.',409);
  const hit=st.ships[opp.seat].includes(cell);st.shots[me.seat].push({cell,hit});
  if(hit){add(me.seat,3);st.message='💥 Treffer! Nochmal schießen';
   if(st.ships[opp.seat].every(c=>st.shots[me.seat].some(s=>s.cell===c&&s.hit)))return winGame(me.seat,'🏆 Alle Schiffe versenkt!',25)}
  else{st.message='🌊 Wasser';nextTurn()}return {ok:true,hit};
 }
 if(st.type==='card'&&action==='choose'){
  const guess=String(body.choice||'');if(!['higher','lower'].includes(guess))return fail('Höher oder tiefer wählen.');
  let next=2+gameRandom(13);if(next===st.current)next=next===14?13:next+1;
  const correct=(guess==='higher'&&next>st.current)||(guess==='lower'&&next<st.current);
  st.last={from:st.current,to:next,correct,name:me.display_name||me.username};st.current=next;
  if(correct){st.streaks[me.seat]=(st.streaks[me.seat]||0)+1;add(me.seat,3);st.message='✅ Richtig! Serie '+st.streaks[me.seat]}else{st.streaks[me.seat]=0;st.message='❌ Falsch – neue Karte '+next}
  return {ok:true,correct};
 }
 if(st.type==='coin'){
  if(action==='choose'){if(st.revealed)return fail('Schon aufgelöst.',409);const c=String(body.choice||'');if(!['kopf','zahl'].includes(c))return fail('Kopf oder Zahl.');st.choices[me.seat]=c;
   if(Object.keys(st.choices).length>=ids.length){st.revealed=true;st.result=gameRandom(2)?'kopf':'zahl';st.players.forEach(p=>{if(st.choices[p.seat]===st.result)add(p.seat,5)});st.message='🪙 Ergebnis: '+st.result}return {ok:true}}
  if(action==='next'){if(!isHost)return fail('Nur Host.',403);st.round++;st.choices={};st.revealed=false;st.result=null;st.message='Kopf oder Zahl?';return {ok:true}}
 }
 if(st.type==='slot'&&action==='spin'){
  st.result=[0,1,2].map(()=>st.symbols[gameRandom(st.symbols.length)]);st.spins[me.seat]=(st.spins[me.seat]||0)+1;
  let pts=0;if(st.result[0]===st.result[1]&&st.result[1]===st.result[2])pts=25;else if(st.result[0]===st.result[1]||st.result[1]===st.result[2]||st.result[0]===st.result[2])pts=5;
  if(pts)add(me.seat,pts);st.message='🎰 '+st.result.join(' ')+(pts?' +'+pts+' Punkte':' – kein Treffer');return {ok:true,points:pts};
 }
 if(st.type==='typing'&&action==='submit'){
  if(st.submissions[me.seat])return fail('Schon abgegeben.',409);
  if(gameNorm(body.text)!==gameNorm(st.phrase))return fail('Satz stimmt noch nicht genau.',409);
  const ms=Date.now()-st.started_at;st.submissions[me.seat]=ms;
  if(Object.keys(st.submissions).length===1){add(me.seat,15,true);st.winner_seat=me.seat;st.message='⌨️ Schnellster: '+(me.display_name||me.username)+' in '+(ms/1000).toFixed(1)+' s'}
  else add(me.seat,5);
  return {ok:true,ms};
 }
 if(st.type==='color'){
  if(action==='answer'){if(st.revealed)return fail('Schon aufgelöst.',409);if(st.answers[me.seat]!==undefined)return fail('Schon geantwortet.',409);st.answers[me.seat]=st.options[Number(body.choice)]||'';
   if(Object.keys(st.answers).length>=ids.length){st.revealed=true;st.players.forEach(p=>{if(st.answers[p.seat]===st.ink_name)add(p.seat,10)});st.message='Schriftfarbe war '+st.ink_name}return {ok:true}}
  if(action==='next'){if(!isHost)return fail('Nur Host.',403);const cols=[['Rot','#ef4444'],['Blau','#3b82f6'],['Grün','#22c55e'],['Gelb','#eab308'],['Lila','#a855f7']];const a=cols[gameRandom(5)];let b=cols[gameRandom(5)];if(b[0]===a[0])b=cols[(cols.indexOf(b)+1)%5];st.word=a[0];st.ink=b[1];st.ink_name=b[0];st.options=gameShuffle(cols.map(c=>c[0]));st.answers={};st.revealed=false;st.round++;st.message='Welche Farbe hat die Schrift?';return {ok:true}}
 }
 if(st.type==='battlepoints'&&action==='tap'){
  if(Date.now()>Date.parse(st.ends_at)){const team=[0,0];Object.entries(st.taps).forEach(([uid,n])=>team[st.teams[uid]]+=n);const winTeam=team[0]===team[1]?-1:team[0]>team[1]?0:1;
   st.message='⚔️ Team Rot '+team[0]+' : '+team[1]+' Team Blau';scoreTaps(st);if(winTeam>=0)st.players.forEach(p=>{if(st.teams[p.seat]===winTeam)add(p.seat,10,true)});return {ok:true,status:'ended'}}
  st.taps[me.seat]=(st.taps[me.seat]||0)+1;return {ok:true,taps:st.taps[me.seat]};
 }
 // Schach / Dame / Mühle
 if(st.type==='chess'&&action==='move'){
  if(!myTurn())return fail('Nicht dein Zug.',409);const from=Number(body.from),to=Number(body.to);
  if(!(from>=0&&from<64&&to>=0&&to<64))return fail('Felder wählen.');
  const piece=st.board[from],color=idx===0?'w':'b';if(!piece||piece[0]!==color)return fail('Eigene Figur wählen.',409);
  const target=st.board[to];if(target&&target[0]===color)return fail('Eigenes Feld.',409);
  const fr=Math.floor(from/8),fc=from%8,tr=Math.floor(to/8),tc=to%8,dr=tr-fr,dc=tc-fc,type=piece[1];
  const clear=()=>{const sr=Math.sign(dr),sc=Math.sign(dc);let r=fr+sr,c=fc+sc;while(r!==tr||c!==tc){if(st.board[r*8+c])return false;r+=sr;c+=sc}return true};
  let ok=false;
  if(type==='P'){const dir=color==='w'?-1:1,start=color==='w'?6:1;ok=(dc===0&&dr===dir&&!target)||(dc===0&&dr===2*dir&&fr===start&&!target&&!st.board[(fr+dir)*8+fc])||(Math.abs(dc)===1&&dr===dir&&!!target)}
  if(type==='N')ok=(Math.abs(dr)===2&&Math.abs(dc)===1)||(Math.abs(dr)===1&&Math.abs(dc)===2);
  if(type==='B')ok=Math.abs(dr)===Math.abs(dc)&&dr!==0&&clear();
  if(type==='R')ok=(dr===0||dc===0)&&(dr||dc)&&clear();
  if(type==='Q')ok=((Math.abs(dr)===Math.abs(dc))||dr===0||dc===0)&&(dr||dc)&&clear();
  if(type==='K')ok=Math.max(Math.abs(dr),Math.abs(dc))===1;
  if(!ok)return fail('Zug geht so nicht (vereinfachte Regeln).',409);
  st.board[to]=type==='P'&&(tr===0||tr===7)?color+'Q':piece;st.board[from]='';
  if(target&&target[1]==='K')return winGame(me.seat,'🏆 König geschlagen – Schach gewonnen!',25);
  if(target)add(me.seat,2);nextTurn();st.message=(idx===0?'Schwarz':'Weiß')+' ist am Zug';return {ok:true};
 }
 if(st.type==='checkers'&&action==='move'){
  if(!myTurn())return fail('Nicht dein Zug.',409);const from=Number(body.from),to=Number(body.to);
  const piece=st.board[from],color=idx===0?'w':'b';if(!piece||piece.toLowerCase()!==color)return fail('Eigenen Stein wählen.',409);
  if(st.board[to])return fail('Feld belegt.',409);
  const fr=Math.floor(from/8),fc=from%8,tr=Math.floor(to/8),tc=to%8,dr=tr-fr,dc=tc-fc,king=piece===piece.toUpperCase();
  let captured=false;
  if(Math.abs(dr)===1&&Math.abs(dc)===1&&(king||dr===(color==='w'?-1:1))){}
  else if(Math.abs(dr)===2&&Math.abs(dc)===2){const mid=((fr+tr)/2)*8+(fc+tc)/2;const mp=st.board[mid];if(!mp||mp.toLowerCase()===color)return fail('Kein Stein zum Schlagen.',409);st.board[mid]='';captured=true;add(me.seat,3)}
  else return fail('Diagonal ziehen oder schlagen.',409);
  st.board[to]=(tr===0||tr===7)?color.toUpperCase():piece;st.board[from]='';
  const opp=st.players[1-idx];if(!st.board.some(p=>p&&p.toLowerCase()===(idx===0?'b':'w')))return winGame(me.seat,'🏆 Dame gewonnen!',25);
  if(!captured)nextTurn();else st.message='💥 Geschlagen – nochmal ziehen';
  return {ok:true};
 }
 if(st.type==='mill'){
  const adj=[[1,9],[0,2,4],[1,14],[4,10],[1,3,5,7],[4,13],[7,11],[4,6,8],[7,12],[0,10,21],[3,9,11,18],[6,10,15],[8,13,17],[5,12,14,20],[2,13,23],[11,16],[15,17,19],[12,16],[10,19,21],[16,18,20,22],[13,19],[9,18,22],[19,21,23],[14,22]];
  const mills=[[0,1,2],[3,4,5],[6,7,8],[9,10,11],[12,13,14],[15,16,17],[18,19,20],[21,22,23],[0,9,21],[3,10,18],[6,11,15],[1,4,7],[16,19,22],[8,12,17],[5,13,20],[2,14,23]];
  const color=idx===0?'w':'b';
  if(action==='remove'){if(st.phase!=='remove'||!myTurn())return fail('Gerade nichts zu entfernen.',409);const cell=Number(body.cell);
   if(st.board[cell]!==(color==='w'?'b':'w'))return fail('Gegnerstein wählen.',409);st.board[cell]='';add(me.seat,5);st.phase=st.players.every(p=>(st.placed[p.seat]||0)>=9)?'move':'place';nextTurn();
   const oppCount=st.board.filter(x=>x===(color==='w'?'b':'w')).length;
   if(st.players.every(p=>(st.placed[p.seat]||0)>=9)&&oppCount<3)return winGame(me.seat,'🏆 Mühle gewonnen!',25);
   st.message='Stein entfernt';return {ok:true}}
  if(action==='move'){if(!myTurn())return fail('Nicht dein Zug.',409);const to=Number(body.to),from=body.from===undefined?null:Number(body.from);
   if(st.phase==='place'){if(!(to>=0&&to<24)||st.board[to])return fail('Freien Punkt wählen.',409);st.board[to]=color;st.placed[me.seat]++}
   else if(st.phase==='move'){if(from===null||st.board[from]!==color||st.board[to]||!adj[from]?.includes(to))return fail('Eigenen Stein auf Nachbarpunkt ziehen.',409);st.board[from]='';st.board[to]=color}
   else return fail('Erst gegnerischen Stein entfernen.',409);
   if(mills.some(m=>m.includes(to)&&m.every(i=>st.board[i]===color))){st.phase='remove';st.message='◎ Mühle! Entferne einen Gegnerstein';return {ok:true}}
   if(st.players.every(p=>(st.placed[p.seat]||0)>=9))st.phase='move';
   nextTurn();st.message=st.phase==='place'?'Stein setzen':'Stein ziehen';return {ok:true}}
 }
 if(st.type==='kniffel'){
  if(!myTurn())return fail('Nicht dein Zug.',409);
  if(action==='roll'){if(st.rolls_left<=0)return fail('Keine Würfe mehr – Kategorie wählen.',409);
   const keep=Array.isArray(body.kept)?body.kept:st.kept;st.kept=keep.map(Boolean);
   st.dice=st.dice.map((d,i)=>st.kept[i]&&st.rolls_left<3?d:1+gameRandom(6));st.rolls_left--;st.message='🎲 '+st.dice.join(' ')+' · Würfe übrig '+st.rolls_left;return {ok:true,dice:st.dice}}
  if(action==='score'){if(st.rolls_left===3)return fail('Erst würfeln.',409);const cat=String(body.category||'');
   const cats=['Einer','Zweier','Dreier','Vierer','Fünfer','Sechser','Dreierpasch','Viererpasch','Full House','Kleine Straße','Große Straße','Kniffel','Chance'];
   if(!cats.includes(cat))return fail('Kategorie wählen.');
   if(st.scorecards[me.seat][cat]!==undefined)return fail('Kategorie schon benutzt.',409);
   const counts=[0,0,0,0,0,0,0];st.dice.forEach(d=>counts[d]++);const sum=st.dice.reduce((a,b)=>a+b,0);let pts=0;
   const num=cats.indexOf(cat)+1;
   if(num>=1&&num<=6)pts=counts[num]*num;
   else if(cat==='Dreierpasch')pts=counts.some(c=>c>=3)?sum:0;
   else if(cat==='Viererpasch')pts=counts.some(c=>c>=4)?sum:0;
   else if(cat==='Full House')pts=counts.includes(3)&&counts.includes(2)?25:0;
   else if(cat==='Kleine Straße'){const u=[...new Set(st.dice)].sort().join('');pts=['1234','2345','3456'].some(x=>u.includes(x))?30:0}
   else if(cat==='Große Straße'){const u=[...new Set(st.dice)].sort().join('');pts=(u==='12345'||u==='23456')?40:0}
   else if(cat==='Kniffel')pts=counts.includes(5)?50:0;
   else if(cat==='Chance')pts=sum;
   st.scorecards[me.seat][cat]=pts;st.scores[me.seat]=Object.values(st.scorecards[me.seat]).reduce((a,b)=>a+b,0);
   st.dice=[1,1,1,1,1];st.kept=[false,false,false,false,false];st.rolls_left=3;nextTurn();
   if(st.players.every(p=>Object.keys(st.scorecards[p.seat]).length>=13)){const best=Object.entries(st.scores).sort((a,b)=>b[1]-a[1])[0];return winGame(best[0],'🏆 Kniffel beendet',15)}
   st.message=cat+': '+pts+' Punkte';return {ok:true,points:pts}}
 }
 if(st.type==='maumau'||st.type==='stack'){
  if(!myTurn())return fail('Nicht dein Zug.',409);
  const hand=st.hands[me.seat];
  if(action==='draw'){const n=st.draw_penalty||1;let drew=0;
   for(let i=0;i<n;i++){
    if(!st.deck.length){ // Ablage (bis auf oberste Karte) neu mischen
     const pile=(st.discard_pile&&st.discard_pile.length?st.discard_pile:[st.discard]).filter(c=>c!==st.discard);
     if(pile.length){st.deck=gameShuffle(pile);st.discard_pile=[st.discard]}
    }
    if(!st.deck.length)break;hand.push(st.deck.pop());drew++;
   }
   st.draw_penalty=0;
   if(!drew){ // Alle Karten in Haenden: passen, sonst Endlos-Schleife
    st.passes=(st.passes||0)+1;
    if(st.passes>=st.players.length){const best=st.players.map(p=>[p.seat,(st.hands[p.seat]||[]).length]).sort((a,b)=>a[1]-b[1])[0];return winGame(best[0],'🏆 Keine Karten mehr im Stapel – wenigste Karten gewinnen',15)}
    nextTurn();st.message='Kein Stapel mehr – gepasst';return {ok:true,passed:true}}
   st.passes=0;nextTurn();st.message='Karte gezogen';return {ok:true}}
  if(action==='play'){const i=Number(body.index),card=hand[i];if(!card)return fail('Karte wählen.');
   let ok=false;
   if(st.type==='maumau')ok=card.r==='B'||card.s===(st.wish||st.discard.s)||card.r===st.discard.r;
   else ok=card.c==='Wild'||card.c===(st.wish||st.discard.c)||card.n===st.discard.n;
   if(!ok)return fail('Karte passt nicht.',409);
   hand.splice(i,1);st.discard=card;st.discard_pile=[...(st.discard_pile||[]),card];st.passes=0;st.wish=null;
   if(!hand.length)return winGame(me.seat,'🏆 Keine Karten mehr – gewonnen!',25);
   let step=1;
   if(st.type==='maumau'){
    if(card.r==='B'){const wish=String(body.wish||'♥');st.wish=['♠','♥','♦','♣'].includes(wish)?wish:'♥'}
    if(card.r==='7')st.draw_penalty=2;
    if(card.r==='8'||card.r==='A')step=2;
   }else{
    if(card.c==='Wild')st.wish=['Rot','Blau','Grün','Gelb'].includes(body.wish)?body.wish:'Rot';
    if(card.n==='+2')st.draw_penalty=2;
    if(card.n==='+4')st.draw_penalty=4;
    if(card.n==='Aussetzen')step=2;
    if(card.n==='Richtung')st.direction*=-1;
    step*=st.direction;
   }
   nextTurn(step);st.message='Karte gelegt: '+(card.s?card.s+card.r:card.c+' '+card.n);return {ok:true}}
 }
 if(st.type==='domino'){
  if(!myTurn())return fail('Nicht dein Zug.',409);const hand=st.hands[me.seat];
  if(action==='draw'){if(st.deck.length)hand.push(st.deck.pop());else{st.passes++;if(st.passes>=st.players.length){const best=st.players.map(p=>[p.seat,(st.hands[p.seat]||[]).length]).sort((a,b)=>a[1]-b[1])[0];return winGame(best[0],'🏆 Domino beendet',15)}}
   nextTurn();st.message='Stein gezogen / gepasst';return {ok:true}}
  if(action==='play'){const i=Number(body.index),tile=hand[i],side=body.side==='left'?'left':'right';if(!tile)return fail('Stein wählen.');
   const end=side==='left'?st.chain[0][0]:st.chain[st.chain.length-1][1];
   if(tile[0]!==end&&tile[1]!==end)return fail('Stein passt nicht an diese Seite.',409);
   const oriented=side==='left'?(tile[1]===end?tile:[tile[1],tile[0]]):(tile[0]===end?tile:[tile[1],tile[0]]);
   hand.splice(i,1);if(side==='left')st.chain.unshift(oriented);else st.chain.push(oriented);st.passes=0;
   if(!hand.length)return winGame(me.seat,'🏆 Domino gewonnen!',25);
   nextTurn();st.message='Stein angelegt';return {ok:true}}
 }
 if(st.type==='sudoku'&&action==='move'){
  const cell=Number(body.cell),val=Number(body.value);
  if(!(cell>=0&&cell<81&&val>=1&&val<=9))return fail('Feld und Zahl 1–9 wählen.');
  if(st.puzzle[cell]||st.filled[cell])return fail('Feld ist schon gefüllt.',409);
  if(st.solution[cell]===val){st.filled[cell]=val;add(me.seat,2);st.message='✅ Richtige Zahl';
   if(Object.keys(st.filled).length>=36){const best=Object.entries(st.scores).sort((a,b)=>b[1]-a[1])[0];return winGame(best[0],'🏆 Sudoku gelöst',15)}}
  else{st.mistakes[me.seat]=(st.mistakes[me.seat]||0)+1;st.wrong_cells=st.wrong_cells||{};st.wrong_cells[cell]=[...new Set([...(st.wrong_cells[cell]||[]),val])];st.message='❌ Zahl passt nicht'}
  return {ok:true};
 }
 if(st.type==='crossword'&&action==='submit'){
  const i=Number(body.index);if(!st.clues[i])return fail('Hinweis wählen.');
  if(st.solved[i])return fail('Schon gelöst.',409);
  if(gameNorm(body.text)!==gameNorm(st.clues[i].answer))return fail('Wort stimmt nicht.',409);
  st.solved[i]=me.seat;add(me.seat,10);st.message='✅ '+st.clues[i].answer+' gelöst';
  if(Object.keys(st.solved).length>=st.clues.length){const best=Object.entries(st.scores).sort((a,b)=>b[1]-a[1])[0];return winGame(best[0],'🏆 Kreuzwort beendet',10)}
  return {ok:true};
 }
 // Arcade Multiplayer
 if(st.type==='billiard'&&action==='play'){
  if(!myTurn())return fail('Nicht dein Stoß.',409);
  const angle=Number(body.angle)||0,power=Math.max(10,Math.min(100,Number(body.power)||50));
  const rad=angle*Math.PI/180,dx=Math.cos(rad),dy=Math.sin(rad);
  let hit=null,best=999;
  st.balls.filter(b=>!b.pocket).forEach(b=>{const vx=b.x-st.cue.x,vy=b.y-st.cue.y;const along=vx*dx+vy*dy;const perp=Math.abs(vx*dy-vy*dx);if(along>0&&perp<5&&along<best){best=along;hit=b}});
  let pocket=false;
  if(hit&&power>=best){hit.x+=dx*power*0.7;hit.y+=dy*power*0.7;
   const pockets=[[0,0],[50,0],[100,0],[0,100],[50,100],[100,100]];
   if(pockets.some(([x,y])=>Math.hypot(hit.x-x,hit.y-y)<14)||hit.x<0||hit.x>100||hit.y<0||hit.y>100){hit.pocket=true;pocket=true;add(me.seat,hit.n===8?15:10)}
   hit.x=Math.max(3,Math.min(97,hit.x));hit.y=Math.max(3,Math.min(97,hit.y));st.cue.x=Math.max(3,Math.min(97,hit.x-dx*5));st.cue.y=Math.max(3,Math.min(97,hit.y-dy*5))}
  else{st.cue.x=Math.max(3,Math.min(97,st.cue.x+dx*power*0.6));st.cue.y=Math.max(3,Math.min(97,st.cue.y+dy*power*0.6))}
  st.shots[me.seat]=(st.shots[me.seat]||0)+1;
  if(st.balls.every(b=>b.pocket)){const bestScore=Object.entries(st.scores).sort((a,b)=>b[1]-a[1])[0];return winGame(bestScore[0],'🏆 Billard beendet',10)}
  if(!pocket)nextTurn();st.message=pocket?'🎱 Versenkt! Nochmal stoßen':hit?'Kugel getroffen':'Daneben';return {ok:true,pocket};
 }
 if(st.type==='bowling'&&action==='play'){
  if(!myTurn())return fail('Nicht dein Wurf.',409);
  if((st.throws[me.seat]||0)>=5)return fail('5 Würfe sind vorbei.',409);
  const aim=Math.max(-10,Math.min(10,Number(body.angle)||0)),power=Math.max(10,Math.min(100,Number(body.power)||50));
  const accuracy=Math.max(0,10-Math.abs(aim)-Math.abs(power-75)/8);
  const knocked=Math.max(0,Math.min(10,Math.round(accuracy+gameRandom(3)-1)));
  st.pins=Array.from({length:10},(_,i)=>i>=knocked);st.throws[me.seat]=(st.throws[me.seat]||0)+1;add(me.seat,knocked);
  st.message='🎳 '+knocked+' Pins umgeworfen';
  if(st.players.every(p=>(st.throws[p.seat]||0)>=5)){const best=Object.entries(st.scores).sort((a,b)=>b[1]-a[1])[0];return winGame(best[0],'🏆 Bowling beendet',10)}
  nextTurn();return {ok:true,knocked};
 }
 if(st.type==='darts'&&action==='play'){
  if(!myTurn())return fail('Nicht dein Wurf.',409);
  if((st.throws[me.seat]||0)>=5)return fail('5 Würfe vorbei.',409);
  const x=Math.max(-100,Math.min(100,(Number(body.x)||0)+gameRandom(61)-30)),y=Math.max(-100,Math.min(100,(Number(body.y)||0)+gameRandom(61)-30));// Snapshot 44 (KI6): Streuung, sonst waere Mitte immer 50 Punkte
  const dist=Math.hypot(x,y);const pts=dist<8?50:dist<20?25:dist<40?15:dist<65?10:dist<90?5:0;
  st.last={x,y,pts,name:me.display_name||me.username};st.throws[me.seat]=(st.throws[me.seat]||0)+1;add(me.seat,pts);
  st.message='🎯 '+pts+' Punkte';
  if(st.players.every(p=>(st.throws[p.seat]||0)>=5)){const best=Object.entries(st.scores).sort((a,b)=>b[1]-a[1])[0];return winGame(best[0],'🏆 Darts beendet',10)}
  nextTurn();return {ok:true,points:pts};
 }
 if(st.type==='minigolf'&&action==='play'){
  if(!myTurn())return fail('Nicht dein Schlag.',409);
  const angle=Number(body.angle)||0,power=Math.max(5,Math.min(100,Number(body.power)||50));
  st.ball.x+=Math.cos(angle*Math.PI/180)*power*0.7;st.ball.y+=Math.sin(angle*Math.PI/180)*power*0.7;
  st.ball.x=Math.max(2,Math.min(98,st.ball.x));st.ball.y=Math.max(2,Math.min(98,st.ball.y));
  st.strokes[me.seat]=(st.strokes[me.seat]||0)+1;
  if(Math.hypot(st.ball.x-st.hole.x,st.ball.y-st.hole.y)<6){add(me.seat,20,true);st.winner_seat=me.seat;st.message='⛳ Eingelocht in '+st.strokes[me.seat]+' Schlägen!';return {ok:true,status:'ended'}}
  st.message='⛳ Schlag '+st.strokes[me.seat];nextTurn();return {ok:true};
 }
 if(st.type==='racing'){
  if(action==='steer'){st.lanes[me.seat]=Math.max(0,Math.min(2,Number(body.lane)||0));return {ok:true}}
  if(action==='tap'){if(st.lanes[me.seat]===st.obstacle_lane){st.message='💥 Hindernis getroffen – Spur wechseln!';st.obstacle_lane=gameRandom(3);return {ok:true,crash:true}}
   st.distance[me.seat]=(st.distance[me.seat]||0)+1+gameRandom(3);
   if(st.distance[me.seat]>=st.finish)return winGame(me.seat,'🏎️ Ziel erreicht!',20);
   if(gameRandom(4)===0)st.obstacle_lane=gameRandom(3);
   st.message='🏎️ Rennen läuft';return {ok:true,distance:st.distance[me.seat]}}
 }
 if(st.type==='snake'&&action==='move'){
  const dir=String(body.direction||'');if(!['up','down','left','right'].includes(dir))return fail('Richtung wählen.');
  st.dirs[me.seat]=dir;const snake=st.snakes[me.seat];let head=snake[snake.length-1];let r=Math.floor(head/10),c=head%10;
  if(dir==='up')r=(r+9)%10;if(dir==='down')r=(r+1)%10;if(dir==='left')c=(c+9)%10;if(dir==='right')c=(c+1)%10;
  head=r*10+c;
  if(snake.includes(head)){st.snakes[me.seat]=[head];st.message='🐍 In dich selbst gebissen – Neustart';return {ok:true}}
  snake.push(head);
  if(head===st.apple){add(me.seat,5);const occupied=new Set(Object.values(st.snakes).flat());let apple=gameRandom(100),guard=0;while(occupied.has(apple)&&guard++<100)apple=gameRandom(100);st.apple=apple;st.message='🍎 Apfel gefressen +5'}else snake.shift();
  return {ok:true};
 }
 if(st.type==='blocks'){
  const shapes=[[[0,0],[1,0],[2,0],[3,0]],[[0,0],[1,0],[0,1],[1,1]],[[0,0],[1,0],[2,0],[1,1]],[[0,0],[0,1],[1,1],[2,1]]];
  const piece=st.pieces[me.seat];
  if(action==='move'){piece.x=Math.max(0,Math.min(7,piece.x+(Number(body.dx)||0)));return {ok:true}}
  if(action==='rotate'){piece.shape=(piece.shape+1)%4;return {ok:true}}
  if(action==='drop'){const board=st.boards[me.seat],cells=shapes[piece.shape];
   let baseY=15;cells.forEach(([dx,dy])=>{let y=15;while(y>=0&&board[y*10+piece.x+dx])y--;baseY=Math.min(baseY,y-dy)});
   if(baseY<0){st.message='🧱 Stapel voll – Brett geleert';st.boards[me.seat]=Array(160).fill('');return {ok:true}}
   cells.forEach(([dx,dy])=>board[(baseY+dy)*10+piece.x+dx]='■');
   let lines=0;for(let r=15;r>=0;r--){if(board.slice(r*10,r*10+10).every(Boolean)){board.splice(r*10,10);board.unshift(...Array(10).fill(''));lines++;r++}}
   if(lines)add(me.seat,lines*10);st.pieces[me.seat]={x:4,shape:gameRandom(4)};
   st.message=lines?'🧱 '+lines+' Reihe(n) gelöscht!':'Block gesetzt';return {ok:true,lines}}
 }
 if(st.type==='flappy'){
  if(action==='tap'){const bird=st.birds[me.seat];if(!bird.alive)return fail('Abgestürzt – Host startet neu.',409);bird.y=Math.max(0,bird.y-14);return {ok:true}}
  if(action==='tick'){const nowMs=Date.now();if(nowMs-(st.last_tick||0)<250)return fail('Zu schnell – kurz warten.',429);st.last_tick=nowMs;st.obstacle.x-=8;let scored=false;
   if(st.obstacle.x<10){st.obstacle={x:90,gap:25+gameRandom(50)};scored=true}
   Object.entries(st.birds).forEach(([uid,bird])=>{if(!bird.alive)return;bird.y+=7;
    if(bird.y>100||bird.y<0)bird.alive=false;
    if(st.obstacle.x<25&&st.obstacle.x>5&&Math.abs(bird.y-st.obstacle.gap)>18)bird.alive=false;
    if(scored&&bird.alive){bird.score++;add(uid,2)}});
   if(Object.values(st.birds).every(b=>!b.alive)){const best=Object.entries(st.birds).sort((a,b)=>b[1].score-a[1].score)[0];return winGame(best[0],'🔥 Flammen-Flug beendet',10)}
   st.message='🔥 Fliegen!';return {ok:true}}
  if(action==='next'){if(!isHost)return fail('Nur Host.',403);Object.values(st.birds).forEach(b=>{b.y=50;b.alive=true});st.obstacle={x:90,gap:30+gameRandom(40)};return {ok:true}}
 }
 if(st.type==='labyrinth'&&action==='move'){
  const dir=String(body.direction||'');let pos=st.pos[me.seat],r=Math.floor(pos/10),c=pos%10;
  if(dir==='up')r=Math.max(0,r-1);else if(dir==='down')r=Math.min(9,r+1);else if(dir==='left')c=Math.max(0,c-1);else if(dir==='right')c=Math.min(9,c+1);else return fail('Richtung wählen.');
  pos=r*10+c;st.pos[me.seat]=pos;
  const pi=st.pellets.indexOf(pos);if(pi>=0){st.pellets.splice(pi,1);add(me.seat,1)}
  st.ghosts=st.ghosts.map(g=>{let gr=Math.floor(g/10),gc=g%10;if(gr<r)gr++;else if(gr>r)gr--;else if(gc<c)gc++;else if(gc>c)gc--;return gr*10+gc});
  if(st.ghosts.includes(pos)){st.pos[me.seat]=0;st.message='👾 Geist erwischt dich – zurück zum Start';return {ok:true}}
  if(!st.pellets.length){const best=Object.entries(st.scores).sort((a,b)=>b[1]-a[1])[0];return winGame(best[0],'🏆 Labyrinth leer gefressen',15)}
  st.message='👾 Punkte fressen, Geistern ausweichen';return {ok:true};
 }
 if(st.type==='penalty'){
  if(action==='choose'){if(st.revealed)return fail('Schon aufgelöst.',409);const corner=Number(body.choice);if(!(corner>=0&&corner<6))return fail('Ecke wählen.');
   st.choices[me.seat]=corner;
   const shooter=st.players[st.shooter%st.players.length],keeper=st.players[(st.shooter+1)%st.players.length];
   if(st.choices[shooter.seat]!==undefined&&st.choices[keeper.seat]!==undefined){st.revealed=true;
    if(st.choices[shooter.seat]!==st.choices[keeper.seat]){add(shooter.seat,10);st.message='⚽ TOR!'}else{add(keeper.seat,10);st.message='🧤 Gehalten!'}}
   return {ok:true}}
  if(action==='next'){if(!isHost)return fail('Nur Host.',403);st.round++;st.shooter++;st.choices={};st.revealed=false;st.message='Nächster Elfmeter';return {ok:true}}
 }
 if(st.type==='basketball'&&action==='play'){
  if(!myTurn())return fail('Nicht dein Wurf.',409);
  if((st.throws[me.seat]||0)>=5)return fail('5 Würfe vorbei.',409);
  const angle=Math.max(0,Math.min(90,Number(body.angle)||45)),power=Math.max(10,Math.min(100,Number(body.power)||60));
  const error=Math.abs(angle-52)+Math.abs(power-68)/2+gameRandom(12);
  const pts=error<8?3:error<18?2:error<30?1:0;
  st.last={pts,name:me.display_name||me.username};st.throws[me.seat]=(st.throws[me.seat]||0)+1;add(me.seat,pts);
  st.message=pts?'🏀 Treffer +'+pts:'🏀 Daneben';
  if(st.players.every(p=>(st.throws[p.seat]||0)>=5)){const best=Object.entries(st.scores).sort((a,b)=>b[1]-a[1])[0];return winGame(best[0],'🏆 Basketball beendet',10)}
  nextTurn();return {ok:true,points:pts};
 }
 if(st.type==='fishing'){
  if(action==='cast'){if(st.casts[me.seat])return fail('Schnur ist schon im Wasser.',409);
   st.casts[me.seat]={bite_at:Date.now()+1500+gameRandom(4000),spot:Number(body.spot)||0};st.message='🎣 Ausgeworfen – warte auf den Biss';return {ok:true}}
  if(action==='reel'){const cast=st.casts[me.seat];if(!cast)return fail('Erst auswerfen.',409);
   const diff=Date.now()-cast.bite_at;delete st.casts[me.seat];
   if(diff<0){st.message='🎣 Zu früh eingeholt';return {ok:true,caught:false}}
   if(diff>2500){st.message='🎣 Fisch ist weg';return {ok:true,caught:false}}
   const weight=1+gameRandom(20);st.catches[me.seat]=(st.catches[me.seat]||0)+1;add(me.seat,weight);
   st.message='🐟 Fisch gefangen: '+weight+' kg (+'+weight+' Punkte)';return {ok:true,caught:true,weight}}
 }
 return fail('Spiel-Aktion nicht gefunden.',404);
}


// Altbestand (Live-Spiele vor Snapshot 51): Sitz aus user_id ableiten,
// winner_id -> winner_seat. Idempotent.
export function normalizeState(st) {
  if (!st || typeof st !== 'object') return { players: [], scores: {} };
  st.players = Array.isArray(st.players) ? st.players : [];
  st.players.forEach((p, i) => {
    if (p.seat == null) p.seat = String(p.user_id ?? `seat-${i}`);
    p.seat = String(p.seat);
    if (p.user_id === undefined) p.user_id = null;
    p.is_ai = !!p.is_ai;
  });
  if (st.winner_seat === undefined) st.winner_seat = st.winner_id != null ? String(st.winner_id) : null;
  delete st.winner_id;
  st.scores = st.scores || {};
  st.round = st.round || 1;
  return st;
}
export function parseState(raw) {
  try { return normalizeState(JSON.parse(raw)); } catch { return { players: [], scores: {} }; }
}
const playerName = (p) => p ? (p.display_name || p.username || (p.is_ai ? 'Bot' : 'Spieler')) : null;

// Alle Spielzuege: Spezial-Aktionen (frueher nur im Live-Handler) +
// generisches finish + Kern-Engine. awards: [seat, punkte, sieg].
export function gamePlay(st, seat, isHost, action, body = {}, awards = []) {
  normalizeState(st);
  const idx = st.players.findIndex((p) => p.seat === String(seat));
  // Snapshot 54: Host als Zuschauer (Sitz an Bot gegeben) darf Runden
  // weiterklicken/drehen/ziehen/beenden, aber nicht als Spieler ziehen.
  const hostAdvance = isHost && ['finish', 'next', 'spin', 'draw'].includes(action);
  if (idx < 0 && !hostAdvance) return { error: { status: 403, code: 'not_a_player', error: 'Du hast keinen Spielplatz in diesem Spiel.' } };
  if (st.game_over) return { error: { status: 409, code: 'game_over', error: 'Das Spiel ist schon beendet.' } };
  const me = st.players[idx];
  // Snapshot 52: Ausgeschiedene/verlassene Sitze spielen nicht weiter
  // (Aktionen-Liste war leer, Direkt-API ging trotzdem). Host darf
  // das Spiel weiter beenden.
  if (me?.left && action !== 'finish') return { error: { status: 403, code: 'player_left', error: 'Du hast dieses Spiel verlassen.' } };
  const fail = (m, c = 400) => ({ error: { status: c, code: c === 403 ? 'forbidden' : 'invalid_move', error: m } });
  const active = st.players.filter((p) => !p.left);
  if (action === 'finish') {
    if (!isHost) return fail('Nur der Host beendet das Spiel.', 403);
    scoreTaps(st);
    const pool = st.scores;
    const sorted = Object.entries(pool || {}).filter(([s]) => st.players.some((p) => p.seat === s)).sort((a, b) => b[1] - a[1]);
    // Abstimmung hat ehrlich keinen Gewinner; Gleichstand oben = kein Sieger.
    const tie = sorted.length > 1 && sorted[0][1] === sorted[1][1];
    st.winner_seat = sorted[0] && !tie && st.type !== 'vote' ? sorted[0][0] : null;
    st.message = st.winner_seat
      ? `🏆 ${playerName(st.players.find((p) => p.seat === st.winner_seat))} gewinnt mit ${sorted[0][1]} Punkten`
      : 'Spiel beendet';
    if (st.winner_seat) { st.scores[st.winner_seat] = (st.scores[st.winner_seat] || 0) + 5; awards.push([st.winner_seat, 5, true]); }
    st.game_over = true;
    return { ok: true, status: 'ended' };
  }
  if (st.type === 'ludo' && action === 'roll') {
    if (st.turn !== idx || st.phase !== 'roll') return fail('Du bist nicht am Würfeln.', 409);
    st.dice = 1 + gameRandom(6); st.movable = ludoMovable(st, idx, st.dice);
    if (!st.movable.length) {
      st.message = `🎲 ${st.dice} – keine Figur kann ziehen`;
      if (st.dice !== 6) { let g=0; do { st.turn = (st.turn + 1) % st.players.length; } while (st.players[st.turn]?.left && g++<st.players.length); }
      st.phase = 'roll';
    } else { st.phase = 'move'; st.message = `🎲 ${st.dice} – wähle eine Figur`; }
    return { ok: true, dice: st.dice };
  }
  if (st.type === 'ludo' && action === 'move') {
    const t = Number(body.token);
    if (st.turn !== idx || st.phase !== 'move' || !st.movable.includes(t)) return fail('Diese Figur kann nicht ziehen.', 409);
    const tokens = st.tokens[me.seat];
    const pos = tokens[t] === -1 ? 0 : tokens[t] + st.dice;
    tokens[t] = pos;
    let extra = st.dice === 6 || pos === 43, captured = false;
    if (pos < 40) {
      const abs = (idx * 10 + pos) % 40;
      if (![0, 10, 20, 30].includes(abs)) st.players.forEach((p, pi) => {
        if (pi === idx) return;
        (st.tokens[p.seat] || []).forEach((op, ot) => {
          if (op >= 0 && op < 40 && (pi * 10 + op) % 40 === abs) { st.tokens[p.seat][ot] = -1; captured = true; }
        });
      });
    }
    if (captured) { extra = true; st.scores[me.seat] = (st.scores[me.seat] || 0) + 3; awards.push([me.seat, 3, false]); }
    if (tokens.every((x) => x === 43)) {
      st.winner_seat = me.seat; st.message = `🏆 ${playerName(me)} gewinnt Ludo!`;
      st.scores[me.seat] = (st.scores[me.seat] || 0) + 25; awards.push([me.seat, 25, true]);
      st.game_over = true; return { ok: true, status: 'ended' };
    }
    st.message = (captured ? '💥 Figur geschlagen! ' : '') + (extra ? 'Nochmal würfeln' : 'Nächster Spieler');
    if (!extra) { let g=0; do { st.turn = (st.turn + 1) % st.players.length; } while (st.players[st.turn]?.left && g++<st.players.length); }
    st.phase = 'roll'; st.dice = null; st.movable = [];
    return { ok: true };
  }
  if (st.type === 'wheel' && action === 'spin') {
    if (!isHost) return fail('Nur der Host dreht das Glücksrad.', 403);
    const winner = active[gameRandom(active.length)];
    st.spins = (st.spins || 0) + 1;
    st.result = { seat: winner.seat, user_id: winner.user_id ?? null, name: playerName(winner), is_ai: !!winner.is_ai, segment: gameRandom(8) };
    st.scores[winner.seat] = (st.scores[winner.seat] || 0) + 5;
    st.winner_seat = winner.seat;
    st.message = `🎡 Glücksrad: ${st.result.name} +5 Punkte`;
    awards.push([winner.seat, 5, false]);
    return { ok: true, result: st.result };
  }
  if (st.type === 'vote' && action === 'vote') {
    st.votes[me.seat] = Math.max(0, Math.min(3, Number(body.choice) || 0));
    st.message = 'Abstimmung läuft';
    return { ok: true };
  }
  if ((st.type === 'heart' || st.type === 'countdown') && action === 'tap') {
    if (Date.now() > Date.parse(st.ends_at)) {
      const sorted = Object.entries(st.taps || {}).sort((a, b) => b[1] - a[1]);
      const win = sorted[0];
      const tie = sorted.length > 1 && sorted[0][1] === sorted[1][1];
      st.winner_seat = win && !tie ? win[0] : null;
      st.message = st.winner_seat ? `🏆 Gewinner mit ${win[1]} Tipps` : 'Spiel beendet';
      scoreTaps(st);
      if (st.winner_seat) { st.scores[st.winner_seat] = (st.scores[st.winner_seat] || 0) + 10; awards.push([st.winner_seat, 10, true]); }
      st.game_over = true; return { ok: true, status: 'ended', ended: true };
    }
    st.taps[me.seat] = (st.taps[me.seat] || 0) + 1;
    return { ok: true, taps: st.taps[me.seat] };
  }
  if (st.type === 'dice' && action === 'roll') {
    if (st.revealed) return fail('Runde ist aufgelöst – Host startet die nächste.', 409);
    if (st.rolls[me.seat]) return fail('Du hast schon gewürfelt.', 409);
    st.rolls[me.seat] = 1 + gameRandom(6);
    if (Object.keys(st.rolls).length >= active.length) {
      st.revealed = true;
      const best = Math.max(...Object.values(st.rolls));
      st.players.forEach((p) => {
        if (st.rolls[p.seat] === best) { st.scores[p.seat] = (st.scores[p.seat] || 0) + 5; awards.push([p.seat, 5, false]); }
      });
      st.message = `🎲 Höchste Zahl: ${best}`;
    }
    return { ok: true, roll: st.rolls[me.seat] };
  }
  if (st.type === 'dice' && action === 'next') {
    if (!isHost) return fail('Nur der Host macht weiter.', 403);
    st.round = (st.round || 1) + 1; st.rolls = {}; st.revealed = false; st.message = 'Neue Würfel-Runde';
    return { ok: true };
  }
  if (st.type === 'rps' && action === 'choose') {
    const choice = String(body.choice || '');
    if (!['stein', 'schere', 'papier'].includes(choice)) return fail('Wähle Stein, Schere oder Papier.');
    if (st.revealed) return fail('Runde ist aufgelöst.', 409);
    if (st.choices[me.seat]) return fail('Du hast schon gewählt.', 409);
    st.choices[me.seat] = choice;
    if (Object.keys(st.choices).length >= active.length) {
      st.revealed = true;
      const beats = { stein: 'schere', schere: 'papier', papier: 'stein' };
      st.players.forEach((p) => {
        let pts = 0;
        st.players.forEach((o) => { if (o.seat !== p.seat && beats[st.choices[p.seat]] === st.choices[o.seat]) pts += 3; });
        if (pts) { st.scores[p.seat] = (st.scores[p.seat] || 0) + pts; awards.push([p.seat, pts, false]); }
      });
      st.message = '✊ Aufgelöst';
    }
    return { ok: true };
  }
  if (st.type === 'rps' && action === 'next') {
    if (!isHost) return fail('Nur der Host macht weiter.', 403);
    st.round = (st.round || 1) + 1; st.choices = {}; st.revealed = false; st.message = 'Neue Runde';
    return { ok: true };
  }
  if (st.type === 'guess' && action === 'guess') {
    const n = Math.floor(Number(body.number));
    if (!(n >= 1 && n <= 100)) return fail('Zahl von 1 bis 100.');
    if (st.guesses.length >= 500) return fail('Zu viele Rateversuche.', 409); // Snapshot 52: Liste begrenzt
    const hint = n === st.secret ? 'richtig' : n < st.secret ? 'höher' : 'niedriger';
    st.guesses.push({ seat: me.seat, user_id: me.user_id ?? null, name: playerName(me), is_ai: !!me.is_ai, number: n, hint });
    if (n === st.secret) {
      st.winner_seat = me.seat;
      st.message = `🏆 ${playerName(me)} hat die ${n} erraten!`;
      st.scores[me.seat] = (st.scores[me.seat] || 0) + 15; awards.push([me.seat, 15, true]);
      st.game_over = true;
      return { ok: true, hint, status: 'ended' };
    }
    st.message = `🔢 ${n} – ${hint}`;
    return { ok: true, hint };
  }
  const result = gamePlayCore(st, me, idx, isHost, action, body, awards);
  if (result?.status === 'ended') st.game_over = true;
  return result;
}

// Erlaubte Aktionen fuer einen Sitz (Frontend-Knoepfe, body = Vorgaben).
export function gameActions(st, seat, isHost) {
  normalizeState(st);
  const idx = st.players.findIndex((p) => p.seat === String(seat));
  if (idx < 0) {
    if (!isHost || st.game_over) return []; // Zuschauer: zusehen + Chat (Raum), keine Spielzuege
    const A0 = (id, label) => ({ id, label });
    const hostOnly = [A0('finish', '🏁 Spiel beenden (Gewinner nach Punkten)')];
    if (st.type === 'wheel') return [A0('spin', '🎡 Glücksrad drehen'), ...hostOnly];
    if (st.type === 'bingo') return [A0('draw', '🎱 Zahl ziehen'), ...hostOnly];
    if (QUIZ_TYPES.includes(st.type) || ['dice', 'rps', 'coin', 'color', 'reaction', 'citycountry', 'penalty'].includes(st.type))
      return [A0('next', '▶️ Nächste Runde'), ...hostOnly];
    return hostOnly;
  }
  const me = st.players[idx];
  if (st.game_over) return [];
  if (me.left) return [];
  const myTurn = st.turn === idx;
  const A = (id, label, body) => ({ id, label, ...(body ? { body } : {}) });
  const hostNext = isHost ? [A('next', '▶️ Nächste Runde')] : [];
  const finish = isHost ? [A('finish', '🏁 Spiel beenden (Gewinner nach Punkten)')] : [];
  const t = st.type;
  if (QUIZ_TYPES.includes(t)) {
    if (!st.revealed && st.answers?.[me.seat] === undefined)
      return [...(st.question?.o || []).map((o, i) => A('answer', o, { choice: i })), ...finish];
    return [...hostNext, ...finish];
  }
  switch (t) {
    case 'ludo': return myTurn ? (st.phase === 'roll' ? [A('roll', '🎲 Würfeln')] : (st.movable || []).map((x) => A('move', `Figur ${x + 1} ziehen`, { token: x }))) : finish;
    case 'wheel': return isHost ? [A('spin', '🎡 Glücksrad drehen'), ...finish] : [];
    case 'vote': return [...(st.options || []).map((o, i) => A('vote', o, { choice: i })), ...finish];
    case 'heart': case 'countdown': case 'battlepoints': return [A('tap', '👆 Tippen!')];
    case 'dice': return !st.revealed && !st.rolls?.[me.seat] ? [A('roll', '🎲 Würfeln')] : [...hostNext, ...finish];
    case 'rps': return !st.revealed && !st.choices?.[me.seat]
      ? [A('choose', '✊ Stein', { choice: 'stein' }), A('choose', '✌️ Schere', { choice: 'schere' }), A('choose', '✋ Papier', { choice: 'papier' })]
      : [...hostNext, ...finish];
    case 'guess': return [A('guess', '🔢 Zahl raten (1–100)'), ...finish];
    case 'bingo': return [...(isHost ? [A('draw', '🎱 Zahl ziehen')] : []), A('claim', '🏆 Bingo!'), ...finish];
    case 'memory': return myTurn ? (st.board || []).map((v, i) => st.matched?.includes(i) || st.flipped?.includes(i) ? null : A('flip', `Karte ${i + 1}`, { cell: i })).filter(Boolean) : finish;
    case 'reaction': return st.times?.[me.seat] === undefined ? [A('tap', '⚡ Jetzt tippen!')] : [...hostNext, ...finish];
    case 'word': return [A('guess', '🔤 Wort raten'), ...finish];
    case 'hangman': return [A('guess', '🪢 Buchstabe raten'), ...finish];
    case 'citycountry': return st.answers?.[me.seat] === undefined && !st.revealed ? [A('submit', '🏙️ Antworten abgeben')] : [...hostNext, ...finish];
    case 'tictactoe': return myTurn ? (st.board || []).map((v, i) => v ? null : A('move', `Feld ${i + 1}`, { cell: i })).filter(Boolean) : finish;
    case 'connect4': return myTurn ? [0, 1, 2, 3, 4, 5, 6].map((c) => A('move', `Spalte ${c + 1}`, { column: c })) : finish;
    case 'battleship': return myTurn ? [A('move', '🚢 Feld beschießen')] : finish;
    case 'card': return [A('choose', '⬆️ Höher', { choice: 'higher' }), A('choose', '⬇️ Tiefer', { choice: 'lower' }), ...finish];
    case 'coin': return !st.revealed && !st.choices?.[me.seat]
      ? [A('choose', '🪙 Kopf', { choice: 'kopf' }), A('choose', '🪙 Zahl', { choice: 'zahl' })] : [...hostNext, ...finish];
    case 'slot': return [A('spin', '🎰 Drehen'), ...finish];
    case 'typing': return st.submissions?.[me.seat] ? finish : [A('submit', '⌨️ Satz abgeben'), ...finish];
    case 'color': return !st.revealed && st.answers?.[me.seat] === undefined
      ? (st.options || []).map((o, i) => A('answer', o, { choice: i })) : [...hostNext, ...finish];
    case 'chess': case 'checkers': return myTurn ? [A('move', '♟️ Zug (von/nach Feld 0–63)')] : finish;
    case 'mill': return myTurn ? [A(st.phase === 'remove' ? 'remove' : 'move', st.phase === 'remove' ? '◎ Gegnerstein entfernen' : '◎ Stein setzen/ziehen')] : finish;
    case 'kniffel': return myTurn ? [A('roll', '🎲 Würfeln'), A('score', '📋 Kategorie werten')] : finish;
    case 'maumau': case 'stack': case 'domino':
      return myTurn ? [A('play', '🂡 Karte/Stein legen'), A('draw', '🃏 Ziehen')] : finish;
    case 'sudoku': return [A('move', '🔢 Zahl eintragen'), ...finish];
    case 'crossword': return [A('submit', '✏️ Wort lösen'), ...finish];
    case 'billiard': case 'bowling': case 'darts': case 'minigolf': case 'basketball':
      return myTurn ? [A('play', '🎯 Spielen')] : finish;
    case 'racing': return [A('tap', '🏎️ Gas!'), A('steer', '↔️ Spur wechseln'), ...finish];
    case 'snake': case 'labyrinth':
      return ['up', 'down', 'left', 'right'].map((d) => A('move', { up: '⬆️', down: '⬇️', left: '⬅️', right: '➡️' }[d], { direction: d }));
    case 'blocks': return [A('move', '⬅️ Links', { dx: -1 }), A('move', '➡️ Rechts', { dx: 1 }), A('rotate', '🔄 Drehen'), A('drop', '⬇️ Fallen lassen'), ...finish];
    case 'flappy': return [A('tap', '🔥 Flattern'), A('tick', '⏩ Weiter'), ...hostNext, ...finish];
    case 'penalty': return !st.revealed && st.choices?.[me.seat] === undefined
      ? [0, 1, 2, 3, 4, 5].map((c) => A('choose', `Ecke ${c + 1}`, { choice: c })) : [...hostNext, ...finish];
    case 'fishing': return st.casts?.[me.seat] ? [A('reel', '🎣 Einholen')] : [A('cast', '🎣 Auswerfen'), ...finish];
    default: return finish;
  }
}

function waitingFor(st) {
  const active = st.players.filter((p) => !p.left);
  const missing = (dict) => active.filter((p) => dict?.[p.seat] === undefined).map((p) => p.seat);
  if (QUIZ_TYPES.includes(st.type) || st.type === 'color') return st.revealed ? [] : missing(st.answers);
  if (['rps', 'coin'].includes(st.type)) return st.revealed ? [] : missing(st.choices);
  if (st.type === 'dice') return st.revealed ? [] : missing(st.rolls);
  if (st.type === 'reaction') return st.revealed ? [] : missing(st.times);
  if (st.type === 'citycountry') return st.revealed ? [] : missing(st.answers);
  if (st.type === 'penalty') {
    if (st.revealed) return [];
    const s = st.players[st.shooter % st.players.length], k = st.players[(st.shooter + 1) % st.players.length];
    return [s, k].filter((p) => p && st.choices?.[p.seat] === undefined).map((p) => p.seat);
  }
  const turnTypes = ['ludo', 'memory', 'tictactoe', 'connect4', 'battleship', 'chess', 'checkers', 'mill', 'kniffel', 'maumau', 'stack', 'domino', 'billiard', 'bowling', 'darts', 'minigolf', 'basketball'];
  if (turnTypes.includes(st.type)) return st.players[st.turn] ? [st.players[st.turn].seat] : [];
  return [];
}

// Bereinigte Ansicht: keine Geheimnisse (Loesung/Hand fremder Spieler),
// plus Punkte/Rangliste/Runde/Gewinner/Aktionen fuer den Betrachter.
export function gameView(st, meSeat, status, isHost = false) {
  normalizeState(st);
  const view = JSON.parse(JSON.stringify(st));
  const ended = status === 'ended' || status === 'finished';
  if (view.type === 'guess' && !ended) delete view.secret;
  if (QUIZ_TYPES.includes(view.type) && view.question && !view.revealed) {
    view.question = { q: view.question.q, o: view.question.o, sound: view.question.sound };
    view.answers = Object.fromEntries(Object.keys(view.answers || {}).map((k) => [k, null]));
  }
  if (view.type === 'rps' && !view.revealed) { view.chosen = Object.keys(view.choices || {}); view.choices = {}; }
  if (view.type === 'word' && !ended) delete view.secret;
  if (view.type === 'hangman') {
    view.masked = (view.secret || '').split('').map((c) => (view.guessed || []).includes(c) ? c : '_').join(' ');
    if (!ended) delete view.secret;
  }
  if (view.type === 'memory') view.board = (view.board || []).map((v, i) => (view.flipped || []).includes(i) || (view.matched || []).includes(i) ? v : '');
  if (view.type === 'battleship') { view.my_ships = (view.ships || {})[meSeat] || []; delete view.ships; }
  if (view.type === 'citycountry' && !view.revealed) { view.submitted = Object.keys(view.answers || {}); view.answers = {}; }
  if (view.type === 'coin' && !view.revealed) { view.chosen = Object.keys(view.choices || {}); view.choices = {}; }
  if (view.type === 'penalty' && !view.revealed) { view.chosen = Object.keys(view.choices || {}); view.choices = {}; }
  if (view.type === 'reaction' && !view.revealed) { view.tapped = Object.keys(view.times || {}); view.times = {}; }
  if (['maumau', 'stack', 'domino'].includes(view.type)) {
    view.my_hand = (view.hands || {})[meSeat] || [];
    view.hand_counts = Object.fromEntries(Object.entries(view.hands || {}).map(([k, v]) => [k, v.length]));
    delete view.hands; delete view.deck; view.deck_count = st.deck ? st.deck.length : 0;
  }
  if (view.type === 'sudoku') delete view.solution;
  if (view.type === 'fishing') view.casts = Object.fromEntries(Object.entries(view.casts || {}).map(([k, v]) => [k, { spot: v.spot }]));
  delete view.q_index; delete view.bot_last;
  // Snapshot 54: Server-Gedaechtnis/Ablage/Einladungen nie an Clients.
  delete view.seen; delete view.discard_pile; delete view.invited; delete view.last_tick;
  if (view.type === 'vote') {
    view.vote_counts = (view.options || []).map((_, i) =>
      Object.values(view.votes || {}).filter((v) => v === i).length);
  }
  if (view.type === 'bingo') { view.my_card = (view.cards || {})[meSeat] || []; delete view.cards; }
  if (view.type === 'reaction') { view.go = !!view.go_at && Date.now() >= Date.parse(view.go_at); delete view.go_at; }
  if (view.type === 'color' && !view.revealed) { delete view.ink_name; view.answered = Object.keys(view.answers || {}); view.answers = {}; }
  if (view.type === 'dice' && !view.revealed) {
    view.rolled = Object.keys(view.rolls || {}); view.my_roll = (view.rolls || {})[meSeat] ?? null; view.rolls = {};
  }
  if (view.type === 'crossword') view.clues = (view.clues || []).map((c, i) => ({
    clue: c.clue, len: c.answer.length, solved_by: (view.solved || {})[i] || null,
    answer: (view.solved || {})[i] ? c.answer : undefined,
  }));
  view.status = status;
  view.round = st.round || 1;
  view.scores = Object.fromEntries(st.players.map((p) => [p.seat, Number(st.scores?.[p.seat] || 0)]));
  view.ranking = st.players.map((p) => ({
    seat: p.seat, user_id: p.user_id ?? null, name: playerName(p), is_ai: !!p.is_ai,
    score: view.scores[p.seat],
  })).sort((a, b) => b.score - a.score).map((r, i) => ({ ...r, rank: i + 1 }));
  const winner = st.players.find((p) => p.seat === st.winner_seat) || null;
  const winnerObj = winner ? { seat: winner.seat, user_id: winner.user_id ?? null, name: playerName(winner), is_ai: !!winner.is_ai } : null;
  // Snapshot 54: Runden-Gewinner (Gluecksrad/Reaktion/Tippen) ist kein
  // Spiel-Gewinner - Banner/Rangliste erst bei echtem Spielende.
  view.winner = ended || st.game_over ? winnerObj : null;
  view.round_winner = ended || st.game_over ? null : winnerObj;
  if (!ended && !st.game_over) view.winner_seat = null;
  view.winner_id = view.winner && !winner.is_ai ? winner.user_id : null; // Live-Kompatibilitaet
  view.is_player = st.players.some((p) => p.seat === String(meSeat));
  view.is_spectator = !view.is_player;
  view.turn_seat = st.players[st.turn]?.seat ?? null;
  view.your_turn = view.is_player && waitingFor(st).includes(String(meSeat));
  view.waiting_for = waitingFor(st);
  view.actions = !ended && !st.game_over && status !== 'lobby' && status !== 'waiting' ? gameActions(st, meSeat, isHost) : [];
  return view;
}

// ---------- Bots (Tim/Lisa/...): Standard normal = normaler Spieler ----------
// leicht macht mehr Fehler, normal spielt fair gut. Keine Stufe liest
// Geheimnisse aus (Quiz-Antwortschluessel/Sudoku-Loesung/Schiffe des
// Gegners werden nicht benutzt; Wissen wird per Fehlerquote simuliert,
// Raetsel per Kandidaten/Wortlisten oeffentlich geloest).
const rnd = (n) => gameRandom(n);
const pick = (a) => a[rnd(a.length)];
const chance = (p) => rnd(1000) < p * 1000;
function trial(st, seat, action, body) {
  const clone = JSON.parse(JSON.stringify(st));
  const awards = [];
  const r = gamePlay(clone, seat, false, action, body, awards);
  return r && !r.error ? { st: clone, result: r } : null;
}
const CITY = { // Stadt, Land, Fluss, Tier, Beruf - kleine ehrliche Wortliste
  A: ['Aachen', 'Argentinien', 'Aare', 'Affe', 'Arzt'], B: ['Berlin', 'Belgien', 'Bode', 'Baer', 'Baecker'],
  C: ['Chemnitz', 'Chile', 'Chemnitz', 'Chinchilla', 'Chemiker'], D: ['Dresden', 'Daenemark', 'Donau', 'Dachs', 'Dachdecker'],
  E: ['Essen', 'Ecuador', 'Elbe', 'Elefant', 'Elektriker'], F: ['Frankfurt', 'Frankreich', 'Fulda', 'Fuchs', 'Friseur'],
  G: ['Goettingen', 'Griechenland', 'Gera', 'Giraffe', 'Gaertner'], H: ['Hamburg', 'Holland', 'Havel', 'Hund', 'Hebamme'],
  I: ['Ingolstadt', 'Italien', 'Iller', 'Igel', 'Ingenieur'], J: ['Jena', 'Japan', 'Jagst', 'Jaguar', 'Journalist'],
  K: ['Koeln', 'Kanada', 'Kocher', 'Katze', 'Koch'], L: ['Leipzig', 'Luxemburg', 'Leine', 'Loewe', 'Lehrer'],
  M: ['Muenchen', 'Mexiko', 'Main', 'Maus', 'Maler'], N: ['Nuernberg', 'Norwegen', 'Neckar', 'Nilpferd', 'Notar'],
  O: ['Osnabrueck', 'Oesterreich', 'Oder', 'Otter', 'Optiker'], P: ['Potsdam', 'Polen', 'Pegnitz', 'Pferd', 'Polizist'],
  R: ['Regensburg', 'Rumaenien', 'Rhein', 'Reh', 'Richter'], S: ['Stuttgart', 'Spanien', 'Saale', 'Schaf', 'Schreiner'],
  T: ['Tuebingen', 'Tuerkei', 'Tauber', 'Tiger', 'Tischler'], W: ['Wiesbaden', 'Wales', 'Werra', 'Wolf', 'Wirt'],
};
const WORDS = ['FLIVANTO', 'CAMERA', 'FREUNDSCHAFT', 'LIVESTREAM', 'SCHMETTERLING', 'ABENTEUER'];
const CROSS = { deutschland: 'BERLIN', ruessel: 'ELEFANT', himmel: 'BLAU', telefonieren: 'HANDY', schnee: 'WINTER' };

export const AI_STRENGTHS = ['leicht', 'normal'];
export function normalizeStrength(strength) {
  return strength === 'leicht' ? 'leicht' : 'normal'; // Standard + Obergrenze: normaler Spieler
}
export function botMove(st, seat, strength = 'normal') {
  strength = normalizeStrength(strength);
  normalizeState(st);
  const idx = st.players.findIndex((p) => p.seat === String(seat));
  if (idx < 0) return null;
  const me = st.players[idx];
  const easy = strength === 'leicht';
  const myTurn = st.turn === idx;
  const t = st.type;
  const M = (action, body = {}) => ({ action, body });
  if (QUIZ_TYPES.includes(t)) {
    if (st.revealed || st.answers?.[me.seat] !== undefined) return null;
    const opts = st.question?.o?.length || 4;
    // Wissen simuliert: normal ~55% richtig, leicht ~35% - kein Auslesen.
    if (chance(easy ? 0.35 : 0.55)) return M('answer', { choice: st.question.a });
    let c = rnd(opts); if (c === st.question.a) c = (c + 1) % opts;
    return M('answer', { choice: c });
  }
  switch (t) {
    case 'ludo': {
      if (!myTurn) return null;
      if (st.phase === 'roll') return M('roll');
      const movable = st.movable || [];
      if (!movable.length) return null;
      if (easy) return M('move', { token: pick(movable) });
      // normal: Figur am weitesten vorne / ins Ziel bevorzugen
      const token = movable.slice().sort((a, b) =>
        ((st.tokens[me.seat][b] === -1 ? 0 : st.tokens[me.seat][b]) - (st.tokens[me.seat][a] === -1 ? 0 : st.tokens[me.seat][a])))[0];
      return M('move', { token });
    }
    case 'wheel': return null; // nur Host dreht
    case 'vote': return st.votes?.[me.seat] === undefined ? M('vote', { choice: rnd(4) }) : null;
    case 'heart': case 'countdown': case 'battlepoints': return M('tap');
    case 'dice': return !st.revealed && !st.rolls?.[me.seat] ? M('roll') : null;
    case 'rps': return !st.revealed && !st.choices?.[me.seat] ? M('choose', { choice: pick(['stein', 'schere', 'papier']) }) : null;
    case 'coin': return !st.revealed && !st.choices?.[me.seat] ? M('choose', { choice: pick(['kopf', 'zahl']) }) : null;
    case 'penalty': {
      if (st.revealed || st.choices?.[me.seat] !== undefined) return null;
      const s = st.players[st.shooter % st.players.length], k = st.players[(st.shooter + 1) % st.players.length];
      return (s?.seat === me.seat || k?.seat === me.seat) ? M('choose', { choice: rnd(6) }) : null;
    }
    case 'guess': {
      let lo = 1, hi = 100;
      (st.guesses || []).forEach((g) => {
        if (g.hint === 'höher') lo = Math.max(lo, g.number + 1);
        if (g.hint === 'niedriger') hi = Math.min(hi, g.number - 1);
      });
      if (lo > hi) { lo = 1; hi = 100; }
      // normal: Mitte eingrenzen wie ein Mensch; leicht: zufaellig im Bereich
      return M('guess', { number: easy ? lo + rnd(hi - lo + 1) : Math.floor((lo + hi) / 2) });
    }
    case 'bingo': {
      const card = st.cards?.[me.seat] || [], marked = card.map((n) => (st.drawn || []).includes(n));
      let bingo = false;
      for (let r = 0; r < 5; r++) if ([0, 1, 2, 3, 4].every((c) => marked[r * 5 + c])) bingo = true;
      for (let c = 0; c < 5; c++) if ([0, 1, 2, 3, 4].every((r) => marked[r * 5 + c])) bingo = true;
      if ([0, 6, 12, 18, 24].every((i) => marked[i]) || [4, 8, 12, 16, 20].every((i) => marked[i])) bingo = true;
      return bingo ? M('claim') : null; // Ziehen bleibt Host-Sache
    }
    case 'memory': {
      if (!myTurn) return null;
      const free = (st.board || []).map((_, i) => i).filter((i) => !st.matched?.includes(i) && !st.flipped?.includes(i));
      if (!free.length) return null;
      // Wie ein Spieler: nur oeffentlich aufgedeckte Karten (st.seen,
      // wird nie an Clients geschickt), nie das verdeckte Brett lesen.
      const seen = st.seen || {};
      if (!easy || chance(0.4)) {
        if ((st.flipped || []).length === 1) {
          const first = st.flipped[0];
          const mate = free.find((i) => seen[i] !== undefined && seen[i] === seen[first]);
          if (mate !== undefined) return M('flip', { cell: mate });
        } else {
          const known = free.filter((i) => seen[i] !== undefined);
          const pair = known.find((i) => known.some((j) => j !== i && seen[j] === seen[i]));
          if (pair !== undefined) return M('flip', { cell: pair });
        }
      }
      const unseen = free.filter((i) => seen[i] === undefined);
      return M('flip', { cell: pick(unseen.length ? unseen : free) });
    }
    case 'reaction': {
      if (st.revealed || st.times?.[me.seat] !== undefined) return null;
      const goAt = Date.parse(st.go_at || '');
      const delay = easy ? 500 + rnd(600) : 260 + rnd(380); // menschliche Reaktionszeit
      if (!goAt || Date.now() < goAt + delay) return null;
      return M('tap', { ms: delay });
    }
    case 'word': {
      const letters = (st.scrambled || '').split('').sort().join('');
      const tried = new Set((st.guesses || []).filter((g) => g.name === playerName(me)).map((g) => gameNorm(g.text)));
      const cand = WORDS.filter((w) => w.split('').sort().join('') === letters && !tried.has(gameNorm(w)));
      if (!cand.length) return null;
      if (chance(easy ? 0.6 : 0.35)) return null; // braucht Zeit wie ein Spieler
      return M('guess', { text: cand[0] });
    }
    case 'hangman': {
      const order = 'ENISRATDHULCGMOBWFKZPVJYXQ';
      const letter = order.split('').find((c) => !(st.guessed || []).includes(c));
      return letter ? M('guess', { text: letter }) : null;
    }
    case 'citycountry': {
      if (st.revealed || st.answers?.[me.seat] !== undefined) return null;
      const row = CITY[st.letter] || ['', '', '', '', ''];
      // normal kennt die meisten, leicht laesst Luecken
      return M('submit', { answers: row.map((v) => (easy && chance(0.4) ? '' : v)) });
    }
    case 'tictactoe': {
      if (!myTurn) return null;
      const free = st.board.map((v, i) => v ? null : i).filter((x) => x !== null);
      if (!free.length) return null;
      if (!easy) {
        const mark = idx === 0 ? 'X' : 'O', opp = idx === 0 ? 'O' : 'X';
        const lines = [[0, 1, 2], [3, 4, 5], [6, 7, 8], [0, 3, 6], [1, 4, 7], [2, 5, 8], [0, 4, 8], [2, 4, 6]];
        for (const m of [mark, opp]) for (const l of lines) {
          const vals = l.map((i) => st.board[i]);
          if (vals.filter((v) => v === m).length === 2 && vals.includes('')) return M('move', { cell: l[vals.indexOf('')] });
        }
        if (free.includes(4)) return M('move', { cell: 4 });
      }
      return M('move', { cell: pick(free) });
    }
    case 'connect4': {
      if (!myTurn) return null;
      const cols = [0, 1, 2, 3, 4, 5, 6].filter((c) => trial(st, me.seat, 'move', { column: c }));
      if (!cols.length) return null;
      if (!easy) {
        for (const c of cols) if (trial(st, me.seat, 'move', { column: c })?.st.winner_seat === me.seat) return M('move', { column: c });
        // Gegner-Gewinn blocken: Gegnerzug simulieren
        const opp = st.players[1 - idx];
        if (opp) for (const c of cols) {
          const clone = JSON.parse(JSON.stringify(st)); clone.turn = 1 - idx;
          if (trial(clone, opp.seat, 'move', { column: c })?.st.winner_seat === opp.seat) return M('move', { column: c });
        }
        if (cols.includes(3) && chance(0.7)) return M('move', { column: 3 });
      }
      return M('move', { column: pick(cols) });
    }
    case 'battleship': {
      if (!myTurn) return null;
      const shot = new Set((st.shots?.[me.seat] || []).map((s) => s.cell));
      const free = Array.from({ length: 64 }, (_, i) => i).filter((i) => !shot.has(i));
      if (!free.length) return null;
      if (!easy) { // neben Treffern weitersuchen wie ein Mensch
        const hits = (st.shots?.[me.seat] || []).filter((s) => s.hit).map((s) => s.cell);
        const near = free.filter((c) => hits.some((h) => Math.abs((c % 8) - (h % 8)) + Math.abs(Math.floor(c / 8) - Math.floor(h / 8)) === 1));
        if (near.length) return M('move', { cell: pick(near) });
      }
      return M('move', { cell: pick(free) });
    }
    case 'card': {
      if (easy) return M('choose', { choice: pick(['higher', 'lower']) });
      return M('choose', { choice: st.current < 8 ? 'higher' : st.current > 8 ? 'lower' : pick(['higher', 'lower']) });
    }
    case 'slot': return M('spin');
    case 'typing': {
      if (st.submissions?.[me.seat]) return null;
      const need = (st.phrase || '').length * (easy ? 320 : 190) + 1200; // Tippgeschwindigkeit Mensch
      if (Date.now() - (st.started_at || 0) < need) return null;
      return M('submit', { text: st.phrase });
    }
    case 'color': {
      if (st.revealed || st.answers?.[me.seat] !== undefined) return null;
      const opts = st.options || [];
      if (chance(easy ? 0.5 : 0.8)) return M('answer', { choice: opts.indexOf(st.ink_name) });
      return M('answer', { choice: rnd(opts.length) });
    }
    case 'chess': case 'checkers': {
      if (!myTurn) return null;
      const color = idx === 0 ? 'w' : 'b';
      const mine = st.board.map((v, i) => v && v[0].toLowerCase() === color ? i : null).filter((x) => x !== null);
      const legal = [];
      for (const from of mine) for (let to = 0; to < 64; to++) {
        const r = trial(st, me.seat, 'move', { from, to });
        if (r) legal.push({ from, to, capture: !!st.board[to], win: r.st.winner_seat === me.seat });
      }
      if (!legal.length) return null;
      if (easy) { const m = pick(legal); return M('move', { from: m.from, to: m.to }); }
      const wins = legal.filter((m) => m.win), caps = legal.filter((m) => m.capture);
      const pool = wins.length ? wins : caps.length && chance(0.8) ? caps : legal;
      const m = pick(pool);
      return M('move', { from: m.from, to: m.to });
    }
    case 'mill': {
      if (!myTurn) return null;
      if (st.phase === 'remove') {
        const oppColor = idx === 0 ? 'b' : 'w';
        const cells = st.board.map((v, i) => v === oppColor ? i : null).filter((x) => x !== null);
        return cells.length ? M('remove', { cell: pick(cells) }) : null;
      }
      const legal = [];
      if (st.phase === 'place') {
        for (let to = 0; to < 24; to++) { const r = trial(st, me.seat, 'move', { to }); if (r) legal.push({ body: { to }, mill: r.st.phase === 'remove' }); }
      } else {
        const color = idx === 0 ? 'w' : 'b';
        st.board.forEach((v, from) => {
          if (v !== color) return;
          for (let to = 0; to < 24; to++) { const r = trial(st, me.seat, 'move', { from, to }); if (r) legal.push({ body: { from, to }, mill: r.st.phase === 'remove' }); }
        });
      }
      if (!legal.length) return null;
      const mills = legal.filter((m) => m.mill);
      return M('move', (!easy && mills.length ? pick(mills) : pick(legal)).body);
    }
    case 'kniffel': {
      if (!myTurn) return null;
      if (st.rolls_left === 3) return M('roll', { kept: [false, false, false, false, false] });
      if (st.rolls_left > 0 && chance(easy ? 0.3 : 0.65)) {
        const counts = {}; st.dice.forEach((d) => counts[d] = (counts[d] || 0) + 1);
        const best = Number(Object.entries(counts).sort((a, b) => b[1] - a[1])[0][0]);
        return M('roll', { kept: st.dice.map((d) => d === best) });
      }
      const cats = ['Einer', 'Zweier', 'Dreier', 'Vierer', 'Fünfer', 'Sechser', 'Dreierpasch', 'Viererpasch', 'Full House', 'Kleine Straße', 'Große Straße', 'Kniffel', 'Chance']
        .filter((c) => st.scorecards?.[me.seat]?.[c] === undefined);
      if (!cats.length) return null;
      if (easy) return M('score', { category: pick(cats) });
      let bestCat = cats[0], bestPts = -1;
      for (const c of cats) {
        const r = trial(st, me.seat, 'score', { category: c });
        const pts = r?.result?.points ?? -1;
        if (pts > bestPts) { bestPts = pts; bestCat = c; }
      }
      return M('score', { category: bestCat });
    }
    case 'maumau': case 'stack': {
      if (!myTurn) return null;
      const hand = st.hands?.[me.seat] || [];
      const playable = hand.map((_, i) => i).filter((i) => trial(st, me.seat, 'play', { index: i }));
      if (!playable.length) return M('draw');
      const i = easy ? pick(playable) : playable[0];
      const wish = t === 'maumau'
        ? ['♠', '♥', '♦', '♣'].sort((a, b) => hand.filter((c) => c.s === b).length - hand.filter((c) => c.s === a).length)[0]
        : ['Rot', 'Blau', 'Grün', 'Gelb'].sort((a, b) => hand.filter((c) => c.c === b).length - hand.filter((c) => c.c === a).length)[0];
      return M('play', { index: i, wish });
    }
    case 'domino': {
      if (!myTurn) return null;
      const hand = st.hands?.[me.seat] || [];
      for (let i = 0; i < hand.length; i++) for (const side of ['left', 'right'])
        if (trial(st, me.seat, 'play', { index: i, side })) return M('play', { index: i, side });
      return M('draw');
    }
    case 'sudoku': {
      const grid = (st.puzzle || []).map((v, i) => v || st.filled?.[i] || 0);
      const cells = grid.map((v, i) => v ? null : i).filter((x) => x !== null);
      if (!cells.length) return null;
      // Kandidaten aus Zeile/Spalte/Box (oeffentlich), keine Loesung lesen.
      const candOf = (cell) => {
        const r = Math.floor(cell / 9), c = cell % 9, used = new Set();
        for (let k = 0; k < 9; k++) { used.add(grid[r * 9 + k]); used.add(grid[k * 9 + c]); }
        for (let dr = 0; dr < 3; dr++) for (let dc = 0; dc < 3; dc++)
          used.add(grid[(Math.floor(r / 3) * 3 + dr) * 9 + Math.floor(c / 3) * 3 + dc]);
        return [1, 2, 3, 4, 5, 6, 7, 8, 9].filter((n) => !used.has(n));
      };
      const singles = cells.map((cell) => ({ cell, cand: candOf(cell) })).filter((x) => x.cand.length === 1);
      if (singles.length && !easy) return M('move', { cell: singles[0].cell, value: singles[0].cand[0] });
      const cell = pick(cells);
      const cand = candOf(cell).filter((n) => !(st.wrong_cells?.[cell] || []).includes(n));
      return cand.length ? M('move', { cell, value: pick(cand) }) : null;
    }
    case 'crossword': {
      const open = (st.clues || []).map((c, i) => ({ c, i })).filter(({ i }) => !st.solved?.[i]);
      for (const { c, i } of open) {
        const key = Object.keys(CROSS).find((k) => gameNorm(c.clue).includes(k));
        if (key && (!easy || chance(0.5))) return M('submit', { index: i, text: CROSS[key] });
      }
      return null;
    }
    case 'billiard': {
      if (!myTurn) return null;
      const balls = (st.balls || []).filter((b) => !b.pocket);
      if (!balls.length) return null;
      const b = balls[0];
      const angle = Math.atan2(b.y - st.cue.y, b.x - st.cue.x) * 180 / Math.PI + (rnd(easy ? 25 : 9) - (easy ? 12 : 4));
      return M('play', { angle, power: 55 + rnd(40) });
    }
    case 'bowling': return myTurn ? M('play', { angle: rnd(easy ? 17 : 7) - (easy ? 8 : 3), power: 68 + rnd(easy ? 30 : 15) }) : null;
    case 'darts': return myTurn ? M('play', { x: rnd(easy ? 81 : 41) - (easy ? 40 : 20), y: rnd(easy ? 81 : 41) - (easy ? 40 : 20) }) : null;
    case 'basketball': return myTurn ? M('play', { angle: 52 + rnd(easy ? 25 : 11) - (easy ? 12 : 5), power: 68 + rnd(easy ? 31 : 15) - (easy ? 15 : 7) }) : null;
    case 'minigolf': {
      if (!myTurn) return null;
      const dx = st.hole.x - st.ball.x, dy = st.hole.y - st.ball.y;
      const dist = Math.hypot(dx, dy);
      const angle = Math.atan2(dy, dx) * 180 / Math.PI + (rnd(easy ? 21 : 7) - (easy ? 10 : 3));
      return M('play', { angle, power: Math.max(5, Math.min(100, Math.round(dist / 0.7) + rnd(11) - 5)) });
    }
    case 'racing': {
      if (st.lanes?.[me.seat] === st.obstacle_lane && chance(easy ? 0.5 : 0.9))
        return M('steer', { lane: (st.obstacle_lane + 1 + rnd(2)) % 3 });
      return M('tap');
    }
    case 'snake': {
      const snake = st.snakes?.[me.seat] || [0], head = snake[snake.length - 1];
      const dirs = ['up', 'down', 'left', 'right'];
      const scored = dirs.map((d) => {
        const r = trial(st, me.seat, 'move', { direction: d });
        if (!r) return null;
        const s2 = r.st.snakes[me.seat], h2 = s2[s2.length - 1];
        const dist = Math.abs((h2 % 10) - (st.apple % 10)) + Math.abs(Math.floor(h2 / 10) - Math.floor(st.apple / 10));
        return { d, score: (s2.length < snake.length ? 100 : 0) + (easy ? rnd(10) : dist) };
      }).filter(Boolean).sort((a, b) => a.score - b.score);
      return scored.length ? M('move', { direction: scored[0].d }) : null;
    }
    case 'blocks': {
      if (chance(0.75)) return M('drop');
      return chance(0.5) ? M('move', { dx: pick([-1, 1]) }) : M('rotate');
    }
    case 'flappy': {
      const bird = st.birds?.[me.seat];
      if (bird?.alive && bird.y > (st.obstacle?.gap ?? 50) + 4) return M('tap');
      return M('tick');
    }
    case 'labyrinth': {
      const pos = st.pos?.[me.seat] ?? 0;
      const dirs = ['up', 'down', 'left', 'right'];
      const scored = dirs.map((d) => {
        const r = trial(st, me.seat, 'move', { direction: d });
        if (!r) return null;
        const p2 = r.st.pos[me.seat];
        const nearest = Math.min(...(r.st.pellets.length ? r.st.pellets.map((x) =>
          Math.abs((x % 10) - (p2 % 10)) + Math.abs(Math.floor(x / 10) - Math.floor(p2 / 10))) : [0]));
        return { d, score: (p2 === 0 && pos !== 0 ? 100 : 0) + (easy ? rnd(10) : nearest) };
      }).filter(Boolean).sort((a, b) => a.score - b.score);
      return scored.length ? M('move', { direction: scored[0].d }) : null;
    }
    case 'fishing': {
      const cast = st.casts?.[me.seat];
      if (!cast) return M('cast', { spot: rnd(3) });
      const react = easy ? 900 + rnd(1200) : 350 + rnd(700);
      return Date.now() >= cast.bite_at + react ? M('reel') : null;
    }
    default: return null;
  }
}

// Spieler uebernimmt Bot-Platz (oder Bot einen Menschen-Platz): Nur die
// Identitaet am Sitz wechselt, Punkte/Hand/Zugreihenfolge/Spielstand
// haengen am Sitz und bleiben unveraendert. Gibt den Sitz zurueck.
export function takeoverSeat(st, seat, user) {
  normalizeState(st);
  const target = seat
    ? st.players.find((x) => x.seat === String(seat))
    : st.players.find((x) => x.is_ai && !x.left);
  if (!target || !target.is_ai || target.left) return null;
  if (st.players.some((x) => !x.is_ai && x.user_id != null && x.user_id === user.id)) return null;
  const replaced = target.display_name;
  target.is_ai = false;
  target.user_id = user.id;
  target.username = user.username ?? null;
  target.display_name = user.display_name ?? user.username ?? 'Spieler';
  delete target.left;
  st.message = `${target.display_name} hat den Platz von ${replaced} übernommen`;
  return { seat: target.seat, replaced_bot: replaced };
}
export function seatToBot(st, seat) {
  normalizeState(st);
  const target = st.players.find((x) => x.seat === String(seat));
  if (!target || target.is_ai) return null;
  const used = new Set(st.players.filter((x) => x.is_ai).map((x) => x.display_name));
  const botName = BOT_NAMES.find((n) => !used.has(n)) || 'Bot Tim';
  const replaced = target.display_name || target.username;
  target.is_ai = true;
  target.user_id = null;
  target.username = null;
  target.display_name = botName;
  delete target.left;
  st.message = `${botName} (KI) spielt für ${replaced} weiter`;
  return { seat: target.seat, bot_name: botName };
}

// Freie Spiele (Tippen/Raten/Arcade): Bot-Takt begrenzen, damit
// Polling den Bot nicht schneller macht als einen Menschen.
const FREE_TYPES = new Set(['heart', 'countdown', 'battlepoints', 'guess', 'card', 'slot', 'word', 'hangman', 'sudoku', 'crossword', 'racing', 'snake', 'blocks', 'flappy', 'labyrinth', 'fishing', 'typing']);
// Bot-Takt wie ein normaler Spieler: Tippen/Arcade schnell genug zum
// Mithalten, Raten/Denken langsamer. Polling macht Bots nicht schneller,
// weil pro runBots-Aufruf jeder Bot hoechstens im Takt zieht.
function botGapMs(type) {
  if (['heart', 'countdown', 'battlepoints'].includes(type)) return 300;
  if (['racing', 'snake', 'labyrinth', 'blocks', 'flappy'].includes(type)) return 450;
  return 1400;
}
// Sitzt kein Mensch mehr (Host Zuschauer/weg, nur Bot Tim/Lisa am Tisch),
// uebernehmen die Bots auch die Host-Schritte (Runde weiter, Rad drehen,
// Bingo-Zahlen ziehen), sonst haengt das Spiel fuer Zuschauer. Mit
// sitzendem Menschen bleibt das Tempo beim Host. Ein Schritt pro
// runBots-Aufruf und Takt, damit Pollen keine Runden ueberspringt.
function botHostAdvance(st, awards) {
  const active = st.players.filter((x) => !x.left);
  if (!active.length || active.some((x) => !x.is_ai) || st.game_over) return null;
  const now = Date.now();
  if (now - (st.bot_last.__host || 0) < 1200) return null;
  let action = null;
  if (st.type === 'wheel') action = 'spin';
  else if (st.type === 'bingo') action = 'draw';
  else if (QUIZ_TYPES.includes(st.type) || ['dice', 'rps', 'coin', 'color', 'reaction', 'penalty'].includes(st.type)) {
    if (st.revealed) action = 'next';
  } else if (st.type === 'citycountry') {
    if (st.revealed || Object.keys(st.answers || {}).length >= active.length) action = 'next';
  } else if (st.type === 'vote') {
    if (Object.keys(st.votes || {}).length >= active.length) action = 'finish';
  }
  if (!action) return null;
  const r = gamePlay(st, '', true, action, {}, awards);
  if (r?.error) return null;
  st.bot_last.__host = now;
  return { seat: null, name: 'Bot-Host', action, status: r.status || null };
}
export function runBots(st, strength = 'normal', maxMoves = 60) {
  normalizeState(st);
  strength = normalizeStrength(strength);
  const moves = [], awards = [];
  st.bot_last = st.bot_last || {};
  let status = null;
  if (st.game_over) return { moves, awards, status: 'ended' };
  for (let step = 0; step < maxMoves && !status; step++) {
    let progressed = false;
    const hostStep = botHostAdvance(st, awards);
    if (hostStep) {
      moves.push(hostStep);
      progressed = true;
      if (hostStep.status === 'ended') status = 'ended';
    }
    for (const p of st.players) {
      if (!p.is_ai || p.left || status) continue;
      if (FREE_TYPES.has(st.type) && Date.now() - (st.bot_last[p.seat] || 0) < botGapMs(st.type)) continue;
      const move = botMove(st, p.seat, strength);
      if (!move) continue;
      const r = gamePlay(st, p.seat, false, move.action, move.body, awards);
      if (r?.error) continue;
      st.bot_last[p.seat] = Date.now();
      moves.push({ seat: p.seat, name: playerName(p), action: move.action });
      progressed = true;
      if (r.status === 'ended') status = 'ended';
      // Zug-Spiele: nach Bot-Zug Schleife neu bewerten (naechster Bot/Mensch)
      if (!FREE_TYPES.has(st.type)) break;
    }
    if (!progressed) break;
  }
  return { moves, awards, status };
}
