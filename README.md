# Fips und die 24 verlorenen Weihnachtssterne

Ein eigenständiger statischer Adventskalender für Dezember 2026: 24 Geschichten, Originalillustrationen, Touchspiele und gemeinsam spielbare Ideen. Ohne Anmeldung, Installation oder externe Laufzeitabhängigkeiten.

Die Türen öffnen nach dem Datum in Europa/Zürich. Nach Weihnachten bleiben sie offen. `?day=1` führt zu einer Tür und respektiert die Freigabe. `?preview=1` zeigt alle Türen mit getrenntem lokalem Spielstand und einer Durchsichtstabelle; beim Teilen wird diese Vorschau nicht übertragen.

Jede geöffnete Tür zählt einmal. Spiele und Aufgaben sind freiwillig. Ton startet manuell, jede Geschichte ist auch lesbar. Dieser lokale V2-Arbeitsstand enthält neue Arcade-Spiele und einen animierten Cartoon; die übrigen Tage werden noch überarbeitet. Die ausgewählte Thorsten-Stimme ist noch nicht integriert. Alte Audiodateien bleiben erhalten, ihre Wiedergabe ist über `FIPS_VOICE_READY` deaktiviert. Nicht als fertige V2 veröffentlichen. [Herkunft und Lizenzen](CREDITS.md).

## Lokal öffnen

Den Ordner mit einem beliebigen statischen Webserver bereitstellen, beispielsweise `python3 -m http.server 8000`, und `http://localhost:8000/` öffnen. Kein Build nötig.

## Datenschutz

Die App sendet keine Spielstände oder Notizen. Lokaler Browserspeicher ist optional. GitHub Pages kann als Host technische Zugriffsdaten verarbeiten. Keine Tracker, fremden Schriftarten, Mikrofon- oder Kamerazugriffe.
