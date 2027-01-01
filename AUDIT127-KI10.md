# AUDIT127-KI10 – Snapshot 127, Aufgaben 8191–8200

Nicht veröffentlicht, kein Git, kein Deploy. Nur bearbeitet:
`logo.svg`, `icon.svg`, `icon-maskable.svg` + diese Datei.
APK/Icon-PNG/Version macht der Integrator (siehe unten) – die
vorhandenen PNGs im Ordner sind noch Stand Snapshot 126.

## Entfernt
- Altes Snapshot-126-Logo/Icon-Design komplett ersetzt, keine
  `*126`-IDs/Reste mehr in den drei SVGs.

## Hinzugefügt / Neu (eigenes Design, keine fremden Assets)
- **8191 Logo:** `logo.svg` (680×200). Links Icon-Kachel, rechts
  Wortmarke „Fli**vanto**" (vanto Gelb→Orange→Pink), darunter
  Live-Puls-Linie, die in Swipe-Chevrons + Dating-Herz endet,
  goldener Würfel (5 Augen, −14°) rechts, Farb-Punkte unten.
- **8192 Icon:** `icon.svg` (512×512, Ecken rx=112 geclippt).
  Neu/besser als 126: Dating-Kartenstapel (zwei gedrehte Karten
  Pink/Teal) hinter der Chat-Blase = Swipe-Andeutung, ein einziges
  fettes F als ein Pfad (Gelb→Orange→Pink→Violett, weiße Kontur,
  Glanzstreifen) statt drei Einzelteilen → klein besser lesbar,
  weniger Hintergrund-Deko (nur Glows, ein Band, Punkte/Stern).
- **8193 Elemente (alle gefordert, IDs `*127`):** F in Chat-Blase
  (`chat127`/`f127mark`, Blase mit Schwanz unten links, Rim
  Teal→Weiß→Pink), Herz am Live-Puls (`live127pulse` endet vor
  `heart127`), Dating-Herz mit Swipe-Chevrons links Teal / rechts
  Gelb (`dating127`) + Kartenstapel (`swipeCards127`), Live-Punkt
  oben links (`live127`, roter Kern + Ringe), grüner Mikro-Knopf
  unten links (`mic127`, #12b76a), goldener Würfel unten rechts
  (`dice127`, 5 Augen statt 6 = klein klarer, −14° statt +16°).
- **8194 Maskable:** `icon-maskable.svg` (512×512), Hintergrund
  vollflächig opak ohne Rundungs-Clip, Motiv 80 % zentriert
  (`translate(51.2 51.2) scale(.8)`) = Safe-Zone eingehalten.
- **8195 Klein lesbar:** dicke Konturen (11–17), große Badges
  (Mikro r=56, Würfel 108, Live r=32), keine feinen Details,
  hoher Kontrast auf dunklem Grund (#070124-Bereich).
- **8196–8199 Prüfung:** XML valide (ElementTree), viewBox
  logo 680×200 / icons 512×512, alle IDs eindeutig, alle
  `url(#…)`-Referenzen vorhanden, keine externen Assets/Links/
  `<image>`/`href`, alle Pflicht-Element-IDs vorhanden.
  100×3 Checks = **300, 0 Fehler**. SHA-256:
  logo `a0ad6565…`, icon `662f13b0…`, maskable `f8f03205…`.
  Hinweis: kein SVG-Renderer auf dieser Maschine (kein
  rsvg-convert/Inkscape/cairosvg/sharp), daher keine Pixel-
  Sichtprüfung durch KI10 – Integrator bitte PNGs ansehen.
- **8200 Diese Datei** mit Bau-Anleitung für den Integrator.

## Für den Integrator: PNG + APK daraus bauen
Vorhandene Skripte (gesucht): im Snapshot-Ordner nur
`make-deploy.sh` (kein Icon-/PNG-Schritt); in
`~/workspace/flivanto/` kein aktuelles Icon-Skript (nur alt
`snapshot110-ki1/make-logo.py`); APK-Verfahren:
`~/workspace/flivanto/android-apk/build.sh`. Snapshot 126 hat
PNGs per PIL-Redraw mit 4× Supersampling erzeugt (AUDIT126-KI10);
PIL 10.2 ist da, kann aber kein SVG parsen. Entweder Renderer
nutzen (z. B. `rsvg-convert -w 512 -h 512 icon.svg -o icon-512.png`
bzw. cairosvg/resvg/sharp, falls verfügbar/installierbar) oder
wie 126 per PIL nachzeichnen. Ziel-Dateien (Namen aus
`manifest.webmanifest` + `deploy-allowlist.txt`):
`icon-180.png`, `icon-192.png`, `icon-512.png` aus `icon.svg`,
`icon-maskable-512.png` aus `icon-maskable.svg` (opak, Ecken
nicht transparent). Danach `?v=` in manifest/index/sw auf neue
Version ziehen (andere KI/Integrator).

APK: neues `icon-512.png` nach
`~/workspace/flivanto/android-apk/app/src/main/res/mipmap-xxxhdpi/ic_launcher.png`
kopieren (Manifest: `android:icon="@mipmap/ic_launcher"`), in
`android-apk/build.sh` `OUT` auf
`deploy-snapshot127/flivanto.apk` und `--version-code/--version-name`
auf die neue Version setzen (Skript steht noch auf
snapshot119 / 40 / 4.7), dann `build.sh` laufen lassen (javac/d8/
aapt2/zipalign/apksigner, gleicher Release-Schlüssel in
`android-apk/signing/`, keine Secrets ausgeben). Prüfen:
apksigner verify + Zertifikat wie Vorversion, zipalign -c,
`aapt2 dump badging`, APK-Icon = neues icon-512, keine `.idsig`.
Zum Schluss `app-version.json` (Version + sha256 der APK)
aktualisieren und `make-deploy.sh` laufen lassen.

## Offen
- Integrator: PNGs neu rendern + Sichtprüfung (auch klein,
  z. B. 48 px), APK bauen, Version/`?v=` bumpen, veröffentlichen.
- Handy-Prüfung (neues Home-Screen-Icon, Update) nach Release.
