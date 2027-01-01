## 29.12.2026: Anmelden und Netzausfall ohne Datenverlust
- Erstes Anmelden mit Code fragt nach, wenn auf dem Gerät schon eigene Daten liegen; dann wird zusammengeführt. Warum: sie wurden still ersetzt.
- Bricht beim ersten Erstellen das Netz weg, bleiben die Daten als ungesendet gemerkt. Warum: Abmelden konnte sie löschen.
- Geprüft in headless Chrome mit nachgebauter Datenbank und erfundenen Daten. Nicht geprüft: iPhone.

## 01.01.2027: Hintergrund flüssiger
- `szene.js`: keine Pause mehr beim Scrollen, Lichtverläufe vorgezeichnet. Warum: Julius fand, die Animation stockt. Nicht am iPhone geprüft.

## 29.12.2026: Design-Runde (v83)
- Einkaufszettel mit Balken „x von n im Korb“ und Abschluss „Alles im Korb“; Abgehaktes fliegt zum Reiter „Heute“ (dort liegt der Vorrat). Warum: Der Weg in den Vorrat stand nur im Kleingedruckten.
- Zubereitung mit „x von n Schritten“ und „Guten Appetit“, Häkchen im Speichern-Knopf (`feinschliff.js`). Gespeichert wird sofort, eine Sperre verhindert doppelte Rezepte.
- Knöpfe auf dem Zettel bleiben auch im Dunkeln in Papierfarben, abgehakter Text ist besser lesbar.
- Geprüft am Mac in Handybreite mit erfundenen Rezepten. Nicht geprüft: iPhone, angemeldet mit echten Daten.

## 24.12.2026 nachts: Fehlerbehebung (v81)
- Getippter Text bleibt beim Neuzeichnen stehen, Zutaten für dasselbe Rezept in der nächsten Woche fehlen nicht mehr, Meldung bei vollem Speicher. Warum: Eingaben und Zutaten gingen still verloren.
- Geprüft am Mac mit erfundenen Daten. Nicht geprüft: iPhone, angemeldet mit echten Daten.

## 22.12.2026 abends: Lebender Hintergrund
- Neu: `szene.js` (gemeinsamer Baustein aus `_gemeinsam`), Motiv: Dampf und Kräuterblätter. Warum: Julius wollte alle Apps und Websites schöner, mit Animation im Hintergrund; jede soll ein eigenes, passendes Motiv haben.
- 30 Bilder pro Sekunde, Pause beim Scrollen und im Hintergrund, Standbild bei „Bewegung reduzieren“. Warum: Akku und Lesbarkeit.
- Geprüft am Mac (headless, hell und dunkel, erfundene Daten). Nicht geprüft: iPhone, Akkuverbrauch, angemeldete Ansicht mit echten Daten.

# Status: Kochbuch-App

## 18. Dezember 2026 (v68)
- Einkaufsliste nach Supermarkt-Gängen ordnen. Warum: Ein Weg durch den Laden statt Zickzack.
- Offen: nicht auf dem echten iPhone getestet.

Stand: 17.12.2026 (Rezeptsammlung mit 3021 Gerichten; Suche mit Wortteilen; Urlaubsgruppe getrennt; SW v67)

## Änderung 17.12.2026 (SW v67): Urlaubsgruppe
- „+ Urlaubsliste“ öffnet ein Formular, das eine eigene Urlaubsgruppe anlegt (Vorschlag „Urlaub + Monat“). Bisherige Urlaublisten aus der Hauptgruppe ziehen dorthin um. Scheitert das Anlegen, bleiben sie in der Hauptgruppe.
- Urlaubsgruppe: Datensatz mit `modus: 'urlaub'`. Dort sind nur die Tabs Einkauf und Mehr sichtbar. Rezepte, Plan, Ideen und Geräte liegen nicht in dieser Gruppe.
- Teilen über den Gruppencode, Wechseln und Löschen über „Mehr → Gruppen“ wie bei allen Gruppen.
- Dateien: `cloud.js` (`neuInApp` mit Modus „urlaub“), `einkauf.js` (Formular, `urlaubsgruppeAnlegen`), `app.js` (Modus in `render`), `style.css` (Tab-Leiste im Urlaubsmodus).
- Entschieden nach Plan: Umzug automatisch, Vorschlagsname „Urlaub + Monat“ (frei änderbar). Nicht eingebaut: automatische Löschung der Urlaubsgruppe.
- Nicht im Test: das Anlegen in der echten Cloud (Netz-Schritt). Im Browser nur mit Testdaten geprüft, ohne Gruppe in der Cloud anzulegen.

