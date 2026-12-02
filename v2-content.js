/* Turn on only after the approved Thorsten MP3 batch has been integrated and checked. */
window.FIPS_VOICE_READY = true;
const V2_CONTENT = {
  1:{title:'Der grosse Glitzerpups',type:'glitter',duration:'20 Sekunden',desc:'Glitzerexplosion und bewegte Sterne zum Fangen.',story:'Der rote Knopf? Den habe ich extra nicht beschriftet. Drück mal. Was soll schon glitzern?'},
  2:{title:'Turbo mit Nebenwirkung',type:'machine',duration:'20 Sekunden oder länger',desc:'Glitzer, Blasen und Rückwärts-Turbo verändern die Maschine sichtbar.',story:'Drei Turbos. Null Bedienungsanleitungen. Genau mein Fachgebiet.'},
  3:{title:'Kopf aus. Tanz an.',type:'cartoon',duration:'16 Sekunden',desc:'Klapper tanzt, verliert seinen Kopf und setzt ihn verkehrt herum auf.',story:'Klapper hat den Rhythmus im Blut. Also. Hätte er Blut. Film ab!'},
  4:{title:'Schneekurve: Vollgas!',type:'race',duration:'20–30 Sekunden',desc:'Kurze Spur-Rallye mit Turbo-Sternen, Hindernissen und Bestzeit.',story:'Motor an. Mütze fest. Mal sehen, wie schnell du durch die Schneekurve kommst.',extra:'Konsole statt Handy? Im vorhandenen Need for Speed Heat mit einem Erwachsenen ein kurzes geeignetes Rennen wählen. Eine Runde fahren, Zielzeit notieren, danach Fahrer wechseln und die eigene Zeit schlagen. Die Handy-Rallye ist die Alternative ohne Konsole.'},
  6:{title:'Mandarinen-Grand-Prix',type:'mandarin',duration:'20 Sekunden',desc:'Samichlaus und Schmutzli werfen Mandarinen in die Fangrunde.',story:'Samichlaus gibt Gas. Schmutzli fängt Mandarinen. Das nennt man wohl Fruchtsport.'},
  7:{title:'Päckli-Panik',type:'catch',duration:'20 Sekunden',desc:'Touch-Fangspiel mit echter Kollision, Turbo und Bestmarke.',story:'Meine Geschenkeschleuder hat Schluckauf. Fang die Päckli. Bevor sie sich selber auspacken.'},
  11:{title:'Nachtexpress: Bestzeit!',type:'race',duration:'20–35 Sekunden',desc:'Längere Nachtstrecke mit verändertem Hindernismuster und eigener Bestzeit.',story:'Neue Strecke, neue Bestzeit. Die Kurven hat jemand extra krumm gebaut.',extra:'Need for Speed Heat schon vorhanden? Mit einem Erwachsenen eine andere kurze geeignete Strecke als an Tag 4 wählen. Erst eine Zielzeit setzen, dann ein zweiter Versuch: weniger Kollisionen, bessere Linie. Oder gleich hier den Nachtexpress fahren.'},
  17:{title:'Mützen-Abwurf',type:'target',duration:'20 Sekunden',desc:'Bewegte Schneemänner treffen. Mützentreffer zählen doppelt.',story:'Schneebälle bereit? Triff die Ziele. Meine Mütze ist kein Ziel. Meistens.'},
  18:{title:'Sternen-Rallye',type:'race',duration:'20–35 Sekunden',desc:'Sterne geben Tempo, Schneehaufen kosten Zeit. Eigene Bestzeit schlagen.',story:'Sterne schnappen, Schnee ausweichen. Rudi hat die Bremse gefunden. Jetzt sucht er noch das Pedal.'},
  21:{title:'Nicht. Jetzt. JETZT!',type:'reaction',duration:'5 Reaktionen',desc:'Auf Grün reagieren; echte Reaktionszeit, Fehlstarts und Bestmarke.',story:'Warte auf das Signal. Dann drück. Nicht vorher. Die Maschine ist schon nervös genug.'}
};
for(const [day,data] of Object.entries(V2_CONTENT))Object.assign(DAYS[day-1],{extra:''},data);

const MORE_CONTENT = {
  "5": {
    "title": "Drei Spuren zum Schatz",
    "type": "Schatzsuche",
    "duration": "1–3 Minuten",
    "story": "Drei Hinweise, ein Stern. Ich würde beim ersten Hinweis anfangen. Aber ich bin auch rückwärts in die Werkstatt gekommen.",
    "desc": "Drei Spuren zum Schatz",
    "extra": ""
  },
  "8": {
    "title": "Würflis Gegen-Erfindung",
    "type": "Cartoon",
    "duration": "16 Sekunden",
    "story": "Würfli hat etwas erfunden. Es macht genau das Gegenteil. Also funktioniert es schon mal.",
    "desc": "Würflis Gegen-Erfindung",
    "extra": ""
  },
  "9": {
    "title": "Umhang ohne Anleitung",
    "type": "Superkräfte",
    "duration": "1–3 Minuten",
    "story": "Such dir eine Superkraft aus. Der Umhang ist gewaschen. Die Gebrauchsanweisung leider auch.",
    "desc": "Umhang ohne Anleitung",
    "extra": ""
  },
  "10": {
    "title": "Aufgeräumt. Falsch herum.",
    "type": "search",
    "duration": "1–3 Minuten",
    "story": "Ich habe aufgeräumt. Alles liegt jetzt am anderen falschen Ort. Findest du die drei Sachen?",
    "desc": "Aufgeräumt. Falsch herum.",
    "extra": ""
  },
  "12": {
    "title": "Maschine ohne Zweck",
    "type": "Maschinenbau",
    "duration": "1–3 Minuten",
    "story": "Bau eine Maschine. Wofür? Das finden wir raus, wenn sie läuft.",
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
    "story": "Drei Schlösser. Drei Rätsel. Ich habe den Schlüssel nicht verloren. Nur sehr gründlich weggelegt.",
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
    "story": "Würfli will hoch hinaus. Stapeln, umbauen, umwerfen. Die Schwerkraft hilft kostenlos mit.",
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
