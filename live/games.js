/* Snapshot 90 (KI2, 4419): Einzige Katalog-Quelle fuer Live-Spiele.
   live.js baut die Karten hieraus (Filter: genau diese 8 Typen in
   dieser Reihenfolge, kein 9. Spiel, unbekannte Eintraege werden
   ignoriert). Daten unveraendert, nur desc ergaenzt.
   Snapshot 86 (KI2, 4011-4020): Katalog geprueft, genau 8 Spiele.
   Bot Tim/Lisa normal + Platz uebernehmbar nur im Raum ohne Live;
   im Live nur Host+Gaeste, keine Bots. Reihenfolge/Typen/Zahlen =
   Vertrag Raum/Feed/Live, nicht aendern. */
window.FLIVANTO_LIVE_GAMES = [
  {type:'ludo',title:'Mensch ärgere dich nicht',icon:'🎲',min:2,max:4,category:'board',desc:'echtes Kreuzbrett'},
  {type:'vier-gewinnt',title:'Vier gewinnt',icon:'🔴',min:2,max:2,category:'board',desc:'Stein in Spalte werfen'},
  {type:'tic-tac-toe',title:'Tic-Tac-Toe',icon:'❌',min:2,max:2,category:'board',desc:'X beginnt, drei in einer Reihe'},
  {type:'kniffel',title:'Kniffel',icon:'🎲🎲🎲🎲🎲',min:2,max:4,category:'dice',desc:'5 Würfel, jeder in seiner Farbe'},
  {type:'mau-mau',title:'Mau-Mau',icon:'🃏',min:2,max:4,category:'cards',desc:'Karten legen, Bube = Wunschfarbe'},
  {type:'domino',title:'Domino',icon:'🁢',min:2,max:4,category:'tiles',desc:'Stein an ein offenes Ende legen'},
  {type:'memory',title:'Memory',icon:'🧠',min:2,max:4,category:'memory',desc:'Paare finden, Paar = nochmal dran'},
  {type:'quiz',title:'Quiz',icon:'❓',min:2,max:4,category:'quiz',desc:'alle antworten gleichzeitig, Punkte sammeln'}
];
