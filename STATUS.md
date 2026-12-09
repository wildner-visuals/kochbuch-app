# Status: Kochbuch-App

Stand: 09.12.2026 (Version 2: Reiter Ideen)

## Version 1 (live)
- Geräte als Reiter: Airfryer, Pfanne, Topf, Backofen, Milchmaschine, Dörrautomat, Mixer. Geräte anlegen, umbenennen, löschen.
- Ein Rezept kann mehreren Geräten zugeordnet sein; das Gerät zeigt alle seine Rezepte.
- Screenshots vom Handy einfügen (Reiter Einfügen), dann „Übertragen“: Screenshots stehen oben, das Formular darunter in Handschrift. Nach „Speichern“ werden die Screenshots gelöscht.
- Rezept: Zutaten, Zubereitung, Zeit, Portionen. Eigene Notizen direkt im Rezept, keine extra Notizseite.
- Fotos vom gekochten Essen am Rezept (verkleinert, ca. 720 px).
- Anmeldung und Sync wie bei Anouk-App (Tinkerbell/Pan, Supabase „Privat“).
- Backup als JSON (Mehr).
- Reiter Ideen: pro Standardgerät 100 Rezeptideen (`ideen.js`). Tipp auf eine Idee legt ein neues Rezept mit Titel und Gerät an.

## Bekannte Grenzen
- Die Texterkennung der Screenshots ist noch nicht drin. Der Text wird von Hand übertragen.
- Speicher: Fotos und Screenshots liegen im Daten-Stand (Browser-Speicher, rund 5 MB). Danach lohnt Supabase Storage.
- Die Icons sind vorerst die der Anouk-App.

## Nächste Schritte (nach Test zu Hause)
- Neue Geräte: Der Reiter Ideen zeigt „Offen“, bis Ideen für das Gerät in `ideen.js` stehen (Support-Abfrage mit Claude).
- Wünsche von Julius und Partnerin sammeln und gebündelt umsetzen.
- Texterkennung der Screenshots prüfen.
- Fotos in Supabase Storage verlagern, falls der Speicher knapp wird.
