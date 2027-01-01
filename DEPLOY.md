# Flivanto Snapshot 128 - Version 2027.01.01-124
Aufgaben 8201-8300, zehn KIs. NICHT veroeffentlicht.
Handy-Fixes: Mensch-Raum Ersteller sofort Mitglied/Host (ID-Typ-Bug),
Erstellen genau 1 Raum (client_room_id stabil, Liste dedup,
alte eigene leere Raeume aufgeraeumt, Host-Mitglied geheilt).
Mensch-Wuerfel klein 40px an Hausecke, verdeckt nichts,
Spruch klein am Rand, 2D/3D/Live. Genau 8 Spiele, mensch3d128.js.
Kern Dating Chat Live Spiele Profil Wallet Geschenke Support Admin News.
Chat kompakt auf-/zuklappbar standard zu Gruppe nur +, Text+Voice,
Dating Swipe/Undo/Filter/Matches, Spieleliste schoener Kniffel in Karte,
Auto-Live, 50 Bots Support, Freunde wegmachbar, Wallet alles bis 0,
Firewall 128.1, Premium nur Extras, Admin versteckt DB.
Geloescht bleibt YouTube/Filter/Vorlagen/Videos/Feed/Create/Videochat/Social.
Neues Logo, APK 5.6/versionCode 49, iOS Safari Home, keine eigene
Domain, Mail Spam, nur Ich bin kein Roboter.
Geloescht: games/mensch3d127.js (neu mensch3d128.js).
Migration: migrations/migration-snapshot128-aufgaben-8201-8300.sql
(idempotent, NICHT ausgefuehrt).
Deploy nur aus make-deploy.sh-Ordner (37 Dateien, src -> functions/_src).
Offen: Veroeffentlichung (mensch3d127 im Repo loeschen), D1-Migration,
50 Bots re-seeden, Handy-Test, TURN fehlt, Audit-Reste s. AUDIT128.md.
