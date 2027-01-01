#!/bin/sh
# Snapshot 134 (KI9 8881-8890): mensch3d134 genau eine (133 verboten), AUDIT134/TESTS134 draussen, functions/_src muss im Deploy sein (src -> functions/_src + Entry-Import ../_src/router.js hart verifiziert, _src==src im Arbeitsordner), Allowlist ehrlich 38 Dateien.
# Snapshot 133 (KI10 8791-8800): mensch3d133 genau eine (132 verboten), src->functions/_src kopieren, api-Import auf ../_src/router.js umschreiben+verifizieren, functions/_src im Arbeitsordner = Fehler, Allowlist ehrlich 38 Dateien.
# Snapshot 131 (KI10 8491-8500): mensch3d130 genau eine (129 verboten), AUDIT130-KI10/TESTS130 draussen, Allowlist sauber (Basis ehrlich 38 Dateien, keine Funktionsdatei fuer 37 geloescht).
# Snapshot 127 Integrator: mensch3d128 genau eine, AUDIT126/127+TESTS126 verboten.
# Snapshot 126 (8091-8100, KI10): AUDIT125/AUDIT126-KI10/
# TESTS125 in der Verbotsliste; Spiele mensch3d127 ODER
# mensch3d128 (genau eine, nie beide/keine, nie 124);
# create/feed/schema/migrations/Doku bleiben draussen.
# Snapshot 125 (7991-8000, KI10): mensch3d127 statt
# mensch3d124 hart geprueft (124 im Deploy = Fehler,
# 125 fehlt = Fehler), AUDIT124/AUDIT125-KI10/TESTS124
# in der Verbotsliste; create/feed/schema/migrations/
# Doku bleiben draussen, sonst wie 124.
# Snapshot 124 (7891-7900, KI10): create/feed komplett
# geloescht (Hats bestaetigt) - Allowlist-Eintrag create/feed
# = Fehler, create/feed im Deploy = Fehler. AUDIT123/
# AUDIT124-KI10/
# TESTS123 in der Verbotsliste (BADFIND audit*.md/tests*.md
# deckt sie schon); sonst wie 123.
# Snapshot 123 (7791-7800, KI10): AUDIT122/AUDIT123-KI10/
# TESTS122 in der Verbotsliste (BADFIND audit*.md/tests*.md
# deckt sie schon); sonst wie 122.
# Snapshot 122 (7691-7700, KI10): AUDIT121(-KI10)/
# AUDIT122-KI10/TESTS121 in der Verbotsliste (BADFIND
# audit*.md/tests*.md deckt sie schon); sonst wie 121.
# Snapshot 121 (7571-7580, KI8): JSON nur noch app-version.json
# (games/evil.json mit Secrets ging oeffentlich durch),
# Doppel-Endungen evil.sql.js/evil.md.js u. a. verboten,
# node_modules/vendor/.git-Ordner in Allowlist-Baeumen
# verboten (games/node_modules/evil.js ging durch), FIFO/
# Geraete/Sockets verboten, AUDIT120/121+TESTS120 in der
# Verbotsliste, Fehler loescht den halben Deploy-Ordner
# (vorher blieb er mit der verbotenen Datei liegen und
# konnte trotz Fehler deployed werden).
# Snapshot 120 (7471-7480, KI8): BADFIND case-insensitiv
# (-iname, backup.SQL ging durch) + zip/tar/gz/7z/rar/crt/
# kdbx/ovpn/jks/lock/har/pcap/sh/py/php/txt/xml/csv + config-/
# settings-/package-/composer-/openapi-JSON; Endungs-
# Allowlist (nur Web-Assets/_headers/_redirects, alles
# andere laut Fehler statt oeffentlich), versteckte Dateien
# und Hardlinks (schema.sql als games/evil.js) verboten,
# Allowlist ./src/src//chat/ verboten, functions/_src-
# Pruefung VOR dem Kopieren (kein halber Deploy-Ordner).
# Snapshot 117 (7171-7180, KI8): BADFIND auch sqlite3/
# dump/backup/orig/swp/ppk/tfstate/dev.vars/id_rsa*;
# vorhandenes functions/_src im Arbeitsordner = Fehler
# (cp -R wuerde src darin verschachteln + stale Router
# verifizieren). Wie 116:
# Snapshot 116 (7071-7080, KI8): sauberen Deploy-Ordner aus
# der Allowlist bauen, statt den ganzen Arbeitsordner zu
# deployen (schema.sql/migrations/Doku waren sonst
# oeffentlich). src/ liegt im Deploy NICHT als /src
# (statische Dateien schlagen _redirects nicht sicher,
# Router/Firewall/app.js waeren abrufbar), sondern als
# functions/_src/: Unterstrich-Ordner sind keine Pages-
# Routen und werden nur importiert/gebundelt. Der Import
# in functions/api/[[path]].js wird im Deploy-Ordner von
# ../../src/router.js auf ../_src/router.js umgeschrieben
# und verifiziert; im Arbeitsordner bleibt er unveraendert.
# Aufruf: ./make-deploy.sh <zielordner>  (Ziel leer/neu)
# Danach: wrangler pages deploy <zielordner> (Integrator)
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
    create|create/*|feed|feed/*)
      echo "FEHLER: create/feed geloescht, nicht deployen: $p" >&2; exit 1 ;;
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
# 126/8098: Spiele genau eine mensch3d-Version (125 oder
# 126, je nachdem ob die Spiele-KI schon umgestellt hat),
# nie beide, nie keine, nie das alte 124.
for old130 in 124 125 126 127 128 129 130 131 132 133; do
  if [ -e "$OUT/games/mensch3d$old130.js" ]; then
    echo "FEHLER: Deploy darf kein games/mensch3d$old130.js enthalten (134 statt 133)" >&2
    exit 1
  fi
done
if [ ! -f "$OUT/games/mensch3d134.js" ]; then
  echo "FEHLER: Deploy braucht genau games/mensch3d134.js" >&2
  exit 1
fi
# 134: genau eine mensch3d*.js insgesamt (kein 135+/Duplikat).
n133=$(find "$OUT/games" -maxdepth 1 -name 'mensch3d*.js' | wc -l | tr -d ' ')
if [ "$n133" != 1 ]; then
  echo "FEHLER: Deploy braucht genau eine games/mensch3d*.js, gefunden: $n133" >&2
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
    AUDIT122-KI10.md AUDIT122.md AUDIT123-KI10.md AUDIT123.md AUDIT124-KI10.md AUDIT124.md AUDIT125-KI10.md AUDIT125.md AUDIT126-KI10.md AUDIT126.md AUDIT127-KI10.md AUDIT127.md AUDIT128.md AUDIT129-KI10.md AUDIT129.md AUDIT130-KI10.md AUDIT130.md AUDIT131.md AUDIT132-KI10.md AUDIT132.md AUDIT133-KI10.md AUDIT133.md AUDIT134-KI9.md AUDIT134.md TESTS134.md TESTS129.md TESTS130.md TESTS131.md TESTS132.md TESTS133.md games/mensch3d132.js games/mensch3d133.js TESTS126.md TESTS125.md TESTS124.md games/mensch3d124.js TESTS123.md TESTS122.md TESTS117.md TESTS118.md TESTS119.md TESTS121.md \
    TESTS120.md TESTS120-KI7.md KI3-120.md MANIFEST.sha256 deploy-allowlist.txt make-deploy.sh \
    dockerfile package-lock.json terraform.tfstate; do
  if [ -e "$OUT/$bad" ]; then
    echo "FEHLER: Verbotene Datei im Deploy-Ordner: $bad" >&2
    exit 1
  fi
done
BADFIND='-iname *.sql -o -iname *.md -o -iname *.sha256 -o -iname *.env -o -iname .env* -o -iname .dev.vars* -o -iname *.pem -o -iname *.key -o -iname *.p12 -o -iname *.pfx -o -iname *.ppk -o -iname id_rsa* -o -iname id_ed25519* -o -iname *credentials* -o -iname *secrets* -o -iname *.toml -o -iname *.yml -o -iname *.yaml -o -iname *.ini -o -iname *.log -o -iname *.bak -o -iname *.orig -o -iname *.swp -o -iname *.dump -o -iname *.backup -o -iname *.sqlite -o -iname *.sqlite3 -o -iname *.db -o -iname *.tfstate -o -iname wrangler.* -o -iname .git -o -iname .ssh -o -iname *.zip -o -iname *.tar -o -iname *.gz -o -iname *.tgz -o -iname *.7z -o -iname *.rar -o -iname *.crt -o -iname *.cer -o -iname *.der -o -iname *.kdbx -o -iname *.ovpn -o -iname *.jks -o -iname *.keystore -o -iname *.lock -o -iname *.har -o -iname *.pcap -o -iname *.mdb -o -iname *.sh -o -iname *.py -o -iname *.php -o -iname *.txt -o -iname *.xml -o -iname *.csv -o -iname config.json -o -iname settings.json -o -iname appsettings.json -o -iname package.json -o -iname package-lock.json -o -iname composer.json -o -iname composer.lock -o -iname openapi.json -o -iname dockerfile -o -iname jenkinsfile -o -iname gemfile* -o -iname *.sql.* -o -iname *.md.* -o -iname *.env.* -o -iname *.key.* -o -iname *.pem.* -o -iname *.txt.* -o -iname *.zip.* -o -iname *.bak.* -o -iname *.dump.* -o -iname *.backup.* -o -iname *.sqlite.* -o -iname *.db.* -o -iname *.toml.* -o -iname *.yaml.* -o -iname *.yml.* -o -iname *.ini.* -o -iname *.log.* -o -iname *.sh.* -o -iname *.py.* -o -iname *.php.* -o -iname *.xml.* -o -iname *.csv.* -o -iname *.har.* -o -iname *.pcap.* -o -iname *.lock.* -o -iname *.tfstate.* -o -iname *.crt.* -o -iname *.kdbx.* -o -iname *.ovpn.* -o -iname *.jks.* -o -iname *.map -o -iname *.wasm -o -iname node_modules -o -iname vendor -o -iname .git -o -iname .svn -o -iname .hg -o -iname .aws -o -iname .ssh -o -iname migrations -o -iname schema.sql -o -iname audit*.md -o -iname tests*.md -o -iname deploy-allowlist.txt -o -iname make-deploy.sh -o -iname manifest.sha256 -o -iname mensch3d124.js -o -iname mensch3d125.js -o -iname mensch3d126.js -o -iname mensch3d127.js -o -iname mensch3d128.js -o -iname mensch3d129.js -o -iname mensch3d130.js -o -iname mensch3d131.js -o -iname mensch3d132.js -o -iname mensch3d133.js'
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
trap - EXIT
echo "OK: $(find "$OUT" -type f | wc -l | tr -d ' ') Dateien in $OUT"
find "$OUT" -type f | sed "s|^$OUT/||" | sort
