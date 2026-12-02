# Türchen bearbeiten

[Textwerkstatt öffnen](https://aureusdrive.github.io/fips-weihnachtssterne-2026/?edit=1)

1. Tür wählen. Titel, Vorlesetext, Beschreibung, Dauer oder Extra bearbeiten. Die Dauer ist nur eine Textangabe, kein Spieltimer.
2. Die Textvorschau aktualisiert sich sofort. «Diesen Entwurf spielen» öffnet die echte Tür mit eigenem Testspielstand; nach weiteren Änderungen dort neu laden.
3. «Änderungen exportieren» speichert `fips-textaenderungen.json`. Die Datei im Chat senden und um Prüfung/Veröffentlichung bitten. Erst danach sehen alle Geräte die neuen Texte.

**Entwürfe bleiben nur in diesem Browser.** Sie verändern weder den normalen Kalender noch `?preview=1`. Export regelmässig sichern; Import und Zurücksetzen verlangen eine Bestätigung. Der Editor ist öffentlich, kein Passwortbereich: keine privaten Daten eingeben. Spiele/Level ändern wir im Code gemeinsam im Chat.

Fortgeschritten: Mit berechtigtem GitHub-Konto den exportierten Inhalt vollständig in [content-overrides.json](https://github.com/aureusdrive/fips-weihnachtssterne-2026/edit/main/content-overrides.json) einsetzen, committen und den Pages-Build abwarten. Vor Export die Werkstatt neu laden, falls jemand anders inzwischen veröffentlicht hat. Keine Tokens in die App eintragen.

## Technischer Vertrag

`{"version":1,"days":{"1":{"title":"Neuer Titel"}}}` — nur Tage `1`–`24`, nur `title`, `story`, `desc`, `duration`, `extra` als reiner Text und `audioStale` als Boolean. Die Datei wird nach `v2-content.js`, vor dem ersten Rendern geladen und vollständig validiert. Unbekannte Felder/IDs werden abgelehnt; HTML wird als Text angezeigt. Ein Ladefehler zeigt einen Hinweis und die Grundtexte.

Ein veränderter `story`-Text erzwingt `audioStale: true`: der alte Tagesclip bleibt stumm, auch in der Durchsicht. Unveränderte Tagesstimmen, Spielsounds und der separate Weihnachtsgruss bleiben erhalten. Nach einer neu erzeugten Aufnahme muss auch der zugehörige Grundtext in `v2-content.js`/`data.js` aktualisiert und geprüft werden; allein `audioStale: false` schaltet keinen unpassenden Clip frei.

[Familienlink zum Versenden](https://aureusdrive.github.io/fips-weihnachtssterne-2026/) — ohne `edit`, `draftPreview` oder `preview`.
