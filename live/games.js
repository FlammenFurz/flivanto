/* Snapshot 60 (KI2, 1411-1420): Im Live-Spiele-Menue gibt es
   genau sechs Spiele: Mensch aergere dich nicht, Vier gewinnt,
   Tic-Tac-Toe, Kniffel, Mau-Mau und NEU Domino (🁢, 2-4 Spieler,
   type 'domino' wie in der Engine). Alle anderen Spiele sind aus
   der Live-Auswahl entfernt und nicht startbar.
   Nur Host + Gaeste spielen, keine Bots. */
window.FLIVANTO_LIVE_GAMES = [
  {type:'ludo',title:'Mensch ärgere dich nicht',icon:'🎲',min:2,max:4,category:'board'},
  {type:'vier-gewinnt',title:'Vier gewinnt',icon:'🔴',min:2,max:2,category:'board'},
  {type:'tic-tac-toe',title:'Tic-Tac-Toe',icon:'❌',min:2,max:2,category:'board'},
  {type:'kniffel',title:'Kniffel',icon:'🎲🎲🎲🎲🎲',min:2,max:4,category:'dice'},
  {type:'mau-mau',title:'Mau-Mau',icon:'🃏',min:2,max:4,category:'cards'},
  {type:'domino',title:'Domino',icon:'🁢',min:2,max:4,category:'tiles'}
];
