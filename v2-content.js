/* Turn on only after the approved Thorsten MP3 batch has been integrated and checked. */
window.FIPS_VOICE_READY = true;
const V2_CONTENT = {
  1:{title:'Der grosse Glitzerpups',type:'glitter',duration:'20 Sekunden',desc:'Glitzerexplosion und bewegte Sterne zum Fangen.',story:'Der rote Knopf? Den habe ich extra nicht beschriftet. Drück mal. Was soll schon glitzern?'},
  2:{title:'Turbo mit Nebenwirkung',type:'machine',duration:'20 Sekunden oder länger',desc:'Glitzer, Blasen und Rückwärts-Turbo verändern die Maschine sichtbar.',story:'Fünf Guetzli zur Glocke. Spring über die Kisten. Rückwärts geht auch, aber die Guetzli schauen dann komisch.'},
  3:{title:'Kopf aus. Tanz an.',type:'cartoon',duration:'16 Sekunden',desc:'Klapper tanzt, verliert seinen Kopf und setzt ihn verkehrt herum auf.',story:'Klapper tanzt. Sein Kopf fällt ab. Er setzt ihn falsch herum auf und tanzt weiter.'},
  4:{title:'Schneekurve: Vollgas!',type:'race',duration:'Bis alle 4 Leben weg sind',desc:'Endlose Spur-Rallye: vier Herzen, automatische Schanzen, steigendes Tempo und Streckenrekord.',story:'Motor an. Mütze fest. Mal sehen, wie schnell du durch die Schneekurve kommst.',extra:'Konsole statt Handy? Im vorhandenen Need for Speed Heat mit einem Erwachsenen ein kurzes geeignetes Rennen wählen. Eine Runde fahren, Zielzeit notieren, danach Fahrer wechseln und die eigene Zeit schlagen. Die Handy-Rallye ist die Alternative ohne Konsole.'},
  6:{title:'Mandarinen-Grand-Prix',type:'mandarin',duration:'20 Sekunden',desc:'Samichlaus und Schmutzli werfen Mandarinen in die Fangrunde.',story:'Samichlaus gibt Gas. Schmutzli fängt Mandarinen. Das nennt man wohl Fruchtsport.'},
  7:{title:'Päckli-Panik',type:'catch',duration:'20 Sekunden',desc:'Touch-Fangspiel mit echter Kollision, Turbo und Bestmarke.',story:'Ab auf den Schlitten! Bäume meiden, Rampen nehmen. Der Schnee bremst besser als meine Füsse.'},
  11:{title:'Nachtexpress: Bestzeit!',type:'race',duration:'20–35 Sekunden',desc:'Längere Nachtstrecke mit verändertem Hindernismuster und eigener Bestzeit.',story:'Rampen, Lücken, wandernde Schranken. Jetzt zählt der richtige Sprung.',extra:'Need for Speed Heat schon vorhanden? Mit einem Erwachsenen eine andere kurze geeignete Strecke als an Tag 4 wählen. Erst eine Zielzeit setzen, dann ein zweiter Versuch: weniger Kollisionen, bessere Linie. Oder gleich hier den Nachtexpress fahren.'},
  17:{title:'Mützen-Abwurf',type:'target',duration:'20 Sekunden',desc:'Bewegte Schneemänner treffen. Mützentreffer zählen doppelt.',story:'Schneebälle bereit? Triff die Ziele. Meine Mütze ist kein Ziel. Meistens.'},
  18:{title:'Sternen-Rallye',type:'race',duration:'20–35 Sekunden',desc:'Sterne geben Tempo, Schneehaufen kosten Zeit. Eigene Bestzeit schlagen.',story:'Sechs Tore treffen. In der Kurve driften. Geradeaus kann jeder Schneeball.'},
  21:{title:'Nicht. Jetzt. JETZT!',type:'reaction',duration:'5 Reaktionen',desc:'Auf Grün reagieren; echte Reaktionszeit, Fehlstarts und Bestmarke.',story:'Bei Grün drücken. Bei Blau warten. Die Maschine versucht dich reinzulegen.'}
};
for(const [day,data] of Object.entries(V2_CONTENT))Object.assign(DAYS[day-1],{extra:''},data);

