#!/bin/sh
# Snapshot 150 Version 2027.01.02-146 Aufgaben10401-10900 (50 KIs)
# NICHT veroeffentlicht (Integrator):
# sauberer Deploy aus der
# Allowlist (nie Arbeitsordner: schema/migrations/Doku
# bleiben draussen). src -> functions/_src (Unterstrich =
# keine Route, nie oeffentlich /src), Entry-Import
# ../_src/router.js hart verifiziert, functions/_src im
# Arbeitsordner muss exakt src entsprechen. games: genau
# mensch3d150, 148/alt verboten. Hart geprueft:
# functions/_src=src (genau 7 Module), genau 8 Spiele,
# Geloeschtes bleibt 410 (kein Deploy-Ordner/302 dafuer),
# nur Roboter-Haken (kein Captcha-Widget), Download/
# Domain/Spam ehrlich im Text. Fehler loescht den
# halben Deploy-Ordner. Aufruf: ./make-deploy.sh <ziel>
# (Ziel leer/neu, nicht im Snapshot-Ordner).
set -eu
set -f # 116: BADFIND-Muster nie per Glob expandieren
SRC=$(CDPATH= cd -- "$(dirname -- "$0")" && pwd)
OUT=${1:?Zielordner angeben, z. B. ../deploy-snapshot116-live}
case "$OUT" in
  /*) ;;
  *) OUT=$(pwd)/$OUT ;;
esac
if [ "$OUT" = "$SRC" ] || [ "${OUT#"$SRC"/}" != "$OUT" ]; then
  echo "FEHLER: Ziel darf nicht der Snapshot-Ordner oder darin sein" >&2
  exit 1
fi
if [ -e "$OUT" ] && [ -n "$(ls -A "$OUT" 2>/dev/null)" ]; then
  echo "FEHLER: Zielordner ist nicht leer: $OUT" >&2
  exit 1
fi
# 133 Integrator: functions/_src liegt im Deploy/Repo (Cloudflare
# Build braucht es), muss aber exakt src/ entsprechen, sonst stale.
if [ -e "$SRC/functions/_src" ]; then
  if ! diff -qr "$SRC/src" "$SRC/functions/_src" >/dev/null 2>&1; then
    echo "FEHLER: functions/_src != src (stale, neu kopieren)" >&2
    exit 1
  fi
fi
mkdir -p "$OUT"
# 121/7576: halber Deploy-Ordner darf nie liegen bleiben.
# OUT ist hier geprueft leer/neu und nicht SRC/darin.
trap 'rc=$?; if [ "$rc" -ne 0 ]; then rm -rf "$OUT"; fi; exit "$rc"' EXIT
seen=' '
have_functions=0
have_src_map=0
while IFS= read -r line || [ -n "$line" ]; do
  p=$(printf '%s' "$line" | tr -d '\r' | sed 's/^ *//;s/ *$//')
  case "$p" in ''|'#'*) continue ;; esac
  dest=$p
  case "$p" in
    *' -> '*)
      dest=${p#*' -> '}
      p=${p%%' -> '*}
      ;;
  esac
  case "$p" in
    /*|*\\*|..|../*|*/..|*/../*|.|./*|*/./*|*/.|*//*|*/)
      echo "FEHLER: Allowlist-Pfad verboten: $p" >&2; exit 1 ;;
  esac
  case "$dest" in
    /*|*\\*|..|../*|*/..|*/../*|.|./*|*/./*|*/.|*//*|*/)
      echo "FEHLER: Allowlist-Ziel verboten: $dest" >&2; exit 1 ;;
  esac
  if [ "$dest" != "$p" ] && [ "$p -> $dest" != 'src -> functions/_src' ]; then
    echo "FEHLER: Allowlist-Umleitung verboten: $p -> $dest" >&2
    exit 1
  fi
  case "$p" in
    create|create/*|feed|feed/*|youtube|youtube/*|yt|yt/*|\
    filter|filter/*|filters|filters/*|vorlagen|vorlagen/*|\
    templates|templates/*|effekte|effekte/*|effects|effects/*|\
    videochat|videochat/*|social|social/*|social-login|\
    social-login/*|captcha|captcha/*|turnstile|turnstile/*|\
    posts|posts/*|highlights|highlights/*|videos|videos/*|\
    own-videos|own-videos/*|studio|studio/*|explore|explore/*|\
    shorts|shorts/*|reels|reels/*|stories|stories/*|\
    upload|upload/*|schema.sql|migrations|migrations/*)
      echo "FEHLER: geloescht (410), nicht deployen: $p" >&2; exit 1 ;;
  esac
  if [ "$p" = 'src' ] && [ "$dest" = 'src' ]; then
    echo "FEHLER: src darf nie als /src deployed werden" >&2
    exit 1
  fi
  case "$seen" in
    *" $dest "*)
      echo "FEHLER: Allowlist-Ziel doppelt: $dest" >&2; exit 1 ;;
  esac
  seen="$seen$dest "
  if [ ! -e "$SRC/$p" ]; then
    echo "FEHLER: Allowlist-Pfad fehlt: $p" >&2
    exit 1
  fi
  if [ -L "$SRC/$p" ] || [ -n "$(find "$SRC/$p" -type l -print -quit 2>/dev/null)" ]; then
    echo "FEHLER: Symlink in Allowlist-Pfad: $p" >&2
    exit 1
  fi
  # 120/7480: Hardlink an der Quelle (schema.sql als
  # games/evil.js) - cp wuerde Inhalt mit nlink=1 kopieren,
  # die Ziel-Pruefung unten saehe ihn nicht mehr.
  if [ -n "$(find "$SRC/$p" -type f -links +1 -print -quit 2>/dev/null)" ]; then
    echo "FEHLER: Hardlink in Allowlist-Pfad: $p" >&2
    exit 1
  fi
  mkdir -p "$OUT/$(dirname -- "$dest")"
  # 133: functions enthaelt schon _src, src->functions/_src
  # darf nicht verschachteln: Ziel vorher leeren.
  if [ "$p -> $dest" = 'src -> functions/_src' ]; then
    rm -rf "$OUT/functions/_src"
  fi
  cp -R "$SRC/$p" "$OUT/$dest"
  [ "$p" = 'functions' ] && have_functions=1
  [ "$p -> $dest" = 'src -> functions/_src' ] && have_src_map=1
done < "$SRC/deploy-allowlist.txt"
if [ "$have_functions" != 1 ] || [ "$have_src_map" != 1 ]; then
  echo "FEHLER: Allowlist braucht functions + src -> functions/_src" >&2
  exit 1
fi
ENTRY="$OUT/functions/api/[[path]].js"
if [ ! -f "$ENTRY" ] || [ ! -f "$OUT/functions/_src/router.js" ] \
    || [ ! -f "$OUT/functions/_src/firewall.js" ]; then
  echo "FEHLER: Deploy-Entry oder functions/_src fehlt" >&2
  exit 1
fi
# 135: functions/_src vollstaendig (alle 7 Module), kein /src.
for mod in app chatrooms firewall game-engine legacy moderation router; do
  if [ ! -f "$OUT/functions/_src/$mod.js" ]; then
    echo "FEHLER: functions/_src/$mod.js fehlt im Deploy" >&2; exit 1
  fi
done
if [ -e "$OUT/src" ]; then
  echo "FEHLER: /src darf nie im Deploy sein" >&2; exit 1
fi
# 138/KI10: Middleware muss _src/firewall importieren und
# functions/_src im Deploy byte-genau src entsprechen.
if ! grep -q "from './_src/firewall.js'" "$OUT/functions/_middleware.js"; then
  echo "FEHLER: _middleware importiert nicht ./_src/firewall.js" >&2; exit 1
fi
if ! diff -qr "$SRC/src" "$OUT/functions/_src" >/dev/null 2>&1; then
  echo "FEHLER: Deploy functions/_src != src" >&2; exit 1
fi
# 148/KI10 10291-10300: keine Konfliktmarker, keine CDN-
# Links (eigenes CSS/JS, kein Fake), Middleware+API da.
if [ ! -f "$OUT/functions/_middleware.js" ] \
    || [ ! -f "$OUT/functions/api/[[path]].js" ]; then
  echo "FEHLER: functions/_middleware.js oder api-Eintrag fehlt" >&2; exit 1
fi
if grep -R -E -q '^(<{7}|={7}|>{7})( |$)' "$OUT" --exclude=flivanto.apk; then
  echo "FEHLER: Konfliktmarker im Deploy" >&2; exit 1
fi
if grep -R -i -E -q 'cdn\.jsdelivr|unpkg\.com|cdnjs|fonts\.googleapis|fonts\.gstatic|tailwindcss|bootstrapcdn|https?://cdn\.' \
    "$OUT/index.html" "$OUT/chat" "$OUT/live" "$OUT/games" "$OUT/profile" "$OUT/sw.js" "$OUT/fehler.js"; then
  echo "FEHLER: CDN-Link im Deploy (eigenes CSS/JS Pflicht)" >&2; exit 1
fi
# 148: Web-Version ueberall 2027.01.02-146, kein ?v=146,
# News 150 oben genau 1x, Home Neu in 150, genau 1x const VERSION,
# Deploy genau 39 Dateien inkl. functions/_src+mensch3d150
# (143: 3x = SyntaxError/Shell tot), Nav Home/Dating/Live/
# Chat/Spiele/Profil, keine doppelten Script-Refs Spiele, APK 5.7/50 + Hash, Update
# nur Neustart (kein self.skipWaiting/clients.claim im SW),
# Beta-Text sichtbar (gateNote-Zeile, nicht nur News/Kommentar).
if ! grep -q "VERSION='2027.01.02-146'" "$OUT/sw.js" \
    || ! grep -q "const VERSION='2027.01.02-146'" "$OUT/index.html" \
    || ! grep -q "V='2027.01.02-146'" "$OUT/fehler.js" \
    || ! grep -q '"webVersion": "2027.01.02-146"' "$OUT/app-version.json" \
    || ! grep -q '"version": "2027.01.02-146"' "$OUT/index.html" \
    || ! grep -q 'Neu in 150' "$OUT/index.html" \
    || ! grep -q '?v=146' "$OUT/manifest.webmanifest"; then
  echo "FEHLER: Version nicht 2027.01.02-146 ueberall" >&2
  exit 1
fi
if grep -R -E -q '\?v=144["'"'"']' "$OUT/index.html" "$OUT/chat" "$OUT/live" \
    "$OUT/games" "$OUT/profile" "$OUT/manifest.webmanifest" "$OUT/sw.js"; then
  echo "FEHLER: alte Referenz ?v=144 im Deploy" >&2; exit 1
fi
n_ver=$(grep -c "const VERSION='2027.01.02-146'" "$OUT/index.html" || true)
if [ "$n_ver" != 1 ]; then
  echo "FEHLER: index braucht genau 1x const VERSION -145, gefunden: $n_ver" >&2; exit 1
fi
nav_order=$(grep -o 'data-nav="[a-z]*"' "$OUT/index.html" | head -n 5 | tr '\n' ' ')
if [ "$nav_order" != 'data-nav="home" data-nav="dating" data-nav="live" data-nav="chat" data-nav="profil" ' ]; then
  echo "FEHLER: Nav-Reihenfolge nicht Home/Dating/Live/Chat/Profil (5 Tabs, Spiele-Karte Home): $nav_order" >&2; exit 1
fi
if ! grep -q 'id="navDating" hidden' "$OUT/index.html"; then
  echo "FEHLER: Dating-Nav muss ohne Dating-Profil versteckt starten" >&2; exit 1
fi
for dupf in "$OUT/games/index.html" "$OUT/live/index.html" "$OUT/index.html" "$OUT/chat/index.html" "$OUT/profile/index.html"; do
  dup_src=$(grep -o '<script src="[^"]*"' "$dupf" | sort | uniq -d)
  if [ -n "$dup_src" ]; then
    echo "FEHLER: doppelte Script-Refs in $dupf: $dup_src" >&2; exit 1
  fi
done
if grep -q 'self.skipWaiting\|clients.claim' "$OUT/sw.js" \
    || ! grep -q '"apkUpdateForce": false' "$OUT/app-version.json" \
    || ! grep -q '"updateHintDuringUse": false' "$OUT/app-version.json" \
    || ! grep -q '"updateMode": "web-live-on-restart"' "$OUT/app-version.json" \
    || ! grep -q '"versionName": "5.7"' "$OUT/app-version.json" \
    || ! grep -q '"versionCode": 50' "$OUT/app-version.json"; then
  echo "FEHLER: Update/APK-Regel verletzt (nur Neustart, APK 5.7/50 kein Zwang)" >&2
  exit 1
fi
apk_sha=$(sha256sum "$OUT/flivanto.apk" 2>/dev/null | cut -d' ' -f1)
if [ -z "$apk_sha" ]; then
  apk_sha=$(shasum -a 256 "$OUT/flivanto.apk" | cut -d' ' -f1)
fi
if ! grep -q "\"sha256\": \"$apk_sha\"" "$OUT/app-version.json"; then
  echo "FEHLER: APK-SHA256 in app-version.json falsch" >&2; exit 1
fi
if ! grep 'class="gateNote"' "$OUT/index.html" | grep -q 'Zum Home-Bildschirm' \
    || ! grep 'class="gateNote"' "$OUT/index.html" | grep -q 'Keine eigene Domain: flivanto.pages.dev' \
    || ! grep 'class="gateNote"' "$OUT/index.html" | grep -q 'Bestätigungsmail kann im Spam landen' \
    || ! grep 'class="gateNote"' "$OUT/index.html" | grep -q 'Beta'; then
  echo "FEHLER: Beta/Domain/Spam nicht sichtbar ehrlich (gateNote)" >&2; exit 1
fi
# 126/8098: Spiele genau eine mensch3d-Version (125 oder
# 126, je nachdem ob die Spiele-KI schon umgestellt hat),
# nie beide, nie keine, nie das alte 124.
for old130 in 124 125 126 127 128 129 130 131 132 133 134 135 136 137 138 139 140 141 142 143 144 145 146 147 148 149; do
  if [ -e "$OUT/games/mensch3d$old130.js" ]; then
    echo "FEHLER: Deploy darf kein games/mensch3d$old130.js enthalten (150 statt alt)" >&2
    exit 1
  fi
done
if [ ! -f "$OUT/games/mensch3d150.js" ]; then
  echo "FEHLER: Deploy braucht genau games/mensch3d150.js" >&2
  exit 1
fi
# 139: genau eine mensch3d*.js insgesamt (kein 140+/Duplikat).
n133=$(find "$OUT/games" -maxdepth 1 -name 'mensch3d*.js' | wc -l | tr -d ' ')
if [ "$n133" != 1 ]; then
  echo "FEHLER: Deploy braucht genau eine games/mensch3d*.js, gefunden: $n133" >&2
  exit 1
fi

# 139/KI10 9391: functions/_src genau die 7 Module, kein Extra.
n_src=$(find "$OUT/functions/_src" -type f | wc -l | tr -d ' ')
if [ "$n_src" != 7 ]; then
  echo "FEHLER: functions/_src braucht genau 7 Dateien, gefunden: $n_src" >&2
  exit 1
fi
# 139/KI10 9392: genau 8 Spiele (Engine + Live-Allowlist exakt,
# kein 9. Spiel wie Poker/Slots im aktiven Katalog).
if ! grep -qF "ACTIVE_GAME_TYPES = Object.freeze(['ludo', 'vier-gewinnt', 'tic-tac-toe', 'kniffel', 'mau-mau', 'domino', 'memory', 'quiz'])" "$OUT/functions/_src/game-engine.js" \
    || ! grep -qF "LIVE_GAME_ALLOWLIST=['ludo','vier-gewinnt','tic-tac-toe','kniffel','mau-mau','domino','memory','quiz']" "$OUT/functions/_src/legacy.js"; then
  echo "FEHLER: Spiele-Katalog ist nicht genau die 8 aktiven Spiele" >&2
  exit 1
fi
# 139/KI10 9393: Geloeschtes bleibt 410 - kein Deploy-Ordner
# dafuer, Firewall/Router antworten feature_removed/410, und
# _redirects maskiert Geloeschtes nie mit 302.
for gone in create feed youtube yt filter filters vorlagen \
    templates effekte effects videochat social social-login \
    captcha turnstile posts highlights videos own-videos \
    studio explore shorts reels stories upload; do
  if [ -e "$OUT/$gone" ]; then
    echo "FEHLER: Geloeschter Bereich im Deploy (muss 410 bleiben): $gone" >&2
    exit 1
  fi
done
if ! grep -q "feature_removed" "$OUT/functions/_src/firewall.js" \
    || ! grep -q "410" "$OUT/functions/_src/firewall.js" \
    || ! grep -q "feature_removed" "$OUT/functions/_src/router.js"; then
  echo "FEHLER: 410/feature_removed fehlt in Firewall/Router" >&2
  exit 1
fi
if grep -E '^/(youtube|yt|feed|create|filter|filters|vorlagen|templates|effekte|effects|videochat|social|social-login|captcha|turnstile|posts|highlights|videos|own-videos|studio|explore|shorts|reels|stories|upload)(/|\*| )' "$OUT/_redirects" >/dev/null; then
  echo "FEHLER: _redirects maskiert Geloeschtes (muss 410 bleiben)" >&2
  exit 1
fi
# 139/KI10 9394: nur "Ich bin kein Roboter" (Registrierung +
# Anmeldung), kein Captcha-/Turnstile-Widget oder -Script.
n_robot=$(grep -c 'name="human"' "$OUT/index.html" || true)
if [ "$n_robot" -lt 2 ] \
    || ! grep -q 'Ich bin kein Roboter' "$OUT/index.html"; then
  echo "FEHLER: Roboter-Haken fehlt (Registrierung/Anmeldung)" >&2
  exit 1
fi
if grep -R -i -E 'cf-turnstile|g-recaptcha|h-captcha|challenges\.cloudflare\.com|google\.com/recaptcha|hcaptcha\.com' \
    "$OUT/index.html" "$OUT/chat" "$OUT/live" "$OUT/games" "$OUT/profile" >/dev/null; then
  echo "FEHLER: Captcha/Turnstile-Widget im Deploy (nur Roboter-Haken)" >&2
  exit 1
fi
# 139/KI10 9395: Download/Domain/Spam ehrlich - APK-Link +
# Datei, iOS Home-Bildschirm, keine eigene Domain
# (flivanto.pages.dev), Bestaetigungsmail kann im Spam landen.
if [ ! -s "$OUT/flivanto.apk" ] \
    || ! grep -q 'href="/flivanto.apk"' "$OUT/index.html" \
    || ! grep -q 'Zum Home-Bildschirm' "$OUT/index.html" \
    || ! grep -q 'flivanto.pages.dev' "$OUT/index.html" \
    || ! grep -q -i 'keine eigene Domain' "$OUT/index.html" \
    || ! grep -q 'kann im Spam landen' "$OUT/index.html" \
    || ! grep -q '"apkUrl": "https://flivanto.pages.dev/flivanto.apk"' "$OUT/app-version.json"; then
  echo "FEHLER: Download/Domain/Spam-Text oder APK fehlt/unehrlich" >&2
  exit 1
fi
awk '{ gsub(/\.\.\/\.\.\/src\/router\.js/, "../_src/router.js"); print }' \
  "$ENTRY" > "$ENTRY.tmp116"
mv "$ENTRY.tmp116" "$ENTRY"
if ! grep -q "from '../_src/router.js'" "$ENTRY" \
    || grep -q '\.\./\.\./src/router\.js' "$ENTRY"; then
  echo "FEHLER: Import-Rewrite in [[path]].js fehlgeschlagen" >&2
  exit 1
fi
for bad in schema.sql migrations src create feed DEPLOY.md TESTS.md \
    AUDIT114.md AUDIT115.md AUDIT116.md AUDIT117.md AUDIT118.md \
    AUDIT119.md AUDIT120.md AUDIT121-KI8.md AUDIT121.md AUDIT121-KI10.md \
    AUDIT122-KI10.md AUDIT122.md AUDIT123-KI10.md AUDIT123.md AUDIT124-KI10.md AUDIT124.md AUDIT125-KI10.md AUDIT125.md AUDIT126-KI10.md AUDIT126.md AUDIT127-KI10.md AUDIT127.md AUDIT128.md AUDIT129-KI10.md AUDIT129.md AUDIT130-KI10.md AUDIT130.md AUDIT131.md AUDIT132-KI10.md AUDIT132.md AUDIT133-KI10.md AUDIT133.md AUDIT134-KI9.md AUDIT134.md AUDIT135-KI9.md AUDIT135.md TESTS134.md TESTS135.md TESTS136.md AUDIT136.md AUDIT137.md TESTS137.md AUDIT138-KI10.md AUDIT139-KI10.md AUDIT143-KI10.md TESTS143.md AUDIT144-KI10.md AUDIT145.md AUDIT146-KI10.md AUDIT146.md TESTS146.md CLEANUP146.md AUDIT149-KI10.md TESTS149-KI10.md CLEANUP149-PLAN.md AUDIT148-KI10.md TESTS148-KI10.md CLEANUP148-PLAN.md AUDIT147-KI10.md TESTS147-KI10.md CLEANUP147-PLAN.md profile/assistant.js live/games.js icon-maskable.svg games/mensch3d149.js ui149.js ui149.css games/mensch3d148.js games/mensch3d147.js games/mensch3d146.js ui148.js ui148.css TESTS145.md CLEANUP145.md games/mensch3d145.js games/mensch3d143.js games/mensch3d142.js TESTS138.md TESTS139.md AUDIT138.md AUDIT139.md TESTS129.md TESTS130.md TESTS131.md TESTS132.md TESTS133.md games/mensch3d132.js games/mensch3d133.js games/mensch3d134.js TESTS126.md TESTS125.md TESTS124.md games/mensch3d124.js TESTS123.md TESTS122.md TESTS117.md TESTS118.md TESTS119.md TESTS121.md \
    TESTS120.md TESTS120-KI7.md KI3-120.md MANIFEST.sha256 deploy-allowlist.txt make-deploy.sh \
    dockerfile package-lock.json terraform.tfstate; do
  if [ -e "$OUT/$bad" ]; then
    echo "FEHLER: Verbotene Datei im Deploy-Ordner: $bad" >&2
    exit 1
  fi
done
BADFIND='-iname *.sql -o -iname *.md -o -iname *.sha256 -o -iname *.env -o -iname .env* -o -iname .dev.vars* -o -iname *.pem -o -iname *.key -o -iname *.p12 -o -iname *.pfx -o -iname *.ppk -o -iname id_rsa* -o -iname id_ed25519* -o -iname *credentials* -o -iname *secrets* -o -iname *.toml -o -iname *.yml -o -iname *.yaml -o -iname *.ini -o -iname *.log -o -iname *.bak -o -iname *.orig -o -iname *.swp -o -iname *.dump -o -iname *.backup -o -iname *.sqlite -o -iname *.sqlite3 -o -iname *.db -o -iname *.tfstate -o -iname wrangler.* -o -iname .git -o -iname .ssh -o -iname *.zip -o -iname *.tar -o -iname *.gz -o -iname *.tgz -o -iname *.7z -o -iname *.rar -o -iname *.crt -o -iname *.cer -o -iname *.der -o -iname *.kdbx -o -iname *.ovpn -o -iname *.jks -o -iname *.keystore -o -iname *.lock -o -iname *.har -o -iname *.pcap -o -iname *.mdb -o -iname *.sh -o -iname *.py -o -iname *.php -o -iname *.txt -o -iname *.xml -o -iname *.csv -o -iname config.json -o -iname settings.json -o -iname appsettings.json -o -iname package.json -o -iname package-lock.json -o -iname composer.json -o -iname composer.lock -o -iname openapi.json -o -iname dockerfile -o -iname jenkinsfile -o -iname gemfile* -o -iname *.sql.* -o -iname *.md.* -o -iname *.env.* -o -iname *.key.* -o -iname *.pem.* -o -iname *.txt.* -o -iname *.zip.* -o -iname *.bak.* -o -iname *.dump.* -o -iname *.backup.* -o -iname *.sqlite.* -o -iname *.db.* -o -iname *.toml.* -o -iname *.yaml.* -o -iname *.yml.* -o -iname *.ini.* -o -iname *.log.* -o -iname *.sh.* -o -iname *.py.* -o -iname *.php.* -o -iname *.xml.* -o -iname *.csv.* -o -iname *.har.* -o -iname *.pcap.* -o -iname *.lock.* -o -iname *.tfstate.* -o -iname *.crt.* -o -iname *.kdbx.* -o -iname *.ovpn.* -o -iname *.jks.* -o -iname *.map -o -iname *.wasm -o -iname node_modules -o -iname vendor -o -iname .git -o -iname .svn -o -iname .hg -o -iname .aws -o -iname .ssh -o -iname migrations -o -iname schema.sql -o -iname audit*.md -o -iname tests*.md -o -iname deploy-allowlist.txt -o -iname make-deploy.sh -o -iname manifest.sha256 -o -iname mensch3d124.js -o -iname mensch3d125.js -o -iname mensch3d126.js -o -iname mensch3d127.js -o -iname mensch3d128.js -o -iname mensch3d129.js -o -iname mensch3d130.js -o -iname mensch3d131.js -o -iname mensch3d132.js -o -iname mensch3d133.js -o -iname mensch3d134.js -o -iname mensch3d135.js -o -iname mensch3d136.js -o -iname mensch3d137.js -o -iname mensch3d138.js -o -iname mensch3d139.js -o -iname mensch3d140.js -o -iname mensch3d141.js -o -iname mensch3d142.js -o -iname mensch3d143.js -o -iname mensch3d144.js -o -iname mensch3d145.js -o -iname mensch3d146.js -o -iname mensch3d147.js -o -iname mensch3d148.js -o -iname mensch3d149.js -o -iname ui149.js -o -iname ui149.css -o -iname ui147.js -o -iname ui147.css -o -iname ui148.js -o -iname ui148.css -o -iname assistant.js -o -iname icon-maskable.svg'
# shellcheck disable=SC2086
if find "$OUT" \( $BADFIND \) | grep -q .; then
  echo "FEHLER: Verbotene Datei im Deploy-Ordner gefunden" >&2
  # shellcheck disable=SC2086
  find "$OUT" \( $BADFIND \) >&2
  exit 1
fi
if [ -n "$(find "$OUT" -type l -print -quit)" ]; then
  echo "FEHLER: Symlink im Deploy-Ordner" >&2
  exit 1
fi
# 120/7480: Hardlink (z. B. schema.sql als games/evil.js)
# waere oeffentlich, obwohl Endung/Name harmlos aussehen.
if [ -n "$(find "$OUT" -type f -links +1 -print -quit)" ]; then
  echo "FEHLER: Hardlink im Deploy-Ordner" >&2
  find "$OUT" -type f -links +1 >&2
  exit 1
fi
# 121/7576: FIFO/Geraet/Socket ist kein Web-Asset (cp -R
# liess fifo.js still weg/stehen, find -type f sah es nicht).
if [ -n "$(find "$OUT" ! -type f ! -type d -print -quit)" ]; then
  echo "FEHLER: Keine regulaere Datei im Deploy-Ordner" >&2
  find "$OUT" ! -type f ! -type d >&2
  exit 1
fi
# 120/7480: Endungs-Allowlist + keine versteckten Dateien.
# Neues Asset-Format = lauter Fehler hier statt still
# oeffentlich; Integrator/KI8 erweitert die Liste bewusst.
find "$OUT" -type f -print | while IFS= read -r f; do
  rel=${f#"$OUT"/}
  case "/$rel" in
    */.*)
      echo "FEHLER: Versteckte Datei im Deploy-Ordner: $rel" >&2
      exit 1 ;;
  esac
  case "$rel" in
    _headers|_redirects|app-version.json|flivanto.apk|manifest.webmanifest) ;;
    *.json|*.apk|*.webmanifest)
      # 121/7576: nur die drei bekannten Root-Dateien oben,
      # sonst waere games/evil.json oeffentlich.
      echo "FEHLER: JSON/APK/Webmanifest nur als bekannte Root-Datei: $rel" >&2
      exit 1 ;;
    *.html|*.css|*.js|*.svg|*.png|*.jpg|*.jpeg|*.webp|*.gif|*.ico|*.woff|*.woff2|*.mp3|*.mp4|*.webm|*.ogg|*.wav) ;;
    *)
      echo "FEHLER: Datei-Endung nicht in Deploy-Allowlist: $rel" >&2
      exit 1 ;;
  esac
