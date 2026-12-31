/* Snapshot 56 (KI2, 1011-1020): Im Live-Spiele-Menue gibt es
   NUR zwei Spiele: Mensch aergere dich nicht (echtes Kreuzbrett
   in live.js) und Vier gewinnt (neu, 7x6-Brett in live.js).
   Alle anderen Spiele sind aus der Live-Auswahl entfernt. */
window.FLIVANTO_LIVE_GAMES = [
  {type:'ludo',title:'Mensch ärgere dich nicht',icon:'🎲',min:2,max:4,category:'board'},
  {type:'vier-gewinnt',title:'Vier gewinnt',icon:'🔴',min:2,max:2,category:'board'}
];