## Änderung 17.12.2026 (SW v66)
- Einkaufsliste (Zettel): Die Zeilen lagen auf einer dunklen Kartenfläche, dunkle Schrift war kaum lesbar. Jetzt liegen sie direkt auf dem Papier. Dateien `style.css` (Block „Zettel“), `einkauf.js` (`ekListenHtml`).
- Herkunft (z. B. „Tempeh-Fladen“) steht nicht mehr bei jedem Eintrag, sondern als Zwischenüberschrift, wenn sie wechselt. Eingetragen wird nichts anders, die Daten bleiben gleich.
- Offen: Die Mengen-Sicht auf der Urlaubsliste ist nicht angepasst. Sie nutzt weiter den Zettel-Stil.

## Änderung 16.12.2026 (SW v12)
- Reiter Ideen: Jede der 700 Ideen (7 Geräte × 100) hat jetzt ein vollständiges Rezept mit Zutaten, Zubereitung, Zeit und Portionen. Ein Tipp zeigt das Rezept, „Als eigenes Rezept übernehmen“ legt es mit allen Angaben als Rezept an. Dateien `ideen-rezepte-airfryer.js`, `-pfanne.js`, `-topf.js`, `-backofen.js`, `-milch.js`, `-duerr.js`, `-mixer.js`. Schlüssel = exakter Titel aus `ideen.js`. Geprüft: je 100 Titel, keine fehlend, keine überzählig.
- Warum: Julius wollte bei einer Idee das ganze Rezept sehen, nicht nur den Titel. Die Rezepte sind aus allgemeinem Kochwissen geschrieben, nicht aus Herstellerbüchern. Mengen und Zeiten sind übliche Richtwerte; beim ersten Nachkochen prüfen.
- Offen bleibt: Die Rezepte sind nicht gegen Quellen gegengeprüft. Einzelne Ideen sind eher Grundrezepte (z. B. Butter, Mandelmehl) oder Hinweise (Milchmaschine kann keine Butter; Jerky vorher durcherhitzen).
- Wer isst mit: Kinder mit Geburtsdatum statt Monatsfeld (Rad-Auswahl über das Datumsfeld). Unter 2 Jahren in Monaten (Beikost-Regel), danach in Jahren. Alte Einträge mit Monatsangabe bleiben gültig.
- Namensliste: Der Knopf „×“ hat die ganze Zeile belegt und den Namen zu einer schmalen Spalte gedrückt. Jetzt hat der Knopf eine eigene Breite. Nur über Code geprüft, nicht auf dem Handy gesehen.
- Neuigkeiten-Fenster (`NEWS_ID` 2026-12-16-ideen-rezepte) aktualisiert.
- Offen: Im Browser nicht durchgeklickt (Vorschau hat keinen Speicher). Logik-Tests bestanden. Bitte auf dem Handy kurz prüfen.

