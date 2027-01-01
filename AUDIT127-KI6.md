# AUDIT127-KI6 (Aufgaben 8151–8160, Home/Dating-Swipe soweit Shell)

Nicht veröffentlicht. Nur `index.html` geändert, diese Datei neu.
`sw.js`/Version/`?v=`/Logo/APK nicht angefasst (Integrator).
Swipe-UI selbst (Karte, Nein/Ja/Super-Like-Knöpfe, Undo, Filter,
Matches, Wer mag mich, Boost) liegt in `profile/` — fremde Datei,
hier nur Shell-Seite (Home-Karte, Dating-Reiter/Gate, Routing,
Auto-Live, Neustart) geprüft/repariert.

## Aufgaben
- 8151–8154 Swipe/Undo/Filter/Matches/Wer-mag-mich/Boost/keine
  Fake-Profile: Shell-Einstieg Dating nur mit eigenem Profil
  (Reiter + Home-Karte initial hidden, nur bei
  dating_profile_created===true, sonst Profil/Home). Read-only
  in profile.js verifiziert: Karte trägt testBotBadge,
  Leerstand ehrlich „keine weiteren Profile“, kein Fake-Profil
  in der Shell. **Offen für Profil-KI:** `bindSwipeGesture`
  wertet nur dx aus (links Nein/rechts Ja), Hoch=Super-Like
  fehlt in der Geste (Knopf ⭐ existiert), Hinweistext nennt
  nur rechts/links.
- 8155 Auto-Live-Pill Online/Offline/n live (mind. ab 30)/
  Warten/Gesperrt/Update + Badge + Home-Live-Karte, 20-s-Poll,
  Pause versteckt, sofort bei online/Rückkehr/pageshow.
- 8156 Sanfter Neustart nie Eingabe/Live/Spiel/Anruf/Aufnahme,
  nie offline, Banner Jetzt/Später, Loop-Guard 2/5 Min.
- 8157 Kern Nav exakt Home/Dating/Chat/Live/Spiele/Profil,
  Home-Karten Dating/Chat/Live/Spiele + Profil/Wallet/
  Geschenke/Support/Admin.
- 8158 News: **kein Snapshot-127-Platzhalter vorhanden**
  (oben steht 126, Version 2027.01.01-122) — daher nichts
  ergänzt und keine Versionstexte geändert. Integrator/KI mit
  Platzhalter: Repariert-Zeilen unten übernehmen.
- 8159/8160 Echte Fehler repariert + getestet (s. u.).

## Echte Bugs gefixt (nur index.html)
1. **Dating-Guard umgehbar:** `go()`/Verlauf verlangten
   `?view=dating` als ersten Parameter; `?x=1&view=dating`
   und `?view=%64ating` öffneten Dating ohne eigenes Profil
   (Profil-Seite liest per URLSearchParams), umgekehrt galt
   `?view=profile&view=dating` fälschlich als Dating.
   Jetzt `srcView()`/`isDatingSrc()` (erster Wert, dekodiert)
   in `go()`, `navApply()` (Zurück/Vor), `setDatingMenu()`,
   `navKey()`, `frameLabel()`.
2. **Home-Live-Karte unehrlich bei 429:** zeigte während der
   Wartezeit die alte Live-Zahl als frisch (Pill/Badge waren
   schon Warten/weg). Jetzt „Warten – Live-Stand kurz
   pausiert“.
3. **Konto-Race Dating-Stand:** veraltete Erfolgsantwort des
   alten Kontos löschte die 429-Wartezeit des neuen Kontos
   (`datingRetryAt=0` vor Stale-Check). Jetzt erst nach
   Stale-Check.
4. **Regler/Farbe als Eingabe:** geänderter Range/Color mit
   ausdrücklichem `value`-Standard (Bild-Zuschnitt/Filter)
   zählte unfokussiert nicht als busy, Auto-Neustart warf die
   Änderung weg. Jetzt busy bei `value!==defaultValue`;
   ohne Standardwert weiter nur Fokus (kein Ewig-Busy).

## Tests
- Eigene Suite `/tmp/test127ki6.js`: **58/58** (isDatingSrc-
  Matrix inkl. Bypass-/Doppel-Parameter-/Hash-/Case-Fälle,
  navKey/frameLabel, Nav-Reihenfolge, Dating hidden, Pill-
  Texte, 429-Home-Meta, busy live/spiel/aufnahme/anruf,
  nie-offline, Stale-Reihenfolge, News oben 126 mit
  Entfernt/Hinzugefügt/Repariert, VERSION unverändert,
  Syntax beider Shell-Skripte via `new Function`).
- index.html SHA-256 danach:
  `65635c506b0df9127edbb695bf77850bea67836e8a09e7bb7a4e9de3a7ab66d3`
- Offen Integrator/andere KIs: News-127-Platzhalter + neues
  Logo/APK/sw.js, Hoch-Swipe in profile.js, Handy-Test.