done
# 148/KI10: ui149+recht im Deploy, Register terms
# kanonisch (kein agb-Feld), News 150 genau 1x.
for req146 in ui150.js ui150.css recht.html; do
  if [ ! -f "$OUT/$req146" ]; then
    echo "FEHLER: $req146 fehlt im Deploy" >&2; exit 1
  fi
done
if ! grep -q 'name="terms"' "$OUT/index.html" \
    || grep -q 'name="agb"' "$OUT/index.html" \
    || ! grep -q "body.terms !== true" "$OUT/functions/_src/app.js" \
    || grep -q "body.agb" "$OUT/functions/_src/app.js"; then
  echo "FEHLER: Register terms/agb nicht vereinheitlicht" >&2; exit 1
fi
n_news148=$(grep -c '"version": "2027.01.02-146"' "$OUT/index.html" || true)
if [ "$n_news148" != 1 ]; then
  echo "FEHLER: News 150 genau 1x, gefunden: $n_news148" >&2; exit 1
fi
if ! grep -q "CURRENT_MENSCH_FILE = 'mensch3d150.js'" \
    "$OUT/functions/_src/firewall.js"; then
  echo "FEHLER: Firewall CURRENT_MENSCH_FILE nicht 150" >&2; exit 1
fi
# 148/KI10 10291-10300: genau 39 Dateien hart, 50 Bots
# erkennbar, Support-Bug-Reports, Admin versteckt DB.
n_files148=$(find "$OUT" -type f | wc -l | tr -d ' ')
if [ "$n_files148" != 39 ]; then
  echo "FEHLER: Deploy braucht genau 39 Dateien, gefunden: $n_files148" >&2; exit 1
