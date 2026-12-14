# Projektregeln: Kochbuch-App

- Nur in diesem Ordner arbeiten (`Apps/Kochbuch-App`). Nach jedem Schritt `STATUS.md` aktualisieren.
- Repo `wildner-visuals/kochbuch-app` ist live (GitHub Pages). Änderungen direkt pushen (Julius, 09.12.2026).
- Reines HTML/CSS/JS, kein Build, keine CDNs, nur relative Pfade. Deutsch.
- `zoomsperre.js` und `hilfe.js` sind identische Kopien aus `Apps/Anouk-App`. Bei Änderungen alle Kopien angleichen.
- `cloud.js` ist eigenständig (Gruppen mit Code, seit 14.12.2026), nicht mehr identisch mit Anouk-App. Nicht zurückkopieren.
- Storage-Schlüssel `kochbuch-v1` (Stand der aktiven Gruppe), Gruppen auf dem Gerät `kochbuch.gruppen`, Cloud: Supabase „Privat“, Schema `kb`, Tabelle `kb.groups`, Funktionen `kb_create`, `kb_join`, `kb_pull`, `kb_push`. Keine Konten mehr.
- `VERSION` in `sw.js` bei jeder Änderung an gecachten Dateien erhöhen.
- Ideen: `ideen.js` hat je Standardgerät 100 Rezeptideen (Schlüssel = Geräte-ID `g-…`). Legt Julius ein neues Gerät an, zeigt der Reiter Ideen „Offen“. Bei der nächsten Support-Abfrage oder wenn Julius ein neues Gerät nennt: 100 Ideen für dieses Gerät in `ideen.js` ergänzen, `VERSION` erhöhen, pushen.
- Nie Service-Key, Tokens oder Passwörter in Dateien. Keine echten Rezepte/Fotos ins Repo.