## Änderung 15.12.2026 (SW v10, Datenbank `kb`)
- Supabase „Privat“: neue Funktionen `kb_rename(p_id, p_code, p_name)` und `kb_delete(p_id, p_code)` (SECURITY DEFINER, Prüfung über den Gruppencode, wie die anderen `kb_*`-Funktionen). Migration `kochbuch_gruppe_loeschen_umbenennen`. Getestet: falscher Code wird abgewiesen, Umbenennen und Löschen geprüft.
- Mehr → Gruppen: ✎ umbenennen, 🗑 in der Cloud löschen (mit Bestätigung, nicht rückgängig).
- Wenn eine Gruppe anderswo gelöscht wurde, nimmt das Gerät sie beim nächsten Abgleich weg. Der bisherige Stand wird unter `kochbuch-v1.verwaist` gesichert.
- Namensänderungen kommen beim Abgleich auf alle Geräte.
- Sicherheitshinweis (Supabase-Prüfung): Die `kb_*`-Funktionen sollen nur über den Anon-Key aufrufbar sein; der Gruppencode ist das Geheimnis. Die Zeilen in `kb.groups` sind über RLS ohne Richtlinie gesperrt und nur über die Funktionen zugänglich.
- Verlassen und Löschen räumen den Stand der Gruppe auf dem Gerät auf, wenn keine Gruppe mehr übrig ist, damit eine neue Gruppe nicht die alten Rezepte übernimmt.
- Gastzugang ohne Anmeldung ist nicht nötig, da es keine Konten mehr gibt.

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

## Änderung 10.12.2026 (Opus 5.5, Gestaltung & Bewegung, SW v4)
- Eigenes App-Symbol (Kochtopf auf Terrakotta, SVG + PNGs), Kopfbild auf der Startseite, Linien-Symbole je Gerät und in der Tab-Leiste.
- Übergänge: Reiter gestaffelt, Rezept/Gerät gleitet seitlich rein und zurück; Tipp-Rückmeldung, Tipp-Flächen ≥ 44 px.
- Rückgängig im Hinweis bei gelöschten Rezepten, Notizen und Fotos; Strg/⌘ + Enter speichert Notiz und Rezept.
- Besserer Kontrast im Dunkelmodus (eigene Textfarbe für Akzent), freundliche leere Zustände, Neuigkeiten-Fenster `news.js` (`kochbuch.news`).

## Änderung 10.12.2026 (Kopfbild, SW v5)
- Kopfbild neu gezeichnet (Topf und Schriftzug getrennt), Abstand zu den Kacheln ergänzt.
- Nicht auf dem Handy geprüft (Vorschau im Browser zeigte keine Seite). Bitte kurz ansehen.

## Änderung 11.12.2026 (Version 3, SW v6, neue Datei `einkauf.js`)
- Reiter Einkauf: Einkaufsliste zum Abhaken; abgehakte Sachen landen im Vorrat „Zu Hause“. Urlaubsliste mit Personen und Tagen, Menge je Person und Tag, Rechnung „gesamt“.
- Haushalt: Name und Code (z. B. ABCD-EFGH) anlegen, Code teilen. Nur auf diesem Gerät gespeichert, über die bestehende Cloud-Zeile synchronisiert (gleiche Anmeldung).
- Reiter Heute („Was essen wir heute?“): Mahlzeit (Frühstück, Mittag, Abendbrot), Personen (Frau, Mann, Kind mit Alter in Monaten), Rezeptvorschläge nach Vorrat. Rezepte haben optional eine Mahlzeit.
- Kinder: unter 6 Monaten kein Brei (Hinweis zum Kinderarzt), ab 6 Monaten kuratierte Beikost-Ideen nach Alter, mit Hinweis auf den Kinderarzt. Keine medizinische Beratung.
- Tab-Leiste: sechs Reiter. „Einfügen“ liegt jetzt unter Rezepte („Screenshots übertragen“).

## Offen (bewusst nicht umgesetzt)
- Gäste ohne Anmeldung (Urlaub an andere Leute schicken): braucht Supabase-Tabellen mit Code-Zugriff und eine Gastansicht. Das liegt außerhalb dieses Ordners (gemeinsames Supabase „Privat“) und braucht eine Freigabe von Julius. Bis dahin funktioniert der Haushalt nur auf den Geräten mit Anmeldung.
- Die Heute-Vorschläge kommen nur aus den eigenen Rezepten und der Beikost-Liste, keine Internet-Rezepte.
- Nicht auf dem Handy geprüft.

