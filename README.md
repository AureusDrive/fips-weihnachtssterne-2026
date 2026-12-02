# Fips und die 24 verlorenen Weihnachtssterne

Ein eigenständiger statischer Adventskalender für Dezember 2026: 24 Geschichten, Originalillustrationen, Touchspiele und gemeinsam spielbare Ideen. Ohne Anmeldung, Installation oder externe Laufzeitabhängigkeiten.

Die Türen öffnen nach dem Datum in Europa/Zürich. Nach Weihnachten bleiben sie offen. `?day=1` führt zu einer Tür und respektiert die Freigabe. `?preview=1` zeigt alle Türen mit getrenntem lokalem Spielstand und einer Durchsichtstabelle; beim Teilen wird diese Vorschau nicht übertragen.

Jede Tür hat einen Kalenderstern zum freiwilligen Mitnehmen, unabhängig vom Spielergebnis. Bisherige Sterne und geöffnete Türen bleiben erhalten. Spielpunkte landen getrennt im Punkteglas; abgeschlossene Runden und persönliche Rekorde werden lokal gespeichert. Die überarbeitete V2 enthält Lieferung mit Sprung/Rückwärtsgang, Slalom, Schlitten mit Trägheit, Stuntrennen, Drift-Tore, drei Schiebepuzzles, drei Labyrinthe, Kräfteparcours, Balance-Turm, Maschinenbau, Memory und vier gemeinsame Weihnachtsrunden. Die 25 offline erzeugten Thorsten/Kokoro-Clips starten manuell. Die Texte bleiben lesbar; Soundeffekte und Sprache teilen einen Audio-Besitzer. Keine Modelle oder Produktionsumgebungen werden ausgeliefert. [Herkunft und Lizenzen](CREDITS.md).

## Türchen bearbeiten und erkennen

`?edit=1` öffnet die separate Textwerkstatt: Titel, Vorlesetext, Beschreibung, Dauer und Extras ändern, lokal prüfen, als JSON exportieren und im Chat zur Veröffentlichung senden. Entwürfe verändern den Familienlink nicht. [Kurzanleitung und Veröffentlichung](EDITING.md).

Türzustände sind mit Form, Symbol und Text erkennbar: geschlossene Tür mit Schloss und Öffnungsdatum; geschlossene, freigegebene Tür «Jetzt öffnen»; offene Tür «Schon geöffnet»; goldener Stern «Stern gesammelt». Der heutige Tag ist zusätzlich markiert. Die Vorschau nennt die aufgehobene Datumssperre ausdrücklich.

## Lokal öffnen

Den Ordner mit einem beliebigen statischen Webserver bereitstellen, beispielsweise `python3 -m http.server 8000`, und `http://localhost:8000/` öffnen. Kein Build nötig.

## Ton und gemeinsame Extras

«Los!» gibt die AudioContext-Wiedergabe innerhalb der Bediengeste frei. «Ton testen» zeigt den technischen Zustand; ein aktiver AudioContext ist keine Garantie für hörbaren Ton am Gerät. Medienlautstärke, Stummschaltung und Browser können die Ausgabe weiter beeinflussen.

«Extra für gemeinsame Spielzeit» bleibt auf jeder Seite zugänglich. Vier Papa-Missionen und ein optionaler Dezembertag lassen sich manuell wählen. Es gibt keinen hinterlegten Anwesenheits- oder Betreuungskalender.

## Datenschutz

Die App sendet keine Spielstände oder Notizen. Lokaler Browserspeicher ist optional. GitHub Pages kann als Host technische Zugriffsdaten verarbeiten. Keine Tracker, fremden Schriftarten, Mikrofon- oder Kamerazugriffe.
