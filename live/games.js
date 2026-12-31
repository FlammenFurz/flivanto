/* Snapshot 86 (KI2, 4011-4020): Katalog geprueft, Daten unveraendert, genau 8 Spiele, kein 9. Bot Tim/Lisa normal + Platz uebernehmbar nur im Raum ohne Live; im Live nur Host+Gaeste. Raum alle 8: 3D/2D von oben oben, eigener Wuerfel Spielerfarbe (Mensch je Spieler, Kniffel aktiver Spieler). Reihenfolge/Typen/Zahlen = Vertrag Raum/Feed/Live, nicht aendern.
   Snapshot 62 (KI2, 1611-1620): Im Live-Spiele-Menue gibt es
   genau acht Spiele: Mensch aergere dich nicht, Vier gewinnt,
   Tic-Tac-Toe, Kniffel, Mau-Mau, Domino, Memory und NEU Quiz
   (❓, 2-4 Spieler, type 'quiz' wie in der Engine, mit KI3/KI4
   ueber den Bericht abgestimmt; Host+Gaeste antworten
   gleichzeitig). Alle anderen Spiele sind aus der Live-Auswahl
   entfernt und nicht startbar. Nur Host + Gaeste spielen, keine Bots. */
window.FLIVANTO_LIVE_GAMES = [
  {type:'ludo',title:'Mensch ärgere dich nicht',icon:'🎲',min:2,max:4,category:'board'},
  {type:'vier-gewinnt',title:'Vier gewinnt',icon:'🔴',min:2,max:2,category:'board'},
  {type:'tic-tac-toe',title:'Tic-Tac-Toe',icon:'❌',min:2,max:2,category:'board'},
  {type:'kniffel',title:'Kniffel',icon:'🎲🎲🎲🎲🎲',min:2,max:4,category:'dice'},
  {type:'mau-mau',title:'Mau-Mau',icon:'🃏',min:2,max:4,category:'cards'},
  {type:'domino',title:'Domino',icon:'🁢',min:2,max:4,category:'tiles'},
  {type:'memory',title:'Memory',icon:'🧠',min:2,max:4,category:'memory'},
  {type:'quiz',title:'Quiz',icon:'❓',min:2,max:4,category:'quiz'}
];