const MORE_CONTENT = {
  "5": {
    "title": "Drei Spuren zum Schatz",
    "type": "Schatzsuche",
    "duration": "1–3 Minuten",
    "story": "Sechs Teile, ein Schatz. Jeder Fund zeigt dir den nächsten Hinweis.",
    "desc": "Drei Spuren zum Schatz",
    "extra": ""
  },
  "8": {
    "title": "Würflis Gegen-Erfindung",
    "type": "Cartoon",
    "duration": "16 Sekunden",
    "story": "Würfli bestellt ein Guetzli. Die Maschine macht ein riesiges. Jetzt rennt das Guetzli hinter ihm her.",
    "desc": "Würflis Gegen-Erfindung",
    "extra": ""
  },
  "9": {
    "title": "Umhang ohne Anleitung",
    "type": "Superkräfte",
    "duration": "1–3 Minuten",
    "story": "Fels, Loch, Eisregen. Wähle die passende Kraft und schaff den Parcours.",
    "desc": "Umhang ohne Anleitung",
    "extra": ""
  },
  "10": {
    "title": "Aufgeräumt. Falsch herum.",
    "type": "search",
    "duration": "1–3 Minuten",
    "story": "Die Blöcke stehen im Weg. Schieb sie zur Seite und bring den goldenen Block zum Stern.",
    "desc": "Aufgeräumt. Falsch herum.",
    "extra": ""
  },
  "12": {
    "title": "Maschine ohne Zweck",
    "type": "Maschinenbau",
    "duration": "1–3 Minuten",
    "story": "Motor, Förderband, Sternform. Bau die Maschine richtig. Sonst klebt der Teig an der Decke.",
    "desc": "Maschine ohne Zweck",
    "extra": ""
  },
  "13": {
    "title": "Geweih FM",
    "type": "Cartoon",
    "duration": "16 Sekunden",
    "story": "Rudi gibt ein Konzert. Sein Geweih hat schon Empfang. Leider nur für Quatsch.",
    "desc": "Geweih FM",
    "extra": ""
  },
  "14": {
    "title": "Dreifach verriegelt",
    "type": "Escape",
    "duration": "1–3 Minuten",
    "story": "Die Uhr verrät den Code. In der Schublade liegt der Schlüssel zum Portal.",
    "desc": "Dreifach verriegelt",
    "extra": ""
  },
  "15": {
    "title": "Mond-Schwinger",
    "type": "Schwungspiel",
    "duration": "25 Sekunden",
    "story": "Umhang festhalten. Sterne einsammeln. Und bitte nicht im Mond hängen bleiben.",
    "desc": "Mond-Schwinger",
    "extra": ""
  },
  "16": {
    "title": "Knochen gegen Schnee",
    "type": "Cartoon",
    "duration": "16 Sekunden",
    "story": "Klapper gegen Schneemann. Das erste Rennen mit Ersatzkopf und schmelzender Konkurrenz.",
    "desc": "Knochen gegen Schnee",
    "extra": ""
  },
  "19": {
    "title": "Hoch hinaus. Dann runter.",
    "type": "Bauen & Umwerfen",
    "duration": "1–3 Minuten",
    "story": "Stopp den Stein genau über dem Turm. Der Überhang fällt ab. Und irgendwann der ganze Turm.",
    "desc": "Hoch hinaus. Dann runter.",
    "extra": ""
  },
  "20": {
    "title": "Der Selbsterfinder",
    "type": "Cartoon",
    "duration": "16 Sekunden",
    "story": "Meine Erfindung erfindet jetzt selber. Ich hoffe, sie erfindet zuerst einen Ausschalter.",
    "desc": "Der Selbsterfinder",
    "extra": ""
  },
  "22": {
    "title": "Wo war der Kopf?",
    "type": "memory",
    "duration": "1–3 Minuten",
    "story": "Zwei Karten, ein Paar. Wo war noch mal der Stern? Frag nicht mich. Ich suche meine Brille.",
    "desc": "Wo war der Kopf?",
    "extra": ""
  },
  "23": {
    "title": "Sackgassen-Express",
    "type": "Labyrinth",
    "duration": "1–3 Minuten",
    "story": "Ein Weg durch das Labyrinth. Finger ans Steuer. Sackgassen sind nur sehr kurze Umwege.",
    "desc": "Sackgassen-Express",
    "extra": ""
  },
  "24": {
    "title": "Vier Rollen. Ein Licht.",
    "type": "Familienfinale",
    "duration": "5–10 Minuten mit den gemeinsamen Runden",
    "story": "Vier Rollen, vier Runden Quatsch. Dann starten wir das goldene Weihnachtslicht.",
    "desc": "Vier Rollen. Ein Licht.",
    "extra": ""
  }
};
for(const [day,data] of Object.entries(MORE_CONTENT))Object.assign(DAYS[day-1],data);
const IMPROVEMENTS={"2": {"title": "Guetzli-Express", "duration": "Eine Lieferung", "desc": "Geschwindigkeit, Sprung und Rückwärtsfahrt; fünf Guetzli, echte Kollisionen."}, "5": {"title": "Sechs Spuren zum Schatz", "desc": "Sechs verknüpfte Funde bauen die Schatzmaschine."}, "7": {"title": "Schlitten-Schuss", "type": "sled", "duration": "Eine Abfahrt", "desc": "Schlitten mit Trägheit, Kurven, Bäumen und Rampen."}, "8": {"title": "Das Riesen-Guetzli", "desc": "Ein riesiges Guetzli jagt Würfli. Dann beisst Würfli zurück."}, "9": {"title": "Drei Kräfte. Ein Weg.", "desc": "Passende Kräfte überwinden Fels, Loch und Eisregen."}, "10": {"title": "Sternen-Ausfahrt", "type": "sliding", "desc": "Drei Schiebeblock-Puzzles mit Rückgängig und Neustart."}, "11": {"title": "Rampen-Nacht", "duration": "Eine Stunt-Runde", "desc": "Rampen, Lücken und bewegliche Schranken."}, "12": {"title": "Guetzli-Fabrik", "desc": "Reihenfolge der Bauteile entscheidet über Guetzli oder Teigunfall."}, "14": {"title": "Die Schlüsselkammer", "desc": "Uhrcode, Schublade, Inventarschlüssel und Portal sind verknüpft."}, "15": {"duration": "Drei kurze Level", "desc": "Drei unterschiedliche Sternenbahnen, je 15 Sekunden."}, "18": {"title": "Drift-Runde", "desc": "Trägheitslenkung, Drift-Taste und sechs Pflichttore für den Pokal."}, "19": {"title": "Würflis Balance-Turm", "desc": "Bewegte Steine exakt stapeln. Überhang schneidet den Turm schmaler."}, "21": {"title": "Grün los. Blau stopp.", "duration": "8 Signale", "desc": "Go/No-go: Grün tippen, Blau ignorieren. Fehler zählen zur Bestzeit."}, "22": {"desc": "Sechs Kartenpaare mit Versuchszähler und dauerhaftem persönlichem Rekord."}, "23": {"desc": "Drei gestaltete Labyrinthe mit Rückweg, Neustart und Schritt-Rekord."}};
for(const [day,data] of Object.entries(IMPROVEMENTS))Object.assign(DAYS[day-1],data);
