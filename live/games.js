/* Snapshot 58 (KI2, 1211-1220): Im Live-Spiele-Menue gibt es
   NUR vier Spiele: Mensch aergere dich nicht, Vier gewinnt,
   Tic-Tac-Toe und NEU Kniffel (2-6 Spieler, 5 Wuerfel in
   Spielerfarbe). Alle anderen Spiele sind aus der Live-Auswahl
   entfernt und nicht startbar. */
window.FLIVANTO_LIVE_GAMES = [
  {type:'ludo',title:'Mensch ärgere dich nicht',icon:'🎲',min:2,max:4,category:'board'},
  {type:'vier-gewinnt',title:'Vier gewinnt',icon:'🔴',min:2,max:2,category:'board'},
  {type:'tic-tac-toe',title:'Tic-Tac-Toe',icon:'❌',min:2,max:2,category:'board'},
  {type:'kniffel',title:'Kniffel',icon:'🎲🎲🎲🎲🎲',min:2,max:4,category:'board'}
];
