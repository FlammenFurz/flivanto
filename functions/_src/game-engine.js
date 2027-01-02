// Snapshot 155 (KI17, Aufgaben 13061-13070): Mensch
// Animations-Dauer = Frontend-Queue exakt (Arschtritt je
// Opfer/Scherben/Blitz/Spruch/Jubel), 10-s-Fenster erst
// nach Queue-Ende. Sonst unveraendert, REPORT.md.
// Snapshot 153 (KI48, Aufgaben 12371-12380): AntiCheat
// versteckte Karten. Server entscheidet weiter alles.
// Repariert: (1) Mau-Mau-Ziehen verriet in der oeffentlichen
// Meldung, ob die verdeckt gezogene Karte legbar ist (Bluff
// weg, Gegner grenzte die Karte ein) - Meldung jetzt neutral,
// legal_cards nur im Ergebnis/der View des Ziehers. (2) Domino-
// Ziehen verriet ebenso, ob der verdeckte Stein an ein Ende
// passt - neutral. (3) Domino-Eroeffnung nannte Pasch/Stein
// des Eroeffners - neutral erster Stein. (4) Alt-Meldungen mit
// diesen Lecks werden in scrubMessage generisch ersetzt.
// (5) Reparatur-Neuausteilen/-Mischen (Mau/Domino/Memory/Quiz)
// war aus oeffentlichem Material + 32-Bit-Seed nachrechenbar/
// brute-forcebar (eigene Hand = Seed-Orakel) - Seed jetzt mit
// ephemerem Server-Geheimnis des Isolates gemischt, nie in
// View/State, Polls im selben Isolate bleiben stabil.
// (6) runBots: Mau-Karte nur bei echtem play_card im Bot-Move.
// (7) Geheimnis-Alt-Feld-Varianten (drawn_tile/opponent_tiles/
// hidden_tiles/memory_deck/quiz_correct/...) erben nie.
// Genau 8 Spiele, Kern/410/Roboter/Wallet/Admin/Update wie 152.
// Snapshot 142 (KI9, Aufgaben 9681-9690): Genau 8 Spiele
// doppelt gesperrt (ACTIVE-Liste UND Katalog), Mensch
// Pflichtwurf/Blitz auch fuer gegangene/beendete Sitze leer,
// Live-Quiz-Timeout laeuft serverseitig ohne Bot-Antwort,
// Server-Wuerfel auch ueber 2^32 unverzerrt, Cleanup loescht
// aktives Solo-Spiel (frischer State) nicht mehr als stale,
// neuerer leerer Doppel-Warteraum weicht aktivem Spiel mit
// Gaesten (genau 1 Raum), Leave-Plan kennt finished/lobby,
// Live-Marker-Varianten (live_game/live-game/invited) erkannt
// und gameInit startet Live nur mit Host/Gaesten (kein Bot-
// Sitz, Marker bleibt im Zustand), Geheimnis-Alt-Felder
// (answer_key/opponent_hand/...) erben nie in Neustart/View.
// Snapshot 140 (KI9, Aufgaben 9481-9490): Raum genau 1 auch
// bei already_left-Retry (andere Raeume werden mit verlassen,
// ehrlich gezaehlt statt 0), Gast-Leave ohne Bot/left-Erfolg
// wirft statt Geist-Sitz (Mitgliedschaft bleibt, Retry geht),
// Doppel-Warteraum sofort weg (nicht erst nach 15 Min.),
// Wuerfel serverseitig unverzerrt (Rejection-Sampling statt
// Modulo-Bias), genau 8 Spiele eingefroren geprueft.
// Snapshot 137 (KI6, Aufgaben 9151-9160): Spiele/Raum.
// Genau 8 Spiele (Katalog eingefroren), Raum bei Tab/App weg
// beendet (Leave unten), genau 1 Raum je Nutzer, Ersteller
// ist Spieler-Mitglied. Repariert: (1) Ersteller-Heilung im
// Cleanup griff nur bei leerem frischem Warteraum - fehlte
// die Mitgliedschaft bei Gaesten oder im laufenden Spiel
// (Erstell-Race), blieb der Ersteller draussen und der Raum
// wurde spaeter als Waise geloescht; jetzt Heilung bei
// frischem Raum ODER frischem Spielstand (waiting/playing,
// alte Waise wird weiter nicht wiederbelebt). (2) Ein
// Loeschfehler im Cleanup brach alle weiteren Raeume ab -
// jetzt je Raum ehrlich weiter, room_ids = echt geloescht.
// (3) Fehler beim Mit-Verlassen eines anderen eigenen Raums
// gab 503 und liess die restlichen Raeume stehen (Retry traf
// already_left und raeumte nie nach) - jetzt je Raum weiter,
// other_rooms_failed meldet den Rest ehrlich. (4) Bot-
// Uebernahme bei Gast-Leave: 12 statt 4 Versions-Retrys,
// sonst Geist-Sitz bei gleichzeitigen Quiz-Antworten.
// Snapshot 137 (KI2, Aufgaben 8911-8920): Mensch: genau EIN
// gemeinsamer Wuerfel (Mitte, ludoSharedDie/die/shared_die,
// dice_count 1; dice_by_player nur noch Alt-Daten, keine
// Anzeige-Wuerfel je Spieler). 10 s erst NACH Animation:
// Wuerfel-Animation gibt volle 10 s Ziehzeit ab ihrem Ende
// (vorher nur Restzeit von vor dem Wurf, z. B. 1 s nach 9 s
// Warten), Zug-Animation volle 10 s fuer den naechsten Zug;
// System-Timeout-Wurf bekommt kein neues Fenster (System
// zieht selbst, Pflichtwurf inklusive). Pflichtschlagen/
// Arschtritt/Blitz unveraendert geprueft. Raum: Tab/App weg
// = Leave (Host beendet+loescht, Gast Sitz an Bot/frei,
// genau 1 Raum je Nutzer), Cleanup heilt Ersteller als
// Spieler-Mitglied, loescht aeltere Doppelraeume auch mit
// Gaesten wenn wartend/State alt (aktiv spielend nie
// gekickt), verwaist nur bei altem State. Texte kurz.
// Snapshot 134 (KI6, Aufgaben 8851-8860), Version 2027.01.02-133,
// Router delegiert Leave/Cleanup hierher (eine Wahrheit, s.
// AUDIT134-KI6). Leave ohne Eligibility-Gate: wer drin ist,
// muss immer raus koennen (sonst bleibt Host-Raum als Leiche).
// Snapshot 133 (KI6, Aufgaben 8751-8760), Version 2027.01.02-133,
// Frontend games/mensch3d133.js: Genau 8 Spiele, Server entscheidet,
// Mensch Safe/Arschtritt/Blitz/10s/Ziel-Tanz. Repariert: Cleanup
// loescht auch beendete Raeume >24h, verwaiste Raeume ohne Host-
// Mitglied (>15 Min. Gnade fuer Erstell-Race) und aeltere Doppel-
// Raeume desselben Hosts ohne andere Menschen (neuester bleibt);
// Leave eines schon beendeten Raums loescht Chat/Verlauf nicht mehr
// (nur Mitgliedschaft weg, Cleanup nach 24h). Nutzerttexte kurz.
// Regeln sonst wie Snapshot 129 (KI9, Aufgaben 8381-8390):
// Genau 8 Spiele, Mensch Safe/Pflichtwurf-Arschtritt/Blitz/
// 10-s-Systemzug/Ziel tanzt dauerhaft wie 127/128. Repariert:
// (1) Fake-Voice: Magic-Bytes + Null-Padding ging als WebM/Ogg/
// MP4 durch - jetzt Strukturpflicht (WebM Segment/Tracks/A_OPUS/
// Cluster/SimpleBlock, Ogg Seiten-CRC/Serial/OpusHead+Tags+Audio-
// Seite, MP4 moov/mp4a/trak + echtes mdat). Kein Decode im Worker,
// ein handgebauter Container mit allen Markern bleibt ehrlich
// Restrisiko. (2) Voice-Pagination: Cursor/limit jenseits
// MAX_SAFE_INTEGER wurden ungenau gebunden - ehrlich 400.
// (3) Wallet-Overflow: Awards je Eintrag hart auf 0..1000 ganze
// Punkte gekappt (legit max. Domino/Mau-Handwerte < 1000), Scores
// waren schon gedeckelt. (4) NEUE RAUM-REGEL (Hats 23:08, nur
// Spiele): Tabwechsel/App-Hintergrund/Back = Raum verlassen.
// handleGameRoomLeave unten: Host geht -> Raum beendet UND
// geloescht (Kinder-Zeilen + Raum, Liste zeigt ihn nie wieder),
// Gast im Spiel -> Bot uebernimmt den Sitz (Spiel laeuft weiter),
// Gast wartend/Zuschauer -> Platz frei, genau 1 Raum je Nutzer
// (andere eigene Raeume werden gleich mit verlassen),
// cleanupStaleGameRooms loescht alte wartende/laufende Raeume
// (>2 h ohne Aktivitaet), damit die Liste keine alten Raeume
// zeigt. Verdrahtung Router/Frontend s. AUDIT129-KI9.md.
//
// Snapshot 127 (KI4, Aufgaben 8131-8140): Genau 8 Spiele,
// Server entscheidet, Mensch ein Wuerfel je Spieler bei den
// Figuren, Animationen strikt nacheinander, Ziel tanzt
// dauerhaft, Scherben/Arschtritt/Blitz, 10 s/Zug System
// automatisch, Werfen-Pflicht sonst Blitz eigene Figur, Safe-
// Felder schlagfrei. Repariert: (1) Sitz "__proto__" fehlte in
// goal_tokens_by_seat/dancing_by_seat/goal_counts (plain {}
// setzte den Prototyp statt eines Eintrags) - Ziel-Tanz je
// Sitz jetzt in Sitz-Maps ohne Prototyp, JSON-Roundtrip ok.
// (2) Normalize schrumpfte last_move: capture_tokens verlor
// weitere echte Wurf-Figuren, wenn eine andere Figur schon
// geworfen hatte, und penalty.missed_captures verlor alle
// verpassten Opfer ausser denen der Straf-Figur - erster Poll
// zeigte weniger Arschtritt/Blitz-Infos als der Zug selbst.
// Jetzt bleiben alle geprueften Wurf-Optionen/Opfer stehen.
// (3) diceByPlayer (Direktaufruf) gab Junk-Wuerfel weiter
// (99, Kniffel [1,2,3,4,99]) - nur echte Wuerfel 1..6 je Sitz.
// Regeln sonst wie Snapshot 126.
//
// Snapshot 126 (KI3, Aufgaben 8021-8030), Version 2027.01.01-123:
// Genau 8 Spiele, Server entscheidet Zuege/Wuerfel/Punkte/
// Sieger, versteckte Karten/Quiz-Antworten nie in Views,
// Mensch Safe 5/15/25/35 + Start 0/10/20/30 schlagfrei, Werfen-
// Pflicht sonst Blitz eigene Figur ins Haus, 10-s-Deadline
// System automatisch, Ziel tanzt dauerhaft (dancing_tokens),
// Bots klar Bot Tim/Lisa + Platz uebernehmbar, Live nur
// Host+Gaeste ohne Bots. Repariert: (1) Bot-Lookalike-Spoofs
// ("🤖️ Bot Tim (KI)" mit Variation-Selector, "[KI] Bot Tim",
// "Bot-Tim"/"BotTim"/"Bot Tim.", Vollbreite, kyrillische
// Homoglyphen, "Böt Tím") standen optisch doppelt neben dem
// echten Bot, weil der Namensvergleich nur Case/(KI)/🤖 sah -
// Schluessel jetzt NFKC-/Diakritika-/Homoglyph-gefaltet,
// eingeklammerte KI/AI/Bot-Marker werden entfernt, der echte
// Bot weicht aus (gamePlayer/normalize/takeover/seatToBot).
// (2) Junk-Wurzel nicht idempotent: Leer-Fallback fehlten
// type/move_count/attempts/title/bot_last (Felder kamen erst
// beim zweiten Poll dazu), parseState-Fehler lieferte nur
// {players,scores}, und Nicht-Plain-Wurzeln (Date/Map/Number/
// TypedArray) wurden mutiert zurueckgegeben (JSON davon ist
// String/Zahl, gespeicherter Zustand wechselte beim Lesen) -
// jetzt ein vollstaendiger, idempotenter Leer-Zustand.
// Regeln sonst wie Snapshot 125. Refs ?v=128, mensch3d128.js.
//
// Snapshot 125 (KI9, Aufgaben 7981-7990), Version 2027.01.01-121:
// Genau 8 Spiele, Server entscheidet Zuege/Wuerfel/Punkte/
// Sieger, versteckte Karten/Quiz-Antworten nie in Views,
// Mensch Safe 5/15/25/35 + Start 0/10/20/30 schlagfrei, Werfen-
// Pflicht sonst Blitz eigene Figur ins Haus, 10-s-Deadline
// System automatisch, Ziel-Tanz dauerhaft, Bots klar Bot
// Tim/Lisa + Platz uebernehmbar, Live nur Host+Gaeste ohne Bots,
// Bots/Test-Bots nie Dating (Engine traegt keine Dating-Felder,
// Bot-Sitze user_id/username null). Repariert: Bot-Kennzeichnung
// war spoofbar - ein Mensch konnte sich woertlich wie das Bot-
// Label nennen ("🤖 Bot Tim (KI)", auch "bot tim"/"🤖 Daniel
// (KI)"/nur Username) und stand dann mit identischem Namen wie
// der echte Bot in Anzeige/Ranking/Message, waehrend die
// Vereindeutigung (Snapshot 105) nur den exakten Namen "Bot Tim"
// sah und der Bot nicht auswich. Jetzt werden 🤖/(KI)-Marker bei
// Nicht-Test-Bot-Menschen in gamePlayer/normalizeState/
// takeoverSeat entfernt und Bot-Namen case-/marker-insensitiv
// vereindeutigt (Bot weicht aus); echte Test-Bots behalten ihr
// 🤖. Regeln sonst wie Snapshot 124.
//
// Snapshot 124 (KI4, Aufgaben 7831-7840), Version 2027.01.01-120:
// Genau 8 Spiele, Server entscheidet Zuege/Wuerfel/Punkte/
// Sieger, versteckte Karten/Quiz-Antworten nie in Views,
// Bots klar Bot Tim/Lisa (normale Staerke) + Platz uebernehmbar
// bei gleichem Zustand, Live nur Host+Gaeste ohne Bots, Mensch
// Safe 5/15/25/35 + Start 0/10/20/30 schlagfrei, Werfen-Pflicht
// sonst Blitz eigene Figur ins Haus (Arschtritt beim Werfen),
// 10-s-Deadline System automatisch, Animationen nie zeitgleich
// (Queue-Vertrag), Ziel-Tanz dancing_tokens dauerhaft.
// Repariert: (1) Deep-Junk (Symbol/BigInt/Funktion, eigenes
// toString/valueOf wie {toString:0} aus JSON, Nicht-Plain-Objekte,
// werfende Getter, zu tiefe/grosse Teilbaeume) an EINER Stelle
// (scores/winner_seat/turn/last_move/last_roll u. a.) liess
// Normalize werfen und den GANZEN Zustand als leer/disabled
// zurueckgeben bzw. BigInt ueberlebte bis zum JSON-Speichern -
// jetzt wird solcher Junk ehrlich zu null bereinigt, das Spiel
// bleibt bestehen und ist JSON-sicher/idempotent. (2) Punkte
// strikt gelesen: [999999]/true/{valueOf} minteten per Number()-
// Coercion Punkte, nur echte Zahl/Ziffern-String zaehlt.
// (3) takeoverSeat verweigerte als einziger Bot-Weg den Live-
// Kontext nicht (Bot-Platz im Live uebernehmbar, obwohl Live
// nur Host+Gaeste ohne Bots ist) - jetzt null wie seatToBot/
// botMove/runBots. (4) Overflow: animation_seq-Kappe 1e9 liess
// die naechste Animation die seq/ID wiederverwenden (Queue-
// Eintrag >1e9 fiel in Normalize raus, seq sprang auf 0/1) -
// Kappe jetzt MAX_SAFE_INTEGER-1; move_count/attempts/round-
// Kappen (100000/99999) liessen Zaehler/Event-IDs in sehr
// langen Partien zurueckspringen - auf 10 Mio. angehoben.
// Regeln sonst wie Snapshot 123.
//
// Snapshot 123 (KI3, Aufgaben 7721-7730), Ziel 2027.01.01-119:
// Genau 8 Spiele, Server entscheidet Zuege/Wuerfel/Punkte/
// Sieger, versteckte Karten/Quiz-Antworten nie in Views,
// Bots klar Bot Tim/Lisa + Platz uebernehmbar, Live nur
// Host+Gaeste ohne Bots, Mensch ein Wuerfel je Spieler/
// Animationen nacheinander/Ziel-Tanz/10s/Pflicht-Werfen/
// Blitz/Safe. Engine erneut sehr pingelig geprueft
// (Deep-Junk inkl. {toString:0} alle 8, Bot-Partien,
// View-/History-Leaks, Proto-Sitze). Repariert: bot_last
// falschen Typs (z.B. BigInt) und kaputtes memory_cards
// (BigInt) ueberlebten Normalize und liessen das JSON-
// Speichern werfen. Frontend-Fixes s. games.js (Proto-
// Sitze, Junk-Objekte). Refs ?v=119, mensch3d123.js.
//
// Snapshot 122 (KI3, Aufgaben 7621-7630), Ziel 2027.01.01-118:
// Genau 8 Spiele, Server entscheidet Zuege/Wuerfel/Punkte/
// Sieger, versteckte Karten/Quiz-Antworten nie in Views,
// Bots klar Bot Tim/Lisa + Platz uebernehmbar, Live nur
// Host+Gaeste ohne Bots, Mensch ein Wuerfel je Spieler/
// Animationen nacheinander/Ziel-Tanz/10s/Pflicht-Werfen/
// Blitz/Safe. Engine erneut sehr kleinlich geprueft:
// 320 Partien alle 8 (Bot/Bot + Mensch/Bot, Legalzuege,
// Normalize-Idempotenz, View-Leaks je Schritt), Regel-
// Proben Mau (7-Stapel/8/Ass/Bube-Wunsch/letzte Karte),
// Domino-Blocked, Memory/Quiz/Kniffel-Fehlerzuege, Ludo
// 6=nochmal, Finish/Awards genau einmal, Live-runBots
// bewegt keine Bots, takeover/seatToBot alle 8 - keine
// Engine-Aenderung noetig. Frontend-Fixes s. games.js
// (Vier/TTT last_move ohne Reihe/Bruch crashte Render,
// Ludo-tokens falscher Typ). Refs ?v=118, mensch3d122.js.
//
// Snapshot 121 (KI4, Aufgaben 7531-7540), Ziel 2027.01.01-117:
// Genau 8 Spiele, Server entscheidet, Mensch Safe/Pflichtwurf/
// Blitz/10-s-Auto/Ziel-Tanz wie 120, keine versteckten Karten/
// Antworten in Views, Bots erkennbar. Repariert: (1) Live-Leave
// (legacy.js) loeschte per Hand-Reset auch bei Nicht-Zug-Leave
// den offenen Mensch-Wuerfel/Pflichtwurf, Kniffel-Wurf und
// Mau-Strafziehen des Spielers am Zug und setzte beendete
// Spiele per Leave wieder auf active - jetzt nur left +
// Engine-Normalize, Wiederbeitritt ehrlich 409 statt Fake-
// already. (2) Normalize gab den Zug nach Zug-Leave korrekt
// weiter, die Nachricht nannte aber weiter den Gegangenen als
// Beginnenden (alle Spiele ausser Quiz, Domino-Eroeffner
// inklusive) - unveraendert stale Nachricht wird jetzt auf den
// echten Spieler am Zug gesetzt (idempotent).
//
// Snapshot 120 (KI4, Aufgaben 7431-7440), Version 2027.01.01-116:
// Genau 8 Spiele, Server entscheidet Wuerfel/Karten/Punkte/
// Sieger, Mensch Safe 5/15/25/35 + Start 0/10/20/30 nicht
// werfbar, Werfen-Pflicht (wer kann und nicht wirft oder die
// 10 s verstreichen laesst: Blitz, eigene Figur ins Haus),
// 10-s-System-Auto per tick/runBots/verspaeteter Aktion,
// anderer erst nach Zug-/Animationsende (nie zeitgleich),
// Ziel-Tanz-Flag dauerhaft. 120: Engine in vielen
// simulierten Partien/Fuzz erneut geprueft (Mensch inkl.
// Sitz 0, Pflichtwurf/Blitz, Safe, Timeout, Ziel-Tanz,
// Normalize-Idempotenz, alle 8 Spiele per Bots) - keine
// Server-Aenderung noetig; Client-Fixes s. games/games.js
// + games/mensch3d120.js (Sitz-0-Wuerfel, Geister-Ziel/
// Blitz, Symbol-sicher). Regeln sonst wie Snapshot 119.
//
// Snapshot 119 (KI4, Aufgaben 7331-7340), Version 2027.01.01-115:
// Genau 8 Spiele, Server entscheidet Wuerfel/Karten/Punkte/
// Sieger, Mensch Safe 5/15/25/35 + Start 0/10/20/30 nicht
// werfbar, Werfen-Pflicht (wer kann und nicht wirft oder die
// 10 s verstreichen laesst: Blitz, eigene Figur ins Haus),
// 10-s-System-Auto per tick/runBots/verspaeteter Aktion,
// anderer erst nach Zug-/Animationsende (nie zeitgleich),
// Ziel-Tanz-Flag dauerhaft. Repariert: Wuerfel-Anzeige und
// Spruch trugen keine Bot-Kennzeichnung - dice_by_player hatte
// nur is_ai, last_rolls/last_roll (Mensch + Kniffel, State und
// View inkl. ludo-Nest) und last_spruch/spruch hatten gar kein
// is_ai/is_bot/bot_label, ein Bot war dort nur am Namen
// erkennbar, anders als View/Ranking/Winner/runBots sonst
// (Snapshot 114/118). Jetzt frisch vom Sitz abgeleitet
// (Takeover/Sitz->Bot aktualisiert Name + Label mit).
// (2) Normalize war bei umbenanntem Sitz nicht idempotent:
// captured_tokens verwies auf einen Sitz, den es nicht mehr
// gab (tokens-Fremd-Key wurde erst am Normalize-Ende gekappt,
// die last_move-Pruefung lief vorher dagegen) - erster Poll
// zeigte Arschtritt/Event/Spruch, zweiter loeschte sie.
// Captures zaehlen jetzt nur fuer echte Spieler-Sitze.
// Regeln sonst wie Snapshot 118.
//
//// Snapshot 118 (KI4, Aufgaben 7231-7240):
// Genau 8 Spiele, Server entscheidet Wuerfel/Karten/Punkte/
// Sieger, Mensch Safe 5/15/25/35 + Start 0/10/20/30 nicht
// werfbar, Werfen-Pflicht (wer kann und nicht wirft oder die
// 10 s verstreichen laesst: Blitz, eigene Figur ins Haus),
// 10-s-System-Auto per tick/runBots/verspaeteter Aktion,
// anderer erst nach Zug-/Animationsende, Bots klar
// gekennzeichnet, versteckte Karten/Antworten nie in Views.
// Repariert: (1) Quiz-Bot-Antworten in runBots/quizAdvance,
// Quiz-Aufloesungs-Ergebnisse (Reveal/Host-Finish/Altbestand)
// und takeoverSeat/seatToBot-Ergebnisse trugen kein
// is_bot/bot_label - ein Bot war dort nur am Namen/is_ai
// erkennbar, anders als View/Ranking/Winner/runBots sonst.
// (2) runBots ignorierte die maxMoves-Kappe im Live-Kontext:
// Kappe 0/kaputt (0/-1/'1'/true/null/NaN) fuehrte trotzdem
// den Mensch-System-Timeout aus und mutierte den Zustand -
// Kappe wird jetzt vor dem Live-Zweig geprueft. (3) Quiz-
// History aus Altbestand konnte eine Aufloesung derselben
// Frage aus einer Vorrunde enthalten und verriet in der
// View die richtige Antwort der laufenden Frage - solche
// Eintraege fallen jetzt in Normalize raus. Regeln sonst
// wie Snapshot 117.
//
// Snapshot 117 (KI4, Aufgaben 7131-7140):
// Genau 8 Spiele, Server entscheidet Wuerfel/Karten/Punkte/
// Sieger, Mensch Safe 5/15/25/35 + Start 0/10/20/30 nicht
// werfbar, Werfen-Pflicht (wer kann und nicht wirft oder die
// 10 s verstreichen laesst: Blitz, eigene Figur ins Haus),
// 10-s-System-Auto per tick/runBots/verspaeteter Aktion,
// Animation-Queue strikt nacheinander (anderer erst nach
// Animationsende), Ziel-Figuren tanzen dauerhaft, Bots klar
// gekennzeichnet (BOT_NAMES/is_bot/bot_label, Live ohne Bots).
// Repariert: Ziel-Tanz-Vertrag war in Zug-Ergebnissen luecken-
// haft - Move (auch Sieg), Bot-Move/-Roll, System-Timeout
// (Eintrag + top-level), Timeout-Tick/verspaetete Aktion und
// animation_pending-Fehler trugen nur goal_dance/goal_tokens
// oder gar keine Tanz-Felder, dancing_tokens/dance_pending_
// tokens/by_seat/counts/complete fehlten dort, obwohl State,
// View, Roll und Warte-Tick sie lieferten (Frontend, das das
// Ergebnis liest, sah die ankommende Ziel-Figur nicht als
// dance_pending und schon tanzende Figuren gar nicht). Jetzt
// liefern alle Mensch-Ergebnis-Pfade den vollstaendigen,
// frisch abgeleiteten Tanz-Zustand als Kopie (keine State-
// Referenz). Regeln sonst wie Snapshot 116.
//
// Snapshot 116 (KI4, Aufgaben 7031-7040), Version 2027.01.01-112:
// Genau 8 Spiele, Server entscheidet Wuerfel/Karten/Punkte/
// Sieger, Mensch Safe 5/15/25/35 + Start 0/10/20/30 nicht
// werfbar, Werfen-Pflicht (wer kann und nicht wirft oder die
// 10 s verstreichen laesst: Blitz, eigene Figur ins Haus),
// 10-s-System-Auto per tick/runBots/verspaeteter Aktion,
// Animation-Queue strikt nacheinander (nie zeitgleich),
// dancing_tokens dauerhaft im State, Bots klar gekennzeichnet
// (BOT_NAMES/is_bot/bot_label, Live ohne Bots). Repariert:
// (1) Figur, die schon im Ziel tanzt und im Ziel weiterzieht,
// fiel wieder auf dance_pending statt dauerhaft zu tanzen -
// pending ist jetzt nur die echte Ankunft von der Laufstrecke.
// (2) Verwaiste Queue-Eintraege (aktiv/zukuenftig ohne laufende
// Animation, z. B. nach kaputter/ferner Zukunfts-Animation)
// liessen den naechsten Zug zu, waehrend die Queue noch eine
// Animation zeigte, oder reihten ihn 60+ s dahinter ein -
// Normalize behaelt jetzt nur erledigte Historie + die echte
// laufende/eingereihte Animation, alles andere faellt ehrlich
// raus (seq wird nie wiederverwendet). (3) String-/Objekt-
// Flags wie is_ai/left/game_over/draw="false" machten per
// Truthiness einen Menschen zum Bot, einen Sitz gegangen und
// ein laufendes Spiel beendet/Unentschieden - Flags werden
// jetzt strikt gelesen (true/1/'1'/'true', sonst false).
// Regeln sonst wie Snapshot 115.
//
// Snapshot 115 (KI4, Aufgaben 6931-6940), Version 2027.01.01-111:
// Spiel-Engine komplett nachgeprueft (1800 Partien 2 Spieler:
// alle 8 Spiele je 100x Bot/Bot + 100x Mensch/Bot normal + 25x
// leicht, dazu 600 Partien 3/4 Spieler, 200 Partien mit JSON-
// Round-Trip je Poll, Regel-Proben und 20.000er Fuzz - alles
// ohne Fehler): Server entscheidet Wuerfel/Zug/Sieger (Override-
// Felder abgelehnt, keine Mutation), Mensch Safe 5/15/25/35 +
// Start 0/10/20/30 nicht werfbar, Werfen-Pflicht (wer kann und
// nicht wirft oder die Zeit verstreichen laesst: Blitz, eigene
// Figur ins Haus; Normal-Bot 0x in 50 Partien, leicht fehlbar),
// 10-s-Zug mit System-Auto per tick/runBots/verspaeteter Aktion,
// anderer erst nach Animationsende (409 animation_pending ohne
// Mutation, Deadline startet erst danach), dancing_tokens +
// dance_pending_tokens dauerhaft im State (Ankunft = pending,
// danach dauerhaft tanzend), genau 8 Spiele eingefroren, Bots
// erkennbar (BOT_NAMES/is_bot/bot_label, Live ohne Bots),
// versteckte Karten/Quiz-Antworten/Memory-Symbole leaken nie
// in Views (Spieler/Zuschauer). Repariert: gameError warf bei
// Symbol-/Array-mit-Symbol-Status (status>=503-Coercion) und
// gameRandom bei Array-mit-Symbol/werfendem valueOf - beide
// liefern jetzt ehrlich 400/invalid_move bzw. 0 statt zu werfen,
// wie der Rest der Engine. Regeln sonst wie Snapshot 114.
//
//// Snapshot 114 (KI4, Aufgaben 6831-6840): Bots sind jetzt hart
// als Bots gekennzeichnet - ein KI-Sitz kann keinen Menschen-
// Namen mehr tragen (gamePlayer/normalizeState akzeptieren fuer
// is_ai nur Namen aus BOT_NAMES, alles andere wird der erste
// freie Bot-Name; vorher hiess ein Bot z. B. "Daniel" und war
// nur am is_ai-Flag erkennbar). Spieler tragen zusaetzlich
// is_bot (= is_ai) im State und bot_label ("🤖 Bot Tim (KI)")
// in View/Ranking/Winner/runBots-/Timeout-Eintraegen.
// GAMES/ACTIVE_GAME_TYPES/BOT_NAMES sind eingefroren: genau die
// 8 Spiele, keine 9. ID kann zur Laufzeit dazukommen, andere
// IDs lehnt die Engine weiter ehrlich ab (game_rebuilding).
// Mensch-Fehler haben ehrliche Codes statt pauschal
// invalid_move (roll: not_your_turn/wrong_phase, move:
// invalid_token/not_your_turn/wrong_phase, finish: host_only;
// reason = Code, retryable wie Snapshot 112). Deadline-View
// nennt das Auto-System explizit (auto_timeout/system_auto/
// timeout_action 'tick'). Regeln sonst wie Snapshot 113:
// 10-s-Zug (System wuerfelt/zieht automatisch per tick/
// runBots/verspaeteter Aktion), Werfen-Pflicht (wer kann und
// nicht wirft: Blitz, eigene Figur ins Haus; Safe 5/15/25/35
// + Start 0/10/20/30 schuetzen), dancing_tokens dauerhaft im
// State, Server entscheidet Wuerfel/Zug/Sieger (Override-
// Felder werden abgelehnt).
//
// Snapshot 113 (KI4, Aufgaben 6731-6740): Animation-Queue-Infos
// strikt nacheinander - persistente animation_queue (max. 8
// Eintraege {seq,id,kind,seat,next_seat,started_at,until,
// duration_ms,starts_turn,sequential}, seq monoton steigend,
// jeder started_at >= until des Vorgaengers, nie zeitgleich;
// ein Schritt waehrend laufender Animation wird ehrlich dahinter
// eingereiht statt die laufende zu ueberschreiben). View/
// Ergebnisse/Tick/runBots liefern animation_queue (mit abgeleitetem
// status done/active/queued, position, starts_in_ms) +
// animation_queue_length/-pending/-next top-level und im
// ludo-Nest. Altbestand/Faelschungen (ueberlappende, doppelte,
// falsche Sitz-/ID-/Dauer-Eintraege) werden in Normalize
// bereinigt, fehlende Queue aus der laufenden Animation
// rekonstruiert, andere Spiele tragen das Feld nicht.
// Timeout-Ergebnisse (tick/verspaetete Aktion) tragen jetzt auch
// dice/value/movable/captured/penalty_token/animation top-level
// (nicht nur in moves[0]). Regeln sonst wie Snapshot 112: genau
// 8 Spiele, Server entscheidet Wuerfel/Zuege/Punkte/Sieger,
// Mensch 10-s-Deadline (System wuerfelt/zieht automatisch),
// Werfen-Pflicht (wer kann und nicht wirft: Blitz, eigene Figur
// ins Haus; Safe 5/15/25/35 + Start 0/10/20/30 schuetzen),
// Ziel-Tanz dauerhaft im State (dancing_tokens), jeder Spieler
// eigener Wuerfel (last_rolls/dice_by_player).
//
// Snapshot 112 (KI4, Aufgaben 6631-6640), Version 2027.01.01-108:
// Genau 8 Spiele serverseitig (alte/unbekannte IDs ehrlich
// game_rebuilding), Mensch Safe 5/15/25/35 + Start 0/10/20/30
// nicht werfbar und mit mehreren eigenen Figuren stapelbar,
// Werfen-Pflicht (wer kann und nicht wirft: Blitz, eigene Figur
// ins Haus), 10-s-Zug-Deadline serverseitig (System wuerfelt/
// zieht automatisch, anderer erst nach Zug-/Animationsende),
// dancing_tokens dauerhaft im State, Bots klar erkennbar
// (Bot Tim/Lisa, is_ai, user_id null; echter Spieler ersetzt Bot
// bei gleichem Sitz-Zustand; Live nur Host+Gaeste, keine Bots -
// runBots/botMove/seatToBot verweigern bei Live-Marker, der
// Live-Pfad ruft sie gar nicht erst auf). Server entscheidet
// Wuerfel/Zuege/Punkte/Sieger, versteckte Karten/Quiz-Antworten
// leaken nie in Views. Keine Fremd-Medien-Referenzen in dieser
// Datei (geprueft, Aufgabe 6638). NEU: jede Fehlerantwort traegt
// ehrlich reason (= Code) + retryable (gameError/gvFail unten:
// true nur bei 429/503 und den Warte-Zustaenden
// animation_pending/not_started/question_running, sonst false -
// gleicher Retry hilft dann nicht, Eingabe/Zustand muss sich
// aendern). Regeln sonst wie Snapshot 111.
//
// Snapshot 111 (KI4, Aufgaben 6531-6540): Lustige Spruch-Events
// bei Mensch - der Server waehlt je Ereignis einen Spruch aus
// LUDO_SPRUECHE (capture=Arschtritt/Scherben, lightning=Blitz
// bei verpasstem Pflichtwurf, goal=Ziel-Tanz, safe, out,
// six, stuck, must_capture, timeout=System zieht nach 10 s,
// win; nie derselbe wie der vorige). Vertrag: st.last_spruch
// {id,kind,seat,name,text,at} dauerhaft im State, dazu
// last_move.spruch, event.spruch/spruch_text, Ergebnis-/
// runBots-/Tick-spruch, View spruch/last_spruch/spruch_text
// top-level + im ludo-Nest und der Spruch in der message.
// Altbestand wird nie vertraut: Normalize liest nur id+kind+
// seat gegen den Pool und rendert den Text frisch mit dem
// aktuellen Namen (gefaelschter Text/unbekannte ID/falsche
// Ereignis-Art fallen raus, andere Spiele tragen kein
// last_spruch). Regeln wie Snapshot 110: 10-s-Deadline mit
// System-Wurf/-Zug, Werfen-Pflicht/Blitz ins Haus (Safe
// 5/15/25/35 + Start 0/10/20/30 schuetzen), Arschtritt-/
// Scherben-Event, dancing_tokens dauerhaft, Animations-
// Sperre strikt sequenziell (anderer erst nach Queue-Ende),
// ein Wuerfel je Spieler, genau 8 Spiele, Bots klar
// gekennzeichnet (Bot Tim/Lisa, is_ai, user_id null),
// Server entscheidet Wuerfel/Zuege/Sieger.
//
// Snapshot 110 (KI4, Aufgaben 6431-6440): Wuerfel-Animation
// frisst die Ziehzeit nicht mehr - wer spaet im 10-s-Fenster
// wuerfelte, hatte nach der 980-ms-Animation remaining_ms=0
// und das System zog (bei Pflichtwurf: Blitz), bevor er die
// Figur waehlen konnte. Jetzt verschiebt ein eigener/Bot-Wurf
// (nicht System-Timeout-Wurf) das Fenster um die Animations-
// dauer: nutzbar bleibt 10 s minus Zeit vor dem Wurf, der
// Countdown laeuft erst nach Animationsende weiter (auch bei
// Haus-Versuchen). Normal-Bot verpasst den Pflichtwurf nicht
// mehr (konstruiert 9/200: Ziel-Bonus schlug Wurf-Bonus);
// leicht bleibt dokumentiert fehlbar (Blitz wie jeder).
// Genau 8 Spiele, Safe 5/15/25/35 + Start 0/10/20/30,
// Werfen-Pflicht/Blitz, Ziel-Tanz dauerhaft, Bots erkennbar.
//
// Snapshot 109 (KI4, Aufgaben 6331-6340): dancing_tokens & Co.
// stehen jetzt dauerhaft im gespeicherten State (ludoSyncGoalDance
// bei Normalize/Zug/Blitz-Strafe/Spielstart, immer frisch aus den
// Ziel-Positionen 40..43 abgeleitet - gefaelschte Alt-Werte werden
// ueberschrieben, andere Spiele tragen die Felder nicht mit).
// Server entscheidet Wuerfel/Zug/Sieger, 10-s-Deadline mit
// System-Wurf/-Zug, Werfen-Pflicht/Blitz ins Haus (Safe 5/15/25/35
// + Start 0/10/20/30 schuetzen), Animations-Sperre strikt
// sequenziell, eigener Wuerfel-State je Spieler (last_rolls),
// Bots klar erkennbar (Bot Tim/Lisa, echte Spieler ersetzen sie),
// genau 8 Spiele, versteckte Karten/Quiz-Antworten nie in Views.
// Alle 8 Spiele je 100x Bot/Bot + 100x Mensch/Bot normal + 25x
// leicht simuliert (1800 Partien) plus Zielproben/Fuzz, s. Bericht.
//
// Snapshot 108 (KI4, Aufgaben 6231-6240): Ziel-Figuren tanzen
// dauerhaft - die Engine liefert den Ziel-Zustand frisch aus den
// Positionen 40..43 abgeleitet (nie Client-/Altbestand-Flag):
// goal_tokens/dancing_tokens/dance_pending_tokens,
// goal_tokens_by_seat/dancing_by_seat/goal_counts/
// goal_complete_seats + goal_dance{permanent,state:'dancing'}
// top-level und im ludo-Nest, entered_goal/in_goal in
// last_move/Zug-Ergebnis/runBots. Die gerade ankommende Figur
// ist waehrend ihrer Ankunfts-Animation ehrlich dance_pending
// (starts_at = Animationsende, strikt nacheinander, nie
// zeitgleich mit dem Hopfen) und tanzt danach bei jedem Poll/
// JSON-Reload/Spielende weiter, ohne dass ein Timer sie stoppt;
// schon im Ziel stehende Figuren tanzen auch waehrend fremder
// Zuege/Animationen weiter. Animations-Sperre, 10-s-Deadline
// (System wuerfelt/zieht), Werfen-Pflicht/Blitz ins Haus,
// Safe 5/15/25/35 + Start 0/10/20/30, ein Wuerfel je Spieler,
// Bots klar erkennbar (Bot Tim/Lisa, is_ai, user_id null,
// normal), versteckte Karten/Quiz nie in der View und genau
// 8 Spiele bleiben wie Snapshot 107.
//
// Snapshot 107 (KI4, Aufgaben 6131-6140): Mensch-Zuege laufen
// strikt sequenziell - jede Server-Aktion (Wuerfeln 980 ms,
// Figur huepft 240 ms/Schritt, Werfen/Blitz inkl. Bildschirm-
// bruch, Ziel-Jubel) setzt eine Animations-Sperre
// (animation_id/kind/seat/next_seat/started_at/until/duration_ms/
// starts_turn, View: animation_pending/animation_remaining_ms/
// awaiting_animation + animation-Objekt). Solange sie laeuft,
// lehnt der Server roll/move mit 409 animation_pending ohne
// Mutation ab, Bots (botMove/runBots: max. ein Mensch-Schritt je
// Poll) und System-Timeout (tick/animation_done: max. ein
// Schritt) warten, und die 10-s-Deadline des naechsten/Extra-
// Zugs startet erst am Animationsende (volle 10 s danach, nie
// zeitgleich). tick/animation_done waehrend der Animation ist
// ein ehrliches Warten (changed:false), danach fuehrt derselbe
// Tick einen abgelaufenen System-Zug einen Schritt weiter.
// Safe 5/15/25/35 + Start 0/10/20/30, Werfen-Pflicht/Blitz,
// 10-s-Auto-Wuerfel/Auto-Zug, genau 8 Spiele, Bot Tim/Lisa
// gekennzeichnet und Server-Wuerfel bleiben wie Snapshot 106.
//
// Snapshot 106 (KI4, Aufgaben 6031-6040): Mensch-Serverregeln -
// Zug (Wuerfeln+Ziehen zusammen) max. 10 s (turn_started_at/
// turn_deadline_at, nur Serverzeit); Timeout loest serverseitig
// aus (runBots-Poll/tick/verspaetete Aktion): System wuerfelt und
// zieht automatisch zu Ende, erst danach ist der naechste dran.
// Werfen ist Pflicht, aber nur bei legalem Wurf auf einen Gegner
// auf Nicht-Safe-Feld (Safe-Punkte 5/15/25/35 und Startfelder
// 0/10/20/30 schuetzen weiter, Gegangene/Haus-Zwang/Ziel geben
// keine Pflicht): Wer stattdessen anders zieht oder in der
// Zieh-Phase die Zeit verstreichen laesst, dessen Wurf-Figur wird
// vom Blitz getroffen und geht zurueck ins Haus (serverautoritativ,
// Event lightning/selfThrow + screenShatter + buttKick in
// last_move.event/View/Ergebnis/runBots-Eintrag). Wuerfelt erst
// das System per Timeout, fuehrt es den Pflichtwurf selbst aus
// (keine Strafe fuer eine Wahl, die der Spieler nie hatte).
// Bericht: work/snapshot106/ki4.md.
//
// Snapshot 105 (KI4, Aufgaben 5931-5940): Alle 8 Spiele je
// 100x Bot/Bot + 100x Mensch/Bot (normal) + 25x leicht =
// 1800 Partien plus Zielproben/Fuzz - zwei Luecken repariert:
// Kniffel-Hold per Toggle-Index (gameActions-Form) und Retry
// als held/kept-Array (andere Frontend-Form) mit gleicher
// move_id gab 409 move_id_conflict statt duplicate (Semantik
// kennt jetzt Toggle + Ergebnis-Auswahl, beide Richtungen),
// und ein Mensch namens "Bot Tim" plus KI Bot Tim standen
// doppelt in der Anzeige (Bot-Namen werden jetzt auch gegen
// Menschen-Namen vereindeutigt, seatToBot ebenso; der Mensch
// behaelt seinen Namen, der Bot weicht auf Lisa/Max/... aus).
// Bericht: work/snapshot105/ki4.md.
//
// Snapshot 104 (KI4, Aufgaben 5831-5840): 50 Test-Bots spielen
// alle 8 Spiele (je 100x rotierend + Tim/Lisa normal, Uebernahme
// mitten im Spiel) - is_test_bot wurde in der Engine komplett
// fallengelassen (gamePlayer/normalizeState/View/Takeover), ein
// Test-Bot-Konto war im Spiel nur am Namen erkennbar statt wie
// oeffentlich per Flag. Jetzt ehrlich durchgereicht (KI-Fueller
// Tim/Lisa nie is_test_bot, seatToBot loescht das Flag).
// Bericht: work/snapshot104/ki4.md.
//
// Snapshot 103 (KI4, Aufgaben 5731-5740): Mensch/Bots tief
// geprueft (alle 8 Spiele je 100x Bot/Bot + 100x Mensch/Bot
// normal + 25x leicht, Mensch-Regeln gegen unabhaengiges Modell,
// Safe/Start/Schlagen/Ziel/Bot-Wahl/Takeover) - drei Luecken
// repariert: dominoTileParts warf bei Symbol-Tiefe und liess
// die Rekursions-Kappe mit NaN/'x'-Tiefe umgehen (Tiefe jetzt
// nur Integer 0..3), ludoAbsolute aliasierte Spieler -1/4 auf
// Spieler 3/0 statt null (nur 0..3, ludoMovable ebenso) und
// roll_tries blieb am Spielende als offener Zug stehen (jetzt
// 0 wie movable/can_*). Bericht: work/snapshot103/ki4.md.
//
// Snapshot 102 (KI4, Aufgaben 5631-5640): Idempotenz-Marker ist
// jetzt eine begrenzte Historie (letzte 32 move_ids je Sitz, geheim
// in last_move_ids, nie in der View) statt nur des letzten Zugs:
// ein verspaeteter Retry (Netz/Timeout) nach einem Zwischenzug
// desselben Sitzes fand seinen Marker nicht mehr und wurde als
// neuer Zug erneut ausgefuehrt (Kniffel-Hold setzte alte Auswahl,
// Memory-Flip deckte dieselbe Karte im naechsten Zug wieder auf).
// Jetzt: Retry in der Historie = duplicate ohne Mutation, gleiche
// ID mit anderem Zug = 409 ohne Mutation; Alt-Marker (Snapshot
// <=101, nur id/fingerprint) werden als Historie mit einem Eintrag
// gelesen. Dazu werfen gameRandom/quizPoints bei Symbol nicht mehr.
// Bericht: work/snapshot102/ki4.md.
//
// Snapshot 101 (KI4, Aufgaben 5531-5540): Idempotenz-Fingerabdruck
// ist jetzt semantisch kanonisch statt rohe Feldnamen/Werte: derselbe
// Zug per Alias-Form (col statt column, answer_index/Antwort-Text
// statt choice, Reihe/Spalte statt Karten-Index, kept-Indizes statt
// held-Array, card_id/tile_id/Links statt card/tile/left, Kategorie-
// Alias, Zahl als String) gab bei Retry mit gleicher move_id einen
// 409 move_id_conflict statt duplicate. Ausserdem umging ein
// Duplicate die Body-Validierung (Override-Felder/Riesen-Werte im
// Retry wurden mit ok/duplicate beantwortet statt ehrlich abgelehnt;
// keine Mutation, aber kein ehrlicher Fehler). Jetzt validiert der
// Wrapper vor dem Duplicate-Kurzschluss und vergleicht kanonische
// Zug-Semantik (Alt-Fingerabdruecke aus Snapshot <=100 werden beim
// Vergleich noch gelesen). Bericht: work/snapshot101/ki4.md.
//
// Snapshot 100 (KI4, Aufgaben 5431-5440): Memory-Ende wird per
// Normalize/View nicht mehr wiederbelebt (gameInit-Abbruch bei
// Spielerzahl ausserhalb 2-4 ohne Deck und Ende-Zustaende mit
// kaputtem/verlorenem Deck wurden neu gemischt: game_over true
// -> false, Phase flip, Sieger/Punkte weg; alle anderen Spiele
// blieben ended). Jetzt bleibt das Ende stehen (Sieger/Remis
// erhalten, unbelegbare Punkte weiter gekappt), nur das
// ungueltige Deck wird entfernt; laufendes Memory mit kaputtem
// Deck wird weiter ehrlich neu gemischt. Geprueft: 1800 Partien
// (alle 8 Spiele je 100x Bot/Bot + 100x Mensch/Bot normal +
// 25x leicht, 28239 Schritte, 148725 Views mit Geheimnis-Scan,
// 3415 exakte JSON-Roundtrips wie DB-Reload, Erhaltungs-
// Invarianten je Spiel) plus 481 Zielproben (illegale Zuege
// ohne Mutation, move_id inkl. Roundtrip/Siegzug/Rematch,
// Leave/Takeover mitten im Spiel, Rematch/Typwechsel, View-
// Isolation, Regeln je Spiel, 2000 Fuzz-Mutationen): 0 Fehler.
// Bericht: work/snapshot100/ki4.md.
//
// Snapshot 99 (KI4, Aufgaben 5331-5340): Keine Logik-Aenderung -
// 1800 Partien (alle 8 Spiele je 100x Bot/Bot + 100x Mensch/Bot
// normal + 25x leicht, Spielerzahl 2-4 rotiert, 27651 Schritte,
// 145219 Views mit Geheimnis-Scan je Schritt) plus 107 Zielproben
// (genau 8 Spiele/andere IDs abgelehnt, Mensch Safe 5/15/25/35 +
// Start 0/10/20/30 fangfrei, Schlagen packen/werfen ausserhalb,
// Geist-Schlagen ohne Punkte, Bot Tim/Lisa normal, Bot-Platz-
// Uebernahme/Sitz->Bot ohne Sitz-Verlust, Quiz 65 Fragen/7
// Kategorien/20 s/Geheimnis bis Aufloesung, move_id-Idempotenz
// inkl. 409-Konflikt ohne Mutation, Override-Felder abgelehnt,
// alle gegangen = kein Sieger/Award) und 1000 Fuzz-Faelle:
// 0 Fehler. Bericht: work/snapshot99/ki4.md.
//
// Snapshot 98 (KI4, Aufgaben 5231-5240): Quiz-Pool auf 65 Fragen
// in 7 Kategorien gebracht (Tiere -> Natur & Wissenschaft, vorher
// 8 Kategorien), Idempotenz per optionaler move_id/client_move_id
// (Retry desselben Zugs = duplicate ohne Doppelzug/Doppel-Award,
// gleiche ID mit anderem Zug = 409 ohne Mutation, ID/Fingerabdruck
// nur geheim im Zustand, nie in der View), Firewall-Kappen
// (Body max. 32 Felder, String-Werte max. 128 Zeichen, Aktion max.
// 32 Zeichen, Kniffel held/kept/indices max. 5 Eintraege - ein
// 200k-kept-Array wurde vorher als gueltig gelesen und teuer
// geprueft) und Geist-Fallbacks entfernt (alle gegangen = kein
// Sieger/Award mehr aus dem Alt-Pool, auch defensiv in den
// Finish-Pfaden statt nur per Leave-Normalisierung).
//
// Flivanto Spiel-Engine (Snapshot 71, KI4, Aufgaben 2531-2540):
// Aktiv/angebotbar sind NUR acht Spiele: "Mensch aergere dich nicht"
// (type 'ludo'), "Vier gewinnt" (type 'vier-gewinnt'),
// "Tic-Tac-Toe" (type 'tic-tac-toe'), "Kniffel" (type 'kniffel'),
// "Mau-Mau" (type 'mau-mau'), "Domino" (type 'domino'),
// "Memory" (type 'memory') und NEU "Quiz" (type 'quiz', hier
// komplett neu serverseitig gebaut: deutscher Allgemeinwissen-
// Pool, richtige Antwort geheim bis zur Aufloesung, Timer und
// Punkte nach Schnelligkeit nur serverseitig, 10 Runden, alle
// antworten gleichzeitig statt Zugwechsel).
// Alle anderen Spiel-IDs sind geloescht/deaktiviert:
// Sie stehen nicht in GAMES (Katalog/Start in Spiele-Raeumen ohne
// Stream und im Live laufen ueber GAMES) und jeder Versuch, sie zu
// starten/zu spielen, bekommt den ehrlichen Fehler 'game_rebuilding'
// statt eines kaputten Fake-Spiels. Keine Fake-Spiele, keine
// Fake-Menschen: Bots sind user_id null, is_ai true, "Bot Tim"/
// "Bot Lisa" usw., Staerke nur leicht|normal (Standard normal = wie ein
// normaler Spieler, keine ueberstarke KI, kein Hellsehen).
//
// Sitz-basiert: Jeder Spielplatz hat eine stabile seat-ID; Punkte,
// Figuren und Zugreihenfolge haengen am Sitz, nicht am Menschen.
// Uebernimmt ein Mensch einen Bot-Platz (oder umgekehrt), bleibt der
// komplette Sitz-Zustand (Figuren/Punkte/Zug/Wuerfel) unveraendert.
//
// Snapshot 96 (KI4, Aufgaben 5031-5040): Alle 8 Spiele je 100x
// Bot/Bot + 100x Mensch/Bot (normal) + 25x leicht durchsimuliert
// (1800 Partien, Invarianten/Geheimnis-Scan nach jedem Zug) plus
// Zielproben - vier Luecken repariert: derselbe Mensch auf zwei
// Sitzen (gleiche user_id) konnte gegen sich selbst spielen und
// Awards farmen (jetzt ist der zweite Sitz ehrlich 'left'),
// Figuren Gegangener gaben beim Schlagen noch Punkte/Award
// (Geist-Farming; Bot-Gefahrenwertung schloss Gegangene schon
// aus, ludoCaptured jetzt auch), takeoverSeat akzeptierte nur
// user.id statt wie gamePlayer auch user_id/name (Bot-Platz
// sonst still nicht uebernehmbar, widerspruechliche IDs werden
// abgelehnt) und ein eingefrorenes/versiegeltes awards-Array
// warf mitten im Siegeszug nach schon mutiertem Zustand
// (winner_seat gesetzt, game_over noch false).
//
// Snapshot 97 (KI4, Aufgaben 5131-5140): Alle 8 Spiele je 100x
// Bot/Bot + 100x Mensch/Bot (normal) + 25x leicht durchsimuliert
// (1800 Partien, Invarianten/Geheimnis-Scan je Zug) plus Ziel-
// proben (Mensch Safe/Start alle 8 Felder, Haus-Pflicht bei 6,
// 3 Versuche, exakt ins Ziel, Bot Schlagen/Blocken/Gewinnen,
// Kniffel alle 6^5 Wuerfe, Takeover/Sitz->Bot mitten im Spiel,
// Fehlerzug ohne Mutation, View-Mutation isoliert) - eine
// Luecke repariert: Mau-Mau-/Domino-Siegpunkte zaehlten die
// Handwerte Gegangener mit (Geist-Farming: wer mit Bube+Ass
// bzw. 5-5 ging, schenkte dem Sieger +31/+10 Punkte/Award,
// obwohl er nicht mehr mitspielt; wie Ludo-Schlagen Snapshot
// 96 zaehlen jetzt nur aktive Gegner, Domino auch blockiert).
//
// Snapshot 91 (KI4, Aufgaben 4531-4540): Normalize-Stabilitaet
// aller 8 Spiele Schritt fuer Schritt geprueft (Bot/Bot, Mensch/
// Bot, leicht/normal, JSON-Rundreise) - vier Diffs repariert:
// attempts loeschte normalizeState ausser bei Memory wieder
// (gameInit setzte 0, View meldete undefined, erster Fehlerzug
// mutierte den frischen Zustand), Quiz-Message-Scrubber ersetzte
// die legitime Fragen-/Antwort-Meldung, wenn die richtige Antwort
// als Zahl in ihr stand ("Runde 3 von 10", Antwort "10"),
// Kniffel rolls_left sprang am Spielende per Normalize von 0
// zurueck auf 3-roll_number, und Vier-gewinnt-winning_line
// wechselte bei 5 in einer Reihe per Normalize auf ein anderes
// Vierer-Fenster als das des gelegten Steins (Animation flackerte
// beim Pollen). Gueltige gespeicherte Linien bleiben jetzt stehen.
//
// Snapshot 93 (KI4, Aufgaben 4731-4740): Spiele-Chat-Voice
// Altbestand-Tabelle ohne client_msg_id & Co. liess jeden
// Request mit 503 sterben (Unique-Index vor dem ALTER TABLE),
// Listen-Pagination hing an ausgeblendeten (gesperrten)
// Absendern fest (leere Seite + has_more, neuere Nachrichten
// unerreichbar), unbekannte/doppelte Query-Parameter wurden
// still ignoriert, Ogg-Vorbis-Kommentare (freier Text/GPS)
// und Video-Spuren in WebM/MP4 gingen als "Voice" durch.
// Engine: Zug-Ergebnisse teilten winning_line/last_reveal/
// Quiz-results Referenzen mit dem Zustand, Bot-Platz-
// Uebernahme akzeptierte user_id 0/-1/1.5/NaN und Namen mit
// Steuer-/Bidi-Zeichen, runBots ignorierte eine kaputte
// Kappe ('1'/true) und zog bis 60 statt gar nicht.
// Aktionen-Vertrag (angebotene Aktion = spielbar), Mensch-
// Safe/Start-Stapel/Capture-Vertrag und Wuerfeln erst nach
// Zugende erneut durchsimuliert ohne Befund.
//
// Snapshot 95 (KI4, Aufgaben 4931-4940): Alle 8 Spiele je 100x
// Bot/Bot und 100x Mensch/Bot (normal, Spielerzahl 2-4 rotiert)
// plus je 25x Bot/Bot leicht durchsimuliert (1800 Partien,
// ueber 180000 Zuege, Invarianten/Geheimnis-Scan/Fehlerzug-Mutation/
// Aktionen-Vertrag) ohne Befund ausser: Kniffel-roll ignorierte
// held/kept-Muell (999/'x'/null) still, Skalar-Body ('dice=6'/
// 42/true) wurde still {} und wuerfelte, werfender body.action-
// Getter warf bei 'move' vor der Validierung, nicht enumerier-
// bare Body-Felder umgingen die Override-Pruefung, isHost als
// 'false'/1/{} beendete als Host, und takeoverSeat mit Muell-
// Sitz ({}/[]/true) nahm still den ersten Bot-Platz. Alles
// ehrlich abgelehnt bzw. strikt gelesen, Fehler ohne Mutation.
// Mensch Safe/Start (alle 8 Felder), Mehrfach-Schlagen,
// Packen/Werfen-last_move-Diff, Wuerfeln erst nach Zugende,
// Bot-Platz-Uebernahme/Sitz->Bot mitten im Spiel (alle Spiele)
// und 1496 Override-Faelle erneut geprueft.
//
// Snapshot 92 (KI4, Aufgaben 4631-4640): Zug-Bodies ehrlich
// validiert (validateMoveBody): ignorierte Override-Felder
// (Wuerfel/Punkte/Sieger/Richtigkeit/fremder Sitz), wider-
// spruechliche Aliase und veraltete Quiz-question_index werden
// ohne Mutation abgelehnt; Vertragsfelder beider Frontends
// (inkl. room_id/expected_version/verschachtelte Live-Aktion)
// bleiben erlaubt, Quiz option_index/answer_id und Kniffel
// kept beim Behalten werden jetzt wirklich verwendet statt
// ignoriert. Spiele-Chat-Voice: unbekannte/widerspruechliche
// POST-Felder, ungueltiges limit und after+before zugleich
// ehrlich abgelehnt. Tote Aliase/Helfer entfernt
// (VIER_GEWINNT/TIC_TAC_TOE/MAU/dominoLegalTiles/
// dominoIsLegal/memoryIsLegal, nirgends verwendet).
//
// Snapshot 70 (KI4) Reparaturen: Quiz-History aus Altbestand darf
// die laufende Antwort nicht verraten, Quiz-Pool mit Antworten ist
// nicht mehr exportiert, View bietet bei ended/lobby/waiting keine
// Zuege mehr an (actions/your_turn/can_*/legal_*), kaputter State
// (null/Primitive/Array) wirft in keinem Export, gamePlayer erzeugt
// nie Sitz 'undefined' und Bots ohne Namen heissen Bot Tim/Lisa,
// runBots-Kappe 0 gilt auch im Quiz, Host-Finish-Bonus ist nur
// Wallet-Award (kein Score-Sprung), Quiz-Bot-Plan nie nach Deadline.
//
// Snapshot 90 (KI4, Aufgaben 4431-4440): Alle 8 Spiele Bot/Bot
// und Mensch/Bot (View-Aktionen) durchsimuliert, Geheimnis-Scan
// jeder View (alle Sitze + Zuschauer), Fehlerzug-Mutations- und
// Fuzz-Tests ohne Befund ausser: Ludo-last_move aus Altbestand
// konnte Captures auf Safe-/Startfeldern, doppelte/eigene
// captured_tokens und ueberholte Zuege behaupten - Vertrag jetzt
// streng normalisiert (s. last_move unten, captured-Zaehler neu).
// gameInit loescht spiel-spezifische Alt-Felder zentral ueber
// GAME_FIELDS statt wiederholter delete-Listen je Zweig.
//
// Snapshot 87 (KI4): Ludo-View liefert safe_points (5/15/25/35),
// safe_fields (inkl. Startfelder 0/10/20/30), starts und
// tokens_absolute auch top-level (vorher nur view.ludo.*) fuer
// Safe-Markierung + Packen/Werfen-Animation im Frontend.
// Simulationen aller 8 Spiele (Bot/Bot, Mensch/Bot ueber View-
// Aktionen, Invarianten, Fuzz) ohne Fehler.
//
// Snapshot 88 (KI4, Aufgaben 4231-4240) Reparaturen: Exportierte
// Konstanten waren mutierbar - ein Import konnte LUDO.safe_fields
// um Felder erweitern, BOT_NAMES umschreiben oder per GAMES ein
// neuntes Spiel aktivieren; alle Konstanten sind jetzt tief
// eingefroren (genau 8 Spiele, Safe-Felder fix). Mensch-Altbestand:
// null/true/'' als Figur wurde per Number() zu Startfeld/Pos. 1
// (Fake-Figur auf Safe), unmoegliche eigene Stapel (doppelt auf
// Nicht-Safe/Ziel) blieben stehen und [43,43,43,43] erfand einen
// Sieger - jetzt strikt gelesen und deterministisch/idempotent
// repariert (Ueberschuss zurueck ins Haus, Safe-/Start-Stapel
// weiter erlaubt; Gegner gemeinsam auf Nicht-Safe bleibt der
// Mehrfach-Schlagen-Fall des naechsten Zugs). Bot
// (normal) wertet Mehrfach-Schlagen + Fortschritt des Opfers,
// verlaesst Safe nicht leichtfertig und fuerchtet keine
// gegangenen Spieler mehr; runBots-Ludo-Eintraege tragen den
// Wuerfelwert, Zug-Antworten teilen keine Referenzen mit dem
// Zustand (movable/last_move/captured_tokens sind Kopien).
// Snapshot 83 (KI4) Reparaturen: Quiz-'next' nach abgelaufener
// Aufloesung (reveal_until vorbei) meldete 409 question_running,
// obwohl quizAdvance die naechste Frage schon gestartet hatte -
// Backend verwirft Fehler-Mutationen, jeder Retry scheiterte
// gleich; jetzt ehrlich ok mit der gestarteten Frage. Werfende
// Getter/Proxies im State lassen keinen Export mehr werfen
// (normalizeState faengt ab, quizAdvance-Gate ebenso).
//
// Snapshot 85 (KI4) Reparaturen: Normalize-Reparaturen waren
// zufaellig (Mau-/Domino-Neuausteilen, Memory-Neumischen, Quiz-
// Neustart) - die View speichert aber nicht und ein abgelehnter
// Zug wird verworfen, also wechselten Hand/Deck/Frage bei jedem
// Poll und ein Zug aus der gesehenen Hand scheiterte meist
// (42/50 im Test). Reparaturen mischen jetzt deterministisch
// aus dem geheimen Altbestand (Stapel-/Hand-Reihenfolge), Quiz
// rekonstruiert sein Secret aus dem Server-Pool statt neu zu
// fragen, Quiz-Zeiten werden an revealed_at/Start verankert
// (reveal_until null/Zukunft setzte sich bei jedem Tick auf
// jetzt+6 s = Aufloesung endete nie, Zukunfts-Start setzte den
// Timer bei jedem Poll zurueck), Bot-Denkzeit ist deterministisch
// ab Fragenstart (spaeter Plan war bei jedem Tick wieder in der
// Zukunft und antwortete nie). Mensch (Hats): mehrere eigene
// Figuren duerfen auf dem Farb-Startfeld stehen (und auf Safe-
// Punkten), je Seite ein Safe-Punkt absolut 5/15/25/35 plus die
// Startfelder 0/10/20/30 sind schlagfrei; last_move/
// captured_tokens liefern die Wurf-Animation (Figur zurueck ins
// eigene Haus) fuer Frontend/Koordinator.
//
// Snapshot 84 (KI4) Reparaturen: Ende-Zustaende (Leave-Ende in
// normalizeState, Host-Finish, gameInit mit ungueltiger Zahl)
// behielten offene Zug-Felder und Geheimnisse im gespeicherten
// Zustand: legal_columns/legal_cells bei Vier/Tic-Tac-Toe,
// after_draw/drawn_card/pending_draw bei Mau-Mau, quiz_secret/
// quiz_answers/quiz_bot_plan beim Quiz, can_roll/can_flip/
// can_draw bei Kniffel/Memory/Mau-Mau - erst das naechste
// Normalisieren raeumte auf (nicht idempotent, Geheimnis lag
// im beendeten Zustand in der DB). clearEndedOpenMove raeumt
// jetzt an jedem dieser Ende-Pfade sofort auf. winning_line
// (Vier/Tic-Tac-Toe) wird beim Normalisieren immer frisch aus
// dem Brett abgeleitet statt Alt-Zellen zu vertrauen (kaputte
// Zellen wurden erst spaeter zu null, echte Linie kam erst
// beim zweiten Normalisieren; Draw zeigte Alt-Linie). Quiz:
// last_reveal-Fallback aus der History nur fuer die aktuelle
// Runde (Vorrunden-Aufloesung tauchte sonst nach Leave-Ende
// in der Ende-View auf), Frage wird auch bei game_over mit
// phase 'question' sauber neu gebaut und behaelt ihre Runde.
//
// Snapshot 80 (KI4) Reparaturen: Gleichstand ehrlich in tied_seats
// auch bei Vier gewinnt/Tic-Tac-Toe (volles Brett) und Kniffel
// (Spielzug + Altbestand-Normalisierung; vorher draw=true aber
// tied_seats=[] trotz +5-Awards an beide), Sieger loescht stale
// tied_seats, Abbruch ohne Mitspieler ist kein Unentschieden,
// isActiveGameType(['ludo']) war per Array-Coercion true,
// Riesen-Altbestand blaehte die View auf MB-Groesse (20k Spieler,
// MB-lange Sitz-/User-IDs, tied_seats-Duplikate, Quiz-Frage/
// Optionen ohne Pool-Pruefung = Fake-Frage mit Fake-Antwort),
// Quiz-Frage wird jetzt gegen den Server-Pool validiert.
//
// Snapshot 78 (KI4) Reparaturen: Sparse-Arrays/Zyklen in kaputtem
// Altbestand warfen in normalizeState/View (players.map ueberspringt
// Loecher), verschachtelte Extra-Felder (tokens/sheets/scores/
// correct_counts/winning_line/tied_seats) leakten trotz View-
// Whitelist an Zuschauer, beendetes Quiz mit kaputter Frage warf in
// der View (options nicht iterierbar), Quiz lief per quizAdvance/
// runBots auch mit 5+ Spielern weiter, View zeigte your_turn/
// can_roll bei ungueltiger Spielerzahl, Host-Finish vergab bei
// ungueltiger Spielerzahl Awards aus Alt-Punkten, unbenannte Bots
// hiessen nach Sitz-Index Bot Max statt Bot Tim/Lisa und doppelte
// Bot-Namen blieben doppelt.
//
// Snapshot 79 (KI4) Reparaturen: View teilte Konstanten-Referenzen
// (MAU_SUITS/MAU_RANKS/KNIFFEL_CATEGORIES/LUDO.starts/TTT.symbols) -
// Mutieren der View korrumpierte die Engine global (Mau-Deck kaputt).
// Alt-Punkte werden auf das je Spiel moegliche Maximum gekappt
// (laufend Vier/Tic-Tac-Toe/Mau/Domino 0, Memory Paare x10, Quiz
// Runden x1000; vorher 99999 + Host-Finish-Award), unmoegliche
// Kniffel-Werte (Zweier 9, Full House 24, Kniffel 49) zaehlen nicht,
// Quiz-Aufloesung verliert ihre Erklaerung nicht mehr in der View
// (explanation fehlte komplett), Mau pending_draw max 8 (4 Siebenen)
// und kein Passen an der 7-Strafe vorbei (after_draw+pending),
// Domino consecutive_passes < aktive Spieler, Vier/Tic-Tac-Toe
// Stein-/Zeichenzahl kann nicht unmoeglich sein (Gelb 4 : Rot 0),
// gameInit setzt Titel/tied_seats/move_count frisch und loescht
// closed/invited/dice_seat aus dem Altspiel (Revanche/Neustart),
// Whitelist-Skalare (type/move_count/attempts/draw/dice_seat/
// opening_seat/hand_points/Quiz-Zeiten/Frage-Extra-Felder) aus
// Altbestand stehen nicht mehr roh in der Zuschauer-View.
//
// Snapshot 77 (KI4) Reparaturen: Host-Finish ohne Punkte ist kein
// Unentschieden mehr (vorher +5 Award fuer alle direkt nach dem
// Start / bei Mau-Mau+Domino+Vier+Tic-Tac-Toe immer 0:0 = Award-
// Farming), pending_awards nur noch als echte Kniffel-End-Awards
// (gefälschter Altbestand mintete +30 je Sitz in jedem Spiel),
// Mau-Mau ohne Ablage / Domino ohne Haende aus Altbestand dead-
// lockte Bots+Menschen (ehrlich neu austeilen bzw. Unentschieden),
// Vier/Tic-Tac-Toe Zug folgt der Stein-/Zeichenzahl (Altbestand
// liess denselben Spieler zweimal ziehen), Quiz-History/Ergebnisse
// aus Altbestand werden auf echte Werte gekappt (keine Zukunfts-
// Runden, keine 99999 Punkte, correct nur bei echter Wahl),
// message mit Geheimnis (fremde Karte/Stein, Quiz-Antwort vor der
// Aufloesung) wird generisch ersetzt, gameInit setzt Punkte bei
// allen 8 Spielen auf 0 (Mensch/Vier/Tic-Tac-Toe erbten sie).
//
// Snapshot 73 (KI4) Reparaturen: Bot-Identitaet (user_id/username
// null) wird auch in normalizeState erzwungen (Altbestand zeigte
// sonst Fake-Menschen im Ranking), Quiz-Kappe zaehlt die
// Aufloesung mit (runBots cap1 lieferte 2 Moves), kaputtes
// Budget/awards/now in quizAdvance+gamePlay wirft nicht und
// bewegt nichts, mauLegalCards/dominoLegalMoves ohne Sitz-
// Coercion (Array/Objekt = kein Sitz, keine fremde Hand).
//
// Snapshot 75 (KI4) Reparaturen: reine Helfer-Exporte werfen/
// luegen auch bei Muell-Eingabe nicht mehr: vierWinningLine/
// vierFindLine mit lueckenhaftem Brett (board[r] undefined warf),
// gameRandom(0/NaN/Infinity) lieferte NaN/Riesenzahl statt 0,
// dominoHandSize('__proto__'/'constructor') lieferte Prototyp/
// Funktion statt null, ludoAbsolute mit Nicht-Integer lieferte
// NaN/negative Felder, ludoMovable akzeptierte Bruch-Wuerfel,
// kniffelTotals zaehlte negative/Riesen-Werte aus Muell-Bloecken,
// mauSuitLabel(Objekt) lieferte '[object Object]'.
//
// Snapshot 74 (KI4) Reparaturen: quizAdvance normalisiert jetzt
// wie alle anderen Exporte (Direktaufruf mit kaputtem State warf:
// players kein Array, question null bei Aufloesung, correct_counts
// fehlte; Kappe 0 bewegt weiter gar nichts), diceByPlayer/
// memoryPairs/dominoOpening/dominoLegalMoves/mauLegalCards/
// dominoEnds/dominoHandPoints werfen bei kaputtem State nicht
// mehr, und dominoTileParts begrenzt die {tile:{tile:...}}-
// Rekursion (tief verschachtelter Client-Body sprengte sonst per
// RangeError den Stack in gamePlay statt ehrlichem 400er).
//
// Snapshot 71 (KI4) Zurueck/Verlassen/Zuschauer: Lobby/Warteraum
// (phase waiting/lobby oder noch keine Start-Marker) bleibt durch
// Normalisieren/View/Speichern eine Lobby - vorher erfand
// normalizeState Brett/Figuren/Block und Memory mischte sich beim
// zweiten Normalisieren selbst, Zuege/Bots liefen vor dem Start.
// Mau-Mau-7-Strafe wird nicht an den naechsten Spieler vererbt,
// wenn der Bestrafte geht (Sitz->Bot erbt sie korrekt weiter).
// Gegangene sind auch im Altbestand nie Sieger (Memory/Vier/Tic-
// Tac-Toe wie alle anderen). Kniffel can_roll/can_score in der
// View nur fuer den Spieler am Zug (Zuschauer false). Host-Finish
// ist nach Spielende idempotent ok (keine Doppel-Awards), damit
// ein Raum nach Leave-Ende immer schliessbar bleibt; Finish in
// der Lobby gibt keine Awards. seatToBot belebt Gegangene nicht
// als Bot wieder. View-Spielerliste ist eine Kopie (Pollen/Zurueck
// mutiert den Zustand nicht).
//
// --- Positions-Kodierung Ludo (Frontend: echtes Kreuzbrett) ---
// st.tokens[seat] = [pos, pos, pos, pos], pos relativ zum eigenen
// Start, Spieler-Index = Reihenfolge in st.players (0..3):
//   -1     Haus (eigene Ecke, 4 Plaetze; Figur-Index = Hausplatz)
//    0     eigenes Startfeld, absolut (idx*10 + 0) % 40
//   1..39  Laufstrecke (40 Felder gesamt), absolut (idx*10 + pos) % 40;
//          pos 39 ist das Feld direkt vor dem eigenen Startfeld
//  40..43  eigene Zielfelder a..d (40 aussen, 43 innen/tiefstes Feld);
//          nur eigene Figuren, kein Schlagen, kein Stapeln
// Andere Werte gibt es nicht. Startfelder absolut: 0, 10, 20, 30.
// Snapshot 85 (Hats): Mehrere eigene Figuren duerfen auf dem
// Farb-Startfeld stehen; je Seite ein Safe-Punkt absolut
// 5/15/25/35 (LUDO.safe_points), Startfelder sind ebenfalls
// schlagfrei (LUDO.safe_fields = beides). Auf Start-/Safe-
// Feldern darf eigene Stapelung sein und niemand wird geworfen;
// sonst bleibt Stapeln auf eigener Figur verboten. st.last_move
// = {seat, token, from, to, from_absolute, to_absolute, dice,
// safe, captured, captured_tokens:[{seat, token, from_absolute}]}
// fuer die Frontend-Animation (Person wirft geschlagene Figur ins
// jeweilige Haus zurueck); captured = captured_tokens.length,
// auf Safe-/Startfeldern immer 0/[]. move_count zaehlt Ludo-Zuege.
// Ziel-Einlauf: von 39 mit 1 auf 40, mit 4 auf 43; ueber 43 hinaus
// geht nie (exakte Zahl noetig). Gewonnen: alle 4 Figuren auf 40..43.
// Zugfolge (Hats-Korrektur Snapshot 69): Erst wuerfeln (phase
// 'roll'), dann Figur ziehen (phase 'move'), erst nach dem
// abgeschlossenen Zug darf der Naechste wuerfeln - kein
// vorzeitiges Wuerfeln, auch nicht bei 6 (Extra-Wurf erst nach
// dem Ziehen) und nicht aus kaputtem Altbestand (offener Zug mit
// falscher Phase wird in normalizeState wieder 'move'). Die View
// liefert dafuer can_roll/can_move/awaiting_move je Betrachter:
// can_roll ist nur fuer den Spieler am Zug in phase 'roll' true.
// Snapshot 106: Ein Zug (Wuerfeln+Ziehen) hat max. 10 s
// (st.turn_started_at/turn_deadline_at/turn_deadline_seat,
// turn_system_rolled = System hat per Timeout gewuerfelt; View:
// deadline_at/server_now/remaining_ms/seconds_left/turn_expired/
// must_capture/capture_tokens/capture_moves/last_event). Timeout
// wird NICHT in normalizeState/View ausgefuehrt (Pollen mutiert
// nicht, Awards gingen verloren), sondern in runBots (App-Poll),
// per action 'tick' (jeder Sitz/Host) und bei verspaeteter
// roll/move-Aktion statt dieser. Extra-Wurf (6) und Zugwechsel
// starten ein neues 10-s-Fenster, Haus-Versuche bleiben im selben.
// Werfen-Pflicht: last_move.mandatory_capture_required/satisfied,
// capture_tokens, missed_capture_moves/missed_captures, penalty
// ({token,from,to:-1,...} oder null) und event
// ({type:'capture_throw'|'lightning_self_throw',
// kind:'buttKick'|'selfThrow', effects:[...], token=betroffene
// Figur, move_token=gezogene Figur|null}); normaler Wurf =
// buttKick+screenShatter, Blitz-Strafe = lightning+selfThrow+
// screenShatter+buttKick. Strafe: die (progress-staerkste)
// Wurf-Figur geht ins Haus, Gegner bleibt, keine Punkte/Awards.
//
// --- Brett-Kodierung Vier gewinnt (Frontend: 7x6-Raster) ---
// st.board = 6 Reihen x 7 Spalten, board[reihe][spalte]:
//   reihe 0 = oben, reihe 5 = unten (Boden), spalte 0..6 links->rechts
//   Wert: null (leer) oder seat-ID des Spielers, dem der Stein gehoert
// Zug: action 'drop', body {column: 0..6}; der Stein faellt serverseitig
// auf die unterste freie Reihe der Spalte, volle Spalte wird abgelehnt.
// Spieler-Index 0 = rot (beginnt), Index 1 = gelb (players[i].color).
// st.last_move = {seat, column, row} | null, st.winning_line =
// [{row, column} x4] | null, st.legal_columns = freie Spalten,
// st.move_count = gelegte Steine (0..42), st.round = Zug-Runde 1..21
// (beide haben je einmal gelegt), st.draw = Unentschieden (Brett voll).
// Sieg: 4 eigene Steine waagerecht/senkrecht/diagonal (+25 Punkte),
// Unentschieden: je +5 Punkte. Punkte/Runden/Gewinner nur serverseitig.
//
// --- Brett-Kodierung Tic-Tac-Toe (Frontend: 3x3-Raster) ---
// st.board = 3 Reihen x 3 Spalten, board[reihe][spalte] (0 = oben/links),
// Wert: null (leer) oder seat-ID. Spieler-Index 0 = X (beginnt),
// Index 1 = O (players[i].symbol = 'X'|'O'). Zug: action 'place'
// (Aliase 'move'/'mark'), body {row: 0..2, column: 0..2} oder
// {cell: 0..8} (cell = reihe*3+spalte). Besetztes Feld wird abgelehnt.
// st.legal_cells = freie Felder [{row, column, cell}], st.last_move =
// {seat, row, column, cell, symbol} | null, st.winning_line =
// [{row, column, cell} x3] | null, st.move_count = Zeichen (0..9),
// st.round = Zug-Runde 1..5, st.draw = Unentschieden (Brett voll).
// Sieg: 3 eigene Zeichen waagerecht/senkrecht/diagonal (+15 Punkte),
// Unentschieden: je +5 Punkte. Alles nur serverseitig entschieden.
//
// --- Kniffel (Frontend: 5 Wuerfel + Wertungsblock) ---
// 2-4 Spieler, 13 Runden. Pro Zug bis zu 3 Wuerfe: action 'roll'
// wuerfelt alle nicht behaltenen Wuerfel neu, action 'hold' behaelt/
// loest Wuerfel (body {index:0..4} schaltet um, {held:[bool x5]} oder
// {indices:[0..4]} setzt die Auswahl), action 'score' traegt den Wurf
// in eine noch freie Kategorie ein (body {category:'ones'|...}).
// st.dice = [5 Werte 1..6 oder null vor dem 1. Wurf des Zuges],
// st.held = [bool x5], st.roll_number = 0..3 (gemachte Wuerfe),
// st.rolls_left = 3-roll_number (am Spielende 0),
// st.phase = 'roll' | 'score' (3 Wuerfe verbraucht) | 'ended'.
// st.sheets[seat] = {kategorie: Punkte|null} (13 Kategorien, s.
// KNIFFEL_CATEGORIES), st.totals[seat] = {upper, upper_bonus, lower,
// total, filled}; scores[seat] = totals.total (Wertungsblock-Summe,
// inkl. 35 Bonus ab 63 oben; kein Kniffel-Joker/Zusatzbonus).
// Punkte werden AUSSCHLIESSLICH serverseitig aus st.dice berechnet,
// Client-Punkteangaben werden ignoriert. Spielende: alle (nicht
// gegangenen) Bloecke voll -> hoechste Summe gewinnt (+30 Award),
// Gleichstand an der Spitze = Unentschieden (je +5 Award).
//
// --- Jeder Spieler eigener Wuerfel (Mensch + Kniffel) ---
// st.last_rolls[seat] = letzter Wurf DIESES Sitzes, bleibt stehen,
// bis derselbe Sitz wieder wuerfelt (Frontend zeigt alle Ergebnisse):
//   Mensch:  {seat, name, value:1..6, dice:value, roll_tries, round}
//   Kniffel: {seat, name, dice:[5 Werte], held:[bool x5],
//             roll_number:1..3, round}
// st.last_roll = juengster Wurf ueberhaupt (gleiches Objekt-Format).
// Die View liefert zusaetzlich dice_by_player in Sitz-Reihenfolge:
//   [{seat, name, is_ai, value|null (Mensch), dice|null|[5] (Kniffel),
//     roll_number|null, held|null, round|null, is_turn}]
// value/dice null = dieser Spieler hat in diesem Spiel noch nicht
// gewuerfelt (ehrlich leer, kein Fake-Wurf). Zuschauer sehen dieselbe
// View (is_spectator), koennen aber nichts spielen (kein Sitz).
// --- Mau-Mau (Frontend: eigene Hand + offene Ablage) ---
// 2-4 Spieler, 32 Karten: Farben kreuz/pik/herz/karo x
// 7/8/9/10/bube/dame/koenig/ass, Karten-ID z.B. 'herz-7'.
// Jeder 5 Karten, Startkarte offen ohne Sonderwirkung (bei Bube ist
// wished_suit die eigene Farbe der Startkarte). Legen: Farbe
// (current_suit) oder Wert muss passen; Bube immer legbar ausser auf
// Bube, Wunschfarbe (wish) Pflicht. 7: naechster zieht 2, 7er sind
// stapelbar (pending_draw +2 je 7; wer keine 7 legt, zieht
// pending_draw und setzt aus). 8: naechster setzt aus. Ass: nochmal
// dran. Ziehen: 1 Karte, danach darf die gezogene Karte gelegt oder
// gepasst werden (can_pass). Leerer Ziehstapel: Ablage bis auf die
// oberste Karte neu mischen. Letzte Karte ansagen: Message "Mau!".
// Sieg: Hand leer; Punkte des Siegers = Summe der fremden Handwerte
// (7-10 = Wert, dame/koenig = 10, ass = 11, bube = 20), nur
// serverseitig. Zuege: {action:'play_card',card,wish?},
// {action:'draw_card'}, {action:'pass'}.
// GEHEIM: st.hands (alle Haende), st.deck (Ziehstapel-Inhalt) und
// st.discard_pile (Ablage unter der obersten Karte) stehen NIE in
// der View (SECRET_KEYS); st.drawn_card nur in der verschachtelten
// View des Ziehers selbst am eigenen Zug (er kennt seine Karte,
// Frontend markiert sie als gerade gezogen), sonst null. Die View zeigt
// nur: hand (eigene Karten-IDs), hand_counts {seat:n}, discard_top,
// discard_count, draw_count, current_suit, wished_suit, pending_draw,
// phase 'play'|'ended', legal_cards/can_draw/can_pass (nur eigener
// Zug), last_move {seat,action,card}.
// --- Domino (Frontend: eigene Hand + offene Kette) ---
// 2-4 Spieler, Doppel-6-Set: 28 Steine, Stein-ID kanonisch
// 'niedrig-hoch' (z.B. '2-6', Pasch '6-6'), Augen 0..6.
// Austeilen: 2 Spieler je 7 Steine, 3-4 Spieler je 5, Rest ist
// der verdeckte Stapel (boneyard). Der hoechste Pasch beginnt: Sein
// Besitzer ist am Zug und muss genau diesen Stein als ersten legen
// (chain noch leer, end 'start'); hat niemand einen Pasch, beginnt
// der hoechste Stein (Augensumme, dann hoechste Seite). Danach wird
// an beiden offenen Enden angelegt (end 'left'|'right', passende
// Augenzahl muss anliegen, Stein wird serverseitig gedreht).
// Wer nichts Passendes hat, zieht einzeln vom Stapel, bis ein Stein
// passt (dann legen) oder der Stapel leer ist (dann passen).
// Ziehen geht nur ohne passenden Stein, Passen nur ohne passenden
// Stein und bei leerem Stapel. Sieg: Hand leer. Blockiert: alle
// aktiven Spieler passen nacheinander (consecutive_passes) -> die
// wenigsten Restpunkte gewinnen (Gleichstand = Unentschieden).
// Punkte des Siegers = Summe der Restpunkte aller anderen Haende,
// nur serverseitig. Zuege: {action:'play_tile',tile,end},
// {action:'draw_tile'}, {action:'pass'}.
// GEHEIM: st.hands (alle Haende), st.boneyard (Stapel-Inhalt) und
// st.opening_tile stehen NIE in der View (SECRET_KEYS). Die View
// zeigt nur: hand (eigene Stein-IDs) + hand_tiles, hand_counts,
// chain (orientierte offene Kette), left_end/right_end,
// stock_count, phase 'play'|'ended', legal_moves/legal_tiles/
// can_draw/can_pass (nur eigener Zug), opening_seat (wer beginnt),
// opening_tile nur in der View des Eroeffners, last_move
// {seat,action,tile,end} (tile nur beim Legen, nie Gezogenes),
// hand_points erst nach Spielende.
// --- Memory (Frontend: verdeckte Karten, offene Paare) ---
// 2-4 Spieler, 12 Paare = 24 Karten (6 Spalten x 4 Reihen, Index
// 0..23 zeilenweise). Die Paare werden serverseitig gemischt
// (gameRandom). Zug: action 'flip_card' (Aliase 'flip'/'reveal'/
// 'open_card', im Live auch 'move' mit body.action='flip_card'),
// body {index:0..23} (Aliase card_index/position/cell oder
// row+column). Zwei Karten aufdecken: Paar = +10 Punkte
// (scores[seat] = Paare x 10, pairs[seat] = Paaranzahl) und
// derselbe Spieler ist nochmal dran; kein Paar = beide Karten
// drehen sich zurueck und der Zug wechselt zum naechsten aktiven
// Sitz. Spielende: alle 12 Paare gefunden, meiste Paare gewinnen
// (Award +25, Gleichstand an der Spitze = Unentschieden, je +5
// Award; Awards nie negativ, Wallet wird nie gesenkt).
// GEHEIM: st.memory_cards (alle 24 Kartenwerte in Reihenfolge)
// und st.memory_seen (oeffentlich gesehene Karten als Bot-
// Gedaechtnis-Protokoll) stehen NIE in der View (SECRET_KEYS).
// Die View zeigt nur: cards[{index,row,column,symbol,face_up,
// matched,owner_seat,state,legal}] mit symbol NUR bei offener/
// gefundener Karte (verdeckt immer null), board (flach, Symbol
// oder null), flipped/matched (Indizes), matched_pairs (offene
// Paare inkl. Symbol + Finder-Sitz), pairs/pairs_found,
// total_pairs/found_pairs/remaining_pairs, phase 'flip'|'ended',
// can_flip/legal_cards/legal_indices (nur Betrachter am Zug),
// last_move {seat,action,index,matched} und last_reveal (die
// beiden zuletzt aufgedeckten Karten - sie waren oeffentlich
// offen, damit das Frontend den Fehlversuch zeigen kann).
// Bot Tim/Lisa (Standard normal): merkt sich nur oeffentlich
// aufgedeckte Karten (memory_seen), mit begrenzter Kapazitaet
// und altersabhaengiger Vergessens-Chance wie ein normaler
// Spieler - nicht perfekt, kein Blick in memory_cards.
// Snapshot 89 (KI4, Aufgaben 4331-4340): Spiele-Chat-Voice als
// zusaetzliche Wahl neben dem Text-Chat (Text bleibt erlaubt, wird
// hier nicht abgeschaltet): handleGameVoice unten, Vertrag
// POST/GET /api/games/<roomId>/voice, GET
// /api/games/voice/<id>/audio, DELETE /api/games/voice/<id>
// (eigene). Koordinator verdrahtet Router/App + Body-Kappe.
import { classifyText, sessionUser, suspensionActive } from './moderation.js';
export const BOT_NAMES = ['Bot Tim', 'Bot Lisa', 'Bot Max', 'Bot Mia', 'Bot Ben', 'Bot Emma', 'Bot Paul', 'Bot Lena', 'Bot Finn', 'Bot Sara', 'Bot Leon', 'Bot Anna', 'Bot Jonas', 'Bot Marie', 'Bot Luca', 'Bot Sophie', 'Bot Noah', 'Bot Laura', 'Bot Elias', 'Bot Nina'];
export const GAMES = {
  ludo: { title: 'Mensch ärgere dich nicht', icon: '🎲', min: 2, max: 4 },
  'vier-gewinnt': { title: 'Vier gewinnt', icon: '🔴', min: 2, max: 2 },
  'tic-tac-toe': { title: 'Tic-Tac-Toe', icon: '❌', min: 2, max: 2 },
  kniffel: { title: 'Kniffel', icon: '🎲🎲', min: 2, max: 4 }, // 130: Kachel ohne Ueberlauf
  'mau-mau': { title: 'Mau-Mau', icon: '🃏', min: 2, max: 4 },
  domino: { title: 'Domino', icon: '🀄', min: 2, max: 4 },
  memory: { title: 'Memory', icon: '🧠', min: 2, max: 4 },
  quiz: { title: 'Quiz', icon: '❓', min: 2, max: 4 },
};
export const ACTIVE_GAME_TYPES = Object.freeze(['ludo', 'vier-gewinnt', 'tic-tac-toe', 'kniffel', 'mau-mau', 'domino', 'memory', 'quiz']);
// Snapshot 114: Katalog eingefroren - genau diese 8 Spiele,
// keine weitere ID kann zur Laufzeit aktiv werden.
Object.freeze(BOT_NAMES);
for (const meta of Object.values(GAMES)) Object.freeze(meta);
Object.freeze(GAMES);
export const GAME_REBUILDING_MESSAGE = 'Dieses Spiel ist gerade nicht spielbar.';
export function isActiveGameType(type) { return typeof type === 'string' // Snapshot 80: ['ludo']/{toString} coercierte sonst zu true
  // 142: doppelte Sperre - nur IDs, die in BEIDEN eingefrorenen
  // Listen stehen, sind aktiv (genau 8, nie ein neuntes Spiel).
  && ACTIVE_GAME_TYPES.includes(type)
  && Object.prototype.hasOwnProperty.call(GAMES, type); }
// Snapshot 112 (KI4, 6639): Ehrliche Fehler an jeder Stelle -
// reason ist immer der echte Code, retryable nur, wenn derselbe
// Versuch spaeter unveraendert klappen kann (429 Rate-Limit,
// 503 voruebergehend nicht verfuegbar, oder Warte-Zustand:
// Animation laeuft noch / Spiel startet noch / Quiz-Frage laeuft
// noch). Alle anderen Fehler (ungueltiger Zug, falsche Phase,
// game_over, game_rebuilding, Konflikt, verboten) sind
// retryable:false - kein erfundenes retry_after, Wartezeiten
// stehen nur dort, wo sie echt bekannt sind (animation_remaining_ms,
// retry_after_seconds beim Rate-Limit). extra kann reason/
// retryable/status/code/error nie ueberschreiben.
export const GAME_RETRYABLE_REASONS = Object.freeze([
  'animation_pending', 'not_started', 'question_running',
  'rate_limited', 'voice_unavailable']);
export function gameError(status, code, error, extra = {}) {
  // Snapshot 115 (KI4): kaputter Status (Symbol, Array mit
  // Symbol, Objekt) warf bei status>=503 durch Coercion - nur
  // echte HTTP-Status zaehlen, alles andere ehrlich 400.
  const safeStatus = Number.isInteger(status)
    && status >= 400 && status <= 599 ? status : 400;
  const reason = typeof code === 'string' && code ? code
    : (safeStatus === 403 ? 'forbidden' : 'invalid_move');
  let safeExtra = {};
  try { // werfende Getter im extra duerfen nicht werfen
    if (extra && typeof extra === 'object' && !Array.isArray(extra))
      safeExtra = { ...extra };
  } catch { safeExtra = {}; }
  return { ...safeExtra, status: safeStatus, code: reason, reason,
    retryable: safeStatus === 429 || safeStatus >= 503
      || GAME_RETRYABLE_REASONS.includes(reason),
    error: typeof error === 'string' && error ? error
      : 'Ungültiger Spielzug.' };
}
// Snapshot 112 (KI4, 6636): Live nur Host+Gaeste, keine Bots.
// Der Live-Pfad (legacy.js) erstellt nur echte Host/Gast-Sitze
// und ruft runBots/botMove/seatToBot nicht auf; traegt ein
// Zustand trotzdem einen Live-Marker, verweigern die Bot-Wege
// hier zusaetzlich serverseitig statt einen Bot ziehen zu lassen.
export function isLiveGameContext(st) {
  try {
    // Snapshot 116: Marker strikt wie strictFlag (DB 1/'true'
    // zaehlt, 'false' nicht), Kontext-Werte case-insensitiv.
    const flag = (v) => v === true || v === 1 || v === '1'
      || (typeof v === 'string' && v.trim().toLowerCase() === 'true');
    const ctx = (v) => typeof v === 'string'
      && ['live', 'stream', 'live-game', 'live_game',
        'livestream', 'live-stream'].includes(v.trim().toLowerCase());
    // 142: Legacy-Live-Zustand traegt invited[] (Einladungen an
    // Gaeste) statt eines live-Flags - auch das ist Live, sonst
    // zoege ein Bot-Sitz im Live-Spiel doch noch. Spiele-Raeume
    // setzen invited nie.
    return !!st && typeof st === 'object' && (flag(st.live)
      || flag(st.is_live) || flag(st.live_game)
      || ctx(st.context) || ctx(st.mode) || ctx(st.room_type)
      || ctx(st.source) || Array.isArray(st.invited));
  } catch { return false; }
}
export const LUDO_TURN_MS = 10000; // Snapshot 106: max. 10 s je Zug
// Snapshot 155/KI17 (13067): Animations-Dauer exakt wie die
// Frontend-Queue (games.js/mensch3d155.js DUR), sonst startet
// das 10-s-Fenster serverseitig, waehrend Spruch/Scherben
// noch laufen, und der Systemzug kommt vor Countdown-0:
// Wuerfel 980+Spruch 950, Hopfen 240/Schritt, Raus 550,
// Arschtritt 780+Flug 1050 je Opfer+Scherben 1500+Spruch,
// Blitz 650+Flug 1050+Spruch, Ziel-Jubel 900+Spruch,
// Sieg +Konfetti 1800. Normaler Zug ohne Spruch = nur Hopfen.
export const LUDO_ANIMATION_MS = { roll: 980, step: 240,
  enter: 550, kick: 780, fly: 1050, shatter: 1500,
  blitz: 650, cheer: 900, spruch: 950, confetti: 1800,
  capture_extra: 4280, lightning_extra: 2650,
  penalty_only: 2650, goal_cheer: 1850, max: 18000 };
export function ludoAnimationDuration(kind, steps = 1,
  enteredGoal = false, opts = {}) {
  const o = enteredGoal && typeof enteredGoal === 'object'
    ? enteredGoal : (opts && typeof opts === 'object' ? opts : {});
  const goal = enteredGoal === true || o.enteredGoal === true ||
    o.goal === true;
  const n = Number.isInteger(steps)
    ? Math.max(1, Math.min(6, steps)) : 1;
  const hop = o.enter === true ? LUDO_ANIMATION_MS.enter
    : n * LUDO_ANIMATION_MS.step;
  let ms;
  if (kind === 'roll')
    ms = LUDO_ANIMATION_MS.roll + LUDO_ANIMATION_MS.spruch;
  else if (kind === 'capture') {
    const victims = Number.isInteger(o.captures)
      ? Math.max(1, Math.min(15, o.captures)) : 1;
    ms = hop + LUDO_ANIMATION_MS.kick +
      victims * LUDO_ANIMATION_MS.fly +
      LUDO_ANIMATION_MS.shatter + LUDO_ANIMATION_MS.spruch;
  } else if (kind === 'lightning') {
    ms = LUDO_ANIMATION_MS.blitz + LUDO_ANIMATION_MS.fly + hop +
      (goal ? LUDO_ANIMATION_MS.cheer : 0) +
      LUDO_ANIMATION_MS.spruch;
  } else if (kind === 'penalty') ms = LUDO_ANIMATION_MS.penalty_only;
  else {
    ms = hop + (goal ? LUDO_ANIMATION_MS.cheer : 0) +
      (o.winner === true ? LUDO_ANIMATION_MS.confetti : 0) +
      (o.fun === true || goal || o.winner === true ||
        o.enter === true ? LUDO_ANIMATION_MS.spruch : 0);
  }
  return Math.min(LUDO_ANIMATION_MS.max, ms);
}
// Snapshot 111: Lustige Spruch-Events (nur Mensch). Der Server
// waehlt den Spruch zum Ereignis (gameRandom, nie derselbe wie
// der vorige), der Client kann keinen eigenen Text einspeisen:
// Normalize akzeptiert nur id+kind+seat aus diesem Pool und
// rendert den Text frisch ({name} = aktueller Spielername).
export const LUDO_SPRUECHE = {
  capture: [
    '🍑💥 Arschtritt! {name} wirft eine Figur nach Hause!',
    '💨 {name} wirft eine Figur ins Haus!',
    '🎯 Volltreffer von {name} – Figur fliegt nach Hause!',
    '🚀 {name} schickt eine Figur nach Hause!',
    '😂 Arschtritt von {name}!',
    '🏠 {name} schickt eine Figur direkt nach Hause!',
  ],
  lightning: [
    '⚡ Blitz! {name} verpasst den Pflichtwurf – Figur ins Haus!',
    '🌩️ Blitz für {name} – nicht geworfen!',
    '⚡ Nicht geworfen, {name} – Blitz!',
    '💥 Blitz! {name} fliegt selbst nach Hause!',
    '😱 Pflichtwurf verpasst, {name} – Blitz!',
    '⚡ {name} hätte werfen müssen – Blitz!',
  ],
  goal: [
    '💃 Ziel! {name} tanzt dauerhaft!',
    '🕺 {name} ist im Ziel und tanzt!',
    '🎉 Ziel erreicht – {name} tanzt!',
    '🏁 {name} tanzt im Ziel weiter!',
    '✨ Ziel-Tanz für {name}!',
    '🎶 {name} tanzt im Ziel ohne Pause!',
  ],
  safe: [
    '🛡️ Safe! {name} ist sicher!',
    '😎 Safe-Punkt für {name}!',
    '🏝️ {name} steht schlagfrei auf Safe!',
    '🛡️ {name} parkt auf Safe!',
    '🍀 Safe-Punkt für {name}!',
    '🧘 {name} ist auf dem Safe-Feld sicher!',
  ],
  out: [
    '🚪 {name} kommt aus dem Haus!',
    '🎲 Sechs! {name} kommt raus!',
    '👋 {name} ist auf dem Brett!',
    '🏃 {name} startet durch!',
    '✨ {name} bringt eine Figur raus!',
    '🚀 {name} verlässt das Haus!',
  ],
  six: [
    '🎲 Sechs! {name} darf nochmal!',
    '🔥 Sechs, {name} – nochmal würfeln!',
    '😎 Sechs für {name}!',
    '🎉 Sechs für {name} – Extra-Zug!',
    '💪 Sechs, {name} – weiter!',
    '🍀 Sechs für {name}!',
  ],
  stuck: [
    '🙈 Keine Sechs – {name} bleibt im Haus!',
    '🎲 Keine Sechs für {name}!',
    '😅 {name} sitzt im Haus fest!',
    '🐌 {name} kann nicht ziehen!',
    '🙃 Würfelpech für {name}!',
    '🏠 {name} bleibt im Haus!',
  ],
  must_capture: [
    '⚠️ Pflichtwurf, {name} – sonst Blitz!',
    '🍑💥 {name} muss werfen!',
    '👀 {name}: Pflichtwurf!',
    '⚡ {name}: Werfen oder Blitz!',
    '🎯 Pflichtwurf für {name}!',
    '😈 {name} muss werfen – sonst Blitz!',
  ],
  timeout: [
    '⏰ Zeit um! System zieht für {name}!',
    '🤖 System übernimmt für {name}!',
    '⏱️ 10 Sekunden um, {name} – System zieht!',
    '🐢 Zu langsam, {name} – System zieht!',
    '⚙️ System zieht für {name}!',
    '😴 Zeit um, {name} – System zieht!',
  ],
  win: [
    '🏆 {name} gewinnt – alle tanzen im Ziel!',
    '👑 Sieg für {name} – Ziel-Tanz!',
    '🎉 {name} gewinnt!',
    '🥇 {name} gewinnt!',
    '💃🕺 Sieg für {name} – alle tanzen!',
    '🏆 {name} gewinnt!',
  ],
};
export const LUDO_SPRUCH_KINDS = Object.keys(LUDO_SPRUECHE);
export const LUDO = { house: -1, track: 40, tokens: 4, goalStart: 40, goalEnd: 43,
  dice_count: 1, single_die: true, shared_die: true, // 135: ein Wuerfel fuer alle
  die_position: 'center', turn_starts_after_animation: true,
  turn_time_ms: LUDO_TURN_MS, turn_seconds: 10,
  sequential_turns: true, animation_ms: { ...LUDO_ANIMATION_MS },
  // Snapshot 113: Animation-Queue strikt nacheinander (s. Kopf).
  animation_queue_max: 8,
  animation_queue: { max: 8, sequential: true },
  starts: [0, 10, 20, 30],
  // Snapshot 85 (Hats): je Seite ein Safe-Punkt (Mitte der Seite,
  // absolut +5 ab Farb-Start) - dort wird niemand geworfen/
  // geschlagen. Die Farb-Startfelder selbst sind ebenfalls
  // schlagfrei, damit mehrere eigene Figuren dort stehen koennen,
  // ohne alle auf einmal geschlagen zu werden.
  safe_points: [5, 15, 25, 35],
  safe_fields: [0, 5, 10, 15, 20, 25, 30, 35],
  // Snapshot 108: Im Ziel (40..43) tanzt die Figur dauerhaft.
  goal_dance: { state: 'dancing', permanent: true,
    positions: [40, 41, 42, 43] },
  // Snapshot 111: Spruch-Events (Pool + Arten fuer Frontend).
  sprueche: LUDO_SPRUECHE, spruch_kinds: [...LUDO_SPRUCH_KINDS] };
export function ludoIsSafeField(absolute) {
  return Number.isInteger(absolute) && LUDO.safe_fields.includes(absolute);
}
// Vier gewinnt: 7 Spalten (0..6) x 6 Reihen. Brett-Kodierung s. unten.
export const VIER = { cols: 7, rows: 6, connect: 4 };
// Tic-Tac-Toe: 3x3, X beginnt, O zieht danach abwechselnd.
export const TTT = { size: 3, connect: 3, symbols: ['X', 'O'] };
// Kniffel: 5 Wuerfel, bis 3 Wuerfe pro Zug, 13 Kategorien, 13 Runden.
export const KNIFFEL = { dice: 5, rolls_per_turn: 3, rounds: 13, upper_bonus_threshold: 63, upper_bonus: 35 };
export const KNIFFEL_CATEGORIES = [
  { id: 'ones', label: 'Einer', section: 'upper', face: 1 },
  { id: 'twos', label: 'Zweier', section: 'upper', face: 2 },
  { id: 'threes', label: 'Dreier', section: 'upper', face: 3 },
  { id: 'fours', label: 'Vierer', section: 'upper', face: 4 },
  { id: 'fives', label: 'Fünfer', section: 'upper', face: 5 },
  { id: 'sixes', label: 'Sechser', section: 'upper', face: 6 },
  { id: 'three_of_a_kind', label: 'Dreierpasch', section: 'lower' },
  { id: 'four_of_a_kind', label: 'Viererpasch', section: 'lower' },
  { id: 'full_house', label: 'Full House', section: 'lower' },
  { id: 'small_straight', label: 'Kleine Straße', section: 'lower' },
  { id: 'large_straight', label: 'Große Straße', section: 'lower' },
  { id: 'kniffel', label: 'Kniffel', section: 'lower' },
  { id: 'chance', label: 'Chance', section: 'lower' },
];
// Mau-Mau: 32 Karten, 5 Handkarten je Spieler.
export const MAU_SUITS = [
  { id: 'kreuz', label: 'Kreuz', symbol: '♣' },
  { id: 'pik', label: 'Pik', symbol: '♠' },
  { id: 'herz', label: 'Herz', symbol: '♥' },
  { id: 'karo', label: 'Karo', symbol: '♦' },
];
export const MAU_RANKS = [
  { id: '7', label: '7', value: 7 }, { id: '8', label: '8', value: 8 },
  { id: '9', label: '9', value: 9 }, { id: '10', label: '10', value: 10 },
  { id: 'bube', label: 'Bube', value: 20 }, { id: 'dame', label: 'Dame', value: 10 },
  { id: 'koenig', label: 'König', value: 10 }, { id: 'ass', label: 'Ass', value: 11 },
];
export const MAU_MAU = { suits: MAU_SUITS.map((x) => x.id), ranks: MAU_RANKS.map((x) => x.id),
  hand_size: 5, deck_size: 32 };
// Domino: Doppel-6-Set (28 Steine), 2 Spieler je 7, 3-4 je 5.
export const DOMINO = { max_pip: 6, tile_count: 28,
  hand_size: { 2: 7, 3: 5, 4: 5 } };
export function dominoHandSize(players) {
  // Snapshot 75 (KI4): '__proto__'/'constructor' lieferten sonst
  // Prototyp/Funktion statt null (Objekt-Lookup ohne Eigenschafts-
  // Pruefung); nur echte Spielerzahlen 2/3/4 haben eine Handgroesse.
  return Number.isInteger(players)
    && Object.prototype.hasOwnProperty.call(DOMINO.hand_size, players)
    ? DOMINO.hand_size[players] : null;
}
// Memory: 12 Paare, 24 Karten, 6x4. Symbole nur serverseitig im
// gemischten Deck; die View liefert sie nur fuer offene Karten.
export const MEMORY_SYMBOLS = ['🍎', '🍌', '🍇', '🍓', '🍒', '🍑',
  '🍍', '🥝', '🍉', '🍋', '🍐', '🫐'];
export const MEMORY = { pairs: 12, cards: 24, cols: 6, rows: 4,
  points_per_pair: 10, winner_bonus: 25, draw_bonus: 5,
  bot_memory: { normal: { capacity: 10, recall: 85 },
    leicht: { capacity: 5, recall: 55 } } };
// Quiz: 10 Runden, 4 Antworten, 20 Sekunden je Frage (Timer nur
// serverseitig: question_started_at/deadline_at in ms, die View
// liefert server_now + remaining_ms nur zum Anzeigen). Alle
// antworten gleichzeitig, eine Antwort je Sitz, nicht aenderbar.
// Punkte erst bei der Aufloesung (sonst wuerde ein Punkte-Sprung
// die Richtigkeit verraten): richtig = 500 + bis 500 Tempo-Bonus
// (linear nach Restzeit), falsch/keine Antwort = 0. Aufloesung,
// sobald alle aktiven Sitze geantwortet haben oder die Zeit um
// ist (tick/runBots/next loesen serverseitig aus), danach 6 s
// Aufloesung, dann naechste Frage (Host darf mit 'next' frueher
// weiter). Nach Runde 10: meiste Punkte gewinnen (Award +30,
// Gleichstand Unentschieden je +5; Awards nie negativ).
// GEHEIM bis zur Aufloesung: st.quiz_secret {question_id,
// correct_index}, st.quiz_answers (Wahl je Sitz), st.quiz_bot_plan
// und st.quiz_used stehen NIE in der View (SECRET_KEYS). Die View
// zeigt Frage + 4 Antworten (Reihenfolge serverseitig gemischt,
// kein Richtig-Flag, keine Fragen-ID aus dem Pool), wer schon
// geantwortet hat und die eigene Wahl - fremde Wahlen und die
// richtige Antwort erst in last_reveal/history nach Aufloesung.
// Bot Tim/Lisa (Standard normal): Wissens-Chance je Schwierigkeit
// (normal leicht/mittel/schwer 80/65/45 %, leicht 60/45/30 %)
// plus Denkzeit (normal 2,5-11 s, leicht 5-16 s) - wie ein
// normaler Spieler, nicht immer richtig und nie instant. Der Bot
// antwortet, wenn seine Denkzeit um ist (tick/runBots); haben
// alle Menschen geantwortet, wird er mit seiner geplanten
// Denkzeit gewertet und sofort aufgeloest (kein Warten).
export const QUIZ = { rounds: 10, options: 4, time_limit_ms: 20000,
  reveal_ms: 6000, base_points: 500, speed_bonus: 500, max_points: 1000,
  winner_bonus: 30, draw_bonus: 5,
  bot: { normal: { knowledge: { leicht: 80, mittel: 65, schwer: 45 },
      min_delay_ms: 2500, max_delay_ms: 11000 },
    leicht: { knowledge: { leicht: 60, mittel: 45, schwer: 30 },
      min_delay_ms: 5000, max_delay_ms: 16000 } } };
export const QUIZ_TYPES = ['quiz'];
// Deutscher Allgemeinwissen-Pool (nur serverseitig, nie in der
// View): [Kategorie, Schwierigkeit, Frage, richtig, falsch x3].
const QUIZ_POOL = [
  ['Geografie', 'leicht', 'Was ist die Hauptstadt von Frankreich?', 'Paris', 'London', 'Rom', 'Madrid'],
  ['Geografie', 'leicht', 'Welcher ist der größte Ozean der Erde?', 'Pazifischer Ozean', 'Atlantischer Ozean', 'Indischer Ozean', 'Arktischer Ozean'],
  ['Geografie', 'leicht', 'Was ist die Hauptstadt von Japan?', 'Tokio', 'Peking', 'Seoul', 'Bangkok'],
  ['Geografie', 'mittel', 'Was ist die Hauptstadt von Australien?', 'Canberra', 'Sydney', 'Melbourne', 'Perth'],
  ['Geografie', 'leicht', 'Auf welchem Kontinent liegt die Wüste Sahara?', 'Afrika', 'Asien', 'Australien', 'Südamerika'],
  ['Geografie', 'mittel', 'Welcher ist der höchste Berg der Welt?', 'Mount Everest', 'K2', 'Kilimandscharo', 'Mont Blanc'],
  ['Geografie', 'leicht', 'Was ist die Hauptstadt von Italien?', 'Rom', 'Venedig', 'Mailand', 'Neapel'],
  ['Geografie', 'mittel', 'Was ist die Hauptstadt von Kanada?', 'Ottawa', 'Toronto', 'Vancouver', 'Montreal'],
  ['Geografie', 'mittel', 'Durch welche Stadt fließt die Themse?', 'London', 'Dublin', 'Paris', 'Amsterdam'],
  ['Geografie', 'schwer', 'Welcher ist der kleinste Staat der Welt?', 'Vatikanstadt', 'Monaco', 'Liechtenstein', 'Malta'],
  ['Geografie', 'mittel', 'Welcher ist der längste Fluss Europas?', 'Wolga', 'Donau', 'Rhein', 'Elbe'],
  ['Geografie', 'schwer', 'Was ist die Hauptstadt von Neuseeland?', 'Wellington', 'Auckland', 'Christchurch', 'Hamilton'],
  ['Geografie', 'mittel', 'In welchem Land liegt die Atacama-Wüste?', 'Chile', 'Peru', 'Bolivien', 'Argentinien'],
  ['Geografie', 'leicht', 'Welches ist das größte Land der Welt?', 'Russland', 'Kanada', 'China', 'USA'],
  ['Geografie', 'leicht', 'Was ist die Hauptstadt von Spanien?', 'Madrid', 'Barcelona', 'Sevilla', 'Valencia'],
  ['Geografie', 'mittel', 'Welcher Fluss fließt durch Ägypten?', 'Nil', 'Euphrat', 'Jordan', 'Tigris'],
  ['Geografie', 'schwer', 'Welche Stadt ist die Bundesstadt der Schweiz?', 'Bern', 'Zürich', 'Genf', 'Basel'],
  ['Geschichte', 'leicht', 'In welchem Jahr fiel die Berliner Mauer?', '1989', '1979', '1991', '1985'],
  ['Geschichte', 'mittel', 'Wer war der erste Bundeskanzler der Bundesrepublik Deutschland?', 'Konrad Adenauer', 'Willy Brandt', 'Ludwig Erhard', 'Theodor Heuss'],
  ['Geschichte', 'leicht', 'Wer malte die Mona Lisa?', 'Leonardo da Vinci', 'Michelangelo', 'Rembrandt', 'Pablo Picasso'],
  ['Geschichte', 'mittel', 'In welchem Jahr landeten die ersten Menschen auf dem Mond?', '1969', '1959', '1975', '1981'],
  ['Geschichte', 'mittel', 'Wer schrieb das Drama „Faust“?', 'Johann Wolfgang von Goethe', 'Friedrich Schiller', 'Gotthold Ephraim Lessing', 'Heinrich Heine'],
  ['Geschichte', 'leicht', 'Welches Schiff sank 1912 nach der Kollision mit einem Eisberg?', 'Titanic', 'Lusitania', 'Queen Mary', 'Bismarck'],
  ['Geschichte', 'schwer', 'In welchem Jahr wurde die Bundesrepublik Deutschland gegründet?', '1949', '1945', '1955', '1961'],
  ['Geschichte', 'mittel', 'Welche Sprache sprach man im antiken Rom?', 'Latein', 'Griechisch', 'Italienisch', 'Spanisch'],
  ['Geschichte', 'mittel', 'In welchem Land stehen die Pyramiden von Gizeh?', 'Ägypten', 'Mexiko', 'Peru', 'Sudan'],
  ['Natur & Wissenschaft', 'leicht', 'Was ist die chemische Formel für Wasser?', 'H2O', 'CO2', 'O2', 'NaCl'],
  ['Natur & Wissenschaft', 'leicht', 'Welcher Planet ist der Sonne am nächsten?', 'Merkur', 'Venus', 'Mars', 'Erde'],
  ['Natur & Wissenschaft', 'mittel', 'Wie viele Beine hat eine Spinne?', '8', '6', '10', '4'],
  ['Natur & Wissenschaft', 'leicht', 'Welches ist das schwerste Landsäugetier der Welt?', 'Afrikanischer Elefant', 'Nilpferd', 'Giraffe', 'Nashorn'],
  ['Natur & Wissenschaft', 'mittel', 'Welches Organ produziert Insulin?', 'Bauchspeicheldrüse', 'Leber', 'Niere', 'Milz'],
  ['Natur & Wissenschaft', 'leicht', 'Welches Gas brauchen Menschen zum Atmen?', 'Sauerstoff', 'Stickstoff', 'Kohlenstoffdioxid', 'Helium'],
  ['Natur & Wissenschaft', 'schwer', 'Was ist das chemische Symbol für Gold?', 'Au', 'Ag', 'Fe', 'Pb'],
  ['Natur & Wissenschaft', 'mittel', 'Wie viele Knochen hat ein erwachsener Mensch ungefähr?', '206', '186', '226', '256'],
  ['Natur & Wissenschaft', 'leicht', 'Welcher Vogel kann rückwärts fliegen?', 'Kolibri', 'Schwalbe', 'Specht', 'Albatros'],
  ['Natur & Wissenschaft', 'mittel', 'Was ist der Hauptbestandteil der Luft?', 'Stickstoff', 'Sauerstoff', 'Argon', 'Kohlenstoffdioxid'],
  ['Natur & Wissenschaft', 'mittel', 'Was bedeutet das chemische Symbol Fe?', 'Eisen', 'Blei', 'Zinn', 'Zink'],
  ['Natur & Wissenschaft', 'mittel', 'Wer entwickelte die Relativitätstheorie?', 'Albert Einstein', 'Isaac Newton', 'Niels Bohr', 'Max Planck'],
  ['Natur & Wissenschaft', 'schwer', 'Was ist das chemische Symbol für Helium?', 'He', 'H', 'Hg', 'Ho'],
  ['Natur & Wissenschaft', 'leicht', 'Wie heißt das Jungtier eines Pferdes?', 'Fohlen', 'Kalb', 'Lamm', 'Welpe'],
  ['Natur & Wissenschaft', 'mittel', 'Welches ist das schnellste Landtier der Welt?', 'Gepard', 'Löwe', 'Gazelle', 'Pferd'],
  ['Natur & Wissenschaft', 'schwer', 'Wie viele Herzen hat ein Oktopus?', '3', '1', '2', '4'],
  ['Natur & Wissenschaft', 'leicht', 'Welches Tier hält Winterschlaf?', 'Murmeltier', 'Reh', 'Fuchs', 'Wolf'],
  ['Natur & Wissenschaft', 'leicht', 'Wie viele Beine hat ein Insekt?', '6', '8', '4', '10'],
  ['Sport', 'leicht', 'Wie viele Spieler einer Fußballmannschaft stehen gleichzeitig auf dem Feld?', '11', '10', '9', '12'],
  ['Sport', 'mittel', 'Wie viele Ringe hat das olympische Symbol?', '5', '4', '6', '7'],
  ['Sport', 'leicht', 'In welcher Sportart gibt es einen Slam Dunk?', 'Basketball', 'Tennis', 'Golf', 'Volleyball'],
  ['Sport', 'mittel', 'Wie lang ist ein Marathon ungefähr?', '42 Kilometer', '26 Kilometer', '32 Kilometer', '50 Kilometer'],
  ['Kultur & Alltag', 'leicht', 'Wie viele Minuten hat eine Stunde?', '60', '90', '100', '120'],
  ['Kultur & Alltag', 'mittel', 'Alle wie viele Jahre ist in der Regel ein Schaltjahr?', '4', '2', '5', '10'],
  ['Kultur & Alltag', 'leicht', 'Welche Farbe entsteht aus Blau und Gelb?', 'Grün', 'Orange', 'Lila', 'Braun'],
  ['Kultur & Alltag', 'mittel', 'Wie viele Seiten hat ein Würfel?', '6', '4', '8', '12'],
  ['Kultur & Alltag', 'schwer', 'Welche Zahl bedeutet die römische Zahl L?', '50', '10', '100', '500'],
  ['Kultur & Alltag', 'leicht', 'Wie heißt die Währung in Japan?', 'Yen', 'Won', 'Yuan', 'Ringgit'],
  ['Kultur & Alltag', 'leicht', 'Welches Instrument hat 88 Tasten?', 'Klavier', 'Orgel', 'Akkordeon', 'Cembalo'],
  ['Kultur & Alltag', 'leicht', 'Wer schrieb die Harry-Potter-Bücher?', 'J. K. Rowling', 'J. R. R. Tolkien', 'Cornelia Funke', 'Astrid Lindgren'],
  ['Kultur & Alltag', 'mittel', 'Wer komponierte die 9. Sinfonie mit der „Ode an die Freude“?', 'Ludwig van Beethoven', 'Wolfgang Amadeus Mozart', 'Johann Sebastian Bach', 'Georg Friedrich Händel'],
  ['Kultur & Alltag', 'leicht', 'Welcher Monat hat in einem normalen Jahr nur 28 Tage?', 'Februar', 'April', 'Juni', 'November'],
  ['Essen & Trinken', 'leicht', 'Was ist die Hauptzutat von Guacamole?', 'Avocado', 'Tomate', 'Paprika', 'Gurke'],
  ['Essen & Trinken', 'mittel', 'Aus welchem Land stammt Sushi?', 'Japan', 'China', 'Korea', 'Thailand'],
  ['Essen & Trinken', 'schwer', 'Aus welcher Blüte wird Safran gewonnen?', 'Krokus', 'Tulpe', 'Rose', 'Lilie'],
  ['Technik', 'leicht', 'Wofür steht WWW?', 'World Wide Web', 'World Web Window', 'Wide World Web', 'Web World Wide'],
  ['Technik', 'mittel', 'Was ist die Einheit der elektrischen Spannung?', 'Volt', 'Ampere', 'Watt', 'Ohm'],
  ['Technik', 'schwer', 'Welche Dezimalzahl ist die Binärzahl 1010?', '10', '8', '12', '5'],
  ['Technik', 'schwer', 'Wer gilt als Erfinder des World Wide Web?', 'Tim Berners-Lee', 'Bill Gates', 'Steve Jobs', 'Alan Turing'],
];
// Snapshot 70 (KI4): Pool mit richtigen Antworten ist NICHT mehr
// exportiert (Geheimnis-Hygiene: kein Import kann ihn versehentlich
// ans Frontend weiterreichen). Oeffentlich nur die Antwort-Menge
// ohne Richtig-Flag (alphabetisch, verrät nichts).
const QUIZ_QUESTIONS = QUIZ_POOL.map((q, i) => ({
  id: `q${String(i + 1).padStart(2, '0')}`, category: q[0],
  difficulty: q[1], question: q[2], correct: q[3], wrong: q.slice(4),
}));
export const QUIZ_QUESTION_POOL = QUIZ_QUESTIONS.map((q) => ({
  id: q.id, category: q.category, difficulty: q.difficulty,
  question: q.question, options: [q.correct, ...q.wrong].sort(),
}));
export const QUIZ_QUESTION_COUNT = QUIZ_QUESTIONS.length;
export const AI_STRENGTHS = ['leicht', 'normal'];
// Snapshot 88 (KI4): Konstanten tief einfrieren. Sie sind exportiert,
// waren aber mutierbar: LUDO.safe_fields.push(7) machte Feld 7
// schlagfrei, GAMES.chess = {...} aktivierte ein neuntes Spiel
// (isActiveGameType prueft GAMES), BOT_NAMES[0] schrieb Bot Tim um.
// Die Engine selbst mutiert keine dieser Konstanten (Mischen/
// Ableiten arbeitet auf Kopien), Frontend liest sie nur.
const deepFreeze = (value) => {
  if (value && typeof value === 'object' && !Object.isFrozen(value)) {
    for (const key of Object.keys(value)) deepFreeze(value[key]);
    Object.freeze(value);
  }
  return value;
};
for (const constant of [BOT_NAMES, GAMES, ACTIVE_GAME_TYPES, LUDO,
  LUDO_ANIMATION_MS, LUDO_SPRUECHE, LUDO_SPRUCH_KINDS,
  VIER, TTT, KNIFFEL, KNIFFEL_CATEGORIES, MAU_SUITS, MAU_RANKS,
  MAU_MAU, DOMINO, MEMORY_SYMBOLS, MEMORY, QUIZ, QUIZ_TYPES,
  QUIZ_QUESTION_POOL, AI_STRENGTHS]) deepFreeze(constant);
export function normalizeStrength(strength) {
  return strength === 'leicht' ? 'leicht' : 'normal'; // Standard + Obergrenze: normaler Spieler
}
export function gameRandom(max) {
  // Snapshot 75 (KI4): max 0/negativ/NaN/Infinity lieferte NaN
  // bzw. eine Riesenzahl (a % Infinity = a) - ein kaputter Aufruf
  // darf nie einen NaN-Index in Mischen/Bot-Zuege tragen.
  // Snapshot 102 (KI4): Number(Symbol) wirft - kaputter Aufruf
  // liefert 0 statt zu werfen (wie max 0/NaN/Infinity).
  if (typeof max === 'symbol' || typeof max === 'bigint') return 0;
  let n;
  try { n = Math.floor(Number(max)); } catch { return 0; } // 115: [Symbol]/valueOf
  if (!Number.isFinite(n) || n < 1) return 0;
  // 140: Rejection-Sampling - a % n verzerrt kleine Werte
  // (Wuerfel 1..6 minimal haeufiger), Server-Wurf muss fair sein.
  // 142: auch n > 2^32 unverzerrt (53-Bit-Rejection statt
  // Modulo-Bias aus einem einzigen 32-Bit-Wert); ueber 2^53
  // ehrlich 0 wie kaputte Eingaben, kein Aufrufer braucht das.
  if (n > 9007199254740992) return 0;
  if (n > 4294967296) {
    const b = new Uint32Array(2);
    const limit53 = Math.floor(9007199254740992 / n) * n;
    let v;
    do {
      crypto.getRandomValues(b);
      v = (b[0] % 2097152) * 4294967296 + b[1]; // 21+32 Bit
    } while (v >= limit53);
    return v % n;
  }
  const a = new Uint32Array(1);
  const limit = Math.floor(4294967296 / n) * n;
  do { crypto.getRandomValues(a); } while (a[0] >= limit);
  return a[0] % n;
}
// Snapshot 85 (KI4): Deterministisches Mischen NUR fuer Altbestand-
// Reparaturen in normalizeState. Die View speichert den reparierten
// Zustand nicht und gamePlay-Fehler werden vom Backend verworfen -
// zufaelliges Neu-Austeilen/-Mischen/-Fragen wechselte deshalb bei
// jedem Poll (Hand/Deck/Frage) und Zuege aus der gesehenen Hand
// scheiterten. Seed-Material ist der geheime Altbestand selbst
// (Stapel-/Hand-/Deck-Reihenfolge), damit Spieler das Ergebnis
// nicht aus oeffentlichen Daten nachrechnen koennen. Echte neue
// Spiele/Zuege mischen weiter mit gameRandom (crypto).
// 153/KI48: Ephemeres Server-Geheimnis je Isolate. Ohne es war
// der 32-Bit-Seed aus oeffentlichem Material (Nachricht/Punkte/
// Sitze) bzw. per Brute-Force gegen die eigene reparierte Hand
// nachrechenbar = alle fremden Karten/Steine/Memory-Paare und
// die Quiz-Reparaturfrage vorhersagbar. Das Geheimnis steht nie
// in State/View/DB; Polls im selben Isolate bleiben stabil,
// ein gespeicherter Zug friert den reparierten Stand echt ein.
const REPAIR_SECRET = (() => {
  try {
    const b = new Uint8Array(32);
    crypto.getRandomValues(b);
    return [...b].map((x) => x.toString(16).padStart(2, '0')).join('');
  } catch { return ''; }
})();
function repairHash(material) {
  let h = 2166136261 >>> 0;
  const str = REPAIR_SECRET + '|' + String(material ?? '');
  for (let i = 0; i < str.length; i++) {
    h ^= str.charCodeAt(i);
    h = Math.imul(h, 16777619) >>> 0;
  }
  return h >>> 0;
}
function repairShuffle(list, material) {
  const out = [...list];
  let state = repairHash(material) || 2654435769;
  const next = () => { // xorshift32
    state ^= state << 13; state >>>= 0;
    state ^= state >> 17;
    state ^= state << 5; state >>>= 0;
    return state;
  };
  for (let i = out.length - 1; i > 0; i--) {
    const j = next() % (i + 1);
    [out[i], out[j]] = [out[j], out[i]];
  }
  return out;
}
// Snapshot 93 (KI4): Namen ohne Steuer-/Bidi-/Zero-Width-
// Zeichen (Anzeige-Spoofing ueber Altbestand/Uebernahme, wie
// gvSafeDisplayName bei Voice), user_id nur echte positive
// IDs (0/-1/1.5/NaN/Infinity wurden sonst ein Mensch-Sitz
// ohne gueltige ID, NaN wurde per JSON zu null).
const cleanPlayerName = (v, max = 80) => {
  if (typeof v !== 'string') return null;
  // Snapshot 126 (KI3): Variation-Selector (\ufe0f in "🤖️")
  // und weitere unsichtbare Formatzeichen (\u034f\u061c\u180e)
  // ebenfalls raus - sie blieben als unsichtbarer Namensanfang
  // stehen und brachen den Bot-Namen-Vergleich (s. botNameKey).
  const out = [...v.replace(/[\u0000-\u001f\u007f-\u009f\u034f\u061c\u180e\u200b\u200e\u200f\u202a-\u202e\u2060-\u2064\u2066-\u2069\ufe00-\ufe0f\ufeff]/g, '')
    .replace(/\s+/g, ' ').trim()].slice(0, max).join('').trim();
  return out || null;
};
const validUserId = (v) => {
  if (typeof v === 'number')
    return Number.isSafeInteger(v) && v >= 1 ? v : null;
  if (typeof v === 'string' && /^[1-9]\d{0,15}$/.test(v.trim())) {
    const n = Number(v.trim());
    return Number.isSafeInteger(n) ? v.trim() : null;
  }
  return null;
};
const cleanSeatId = (v) => {
  if (typeof v === 'string' && v.trim() !== '') return v.slice(0, 128);
  if (typeof v === 'number' && Number.isFinite(v)) return String(v).slice(0, 128);
  return null;
};
// Snapshot 104 (KI4): Test-Bot-Flag wie strictFlag in app.js
// lesen (DB 1, Session true), Muell bleibt false.
// Snapshot 116 (KI4): Gleiches striktes Lesen fuer alle State-
// Flags (is_ai/left/game_over/draw/blocked/after_draw/held):
// 'false'/'0'/[]/{} sind false, nie Truthiness-Bot/-Ende.
const strictFlag = (v) => v === true
  || (typeof v === 'number' && Number.isFinite(v) && v > 0)
  || (typeof v === 'string'
    && ['1', 'true', 'yes', 'ja', 'on'].includes(v.trim().toLowerCase()));
const testBotFlag = strictFlag;
// Snapshot 125 (KI9): Bot-Label-Spoofing durch Menschen-Namen.
// Das Bot-Label ist "🤖 Bot Tim (KI)"; ein Mensch mit genau
// diesem Anzeigenamen (oder "bot tim"/"🤖 Daniel (KI)"/nur
// Username) sah aus wie ein Bot und kollidierte mit dem echten
// Bot, weil die Vereindeutigung nur exakte BOT_NAMES sah.
// Marker 🤖/(KI) werden bei Menschen entfernt (Test-Bot-Konten
// behalten ihr 🤖 als ehrliche Kennzeichnung), Bot-Namen
// werden case-/marker-insensitiv verglichen (Bot weicht aus).
// Snapshot 126 (KI3): Lookalike-Spoofs kamen noch durch -
// "🤖️ Bot Tim (KI)" (Variation-Selector blieb stehen, Bot
// wich nicht aus), "[KI] Bot Tim"/"Daniel (K.I.)"/"[Bot] Tim"
// (Marker nur in runden Klammern erkannt), "Bot-Tim"/"BotTim"/
// "Bot Tim." (Satzzeichen), Vollbreite "Ｂｏｔ Ｔｉｍ",
// kyrillisches "Bot Tіm"/"Bоt Tim" und "Böt Tím" standen
// optisch doppelt neben dem echten Bot Tim (Anzeige/Ranking/
// Takeover/seatToBot). Der Vergleichsschluessel ist jetzt
// NFKC + Kleinschreibung + Diakritika-/Homoglyph-Faltung +
// nur Buchstaben/Ziffern, KI/AI-Marker-Token fallen weg und
// ein doppeltes Schluss-"Bot" zaehlt nicht; eingeklammerte
// KI/AI/Bot-Marker jeder Klammerart werden bei Menschen wie
// bisher "(KI)" entfernt. Ein Mensch darf weiter schlicht
// "Bot Tim" heissen - dann weicht der echte Bot aus (105/125).
const BOT_NAME_HOMOGLYPHS = { 'а': 'a', 'в': 'b', 'е': 'e',
  'і': 'i', 'ї': 'i', 'ј': 'j', 'к': 'k', 'м': 'm', 'н': 'h',
  'о': 'o', 'р': 'p', 'с': 'c', 'т': 't', 'х': 'x', 'у': 'y',
  'ѕ': 's', 'һ': 'h', 'α': 'a', 'ε': 'e', 'ι': 'i', 'κ': 'k',
  'μ': 'u', 'ν': 'v', 'ο': 'o', 'ρ': 'p', 'τ': 't', 'υ': 'u',
  'χ': 'x', 'ı': 'i', 'ł': 'l', 'ø': 'o', 'đ': 'd', 'ß': 'ss' };
const botNameKey = (name) => {
  if (typeof name !== 'string') return '';
  const folded = name.normalize('NFKC').toLowerCase()
    .normalize('NFD').replace(/[\u0300-\u036f]/g, '')
    .replace(/[авеіїјкмнорстхуѕһαεικμνορτυχıłøđß]/g,
      (c) => BOT_NAME_HOMOGLYPHS[c] || c);
  const tokens = folded.split(/[^a-z0-9]+/).filter(Boolean)
    .filter((t) => t !== 'ki' && t !== 'ai');
  if (tokens.length > 2 && tokens[0] === 'bot'
    && tokens[tokens.length - 1] === 'bot') tokens.pop();
  let key = tokens.join('');
  if (/^(ki|ai)bot/.test(key)) key = key.slice(2);
  if (/^bot.*(ki|ai)$/.test(key) && key.length > 5) {
    key = key.slice(0, -2);
  }
  return key;
};
const canonicalBotName = (name) => BOT_NAMES
  .find((n) => botNameKey(n) === botNameKey(name)) || null;
const cleanHumanName = (name, isTestBot) => {
  if (!name || isTestBot) return name;
  const out = name.replace(/🤖[\ufe00-\ufe0f]?/g, '')
    .replace(/[\ufe00-\ufe0f]/g, '')
    .replace(/[\[(<{]\s*(?:k\s*\.?\s*i|a\s*\.?\s*i|bot)\s*\.?\s*[\])>}]/gi, '')
    .replace(/\s+/g, ' ').trim();
  return out || null;
};
export function gamePlayer(u, i) {
  // Snapshot 70 (KI4): kaputte Eingabe wirft nicht und erzeugt nie
  // den Sitz 'undefined'/'null' (Zuschauer-Sitz-Kollision); Bots
  // ohne Namen heissen Bot Tim/Lisa/... in Sitz-Reihenfolge.
  const idx = Number.isInteger(i) && i >= 0 ? i : 0;
  let src = {};
  try { src = u && typeof u === 'object' ? u : {}; } catch { src = {}; }
  try {
    const isAi = strictFlag(src.is_ai); // Snapshot 116: s. strictFlag
    const userId = isAi ? null
      : validUserId('user_id' in src ? src.user_id : src.id);
    const seat = cleanSeatId(src.seat)
      || (userId != null ? String(userId) : `seat-${idx}`);
    // Snapshot 125 (KI9): s. cleanHumanName (Bot-Label-Spoof).
    const isTestBot = !isAi && userId != null
      && testBotFlag(src.is_test_bot);
    return { seat,
      // Snapshot 72 (KI4): Bot ist nie ein Mensch (user_id/username null).
      user_id: userId,
      username: isAi ? null
        : cleanHumanName(cleanPlayerName(src.username), isTestBot),
      // Snapshot 114: Bot traegt nie einen Menschen-Namen -
      // nur BOT_NAMES sind erlaubt, sonst erster Bot-Name
      // (normalizeState vereindeutigt zu Lisa/Max/...).
      display_name: isAi
        ? (BOT_NAMES.includes(cleanPlayerName(src.display_name))
          ? cleanPlayerName(src.display_name)
          : BOT_NAMES.includes(cleanPlayerName(src.name))
            ? cleanPlayerName(src.name) : BOT_NAMES[0])
        : cleanHumanName(cleanPlayerName(src.display_name), isTestBot)
          || cleanHumanName(cleanPlayerName(src.name), isTestBot)
          || cleanHumanName(cleanPlayerName(src.username), isTestBot)
          || 'Spieler',
      is_ai: isAi,
      is_bot: isAi, // Snapshot 114: explizit gekennzeichnet
      // Snapshot 104: Test-Bot-Konto ehrlich markieren, KI nie.
      is_test_bot: isTestBot,
      color: ['rot', 'blau', 'grün', 'gelb'][idx % 4] };
  } catch { // werfende Getter (Snapshot 83): ehrlicher Leer-Sitz
    return { seat: `seat-${idx}`, user_id: null, username: null,
      display_name: 'Spieler', is_ai: false, is_bot: false, is_test_bot: false,
      color: ['rot', 'blau', 'grün', 'gelb'][idx % 4] };
  }
}
const playerName = (p) => p ? (p.display_name || p.username || (p.is_ai ? 'Bot' : 'Spieler')) : null;
// Snapshot 114: klare Bot-Kennzeichnung in jeder Antwort.
const botLabel = (p) => (p?.is_ai ? `🤖 ${playerName(p)} (KI)` : null);
// Snapshot 69 (KI4): Kein Sitz (null/undefined/'') ist NIE ein Spieler -
// vorher matchte String(null) einen Sitz namens 'null' und '' einen
// leeren Sitz, Zuschauer bekamen so fremde Haende/Zuege.
const seatKey = (seat) => (typeof seat === 'string' && seat !== '' ? seat
  : (typeof seat === 'number' && Number.isFinite(seat) ? String(seat) : null)); // Snapshot 72 (KI4): keine Array/Objekt-Coercion
// Sitz-Maps ohne Prototyp: Sitze wie '__proto__'/'constructor' aus
// Altbestand duerfen Haende/Antworten/Punkte nicht schlucken
// (plain {} setzte bei '__proto__' den Prototyp statt eines Eintrags,
// die Hand war nach dem JSON-Speichern weg = falscher Sieg) und
// Lesezugriffe auf fehlende Sitze duerfen nichts Ererbtes liefern.
const seatMap = (obj) => Object.assign(Object.create(null),
  obj && typeof obj === 'object' && !Array.isArray(obj) ? obj : {});
// Snapshot 96 (KI4): awards muss wirklich beschreibbar sein -
// ein eingefrorenes/versiegeltes Array warf sonst erst beim
// Award-push mitten im Zug (Zustand schon mutiert, game_over
// noch false, Retry konnte doppelt werten). Wie Nicht-Array
// (Snapshot 73) ehrlich durch ein eigenes Array ersetzt.
const cleanAwards = (awards) => (Array.isArray(awards)
  && Object.isExtensible(awards) ? awards : []);
// Snapshot 129 (KI9): Wallet-Overflow-Schutz an der Engine-Grenze.
// Kein legitimer Award ist >1000 (Sieg 25/30, Arschtritt 3 je
// Figur, Domino/Mau-Handwerte dreistellig) - Altbestand/Aufrufer
// mit Riesen-/Negativ-/NaN-Punkten wird gekappt statt gemintet,
// Wallet kann durch einen Award nie sinken oder ueberlaufen.
export const GAME_AWARD_MAX_POINTS = 1000;
export function sanitizeGameAwards(awards) {
  if (!Array.isArray(awards)) return [];
  for (let i = awards.length - 1; i >= 0; i--) {
    const a = awards[i];
    if (!Array.isArray(a) || a[0] == null || String(a[0]) === ''
        || !Number.isFinite(a[1]) || a[1] <= 0) { awards.splice(i, 1); continue; }
    awards[i] = [String(a[0]),
      Math.min(GAME_AWARD_MAX_POINTS, Math.floor(a[1])), !!a[2]];
  }
  return awards;
}
const isActive = (st) => isActiveGameType(st?.type); // nur die 8 aktiven Spiele
const isLudo = (st) => st?.type === 'ludo';
const isVier = (st) => st?.type === 'vier-gewinnt';
const isTtt = (st) => st?.type === 'tic-tac-toe';
const isKniffel = (st) => st?.type === 'kniffel';
const isMau = (st) => st?.type === 'mau-mau';
const isDomino = (st) => st?.type === 'domino';
const isMemory = (st) => st?.type === 'memory';
const isQuiz = (st) => st?.type === 'quiz';
// Geheimnisse alter, deaktivierter Spielstaende: nie in Views, beim
// Startversuch aus dem Zustand entfernt. Domino: Haende, Stapel
// (boneyard) und Eroeffnungsstein (liegt noch auf fremder Hand).
const SECRET_KEYS = ['secret', 'solution', 'hands', 'deck', 'discard_pile', 'ships', 'cards', 'seen', 'q_index', 'bot_last', 'invited', 'last_tick', 'drawn_card', 'boneyard', 'stock', 'opening_tile', 'memory_cards', 'memory_seen', 'quiz_secret', 'quiz_answers', 'quiz_bot_plan', 'quiz_used', 'pending_awards', 'last_move_ids',
  // 142: Geheimnis-Alt-Felder fremder/alter Spielstaende nie
  // in View oder Neustart erben (Whitelist fing sie in der
  // View schon, im gespeicherten Zustand blieben sie liegen).
  'answer_key', 'correct_answer_key', 'opponent_hand',
  'opponent_hands', 'hidden_cards', 'hidden_hand', 'deck_order',
  'memory_solution', 'quiz_solution', 'correct_option',
  // 153/KI48: weitere Geheimnis-Alt-Feld-Varianten.
  'drawn_tile', 'opponent_tiles', 'opponent_tile', 'hidden_tiles',
  'hidden_tile', 'tile_hand', 'memory_deck', 'quiz_correct',
  'solution_index', 'bot_plan', 'legal_cards', 'legal_tiles',
  'legal_moves', 'hand_tiles'];
function stripSecrets(st) { for (const k of SECRET_KEYS) delete st[k]; }
// Snapshot 90 (KI4): Alle spiel-spezifischen Felder der 8 Spiele
// an einer Stelle. gameInit loescht sie komplett und jeder Zweig
// setzt seine Felder frisch - vorher wiederholte jeder Zweig fast
// dieselben delete-Listen (Quiz/Memory loeschten Mau-/Domino-
// Felder doppelt, weil die generischen Bloecke sie schon entfernt
// hatten) und einzelne Felder (attempts/last_reveal) erbten bei
// manchen Spielen den Altstand. Gemeinsame Felder (type/players/
// scores/round/message/...) stehen bewusst nicht hier.
const GAME_FIELDS = ['after_draw', 'answer_count', 'answered',
  'answered_count', 'best_streaks', 'blocked', 'board', 'boneyard',
  'boneyard_count', 'can_draw', 'can_flip', 'can_pass', 'can_roll',
  'can_score', 'cards', 'chain', 'chain_count', 'consecutive_passes',
  'correct_counts', 'current_suit', 'deadline_at', 'deck', 'dice',
  'discard_count', 'discard_pile', 'discard_top', 'draw_count',
  'drawn_card', 'ends', 'flipped', 'found_pairs', 'hand',
  'hand_counts', 'hand_points', 'hand_tiles', 'hands', 'held',
  'history', 'last_move', 'last_move_ids', 'last_reveal', 'last_roll', 'last_rolls',
  'left_end', 'legal_cards', 'legal_cells', 'legal_columns',
  'legal_indices', 'legal_moves', 'legal_tiles', 'matched',
  'matched_pairs', 'memory_cards', 'memory_seen', 'movable',
  'open_ends', 'opening_seat', 'opening_tile', 'pair_counts',
  'pairs', 'pairs_found', 'pending_draw', 'playable_tiles',
  'question', 'question_started_at', 'quiz_answers', 'quiz_bot_plan',
  'quiz_secret', 'quiz_used', 'remaining_pairs', 'reveal_until',
  'right_end', 'roll_number', 'roll_tries', 'rolls_left',
  'rounds_total', 'sheets', 'stock_count', 'streaks', 'time_limit_ms',
  'tokens', 'total_pairs', 'total_rounds', 'totals',
  'turn_deadline_at', 'turn_deadline_seat', 'turn_started_at',
  'turn_system_rolled', 'winning_line',
  // Snapshot 109: Ziel-Tanz gehoert zum alten Spiel (wird frisch
  // aus den neuen Positionen gesynct, s. ludoSyncGoalDance).
  'goal_tokens', 'dancing_tokens', 'dance_pending_tokens',
  'goal_tokens_by_seat', 'dancing_by_seat', 'goal_counts',
  'goal_complete_seats', 'goal_dance',
  // Snapshot 107: Animations-Sperre gehoert zum alten Spiel.
  'animation_id', 'animation_kind', 'animation_seat',
  'animation_next_seat', 'animation_started_at', 'animation_until',
  'animation_duration_ms', 'animation_seq', 'animation_starts_turn',
  'animation_queue', // Snapshot 113
  // Snapshot 111: Spruch-Event gehoert zum alten Spiel.
  'last_spruch', 'spruch_last_id',
  // 142: Geheimnis-Alt-Felder (s. SECRET_KEYS) + rohe
  // Geheimnis-Container gehoeren nie in den Neustart.
  'secret', 'solution', 'ships', 'seen', 'q_index', 'last_tick',
  'stock', 'answer_key', 'correct_answer_key', 'opponent_hand',
  'opponent_hands', 'hidden_cards', 'hidden_hand', 'deck_order',
  'memory_solution', 'quiz_solution', 'correct_option',
  'drawn_tile', 'opponent_tiles', 'opponent_tile', 'hidden_tiles',
  'hidden_tile', 'tile_hand', 'memory_deck', 'quiz_correct',
  'solution_index', 'bot_plan',
  'wished_suit'];
function clearGameFields(st) { for (const k of GAME_FIELDS) delete st[k]; }
// Snapshot 84 (KI4): Beendetes Spiel hat keinen offenen Zug mehr.
// Leave-Ende (normalizeState), Host-Finish und gameInit-Abbruch
// liessen legal_*/movable/can_*/after_draw stehen und bei Mau-Mau
// die gezogene Karte bzw. beim Quiz Antwort/Antworten/Bot-Plan
// als Geheimnis im gespeicherten Ende-Zustand liegen; erst das
// naechste Normalisieren raeumte auf (nicht idempotent). Nur
// vorhandene Felder anfassen, damit kein Spiel fremde Felder
// bekommt; pending_awards (Kniffel) bleibt unberuehrt.
function clearEndedOpenMove(st) {
  if (!st.game_over) return;
  if (Array.isArray(st.legal_columns)) st.legal_columns = [];
  if (Array.isArray(st.legal_cells)) st.legal_cells = [];
  if (Array.isArray(st.movable)) st.movable = [];
  // Snapshot 103 (KI4): Mensch-Ende hat keine Haus-Versuche mehr
  // offen (roll_tries stand sonst wie ein offener Zug im Ende-
  // Zustand, z. B. Normalize-Sieger nach Versuch 1 von 3).
  if ('roll_tries' in st) st.roll_tries = 0;
  // Snapshot 106: Ende hat keine offene Zug-Deadline mehr.
  if ('turn_started_at' in st) st.turn_started_at = null;
  if ('turn_deadline_at' in st) st.turn_deadline_at = null;
  if ('turn_deadline_seat' in st) st.turn_deadline_seat = null;
  if ('turn_system_rolled' in st) st.turn_system_rolled = false;
  for (const k of ['can_roll', 'can_score', 'can_draw', 'can_pass',
    'can_flip', 'can_move', 'awaiting_move']) {
    if (k in st) st[k] = false;
  }
  if (isMau(st)) {
    st.after_draw = false; st.drawn_card = null; st.pending_draw = 0;
  }
  // Snapshot 91 (KI4): Kniffel-Ende hat keine Wuerfe mehr uebrig
  // (wie Score-Ende/Normalize, sonst Diff beim naechsten Poll).
  if (isKniffel(st)) st.rolls_left = 0;
  if (isQuiz(st)) {
    delete st.quiz_secret;
    st.quiz_answers = seatMap(); st.quiz_bot_plan = seatMap();
    st.reveal_until = null;
    // Ohne Aufloesung gibt es keine geantworteten Sitze mehr
    // (quizSync wuerde sie beim naechsten Normalisieren sonst
    // erst dann loeschen = nicht idempotent).
    if (!st.last_reveal && st.answered && typeof st.answered === 'object') {
      for (const k of Object.keys(st.answered)) st.answered[k] = false;
      st.answer_count = 0; st.answered_count = 0;
    }
  }
}

export function ludoAbsolute(playerIdx, pos) {
  // Snapshot 75 (KI4): Nicht-Integer lieferten NaN/negative Felder.
  // Snapshot 103 (KI4): Nur Spieler 0..3 haben ein Startfeld -
  // -1 aliasierte sonst Spieler 3 und 4 Spieler 0 (falsches
  // Safe-/Schlag-Feld fuer einen Sitz, den es nicht gibt).
  if (!Number.isInteger(playerIdx) || playerIdx < 0 || playerIdx > 3
    || !Number.isInteger(pos)
    || pos < 0 || pos >= LUDO.track) return null;
  return (playerIdx * 10 + pos) % LUDO.track;
}
function ludoDest(pos, dice) {
  if (pos === LUDO.house) return dice === 6 ? 0 : null; // Rauskommen nur bei 6
  const dest = pos + dice;
  return dest <= LUDO.goalEnd ? dest : null; // Ziel nur mit exakter Zahl
}
// Erlaubte Figur-Indizes fuer einen Wurf. Regeln:
// - Rauskommen nur bei 6, dann ist Rauskommen Pflicht (wenn moeglich).
// - Snapshot 85 (Hats): Mehrere eigene Figuren duerfen auf dem
//   Farb-Startfeld stehen (kein Startfeld-frei-machen-Zwang mehr)
//   und auf Safe-Punkten; dort wird auch niemand geschlagen
//   (ludoCaptured). Sonst kein Stapeln auf eigener Figur
//   (Laufstrecke/Zielfeld).
// - Im Ziel kein Ueberspringen eigener Figuren.
// - Auf der Laufstrecke darf uebersprungen werden; Schlagen s. gamePlay.
export function ludoMovable(st, idx, dice) {
  // Snapshot 88 (KI4): Sitz-Index nur als echte Zahl (kein '0'-
  // Coercion), Figuren nur Integer -1..43 und nur die ersten 4;
  // Muell-Positionen (true/'5'/null) machten sonst Figuren ziehbar.
  if (!Number.isInteger(idx) || idx < 0 || idx > 3) return []; // Snapshot 103: s. ludoAbsolute
  const p = Array.isArray(st?.players) ? st.players[idx] : null;
  // Snapshot 75 (KI4): Bruch-Wuerfel (2.5) machte Figuren "ziehbar".
  // 142: Gegangene/beendete Sitze haben keine ziehbaren Figuren
  // (Direktaufruf/View-Highlight, nicht nur gamePlay-Gate).
  if (!p || p.left || st.game_over
    || !Number.isInteger(dice) || dice < 1 || dice > 6) return [];
  const rawTokens = Array.isArray(st.tokens?.[p.seat]) ? st.tokens[p.seat] : [];
  const tokens = rawTokens.slice(0, LUDO.tokens)
    .map((pos) => (Number.isInteger(pos) && pos >= LUDO.house
      && pos <= LUDO.goalEnd ? pos : null));
  const legal = [];
  tokens.forEach((pos, t) => {
    if (pos === null) return; // Snapshot 88: Muell-Position nie ziehbar
    const dest = ludoDest(pos, dice);
    if (dest === null) return;
    // Eigene Figur blockiert - ausser auf Start-/Safe-Feldern
    // (Snapshot 85: dort duerfen mehrere eigene Figuren stehen).
    if (tokens.some((other, ot) => ot !== t && other === dest)
      && !ludoIsSafeField(ludoAbsolute(idx, dest))) return;
    if (dest >= LUDO.goalStart) { // kein Ueberspringen im Ziel
      for (let f = Math.max(pos + 1, LUDO.goalStart); f < dest; f++) if (tokens.includes(f)) return;
    }
    legal.push(t);
  });
  const house = tokens.map((pos, t) => pos === LUDO.house ? t : -1).filter((t) => t >= 0);
  // Snapshot 85: kein Startfeld-frei-machen mehr - eigene Figuren
  // duerfen auf dem Farb-Startfeld stehen bleiben/sich sammeln.
  if (dice === 6 && house.length) return house.filter((t) => legal.includes(t)); // Rauskommen Pflicht
  return legal;
}
function ludoCaptured(st, idx, dest) {
  if (dest === null || dest >= LUDO.track) return [];
  const abs = ludoAbsolute(idx, dest), out = [];
  // Snapshot 85 (Hats): Safe-Punkt (5/15/25/35) und Farb-Startfelder
  // (0/10/20/30) sind schlagfrei - wer dort steht, wird nicht
  // geworfen, fremde Figuren stehen daneben.
  if (ludoIsSafeField(abs)) return [];
  st.players.forEach((p, pi) => {
    // Snapshot 96 (KI4): Figuren Gegangener sind Geister - sie
    // ziehen nie wieder (Bot-Gefahrenwertung schliesst sie schon
    // aus) und duerfen beim Landen keine Punkte/Awards mehr
    // geben (sonst Farmt man +3 je Geist-Figur). Sie bleiben
    // stehen wie auf einem Safe-Feld, ohne Wurf-Animation.
    if (pi === idx || p.left) return;
    (st.tokens?.[p.seat] || []).forEach((op, ot) => {
      if (op >= 0 && op < LUDO.track && ludoAbsolute(pi, op) === abs) out.push([p.seat, ot]);
    });
  });
  return out;
}

// Snapshot 106: Legale Pflichtwurf-Optionen eines Wurfs. Nur
// Figuren aus ludoMovable (Haus-Zwang bei 6 geht vor, eigene
// Stapel/Ziel-Regeln gelten) und nur Gegner auf Nicht-Safe-Feld
// (ludoCaptured: Safe-Punkte/Startfelder schuetzen, Gegangene sind
// Geister). Leere Liste = keine Werfen-Pflicht.
export function ludoCaptureMoves(st, idx, dice) {
  if (!Number.isInteger(idx) || idx < 0 || idx > 3) return [];
  const me = Array.isArray(st?.players) ? st.players[idx] : null;
  if (!me || !Number.isInteger(dice) || dice < 1 || dice > 6) return [];
  const tokens = Array.isArray(st.tokens?.[me.seat]) ? st.tokens[me.seat] : [];
  return ludoMovable(st, idx, dice).flatMap((token) => {
    const from = tokens[token], to = ludoDest(from, dice);
    const captured = ludoCaptured(st, idx, to);
    if (!captured.length) return [];
    const toAbsolute = ludoAbsolute(idx, to);
    return [{ token, from, to, from_absolute: ludoAbsolute(idx, from),
      to_absolute: toAbsolute,
      captured_tokens: captured.map(([seatId, ot]) => ({
        seat: seatId, token: ot, from_absolute: toAbsolute })) }];
  });
}
// Straf-Figur bei verpasstem Pflichtwurf: die progress-staerkste
// Wurf-Figur (deterministisch, bei Gleichstand niedrigster Index).
function ludoPenaltyMove(captureMoves) {
  return [...captureMoves].sort((a, b) => b.from - a.from
    || a.token - b.token)[0] || null;
}
function ludoMissedCaptures(captureMoves) {
  const seen = new Set(), out = [];
  for (const move of captureMoves) {
    for (const c of move.captured_tokens) {
      const key = `${c.seat}:${c.token}`;
      if (seen.has(key)) continue;
      seen.add(key);
      out.push({ ...c, capture_token: move.token,
        to_absolute: move.to_absolute });
    }
  }
  return out;
}
// Frontend-Event (Animation): normaler Wurf = Arschtritt +
// Bildschirm bricht; Blitz-Strafe = Blitz trifft die eigene
// Wurf-Figur (selfThrow), Bildschirm bricht, Arschtritt ins Haus.
// Snapshot 111: Spruch zum Ereignis serverseitig waehlen (nie
// derselbe wie der vorige) und Altbestand ehrlich lesen: nur
// id+kind+seat zaehlen, der Text wird immer frisch aus dem Pool
// mit dem aktuellen Spielernamen gerendert - ein gefaelschter
// Text oder eine unbekannte ID kommt nie in State/View.
function ludoSpruchRender(kind, index, name) {
  const pool = LUDO_SPRUECHE[kind];
  if (!pool || !Number.isInteger(index) || index < 0
    || index >= pool.length) return null;
  return pool[index].split('{name}').join(name || 'Spieler');
}
function ludoPickSpruch(st, kind, seat) {
  const pool = LUDO_SPRUECHE[kind];
  const player = st.players?.find((p) => p.seat === seat);
  if (!pool || !player) return null;
  let index = gameRandom(pool.length);
  if ((st.spruch_last_id || st.last_spruch?.id) === `${kind}-${index + 1}`
    && pool.length > 1) index = (index + 1) % pool.length;
  const name = playerName(player);
  return { id: `${kind}-${index + 1}`, kind, seat, name,
    is_ai: !!player.is_ai, is_bot: !!player.is_ai, // Snapshot 119
    bot_label: botLabel(player),
    text: ludoSpruchRender(kind, index, name), at: Date.now() };
}
function ludoSetSpruch(st, kind, seat) {
  st.last_spruch = kind ? ludoPickSpruch(st, kind, seat) : null;
  // Letzte Spruch-ID merken (auch nach Leeren durch einen
  // normalen Zug), damit nie derselbe Spruch zweimal kommt.
  if (st.last_spruch) st.spruch_last_id = st.last_spruch.id;
  return st.last_spruch ? { ...st.last_spruch } : null;
}
function ludoCleanSpruch(raw, st) {
  try {
    if (!raw || typeof raw !== 'object' || Array.isArray(raw)) return null;
    const kind = typeof raw.kind === 'string' ? raw.kind : null;
    const pool = kind ? LUDO_SPRUECHE[kind] : null;
    if (!pool || typeof raw.id !== 'string') return null;
    const match = new RegExp(`^${kind}-([1-9]\\d*)$`).exec(raw.id);
    if (!match) return null;
    const index = Number(match[1]) - 1;
    if (index < 0 || index >= pool.length) return null;
    const player = st.players?.find((p) => p.seat === String(raw.seat));
    if (!player) return null;
    const name = playerName(player);
    return { id: raw.id, kind, seat: player.seat, name,
      is_ai: !!player.is_ai, is_bot: !!player.is_ai, // Snapshot 119
      bot_label: botLabel(player),
      text: ludoSpruchRender(kind, index, name),
      at: Number.isSafeInteger(raw.at) ? raw.at : null };
  } catch { return null; } // werfende Getter: ehrlich kein Spruch
}
function ludoThrowEvent({ seat, token, moveToken = null, from, to,
  fromAbsolute = null, toAbsolute = null, capturedTokens = [],
  penalty = null, auto = false, timeout = false, moveCount = 0,
  spruch = null, at = Date.now() }) {
  const lightning = !!penalty;
  return { id: `ludo-${moveCount}-${seat}-${token}-`
      + (lightning ? 'lightning' : 'capture'),
    type: lightning ? 'lightning_self_throw' : 'capture_throw',
    kind: lightning ? 'selfThrow' : 'buttKick',
    effects: lightning
      ? ['lightning', 'selfThrow', 'screenShatter', 'buttKick']
      : ['buttKick', 'screenShatter'],
    // Snapshot 111: lustiger Spruch direkt am Arschtritt-/
    // Blitz-Event (Scherben inklusive), s. LUDO_SPRUECHE.
    spruch: spruch ? { ...spruch } : null,
    spruch_text: spruch?.text ?? null,
    seat, token, move_token: moveToken, from, to,
    from_absolute: fromAbsolute, to_absolute: toAbsolute,
    captured_tokens: capturedTokens.map((c) => ({ ...c })),
    penalty: penalty ? { ...penalty,
      missed_captures: (penalty.missed_captures || []).map((c) => ({ ...c })),
      effects: [...penalty.effects] } : null,
    auto: !!auto, timeout: !!timeout, at };
}
// Snapshot 107: Animations-Sperre (sequenziell, kein zeitgleich).
const LUDO_ANIMATION_KINDS = ['roll', 'move', 'capture',
  'lightning', 'penalty'];
function ludoAnimationPending(st, now = Date.now()) {
  return isLudo(st) && LUDO_ANIMATION_KINDS.includes(st.animation_kind)
    && Number.isSafeInteger(st.animation_until)
    && now < st.animation_until;
}
function ludoClearAnimation(st) {
  st.animation_id = null; st.animation_kind = null;
  st.animation_seat = null; st.animation_next_seat = null;
  st.animation_started_at = null; st.animation_until = null;
  st.animation_duration_ms = 0; st.animation_starts_turn = false;
  // animation_seq bleibt (IDs nie wiederverwenden).
}
function ludoAnimationObject(st, now = Date.now()) {
  if (!ludoAnimationPending(st, now)) return null;
  // Snapshot 113: seq/status/starts_in_ms - eine hinter einer
  // laufenden Animation eingereihte Animation startet erst an
  // deren Ende (status 'queued'), nie zeitgleich.
  const queued = Number.isSafeInteger(st.animation_started_at)
    && st.animation_started_at > now;
  return { id: st.animation_id, seq: st.animation_seq ?? null,
    kind: st.animation_kind,
    seat: st.animation_seat, next_seat: st.animation_next_seat,
    started_at: st.animation_started_at, until: st.animation_until,
    animation_until: st.animation_until,
    duration_ms: st.animation_duration_ms,
    remaining_ms: Math.max(0, st.animation_until - now),
    starts_in_ms: queued ? st.animation_started_at - now : 0,
    status: queued ? 'queued' : 'active',
    starts_turn: st.animation_starts_turn === true,
    sequential: true };
}
// Snapshot 113: Animation-Queue (persistiert, max. 8 Eintraege).
// Eintrag = gespeicherte Animation ohne abgeleitete Restzeiten;
// status/position/starts_in_ms entstehen erst in der View.
const LUDO_ANIMATION_QUEUE_MAX = 8;
function ludoAnimationQueueEntry(fields) {
  return { seq: fields.seq, id: fields.id, kind: fields.kind,
    seat: fields.seat, next_seat: fields.next_seat ?? null,
    started_at: fields.started_at, until: fields.until,
    duration_ms: fields.until - fields.started_at,
    starts_turn: fields.starts_turn === true, sequential: true };
}
function ludoCurrentQueueEntry(st) {
  if (!LUDO_ANIMATION_KINDS.includes(st.animation_kind)
    || !Number.isSafeInteger(st.animation_seq)
    || st.animation_seq < 1
    || !Number.isSafeInteger(st.animation_started_at)
    || !Number.isSafeInteger(st.animation_until)
    || st.animation_until <= st.animation_started_at
    || st.animation_until - st.animation_started_at
      > LUDO_ANIMATION_MS.max
    || st.animation_seat == null
    || !st.players?.some((p) => p.seat === String(st.animation_seat))) {
    return null;
  }
  return ludoAnimationQueueEntry({ seq: st.animation_seq,
    id: `ludo-anim-${st.animation_seq}-${st.animation_kind}`,
    kind: st.animation_kind, seat: String(st.animation_seat),
    next_seat: st.animation_next_seat == null
      ? null : String(st.animation_next_seat),
    started_at: st.animation_started_at, until: st.animation_until,
    starts_turn: st.animation_starts_turn === true });
}
// Altbestand ehrlich lesen: nur echte Sitze, passende ID/Dauer,
// seq streng steigend und started_at >= until des Vorgaengers
// (ueberlappende/gefaelschte Eintraege fallen raus, die gueltige
// Reihenfolge bleibt). Laufende Animation steht immer als
// letzter Eintrag in der Queue (fehlende Queue wird daraus
// rekonstruiert). Lobby = keine Queue.
// Snapshot 116 (KI4): Verwaiste aktive/zukuenftige Eintraege
// ohne laufende Animation (kaputte/ferne Zukunfts-Animation
// wurde oben geraeumt, Queue blieb stehen) duerfen weder den
// naechsten Zug neben einer noch gezeigten Animation zulassen
// noch ihn weit dahinter einreihen - ohne laufende Animation
// bleibt nur erledigte Historie, mit laufender nur Backlog bis
// zu ihr (Eintraege danach sind verwaist, ludoSetAnimation
// macht die neueste immer zur laufenden). seq bleibt monoton.
function ludoNormalizeAnimationQueue(st, isLobby, now = Date.now()) {
  if (isLobby || !isLudo(st)) { st.animation_queue = []; return; }
  const seatOk = (seat) => seat != null
    && st.players.some((p) => p.seat === String(seat));
  const raw = Array.isArray(st.animation_queue)
    ? st.animation_queue.slice(-64) : [];
  const out = [];
  for (const e of raw) {
    try {
      if (!e || typeof e !== 'object' || Array.isArray(e)) continue;
      const seq = e.seq, kind = e.kind;
      if (!Number.isSafeInteger(seq) || seq < 1 || seq > Number.MAX_SAFE_INTEGER - 1
        || !LUDO_ANIMATION_KINDS.includes(kind)
        || e.id !== `ludo-anim-${seq}-${kind}`
        || !seatOk(e.seat)
        || (e.next_seat != null && !seatOk(e.next_seat))
        || !Number.isSafeInteger(e.started_at)
        || !Number.isSafeInteger(e.until)
        || e.until - e.started_at < 1
        || e.until - e.started_at > LUDO_ANIMATION_MS.max) continue;
      const prev = out[out.length - 1];
      if (prev && (seq <= prev.seq || e.started_at < prev.until)) {
        continue; // doppelt/ueberlappend = nie zeitgleich
      }
      out.push(ludoAnimationQueueEntry({ seq, id: e.id, kind,
        seat: String(e.seat),
        next_seat: e.next_seat == null ? null : String(e.next_seat),
        started_at: e.started_at, until: e.until,
        starts_turn: e.starts_turn === true }));
    } catch { /* werfende Getter: Eintrag ehrlich verwerfen */ }
  }
  const current = ludoCurrentQueueEntry(st);
  const pendingCurrent = current && ludoAnimationPending(st, now)
    ? current : null;
  const kept = pendingCurrent
    ? [...out.filter((e) => e.seq < pendingCurrent.seq
        && e.until <= pendingCurrent.started_at), pendingCurrent]
    : out.filter((e) => e.until <= now); // Snapshot 116: s. oben
  st.animation_queue = kept.slice(-LUDO_ANIMATION_QUEUE_MAX);
  const maxSeq = out.length ? out[out.length - 1].seq : 0;
  if (Number.isSafeInteger(st.animation_seq)
    && st.animation_seq < maxSeq) {
    st.animation_seq = maxSeq; // IDs nie wiederverwenden
  }
}
function ludoAnimationQueueView(st, now = Date.now()) {
  const raw = isLudo(st) && Array.isArray(st.animation_queue)
    ? st.animation_queue : [];
  const queue = raw.map((e, i) => ({ ...e, position: i,
    order: i,
    status: now >= e.until ? 'done'
      : now >= e.started_at ? 'active' : 'queued',
    starts_in_ms: Math.max(0, e.started_at - now),
    remaining_ms: Math.max(0, e.until - now) }));
  const pending = queue.filter((e) => e.status !== 'done');
  return { animation_queue: queue,
    animation_queue_length: queue.length,
    animation_queue_pending: pending.length,
    animation_queue_next: pending[0] ? { ...pending[0] } : null,
    animation_queue_sequential: true };
}
// Snapshot 108: Gespeicherte Animation ohne remaining_ms - die
// Restzeit ist abgeleitet (animation_until - server_now) und
// mutierte sonst bei jedem Normalize/Poll den gespeicherten
// Zustand (DB-Schreib-Churn, Snapshot nie stabil). Ergebnis-/
// View-Animationen liefern remaining_ms weiter frisch.
function ludoStoredAnimation(anim) {
  if (!anim) return null;
  // Snapshot 113: status/starts_in_ms sind abgeleitet (stale im
  // gespeicherten last_move), remaining_ms wie bisher.
  const { remaining_ms, starts_in_ms, status, ...stored } = anim;
  return stored;
}
function ludoAnimationView(st, now = Date.now()) {
  const animation = isLudo(st) ? ludoAnimationObject(st, now) : null;
  return { animation, animation_pending: !!animation,
    awaiting_animation: !!animation, sequential_turns: true,
    animation_id: animation?.id ?? null,
    animation_kind: animation?.kind ?? null,
    animation_seat: animation?.seat ?? null,
    animation_next_seat: animation?.next_seat ?? null,
    animation_started_at: animation?.started_at ?? null,
    animation_until: animation?.until ?? null,
    animation_duration_ms: animation?.duration_ms ?? 0,
    animation_remaining_ms: animation?.remaining_ms ?? 0,
    animation_starts_turn: !!animation?.starts_turn,
    ...ludoAnimationQueueView(st, now) }; // Snapshot 113
}
// Snapshot 108: Dauerhafter Ziel-Tanz, nur aus echten Positionen
// abgeleitet (ein gefaelschtes dancing-Flag im Altbestand zaehlt
// nie, doppelte Ziel-Positionen desselben Sitzes nur einmal).
// Die Figur des laufenden Ankunfts-Zugs startet erst am
// Animationsende (dance_pending/starts_at), alle anderen Ziel-
// Figuren tanzen sofort und ohne Endzeit weiter.
export function ludoGoalDanceState(st, now = Date.now()) {
  const empty = () => ({ goal_tokens: [], dancing_tokens: [],
    dance_pending_tokens: [], goal_tokens_by_seat: seatMap(),
    dancing_by_seat: seatMap(), goal_counts: seatMap(),
    goal_complete_seats: [],
    goal_dance: { state: 'dancing', permanent: true,
      positions: [...LUDO.goal_dance.positions], tokens: [],
      active_count: 0, pending_count: 0 } });
  try {
    if (!isLudo(st) || !Array.isArray(st.players)) return empty();
    const at = Number.isSafeInteger(now) ? now : Date.now();
    const animating = ludoAnimationPending(st, at);
    const lm = st.last_move && typeof st.last_move === 'object'
      ? st.last_move : null;
    // Snapshot 127 (KI4): Sitz-Maps ohne Prototyp - Sitz
    // "__proto__" setzte sonst den Prototyp statt eines
    // Eintrags und fehlte in Tanz-Maps/Zaehlern (JSON auch).
    const goalTokens = [], bySeat = seatMap(),
      dancingBySeat = seatMap(), counts = seatMap(), complete = [];
    for (const player of st.players.slice(0, 4)) {
      const seat = player?.seat != null ? String(player.seat) : null;
      if (!seat) continue;
      const raw = Array.isArray(st.tokens?.[seat])
        ? st.tokens[seat].slice(0, LUDO.tokens) : [];
      const seenPos = new Set(), mine = [];
      raw.forEach((pos, token) => {
        if (!Number.isInteger(pos) || pos < LUDO.goalStart
          || pos > LUDO.goalEnd || seenPos.has(pos)) return;
        seenPos.add(pos);
        // Snapshot 116: pending nur bei echter Ankunft von der
        // Laufstrecke - wer schon im Ziel tanzt und im Ziel
        // weiterzieht, tanzt dauerhaft weiter (kein Neustart).
        const pending = animating && lm
          && Number.isInteger(lm.from) && lm.from >= 0
          && lm.from < LUDO.goalStart
          && String(lm.seat) === seat && lm.token === token
          && lm.to === pos && st.animation_seat === seat
          && ['move', 'capture', 'lightning']
            .includes(st.animation_kind);
        const entry = { seat, token, position: pos,
          goal_index: pos - LUDO.goalStart,
          state: pending ? 'arriving' : 'dancing',
          dancing: !pending, dance_pending: pending,
          permanent: true,
          starts_at: pending ? st.animation_until : null };
        mine.push(entry); goalTokens.push(entry);
      });
      bySeat[seat] = mine.map((e) => ({ ...e }));
      dancingBySeat[seat] = mine.filter((e) => e.dancing)
        .map((e) => e.token);
      counts[seat] = mine.length;
      if (mine.length === LUDO.tokens) complete.push(seat);
    }
    const dancing = goalTokens.filter((e) => e.dancing)
      .map((e) => ({ ...e }));
    const pending = goalTokens.filter((e) => e.dance_pending)
      .map((e) => ({ ...e }));
    return { goal_tokens: goalTokens.map((e) => ({ ...e })),
      dancing_tokens: dancing, dance_pending_tokens: pending,
      goal_tokens_by_seat: bySeat, dancing_by_seat: dancingBySeat,
      goal_counts: counts, goal_complete_seats: complete,
      goal_dance: { state: 'dancing', permanent: true,
        positions: [...LUDO.goal_dance.positions],
        tokens: goalTokens.map((e) => ({ ...e })),
        active_count: dancing.length,
        pending_count: pending.length } };
  } catch { return empty(); } // werfende Getter: ehrlich leer
}
// Snapshot 109 (KI4): Ziel-Tanz dauerhaft im gespeicherten State,
// aber nie als vertraute Alt-Daten - jeder Sync leitet ihn frisch
// aus den echten Ziel-Positionen ab (gefaelschtes dancing_tokens
// im Altbestand wird ueberschrieben). Aufruf bei Normalize, nach
// jedem Token-Zug/Blitz und beim Spielstart, damit der persistierte
// Zustand ohne View/Normalize schon stimmt. Andere Spiele: Felder
// werden geloescht statt mitgeschleppt.
const LUDO_GOAL_DANCE_FIELDS = ['goal_tokens', 'dancing_tokens',
  'dance_pending_tokens', 'goal_tokens_by_seat', 'dancing_by_seat',
  'goal_counts', 'goal_complete_seats', 'goal_dance'];
function ludoSyncGoalDance(st) {
  if (!isLudo(st)) {
    for (const k of LUDO_GOAL_DANCE_FIELDS) delete st[k];
    return null;
  }
  const gd = ludoGoalDanceState(st);
  st.goal_tokens = gd.goal_tokens;
  st.dancing_tokens = gd.dancing_tokens;
  st.dance_pending_tokens = gd.dance_pending_tokens;
  st.goal_tokens_by_seat = gd.goal_tokens_by_seat;
  st.dancing_by_seat = gd.dancing_by_seat;
  st.goal_counts = gd.goal_counts;
  st.goal_complete_seats = gd.goal_complete_seats;
  st.goal_dance = gd.goal_dance;
  return gd;
}
function ludoSetAnimation(st, { kind, seat, nextSeat = null,
  startsTurn = false, durationMs, now = Date.now() }) {
  // Snapshot 113: strikt nacheinander - laeuft noch eine
  // Animation (oder steht eine in der Queue), startet die neue
  // erst an deren Ende statt sie zu ueberschreiben/zeitgleich
  // zu laufen. seq steigt ueber Queue + animation_seq monoton.
  if (!Array.isArray(st.animation_queue)) st.animation_queue = [];
  const last = st.animation_queue[st.animation_queue.length - 1];
  const seq = Math.max(
    Number.isSafeInteger(st.animation_seq)
      && st.animation_seq >= 0 && st.animation_seq < Number.MAX_SAFE_INTEGER - 1
      ? st.animation_seq : 0,
    last && Number.isSafeInteger(last.seq) ? last.seq : 0) + 1;
  // Snapshot 116: Ferne Zukunfts-Queue/-Animation (Normalize
  // raeumt sie) reiht einen echten Zug nie minutenlang dahinter.
  const saneUntil = (until) => Number.isSafeInteger(until)
    && until <= now + 2 * LUDO_ANIMATION_MS.max + 1000 ? until : 0;
  const prevUntil = Math.max(
    ludoAnimationPending(st, now) ? saneUntil(st.animation_until) : 0,
    last ? saneUntil(last.until) : 0);
  const startedAt = prevUntil > now ? prevUntil : now;
  st.animation_seq = seq;
  st.animation_id = `ludo-anim-${seq}-${kind}`;
  st.animation_kind = kind;
  st.animation_seat = seat ?? null;
  st.animation_next_seat = nextSeat ?? null;
  st.animation_started_at = startedAt;
  st.animation_duration_ms = Math.max(1,
    Math.min(LUDO_ANIMATION_MS.max, Math.floor(durationMs) || 1));
  st.animation_until = startedAt + st.animation_duration_ms;
  st.animation_starts_turn = startsTurn === true;
  st.animation_queue.push(ludoAnimationQueueEntry({ seq,
    id: st.animation_id, kind, seat: st.animation_seat,
    next_seat: st.animation_next_seat, started_at: startedAt,
    until: st.animation_until, starts_turn: startsTurn === true }));
  st.animation_queue = st.animation_queue
    .slice(-LUDO_ANIMATION_QUEUE_MAX);
  return ludoAnimationObject(st, now);
}
// Altbestand ehrlich lesen: nur echte, kurze, laufende Animation
// eines echten Sitzes sperrt; abgelaufen/gefaelscht/Riesen-Zukunft
// wird geraeumt statt den Zug fuer immer zu blockieren.
function ludoNormalizeAnimation(st, isLobby, now = Date.now()) {
  st.animation_seq = Number.isSafeInteger(st.animation_seq)
    && st.animation_seq >= 0 && st.animation_seq <= Number.MAX_SAFE_INTEGER - 1
    ? st.animation_seq : 0;
  const seatOk = (seat) => seat != null
    && st.players.some((p) => p.seat === String(seat));
  const started = st.animation_started_at;
  const until = st.animation_until;
  const valid = !isLobby && st.phase !== 'waiting'
    && st.phase !== 'lobby' && st.players.length >= 2
    && st.players.length <= 4
    && LUDO_ANIMATION_KINDS.includes(st.animation_kind)
    && seatOk(st.animation_seat)
    && (st.animation_next_seat == null
      || seatOk(st.animation_next_seat))
    && Number.isSafeInteger(started) && Number.isSafeInteger(until)
    // Snapshot 113: eingereihte Animation darf erst am Ende der
    // vorigen starten (Zukunft bis eine Max-Dauer), Riesen-
    // Zukunft bleibt gefaelscht und wird geraeumt.
    && started <= now + LUDO_ANIMATION_MS.max + 1000 && until > now
    && until - started >= 1
    && until - started <= LUDO_ANIMATION_MS.max
    && until <= now + 2 * LUDO_ANIMATION_MS.max + 1000;
  if (!valid) {
    ludoClearAnimation(st);
    ludoNormalizeAnimationQueue(st, isLobby); // 113
    return;
  }
  st.animation_seat = String(st.animation_seat);
  st.animation_next_seat = st.animation_next_seat == null
    ? null : String(st.animation_next_seat);
  st.animation_duration_ms = until - started;
  if (st.game_over) {
    st.animation_starts_turn = false;
    st.animation_next_seat = null;
  } else if (st.animation_kind !== 'roll') {
    st.animation_starts_turn = true;
    st.animation_next_seat = st.players[st.turn]?.seat
      ?? st.animation_next_seat;
  } else {
    st.animation_starts_turn = st.animation_starts_turn === true;
    if (st.animation_starts_turn) {
      st.animation_next_seat = st.players[st.turn]?.seat
        ?? st.animation_next_seat;
    }
  }
  const idOk = typeof st.animation_id === 'string'
    && /^ludo-anim-\d+-(roll|move|capture|lightning|penalty)$/
      .test(st.animation_id)
    && st.animation_id.endsWith(`-${st.animation_kind}`);
  if (!idOk) {
    st.animation_id = `ludo-anim-${st.animation_seq}-${st.animation_kind}`;
  }
  ludoNormalizeAnimationQueue(st, isLobby); // Snapshot 113
}
// Snapshot 137: 10 s erst nach der Wuerfel-Animation, voll.
// Vorher (110) blieb nur die Restzeit von vor dem Wurf - wer
// 9 s brauchte, hatte nach der Animation 1 s zum Ziehen.
// Jetzt: Zieh-Fenster = Animationsende + 10 s (auch Haus-
// Versuch). System-Timeout-Wurf ruft das nie: seine Deadline
// bleibt abgelaufen, das System zieht selbst zu Ende
// (Pflichtwurf inklusive, keine Blitz-Strafe dafuer).
function ludoResetDeadlineAfterRollAnimation(st, seat) {
  if (st.turn_deadline_seat !== seat
    || !Number.isSafeInteger(st.animation_until)) return;
  st.turn_started_at = st.animation_until;
  st.turn_deadline_at = st.animation_until + LUDO_TURN_MS;
}
// Snapshot 137: Genau ein gemeinsamer Wuerfel (Brettmitte),
// leuchtet in der Farbe des Spielers am Zug. Wert = letzter
// Wurf (st.dice), rolled_by = wer ihn geworfen hat. Kein
// Wuerfel je Spieler in der Anzeige.
export function ludoSharedDie(st, now = Date.now()) {
  try {
    if (!isLudo(st) || !Array.isArray(st.players)) return null;
    const turn = st.players[st.turn] || null;
    const valid = (v) => Number.isInteger(v) && v >= 1 && v <= 6
      ? v : null;
    const value = valid(st.dice) ?? valid(st.last_roll?.value)
      ?? valid(st.last_roll?.dice);
    const rollerSeat = st.last_roll?.seat != null
      ? String(st.last_roll.seat) : null;
    const roller = st.players.find((x) => x.seat === rollerSeat)
      || null;
    return { value, dice: value, count: 1, dice_count: 1,
      single: true, shared: true, position: 'center',
      seat: turn?.seat ?? null,
      name: turn ? playerName(turn) : null,
      color: ['rot', 'blau', 'grün', 'gelb'].includes(turn?.color)
        ? turn.color
        : ['rot', 'blau', 'grün', 'gelb'][st.turn % 4] ?? null,
      is_ai: !!turn?.is_ai, is_bot: !!turn?.is_ai,
      bot_label: botLabel(turn),
      rolled_by_seat: roller?.seat ?? null,
      rolled_by_name: roller ? playerName(roller) : null,
      rolling: ludoAnimationPending(st, now)
        && st.animation_kind === 'roll',
      animation_until: ludoAnimationPending(st, now)
        ? st.animation_until : null };
  } catch { return null; }
}
function ludoSetTurnDeadline(st, now = Date.now(), startAt = null) {
  const seat = st.players?.[st.turn]?.seat ?? null;
  // Snapshot 107: Neues 10-s-Fenster startet nie waehrend einer
  // laufenden Animation (Takeover/Extra/Wechsel inklusive).
  let start = Number.isSafeInteger(startAt) ? startAt : now;
  if (ludoAnimationPending(st, now)) {
    start = Math.max(start, st.animation_until);
  }
  st.turn_started_at = seat ? start : null;
  st.turn_deadline_at = seat ? start + LUDO_TURN_MS : null;
  st.turn_deadline_seat = seat;
  st.turn_system_rolled = false;
}
function ludoClearTurnDeadline(st) {
  st.turn_started_at = null; st.turn_deadline_at = null;
  st.turn_deadline_seat = null; st.turn_system_rolled = false;
}
function ludoTurnExpired(st, now = Date.now()) {
  // Snapshot 107: Timeout feuert nie mitten in der Animation -
  // erst Animation fertig, dann (falls Deadline vorbei) System.
  return isLudo(st) && !ludoAnimationPending(st, now) && !st.game_over
    && st.phase !== 'waiting' && st.phase !== 'lobby'
    && st.players.length >= 2 && st.players.length <= 4
    && !!st.players[st.turn] && !st.players[st.turn].left
    && st.turn_deadline_seat === st.players[st.turn].seat
    && Number.isSafeInteger(st.turn_deadline_at)
    && now >= st.turn_deadline_at;
}
// Deadline aus Altbestand ehrlich lesen: gueltiges Fenster (genau
// 10 s, gleicher Sitz) bleibt inkl. abgelaufener Deadline (Timeout
// feuert dann in runBots/tick); fehlend/kaputt/falscher Sitz =
// frisches Fenster ab jetzt (Altspiel bekommt seine 10 s, kein
// Client kann sich per Riesen-Deadline mehr Zeit schenken).
function ludoNormalizeDeadline(st, isLobby, now = Date.now()) {
  const current = st.players[st.turn];
  if (st.game_over || isLobby || st.players.length < 2
    || st.players.length > 4 || !current || current.left) {
    ludoClearTurnDeadline(st);
    return;
  }
  const started = Number.isSafeInteger(st.turn_started_at)
    ? st.turn_started_at : null;
  const deadline = Number.isSafeInteger(st.turn_deadline_at)
    ? st.turn_deadline_at : null;
  const sameSeat = st.turn_deadline_seat === current.seat;
  if (ludoAnimationPending(st, now)
    && st.animation_starts_turn === true) {
    // Snapshot 107: Naechster/Extra-Zug wartet die Animation ab,
    // sein volles 10-s-Fenster beginnt exakt an ihrem Ende.
    st.turn_started_at = st.animation_until;
    st.turn_deadline_at = st.animation_until + LUDO_TURN_MS;
    st.turn_deadline_seat = current.seat;
    st.turn_system_rolled = st.turn_system_rolled === true;
    return;
  }
  if (ludoAnimationPending(st, now)
    && st.animation_kind === 'roll'
    && st.animation_starts_turn !== true
    && st.turn_system_rolled !== true
    && st.animation_seat === current.seat) {
    // Snapshot 137: Altbestand mit Restzeit-Fenster (110) wird
    // geheilt - volle 10 s ab Animationsende, idempotent.
    // System-Wurf (turn_system_rolled) bleibt abgelaufen.
    st.turn_started_at = st.animation_until;
    st.turn_deadline_at = st.animation_until + LUDO_TURN_MS;
    st.turn_deadline_seat = current.seat;
    st.turn_system_rolled = false;
    return;
  } else if (sameSeat && started !== null && deadline === started + LUDO_TURN_MS
    && started <= now + 1000) {
    // Kleine Uhr-Skew (<=1 s Zukunft) kappen, sonst Fenster lassen.
    st.turn_started_at = Math.min(started, now);
    st.turn_deadline_at = st.turn_started_at + LUDO_TURN_MS;
  } else if (sameSeat && deadline !== null && deadline > 0
    && deadline <= now + LUDO_TURN_MS) {
    st.turn_started_at = deadline - LUDO_TURN_MS;
    st.turn_deadline_at = deadline;
  } else if (sameSeat && started !== null && started > 0 && started <= now) {
    st.turn_started_at = started;
    st.turn_deadline_at = started + LUDO_TURN_MS;
  } else {
    ludoSetTurnDeadline(st, now);
    return;
  }
  st.turn_deadline_seat = current.seat;
  st.turn_system_rolled = st.turn_system_rolled === true;
}
function ludoDeadlineView(st, now = Date.now()) {
  const active = isLudo(st) && !st.game_over
    && st.phase !== 'waiting' && st.phase !== 'lobby'
    && st.players.length >= 2 && st.players.length <= 4
    && !!st.players[st.turn] && !st.players[st.turn].left
    && Number.isSafeInteger(st.turn_deadline_at);
  const deadline = active ? st.turn_deadline_at : null;
  // Snapshot 107: Nutzbare Restzeit ohne Animations-Wartezeit
  // (nie ueber 10 s, Countdown springt nicht ueber die Sperre).
  const usableFrom = ludoAnimationPending(st, now)
    ? Math.max(now, st.animation_until) : now;
  const remaining = deadline === null ? 0
    : Math.min(LUDO_TURN_MS, Math.max(0, deadline - usableFrom));
  return { ...ludoAnimationView(st, now),
    turn_started_at: active ? st.turn_started_at : null,
    turn_deadline_at: deadline, deadline_at: deadline,
    turn_deadline_seat: active ? st.turn_deadline_seat : null,
    turn_seat: st.players?.[st.turn]?.seat ?? null,
    server_now: now, remaining_ms: remaining,
    seconds_left: Math.ceil(remaining / 1000),
    time_limit_ms: LUDO_TURN_MS, turn_time_limit_ms: LUDO_TURN_MS,
    turn_seconds: 10, turn_expired: ludoTurnExpired(st, now),
    // Snapshot 114: 10 s um = System wuerfelt/zieht automatisch
    // (tick/runBots/verspaetete Aktion loesen es aus).
    auto_timeout: active, system_auto: active,
    timeout_action: active ? 'tick' : null,
    starts_after_animation: true, // 135: 10 s erst danach
    system_rolled: active && st.turn_system_rolled === true };
}

// ---------- Vier gewinnt: Brett-Helfer (rein, ohne Zustand) ----------
export function vierEmptyBoard() {
  return Array.from({ length: VIER.rows }, () => Array(VIER.cols).fill(null));
}
// Unterste freie Reihe einer Spalte, null wenn voll/ungueltig.
export function vierDropRow(board, column) {
  if (!Number.isInteger(column) || column < 0 || column >= VIER.cols) return null;
  // 153/KI22: nur null/undefined/'' ist leer - Sitz 0 ist belegt.
  for (let row = VIER.rows - 1; row >= 0; row--) { const v = board?.[row]?.[column]; if (v == null || v === '') return row; }
  return null;
}
export function vierLegalColumns(board) {
  const out = [];
  for (let c = 0; c < VIER.cols; c++) if (vierDropRow(board, c) !== null) out.push(c);
  return out;
}
const VIER_DIRS = [[0, 1], [1, 0], [1, 1], [1, -1]]; // waagerecht, senkrecht, diagonal /, diagonal \
// Vierer-Linie durch (row, column) fuer seat, als [{row, column} x4]
// in Linien-Reihenfolge, sonst null. Der gelegte Stein liegt in der Linie.
export function vierWinningLine(board, seat, row, column) {
  if (seat == null || seat === '' || board?.[row]?.[column] == null || String(board[row][column]) !== String(seat)) return null; // 153/KI22 Sitz 0
  for (const [dr, dc] of VIER_DIRS) {
    const cells = [{ row, column }];
    for (const sign of [1, -1]) {
      for (let k = 1; k < VIER.connect; k++) {
        const r = row + sign * dr * k, c = column + sign * dc * k;
        // Snapshot 75 (KI4): lueckenhaftes Brett (fehlende Reihen)
        // warf hier, obwohl der Einstieg schon ?. nutzte.
        if (r < 0 || r >= VIER.rows || c < 0 || c >= VIER.cols || board[r]?.[c] == null || String(board[r][c]) !== String(seat)) break;
        if (sign > 0) cells.push({ row: r, column: c }); else cells.unshift({ row: r, column: c });
      }
    }
    if (cells.length >= VIER.connect) {
      const at = cells.findIndex((x) => x.row === row && x.column === column);
      const start = Math.max(0, Math.min(at, cells.length - VIER.connect));
      return cells.slice(start, start + VIER.connect);
    }
  }
  return null;
}
// Irgendeine Vierer-Linie von seat auf dem Brett (Altbestand pruefen).
export function vierFindLine(board, seat) {
  for (let r = 0; r < VIER.rows; r++) for (let c = 0; c < VIER.cols; c++) {
    const line = vierWinningLine(board, seat, r, c);
    if (line) return line;
  }
  return null;
}
// Snapshot 91 (KI4): Gespeicherte Gewinnlinie nur behalten, wenn
// sie echt ist (connect Zellen, gerade Linie Schritt fuer
// Schritt, alle Steine/Zeichen gehoeren dem Sieger). Bei 5 in
// einer Reihe (Vier gewinnt) oder zwei Linien (Tic-Tac-Toe)
// lieferte das frische Ableiten sonst ein anderes Fenster als
// der gelegte Stein - die Linie wechselte beim Pollen. Kaputte
// Alt-Linien fallen weiter auf das frische Ableiten zurueck.
function storedWinningLine(board, line, seat, connect, rows, cols, withCell) {
  if (seat == null || seat === '' || !Array.isArray(line) || line.length !== connect) return null; // 153/KI22
  const cells = [];
  for (const c of line) {
    if (!c || !Number.isInteger(c.row) || !Number.isInteger(c.column)
      || c.row < 0 || c.row >= rows || c.column < 0 || c.column >= cols
      || board?.[c.row]?.[c.column] == null || String(board[c.row][c.column]) !== String(seat)) return null;
    cells.push({ row: c.row, column: c.column });
  }
  const dr = cells[1].row - cells[0].row;
  const dc = cells[1].column - cells[0].column;
  if (!dr && !dc || Math.abs(dr) > 1 || Math.abs(dc) > 1) return null;
  for (let i = 1; i < cells.length; i++) {
    if (cells[i].row - cells[i - 1].row !== dr
      || cells[i].column - cells[i - 1].column !== dc) return null;
  }
  return withCell
    ? cells.map((c) => ({ ...c, cell: c.row * cols + c.column }))
    : cells;
}
// Brett bereinigen: nur seat-IDs der beiden Spieler, Schwerkraft
// wiederherstellen (Steine je Spalte nach unten kompaktieren).
function vierNormalizeBoard(st) {
  const seats = new Set(st.players.slice(0, 2).map((p) => p.seat));
  const raw = Array.isArray(st.board) ? st.board : [];
  const board = vierEmptyBoard();
  for (let c = 0; c < VIER.cols; c++) {
    const stack = [];
    for (let r = 0; r < VIER.rows; r++) {
      const v = raw[r]?.[c];
      if (v != null && seats.has(String(v))) stack.push(String(v));
    }
    stack.forEach((seat, i) => { board[VIER.rows - stack.length + i][c] = seat; });
  }
  // Snapshot 79 (KI4): Rot beginnt, abwechselnd - die Steinzahl
  // kann nie unmoeglich sein (Gelb 4 : Rot 0 aus Altbestand gab
  // Gelb einen Vorsprung). Ueberschuss-Steine ehrlich entfernen
  // (oberster Stein der rechtesten Spalte), Schwerkraft bleibt.
  // Mit einem Gegangenen endet das Spiel ohnehin per Leave-Block.
  if (st.players.length >= 2 && !st.players[0].left && !st.players[1].left) {
    const count = (seat) => board.flat().filter((v) => v === seat).length;
    const trim = (seat) => {
      for (let c = VIER.cols - 1; c >= 0; c--) {
        for (let r = 0; r < VIER.rows; r++) {
          if (board[r][c] === seat) { board[r][c] = null; return; }
        }
      }
    };
    while (count(st.players[1].seat) > count(st.players[0].seat)) trim(st.players[1].seat);
    while (count(st.players[0].seat) > count(st.players[1].seat) + 1) trim(st.players[0].seat);
    // Entfernte Steine koennen Luecken lassen: wieder kompaktieren.
    for (let c = 0; c < VIER.cols; c++) {
      const stack = [];
      for (let r = 0; r < VIER.rows; r++) if (board[r][c]) stack.push(board[r][c]);
      for (let r = 0; r < VIER.rows; r++) {
        board[r][c] = r >= VIER.rows - stack.length ? stack[r - (VIER.rows - stack.length)] : null;
      }
    }
  }
  st.board = board;
  st.move_count = board.flat().filter(Boolean).length;
  st.round = Math.min(21, Math.floor(st.move_count / 2) + 1);
  st.legal_columns = st.game_over ? [] : vierLegalColumns(board);
  const lm = st.last_move;
  st.last_move = lm && seats.has(String(lm.seat)) && Number.isInteger(lm.column) && Number.isInteger(lm.row)
    && board[lm.row]?.[lm.column] === String(lm.seat)
    ? { seat: String(lm.seat), column: lm.column, row: lm.row } : null;
}

// ---------- Tic-Tac-Toe: Brett-Helfer (rein, ohne Zustand) ----------
export function tttEmptyBoard() {
  return Array.from({ length: TTT.size }, () => Array(TTT.size).fill(null));
}
export function tttLegalCells(board) {
  const out = [];
  for (let row = 0; row < TTT.size; row++) for (let column = 0; column < TTT.size; column++) {
    const v153 = board?.[row]?.[column]; if (v153 == null || v153 === '') out.push({ row, column, cell: row * TTT.size + column }); // 153/KI22 Sitz 0 belegt
  }
  return out;
}
const TTT_LINES = [
  [[0, 0], [0, 1], [0, 2]], [[1, 0], [1, 1], [1, 2]], [[2, 0], [2, 1], [2, 2]],
  [[0, 0], [1, 0], [2, 0]], [[0, 1], [1, 1], [2, 1]], [[0, 2], [1, 2], [2, 2]],
  [[0, 0], [1, 1], [2, 2]], [[0, 2], [1, 1], [2, 0]],
];
// Dreier-Linie von seat als [{row, column, cell} x3], sonst null.
export function tttWinningLine(board, seat) {
  if (seat == null || seat === '') return null; // 153/KI22 Sitz 0
  for (const line of TTT_LINES) {
    if (line.every(([r, c]) => board?.[r]?.[c] != null && String(board[r][c]) === String(seat))) {
      return line.map(([row, column]) => ({ row, column, cell: row * TTT.size + column }));
    }
  }
  return null;
}
// Brett bereinigen: nur seat-IDs der beiden Spieler, Rest leer.
function tttNormalizeBoard(st) {
  const seats = new Set(st.players.slice(0, 2).map((p) => p.seat));
  const raw = Array.isArray(st.board) ? st.board : [];
  st.board = tttEmptyBoard();
  for (let r = 0; r < TTT.size; r++) for (let c = 0; c < TTT.size; c++) {
    const v = raw[r]?.[c];
    if (v != null && seats.has(String(v))) st.board[r][c] = String(v);
  }
  // Snapshot 79 (KI4): X beginnt, abwechselnd - Zeichenzahl nie
  // unmoeglich (X 5 : O 0 aus Altbestand), Ueberschuss entfernen.
  if (st.players.length >= 2 && !st.players[0].left && !st.players[1].left) {
    const count = (seat) => st.board.flat().filter((v) => v === seat).length;
    const trim = (seat) => {
      for (let r = TTT.size - 1; r >= 0; r--) {
        for (let c = TTT.size - 1; c >= 0; c--) {
          if (st.board[r][c] === seat) { st.board[r][c] = null; return; }
        }
      }
    };
    while (count(st.players[1].seat) > count(st.players[0].seat)) trim(st.players[1].seat);
    while (count(st.players[0].seat) > count(st.players[1].seat) + 1) trim(st.players[0].seat);
  }
  st.move_count = st.board.flat().filter(Boolean).length;
  st.round = Math.min(5, Math.floor(st.move_count / 2) + 1);
  const lm = st.last_move;
  st.last_move = lm && seats.has(String(lm.seat)) && Number.isInteger(lm.row) && Number.isInteger(lm.column)
    && st.board[lm.row]?.[lm.column] === String(lm.seat)
    ? { seat: String(lm.seat), row: lm.row, column: lm.column, cell: lm.row * TTT.size + lm.column,
        symbol: TTT.symbols[st.players.findIndex((p) => p.seat === String(lm.seat))] || null }
    : null;
  st.legal_cells = st.game_over ? [] : tttLegalCells(st.board);
}

// ---------- Kniffel: Wertung (rein, ohne Zustand) ----------
// Punkte einer Kategorie fuer 5 Wuerfel, null bei ungueltiger Eingabe.
// Regeln: oben Summe der passenden Augen; Dreier-/Viererpasch =
// Augensumme aller Wuerfel (Kniffel zaehlt als Pasch); Full House 25
// (3+2, Kniffel ist KEIN Full House); kleine Strasse 30 (4 in Folge),
// grosse Strasse 40 (5 in Folge); Kniffel 50 (5 gleiche); Chance =
// Augensumme. Kein Joker, kein Zusatz-Kniffel-Bonus.
export function kniffelScore(dice, category) {
  if (!Array.isArray(dice) || dice.length !== KNIFFEL.dice
    || dice.some((d) => !Number.isInteger(d) || d < 1 || d > 6)) return null;
  const cat = KNIFFEL_CATEGORIES.find((c) => c.id === kniffelCategory(category)); // 153/KI22 Alias wie Score-Aktion
  if (!cat) return null;
  const counts = [0, 0, 0, 0, 0, 0, 0];
  dice.forEach((d) => { counts[d]++; });
  const sum = dice.reduce((a, d) => a + d, 0);
  if (cat.section === 'upper') return counts[cat.face] * cat.face;
  switch (cat.id) {
    case 'three_of_a_kind': return counts.some((n) => n >= 3) ? sum : 0;
    case 'four_of_a_kind': return counts.some((n) => n >= 4) ? sum : 0;
    case 'full_house': return counts.includes(3) && counts.includes(2) ? 25 : 0;
    case 'small_straight': {
      const has = (a) => a.every((f) => counts[f] > 0);
      return has([1, 2, 3, 4]) || has([2, 3, 4, 5]) || has([3, 4, 5, 6]) ? 30 : 0;
    }
    case 'large_straight': {
      const sorted = [...dice].sort((a, b) => a - b).join('');
      return sorted === '12345' || sorted === '23456' ? 40 : 0;
    }
    case 'kniffel': return counts.some((n) => n === 5) ? 50 : 0;
    case 'chance': return sum;
    default: return null;
  }
}
// Alle 13 moeglichen Punkte fuer einen Wurf (Frontend-Vorschau).
export function kniffelScores(dice) {
  return Object.fromEntries(KNIFFEL_CATEGORIES.map((c) => [c.id, kniffelScore(dice, c.id)]));
}
export function kniffelEmptySheet() {
  return Object.fromEntries(KNIFFEL_CATEGORIES.map((c) => [c.id, null]));
}
// Summen eines Wertungsblocks; Bonus 35, sobald oben >= 63 erreicht
// ist (kann danach nicht mehr verloren gehen).
export function kniffelTotals(sheet) {
  const s = sheet || {};
  let upper = 0, lower = 0, filled = 0;
  for (const c of KNIFFEL_CATEGORIES) {
    const v = s[c.id];
    // Snapshot 75 (KI4): nur plausible Kategorie-Werte zaehlen
    // (Muell-Block mit -50/9999 blaehte Summen sonst auf).
    // Snapshot 79 (KI4): auch nur erreichbare Werte (Zweier 9,
    // Full House 24, Kniffel 49, Chance 4 sind unmoeglich).
    if (kniffelValueOk(c, v)) {
      filled++; if (c.section === 'upper') upper += v; else lower += v;
    }
  }
  const upper_bonus = upper >= KNIFFEL.upper_bonus_threshold ? KNIFFEL.upper_bonus : 0;
  return { upper, upper_bonus, lower, total: upper + upper_bonus + lower, filled };
}
const KNIFFEL_MAX = { ones: 5, twos: 10, threes: 15, fours: 20, fives: 25, sixes: 30,
  three_of_a_kind: 30, four_of_a_kind: 30, full_house: 25, small_straight: 30,
  large_straight: 40, kniffel: 50, chance: 30 };
// Snapshot 79 (KI4): Erreichbare Werte je Kategorie - oben nur
// Vielfache der Zahl, feste Kategorien nur 0 oder ihr Festwert,
// Pasch/Chance nur echte Wuerfelsummen (5..30) bzw. 0 beim Pasch.
function kniffelValueOk(cat, v) {
  if (!Number.isInteger(v) || v < 0 || v > KNIFFEL_MAX[cat.id]) return false;
  if (cat.section === 'upper') return v % cat.face === 0;
  if (cat.id === 'full_house') return v === 0 || v === 25;
  if (cat.id === 'small_straight') return v === 0 || v === 30;
  if (cat.id === 'large_straight') return v === 0 || v === 40;
  if (cat.id === 'kniffel') return v === 0 || v === 50;
  if (cat.id === 'chance') return v >= 5;
  return v === 0 || v >= 5; // Dreier-/Viererpasch
}
// Kategorie-Aliase (deutsch/kurz) -> kanonische ID, sonst null.
const KNIFFEL_ALIASES = { einer: 'ones', einsen: 'ones', zweier: 'twos', dreier: 'threes',
  vierer: 'fours', fuenfer: 'fives', 'fünfer': 'fives', sechser: 'sixes',
  dreierpasch: 'three_of_a_kind', viererpasch: 'four_of_a_kind',
  fullhouse: 'full_house', 'full-house': 'full_house', 'full house': 'full_house',
  kleine_strasse: 'small_straight', 'kleine-strasse': 'small_straight', 'kleine-straße': 'small_straight', 'kleine straße': 'small_straight', 'kleine strasse': 'small_straight',
  grosse_strasse: 'large_straight', 'grosse-strasse': 'large_straight', 'große-straße': 'large_straight', 'große straße': 'large_straight', 'große strasse': 'large_straight', 'grosse straße': 'large_straight',
  yahtzee: 'kniffel' };
export function kniffelCategory(raw) {
  if (typeof raw !== 'string') return null;
  const key = raw.trim().toLowerCase();
  if (KNIFFEL_CATEGORIES.some((c) => c.id === key)) return key;
  return Object.prototype.hasOwnProperty.call(KNIFFEL_ALIASES, key)
    ? KNIFFEL_ALIASES[key] : null;
}
// Wertungsblock/Wuerfel bereinigen: nur bekannte Kategorien mit
// plausiblen Punkten, Wuerfel 1..6 oder null, Summen neu berechnet.
function kniffelNormalize(st) {
  st.sheets = seatMap(st.sheets);
  st.totals = seatMap();
  for (const p of st.players) {
    const raw = st.sheets[p.seat] && typeof st.sheets[p.seat] === 'object' ? st.sheets[p.seat] : {};
    const sheet = kniffelEmptySheet();
    for (const c of KNIFFEL_CATEGORIES) {
      const v = raw[c.id];
      if (kniffelValueOk(c, v)) sheet[c.id] = v; // Snapshot 79: nur erreichbare Werte
    }
    st.sheets[p.seat] = sheet;
    st.totals[p.seat] = kniffelTotals(sheet);
    // scores = Block-Summe; nach Host-Ende darf der +5-Bonus stehen
    // (Snapshot 79: aber kein Alt-Wert darueber, 99999 wurde Sieger).
    const stored = Number(st.scores[p.seat] || 0);
    st.scores[p.seat] = st.game_over
      ? Math.min(st.totals[p.seat].total + 5, Math.max(st.totals[p.seat].total, stored))
      : st.totals[p.seat].total;
  }
  const dice = Array.isArray(st.dice) ? st.dice : [];
  st.dice = [0, 1, 2, 3, 4].map((i) => (Number.isInteger(dice[i]) && dice[i] >= 1 && dice[i] <= 6 ? dice[i] : null));
  const held = Array.isArray(st.held) ? st.held : [];
  st.held = [0, 1, 2, 3, 4].map((i) => strictFlag(held[i]) && st.dice[i] !== null); // 116
  st.roll_number = Number.isInteger(st.roll_number)
    ? Math.max(0, Math.min(KNIFFEL.rolls_per_turn, st.roll_number)) : 0;
  if (st.roll_number > 0 && st.dice.some((d) => d === null)) st.roll_number = 0; // kaputt: ehrlich neu
  if (st.roll_number === 0) { st.dice = [null, null, null, null, null]; st.held = [false, false, false, false, false]; }
  st.rolls_left = KNIFFEL.rolls_per_turn - st.roll_number;
  st.turn = Number.isInteger(st.turn) && st.turn >= 0 && st.turn < Math.max(1, st.players.length) ? st.turn : 0;
  // Snapshot 63: Wuerfel gehoeren dem Wuerfler; geht er, beginnt
  // der naechste frisch statt fremde Wuerfel zu erben.
  // Snapshot 84 (KI4): dice_seat 0 ist ein echter (fremder) Sitz,
  // kein "fehlt" - Truthiness liess die Wuerfel stehen und erst
  // das naechste Normalisieren (dice_seat dann "0") warf sie weg.
  if (!st.game_over && st.dice_seat != null && st.players[st.turn]
      && String(st.dice_seat) !== String(st.players[st.turn].seat)
      && st.roll_number > 0) {
    st.dice = [null, null, null, null, null];
    st.held = [false, false, false, false, false];
    st.roll_number = 0; st.rolls_left = KNIFFEL.rolls_per_turn;
    st.dice_seat = null;
  }
  if (!st.game_over && st.players[st.turn]?.left
    && st.players.some((p) => !p.left)) {
    // Gegangener Spieler blockiert nicht: naechster aktiver Sitz,
    // dessen Block noch nicht voll ist, beginnt frisch.
    let guard = 0;
    do { st.turn = (st.turn + 1) % st.players.length; } while (
      (st.players[st.turn].left || st.totals[st.players[st.turn].seat].filled >= 13)
      && guard++ < st.players.length);
    st.dice = [null, null, null, null, null]; st.held = [false, false, false, false, false];
    st.roll_number = 0; st.rolls_left = KNIFFEL.rolls_per_turn;
  }
  // Snapshot 69 (KI4): Zug auf einem schon vollen Blatt (Altbestand)
  // blockierte fuer immer - eintragen ging nicht, Bot zog nicht.
  // Weiter an den naechsten Aktiven mit freier Kategorie, frisch.
  if (!st.game_over && st.players[st.turn] && !st.players[st.turn].left
    && st.totals[st.players[st.turn].seat].filled >= KNIFFEL.rounds
    && st.players.some((p) => !p.left && st.totals[p.seat].filled < KNIFFEL.rounds)) {
    let guard = 0;
    do { st.turn = (st.turn + 1) % st.players.length; } while (
      (st.players[st.turn].left || st.totals[st.players[st.turn].seat].filled >= KNIFFEL.rounds)
      && guard++ < st.players.length);
    st.dice = [null, null, null, null, null];
    st.held = [false, false, false, false, false];
    st.roll_number = 0; st.rolls_left = KNIFFEL.rolls_per_turn; st.dice_seat = null;
  }
  const activeFilled = st.players.filter((p) => !p.left).map((p) => st.totals[p.seat].filled);
  st.round = Math.min(KNIFFEL.rounds, (activeFilled.length ? Math.min(...activeFilled) : 0) + 1);
  // Snapshot 91 (KI4): Am Spielende gibt es keine Wuerfe mehr -
  // der Score-Ende-Pfad setzte rolls_left=0, Normalize rechnete
  // es hier auf 3-roll_number zurueck (View sprang beim Pollen).
  if (st.game_over) st.rolls_left = 0;
  st.phase = st.game_over ? 'ended' : (st.rolls_left > 0 ? 'roll' : 'score');
  st.can_roll = !st.game_over && st.rolls_left > 0;
  st.can_score = !st.game_over && st.roll_number > 0;
}


// ---------- Mau-Mau: Karten-Helfer (rein, ohne Zustand) ----------
export function mauDeck() {
  return MAU_SUITS.flatMap((suit) => MAU_RANKS.map((rank) => `${suit.id}-${rank.id}`));
}
export function mauCardParts(card) {
  if (typeof card !== 'string') return null;
  const at = card.indexOf('-');
  if (at < 1) return null;
  const suit = card.slice(0, at), rank = card.slice(at + 1);
  return MAU_MAU.suits.includes(suit) && MAU_MAU.ranks.includes(rank) ? { suit, rank } : null;
}
export function mauCardValue(card) {
  const parts = mauCardParts(card);
  return parts ? MAU_RANKS.find((r) => r.id === parts.rank).value : null;
}
export function mauCardLabel(card) {
  const parts = mauCardParts(card);
  if (!parts) return 'Karte';
  const suit = MAU_SUITS.find((x) => x.id === parts.suit);
  const rank = MAU_RANKS.find((x) => x.id === parts.rank);
  return `${suit.symbol} ${suit.label} ${rank.label}`;
}
export function mauSuitLabel(suit) {
  const found = MAU_SUITS.find((x) => x.id === suit);
  // Snapshot 75 (KI4): kein '[object Object]' in Meldungen.
  return found ? `${found.symbol} ${found.label}`
    : (typeof suit === 'string' ? suit : '');
}
function mauShuffle(list) {
  const out = [...list];
  for (let i = out.length - 1; i > 0; i--) {
    const j = gameRandom(i + 1);
    [out[i], out[j]] = [out[j], out[i]];
  }
  return out;
}
// Darf diese Karte auf die offene Ablage? pending_draw > 0: nur eine
// 7 (stapeln) - sonst zieht man pending_draw und setzt aus. Bube:
// immer ausser auf Bube; auf einen Buben nur die Wunschfarbe.
export function mauIsLegal(st, card) {
  const parts = mauCardParts(card);
  const top = mauCardParts(st?.discard_pile?.[st.discard_pile.length - 1] ?? st?.discard_top);
  if (!parts || !top) return false;
  if (Number(st.pending_draw || 0) > 0) return parts.rank === '7';
  if (parts.rank === 'bube') return top.rank !== 'bube';
  if (top.rank === 'bube') return parts.suit === (st.wished_suit || st.current_suit || top.suit);
  return parts.suit === (st.current_suit || top.suit) || parts.rank === top.rank;
}
// Legale Karten eines Sitzes (eigene Hand). Nach dem Ziehen darf nur
// die gezogene Karte gelegt werden. Wer nicht am Zug ist, hat keine
// legalen Zuege - die View gibt legal_cards nur dem Sitz am Zug.
export function mauLegalCards(st, seat) {
  const key = seatKey(seat); // Snapshot 73: keine Array/Objekt-Coercion
  // Snapshot 74 (KI4): kaputte Hand (kein Array) warf statt [].
  const rawHand = key ? st?.hands?.[key] : null;
  const hand = Array.isArray(rawHand) ? rawHand : [];
  if (st?.after_draw && st.players?.[st.turn]?.seat === key) {
    return st.drawn_card && hand.includes(st.drawn_card) && mauIsLegal(st, st.drawn_card)
      ? [st.drawn_card] : [];
  }
  return hand.filter((card) => mauIsLegal(st, card));
}
// Oeffentliche Ableitungen frisch setzen (nie Hand-/Stapel-Inhalte).
function mauSync(st) {
  const pile = Array.isArray(st.discard_pile) ? st.discard_pile : [];
  st.discard_top = pile.length ? pile[pile.length - 1] : null;
  st.discard_count = pile.length;
  st.draw_count = Array.isArray(st.deck) ? st.deck.length : 0;
  st.hand_counts = Object.fromEntries(st.players.map((p) => [
    p.seat, Array.isArray(st.hands?.[p.seat]) ? st.hands[p.seat].length : 0,
  ]));
  st.phase = st.game_over ? 'ended' : 'play';
  st.can_draw = !st.game_over && !st.after_draw && pile.length > 0;
  st.can_pass = !st.game_over && strictFlag(st.after_draw); // 116
  delete st.hand; delete st.legal_cards; // nur View, je Betrachter
  if (Number.isInteger(st.move_count) && st.players.length) {
    st.round = Math.floor(st.move_count / st.players.length) + 1;
  }
}
// Haende/Stapel bereinigen: nur gueltige, einmalige Karten-IDs;
// Wunschfarbe/Strafkarten/gezogene Karte plausibel machen.
function mauNormalize(st) {
  const seen = new Set();
  const clean = (list) => (Array.isArray(list) ? list : []).filter((card) => {
    if (!mauCardParts(card) || seen.has(card)) return false;
    seen.add(card); return true;
  });
  const rawHands = st.hands && typeof st.hands === 'object' ? st.hands : {};
  st.hands = seatMap();
  for (const p of st.players) st.hands[p.seat] = clean(rawHands[p.seat]);
  st.discard_pile = clean(st.discard_pile);
  st.deck = clean(st.deck);
  for (const p of st.players) st.scores[p.seat] = Number(st.scores[p.seat] || 0);
  // Snapshot 77 (KI4): Gestartetes Spiel ohne Ablage dead-lockte
  // (keine Karte legal, can_draw false, Bot-Zug wurde mit
  // not_started abgelehnt = 0 Moves fuer immer), alle Haende leer
  // ebenso (Ziehen/Passen im Kreis ohne Sieger). Ehrlich reparieren:
  // Startkarte aus dem Stapel, sonst neu austeilen; zu wenige
  // Karten ueberhaupt = Unentschieden ohne Awards. Lobby bleibt leer.
  if (!st.game_over && st.players.length >= 2
    && st.phase !== 'waiting' && st.phase !== 'lobby'
    && (st.discard_pile.length || st.deck.length
      || st.players.some((p) => st.hands[p.seat].length))) {
    const allEmpty = st.players.every((p) => !st.hands[p.seat].length);
    if (allEmpty || (!st.discard_pile.length && !st.deck.length)) {
      // Snapshot 85: deterministisch aus der geheimen Karten-
      // Reihenfolge mischen (View speichert nicht, s. repairShuffle).
      const material = JSON.stringify([st.deck, st.discard_pile,
        st.players.map((p) => st.hands[p.seat]), st.scores, st.message]);
      let pool = repairShuffle([...st.deck, ...st.discard_pile,
        ...st.players.flatMap((p) => st.hands[p.seat])], material);
      // Karten aus Altbestand verloren: frisches Deck statt
      // Sackgasse (wie Domino-Neuausteilen / Memory-Neumischen).
      if (pool.length < st.players.length * MAU_MAU.hand_size + 1) {
        pool = repairShuffle(mauDeck(), material);
      }
      if (pool.length >= st.players.length * MAU_MAU.hand_size + 1) {
        for (const p of st.players) { st.hands[p.seat] = []; st.scores[p.seat] = 0; }
        for (let i = 0; i < MAU_MAU.hand_size; i++) {
          for (const p of st.players) st.hands[p.seat].push(pool.pop());
        }
        st.discard_pile = [pool.pop()];
        st.deck = pool;
        st.turn = Math.max(0, st.players.findIndex((p) => !p.left));
        st.after_draw = false; st.drawn_card = null; st.pending_draw = 0;
        st.move_count = 0; st.last_move = null;
        st.message = '🃏 Mau-Mau wurde ehrlich neu ausgeteilt – Karte legen oder ziehen';
      } else {
        st.game_over = true; st.winner_seat = null; st.draw = true;
        st.tied_seats = st.players.filter((p) => !p.left).map((p) => p.seat);
        st.message = '🤝 Unentschieden – zu wenige Karten übrig.';
      }
    } else if (!st.discard_pile.length) {
      st.discard_pile = [st.deck.pop()]; // Startkarte offen, ohne Sonderwirkung
      st.pending_draw = 0;
    }
  }
  st.turn = Number.isInteger(st.turn) && st.turn >= 0 && st.turn < Math.max(1, st.players.length)
    ? st.turn : 0;
  if (!st.game_over && st.players[st.turn]?.left && st.players.some((p) => !p.left)) {
    let guard = 0;
    do { st.turn = (st.turn + 1) % st.players.length; }
    while (st.players[st.turn].left && guard++ < st.players.length);
    st.after_draw = false; st.drawn_card = null;
    // Snapshot 71 (KI4): Die 7-Strafe galt dem Gegangenen, nicht
    // dem naechsten Spieler - sonst zieht ein Unschuldiger fuer
    // einen Leave (oder muss eine 7 stapeln). Geht dagegen jemand,
    // der nicht am Zug ist, bleibt die Strafe fuer den Spieler am
    // Zug; wird der Sitz ein Bot, erbt der Bot sie korrekt.
    st.pending_draw = 0;
  }
  const top = mauCardParts(st.discard_pile[st.discard_pile.length - 1]);
  st.wished_suit = MAU_MAU.suits.includes(st.wished_suit) ? st.wished_suit : null;
  st.current_suit = MAU_MAU.suits.includes(st.current_suit) ? st.current_suit : (top?.suit ?? null);
  if (top?.rank === 'bube') {
    if (!st.wished_suit) st.wished_suit = top.suit; // Start-Bube: eigene Farbe
    st.current_suit = st.wished_suit;
  } else {
    st.wished_suit = null;
    if (top) st.current_suit = top.suit;
  }
  // Snapshot 79 (KI4): Hoechstens 4 Siebenen im Deck = max 8
  // Strafkarten (Altbestand 32 liess einen Spieler fast das
  // ganze Deck ziehen).
  st.pending_draw = Number.isInteger(st.pending_draw)
    ? Math.max(0, Math.min(8, st.pending_draw)) : 0;
  if (top?.rank !== '7') st.pending_draw = 0; // Strafkarten nur auf einer 7
  // Snapshot 79 (KI4): after_draw + offene 7-Strafe ist unmoeglich
  // (Strafe ziehen setzt aus, 7 legen loescht after_draw) - sonst
  // passte man an der Strafe vorbei und vererbte sie weiter.
  if (st.pending_draw > 0) { st.after_draw = false; st.drawn_card = null; }
  st.after_draw = strictFlag(st.after_draw) && !st.game_over; // 116
  const turnSeat = st.players[st.turn]?.seat;
  // Snapshot 66 (KI4): Ziehen bei leerem Stapel und nur der obersten
  // Ablagekarte gibt keine Karte (alle Karten in Haenden) - dann ist
  // after_draw mit drawn_card null der ehrliche "muss passen"-Zustand
  // und muss die Normalisierung ueberleben, sonst ist Passen fuer
  // immer verboten und Mensch/Bot ziehen endlos ins Leere (Deadlock).
  const drewNothing = st.after_draw && !st.drawn_card
    && !st.deck.length && st.discard_pile.length <= 1;
  if (!st.after_draw || !turnSeat
    || (!drewNothing && !st.hands[turnSeat]?.includes(st.drawn_card))) {
    st.drawn_card = null; st.after_draw = false; // Snapshot 63: kein Erbe nach Leave
  }
  st.move_count = Number.isInteger(st.move_count) && st.move_count >= 0 ? Math.min(st.move_count, 10000000) : 0;
  const lm = st.last_move;
  st.last_move = lm && st.players.some((p) => p.seat === String(lm.seat))
    && ['play_card', 'draw_card', 'pass'].includes(lm.action)
    ? { seat: String(lm.seat), action: lm.action,
        card: mauCardParts(lm.card) && st.discard_pile.includes(lm.card) ? lm.card : null } : null;
  if (!st.game_over && st.players.length >= 2 && st.discard_pile.length
    && st.players.some((p) => st.hands[p.seat].length > 0)) {
    // Leere Hand (Altbestand/kaputt) ehrlich beenden, ohne Punkte
    // nachzutragen (die vergibt nur der echte Sieg-Zug).
    const winner = st.players.find((p) => !p.left && st.hands[p.seat].length === 0);
    if (winner) {
      st.winner_seat = winner.seat; st.game_over = true;
      st.message = `🏆 ${playerName(winner)} gewinnt Mau-Mau!`;
    }
  }
  if(!st.game_over)st.winner_seat=null; /*94*/ st.draw = strictFlag(st.draw) && st.game_over && !st.winner_seat; // 116
  mauSync(st);
}
// Zug an den naechsten aktiven Sitz (steps aktive Sitze weiter;
// 8 = 2 Schritte, der Naechste setzt aus). Gegangene blockieren nie.
function mauAdvance(st, steps = 1) {
  st.after_draw = false; st.drawn_card = null;
  const n = st.players.length;
  if (!n || !st.players.some((p) => !p.left)) return;
  for (let step = 0; step < steps; step++) {
    let guard = 0;
    do { st.turn = (st.turn + 1) % n; } while (st.players[st.turn]?.left && guard++ < n);
  }
}
// Ziehstapel leer: Ablage bis auf die oberste Karte neu mischen.
function mauDrawCards(st, seat, count) {
  const drawn = [];
  for (let i = 0; i < count; i++) {
    if (!st.deck.length && st.discard_pile.length > 1) {
      st.deck = mauShuffle(st.discard_pile.slice(0, -1));
      st.discard_pile = st.discard_pile.slice(-1);
    }
    if (!st.deck.length) break; // alle Karten in Haenden: ehrlich keine
    const card = st.deck.pop();
    st.hands[seat].push(card);
    drawn.push(card);
  }
  return drawn;
}
// Wunschfarbe: haeufigste eigene Farbe (Bot + Vorgabe), Gleichstand
// zufaellig unter den haeufigsten - keine Hellseherei.
function mauWishForHand(hand) {
  const counts = Object.fromEntries(MAU_MAU.suits.map((suit) => [suit, 0]));
  for (const card of hand || []) {
    const parts = mauCardParts(card);
    if (parts) counts[parts.suit]++;
  }
  const best = Math.max(...Object.values(counts));
  const top = MAU_MAU.suits.filter((suit) => counts[suit] === best);
  return top[gameRandom(top.length)];
}

// ---------- Domino: Stein-Helfer (rein, ohne Zustand) ----------
// Kanonische Stein-ID 'niedrig-hoch' (Augen 0..6), Pasch a === b.
export function dominoTileId(a, b) {
  if (!Number.isInteger(a) || !Number.isInteger(b)
    || a < 0 || b < 0 || a > DOMINO.max_pip || b > DOMINO.max_pip) return null;
  return a <= b ? `${a}-${b}` : `${b}-${a}`;
}
// Eingabe tolerant lesen: '6-2', [6,2], {a,b}, {left,right},
// {tile:'2-6'} -> {tile:'2-6', a:2, b:6, value:8, is_double:false}.
export function dominoTileParts(raw, depth = 0) {
  // Snapshot 74 (KI4): tief verschachtelter Client-Body
  // ({tile:{tile:{...}}}) sprengte per Rekursion den Stack
  // (gamePlay warf RangeError statt ehrlichem 400er).
  // Snapshot 103 (KI4): Tiefe nur Integer 0..3 - Symbol warf
  // bei depth > 3, NaN/'x' umgingen die Kappe (Vergleich
  // immer false, Rekursion unbegrenzt).
  if (!Number.isInteger(depth) || depth < 0 || depth > 3) return null;
  let a = null, b = null;
  if (typeof raw === 'string') {
    const m = raw.trim().match(/^([0-6])\s*[-|:]\s*([0-6])$/);
    if (!m) return null;
    a = Number(m[1]); b = Number(m[2]);
  } else if (Array.isArray(raw) && raw.length === 2) {
    [a, b] = raw;
  } else if (raw && typeof raw === 'object') {
    if (raw.tile != null && raw.a == null && raw.left == null) {
      return dominoTileParts(raw.tile, depth + 1);
    }
    a = raw.a ?? raw.left ?? raw.low;
    b = raw.b ?? raw.right ?? raw.high;
  } else return null;
  const tile = dominoTileId(a, b);
  if (!tile) return null;
  const low = Math.min(a, b), high = Math.max(a, b);
  return { tile, a: low, b: high, value: low + high, is_double: low === high };
}
export function dominoSet() {
  const out = [];
  for (let a = 0; a <= DOMINO.max_pip; a++) {
    for (let b = a; b <= DOMINO.max_pip; b++) out.push(`${a}-${b}`);
  }
  return out; // 28 Steine
}
export function dominoTileValue(tile) {
  return dominoTileParts(tile)?.value ?? null;
}
export function dominoTileLabel(tile) {
  const p = dominoTileParts(tile);
  return p ? `[${p.a}|${p.b}]` : 'Stein';
}
export function dominoHandPoints(hand) {
  // Snapshot 74 (KI4): Nicht-Array warf statt 0.
  return (Array.isArray(hand) ? hand : [])
    .reduce((sum, t) => sum + (dominoTileValue(t) || 0), 0);
}
// Offene Enden der Kette (null bei leerer Kette).
export function dominoEnds(st) {
  const chain = Array.isArray(st?.chain) ? st.chain : [];
  if (!chain.length) return { left: null, right: null };
  // Snapshot 74 (KI4): null-Glieder in kaputter Kette warfen.
  return { left: chain[0]?.left ?? null,
    right: chain[chain.length - 1]?.right ?? null };
}
// Alle legalen Lege-Zuege eines Sitzes aus seiner eigenen Hand:
// [{tile, end:'left'|'right'|'start', a, b, value, is_double,
//   new_left_end, new_right_end}]. Leere Kette: nur der
// Eroeffnungsstein (hoechster Pasch) darf gelegt werden.
export function dominoLegalMoves(st, seat) {
  const key = seatKey(seat); // Snapshot 73: keine Array/Objekt-Coercion
  // Snapshot 74 (KI4): kaputte Hand (kein Array) warf statt [].
  const rawHand = key ? st?.hands?.[key] : null;
  const hand = Array.isArray(rawHand) ? rawHand : [];
  const chain = Array.isArray(st?.chain) ? st.chain : [];
  if (!chain.length) {
    const opening = dominoOpening(st);
    if (!opening || opening.seat !== key || !hand.includes(opening.tile)) return [];
    const p = dominoTileParts(opening.tile);
    return [{ tile: p.tile, end: 'start', a: p.a, b: p.b, value: p.value,
      is_double: p.is_double, new_left_end: p.a, new_right_end: p.b }];
  }
  const ends = dominoEnds(st);
  const out = [];
  for (const tile of hand) {
    const p = dominoTileParts(tile);
    if (!p) continue;
    if (p.a === ends.left || p.b === ends.left) {
      out.push({ tile: p.tile, end: 'left', a: p.a, b: p.b, value: p.value,
        is_double: p.is_double,
        new_left_end: p.a === ends.left ? p.b : p.a, new_right_end: ends.right });
    }
    if (p.a === ends.right || p.b === ends.right) {
      out.push({ tile: p.tile, end: 'right', a: p.a, b: p.b, value: p.value,
        is_double: p.is_double,
        new_left_end: ends.left, new_right_end: p.a === ends.right ? p.b : p.a });
    }
  }
  return out;
}
// Eroeffnung aus den Haenden der aktiven Spieler: hoechster Pasch,
// sonst hoechster Stein (Summe, dann hoechste Seite). {seat, tile}.
export function dominoOpening(st) {
  let bestDouble = null, bestTile = null;
  // Snapshot 74 (KI4): players/Hand kein Array oder null-Sitz warf.
  const players = Array.isArray(st?.players) ? st.players : [];
  for (const p of players) {
    if (!p || typeof p !== 'object' || p.left) continue;
    const hand = st.hands?.[p.seat];
    for (const tile of Array.isArray(hand) ? hand : []) {
      const parts = dominoTileParts(tile);
      if (!parts) continue;
      if (parts.is_double && (!bestDouble || parts.a > dominoTileParts(bestDouble.tile).a)) {
        bestDouble = { seat: p.seat, tile: parts.tile };
      }
      const cur = bestTile ? dominoTileParts(bestTile.tile) : null;
      if (!cur || parts.value > cur.value
        || (parts.value === cur.value && parts.b > cur.b)) {
        bestTile = { seat: p.seat, tile: parts.tile };
      }
    }
  }
  return bestDouble || bestTile;
}
// Oeffentliche Ableitungen frisch setzen (nie Hand-/Stapel-Inhalte).
// can_draw/can_pass beschreiben den Spieler am Zug; die View
// gibt sie nur dem Betrachter am eigenen Zug (sonst false).
function dominoSync(st) {
  const ends = dominoEnds(st);
  st.left_end = ends.left; st.right_end = ends.right;
  st.open_ends = { ...ends }; st.ends = { ...ends };
  st.chain_count = Array.isArray(st.chain) ? st.chain.length : 0;
  st.stock_count = Array.isArray(st.boneyard) ? st.boneyard.length : 0;
  st.boneyard_count = st.stock_count; st.draw_count = st.stock_count;
  st.hand_counts = Object.fromEntries(st.players.map((p) => [
    p.seat, Array.isArray(st.hands?.[p.seat]) ? st.hands[p.seat].length : 0,
  ]));
  st.phase = st.game_over ? 'ended' : 'play';
  const turnSeat = st.players[st.turn]?.seat;
  const legal = !st.game_over && turnSeat ? dominoLegalMoves(st, turnSeat) : [];
  st.can_draw = !st.game_over && !legal.length && st.stock_count > 0;
  st.can_pass = !st.game_over && !legal.length && st.stock_count === 0
    && st.chain_count > 0;
  delete st.hand; delete st.hand_tiles; // nur View, je Betrachter
  delete st.legal_moves; delete st.legal_tiles; delete st.playable_tiles;
  if (Number.isInteger(st.move_count) && st.players.length) {
    st.round = Math.floor(st.move_count / st.players.length) + 1;
  }
}
// Haende/Stapel/Kette bereinigen: nur gueltige, einmalige Steine
// (Kette ist oeffentliche Wahrheit, dann Haende, dann Stapel);
// Kette orientiert reparieren, kaputte Glieder zurueck in den
// Stapel. Eroeffnung/Zug bei leerer Kette auf den Besitzer des
// hoechsten Paschs setzen (Gegangene blockieren nie).
function dominoNormalize(st) {
  const seen = new Set();
  const seats = new Set(st.players.map((p) => p.seat));
  const rawChain = Array.isArray(st.chain) ? st.chain : [];
  const chain = [], dropped = [];
  for (const entry of rawChain) {
    const parts = dominoTileParts(entry?.tile ?? entry);
    if (!parts || seen.has(parts.tile)) continue;
    let left = Number.isInteger(entry?.left) ? entry.left : parts.a;
    let right = Number.isInteger(entry?.right) ? entry.right : parts.b;
    if (!((left === parts.a && right === parts.b)
      || (left === parts.b && right === parts.a))) {
      left = parts.a; right = parts.b;
    }
    const prev = chain[chain.length - 1];
    if (prev && left !== prev.right) {
      if (right === prev.right) [left, right] = [right, left];
      else { dropped.push(parts.tile); seen.add(parts.tile); continue; }
    }
    seen.add(parts.tile);
    chain.push({ tile: parts.tile, a: parts.a, b: parts.b, left, right,
      is_double: parts.is_double,
      seat: seats.has(String(entry?.seat)) ? String(entry.seat) : null });
  }
  st.chain = chain;
  const clean = (list) => (Array.isArray(list) ? list : []).filter((raw) => {
    const parts = dominoTileParts(raw);
    if (!parts || seen.has(parts.tile)) return false;
    seen.add(parts.tile); return true;
  }).map((raw) => dominoTileParts(raw).tile);
  const rawHands = st.hands && typeof st.hands === 'object' ? st.hands : {};
  st.hands = seatMap();
  for (const p of st.players) st.hands[p.seat] = clean(rawHands[p.seat]);
  st.boneyard = [...dropped, ...clean(st.boneyard)];
  for (const p of st.players) st.scores[p.seat] = Number(st.scores[p.seat] || 0);
  // Snapshot 77 (KI4): Gestartetes Spiel mit leeren Haenden dead-
  // lockte (gamePlay not_started, Bot null = 0 Moves fuer immer);
  // leere Hand bei leerer Kette ist kein Sieg (noch kein Stein
  // gelegt), der leere Sitz waere nach dem ersten Stein faelschlich
  // Sieger geworden. Leer+Kette = blockiertes Unentschieden ohne
  // Awards, sonst ehrlich neu austeilen. Lobby bleibt leer.
  if (!st.game_over && st.players.length >= 2
    && st.phase !== 'waiting' && st.phase !== 'lobby'
    && (chain.length || st.boneyard.length
      || st.players.some((p) => st.hands[p.seat].length))) {
    const allEmpty = st.players.every((p) => !st.hands[p.seat].length);
    const someEmpty = st.players.some((p) => !p.left && !st.hands[p.seat].length);
    if (allEmpty && chain.length) {
      st.game_over = true; st.blocked = true; st.winner_seat = null;
      st.draw = true;
      st.tied_seats = st.players.filter((p) => !p.left).map((p) => p.seat);
      st.hand_points = Object.fromEntries(st.players.map((p) => [p.seat, 0]));
      st.message = '🤝 Blockiert – Unentschieden, keine Steine mehr auf den Händen.';
    } else if (!chain.length && someEmpty) {
      // Snapshot 85: deterministisch aus geheimer Stein-Reihenfolge.
      const set = repairShuffle(dominoSet(), JSON.stringify([
        st.players.map((p) => st.hands[p.seat]), st.boneyard,
        st.scores, st.message]));
      const handSize = dominoHandSize(st.players.length) || 5;
      for (const p of st.players) { st.hands[p.seat] = []; st.scores[p.seat] = 0; }
      for (let i = 0; i < handSize; i++) {
        for (const p of st.players) st.hands[p.seat].push(set.pop());
      }
      st.boneyard = set;
      st.move_count = 0; st.consecutive_passes = 0; st.last_move = null;
      st.message = '🀄 Domino wurde ehrlich neu ausgeteilt – erster Stein beginnt'; // 153: kein Pasch-Verrat
    }
  }
  st.turn = Number.isInteger(st.turn) && st.turn >= 0 && st.turn < Math.max(1, st.players.length)
    ? st.turn : 0;
  st.move_count = Number.isInteger(st.move_count) && st.move_count >= 0 ? Math.min(st.move_count, 10000000) : 0;
  st.consecutive_passes = Number.isInteger(st.consecutive_passes)
    ? Math.max(0, Math.min(st.players.length, st.consecutive_passes)) : 0;
  // Snapshot 79 (KI4): Laufendes Spiel kann nie schon alle
  // aktiven Passen verbraucht haben (dann waere es blockiert
  // beendet) - Altbestand mit passes=Spielerzahl liess den
  // naechsten Pass sofort als Blockade-Sieg enden.
  if (!st.game_over) {
    const activeCount = st.players.filter((p) => !p.left).length;
    if (activeCount >= 2) {
      st.consecutive_passes = Math.min(st.consecutive_passes, activeCount - 1);
    }
  }
  st.blocked = strictFlag(st.blocked) && st.game_over; // 116
  const lm = st.last_move;
  const lmTile = dominoTileParts(lm?.tile);
  st.last_move = lm && seats.has(String(lm.seat))
    && ['play_tile', 'draw_tile', 'pass'].includes(lm.action)
    ? { seat: String(lm.seat), action: lm.action,
        tile: lm.action === 'play_tile' && lmTile
          && chain.some((e) => e.tile === lmTile.tile) ? lmTile.tile : null,
        end: ['left', 'right', 'start'].includes(lm.end) ? lm.end : null }
    : null;
  if (!st.game_over && st.players.length >= 2 && chain.length
    && st.players.some((p) => st.hands[p.seat].length > 0)) {
    // Leere Hand (Altbestand/kaputt) ehrlich beenden, ohne Punkte
    // nachzutragen (die vergibt nur der echte Sieg-Zug).
    const winner = st.players.find((p) => !p.left && st.hands[p.seat].length === 0);
    if (winner) {
      st.winner_seat = winner.seat; st.game_over = true; st.blocked = false;
      st.message = `🏆 ${playerName(winner)} gewinnt Domino!`;
    }
  }
  if (!st.game_over && !chain.length && st.players.length >= 2
    && st.players.some((p) => st.hands[p.seat].length > 0)) {
    // Eroeffnung: Besitzer des hoechsten Paschs ist am Zug und
    // muss ihn legen (auch wenn der vorige Eroeffner gegangen ist).
    const opening = dominoOpening(st);
    if (opening) {
      st.opening_seat = opening.seat; st.opening_tile = opening.tile;
      st.turn = st.players.findIndex((p) => p.seat === opening.seat);
    }
  } else if (chain.length) {
    st.opening_tile = null;
    if (!seats.has(String(st.opening_seat))) st.opening_seat = chain[0].seat;
  }
  if (!st.game_over && chain.length && st.players[st.turn]?.left
    && st.players.some((p) => !p.left)) {
    let guard = 0;
    do { st.turn = (st.turn + 1) % st.players.length; }
    while (st.players[st.turn].left && guard++ < st.players.length);
  }
  if(!st.game_over)st.winner_seat=null; /*94*/ st.draw = strictFlag(st.draw) && st.game_over && !st.winner_seat; // 116
  if (!st.game_over) { delete st.hand_points; st.tied_seats = []; }
  else if (st.hand_points && typeof st.hand_points === 'object') {
    // Snapshot 79 (KI4): Restpunkte nur echte Zahlen je Sitz
    // (Alt-Objekte standen in der End-View).
    st.hand_points = Object.fromEntries(st.players.map((p) => {
      const v = Number(st.hand_points[p.seat]);
      return [p.seat, Number.isInteger(v) && v > 0 ? Math.min(v, 168) : 0];
    }));
  }
  // Snapshot 79 (KI4): opening_seat nur ein echter Sitz.
  if (!seats.has(String(st.opening_seat))) {
    st.opening_seat = chain[0]?.seat ?? null;
  } else st.opening_seat = String(st.opening_seat);
  dominoSync(st);
}
// Zug an den naechsten aktiven Sitz. Gegangene blockieren nie.
function dominoAdvance(st) {
  const n = st.players.length;
  if (!n || !st.players.some((p) => !p.left)) return;
  let guard = 0;
  do { st.turn = (st.turn + 1) % n; } while (st.players[st.turn]?.left && guard++ < n);
}
// Spielende auswerten: Punkte = Restpunkte aller anderen Haende.
// blocked: wenigste Restpunkte der aktiven Spieler gewinnen,
// Gleichstand an der Spitze = Unentschieden (keine Punkte).
function dominoFinish(st, winner, awards, blocked) {
  st.game_over = true; st.blocked = !!blocked;
  st.hand_points = Object.fromEntries(st.players.map((p) => [
    p.seat, dominoHandPoints(st.hands[p.seat]),
  ]));
  if (!winner) {
    st.winner_seat = null; st.draw = true;
    const active = st.players.filter((p) => !p.left);
    const fewest = Math.min(...active.map((p) => st.hand_points[p.seat]));
    st.tied_seats = active.filter((p) => st.hand_points[p.seat] === fewest)
      .map((p) => p.seat);
    dominoSync(st);
    st.message = `🤝 Blockiert – Unentschieden mit je ${fewest} Restpunkten.`;
    return 0;
  }
  // Snapshot 97 (KI4): Restpunkte Gegangener geben keine Punkte/
  // keinen Award mehr (Geist-Farming wie Ludo-Schlagen Snapshot
  // 96: wer mit voller Hand geht, schenkte dem Sieger sonst
  // Punkte fuer einen Spieler, der gar nicht mehr mitspielt).
  // hand_points bleibt als ehrliche Restpunkt-Anzeige stehen.
  const points = st.players.filter((p) => p.seat !== winner.seat && !p.left)
    .reduce((sum, p) => sum + st.hand_points[p.seat], 0);
  st.winner_seat = winner.seat; st.draw = false; st.tied_seats = [];
  st.scores[winner.seat] = Number(st.scores[winner.seat] || 0) + points;
  // Snapshot 93 (KI4): Kein 0-Punkte-Award (Gegner nur mit
  // 0-0-Reststein) - Awards sind immer positiv.
  if (points > 0) awards.push([winner.seat, points, true]);
  dominoSync(st);
  st.message = blocked
    ? `🏆 ${playerName(winner)} gewinnt Domino (+${points} Punkte)`
    : `🏆 ${playerName(winner)} gewinnt Domino (+${points} Punkte)`;
  return points;
}

// ---------- Memory: Karten-Helfer (rein, ohne Zustand) ----------
// Deck = 12 Symbole je zweimal. Reihenfolge ist geheim und liegt
// nur in st.memory_cards (SECRET_KEYS, nie in der View).
export function memoryDeck() {
  return MEMORY_SYMBOLS.flatMap((symbol) => [symbol, symbol]);
}
function memoryDeckValid(deck) {
  if (!Array.isArray(deck) || deck.length !== MEMORY.cards) return false;
  const counts = new Map();
  for (const symbol of deck) {
    if (!MEMORY_SYMBOLS.includes(symbol)) return false;
    counts.set(symbol, (counts.get(symbol) || 0) + 1);
  }
  return MEMORY_SYMBOLS.every((symbol) => counts.get(symbol) === 2);
}
// Paaranzahl je Sitz aus den offenen gefundenen Paaren.
export function memoryPairs(st) {
  // Snapshot 74 (KI4): players kein Array/null-Sitz warf statt {}.
  const players = Array.isArray(st?.players) ? st.players : [];
  const out = Object.fromEntries(players
    .filter((p) => p && typeof p === 'object' && p.seat != null)
    .map((p) => [p.seat, 0]));
  for (const pair of Array.isArray(st?.matched_pairs) ? st.matched_pairs : []) {
    if (pair && out[pair.seat] !== undefined) out[pair.seat]++;
  }
  return out;
}
// Aufdeckbare Karten-Indizes (verdeckt, nicht gefunden, nicht offen).
export function memoryLegalCards(st) {
  if (!memoryDeckValid(st?.memory_cards) || st?.game_over) return [];
  const matched = new Set(Array.isArray(st.matched) ? st.matched : []);
  const flipped = new Set(Array.isArray(st.flipped) ? st.flipped : []);
  return st.memory_cards.map((_, i) => i)
    .filter((i) => !matched.has(i) && !flipped.has(i));
}
// Oeffentliche Ableitungen frisch setzen (nie verdeckte Werte).
// can_flip/legal_* beschreiben den Spieler am Zug; die View gibt
// sie nur dem Betrachter am eigenen Zug (sonst false/[]).
function memorySync(st) {
  const pairs = memoryPairs(st);
  st.pairs = pairs; st.pairs_found = { ...pairs }; st.pair_counts = { ...pairs };
  st.total_pairs = MEMORY.pairs;
  st.found_pairs = (Array.isArray(st.matched_pairs) ? st.matched_pairs.length : 0);
  st.remaining_pairs = MEMORY.pairs - st.found_pairs;
  st.phase = st.game_over ? 'ended' : 'flip';
  const legal = memoryLegalCards(st);
  st.can_flip = !st.game_over && legal.length > 0
    && !!st.players[st.turn] && !st.players[st.turn].left;
  delete st.legal_cards; delete st.legal_indices; // nur View, je Betrachter
  if (Number.isInteger(st.attempts)) st.round = st.attempts + 1;
}
// Zug an den naechsten aktiven Sitz. Gegangene blockieren nie.
function memoryAdvance(st) {
  const n = st.players.length;
  if (!n || !st.players.some((p) => !p.left)) return;
  let guard = 0;
  do { st.turn = (st.turn + 1) % n; } while (st.players[st.turn]?.left && guard++ < n);
}
// Oeffentlich aufgedeckte Karte ins Bot-Gedaechtnis-Protokoll
// (geheim in der View, damit kein Client perfekt mitschreiben
// kann; der Bot vergisst daraus altersabhaengig, s. memoryBotMove).
function memoryObserve(st, index) {
  const symbol = st.memory_cards[index];
  st.memory_seen = (Array.isArray(st.memory_seen) ? st.memory_seen : [])
    .filter((e) => e && e.index !== index);
  st.memory_seen.push({ index, symbol, at: st.move_count || 0 });
}
// Spielende auswerten: meiste Paare gewinnen, Gleichstand =
// Unentschieden. Awards nur hier (echter letzter Paar-Zug),
// nie negativ.
function memoryFinish(st, awards) {
  const pairs = memoryPairs(st);
  // Snapshot 69 (KI4): Gegangene gewinnen nicht mehr (wie Kniffel/Domino).
  const contenders = st.players.filter((p) => !p.left);
  // Snapshot 98 (KI4): kein Geist-Fallback - alle gegangen heisst
  // kein Sieger/Award aus dem Alt-Pool.
  const pool = contenders;
  const best = Math.max(0, ...pool.map((p) => pairs[p.seat] || 0));
  const leaders = pool.filter((p) => (pairs[p.seat] || 0) === best);
  st.game_over = true; st.flipped = [];
  if (!leaders.length) {
    st.winner_seat = null; st.draw = false; st.tied_seats = [];
    st.message = 'Memory beendet – kein Sieger (alle gegangen)';
  } else if (leaders.length === 1) {
    st.winner_seat = leaders[0].seat; st.draw = false; st.tied_seats = [];
    awards.push([leaders[0].seat, MEMORY.winner_bonus, true]);
    st.message = `🏆 ${playerName(leaders[0])} gewinnt Memory mit ${best} `
      + `${best === 1 ? 'Paar' : 'Paaren'} (${best * MEMORY.points_per_pair} Punkte)!`;
  } else {
    st.winner_seat = null; st.draw = true;
    st.tied_seats = leaders.map((p) => p.seat);
    for (const p of leaders) awards.push([p.seat, MEMORY.draw_bonus, false]);
    st.message = `🤝 Unentschieden bei Memory mit je ${best} `
      + `${best === 1 ? 'Paar' : 'Paaren'}.`;
  }
  memorySync(st);
  return { winner_seat: st.winner_seat, draw: !!st.draw, best_pairs: best };
}
// Deck/Paare bereinigen: gueltiges Deck = 12 Symbole je zweimal,
// gefundene Paare muessen echt gleich sein und duerfen sich nicht
// ueberschneiden. Kaputter Altbestand (gestartetes Spiel ohne
// gueltiges Deck) wird ehrlich neu gemischt statt Fake-Karten zu
// zeigen; eine Lobby ohne Deck bleibt ehrlich leer.
function memoryNormalize(st) {
  // Fremde Geheimnisse/Alt-Felder nie in der Memory-View zeigen.
  delete st.board; delete st.cards; delete st.hands; delete st.deck;
  delete st.discard_pile; delete st.boneyard; delete st.chain;
  delete st.tokens; delete st.sheets; delete st.totals;
  const seats = new Set(st.players.map((p) => p.seat));
  for (const p of st.players) st.scores[p.seat] = Math.max(0, Number(st.scores[p.seat] || 0));
  st.turn = Number.isInteger(st.turn) && st.turn >= 0
    && st.turn < Math.max(1, st.players.length) ? st.turn : 0;
  st.move_count = Number.isInteger(st.move_count) && st.move_count >= 0 ? Math.min(st.move_count, 10000000) : 0;
  st.attempts = Number.isInteger(st.attempts) && st.attempts >= 0 ? Math.min(st.attempts, 10000000) : 0;
  // Snapshot 71 (KI4): Lobby (phase waiting/lobby) startet sich
  // nicht selbst - vorher setzte die Lobby-Bereinigung flipped=[]
  // und das naechste Normalisieren (View/Speichern nach Leave in
  // der Lobby) hielt das fuer ein gestartetes Spiel und mischte.
  const started = (Array.isArray(st.matched_pairs) && st.matched_pairs.length > 0)
    || st.move_count > 0 || st.phase === 'ended' || st.phase === 'flip'
    || (Array.isArray(st.memory_cards)
      && st.phase !== 'waiting' && st.phase !== 'lobby');
  if (!memoryDeckValid(st.memory_cards)) {
    st.flipped = []; st.matched = []; st.matched_pairs = [];
    st.memory_seen = []; st.last_move = null; st.last_reveal = null;
    // Snapshot 100 (KI4): Beendetes Spiel nie wiederbeleben -
    // gameInit-Abbruch (Spielerzahl ausserhalb 2-4, kein Deck
    // ausgeteilt) und Ende-Zustaende mit kaputtem/verlorenem Deck
    // wurden hier neu gemischt (game_over true -> false, Phase
    // flip, Punkte/Sieger weg), sobald eine View/ein Poll den
    // Zustand normalisierte. Alle anderen Spiele bleiben ended.
    // Sieger/Unentschieden/Punkte des Endes bleiben stehen, nur
    // das ungueltige Deck wird ehrlich entfernt.
    if (!st.game_over) st.tied_seats = [];
    if (!started || st.game_over
      || st.players.length < 2 || st.players.length > 4) {
      // Lobby: noch keine Karten, ehrlich leer. Ende/ungueltige
      // Spielerzahl: kein neues Deck, kein Neustart per Poll.
      delete st.memory_cards;
      st.pairs = Object.fromEntries(st.players.map((p) => [p.seat, 0]));
      st.pairs_found = { ...st.pairs }; st.pair_counts = { ...st.pairs };
      st.total_pairs = MEMORY.pairs; st.found_pairs = 0;
      st.remaining_pairs = MEMORY.pairs;
      st.phase = st.game_over ? 'ended' : 'waiting'; st.can_flip = false;
      return;
    }
    // Gestartet, aber Deck kaputt/Altbestand: neu mischen, Punkte
    // zurueck auf 0 (keine erfundenen Paare), erster aktiver Sitz.
    // Snapshot 85: deterministisch aus dem kaputten Deck/Altbestand
    // (sonst wechselte das verdeckte Deck bei jedem Poll).
    // Snapshot 123 (KI3): kaputtes Deck kann BigInt/Symbol
    // sein - JSON.stringify warf, Normalize crashte.
    st.memory_cards = repairShuffle(memoryDeck(), JSON.stringify([
      Array.isArray(st.memory_cards) ? st.memory_cards : null,
      st.matched_pairs, st.memory_seen,
      st.scores, st.message, st.move_count],
      (k, v) => (typeof v === 'bigint' || typeof v === 'symbol'
        || typeof v === 'function' ? null : v)));
    st.move_count = 0; st.attempts = 0;
    st.game_over = false; st.winner_seat = null; st.draw = false;
    for (const p of st.players) st.scores[p.seat] = 0;
    st.turn = Math.max(0, st.players.findIndex((p) => !p.left));
    st.message = '🧠 Memory wurde neu gemischt – verdeckte Karte antippen!';
    memorySync(st);
    return;
  }
  // Gefundene Paare: nur echte, einmalige, gleiche Kartenpaare.
  const used = new Set();
  const cleanPairs = [];
  for (const pair of Array.isArray(st.matched_pairs) ? st.matched_pairs : []) {
    const cards = Array.isArray(pair?.cards) ? pair.cards : [];
    const [a, b] = cards;
    if (!seats.has(String(pair?.seat)) || cards.length !== 2
      || !Number.isInteger(a) || !Number.isInteger(b) || a === b
      || a < 0 || b < 0 || a >= MEMORY.cards || b >= MEMORY.cards
      || used.has(a) || used.has(b)
      || st.memory_cards[a] !== st.memory_cards[b]) continue;
    used.add(a); used.add(b);
    cleanPairs.push({ seat: String(pair.seat), cards: [a, b],
      symbol: st.memory_cards[a] });
  }
  st.matched_pairs = cleanPairs;
  st.matched = cleanPairs.flatMap((pair) => pair.cards);
  // Offene Karte: hoechstens eine bleibt offen. Zwei offene =
  // Fehlversuch aus Altbestand: zurueckdrehen + Zug wechseln.
  let flipped = [...new Set((Array.isArray(st.flipped) ? st.flipped : [])
    .filter((i) => Number.isInteger(i) && i >= 0 && i < MEMORY.cards
      && !used.has(i)))];
  if (flipped.length >= 2) {
    const [a, b] = flipped;
    st.last_reveal = { seat: st.players[st.turn]?.seat ?? null,
      cards: [{ index: a, symbol: st.memory_cards[a] },
        { index: b, symbol: st.memory_cards[b] }],
      matched: st.memory_cards[a] === st.memory_cards[b] };
    // Offen liegende Karten sind oeffentlich gesehen (76, KI4).
    st.memory_seen = [...(Array.isArray(st.memory_seen) ? st.memory_seen : []),
      { index: a, symbol: st.memory_cards[a], at: 0 },
      { index: b, symbol: st.memory_cards[b], at: 0 }];
    flipped = [];
    if (!st.game_over) memoryAdvance(st);
  }
  st.flipped = flipped.slice(0, 1);
  // Bot-Gedaechtnis: nur Eintraege, die zur echten Karte passen
  // und noch nicht gefunden sind (letzter Eintrag je Karte).
  const seenByIndex = new Map();
  for (const e of Array.isArray(st.memory_seen) ? st.memory_seen : []) {
    if (e && Number.isInteger(e.index) && e.index >= 0
      && e.index < MEMORY.cards && !used.has(e.index)
      && e.symbol === st.memory_cards[e.index]) {
      seenByIndex.set(e.index, { index: e.index, symbol: e.symbol,
        at: Number.isInteger(e.at) ? e.at : 0 });
    }
  }
  st.memory_seen = [...seenByIndex.values()];
  // Letzter Zug / letzte Aufdeckung: nur oeffentliche Werte.
  const lm = st.last_move;
  st.last_move = lm && seats.has(String(lm.seat))
    && Number.isInteger(lm.index) && lm.index >= 0 && lm.index < MEMORY.cards
    ? { seat: String(lm.seat), action: 'flip_card', index: lm.index,
        matched: typeof lm.matched === 'boolean' ? lm.matched : null }
    : null;
  const lr = st.last_reveal;
  const lrCards = Array.isArray(lr?.cards) ? lr.cards : [];
  const publicIdx = new Set([...st.memory_seen.map((e) => e.index), ...st.matched]);
  st.last_reveal = lrCards.length === 2 && lrCards.every((c) => c
    && Number.isInteger(c.index) && c.index >= 0 && c.index < MEMORY.cards
    && publicIdx.has(c.index)
    && c.symbol === st.memory_cards[c.index])
    ? { seat: seats.has(String(lr.seat)) ? String(lr.seat) : null,
        cards: lrCards.map((c) => ({ index: c.index, symbol: c.symbol })),
        matched: lrCards[0].symbol === lrCards[1].symbol }
    : null;
  // Punkte: Paare x 10 ist der Boden (Host-Finish-Bonus bleibt).
  const pairs = memoryPairs(st);
  for (const p of st.players) {
    st.scores[p.seat] = Math.max(st.scores[p.seat],
      (pairs[p.seat] || 0) * MEMORY.points_per_pair);
  }
  if (!st.game_over && st.players.length >= 2
    && st.matched.length >= MEMORY.cards) {
    // Alle Paare gefunden (Altbestand/kaputt): ehrlich beenden,
    // ohne Awards nachzutragen (die vergibt nur der echte Zug).
    // Snapshot 71 (KI4): Gegangene gewinnen nicht (wie memoryFinish).
    const contenders = st.players.filter((p) => !p.left);
    const pool = contenders; // Snapshot 98: kein Geist-Sieger
    const best = Math.max(0, ...pool.map((p) => pairs[p.seat] || 0));
    const leaders = pool.filter((p) => (pairs[p.seat] || 0) === best);
    st.winner_seat = leaders.length === 1 ? leaders[0].seat : null;
    st.draw = leaders.length > 1;
    st.tied_seats = leaders.length > 1 ? leaders.map((p) => p.seat) : [];
    st.game_over = true; st.flipped = [];
    st.message = st.winner_seat
      ? `🏆 ${playerName(leaders[0])} gewinnt Memory mit ${best} Paaren!`
      : (leaders.length > 1
        ? `🤝 Unentschieden bei Memory mit je ${best} Paaren.`
        : 'Memory beendet – kein Sieger (alle gegangen)');
  }
  if(!st.game_over)st.winner_seat=null; /*94*/ st.draw = strictFlag(st.draw) && st.game_over && !st.winner_seat; // 116
  if (!st.game_over) st.tied_seats = [];
  else if (!Array.isArray(st.tied_seats)) st.tied_seats = [];
  if (!st.game_over && st.players[st.turn]?.left
    && st.players.some((p) => !p.left)) {
    st.flipped = []; // gegangener Spieler blockiert nicht
    memoryAdvance(st);
  }
  memorySync(st);
}

// ---------- Quiz: Helfer (Fragenpool nur serverseitig) ----------
// Punkte nach Schnelligkeit, nur serverseitig aus der echten
// Antwortzeit: richtig 500..1000, falsch/keine Antwort 0.
export function quizPoints(elapsedMs, timeLimitMs = QUIZ.time_limit_ms) {
  const limit = Number.isFinite(timeLimitMs) && timeLimitMs > 0
    ? timeLimitMs : QUIZ.time_limit_ms;
  // Snapshot 102 (KI4): Number(Symbol/BigInt) wirft bzw. mischt
  // Typen - kaputte Zeit zaehlt als 0 (volle Punkte wie sofort).
  const rawElapsed = typeof elapsedMs === 'number' ? elapsedMs : 0;
  const elapsed = Math.max(0, Math.min(limit, rawElapsed || 0));
  return QUIZ.base_points
    + Math.round(QUIZ.speed_bonus * (1 - elapsed / limit));
}
const quizActive = (st) => st.players.filter((p) => !p.left);
function quizSync(st) {
  st.total_rounds = QUIZ.rounds;
  st.rounds_total = QUIZ.rounds;
  st.time_limit_ms = QUIZ.time_limit_ms;
  if (st.game_over) st.phase = 'ended';
  st.answered = Object.fromEntries(st.players.map((p) => [
    p.seat, st.phase !== 'question' && st.last_reveal
      ? st.last_reveal.results.some((r) => r.seat === p.seat && r.answered)
      : !!(st.quiz_answers && st.quiz_answers[p.seat])]));
  st.answer_count = Object.values(st.answered).filter(Boolean).length;
  st.answered_count = st.answer_count;
  for (const key of ['correct_counts', 'streaks', 'best_streaks']) {
    st[key] = seatMap(st[key]);
    for (const p of st.players) {
      const v = Number(st[key][p.seat]);
      // Snapshot 79 (KI4): hoechstens eine richtige Antwort je
      // Runde - Altbestand zeigte 999 Richtige/Serie.
      st[key][p.seat] = Number.isInteger(v) && v > 0
        ? Math.min(v, QUIZ.rounds) : 0;
    }
  }
}
function quizStartQuestion(st, now, repairMaterial = null) {
  const used = new Set(Array.isArray(st.quiz_used) ? st.quiz_used : []);
  let pool = QUIZ_QUESTIONS.filter((q) => !used.has(q.id));
  if (!pool.length) { st.quiz_used = []; pool = QUIZ_QUESTIONS; }
  // Snapshot 85: Reparatur-Neustart (normalizeState) deterministisch
  // aus dem Altbestand - sonst wechselte die Frage bei jedem Poll
  // und der Timer setzte sich zurueck (Tempo-Punkte geschenkt).
  const q = repairMaterial == null
    ? pool[gameRandom(pool.length)]
    : pool[repairHash(repairMaterial) % pool.length];
  st.quiz_used = [...(Array.isArray(st.quiz_used) ? st.quiz_used : []), q.id];
  const options = repairMaterial == null
    ? mauShuffle([q.correct, ...q.wrong])
    : repairShuffle([q.correct, ...q.wrong], repairMaterial);
  st.question = { text: q.question, question: q.question,
    category: q.category, difficulty: q.difficulty, options,
    round: st.round, total_rounds: QUIZ.rounds };
  // Richtig-Index + Fragen-ID bleiben geheim (SECRET_KEYS).
  st.quiz_secret = { question_id: q.id,
    correct_index: options.indexOf(q.correct) };
  st.quiz_answers = seatMap();
  st.quiz_bot_plan = seatMap();
  st.question_started_at = now;
  st.deadline_at = now + QUIZ.time_limit_ms;
  st.reveal_until = null;
  st.phase = 'question';
  st.last_reveal = null;
  quizSync(st);
  st.message = `❓ Runde ${st.round} von ${QUIZ.rounds} (${q.category}) – `
    + `${QUIZ.time_limit_ms / 1000} Sekunden, schnell antworten gibt mehr Punkte!`;
}
function quizStartGame(st, now, repairMaterial = null) {
  st.players.forEach((p) => { st.scores[p.seat] = 0; });
  st.correct_counts = seatMap(); st.streaks = seatMap(); st.best_streaks = seatMap();
  st.history = []; st.quiz_used = [];
  st.round = 1; st.turn = 0; st.winner_seat = null;
  st.draw = false; st.tied_seats = []; st.game_over = false;
  quizStartQuestion(st, now, repairMaterial);
}
// Snapshot 85: Reparatur-Zeitanker aus dem Altbestand statt
// Date.now() - ein Neustart bei jedem Poll setzte sonst Frage +
// Timer zurueck. Echter Fragenstart bleibt, sonst letzte
// Aufloesung, sonst ehrlich abgelaufen (0, tick loest auf).
function quizRepairAnchor(st) {
  const now = Date.now();
  if (Number.isFinite(st.question_started_at)
    && st.question_started_at <= now) return st.question_started_at;
  const hist = Array.isArray(st.history) ? st.history : [];
  const revealed = hist[hist.length - 1]?.revealed_at;
  if (Number.isFinite(revealed) && revealed <= now) return revealed;
  if (Number.isFinite(st.last_reveal?.revealed_at)
    && st.last_reveal.revealed_at <= now) return st.last_reveal.revealed_at;
  return 0;
}
function quizRepairMaterial(st) {
  return JSON.stringify([st.quiz_used, st.history, st.scores,
    st.players.map((p) => p.seat), st.round,
    st.question?.text ?? null, st.question_started_at ?? null,
    st.message]);
}
// Bot-Plan je KI-Sitz: Wissens-Chance + Denkzeit, geheim im State.
// Spaet erstellte Plaene (Bot uebernimmt Platz) antworten erst
// nach kurzer Denkzeit ab jetzt und werden mit der echten
// Gesamtzeit gewertet - kein Punkte-Geschenk.
function quizEnsureBotPlans(st, strength, now) {
  if (st.phase !== 'question' || !st.quiz_secret) return false;
  const cfg = QUIZ.bot[normalizeStrength(strength)] || QUIZ.bot.normal;
  const knowledge = cfg.knowledge[st.question?.difficulty] ?? 65;
  let changed = false;
  st.quiz_bot_plan = seatMap(st.quiz_bot_plan);
  for (const p of quizActive(st)) {
    if (!p.is_ai || st.quiz_answers?.[p.seat] || st.quiz_bot_plan[p.seat]) continue;
    const knows = gameRandom(100) < knowledge;
    let choice = st.quiz_secret.correct_index;
    if (!knows) {
      const wrong = [0, 1, 2, 3].filter((i) => i !== choice);
      choice = wrong[gameRandom(wrong.length)];
    }
    const span = cfg.max_delay_ms - cfg.min_delay_ms;
    // Snapshot 85: Denkzeit deterministisch ab Fragenstart. Der
    // Plan wird im tick-Pfad ohne Bot-Zug nicht gespeichert und
    // bei jedem Tick neu erstellt - zufaellig + "mindestens
    // jetzt+800" schob die Faelligkeit bei schnellen Ticks ewig
    // vor sich her, der Bot antwortete nie. Wahl bleibt zufaellig
    // (Wissens-Chance), nur die Zeit steht fest. Spaeter Plan
    // (Takeover) ist sofort faellig, gewertet wird die echte
    // Gesamtzeit (s. quizAdvance), kein Punkte-Geschenk.
    let dueAt = st.question_started_at + cfg.min_delay_ms
      + (repairHash(`${st.quiz_secret.question_id}|${p.seat}|`
        + `${st.question_started_at}|${normalizeStrength(strength)}`)
        % (span + 1));
    if (st.deadline_at && dueAt > st.deadline_at) dueAt = st.deadline_at; // Plan antwortet noch vor Ablauf
    st.quiz_bot_plan[p.seat] = { choice, knows, due_at: dueAt,
      delay_ms: dueAt - st.question_started_at };
    changed = true;
  }
  return changed;
}
function quizSubmit(st, seat, choice, elapsedMs, now) {
  st.quiz_answers = seatMap(st.quiz_answers);
  st.quiz_answers[seat] = { choice,
    elapsed_ms: Math.max(0, Math.min(QUIZ.time_limit_ms,
      Math.round(elapsedMs))),
    answered_at: now };
  if (st.quiz_bot_plan) delete st.quiz_bot_plan[seat];
  quizSync(st);
  const p = st.players.find((x) => x.seat === seat);
  const activeCount = quizActive(st).length;
  st.message = `✍️ ${playerName(p)} hat geantwortet `
    + `(${st.answer_count} von ${activeCount}) – Auflösung, wenn alle `
    + 'geantwortet haben oder die Zeit um ist';
}
// Quiz-Ende nach Punkten: Sieger nur unter Aktiven (Snapshot 69,
// Gegangene bekommen keinen Award mehr), Award genau hier.
function quizFinishByScore(st, awards, correctAnswer = null) {
  const contenders = quizActive(st);
  const pool = contenders; // Snapshot 98: kein Geist-Sieger/Award
  const best = Math.max(0, ...pool.map((p) => Number(st.scores[p.seat] || 0)));
  const leaders = pool.filter((p) => Number(st.scores[p.seat] || 0) === best);
  st.game_over = true; st.phase = 'ended'; st.reveal_until = null;
  const suffix = correctAnswer ? ` Richtige Antwort: ${correctAnswer}` : '';
  if (!leaders.length) {
    st.winner_seat = null; st.draw = false; st.tied_seats = [];
    st.message = `Quiz beendet – kein Sieger (alle gegangen)${suffix}`;
  } else if (leaders.length === 1) {
    st.winner_seat = leaders[0].seat; st.draw = false; st.tied_seats = [];
    awards.push([leaders[0].seat, QUIZ.winner_bonus, true]);
    st.message = `🏆 ${playerName(leaders[0])} gewinnt das Quiz mit ${best} Punkten!${suffix}`;
  } else {
    st.winner_seat = null; st.draw = true;
    st.tied_seats = leaders.map((p) => p.seat);
    for (const p of leaders) awards.push([p.seat, QUIZ.draw_bonus, false]);
    st.message = `🤝 Unentschieden beim Quiz mit je ${best} Punkten!${suffix}`;
  }
}
// Aufloesung: erst jetzt Punkte + richtige Antwort oeffentlich.
function quizReveal(st, now, awards, reason) {
  const correctIndex = st.quiz_secret.correct_index;
  const results = st.players.map((p) => {
    const a = st.quiz_answers?.[p.seat] || null;
    const correct = !!a && a.choice === correctIndex;
    const points = correct ? quizPoints(a.elapsed_ms) : 0;
    if (correct) {
      st.scores[p.seat] = Number(st.scores[p.seat] || 0) + points;
      st.correct_counts[p.seat] = (st.correct_counts[p.seat] || 0) + 1;
      st.streaks[p.seat] = (st.streaks[p.seat] || 0) + 1;
      st.best_streaks[p.seat] = Math.max(st.best_streaks[p.seat] || 0,
        st.streaks[p.seat]);
    } else {
      st.streaks[p.seat] = 0;
    }
    return { seat: p.seat, name: playerName(p), is_ai: !!p.is_ai,
      is_bot: !!p.is_ai, bot_label: botLabel(p), // Snapshot 118
      is_test_bot: !p.is_ai && testBotFlag(p.is_test_bot),
      answered: !!a, choice: a ? a.choice : null, correct, points,
      elapsed_ms: a ? a.elapsed_ms : null,
      score: Number(st.scores[p.seat] || 0) };
  });
  const reveal = { round: st.round, total_rounds: QUIZ.rounds,
    question: st.question.text, category: st.question.category,
    difficulty: st.question.difficulty,
    options: [...st.question.options],
    correct_index: correctIndex,
    correct_answer: st.question.options[correctIndex],
    explanation: st.question.explanation || `Richtige Antwort: ${st.question.options[correctIndex]}`,
    reason, results, revealed_at: now };
  st.history = [...(Array.isArray(st.history) ? st.history : []), reveal];
  st.last_reveal = reveal;
  delete st.quiz_secret; st.quiz_answers = seatMap(); st.quiz_bot_plan = seatMap();
  const scorers = results.filter((r) => r.correct)
    .map((r) => `${r.name} +${r.points}`).join(', ');
  if (st.round >= QUIZ.rounds) {
    quizFinishByScore(st, awards, reveal.correct_answer);
  } else {
    st.phase = 'reveal';
    st.reveal_until = now + QUIZ.reveal_ms;
    st.message = `✅ Auflösung Runde ${st.round}: ${reveal.correct_answer}`
      + (scorers ? ` – ${scorers}` : ' – niemand lag richtig')
      + '. Nächste Frage gleich …';
  }
  quizSync(st);
  return reveal;
}
// Zeit-/Bot-Fortschritt serverseitig ausloesen (tick/runBots/
// Antwort): faellige Bots antworten, alle geantwortet oder Zeit
// um = Aufloesung, Aufloesung vorbei = naechste Frage. Ohne
// aktive Menschen (nur Bots) laeuft das Spiel ehrlich zu Ende.
export function quizAdvance(st, now = Date.now(), strength = 'normal',
  awards = [], budget = Infinity) { // Snapshot 72 (KI4): Kappe gilt auch im Quiz
  // Snapshot 73 (KI4): kaputte Parameter bewegen nichts/werfen nicht.
  // Infinity = unbegrenzt (tick/Antwort intern), NaN/String/null = 0.
  if (!Number.isFinite(now)) now = Date.now();
  awards = cleanAwards(awards); // Snapshot 96 (KI4): s. cleanAwards
  budget = budget === Infinity ? Infinity
    : (Number.isFinite(budget) ? Math.max(0, Math.floor(budget)) : 0);
  const moves = [];
  let changed = false;
  // Snapshot 83 (KI4): werfender Getter auf st.type warf hier vor
  // dem Normalisieren - normalizeState unten faengt ihn ehrlich ab.
  let quizType = false;
  try { quizType = isQuiz(st); } catch { quizType = true; }
  if (!quizType || budget === 0) return { changed, moves };
  // Snapshot 74 (KI4): Direktaufruf mit kaputtem State warf
  // (players kein Array/null-Sitze, question null bei der
  // Aufloesung, correct_counts fehlte) - alle anderen Exporte
  // normalisieren zuerst, quizAdvance jetzt auch. Kappe 0 oben
  // bewegt weiterhin gar nichts (auch kein Normalisieren).
  let beforeNormalize = null;
  try { beforeNormalize = JSON.stringify(st); } catch { changed = true; }
  st = normalizeState(st);
  try {
    if (beforeNormalize !== null
      && JSON.stringify(st) !== beforeNormalize) changed = true;
  } catch { changed = true; }
  if (st.game_over) return { changed, moves };
  // Snapshot 78 (KI4): Quiz ist 2-4 Spieler - quizAdvance/runBots
  // liessen Altbestand mit 5+ Sitzen weiterlaufen (gamePlay/botMove
  // lehnten schon ab), Awards waeren fuer eine ungueltige Partie gefallen.
  if (st.players.length < GAMES.quiz.min || st.players.length > GAMES.quiz.max) {
    return { changed, moves };
  }
  for (let guard = 0; guard < QUIZ.rounds * 3 + 3; guard++) {
    if (moves.length >= budget) break;
    if (st.phase === 'reveal') {
      // Snapshot 69 (KI4): Reveal in Runde 10 (Altbestand) startete
      // eine 11. Frage mit round=10 - jetzt ehrlich Ende + Award.
      if ((st.round || 1) >= QUIZ.rounds) {
        quizFinishByScore(st, awards, st.last_reveal?.correct_answer ?? null);
        moves.push({ seat: null, name: null, action: 'reveal',
          round: st.round, correct_index: st.last_reveal?.correct_index ?? null,
          correct_answer: st.last_reveal?.correct_answer ?? null,
          results: (st.last_reveal?.results || []).map((r) => ({ ...r })) }); // Snapshot 93: Kopie
        changed = true;
        break;
      }
      // Snapshot 72 (KI4): Aufloesung auch bot-only sichtbar warten,
      // damit Bot-Platz uebernommen werden kann (tick treibt weiter).
      if (now < (st.reveal_until || 0)) break;
      st.round = Math.min(QUIZ.rounds, (st.round || 1) + 1);
      quizStartQuestion(st, now);
      moves.push({ seat: null, name: null, action: 'next_question',
        round: st.round });
      changed = true;
      continue;
    }
    if (st.phase !== 'question' || !st.quiz_secret) break;
    if (quizEnsureBotPlans(st, strength, now)) changed = true;
    const active = quizActive(st);
    const humans = active.filter((p) => !p.is_ai);
    const allHumansAnswered = humans.length > 0
      && humans.every((p) => st.quiz_answers?.[p.seat]); // Snapshot 72: nicht vakuum-wahr
    let submitted = false;
    for (const p of active) {
      if (moves.length >= budget) break;
      if (!p.is_ai || st.quiz_answers?.[p.seat]) continue;
      const plan = st.quiz_bot_plan?.[p.seat];
      if (!plan) continue; // spaet erstellter Plan zaehlt trotzdem (due_at wird gekappt)
      // Faellig nach Denkzeit - oder alle Menschen sind fertig,
      // dann zaehlt die geplante Denkzeit als Antwortzeit.
      if (plan.due_at <= now || allHumansAnswered) {
        // Snapshot 85: faellig = echte Gesamtzeit zaehlt (spaeter
        // Takeover-Plan bekommt keine Tempo-Punkte geschenkt);
        // nur bei "alle Menschen fertig" zaehlt die Denkzeit.
        const elapsed = plan.due_at <= now
          ? Math.min(QUIZ.time_limit_ms, (plan.delay_ms || 0)
              + Math.max(0, now - st.question_started_at
                - (plan.delay_ms || 0) - 2000)) // 2 s Poll-Grace
          : plan.delay_ms;
        quizSubmit(st, p.seat, plan.choice, elapsed, now);
        // Wahl bleibt bis zur Aufloesung geheim (kein choice hier).
        moves.push({ seat: p.seat, name: playerName(p),
          is_ai: true, is_bot: true, bot_label: botLabel(p), // 118
          action: 'answer', answered: true, round: st.round });
        changed = true; submitted = true;
      }
    }
    const allAnswered = active.length > 0
      && active.every((p) => st.quiz_answers?.[p.seat]);
    // Snapshot 73 (KI4): Aufloesung ist ein Move und zaehlt gegen
    // die Kappe - vorher lieferte cap1 Bot-Antwort + Aufloesung
    // (2 Moves). Kappe voll: Aufloesung beim naechsten tick.
    if ((allAnswered || now >= st.deadline_at) && moves.length < budget) {
      const reveal = quizReveal(st, now, awards,
        allAnswered ? 'all_answered' : 'timeout');
      moves.push({ seat: null, name: null, action: 'reveal',
        round: reveal.round, correct_index: reveal.correct_index,
        correct_answer: reveal.correct_answer,
        results: reveal.results.map((r) => ({ ...r })) }); // Snapshot 93: Kopie
      changed = true;
      if (st.game_over) break;
      continue; // Aufloesung: mit Menschen warten, ohne weiter
    }
    if (!submitted) break;
  }
  return { changed, moves };
}
function quizSanitizeReveal(raw, seats) {
  if (!raw || typeof raw !== 'object' || !Array.isArray(raw.options)
    || raw.options.length !== QUIZ.options
    || !raw.options.every((o) => typeof o === 'string')
    || !Number.isInteger(raw.correct_index)
    || raw.correct_index < 0 || raw.correct_index >= QUIZ.options
    || typeof raw.question !== 'string') return null;
  const results = (Array.isArray(raw.results) ? raw.results : [])
    .filter((r) => r && seats.has(String(r.seat)))
    .map((r) => {
      // Snapshot 77 (KI4): Ergebnis-Zeilen aus Altbestand ehrlich
      // machen - correct nur bei echter Wahl der richtigen Antwort,
      // Punkte nur dann und hoechstens das Quiz-Maximum, keine
      // 99999-Fake-Punkte/-Scores in der View.
      const answered = !!r.answered && Number.isInteger(r.choice)
        && r.choice >= 0 && r.choice < QUIZ.options;
      const correct = answered && r.choice === raw.correct_index;
      const name = cleanPlayerName(r.name); // Snapshot 93: kein Bidi
      return { seat: String(r.seat), name,
        // Snapshot 118: historische Identitaet (is_ai wie
        // gespeichert, Sitz kann spaeter uebernommen sein),
        // aber immer mit is_bot/bot_label gekennzeichnet.
        is_ai: !!r.is_ai, is_bot: !!r.is_ai,
        bot_label: r.is_ai ? `🤖 ${name || 'Bot'} (KI)` : null,
        is_test_bot: !r.is_ai && testBotFlag(r.is_test_bot), answered,
        choice: answered ? r.choice : null,
        correct,
        points: correct && Number.isInteger(r.points)
          ? Math.max(0, Math.min(QUIZ.max_points, r.points)) : 0,
        elapsed_ms: answered && Number.isInteger(r.elapsed_ms)
          ? Math.max(0, Math.min(QUIZ.time_limit_ms, r.elapsed_ms)) : null,
        score: Number.isInteger(r.score)
          ? Math.max(0, Math.min(QUIZ.rounds * QUIZ.max_points, r.score)) : 0 };
    });
  // Snapshot 80: Riesen-Strings aus Altbestand kappen (View-MB).
  const options = raw.options.map((o) => o.slice(0, 120));
  return { round: Number.isInteger(raw.round)
      ? Math.max(1, Math.min(QUIZ.rounds, raw.round)) : 1,
    total_rounds: QUIZ.rounds, question: raw.question.slice(0, 300),
    // Snapshot 98: Alt-Kategorie 'Tiere' ist jetzt Teil von
    // 'Natur & Wissenschaft' (65 Fragen / 7 Kategorien).
    category: raw.category === 'Tiere' ? 'Natur & Wissenschaft'
      : (typeof raw.category === 'string' ? raw.category.slice(0, 40) : null),
    difficulty: typeof raw.difficulty === 'string' ? raw.difficulty.slice(0, 40) : null,
    options, correct_index: raw.correct_index,
    correct_answer: options[raw.correct_index],
    // Snapshot 79 (KI4): Erklaerung der Aufloesung erhalten -
    // vorher fiel sie beim Normalisieren weg und stand nie in
    // der View (Frontend zeigt sie in der Aufloesung).
    explanation: typeof raw.explanation === 'string' && raw.explanation
      ? raw.explanation.slice(0, 300)
      : `Richtige Antwort: ${raw.options[raw.correct_index]}`,
    reason: typeof raw.reason === 'string' ? raw.reason.slice(0, 40) : null,
    results,
    revealed_at: Number.isFinite(raw.revealed_at) ? raw.revealed_at : null };
}
// Altbestand bereinigen: Geheimnisse nur gueltig/aktiv behalten,
// kaputte laufende Frage ehrlich neu starten statt Fake-Antwort.
function quizNormalize(st) {
  delete st.board; delete st.cards; delete st.tokens; delete st.hands;
  delete st.deck; delete st.discard_pile; delete st.boneyard;
  delete st.chain; delete st.sheets; delete st.totals;
  delete st.memory_cards; delete st.memory_seen; delete st.flipped;
  delete st.matched; delete st.matched_pairs; delete st.dice;
  delete st.held; delete st.movable; delete st.legal_columns;
  delete st.legal_cells; delete st.winning_line; delete st.last_rolls;
  delete st.last_roll; delete st.can_flip; delete st.can_roll;
  delete st.can_score; delete st.can_draw; delete st.can_pass;
  const seats = new Set(st.players.map((p) => p.seat));
  for (const p of st.players) {
    const v = Number(st.scores[p.seat]);
    st.scores[p.seat] = Number.isInteger(v) && v > 0 ? v : 0;
  }
  st.turn = 0;
  st.round = Number.isInteger(st.round) && st.round >= 1
    ? Math.min(QUIZ.rounds, st.round) : 1;
  st.history = (Array.isArray(st.history) ? st.history : [])
    .map((h) => quizSanitizeReveal(h, seats)).filter(Boolean)
    .slice(-QUIZ.rounds);
  // Snapshot 77 (KI4): Keine Aufloesungen aus Zukunfts-Runden in
  // der View (Altbestand in reveal/ended zeigte Runde 9 bei Runde
  // 2, in question war das schon Snapshot 70) und je Runde nur
  // eine History-Zeile (letzte gewinnt).
  {
    const maxRound = st.phase === 'question' ? st.round - 1 : st.round;
    const byRound = new Map();
    for (const h of st.history) if (h.round <= maxRound) byRound.set(h.round, h);
    st.history = [...byRound.values()].sort((a, b) => a.round - b.round);
    if (st.last_reveal && st.phase !== 'question'
      && quizSanitizeReveal(st.last_reveal, seats)?.round > st.round) {
      st.last_reveal = null;
    }
  }
  // Snapshot 84 (KI4): History-Fallback nur fuer die Aufloesung
  // der aktuellen Runde - sonst tauchte nach Leave-Ende mitten in
  // einer Frage (last_reveal ehrlich null) beim naechsten Laden
  // die Vorrunden-Aufloesung als last_reveal in der Ende-View auf.
  const historyLast = st.history[st.history.length - 1] || null;
  st.last_reveal = quizSanitizeReveal(st.last_reveal, seats)
    || (historyLast && historyLast.round === st.round ? historyLast : null);
  st.quiz_used = (Array.isArray(st.quiz_used) ? st.quiz_used : [])
    .filter((id) => QUIZ_QUESTIONS.some((q) => q.id === id));
  // Snapshot 64 (KI9): kaputte Frage (Altbestand) nie in die View
  // lassen (options nicht iterierbar = Crash); in Aufloesung/Ende
  // ehrlich aus der oeffentlichen Aufloesung rekonstruieren oder null.
  // Snapshot 79 (KI4): Zeiten nur echte Zahlen (Alt-Objekte in
  // reveal_until/question_started_at/deadline_at standen in der View).
  for (const k of ['question_started_at', 'deadline_at', 'reveal_until']) {
    if (!Number.isFinite(st[k])) st[k] = null;
  }
  const qShapeOk = st.question && typeof st.question === 'object'
    && typeof st.question.text === 'string' && st.question.text
    && Array.isArray(st.question.options)
    && st.question.options.length === QUIZ.options
    && st.question.options.every((o) => typeof o === 'string' && o);
  if (!qShapeOk && (st.phase !== 'question' || st.game_over)) { // Snapshot 78: auch beendetes Quiz mit kaputter Frage warf in der View
    st.question = st.last_reveal ? {
      text: st.last_reveal.question, question: st.last_reveal.question,
      // Snapshot 84 (KI4): gleiche Defaults wie der Neu-Bau unten -
      // category/difficulty null aus der Reveal-Bereinigung sprangen
      // sonst beim zweiten Normalisieren auf Allgemein/mittel um.
      category: typeof st.last_reveal.category === 'string'
        ? st.last_reveal.category : 'Allgemein',
      difficulty: ['leicht', 'mittel', 'schwer'].includes(st.last_reveal.difficulty)
        ? st.last_reveal.difficulty : 'mittel',
      options: [...st.last_reveal.options], round: st.last_reveal.round,
      total_rounds: QUIZ.rounds,
    } : null;
  } else if (qShapeOk && (st.phase !== 'question' || st.game_over)) {
    // Snapshot 79 (KI4): Frage auch in Aufloesung/Ende sauber neu
    // bauen - Extra-Felder des Alt-Objekts standen in der View.
    // Snapshot 84 (KI4): auch bei game_over mit phase 'question'
    // (Leave-Ende/Altbestand) - vorher blieb die rohe Frage mit
    // Extra-Feldern stehen und wurde erst beim zweiten
    // Normalisieren sauber. Gueltige question.round erhalten
    // (Rekonstruktion aus last_reveal setzt sie auf dessen Runde;
    // mit st.round sprang sie beim zweiten Normalisieren um).
    st.question = { text: st.question.text.slice(0, 300), question: st.question.text.slice(0, 300),
      category: typeof st.question.category === 'string' ? st.question.category.slice(0, 40) : 'Allgemein',
      difficulty: ['leicht', 'mittel', 'schwer'].includes(st.question.difficulty)
        ? st.question.difficulty : 'mittel',
      options: st.question.options.map((o) => o.slice(0, 120)),
      round: Number.isInteger(st.question.round)
        ? Math.max(1, Math.min(QUIZ.rounds, st.question.round))
        : (st.phase === 'reveal' && st.last_reveal
          ? st.last_reveal.round : st.round),
      total_rounds: QUIZ.rounds }; // Snapshot 80: Riesen-Strings kappen
  }
  if (st.game_over) {
    st.phase = 'ended';
    delete st.quiz_secret; st.quiz_answers = seatMap(); st.quiz_bot_plan = seatMap();
    st.draw = strictFlag(st.draw) && !st.winner_seat; // 116
    if (!Array.isArray(st.tied_seats)) st.tied_seats = [];
    quizSync(st);
    return;
  }
  const started = !!st.question || !!st.quiz_secret
    || st.phase === 'question' || st.phase === 'reveal'
    || st.history.length > 0;
  if (!started) { // Lobby: noch keine Frage, ehrlich leer
    st.phase = 'waiting'; st.question = null; st.last_reveal = null;
    st.question_started_at = null; st.deadline_at = null;
    st.reveal_until = null; st.quiz_answers = seatMap(); st.quiz_bot_plan = seatMap();
    delete st.quiz_secret;
    quizSync(st);
    return;
  }
  if (st.phase === 'reveal') {
    delete st.quiz_secret; st.quiz_answers = seatMap(); st.quiz_bot_plan = seatMap();
    if (!st.last_reveal) { // kaputt: ehrlich neu starten
      quizStartGame(st, quizRepairAnchor(st), quizRepairMaterial(st));
      st.message = '❓ Quiz wurde neu gestartet – ' + st.message;
      return;
    }
    // Snapshot 69 (KI4): kaputtes reveal_until weit in der Zukunft
    // liess die Aufloesung ewig stehen - auf reveal_ms kappen.
    // Snapshot 85: Kappe an revealed_at verankern, nicht an
    // Date.now() - sonst setzte jeder Tick (ohne Speichern)
    // reveal_until auf jetzt+6 s und die Aufloesung endete nie.
    // Ohne revealed_at ist ein Zukunfts-Wert ehrlich abgelaufen (0).
    {
      const revealedAt = st.last_reveal.revealed_at;
      if (Number.isFinite(revealedAt)) {
        const cap = revealedAt + QUIZ.reveal_ms;
        st.reveal_until = Number.isFinite(st.reveal_until)
          ? Math.min(st.reveal_until, cap) : cap;
      } else if (!Number.isFinite(st.reveal_until)
        || st.reveal_until > Date.now()) {
        st.reveal_until = 0;
      }
    }
    quizSync(st);
    return;
  }
  const q = st.question;
  // Snapshot 85: Fehlendes/kaputtes Secret bei echter Pool-Frage
  // serverseitig rekonstruieren statt neu zu fragen - vorher
  // wechselte die Frage bei jedem Poll (View speichert nicht),
  // Antworten/Timer gingen verloren. Der Pool ist Server-Wahrheit,
  // ein falscher correct_index aus Altbestand wird korrigiert.
  if (q && typeof q.text === 'string' && Array.isArray(q.options)
    && q.options.length === QUIZ.options
    && q.options.every((o) => typeof o === 'string' && o)
    && new Set(q.options).size === QUIZ.options) {
    const byText = QUIZ_QUESTIONS.find((x) => x.question === q.text
      && q.options.includes(x.correct)
      && q.options.every((o) => o === x.correct || x.wrong.includes(o)));
    if (byText) {
      st.quiz_secret = { question_id: byText.id,
        correct_index: q.options.indexOf(byText.correct) };
      q.category = byText.category; q.difficulty = byText.difficulty;
      // Kaputte/Zukunfts-Zeiten ehrlich verankern statt Neustart:
      // Zukunfts-Start setzte den Timer sonst bei jedem Poll zurueck.
      if (!Number.isFinite(st.question_started_at)
        || st.question_started_at > Date.now()) {
        st.question_started_at = quizRepairAnchor(st);
        st.deadline_at = st.question_started_at + QUIZ.time_limit_ms;
      } else if (!Number.isFinite(st.deadline_at)
        || st.deadline_at <= st.question_started_at) {
        st.deadline_at = st.question_started_at + QUIZ.time_limit_ms;
      }
    }
  }
  // Snapshot 80: Frage muss echt aus dem Server-Pool sein (Text,
  // Optionen und richtige Antwort) - Altbestand mit Fake-Frage/
  // Fake-Antwort oder MB-Optionen startet ehrlich neu.
  const poolQ = st.quiz_secret
    ? QUIZ_QUESTIONS.find((x) => x.id === st.quiz_secret.question_id) : null;
  const valid = q && typeof q.text === 'string' && q.text
    && Array.isArray(q.options) && q.options.length === QUIZ.options
    && q.options.every((o) => typeof o === 'string' && o)
    && new Set(q.options).size === QUIZ.options
    && st.quiz_secret
    && Number.isInteger(st.quiz_secret.correct_index)
    && st.quiz_secret.correct_index >= 0
    && st.quiz_secret.correct_index < QUIZ.options
    && poolQ && q.text === poolQ.question
    && q.options[st.quiz_secret.correct_index] === poolQ.correct
    && q.options.every((o) => o === poolQ.correct || poolQ.wrong.includes(o))
    && Number.isFinite(st.question_started_at)
    && Number.isFinite(st.deadline_at)
    && st.deadline_at > st.question_started_at;
  if (!valid) { // kaputter Altbestand: frisch, keine Fake-Antwort
    // Snapshot 85: deterministisch + Zeitanker (s. oben).
    quizStartGame(st, quizRepairAnchor(st), quizRepairMaterial(st));
    st.message = '❓ Quiz wurde neu gestartet – ' + st.message;
    return;
  }
  // Snapshot 69 (KI4): kaputtes Zeitfenster (Deadline in einem Jahr,
  // Start in der Zukunft) hing/verschenkte Tempo-Punkte - ehrlich
  // auf das echte 20s-Fenster kappen, abgelaufen bleibt abgelaufen.
  // Snapshot 85: Zukunfts-Start verankern statt auf jetzt kappen
  // (Kappe auf jetzt setzte den Timer bei jedem Poll zurueck).
  if (st.question_started_at > Date.now()) {
    st.question_started_at = quizRepairAnchor(st);
    st.deadline_at = st.question_started_at + QUIZ.time_limit_ms;
  }
  st.deadline_at = Math.min(st.deadline_at,
    st.question_started_at + QUIZ.time_limit_ms);
  st.reveal_until = null; // Snapshot 79: keine Aufloesung in der Fragephase
  st.phase = 'question';
  // Snapshot 70 (KI4): History darf keine Aufloesung der laufenden
  // (oder einer spaeteren) Runde enthalten - Altbestand mit
  // round >= aktueller Runde verriet sonst in der View die
  // richtige Antwort der laufenden Frage.
  // Snapshot 118: auch keine Vorrunden-Aufloesung derselben
  // Frage (Altbestand/gefaelscht) - sie verriete die richtige
  // Antwort der laufenden Frage in der View-History.
  st.history = st.history.filter((h) => h.round < st.round
    && h.question !== q.text);
  st.question = { text: q.text, question: q.text,
    category: typeof q.category === 'string' ? q.category.slice(0, 40) : 'Allgemein',
    difficulty: ['leicht', 'mittel', 'schwer'].includes(q.difficulty)
      ? q.difficulty : 'mittel',
    options: [...q.options], round: st.round,
    total_rounds: QUIZ.rounds };
  st.last_reveal = null;
  const answers = seatMap();
  for (const p of st.players) {
    const a = st.quiz_answers?.[p.seat];
    if (a && Number.isInteger(a.choice) && a.choice >= 0
      && a.choice < QUIZ.options) {
      answers[p.seat] = { choice: a.choice,
        elapsed_ms: Math.max(0, Math.min(QUIZ.time_limit_ms,
          Number.isInteger(a.elapsed_ms) ? a.elapsed_ms : 0)),
        answered_at: Number.isFinite(a.answered_at) ? a.answered_at : null };
    }
  }
  st.quiz_answers = answers;
  // Bot-Plaene nur fuer aktive KI-Sitze ohne Antwort: Uebernimmt
  // ein Mensch den Platz, faellt der Plan weg (er antwortet selbst,
  // Punkte/Antwort des Sitzes bleiben). Umgekehrt plant der Bot neu.
  const plans = seatMap();
  for (const p of st.players) {
    const plan = st.quiz_bot_plan?.[p.seat];
    if (p.is_ai && !p.left && !answers[p.seat] && plan
      && Number.isInteger(plan.choice) && plan.choice >= 0
      && plan.choice < QUIZ.options && Number.isFinite(plan.due_at)) {
      // Snapshot 70 (KI4): Plan nie nach der Deadline faellig
      // (Altbestand: Bot antwortete sonst nie und verlor kampflos).
      const dueAt = Math.min(plan.due_at, st.deadline_at);
      plans[p.seat] = { choice: plan.choice, knows: !!plan.knows,
        due_at: dueAt,
        delay_ms: Math.max(0, Math.min(QUIZ.time_limit_ms,
          Number.isFinite(plan.delay_ms) ? plan.delay_ms
            : dueAt - st.question_started_at)) };
    }
  }
  st.quiz_bot_plan = plans;
  quizSync(st);
}

// Letzte Wuerfe je Sitz bereinigen (Mensch + Kniffel); Namen immer
// frisch vom Sitz (Bot-Platz-Uebernahme zeigt den neuen Namen).
function normalizeLastRolls(st) {
  const raw = st.last_rolls && typeof st.last_rolls === 'object' ? st.last_rolls : {};
  const out = seatMap();
  for (const p of st.players) {
    const e = raw[p.seat];
    if (!e || typeof e !== 'object') continue;
    if (isLudo(st) && Number.isInteger(e.value) && e.value >= 1 && e.value <= 6) {
      out[p.seat] = { seat: p.seat, name: playerName(p),
        is_ai: !!p.is_ai, is_bot: !!p.is_ai, bot_label: botLabel(p), // 119
        value: e.value, dice: e.value,
        // Snapshot 127 (KI4): Versuche/Runde gekappt wie sonst.
        roll_tries: Number.isInteger(e.roll_tries)
          ? Math.max(0, Math.min(2, e.roll_tries)) : null,
        round: Number.isInteger(e.round)
          ? Math.max(1, Math.min(10000000, e.round)) : null };
    } else if (isKniffel(st) && Array.isArray(e.dice) && e.dice.length === KNIFFEL.dice
      && e.dice.every((d) => Number.isInteger(d) && d >= 1 && d <= 6)) {
      out[p.seat] = { seat: p.seat, name: playerName(p),
        is_ai: !!p.is_ai, is_bot: !!p.is_ai, bot_label: botLabel(p), // 119
        dice: [...e.dice],
        held: [0, 1, 2, 3, 4].map((i) => !!(Array.isArray(e.held) && e.held[i])),
        roll_number: Number.isInteger(e.roll_number) ? Math.max(1, Math.min(3, e.roll_number)) : null,
        round: Number.isInteger(e.round)
          ? Math.max(1, Math.min(10000000, e.round)) : null };
    }
  }
  // Altbestand Mensch ohne last_rolls: In der Zug-Phase hat der
  // Spieler am Zug den aktuellen Wuerfel sicher selbst geworfen.
  if (isLudo(st) && !Object.keys(out).length && st.phase === 'move'
    && Number.isInteger(st.dice) && st.players[st.turn]) {
    const p = st.players[st.turn];
    out[p.seat] = { seat: p.seat, name: playerName(p),
      is_ai: !!p.is_ai, is_bot: !!p.is_ai, bot_label: botLabel(p), // 119
      value: st.dice, dice: st.dice,
      roll_tries: st.roll_tries ?? null, round: st.round || 1 };
  }
  st.last_rolls = out;
  const lr = st.last_roll;
  st.last_roll = lr && out[String(lr.seat)] && JSON.stringify(out[String(lr.seat)].dice) === JSON.stringify(lr.dice)
    ? out[String(lr.seat)] : (Object.values(out).length === 1 ? Object.values(out)[0] : null);
}
// View-Form: eigener Wuerfel je Spieler, in Sitz-Reihenfolge.
export function diceByPlayer(st) {
  if (!isLudo(st) && !isKniffel(st)) return [];
  // Snapshot 74 (KI4): Direktaufruf mit kaputtem State warf
  // (players kein Array/null-Sitz, last_rolls-Wuerfel kein Array).
  // Snapshot 127 (KI4): Junk-Werte kamen trotzdem durch (Mensch
  // value 99, Kniffel [1,2,3,4,99], roll_tries "x") - je Sitz
  // genau ein echter Wuerfel 1..6 (Kniffel fuenf), sonst null.
  const players = (Array.isArray(st.players) ? st.players : [])
    .slice(0, 4);
  const die = (v) => (Number.isInteger(v) && v >= 1 && v <= 6
    ? v : null);
  const capped = (v, lo, hi) => (Number.isInteger(v)
    ? Math.max(lo, Math.min(hi, v)) : null);
  return players.map((p, i) => {
    let seat = null, clean = null;
    try {
      seat = p && typeof p === 'object'
        ? cleanSeatId(p.seat) : null;
      clean = gamePlayer(p, i); // Name/Bot-Flag ehrlich lesen
    } catch { seat = null; clean = null; }
    let e = null;
    try {
      const rolls = st.last_rolls && typeof st.last_rolls === 'object'
        ? st.last_rolls : null;
      const raw = seat != null && rolls
        && Object.prototype.hasOwnProperty.call(rolls, seat)
        ? rolls[seat] : null;
      e = raw && typeof raw === 'object' && !Array.isArray(raw)
        ? raw : null;
    } catch { e = null; }
    const value = isLudo(st) ? die(e?.value) : null;
    const dice = isKniffel(st)
      ? (Array.isArray(e?.dice) && e.dice.length === KNIFFEL.dice
          && e.dice.every((d) => die(d) !== null)
          ? [...e.dice] : null)
      : value;
    return { seat, name: clean ? playerName(clean) : 'Spieler',
      is_ai: !!clean?.is_ai, is_bot: !!clean?.is_ai,
      bot_label: botLabel(clean), // Snapshot 119
      is_test_bot: !!clean?.is_test_bot,
      is_turn: st.turn === i && !st.game_over,
      value, dice,
      held: isKniffel(st) && dice
        ? (Array.isArray(e?.held) && e.held.length === KNIFFEL.dice
            ? e.held.map((h) => strictFlag(h))
            : [false, false, false, false, false]) : null,
      roll_number: isKniffel(st) && dice
        ? capped(e?.roll_number, 1, KNIFFEL.rolls_per_turn) : null,
      roll_tries: isLudo(st) && value !== null
        ? capped(e?.roll_tries, 0, 2) : null,
      round: (isLudo(st) ? value !== null : !!dice)
        ? capped(e?.round, 1, 10000000) : null };
  });
}

// Snapshot 126 (KI3): Leer-/Disabled-Ersatzzustand vollstaendig
// und idempotent. Dem alten Fallback (null/Primitive/Array/
// werfende Getter, parseState-Fehler nur {players,scores})
// fehlten type/move_count/attempts/title/bot_last - gespeichert
// und erneut normalisiert kamen die Felder erst beim zweiten
// Poll dazu (nicht idempotent, DB-Schreib-Churn wie Snapshot
// 108). Nicht-Plain-Wurzeln (Date/Map/Set/RegExp/Number/
// TypedArray/Klassen) galten als Zustand und wurden mutiert
// zurueckgegeben: JSON.stringify(Date/Number) liefert nur
// einen String/eine Zahl, der gespeicherte "Zustand" war beim
// naechsten Lesen ein anderer (leer/disabled). Echte Zustaende
// kommen immer als Plain-Objekt aus JSON/DB.
const emptyDisabledState = () => ({ players: [], scores: seatMap(),
  game_over: true, disabled: true, winner_seat: null, draw: false,
  tied_seats: [], round: 1, message: GAME_REBUILDING_MESSAGE,
  type: null, move_count: 0, attempts: 0, title: 'Spiel',
  bot_last: seatMap() });
// Altbestand normalisieren (idempotent): Sitz-IDs, kaputte Ludo-/
// Vier-gewinnt-Werte reparieren, entschiedene Spiele ehrlich beenden.
export function normalizeState(st) {
  // Snapshot 83 (KI4): Werfende Getter/Proxies im State (Direkt-
  // aufruf, aus JSON/DB unmoeglich) liessen jeden Export werfen -
  // ehrlich leerer End-Zustand wie bei parseState statt Crash.
  try { return normalizeStateInner(st); } catch {
    return emptyDisabledState(); // Snapshot 126: s. oben
  }
}
function normalizeStateInner(st) {
  // Snapshot 70 (KI4): null/Primitive/Arrays sind kein Zustand.
  // Aufrufer muessen den Rueckgabewert uebernehmen (alle Exporte
  // unten tun das), sonst warfen gameView/gamePlay/runBots.
  // Snapshot 126 (KI3): Nicht-Plain-Wurzeln ebenso (s. oben).
  if (!st || typeof st !== 'object' || Array.isArray(st)
    || (Object.getPrototypeOf(st) !== Object.prototype
      && Object.getPrototypeOf(st) !== null)) {
    return emptyDisabledState();
  }
  // Snapshot 78 (KI4): Sparse-Arrays (Loecher, z. B. players[1]
  // geloescht) liessen Array.map Sitze ueberspringen - danach warf
  // jeder Export an p.seat. Zyklen warfen in der View (JSON-Kopie).
  // Beides ehrlich zu null verdichten, mit Knoten-/Tiefen-Kappe
  // gegen kaputte Riesen-Strukturen (echte Spielstaende sind klein).
  {
    const path = new WeakSet(); let nodes = 0;
    // Snapshot 124 (KI4): Deep-Junk ehrlich zu null statt den
    // ganzen Zustand zu verlieren. Symbol/BigInt/Funktion in
    // irgendeinem Feld (scores, winner_seat, turn, last_move,
    // last_roll ...) liess Coercionen (Number/String/Property-
    // Zugriff) werfen - Normalize gab dann leer/disabled zurueck,
    // obwohl nur ein Feld kaputt war; BigInt ueberlebte sonst bis
    // zum JSON-Speichern. Eigenes toString/valueOf (JSON:
    // {toString:0}) wirft bei jeder Coercion und steht in keinem
    // echten Spielstand - weg damit. Nicht-Plain-Objekte (Date/
    // Map/Klassen) und zu tiefe/grosse Teilbaeume werden null,
    // werfende Getter je Feld null statt Gesamtverlust.
    const plain = (o) => {
      const proto = Object.getPrototypeOf(o);
      return proto === Object.prototype || proto === null;
    };
    const setKey = (obj, k, v) => {
      // defineProperty statt Zuweisung: '__proto__' setzte sonst
      // den Prototyp, ein werfender Getter ohne Setter liess die
      // Zuweisung selbst werfen (Snapshot 124).
      Object.defineProperty(obj, k, { value: v, writable: true,
        enumerable: true, configurable: true });
    };
    const junkLeaf = (v) => v === undefined
      || typeof v === 'symbol' || typeof v === 'bigint'
      || typeof v === 'function';
    const walk = (obj, depth, root = false) => { // false = Teilbaum ersetzen
      if (depth > 12 || nodes > 50000 || path.has(obj)) return false;
      if (!root && !Array.isArray(obj) && !plain(obj)) return false;
      path.add(obj); nodes++;
      try {
        if (Array.isArray(obj)) {
          if (obj.length > 20000) obj.length = 20000;
          for (let i = 0; i < obj.length; i++) {
            let v;
            try { v = i in obj ? obj[i] : null; } catch { v = null; }
            if (junkLeaf(v)) setKey(obj, i, null);
            else if (v && typeof v === 'object'
              && !walk(v, depth + 1)) setKey(obj, i, null);
          }
        } else {
          for (const k of Object.keys(obj)) {
            if (k === 'toString' || k === 'valueOf'
              || k === 'toPrimitive') { delete obj[k]; continue; }
            let v;
            try { v = obj[k]; } catch { setKey(obj, k, null); continue; }
            if (junkLeaf(v)) setKey(obj, k, null);
            else if (v && typeof v === 'object'
              && !walk(v, depth + 1)) setKey(obj, k, null);
          }
        }
      } catch { path.delete(obj); return false; }
      path.delete(obj); // geteilte Referenzen (last_roll) sind keine Zyklen
      return true;
    };
    walk(st, 0, true);
  }
  // Snapshot 64 (KI9): kaputter Altbestand darf nie werfen/haengen.
  // Nicht-Objekt-Sitze sind verloren (left), doppelte Sitz-IDs werden
  // vereindeutigt (sonst kollidieren Haende/Punkte/Antworten und das
  // Spiel laeuft endlos bzw. Punkte explodieren), scores nur Objekt.
  // Snapshot 69 (KI4): Spieler-Objekte auf die bekannten Felder
  // begrenzen - Extra-Felder aus Altbestand (z. B. hand/api_token an
  // einem Spieler) standen sonst roh in jeder View. Leerer Sitz
  // wird ersetzt (Zuschauer-Sitz '' darf niemandem gehoeren).
  // Snapshot 80: Spielerliste kappen (Spiele max. 4, Lobby klein) -
  // 20k Alt-Sitze machten eine 10-MB-View.
  st.players = (Array.isArray(st.players) ? st.players.slice(0, 64) : []).map((p, i) => {
    if (!p || typeof p !== 'object' || Array.isArray(p)) {
      return { seat: `seat-${i}`, user_id: null, username: null,
        display_name: null, is_ai: false, is_bot: false, is_test_bot: false, left: true };
    }
    // Snapshot 93 (KI4): Namen/IDs wie gamePlayer bereinigen
    // (Steuer-/Bidi-Zeichen raus, user_id nur positiv-ganzzahlig,
    // Sitz-Objekte werden nicht mehr '[object Object]').
    const isAi = strictFlag(p.is_ai); // Snapshot 116: 'false' ist kein Bot
    const userId = isAi ? null : validUserId(p.user_id);
    // Snapshot 125 (KI9): s. cleanHumanName (Bot-Label-Spoof).
    const isTestBot = !isAi && userId != null
      && testBotFlag(p.is_test_bot);
    const clean = {
      seat: cleanSeatId(p.seat)
        || (userId != null ? String(userId) : `seat-${i}`),
      // Snapshot 73 (KI4): Bot ist nie ein Mensch - auch Altbestand
      // mit user_id/username am KI-Sitz wird hier ehrlich genullt
      // (gamePlayer tat das schon, normalizeState nicht).
      user_id: userId,
      username: isAi ? null
        : cleanHumanName(cleanPlayerName(p.username), isTestBot),
      // Snapshot 114: Bot-Name nur aus BOT_NAMES (s. gamePlayer),
      // Vergabe unten nach Bot-Reihenfolge (Tim/Lisa/...).
      display_name: isAi
        ? (BOT_NAMES.includes(cleanPlayerName(p.display_name))
          ? cleanPlayerName(p.display_name)
          : BOT_NAMES.includes(cleanPlayerName(p.name))
            ? cleanPlayerName(p.name) : null)
        : cleanHumanName(cleanPlayerName(p.display_name), isTestBot)
          || cleanHumanName(cleanPlayerName(p.name), isTestBot),
      is_ai: isAi,
      is_bot: isAi, // Snapshot 114
      is_test_bot: isTestBot,
    };
    if (strictFlag(p.left)) clean.left = true; // Snapshot 116
    const color = cleanPlayerName(p.color, 20);
    if (color) clean.color = color;
    const symbol = cleanPlayerName(p.symbol, 4);
    if (symbol) clean.symbol = symbol;
    return clean;
  });
  const seenSeats = new Set();
  st.players.forEach((p) => {
    if (seenSeats.has(p.seat)) {
      let n = 2;
      while (seenSeats.has(`${p.seat}#${n}`)) n++;
      p.seat = `${p.seat}#${n}`;
    }
    seenSeats.add(p.seat);
  });
  // Snapshot 78 (KI4): Bot Tim/Lisa Standard - unbenannte Bots
  // bekommen den ersten freien Bot-Namen in Bot-Reihenfolge (vorher
  // Bot Max, wenn zwei Menschen vor ihm sassen), doppelte Bot-Namen
  // aus Altbestand werden vereindeutigt (zwei Bot Tim verwirrten
  // Uebernahme/Anzeige). Eigene Bot-Namen bleiben, wenn einmalig.
  {
    // Snapshot 105 (KI4): Auch gegen Menschen-Namen vereindeutigen
    // - ein Mensch namens "Bot Tim" plus KI Bot Tim standen doppelt
    // in Anzeige/Ranking (Uebernahme-Ziel unklar). Der Mensch
    // behaelt seinen Namen, der Bot weicht auf den naechsten aus.
    // Snapshot 125 (KI9): auch "bot tim"/Username-Spoofs zaehlen
    // als belegter Bot-Name, der Bot weicht dann aus.
    const usedBotNames = new Set();
    for (const p of st.players) {
      if (p.is_ai) continue;
      if (p.display_name) usedBotNames.add(p.display_name);
      const canon = canonicalBotName(p.display_name)
        || canonicalBotName(p.username);
      if (canon) usedBotNames.add(canon);
    }
    for (const p of st.players) {
      if (!p.is_ai) continue;
      if (!p.display_name || usedBotNames.has(p.display_name)) {
        p.display_name = BOT_NAMES.find((n) => !usedBotNames.has(n)) || 'Bot Tim';
      }
      usedBotNames.add(p.display_name);
    }
  }
  // Snapshot 96 (KI4): Derselbe Mensch darf nie zwei Sitze haben
  // (gleiche user_id, auch 5 vs '5') - sonst spielt er gegen sich
  // selbst und farmt Sieger-Awards (takeoverSeat verbot das schon,
  // gameInit/Altbestand nicht). Der zweite Sitz ist ehrlich
  // gegangen; gameInit filtert ihn raus, laufende Spiele enden
  // ggf. per Leave-Regel ohne Award. Bots (user_id null) nie.
  {
    const seenUsers = new Set();
    for (const p of st.players) {
      if (p.is_ai || p.user_id == null) continue;
      const key = String(p.user_id);
      if (seenUsers.has(key)) p.left = true;
      else seenUsers.add(key);
    }
  }
  if (st.winner_seat === undefined) st.winner_seat = st.winner_id != null ? String(st.winner_id) : null;
  delete st.winner_id;
  st.scores = seatMap(st.scores);
  // Snapshot 68 (KI4): Punkte nie NaN/negativ aus Altbestand
  // (Ranking/Host-Ende/Awards rechnen sonst mit NaN weiter).
  // Snapshot 69: plus Deckel - kein Spiel vergibt je 1 Mio. Punkte.
  for (const p of st.players) {
    // Snapshot 124 (KI4): strikt lesen - Number([999999])/
    // Number(true)/Number({valueOf}) minteten Punkte aus Junk.
    const rawScore = st.scores[p.seat];
    const v = typeof rawScore === 'number' ? rawScore
      : (typeof rawScore === 'string' && /^\d+$/.test(rawScore.trim())
        ? Number(rawScore.trim()) : NaN);
    // Snapshot 79 (KI4): Punkte sind immer ganze Zahlen.
    st.scores[p.seat] = Number.isFinite(v) && v > 0
      ? Math.min(Math.floor(v), 1000000) : 0;
  }
  // Snapshot 124: Kappe 99999 liess die Runde in sehr langen
  // Partien zurueckspringen (nextTurn zaehlt darueber hinaus).
  st.round = Number.isInteger(st.round) && st.round >= 1 ? Math.min(st.round, 10000000) : 1;
  // Snapshot 79 (KI4): Whitelist-Skalare der View duerfen keine
  // Alt-Objekte sein (type/move_count/attempts als {extra:...}
  // standen roh in der Zuschauer-View).
  st.type = typeof st.type === 'string' ? st.type.slice(0, 40) : null;
  // Snapshot 124: Kappen wie round (s. oben) - Event-IDs aus
  // move_count duerfen sich nicht wiederholen.
  st.move_count = Number.isInteger(st.move_count) && st.move_count >= 0
    ? Math.min(st.move_count, 10000000) : 0;
  st.attempts = Number.isInteger(st.attempts) && st.attempts >= 0
    ? Math.min(st.attempts, 10000000) : 0;
  st.game_over = strictFlag(st.game_over); // Snapshot 116
  if ('closed' in st) st.closed = strictFlag(st.closed);
  st.title = typeof st.title === 'string' && st.title ? st.title.slice(0, 80) : (isActive(st) ? GAMES[st.type].title : 'Spiel');
  // Snapshot 68 (KI4): kaputtes tied_seats/message aus Altbestand
  // darf View/gamePlay nicht werfen lassen (Spread auf Objekt).
  st.tied_seats = Array.isArray(st.tied_seats)
    ? [...new Set(st.tied_seats.filter((x) => typeof x === 'string'))].slice(0, 64) : []; // Snapshot 80: keine Duplikat-Flut
  // Snapshot 93 (KI4): Meldung ohne Steuer-/Bidi-Zeichen
  // (Altbestand konnte damit die Anzeige umdrehen/spoofen).
  st.message = typeof st.message === 'string'
    ? st.message.replace(/[\u0000-\u001f\u007f-\u009f\u200b\u200e\u200f\u202a-\u202e\u2060-\u2064\u2066-\u2069\ufeff]/g, ' ')
      .slice(0, 500) : '';
  // Snapshot 98 (KI4): Idempotenz-Marker nur echt (Sitz + ID-Format
  // + kurzer Fingerabdruck), sonst weg - Altbestand darf damit
  // keine Zuege blockieren und die View sieht ihn nie (SECRET_KEYS).
  {
    const rawIds = st.last_move_ids && typeof st.last_move_ids === 'object'
      && !Array.isArray(st.last_move_ids) ? st.last_move_ids : {};
    const cleanIds = seatMap();
    const cleanEntry = (e) => (e && typeof e === 'object'
      && typeof e.id === 'string' && /^[A-Za-z0-9._:-]{1,64}$/.test(e.id)
      && typeof e.fingerprint === 'string' && e.fingerprint.length <= 1024
      ? { id: e.id, fingerprint: e.fingerprint } : null);
    for (const p of st.players) {
      const e = rawIds[p.seat];
      const head = cleanEntry(e);
      if (!head) continue;
      // Snapshot 102 (KI4): Historie der letzten 32 move_ids je
      // Sitz (aelteste zuerst, Kopf = neuester Eintrag). Alt-
      // Marker ohne Historie (Snapshot <=101) bleiben gueltig und
      // werden als Ein-Eintrag-Historie gelesen; Muell/Duplikate
      // in der Historie fallen raus, Kappe hart 32.
      const seen = new Set(); const history = [];
      const rawHistory = Array.isArray(e.history) ? e.history.slice(-64) : [];
      for (const item of [...rawHistory, head]) {
        const entry = cleanEntry(item);
        if (!entry || seen.has(entry.id)) continue;
        seen.add(entry.id); history.push(entry);
      }
      const capped = history.slice(-32);
      const last = capped[capped.length - 1];
      cleanIds[p.seat] = { id: last.id, fingerprint: last.fingerprint,
        history: capped };
    }
    if (Object.keys(cleanIds).length) st.last_move_ids = cleanIds;
    else delete st.last_move_ids;
  }
  st.disabled = !isActive(st);
  // Snapshot 71 (KI4): Lobby/Warteraum erkennen und erhalten.
  // Vorher erfand die Bereinigung unten Brett/Figuren/Block und
  // setzte phase roll/drop/place/play - ein Lobby-Zustand (Live:
  // nur players/message, kein phase) wurde nach View/Leave-
  // Speichern spielbar, Bots/Menschen konnten vor dem Start
  // ziehen. Lobby = phase waiting/lobby oder (ohne phase) noch
  // keine Start-Marker des Spiels. Gestartete Spiele haben ihre
  // Marker immer (gameInit), Altbestand ohne phase aber mit
  // Brett/Hand/Deck bleibt spielbar. Phase wird unten vor dem
  // Leave-Block wieder auf 'waiting' gesetzt.
  const hasCards = (obj) => !!obj && typeof obj === 'object'
    && Object.values(obj).some((v) => Array.isArray(v) && v.length > 0);
  const startedMarker = isLudo(st) ? hasCards(st.tokens) || st.dice != null
    : isVier(st) || isTtt(st) ? Array.isArray(st.board)
    : isKniffel(st) ? !!st.sheets && typeof st.sheets === 'object'
        && Object.keys(st.sheets).length > 0
    : isMau(st) ? (Array.isArray(st.discard_pile) && st.discard_pile.length > 0)
        || hasCards(st.hands)
    : isDomino(st) ? (Array.isArray(st.chain) && st.chain.length > 0)
        || hasCards(st.hands)
        || (Array.isArray(st.boneyard) && st.boneyard.length > 0)
    : isMemory(st) ? Array.isArray(st.memory_cards)
        || (Array.isArray(st.matched_pairs) && st.matched_pairs.length > 0)
        || st.move_count > 0
    : isQuiz(st) ? !!st.question || !!st.quiz_secret
        || (Array.isArray(st.history) && st.history.length > 0)
    : false;
  const isLobby = isActive(st) && !st.game_over
    && (st.phase === 'waiting' || st.phase === 'lobby'
      || (st.phase == null && !startedMarker));
  // Snapshot 121 (KI4): Zug-Spieler (oder Domino-Eroeffner vor
  // dem ersten Stein) ist gegangen - die Bereinigung unten gibt
  // den Zug korrekt weiter, liess aber die alte Nachricht stehen
  // ("<Gegangener> beginnt", obwohl der Naechste am Zug ist).
  // Nur merken; am Ende wird eine unveraendert stale Nachricht
  // ersetzt, echte neue Nachrichten (Sieg/Fehlversuch/...) bleiben.
  const leftTurnMessage = isActive(st) && !isLobby && !st.game_over
    && !isQuiz(st) && st.players.length >= 2
    && st.players.filter((p) => !p.left).length >= 2
    && (st.players[st.turn]?.left
      || (isDomino(st) && !(Array.isArray(st.chain) && st.chain.length)
        && st.players.some((p) => p.left
          && p.seat === String(st.opening_seat))))
    ? st.message : null;
  if (isLudo(st)) {
    st.tokens = seatMap(st.tokens);
    for (const p of st.players) {
      const list = Array.isArray(st.tokens[p.seat]) ? st.tokens[p.seat] : [];
      st.tokens[p.seat] = [0, 1, 2, 3].map((t) => {
        // Snapshot 88 (KI4): strikt lesen - Number(null/'') war 0
        // (Fake-Figur auf dem Safe-Startfeld), Number(true) war 1.
        // Nur echte Integer und reine Ziffern-Strings aus Altbestand
        // zaehlen, alles andere geht ehrlich zurueck ins Haus.
        const raw = list[t];
        const v = Number.isInteger(raw) ? raw
          : (typeof raw === 'string' && /^-?\d+$/.test(raw.trim())
            ? Number(raw.trim()) : null);
        return v !== null && v >= LUDO.house && v <= LUDO.goalEnd
          ? v : LUDO.house;
      });
    }
    // Snapshot 88 (KI4): Unmoegliche Stapel aus Altbestand reparieren.
    // Legal sind eigene Stapel nur im Haus und auf Start-/Safe-
    // Feldern; eigene Doppelte auf Nicht-Safe/Ziel kann es im
    // echten Spiel nie geben (Stapel-Verbot) - [43,43,43,43]
    // erfand unten sogar einen Sieger. Deterministisch +
    // idempotent (Poll-stabil, View speichert nicht): eigene
    // Ueberschuss-Figuren gehen zurueck ins Haus. Gegner gemeinsam
    // auf einem Nicht-Safe-Feld bleiben stehen: das ist der
    // Mehrfach-Schlagen-Fall (alle fliegen beim naechsten Zug).
    for (const [pi, p] of st.players.entries()) {
      const seen = new Set();
      st.tokens[p.seat] = st.tokens[p.seat].map((pos) => {
        if (pos === LUDO.house
          || ludoIsSafeField(ludoAbsolute(pi, pos))) return pos;
        if (seen.has(pos)) return LUDO.house;
        seen.add(pos);
        return pos;
      });
    }
    st.turn = Number.isInteger(st.turn) && st.turn >= 0 && st.turn < st.players.length ? st.turn : 0;
    if (!st.game_over && st.players[st.turn]?.left && st.players.some((p) => !p.left)) {
      let nxt = st.turn;
      do { nxt = (nxt + 1) % st.players.length; } while (st.players[nxt].left);
      st.turn = nxt; st.phase = 'roll'; st.dice = null; st.roll_tries = 0;
    }
    st.dice = Number.isInteger(st.dice) && st.dice >= 1 && st.dice <= 6 ? st.dice : null;
    st.roll_tries = Number.isInteger(st.roll_tries) ? Math.max(0, Math.min(2, st.roll_tries)) : 0;
    // Hats-Korrektur Snapshot 69 (KI4): Ein offener Zug (gewuerfelt,
    // Figur noch nicht gezogen) darf nie durch Wuerfeln uebersprungen
    // werden. Vorher machte jede Phase != 'move' daraus 'roll' -
    // Altbestand mit phase='roll' + dice/movable liess den Spieler
    // (oder schon den Naechsten) vorzeitig neu wuerfeln, der offene
    // Zug war weg. Umgekehrt hing phase='move' ohne ziehbare Figur
    // fuer immer. Jetzt: offener Zug bleibt 'move', bis er gezogen
    // ist; ein Wurf ohne ziehbare Figur wird serverseitig beendet
    // (6/Haus-Versuch = gleicher Spieler, sonst Naechster).
    const storedMovable = Array.isArray(st.movable)
      ? st.movable.filter((t) => Number.isInteger(t) && t >= 0 && t < LUDO.tokens) : [];
    if (st.game_over) {
      st.phase = 'ended'; st.movable = [];
    } else if (st.dice && (st.phase === 'move' || storedMovable.length)) {
      const computed = st.players[st.turn] ? ludoMovable(st, st.turn, st.dice) : [];
      if (computed.length) {
        st.phase = 'move'; st.movable = computed; // Zug noch offen
      } else {
        const me = st.players[st.turn];
        const tokens = me ? st.tokens[me.seat] : [];
        const noTrack = tokens.every((x) => x < 0 || x >= LUDO.goalStart);
        st.phase = 'roll'; st.movable = [];
        if (st.dice === 6) {
          st.roll_tries = 0;
          st.turn_deadline_seat = null; // Snapshot 106: Extra-Wurf = neues 10-s-Fenster
          st.message = `🎲 6 – keine Figur kann ziehen, ${playerName(me)} würfelt nochmal`;
        } else if (noTrack && st.roll_tries < 2) {
          st.roll_tries++;
          st.message = `🎲 ${st.dice} – keine 6, Versuch ${st.roll_tries + 1} von 3 für ${playerName(me)}`;
        } else {
          st.message = `🎲 ${st.dice} – keine Figur kann ziehen, nächster Spieler`;
          if (st.players.length >= 2) nextTurn(st);
          st.turn_deadline_seat = null; // Snapshot 106: neuer Spieler, neues Fenster
        }
      }
    } else {
      st.phase = 'roll'; st.movable = [];
    }
    if (!st.game_over) {
      const winner = st.players.find((p) => !p.left && st.tokens[p.seat].every((x) => x >= LUDO.goalStart));
      if (winner && st.players.length >= 2) {
        st.winner_seat = winner.seat; st.game_over = true; st.phase = 'ended'; st.movable = [];
        st.message = `🏆 ${playerName(winner)} gewinnt Mensch ärgere dich nicht!`;
      }
    }
    ludoNormalizeAnimation(st, isLobby); // Snapshot 107
    // Snapshot 85: last_move (Animations-Vertrag) nur echte Werte
    // aus Altbestand, Absolute frisch aus Sitz+Position abgeleitet.
    // Snapshot 90 (KI4): Altbestand konnte Captures auf Safe-/
    // Startfeldern behaupten (Frontend animierte einen Wurf, der
    // nie stattfand), dieselbe Figur doppelt/als eigene Figur
    // listen und einen laengst ueberholten Zug zeigen. Vertrag:
    // Figur steht noch auf 'to', Wuerfel passt zu from->to,
    // captured_tokens nur bei Nicht-Safe-Ziel, fremde Figuren,
    // die wirklich von to_absolute ins eigene Haus gingen
    // (stehen jetzt im Haus), jede hoechstens einmal; dazu
    // captured = Anzahl als fester Zaehler neben der Liste.
    {
      const lm = st.last_move;
      const idx = lm ? st.players.findIndex((x) => x.seat === String(lm.seat)) : -1;
      const posOk = (v) => Number.isInteger(v) && v >= -1 && v <= LUDO.goalEnd;
      const tokenOk = (v) => Number.isInteger(v) && v >= 0 && v < LUDO.tokens;
      const diceVal = lm && Number.isInteger(lm.dice)
        && lm.dice >= 1 && lm.dice <= 6 ? lm.dice : null;
      // Snapshot 106: Blitz-Strafe ohne Figurenzug (Timeout, nur
      // Pflichtwurf waere moeglich gewesen): token = Straf-Figur,
      // from = Laufstrecke, to = Haus, dice = verpasster Wurf.
      const penaltyOnly = !!(lm?.penalty && lm.to === LUDO.house
        && tokenOk(lm.token) && Number.isInteger(lm.from)
        && lm.from >= 0 && lm.from < LUDO.track && diceVal !== null
        && lm.penalty.token === lm.token && lm.penalty.from === lm.from);
      const diceOk = lm && (lm.dice == null || (diceVal !== null
        && (penaltyOnly
          ? lm.from + diceVal < LUDO.track
            && !ludoIsSafeField(ludoAbsolute(idx, lm.from + diceVal))
          : lm.from === LUDO.house
            ? lm.to === 0 && diceVal === 6
            : lm.to - lm.from === diceVal)));
      const moveOk = idx >= 0 && tokenOk(lm.token)
        && posOk(lm.from) && posOk(lm.to) && diceOk
        && (penaltyOnly
          ? st.tokens[st.players[idx].seat]?.[lm.token] === LUDO.house
          : lm.to > lm.from && lm.to - Math.max(lm.from, 0) <= 6
            && (lm.from !== LUDO.house || lm.to === 0)
            && st.tokens[st.players[idx].seat]?.[lm.token] === lm.to);
      if (moveOk) {
        const seatId = st.players[idx].seat;
        const toAbs = ludoAbsolute(idx, lm.to);
        const safe = ludoIsSafeField(toAbs);
        const seenCaptured = new Set();
        const capturedTokens = penaltyOnly || safe || toAbs === null ? []
          : (Array.isArray(lm.captured_tokens) ? lm.captured_tokens : [])
            .filter((c) => {
              if (!c || String(c.seat) === seatId
                // Snapshot 119: nur echte Sitze - ein tokens-
                // Fremd-Key (umbenannter Sitz) wird erst am
                // Normalize-Ende gekappt, sonst zeigte der
                // erste Poll einen Wurf gegen einen Geist-Sitz
                // und der zweite loeschte Event/Spruch wieder.
                || !st.players.some((p) => p.seat === String(c.seat))
                || !tokenOk(c.token)
                || c.from_absolute !== toAbs
                || st.tokens[String(c.seat)]?.[c.token] !== LUDO.house
                || seenCaptured.has(`${c.seat}:${c.token}`)) return false;
              seenCaptured.add(`${c.seat}:${c.token}`);
              return true;
            })
            .slice(0, 12)
            .map((c) => ({ seat: String(c.seat), token: c.token,
              from_absolute: toAbs }));
        // Snapshot 106: Verpasste Pflichtwuerfe/Blitz nur echt -
        // Wurf-Figur steht noch auf 'from' (Straf-Figur im Haus),
        // Ziel Nicht-Safe und Gegner steht noch dort. Gefaelschte
        // Blitz-Events aus Altbestand fallen raus, der Zug bleibt.
        const opponentsAt = (abs) => st.players.flatMap((p, pi) => {
          if (pi === idx || p.left) return [];
          return (st.tokens[p.seat] || []).flatMap((op, ot) =>
            op >= 0 && op < LUDO.track && ludoAbsolute(pi, op) === abs
              ? [{ seat: p.seat, token: ot, from_absolute: abs }] : []);
        });
        const rawMissed = Array.isArray(lm.missed_capture_moves)
          ? lm.missed_capture_moves : [];
        const missedMoves = [];
        const seenMissed = new Set();
        for (const m of rawMissed.slice(0, 4)) {
          if (!m || !tokenOk(m.token) || seenMissed.has(m.token)
            || !Number.isInteger(m.from) || m.from < 0
            || m.from >= LUDO.track || diceVal === null
            || m.to !== m.from + diceVal || m.to >= LUDO.track
            || ludoIsSafeField(ludoAbsolute(idx, m.to))) continue;
          const stands = st.tokens[seatId]?.[m.token] === m.from
            || (lm.penalty?.token === m.token
              && st.tokens[seatId]?.[m.token] === LUDO.house);
          const victims = opponentsAt(ludoAbsolute(idx, m.to));
          if (!stands || !victims.length) continue;
          seenMissed.add(m.token);
          missedMoves.push({ token: m.token, from: m.from, to: m.to,
            from_absolute: ludoAbsolute(idx, m.from),
            to_absolute: ludoAbsolute(idx, m.to),
            captured_tokens: victims });
        }
        let penalty = null;
        const rawPenalty = lm.penalty;
        if (rawPenalty && tokenOk(rawPenalty.token)
          && Number.isInteger(rawPenalty.from) && rawPenalty.from >= 0
          && rawPenalty.from < LUDO.track && diceVal !== null
          && st.tokens[seatId]?.[rawPenalty.token] === LUDO.house
          && (penaltyOnly || rawPenalty.token !== lm.token)
          && !capturedTokens.length) {
          const missedTo = rawPenalty.from + diceVal;
          const missedAbs = ludoAbsolute(idx, missedTo);
          const victims = missedTo < LUDO.track
            && !ludoIsSafeField(missedAbs) ? opponentsAt(missedAbs) : [];
          if (victims.length) {
            if (!missedMoves.some((m) => m.token === rawPenalty.token)) {
              missedMoves.push({ token: rawPenalty.token,
                from: rawPenalty.from, to: missedTo,
                from_absolute: ludoAbsolute(idx, rawPenalty.from),
                to_absolute: missedAbs, captured_tokens: victims });
            }
            penalty = { type: 'lightning_self_throw', kind: 'selfThrow',
              reason: lm.timeout === true
                ? 'timeout_mandatory_capture_missed'
                : 'mandatory_capture_missed',
              seat: seatId, token: rawPenalty.token,
              from: rawPenalty.from, to: LUDO.house,
              from_absolute: ludoAbsolute(idx, rawPenalty.from),
              to_absolute: null, missed_to: missedTo,
              missed_to_absolute: missedAbs,
              // Snapshot 127 (KI4): alle verpassten Opfer, nicht
              // nur die der Straf-Figur (wie im echten Zug).
              missed_captures: ludoMissedCaptures(missedMoves),
              effects: ['lightning', 'selfThrow', 'screenShatter', 'buttKick'] };
          }
        }
        const missedCaptures = ludoMissedCaptures(missedMoves);
        const required = capturedTokens.length > 0 || !!penalty;
        // Snapshot 127 (KI4): capture_tokens = alle Figuren, die
        // mit diesem Wurf haetten werfen koennen. Hatte eine
        // Figur schon geworfen, fielen die anderen Optionen in
        // Normalize raus (missed_* ist dann leer) - erster Poll
        // zeigte weniger Pflichtwurf-Infos als der Zug selbst.
        // Erhalten nur geprueft: Figur steht noch, Ziel Lauf-
        // strecke/Nicht-Safe, kein eigener Stapel-Block, und ein
        // Gegner steht dort noch oder wurde von dort geworfen.
        const captureTokenSet = new Set([
          ...(capturedTokens.length ? [lm.token] : []),
          ...missedMoves.map((m) => m.token)]);
        if (capturedTokens.length && diceVal !== null
          && Array.isArray(lm.capture_tokens)
          // Bei 6 mit Haus-Figur war Rauskommen Pflicht: eine
          // Laufstrecken-Figur konnte dann nicht werfen.
          && !(diceVal === 6
            && st.tokens[seatId].includes(LUDO.house))) {
          for (const t of lm.capture_tokens.slice(0, 4)) {
            if (!tokenOk(t) || captureTokenSet.has(t)) continue;
            const pos = st.tokens[seatId]?.[t];
            if (!Number.isInteger(pos) || pos < 0
              || pos >= LUDO.track) continue;
            const dest = pos + diceVal;
            if (dest >= LUDO.track) continue;
            const destAbs = ludoAbsolute(idx, dest);
            if (ludoIsSafeField(destAbs)) continue;
            // Eigener Block zaehlt nicht, wenn es die Zug-Figur
            // ist: sie stand vor dem Zug noch nicht auf dest
            // (beide Figuren konnten dasselbe Opfer werfen).
            if (st.tokens[seatId].some((other, ot) => ot !== t
              && ot !== lm.token && other === dest)) continue;
            if (opponentsAt(destAbs).length
              || capturedTokens.some((c) =>
                c.from_absolute === destAbs)) {
              captureTokenSet.add(t);
            }
          }
        }
        const captureTokensAll = [...captureTokenSet]
          .sort((a, b) => a - b);
        const eventAt = Number.isSafeInteger(lm.event?.at)
          ? lm.event.at : null;
        // Snapshot 111: Spruch nur echt zum Ereignis - Art muss
        // zum Zug passen (Blitz-Spruch nur bei echter Strafe,
        // Arschtritt-Spruch nur bei echtem Wurf usw.), Text
        // frisch aus dem Pool (ludoCleanSpruch).
        const spruchKinds = penalty ? ['lightning']
          : capturedTokens.length ? ['capture', 'win']
          : lm.to >= LUDO.goalStart ? ['goal', 'win']
          : lm.from === LUDO.house ? ['out']
          : safe ? ['safe']
          : diceVal === 6 ? ['six'] : [];
        if (lm.timeout === true || lm.system === true) {
          spruchKinds.push('timeout');
        }
        const rawSpruch = ludoCleanSpruch(lm.spruch, st);
        const spruch = rawSpruch && rawSpruch.seat === seatId
          && spruchKinds.includes(rawSpruch.kind) ? rawSpruch : null;
        const event = penalty
          ? ludoThrowEvent({ seat: seatId, token: penalty.token,
              moveToken: penaltyOnly ? null : lm.token,
              from: penalty.from, to: LUDO.house,
              fromAbsolute: penalty.from_absolute, toAbsolute: null,
              penalty, auto: lm.auto === true,
              timeout: lm.timeout === true, spruch,
              moveCount: st.move_count, at: eventAt })
          : capturedTokens.length
            ? ludoThrowEvent({ seat: seatId, token: lm.token,
                moveToken: lm.token, from: lm.from, to: lm.to,
                fromAbsolute: ludoAbsolute(idx, lm.from),
                toAbsolute: toAbs, capturedTokens,
                auto: lm.auto === true, timeout: lm.timeout === true,
                spruch, moveCount: st.move_count, at: eventAt })
            : null;
        st.last_move = { seat: seatId, token: lm.token,
          move_token: penaltyOnly ? null : lm.token,
          from: lm.from, to: lm.to,
          from_absolute: ludoAbsolute(idx, lm.from), to_absolute: toAbs,
          dice: diceVal, safe: penaltyOnly ? false : safe,
          entered_goal: !penaltyOnly && lm.from < LUDO.goalStart
            && lm.to >= LUDO.goalStart, // Snapshot 108
          in_goal: !penaltyOnly && lm.to >= LUDO.goalStart,
          captured: capturedTokens.length,
          captured_tokens: capturedTokens,
          auto: lm.auto === true, timeout: lm.timeout === true,
          system: lm.system === true,
          mandatory_capture_required: required,
          mandatory_capture_satisfied: capturedTokens.length > 0,
          capture_tokens: captureTokensAll, // Snapshot 127
          missed_capture_tokens: missedMoves.map((m) => m.token),
          missed_capture_moves: missedMoves,
          missed_captures: missedCaptures,
          penalty, penalty_token: penalty?.token ?? null, event,
          spruch }; // Snapshot 111
        if (penaltyOnly && !penalty) st.last_move = null;
        // Snapshot 107: Laufende Zug-Animation am letzten Zug
        // (Wuerfel-Animation gehoert nicht zum alten last_move).
        if (st.last_move) {
          const anim = ludoAnimationObject(st);
          st.last_move.animation = anim
            && anim.kind !== 'roll' && anim.seat === seatId
            ? ludoStoredAnimation(anim) : null; // Snapshot 108
        }
      } else st.last_move = null;
      // Snapshot 111: last_spruch ehrlich lesen. Wurf-Arten
      // (must_capture/six/stuck/timeout) stehen fuer sich, Zug-
      // Arten nur mit dem echten last_move desselben Spruchs
      // (sonst behauptete Altbestand einen Arschtritt/Blitz,
      // der nie stattfand). Fehlendes Feld (Altspiel vor 111)
      // erbt den Spruch des letzten Zugs, explizit null bleibt
      // geleert. Lobby hat noch kein Ereignis.
      if (isLobby) st.last_spruch = null;
      else if ('last_spruch' in st) {
        const cleaned = ludoCleanSpruch(st.last_spruch, st);
        const rollKind = cleaned && ['must_capture', 'six',
          'stuck', 'timeout'].includes(cleaned.kind);
        st.last_spruch = cleaned && (rollKind
          || st.last_move?.spruch?.id === cleaned.id)
          ? cleaned : null;
      } else {
        st.last_spruch = st.last_move?.spruch
          ? { ...st.last_move.spruch } : null;
      }
      {
        const lastId = typeof st.spruch_last_id === 'string'
          ? st.spruch_last_id : null;
        const idKind = lastId?.replace(/-\d+$/, '');
        const idOk = lastId && LUDO_SPRUECHE[idKind]
          && ludoCleanSpruch({ id: lastId, kind: idKind,
            seat: st.players[0]?.seat }, st);
        st.spruch_last_id = isLobby ? null
          : idOk ? lastId : (st.last_spruch?.id ?? null);
      }
      ludoNormalizeDeadline(st, isLobby); // Snapshot 106/107
    }
  }
  if (!isLudo(st)) { // Snapshot 106: Zug-Deadline nur Mensch
    delete st.last_spruch; delete st.spruch_last_id; // 111: nur Mensch
    delete st.turn_started_at; delete st.turn_deadline_at;
    delete st.turn_deadline_seat; delete st.turn_system_rolled;
    for (const k of ['animation_id', 'animation_kind',
      'animation_seat', 'animation_next_seat',
      'animation_started_at', 'animation_until',
      'animation_duration_ms', 'animation_seq',
      'animation_starts_turn', 'animation_queue']) delete st[k]; // 107/113
  }
  if (isVier(st)) {
    // Feste Stein-Farben je Sitz: Spieler 1 rot (beginnt), Spieler 2 gelb.
    if (st.players[0]) st.players[0].color = 'rot';
    if (st.players[1]) st.players[1].color = 'gelb';
    vierNormalizeBoard(st);
    const vierStoredLine = st.winning_line; // Snapshot 91: s. unten
    st.turn = Number.isInteger(st.turn) && st.turn >= 0 && st.turn < Math.max(1, Math.min(2, st.players.length))
      ? st.turn : st.move_count % 2;
    // Snapshot 77 (KI4): Rot beginnt und es wird abwechselnd gelegt,
    // der Zug folgt also der Steinzahl - Altbestand mit falschem
    // turn liess denselben Spieler zweimal ziehen / Gelb beginnen.
    if (!st.game_over && st.players.length >= 2
      && !st.players[0].left && !st.players[1].left) {
      st.turn = st.move_count % 2;
    }
    // Wer gegangen ist, blockiert den Zug nicht (Live): Gegner zieht weiter.
    if (!st.game_over && st.players[st.turn]?.left && st.players[1 - st.turn] && !st.players[1 - st.turn].left) {
      st.turn = 1 - st.turn;
    }
    if (!st.game_over && st.players.length >= 2) {
      // Entschiedenes Brett (Altbestand/kaputt) ehrlich beenden,
      // ohne Punkte nachzutragen (die vergibt nur der echte Zug).
      // Snapshot 71 (KI4): Gegangener ist nie Sieger - hat nur er
      // eine Linie, endet unten der Verbleibende als Sieger.
      const winner = st.players.slice(0, 2).find((p) => !p.left && vierFindLine(st.board, p.seat));
      if (winner) {
        st.winner_seat = winner.seat; st.game_over = true; st.draw = false;
        st.winning_line = vierFindLine(st.board, winner.seat);
        st.message = `🏆 ${playerName(winner)} gewinnt Vier gewinnt!`;
      } else if (st.move_count >= VIER.rows * VIER.cols) {
        st.winner_seat = null; st.game_over = true; st.draw = true; st.winning_line = null;
        st.tied_seats = st.players.slice(0, 2).filter((p) => !p.left).map((p) => p.seat); // Snapshot 80
        st.message = '🤝 Unentschieden – das Brett ist voll.';
      }
    }
    if(!st.game_over)st.winner_seat=null; /*94*/ st.draw = strictFlag(st.draw) && st.game_over && !st.winner_seat; // 116
    // Snapshot 84 (KI4): Linie aus dem Brett ableiten - kaputte
    // Alt-Zellen wurden erst im Final-Filter zu null und die echte
    // Linie tauchte erst beim zweiten Normalisieren auf; ohne
    // Sieger (Draw/Host-Ende) gibt es keine Linie. Snapshot 91:
    // Eine gueltige gespeicherte Linie (Fenster des gelegten
    // Steins bei 5 in einer Reihe) bleibt stehen statt zu wechseln.
    st.winning_line = st.game_over && st.winner_seat
      ? (storedWinningLine(st.board, vierStoredLine, st.winner_seat,
          VIER.connect, VIER.rows, VIER.cols, false)
        || vierFindLine(st.board, st.winner_seat)) : null;
    st.phase = st.game_over ? 'ended' : 'drop';
    st.legal_columns = st.game_over ? [] : vierLegalColumns(st.board);
  }
  if (isTtt(st)) {
    // Feste Zeichen je Sitz: Spieler 1 = X (beginnt), Spieler 2 = O.
    if (st.players[0]) st.players[0].symbol = 'X';
    if (st.players[1]) st.players[1].symbol = 'O';
    tttNormalizeBoard(st);
    const tttStoredLine = st.winning_line; // Snapshot 91: s. Vier
    st.turn = Number.isInteger(st.turn) && st.turn >= 0 && st.turn < Math.max(1, Math.min(2, st.players.length))
      ? st.turn : st.move_count % 2;
    // Snapshot 77 (KI4): X beginnt, abwechselnd - Zug aus der
    // Zeichenzahl, nicht aus vertrautem Altbestand-turn (s. Vier).
    if (!st.game_over && st.players.length >= 2
      && !st.players[0].left && !st.players[1].left) {
      st.turn = st.move_count % 2;
    }
    if (!st.game_over && st.players[st.turn]?.left && st.players[1 - st.turn] && !st.players[1 - st.turn].left) {
      st.turn = 1 - st.turn; // gegangen: Gegner zieht weiter (Live)
    }
    if (!st.game_over && st.players.length >= 2) {
      // Entschiedenes Brett (Altbestand/kaputt) ehrlich beenden,
      // ohne Punkte nachzutragen (die vergibt nur der echte Zug).
      // Snapshot 71 (KI4): Gegangener ist nie Sieger (s. Vier).
      const winner = st.players.slice(0, 2).find((p) => !p.left && tttWinningLine(st.board, p.seat));
      if (winner) {
        st.winner_seat = winner.seat; st.game_over = true; st.draw = false;
        st.winning_line = tttWinningLine(st.board, winner.seat);
        st.message = `🏆 ${playerName(winner)} gewinnt Tic-Tac-Toe!`;
      } else if (st.move_count >= TTT.size * TTT.size) {
        st.winner_seat = null; st.game_over = true; st.draw = true; st.winning_line = null;
        st.tied_seats = st.players.slice(0, 2).filter((p) => !p.left).map((p) => p.seat); // Snapshot 80
        st.message = '🤝 Unentschieden – das Brett ist voll.';
      }
    }
    if(!st.game_over)st.winner_seat=null; /*94*/ st.draw = strictFlag(st.draw) && st.game_over && !st.winner_seat; // 116
    // Snapshot 84/91 (KI4): Linie aus dem Brett, gueltige
    // gespeicherte Linie bleibt stehen (s. Vier).
    st.winning_line = st.game_over && st.winner_seat
      ? (storedWinningLine(st.board, tttStoredLine, st.winner_seat,
          TTT.connect, TTT.size, TTT.size, true)
        || tttWinningLine(st.board, st.winner_seat)) : null;
    st.phase = st.game_over ? 'ended' : 'place';
    st.legal_cells = st.game_over ? [] : tttLegalCells(st.board);
  }
  if (isLudo(st)) normalizeLastRolls(st);
  if (isKniffel(st)) {
    kniffelNormalize(st);
    normalizeLastRolls(st);
    const active = st.players.filter((p) => !p.left);
    if (!st.game_over && st.players.length >= 2 && active.length
      && active.every((p) => st.totals[p.seat].filled >= KNIFFEL.rounds)) {
      // Volle Bloecke (Altbestand/kaputt) ehrlich beenden, ohne
      // Punkte/Awards nachzutragen (die vergibt nur der echte Zug).
      const best = Math.max(...active.map((p) => st.totals[p.seat].total));
      const top = active.filter((p) => st.totals[p.seat].total === best);
      st.winner_seat = top.length === 1 ? top[0].seat : null;
      st.draw = top.length > 1;
      st.tied_seats = top.length > 1 ? top.map((p) => p.seat) : []; // Snapshot 80
      st.game_over = true;
      // Snapshot 68 (KI4): Erreichbar ohne letzten Score-Zug (ein
      // Spieler geht, alle Aktiven sind schon voll) - Award nicht
      // verlieren, sondern als pending_awards genau einmal ueber
      // den naechsten gamePlay/runBots-Aufruf ausliefern.
      if (!Array.isArray(st.pending_awards)) {
        st.pending_awards = top.length === 1
          ? [[top[0].seat, 30, true]]
          : top.map((p) => [p.seat, 5, false]);
      }
      st.message = st.winner_seat
        ? `🏆 ${playerName(top[0])} gewinnt Kniffel mit ${best} Punkten!`
        : `🤝 Unentschieden bei Kniffel mit je ${best} Punkten.`;
    }
    if(!st.game_over)st.winner_seat=null; /*94*/ st.draw = strictFlag(st.draw) && st.game_over && !st.winner_seat; // 116
    if (st.game_over) { st.phase = 'ended'; st.can_roll = false; st.can_score = false; }
    // Snapshot 77 (KI4): pending_awards ist nur der echte Kniffel-
    // End-Award (volle Bloecke der Aktiven, +30 Sieger / je +5 bei
    // Gleichstand). Gefaelschter Altbestand wurde sonst 1:1 als
    // Wallet-Award ausgeliefert; ehrlich auf den echten Wert
    // setzen bzw. loeschen. Ausgelieferte Awards (pending weg)
    // werden hier nie neu erzeugt.
    if (Array.isArray(st.pending_awards) && st.pending_awards.length) {
      const act = st.players.filter((p) => !p.left);
      if (st.game_over && act.length
        && act.every((p) => st.totals[p.seat].filled >= KNIFFEL.rounds)) {
        const best = Math.max(...act.map((p) => st.totals[p.seat].total));
        const top = act.filter((p) => st.totals[p.seat].total === best);
        st.pending_awards = top.length === 1
          ? [[top[0].seat, 30, true]] : top.map((p) => [p.seat, 5, false]);
      } else delete st.pending_awards;
    }
  }
  if (!isKniffel(st)) delete st.pending_awards; // Snapshot 77: nur Kniffel
  if (isMau(st)) mauNormalize(st);
  if (isDomino(st)) dominoNormalize(st);
  if (isMemory(st)) memoryNormalize(st);
  else { // Memory-Geheimnisse/Felder nie in andere Spiele mitschleppen
    delete st.memory_cards; delete st.memory_seen; delete st.flipped;
    delete st.matched; delete st.matched_pairs; delete st.pairs;
    delete st.pairs_found; delete st.pair_counts; delete st.total_pairs;
    delete st.found_pairs; delete st.remaining_pairs;
    if (!isQuiz(st)) delete st.last_reveal; // Quiz-Aufloesung bleibt
    delete st.can_flip;
    // Snapshot 91 (KI4): attempts ist der generische Zaehler der
    // View (Memory zaehlt Versuche, alle anderen ehrlich 0) -
    // Loeschen liess gameInit (attempts=0) und View (undefined)
    // widersprechen und mutierte den frischen Zustand beim
    // ersten Fehlerzug/runBots-Kappe-0.
    st.attempts = 0;
  }
  if (isQuiz(st)) quizNormalize(st);
  else { // Quiz-Geheimnisse/Felder nie in andere Spiele mitschleppen
    delete st.quiz_secret; delete st.quiz_answers;
    delete st.quiz_bot_plan; delete st.quiz_used; delete st.question;
    delete st.question_started_at; delete st.deadline_at;
    delete st.reveal_until; delete st.total_rounds;
    delete st.rounds_total; delete st.time_limit_ms;
    delete st.answered; delete st.answer_count;
    delete st.answered_count; delete st.correct_counts;
    delete st.streaks; delete st.best_streaks; delete st.history;
    if (!isMemory(st)) delete st.last_reveal;
  }
  // Snapshot 71 (KI4): Lobby-Phase wiederherstellen (die Spiel-
  // Bereinigung oben setzt ihre Spiel-Phase); in der Lobby endet
  // nichts durch Leave und kein Zug wird vererbt.
  if (isLobby && !st.game_over) st.phase = 'waiting';
  // Snapshot 63 (KI6): Gegangener am Zug blockiert/vererbt nichts,
  // egal welcher Pfad ihn als left markiert hat; unter 2 Aktiven
  // endet das Spiel ehrlich statt Solo-Weiterspiel.
  if (isActive(st) && st.players.length >= 2 && !st.game_over && !isLobby) {
    const active = st.players.filter((p) => !p.left);
    if (active.length >= 2 && st.players[st.turn]?.left
        && (isKniffel(st) || isMau(st) || isDomino(st) || isMemory(st))) {
      let nxt = st.turn;
      do { nxt = (nxt + 1) % st.players.length; } while (st.players[nxt].left);
      st.turn = nxt;
      if (isKniffel(st)) {
        st.dice = [null, null, null, null, null];
        st.held = [false, false, false, false, false];
        st.roll_number = 0; st.rolls_left = KNIFFEL.rolls_per_turn;
        st.phase = 'roll'; st.can_roll = true; st.can_score = false;
      }
      if (isMau(st)) {
        st.after_draw = false; st.drawn_card = null; st.pending_draw = 0;
        mauSync(st);
      }
    }
    // Snapshot 68 (KI4): Quiz-Aufloesung NICHT in normalizeState.
    // Vorher loeste jede View/jeder Tick hier mit awards=[] auf:
    // In Runde 10 war das Spiel danach game_over, der echte Tick
    // bekam 409 game_over (Live: Zustand nie gespeichert, Spiel
    // hing fuer immer) und der Sieger-Award (+30) war verloren.
    // Aufloesung nur ueber tick/runBots/Antwort/next mit Awards;
    // die View zeigt bis dahin ehrlich die abgelaufene Frage
    // (remaining 0, richtige Antwort weiter geheim).
    if (!st.game_over && active.length < 2 && st.players.some((p) => p.left)
        && st.phase !== 'waiting' && st.phase !== 'lobby') {
      st.game_over = true; st.phase = 'ended';
      st.winner_seat = active.length === 1 ? active[0].seat : null;
      st.draw = false; st.tied_seats = []; // Snapshot 80: Abbruch ohne Mitspieler ist kein Gleichstand
      st.message = active.length === 1
        ? `🏆 ${playerName(active[0])} bleibt übrig – Spiel beendet (Mitspieler gegangen)`
        : 'Spiel beendet – zu wenige Mitspieler';
      if (isKniffel(st)) { st.can_roll = false; st.can_score = false; }
      if (isMau(st)) mauSync(st);
      if (isDomino(st)) dominoSync(st);
      if (isMemory(st)) memorySync(st);
    }
  }
  // Snapshot 78 (KI4): Verschachtelte Extra-Felder aus Altbestand
  // (tokens.extra, sheets.extra, scores.extra, correct_counts.extra)
  // standen trotz View-Whitelist in der Zuschauer-View, weil die
  // Sitz-Maps roh kopiert werden. Alle Sitz-Maps auf echte Sitze
  // kappen, tied_seats/winner_seat nur echte Sitze, winning_line
  // nur echte Brett-Zellen (Extra-Objekte darin leakten ebenso).
  {
    const seatSet = new Set(st.players.map((p) => p.seat));
    for (const key of ['scores', 'tokens', 'sheets', 'totals', 'hands',
      'hand_counts', 'hand_points', 'pairs', 'pairs_found', 'pair_counts',
      'correct_counts', 'streaks', 'best_streaks', 'answered',
      'quiz_answers', 'quiz_bot_plan', 'last_rolls', 'bot_last']) {
      const map = st[key];
      if (map && typeof map === 'object' && !Array.isArray(map)) {
        for (const k of Object.keys(map)) if (!seatSet.has(k)) delete map[k];
      }
    }
    // Snapshot 123 (KI3): bot_last falschen Typs (BigInt/
    // String/Array) ueberlebte Normalize - JSON-Speichern
    // des Zustands warf dann (BigInt) bzw. Alt-Werte standen
    // im Geheim-Feld. Nur Sitz-Map mit Skalar-Werten.
    if (!st.bot_last || typeof st.bot_last !== 'object'
        || Array.isArray(st.bot_last)) st.bot_last = seatMap();
    else for (const k of Object.keys(st.bot_last)) {
      const v = st.bot_last[k];
      if (v != null && typeof v !== 'string'
          && typeof v !== 'number' && typeof v !== 'boolean')
        delete st.bot_last[k];
    }
    st.tied_seats = (Array.isArray(st.tied_seats) ? st.tied_seats : [])
      .filter((x) => seatSet.has(x));
    if (st.winner_seat != null) st.tied_seats = []; // Snapshot 80: Sieger + stale Gleichstand widersprechen sich
    if (st.winner_seat != null && !seatSet.has(String(st.winner_seat))) {
      st.winner_seat = null; st.draw = !!st.game_over;
    } else if (st.winner_seat != null) st.winner_seat = String(st.winner_seat);
    if (Array.isArray(st.winning_line)) {
      const maxR = isVier(st) ? VIER.rows : TTT.size;
      const maxC = isVier(st) ? VIER.cols : TTT.size;
      st.winning_line = st.winning_line
        .filter((c) => c && Number.isInteger(c.row) && Number.isInteger(c.column)
          && c.row >= 0 && c.row < maxR && c.column >= 0 && c.column < maxC)
        .map((c) => (isTtt(st)
          ? { row: c.row, column: c.column, cell: c.row * TTT.size + c.column }
          : { row: c.row, column: c.column }));
      if (!st.winning_line.length) st.winning_line = null;
    } else if (st.winning_line != null) st.winning_line = null;
  }
  // Snapshot 79 (KI4): draw/dice_seat nur echte Werte (Alt-Objekte
  // standen sonst in der View-Whitelist).
  if(!st.game_over)st.winner_seat=null; /*94*/ st.draw = strictFlag(st.draw) && st.game_over && !st.winner_seat; // 116
  if (st.dice_seat != null
    && !st.players.some((p) => p.seat === String(st.dice_seat))) {
    st.dice_seat = null;
  } else if (st.dice_seat != null) st.dice_seat = String(st.dice_seat);
  // Snapshot 79 (KI4): Punkte auf das je Spiel erreichbare
  // Maximum kappen - Altbestand mit 99999 Punkten wurde sonst
  // per Host-Finish Sieger (+5 Award), obwohl der Server diese
  // Punkte nie vergeben hat. Laufend: Vier/Tic-Tac-Toe/Mau-Mau/
  // Domino vergeben Punkte erst am Ende (0), Memory = Paare x10,
  // Quiz hoechstens 1000 je abgeschlossener Runde, Lobby immer 0.
  // Beendet: Sieg-/Unentschieden-Punkte der Engine als Obergrenze
  // (Mau max. Deck-Wert 340, Domino max. Augensumme 168).
  if (isActive(st)) {
    const lobby = st.phase === 'waiting' || st.phase === 'lobby';
    for (const p of st.players) {
      let cap = null;
      if (lobby) cap = 0;
      else if (st.game_type==='ludo'||st.type==='ludo') cap=(st.move_count||0)*36+(st.game_over?25:0); /*94*/
      else if (isVier(st)) cap = st.game_over ? 25 : 0;
      else if (isTtt(st)) cap = st.game_over ? 15 : 0;
      else if (isMau(st)) cap = st.game_over ? 340 : 0;
      else if (isDomino(st)) cap = st.game_over ? 168 : 0;
      else if (isMemory(st)) {
        cap = (st.pairs?.[p.seat] || 0) * MEMORY.points_per_pair
          + (st.game_over ? 5 : 0); // alter Host-Bonus im Score
      } else if (isQuiz(st)) {
        cap = (st.phase === 'question'
          ? Math.max(0, (st.round || 1) - 1) : (st.round || 1))
          * QUIZ.max_points;
      }
      if (cap !== null) {
        st.scores[p.seat] = Math.min(Number(st.scores[p.seat] || 0), cap);
      }
    }
  }
  clearEndedOpenMove(st); // Snapshot 84 (KI4): kein offener Zug/Geheimnis im Ende-Zustand
  // Snapshot 121 (KI4): s. leftTurnMessage oben - stale Nachricht
  // auf den echten Spieler am Zug setzen (zweites Normalize sieht
  // keinen gegangenen Zug-Spieler mehr, also idempotent).
  if (leftTurnMessage !== null && !st.game_over
      && st.message === leftTurnMessage
      && st.players[st.turn] && !st.players[st.turn].left) {
    st.message = isDomino(st)
      && !(Array.isArray(st.chain) && st.chain.length)
      && st.opening_seat === st.players[st.turn].seat
      ? `${playerName(st.players[st.turn])} beginnt und legt den ersten Stein`
      : `${playerName(st.players[st.turn])} ist am Zug`;
  }
  ludoSyncGoalDance(st); // Snapshot 109: dancing_tokens dauerhaft im State (oder weg bei anderen Spielen)
  scrubMessage(st); // Snapshot 77 (KI4): kein Geheimnis in der Meldung
  return st;
}
// Snapshot 77 (KI4): message steht in jeder View inkl. Zuschauer.
// Engine-Meldungen sind oeffentlich, aber Altbestand konnte ein
// Geheimnis hineinschreiben (fremde Mau-Karte/Domino-Stein als ID
// oder Label, Quiz-Antwort vor der Aufloesung, Memory-Motiv einer
// verdeckten Karte) - dann generisch ersetzen statt leaken.
function scrubMessage(st) {
  if (!st.message) return;
  const msg = st.message;
  // 153/KI48: Alt-Meldungen verrieten die Legbarkeit/Passung
  // verdeckt gezogener Karten/Steine bzw. den Eroeffnungs-
  // Pasch - generisch ersetzen statt weiter in jeder View.
  if (isMau(st) && /zieht eine Karte und (darf sie legen|kann sie nicht legen)/.test(msg)) {
    st.message = '🃏 Mau-Mau läuft – Karte legen oder ziehen'; return;
  }
  if (isDomino(st) && (/zieht einen Stein vom Stapel und (kann jetzt legen|muss weiter ziehen)/
      .test(msg) || /beginnt mit dem höchsten (Pasch|Stein)/.test(msg)
      || /neu ausgeteilt – höchster Pasch beginnt/.test(msg))) {
    st.message = '🀄 Domino läuft – Stein anlegen, ziehen oder passen'; return;
  }
  if (isMau(st)) {
    const open = new Set(st.discard_pile || []);
    const secret = [...Object.values(st.hands || {}).flat(), ...(st.deck || [])]
      .filter((c) => !open.has(c));
    if (secret.some((c) => msg.includes(c) || msg.includes(mauCardLabel(c)))) {
      st.message = '🃏 Mau-Mau läuft – Karte legen oder ziehen';
    }
  } else if (isDomino(st)) {
    const open = new Set((st.chain || []).map((e) => e.tile));
    const secret = [...Object.values(st.hands || {}).flat(), ...(st.boneyard || [])]
      .filter((t) => !open.has(t));
    if (secret.some((t) => msg.includes(t) || msg.includes(dominoTileLabel(t)))) {
      st.message = '🀄 Domino läuft – Stein anlegen, ziehen oder passen';
    }
  } else if (isMemory(st) && Array.isArray(st.memory_cards)) {
    const pub = new Set();
    for (const i of st.flipped || []) pub.add(st.memory_cards[i]);
    for (const pair of st.matched_pairs || []) pub.add(pair.symbol);
    for (const c of st.last_reveal?.cards || []) pub.add(c.symbol);
    if (MEMORY_SYMBOLS.some((sym) => !pub.has(sym) && msg.includes(sym))) {
      st.message = '🧠 Memory läuft – zwei gleiche Karten finden';
    }
  } else if (isQuiz(st) && st.phase === 'question' && st.quiz_secret && st.question) {
    const answer = st.question.options?.[st.quiz_secret.correct_index];
    // Snapshot 91 (KI4): Eigene Engine-Meldungen sind kein Leak,
    // auch wenn die richtige Antwort als Zahl in ihnen steht
    // ("Runde 3 von 10" bei Antwort "10", "20 Sekunden" bei "20",
    // "(2 von 4)" bei "2") - der Scrubber ersetzte sie sonst bei
    // jedem Poll generisch (Kategorie/Antwortstand flackerten
    // weg). Nur exakt die Meldungen, die die Engine fuer diesen
    // Zustand selbst erzeugt, bleiben stehen; alles andere mit
    // Antwort-Text wird weiter generisch ersetzt.
    const standard = `❓ Runde ${st.round} von ${QUIZ.rounds} (${st.question.category}) – `
      + `${QUIZ.time_limit_ms / 1000} Sekunden, schnell antworten gibt mehr Punkte!`;
    const generic = `❓ Runde ${st.round} von ${QUIZ.rounds} – schnell antworten gibt mehr Punkte!`;
    const activeCount = st.players.filter((p) => !p.left).length;
    const own = msg === standard || msg === generic
      || msg === `❓ Quiz wurde neu gestartet – ${standard}`
      || st.players.some((p) => msg === `✍️ ${playerName(p)} hat geantwortet `
        + `(${st.answer_count} von ${activeCount}) – Auflösung, wenn alle `
        + 'geantwortet haben oder die Zeit um ist');
    if (!own && ((answer && msg.includes(answer)) || msg.includes('Richtige Antwort'))) {
      st.message = generic;
    }
  }
}
export function parseState(raw) {
  // Snapshot 126 (KI3): Fehler = derselbe vollstaendige, idem-
  // potente Leer-Zustand wie normalizeState (s. oben), nicht
  // nur {players,scores} ohne game_over/disabled/title/...
  try { return normalizeState(JSON.parse(raw)); }
  catch { return emptyDisabledState(); }
}

export function gameInit(st) {
  st = normalizeState(st); // Snapshot 70: kaputter State wirft nie
  st.scores = st.scores || {};
  st.winner_seat = null; st.round = 1; st.bot_last = seatMap();
  // Snapshot 79 (KI4): Neustart/Revanche erbt keine Alt-Felder -
  // Titel des vorigen Spiels, tied_seats/move_count fehlten bei
  // Mensch/Kniffel/Quiz (View meldete undefined), closed/invited
  // (Live) und dice_seat gehoeren zum alten Spiel.
  st.tied_seats = []; st.move_count = 0;
  // 142: Live-Kontext VOR dem Loeschen von invited erkennen
  // (Legacy-Marker) und als st.live festhalten, damit Bot-Wege
  // auch nach dem Start verweigern (Live nur Host+Gaeste).
  const live142 = isLiveGameContext(st);
  delete st.closed; delete st.invited; delete st.dice_seat;
  if (live142) st.live = true;
  if (isActive(st)) st.title = GAMES[st.type].title;
  delete st.pending_awards;
  if (!isActive(st)) { // deaktiviert/geloescht: ehrlich nicht startbar
    stripSecrets(st); clearGameFields(st);
    st.disabled = true; st.game_over = true; st.movable = [];
    clearEndedOpenMove(st); // Snapshot 84 (KI4)
    st.message = GAME_REBUILDING_MESSAGE;
    return st;
  }
  // Snapshot 90 (KI4): Neustart/Revanche/Abbruch erbt keine
  // spiel-spezifischen Alt-Felder (Geheimnisse inklusive), s.
  // GAME_FIELDS; jeder Zweig unten setzt seine Felder frisch.
  clearGameFields(st); st.attempts = 0;
  const meta = GAMES[st.type];
  // Snapshot 69 (KI4): Gegangene Sitze starten nicht mit - vorher
  // startete gameInit ein Solo-Spiel, das beim ersten Zug sofort
  // als beendet galt. Nur Aktive zaehlen fuer min/max.
  // 142: Im Live starten Bot-Sitze nie mit (nur Host+Gaeste),
  // auch wenn ein Altbestand/Kaputt-Zustand einen traegt.
  st.players = st.players.filter((p) => !p.left
    && !(live142 && p.is_ai));
  if (st.players.length < meta.min || st.players.length > meta.max) {
    st.game_over = true; st.phase = 'ended';
    st.movable = []; st.legal_columns = []; st.legal_cells = [];
    clearEndedOpenMove(st); // Snapshot 84 (KI4): kein can_*/Geheimnis im Abbruch-Zustand
    st.message = `${meta.title} braucht ${meta.min} bis ${meta.max} Spieler.`;
    return st;
  }
  st.disabled = false; st.game_over = false; st.draw = false;
  // Snapshot 77 (KI4): Neues Spiel = Punkte 0 bei allen 8 Spielen
  // (Mensch/Vier/Tic-Tac-Toe erbten Alt-Punkte, Host-Finish direkt
  // nach dem Start erklaerte dann den Alt-Sieger erneut).
  st.players.forEach((p) => { st.scores[p.seat] = 0; });
  if (isQuiz(st)) {
    // Erste Frage serverseitig ziehen, Antwort geheim, Timer laeuft.
    // Bot-Plaene erstellt runBots mit der Raum-Staerke (Standard normal).
    quizStartGame(st, Date.now());
    return st;
  }
  if (isMemory(st)) {
    // 12 Paare serverseitig mischen; Werte bleiben geheim im State.
    st.memory_cards = mauShuffle(memoryDeck());
    st.memory_seen = [];
    st.flipped = []; st.matched = []; st.matched_pairs = [];
    st.last_move = null; st.last_reveal = null;
    st.move_count = 0; st.attempts = 0; st.round = 1; st.tied_seats = [];
    st.players.forEach((pl) => { st.scores[pl.seat] = 0; });
    st.turn = Math.max(0, st.players.findIndex((pl) => !pl.left));
    memorySync(st);
    st.message = `🧠 ${playerName(st.players[st.turn])} beginnt – Paare finden`;
    return st;
  }
  if (isDomino(st)) {
    const set = mauShuffle(dominoSet()); // Doppel-6, 28 Steine
    const handSize = dominoHandSize(st.players.length);
    st.hands = seatMap();
    st.players.forEach((p) => { st.hands[p.seat] = []; st.scores[p.seat] = 0; });
    for (let i = 0; i < handSize; i++) {
      for (const p of st.players) st.hands[p.seat].push(set.pop());
    }
    st.boneyard = set; // Rest verdeckt auf dem Stapel
    st.chain = [];
    st.last_move = null; st.move_count = 0; st.round = 1;
    st.consecutive_passes = 0; st.blocked = false; st.tied_seats = [];
    const opening = dominoOpening(st); // hoechster Pasch beginnt
    st.opening_seat = opening?.seat ?? st.players[0].seat;
    st.opening_tile = opening?.tile ?? null;
    st.turn = Math.max(0, st.players.findIndex((p) => p.seat === st.opening_seat));
    dominoSync(st);
    // 153/KI48: Pasch/Stein des Eroeffners ist verdeckte Hand-
    // Info - oeffentlich nur, wer den ersten Stein legt.
    st.message = `${playerName(st.players[st.turn])} beginnt und legt den ersten Stein`;
    return st;
  }
  if (isMau(st)) {
    const deck = mauShuffle(mauDeck());
    st.hands = seatMap();
    st.players.forEach((p) => { st.hands[p.seat] = []; st.scores[p.seat] = 0; });
    for (let i = 0; i < MAU_MAU.hand_size; i++) {
      for (const p of st.players) st.hands[p.seat].push(deck.pop());
    }
    const start = deck.pop(); // Startkarte offen, ohne Sonderwirkung
    st.deck = deck;
    st.discard_pile = [start];
    const startParts = mauCardParts(start);
    st.current_suit = startParts.suit;
    st.wished_suit = startParts.rank === 'bube' ? startParts.suit : null;
    st.pending_draw = 0; st.after_draw = false; st.drawn_card = null;
    st.last_move = null; st.move_count = 0; st.round = 1;
    st.turn = Math.max(0, st.players.findIndex((p) => !p.left));
    mauSync(st);
    st.message = `${playerName(st.players[st.turn])} beginnt – ${mauCardLabel(start)} liegt offen`
      + (st.wished_suit ? `, Wunschfarbe ${mauSuitLabel(st.wished_suit)}` : '');
    return st;
  }
  if (isKniffel(st)) {
    st.sheets = seatMap(); st.totals = seatMap();
    st.players.forEach((p) => {
      st.sheets[p.seat] = kniffelEmptySheet();
      st.totals[p.seat] = kniffelTotals(st.sheets[p.seat]);
      st.scores[p.seat] = 0;
    });
    st.turn = Math.max(0, st.players.findIndex((p) => !p.left));
    st.dice = [null, null, null, null, null];
    st.held = [false, false, false, false, false];
    st.roll_number = 0; st.rolls_left = KNIFFEL.rolls_per_turn;
    st.phase = 'roll'; st.can_roll = true; st.can_score = false;
    st.last_rolls = seatMap(); st.last_roll = null; st.round = 1;
    st.message = `${playerName(st.players[st.turn])} beginnt – würfeln`;
    return st;
  }
  if (isTtt(st)) {
    st.players[0].symbol = 'X'; st.players[1].symbol = 'O';
    st.board = tttEmptyBoard();
    st.turn = Math.max(0, st.players.findIndex((p) => !p.left));
    st.phase = 'place'; st.move_count = 0; st.round = 1;
    st.last_move = null; st.winning_line = null; st.draw = false;
    st.legal_cells = tttLegalCells(st.board);
    const first = st.players[st.turn];
    st.message = `${playerName(first)} beginnt (${first.symbol}) – Feld wählen`;
    return st;
  }
  if (isVier(st)) {
    st.board = vierEmptyBoard();
    st.turn = Math.max(0, st.players.findIndex((p) => !p.left));
    st.phase = 'drop'; st.move_count = 0; st.round = 1;
    st.last_move = null; st.winning_line = null; st.draw = false;
    st.legal_columns = vierLegalColumns(st.board);
    const first = st.players[st.turn];
    st.message = `${playerName(first)} beginnt (${first.color === 'gelb' ? '🟡 gelb' : '🔴 rot'}) – Spalte wählen`;
    return st;
  }
  st.last_move = null; // Snapshot 85: Animations-Vertrag
  st.tokens = seatMap();
  st.players.forEach((p) => { st.tokens[p.seat] = [-1, -1, -1, -1]; });
  st.turn = Math.max(0, st.players.findIndex((p) => !p.left));
  st.phase = 'roll'; st.dice = null; st.movable = []; st.roll_tries = 0;
  st.last_rolls = seatMap(); st.last_roll = null;
  st.last_spruch = null; st.spruch_last_id = null; // 111
  ludoClearAnimation(st); st.animation_seq = 0; st.animation_queue = []; // 107/113
  ludoSyncGoalDance(st); // Snapshot 109: leerer Ziel-Tanz im State
  ludoSetTurnDeadline(st); // Snapshot 106: 10 s ab Spielstart
  st.message = `${playerName(st.players[st.turn])} beginnt – würfeln`;
  return st;
}

function nextTurn(st) {
  const n = st.players.length;
  const prev = st.turn;
  let guard = 0;
  do { st.turn = (st.turn + 1) % n; } while (st.players[st.turn]?.left && guard++ < n);
  if (st.turn <= prev) st.round = (st.round || 1) + 1;
  st.roll_tries = 0;
}
// Kniffel: naechster aktiver Sitz mit freier Kategorie, frische Wuerfel.
function kniffelNextTurn(st) {
  const n = st.players.length;
  let guard = 0;
  do { st.turn = (st.turn + 1) % n; } while (
    (st.players[st.turn]?.left || st.totals[st.players[st.turn].seat].filled >= KNIFFEL.rounds)
    && guard++ < n);
  st.dice = [null, null, null, null, null];
  st.held = [false, false, false, false, false];
  st.roll_number = 0; st.rolls_left = KNIFFEL.rolls_per_turn;
  st.phase = 'roll'; st.can_roll = true; st.can_score = false;
  const activeFilled = st.players.filter((p) => !p.left).map((p) => st.totals[p.seat].filled);
  st.round = Math.min(KNIFFEL.rounds, (activeFilled.length ? Math.min(...activeFilled) : 0) + 1);
}

// Ausstehende Awards (Kniffel-Ende per Normalisierung, s. oben)
// genau einmal ausliefern: Eintraege pruefen, dann loeschen, damit
// kein zweiter Aufruf sie erneut vergibt (Wallet nie senken:
// nur endliche, nicht-negative Punkte).
function takePendingAwards(st, awards) {
  if (!Array.isArray(st.pending_awards) || !st.pending_awards.length) return false;
  // Snapshot 69 (KI4): Altbestand konnte hier beliebige Punkte
  // minten (1 Mrd. doppelt) - legit sind nur +30 Sieg / je +5
  // Unentschieden, je Sitz genau einmal.
  const seen = new Set();
  for (const entry of st.pending_awards) {
    if (Array.isArray(entry) && st.players.some((p) => p.seat === String(entry[0]))
      && Number.isFinite(entry[1]) && entry[1] > 0 && !seen.has(String(entry[0]))) {
      seen.add(String(entry[0]));
      awards.push([String(entry[0]), Math.min(30, Math.floor(entry[1])), !!entry[2]]);
    }
  }
  delete st.pending_awards;
  return true;
}

// Snapshot 92 (KI4, Aufgaben 4631-4640): Keine stillen Fake-
// Erfolge mehr - Felder, die ein Zug nicht verwendet (Wuerfel-/
// Punkte-/Sieger-Override, fremder Sitz, Symbol, Reihe bei Vier
// gewinnt, Karte beim Ziehen, ...), widerspruechliche Aliase
// (cell=0 aber row/column=2/2, choice=0 aber answer_index=1,
// end=left aber side=right) und veraltete Quiz-Fragen
// (question_index einer alten Runde beantwortete sonst die neue
// Frage) werden ehrlich mit 400/409 abgelehnt, ohne Mutation.
// Erlaubt bleiben die echten Vertragsfelder je Spiel/Aktion
// (inkl. Aliase der beiden Frontends: Spiele-Raum sendet
// {action,body}, Live sendet {...extra,room_id} und verschachtelt
// {action:'move',body.action:'play_card'}; expected_version ist
// Transportfeld des Raums). Server entscheidet weiter alles:
// Wuerfel, Punkte, Richtigkeit, Sieger stehen nie im Body.
const MOVE_TRANSPORT = ['action', 'room_id', 'expected_version', 'move_id', 'client_move_id']; // Snapshot 98: Idempotenz-ID ist Transport
const MOVE_FIELDS = {
  ludo: { roll: [], move: ['token'], tick: [], animation_done: [],
    finish: [] }, // Snapshot 106/107: tick/Animation-Handshake
  'vier-gewinnt': { drop: ['column', 'col', 'spalte'], finish: [] },
  'tic-tac-toe': { place: ['row', 'reihe', 'column', 'col', 'spalte',
    'cell', 'index', 'feld'], finish: [] },
  kniffel: { roll: ['held', 'kept'],
    hold: ['index', 'die', 'wuerfel', 'held', 'kept', 'indices', 'keep'],
    score: ['category', 'kategorie'], finish: [] },
  'mau-mau': { play_card: ['card', 'card_id', 'wish', 'wished_suit', 'suit'],
    draw_card: [], pass: [], finish: [] },
  domino: { play_tile: ['tile', 'tile_id', 'domino', 'stone', 'a', 'b',
      'left', 'right', 'low', 'high', 'end', 'side', 'position', 'ende'],
    draw_tile: [], pass: [], finish: [] },
  memory: { flip_card: ['index', 'card_index', 'position', 'cell', 'card',
      'karte', 'pos', 'row', 'reihe', 'column', 'col', 'spalte'], finish: [] },
  quiz: { answer: ['choice', 'answer_index', 'index', 'option',
      'option_index', 'antwort_index', 'answer', 'antwort', 'text',
      'answer_id', 'question_index'],
    next: [], tick: [], finish: [] },
};
const MOVE_ALIASES = {
  ludo: { roll: 'roll', move: 'move', tick: 'tick',
    animation_done: 'animation_done', 'animation-done': 'animation_done',
    animation_complete: 'animation_done', anim_done: 'animation_done',
    finish: 'finish' },
  'vier-gewinnt': { drop: 'drop', move: 'drop', finish: 'finish' },
  'tic-tac-toe': { place: 'place', move: 'place', mark: 'place', finish: 'finish' },
  kniffel: { roll: 'roll', hold: 'hold', toggle_hold: 'hold', keep: 'hold',
    score: 'score', enter: 'score', choose_category: 'score', finish: 'finish' },
  'mau-mau': { play_card: 'play_card', play: 'play_card',
    draw_card: 'draw_card', draw: 'draw_card', pass: 'pass', finish: 'finish' },
  domino: { play_tile: 'play_tile', play: 'play_tile', place: 'play_tile',
    place_tile: 'play_tile', lay: 'play_tile', draw_tile: 'draw_tile',
    draw: 'draw_tile', draw_stone: 'draw_tile', pass: 'pass', finish: 'finish' },
  memory: { flip_card: 'flip_card', flip: 'flip_card', turn_card: 'flip_card',
    reveal: 'flip_card', open_card: 'flip_card', open: 'flip_card',
    card: 'flip_card', move: 'flip_card', finish: 'finish' },
  quiz: { answer: 'answer', quiz_answer: 'answer', antwort: 'answer',
    choose: 'answer', select_answer: 'answer', pick: 'answer',
    answer_question: 'answer', choose_answer: 'answer',
    submit_answer: 'answer', pick_answer: 'answer', next: 'next',
    next_question: 'next', advance: 'next', weiter: 'next',
    tick: 'tick', finish: 'finish' },
};
function validateMoveBody(st, action, body, fail) {
  try {
    const aliases = MOVE_ALIASES[st.type];
    const canonical = aliases && typeof action === 'string'
      && Object.prototype.hasOwnProperty.call(aliases, action)
      ? aliases[action] : (action === 'finish' ? 'finish' : null);
    if (!canonical) return null; // unbekannt: Zweig meldet 404/410
    const bad = (field) => fail(
      `Feld „${String(field).replace(/[^A-Za-z0-9_-]/g, '').slice(0, 40) || 'unbekannt'}“ ist hier nicht erlaubt.`, 400, 'unsupported_field');
    const conflict = (what) => fail(
      `Widersprüchliche Angaben (${what}). Bitte nur eine senden.`, 400, 'conflicting_fields');
    if (Array.isArray(body)) return bad('body');
    // body.action ist Transport (Raum-Fallback) oder die
    // verschachtelte Live-Aktion (schon in action uebernommen);
    // ein abweichender Wert waere ein zweiter, ignorierter Zug.
    if (body.action !== undefined && body.action !== action) return conflict('action');
    const allowed = new Set([...MOVE_TRANSPORT,
      ...(MOVE_FIELDS[st.type]?.[canonical] || [])]);
    for (const key of Object.keys(body)) {
      if (body[key] === undefined) continue;
      if (!allowed.has(key)) return bad(key);
      // Snapshot 98 (KI4) Firewall: kein legitimer Zug-Wert ist
      // laenger als 128 Zeichen (Karte/Stein/Kategorie/Antwort-
      // Text/IDs sind kurz) - Riesen-Strings werden gar nicht
      // erst durch Parser/Vergleiche geschickt.
      if (typeof body[key] === 'string' && body[key].length > 128) return bad(key);
      if (Array.isArray(body[key]) && body[key].length > 5) return bad(key);
    }
    // Snapshot 98 (KI4): move_id/client_move_id strikt (wie Voice
    // client_msg_id), widerspruechliche IDs sind kein Retry.
    {
      const ids = [body.move_id, body.client_move_id]
        .filter((v) => v !== undefined && v !== null);
      for (const id of ids) {
        if (typeof id !== 'string' || !/^[A-Za-z0-9._:-]{1,64}$/.test(id)) {
          return fail('Ungültige move_id.',
            400, 'invalid_move_id');
        }
      }
      if (ids.length > 1 && ids[0] !== ids[1]) return conflict('move_id');
    }
    const intOf = (v) => typeof v === 'number' ? v
      : (typeof v === 'string' && /^-?\d+$/.test(v.trim()) ? Number(v.trim()) : NaN);
    const present = (fields) => fields.filter((f) => body[f] !== undefined && body[f] !== null);
    // Mehrere Integer-Aliase muessen dieselbe Zahl meinen.
    const aliasInts = (fields, what) => {
      const vals = present(fields).map((f) => intOf(body[f]));
      if (vals.length > 1 && (vals.some((v) => !Number.isInteger(v))
        || new Set(vals).size > 1)) return conflict(what);
      return null;
    };
    if (isVier(st)) return aliasInts(['column', 'col', 'spalte'], 'Spalte');
    if (isTtt(st) && canonical === 'place') {
      const e = aliasInts(['cell', 'index', 'feld'], 'Feld')
        || aliasInts(['row', 'reihe'], 'Reihe')
        || aliasInts(['column', 'col', 'spalte'], 'Spalte');
      if (e) return e;
      const cell = intOf(body.cell ?? body.index ?? body.feld);
      const row = intOf(body.row ?? body.reihe);
      const col = intOf(body.column ?? body.col ?? body.spalte);
      const hasCell = present(['cell', 'index', 'feld']).length > 0;
      const hasRow = present(['row', 'reihe']).length > 0;
      const hasCol = present(['column', 'col', 'spalte']).length > 0;
      if (hasRow !== hasCol) return conflict('Reihe/Spalte');
      if (hasCell && hasRow && Number.isInteger(cell)
        && cell !== row * TTT.size + col) return conflict('Feld/Reihe/Spalte');
      return null;
    }
    if (isMemory(st)) {
      const e = aliasInts(['index', 'card_index', 'position', 'cell',
        'card', 'karte', 'pos'], 'Karte')
        || aliasInts(['row', 'reihe'], 'Reihe')
        || aliasInts(['column', 'col', 'spalte'], 'Spalte');
      if (e) return e;
      const index = intOf(body.index ?? body.card_index ?? body.position
        ?? body.cell ?? body.card ?? body.karte ?? body.pos);
      const row = intOf(body.row ?? body.reihe);
      const col = intOf(body.column ?? body.col ?? body.spalte);
      const hasIndex = present(['index', 'card_index', 'position', 'cell',
        'card', 'karte', 'pos']).length > 0;
      const hasRow = present(['row', 'reihe']).length > 0;
      const hasCol = present(['column', 'col', 'spalte']).length > 0;
      if (hasRow !== hasCol) return conflict('Reihe/Spalte');
      if (hasIndex && hasRow && Number.isInteger(index)
        && index !== row * MEMORY.cols + col) return conflict('Karte/Reihe/Spalte');
      return null;
    }
    if (isQuiz(st) && canonical === 'answer') {
      const e = aliasInts(['choice', 'answer_index', 'index', 'option',
        'option_index', 'antwort_index', 'answer_id'], 'Antwort');
      if (e) return e;
      const choice = intOf(body.choice ?? body.answer_index ?? body.index
        ?? body.option ?? body.option_index ?? body.antwort_index
        ?? body.answer_id);
      for (const f of ['answer', 'antwort', 'text']) {
        if (body[f] === undefined || body[f] === null) continue;
        if (typeof body[f] === 'number' || /^-?\d+$/.test(String(body[f]).trim())) {
          if (Number.isInteger(choice) && intOf(body[f]) !== choice) return conflict('Antwort');
        } else if (typeof body[f] === 'string' && Number.isInteger(choice)
          && st.question?.options?.[choice] !== body[f].trim()) {
          return conflict('Antwort');
        }
      }
      if (body.question_index !== undefined && body.question_index !== null) {
        const qi = intOf(body.question_index);
        if (!Number.isInteger(qi)) return bad('question_index');
        if (qi !== (st.round || 1) - 1) {
          return fail('Diese Antwort gehört zu einer alten Frage und wurde '
            + 'nicht für die neue Frage gewertet.', 409, 'stale_question');
        }
      }
      return null;
    }
    if (isMau(st) && canonical === 'play_card') {
      if (body.card !== undefined && body.card_id !== undefined
        && body.card !== null && body.card_id !== null
        && String(body.card) !== String(body.card_id)) return conflict('Karte');
      const wishes = present(['wish', 'wished_suit', 'suit'])
        .map((f) => String(body[f]));
      if (new Set(wishes).size > 1) return conflict('Wunschfarbe');
      const parts = mauCardParts(body.card ?? body.card_id);
      if (parts && parts.rank !== 'bube' && wishes.length) return bad('wish');
      return null;
    }
    if (isDomino(st) && canonical === 'play_tile') {
      const tileForms = [];
      for (const f of ['tile', 'tile_id', 'domino', 'stone']) {
        if (body[f] !== undefined && body[f] !== null) {
          tileForms.push(dominoTileParts(body[f])?.tile ?? null);
        }
      }
      if (present(['a', 'b', 'left', 'right', 'low', 'high']).length) {
        tileForms.push(dominoTileParts(body)?.tile ?? null);
      }
      if (tileForms.length > 1 && new Set(tileForms).size > 1) return conflict('Stein');
      const endMap = { left: 'left', links: 'left', right: 'right',
        rechts: 'right', start: 'start', center: 'start', centre: 'start',
        middle: 'start', mitte: 'start' };
      const ends = present(['end', 'side', 'position', 'ende'])
        .map((f) => endMap[String(body[f]).trim().toLowerCase()] ?? null);
      if (ends.length > 1 && new Set(ends).size > 1) return conflict('Ende');
      return null;
    }
    if (isKniffel(st)) {
      const normHeld = (v, indicesOk) => {
        // Snapshot 95 (KI4): Nicht-Array (999/'x'/null) war
        // undefined = "nicht angegeben" und wurde beim Wuerfeln
        // still ignoriert statt ehrlich abgelehnt.
        // Snapshot 98 (KI4): Laenge zuerst - 200k Nullen in kept
        // galten als gueltige Index-Liste und wurden teuer
        // durchsucht (Firewall). Mehr als 5 Wuerfel gibt es nicht.
        if (!Array.isArray(v) || v.length > KNIFFEL.dice) return null;
        if (v.length === KNIFFEL.dice
          && v.every((x) => typeof x === 'boolean' || x === 0 || x === 1)) {
          return v.map((x) => !!x);
        }
        if (indicesOk && v.every((x) => Number.isInteger(intOf(x))
          && intOf(x) >= 0 && intOf(x) < KNIFFEL.dice)) {
          return [0, 1, 2, 3, 4].map((i) => v.map(intOf).includes(i));
        }
        return null;
      };
      if (canonical === 'roll' || canonical === 'hold') {
        const held = body.held === undefined ? undefined : normHeld(body.held, false);
        const kept = body.kept === undefined ? undefined : normHeld(body.kept, true);
        if (held === null) return bad('held');
        if (kept === null) return bad('kept');
        if (held && kept && held.some((h, i) => h !== kept[i])) return conflict('held/kept');
        if (canonical === 'roll' && (st.roll_number || 0) < 1
          && (held || kept)?.some(Boolean)) {
          return fail('Erst würfeln, dann Würfel behalten – es wurde nichts gewürfelt.',
            409, 'not_rolled_yet');
        }
      }
      if (canonical === 'hold') {
        // Snapshot 98 (KI4): indices/keep strikt wie held/kept
        // (Riesen-/Muell-Listen wurden sonst im Zweig gelesen).
        for (const f of ['indices', 'keep']) {
          if (body[f] === undefined) continue;
          if (!Array.isArray(body[f]) || body[f].length > KNIFFEL.dice
            || body[f].some((x) => !Number.isInteger(intOf(x))
              || intOf(x) < 0 || intOf(x) >= KNIFFEL.dice)) return bad(f);
        }
        if (body.indices !== undefined && body.keep !== undefined
          && JSON.stringify(body.indices.map(intOf).sort())
            !== JSON.stringify(body.keep.map(intOf).sort())) {
          return conflict('indices/keep');
        }
        const forms = [(body.held !== undefined || body.kept !== undefined),
          (body.indices !== undefined || body.keep !== undefined),
          present(['index', 'die', 'wuerfel']).length > 0]
          .filter(Boolean).length;
        if (forms > 1) return conflict('Behalten-Angabe');
        return aliasInts(['index', 'die', 'wuerfel'], 'Würfel');
      }
      if (canonical === 'score'
        && body.category !== undefined && body.kategorie !== undefined
        && kniffelCategory(body.category) !== kniffelCategory(body.kategorie)) {
        return conflict('Kategorie');
      }
    }
    return null;
  } catch {
    return fail('Ungültiger Spielzug.',
      400, 'invalid_move');
  }
}

// Snapshot 98 (KI4): Idempotenz-Wrapper. Optionale move_id/
// client_move_id (Transportfeld, Format wie Voice-client_msg_id):
// Retry desselben Zugs (gleicher Sitz, gleiche ID, gleicher
// Fingerabdruck aus kanonischer Aktion + Zug-Feldern) liefert
// {ok:true, duplicate:true} ohne Doppelzug/Doppel-Award - auch
// nach dem Siegeszug (game_over). Gleiche ID mit anderem Zug ist
// ein ehrlicher 409 move_id_conflict ohne Mutation. Ohne move_id
// bleibt alles wie bisher (expected_version des Raums ist die
// andere Sicherung). Gespeichert werden die letzten 32 Zuege je
// Sitz geheim im Zustand (last_move_ids, SECRET_KEYS, nie in der View,
// gameInit loescht ihn); fehlgeschlagene Zuege speichern nichts,
// ein korrigierter Retry mit gleicher ID geht also durch.
const MOVE_ID_RE = /^[A-Za-z0-9._:-]{1,64}$/;
// Roher Fingerabdruck (Snapshot 98) - nur noch, um gespeicherte
// Alt-Marker (Snapshot <=100) exakt wiederzuerkennen.
function moveFingerprint(canonical, body, fields) {
  let nodes = 0;
  const safe = (v, depth) => {
    if (++nodes > 64 || depth > 4) return '"…"';
    if (v === null || typeof v === 'number' || typeof v === 'boolean') {
      return JSON.stringify(v);
    }
    if (typeof v === 'string') return JSON.stringify(v.slice(0, 128));
    if (Array.isArray(v)) {
      return `[${v.slice(0, 8).map((x) => safe(x, depth + 1)).join(',')}]`;
    }
    if (v && typeof v === 'object') {
      return `{${Object.keys(v).sort().slice(0, 8)
        .map((k) => `${JSON.stringify(k)}:${safe(v[k], depth + 1)}`).join(',')}}`;
    }
    return 'null';
  };
  const picked = {};
  for (const f of fields) if (body[f] !== undefined) picked[f] = body[f];
  const raw = `${canonical}|${safe(picked, 0)}`;
  return raw.length <= 1024 ? raw : `big:${repairHash(raw)}:${raw.length}`;
}
// Snapshot 101 (KI4): Kanonische Zug-Semantik fuer die Idempotenz.
// Alle vom Server akzeptierten Alias-Formen desselben Zugs muessen
// denselben Fingerabdruck geben, sonst meldet ein ehrlicher Retry
// (gleiches move_id, gleicher Zug, andere Feldform) faelschlich
// 409 move_id_conflict statt duplicate. Nur kleine, schon
// validierte Werte; Unlesbares bleibt als Roh-Marker stehen und
// kann nie mit einem echten Zug kollidieren.
function moveSemantic(st, canonical, body) {
  const intOf = (v) => (typeof v === 'number' && Number.isInteger(v) ? v
    : (typeof v === 'string' && /^-?\d+$/.test(v.trim())
      ? Number(v.trim()) : null));
  const rawOf = (v) => (v === undefined || v === null ? null
    : `s:${String(v).slice(0, 64)}`);
  const intOrRaw = (v) => intOf(v) ?? rawOf(v);
  const first = (fields) => {
    for (const f of fields) {
      if (body[f] !== undefined && body[f] !== null) return body[f];
    }
    return undefined;
  };
  const heldOf = () => {
    const norm = (v, indicesOk) => {
      if (!Array.isArray(v) || v.length > KNIFFEL.dice) return null;
      if (v.length === KNIFFEL.dice
        && v.every((x) => typeof x === 'boolean' || x === 0 || x === 1)) {
        return v.map((x) => !!x);
      }
      if (indicesOk && v.every((x) => intOf(x) !== null
        && intOf(x) >= 0 && intOf(x) < KNIFFEL.dice)) {
        return [0, 1, 2, 3, 4].map((i) => v.map(intOf).includes(i));
      }
      return null;
    };
    if (body.held !== undefined) return norm(body.held, false);
    if (body.kept !== undefined) return norm(body.kept, true);
    if (body.indices !== undefined) return norm(body.indices, true);
    if (body.keep !== undefined) return norm(body.keep, true);
    return undefined;
  };
  if (canonical === 'finish' || canonical === 'next'
    || canonical === 'tick' || canonical === 'animation_done'
    || canonical === 'draw_card'
    || canonical === 'draw_tile' || canonical === 'pass') return {};
  if (isLudo(st)) {
    return canonical === 'move' ? { token: intOrRaw(body.token) } : {};
  }
  if (isVier(st)) {
    return { column: intOrRaw(first(['column', 'col', 'spalte'])) };
  }
  if (isTtt(st)) {
    const cell = first(['cell', 'index', 'feld']);
    if (cell !== undefined) return { cell: intOrRaw(cell) };
    const row = intOf(first(['row', 'reihe']));
    const col = intOf(first(['column', 'col', 'spalte']));
    return { cell: row !== null && col !== null
      ? row * TTT.size + col : rawOf(`${row}/${col}`) };
  }
  if (isKniffel(st)) {
    if (canonical === 'roll') return { held: heldOf() ?? null };
    if (canonical === 'hold') {
      const held = heldOf();
      if (held !== undefined) return { held };
      // Snapshot 105 (KI4): Toggle-Form (gameActions: {index})
      // traegt auch die Ergebnis-Auswahl - ein Retry in der
      // held/kept-Array-Form des anderen Frontends ist derselbe
      // Zug (duplicate), nicht 409. held_before erlaubt die
      // umgekehrte Richtung (Set-Form zuerst, Toggle-Retry).
      const toggle = intOrRaw(first(['index', 'die', 'wuerfel']));
      const current = [0, 1, 2, 3, 4].map((i) => !!st.held?.[i]);
      const resulting = Number.isInteger(toggle) && toggle >= 0
        && toggle < KNIFFEL.dice
        ? current.map((h, i) => (i === toggle ? !h : h)) : null;
      return { toggle, held: resulting, held_before: current };
    }
    if (canonical === 'score') {
      const raw = first(['category', 'kategorie']);
      return { category: kniffelCategory(raw) ?? rawOf(raw) };
    }
    return {};
  }
  if (isMau(st)) {
    if (canonical !== 'play_card') return {};
    return { card: rawOf(first(['card', 'card_id'])),
      wish: rawOf(first(['wish', 'wished_suit', 'suit'])) };
  }
  if (isDomino(st)) {
    if (canonical !== 'play_tile') return {};
    const form = first(['tile', 'tile_id', 'domino', 'stone']);
    const parts = form !== undefined ? dominoTileParts(form)
      : dominoTileParts(body);
    const endMap = { left: 'left', links: 'left', right: 'right',
      rechts: 'right', start: 'start', center: 'start', centre: 'start',
      middle: 'start', mitte: 'start' };
    const rawEnd = first(['end', 'side', 'position', 'ende']);
    const endKey = rawEnd === undefined ? null
      : String(rawEnd).trim().toLowerCase();
    return { tile: parts ? parts.tile : rawOf(form),
      end: endKey && Object.prototype.hasOwnProperty.call(endMap, endKey)
        ? endMap[endKey] : (rawEnd === undefined ? null : rawOf(rawEnd)) };
  }
  if (isMemory(st)) {
    const index = first(['index', 'card_index', 'position', 'cell',
      'card', 'karte', 'pos']);
    if (index !== undefined) return { index: intOrRaw(index) };
    const row = intOf(first(['row', 'reihe']));
    const col = intOf(first(['column', 'col', 'spalte']));
    return { index: row !== null && col !== null
      ? row * MEMORY.cols + col : rawOf(`${row}/${col}`) };
  }
  if (isQuiz(st)) {
    if (canonical !== 'answer') return {};
    let choice = intOf(first(['choice', 'answer_index', 'index',
      'option', 'option_index', 'antwort_index', 'answer_id']));
    let text = null;
    const rawText = first(['answer', 'antwort', 'text']);
    if (rawText !== undefined) {
      if (intOf(rawText) !== null) choice = choice ?? intOf(rawText);
      else if (typeof rawText === 'string') text = rawText.trim();
    }
    // Antwort-Text des gewaehlten Index mitfuehren, damit ein Retry
    // per Text (oder umgekehrt) als derselbe Zug erkannt wird.
    if (text === null && choice !== null
      && typeof st.question?.options?.[choice] === 'string') {
      text = st.question.options[choice];
    }
    return { choice, text };
  }
  return {};
}
function moveSemanticEqual(st, canonical, a, b) {
  if (!a || !b) return false;
  if (isKniffel(st) && canonical === 'hold') {
    // Snapshot 105 (KI4): Toggle- und Set-Form desselben
    // Behaltens sind derselbe Zug. a = gespeicherter Marker,
    // b = Retry. Alt-Marker (<=104) kennen nur {toggle} bzw.
    // {held} - die Kreuz-Regeln unten decken sie mit ab:
    // Set-Retry auf die schon stehende Auswahl bzw. Toggle-
    // Retry, dessen Ausgangs-Auswahl die gespeicherte ist.
    const heldEq = (x, y) => Array.isArray(x) && Array.isArray(y)
      && JSON.stringify(x) === JSON.stringify(y);
    if (heldEq(a.held, b.held)) return true;
    if (a.toggle != null && a.toggle === b.toggle) return true;
    const current = [0, 1, 2, 3, 4].map((i) => !!st.held?.[i]);
    if (a.toggle != null && b.toggle == null
      && heldEq(b.held, current)) return true;
    if (a.toggle == null && b.toggle != null
      && heldEq(a.held, b.held_before)) return true;
    return false;
  }
  if (isQuiz(st) && canonical === 'answer') {
    return (a.choice !== null && a.choice !== undefined
        && a.choice === b.choice)
      || (!!a.text && a.text === b.text);
  }
  if (isDomino(st) && canonical === 'play_tile') {
    // Ende weggelassen (Server waehlt das einzig passende) oder
    // Eroeffnung (jedes Ende heisst start) ist derselbe Zug wie
    // die explizite Angabe.
    return a.tile === b.tile
      && (a.end === b.end || a.end === null || b.end === null
        || a.end === 'start' || b.end === 'start');
  }
  return JSON.stringify(a) === JSON.stringify(b);
}
// Gespeicherten Marker lesen: v2 (Snapshot 101) direkt, Alt-Format
// (Snapshot <=100, rohe Feldnamen) ueber seine Feld-JSON in dieselbe
// Semantik uebersetzt. big:-Hash-Marker sind nicht uebersetzbar und
// werden nur exakt verglichen (legacyRaw).
function storedMoveSemantic(st, canonical, fingerprint) {
  if (typeof fingerprint !== 'string') return null;
  const v2 = `v2|${canonical}|`;
  if (fingerprint.startsWith(v2)) {
    try { return JSON.parse(fingerprint.slice(v2.length)); }
    catch { return null; }
  }
  const legacy = `${canonical}|`;
  if (fingerprint.startsWith(legacy)) {
    try {
      const body = JSON.parse(fingerprint.slice(legacy.length));
      if (body && typeof body === 'object' && !Array.isArray(body)) {
        return moveSemantic(st, canonical, body);
      }
    } catch { /* big:-Hash oder kaputt: nur Exakt-Vergleich */ }
  }
  return null;
}
export function gamePlay(st, seat, isHost, action, body = {}, awards = []) {
  const done129 = (r) => { sanitizeGameAwards(awards); return r; };
  let moveId = null;
  try {
    if (body && typeof body === 'object' && !Array.isArray(body)) {
      const ids = [body.move_id, body.client_move_id]
        .filter((v) => v !== undefined && v !== null);
      if (ids.length && ids.every((id) => typeof id === 'string'
        && MOVE_ID_RE.test(id)) && new Set(ids).size === 1) moveId = ids[0];
    }
  } catch { moveId = null; } // werfender Getter: Innenpfad meldet ehrlich
  if (!moveId || !st || typeof st !== 'object' || Array.isArray(st)) {
    return done129(gamePlayInner(st, seat, isHost, action, body, awards));
  }
  st = normalizeState(st);
  let effAction = action;
  try {
    if (action === 'move' && typeof body.action === 'string'
      && (isMemory(st) || isMau(st) || isDomino(st) || isQuiz(st))) {
      effAction = body.action;
    }
  } catch { /* Innenpfad validiert */ }
  const aliases = MOVE_ALIASES[st.type];
  const canonical = aliases && typeof effAction === 'string'
    && Object.prototype.hasOwnProperty.call(aliases, effAction)
    ? aliases[effAction] : (effAction === 'finish' ? 'finish' : null);
  const seatId = seatKey(seat);
  if (!canonical || !isActive(st) || !seatId
    || !st.players.some((p) => p.seat === seatId)) {
    return done129(gamePlayInner(st, seat, isHost, action, body, awards));
  }
  // Snapshot 101 (KI4): Auch ein Retry wird ehrlich validiert,
  // BEVOR der Duplicate-Kurzschluss antwortet - Override-Felder
  // (Wuerfel/Sieger/Richtigkeit), widerspruechliche Aliase,
  // Riesen-Werte oder zu viele Felder im Retry sind ein Fehler
  // ohne Mutation, kein ok/duplicate. validateMoveBody mutiert
  // nichts; Feldzahl-Kappe wie im Innenpfad.
  let semantic, legacyRaw;
  try {
    let fieldCount = 0;
    for (const key in body) { if (++fieldCount > 32) break; }
    if (fieldCount > 32) {
      return done129(gamePlayInner(st, seat, isHost, action, body, awards));
    }
    const copy = { ...body };
    const bodyError = validateMoveBody(st, effAction, copy,
      (m, c = 400, code) => ({ error: gameError(c, code, m) })); // 112: reason/retryable
    if (bodyError) return done129(bodyError);
    semantic = moveSemantic(st, canonical, copy);
    legacyRaw = moveFingerprint(canonical, copy,
      MOVE_FIELDS[st.type]?.[canonical] || []);
  } catch {
    return done129(gamePlayInner(st, seat, isHost, action, body, awards));
  }
  const fingerprint = `v2|${canonical}|${JSON.stringify(semantic)}`;
  // Snapshot 102 (KI4): In der ganzen Marker-Historie des Sitzes
  // suchen (letzte 32 move_ids), nicht nur im letzten Zug - ein
  // verspaeteter Retry nach Zwischenzuegen wurde sonst erneut
  // ausgefuehrt. Alt-Marker ohne history = ein Eintrag.
  const prev = st.last_move_ids?.[seatId];
  const prevEntries = prev
    ? (Array.isArray(prev.history) && prev.history.length
      ? prev.history : [prev]) : [];
  const prevEntry = prevEntries.find((e) => e && e.id === moveId);
  if (prevEntry) {
    const prevSemantic = storedMoveSemantic(st, canonical,
      prevEntry.fingerprint);
    if (prevEntry.fingerprint === fingerprint
      || prevEntry.fingerprint === legacyRaw
      || moveSemanticEqual(st, canonical, prevSemantic, semantic)) {
      return done129({ ok: true, duplicate: true, action: canonical, seat: seatId,
        ...(st.game_over ? { status: 'ended',
          winner_seat: st.winner_seat ?? null, draw: !!st.draw,
          tied_seats: [...(st.tied_seats || [])] } : {}) });
    }
    return done129({ error: gameError(409, 'move_id_conflict',
      'move_id schon für anderen Zug verwendet.') }); // 112: retryable false
  }
  const result = gamePlayInner(st, seat, isHost, action, body, awards);
  if (result && !result.error) {
    st.last_move_ids = seatMap(st.last_move_ids);
    // Snapshot 102 (KI4): Marker an die Historie anhaengen
    // (Kappe 32 je Sitz, aelteste fallen raus), Kopf = neuester.
    const history = [...prevEntries.filter((e) => e && e.id !== moveId),
      { id: moveId, fingerprint }].slice(-32);
    st.last_move_ids[seatId] = { id: moveId, fingerprint, history };
  }
  return done129(result);
}

// awards: [seat, punkte, sieg] fuer die Handler (Wallet/Punkte).
function gamePlayInner(st, seat, isHost, action, body = {}, awards = [],
  opts = {}) { // Snapshot 106: opts nur intern (System-Timeout)
  const fail = (m, c = 400, code) => ({ error: gameError(c, code, m) }); // 112: reason/retryable an jedem Fehler
  // Snapshot 95 (KI4): Host ist nur echtes true (Aufrufer liefern
  // Boolean; 'false'/1/{} beendeten sonst als Host). Skalar-/
  // Array-Body wird ehrlich abgelehnt statt still als {} zu
  // wuerfeln, und der Body wird einmal als flache Kopie gelesen:
  // werfende Getter/Proxies warfen sonst vor validateMoveBody
  // (body.action bei 'move') bzw. erst im Spiel-Zweig, und nicht
  // enumerierbare Felder umgingen die Override-Pruefung. Alles
  // vor normalizeState, damit ein solcher Fehlerzug den Zustand
  // gar nicht erst anfasst.
  isHost = isHost === true;
  if (body == null) body = {}; // Snapshot 68: kein Throw bei null
  if (typeof body !== 'object' || Array.isArray(body)) {
    return fail('Ungültiger Spielzug.', 400, 'unsupported_field');
  }
  // Snapshot 98 (KI4) Firewall: Aktion/Feldzahl kappen, BEVOR
  // kopiert/normalisiert wird (50k Body-Keys kosteten sonst
  // Spread + Validierung je Request; legitime Zuege haben <10).
  if (typeof action === 'string' && action.length > 32) {
    return fail('Ungültiger Spielzug.',
      400, 'invalid_action');
  }
  try {
    // Zaehlen mit Abbruch statt Object.keys-Array (50k Keys
    // bauten sonst erst die ganze Liste, bevor abgelehnt wurde).
    let fieldCount = 0;
    for (const key in body) { if (++fieldCount > 32) break; }
    if (fieldCount > 32) {
      return fail('Ungültiger Spielzug: zu viele Felder.', 400, 'unsupported_field');
    }
  } catch {
    return fail('Ungültiger Spielzug.',
      400, 'invalid_move');
  }
  try { body = { ...body }; } catch {
    return fail('Ungültiger Spielzug.',
      400, 'invalid_move');
  }
  st = normalizeState(st); // Snapshot 70: kaputter State wirft nie
  awards = cleanAwards(awards); // Snapshot 73/96: kein Throw bei kaputtem awards
  if (action === 'move' && typeof body.action === 'string'
    && (isMemory(st) || isMau(st) || isDomino(st) || isQuiz(st))) action = body.action;
  const idx = st.players.findIndex((p) => p.seat === seatKey(seat));
  const bodyError = validateMoveBody(st, action, body, fail); // Snapshot 92
  if (bodyError) return bodyError;
  if (!isActive(st)) {
    if (action === 'finish' && isHost) { // alten Raum ehrlich schliessen, kein Gewinner/Punkte
      stripSecrets(st);
      st.game_over = true; st.winner_seat = null; st.message = GAME_REBUILDING_MESSAGE;
      clearEndedOpenMove(st); // Snapshot 84 (KI4)
      return { ok: true, status: 'ended' };
    }
    return fail(GAME_REBUILDING_MESSAGE, 410, 'game_rebuilding');
  }
  if (idx < 0 && !(isHost && (action === 'finish' || ((isQuiz(st) || isLudo(st)) && (action === 'tick' || action === 'animation_done'))))) return fail('Du hast keinen Spielplatz in diesem Spiel.', 403, 'not_a_player');
  // Snapshot 68 (KI4): pending Award (Kniffel) vor dem game_over-
  // Fehler ausliefern, sonst geht er verloren.
  if (st.game_over && takePendingAwards(st, awards)) {
    return { ok: true, status: 'ended', winner_seat: st.winner_seat ?? null,
      draw: !!st.draw, tied_seats: [...(st.tied_seats || [])] };
  }
  if (st.game_over) {
    // Snapshot 71 (KI4): Host-Finish nach Spielende ist idempotent
    // ok (keine neuen Awards) - sonst blieb ein Raum, dessen Spiel
    // per Leave/Altbestand schon ended war, fuer immer unschliessbar
    // (App/Live bekamen 409 statt status ended).
    if (action === 'finish' && isHost) {
      return { ok: true, status: 'ended', winner_seat: st.winner_seat ?? null,
        draw: !!st.draw, tied_seats: [...(st.tied_seats || [])] };
    }
    return fail('Das Spiel ist schon beendet.', 409, 'game_over');
  }
  const me = st.players[idx];
  if (me?.left && action !== 'finish'
    && !(isLudo(st) && (action === 'tick'
      || action === 'animation_done'))) return fail('Du hast dieses Spiel verlassen.', 403, 'player_left');
  // Snapshot 71 (KI4): In der Lobby wird nicht gespielt (Zuschauer/
  // Zurueck/Leave duerfen keinen Zug ausloesen); nur Host-Finish
  // schliesst den Warteraum ehrlich ohne Sieger/Awards.
  if ((st.phase === 'waiting' || st.phase === 'lobby') && action !== 'finish') {
    return fail('Das Spiel ist noch nicht gestartet.', 409, 'not_started');
  }
  if (action === 'finish') {
    if (!isHost) return fail('Nur der Host beendet das Spiel.', 403, 'host_only'); // Snapshot 114: ehrlicher Code
    if (st.phase === 'waiting' || st.phase === 'lobby'
      // Snapshot 78 (KI4): ungueltige Spielerzahl (Altbestand) -
      // ehrlich schliessen ohne Sieger/Award aus Alt-Punkten.
      || st.players.length < GAMES[st.type].min
      || st.players.length > GAMES[st.type].max) {
      st.game_over = true; st.phase = 'ended';
      st.winner_seat = null; st.draw = false; st.tied_seats = [];
      clearEndedOpenMove(st); // Snapshot 84 (KI4)
      st.message = 'Spiel beendet';
      return { ok: true, status: 'ended', winner_seat: null, draw: false, tied_seats: [] };
    }
    if (isQuiz(st)) {
      // Laufende Frage wird unbewertet aufgeloest (Antwort zeigen,
      // keine Punkte fuer die abgebrochene Runde), Gewinner nach
      // bisherigen Punkten, Award wie sonst beim Host-Ende (+5).
      const now = Date.now();
      if (st.phase === 'question' && st.question && st.quiz_secret) {
        const correctIndex = st.quiz_secret.correct_index;
        const reveal = { round: st.round, total_rounds: QUIZ.rounds,
          question: st.question.text, category: st.question.category,
          difficulty: st.question.difficulty,
          options: [...st.question.options],
          correct_index: correctIndex,
          correct_answer: st.question.options[correctIndex],
          explanation: st.question.explanation || `Richtige Antwort: ${st.question.options[correctIndex]}`,
          reason: 'host_finish',
          results: st.players.map((pl) => {
            const a = st.quiz_answers?.[pl.seat] || null;
            return { seat: pl.seat, name: playerName(pl),
              is_ai: !!pl.is_ai, is_bot: !!pl.is_ai, // Snapshot 118
              bot_label: botLabel(pl),
              is_test_bot: !pl.is_ai && testBotFlag(pl.is_test_bot), answered: !!a,
              choice: a ? a.choice : null,
              correct: !!a && a.choice === correctIndex, points: 0,
              elapsed_ms: a ? a.elapsed_ms : null,
              score: Number(st.scores[pl.seat] || 0) };
          }), revealed_at: now };
        st.history = [...(Array.isArray(st.history) ? st.history : []), reveal];
        st.last_reveal = reveal;
      }
      delete st.quiz_secret; st.quiz_answers = seatMap(); st.quiz_bot_plan = seatMap();
      // Snapshot 69 (KI4): Gegangene werden nicht Sieger/Award-Empfaenger.
      const contendersQ = st.players.filter((pl) => !pl.left);
      const sortedQ = contendersQ // Snapshot 98: kein Geist-Sieger
        .map((pl) => [pl.seat, Number(st.scores[pl.seat] || 0)])
        .sort((a, b) => b[1] - a[1]);
      // Snapshot 77 (KI4): 0:0 ist kein Unentschieden (Award-
      // Farming per Start+Finish), erst echte Punkte zaehlen.
      const tieQ = sortedQ.length > 1 && sortedQ[0][1] > 0
        && sortedQ[0][1] === sortedQ[1][1];
      st.winner_seat = sortedQ[0] && sortedQ[0][1] > 0 && !tieQ ? sortedQ[0][0] : null;
      st.draw = !!tieQ;
      st.tied_seats = tieQ
        ? sortedQ.filter((x) => x[1] === sortedQ[0][1]).map((x) => x[0]) : [];
      st.message = st.winner_seat
        ? `🏆 ${playerName(st.players.find((pl) => pl.seat === st.winner_seat))} gewinnt das Quiz mit ${sortedQ[0][1]} Punkten`
        : (tieQ ? '🤝 Unentschieden beim Quiz – Spiel beendet'
          : 'Quiz beendet – noch keine Punkte, kein Sieger');
      if (st.winner_seat) awards.push([st.winner_seat, 5, true]);
      else if (tieQ) for (const seatId of st.tied_seats) awards.push([seatId, 5, false]);
      st.game_over = true; st.phase = 'ended'; st.reveal_until = null;
      quizSync(st);
      clearEndedOpenMove(st); // Snapshot 84 (KI4)
      return { ok: true, status: 'ended', winner_seat: st.winner_seat,
        draw: !!st.draw, tied_seats: [...st.tied_seats] };
    }
    const contenders = st.players.filter((p) => !p.left);
    const sorted = contenders // Snapshot 98: kein Geist-Sieger
      .map((p) => [p.seat, Number(st.scores[p.seat] || 0)]).sort((a, b) => b[1] - a[1]);
    // Snapshot 77 (KI4): 0:0 ist kein Unentschieden - bei Mau-Mau/
    // Domino/Vier/Tic-Tac-Toe steht es bis zum echten Ende immer
    // 0:0, Host-Finish gab sonst allen +5 fuers Nichtspielen.
    const tie = sorted.length > 1 && sorted[0][1] > 0
      && sorted[0][1] === sorted[1][1];
    st.winner_seat = sorted[0] && sorted[0][1] > 0 && !tie ? sorted[0][0] : null;
    st.draw = !!tie;
    st.tied_seats = tie ? sorted.filter((x) => x[1] === sorted[0][1]).map((x) => x[0]) : [];
    st.message = st.winner_seat
      ? `🏆 ${playerName(st.players.find((p) => p.seat === st.winner_seat))} gewinnt mit ${sorted[0][1]} Punkten`
      : (tie ? '🤝 Unentschieden – Spiel beendet'
        : 'Spiel beendet – noch keine Punkte, kein Sieger');
    // Snapshot 70 (KI4): Host-Bonus ist nur Wallet-Award, kein
    // Spielstand - vorher stand der Sieger mit +5 im Score, aber
    // Nachricht/Unentschieden/Quiz ohne, Ranking widersprach sich.
    if (st.winner_seat) awards.push([st.winner_seat, 5, true]);
    else if (tie) for (const seatId of st.tied_seats) awards.push([seatId, 5, false]);
    st.game_over = true; st.phase = 'ended'; st.movable = []; st.legal_columns = []; st.legal_cells = [];
    st.can_roll = false; st.can_score = false; st.can_draw = false; st.can_pass = false;
    if (isMau(st)) mauSync(st);
    if (isDomino(st)) dominoSync(st);
    if (isMemory(st)) memorySync(st);
    clearEndedOpenMove(st); // Snapshot 84 (KI4): after_draw/drawn_card nicht im Ende-Zustand
    return { ok: true, status: 'ended' };
  }
  if (isQuiz(st)) {
    // Alle antworten gleichzeitig (kein Zugwechsel). Aktionen:
    // 'answer' {choice:0..3} (Aliase unten, Antwort-Text geht auch),
    // 'next' (nur Host, nach der Aufloesung), 'tick' (Timer/Bots
    // serverseitig ausloesen). Zuschauer haben keinen Sitz (oben
    // not_a_player). Client-Zeit/Punkte/Richtigkeit werden ignoriert.
    const actMap = { answer: 'answer', quiz_answer: 'answer',
      antwort: 'answer', choose: 'answer', select_answer: 'answer',
      pick: 'answer', answer_question: 'answer',
      choose_answer: 'answer', submit_answer: 'answer',
      pick_answer: 'answer', next: 'next', next_question: 'next',
      advance: 'next', weiter: 'next', tick: 'tick' };
    // Snapshot 68 (KI4): '__proto__'/'constructor' sind keine Aktionen
    // (Objekt-Lookup lieferte sonst Object.prototype als Wahr-Wert).
    const act = Object.prototype.hasOwnProperty.call(actMap, action) ? actMap[action] : undefined;
    if (!act) return fail('Spiel-Aktion nicht gefunden.', 404, 'action_not_found');
    if (st.players.length < 2 || st.players.length > 4) {
      return fail('Quiz braucht 2 bis 4 Spieler.', 409, 'not_enough_players');
    }
    const now = Date.now();
    if (act === 'tick') {
      const out = quizAdvance(st, now, 'normal', awards);
      return { ok: true, action: 'tick', tick: true, phase: st.phase,
        round: st.round, total_rounds: QUIZ.rounds,
        answer_count: st.answer_count, moves: out.moves,
        ...(st.game_over ? { status: 'ended', winner_seat: st.winner_seat,
          draw: !!st.draw, tied_seats: [...(st.tied_seats || [])] } : {}) };
    }
    if (act === 'next') {
      if (!isHost) return fail('Nur der Host startet die nächste Frage.', 403, 'host_only');
      const roundBefore = st.round;
      quizAdvance(st, now, 'normal', awards); // Zeit um? erst aufloesen
      if (st.game_over) {
        return { ok: true, status: 'ended', action: 'next',
          phase: st.phase, round: st.round,
          winner_seat: st.winner_seat, draw: !!st.draw };
      }
      // Snapshot 83 (KI4): War die Aufloesung schon vorbei
      // (reveal_until abgelaufen), startet quizAdvance die naechste
      // Frage selbst - 'next' meldete dann 409 question_running,
      // obwohl der Zustand schon mutiert war. Das Backend verwirft
      // Mutationen bei Fehlern, also scheiterte jeder Retry gleich
      // (angebotene Aktion ging nie). Jetzt ehrlich ok mit der
      // bereits gestarteten Frage.
      if (st.phase === 'question' && st.round > roundBefore) {
        return { ok: true, action: 'next', phase: st.phase,
          round: st.round, total_rounds: QUIZ.rounds,
          question: { ...st.question, options: [...st.question.options] },
          question_started_at: st.question_started_at,
          deadline_at: st.deadline_at, time_limit_ms: QUIZ.time_limit_ms };
      }
      if (st.phase !== 'reveal') {
        return fail('Frage läuft noch.',
          409, 'question_running');
      }
      st.round = Math.min(QUIZ.rounds, st.round + 1);
      quizStartQuestion(st, now);
      return { ok: true, action: 'next', phase: st.phase,
        round: st.round, total_rounds: QUIZ.rounds,
        question: { ...st.question, options: [...st.question.options] },
        question_started_at: st.question_started_at,
        deadline_at: st.deadline_at, time_limit_ms: QUIZ.time_limit_ms };
    }
    // answer
    if (st.phase === 'waiting' || !st.question) {
      return fail('Das Spiel ist noch nicht gestartet.', 409, 'not_started');
    }
    if (st.phase !== 'question') {
      return fail('Die Auflösung läuft schon – nächste Frage gleich.', 409, 'wrong_phase');
    }
    if (now > st.deadline_at) {
      // Ehrlich zu spaet; die Aufloesung loest tick/runBots aus
      // (Fehler-Antworten speichern keinen Zustand).
      return fail('Zeit um – die Antwort kam zu spät.', 409, 'answer_too_late');
    }
    if (st.quiz_answers?.[me.seat]) {
      return fail('Du hast schon geantwortet – ändern geht nicht.', 409, 'already_answered');
    }
    const intOf = (v) => typeof v === 'number' ? v
      : (typeof v === 'string' && /^-?\d+$/.test(v.trim()) ? Number(v.trim()) : NaN);
    let choice = intOf(body.choice ?? body.answer_index ?? body.index
      ?? body.option ?? body.option_index ?? body.antwort_index
      ?? body.answer_id);
    if (!Number.isInteger(choice)) {
      const text = body.answer ?? body.antwort ?? body.text;
      if (typeof text === 'string') choice = st.question.options.indexOf(text.trim());
    }
    if (!Number.isInteger(choice) || choice < 0 || choice >= QUIZ.options) {
      return fail('Antwort bitte choice 0 bis 3.', 400, 'invalid_answer');
    }
    const elapsed = now - st.question_started_at;
    quizSubmit(st, me.seat, choice, elapsed, now);
    // Faellige Bots / alle geantwortet = sofortige Aufloesung.
    const out = quizAdvance(st, now, 'normal', awards);
    const revealed = st.phase !== 'question';
    const myResult = revealed && st.last_reveal
      ? st.last_reveal.results.find((r) => r.seat === me.seat) : null;
    return { ok: true, seat: me.seat, action: 'answer', answered: true,
      choice, elapsed_ms: Math.round(elapsed), phase: st.phase,
      round: st.round, total_rounds: QUIZ.rounds,
      answer_count: st.answer_count, revealed,
      // Richtigkeit/Punkte erst nach der Aufloesung verraten.
      ...(revealed && myResult ? { correct: myResult.correct,
        points: myResult.points, score: myResult.score,
        correct_index: st.last_reveal.correct_index,
        correct_answer: st.last_reveal.correct_answer,
        last_reveal: JSON.parse(JSON.stringify(st.last_reveal)) } : {}), // Snapshot 93: Kopie
      ...(out.moves.length ? { moves: out.moves } : {}),
      ...(st.game_over ? { status: 'ended', winner_seat: st.winner_seat,
        draw: !!st.draw, tied_seats: [...(st.tied_seats || [])] } : {}) };
  }
  if (isMemory(st)) {
    // Zug = eine verdeckte Karte aufdecken. Zuschauer haben keinen
    // Sitz (oben not_a_player abgelehnt). Client-Angaben zu Symbol/
    // Punkten werden ignoriert, alles entscheidet der Server.
    const actMap = { flip_card: 'flip_card', flip: 'flip_card',
      turn_card: 'flip_card', reveal: 'flip_card',
      open_card: 'flip_card', open: 'flip_card', card: 'flip_card',
      move: 'flip_card' };
    const act = Object.prototype.hasOwnProperty.call(actMap, action) ? actMap[action] : undefined;
    if (!act) return fail('Spiel-Aktion nicht gefunden.', 404, 'action_not_found');
    if (st.players.length < 2 || st.players.length > 4) {
      return fail('Memory braucht 2 bis 4 Spieler.', 409, 'not_enough_players');
    }
    if (st.turn !== idx) return fail('Du bist nicht am Zug.', 409, 'not_your_turn');
    if (!memoryDeckValid(st.memory_cards)) {
      return fail('Das Spiel ist noch nicht gestartet.', 409, 'not_started');
    }
    const intOf = (v) => typeof v === 'number' ? v
      : (typeof v === 'string' && /^-?\d+$/.test(v.trim()) ? Number(v.trim()) : NaN);
    let index = intOf(body.index ?? body.card_index ?? body.position
      ?? body.cell ?? body.card ?? body.karte ?? body.pos);
    const row = intOf(body.row ?? body.reihe);
    const column = intOf(body.column ?? body.col ?? body.spalte);
    if (!Number.isInteger(index) && Number.isInteger(row) && Number.isInteger(column)) {
      if (row < 0 || row >= MEMORY.rows || column < 0 || column >= MEMORY.cols) {
        return fail('Karte bitte gültige Reihe/Spalte.', 400, 'invalid_card_index');
      }
      index = row * MEMORY.cols + column;
    }
    if (!Number.isInteger(index) || index < 0 || index >= MEMORY.cards) {
      return fail(`Karte bitte Index 0 bis ${MEMORY.cards - 1}.`, 400, 'invalid_card_index');
    }
    if (st.matched.includes(index)) {
      return fail('Dieses Paar ist schon gefunden.', 409, 'card_matched');
    }
    if (st.flipped.includes(index)) {
      return fail('Karte liegt schon offen. Bitte andere wählen.',
        409, 'card_already_open');
    }
    const symbol = st.memory_cards[index];
    if (!st.flipped.length) st.last_reveal = null; // neuer Versuch
    st.flipped.push(index);
    st.move_count++;
    memoryObserve(st, index); // oeffentlich gesehen (Bot-Gedaechtnis)
    if (st.flipped.length === 1) {
      st.last_move = { seat: me.seat, action: 'flip_card', index, matched: null };
      memorySync(st);
      st.message = `🧠 ${playerName(me)} deckt ${symbol} auf – zweite Karte suchen!`;
      return { ok: true, seat: me.seat, action: 'flip_card', index,
        card_index: index, symbol, face_up: true, matched: false,
        flipped: [...st.flipped], pairs: { ...st.pairs },
        found_pairs: st.found_pairs, remaining_pairs: st.remaining_pairs };
    }
    // Zweite Karte: Paar oder zurueck + Zugwechsel, nur serverseitig.
    const [first, second] = st.flipped;
    const firstSymbol = st.memory_cards[first];
    st.attempts++;
    st.flipped = [];
    st.last_reveal = { seat: me.seat,
      cards: [{ index: first, symbol: firstSymbol },
        { index: second, symbol }],
      matched: firstSymbol === symbol };
    if (firstSymbol === symbol) { // Paar: Punkte + nochmal dran
      st.matched_pairs.push({ seat: me.seat, cards: [first, second], symbol });
      st.matched = st.matched_pairs.flatMap((pair) => pair.cards);
      st.memory_seen = st.memory_seen
        .filter((e) => e.index !== first && e.index !== second);
      st.scores[me.seat] = Number(st.scores[me.seat] || 0)
        + MEMORY.points_per_pair;
      st.last_move = { seat: me.seat, action: 'flip_card', index, matched: true };
      if (st.matched.length >= MEMORY.cards) {
        const end = memoryFinish(st, awards);
        return { ok: true, status: 'ended', seat: me.seat,
          action: 'flip_card', index, card_index: index, symbol,
          matched: true, pair: [first, second],
          points: MEMORY.points_per_pair, score: st.scores[me.seat],
          pairs: { ...st.pairs }, found_pairs: st.found_pairs,
          remaining_pairs: 0, winner_seat: end.winner_seat,
          draw: end.draw, tied_seats: [...st.tied_seats] };
      }
      memorySync(st);
      st.message = `🧠 ${playerName(me)} findet das Paar ${symbol} `
        + `(+${MEMORY.points_per_pair} Punkte, ${st.pairs[me.seat]} `
        + `${st.pairs[me.seat] === 1 ? 'Paar' : 'Paare'}) und ist nochmal dran!`;
      return { ok: true, seat: me.seat, action: 'flip_card', index,
        card_index: index, symbol, matched: true, pair: [first, second],
        points: MEMORY.points_per_pair, score: st.scores[me.seat],
        flipped: [], pairs: { ...st.pairs },
        found_pairs: st.found_pairs, remaining_pairs: st.remaining_pairs,
        again: true };
    }
    // Kein Paar: Karten drehen sich zurueck, naechster aktiver Sitz.
    st.last_move = { seat: me.seat, action: 'flip_card', index, matched: false };
    memoryAdvance(st);
    memorySync(st);
    st.message = `🧠 ${playerName(me)} deckt ${firstSymbol} und ${symbol} auf – kein Paar, `
      + `${playerName(st.players[st.turn])} ist am Zug`;
    return { ok: true, seat: me.seat, action: 'flip_card', index,
      card_index: index, symbol, matched: false,
      revealed: st.last_reveal.cards.map((c) => ({ ...c })),
      flipped: [], pairs: { ...st.pairs },
      found_pairs: st.found_pairs, remaining_pairs: st.remaining_pairs,
      next_seat: st.players[st.turn]?.seat ?? null };
  }
  if (isDomino(st)) {
    // Zug = Stein an ein Ende legen / ziehen / passen.
    // Zuschauer haben keinen Sitz (oben not_a_player abgelehnt).
    const actMap = { play_tile: 'play_tile', play: 'play_tile',
      place: 'play_tile', place_tile: 'play_tile', lay: 'play_tile',
      draw_tile: 'draw_tile', draw: 'draw_tile',
      draw_stone: 'draw_tile', pass: 'pass' };
    const act = Object.prototype.hasOwnProperty.call(actMap, action) ? actMap[action] : undefined;
    if (!act) return fail('Spiel-Aktion nicht gefunden.', 404, 'action_not_found');
    if (st.players.length < 2 || st.players.length > 4) {
      return fail('Domino braucht 2 bis 4 Spieler.', 409, 'not_enough_players');
    }
    if (st.turn !== idx) return fail('Du bist nicht am Zug.', 409, 'not_your_turn');
    if (!st.players.some((p) => st.hands[p.seat].length > 0)) {
      return fail('Das Spiel ist noch nicht gestartet.', 409, 'not_started');
    }
    const hand = st.hands[me.seat];
    const legal = dominoLegalMoves(st, me.seat);
    if (act === 'play_tile') {
      const parts = dominoTileParts(body.tile ?? body.tile_id ?? body.domino
        ?? body.stone ?? body);
      if (!parts || !hand.includes(parts.tile)) {
        return fail('Diesen Stein hast du nicht auf der Hand.', 409, 'tile_not_in_hand');
      }
      const rawEnd = body.end ?? body.side ?? body.position ?? body.ende;
      const endMap = { left: 'left', links: 'left', right: 'right', rechts: 'right',
        start: 'start', center: 'start', centre: 'start',
        middle: 'start', mitte: 'start' };
      const endKey = rawEnd == null ? null : String(rawEnd).trim().toLowerCase();
      let end = endKey && Object.prototype.hasOwnProperty.call(endMap, endKey)
        ? endMap[endKey] : null;
      if (rawEnd != null && !end) {
        return fail('Ende bitte left (links) oder right (rechts).', 400, 'invalid_end');
      }
      const options = legal.filter((m) => m.tile === parts.tile);
      if (!options.length) {
        return fail(st.chain.length
          ? `Dieser Stein passt an kein Ende (links ${st.left_end}, rechts ${st.right_end}).`
          : 'Der höchste Pasch muss als erster Stein gelegt werden.',
          409, 'illegal_tile');
      }
      if (!end) {
        if (options.length > 1) {
          return fail('Stein passt an beide Enden – bitte Ende wählen.',
            400, 'end_required');
        }
        end = options[0].end;
      }
      const move = options.find((m) => m.end === end)
        || (options[0].end === 'start' ? options[0] : null); // Eroeffnung: Ende egal
      if (!move) {
        return fail(`Dieser Stein passt nicht ans ${end === 'left' ? 'linke' : 'rechte'} Ende.`,
          409, 'illegal_tile');
      }
      hand.splice(hand.indexOf(parts.tile), 1);
      let placed;
      if (move.end === 'start') {
        placed = { tile: parts.tile, a: parts.a, b: parts.b,
          left: parts.a, right: parts.b, is_double: parts.is_double, seat: me.seat };
        st.chain = [placed];
        st.opening_tile = null;
      } else if (move.end === 'left') {
        placed = { tile: parts.tile, a: parts.a, b: parts.b,
          left: move.new_left_end, right: st.left_end,
          is_double: parts.is_double, seat: me.seat };
        st.chain.unshift(placed);
      } else {
        placed = { tile: parts.tile, a: parts.a, b: parts.b,
          left: st.right_end, right: move.new_right_end,
          is_double: parts.is_double, seat: me.seat };
        st.chain.push(placed);
      }
      st.move_count++;
      st.consecutive_passes = 0;
      st.last_move = { seat: me.seat, action: 'play_tile', tile: parts.tile, end: move.end };
      if (!hand.length) { // Sieg: Hand leer, Punkte = Restpunkte der anderen
        const points = dominoFinish(st, me, awards, false);
        return { ok: true, status: 'ended', seat: me.seat, action: 'play_tile',
          tile: parts.tile, end: move.end, points, winner_seat: me.seat,
          hand_points: { ...st.hand_points }, blocked: false };
      }
      dominoAdvance(st);
      dominoSync(st);
      st.message = `🀄 ${playerName(me)} legt ${dominoTileLabel(parts.tile)}`
        + (move.end === 'start' ? ' als ersten Stein'
          : move.end === 'left' ? ' links an' : ' rechts an')
        + ` – offene Enden ${st.left_end} und ${st.right_end}, `
        + `${playerName(st.players[st.turn])} ist am Zug`;
      return { ok: true, seat: me.seat, action: 'play_tile', tile: parts.tile,
        end: move.end, left_end: st.left_end, right_end: st.right_end,
        hand_count: hand.length, chain_count: st.chain_count };
    }
    if (act === 'draw_tile') {
      if (legal.length) {
        return fail('Du hast einen passenden Stein – bitte legen statt ziehen.',
          409, 'cannot_draw');
      }
      if (!st.boneyard.length) {
        return fail('Der Stapel ist leer – bitte passen.', 409, 'cannot_draw');
      }
      hand.push(st.boneyard.pop()); // gezogener Stein bleibt geheim
      st.move_count++;
      st.last_move = { seat: me.seat, action: 'draw_tile', tile: null, end: null };
      dominoSync(st);
      const nowLegal = dominoLegalMoves(st, me.seat);
      // 153/KI48: Ob der verdeckte Stein passt, weiss nur der
      // Zieher (legal_moves/can_* nur in seinem Ergebnis).
      st.message = `🀄 ${playerName(me)} zieht einen Stein vom Stapel`;
      return { ok: true, seat: me.seat, action: 'draw_tile', drawn_count: 1,
        hand_count: hand.length, stock_count: st.stock_count,
        can_draw: !nowLegal.length && st.boneyard.length > 0,
        can_pass: !nowLegal.length && st.boneyard.length === 0,
        legal_moves: nowLegal };
    }
    // pass: nur ohne passenden Stein und bei leerem Stapel.
    if (legal.length) {
      return fail('Du hast einen passenden Stein – bitte legen statt passen.',
        409, 'cannot_pass');
    }
    if (st.boneyard.length) {
      return fail('Bitte erst vom Stapel ziehen.',
        409, 'cannot_pass');
    }
    st.move_count++;
    st.consecutive_passes++;
    st.last_move = { seat: me.seat, action: 'pass', tile: null, end: null };
    const activeCount = st.players.filter((p) => !p.left).length;
    if (st.consecutive_passes >= activeCount) {
      // Blockiert: alle aktiven Spieler haben nacheinander gepasst.
      const active = st.players.filter((p) => !p.left);
      const pointsOf = (p) => dominoHandPoints(st.hands[p.seat]);
      const fewest = Math.min(...active.map(pointsOf));
      const top = active.filter((p) => pointsOf(p) === fewest);
      const points = dominoFinish(st, top.length === 1 ? top[0] : null, awards, true);
      return { ok: true, status: 'ended', seat: me.seat, action: 'pass',
        blocked: true, points, winner_seat: st.winner_seat, draw: !!st.draw,
        hand_points: { ...st.hand_points } };
    }
    dominoAdvance(st);
    dominoSync(st);
    st.message = `🀄 ${playerName(me)} kann nicht legen und passt`
      + ` – ${playerName(st.players[st.turn])} ist am Zug`;
    return { ok: true, seat: me.seat, action: 'pass', hand_count: hand.length,
      consecutive_passes: st.consecutive_passes };
  }
  if (isMau(st)) {
    // Zug = Karte legen / ziehen / nach dem Ziehen passen.
    // Zuschauer haben keinen Sitz (oben not_a_player abgelehnt).
    const actMap = { play_card: 'play_card', play: 'play_card',
      draw_card: 'draw_card', draw: 'draw_card', pass: 'pass' };
    const act = Object.prototype.hasOwnProperty.call(actMap, action) ? actMap[action] : undefined;
    if (!act) return fail('Spiel-Aktion nicht gefunden.', 404, 'action_not_found');
    if (st.players.length < 2 || st.players.length > 4) {
      return fail('Mau-Mau braucht 2 bis 4 Spieler.', 409, 'not_enough_players');
    }
    if (st.turn !== idx) return fail('Du bist nicht am Zug.', 409, 'not_your_turn');
    if (!st.discard_pile.length) return fail('Das Spiel ist noch nicht gestartet.', 409, 'not_started');
    const hand = st.hands[me.seat];
    if (act === 'play_card') {
      const card = body.card ?? body.card_id;
      const parts = mauCardParts(card);
      if (!parts || !hand.includes(card)) {
        return fail('Diese Karte hast du nicht auf der Hand.', 409, 'card_not_in_hand');
      }
      if (st.after_draw && card !== st.drawn_card) {
        return fail('Nur die gezogene Karte legen – oder passen.',
          409, 'drawn_card_only');
      }
      if (!mauIsLegal(st, card)) {
        return fail(st.pending_draw > 0
          ? `Auf 7 nur 7 – sonst ${st.pending_draw} Karten ziehen.`
          : 'Karte passt nicht: Farbe oder Wert muss stimmen.',
          409, 'illegal_card');
      }
      let wish = null;
      if (parts.rank === 'bube') {
        wish = body.wish ?? body.wished_suit ?? body.suit;
        if (!MAU_MAU.suits.includes(wish)) {
          return fail('Beim Buben Wunschfarbe wählen.',
            400, 'invalid_wish');
        }
      }
      hand.splice(hand.indexOf(card), 1);
      st.discard_pile.push(card);
      st.move_count++;
      st.after_draw = false; st.drawn_card = null;
      st.last_move = { seat: me.seat, action: 'play_card', card };
      if (parts.rank === '7') st.pending_draw += 2;
      st.current_suit = wish || parts.suit;
      st.wished_suit = wish;
      mauSync(st);
      if (!hand.length) { // Sieg: Punkte = Summe fremder Handwerte
        // Snapshot 97 (KI4): Handwerte Gegangener zaehlen nicht
        // (Geist-Farming, s. dominoFinish) - nur aktive Gegner.
        const points = st.players.filter((x) => x.seat !== me.seat && !x.left)
          .reduce((sum, x) => sum + st.hands[x.seat]
            .reduce((a, c) => a + mauCardValue(c), 0), 0);
        st.winner_seat = me.seat; st.draw = false; st.tied_seats = [];
        st.scores[me.seat] = Number(st.scores[me.seat] || 0) + points;
        if (points > 0) awards.push([me.seat, points, true]); // Snapshot 93: kein 0-Award
        st.game_over = true; st.pending_draw = 0;
        mauSync(st);
        st.message = `🏆 ${playerName(me)} legt ${mauCardLabel(card)} und gewinnt Mau-Mau mit ${points} Punkten!`;
        return { ok: true, status: 'ended', seat: me.seat, action: 'play_card', card,
          points, winner_seat: me.seat };
      }
      const mau = hand.length === 1 ? 'Mau! ' : '';
      const mauNote = hand.length === 1 ? ` – ${playerName(me)} hat nur noch eine Karte` : '';
      let effect = '';
      if (parts.rank === '7') {
        mauAdvance(st, 1);
        effect = ` – ${playerName(st.players[st.turn])} zieht ${st.pending_draw} Karten oder legt eine 7`;
      } else if (parts.rank === '8') {
        const skippedIdx = (() => { let i = st.turn, g = 0;
          do { i = (i + 1) % st.players.length; } while (st.players[i].left && g++ < st.players.length);
          return i; })();
        mauAdvance(st, 2);
        effect = ` – ${playerName(st.players[skippedIdx])} setzt aus, ${playerName(st.players[st.turn])} ist am Zug`;
      } else if (parts.rank === 'ass') {
        effect = ` – ${playerName(me)} ist nochmal dran`;
      } else if (parts.rank === 'bube') {
        mauAdvance(st, 1);
        effect = ` – Wunschfarbe ${mauSuitLabel(wish)}, ${playerName(st.players[st.turn])} ist am Zug`;
      } else {
        mauAdvance(st, 1);
        effect = ` – ${playerName(st.players[st.turn])} ist am Zug`;
      }
      mauSync(st);
      st.message = `${mau}🃏 ${playerName(me)} legt ${mauCardLabel(card)}${mauNote}${effect}`;
      return { ok: true, seat: me.seat, action: 'play_card', card, wish,
        pending_draw: st.pending_draw, current_suit: st.current_suit,
        wished_suit: st.wished_suit, hand_count: hand.length, mau: hand.length === 1 };
    }
    if (act === 'draw_card') {
      if (st.after_draw) {
        return fail('Du hast schon gezogen – gezogene Karte legen oder passen.', 409, 'already_drawn');
      }
      if (st.pending_draw > 0) { // keine 7 gelegt: Strafkarten + aussetzen
        const count = st.pending_draw;
        const drawn = mauDrawCards(st, me.seat, count);
        st.pending_draw = 0;
        st.move_count++;
        st.last_move = { seat: me.seat, action: 'draw_card', card: null };
        mauAdvance(st, 1);
        mauSync(st);
        st.message = `🃏 ${playerName(me)} zieht ${drawn.length} Karten und setzt aus`
          + ` – ${playerName(st.players[st.turn])} ist am Zug`;
        return { ok: true, seat: me.seat, action: 'draw_card', drawn_count: drawn.length,
          hand_count: hand.length };
      }
      const drawn = mauDrawCards(st, me.seat, 1);
      st.after_draw = true;
      st.drawn_card = drawn[0] || null;
      st.move_count++;
      st.last_move = { seat: me.seat, action: 'draw_card', card: null };
      mauSync(st);
      const legal = mauLegalCards(st, me.seat);
      // 153/KI48: Legbarkeit der verdeckten Karte nur fuer den
      // Zieher (legal_cards im Ergebnis/seiner View), Meldung neutral.
      st.message = drawn.length
        ? `🃏 ${playerName(me)} zieht eine Karte`
        : `🃏 Keine Karte mehr zum Ziehen – ${playerName(me)} muss passen`;
      return { ok: true, seat: me.seat, action: 'draw_card', drawn_count: drawn.length,
        can_pass: true, legal_cards: legal, hand_count: hand.length };
    }
    // pass: nur nach dem Ziehen.
    if (!st.after_draw) {
      return fail('Passen geht nur nach dem Ziehen.', 409, 'cannot_pass');
    }
    st.move_count++;
    st.last_move = { seat: me.seat, action: 'pass', card: null };
    mauAdvance(st, 1);
    mauSync(st);
    st.message = `🃏 ${playerName(me)} passt – ${playerName(st.players[st.turn])} ist am Zug`;
    return { ok: true, seat: me.seat, action: 'pass', hand_count: hand.length };
  }
  if (isKniffel(st)) {
    // Zug = bis 3x 'roll', dazwischen 'hold', dann 'score' in eine
    // freie Kategorie. Zuschauer haben keinen Sitz (oben abgelehnt).
    if (!['roll', 'hold', 'toggle_hold', 'keep', 'score', 'enter', 'choose_category'].includes(action)) {
      return fail('Spiel-Aktion nicht gefunden.', 404, 'action_not_found');
    }
    if (st.players.length < 2 || st.players.length > 4) {
      return fail('Kniffel braucht 2 bis 4 Spieler.', 409, 'not_enough_players');
    }
    if (st.turn !== idx) return fail('Du bist nicht am Zug.', 409, 'not_your_turn');
    if (action === 'roll') {
      if (st.rolls_left <= 0) return fail('Alle 3 Würfe verbraucht – bitte eintragen.', 409, 'no_rolls_left');
      // Live-Frontend sendet Behalten mit dem Roll ({kept:[bool x5]}),
      // Spiele-Raum nutzt 'hold'. Beides ehrlich uebernehmen, aber nur
      // nach dem ersten Wurf (vorher gibt es nichts zu behalten).
      let keptBody = null;
      if (Array.isArray(body.held) && body.held.length === KNIFFEL.dice) keptBody = body.held;
      else if (Array.isArray(body.kept) && body.kept.every((v) => typeof v === 'boolean')) keptBody = body.kept;
      else if (Array.isArray(body.kept)) {
        const idxs = body.kept.map((v) => typeof v === 'number' ? v
          : (typeof v === 'string' && /^\d+$/.test(v.trim()) ? Number(v.trim()) : NaN));
        if (idxs.some((i) => !Number.isInteger(i) || i < 0 || i >= KNIFFEL.dice)) {
          return fail('kept bitte Würfel-Indizes 0 bis 4.', 400, 'invalid_held');
        }
        keptBody = [0, 1, 2, 3, 4].map((i) => idxs.includes(i));
      } else if (Array.isArray(body.held)) keptBody = body.held;
      if (keptBody && st.roll_number >= 1) {
        if (keptBody.length !== KNIFFEL.dice) return fail('kept bitte 5 Werte (true/false).', 400, 'invalid_held');
        st.held = keptBody.map((h) => !!h);
      }
      st.dice = st.dice.map((d, i) => (st.held[i] && d !== null ? d : 1 + gameRandom(6)));
      st.roll_number++; st.rolls_left = KNIFFEL.rolls_per_turn - st.roll_number;
      st.dice_seat = me.seat; // Snapshot 63: Wuerfel-Eigentuemer
      st.phase = st.rolls_left > 0 ? 'roll' : 'score';
      st.can_roll = st.rolls_left > 0; st.can_score = true;
      const entry = { seat: me.seat, name: playerName(me),
        is_ai: !!me.is_ai, is_bot: !!me.is_ai, bot_label: botLabel(me), // 119
        dice: [...st.dice], held: [...st.held],
        roll_number: st.roll_number, round: st.round };
      st.last_rolls[me.seat] = entry; st.last_roll = entry;
      st.message = `🎲 ${playerName(me)} würfelt ${st.dice.join('-')} (Wurf ${st.roll_number} von 3)`
        + (st.rolls_left > 0 ? ' – Würfel behalten, nochmal würfeln oder eintragen' : ' – jetzt eintragen');
      return { ok: true, seat: me.seat, dice: [...st.dice], held: [...st.held],
        roll_number: st.roll_number, rolls_left: st.rolls_left,
        preview: kniffelScores(st.dice) };
    }
    if (action === 'hold' || action === 'toggle_hold' || action === 'keep') {
      if (st.roll_number < 1) return fail('Erst würfeln, dann Würfel behalten.', 409, 'not_rolled_yet');
      if (st.rolls_left <= 0) return fail('Alle 3 Würfe verbraucht – bitte eintragen.', 409, 'no_rolls_left');
      const intOf = (v) => typeof v === 'number' ? v
        : (typeof v === 'string' && /^-?\d+$/.test(v.trim()) ? Number(v.trim()) : NaN);
      if (Array.isArray(body.held) || Array.isArray(body.kept)) {
        const heldBody = Array.isArray(body.held) ? body.held : body.kept;
        if (heldBody.length === KNIFFEL.dice
          && heldBody.every((h) => typeof h === 'boolean' || h === 0 || h === 1)) {
          st.held = heldBody.map((h) => !!h);
        } else { // kept als Index-Liste (Validator hat geprueft)
          const idxs = heldBody.map(intOf);
          st.held = [0, 1, 2, 3, 4].map((i) => idxs.includes(i));
        }
      } else if (Array.isArray(body.indices) || Array.isArray(body.keep)) {
        const list = (body.indices || body.keep).map(intOf);
        if (list.some((i) => !Number.isInteger(i) || i < 0 || i >= KNIFFEL.dice)) {
          return fail('Würfel-Index bitte 0 bis 4.', 400, 'invalid_die_index');
        }
        st.held = [0, 1, 2, 3, 4].map((i) => list.includes(i));
      } else {
        const i = intOf(body.index ?? body.die ?? body.wuerfel);
        if (!Number.isInteger(i) || i < 0 || i >= KNIFFEL.dice) {
          return fail('Würfel-Index bitte 0 bis 4.', 400, 'invalid_die_index');
        }
        st.held[i] = !st.held[i];
      }
      // Eigener Wuerfel bleibt sichtbar, inkl. neuer Behalten-Auswahl.
      if (st.last_rolls[me.seat]) {
        st.last_rolls[me.seat] = { ...st.last_rolls[me.seat], held: [...st.held] };
        if (st.last_roll?.seat === me.seat) st.last_roll = st.last_rolls[me.seat];
      }
      const kept = st.dice.filter((d, i) => st.held[i]);
      st.message = kept.length
        ? `${playerName(me)} behält ${kept.join('-')} (${st.rolls_left} Würfe übrig)`
        : `${playerName(me)} behält keinen Würfel (${st.rolls_left} Würfe übrig)`;
      return { ok: true, seat: me.seat, dice: [...st.dice], held: [...st.held],
        roll_number: st.roll_number, rolls_left: st.rolls_left };
    }
    // score / enter / choose_category: Punkte nur serverseitig.
    if (st.roll_number < 1) return fail('Erst würfeln, dann eintragen.', 409, 'not_rolled_yet');
    const category = kniffelCategory(body.category ?? body.kategorie);
    if (!category) return fail('Kategorie nicht gefunden.', 400, 'invalid_category');
    const sheet = st.sheets[me.seat];
    if (sheet[category] !== null) return fail('Diese Kategorie ist schon eingetragen.', 409, 'category_taken');
    const points = kniffelScore(st.dice, category);
    const label = KNIFFEL_CATEGORIES.find((c) => c.id === category).label;
    const scoredDice = [...st.dice], scoredRoll = st.roll_number;
    sheet[category] = points;
    st.totals[me.seat] = kniffelTotals(sheet);
    st.scores[me.seat] = st.totals[me.seat].total;
    const active = st.players.filter((p) => !p.left);
    if (active.every((p) => st.totals[p.seat].filled >= KNIFFEL.rounds)) {
      const best = Math.max(...active.map((p) => st.totals[p.seat].total));
      const top = active.filter((p) => st.totals[p.seat].total === best);
      st.game_over = true; st.phase = 'ended'; st.can_roll = false; st.can_score = false;
      st.rolls_left = 0;
      if (top.length === 1) {
        st.winner_seat = top[0].seat; st.draw = false; st.tied_seats = [];
        awards.push([top[0].seat, 30, true]);
        st.message = `🏆 ${playerName(top[0])} gewinnt Kniffel mit ${best} Punkten!`;
      } else {
        st.winner_seat = null; st.draw = true; st.tied_seats = top.map((p) => p.seat); // Snapshot 80
        for (const p of top) awards.push([p.seat, 5, false]);
        st.message = `🤝 Unentschieden bei Kniffel mit je ${best} Punkten.`;
      }
      return { ok: true, status: 'ended', seat: me.seat, category, label, points,
        dice: scoredDice, roll_number: scoredRoll, total: st.totals[me.seat].total,
        winner_seat: st.winner_seat, draw: st.draw };
    }
    kniffelNextTurn(st);
    const next = st.players[st.turn];
    st.message = `${playerName(me)} trägt ${label}: ${points} Punkte (gesamt ${st.totals[me.seat].total})`
      + ` – ${playerName(next)} ist am Zug (Runde ${st.round} von 13)`;
    return { ok: true, seat: me.seat, category, label, points, dice: scoredDice,
      roll_number: scoredRoll, total: st.totals[me.seat].total };
  }
  if (isTtt(st)) {
    // Zug = Feld ('place', Aliase 'move'/'mark'), body {row, column}
    // oder {cell: 0..8}. Zuschauer haben keinen Sitz (oben abgelehnt).
    if (action !== 'place' && action !== 'move' && action !== 'mark') {
      return fail('Spiel-Aktion nicht gefunden.', 404, 'action_not_found');
    }
    if (st.players.length !== 2) return fail('Tic-Tac-Toe braucht genau 2 Spieler.', 409, 'not_enough_players');
    if (st.turn !== idx) return fail('Du bist nicht am Zug.', 409, 'not_your_turn');
    const intOf = (v) => typeof v === 'number' ? v
      : (typeof v === 'string' && /^-?\d+$/.test(v.trim()) ? Number(v.trim()) : NaN);
    let row = intOf(body.row ?? body.reihe), column = intOf(body.column ?? body.col ?? body.spalte);
    const cell = intOf(body.cell ?? body.index ?? body.feld);
    if ((!Number.isInteger(row) || !Number.isInteger(column)) && Number.isInteger(cell)) {
      row = Math.floor(cell / TTT.size); column = cell % TTT.size;
    }
    if (!Number.isInteger(row) || !Number.isInteger(column)
      || row < 0 || row >= TTT.size || column < 0 || column >= TTT.size) {
      return fail('Feld bitte Reihe und Spalte 0 bis 2 (oder cell 0 bis 8).', 400, 'invalid_cell');
    }
    if (st.board[row][column]) return fail('Dieses Feld ist schon besetzt.', 409, 'cell_taken');
    const symbol = TTT.symbols[idx];
    st.board[row][column] = me.seat;
    st.last_move = { seat: me.seat, row, column, cell: row * TTT.size + column, symbol };
    st.move_count = (st.move_count || 0) + 1;
    st.round = Math.min(5, Math.floor(st.move_count / 2) + 1);
    const line = tttWinningLine(st.board, me.seat);
    if (line) { // 3 waagerecht/senkrecht/diagonal
      st.winner_seat = me.seat; st.winning_line = line; st.draw = false; st.tied_seats = [];
      st.scores[me.seat] = Number(st.scores[me.seat] || 0) + 15;
      awards.push([me.seat, 15, true]);
      st.game_over = true; st.phase = 'ended'; st.legal_cells = [];
      st.message = `🏆 ${playerName(me)} gewinnt Tic-Tac-Toe!`;
      return { ok: true, status: 'ended', seat: me.seat, row, column, cell: row * TTT.size + column,
        symbol, points: 15, winner_seat: me.seat,
        winning_line: line.map((c) => ({ ...c })) }; // Snapshot 93: Kopie, keine Zustands-Referenz
    }
    if (st.move_count >= TTT.size * TTT.size) { // volles Brett: Unentschieden
      st.winner_seat = null; st.winning_line = null; st.draw = true;
      st.tied_seats = st.players.map((p) => p.seat); // Snapshot 80
      for (const p of st.players) {
        st.scores[p.seat] = Number(st.scores[p.seat] || 0) + 5;
        awards.push([p.seat, 5, false]);
      }
      st.game_over = true; st.phase = 'ended'; st.legal_cells = [];
      st.message = '🤝 Unentschieden – das Brett ist voll.';
      return { ok: true, status: 'ended', seat: me.seat, row, column, cell: row * TTT.size + column,
        symbol, draw: true, points: 5 };
    }
    // Gegner ist dran; ist er gegangen (Live), zieht man selbst weiter.
    st.turn = st.players[1 - idx].left ? idx : 1 - idx;
    st.phase = 'place';
    st.legal_cells = tttLegalCells(st.board);
    const next = st.players[st.turn];
    st.message = `${playerName(next)} ist am Zug (${next.symbol})`;
    return { ok: true, seat: me.seat, row, column, cell: row * TTT.size + column, symbol };
  }
  if (isVier(st)) {
    // Zug = Spalte 0..6 ('drop', 'move' als Alias), Stein faellt auf
    // die unterste freie Reihe. Zuschauer haben keinen Sitz und sind
    // oben schon mit not_a_player abgelehnt.
    if (action !== 'drop' && action !== 'move') return fail('Spiel-Aktion nicht gefunden.', 404, 'action_not_found');
    if (st.players.length !== 2) return fail('Vier gewinnt braucht genau 2 Spieler.', 409, 'not_enough_players');
    if (st.turn !== idx) return fail('Du bist nicht am Zug.', 409, 'not_your_turn');
    const raw = body.column ?? body.col ?? body.spalte;
    const column = typeof raw === 'number' ? raw
      : (typeof raw === 'string' && /^[0-6]$/.test(raw.trim()) ? Number(raw.trim()) : NaN);
    if (!Number.isInteger(column) || column < 0 || column >= VIER.cols) {
      return fail('Spalte bitte 0 bis 6.', 400, 'invalid_column');
    }
    const row = vierDropRow(st.board, column);
    if (row === null) return fail('Diese Spalte ist voll.', 409, 'column_full');
    st.board[row][column] = me.seat;
    st.last_move = { seat: me.seat, column, row };
    st.move_count = (st.move_count || 0) + 1;
    st.round = Math.min(21, Math.floor(st.move_count / 2) + 1);
    const line = vierWinningLine(st.board, me.seat, row, column);
    if (line) { // 4 waagerecht/senkrecht/diagonal
      st.winner_seat = me.seat; st.winning_line = line; st.draw = false; st.tied_seats = [];
      st.scores[me.seat] = Number(st.scores[me.seat] || 0) + 25;
      awards.push([me.seat, 25, true]);
      st.game_over = true; st.phase = 'ended'; st.legal_columns = [];
      st.message = `🏆 ${playerName(me)} gewinnt Vier gewinnt!`;
      return { ok: true, status: 'ended', seat: me.seat, column, row, points: 25, winner_seat: me.seat,
        winning_line: line.map((c) => ({ ...c })) }; // Snapshot 93: Kopie, keine Zustands-Referenz
    }
    if (st.move_count >= VIER.rows * VIER.cols) { // volles Brett: Unentschieden
      st.winner_seat = null; st.winning_line = null; st.draw = true;
      st.tied_seats = st.players.map((p) => p.seat); // Snapshot 80
      for (const p of st.players) {
        st.scores[p.seat] = Number(st.scores[p.seat] || 0) + 5;
        awards.push([p.seat, 5, false]);
      }
      st.game_over = true; st.phase = 'ended'; st.legal_columns = [];
      st.message = '🤝 Unentschieden – das Brett ist voll.';
      return { ok: true, status: 'ended', seat: me.seat, column, row, draw: true, points: 5 };
    }
    // Gegner ist dran; ist er gegangen (Live), zieht man selbst weiter.
    st.turn = st.players[1 - idx].left ? idx : 1 - idx;
    st.phase = 'drop';
    st.legal_columns = vierLegalColumns(st.board);
    const next = st.players[st.turn];
    st.message = `${playerName(next)} ist am Zug (${next.color === 'gelb' ? '🟡 gelb' : '🔴 rot'})`;
    return { ok: true, seat: me.seat, column, row };
  }
  // Snapshot 69 (KI4): Ludo-Spielerzahl 2-4 auch im Altbestand
  // erzwingen (alle anderen Spiele prueften das schon; 1 oder 5+
  // Spieler liefen sonst als kaputtes Solo-/Kollisionsspiel).
  if ((action === 'roll' || action === 'move' || action === 'tick'
      || action === 'animation_done')
    && (st.players.length < 2 || st.players.length > 4)) {
    return fail('2 bis 4 Spieler nötig.', 409, 'not_enough_players');
  }
  // Snapshot 107: Sequenziell - solange die Animation des vorigen
  // Schritts laeuft, startet kein neuer Zug (Mensch, Bot, System),
  // nichts wird mutiert. tick/animation_done wartet ehrlich.
  if (ludoAnimationPending(st)) {
    if (action === 'tick' || action === 'animation_done') {
      return { ok: true, action, tick: true, timeout: false,
        changed: false, moves: [], waiting_animation: true,
        ...ludoGoalDanceState(st), ...ludoDeadlineView(st) };
    }
    if (action === 'roll' || action === 'move') {
      return { error: gameError(409, 'animation_pending',
        'Animation läuft noch.',
        { ...ludoGoalDanceState(st), // 117: Tanz auch im Fehler
          ...ludoDeadlineView(st) }) }; // 112: retryable
    }
  }
  // Snapshot 106: Timeout serverseitig ausloesen - per tick (jeder
  // Sitz/Host, auch Zuschauer-Host) oder statt einer verspaeteten
  // roll/move-Aktion. Der andere Spieler ist erst nach diesem
  // abgeschlossenen System-Zug dran, nie davor. Snapshot 107:
  // genau ein System-Schritt je Tick, dann Animation abwarten.
  if (action === 'tick' || action === 'animation_done') {
    if (!ludoTurnExpired(st)) {
      return { ok: true, action, tick: true, timeout: false,
        changed: false, moves: [], ...ludoGoalDanceState(st),
        ...ludoDeadlineView(st) };
    }
    const out = ludoTimeoutAdvance(st, awards, 1, 'normal');
    return { ok: true, action, tick: true, timeout: true,
      auto: true, system: true, changed: out.moves.length > 0,
      moves: out.moves, dice: out.dice, value: out.value,
      movable: out.movable, captured: out.captured,
      captured_tokens: out.captured_tokens,
      penalty_token: out.penalty_token, animation: out.animation,
      event: out.event, penalty: out.penalty,
      spruch: out.spruch, last_spruch: out.last_spruch, // 111
      spruch_text: out.spruch_text,
      ...(out.status ? { status: out.status,
        winner_seat: st.winner_seat ?? null } : {}),
      ...ludoGoalDanceState(st), // 117: s. Kopf
      ...ludoDeadlineView(st) };
  }
  if ((action === 'roll' || action === 'move') && !opts.system
    && ludoTurnExpired(st)) {
    const out = ludoTimeoutAdvance(st, awards, 1, 'normal');
    return { ok: true, action: 'timeout', timeout: true, auto: true,
      system: true, late_action: action, changed: out.moves.length > 0,
      moves: out.moves, dice: out.dice, value: out.value,
      movable: out.movable, captured: out.captured,
      captured_tokens: out.captured_tokens,
      penalty_token: out.penalty_token, animation: out.animation,
      event: out.event, penalty: out.penalty,
      spruch: out.spruch, last_spruch: out.last_spruch, // 111
      spruch_text: out.spruch_text,
      ...(out.status ? { status: out.status,
        winner_seat: st.winner_seat ?? null } : {}),
      ...ludoGoalDanceState(st), // 117: s. Kopf
      ...ludoDeadlineView(st) };
  }
  if (action === 'roll') {
    if (st.turn !== idx) return fail('Du bist nicht am Zug.', 409, 'not_your_turn'); // Snapshot 114
    if (st.phase !== 'roll') return fail('Erst die Figur ziehen, dann wieder würfeln.', 409, 'wrong_phase');
    st.dice = 1 + gameRandom(6);
    // Snapshot 106: System-Wurf per Timeout merken - dann fuehrt
    // das System auch den Pflichtwurf aus (keine Blitz-Strafe).
    st.turn_system_rolled = opts.system === true;
    // Eigener Wuerfel je Spieler: letzter Wurf dieses Sitzes bleibt
    // in der View stehen, bis er wieder wuerfelt.
    const entry = { seat: me.seat, name: playerName(me),
      is_ai: !!me.is_ai, is_bot: !!me.is_ai, bot_label: botLabel(me), // 119
      value: st.dice, dice: st.dice,
      roll_tries: st.roll_tries || 0, round: st.round || 1 };
    st.last_rolls = st.last_rolls || {};
    st.last_rolls[me.seat] = entry; st.last_roll = entry;
    st.movable = ludoMovable(st, idx, st.dice);
    const captureMoves = ludoCaptureMoves(st, idx, st.dice);
    // Snapshot 111: Spruch-Event zum Wurf (Pflichtwurf-Warnung
    // vor Sechs/System/Stuck, normaler Eigen-Wurf ohne Spruch
    // leert das vorige Ereignis ehrlich).
    const rollSpruchKind = captureMoves.length ? 'must_capture'
      : st.dice === 6 ? 'six'
      : !st.movable.length ? 'stuck'
      : opts.system === true ? 'timeout' : null;
    const rollSpruch = ludoSetSpruch(st, rollSpruchKind, me.seat);
    const rollInfo = { auto: opts.auto === true,
      timeout: opts.timeout === true, system: opts.system === true,
      must_capture: captureMoves.length > 0,
      mandatory_capture_required: captureMoves.length > 0,
      capture_tokens: captureMoves.map((m) => m.token),
      capture_moves: captureMoves,
      spruch: rollSpruch, last_spruch: rollSpruch,
      spruch_text: rollSpruch?.text ?? null,
      die: null, shared_die: null, dice_count: 1 }; // 135 unten gefuellt
    if (st.movable.length) {
      // Snapshot 107: Erst Wuerfel-Animation fertig, dann ziehen.
      // Snapshot 137: volle 10 s erst nach der Animation.
      ludoSetAnimation(st, { kind: 'roll', seat: me.seat,
        nextSeat: me.seat, startsTurn: false,
        durationMs: ludoAnimationDuration('roll') });
      if (!opts.system) ludoResetDeadlineAfterRollAnimation(st, me.seat); // 135
      st.phase = 'move';
      st.message = (captureMoves.length
        ? `🎲 ${st.dice} – ⚠️ Pflichtwurf, ${playerName(me)}! Sonst Blitz`
        : `🎲 ${st.dice} – ${playerName(me)} wählt eine Figur`)
        + (rollSpruch ? ` „${rollSpruch.text}“` : ''); // Snapshot 111
      // Snapshot 88 (KI4): Kopie - die Antwort teilte sonst die
      // movable-Referenz mit dem gespeicherten Zustand. Deadline
      // 135: Ziehzeit volle 10 s ab Animationsende.
      const die135 = ludoSharedDie(st);
      return { ok: true, seat: me.seat, dice: st.dice, value: st.dice,
        movable: [...st.movable], ...rollInfo, die: die135,
        shared_die: die135 ? { ...die135 } : null,
        ...ludoGoalDanceState(st),
        ...ludoDeadlineView(st) };
    }
    // Keine Figur kann ziehen. Bei 6: nochmal wuerfeln. Steht keine
    // eigene Figur auf der Laufstrecke (alle im Haus/Ziel): bis zu
    // 3 Versuche pro Zug, sonst geht der Zug weiter.
    const tokens = st.tokens[me.seat];
    const noTrack = tokens.every((x) => x < 0 || x >= LUDO.goalStart);
    st.phase = 'roll';
    if (st.dice === 6) {
      st.roll_tries = 0;
      // Snapshot 107: Extra-Wurf erst nach Wuerfel-Animation,
      // sein 10-s-Fenster startet an ihrem Ende.
      ludoSetAnimation(st, { kind: 'roll', seat: me.seat,
        nextSeat: me.seat, startsTurn: true,
        durationMs: ludoAnimationDuration('roll') });
      ludoSetTurnDeadline(st);
      st.message = `🎲 6 – keine Figur kann ziehen, ${playerName(me)} würfelt nochmal`;
    } else if (noTrack && st.roll_tries < 2) {
      st.roll_tries++;
      // Haus-Versuch: naechster Wurf erst nach der Animation,
      // dann volle 10 s (135).
      ludoSetAnimation(st, { kind: 'roll', seat: me.seat,
        nextSeat: me.seat, startsTurn: false,
        durationMs: ludoAnimationDuration('roll') });
      if (!opts.system) ludoResetDeadlineAfterRollAnimation(st, me.seat); // 135
      st.message = `🎲 ${st.dice} – keine 6, Versuch ${st.roll_tries + 1} von 3 für ${playerName(me)}`;
    } else {
      st.message = `🎲 ${st.dice} – keine Figur kann ziehen, nächster Spieler`;
      nextTurn(st);
      ludoSetAnimation(st, { kind: 'roll', seat: me.seat,
        nextSeat: st.players[st.turn]?.seat ?? null,
        startsTurn: true,
        durationMs: ludoAnimationDuration('roll') });
      ludoSetTurnDeadline(st); // Fenster ab Animationsende
    }
    if (rollSpruch) st.message += ` „${rollSpruch.text}“`; // 111
    const die135 = ludoSharedDie(st);
    return { ok: true, seat: me.seat, dice: st.dice, value: st.dice,
      movable: [], ...rollInfo, die: die135,
      shared_die: die135 ? { ...die135 } : null,
      ...ludoGoalDanceState(st),
      ...ludoDeadlineView(st) };
  }
  if (action === 'move') {
    const rawToken = body.token;
    const t = typeof rawToken === 'number' ? rawToken
      : (typeof rawToken === 'string' && /^[0-3]$/.test(rawToken.trim()) ? Number(rawToken.trim()) : NaN);
    // Erlaubte Figuren immer frisch aus den Regeln, nie Client-Angaben.
    // Snapshot 85: lokal rechnen - ein abgelehnter Zug darf den
    // Zustand nicht mutieren (movable wurde vorher ueberschrieben).
    const movableNow = st.phase === 'move' && st.dice ? ludoMovable(st, idx, st.dice) : [];
    if (st.turn !== idx) return fail('Du bist nicht am Zug.', 409, 'not_your_turn'); // Snapshot 114
    if (st.phase !== 'move') return fail('Erst würfeln, dann eine Figur ziehen.', 409, 'wrong_phase');
    if (!Number.isInteger(t) || !movableNow.includes(t)) {
      return fail('Diese Figur kann nicht ziehen.', 409, 'invalid_token');
    }
    const tokens = st.tokens[me.seat];
    const from = tokens[t];
    const dest = ludoDest(from, st.dice);
    const captured = ludoCaptured(st, idx, dest);
    // Snapshot 106: Werfen-Pflicht vor dem Zug bestimmen (nur
    // legaler Wurf auf Nicht-Safe-Gegner). Wer anders zieht,
    // verliert die Wurf-Figur per Blitz ans Haus.
    const captureMoves = ludoCaptureMoves(st, idx, st.dice);
    const missedMoves = captured.length ? [] : captureMoves;
    const penaltyMove = missedMoves.length
      ? ludoPenaltyMove(missedMoves) : null;
    // Snapshot 85: Animations-Vertrag - wer wurde von wo ins eigene
    // Haus geworfen (Frontend/Koordinator animiert die Person).
    const capturedTokens = captured.map(([seatId, ot]) => ({
      seat: seatId, token: ot, from_absolute: ludoAbsolute(idx, dest) }));
    tokens[t] = dest;
    for (const [seatId, ot] of captured) st.tokens[seatId][ot] = LUDO.house; // geschlagen: zurueck ins Haus
    let penalty = null;
    if (penaltyMove) {
      tokens[penaltyMove.token] = LUDO.house; // ⚡ Blitz: eigene Figur ins Haus
      penalty = { type: 'lightning_self_throw', kind: 'selfThrow',
        reason: opts.timeout === true
          ? 'timeout_mandatory_capture_missed'
          : 'mandatory_capture_missed',
        seat: me.seat, token: penaltyMove.token,
        from: penaltyMove.from, to: LUDO.house,
        from_absolute: penaltyMove.from_absolute, to_absolute: null,
        missed_to: penaltyMove.to,
        missed_to_absolute: penaltyMove.to_absolute,
        missed_captures: ludoMissedCaptures(missedMoves),
        effects: ['lightning', 'selfThrow', 'screenShatter', 'buttKick'] };
    }
    let points = 0;
    if (captured.length) { points = 3 * captured.length; st.scores[me.seat] = (st.scores[me.seat] || 0) + points; awards.push([me.seat, points, false]); }
    const cameOut = from === LUDO.house;
    const enteredGoal = from < LUDO.goalStart && dest >= LUDO.goalStart;
    const toAbsolute = ludoAbsolute(idx, dest);
    st.move_count = (Number.isInteger(st.move_count) ? st.move_count : 0) + 1;
    // Snapshot 111: Spruch-Event zum Zug, Prioritaet Blitz >
    // Sieg > Arschtritt > Ziel-Tanz > Rauskommen > Safe >
    // Sechs-Extra > System-Timeout; normaler Zug ohne Spruch.
    const willWin = tokens.every((x) => x >= LUDO.goalStart);
    const moveSpruchKind = penalty ? 'lightning'
      : willWin ? 'win'
      : capturedTokens.length ? 'capture'
      : enteredGoal ? 'goal'
      : cameOut ? 'out'
      : ludoIsSafeField(toAbsolute) ? 'safe'
      : st.dice === 6 ? 'six'
      : opts.system === true ? 'timeout' : null;
    const moveSpruch = ludoSetSpruch(st, moveSpruchKind, me.seat);
    const event = penalty
      ? ludoThrowEvent({ seat: me.seat, token: penalty.token,
          moveToken: t, from: penalty.from, to: LUDO.house,
          fromAbsolute: penalty.from_absolute, penalty,
          auto: opts.auto === true, timeout: opts.timeout === true,
          spruch: moveSpruch, moveCount: st.move_count })
      : capturedTokens.length
        ? ludoThrowEvent({ seat: me.seat, token: t, moveToken: t,
            from, to: dest, fromAbsolute: ludoAbsolute(idx, from),
            toAbsolute, capturedTokens,
            auto: opts.auto === true, timeout: opts.timeout === true,
            spruch: moveSpruch, moveCount: st.move_count })
        : null;
    st.last_move = { seat: me.seat, token: t, move_token: t, from, to: dest,
      from_absolute: ludoAbsolute(idx, from), to_absolute: toAbsolute,
      dice: st.dice, safe: ludoIsSafeField(toAbsolute),
      entered_goal: enteredGoal, in_goal: dest >= LUDO.goalStart, // 108
      captured: capturedTokens.length, // Snapshot 90 (KI4): Zaehler + Liste
      captured_tokens: capturedTokens,
      auto: opts.auto === true, timeout: opts.timeout === true,
      system: opts.system === true,
      mandatory_capture_required: captureMoves.length > 0,
      mandatory_capture_satisfied: capturedTokens.length > 0,
      capture_tokens: captureMoves.map((m) => m.token),
      missed_capture_tokens: missedMoves.map((m) => m.token),
      missed_capture_moves: missedMoves,
      missed_captures: ludoMissedCaptures(missedMoves),
      penalty, penalty_token: penalty?.token ?? null, event,
      spruch: moveSpruch }; // Snapshot 111
    // Snapshot 88 (KI4): Kopien - Antwort/last_move/captured_tokens
    // teilten sonst Referenzen mit dem gespeicherten Zustand.
    const lastMoveCopy = JSON.parse(JSON.stringify(st.last_move));
    const moveInfo = { token: t, from, to: dest,
      entered_goal: enteredGoal, in_goal: dest >= LUDO.goalStart,
      from_absolute: st.last_move.from_absolute, to_absolute: toAbsolute,
      safe: st.last_move.safe,
      captured_tokens: capturedTokens.map((c) => ({ ...c })),
      auto: opts.auto === true, timeout: opts.timeout === true,
      system: opts.system === true,
      mandatory_capture_required: captureMoves.length > 0,
      mandatory_capture_satisfied: capturedTokens.length > 0,
      must_capture: captureMoves.length > 0,
      capture_tokens: captureMoves.map((m) => m.token),
      missed_capture_tokens: missedMoves.map((m) => m.token),
      missed_captures: lastMoveCopy.missed_captures,
      penalty: lastMoveCopy.penalty, penalty_token: penalty?.token ?? null,
      event: lastMoveCopy.event, last_move: lastMoveCopy,
      spruch: moveSpruch, last_spruch: moveSpruch, // Snapshot 111
      spruch_text: moveSpruch?.text ?? null,
      die: null, shared_die: null, dice_count: 1 }; // 135 unten gefuellt
    // Snapshot 107: Animations-Art/Dauer aus dem echten Zug -
    // Werfen/Blitz inkl. Bildschirmbruch, sonst Hopfen je Schritt.
    const animKind = penalty ? 'lightning'
      : capturedTokens.length ? 'capture' : 'move';
    const animSteps = cameOut ? 1 : st.dice;
    // 155/KI17: echte Frontend-Sequenz (Opferzahl, Raus,
    // Safe-/Ziel-/Sieg-Spruch) fuer Animationsende + 10 s.
    const animMs = ludoAnimationDuration(animKind, animSteps,
      enteredGoal, { captures: capturedTokens.length,
        enter: cameOut, winner: willWin,
        fun: cameOut || enteredGoal || willWin ||
          ludoIsSafeField(toAbsolute) });
    if (tokens.every((x) => x >= LUDO.goalStart)) { // alle 4 im Ziel
      st.winner_seat = me.seat; st.draw = false; st.tied_seats = [];
      st.message = `🏆 ${playerName(me)} gewinnt Mensch ärgere dich nicht!`
        + (moveSpruch ? ` „${moveSpruch.text}“` : ''); // Snapshot 111
      st.scores[me.seat] = (st.scores[me.seat] || 0) + 25;
      awards.push([me.seat, 25, true]);
      st.game_over = true; st.phase = 'ended'; st.movable = [];
      st.roll_tries = 0; // Snapshot 103: kein offener Zug am Ende
      const animation = ludoSetAnimation(st, { kind: animKind,
        seat: me.seat, nextSeat: null, startsTurn: false,
        durationMs: animMs });
      st.last_move.animation = ludoStoredAnimation(animation); // 108
      moveInfo.animation = animation;
      const gd = ludoSyncGoalDance(st); // Snapshot 109/117: State + Ergebnis gleich, komplett als Kopie
      Object.assign(moveInfo, JSON.parse(JSON.stringify(gd)));
      moveInfo.last_move = JSON.parse(JSON.stringify(st.last_move));
      ludoClearTurnDeadline(st); // Snapshot 106
      moveInfo.die = ludoSharedDie(st); // 135: ein Wuerfel
      moveInfo.shared_die = moveInfo.die ? { ...moveInfo.die } : null;
      return { ok: true, status: 'ended', captured: captured.length,
        points, ...moveInfo, ...ludoDeadlineView(st) };
    }
    // Extra-Wurf nur bei 6 (nicht fuer Schlagen/Ziel-Einlauf).
    const extra = st.dice === 6;
    const what = penalty
      ? `⚡ Blitz! Figur von ${playerName(me)} geht ins Haus. `
      : captured.length ? '🍑💥 Arschtritt – Figur geschlagen! '
      : cameOut ? 'Figur rausgekommen. '
      : enteredGoal ? 'Figur im Ziel! '
      : st.last_move.safe ? '🛡️ Safe. ' : '';
    st.phase = 'roll'; st.movable = []; st.roll_tries = 0;
    if (!extra) nextTurn(st);
    // Snapshot 107: Naechster/Extra-Zug erst nach dieser
    // Animation, sein 10-s-Fenster startet an ihrem Ende.
    const animation = ludoSetAnimation(st, { kind: animKind,
      seat: me.seat,
      nextSeat: st.players[st.turn]?.seat ?? null,
      startsTurn: true, durationMs: animMs });
    st.last_move.animation = ludoStoredAnimation(animation); // 108
    moveInfo.animation = animation;
    const gd = ludoSyncGoalDance(st); // Snapshot 109/117: s. oben
    Object.assign(moveInfo, JSON.parse(JSON.stringify(gd)));
    moveInfo.last_move = JSON.parse(JSON.stringify(st.last_move));
    ludoSetTurnDeadline(st);
    moveInfo.die = ludoSharedDie(st); // 135: Farbe = naechster Zug
    moveInfo.shared_die = moveInfo.die ? { ...moveInfo.die } : null;
    st.message = what + (extra ? `${playerName(me)} würfelt nochmal (6)` : `${playerName(st.players[st.turn])} ist am Zug`)
      + (moveSpruch ? ` „${moveSpruch.text}“` : ''); // Snapshot 111
    return { ok: true, captured: captured.length, points, ...moveInfo,
      ...ludoDeadlineView(st) };
  }
  return fail('Spiel-Aktion nicht gefunden.', 404, 'action_not_found');
}

// Erlaubte Aktionen fuer einen Sitz (Frontend-Knoepfe, body = Vorgaben).
export function gameActions(st, seat, isHost) {
  isHost = isHost === true; // Snapshot 95 (KI4): s. gamePlay
  st = normalizeState(st); // Snapshot 70: kaputter State wirft nie
  const A = (id, label, body) => ({ id, label, ...(body ? { body } : {}) });
  const finish = isHost && !st.game_over ? [A('finish', '🏁 Spiel beenden')] : [];
  if (!isActive(st)) return finish; // deaktiviert: nur Host kann alten Raum schliessen
  if (st.phase === 'waiting' || st.phase === 'lobby') return finish; // Snapshot 71: Lobby ohne Spielzuege
  const idx = st.players.findIndex((p) => p.seat === seatKey(seat));
  // Snapshot 107: Animation laeuft - kein Zug angeboten, nur
  // Warten (tick/animation_done) und ggf. Host-Finish.
  if (isLudo(st) && !st.game_over && st.players.length >= 2
    && st.players.length <= 4 && ludoAnimationPending(st)
    && (idx >= 0 || isHost)) {
    return [A('tick', '🎬 Animation läuft'),
      ...finish];
  }
  // Snapshot 106: Abgelaufene Mensch-Deadline bietet nur noch den
  // System-Tick an (jeder Sitz/Host) - kein verspaeteter Eigenzug.
  if (isLudo(st) && !st.game_over && st.players.length >= 2
    && st.players.length <= 4 && ludoTurnExpired(st)
    && (idx >= 0 || isHost)) {
    return [A('tick', '⏰ Zeit um – System zieht'),
      ...finish];
  }
  if (idx < 0 || st.game_over || st.players[idx].left) return finish;
  if (isQuiz(st)) {
    // Gleichzeitig antworten: kein Zugwechsel, jeder aktive Sitz
    // darf genau einmal antworten (bis zur Server-Deadline).
    if (st.players.length < 2 || st.players.length > 4) return finish;
    if (st.phase === 'question' && st.question
      && !st.quiz_answers?.[st.players[idx].seat]
      && Date.now() <= (st.deadline_at || 0)) {
      return [...st.question.options.map((option, choice) =>
        A('answer', `❓ ${option}`, { choice, answer_index: choice })),
        ...finish];
    }
    if (st.phase === 'reveal' && isHost) {
      return [A('next', '❓ Nächste Frage'), ...finish];
    }
    return finish;
  }
  if (st.turn !== idx) return finish;
  if (isMemory(st)) {
    if (st.players.length < 2 || st.players.length > 4) return finish;
    // Nur Indizes verdeckter Karten, nie deren Werte.
    return [...memoryLegalCards(st).map((index) => A('flip_card',
      `🧠 Karte ${index + 1} aufdecken`,
      { index, card_index: index, position: index, cell: index })), ...finish];
  }
  if (isDomino(st)) {
    if (st.players.length < 2 || st.players.length > 4) return finish;
    const seatId = st.players[idx].seat;
    const out = dominoLegalMoves(st, seatId).map((m) => A('play_tile',
      `🀄 ${dominoTileLabel(m.tile)} `
      + (m.end === 'start' ? 'als ersten Stein legen'
        : m.end === 'left' ? 'links anlegen' : 'rechts anlegen'),
      { tile: m.tile, end: m.end }));
    if (st.can_draw) out.push(A('draw_tile', '🀄 Stein vom Stapel ziehen', {}));
    if (st.can_pass) out.push(A('pass', 'Passen (kein passender Stein)', {}));
    return [...out, ...finish];
  }
  if (isMau(st)) {
    if (st.players.length < 2 || st.players.length > 4) return finish;
    const seatId = st.players[idx].seat;
    const out = [];
    for (const card of mauLegalCards(st, seatId)) {
      if (mauCardParts(card).rank === 'bube') {
        for (const suit of MAU_SUITS) {
          out.push(A('play_card', `🃏 ${mauCardLabel(card)} legen – Wunsch ${suit.symbol} ${suit.label}`,
            { card, wish: suit.id }));
        }
      } else {
        out.push(A('play_card', `🃏 ${mauCardLabel(card)} legen`, { card }));
      }
    }
    if (st.can_draw) {
      out.push(A('draw_card', st.pending_draw > 0
        ? `🃏 ${st.pending_draw} Karten ziehen und aussetzen` : '🃏 Karte ziehen', {}));
    }
    if (st.can_pass) out.push(A('pass', 'Passen', {}));
    return [...out, ...finish];
  }
  if (isKniffel(st)) {
    if (st.players.length < 2 || st.players.length > 4) return finish;
    const out = [];
    if (st.can_roll) out.push(A('roll', st.roll_number
      ? `🎲 Nochmal würfeln (Wurf ${st.roll_number + 1} von 3)` : '🎲 Würfeln'));
    if (st.roll_number > 0 && st.rolls_left > 0) {
      st.dice.forEach((d, i) => out.push(A('hold',
        `${st.held[i] ? 'Würfel' : 'Würfel behalten'} ${d} (Platz ${i + 1})${st.held[i] ? ' lösen' : ''}`,
        { index: i })));
    }
    if (st.can_score) {
      const preview = kniffelScores(st.dice);
      for (const c of KNIFFEL_CATEGORIES) {
        if (st.sheets[st.players[idx].seat][c.id] === null) {
          out.push(A('score', `${c.label} eintragen (${preview[c.id]} Punkte)`, { category: c.id }));
        }
      }
    }
    return [...out, ...finish];
  }
  if (isTtt(st)) {
    if (st.players.length !== 2) return finish;
    // Label 1-basiert fuer Menschen, body 0-basiert fuer die API.
    return [...tttLegalCells(st.board).map((f) => A('place',
      `Feld Reihe ${f.row + 1}, Spalte ${f.column + 1}`,
      { row: f.row, column: f.column, cell: f.cell })), ...finish];
  }
  if (isVier(st)) {
    if (st.players.length !== 2) return finish;
    // Label 1-basiert fuer Menschen, body.column 0-basiert fuer die API.
    return [...vierLegalColumns(st.board).map((c) => A('drop', `Spalte ${c + 1}`, { column: c })), ...finish];
  }
  if (st.players.length < 2 || st.players.length > 4) return finish; // Ludo 2-4
  if (st.phase === 'roll') return [A('roll', '🎲 Würfeln (10 Sekunden je Zug)'), ...finish];
  // Snapshot 106: Pflichtwurf sichtbar - Wurf-Figur wirft, jede
  // andere Wahl loest die Blitz-Strafe aus (Body bleibt {token}).
  const captureTokens = new Set(
    ludoCaptureMoves(st, idx, st.dice).map((m) => m.token));
  return [...(st.movable || []).map((x) => A('move',
    captureTokens.has(x)
      ? `🍑💥 Figur ${x + 1} wirft Gegner (Pflichtwurf)`
      : captureTokens.size
        ? `⚠️ Figur ${x + 1} ziehen (Blitz-Strafe: Pflichtwurf verpasst)`
        : `Figur ${x + 1} ziehen`, { token: x })), ...finish];
}

// Bereinigte Ansicht: keine Geheimnisse. Ludo hat keine geheimen
// Informationen (Figuren/Wuerfel sind oeffentlich); deaktivierte alte
// Spielstaende bekommen eine Minimal-Ansicht ohne Karten/Loesungen.
// Snapshot 69 (KI4): View-Whitelist. Vorher stand fast der ganze
// Zustand in der View (nur SECRET_KEYS fehlten) - Extra-Felder aus
// Altbestand (answer_key, opponent_hand, ...) leakten an jeden
// Zuschauer. Erlaubt ist nur, was die Engine selbst oeffentlich
// setzt; Spiel-Vertragsfelder (hand/legal_*/question/...) kommen
// unten je Spiel frisch dazu und stehen bewusst nicht hier.
const VIEW_KEYS = new Set(['type', 'title', 'players', 'scores', 'round',
  'winner_seat', 'draw', 'tied_seats', 'message', 'game_over', 'disabled',
  'phase', 'turn', 'move_count', 'attempts', 'closed']);
const VIEW_KEYS_BY_GAME = {
  ludo: ['tokens', 'dice', 'movable', 'roll_tries', 'last_rolls', 'last_roll', 'dice_seat',
    'can_roll', 'can_move', 'awaiting_move', 'last_move', 'last_spruch',
    'turn_started_at', 'turn_deadline_at', 'turn_deadline_seat',
    'turn_system_rolled',
    'animation_id', 'animation_kind', 'animation_seat',
    'animation_next_seat', 'animation_started_at',
    'animation_until', 'animation_duration_ms', 'animation_seq',
    'animation_starts_turn', 'animation_queue'], // 106/107/113
  'vier-gewinnt': ['board', 'last_move', 'winning_line', 'legal_columns'],
  'tic-tac-toe': ['board', 'last_move', 'winning_line', 'legal_cells'],
  kniffel: ['sheets', 'totals', 'held', 'roll_number', 'rolls_left',
    'can_roll', 'can_score', 'dice', 'last_rolls', 'last_roll', 'dice_seat'],
  'mau-mau': [], domino: [], memory: [], quiz: [],
};
export function gameView(st, meSeat, status, isHost = false) {
  st = normalizeState(st); // Snapshot 70: kaputter State wirft nie
  const me = seatKey(meSeat); // null/'' = Zuschauer, nie ein Sitz
  const ended = status === 'ended' || status === 'finished' || st.game_over;
  // Snapshot 70 (KI4): Nur ein laufendes Spiel bietet Zuege an.
  // Vorher standen bei status 'ended' noch actions/legal_*/can_*
  // in der View und in Lobby/Warteraum your_turn/can_roll=true -
  // das Frontend zeigte spielbare Knoepfe fuer ein Spiel, das
  // gar nicht (mehr) laeuft.
  const playable = !ended && status !== 'lobby' && status !== 'waiting'
    && st.phase !== 'waiting' && st.phase !== 'lobby'; // Snapshot 71: Lobby-Zustand auch bei Status playing
  // Snapshot 78 (KI4): Ungueltige Spielerzahl (Altbestand 1 oder 5+)
  // bietet keine Zuege an - your_turn/can_roll/legal_* waren true,
  // obwohl gamePlay/gameActions jeden Zug ablehnten. Host-Finish
  // bleibt als einzige Aktion (Raum schliessbar).
  const validCount = isActive(st)
    && st.players.length >= GAMES[st.type].min
    && st.players.length <= GAMES[st.type].max;
  const canPlay = playable && validCount;
  const scores = Object.fromEntries(st.players.map((p) => [p.seat, Number(st.scores?.[p.seat] || 0)]));
  const ranking = st.players.map((p) => ({
    seat: p.seat, user_id: p.user_id ?? null, name: playerName(p), is_ai: !!p.is_ai,
    is_bot: !!p.is_ai, bot_label: botLabel(p), // Snapshot 114
    is_test_bot: !p.is_ai && testBotFlag(p.is_test_bot), score: scores[p.seat],
  })).sort((a, b) => b.score - a.score);
  ranking.forEach((r, i) => { r.rank = i > 0 && ranking[i-1].score === r.score ? ranking[i-1].rank : i + 1; });
  const winner = st.players.find((p) => p.seat === st.winner_seat) || null;
  const winnerObj = winner && ended
    ? { seat: winner.seat, user_id: winner.user_id ?? null, name: playerName(winner), is_ai: !!winner.is_ai,
      is_bot: !!winner.is_ai, bot_label: botLabel(winner), // Snapshot 114
      is_test_bot: !winner.is_ai && testBotFlag(winner.is_test_bot) } : null;
  const base = {
    type: st.type, title: isActive(st) ? GAMES[st.type].title : (st.title || 'Spiel'),
    // Snapshot 71 (KI4): Kopie, damit Pollen/Zurueck (View lesen)
    // den Spielzustand nie ueber die View mutieren kann.
    players: st.players.map((p) => ({ ...p, is_bot: !!p.is_ai, bot_label: botLabel(p) })), // Snapshot 114
    scores, ranking, status, round: st.round || 1,
    winner: winnerObj, round_winner: isVier(st) || isTtt(st) || isKniffel(st) || isMau(st) || isDomino(st) || isMemory(st) || isQuiz(st) ? winnerObj : null,
    winner_seat: winnerObj ? winner.seat : null,
    winner_id: winnerObj && !winner.is_ai ? winner.user_id : null, // Live-Kompatibilitaet
    is_player: st.players.some((p) => p.seat === me),
    turn_seat: isQuiz(st) ? null : (st.players[st.turn]?.seat ?? null), // Quiz: alle gleichzeitig
    actions: playable ? gameActions(st, meSeat, isHost) : [], // gameActions selbst kappt auf Finish bei ungueltiger Zahl
  };
  base.is_spectator = !base.is_player;
  if (!isActive(st)) {
    return { ...base, disabled: true, game_over: true, message: GAME_REBUILDING_MESSAGE, your_turn: false, waiting_for: [],
      dice_by_player: [], last_rolls: {}, last_roll: null };
  }
  const view = JSON.parse(JSON.stringify(st));
  stripSecrets(view);
  const allowedKeys = new Set([...VIEW_KEYS, ...(VIEW_KEYS_BY_GAME[st.type] || [])]);
  for (const k of Object.keys(view)) if (!allowedKeys.has(k)) delete view[k];
  // Snapshot 70: View-Kopie ans Status-Gate angleichen (State
  // selbst bleibt unveraendert, Stand-Erhalt bei Uebernahme).
  if (!canPlay) {
    for (const k of ['can_roll', 'can_score', 'can_move', 'awaiting_move']) {
      if (k in view) view[k] = false;
    }
    for (const k of ['movable', 'legal_columns', 'legal_cells']) {
      if (k in view) view[k] = [];
    }
    if (!ended) view.tied_seats = [];
  }
  if (ended) { view.phase = 'ended'; view.game_over = true; }
  // Jeder Spieler eigener Wuerfel (Mensch/Kniffel): letzter Wurf je
  // Sitz fuer alle sichtbar, auch fuer Zuschauer.
  const dice_by_player = diceByPlayer(st);
  // Mau-Mau-View: nur eigene Hand, fremde Haende/Ziehstapel-Inhalt
  // sind per stripSecrets oben schon raus; legal_cards/can_* nur fuer
  // den Betrachter am eigenen Zug (sonst ehrlich leer/false).
  const mauView = isMau(st) ? (() => {
    const myTurn = base.is_player && canPlay && st.players[st.turn]?.seat === me;
    return {
      // Snapshot 79 (KI4): Kopien - die View teilte die Konstanten-
      // Referenzen, Mutieren der View korrumpierte die Engine.
      suits: MAU_SUITS.map((s) => ({ ...s })),
      ranks: MAU_RANKS.map((r) => ({ ...r })),
      hand_size: MAU_MAU.hand_size,
      hand: base.is_player ? [...(st.hands?.[me] || [])] : [],
      hand_counts: { ...st.hand_counts },
      discard_top: st.discard_top, discard_count: st.discard_count,
      draw_count: st.draw_count, current_suit: st.current_suit,
      wished_suit: st.wished_suit, pending_draw: st.pending_draw,
      phase: ended ? 'ended' : 'play',
      legal_cards: myTurn ? mauLegalCards(st, me) : [],
      can_draw: myTurn && !!st.can_draw, can_pass: myTurn && !!st.can_pass,
      after_draw: !!st.after_draw,
      drawn_card: myTurn && st.after_draw ? st.drawn_card : null,
      last_move: st.last_move ? { ...st.last_move } : null,
      current_seat: st.players[st.turn]?.seat ?? null,
      draw: !!view.draw,
    };
  })() : null;
  // Domino-View: nur eigene Hand, fremde Haende/Stapel-Inhalt sind
  // per stripSecrets oben schon raus; legal_moves/can_* nur fuer
  // den Betrachter am eigenen Zug (sonst ehrlich leer/false), der
  // Eroeffnungsstein nur in der View des Eroeffners, Restpunkte
  // (hand_points) erst nach Spielende. Kein Stein-Katalog in der
  // View (wuerde fremde Hand-IDs als Strings enthalten).
  const dominoView = isDomino(st) ? (() => {
    const myTurn = base.is_player && canPlay && st.players[st.turn]?.seat === me;
    const hand = base.is_player ? [...(st.hands?.[me] || [])] : [];
    const legalMoves = myTurn ? dominoLegalMoves(st, me) : [];
    return {
      max_pip: DOMINO.max_pip, tile_count: DOMINO.tile_count,
      hand_size: dominoHandSize(st.players.length),
      hand,
      hand_tiles: hand.map((tile) => dominoTileParts(tile)),
      hand_counts: { ...st.hand_counts },
      chain: JSON.parse(JSON.stringify(st.chain || [])),
      chain_count: st.chain_count,
      left_end: st.left_end, right_end: st.right_end,
      open_ends: { left: st.left_end, right: st.right_end },
      ends: { left: st.left_end, right: st.right_end },
      stock_count: st.stock_count, boneyard_count: st.stock_count,
      draw_count: st.stock_count,
      phase: ended ? 'ended' : 'play',
      legal_moves: legalMoves,
      legal_tiles: [...new Set(legalMoves.map((m) => m.tile))],
      playable_tiles: [...new Set(legalMoves.map((m) => m.tile))],
      can_draw: myTurn && !!st.can_draw, can_pass: myTurn && !!st.can_pass,
      opening_seat: st.opening_seat ?? null,
      // 153/KI48: Eroeffnungsstein nur fuer den Eroeffner im
      // laufenden Spiel (nicht Lobby/Ende/Zuschauer).
      opening_tile: base.is_player && canPlay && st.opening_seat === me
        && !(st.chain || []).length ? st.opening_tile : null,
      must_play_opening: myTurn && !(st.chain || []).length,
      consecutive_passes: st.consecutive_passes || 0,
      blocked: !!st.blocked,
      hand_points: ended && st.hand_points ? { ...st.hand_points } : null,
      tied_seats: ended ? [...(st.tied_seats || [])] : [],
      last_move: st.last_move ? { ...st.last_move } : null,
      current_seat: st.players[st.turn]?.seat ?? null,
      draw: !!view.draw,
    };
  })() : null;
  // Memory-View: verdeckte Kartenwerte NIE raus - symbol nur bei
  // offener (flipped) oder gefundener (matched) Karte, sonst null.
  // Deck (memory_cards) und Bot-Gedaechtnis (memory_seen) sind per
  // stripSecrets oben schon raus; kein Symbol-Katalog in der View.
  const memoryView = isMemory(st) ? (() => {
    const myTurn = base.is_player && canPlay && st.players[st.turn]?.seat === me;
    const legal = myTurn ? memoryLegalCards(st) : [];
    const legalSet = new Set(legal);
    const flippedSet = new Set(st.flipped || []);
    const ownerByIndex = new Map();
    for (const pair of st.matched_pairs || []) {
      for (const i of pair.cards) ownerByIndex.set(i, pair.seat);
    }
    const hasDeck = memoryDeckValid(st.memory_cards);
    const cards = hasDeck ? st.memory_cards.map((symbol, index) => {
      const matched = ownerByIndex.has(index);
      const faceUp = matched || flippedSet.has(index);
      return { index, row: Math.floor(index / MEMORY.cols),
        column: index % MEMORY.cols,
        symbol: faceUp ? symbol : null,
        face_up: faceUp, flipped: faceUp && !matched, matched,
        owner_seat: matched ? ownerByIndex.get(index) : null,
        found_by_seat: matched ? ownerByIndex.get(index) : null,
        state: matched ? 'matched' : faceUp ? 'flipped' : 'hidden',
        legal: legalSet.has(index) };
    }) : [];
    return {
      pairs_total: MEMORY.pairs, total_pairs: MEMORY.pairs,
      pair_count: MEMORY.pairs, card_count: cards.length,
      cols: MEMORY.cols, columns: MEMORY.cols, rows: MEMORY.rows,
      points_per_pair: MEMORY.points_per_pair,
      cards,
      board: cards.map((c) => c.symbol),
      flipped: [...(st.flipped || [])],
      open_cards: [...(st.flipped || [])],
      matched: [...(st.matched || [])],
      matched_pairs: JSON.parse(JSON.stringify(st.matched_pairs || [])),
      pairs: { ...st.pairs }, pairs_found: { ...st.pairs },
      pair_counts: { ...st.pairs },
      found_pairs: st.found_pairs, remaining_pairs: st.remaining_pairs,
      pairs_remaining: st.remaining_pairs,
      scores: { ...scores }, move_count: st.move_count || 0,
      attempts: st.attempts || 0,
      phase: ended ? 'ended' : 'flip',
      can_flip: myTurn && legal.length > 0,
      legal_cards: legal, legal_indices: legal,
      last_move: st.last_move ? { ...st.last_move } : null,
      last_reveal: st.last_reveal
        ? JSON.parse(JSON.stringify(st.last_reveal)) : null,
      tied_seats: ended ? [...(st.tied_seats || [])] : [],
      current_seat: st.players[st.turn]?.seat ?? null,
      draw: !!view.draw,
    };
  })() : null;
  // Quiz-View: Frage + Antworten oeffentlich, richtige Antwort und
  // fremde Wahlen geheim bis zur Aufloesung (quiz_secret/
  // quiz_answers/quiz_bot_plan/quiz_used per stripSecrets raus).
  // Timer: server_now/remaining_ms nur Anzeige, Entscheidung
  // faellt serverseitig an deadline_at.
  const quizView = isQuiz(st) ? (() => {
    const now = Date.now();
    const inQuestion = st.phase === 'question' && !!st.question;
    const revealed = (st.phase === 'reveal' || ended) && !!st.last_reveal;
    const myAnswer = inQuestion
      ? (st.quiz_answers?.[me]?.choice ?? null)
      : revealed
        ? (st.last_reveal.results.find((r) => r.seat === me)?.choice ?? null)
        : null;
    const active = quizActive(st);
    const waitingSeats = inQuestion
      ? active.filter((pl) => !st.quiz_answers?.[pl.seat]).map((pl) => pl.seat)
      : [];
    const canAnswer = base.is_player && inQuestion && canPlay
      && myAnswer === null && now <= (st.deadline_at || 0)
      && !st.players.find((pl) => pl.seat === me)?.left;
    return {
      phase: ended ? 'ended' : st.phase,
      round: st.round || 1, total_rounds: QUIZ.rounds,
      rounds_total: QUIZ.rounds, total_questions: QUIZ.rounds,
      question_number: st.round || 1,
      question_index: (st.round || 1) - 1,
      simultaneous: true, options_count: QUIZ.options,
      points_per_correct: QUIZ.max_points,
      base_points: QUIZ.base_points, speed_bonus: QUIZ.speed_bonus,
      question: st.question ? { ...st.question,
        options: Array.isArray(st.question.options) ? [...st.question.options] : [] } : null, // Snapshot 78: kaputte options werfen nie
      question_text: st.question?.text ?? null,
      category: st.question?.category ?? null,
      difficulty: st.question?.difficulty ?? null,
      options: Array.isArray(st.question?.options) ? [...st.question.options] : [],
      time_limit_ms: QUIZ.time_limit_ms,
      question_started_at: st.question_started_at ?? null,
      started_at: st.question_started_at ?? null,
      deadline_at: st.deadline_at ?? null,
      server_now: now,
      remaining_ms: inQuestion
        ? Math.max(0, (st.deadline_at || now) - now) : 0,
      seconds_left: inQuestion
        ? Math.max(0, Math.ceil(((st.deadline_at || now) - now) / 1000)) : 0,
      time_limit_seconds: QUIZ.time_limit_ms / 1000,
      reveal_until: st.reveal_until ?? null,
      reveal_ms: QUIZ.reveal_ms,
      answered: { ...st.answered },
      answer_count: st.answer_count, answered_count: st.answer_count,
      answered_seats: Object.keys(st.answered)
        .filter((seat) => st.answered[seat]),
      waiting_seats: waitingSeats,
      my_answer: myAnswer, your_answer: myAnswer,
      has_answered: myAnswer !== null,
      player_answers: revealed ? Object.fromEntries(
        st.last_reveal.results.map((r) => [r.seat,
          { answer_index: r.choice, correct: r.correct,
            points: r.points, elapsed_ms: r.elapsed_ms }])) : {},
      can_answer: canAnswer,
      correct_index: revealed ? st.last_reveal.correct_index : null,
      correct_answer: revealed ? st.last_reveal.correct_answer : null,
      // Snapshot 79 (KI4): Erklaerung nur in der Aufloesung
      // (Frontend-Feld), vorher nie in der View.
      explanation: revealed ? (st.last_reveal.explanation ?? null) : null,
      last_reveal: revealed
        ? JSON.parse(JSON.stringify(st.last_reveal)) : null,
      history: JSON.parse(JSON.stringify(st.history || [])),
      correct_counts: { ...st.correct_counts },
      streaks: { ...st.streaks }, best_streaks: { ...st.best_streaks },
      tied_seats: ended ? [...(st.tied_seats || [])] : [],
      scores: { ...scores },
      draw: !!view.draw,
    };
  })() : null;
  const last_rolls = (isLudo(st) || isKniffel(st)) ? (view.last_rolls || {}) : {};
  const last_roll = (isLudo(st) || isKniffel(st)) ? (view.last_roll || null) : null;
  // Hats-Korrektur Snapshot 69: Wuerfeln erst nach abgeschlossenem
  // Zug freigeben. can_roll nur fuer den Spieler am Zug in phase
  // 'roll'; solange ein Zug offen ist (awaiting_move), ist can_roll
  // fuer jeden Betrachter false - auch fuer den Naechsten.
  const ludoTurnSeat = isLudo(st) ? (st.players[st.turn]?.seat ?? null) : null;
  const ludoMine = isLudo(st) && base.is_player && canPlay && ludoTurnSeat === me
    && st.players.length >= 2 && st.players.length <= 4
    && !st.players[st.turn]?.left;
  // Snapshot 106: Nach Deadline kein Eigenzug mehr (System zieht
  // per tick/runBots), Pflichtwurf + Event fuer das Frontend.
  const ludoDeadline = isLudo(st) ? ludoDeadlineView(st) : null;
  const ludoExpired = !!ludoDeadline?.turn_expired;
  // Snapshot 107: Waehrend der Animation ist niemand spielbar,
  // keine ziehbaren Figuren/Pflichtwurf-Highlights vorab.
  const ludoAnimating = !!ludoDeadline?.animation_pending;
  const ludoCanRoll = ludoMine && st.phase === 'roll'
    && !ludoExpired && !ludoAnimating;
  const ludoCanMove = ludoMine && st.phase === 'move'
    && (st.movable || []).length > 0 && !ludoExpired
    && !ludoAnimating;
  const ludoAwaitingMove = isLudo(st) && !ended && st.phase === 'move';
  const ludoCapture = isLudo(st) && canPlay && st.phase === 'move'
    && !ludoAnimating
    ? ludoCaptureMoves(st, st.turn, st.dice) : [];
  const ludoEvent = isLudo(st) ? (view.last_move?.event ?? null) : null;
  const ludoGoalDance = isLudo(st) ? ludoGoalDanceState(st) : null; // 108
  const ludoPenalty = isLudo(st) ? (view.last_move?.penalty ?? null) : null;
  // Snapshot 111: Spruch-Event top-level + im Nest (Kopie).
  const ludoSpruch = isLudo(st) && view.last_spruch
    ? { ...view.last_spruch } : null;
  const ludoDie = isLudo(st) ? ludoSharedDie(st) : null; // 135
  // Snapshot 71 (KI4): Kniffel can_roll/can_score wie bei allen
  // anderen Spielen nur fuer den Betrachter am eigenen Zug -
  // vorher standen sie fuer Zuschauer/Nicht-am-Zug auf true.
  const kniffelMine = isKniffel(st) && base.is_player && canPlay
    && st.players[st.turn]?.seat === me && !st.players[st.turn]?.left;
  const kniffelCanRoll = kniffelMine && !!st.can_roll;
  const kniffelCanScore = kniffelMine && !!st.can_score;
  return {
    ...view, ...base, disabled: false, dice_by_player, last_rolls, last_roll,
    ...(isLudo(st) ? {
      can_roll: ludoCanRoll, can_move: ludoCanMove, awaiting_move: ludoAwaitingMove,
      movable: ludoExpired || ludoAnimating ? [] : (view.movable || []),
      // Snapshot 106: 10-s-Deadline + Pflichtwurf + Blitz-Event
      // top-level und im Nest (Frontend-Countdown/Animation).
      ...ludoDeadline,
      must_capture: ludoCapture.length > 0,
      mandatory_capture_required: ludoCapture.length > 0,
      capture_tokens: ludoCapture.map((m) => m.token),
      mandatory_capture_tokens: ludoCapture.map((m) => m.token),
      capture_moves: ludoCapture,
      last_event: ludoEvent, event: ludoEvent, penalty: ludoPenalty,
      spruch: ludoSpruch, last_spruch: ludoSpruch, // Snapshot 111
      spruch_text: ludoSpruch?.text ?? null,
      die: ludoDie, shared_die: ludoDie ? { ...ludoDie } : null,
      dice_count: 1, single_die: true, // 135: ein Wuerfel Mitte
      spruch_kinds: [...LUDO_SPRUCH_KINDS],
      // Snapshot 87 (KI4): Safe-Vertrag auch top-level (nicht nur
      // view.ludo.*), damit das Frontend Safe-Punkte/Startfelder
      // direkt markieren kann; tokens_absolute = absolute Felder
      // je Sitz (null = Haus/Ziel) fuer Packen+Werfen-Animation.
      starts: [...LUDO.starts], safe_points: [...LUDO.safe_points],
      safe_fields: [...LUDO.safe_fields],
      tokens_absolute: Object.fromEntries(st.players.map((p, pi) => [p.seat,
        (view.tokens?.[p.seat] || []).map((pos) => ludoAbsolute(pi, pos))])),
      // Snapshot 108: dauerhafter Ziel-Tanz (abgeleitet, s. oben).
      ...ludoGoalDance,
      ludo: { ...LUDO, starts: [...LUDO.starts], // Snapshot 79: keine Konstanten-Referenz
        safe_points: [...LUDO.safe_points], safe_fields: [...LUDO.safe_fields],
        last_move: view.last_move ?? null,
        dice: view.dice ?? null, phase: st.phase,
        turn_seat: ludoTurnSeat,
        movable: ludoExpired || ludoAnimating ? [] : (view.movable || []),
        can_roll: ludoCanRoll, can_move: ludoCanMove,
        awaiting_move: ludoAwaitingMove, dice_by_player, last_rolls, last_roll,
        die: ludoDie ? { ...ludoDie } : null,
        shared_die: ludoDie ? { ...ludoDie } : null,
        dice_count: 1, single_die: true,
        ...ludoDeadline,
        must_capture: ludoCapture.length > 0,
        mandatory_capture_required: ludoCapture.length > 0,
        capture_tokens: ludoCapture.map((m) => m.token),
        mandatory_capture_tokens: ludoCapture.map((m) => m.token),
        capture_moves: ludoCapture,
        last_event: ludoEvent, event: ludoEvent, penalty: ludoPenalty,
        spruch: ludoSpruch ? { ...ludoSpruch } : null, // 111
        last_spruch: ludoSpruch ? { ...ludoSpruch } : null,
        spruch_text: ludoSpruch?.text ?? null,
        ...JSON.parse(JSON.stringify(ludoGoalDance)) },
    } : {}),
    ...(isKniffel(st) ? {
      can_roll: kniffelCanRoll, can_score: kniffelCanScore,
      // Wuerfel + Wertungsblock fuer das Frontend (s. Kopf-Kommentar):
      // dice = Wuerfel des Spielers am Zug, sheets/totals je Sitz,
      // preview = serverseitig berechnete Punkte je freier Kategorie.
      kniffel: {
        ...KNIFFEL,
        categories: KNIFFEL_CATEGORIES.map((c) => ({ ...c })), // Snapshot 79: Kopie
        dice: view.dice, held: view.held,
        roll_number: view.roll_number, rolls_left: view.rolls_left,
        can_roll: kniffelCanRoll, can_score: kniffelCanScore,
        phase: view.phase, current_seat: st.players[st.turn]?.seat ?? null,
        sheets: view.sheets, totals: view.totals,
        open_categories: st.players[st.turn]
          ? KNIFFEL_CATEGORIES.filter((c) => view.sheets[st.players[st.turn].seat]?.[c.id] === null).map((c) => c.id)
          : [],
        preview: view.roll_number > 0 ? kniffelScores(view.dice) : null,
        dice_by_player, last_rolls, last_roll,
        draw: !!view.draw,
      },
    } : {}),
    ...(isVier(st) ? {
      // Brett-Kodierung fuer das Frontend-Raster (s. Kopf-Kommentar):
      // board[0] = obere Reihe, board[5] = Boden, Werte null | seat.
      vier: {
        ...VIER, board: view.board, legal_columns: view.legal_columns,
        last_move: view.last_move, winning_line: view.winning_line,
        draw: !!view.draw, move_count: view.move_count,
        discs: st.players.slice(0, 2).map((p) => ({ seat: p.seat, color: p.color, name: playerName(p), is_ai: !!p.is_ai, is_bot: !!p.is_ai, bot_label: botLabel(p), is_test_bot: !p.is_ai && testBotFlag(p.is_test_bot) })),
      },
    } : {}),
    ...(mauView ? {
      // Vertrag-Felder auch auf oberster Ebene (Frontend ohne Nesting):
      hand: mauView.hand, hand_counts: mauView.hand_counts,
      discard_top: mauView.discard_top, discard_count: mauView.discard_count,
      draw_count: mauView.draw_count, current_suit: mauView.current_suit,
      wished_suit: mauView.wished_suit, pending_draw: mauView.pending_draw,
      phase: mauView.phase, legal_cards: mauView.legal_cards,
      can_draw: mauView.can_draw, can_pass: mauView.can_pass,
      after_draw: mauView.after_draw,
      last_move: mauView.last_move,
      mau_mau: mauView, mau: mauView, 'mau-mau': mauView,
    } : {}),
    ...(dominoView ? {
      // Vertrag-Felder auch auf oberster Ebene (Frontend ohne Nesting):
      hand: dominoView.hand, hand_tiles: dominoView.hand_tiles,
      hand_counts: dominoView.hand_counts,
      chain: dominoView.chain, chain_count: dominoView.chain_count,
      left_end: dominoView.left_end, right_end: dominoView.right_end,
      open_ends: dominoView.open_ends, ends: dominoView.ends,
      stock_count: dominoView.stock_count,
      boneyard_count: dominoView.boneyard_count,
      draw_count: dominoView.draw_count,
      phase: dominoView.phase,
      legal_moves: dominoView.legal_moves,
      legal_tiles: dominoView.legal_tiles,
      playable_tiles: dominoView.playable_tiles,
      can_draw: dominoView.can_draw, can_pass: dominoView.can_pass,
      opening_seat: dominoView.opening_seat,
      opening_tile: dominoView.opening_tile,
      must_play_opening: dominoView.must_play_opening,
      consecutive_passes: dominoView.consecutive_passes,
      blocked: dominoView.blocked,
      hand_points: dominoView.hand_points,
      tied_seats: dominoView.tied_seats,
      last_move: dominoView.last_move,
      domino: dominoView,
    } : {}),
    ...(memoryView ? {
      // Vertrag-Felder auch auf oberster Ebene (Frontend ohne Nesting):
      cards: memoryView.cards, board: memoryView.board,
      flipped: memoryView.flipped, open_cards: memoryView.open_cards,
      matched: memoryView.matched, matched_pairs: memoryView.matched_pairs,
      pairs: memoryView.pairs, pairs_found: memoryView.pairs_found,
      pair_counts: memoryView.pair_counts,
      total_pairs: memoryView.total_pairs,
      pairs_total: memoryView.total_pairs,
      found_pairs: memoryView.found_pairs,
      remaining_pairs: memoryView.remaining_pairs,
      pairs_remaining: memoryView.remaining_pairs,
      cols: memoryView.cols, columns: memoryView.columns,
      rows: memoryView.rows,
      points_per_pair: memoryView.points_per_pair,
      phase: memoryView.phase, can_flip: memoryView.can_flip,
      legal_cards: memoryView.legal_cards,
      legal_indices: memoryView.legal_indices,
      last_move: memoryView.last_move, last_reveal: memoryView.last_reveal,
      tied_seats: memoryView.tied_seats,
      memory: memoryView,
    } : {}),
    ...(isTtt(st) ? {
      // Brett-Kodierung fuer das Frontend-Raster (s. Kopf-Kommentar):
      // board[0] = obere Reihe, Werte null | seat, Zeichen X/O je Sitz.
      ttt: {
        ...TTT, symbols: [...TTT.symbols], // Snapshot 79: Kopie statt Referenz
        board: view.board, legal_cells: view.legal_cells,
        last_move: view.last_move, winning_line: view.winning_line,
        draw: !!view.draw, move_count: view.move_count,
        symbols: st.players.slice(0, 2).map((p, i) => ({
          seat: p.seat, symbol: TTT.symbols[i], name: playerName(p), is_ai: !!p.is_ai,
          is_bot: !!p.is_ai, bot_label: botLabel(p), // Snapshot 114
          is_test_bot: !p.is_ai && testBotFlag(p.is_test_bot),
        })),
      },
    } : {}),
    ...(quizView ? {
      // Vertrag-Felder auch auf oberster Ebene (Frontend ohne Nesting):
      phase: quizView.phase, question: quizView.question,
      question_text: quizView.question_text,
      category: quizView.category, difficulty: quizView.difficulty,
      options: quizView.options,
      total_rounds: quizView.total_rounds,
      rounds_total: quizView.rounds_total,
      total_questions: quizView.total_questions,
      question_number: quizView.question_number,
      question_index: quizView.question_index,
      simultaneous: true,
      points_per_correct: quizView.points_per_correct,
      time_limit_ms: quizView.time_limit_ms,
      question_started_at: quizView.question_started_at,
      deadline_at: quizView.deadline_at,
      server_now: quizView.server_now,
      remaining_ms: quizView.remaining_ms,
      seconds_left: quizView.seconds_left,
      time_limit_seconds: quizView.time_limit_seconds,
      reveal_until: quizView.reveal_until,
      answered: quizView.answered,
      answer_count: quizView.answer_count,
      answered_count: quizView.answered_count,
      answered_seats: quizView.answered_seats,
      waiting_seats: quizView.waiting_seats,
      my_answer: quizView.my_answer, your_answer: quizView.your_answer,
      player_answers: quizView.player_answers,
      has_answered: quizView.has_answered,
      can_answer: quizView.can_answer,
      correct_index: quizView.correct_index,
      correct_answer: quizView.correct_answer,
      explanation: quizView.explanation,
      last_reveal: quizView.last_reveal,
      history: quizView.history,
      correct_counts: quizView.correct_counts,
      streaks: quizView.streaks, best_streaks: quizView.best_streaks,
      tied_seats: quizView.tied_seats,
      quiz: quizView,
    } : {}),
    your_turn: quizView ? quizView.can_answer
      : base.is_player && canPlay && st.players[st.turn]?.seat === me,
    waiting_for: quizView ? quizView.waiting_seats
      : !canPlay ? [] : (st.players[st.turn] ? [st.players[st.turn].seat] : []),
  };
}

// Vier-gewinnt-Bot (nur oeffentliches Brett): normal gewinnt, wenn er
// kann, blockt einen Gegner-Dreier mit offener Vierer-Chance und spielt
// sonst sinnvoll (Mitte, eigene Reihen verlaengern, Gegner-Reihen
// stoeren) mit Zufallsanteil - kein Tiefen-Suchlauf, nicht ueberstark.
// leicht wirft zufaellig in eine freie Spalte.
function vierBotColumn(st, idx, strength) {
  const legal = vierLegalColumns(st.board);
  if (!legal.length) return null;
  if (strength === 'leicht') return legal[gameRandom(legal.length)];
  const me = st.players[idx].seat, foe = st.players[1 - idx].seat;
  const winsIn = (seat) => legal.filter((c) => {
    const row = vierDropRow(st.board, c);
    st.board[row][c] = seat;
    const win = !!vierWinningLine(st.board, seat, row, c);
    st.board[row][c] = null;
    return win;
  });
  const pick = (list) => list[gameRandom(list.length)];
  const winning = winsIn(me);
  if (winning.length) return pick(winning); // Sieg nehmen
  const threats = winsIn(foe);
  if (threats.length) return pick(threats); // Gegner-Dreier blocken
  // Laengste eigene/fremde Reihe durch einen hypothetischen Stein.
  const runThrough = (seat, row, column) => {
    let best = 1;
    for (const [dr, dc] of VIER_DIRS) {
      let n = 1;
      for (const sign of [1, -1]) {
        for (let k = 1; k < VIER.connect; k++) {
          const r = row + sign * dr * k, c = column + sign * dc * k;
          if (r < 0 || r >= VIER.rows || c < 0 || c >= VIER.cols || st.board[r][c] !== seat) break;
          n++;
        }
      }
      best = Math.max(best, n);
    }
    return best;
  };
  let best = legal[0], bestScore = -Infinity;
  for (const c of legal) {
    const row = vierDropRow(st.board, c);
    let score = [0, 2, 4, 6, 4, 2, 0][c] + gameRandom(12); // Mitte bevorzugen + Streuung
    st.board[row][c] = me;
    const mine = runThrough(me, row, c);
    score += mine * mine * 3; // eigene Reihe verlaengern (Dreier aufbauen)
    // Nicht gern dem Gegner direkt darueber den Sieg schenken -
    // ein normaler Spieler sieht das meist, aber nicht immer.
    const above = vierDropRow(st.board, c);
    if (above !== null) {
      st.board[above][c] = foe;
      if (vierWinningLine(st.board, foe, above, c)) score -= 25;
      st.board[above][c] = null;
    }
    st.board[row][c] = foe;
    score += runThrough(foe, row, c) * 2; // Gegner-Reihe stoeren
    st.board[row][c] = null;
    if (score > bestScore) { bestScore = score; best = c; }
  }
  return best;
}

// Tic-Tac-Toe-Bot (nur oeffentliches Brett): normal nimmt den Sieg,
// blockt eine offene Gegner-Zweierreihe und spielt sonst sinnvoll
// (Mitte, Ecken, eigene Zweierreihe aufbauen) mit Zufallsanteil -
// kein Tiefen-Suchlauf, keine Gabel-Abwehr, nicht ueberstark.
// leicht setzt zufaellig auf ein freies Feld.
function tttBotCell(st, idx, strength) {
  const legal = tttLegalCells(st.board);
  if (!legal.length) return null;
  const pick = (list) => list[gameRandom(list.length)];
  if (strength === 'leicht') return pick(legal);
  const me = st.players[idx].seat, foe = st.players[1 - idx].seat;
  const winsIn = (seat) => legal.filter((f) => {
    st.board[f.row][f.column] = seat;
    const win = !!tttWinningLine(st.board, seat);
    st.board[f.row][f.column] = null;
    return win;
  });
  const winning = winsIn(me);
  if (winning.length) return pick(winning); // Sieg nehmen
  const threats = winsIn(foe);
  if (threats.length) return pick(threats); // Gegner-Zweierreihe blocken
  let best = legal[0], bestScore = -Infinity;
  for (const f of legal) {
    // Mitte am wertvollsten, dann Ecken, dann Kanten + Streuung.
    let score = (f.cell === 4 ? 30 : [0, 2, 6, 8].includes(f.cell) ? 18 : 8) + gameRandom(12);
    st.board[f.row][f.column] = me;
    // Eigene Zweierreihe mit offenem dritten Feld aufbauen.
    for (const line of TTT_LINES) {
      const vals = line.map(([r, c]) => st.board[r][c]);
      if (vals.filter((v) => v === me).length === 2 && vals.includes(null)) score += 14;
    }
    st.board[f.row][f.column] = null;
    if (score > bestScore) { bestScore = score; best = f; }
  }
  return best;
}

// Kniffel-Bot (nur oeffentliche Wuerfel/eigener Block): normal behaelt
// sinnvoll (Pasch/Strassen-Zug/Paare/hohe Wuerfel), nimmt starke
// Wuerfe direkt und traegt mit normaler Abwaegung ein (Bonus-Kurs,
// Kniffel/Strassen nicht leichtfertig mit 0 verbrennen, Chance nicht
// zu frueh) plus Zufallsanteil - kein Erwartungswert-Suchlauf, nicht
// ueberstark. leicht wuerfelt zweimal (behaelt hohe Wuerfel) und
// traegt dann zufaellig ein.
function kniffelBotCategory(st, idx, strength) {
  const sheet = st.sheets[st.players[idx].seat];
  const open = KNIFFEL_CATEGORIES.filter((c) => sheet[c.id] === null);
  if (!open.length) return null;
  if (strength === 'leicht') return open[gameRandom(open.length)].id;
  const preview = kniffelScores(st.dice);
  const totals = st.totals[st.players[idx].seat];
  const zeroFactor = open.length <= 3 ? 0.2 : open.length <= 6 ? 0.5 : 1;
  const zeroPenalty = { kniffel: 45, large_straight: 20, full_house: 16,
    small_straight: 14, four_of_a_kind: 10, three_of_a_kind: 6 };
  let best = open[0].id, bestScore = -Infinity;
  for (const c of open) {
    const pts = preview[c.id];
    let score = pts + gameRandom(5); // menschliche Streuung
    if (c.section === 'upper') {
      if (pts >= 3 * c.face) score += 5; // auf Bonus-Kurs (63 = 3 je Zahl)
      else score -= (3 * c.face - pts) * 0.5; // hohe Zahlen nicht billig verbrennen
      if (pts === 0) score -= c.face; // notfalls kleine Zahl opfern
      if (totals.upper < KNIFFEL.upper_bonus_threshold
        && totals.upper + pts >= KNIFFEL.upper_bonus_threshold) score += KNIFFEL.upper_bonus;
    } else if (c.id === 'chance') {
      score = pts - 22 + gameRandom(5); // Chance nur fuer gute Summen
    } else if (pts === 0) {
      score -= (zeroPenalty[c.id] || 0) * zeroFactor;
    }
    if (score > bestScore) { bestScore = score; best = c.id; }
  }
  return best;
}
// Gewuenschte Behalten-Auswahl, oder null = jetzt eintragen.
function kniffelBotHold(st, idx) {
  const dice = st.dice, sheet = st.sheets[st.players[idx].seat];
  const open = (id) => sheet[id] === null;
  const counts = [0, 0, 0, 0, 0, 0, 0];
  dice.forEach((d) => { counts[d]++; });
  const keepFaces = (faces) => { // je ein Wuerfel pro genannter Zahl
    const want = [...faces];
    return dice.map((d) => { const i = want.indexOf(d); if (i < 0) return false; want.splice(i, 1); return true; });
  };
  const keepValue = (face, n = 5) => { let left = n; return dice.map((d) => d === face && left-- > 0); };
  const preview = kniffelScores(dice);
  if (preview.kniffel === 50 || preview.large_straight === 40) return null; // nehmen
  if (preview.small_straight === 30) {
    if (!open('large_straight')) return null; // 30 nehmen
    for (const run of [[1, 2, 3, 4], [2, 3, 4, 5], [3, 4, 5, 6]]) {
      if (run.every((f) => counts[f] > 0)) return keepFaces(run); // auf grosse Strasse
    }
  }
  if (preview.full_house === 25) {
    if (!open('kniffel')) return null; // 25 nehmen
    const triple = counts.findIndex((n) => n === 3);
    return keepValue(triple, 3); // Paar neu: Kniffel-Versuch
  }
  const four = counts.findIndex((n) => n >= 4);
  if (four > 0) return keepValue(four, 4); // Kniffel/Pasch verbessern
  const triple = counts.findIndex((n) => n === 3);
  if (triple > 0) return keepValue(triple, 3);
  // Strassen-Zug: 4 verschiedene Zahlen in einem 5er-Fenster.
  if (open('small_straight') || open('large_straight')) {
    for (const lo of [1, 2]) {
      const faces = [lo, lo + 1, lo + 2, lo + 3, lo + 4].filter((f) => counts[f] > 0);
      if (faces.length === 4) return keepFaces(faces);
    }
  }
  const pairs = [6, 5, 4, 3, 2, 1].filter((f) => counts[f] === 2);
  if (pairs.length === 2) {
    // Zwei Paare: aufs Full House, sonst das hoehere Paar.
    return open('full_house') ? keepFaces([pairs[0], pairs[0], pairs[1], pairs[1]])
      : keepValue(pairs[0], 2);
  }
  if (pairs.length === 1) {
    const held = keepValue(pairs[0], 2);
    if (pairs[0] <= 3 && counts[6] === 1 && open('sixes')) {
      held[dice.indexOf(6)] = true; // niedrigen Paar + Sechs behalten
    }
    return held;
  }
  const high = dice.map((d) => d >= 5);
  if (high.some(Boolean) && !high.every(Boolean)) return high;
  const bestDie = Math.max(...dice);
  return keepValue(bestDie, 1);
}


// Mau-Mau-Bot (nur eigene Hand + offene Ablage, kein Hellsehen):
// normal legt sinnvoll (7/8/Ass als Angriff, Bube eher aufsparen,
// hohe Karten loswerden, Farbe der eigenen Hand staerken) mit
// Zufalls-Streuung - nicht ueberstark. Auf eine 7 legt er eine 7,
// wenn er eine hat. Wunschfarbe = haeufigste eigene Farbe.
// leicht legt zufaellig legal oder zieht manchmal freiwillig.
function mauBotMove(st, idx, strength) {
  const me = st.players[idx];
  const hand = st.hands[me.seat] || [];
  const legal = mauLegalCards(st, me.seat);
  const playBody = (card) => mauCardParts(card).rank === 'bube'
    ? { card, wish: mauWishForHand(hand.filter((c) => c !== card)) } : { card };
  if (st.after_draw) {
    if (legal.length && (strength !== 'leicht' || gameRandom(5) > 0)) {
      return { action: 'play_card', body: playBody(legal[0]) };
    }
    return { action: 'pass', body: {} };
  }
  if (st.pending_draw > 0) {
    // 7 auf 7 stapeln, wenn moeglich - sonst Strafkarten ziehen.
    if (!legal.length) return { action: 'draw_card', body: {} };
    const card = strength === 'leicht'
      ? legal[gameRandom(legal.length)]
      : legal.map((c) => [c, hand.filter((x) => x !== c
          && mauCardParts(x).suit === mauCardParts(c).suit).length * 3 + gameRandom(8)])
        .sort((a, b) => b[1] - a[1])[0][0];
    return { action: 'play_card', body: playBody(card) };
  }
  if (!legal.length) return { action: 'draw_card', body: {} };
  if (strength === 'leicht') {
    if (gameRandom(10) === 0) return { action: 'draw_card', body: {} };
    const card = legal[gameRandom(legal.length)];
    return { action: 'play_card', body: playBody(card) };
  }
  const nextIdx = (() => { let i = idx, g = 0;
    do { i = (i + 1) % st.players.length; } while (st.players[i].left && g++ < st.players.length);
    return i; })();
  const nextCount = st.hands[st.players[nextIdx].seat]?.length ?? 99;
  let best = legal[0], bestScore = -Infinity;
  for (const card of legal) {
    const parts = mauCardParts(card);
    const rest = hand.filter((c) => c !== card);
    let score = mauCardValue(card) * 0.6 + gameRandom(9); // Streuung
    score += rest.filter((c) => mauCardParts(c).suit === parts.suit).length * 3;
    if (parts.rank === '7') score += 14;
    if (parts.rank === '8') score += 10;
    if (parts.rank === 'ass') score += 12;
    if (parts.rank === 'bube') score += hand.length <= 2 ? 22 : -18; // Bube aufsparen
    if (hand.length === 2) score += 25; // auf eine Karte runter: Mau!
    if (nextCount === 1 && ['7', '8', 'ass'].includes(parts.rank)) score += 16;
    if (score > bestScore) { bestScore = score; best = card; }
  }
  return { action: 'play_card', body: playBody(best) };
}

// Domino-Bot (nur eigene Hand + offene Kette/Enden, kein Hellsehen
// in fremde Haende oder den Stapel): normal wirft schwere Steine
// ab, haelt sich Anschlussmoeglichkeiten offen (Steine der eigenen
// Resthand, die an die neuen Enden passen), mag Pasche und gleiche
// Enden zum Blockieren, mit Zufalls-Streuung - nicht ueberstark.
// leicht legt zufaellig legal. Ohne passenden Stein: ziehen, bis
// einer passt oder der Stapel leer ist, dann passen.
function dominoBotMove(st, idx, strength) {
  const me = st.players[idx];
  const hand = st.hands[me.seat] || [];
  const legal = dominoLegalMoves(st, me.seat);
  if (!legal.length) {
    return st.boneyard.length
      ? { action: 'draw_tile', body: {} } : { action: 'pass', body: {} };
  }
  if (strength === 'leicht') {
    const m = legal[gameRandom(legal.length)];
    return { action: 'play_tile', body: { tile: m.tile, end: m.end } };
  }
  let best = legal[0], bestScore = -Infinity;
  for (const m of legal) {
    const rest = hand.filter((t) => t !== m.tile);
    let score = m.value * 2 + gameRandom(7); // schwere Steine abwerfen + Streuung
    if (!rest.length) score += 100; // letzter Stein: Sieg nehmen
    if (m.is_double) score += 4; // Pasch loswerden, er passt nur an eine Zahl
    // Anschluss offen halten: eigene Reststeine an den neuen Enden.
    for (const t of rest) {
      const p = dominoTileParts(t);
      if (p.a === m.new_left_end || p.b === m.new_left_end) score += 3;
      if (p.a === m.new_right_end || p.b === m.new_right_end) score += 3;
    }
    if (m.new_left_end === m.new_right_end) score += 3; // gleiche Enden blockieren
    // Wenig Restpunkte behalten, falls es blockiert.
    score -= dominoHandPoints(rest) * 0.15;
    if (score > bestScore) { bestScore = score; best = m; }
  }
  return { action: 'play_tile', body: { tile: best.tile, end: best.end } };
}

// Memory-Bot (nur oeffentlich aufgedeckte Karten aus memory_seen
// plus die gerade offene Karte, KEIN Blick in memory_cards):
// normal merkt sich die letzten ~10 gesehenen Kartenpositionen
// und erinnert sich altersabhaengig immer seltener (frisch
// gesehen fast sicher, lange her oft vergessen) - wie ein
// normaler Spieler, nicht perfekt. leicht: kleinere Kapazitaet,
// mehr Vergessen. Unbekannte Karten werden zum Erkunden
// bevorzugt, gelegentlich wird eine gesehene Karte erneut
// probiert (menschlicher Fehler).
function memoryBotMove(st, idx, strength) {
  const legal = memoryLegalCards(st);
  if (!legal.length) return null;
  const cfg = MEMORY.bot_memory[strength] || MEMORY.bot_memory.normal;
  const pick = (list) => list[gameRandom(list.length)];
  // Gedaechtnis-Fenster: letzte cfg.capacity gesehene Positionen.
  const seen = [...(st.memory_seen || [])]
    .sort((a, b) => (b.at || 0) - (a.at || 0))
    .slice(0, cfg.capacity);
  const seenByIndex = new Map(seen.map((e) => [e.index, e]));
  const recallChance = (entry) => {
    const age = Math.max(0, (st.move_count || 0) - (entry.at || 0));
    const floor = strength === 'leicht' ? 20 : 35;
    return Math.max(floor, cfg.recall - age * (strength === 'leicht' ? 4 : 3));
  };
  const remembers = (entry) => gameRandom(100) < recallChance(entry);
  const explore = () => {
    const unknown = legal.filter((i) => !seenByIndex.has(i));
    // Meist eine neue Karte erkunden, manchmal eine gesehene
    // erneut probieren (vergessen, dass sie nicht passt).
    if (unknown.length && gameRandom(100) >= (strength === 'leicht' ? 30 : 15)) {
      return pick(unknown);
    }
    return pick(legal);
  };
  let index = null;
  if (st.flipped.length === 1) {
    // Zweite Karte: Partner der offenen Karte aus dem Gedaechtnis?
    const open = st.flipped[0];
    // Offenes Symbol aus dem oeffentlichen Gedaechtnis-Protokoll,
    // nicht aus dem geheimen Deck.
    const openSymbol = (st.memory_seen || [])
      .find((e) => e.index === open)?.symbol ?? null;
    const mate = seen.find((e) => e.index !== open
      && e.symbol === openSymbol && legal.includes(e.index));
    index = mate && remembers(mate) ? mate.index : explore();
  } else {
    // Erste Karte: bekanntes Paar aus dem Gedaechtnis?
    const bySymbol = new Map();
    for (const e of seen) {
      if (!legal.includes(e.index)) continue;
      if (!bySymbol.has(e.symbol)) bySymbol.set(e.symbol, []);
      bySymbol.get(e.symbol).push(e);
    }
    const knownPairs = [...bySymbol.values()].filter((list) => list.length >= 2);
    if (knownPairs.length) {
      const pair = pick(knownPairs);
      const older = pair.reduce((a, b) => ((a.at || 0) <= (b.at || 0) ? a : b));
      if (remembers(older)) index = pick(pair).index;
    }
    if (index === null) index = explore();
  }
  return { action: 'flip_card',
    body: { index, card_index: index, position: index, cell: index } };
}

// ---------- Bot Tim/Lisa: Standard normal = normaler Spieler ----------
// Nur oeffentliche Figuren-Positionen. normal bevorzugt sinnvoll
// Rauskommen/Schlagen/Ziel und weicht Gefahr aus, aber mit Zufalls-
// Anteil (nicht ueberstark/perfekt); leicht zieht zufaellig erlaubt.
export function botMove(st, seat, strength = 'normal') {
  strength = normalizeStrength(strength);
  st = normalizeState(st); // Snapshot 70: kaputter State wirft nie
  if (isLiveGameContext(st)) return null; // 112: Live keine Bots
  if (!isActive(st) || st.game_over) return null;
  if (st.phase === 'waiting' || st.phase === 'lobby') return null; // Snapshot 71: keine Bot-Zuege in der Lobby
  const idx = st.players.findIndex((p) => p.seat === seatKey(seat));
  if (isQuiz(st)) {
    // Gleichzeitig antworten: Bot antwortet nach seiner Denkzeit
    // (Plan geheim), oder wenn alle Menschen fertig sind.
    if (idx < 0 || st.players[idx].left || !st.players[idx].is_ai) return null;
    if (st.players.length < 2 || st.players.length > 4
      || st.phase !== 'question' || !st.quiz_secret
      || st.quiz_answers?.[st.players[idx].seat]) return null;
    const now = Date.now();
    if (now > (st.deadline_at || 0)) return null; // Snapshot 68: tick loest auf, Bot antwortet nicht zu spaet
    quizEnsureBotPlans(st, strength, now);
    const plan = st.quiz_bot_plan?.[st.players[idx].seat];
    if (!plan || plan.due_at > st.deadline_at) return null;
    const quizHumans = quizActive(st).filter((pl) => !pl.is_ai);
    const humansDone = quizHumans.length > 0
      && quizHumans.every((pl) => st.quiz_answers?.[pl.seat]); // Snapshot 72
    if (plan.due_at > now && !humansDone) return null; // noch denken
    return { action: 'answer', body: { choice: plan.choice } };
  }
  if (idx < 0 || st.turn !== idx || st.players[idx].left || !st.players[idx].is_ai) return null; // Snapshot 68: Bot-Zug nur fuer Bot-Sitze
  const me = st.players[idx];
  if (isMemory(st)) {
    if (st.players.length < 2 || st.players.length > 4
      || !memoryDeckValid(st.memory_cards)) return null;
    return memoryBotMove(st, idx, strength);
  }
  if (isDomino(st)) {
    if (st.players.length < 2 || st.players.length > 4
      || !st.players.some((p) => st.hands[p.seat].length > 0)) return null;
    return dominoBotMove(st, idx, strength);
  }
  if (isMau(st)) {
    if (st.players.length < 2 || st.players.length > 4 || !st.discard_pile.length) return null;
    return mauBotMove(st, idx, strength);
  }
  if (isKniffel(st)) {
    if (st.players.length < 2 || st.players.length > 4) return null;
    if (st.roll_number < 1) return { action: 'roll', body: {} };
    const score = () => {
      const category = kniffelBotCategory(st, idx, strength);
      return category ? { action: 'score', body: { category } } : null;
    };
    if (st.rolls_left <= 0) return score();
    if (strength === 'leicht') {
      if (st.roll_number >= 2) return score(); // zufaellig eintragen
      const desired = st.dice.map((d) => d >= 4);
      return desired.some((h, i) => h !== st.held[i])
        ? { action: 'hold', body: { held: desired } } : { action: 'roll', body: {} };
    }
    const desired = kniffelBotHold(st, idx);
    if (!desired || desired.every(Boolean)) return score(); // starker Wurf: eintragen
    return desired.some((h, i) => h !== st.held[i])
      ? { action: 'hold', body: { held: desired } } : { action: 'roll', body: {} };
  }
  if (isTtt(st)) {
    if (st.players.length !== 2) return null;
    const f = tttBotCell(st, idx, strength);
    return f === null ? null : { action: 'place', body: { row: f.row, column: f.column, cell: f.cell } };
  }
  if (isVier(st)) {
    if (st.players.length !== 2) return null;
    const column = vierBotColumn(st, idx, strength);
    return column === null ? null : { action: 'drop', body: { column } };
  }
  if (st.players.length < 2 || st.players.length > 4) return null; // Ludo 2-4
  if (ludoAnimationPending(st)) return null; // Snapshot 107: sequenziell
  if (ludoTurnExpired(st)) return null; // Snapshot 106: System-Timeout statt Bot-Wahl
  if (st.phase === 'roll') return { action: 'roll', body: {} };
  const movable = st.dice ? ludoMovable(st, idx, st.dice) : [];
  if (!movable.length) return null;
  return { action: 'move',
    body: { token: ludoChooseToken(st, idx, movable, strength) } };
}

// Snapshot 106: Figurenwahl (Bot + System-Timeout teilen sie).
// normal bevorzugt sinnvoll Rauskommen/Schlagen/Ziel und weicht
// Gefahr aus, mit Zufalls-Anteil; leicht zieht zufaellig erlaubt
// (und kann den Pflichtwurf verpassen = Blitz-Strafe wie jeder).
function ludoChooseToken(st, idx, movable, strength = 'normal') {
  if (!movable.length) return null;
  if (strength === 'leicht') return movable[gameRandom(movable.length)];
  // Snapshot 110: Normal-Bot haelt die Werfen-Pflicht immer -
  // vorher konnte ein Ziel-/Safe-Bonus den Wurf-Bonus schlagen
  // (konstruiert 9/200) und der Bot blitzte sich selbst ins
  // Haus. Nur unter Wurf-Figuren waehlen, wenn eine dabei ist
  // (Timeout-Nichtwurf-Liste enthaelt keine: dann unveraendert).
  const captureTokens110 = new Set(
    ludoCaptureMoves(st, idx, st.dice).map((m) => m.token));
  const mustThrow110 = movable.filter((t) => captureTokens110.has(t));
  if (mustThrow110.length) movable = mustThrow110;
  const me = st.players[idx];
  const tokens = st.tokens[me.seat];
  // Snapshot 88 (KI4): Gegangene ziehen nie wieder - ihre Figuren
  // sind keine Gefahr mehr (vorher wich der Bot vor Geistern aus).
  const inDanger = (abs) => !ludoIsSafeField(abs) && st.players.some((p, pi) => pi !== idx && !p.left &&
    (st.tokens[p.seat] || []).some((op) => {
      if (op < 0 || op >= LUDO.track) return false;
      const behind = (abs - ludoAbsolute(pi, op) + LUDO.track) % LUDO.track;
      return behind >= 1 && behind <= 6;
    }));
  let best = movable[0], bestScore = -Infinity;
  for (const t of movable) {
    const from = tokens[t], dest = ludoDest(from, st.dice);
    let score = dest * 0.5 + gameRandom(10); // Fortschritt + menschliche Streuung
    if (from === LUDO.house) score += 45; // rauskommen
    // Snapshot 88 (KI4): Schlagen nach Anzahl + Fortschritt der
    // Opfer werten (Mehrfach-Wurf und fast-im-Ziel-Opfer zaehlen
    // mehr als eine frisch rausgekommene Figur).
    for (const [seatId, ot] of ludoCaptured(st, idx, dest)) {
      score += 45 + Math.min(25, (st.tokens[seatId]?.[ot] || 0) * 0.6);
    }
    if (from < LUDO.goalStart && dest >= LUDO.goalStart) score += 40; // ins Ziel
    else if (from >= LUDO.goalStart) score += 25; // im Ziel vorruecken
    if (dest < LUDO.track && ludoIsSafeField(ludoAbsolute(idx, dest))) score += 18; // Safe-Punkt/Start: schlagfrei
    // Snapshot 88 (KI4): Safe nicht leichtfertig verlassen - eine
    // geschuetzte Figur gibt ihren Schutz nur fuer einen guten
    // Grund auf (Schlagen/Ziel-Boni oben wiegen schwerer).
    if (from >= 0 && from < LUDO.track && ludoIsSafeField(ludoAbsolute(idx, from))
      && dest < LUDO.track && !ludoIsSafeField(ludoAbsolute(idx, dest))) score -= 14;
    if (from >= 0 && from < LUDO.track && inDanger(ludoAbsolute(idx, from))) score += 18; // Gefahr verlassen
    if (dest < LUDO.track && inDanger(ludoAbsolute(idx, dest))) score -= 12; // nicht in Gefahr stellen
    if (score > bestScore) { bestScore = score; best = t; }
  }
  return best;
}

// Snapshot 106: Timeout-Zug zu Ende fuehren (serverautoritativ).
// Wuerfel-Phase: System wuerfelt (inkl. Haus-Versuche) und zieht
// danach selbst - Pflichtwurf wird dann ausgefuehrt. Zieh-Phase
// (Spieler hatte Wuerfel+Wahl): System zieht eine Nicht-Wurf-
// Figur, die Wurf-Figur trifft der Blitz; ist nur der Pflichtwurf
// moeglich, gibt es keinen Figurenzug, nur Blitz + Zugwechsel
// (auch bei 6 kein Extra-Wurf). Jeder Schritt = ein Eintrag.
function ludoTimeoutEntry(st, seat, action, r) {
  const player = st.players.find((p) => p.seat === seat);
  return { seat, name: playerName(player), action,
    is_ai: !!player?.is_ai, is_bot: !!player?.is_ai, // Snapshot 114
    bot_label: botLabel(player),
    auto: true, timeout: true, system: true,
    dice: r.dice ?? st.dice ?? null, value: r.dice ?? st.dice ?? null,
    movable: [...(r.movable || [])],
    token: r.token ?? null, from: r.from ?? null, to: r.to ?? null,
    from_absolute: r.from_absolute ?? null,
    to_absolute: r.to_absolute ?? null, safe: !!r.safe,
    captured: r.captured || 0,
    captured_tokens: (r.captured_tokens || []).map((c) => ({ ...c })),
    mandatory_capture_required: !!r.mandatory_capture_required,
    mandatory_capture_satisfied: !!r.mandatory_capture_satisfied,
    capture_tokens: [...(r.capture_tokens || [])],
    missed_capture_tokens: [...(r.missed_capture_tokens || [])],
    missed_captures: r.missed_captures
      ? JSON.parse(JSON.stringify(r.missed_captures)) : [],
    penalty: r.penalty ? JSON.parse(JSON.stringify(r.penalty)) : null,
    penalty_token: r.penalty_token ?? r.penalty?.token ?? null,
    event: r.event ? JSON.parse(JSON.stringify(r.event)) : null,
    // Snapshot 111: Spruch des System-Schritts.
    spruch: r.spruch ? { ...r.spruch } : null,
    last_spruch: r.spruch ? { ...r.spruch } : null,
    spruch_text: r.spruch?.text ?? null,
    // Snapshot 107: Animations-Sperre des System-Schritts.
    animation: r.animation
      ? JSON.parse(JSON.stringify(r.animation)) : null,
    animation_queue: r.animation_queue
      ? JSON.parse(JSON.stringify(r.animation_queue))
      : JSON.parse(JSON.stringify(st.animation_queue || [])), // 113
    animation_pending: !!r.animation_pending,
    animation_until: r.animation_until ?? null,
    animation_kind: r.animation_kind ?? null,
    entered_goal: !!r.entered_goal, in_goal: !!r.in_goal,
    // Snapshot 117: vollstaendiger Tanz-Zustand (s. Kopf), aus
    // dem Schritt-Ergebnis oder frisch aus den Positionen.
    ...JSON.parse(JSON.stringify(
      r.dancing_tokens ? { goal_tokens: r.goal_tokens || [],
        dancing_tokens: r.dancing_tokens,
        dance_pending_tokens: r.dance_pending_tokens || [],
        goal_tokens_by_seat: r.goal_tokens_by_seat || {},
        dancing_by_seat: r.dancing_by_seat || {},
        goal_counts: r.goal_counts || {},
        goal_complete_seats: r.goal_complete_seats || [],
        goal_dance: r.goal_dance || null }
        : ludoGoalDanceState(st))),
    last_move: r.last_move
      ? JSON.parse(JSON.stringify(r.last_move)) : null };
}
function ludoTimeoutPenaltyOnly(st, idx, captureMoves) {
  const me = st.players[idx];
  const penaltyMove = ludoPenaltyMove(captureMoves);
  st.tokens[me.seat][penaltyMove.token] = LUDO.house;
  const penalty = { type: 'lightning_self_throw', kind: 'selfThrow',
    reason: 'timeout_mandatory_capture_missed',
    seat: me.seat, token: penaltyMove.token,
    from: penaltyMove.from, to: LUDO.house,
    from_absolute: penaltyMove.from_absolute, to_absolute: null,
    missed_to: penaltyMove.to,
    missed_to_absolute: penaltyMove.to_absolute,
    missed_captures: ludoMissedCaptures(captureMoves),
    effects: ['lightning', 'selfThrow', 'screenShatter', 'buttKick'] };
  st.move_count = (Number.isInteger(st.move_count) ? st.move_count : 0) + 1;
  const spruch = ludoSetSpruch(st, 'lightning', me.seat); // 111
  const event = ludoThrowEvent({ seat: me.seat, token: penalty.token,
    moveToken: null, from: penalty.from, to: LUDO.house,
    fromAbsolute: penalty.from_absolute, penalty,
    auto: true, timeout: true, spruch, moveCount: st.move_count });
  st.last_move = { seat: me.seat, token: penalty.token, move_token: null,
    from: penalty.from, to: LUDO.house,
    from_absolute: penalty.from_absolute, to_absolute: null,
    dice: st.dice, safe: false, captured: 0, captured_tokens: [],
    auto: true, timeout: true, system: true,
    mandatory_capture_required: true,
    mandatory_capture_satisfied: false,
    capture_tokens: captureMoves.map((m) => m.token),
    missed_capture_tokens: captureMoves.map((m) => m.token),
    missed_capture_moves: captureMoves,
    missed_captures: ludoMissedCaptures(captureMoves),
    penalty, penalty_token: penalty.token, event, spruch }; // 111
  st.phase = 'roll'; st.movable = []; st.roll_tries = 0;
  nextTurn(st); // kein Extra-Wurf bei 6: Strafe beendet den Zug
  // Snapshot 107: Blitz-Animation erst fertig, dann naechster Zug
  // (Fenster startet am Animationsende).
  const animation = ludoSetAnimation(st, { kind: 'penalty',
    seat: me.seat, nextSeat: st.players[st.turn]?.seat ?? null,
    startsTurn: true,
    durationMs: ludoAnimationDuration('penalty') });
  st.last_move.animation = ludoStoredAnimation(animation); // 108
  ludoSetTurnDeadline(st);
  st.message = `⚡ Blitz! Figur von ${playerName(me)} geht ins Haus. ${playerName(st.players[st.turn])} ist am Zug`
    + (spruch ? ` „${spruch.text}“` : ''); // Snapshot 111
  const copy = JSON.parse(JSON.stringify(st.last_move));
  return { ok: true, seat: me.seat, token: penalty.token,
    from: penalty.from, to: LUDO.house,
    from_absolute: penalty.from_absolute, to_absolute: null,
    safe: false, captured: 0, captured_tokens: [], dice: st.dice,
    mandatory_capture_required: true,
    mandatory_capture_satisfied: false,
    capture_tokens: copy.capture_tokens,
    missed_capture_tokens: copy.missed_capture_tokens,
    missed_captures: copy.missed_captures,
    penalty: copy.penalty, penalty_token: penalty.token,
    event: copy.event, last_move: copy,
    spruch, last_spruch: spruch, spruch_text: spruch?.text ?? null,
    ...ludoSyncGoalDance(st), // Snapshot 109: s. oben
    ...ludoDeadlineView(st) }; // Snapshot 107: inkl. Animation
}
function ludoTimeoutAdvance(st, awards, maxSteps = 1,
  strength = 'normal') {
  // Snapshot 107: maxSteps=1 im Betrieb - nach jedem System-
  // Schritt laeuft erst seine Animation (ludoTurnExpired ist
  // waehrenddessen false), der naechste Tick/Poll macht weiter.
  const moves = [];
  while (moves.length < maxSteps && ludoTurnExpired(st)) {
    const idx = st.turn, seat = st.players[idx].seat;
    if (st.phase === 'roll') {
      const r = gamePlayInner(st, seat, false, 'roll', {}, awards,
        { auto: true, timeout: true, system: true });
      if (!r || r.error) break;
      moves.push(ludoTimeoutEntry(st, seat, 'roll', r));
      continue; // Deadline laeuft weiter oder ist neu (Extra/Wechsel)
    }
    if (st.phase !== 'move') break;
    const movable = ludoMovable(st, idx, st.dice);
    if (!movable.length) break;
    const captureMoves = ludoCaptureMoves(st, idx, st.dice);
    const captureTokens = new Set(captureMoves.map((m) => m.token));
    let token = null;
    if (captureMoves.length && st.turn_system_rolled) {
      // System hat gewuerfelt: Pflichtwurf selbst ausfuehren.
      token = ludoChooseToken(st, idx,
        captureMoves.map((m) => m.token), strength);
    } else if (captureMoves.length) {
      const nonCapture = movable.filter((t) => !captureTokens.has(t));
      if (!nonCapture.length) {
        const r = ludoTimeoutPenaltyOnly(st, idx, captureMoves);
        moves.push(ludoTimeoutEntry(st, seat, 'timeout', r));
        break;
      }
      token = ludoChooseToken(st, idx, nonCapture, strength);
    } else {
      token = ludoChooseToken(st, idx, movable, strength);
    }
    const r = gamePlayInner(st, seat, false, 'move', { token }, awards,
      { auto: true, timeout: true, system: true });
    if (!r || r.error) break;
    moves.push(ludoTimeoutEntry(st, seat, 'move', r));
    break; // Zug beendet (Extra/Wechsel = neues Fenster) oder Ende
  }
  const last = moves[moves.length - 1] || null;
  return { moves, changed: moves.length > 0,
    status: st.game_over ? 'ended' : null,
    // Snapshot 113: System-Schritt-Infos auch top-level.
    dice: last?.dice ?? null, value: last?.value ?? null,
    movable: last ? [...(last.movable || [])] : [],
    captured: last?.captured ?? 0,
    captured_tokens: last
      ? (last.captured_tokens || []).map((c) => ({ ...c })) : [],
    penalty_token: last?.penalty_token ?? null,
    animation: last?.animation
      ? JSON.parse(JSON.stringify(last.animation)) : null,
    event: last?.event ?? null, penalty: last?.penalty ?? null,
    spruch: last?.spruch ?? null, // Snapshot 111
    last_spruch: st.last_spruch ? { ...st.last_spruch } : null,
    spruch_text: last?.spruch?.text ?? null,
    ...ludoGoalDanceState(st) }; // Snapshot 117: s. Kopf
}

// Bots ziehen selbst, sobald sie am Zug sind - nur im Spiele-Raum
// ohne Stream. Live nutzt dieselbe Engine, aber nur mit echten
// Host/Gast-Sitzen und ohne runBots (Snapshot 112: bei Live-Marker
// macht runBots hoechstens den Mensch-System-Timeout, nie Bot-Zuege).
// Stoppt am menschlichen Zug.
export function runBots(st, strength = 'normal', maxMoves = 60) {
  // Snapshot 106: Roh-Deadline merken - wird sie erst hier fuer ein
  // Altspiel gesetzt, braucht der Poll einen Eintrag zum Speichern
  // (sonst setzt jeder Poll das Fenster neu, Timeout feuert nie).
  let rawDeadline = null, rawDeadlineSeat = null;
  try {
    rawDeadline = st?.turn_deadline_at ?? null;
    rawDeadlineSeat = st?.turn_deadline_seat ?? null;
  } catch { /* normalizeState meldet ehrlich leer */ }
  st = normalizeState(st); // Snapshot 70: kaputter State wirft nie
  strength = normalizeStrength(strength);
  const moves = [], awards = [];
  if (!isActive(st) || st.game_over) {
    // Snapshot 68 (KI4): pending Award auch hier genau einmal raus.
    if (st.game_over) takePendingAwards(st, awards);
    return { moves, awards, status: st.game_over ? 'ended' : null };
  }
  // Snapshot 70 (KI4): Kappe vor dem Quiz-Zweig - maxMoves=0
  // darf auch im Quiz nichts bewegen (vorher lief die ganze
  // Bot-Partie trotz Kappe 0 durch).
  // Snapshot 93 (KI4): Kaputte Kappe ('1'/true/null/NaN) wurde
  // still zu 60 - Bots zogen weit ueber die verlangte Kappe.
  // Wie quizAdvance-Budget: nur echte Zahl zaehlt, Infinity
  // wird hart auf 500 gekappt (Snapshot 69), sonst 0 Zuege.
  // Snapshot 118: Kappe auch vor dem Live-Zweig - Kappe 0/
  // kaputt fuehrte dort trotzdem den System-Timeout aus.
  const cap = maxMoves === Infinity ? 500
    : (Number.isFinite(maxMoves)
      ? Math.max(0, Math.min(500, Math.floor(maxMoves))) : 0);
  if (cap === 0) return { moves, awards, status: null };
  if (isLiveGameContext(st)) { // 112: Live nur Host+Gaeste, keine Bots
    if (isLudo(st) && ludoTurnExpired(st)) {
      const out = ludoTimeoutAdvance(st, awards, 1, strength);
      moves.push(...out.moves);
    }
    // 142: Live-Quiz laeuft serverseitig weiter (Deadline =
    // Aufloesung, Reveal vorbei = naechste Frage), aber nie mit
    // Bot-Antwort: traegt der Zustand doch einen KI-Sitz, bleibt
    // er ehrlich stehen statt fuer ihn zu antworten.
    if (isQuiz(st) && !st.players.some((p) => p.is_ai && !p.left)) {
      const out = quizAdvance(st, Date.now(), strength, awards, cap);
      moves.push(...out.moves);
      if (out.changed && !moves.length) {
        moves.push({ seat: null, name: null, action: 'tick',
          phase: st.phase, round: st.round });
      }
    }
    return { moves, awards, status: st.game_over ? 'ended' : null };
  }
  if (st.phase === 'waiting' || st.phase === 'lobby') {
    return { moves, awards, status: null }; // Snapshot 71: Lobby bleibt Lobby
  }
  if (isQuiz(st)) {
    // Bots antworten gleichzeitig nach Denkzeit; tick loest auch
    // Timeout/Aufloesung/naechste Frage aus. Jede Zustandsaenderung
    // bekommt einen Move-Eintrag, damit tickOnly sie speichert.
    const out = quizAdvance(st, Date.now(), strength, awards, cap);
    moves.push(...out.moves);
    if (out.changed && !moves.length) {
      moves.push({ seat: null, name: null, action: 'tick',
        phase: st.phase, round: st.round });
    }
    return { moves, awards, status: st.game_over ? 'ended' : null };
  }
  let status = null;
  if (isLudo(st) && st.players.length >= 2 && st.players.length <= 4
    && st.turn_deadline_at && !ludoTurnExpired(st)
    && (rawDeadline !== st.turn_deadline_at
      || rawDeadlineSeat !== st.turn_deadline_seat)
    && !st.players[st.turn]?.is_ai) {
    moves.push({ seat: st.players[st.turn]?.seat ?? null,
      name: playerName(st.players[st.turn]), action: 'tick',
      is_ai: false, is_bot: false, bot_label: null, // 118
      deadline_initialized: true, timeout: false,
      turn_started_at: st.turn_started_at,
      turn_deadline_at: st.turn_deadline_at,
      deadline_at: st.turn_deadline_at });
  }
  // Kappe s. oben (Snapshot 69: Infinity/riesig hart begrenzen).
  for (let step = moves.length; step < cap && !status; step++) {
    // Snapshot 106: Abgelaufene Mensch-Deadline zuerst - System
    // wuerfelt/zieht den Zug zu Ende (auch Mensch-Sitz), danach
    // ziehen Bots normal weiter. Jeder Schritt zaehlt zur Kappe.
    if (isLudo(st) && ludoTurnExpired(st)) {
      const out = ludoTimeoutAdvance(st, awards, 1, strength);
      if (!out.moves.length) break;
      moves.push(...out.moves);
      if (out.status === 'ended' || st.game_over) status = 'ended';
      break; // Snapshot 107: erst Animation, dann naechster Poll
    }
    if (isLudo(st) && ludoAnimationPending(st)) break; // 107
    const current = st.players[st.turn];
    if (!current?.is_ai || current.left) break;
    const move = botMove(st, current.seat, strength);
    if (!move) break;
    const r = gamePlay(st, current.seat, false, move.action, move.body, awards);
    if (r?.error) break;
    moves.push({ seat: current.seat, name: playerName(current), action: move.action,
      is_ai: true, is_bot: true, bot_label: botLabel(current), // Snapshot 114
      ...(isMau(st) && move.action === 'play_card' && move.body?.card ? { card: move.body.card } : {}), // 153: Ziehen/Passen nie mit Karte
      ...(isDomino(st) && move.action === 'play_tile' && move.body?.tile
        ? { tile: move.body.tile, end: move.body.end } : {}),
      // Memory: aufgedeckte Karte ist oeffentlich (Index + Symbol),
      // damit das Frontend Bot-Zuege sichtbar nachspielen kann.
      ...(isMemory(st) && move.action === 'flip_card'
        ? { index: move.body.index, card_index: move.body.index,
            symbol: r.symbol ?? null, matched: !!r.matched,
            pair: r.pair ?? null } : {}),
      // Mensch: Wurf + Zug + geworfene Figuren fuer die Animation
      // (Snapshot 88: dice fehlte im Bot-Wurf-Eintrag komplett).
      ...(isLudo(st) && move.action === 'roll'
        ? { dice: r.dice ?? null, value: r.dice ?? null,
            movable: [...(r.movable || [])],
            must_capture: !!r.must_capture,
            capture_tokens: [...(r.capture_tokens || [])],
            spruch: r.spruch ? { ...r.spruch } : null, // 111
            spruch_text: r.spruch?.text ?? null,
            animation: r.animation ?? null,
            animation_queue: r.animation_queue ?? [], // 113
            animation_pending: !!r.animation_pending,
            animation_until: r.animation_until ?? null,
            turn_deadline_at: r.turn_deadline_at ?? null,
            // Snapshot 117: Tanz-Zustand auch im Bot-Wurf.
            goal_tokens: r.goal_tokens
              ? JSON.parse(JSON.stringify(r.goal_tokens)) : [],
            dancing_tokens: r.dancing_tokens
              ? JSON.parse(JSON.stringify(r.dancing_tokens)) : [],
            dance_pending_tokens: r.dance_pending_tokens
              ? JSON.parse(JSON.stringify(r.dance_pending_tokens)) : [],
            goal_tokens_by_seat: r.goal_tokens_by_seat
              ? JSON.parse(JSON.stringify(r.goal_tokens_by_seat)) : {},
            dancing_by_seat: r.dancing_by_seat
              ? JSON.parse(JSON.stringify(r.dancing_by_seat)) : {},
            goal_counts: r.goal_counts
              ? JSON.parse(JSON.stringify(r.goal_counts)) : {},
            goal_complete_seats: r.goal_complete_seats
              ? [...r.goal_complete_seats] : [],
            goal_dance: r.goal_dance
              ? JSON.parse(JSON.stringify(r.goal_dance)) : null } : {}),
      ...(isLudo(st) && move.action === 'move'
        ? { token: r.token, from: r.from, to: r.to, dice: st.dice ?? null,
            from_absolute: r.from_absolute, to_absolute: r.to_absolute,
            safe: !!r.safe, captured: r.captured || 0,
            captured_tokens: (r.captured_tokens || []).map((c) => ({ ...c })),
            auto: false, timeout: false, system: false,
            mandatory_capture_required: !!r.mandatory_capture_required,
            mandatory_capture_satisfied: !!r.mandatory_capture_satisfied,
            capture_tokens: [...(r.capture_tokens || [])],
            missed_capture_tokens: [...(r.missed_capture_tokens || [])],
            missed_captures: r.missed_captures
              ? JSON.parse(JSON.stringify(r.missed_captures)) : [],
            penalty: r.penalty
              ? JSON.parse(JSON.stringify(r.penalty)) : null,
            penalty_token: r.penalty_token ?? null,
            event: r.event ? JSON.parse(JSON.stringify(r.event)) : null,
            spruch: r.spruch ? { ...r.spruch } : null, // 111
            spruch_text: r.spruch?.text ?? null,
            animation: r.animation
              ? JSON.parse(JSON.stringify(r.animation)) : null,
            animation_queue: r.animation_queue
              ? JSON.parse(JSON.stringify(r.animation_queue)) : [], // 113
            animation_pending: !!r.animation_pending,
            animation_until: r.animation_until ?? null,
            entered_goal: !!r.entered_goal, in_goal: !!r.in_goal,
            goal_dance: r.goal_dance
              ? JSON.parse(JSON.stringify(r.goal_dance)) : null,
            goal_tokens: r.goal_tokens
              ? JSON.parse(JSON.stringify(r.goal_tokens)) : [],
            // Snapshot 117: vollstaendiger Tanz-Zustand (s. Kopf).
            dancing_tokens: r.dancing_tokens
              ? JSON.parse(JSON.stringify(r.dancing_tokens)) : [],
            dance_pending_tokens: r.dance_pending_tokens
              ? JSON.parse(JSON.stringify(r.dance_pending_tokens)) : [],
            goal_tokens_by_seat: r.goal_tokens_by_seat
              ? JSON.parse(JSON.stringify(r.goal_tokens_by_seat)) : {},
            dancing_by_seat: r.dancing_by_seat
              ? JSON.parse(JSON.stringify(r.dancing_by_seat)) : {},
            goal_counts: r.goal_counts
              ? JSON.parse(JSON.stringify(r.goal_counts)) : {},
            goal_complete_seats: r.goal_complete_seats
              ? [...r.goal_complete_seats] : [],
            last_move: r.last_move
              ? JSON.parse(JSON.stringify(r.last_move)) : null } : {}) });
    if (r.status === 'ended' || st.game_over) status = 'ended';
    // Snapshot 107: Mensch-Bots ziehen sequenziell - ein Schritt
    // je Poll, naechster erst nach der Animation (kein zeitgleich,
    // auch nicht Bot gegen Bot / Extra-Wurf bei 6).
    if (isLudo(st)) break;
  }
  return { moves, awards: sanitizeGameAwards(awards), status };
}

// Spieler uebernimmt Bot-Platz (oder Bot einen Menschen-Platz): Nur die
// Identitaet am Sitz wechselt, Figuren/Punkte/Zug/Wuerfel bleiben.
export function takeoverSeat(st, seat, user) {
  st = normalizeState(st); // Snapshot 70: kaputter State wirft nie
  // Snapshot 124 (KI4): Live nur Host+Gaeste, keine Bots - als
  // einziger Bot-Weg verweigerte takeoverSeat den Live-Kontext
  // nicht (seatToBot/botMove/runBots taten es schon). Ein Bot-
  // Platz im Live-Zustand ist kein Gast-Platz zum Uebernehmen.
  if (isLiveGameContext(st)) return null;
  // Snapshot 68 (KI4): ohne gueltigen User nichts mutieren
  // (vorher warf user.id erst NACH is_ai=false). Snapshot 93:
  // ID nur positiv-ganzzahlig (0/-1/1.5/NaN/Infinity/Riesen-
  // String erzeugten einen Mensch-Sitz ohne gueltige ID),
  // werfende Getter mutieren nichts und werfen nicht.
  let userId = null, username = null, displayName = null, isTestBot = false;
  try {
    if (!user || typeof user !== 'object') return null;
    // Snapshot 96 (KI4): Wie gamePlayer beide Formen lesen -
    // Session-User hat id, DB-Zeile user_id; nur id zu lesen
    // machte den Bot-Platz mit user_id still nicht uebernehmbar.
    // Widerspruechliche IDs (id != user_id) sind keine Identitaet.
    const byId = validUserId(user.id);
    const byUserId = validUserId(user.user_id);
    if (byId != null && byUserId != null
      && String(byId) !== String(byUserId)) return null;
    userId = byId ?? byUserId;
    isTestBot = testBotFlag(user.is_test_bot); // Snapshot 104
    // Snapshot 125 (KI9): s. cleanHumanName (Bot-Label-Spoof).
    username = cleanHumanName(cleanPlayerName(user.username),
      isTestBot);
    displayName = cleanHumanName(cleanPlayerName(user.display_name),
      isTestBot)
      || cleanHumanName(cleanPlayerName(user.name), isTestBot);
  } catch { return null; }
  if (userId == null) return null;
  if (!isActive(st) || st.game_over) return null;
  // Snapshot 95 (KI4): Nur fehlender Sitz (null/undefined/'')
  // heisst "irgendein Bot-Platz"; Muell-Sitz ({}/[]/true) nahm
  // sonst still den ersten Bot (seatKey null = Fallback).
  const key = seatKey(seat);
  if (seat != null && seat !== '' && !key) return null;
  const target = key
    ? st.players.find((x) => x.seat === key)
    : st.players.find((x) => x.is_ai && !x.left);
  if (!target || !target.is_ai || target.left) return null;
  // Snapshot 69 (KI4): user_id 5 und '5' sind derselbe Mensch.
  if (st.players.some((x) => !x.is_ai && x.user_id != null
    && String(x.user_id) === String(userId))) return null;
  const replaced = target.display_name;
  // Snapshot 98: Idempotenz-Marker gehoert zum vorigen Besitzer.
  if (st.last_move_ids) delete st.last_move_ids[target.seat];
  if (isQuiz(st) && st.quiz_bot_plan) delete st.quiz_bot_plan[target.seat];
  target.is_ai = false;
  target.is_bot = false; // Snapshot 114
  target.is_test_bot = isTestBot;
  target.user_id = userId;
  target.username = username;
  target.display_name = displayName || target.username || 'Spieler';
  delete target.left;
  // Snapshot 125 (KI9): Heisst der neue Mensch wie ein Bot
  // ("Bot Lisa"), weicht der gleichnamige Bot sofort aus statt
  // erst beim naechsten Normalize (Duplikat im gespeicherten
  // Zustand, Uebernahme-Ziel unklar).
  {
    const canon = canonicalBotName(target.display_name)
      || canonicalBotName(target.username);
    if (canon) {
      const used = new Set(st.players.map((x) => x.display_name));
      used.add(canon);
      for (const x of st.players) {
        if (x.is_ai && canonicalBotName(x.display_name) === canon) {
          x.display_name = BOT_NAMES.find((n) => !used.has(n))
            || x.display_name;
          used.add(x.display_name);
        }
      }
    }
  }
  // Snapshot 106: Neuer Besitzer am Zug bekommt sein 10-s-Fenster.
  if (isLudo(st) && st.players[st.turn]?.seat === target.seat
    && st.phase !== 'waiting' && st.phase !== 'lobby') {
    ludoSetTurnDeadline(st);
  }
  if (isLudo(st) || isKniffel(st)) normalizeLastRolls(st); // Wuerfel-Name = neuer Spieler
  st.message = `${target.display_name} hat den Platz von ${replaced} übernommen`;
  return { seat: target.seat, replaced_bot: replaced,
    replaced_bot_label: `🤖 ${replaced} (KI)`, // Snapshot 118
    is_ai: false, is_bot: false, bot_label: null };
}
export function seatToBot(st, seat) {
  st = normalizeState(st); // Snapshot 70: kaputter State wirft nie
  if (isLiveGameContext(st)) return null; // 112: Live keine Bots
  if (!isActive(st) || st.game_over) return null;
  const target = st.players.find((x) => x.seat === seatKey(seat));
  // Snapshot 71 (KI4): Gegangenen Sitz nicht als Bot wiederbeleben
  // (takeoverSeat lehnt left-Ziele ebenso ab); Bot uebernimmt nur
  // den Platz eines noch sitzenden Menschen (Leave/Zuschauer).
  if (!target || target.is_ai || target.left) return null;
  // Snapshot 105 (KI4): Name auch gegen Menschen-Sitze frei
  // waehlen (Mensch "Bot Tim" + neuer KI Bot Tim = doppelt).
  // Snapshot 125 (KI9): "bot tim"/Username-Spoofs sind belegt.
  const used = new Set();
  for (const x of st.players) {
    if (x.display_name) used.add(x.display_name);
    const canon = canonicalBotName(x.display_name)
      || canonicalBotName(x.username);
    if (canon) used.add(canon);
  }
  const botName = BOT_NAMES.find((n) => !used.has(n)) || 'Bot Tim';
  const replaced = target.display_name || target.username;
  if (st.last_move_ids) delete st.last_move_ids[target.seat]; // Snapshot 98
  if (isQuiz(st) && st.quiz_bot_plan) delete st.quiz_bot_plan[target.seat];
  target.is_ai = true;
  target.is_bot = true; // Snapshot 114
  target.is_test_bot = false; // Snapshot 104: KI-Fueller ist kein Test-Konto
  target.user_id = null;
  target.username = null;
  target.display_name = botName;
  delete target.left;
  if (isLudo(st) && st.players[st.turn]?.seat === target.seat
    && st.phase !== 'waiting' && st.phase !== 'lobby') {
    ludoSetTurnDeadline(st); // Snapshot 106: s. takeoverSeat
  }
  if (isLudo(st) || isKniffel(st)) normalizeLastRolls(st); // Wuerfel-Name = Bot
  st.message = `${botName} (KI) spielt für ${replaced} weiter`;
  return { seat: target.seat, bot_name: botName,
    is_ai: true, is_bot: true, // Snapshot 118
    bot_label: `🤖 ${botName} (KI)` };
}

// ---------- Spiele-Chat-Voice (Snapshot 89, KI4) ----------
// Zusaetzlich zum Text-Chat in Spielraeumen (Hats-Wahl: Text ODER
// Voice, kein Voice-only wie im Dating). Vertrag:
//   POST   /api/games/<roomId>/voice
//          {audio_base64,mime,duration_ms,client_msg_id}
//          -> 201 {ok,duplicate:false,voice_message} bzw. 200
//             duplicate:true bei Retry mit gleicher client_msg_id
//   GET    /api/games/<roomId>/voice?after_id=&before_id=&limit=
//          -> {ok,room_id,voice_messages:[...ohne Audiodaten...],
//              has_more}  (audio_url=/api/games/voice/<id>/audio)
//   GET    /api/games/voice/<id>/audio -> Audiodaten, nur aktuelle
//          Raum-Mitglieder (Spieler/Zuschauer) des Raums
//   DELETE /api/games/voice/<id> -> nur eigene, idempotent,
//          Audiodaten werden echt gewischt (auch nach Verlassen/
//          Raumende/Block, wie Dating-Voice)
// Aliase: game-rooms/<roomId>/voice[...] und
// games/<roomId>/voice/<id>[/audio] werden gleich behandelt,
// audio_url ist immer die kanonische Form oben.
// Integration (Koordinator, fremde Dateien): im Router VOR app.js
//   import { handleGameVoice } from './game-engine.js';
//   if (/^games\\/(\\d+\\/voice|voice\\/)/.test(path) ||
//       /^game-rooms\\/\\d+\\/voice/.test(path))
//     return handleGameVoice(request, env, path);
// handleGameVoice macht Session-Auth (18-120, verifiziert, nicht
// gesperrt/deaktiviert), CSRF und Body-Kappe (1,45 MB) selbst.
// Alternativ aus app.js mit schon authentifiziertem Nutzer:
// handleGameVoice(request, env, path, { user }) - user ist dann
// vertraut (Server-seitig), Berechtigung wird trotzdem geprueft.
// Tabelle game_voice_messages wird hier idempotent selbst angelegt.
// Limits wie Dating-Voice (chatrooms.js): 0,5-120 s, max. 1 MB,
// MIME/Magic-Bytes/Metadaten-Pruefung WebM/Ogg/MP4, Rate-Limit
// 10/Min + 200/Tag senden. Block mit Host sperrt Raum-Voice,
// blockierte Absender sind in Liste/Audio unsichtbar (beidseitig),
// gesperrte/deaktivierte/unverifizierte/minderjaehrige Absender
// ebenso (eigene Nachrichten bleiben fuer einen selbst sichtbar).
// Kein Wallet-Bezug, kein neues Spiel (genau 8), keine Fake-Nutzer:
// Bots senden keine Voice (sender_id ist immer ein echter Nutzer).
export const GAME_VOICE = deepFreeze({
  mimes: ['audio/webm', 'audio/ogg', 'audio/mp4'],
  min_duration_ms: 500, max_duration_ms: 120000,
  max_bytes: 1000000, min_bytes: 512, max_body_bytes: 1450000,
  send_per_minute: 10, send_per_day: 200,
  list_per_minute: 120, audio_per_minute: 120, delete_per_minute: 30,
});
const gvJson = (data, status = 200) => new Response(JSON.stringify(data), {
  status, headers: { 'content-type': 'application/json; charset=utf-8',
    'cache-control': 'no-store', 'x-content-type-options': 'nosniff',
    'referrer-policy': 'no-referrer' } });
const gvFail = (status, code, error, extra = {}) => { // 112: reason/retryable
  const { status: _s, ...rest } = gameError(status, code, error, extra);
  const r = gvJson({ ok: false, ...rest }, status);
  // 155/13375: Retry-After auch als Header (nur Body vorher).
  const ra155 = Number(rest.retry_after_seconds);
  if (Number.isFinite(ra155) && ra155 > 0) {
    const h = new Headers(r.headers);
    h.set('retry-after', String(Math.ceil(ra155)));
    return new Response(r.body, { status, headers: h });
  }
  return r;
};
const gvPosInt = (v) => {
  if (typeof v === 'number') return Number.isSafeInteger(v) && v >= 1 ? v : null;
  if (typeof v === 'string' && /^[1-9]\d{0,15}$/.test(v)) {
    const n = Number(v); return Number.isSafeInteger(n) ? n : null;
  }
  return null;
};
const gvFlagTrue = (v) => v === 1 || v === true ||
  (typeof v === 'string' && ['1', 'true'].includes(v.trim().toLowerCase()));
// 153/12204: Name normalisiert wie app/moderation (NFKC/
// Zero-Width) + Alt-Rollen; Schutz (Name allein, nie Ban)
// getrennt von Rechten (Flag/Rolle).
const gvMainName153 = (u) => !!u && typeof u.username === 'string'
  && u.username.normalize('NFKC')
    .replace(/[\u00ad\u061c\u180e\u200b-\u200f\u202a-\u202e\u2060\u2066-\u2069\ufeff]/g, '')
    .trim().toLowerCase() === 'mrflammenfurz';
const gvIsMainAdmin = (u) => gvMainName153(u)
  && (gvFlagTrue(u.is_main_admin) || gvFlagTrue(u.is_admin)
    || ['admin','superadmin','administrator','hauptadmin','mainadmin']
        .includes(String(u.role || '').trim().toLowerCase().replace(/[._\-\s]+/g, ''))
    || (/^[+]?\d+(\.0+)?$/.test(String(u.role || '').trim())
        && Number(u.role) >= 2 && Number(u.role) <= 3));
function gvAge(birthdate) { // 18-120 nach Europe/Berlin, sonst null
  if (typeof birthdate !== 'string') return null;
  const m = /^(\d{4})-(\d{2})-(\d{2})$/.exec(birthdate);
  if (!m) return null;
  const [y, mo, d] = [+m[1], +m[2], +m[3]];
  const dim = [31, (y % 4 === 0 && (y % 100 !== 0 || y % 400 === 0)) ? 29 : 28,
    31, 30, 31, 30, 31, 31, 30, 31, 30, 31][mo - 1] || 0;
  if (mo < 1 || mo > 12 || d < 1 || d > dim) return null;
  const parts = {};
  new Intl.DateTimeFormat('de-DE', { timeZone: 'Europe/Berlin',
    year: 'numeric', month: '2-digit', day: '2-digit' })
    .formatToParts(new Date()).forEach((p) => {
      if (p.type !== 'literal') parts[p.type] = +p.value; });
  let age = parts.year - y;
  if (parts.month < mo || (parts.month === mo && parts.day < d)) age--;
  return age >= 0 && age <= 120 ? age : null;
}
// Berechtigung eines Kontos (me selbst oder Absender). Fehlende
// Felder (Altbestand/nicht selektiert) zaehlen nur bei Absendern
// als ok; fuer den eigenen Zugriff ist requireBirthdate strikt,
// wenn die Session sie liefert (u.* enthaelt birthdate).
function gvEligible(u, { strictBirthdate = false } = {}) {
  if (!u || !gvPosInt(u.id)) return false;
  const main = gvMainName153(u); // 153/12204 nie Ban/Sperre, Rechte bleiben gvIsMainAdmin
  if (!main && suspensionActive(u)) return false;
  if (u.is_banned != null && !main
      && !(u.is_banned === 0 || u.is_banned === false
        || (typeof u.is_banned === 'string'
          && ['', '0', 'false', 'null'].includes(u.is_banned.trim().toLowerCase()))))
    return false; // unbekannte Bann-Werte fail-closed wie chatrooms
  if (u.email_verified_at !== undefined) {
    const v = u.email_verified_at;
    const ok = typeof v === 'string'
      ? !['', '0', 'false', 'null'].includes(v.trim().toLowerCase())
      : !!v && v !== 0;
    if (!ok) return false;
  }
  if (u.deactivated_at !== undefined && u.deactivated_at !== null
      && String(u.deactivated_at).trim() !== '') return false;
  if (u.birthdate !== undefined || strictBirthdate) {
    const age = gvAge(u.birthdate);
    if (age === null || age < 18) return false;
  }
  return true;
}
// MIME/Magic-Bytes/Metadaten wie Dating-Voice in chatrooms.js
// (validateVoiceAudio), hier mit Spiele-Wortlaut. Eingabe:
// {audio_base64|data_base64, mime, duration_ms}.
export function validateGameVoiceAudio(audio) {
  const bad = (code, error, status = 400) => ({ error: gvFail(status, code, error) });
  if (!audio || typeof audio !== 'object' || Array.isArray(audio))
    return bad('invalid_voice', 'Ungültige Sprachnachricht.');
  const mime = typeof audio.mime === 'string'
    ? audio.mime.toLowerCase().split(';')[0].trim() : '';
  if (!GAME_VOICE.mimes.includes(mime))
    return bad('invalid_voice_type',
      'Nur Sprachnachrichten erlaubt.');
  const durationMs = audio.duration_ms;
  if (!Number.isSafeInteger(durationMs)
      || durationMs < GAME_VOICE.min_duration_ms
      || durationMs > GAME_VOICE.max_duration_ms)
    return bad('invalid_voice_duration', 'Sprachnachricht: 0,5 bis 120 Sekunden.');
  const b64 = typeof audio.audio_base64 === 'string' ? audio.audio_base64
    : (typeof audio.data_base64 === 'string' ? audio.data_base64 : '');
  if (!b64 || b64.length % 4 !== 0 || !/^[A-Za-z0-9+/]+={0,2}$/.test(b64))
    return bad('invalid_voice', 'Ungültige Sprachnachricht.');
  let bin;
  try { bin = atob(b64); } catch (e) {
    return bad('invalid_voice', 'Ungültige Sprachnachricht.');
  }
  if (btoa(bin) !== b64 || bin.length < GAME_VOICE.min_bytes
      || bin.length > GAME_VOICE.max_bytes
      || bin.length > 16384 + durationMs * 40)
    return bad('voice_too_large',
      'Sprachnachricht zu groß (max. 120 s).', 413);
  const b = (i) => bin.charCodeAt(i) & 0xff;
  let magicOk = false, hasMetadata = false;
  if (mime === 'audio/webm') {
    // Snapshot 129 (KI9): Magic + 'webm' + Null-Padding war Fake-
    // Voice. Echte MediaRecorder-WebM hat Segment/Tracks mit
    // Audio-Codec und Cluster mit SimpleBlock (Audiodaten).
    const head = bin.slice(0, 8192);
    magicOk = b(0) === 0x1a && b(1) === 0x45 && b(2) === 0xdf && b(3) === 0xa3
      && bin.slice(0, 64).includes('webm')
      && head.includes('\x18S\x80g') // Segment
      && head.includes('\x16T\xae\x6b') // Tracks
      && (head.includes('A_OPUS') || head.includes('A_VORBIS'))
      && bin.includes('\x1fC\xb6u') // Cluster
      && bin.indexOf('\xa3', bin.indexOf('\x1fC\xb6u') + 4) !== -1;
    hasMetadata = bin.includes('\x12T\xc3g'); // WebM-Tags (GPS/Text)
    // Snapshot 93 (KI4): Video-Spur ist keine Sprachnachricht
    // (CodecID steht im Kopfbereich, A_OPUS ist der echte Fall).
    if (['V_VP8', 'V_VP9', 'V_AV1', 'V_MPEG4'].some(
      (c) => bin.slice(0, 8192).includes(c))) magicOk = false;
  } else if (mime === 'audio/ogg') {
    // Snapshot 93 (KI4): Nur Ogg-Opus (MediaRecorder). Vorbis
    // brachte einen freien Kommentar-Header (Text/GPS) mit,
    // Theora/FLAC sind gar keine Voice-Aufnahme der App.
    magicOk = bin.slice(0, 4) === 'OggS'
      && bin.slice(0, 128).includes('OpusHead')
      && !bin.slice(0, 256).includes('\x03vorbis')
      && !bin.slice(0, 256).includes('\x80theora')
      && !bin.slice(0, 256).includes('fLaC');
    // Snapshot 129 (KI9): OggS+OpusHead+Padding war Fake-Voice.
    // Seiten echt parsen: Version 0, gleiche Serial, Sequenz
    // lueckenlos, CRC32 (Ogg-Polynom) je Seite, OpusHead-Seite,
    // OpusTags-Seite und mindestens eine Audio-Seite mit Daten.
    if (magicOk) {
      const crcTable = validateGameVoiceAudio._oggCrc
        || (validateGameVoiceAudio._oggCrc = (() => {
          const t = new Uint32Array(256);
          for (let n = 0; n < 256; n++) { let c = n << 24;
            for (let k = 0; k < 8; k++)
              c = (c & 0x80000000) ? ((c << 1) ^ 0x04c11db7) : (c << 1);
            t[n] = c >>> 0; }
          return t; })());
      let off = 0, serial = null, seq = null, pages = 0;
      let sawHead = false, sawTags = false, sawAudio = false;
      while (off + 27 <= bin.length) {
        if (bin.slice(off, off + 4) !== 'OggS' || b(off + 4) !== 0) break;
        const segCount = b(off + 26);
        if (off + 27 + segCount > bin.length) break;
        let dataLen = 0;
        for (let i = 0; i < segCount; i++) dataLen += b(off + 27 + i);
        const pageLen = 27 + segCount + dataLen;
        if (off + pageLen > bin.length) break;
        const pageSerial = bin.slice(off + 14, off + 18);
        const pageSeq = (b(off + 18) | (b(off + 19) << 8)
          | (b(off + 20) << 16) | (b(off + 21) << 24)) >>> 0;
        if (serial === null) { serial = pageSerial; seq = pageSeq; }
        if (pageSerial !== serial || pageSeq !== seq) break;
        seq = (seq + 1) >>> 0;
        const storedCrc = (b(off + 22) | (b(off + 23) << 8)
          | (b(off + 24) << 16) | (b(off + 25) << 24)) >>> 0;
        let crc = 0;
        for (let i = 0; i < pageLen; i++) {
          const byte = (i >= 22 && i < 26) ? 0 : b(off + i);
          crc = (((crc << 8) >>> 0)
            ^ crcTable[((crc >>> 24) ^ byte) & 0xff]) >>> 0;
        }
        if (crc !== storedCrc) break;
        const data = bin.slice(off + 27 + segCount, off + pageLen);
        if (pages === 0) sawHead = data.startsWith('OpusHead');
        else if (data.startsWith('OpusTags')) sawTags = true;
        else if (dataLen > 0) sawAudio = true;
        pages++; off += pageLen;
      }
      magicOk = off === bin.length && pages >= 3
        && sawHead && sawTags && sawAudio;
    }
    const ti = bin.indexOf('OpusTags'); // Kommentare = freier Text/GPS
    if (ti !== -1) {
      const u32 = (i) => (b(i) | (b(i + 1) << 8) | (b(i + 2) << 16)
        | (b(i + 3) << 24)) >>> 0;
      if (ti + 12 > bin.length) hasMetadata = true;
      else {
        const countAt = ti + 12 + u32(ti + 8);
        if (countAt + 4 > bin.length || u32(countAt) !== 0) hasMetadata = true;
      }
    }
  } else { // audio/mp4 (Safari MediaRecorder)
    magicOk = bin.slice(4, 8) === 'ftyp';
    hasMetadata = bin.includes('\xa9xyz') || bin.includes('loci');
    // Snapshot 93 (KI4): Video-Spur (avc1/hvc1/mp4v/vide-
    // Handler) ist keine Sprachnachricht; Safari-Audio ist mp4a.
    if (['avc1', 'hvc1', 'hev1', 'mp4v', 'vide'].some(
      (c) => bin.includes(c))) magicOk = false;
    let off = 0; // nur bekannte Top-Level-Boxen, kein Polyglot-Anhang
    // Snapshot 129 (KI9): ftyp+free-Padding war Fake-Voice. Echt
    // braucht es moov mit mp4a-Audiospur (trak/mdia/minf/stbl)
    // und ein mdat mit echten Audiodaten (>8 Byte Box-Kopf).
    let sawMoovAudio = false, sawMdatData = false;
    while (off + 8 <= bin.length) {
      const size = ((b(off) << 24) | (b(off + 1) << 16)
        | (b(off + 2) << 8) | b(off + 3)) >>> 0;
      const type = bin.slice(off + 4, off + 8);
      if (size < 8 || off + size > bin.length
          || !['ftyp', 'moov', 'mdat', 'free', 'skip', 'wide'].includes(type)) {
        hasMetadata = true; break;
      }
      const box = bin.slice(off, off + size);
      if (type === 'moov' && box.includes('mp4a') && box.includes('trak')
          && box.includes('mdia') && box.includes('minf')
          && box.includes('stbl')) sawMoovAudio = true;
      if (type === 'mdat' && size > 8 + 16) sawMdatData = true;
      off += size;
    }
    if (off !== bin.length) hasMetadata = true;
    if (!sawMoovAudio || !sawMdatData) magicOk = false;
  }
  if (!magicOk)
    return bad('invalid_voice_type',
      'Keine gültige Sprachnachricht.');
  if (hasMetadata)
    return bad('voice_metadata',
      'Bitte in der App aufnehmen.');
  return { audio: { mime, data_base64: b64, byte_size: bin.length,
    duration_ms: durationMs } };
}

// Snapshot 104 Integrator: D1 lehnt pragma_table_info() UND
// PRAGMA-Statements ab (SQLITE_AUTH) - das war der Live-/Freunde-/
// Follow-/Beitraege-'Interner Fehler' und Profil-Zahlen-Fehler.
// Spalten stehen im CREATE-SQL in sqlite_master (ALTER ADD COLUMN
// aktualisiert es), Parsing in JS wie Router-Compat/Chatrooms.
function tableInfo104FromSql(sql) {
  const body = String(sql || '').replace(/--[^\n]*/g, '');
  const start = body.indexOf('('); if (start < 0) return [];
  let depth = 0, end = -1;
  for (let i = start; i < body.length; i++) {
    if (body[i] === '(') depth++;
    else if (body[i] === ')' && --depth === 0) { end = i; break; }
  }
  if (end < 0) return [];
  const parts = []; let cur = '', d = 0, q = null;
  for (const ch of body.slice(start + 1, end)) {
    if (q) { cur += ch; if (ch === q) q = null; continue; }
    if (ch === "'" || ch === '"') { q = ch; cur += ch; continue; }
    if (ch === '(') d++; else if (ch === ')') d--;
    if (ch === ',' && d === 0) { parts.push(cur); cur = ''; } else cur += ch;
  }
  if (cur.trim()) parts.push(cur);
  const out = [];
  for (const part of parts) {
    const m = part.trim().match(/^(?:"([^"]+)"|`([^`]+)`|\[([^\]]+)\]|([A-Za-z_][A-Za-z0-9_]*))/);
    if (!m) continue;
    const name = (m[1] || m[2] || m[3] || m[4] || '').toLowerCase();
    if (!name || ['constraint','primary','foreign','unique','check','key'].includes(name)) continue;
    const rest = part.slice(m[0].length);
    out.push({ name,
      notnull: /\bNOT\s+NULL\b/i.test(rest) ? 1 : 0,
      dflt_value: /\bDEFAULT\b/i.test(rest) ? 'x' : null,
      pk: /\bPRIMARY\s+KEY\b/i.test(rest) ? 1 : 0 });
  }
  return out;
}
async function tableInfo104(env, table) {
  if (!/^[A-Za-z_][A-Za-z0-9_]*$/.test(table)) return { results: [] };
  const row = await env.DB.prepare(
    "SELECT sql FROM sqlite_master WHERE type='table' AND name=?").bind(table).first();
  return { results: row ? tableInfo104FromSql(row.sql) : [] };
}

const gvTablesByDb = new WeakMap();
async function gvEnsureTables(env) {
  const st = gvTablesByDb.get(env.DB);
  if (st?.ready) return;
  if (st?.promise) return st.promise;
  const promise = (async () => {
    await env.DB.prepare(
      `CREATE TABLE IF NOT EXISTS game_voice_messages (
         id INTEGER PRIMARY KEY AUTOINCREMENT,
         room_id INTEGER NOT NULL REFERENCES game_rooms(id) ON DELETE CASCADE,
         sender_id INTEGER NOT NULL REFERENCES users(id) ON DELETE CASCADE,
         mime TEXT NOT NULL CHECK(mime IN ('audio/webm','audio/ogg','audio/mp4')),
         data_base64 TEXT NOT NULL DEFAULT '',
         byte_size INTEGER NOT NULL CHECK(byte_size BETWEEN 0 AND 1000000),
         duration_ms INTEGER NOT NULL CHECK(duration_ms BETWEEN 500 AND 120000),
         client_msg_id TEXT CHECK(client_msg_id IS NULL OR length(client_msg_id) BETWEEN 1 AND 64),
         audio_hash TEXT, deleted_at TEXT,
         created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP)`).run();
    // Altbestand: fehlende Spalten ergaenzen statt jeden Request
    // zu brechen (SQLite kennt kein ADD COLUMN IF NOT EXISTS).
    // Snapshot 93 (KI4): ERST die Spalten, DANN die Indizes -
    // vorher scheiterte der Unique-Index auf client_msg_id bei
    // einer Alt-Tabelle ohne diese Spalte und jeder Voice-
    // Request endete fuer immer mit 503, bevor das ALTER lief.
    const cols = await tableInfo104(env,'game_voice_messages');
    const have = new Set((cols.results || []).map((c) => c.name));
    for (const [name, def] of [
        ['room_id', 'INTEGER NOT NULL DEFAULT 0'],
        ['sender_id', 'INTEGER NOT NULL DEFAULT 0'],
        ['mime', "TEXT NOT NULL DEFAULT 'audio/webm'"],
        ['data_base64', "TEXT NOT NULL DEFAULT ''"],
        ['byte_size', 'INTEGER NOT NULL DEFAULT 0'],
        ['duration_ms', 'INTEGER NOT NULL DEFAULT 500'],
        ['client_msg_id', 'TEXT'], ['audio_hash', 'TEXT'],
        ['deleted_at', 'TEXT'],
        ['created_at', "TEXT NOT NULL DEFAULT ''"]]) {
      if (!have.has(name))
        await env.DB.prepare(`ALTER TABLE game_voice_messages ADD COLUMN ${name} ${def}`).run();
    }
    const stmts = [
      `CREATE INDEX IF NOT EXISTS idx_game_voice_room
         ON game_voice_messages(room_id,id)`,
      `CREATE UNIQUE INDEX IF NOT EXISTS idx_game_voice_client
         ON game_voice_messages(room_id,sender_id,client_msg_id)
         WHERE client_msg_id IS NOT NULL`,
      `CREATE TABLE IF NOT EXISTS blocks (
         blocker_id INTEGER NOT NULL REFERENCES users(id) ON DELETE CASCADE,
         blocked_id INTEGER NOT NULL REFERENCES users(id) ON DELETE CASCADE,
         created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP,
         PRIMARY KEY(blocker_id,blocked_id), CHECK(blocker_id<>blocked_id))`,
      `CREATE TABLE IF NOT EXISTS rate_limits (
         bucket TEXT NOT NULL, window_start INTEGER NOT NULL,
         count INTEGER NOT NULL DEFAULT 0, PRIMARY KEY(bucket,window_start))`,
    ];
    for (const sql of stmts) await env.DB.prepare(sql).run();
  })().then(() => gvTablesByDb.set(env.DB, { ready: true }))
    .catch((e) => { gvTablesByDb.delete(env.DB); throw e; });
  gvTablesByDb.set(env.DB, { promise });
  return promise;
}
async function gvRateLimit(env, userId, action, limit, windowSec) {
  const nowSec = Math.floor(Date.now() / 1000);
  const windowStart = Math.floor(nowSec / windowSec) * windowSec;
  const bucket = `game-voice:${action}:${userId}:${windowSec}`;
  const row = await env.DB.prepare(
    `INSERT INTO rate_limits (bucket,window_start,count) VALUES (?,?,1)
     ON CONFLICT(bucket,window_start) DO UPDATE SET count=count+1
     RETURNING count`).bind(bucket, windowStart).first();
  // 155/13375: keine/ungueltige Zeile = DB-Fehler ehrlich 503
  // statt falschem 429 (wie chatrooms 153/12368).
  if (!row || !Number.isFinite(Number(row.count)))
    return gvFail(503, 'temporarily_unavailable',
      'Gerade nicht möglich. Bitte erneut versuchen.',
      { reason: 'database_unavailable', retry_after_seconds: 30 });
  if (Number(row.count) === 1) // Cleanup nur erster Treffer
    await env.DB.prepare('DELETE FROM rate_limits WHERE bucket=? AND window_start<?')
      .bind(bucket, windowStart - 2 * 86400).run().catch(() => {});
  if (Number(row.count) <= limit) return null;
  const retry155 = Math.max(1, windowStart + windowSec - nowSec);
  return gvFail(429, 'rate_limited', 'Zu viele Anfragen. Bitte kurz warten.',
    { retry_after_seconds: retry155, retry_after: retry155 });
}
function gvCsrfOk(request, env) {
  if (request.headers.get('x-flivanto-csrf') !== '1') return false;
  if (request.headers.get('sec-fetch-site') === 'cross-site') return false;
  const allowed = new Set([new URL(request.url).origin]);
  try {
    const u = new URL(String(env.APP_ORIGIN || '').trim().replace(/\/+$/, ''));
    const local = ['localhost', '127.0.0.1', '[::1]'].includes(u.hostname);
    if (!u.username && !u.password && !u.search && !u.hash
        && (u.pathname === '/' || u.pathname === '')
        && (u.protocol === 'https:' || (u.protocol === 'http:' && local)))
      allowed.add(u.origin);
  } catch (e) { /* ungueltige APP_ORIGIN zaehlt nicht */ }
  const origin = request.headers.get('origin');
  if (origin) return allowed.has(origin.replace(/\/$/, ''));
  const referer = request.headers.get('referer');
  if (referer) {
    try { return allowed.has(new URL(referer).origin); } catch (e) { return false; }
  }
  return true;
}
async function gvReadBody(request) {
  const maxBytes = GAME_VOICE.max_body_bytes;
  const len = Number(request.headers.get('content-length') || 0);
  if (len > maxBytes) return { error: gvFail(413, 'body_too_large', 'Anfrage zu groß.') };
  let text = '';
  if (request.body && typeof request.body.getReader === 'function') {
    const reader = request.body.getReader(); const chunks = []; let total = 0;
    for (;;) {
      const { done, value } = await reader.read(); if (done) break;
      total += value.byteLength;
      if (total > maxBytes) {
        try { await reader.cancel(); } catch (e) { /* egal */ }
        return { error: gvFail(413, 'body_too_large', 'Anfrage zu groß.') };
      }
      chunks.push(value);
    }
    const buf = new Uint8Array(total); let off = 0;
    for (const c of chunks) { buf.set(c, off); off += c.byteLength; }
    text = new TextDecoder().decode(buf);
  } else {
    text = await request.text();
    if (new TextEncoder().encode(text).length > maxBytes)
      return { error: gvFail(413, 'body_too_large', 'Anfrage zu groß.') };
  }
  if (!text) return { body: {} };
  const ctype = (request.headers.get('content-type') || '')
    .split(';')[0].trim().toLowerCase();
  if (ctype !== 'application/json')
    return { error: gvFail(415, 'unsupported_media_type', 'Bitte JSON senden.') };
  try {
    const body = JSON.parse(text);
    if (!body || typeof body !== 'object' || Array.isArray(body))
      return { error: gvFail(400, 'invalid_json', 'Ungültige Anfrage.') };
    return { body };
  } catch (e) {
    return { error: gvFail(400, 'invalid_json', 'Ungültige Anfrage.') };
  }
}
async function gvSha256(text) {
  const digest = await crypto.subtle.digest('SHA-256',
    new TextEncoder().encode(text));
  return [...new Uint8Array(digest)]
    .map((x) => x.toString(16).padStart(2, '0')).join('');
}
// Snapshot 93 (KI4): Query-Vertrag wie Body-Vertrag (Snapshot
// 92) - unbekannte Parameter (room_id eines anderen Raums,
// sender_id, download, force) und doppelte Parameter (erster
// gewann still) ehrlich ablehnen statt still ignorieren.
function gvQueryError(url, allowed) {
  const seen = new Set();
  for (const key of url.searchParams.keys()) {
    if (!allowed.includes(key) || seen.has(key))
      return gvFail(400, 'invalid_query',
        `Query-Parameter „${key.replace(/[^A-Za-z0-9_-]/g, '').slice(0, 40)}“ ist hier nicht erlaubt.`);
    seen.add(key);
  }
  return null;
}
const gvCanonicalGame = (t) => ({ tictactoe: 'tic-tac-toe', tic_tac_toe: 'tic-tac-toe',
  maumau: 'mau-mau', mau_mau: 'mau-mau' }[t] || t);
const gvSafeUsername = (v) => (typeof v === 'string'
  && /^[A-Za-z0-9._-]{1,64}$/.test(v) ? v : null);
function gvSafeDisplayName(r) {
  const raw = typeof r.display_name === 'string' ? r.display_name : '';
  const v = [...raw.replace(/[\u0000-\u001f\u007f-\u009f\u200b\u200e\u200f\u202a-\u202e\u2060-\u2064\u2066-\u2069\ufeff]/g, '')
    .replace(/\s+/g, ' ').trim()].slice(0, 50).join('').trim();
  if (!v) return gvSafeUsername(r.username) || 'Spieler';
  // Alt-Anzeigenamen mit verbotenem Text nicht weiter anzeigen
  // (Moderation, keine Verwarnung beim Lesen wie chatrooms).
  return ['warn', 'permanent'].includes(classifyText(v, 'profile').action)
    ? '🚫 Entfernter Name' : v;
}
const gvView = (r, meId) => ({
  id: r.id, kind: 'voice', room_id: r.room_id,
  sender_id: r.sender_id, user_id: r.sender_id,
  username: gvSafeUsername(r.username),
  display_name: gvSafeDisplayName(r),
  role: ['player', 'spectator'].includes(r.role) ? r.role : null,
  mine: r.sender_id === meId, is_mine: r.sender_id === meId, is_ai: false,
  mime: r.mime, byte_size: r.byte_size, duration_ms: r.duration_ms,
  created_at: r.created_at,
  ...(r.sender_id === meId && r.client_msg_id
    ? { client_msg_id: r.client_msg_id } : {}),
  audio_url: `/api/games/voice/${r.id}/audio`,
});
// Raum + eigene Mitgliedschaft + Block-mit-Host in einer Abfrage.
// null = Raum weg ODER kein Mitglied (kein Leak, ob Code-Raum
// existiert). Wirft bei fehlenden Tabellen -> 503 aussen.
async function gvRoomAccess(env, roomId, meId) {
  const row = await env.DB.prepare(
    `SELECT r.id AS room_id, r.host_id, r.game_type, r.status,
            m.role AS my_role,
            EXISTS(SELECT 1 FROM blocks bl
              WHERE (bl.blocker_id=? AND bl.blocked_id=r.host_id)
                 OR (bl.blocker_id=r.host_id AND bl.blocked_id=?)) AS host_blocked
       FROM game_rooms r
       JOIN game_room_members m ON m.room_id=r.id AND m.user_id=?
      WHERE r.id=?`).bind(meId, meId, meId, roomId).first();
  if (!row) return null;
  return { ...row, host_blocked: !!row.host_blocked && row.host_id !== meId,
    game_type: gvCanonicalGame(row.game_type) };
}
const gvSenderCols = `v.id,v.room_id,v.sender_id,v.mime,v.byte_size,
  v.duration_ms,v.client_msg_id,v.created_at,
  u.username,u.display_name,u.is_banned,u.suspended_until,
  u.email_verified_at,u.deactivated_at,u.birthdate,u.is_admin,
  u.is_main_admin,u.role AS user_role, m.role`;
const gvSenderFrom = `FROM game_voice_messages v
  LEFT JOIN users u ON u.id=v.sender_id
  LEFT JOIN game_room_members m
    ON m.room_id=v.room_id AND m.user_id=v.sender_id`;
export async function handleGameVoice(request, env, path, options = {}) {
  const unavailable = () => gvFail(503, 'voice_unavailable',
    'Sprachnachrichten gerade nicht möglich.');
  try {
    if (!env || !env.DB || !request) return unavailable();
    const url = new URL(request.url);
    let p = typeof path === 'string' && path ? path : url.pathname;
    p = p.split('?')[0].replace(/^\/+/, '').replace(/^api\//, '')
      .replace(/\/{2,}/g, '/').replace(/\/+$/, '');
    const seg = p ? p.split('/') : [];
    // games/<roomId>/voice[/<voiceId>[/audio]] |
    // games/voice/<voiceId>[/audio] | game-rooms/<roomId>/voice[...]
    let roomId = null, voiceId = null, isAudio = false;
    if ((seg[0] === 'games' || seg[0] === 'game-rooms')
        && gvPosInt(seg[1]) && seg[2] === 'voice') {
      roomId = gvPosInt(seg[1]);
      if (seg.length === 4) voiceId = gvPosInt(seg[3]);
      else if (seg.length === 5 && seg[4] === 'audio') {
        voiceId = gvPosInt(seg[3]); isAudio = true;
      } else if (seg.length !== 3) return gvFail(404, 'not_found', 'Route nicht gefunden');
      if (seg.length > 3 && !voiceId)
        return gvFail(404, 'voice_not_found', 'Sprachnachricht nicht gefunden');
    } else if (seg[0] === 'games' && seg[1] === 'voice'
        && (seg.length === 3 || (seg.length === 4 && seg[3] === 'audio'))) {
      voiceId = gvPosInt(seg[2]); isAudio = seg.length === 4;
      if (!voiceId) return gvFail(404, 'voice_not_found', 'Sprachnachricht nicht gefunden');
    } else return gvFail(404, 'not_found', 'Route nicht gefunden');
    const method = String(request.method || 'GET').toUpperCase();
    const allowed = isAudio ? ['GET']
      : voiceId ? ['DELETE'] : ['GET', 'POST'];
    if (!allowed.includes(method))
      return gvFail(405, 'method_not_allowed', 'Methode nicht erlaubt.');
    if (method !== 'GET' && !gvCsrfOk(request, env))
      return gvFail(403, 'csrf', 'Anfrage abgelehnt.');
    await gvEnsureTables(env);
    // Auth: vertrauter Nutzer vom Koordinator (app.js) oder eigene
    // Session-Pruefung (Router-Weg). Berechtigung immer pruefen.
    let me = options && typeof options === 'object' ? options.user : null;
    const trusted = !!me;
    if (!me) me = await sessionUser(env, request);
    if (!me || !gvPosInt(me.id))
      return gvFail(401, 'login_required', 'Bitte zuerst anmelden');
    if (!gvEligible(me, { strictBirthdate: !trusted }))
      return gvFail(403, 'account_not_eligible',
        'Nur mit bestätigtem Konto (18–120).');
    me = { ...me, id: gvPosInt(me.id) };

    // ----- DELETE eigene (auch ohne Mitgliedschaft/Raumende) -----
    if (method === 'DELETE') {
      const qErr = gvQueryError(url, []); // Snapshot 93
      if (qErr) return qErr;
      const row = await env.DB.prepare(
        'SELECT id,sender_id,deleted_at FROM game_voice_messages WHERE id=?')
        .bind(voiceId).first();
      if (!row || row.sender_id !== me.id)
        return gvFail(404, 'voice_not_found', 'Sprachnachricht nicht gefunden');
      if (row.deleted_at)
        return gvJson({ ok: true, deleted_voice_id: voiceId, already_deleted: true });
      const rl = await gvRateLimit(env, me.id, 'delete',
        GAME_VOICE.delete_per_minute, 60);
      if (rl) return rl;
      await env.DB.prepare(
        `UPDATE game_voice_messages
            SET deleted_at=CURRENT_TIMESTAMP,data_base64='',byte_size=0
          WHERE id=? AND sender_id=? AND deleted_at IS NULL`)
        .bind(voiceId, me.id).run();
      return gvJson({ ok: true, deleted_voice_id: voiceId, already_deleted: false });
    }

    // ----- GET Audio: nur aktuelle Raum-Mitglieder -----
    if (isAudio) {
      const qErr = gvQueryError(url, []); // Snapshot 93
      if (qErr) return qErr;
      const rl = await gvRateLimit(env, me.id, 'audio',
        GAME_VOICE.audio_per_minute, 60);
      if (rl) return rl;
      const row = await env.DB.prepare(
        `SELECT v.id,v.room_id,v.sender_id,v.mime,v.data_base64,
                v.byte_size,v.duration_ms,
                u.username,u.is_banned,u.suspended_until,
                u.email_verified_at,u.deactivated_at,u.birthdate,
                u.is_admin,u.is_main_admin,u.role AS user_role
           FROM game_voice_messages v
           LEFT JOIN users u ON u.id=v.sender_id
          WHERE v.id=? AND v.deleted_at IS NULL`
        + (roomId ? ' AND v.room_id=?' : ''))
        .bind(...(roomId ? [voiceId, roomId] : [voiceId])).first();
      if (!row) return gvFail(404, 'voice_not_found', 'Sprachnachricht nicht gefunden');
      const access = await gvRoomAccess(env, row.room_id, me.id);
      if (!access) return gvFail(404, 'voice_not_found', 'Sprachnachricht nicht gefunden');
      if (access.host_blocked)
        return gvFail(403, 'blocked', 'Zwischen dir und dem Host besteht eine Blockierung.');
      if (row.sender_id !== me.id) {
        // Block beidseitig + gesperrte Absender: Audio unsichtbar.
        const blocked = await env.DB.prepare(
          `SELECT 1 AS x FROM blocks
            WHERE (blocker_id=? AND blocked_id=?)
               OR (blocker_id=? AND blocked_id=?)`)
          .bind(me.id, row.sender_id, row.sender_id, me.id).first();
        const sender = { id: row.sender_id, username: row.username,
          is_banned: row.is_banned, suspended_until: row.suspended_until,
          email_verified_at: row.email_verified_at,
          deactivated_at: row.deactivated_at, birthdate: row.birthdate,
          is_admin: row.is_admin, is_main_admin: row.is_main_admin,
          role: row.user_role };
        if (blocked || !gvEligible(sender))
          return gvFail(404, 'voice_not_found', 'Sprachnachricht nicht gefunden');
      }
      const recheck = validateGameVoiceAudio({ mime: row.mime,
        data_base64: row.data_base64, duration_ms: row.duration_ms });
      if (recheck.error || recheck.audio.byte_size !== row.byte_size)
        return gvFail(404, 'voice_not_found', 'Sprachnachricht nicht gefunden');
      let bin;
      try { bin = atob(row.data_base64); } catch (e) {
        return gvFail(500, 'voice_corrupt', 'Sprachnachricht ist beschädigt.');
      }
      const bytes = new Uint8Array(bin.length);
      for (let i = 0; i < bin.length; i++) bytes[i] = bin.charCodeAt(i);
      return new Response(bytes, { status: 200, headers: {
        'content-type': row.mime,
        'content-length': String(bytes.length),
        'cache-control': 'private, no-store',
        'x-content-type-options': 'nosniff',
        'content-security-policy': "default-src 'none'; sandbox",
        'content-disposition': 'inline',
        'referrer-policy': 'no-referrer',
      } });
    }

    // ----- Liste + Senden brauchen Raum-Mitgliedschaft -----
    const access = await gvRoomAccess(env, roomId, me.id);
    if (!access) return gvFail(404, 'room_not_found', 'Spielraum nicht gefunden.');
    if (access.host_blocked)
      return gvFail(403, 'blocked', 'Zwischen dir und dem Host besteht eine Blockierung.');
    if (!isActiveGameType(access.game_type))
      return gvFail(400, 'game_rebuilding', GAME_REBUILDING_MESSAGE);

    if (method === 'GET') {
      const qErr = gvQueryError(url,
        ['after_id', 'before_id', 'limit']); // Snapshot 93
      if (qErr) return qErr;
      const rl = await gvRateLimit(env, me.id, 'list',
        GAME_VOICE.list_per_minute, 60);
      if (rl) return rl;
      const afterRaw = url.searchParams.get('after_id');
      const beforeRaw = url.searchParams.get('before_id');
      for (const raw of [afterRaw, beforeRaw]) {
        // Snapshot 129 (KI9): 16-stellige Cursor > MAX_SAFE_INTEGER
        // wurden als ungenaue Zahl gebunden (falsche Seite statt
        // ehrlich 400).
        if (raw !== null && raw !== ''
            && (!/^[1-9]\d{0,15}$/.test(raw)
              || Number(raw) > Number.MAX_SAFE_INTEGER))
          return gvFail(400, 'invalid_cursor', 'Ungültiger Nachrichten-Cursor.');
      }
      // Snapshot 92 (KI4): limit=abc/0/-1 wurde still zu 50 und
      // after+before ignorierte before - ehrlich ablehnen.
      if (afterRaw && beforeRaw)
        return gvFail(400, 'invalid_cursor',
          'Nur einen Cursor senden.');
      const limitParam = url.searchParams.get('limit');
      if (limitParam !== null && limitParam !== ''
          && (!/^[1-9]\d{0,15}$/.test(limitParam)
            || Number(limitParam) > Number.MAX_SAFE_INTEGER))
        return gvFail(400, 'invalid_limit',
          'limit bitte als positive Zahl (max. 100).');
      const limit = limitParam
        ? Math.min(Number(limitParam), 100) : 50;
      // Blockierte/gesperrte Absender ausblenden (eigene bleiben).
      const visible = `v.room_id=? AND v.deleted_at IS NULL
        AND (v.sender_id=? OR NOT EXISTS (
          SELECT 1 FROM blocks bl
           WHERE (bl.blocker_id=? AND bl.blocked_id=v.sender_id)
              OR (bl.blocker_id=v.sender_id AND bl.blocked_id=?)))`;
      const senderVisible = (r) => r.sender_id === me.id || gvEligible({
        id: r.sender_id, username: r.username, is_banned: r.is_banned,
        suspended_until: r.suspended_until,
        email_verified_at: r.email_verified_at,
        deactivated_at: r.deactivated_at, birthdate: r.birthdate,
        is_admin: r.is_admin, is_main_admin: r.is_main_admin,
        role: r.user_role });
      // Snapshot 93 (KI4): Erst limit+1 Zeilen holen und DANN
      // gesperrte Absender herausfiltern liess die Seite leer/
      // kurz zurueck (has_more=true, aber kein neuer Cursor) -
      // Polling kam nie an den ausgeblendeten Nachrichten
      // vorbei, neuere sichtbare blieben unerreichbar. Jetzt
      // in wachsenden Chargen nachladen, bis limit+1 sichtbare
      // da sind oder der Bestand erschoepft ist; has_more =
      // es gibt wirklich eine weitere sichtbare Nachricht.
      const collect = async (forward) => {
        const found = [];
        let cursor = forward ? Number(afterRaw)
          : (beforeRaw ? Number(beforeRaw) : null);
        let batch = limit + 1;
        while (found.length <= limit) {
          const sql = forward
            ? `SELECT ${gvSenderCols} ${gvSenderFrom}
                WHERE ${visible} AND v.id>? ORDER BY v.id ASC LIMIT ?`
            : `SELECT ${gvSenderCols} ${gvSenderFrom}
                WHERE ${visible} AND (? IS NULL OR v.id<?)
                ORDER BY v.id DESC LIMIT ?`;
          const binds = forward
            ? [roomId, me.id, me.id, me.id, cursor, batch]
            : [roomId, me.id, me.id, me.id, cursor, cursor, batch];
          const { results } = await env.DB.prepare(sql).bind(...binds).all();
          const rows = results || [];
          if (!rows.length) break;
          for (const r of rows) {
            cursor = r.id;
            if (senderVisible(r)) found.push(r);
            if (found.length > limit) break;
          }
          if (rows.length < batch) break; // Bestand erschoepft
          batch = Math.min(batch * 2, 1000);
        }
        return found;
      };
      if (afterRaw) { // Polling vorwaerts
        const found = await collect(true);
        return gvJson({ ok: true, room_id: roomId,
          has_more: found.length > limit,
          voice_messages: found.slice(0, limit)
            .map((r) => gvView(r, me.id)) });
      }
      const found = await collect(false);
      return gvJson({ ok: true, room_id: roomId,
        has_more: found.length > limit,
        voice_messages: found.slice(0, limit).reverse()
          .map((r) => gvView(r, me.id)) });
    }

    // ----- POST senden (Text-Chat bleibt daneben erlaubt) -----
    const qErr = gvQueryError(url, []); // Snapshot 93
    if (qErr) return qErr;
    const { body, error } = await gvReadBody(request);
    if (error) return error;
    if (['body', 'text', 'message', 'caption'].some((f) =>
          body[f] !== undefined && body[f] !== null
          && String(body[f]).trim() !== ''))
      return gvFail(400, 'voice_text_unsupported',
        'Hier nur Sprachnachricht. Text in den Spiel-Chat.');
    if (['recipient_id', 'recipient_user_id', 'pinned', 'anonymous',
        'scheduled_at', 'price', 'price_coins'].some((f) =>
          body[f] !== undefined && body[f] !== null && body[f] !== false))
      return gvFail(400, 'voice_unsupported',
        'Sprachnachrichten gehen an den ganzen Raum.');
    // Snapshot 92 (KI4): Unbekannte Felder (sender_id, room_id
    // eines anderen Raums, id, created_at, ...) wurden still
    // ignoriert - ehrlich ablehnen, nichts senden. Erlaubt ist
    // nur der Vertrag {audio_base64,mime,duration_ms,
    // client_msg_id} plus Aliase data_base64/audio{...}.
    const voiceAllowed = new Set(['audio_base64', 'data_base64', 'mime',
      'duration_ms', 'client_msg_id', 'audio']);
    const voiceUnknown = Object.keys(body)
      .filter((f) => body[f] !== undefined && !voiceAllowed.has(f));
    if (voiceUnknown.length)
      return gvFail(400, 'voice_unsupported_field',
        `Feld \u201e${voiceUnknown[0].replace(/[^A-Za-z0-9_-]/g, '').slice(0, 40)}\u201c `
        + 'wird bei Sprachnachrichten nicht verwendet und nicht still '
        + 'ignoriert.');
    if (body.audio !== undefined && body.audio !== null
        && (typeof body.audio !== 'object' || Array.isArray(body.audio)
          || Object.keys(body.audio).some((f) => !['audio_base64',
            'data_base64', 'mime', 'duration_ms'].includes(f))))
      return gvFail(400, 'voice_unsupported_field',
        'audio: nur audio_base64, mime, duration_ms erlaubt.');
    if (access.status === 'ended')
      return gvFail(409, 'room_ended', 'Dieser Spielraum ist beendet.');
    let clientMsgId = null;
    if (body.client_msg_id !== undefined && body.client_msg_id !== null
        && body.client_msg_id !== '') {
      if (typeof body.client_msg_id !== 'string'
          || !/^[A-Za-z0-9._:-]{1,64}$/.test(body.client_msg_id))
        return gvFail(400, 'invalid_client_msg_id', 'Ungültige client_msg_id.');
      clientMsgId = body.client_msg_id;
    }
    const nested = body.audio && typeof body.audio === 'object'
      && !Array.isArray(body.audio) ? body.audio : {};
    const aliasVals = (vals) => vals.filter((v) => v !== undefined && v !== null);
    const aliasConflict = [aliasVals([body.audio_base64, body.data_base64,
        nested.audio_base64, nested.data_base64]),
      aliasVals([body.mime, nested.mime]),
      aliasVals([body.duration_ms, nested.duration_ms])]
      .some((vals) => new Set(vals.map(String)).size > 1);
    if (aliasConflict)
      return gvFail(400, 'voice_conflicting_fields',
        'Widersprüchliche Angaben zur Sprachnachricht – bitte nur eine '
        + 'Angabe je Wert senden.');
    const v = validateGameVoiceAudio({
      audio_base64: body.audio_base64 ?? body.data_base64
        ?? nested.audio_base64 ?? nested.data_base64,
      mime: body.mime ?? nested.mime,
      duration_ms: body.duration_ms ?? nested.duration_ms });
    if (v.error) return v.error;
    const audioHash = await gvSha256(v.audio.data_base64);
    const duplicateResponse = async () => {
      if (!clientMsgId) return null;
      const dup = await env.DB.prepare(
        `SELECT ${gvSenderCols},v.audio_hash,v.deleted_at ${gvSenderFrom}
          WHERE v.room_id=? AND v.sender_id=? AND v.client_msg_id=?`)
        .bind(roomId, me.id, clientMsgId).first();
      if (!dup) return null;
      if (dup.audio_hash !== audioHash || dup.mime !== v.audio.mime
          || dup.duration_ms !== v.audio.duration_ms)
        return gvFail(409, 'client_msg_conflict',
          'Schon anders gesendet. Bitte neu aufnehmen.');
      return gvJson({ ok: true, id: dup.id, duplicate: true,
        deleted: !!dup.deleted_at,
        voice_message: dup.deleted_at ? null : gvView(dup, me.id) });
    };
    const dupRes = await duplicateResponse(); // Retry ohne Rate-Limit
    if (dupRes) return dupRes;
    const rl = (await gvRateLimit(env, me.id, 'send',
        GAME_VOICE.send_per_minute, 60))
      || (await gvRateLimit(env, me.id, 'send_day',
        GAME_VOICE.send_per_day, 86400));
    if (rl) return rl;
    // Insert nur mit noch bestehender Mitgliedschaft, offenem Raum
    // und ohne Host-Block (Race zwischen Pruefung und Insert).
    const inserted = await env.DB.prepare(
      `INSERT OR IGNORE INTO game_voice_messages
         (room_id,sender_id,mime,data_base64,byte_size,duration_ms,
          client_msg_id,audio_hash)
       SELECT ?,?,?,?,?,?,?,?
        WHERE EXISTS (SELECT 1 FROM game_room_members
                       WHERE room_id=? AND user_id=?)
          AND EXISTS (SELECT 1 FROM game_rooms
                       WHERE id=? AND status<>'ended')
          AND NOT EXISTS (SELECT 1 FROM blocks bl
                           JOIN game_rooms r2 ON r2.id=?
                          WHERE ((bl.blocker_id=? AND bl.blocked_id=r2.host_id)
                              OR (bl.blocker_id=r2.host_id AND bl.blocked_id=?))
                            AND r2.host_id<>?)`)
      .bind(roomId, me.id, v.audio.mime, v.audio.data_base64,
        v.audio.byte_size, v.audio.duration_ms, clientMsgId, audioHash,
        roomId, me.id, roomId, roomId, me.id, me.id, me.id).run();
    if (!(inserted.meta && inserted.meta.changes)) {
      const dup2 = await duplicateResponse(); // paralleler Retry
      if (dup2) return dup2;
      return gvFail(403, 'not_a_member',
        'Bitte zuerst dem Spielraum beitreten.');
    }
    const saved = await env.DB.prepare(
      `SELECT ${gvSenderCols} ${gvSenderFrom} WHERE v.id=?`)
      .bind(inserted.meta.last_row_id).first();
    // Snapshot 93 (KI4): Parallel schon wieder geloescht -
    // gesendet war sie, kein falsches 503 ("nichts gesendet").
    if (!saved)
      return gvJson({ ok: true, id: inserted.meta.last_row_id,
        duplicate: false, deleted: true, voice_message: null }, 201);
    return gvJson({ ok: true, id: saved.id, duplicate: false,
      voice_message: gvView(saved, me.id) }, 201);
  } catch (e) {
    console.error('game-voice', e && e.message);
    return unavailable();
  }
}

// ---------- Spiele-Raum verlassen (Snapshot 129, KI9) ----------
// NEUE REGEL Hats 23:08, NUR Spiele: Tabwechsel / App in den
// Hintergrund / Back = Spiele-Raum verlassen.
//   Host geht   -> Raum beendet UND geloescht (Nachrichten/Voice/
//                  Zustand/Mitglieder + Raumzeile), Liste zeigt
//                  ihn nie wieder, Beitritt per Code/ID tot.
//   Gast spielt -> Bot uebernimmt seinen Sitz (Punkte/Hand/Zug
//                  bleiben), Platz ist fuer einen Menschen per
//                  Bot-Uebernahme wieder frei, Spiel laeuft weiter.
//   Gast wartet / Zuschauer -> Mitgliedschaft weg, Platz frei.
//   Genau 1 Raum je Nutzer: wer einen Raum verlaesst, verlaesst
//   gleich alle anderen eigenen Spielraeume mit (Host-Raeume
//   werden dabei beendet/geloescht, Gast-Sitze an Bots gegeben).
//   Alte Raeume: cleanupStaleGameRooms loescht wartende und
//   laufende Raeume ohne Aktivitaet seit >2 h, damit die Liste
//   keine alten Raeume zeigt (Tab zu ohne Leave-Beacon).
// Vertrag: POST /api/game-rooms/<id>/leave (Alias
// /api/games/<id>/leave), Body optional {reason} mit reason in
// tab_switch|app_background|back|manual (Default manual),
// Antwort {ok,left,room_ended,room_deleted,bot_took_seat,
// seat_free,other_rooms_left,reason}. Idempotent: Retry/Beacon
// nach schon geloeschtem Raum = ok already_left, kein Leak ob
// der Raum je existierte. CSRF: x-flivanto-csrf-Header ODER
// exakter Same-Origin-Origin (sendBeacon kann keinen Header,
// Cross-Site-POST hat fremden Origin und wird abgelehnt).
// Integration (Koordinator, fremde Dateien): im Router VOR app.js
//   import { handleGameRoomLeave, cleanupStaleGameRooms }
//     from './game-engine.js';
//   if (/^(game-rooms|games)\/\d+\/leave$/.test(path))
//     return handleGameRoomLeave(request, env, path);
//   Liste (GET game-rooms): vorher cleanupStaleGameRooms(env).
// Frontend (games.js): visibilitychange hidden / pagehide /
// Back ruft Leave per fetch-keepalive oder sendBeacon auf.
export const GAME_ROOM_LEAVE = deepFreeze({
  triggers: ['tab_switch', 'app_background', 'back', 'manual'],
  host: 'room_ended_and_deleted',
  guest_playing: 'bot_takes_seat',
  guest_waiting: 'seat_free',
  spectator: 'member_removed',
  rooms_per_user: 1,
  stale_after_ms: 2 * 3600 * 1000, // 130 nur Nur-Host/ohne Mitglied; mit Gaesten 24h
  ended_after_ms: 24 * 3600 * 1000, // 133 beendete Raeume weg
  orphan_grace_ms: 15 * 60 * 1000, // 133 ohne Host-Mitglied (Erstell-Race)
  duplicate_host: 'keep_newest_without_guests', // 133
  list: 'no_ended_or_stale_rooms',
});
export function gameRoomLeavePlan({ isHost, status, role } = {}) {
  // 133: Schon beendet = nur Mitgliedschaft weg, Chat/Verlauf
  // bleibt bis Cleanup (>24h) fuer die anderen lesbar.
  // 142: Status-/Rollen-Varianten aus Altbestand ehrlich
  // lesen ('finished' wie 'ended' - Host loescht sonst Chat/
  // Verlauf eines beendeten Raums; 'lobby' wie 'waiting').
  const st142 = typeof status === 'string'
    ? status.trim().toLowerCase() : '';
  const role142 = typeof role === 'string'
    ? role.trim().toLowerCase() : '';
  if (st142 === 'ended' || st142 === 'finished') return 'member_removed';
  if (isHost === true) return 'room_ended_and_deleted';
  if ((st142 === 'playing' || st142 === 'active')
    && role142 === 'player') return 'bot_takes_seat';
  if (role142 === 'spectator') return 'member_removed';
  return 'seat_free';
}
const grNowIso = () => new Date().toISOString();
async function grDeleteRoom(env, roomId) {
  // Kinder explizit loeschen (FK-Cascade ist in D1 nicht in
  // jedem Altbestand garantiert), Raum zuletzt.
  for (const sql of [
    'DELETE FROM game_voice_messages WHERE room_id=?',
    'DELETE FROM game_room_messages WHERE room_id=?',
    'DELETE FROM game_room_state WHERE room_id=?',
    'DELETE FROM game_room_members WHERE room_id=?',
    'DELETE FROM game_rooms WHERE id=?']) {
    try { await env.DB.prepare(sql).bind(roomId).run(); }
    catch (e) { if (!/no such table/i.test(String(e?.message || e))) throw e; }
  }
}
export async function cleanupStaleGameRooms(env, now = Date.now()) {
  if (!env?.DB) return { deleted: 0, room_ids: [],
    healed_host_members: 0 };
  const nowMs = Number.isFinite(now) ? now : Date.now();
  const cutoff = new Date(nowMs
    - GAME_ROOM_LEAVE.stale_after_ms).toISOString();
  const dayCutoff = new Date(nowMs
    - GAME_ROOM_LEAVE.ended_after_ms).toISOString();
  const orphanCutoff = new Date(nowMs
    - GAME_ROOM_LEAVE.orphan_grace_ms).toISOString();
  const ids = new Set();
  // 135/137: Ersteller ist genau ein Mitglied (Spieler oder
  // gewaehlter Zuschauer, 153/KI23 s. unten).
  // fehlt die Mitgliedschaft ganz (Erstell-Race), wird der
  // Ersteller Mitglied, solange Raum oder Spielstand frisch
  // sind - auch mit Gaesten und im laufenden Spiel (137:
  // vorher nur leerer Warteraum, Raum wurde dann als Waise
  // geloescht). Aeltere Raeume ohne Ersteller-Mitglied und
  // ohne frischen Spielstand bleiben Waise (Host ist weg,
  // kein Wiederbeleben). Tolerant bei Alt-Schema.
  let healedHostMembers = 0;
  // 153/KI23: Zuschauer-Host ist echt (Checkbox/Rollenwechsel,
  // Start kennt Host ohne Sitz) - Cleanup darf ihn nicht bei
  // jedem Listen-Laden zum Spieler zwingen (Platz-Zahl kaputt,
  // Wahl weg). Geheilt wird nur fehlende Mitgliedschaft unten.
  try {
    const ins = await env.DB.prepare(
      `INSERT OR IGNORE INTO game_room_members(room_id,user_id,role)
       SELECT r.id,r.host_id,'player' FROM game_rooms r
       LEFT JOIN game_room_state st ON st.room_id=r.id
        WHERE r.status IN ('waiting','playing')
          AND (replace(COALESCE(r.updated_at,r.created_at),' ','T') >= ?
               OR replace(COALESCE(st.updated_at,''),' ','T') >= ?)
          AND NOT EXISTS(SELECT 1 FROM game_room_members m
                          WHERE m.room_id=r.id AND m.user_id=r.host_id)
          AND EXISTS(SELECT 1 FROM users u WHERE u.id=r.host_id)`)
      .bind(orphanCutoff, orphanCutoff).run();
    healedHostMembers += ins.meta?.changes || 0;
  } catch (e) {
    if (!/no such (table|column)/i.test(String(e?.message || e)))
      throw e;
    // Alt-Schema ohne State-Tabelle: Heilung nur ueber den
    // frischen Raum, statt gar nicht zu heilen.
    try {
      const ins = await env.DB.prepare(
        `INSERT OR IGNORE INTO game_room_members(room_id,user_id,role)
         SELECT r.id,r.host_id,'player' FROM game_rooms r
          WHERE r.status IN ('waiting','playing')
            AND replace(COALESCE(r.updated_at,r.created_at),' ','T') >= ?
            AND NOT EXISTS(SELECT 1 FROM game_room_members m
                            WHERE m.room_id=r.id AND m.user_id=r.host_id)
            AND EXISTS(SELECT 1 FROM users u WHERE u.id=r.host_id)`)
        .bind(orphanCutoff).run();
      healedHostMembers += ins.meta?.changes || 0;
    } catch (e2) {
      if (!/no such (table|column)/i.test(String(e2?.message || e2)))
        throw e2;
    }
  }
  // Jede Abfrage einzeln tolerant: Alt-Schema ohne ended_at darf
  // nicht den ganzen Cleanup (und damit die Liste) kippen.
  const collect = async (sql, binds) => {
    try {
      const { results } = await env.DB.prepare(sql).bind(...binds).all();
      for (const r of results || []) if (gvPosInt(r.id)) ids.add(r.id);
    } catch (e) {
      if (!/no such (table|column)/i.test(String(e?.message || e)))
        throw e;
    }
  };
  // 130/KI6: >2h nur ohne andere Menschen; mit Gaesten erst
  // >24h ohne Raum-/State-Aktivitaet (aktive Spiele nie weg).
  await collect(
    // 142: Solo-Raum nur stale, wenn auch der Spielstand alt
    // ist - room.updated_at bewegt sich bei Zuegen nicht, ein
    // aktives Solo-Spiel gegen Bots (frischer State) wurde
    // sonst nach 2 h mitten im Spiel geloescht.
    `SELECT r.id FROM game_rooms r
      LEFT JOIN game_room_state st ON st.room_id=r.id
      WHERE r.status IN ('waiting','playing')
        AND ((replace(COALESCE(r.updated_at,r.created_at),' ','T') < ?
              AND replace(COALESCE(st.updated_at,r.updated_at,r.created_at),' ','T') < ?
              AND NOT EXISTS(SELECT 1 FROM game_room_members m
                             WHERE m.room_id=r.id AND m.user_id<>r.host_id))
             OR (replace(COALESCE(r.updated_at,r.created_at),' ','T') < ?
                 AND replace(COALESCE(st.updated_at,r.created_at),' ','T') < ?))
      ORDER BY r.id ASC LIMIT 200`, [cutoff, cutoff, dayCutoff, dayCutoff]);
  // 133: Beendete Raeume >24h endgueltig weg (Liste/DB keine Leichen).
  await collect(
    `SELECT id FROM game_rooms WHERE status='ended'
      AND replace(COALESCE(ended_at,updated_at,created_at),' ','T') < ?
      ORDER BY id ASC LIMIT 200`, [dayCutoff]);
  // 133: Kein Host-Mitglied (Host weg ohne Beacon / gar keine
  // Mitglieder) = Raum beendet. 15 Min. Gnade, damit die
  // Erstell-Race (Raum vor Mitgliedschaft) nie geloescht wird;
  // die Liste zeigt solche Raeume ohnehin nicht (Host-Filter).
  await collect(
    `SELECT r.id FROM game_rooms r
      LEFT JOIN game_room_state st ON st.room_id=r.id
      WHERE r.status IN ('waiting','playing')
        AND replace(COALESCE(r.updated_at,r.created_at),' ','T') < ?
        AND replace(COALESCE(st.updated_at,r.updated_at,r.created_at),' ','T') < ?
        AND NOT EXISTS(SELECT 1 FROM game_room_members m
                       WHERE m.room_id=r.id AND m.user_id=r.host_id)
      ORDER BY r.id ASC LIMIT 200`, [orphanCutoff, orphanCutoff]);
  // 135: State frisch = Spiel laeuft noch, Raum nicht mitten
  // im Spiel loeschen, nur weil die Ersteller-Mitgliedschaft
  // in Altbestand fehlt (Liste zeigt ihn ohne Host ohnehin
  // nicht, Cleanup greift bei altem State).
  // 133: Doppelraeume desselben Hosts: neuester bleibt, aeltere
  // ohne andere Menschen weg. Mit Gaesten wird niemand gekickt
  // (Liste dedupliziert Anzeige, Leave raeumt den Rest).
  await collect(
    // 140: Doppel-Warteraum sofort weg (genau 1 Raum) - die
    // 15-Min.-Gnade liess zwei frische Raeume desselben Hosts
    // nebeneinander in der Liste stehen. Aktiv spielend mit
    // Gaesten + frischem State bleibt weiter geschuetzt.
    `SELECT r.id FROM game_rooms r
      LEFT JOIN game_room_state st ON st.room_id=r.id
      WHERE r.status IN ('waiting','playing')
        AND EXISTS(SELECT 1 FROM game_rooms n
                   WHERE n.host_id=r.host_id AND n.id>r.id
                     AND n.status IN ('waiting','playing'))
        AND (r.status='waiting'
             OR (replace(COALESCE(r.updated_at,r.created_at),' ','T') < ?
                 AND (replace(COALESCE(st.updated_at,r.updated_at,r.created_at),' ','T') < ?
                      OR NOT EXISTS(SELECT 1 FROM game_room_members m
                                     WHERE m.room_id=r.id AND m.user_id<>r.host_id))))
      ORDER BY r.id ASC LIMIT 200`, [orphanCutoff, orphanCutoff]);
  // 135: Keine Doppelraeume - aelterer Doppelraum geht auch
  // mit Gaesten weg, wenn er nur wartet oder sein Spielstand
  // alt ist (Host ist im neueren Raum). Aktiv spielender
  // Doppelraum mit frischem State wird nicht gekickt; die
  // Migration erzwingt genau 1 aktiven Raum je Ersteller.
  // 142: Genau 1 Raum auch umgekehrt - steht neben einem aktiv
  // spielenden Raum mit Gaesten+frischem State ein neuerer
  // leerer Warteraum desselben Hosts (Altbestand/Race), weicht
  // der leere Warteraum statt beide stehen zu lassen; Gaeste
  // im aktiven Spiel werden nie gekickt.
  await collect(
    `SELECT r.id FROM game_rooms r
      WHERE r.status='waiting'
        AND NOT EXISTS(SELECT 1 FROM game_room_members m
                       WHERE m.room_id=r.id AND m.user_id<>r.host_id)
        AND EXISTS(SELECT 1 FROM game_rooms o
                    LEFT JOIN game_room_state st ON st.room_id=o.id
                   WHERE o.host_id=r.host_id AND o.id<r.id
                     AND o.status='playing'
                     AND replace(COALESCE(st.updated_at,o.updated_at,o.created_at),' ','T') >= ?
                     AND EXISTS(SELECT 1 FROM game_room_members g
                                WHERE g.room_id=o.id AND g.user_id<>o.host_id))
      ORDER BY r.id ASC LIMIT 200`, [orphanCutoff]);
  const list = [...ids].slice(0, 200);
  // 137: Ein Loeschfehler (z. B. eine kaputte Kinder-Tabelle)
  // darf die restlichen alten Raeume nicht stehen lassen;
  // room_ids meldet nur echt Geloeschte, Rest beim naechsten
  // Cleanup erneut versucht.
  const deletedIds = [];
  for (const id of list) {
    try { await grDeleteRoom(env, id); deletedIds.push(id); }
    catch { /* naechster Cleanup versucht es erneut */ }
  }
  return { deleted: deletedIds.length, room_ids: deletedIds,
    healed_host_members: healedHostMembers };
}
async function grLeaveOne(env, me, room, role) {
  const plan = gameRoomLeavePlan({
    isHost: room.host_id === me.id, status: room.status, role });
  if (plan === 'member_removed'
    && (room.status === 'ended' || room.status === 'finished')) {
    // 133: Beendeten Raum nicht loeschen (Chat fuer andere).
    await env.DB.prepare(
      'DELETE FROM game_room_members WHERE room_id=? AND user_id=?')
      .bind(room.id, me.id).run();
    return { room_id: room.id, plan, room_ended: true,
      room_deleted: false, bot_took_seat: false, seat_free: true };
  }
  if (plan === 'room_ended_and_deleted') {
    await grDeleteRoom(env, room.id);
    return { room_id: room.id, plan, room_ended: true,
      room_deleted: true, bot_took_seat: false, seat_free: true };
  }
  let botSeat = null;
  let seatUnresolved140 = false; // 140 s. unten
  if (plan === 'bot_takes_seat') {
    // Sitz an Bot geben, Zustand versioniert speichern (Retry bei
    // parallelem Zug), Spiel laeuft ohne den Gast weiter.
    // 137: 12 statt 4 Versuche - bei Quiz/Memory antworten alle
    // gleichzeitig, 4 Versionskonflikte liessen einen Geist-Sitz
    // (Mensch weg, kein Bot, Zug haengt) zurueck.
    for (let attempt = 0; attempt < 12 && !botSeat; attempt++) {
      let row = null;
      try {
        row = await env.DB.prepare(
          'SELECT state,version FROM game_room_state WHERE room_id=?')
          .bind(room.id).first();
      } catch (e) {
        if (!/no such table/i.test(String(e?.message || e))) throw e;
      }
      if (!row) break;
      const st = parseState(row.state);
      const seat = st.players?.find((x) => !x.is_ai
        && x.user_id != null && String(x.user_id) === String(me.id));
      if (!seat) break;
      seatUnresolved140 = !st.game_over;
      const taken = seatToBot(st, seat.seat);
      if (!taken) {
        // 135: Kein Bot moeglich (Live-Marker/Altbestand) -
        // Sitz ehrlich als gegangen markieren statt Geist-
        // Sitz, der ewig am Zug haengt. Spiel vorbei: nur gehen.
        if (st.game_over) break;
        // seatToBot hat normalizeState laufen lassen (Spieler-
        // Objekte ersetzt) - Ziel frisch suchen, sonst landet
        // left auf einem Objekt, das nicht mehr im Zustand ist.
        const target135 = st.players.find((x) => x.seat === seat.seat);
        if (!target135) break;
        target135.left = true;
        normalizeState(st); // Zug geht an den naechsten Sitz
        const savedLeft = await env.DB.prepare(
          `UPDATE game_room_state SET state=?,version=version+1,updated_at=?
            WHERE room_id=? AND version=?`)
          .bind(JSON.stringify(st), grNowIso(), room.id,
            row.version).run();
        if (savedLeft.meta?.changes) { seatUnresolved140 = false; break; }
        continue; // Versionskonflikt: frisch lesen
      }
      const saved = await env.DB.prepare(
        `UPDATE game_room_state SET state=?,version=version+1,updated_at=?
          WHERE room_id=? AND version=?`)
        .bind(JSON.stringify(st), grNowIso(), room.id, row.version).run();
      if (saved.meta?.changes) {
        botSeat = taken; seatUnresolved140 = false;
        const bots = st.players.filter((x) => x.is_ai && !x.left).length;
        await env.DB.prepare(
          'UPDATE game_rooms SET ai_fillers=?,updated_at=? WHERE id=?')
          .bind(bots, grNowIso(), room.id).run().catch(() => {});
        await env.DB.prepare(
          `INSERT INTO game_room_messages(room_id,user_id,kind,body)
           VALUES(?,NULL,'system',?)`)
          .bind(room.id, `🤖 ${taken.bot_name} (KI) übernimmt einen Platz.`)
          .run().catch(() => {});
      }
    }
  }
  if (seatUnresolved140) {
    // 140: Bot-Uebernahme nach allen Retrys gescheitert -
    // Sitz ehrlich als gegangen markieren (weitere Retrys),
    // sonst werfen statt Mitgliedschaft zu loeschen und einen
    // Geist-Sitz (Mensch weg, kein Bot, Zug haengt) zu lassen.
    // Mitgliedschaft bleibt dann, ein Retry kann gelingen.
    for (let attempt = 0; attempt < 12 && seatUnresolved140; attempt++) {
      const row = await env.DB.prepare(
        'SELECT state,version FROM game_room_state WHERE room_id=?')
        .bind(room.id).first().catch(() => null);
      if (!row) { seatUnresolved140 = false; break; }
      const st = parseState(row.state);
      const target = st.players?.find((x) => !x.is_ai
        && x.user_id != null && String(x.user_id) === String(me.id));
      if (!target || st.game_over) { seatUnresolved140 = false; break; }
      target.left = true;
      normalizeState(st);
      const saved = await env.DB.prepare(
        `UPDATE game_room_state SET state=?,version=version+1,updated_at=?
          WHERE room_id=? AND version=?`)
        .bind(JSON.stringify(st), grNowIso(), room.id, row.version).run()
        .catch(() => null);
      if (saved?.meta?.changes) seatUnresolved140 = false;
    }
    if (seatUnresolved140) throw new Error('bot_takeover_failed');
  }
  await env.DB.prepare(
    'DELETE FROM game_room_members WHERE room_id=? AND user_id=?')
    .bind(room.id, me.id).run();
  // Kein Mensch mehr im Raum (Host-Mitgliedschaft fehlt/Altbestand):
  // Raum nicht als Geist in der Liste stehen lassen.
  const left = await env.DB.prepare(
    `SELECT (SELECT COUNT(*) FROM game_room_members WHERE room_id=?) AS members,
            host_id FROM game_rooms WHERE id=?`)
    .bind(room.id, room.id).first().catch(() => null);
  if (left && !left.members && room.status !== 'ended'
    && room.status !== 'finished') { // 142: s. oben
    await grDeleteRoom(env, room.id);
    return { room_id: room.id, plan, room_ended: true,
      room_deleted: true, bot_took_seat: !!botSeat,
      bot_name: botSeat?.bot_name || null, seat_free: true };
  }
  return { room_id: room.id, plan, room_ended: false,
    room_deleted: false, bot_took_seat: !!botSeat,
    bot_name: botSeat?.bot_name || null, seat_free: true };
}
// 140: Genau 1 Raum - andere eigene Raeume mit verlassen.
// Auch beim already_left-Retry (Hauptraum schon weg, ein
// anderer war beim ersten Versuch fehlgeschlagen): vorher
// meldete der Retry other_rooms_left:0 und raeumte nie nach.
async function grLeaveOthers140(env, me, exceptRoomId) {
  let left = 0, failed = 0;
  const others = await env.DB.prepare(
    `SELECT r.id,r.host_id,r.status,r.game_type,m.role
       FROM game_rooms r
       LEFT JOIN game_room_members m
         ON m.room_id=r.id AND m.user_id=?
      WHERE r.id<>? AND r.status IN ('waiting','playing')
        AND (m.user_id IS NOT NULL OR r.host_id=?)`)
    .bind(me.id, exceptRoomId, me.id).all()
    .catch(() => ({ results: [] }));
  for (const other of others.results || []) {
    try {
      await grLeaveOne(env, me, other, other.role || 'player');
      left++;
    } catch { failed++; }
  }
  return { left, failed };
}
export async function handleGameRoomLeave(request, env, path, options = {}) {
  const unavailable = () => gvFail(503, 'room_leave_unavailable',
    'Verlassen gerade nicht möglich.');
  try {
    if (!env?.DB || !request) return unavailable();
    const url = new URL(request.url);
    let p = typeof path === 'string' && path ? path : url.pathname;
    p = p.split('?')[0].replace(/^\/+/, '').replace(/^api\//, '')
      .replace(/\/{2,}/g, '/').replace(/\/+$/, '');
    const seg = p ? p.split('/') : [];
    if (!((seg[0] === 'game-rooms' || seg[0] === 'games')
        && gvPosInt(seg[1]) && seg[2] === 'leave' && seg.length === 3))
      return gvFail(404, 'not_found', 'Route nicht gefunden');
    const roomId = gvPosInt(seg[1]);
    if (String(request.method || '').toUpperCase() !== 'POST')
      return gvFail(405, 'method_not_allowed', 'Methode nicht erlaubt.');
    // CSRF: Header (fetch) oder exakter Same-Origin-Origin
    // (sendBeacon bei Tabwechsel/Hintergrund, kein Header moeglich).
    const origin = request.headers.get('origin');
    const beaconOk = !!origin
      && origin.replace(/\/$/, '') === url.origin
      && request.headers.get('sec-fetch-site') !== 'cross-site';
    if (!gvCsrfOk(request, env) && !beaconOk)
      return gvFail(403, 'csrf', 'Anfrage abgelehnt.');
    const qErr = gvQueryError(url, []);
    if (qErr) return qErr;
    // Body klein + optional (Beacon sendet evtl. text/plain JSON).
    let reason = 'manual';
    const text = await request.text().catch(() => '');
    if (text && text.length > 1024)
      return gvFail(413, 'body_too_large', 'Anfrage zu groß.');
    if (text && text.trim()) {
      let body;
      try { body = JSON.parse(text); } catch {
        return gvFail(400, 'invalid_json', 'Ungültige Anfrage.');
      }
      if (!body || typeof body !== 'object' || Array.isArray(body)
          || Object.keys(body).some((k) => k !== 'reason'))
        return gvFail(400, 'room_leave_unsupported',
          'Ungültige Anfrage. Du bist noch im Raum.');
      if (body.reason !== undefined && body.reason !== null) {
        if (!GAME_ROOM_LEAVE.triggers.includes(body.reason))
          return gvFail(400, 'invalid_leave_reason',
            'Ungültiger Grund. Du bist noch im Raum.');
        reason = body.reason;
      }
    }
    await gvEnsureTables(env); // rate_limits-Tabelle
    let me = options && typeof options === 'object' ? options.user : null;
    const trusted = !!me;
    if (!me) me = await sessionUser(env, request);
    if (!me || !gvPosInt(me.id))
      return gvFail(401, 'login_required', 'Bitte zuerst anmelden');
    // 134: Kein Eligibility-Gate beim Verlassen (Bann/unbestaetigt/
    // fehlendes Geburtsdatum darf Host-Raum nicht einfrieren).
    void trusted;
    me = { ...me, id: gvPosInt(me.id) };
    const rl = await gvRateLimit(env, me.id, 'room_leave', 60, 60);
    if (rl) return rl;
    const room = await env.DB.prepare(
      'SELECT id,host_id,status,game_type FROM game_rooms WHERE id=?')
      .bind(roomId).first().catch(() => null);
    const mine = room ? await env.DB.prepare(
      'SELECT role FROM game_room_members WHERE room_id=? AND user_id=?')
      .bind(roomId, me.id).first().catch(() => null) : null;
    if (!room || (!mine && room.host_id !== me.id)) {
      // Idempotent + kein Existenz-Leak (Beacon-Retry nach
      // Loeschung), aber 140: andere eigene Raeume trotzdem
      // verlassen (Tab/App weg = genau 1 Raum, s. Helper).
      const others140 = await grLeaveOthers140(env, me, roomId);
      await cleanupStaleGameRooms(env).catch(() => {});
      return gvJson({ ok: true, left: true, already_left: true,
        room_id: roomId, room_ended: true, room_deleted: true,
        bot_took_seat: false, seat_free: true,
        other_rooms_left: others140.left,
        other_rooms_failed: others140.failed, reason });
    }
    const result = await grLeaveOne(env, me, room, mine?.role || 'player');
    // Genau 1 Raum: alle anderen eigenen Spielraeume mit
    // verlassen (137: je Raum weiter, Fehler ehrlich zaehlen;
    // 140: Helper, already_left-Retry raeumt jetzt auch nach).
    const others140 = await grLeaveOthers140(env, me, roomId);
    const otherRoomsLeft = others140.left;
    const otherRoomsFailed = others140.failed;
    await cleanupStaleGameRooms(env).catch(() => {});
    return gvJson({ ok: true, left: true, already_left: false,
      ...result, other_rooms_left: otherRoomsLeft,
      other_rooms_failed: otherRoomsFailed, reason });
  } catch (e) {
    console.error('game-room-leave', e && e.message);
    return unavailable();
  }
}