fi
if ! grep -q 'const TEST_BOT_MAX = 50' "$OUT/functions/_src/app.js" \
    || ! grep -q 'is_test_bot' "$OUT/functions/_src/app.js" \
    || ! grep -q 'support_bug_reports' "$OUT/functions/_src/app.js" \
    || ! grep -q 'admin_mode nur Haupt-Admin (DB)' "$OUT/functions/_src/app.js" \
    || ! grep -q 'isMainAdmin(u) ? { admin_mode: modeOn }' "$OUT/functions/_src/app.js"; then
  echo "FEHLER: 50 Bots/Support/Admin-DB Marker fehlt" >&2; exit 1
fi
if [ -e "$OUT/ui148.js" ] || [ -e "$OUT/ui148.css" ] \
    || [ -e "$OUT/ui147.js" ] || [ -e "$OUT/ui147.css" ] \
    || [ -e "$OUT/games/mensch3d148.js" ] \
    || [ -e "$OUT/games/mensch3d147.js" ]; then
  echo "FEHLER: alte ui148/mensch3d148 im Deploy" >&2; exit 1
fi
# 149/KI10 10391-10400: Update nur Neustart/APK selten kein
# Zwang + PWA Offline-Queue + kein maskable-SVG hart.
if ! grep -q '"apkUpdate": "rare-monthly-or-important-only"' "$OUT/app-version.json" \
    || ! grep -q 'flivanto-msg-queue149' "$OUT/sw.js" \
    || ! grep -q 'flivanto-msg-queue149' "$OUT/chat/chat.js" \
    || ! grep -q 'queue149RegisterSync' "$OUT/chat/chat.js" \
    || ! grep -q 'flivanto:queue-flush149' "$OUT/chat/chat.js" \
    || grep -q 'icon-maskable.svg' "$OUT/manifest.webmanifest"; then
  echo "FEHLER: Update/APK/Offline-Queue/Manifest 149 verletzt" >&2; exit 1
fi
trap - EXIT
echo "OK: $(find "$OUT" -type f | wc -l | tr -d ' ') Dateien in $OUT"
find "$OUT" -type f | sed "s|^$OUT/||" | sort
