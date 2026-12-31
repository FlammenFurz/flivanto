/* Snapshot 59 (KI2, 1311-1320): Im Live-Spiele-Menue gibt es
   genau fuenf Spiele: Mensch aergere dich nicht, Vier gewinnt,
   Tic-Tac-Toe, Kniffel und NEU Mau-Mau (🃏, 2-4 Spieler).
   Alle anderen Spiele sind aus der Live-Auswahl entfernt und
   nicht startbar. Nur Host + Gaeste spielen, keine Bots. */
window.FLIVANTO_LIVE_GAMES = [
  {type:'ludo',title:'Mensch ärgere dich nicht',icon:'🎲',min:2,max:4,category:'board'},
  {type:'vier-gewinnt',title:'Vier gewinnt',icon:'🔴',min:2,max:2,category:'board'},
  {type:'tic-tac-toe',title:'Tic-Tac-Toe',icon:'❌',min:2,max:2,category:'board'},
  {type:'kniffel',title:'Kniffel',icon:'🎲🎲🎲🎲🎲',min:2,max:4,category:'dice'},
  {type:'mau-mau',title:'Mau-Mau',icon:'🃏',min:2,max:4,category:'cards'}
];