## Änderung 14.12.2026 (SW v7)
- Gruppen: mehrere Gruppen anlegen, wechseln, Code teilen, löschen. Verwaltung unter Mehr. Listen gehören zur gewählten Gruppe.
- Heute kochen: Rezepte können für heute eingeplant werden. Der Plan steht oben im Reiter Heute, für beide Konten sichtbar (gemeinsame Cloud-Zeile).
- Beitreten mit Code über andere Konten: erledigt, siehe unten.

## Änderung 14.12.2026 (Gruppen mit Code statt Konten, SW v8)
- Tinkerbell/Pan entfallen komplett. Beim ersten Öffnen: Neue Gruppe erstellen oder Gruppe beitreten (Dein Name, Gruppenname bzw. Gruppencode). Der Code wird einmal angezeigt.
- Auf dem Gerät merkt sich die App die Gruppen (`kochbuch.gruppen`) und die aktive Gruppe (`kochbuch.aktiv`). Dort landet man standardmäßig.
- Cloud: Schema `kb` in Supabase „Privat“ (Tabelle `kb.groups`, Funktionen `kb_create`, `kb_join`, `kb_pull`, `kb_push`). Die Tabelle `app_state` und die anderen Apps bleiben unberührt. Alte Cloud-Zeile `kochbuch` bleibt ungelöscht.
- Jede Gruppe hat ihren eigenen Stand (Rezepte, Geräte, Einkauf, Plan). Neue Gruppe in Mehr: mit Rezepten und Geräten von hier oder ganz leer.
- Gruppe verlassen nur auf diesem Gerät; die Gruppe bleibt in der Cloud.
- `cloud.js` ist nicht mehr identisch mit Anouk-App, Haus-Cockpit und Finanzrechner (die bleiben beim Konten-Login).
- Gruppe in der Cloud löschen und umbenennen: erledigt seit 15.12.2026 (siehe unten).
- Offen: Bei gleichzeitiger Bearbeitung gewinnt der letzte Stand.

- Version 9 (14.12.2026): Gruppenliste unter Mehr neu formatiert (Name, Code, Aktionen nebeneinander statt gestapelt).

## Änderung 17.12.2026 (SW v65, Sammlung auf 3021)
- Sammlung um 89 Gerichte erweitert (Summe 3021). Ziel 3000.

## Änderung 17.12.2026 (SW v64, Sammlung auf 2932)
- Sammlung um 55 Gerichte erweitert (Summe 2932). Ziel 3000.

## Änderung 17.12.2026 (SW v63, Sammlung auf 2877)
- Sammlung um 58 Gerichte erweitert (Summe 2877). Ziel 3000.

## Änderung 17.12.2026 (SW v62, Sammlung auf 2819)
- Sammlung um 69 Gerichte erweitert (Summe 2819). Ziel 3000.

## Änderung 17.12.2026 (SW v61, Sammlung auf 2750)
- Sammlung um 49 Gerichte erweitert (Summe 2750). Ziel 3000.

## Änderung 17.12.2026 (SW v60, Sammlung auf 2701)
- Sammlung um 43 Gerichte erweitert (Summe 2701). Ziel 3000.

## Änderung 17.12.2026 (SW v59, Sammlung auf 2658)
- Sammlung um 42 Gerichte erweitert (Summe 2658). Ziel 3000.

## Änderung 17.12.2026 (SW v58, Sammlung auf 2616)
- Sammlung um 41 Gerichte erweitert (Summe 2616). Ziel 3000.

## Änderung 17.12.2026 (SW v57, Sammlung auf 2575)
- Sammlung um 48 Gerichte erweitert (Summe 2575). Ziel 3000.

## Änderung 17.12.2026 (SW v56, Sammlung auf 2527)
- Sammlung um 41 Gerichte erweitert (Summe 2527). Ziel 3000.

