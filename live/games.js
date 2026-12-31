/* Snapshot 57 (KI2, 1111-1120): Im Live-Spiele-Menue gibt es
   NUR drei Spiele: Mensch aergere dich nicht (echtes Kreuzbrett
   in live.js), Vier gewinnt (7x6-Brett in live.js) und NEU
   echtes Tic-Tac-Toe (3x3-Brett in live.js). Alle anderen Spiele
   sind aus der Live-Auswahl entfernt und nicht startbar. */
window.FLIVANTO_LIVE_GAMES = [
  {type:'ludo',title:'Mensch ärgere dich nicht',icon:'🎲',min:2,max:4,category:'board'},
  {type:'vier-gewinnt',title:'Vier gewinnt',icon:'🔴',min:2,max:2,category:'board'},
  {type:'tic-tac-toe',title:'Tic-Tac-Toe',icon:'❌',min:2,max:2,category:'board'}
];
