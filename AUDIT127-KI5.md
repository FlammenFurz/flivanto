# Snapshot127 KI5 Aufgaben 8141-8150 Profil/Wallet

Nur bearbeitet: `profile/profile.js`, `profile/index.html`,
`profile/assistant.js`, `profile/profile.css`, diese Datei.
Nicht veröffentlicht.

## Geprüft / erhalten
- Profil kompakt (Banner/Avatar/Karten enger, Treffer >=48px).
- Wallet: alle Coins/Diamanten benutzbar/tauschen/kaufen bis exakt 0,
  Max = voller Stand, kein Schutz/Floor/Mindestguthaben, nie negativ
  (Anzeige/Tausch/Shop/Premium/Geschenke-Texte + Logik unverändert gut).
- Premium nur Extras, Basis frei/gratis, Echtgeld aus, Filter-Extras raus.
- Admin versteckt, kein Badge/Rang öffentlich, Schalter nur eigenes Konto.
- Freunde einladen: „✕ Wegmachen“ pro Konto gespeichert, bleibt weg
  (Reload/Reiter), nur ausdrücklicher Wieder-Anzeigen-Knopf; Speicher-
  Blockade ehrlich nur Sitzung.
- Download ehrlich: Android-APK nur flivanto.pages.dev, iPhone/iOS
  Safari → Home-Bildschirm, kein App-/Play-Store, keine eigene Domain,
  Bestätigungs-/Passwort-Mail kann im Spam-/Junk-Ordner landen.

## Echte Fehler repariert
1. 8141 Kompakt: Reiter waren festes 4er-Raster – ohne Dating-Tab
   (versteckt) blieb ein leeres Viertel. Jetzt Flex, sichtbare Reiter
   füllen die Breite, versteckter Tab `display:none`, Höhe >=48px
   (`profile.css` 127-Block).
2. 8145 Admin: „Admin Symbol am Profil“ landete im Assistant beim
   Profil statt Admin-versteckt. Symbol/Zeichen/Stern/Schild in
   Assistant-Absicht + Profil-Fallback ergänzt.
3. 8146 Einladung: „Einladung/Karte kommt immer wieder“ und
   „Einladung dauerhaft weg“ waren im Assistant unbekannt. Schlüssel
   ergänzt → Wegmachen-bleibt-weg-Antwort.
4. 8149/8150 Download/Domain/Mail: „App auf iPad“, „Playstore“/
   „Appstore“ (ein Wort), „Mail nicht angekommen“/„E-Mail fehlt“
   waren unbekannt bzw. falsch geroutet; Fake-Domain
   „flivanto minus de com“ wurde nicht erkannt. In Assistant
   (Schlüssel + Mail-fehlt-Absicht + minus-Normalisierung) und
   Profil-Fallback (ipad/play ?store/app ?store/Mail-fehlt/minus)
   repariert.
5. `profile/index.html`: Snapshot127-Kommentar, Cache-Version
   `?v=122` → `?v=123` (Parent: app-version/Logo entsprechend
   2027.01.01-123 angleichen).

## Tests
- `node --check profile/profile.js` OK, `node --check profile/assistant.js` OK.
- Assistant-Routing 18/18 PASS (Einladung kommt wieder, iPad,
  Playstore/Appstore, Mail fehlt, flivanto minus de, Admin-Symbol,
  Wallet bis 0, Premium/Basis, Invite weg, APK, Spam, Filter, Badge).
- Statische Checks 13/13 PASS (Wallet-0, Max, Premium/Basis, Admin
  kein Badge, Invite-Speicher, APK-URL, iOS-Home, keine Domain,
  Mail-Spam, Tabs-Flex/Hidden, ?v=123).
- CSS-Klammern 579/579, keine doppelten IDs in index.html,
  Dating-Tab initial hidden.
- Kein Live-/Server-Test (nicht veröffentlicht); Wallet-/Premium-/
  Admin-Server-Echo bleibt wie bisher Voraussetzung für Erfolg.