## Änderung 17.12.2026 (SW v55, Sammlung auf 2486)
- Sammlung um 44 Gerichte erweitert (Summe 2486). Ziel 3000.

## Änderung 17.12.2026 (SW v54, Sammlung auf 2442)
- Sammlung um 51 Gerichte erweitert (Summe 2442). Ziel 3000.

## Änderung 17.12.2026 (SW v53, Sammlung auf 2391)
- Sammlung um 48 Gerichte erweitert (Summe 2391). Ziel 3000.

## Änderung 17.12.2026 (SW v52, Sammlung auf 2343)
- Sammlung um 43 Gerichte erweitert (Summe 2343). Ziel 3000.

## Änderung 17.12.2026 (SW v51, Sammlung auf 2300)
- Sammlung um 42 Gerichte erweitert (Summe 2300). Ziel 3000.

## Änderung 17.12.2026 (SW v50, Sammlung auf 2258)
- Sammlung um 34 Gerichte erweitert (Summe 2258). Ziel 3000.

## Änderung 17.12.2026 (SW v49, Sammlung auf 2224)
- Sammlung um 39 Gerichte erweitert (Summe 2224). Ziel 3000.

## Änderung 17.12.2026 (SW v48, Sammlung auf 2185)
- Sammlung um 41 Gerichte erweitert (Summe 2185). Ziel 3000.

## Änderung 17.12.2026 (SW v47, Sammlung auf 2144)
- Sammlung um 41 Gerichte erweitert (Summe 2144). Ziel 3000.

## Änderung 17.12.2026 (SW v46, Sammlung auf 2103)
- Sammlung um 42 Gerichte erweitert (Summe 2103). Ziel 3000.

## Änderung 17.12.2026 (SW v45, Sammlung auf 2061)
- Sammlung um 41 Gerichte erweitert (Summe 2061). Ziel 3000.

## Änderung 17.12.2026 (SW v44, Sammlung auf 2020)
- Sammlung um 47 Gerichte erweitert (Summe 2020). Ziel 3000.

## Änderung 17.12.2026 (SW v43, Sammlung auf 1973)
- Sammlung um 40 Gerichte erweitert (Summe 1973). Ziel 3000.

## Änderung 17.12.2026 (SW v42, Sammlung auf 1933)
- Sammlung um 31 Gerichte erweitert (Summe 1933). Ziel 3000.

## Änderung 17.12.2026 (SW v41, Sammlung auf 1902)
- Sammlung um 38 Gerichte erweitert (Summe 1902). Ziel 3000.

## Änderung 17.12.2026 (SW v40, Sammlung auf 1864)
- Sammlung um 41 Gerichte erweitert (Summe 1864). Ziel 3000.

## Änderung 17.12.2026 (SW v39, Sammlung auf 1823)
- Sammlung um 42 Gerichte erweitert (Summe 1823). Ziel 3000.

## Änderung 17.12.2026 (SW v38, Sammlung auf 1781)
- Sammlung um 36 Gerichte erweitert (Summe 1781). Ziel 3000.

## Änderung 17.12.2026 (SW v37, Sammlung auf 1745)
- Sammlung um 54 Gerichte erweitert (Summe 1745). Ziel 3000.

## Änderung 17.12.2026 (SW v36, Sammlung auf 1691)
- Sammlung um 44 Gerichte erweitert (Summe 1691). Ziel 3000.

## Änderung 17.12.2026 (SW v35, Sammlung auf 1647)
- Sammlung um 41 Gerichte erweitert (Summe 1647). Ziel 3000.

## Änderung 17.12.2026 (SW v34, Sammlung auf 1606)
- Sammlung um 49 Gerichte erweitert (Summe 1606). Ziel 3000.

## Änderung 17.12.2026 (SW v33, Sammlung auf 1557)
- Sammlung um 68 Gerichte erweitert (Summe 1557). Ziel 3000.

