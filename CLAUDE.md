# Projektregeln: Kochbuch-App

- Nur in diesem Ordner arbeiten (`Apps/Kochbuch-App`). Nach jedem Schritt `STATUS.md` aktualisieren.
- Repo `wildner-visuals/kochbuch-app` ist live (GitHub Pages). Änderungen direkt pushen (Julius, 09.12.2026).
- Reines HTML/CSS/JS, kein Build, keine CDNs, nur relative Pfade. Deutsch.
- `cloud.js`, `zoomsperre.js`, `hilfe.js` sind identische Kopien aus `Apps/Anouk-App`. Bei Änderungen alle Kopien angleichen.
- Storage-Schlüssel `kochbuch-v1`, Cloud-Zeile `kochbuch` (Supabase „Privat“, Tabelle `app_state`).
- `VERSION` in `sw.js` bei jeder Änderung an gecachten Dateien erhöhen.
- Nie Service-Key, Tokens oder Passwörter in Dateien. Keine echten Rezepte/Fotos ins Repo.
