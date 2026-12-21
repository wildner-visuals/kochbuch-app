# Briefing: Urlaubsliste als eigene Urlaubsgruppe

Stand: 17.12.2026. Noch nicht gebaut. Erst nach Freigabe von Julius.

## Ziel
Die Urlaubsliste ist ein eigener, getrennter Raum. Sie ist eine kurze, temporäre Gruppe. In ihr sieht man nur die Urlaubsliste, nicht Rezepte, Essensplan oder die Einkaufsliste der Hauptgruppe.

## Vorgaben und Warum

1. **Eigene Gruppe statt Liste in der Hauptgruppe.**
   Warum: Heute liegt die Urlaubsliste in derselben Gruppe wie Rezepte und Essensplan. Wer den Urlaubscode teilt, sieht alles. Eine eigene Gruppe trennt die Daten wirklich, nicht nur optisch.

2. **Nutzt die bestehende Gruppen-Technik (kb_create, kb_join, kb_pull, kb_push).**
   Warum: Die App kann schon mehrere Gruppen auf einem Gerät führen und wechseln. Keine neue Datenbanktabelle nötig, nur ein neuer Gruppentyp. Das ist der kleinste sichere Schritt.

3. **Die Urlaubsgruppe enthält nur die Liste.** Die Tabs Heute, Rezepte, Ideen und Geräte sind dort ausgeblendet.
   Warum: Du willst, dass man dort nicht auf alles Zugriff hat. Ausblenden allein reicht nicht als Schutz, deshalb gehören auch die Daten nicht in die Urlaubsgruppe.

4. **Teilen über den Gruppencode.** Wer den Code hat, kommt in die Urlaubsgruppe.
   Warum: So funktioniert es schon bei allen Gruppen. Keine Konten, kein neues Anmeldeverfahren.

5. **Bestehende Urlaubsliste wird beim Umbau in die neue Urlaubsgruppe verschoben.**
   Warum: Damit nichts verloren geht und die Hauptgruppe danach keine Urlaubsdaten mehr hat.

6. **Aufräumen nach dem Urlaub über das bestehende „Gruppe löschen“.**
   Warum: Die Gruppe soll temporär sein. Eine automatische Löschfrist wird nicht eingebaut, weil sie Daten ungefragt entfernen könnte.

## Schritte (nach Freigabe)
1. Datenform festlegen: Modus „urlaub“ im Gruppendatensatz. Alte Urlaubsliste aus der Hauptgruppe lösen.
2. Button „+ Urlaubsliste“ legt eine neue Urlaubsgruppe an (Name, z. B. „Urlaub Sommer“), statt eine Liste in der Hauptgruppe anzulegen.
3. Im Modus „urlaub“ nur den Einkauf-Reiter zeigen, ohne Rezepte, Plan, Ideen und Geräte.
4. Bestehende Urlaubsliste in die neue Urlaubsgruppe übernehmen.
5. Test mit Testdaten, Vorschau, danach Push. SW-Version erhöhen, STATUS.md aktualisieren.

## Offen, bitte entscheiden
- Soll die bestehende Urlaubsliste beim Umbau automatisch in eine neue Urlaubsgruppe wandern? (Empfehlung: ja)
- Soll die Urlaubsgruppe ein fester Name-Vorschlag haben, oder frei eingeben? (Empfehlung: frei, mit Vorschlag „Urlaub + Monat“)

## Nicht enthalten
- Kein Konto, keine Anmeldung.
- Keine automatische Löschung der Urlaubsgruppe.
- Keine Änderung an der Datenbank-Struktur, wenn es ohne geht. Das wird vor dem Bau geprüft.