## Änderung 17.12.2026 (SW v32, Sammlung auf 1489)
- Sammlung um 81 Gerichte erweitert (Summe 1489). Ziel 3000.

## Änderung 17.12.2026 (SW v31, Sammlung auf 1408)
- Sammlung um 90 Gerichte erweitert (Summe 1408). Ziel 3000.

## Änderung 17.12.2026 (SW v30, Sammlung auf 1318)
- Sammlung um 105 Gerichte erweitert (Summe 1318). Ziel 3000.

## Änderung 17.12.2026 (SW v29, Sammlung auf 1213)
- Sammlung um 83 Gerichte erweitert (Summe 1213). Ziel 3000.

## Änderung 17.12.2026 (SW v28, Sammlung auf 1130)
- Sammlung um 89 Gerichte erweitert (Summe 1130). Ziel 3000.

## Änderung 17.12.2026 (SW v27, Sammlung auf 1041)
- Sammlung um 74 Gerichte erweitert (Summe 1041). Ziel 3000.

## Änderung 17.12.2026 (SW v26, Sammlung auf 967)
- Sammlung um 70 Gerichte erweitert (Summe 967). Ziel 3000.

## Änderung 17.12.2026 (SW v25, Sammlung auf 897)
- Sammlung um 81 Gerichte erweitert (Summe 897). Ziel 3000.

## Änderung 17.12.2026 (SW v24, Sammlung auf 816)
- Sammlung um 96 Gerichte erweitert (Summe 816). Ziel 3000.

## Änderung 17.12.2026 (SW v23, Sammlung auf 537)
- Sammlung: 134 neue Gerichte (Frühstück, Suppen, asiatische und indische Küche, Brot, Kuchen, Saucen), jetzt 537 insgesamt, ohne Dubletten, Format und Mengen geprüft. Ziel bleibt 3000.

## Änderung 17.12.2026 (SW v20, Suche mit Wortteilen, Sammlung auf 403)
- Suche im Wochenplan: Groß/Klein, Bindestriche und Leerzeichen egal. „Fladen“ findet alles mit Fladen im Namen, vorn oder hinten (Tempeh-Fladen, Kartoffelfladen). „Fladentempeh“ findet „Tempeh-Fladen“, weil alle Wörter des Titels in der Eingabe stecken. Gilt auch für eigene Rezepte. Geprüft in Node mit acht Testfällen.
- Sammlung: 122 neue Gerichte, jetzt 403 insgesamt, ohne Dubletten, Format und Mengen geprüft. Ziel bleibt 3000.
- Offen: Die Suche schlägt nur Wortteile vor, keine Tippfehler (z. B. „Tempe“ findet nichts außer wenn der Teil stimmt).

## Änderung 17.12.2026 (SW v18, Rezeptsammlung und Zutaten beim Einplanen)
- Neue Datei `rezepte-db.js`: Rezeptsammlung mit 281 Gerichten (Eierkuchen, Klopse, Tempeh-Fladen, Gulasch, Kuchen …). Format wie bei den Ideen, Zutaten „Menge Einheit Zutat“, damit die Einkaufsliste rechnet.
- Wochenplan, Tag „+“, Suchfeld immer sichtbar: Treffer aus der Sammlung. Ein Tipp übernimmt das Gericht als eigenes Rezept und plant es ein. Sammlung und eigene Rezepte stehen getrennt.
- Gericht gibt es nicht (oder hat keine Zutaten): Knopf „neu anlegen und Zutaten abfragen“. Eine Zutat pro Zeile, Portionen und Zeit. „Speichern und zum Einkauf“ legt das Rezept an, plant es ein und öffnet „Einkauf füllen“ für diese Woche. „Nur einplanen“ geht ohne Zutaten.
- Ein eigenes Rezept ohne Zutaten fragt beim Einplanen ebenfalls nach den Zutaten.
- Ersetzen (z. B. Weizenmehl gegen Dinkelmehl): wie bisher über Bearbeiten, Zutat ändern oder löschen. Kein eigener Knopf.
- Warum: Julius plant Wochen im Voraus. Wenn ein Gericht fehlt, sollen seine Zutaten sofort auf die Liste, ohne Umweg.
- Geprüft: Format und Mengen aller 281 Gerichte in Node (keine Zeile mit Zahl unlesbar). Auf dem Handy noch nicht gesehen.
- Offen: 3000 Gerichte sind noch nicht drin, erst 281. Die Sammlung wird aus allgemeinem Kochwissen geschrieben, nicht aus Websites abgeschrieben. Weitere Gerichte in Stapeln von rund 150 nachliefern. Die Mengen sind Richtwerte und nicht gegengeprüft.
- Offen: „Einkauf füllen“ aus allen Wochenplänen erst auf Zuruf von Julius, nicht automatisch.

