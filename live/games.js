/* Snapshot 137 KI9 (9182/9184): genau 8 Spiele, kein neues.
   Nur Host+Gaeste in den 20, keine Bots im Live.
   Mensch: EIN Zauber-Wuerfel Brettmitte, aktive Farbe
   leuchtet, rollt gerade Linie hin+zurueck (kein Kreisen),
   Figuren im Weg um+gleiches Feld auf, strikt sequentiell.
   Katalog eingefroren = Vertrag Raum/Live, nicht aendern. */
window.FLIVANTO_LIVE_GAMES = Object.freeze([
  {type:'ludo',title:'Mensch ärgere dich nicht',icon:'🎲',min:2,max:4,category:'board',desc:'echtes Kreuzbrett'},
  {type:'vier-gewinnt',title:'Vier gewinnt',icon:'🔴',min:2,max:2,category:'board',desc:'Stein in Spalte werfen'},
  {type:'tic-tac-toe',title:'Tic-Tac-Toe',icon:'❌',min:2,max:2,category:'board',desc:'X beginnt, drei in einer Reihe'},
  {type:'kniffel',title:'Kniffel',icon:'🎲🎲',min:2,max:4,category:'dice',desc:'5 Würfel, jeder in seiner Farbe'},
  {type:'mau-mau',title:'Mau-Mau',icon:'🃏',min:2,max:4,category:'cards',desc:'Karten legen, Bube = Wunschfarbe'},
  {type:'domino',title:'Domino',icon:'🀄',min:2,max:4,category:'tiles',desc:'Stein an ein offenes Ende legen'},
  {type:'memory',title:'Memory',icon:'🧠',min:2,max:4,category:'memory',desc:'Paare finden, Paar = nochmal dran'},
  {type:'quiz',title:'Quiz',icon:'❓',min:2,max:4,category:'quiz',desc:'alle antworten gleichzeitig, Punkte sammeln'}
].map((g) => Object.freeze(g)));