## Änderung 17.12.2026 (SW v17, Einkaufsliste ohne Doppelungen)
- Jede Zutat auf der Liste merkt sich ihre Herkunft (Rezept oder Wochentag). Gleiche Zutaten werden zusammengerechnet.
- „Einkauf füllen“ im Wochenplan rechnet die Woche neu: Erneutes Füllen ändert nichts doppelt. Abgehakte Einträge bleiben stehen.
- Steht ein Rezept schon auf der Liste (über den Rezept-Knopf oder über die Woche), wird es nicht noch einmal gezählt. Über den Rezept-Knopf erscheint dann der Hinweis „steht schon auf der Liste“. Wer die Portionen ändern will, nimmt die Zutaten vorher von der Liste.
- Bekannte Grenze: Die Auswahl im Wochenplan zeigt auch Zutaten von Rezepten, die schon auf der Liste stehen. Der Hinweis darunter erklärt, dass sie nicht doppelt gezählt werden.
- Geprüft mit Node-Tests (Klopse + Eierkuchen, Woche zweimal füllen, Rezept zuerst oder danach, Kopfzeilen wie „Für die Soße:“). Auf dem Handy noch nicht gesehen.

## Änderung 17.12.2026 (SW v16)
- Gleiche Zutat aus mehreren Rezepten wird auf der Liste zusammengerechnet (z. B. Kartoffeln für Klopse 1 kg + Eierkuchen 500 g = 1,5 kg, eine Zeile). Gilt für offene Einträge ohne Wochenbezug; abgehakte Einträge bleiben getrennt. Die Zeilen merkt sich der Eintrag (`zeilen`), damit die Summe stimmt. Alte Einträge ohne `zeilen` zählen mit ihrem Text.
- Warum: Julius wollte nicht zweimal „Kartoffeln“ auf der Liste.
- Getestet mit Klopse + Eierkuchen in Node. Auf dem Handy noch nicht gesehen.

## Änderung 17.12.2026 (SW v15)
- Rezept: neuer Knopf „Zutaten auf die Einkaufsliste“. Dort die Portionszahl ±-stellen, die Zutaten werden mit dieser Zahl umgerechnet und auf eine gewählte Liste gesetzt (oder „Einkauf“ neu angelegt). Am Rezept selbst ändert sich nichts.
- Warum: Julius wollte bei einem Gericht direkt die Zutaten auf die Liste, ohne Umweg über den Wochenplan.
- Einkaufsliste als handgeschriebener Zettel: kariertes Papier, Handschrift-Schrift, gestrichelte Kästchen, leicht schräg, Klebeband oben. Abgehakte Zeilen durchgestrichen.
- Offen: Nur über Code geprüft (Rechnung „200 g Mehl × 2“ → „400 g“ getestet). Nicht auf dem Handy gesehen. Handschrift-Schrift gibt es nur, wenn das Gerät sie hat (Bradley Hand auf iPhone/Mac; sonst Segoe Print/Comic Sans, sonst Standardschrift).
- Doppelte Zutaten auf der Liste werden nicht zusammengezählt, sondern als eigene Zeilen angefügt.

## Änderung 17.12.2026 (SW v13)
- `mengen.js`: liest Zutatenzeilen, rechnet Portionen um, zählt gleiche Zutaten zusammen. Geprüft an allen 4521 Zutatenzeilen der 700 Ideen ohne Ausreißer. Warum ohne Änderung am Rezept: Die gewählte Portionszahl gilt nur für die Ansicht, das Original bleibt.
- `woche.js`: Wochenplan unter „Heute“ → „Woche“ und „Einkaufsliste füllen“. Was im Vorrat steht, sowie Salz, Pfeffer und Wasser sind nicht vorausgewählt. Erneutes Füllen ersetzt nur offene Einträge derselben Woche.
- Daten: neu `S.woche`, der alte Tagesplan `S.plan` wird beim Laden übernommen. Einträge älter als 60 Tage fallen weg.
- Behoben: Vorrat „Ei“ passte auf „Reis“; Kästchen standen über statt neben dem Text; Fotos gingen nur über die Kamera, nicht aus der Mediathek; versehentlich Abgehaktes blieb im Vorrat; gelöschte Listen lassen sich zurückholen.
- Offen: Test auf dem iPhone. Garzeiten im Text rechnen bewusst nicht mit, weil sie nicht einfach mitwachsen.

## Optik-Runde 2, 17. Dezember 2026
- Kräutergrün statt Orange in App, Kopfbild, Symbol und Dunkelmodus. Warum: Gelb-Orange gefällt nicht.

## Umzug auf den gemeinsamen Gruppenschutz, 19.12.2026 (SW v71)
- `cloud.js` (eigene kb_*-Gruppen) entfernt, dafür `gruppe.js` wie in den anderen Apps (data-app=kochbuch, Schlüssel kochbuch-v1). Grund: ein Weg für alle Apps, leichtere Pflege; das Cockpit liest nur die allgemeine Gruppe. Julius hat den möglichen Datenverlust in der Testphase freigegeben.
- Gruppen anlegen, wechseln und beitreten läuft über den Knopf „🔑 Code“. Die Gruppen-Karte unter Mehr zeigt nur noch die aktive Gruppe. „Urlaubsgruppe anlegen“ verweist auf den Knopf (Urlaubslisten bleiben in der aktiven Gruppe).
- Alte Gruppen in `kb_*` werden nicht übernommen. Der Stand auf dem Gerät kommt in die erste neue Gruppe.
- Das Cockpit bekommt „Wochenplan heute“.
- Offen: Der Autorname (`kochbuch.name`) wird nicht mehr abgefragt, neue Einträge zeigen „Unbekannt“. Nur Syntax-Check, nicht im Browser geprüft.

## 21.12.2026 Feinschliff-Durchgang
- Knöpfe reagieren beim Antippen, sauberere Überschriften, sichtbarer Tastaturfokus; wo vorhanden: Support/Account scrollen mit statt zu verdecken, Anmelde-Tor in App-Farbe mit Symbol. Warum: Julius wollte alle Apps schöner und feiner. Geprüft: Mac (headless, erfundene Daten), nicht am iPhone.

## 22.12.2026, Prüfung und Feinheiten (SW v74)
- Behoben: „+ Urlaubsliste“ zeigte seit dem Umzug nur einen Hinweis und legte nichts an; „Code“-Knopf lag über „Bearbeiten“; Name bei Notizen stand immer auf „Unbekannt“; „1,5 Std“ zählte als 65 Minuten; ein Backup ohne Foto-/Notizlisten hätte die Seite geleert.
- Neu: Schritte antippen (durchgestrichen), „Bildschirm anlassen“ beim Kochen, Zufallsrezept beachtet Suche und 30-Minuten-Filter, Name unter Mehr eintragbar.
- Warum: tiefe Prüfung, Wunsch Julius. Offen: Bildschirm anlassen nur auf echtem Gerät prüfbar; iPhone nicht getestet.
