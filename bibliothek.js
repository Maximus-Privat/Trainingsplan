/* Übungsbibliothek, Trainingsziele und Vorlagen für den Gymplan-Launcher.
   Einträge mit "ex" nutzen Erklärung und Figur aus index.html (EX).
   d = Standard-Dosierung, off/ins = Football Offseason/Season, rest = Pause in s, iso = Isolationsübung. */
"use strict";
const CATS = [
  {id:"beine",    name:"Beine & Po"},
  {id:"brust",    name:"Brust"},
  {id:"ruecken",  name:"Rücken"},
  {id:"schulter", name:"Schultern"},
  {id:"arme",     name:"Arme"},
  {id:"rumpf",    name:"Rumpf"},
  {id:"speed",    name:"Speed & Antritt"},
  {id:"cuts",     name:"Cuts & Richtungswechsel"},
  {id:"plyo",     name:"Sprungkraft"},
  {id:"release",  name:"Release & Hände"},
  {id:"block",    name:"Blocken"},
  {id:"prehab",   name:"Prävention & Mobility"}
];

const GOALS = [
  {id:"muscle",   name:"Muskelaufbau",       hint:"8–12 Wdh., 60–90 s Pause"},
  {id:"strength", name:"Kraft",              hint:"3–6 Wdh., lange Pausen"},
  {id:"ath",      name:"Athletik",           hint:"Schnellkraft, Sprints, Sprünge"},
  {id:"off",      name:"Football Offseason", hint:"Kraft und Speed aufbauen"},
  {id:"in",       name:"Football Season",    hint:"Erhalten, frisch fürs Spiel"}
];

const LIB = [
  /* ---------- Beine & Po ---------- */
  {id:"squat", cat:"beine", where:"Gym", ex:"squat", d:"3×8", off:"4×5 · RIR 2", ins:"2×3 · RIR 3", rest:150},
  {id:"frontsquat", cat:"beine", where:"Gym", ex:"frontsquat", d:"3×6", off:"4×5 · RIR 2", ins:"2×3 · RIR 3", rest:150},
  {id:"goblet", cat:"beine", where:"Gym", ex:"goblet", d:"3×10", off:"3×8", ins:"2×6", rest:90},
  {id:"beinpresse", cat:"beine", where:"Gym", name:"Beinpresse", d:"3×10", off:"3×8", ins:"2×6", rest:120,
    why:"Viel Gewicht für die Oberschenkel, ohne den Rücken stark zu belasten.",
    steps:["Rücken und Po fest ans Polster, Füße hüftbreit mittig auf die Platte.","Sicherung lösen, Gewicht langsam absenken, bis die Knie etwa 90° gebeugt sind.","Über die ganze Fußsohle wegdrücken.","Oben die Knie nicht ganz durchstrecken."]},
  {id:"deadlift", cat:"beine", where:"Gym", name:"Kreuzheben (Langhantel)", d:"3×5", off:"4×4 · RIR 2", ins:"2×3 · RIR 3", rest:180,
    why:"Ganzkörperkraft aus Beinen, Po und Rücken.",
    steps:["Füße hüftbreit, Stange über der Fußmitte.","Stange schulterbreit greifen, Hüfte runter, Brust raus, Rücken gerade.","Tief einatmen, Bauch fest, Stange am Körper entlang hochziehen.","Oben Hüfte strecken, dann kontrolliert absetzen."]},
  {id:"trapdl", cat:"beine", where:"Gym", name:"Trap-Bar-Kreuzheben", d:"3×5", off:"4×4 · RIR 2", ins:"2×3 · RIR 3", rest:150,
    why:"Viel Kraft für Antritt und Sprung, rückenfreundlicher als normales Kreuzheben.",
    steps:["In die Trap Bar stellen, Griffe seitlich greifen.","Hüfte nach hinten, Brust raus, Rücken gerade.","Aus den Beinen hochdrücken, oben ganz aufrichten.","Kontrolliert absetzen."]},
  {id:"rdl", cat:"beine", where:"Gym", ex:"rdl", d:"3×8", off:"3×6 · RIR 2", ins:"2×5 · RIR 3", rest:120},
  {id:"bss", cat:"beine", where:"Gym", ex:"bss", d:"3×8/S", off:"3×6/S · RIR 2", ins:"2×4/S · RIR 3", rest:90},
  {id:"lunges", cat:"beine", where:"Gym", ex:"revlunge", d:"3×10/S", off:"3×8/S", ins:"2×6/S", rest:90},
  {id:"stepup", cat:"beine", where:"Gym", ex:"stepup", d:"3×8/S", off:"3×6/S", ins:"2×5/S", rest:60},
  {id:"latlunge", cat:"beine", where:"Gym", ex:"latlunge", d:"3×8/S", off:"3×6/S", ins:"2×5/S", rest:75},
  {id:"hipthrust", cat:"beine", where:"Gym", ex:"hipthrust", d:"3×10", off:"3×8 · RIR 2", ins:"2×6", rest:90},
  {id:"slrdl", cat:"beine", where:"Gym", ex:"slrdl", d:"3×8/S", off:"3×8/S", ins:"2×6/S", rest:60},
  {id:"legcurl", cat:"beine", where:"Gym", ex:"legcurl", d:"3×10", off:"3×8", ins:"2×8", rest:60, iso:1},
  {id:"beinstrecker", cat:"beine", where:"Gym", name:"Beinstrecker (Maschine)", d:"3×12", off:"3×10", ins:"2×10", rest:60, iso:1,
    why:"Isoliert die vorderen Oberschenkel.",
    steps:["Rücken ans Polster, Knie auf Höhe der Drehachse, Rolle vor den Schienbeinen.","Beine kontrolliert strecken.","Oben 1 s halten.","Langsam ablassen, nicht fallen lassen."]},
  {id:"adduktoren", cat:"beine", where:"Gym", name:"Adduktoren-Maschine", d:"3×12", off:"3×12", ins:"2×12", rest:60, iso:1,
    why:"Innenseite der Oberschenkel, schützt die Leiste.",
    steps:["Aufrecht sitzen, Polster an der Innenseite der Knie.","Beine kontrolliert zusammendrücken.","Langsam wieder öffnen."]},
  {id:"calfS", cat:"beine", where:"Gym", ex:"calfS", d:"3×12/S", off:"3×10/S", ins:"2×8/S", rest:45, iso:1},
  {id:"calfMachine", cat:"beine", where:"Gym", name:"Wadenheben an der Maschine", d:"3×15", off:"3×12", ins:"2×12", rest:45, iso:1,
    why:"Waden für Sprint und Sprung.",
    steps:["Fußballen auf die Kante, Fersen frei.","Fersen tief absenken.","Hoch auf die Zehenspitzen drücken, oben 1 s halten.","Langsam ablassen."]},

  /* ---------- Brust ---------- */
  {id:"bbbench", cat:"brust", where:"Gym", ex:"bbbench", d:"3×8", off:"4×5 · RIR 2", ins:"2×4 · RIR 3", rest:120},
  {id:"dbbench", cat:"brust", where:"Gym", ex:"dbbench", d:"3×10", off:"4×6 · RIR 2", ins:"2×5 · RIR 3", rest:90},
  {id:"inclinedb", cat:"brust", where:"Gym", name:"Schrägbankdrücken (KH)", fig:"dbbench", d:"3×10", off:"3×8", ins:"2×6", rest:90,
    why:"Obere Brust und vordere Schulter.",
    steps:["Bank auf ca. 30° stellen, Kurzhanteln auf den Oberschenkeln.","Hinlegen, Schulterblätter zusammen, Hanteln über der Brust.","Bis auf Brusthöhe absenken, Ellbogen etwa 45°.","Kraftvoll hochdrücken."]},
  {id:"chestpress", cat:"brust", where:"Gym", ex:"chestpress", d:"3×10", off:"4×6 · RIR 2", ins:"2×5 · RIR 3", rest:90},
  {id:"butterfly", cat:"brust", where:"Gym", name:"Butterfly (Maschine)", d:"3×12", off:"3×12", ins:"2×12", rest:60, iso:1,
    why:"Isoliert die Brust.",
    steps:["Sitz so einstellen, dass die Griffe auf Brusthöhe sind.","Arme leicht gebeugt, Brust raus.","Griffe vor der Brust zusammenführen, kurz halten.","Langsam öffnen bis zur Dehnung."]},
  {id:"cablefly", cat:"brust", where:"Gym", name:"Kabelzug-Flys", d:"3×12", off:"3×12", ins:"2×12", rest:60, iso:1,
    why:"Brust mit gleichmäßiger Spannung durch das Kabel.",
    steps:["Zwischen zwei Kabelzüge stellen, Griffe auf Schulterhöhe.","Kleiner Schritt nach vorne, Arme leicht gebeugt.","Hände in einem Bogen vor der Brust zusammenführen.","Langsam zurück bis zur Dehnung."]},
  {id:"dips", cat:"brust", where:"Gym", name:"Dips", d:"3×8", off:"3×8", ins:"2×6", rest:90,
    why:"Brust und Trizeps mit dem eigenen Körpergewicht.",
    steps:["Am Barren stützen, Arme gestreckt.","Oberkörper leicht nach vorne, langsam absenken bis die Oberarme waagerecht sind.","Kraftvoll hochdrücken.","Zu schwer? Mit Band oder an der Dip-Maschine."]},
  {id:"pushup", cat:"brust", where:"Gym", ex:"pushup", d:"3×12", off:"3×12", ins:"2×10", rest:60},

  /* ---------- Rücken ---------- */
  {id:"pullup", cat:"ruecken", where:"Gym", ex:"pullup", d:"3×8", off:"4×5 · RIR 2", ins:"2×5 · RIR 3", rest:90},
  {id:"chinup", cat:"ruecken", where:"Gym", ex:"chinup", d:"3×8", off:"3×6", ins:"2×6", rest:90},
  {id:"latpull", cat:"ruecken", where:"Gym", ex:"latpull", d:"3×10", off:"3×8", ins:"2×8", rest:75},
  {id:"cablerow", cat:"ruecken", where:"Gym", ex:"cablerow", d:"3×10", off:"3×8", ins:"2×8", rest:75},
  {id:"bbrow", cat:"ruecken", where:"Gym", name:"Langhantel-Rudern", d:"3×8", off:"4×6", ins:"2×6", rest:90,
    why:"Kräftiger oberer Rücken und Haltung.",
    steps:["Stange schulterbreit greifen, Hüfte nach hinten, Oberkörper etwa 45° vorgebeugt.","Rücken gerade, Bauch fest.","Stange zum Bauchnabel ziehen, Ellbogen nah am Körper.","Kontrolliert ablassen."]},
  {id:"dbrow", cat:"ruecken", where:"Gym", ex:"dbrow", d:"3×10/S", off:"3×8/S", ins:"2×8/S", rest:60},
  {id:"invrow", cat:"ruecken", where:"Gym", name:"Inverted Row", d:"3×10", off:"3×10", ins:"2×8", rest:60,
    why:"Zugkraft mit dem eigenen Körpergewicht.",
    steps:["Unter eine Stange auf Hüfthöhe legen, Körper gerade.","Brust zur Stange ziehen.","Langsam ablassen. Schwerer: Füße erhöhen."]},
  {id:"backext", cat:"ruecken", where:"Gym", name:"Rückenstrecker (Hyperextension)", d:"3×12", off:"3×10", ins:"2×10", rest:60, iso:1,
    why:"Unterer Rücken, Po und Hamstrings.",
    steps:["Hüfte knapp über dem Polster, Fersen fixiert.","Oberkörper mit geradem Rücken absenken.","Mit dem Po bis in eine gerade Linie hochkommen, nicht überstrecken."]},

  /* ---------- Schultern ---------- */
  {id:"ohp", cat:"schulter", where:"Gym", name:"Schulterdrücken (KH, sitzend)", fig:"dbpress", d:"3×10", off:"3×8", ins:"2×6", rest:90,
    why:"Kraft über Kopf für Schultern und Trizeps.",
    steps:["Aufrecht auf eine Bank mit Lehne setzen, Hanteln auf Schulterhöhe.","Bauch fest, Rücken an der Lehne.","Hanteln über den Kopf drücken, bis die Arme fast gestreckt sind.","Kontrolliert zurück auf Schulterhöhe."]},
  {id:"landmine", cat:"schulter", where:"Gym", ex:"landmine", d:"3×8/S", off:"3×6/S", ins:"2×5/S", rest:75},
  {id:"latraise", cat:"schulter", where:"Gym", name:"Seitheben (KH)", d:"3×15", off:"3×12", ins:"2×12", rest:60, iso:1,
    why:"Seitliche Schulter, breitere Schultern.",
    steps:["Aufrecht stehen, Hanteln seitlich, Arme leicht gebeugt.","Arme seitlich bis auf Schulterhöhe heben.","Kurz halten, langsam absenken.","Kein Schwung aus dem Oberkörper."]},
  {id:"reardelt", cat:"schulter", where:"Gym", name:"Reverse Butterfly", d:"3×15", off:"3×12", ins:"2×12", rest:60, iso:1,
    why:"Hintere Schulter und gesunde Haltung.",
    steps:["Mit der Brust zum Polster an die Butterfly-Maschine setzen.","Griffe mit leicht gebeugten Armen nach hinten ziehen.","Schulterblätter zusammen, kurz halten.","Langsam zurück."]},
  {id:"facepull", cat:"schulter", where:"Gym", ex:"facepull", d:"3×15", off:"3×15", ins:"2×15", rest:45, iso:1},
  {id:"shrug", cat:"schulter", where:"Gym", name:"Shrugs (KH)", d:"3×12", off:"3×12", ins:"2×10", rest:60, iso:1,
    why:"Nacken und oberer Trapez, schützt bei Kontakt.",
    steps:["Schwere Kurzhanteln seitlich halten.","Schultern gerade nach oben ziehen.","Oben 1 s halten, langsam ablassen."]},

  /* ---------- Arme ---------- */
  {id:"curl", cat:"arme", where:"Gym", name:"Bizepscurls (KH)", d:"3×12", off:"3×10", ins:"2×10", rest:60, iso:1,
    why:"Bizeps.",
    steps:["Aufrecht stehen, Hanteln seitlich, Handflächen nach vorne.","Ellbogen bleiben am Körper.","Hanteln zur Schulter beugen.","Langsam ablassen."]},
  {id:"hammercurl", cat:"arme", where:"Gym", name:"Hammercurls", d:"3×12", off:"3×10", ins:"2×10", rest:60, iso:1,
    why:"Bizeps und Unterarm, gut für den Griff.",
    steps:["Hanteln seitlich, Daumen zeigen nach vorne.","Ellbogen bleiben am Körper.","Hanteln hochbeugen, Handgelenk bleibt neutral.","Langsam ablassen."]},
  {id:"pushdown", cat:"arme", where:"Gym", name:"Trizepsdrücken am Kabel", d:"3×12", off:"3×10", ins:"2×10", rest:60, iso:1,
    why:"Trizeps für kräftiges Drücken.",
    steps:["Vor den Kabelzug stellen, Seil oder Stange oben greifen.","Ellbogen am Körper fixieren.","Nach unten strecken, bis die Arme gerade sind.","Langsam zurück, Ellbogen bleiben stehen."]},
  {id:"skull", cat:"arme", where:"Gym", name:"French Press (SZ-Stange)", d:"3×10", off:"3×10", ins:"2×8", rest:60, iso:1,
    why:"Langer Kopf des Trizeps.",
    steps:["Auf die Bank legen, SZ-Stange mit gestreckten Armen über der Brust.","Nur die Ellbogen beugen und die Stange Richtung Stirn absenken.","Oberarme bleiben ruhig.","Wieder strecken."]},

  /* ---------- Rumpf ---------- */
  {id:"plank", cat:"rumpf", where:"Gym", name:"Unterarmstütz (Plank)", d:"3×40 s", off:"3×40 s", ins:"2×30 s", rest:45, iso:1,
    why:"Rumpfspannung für alles andere.",
    steps:["Unterarme unter den Schultern, Körper gerade von Kopf bis Ferse.","Bauch und Po fest.","Zeit halten, ruhig atmen."]},
  {id:"sideplank", cat:"rumpf", where:"Gym", name:"Seitstütz", d:"3×30 s/S", off:"3×30 s/S", ins:"2×25 s/S", rest:30, iso:1,
    why:"Seitliche Rumpfkraft für Kontakt und Cuts.",
    steps:["Seitlage, Ellbogen unter der Schulter.","Hüfte heben, Körper bildet eine Linie.","Halten, ruhig atmen, dann Seite wechseln."]},
  {id:"pallof", cat:"rumpf", where:"Gym", ex:"pallof", d:"3×10/S", off:"3×10/S", ins:"2×8/S", rest:45, iso:1},
  {id:"deadbug", cat:"rumpf", where:"Gym", ex:"deadbug", d:"3×10", off:"3×10", ins:"2×10", rest:45, iso:1},
  {id:"kneeraise", cat:"rumpf", where:"Gym", ex:"kneeraise", d:"3×12", off:"3×10", ins:"2×10", rest:45, iso:1},
  {id:"cablecrunch", cat:"rumpf", where:"Gym", name:"Crunches am Kabel", d:"3×15", off:"3×12", ins:"2×12", rest:45, iso:1,
    why:"Gerade Bauchmuskeln mit Gewicht.",
    steps:["Vor dem Kabelzug knien, Seil neben dem Kopf halten.","Oberkörper einrollen, Ellbogen Richtung Knie.","Die Hüfte bleibt ruhig.","Langsam zurück."]},
  {id:"abwheel", cat:"rumpf", where:"Gym", name:"Ab Wheel Rollout", d:"3×8", off:"3×8", ins:"2×6", rest:60,
    why:"Rumpfspannung gegen Überstrecken.",
    steps:["Kniend, Rad unter den Schultern.","Langsam nach vorne rollen, Bauch fest, kein Hohlkreuz.","So weit, wie du den Rücken gerade halten kannst, dann zurück."]},
  {id:"farmer", cat:"rumpf", where:"Gym", ex:"farmer", d:"3×30 m", off:"3×30 m", ins:"2×20 m", rest:60},

  /* ---------- Speed & Antritt ---------- */
  {id:"sprint10", cat:"speed", where:"Feld", name:"10-m-Sprint aus dem Stance", d:"6×10 m", off:"6×10 m", ins:"4×10 m", rest:90,
    why:"Antritt, die ersten Schritte entscheiden.",
    steps:["In den Stance gehen, Gewicht auf dem vorderen Fuß.","Explosiv rausdrücken, die ersten 3 Schritte kraftvoll und flach nach vorne.","10 m Vollgas, dann locker auslaufen.","Volle Pause, jeder Sprint muss maximal sein."]},
  {id:"fly20", cat:"speed", where:"Feld", name:"Fliegende 20 m", d:"4×20 m", off:"4×20 m", ins:"3×20 m", rest:150,
    why:"Trainiert die Höchstgeschwindigkeit.",
    steps:["20 m locker anlaufen und dabei steigern.","Ab dem Hütchen 20 m mit voller Geschwindigkeit.","Locker auslaufen.","Volle Pause, sonst wird es Ausdauertraining."]},
  {id:"wallA", cat:"speed", where:"Feld", name:"Wall Drill (A-March)", d:"3×10/S", off:"3×10/S", ins:"2×10/S", rest:45,
    why:"Lernt die Sprintposition: Körper schräg, Knie hoch, Fuß unter der Hüfte.",
    steps:["Hände an eine Wand, Körper schräg wie beim Antritt.","Ein Knie hochziehen, Fußspitze hoch.","Fuß kraftvoll unter die Hüfte zurück in den Boden drücken.","Erst einzeln, später schnell im Wechsel."]},
  {id:"fallstart", cat:"speed", where:"Feld", name:"Falling Start", d:"4×10 m", off:"4×10 m", ins:"3×10 m", rest:90,
    why:"Bringt dir die richtige Vorlage beim Antritt bei.",
    steps:["Aufrecht stehen, Körper gerade.","Nach vorne fallen lassen, bis du fast umkippst.","Im letzten Moment rausexplodieren und 10 m sprinten."]},
  {id:"sledsprint", cat:"speed", where:"Gym/Feld", name:"Schlitten-Sprint", d:"6×15 m", off:"6×15 m", ins:"3×10 m", rest:120,
    why:"Mehr Kraft im Antritt durch Widerstand.",
    steps:["Schlitten leicht beladen (ca. 20–30 % Körpergewicht).","Vorlage wie beim Antritt, Arme aktiv.","15 m kraftvoll sprinten."]},
  {id:"hill", cat:"speed", where:"Feld", name:"Bergsprints", d:"6×15 m", off:"6×15 m", ins:"4×10 m", rest:120,
    why:"Antritt und Hüftstreckung, schonend für die Hamstrings.",
    steps:["Einen kurzen, steilen Hügel suchen.","Kraftvoll hochsprinten, Knie hoch, Arme aktiv.","Langsam runtergehen als Pause."]},

  /* ---------- Cuts & Richtungswechsel ---------- */
  {id:"decel", cat:"cuts", where:"Feld", name:"Abbrems-Drill", d:"5×1", off:"5×1", ins:"3×1", rest:60,
    why:"Schnell abbremsen ist die Grundlage jedes scharfen Cuts und schützt das Knie.",
    steps:["10 m Vollgas sprinten.","In 3 Schritten zum Stillstand kommen: tief, Hüfte nach hinten, Knie über den Füßen.","Position 2 s halten.","Später: nach dem Stopp direkt in eine andere Richtung starten."]},
  {id:"cut45", cat:"cuts", where:"Feld", name:"Speed Cuts 45° (Zickzack)", d:"4×1", off:"4×1", ins:"3×1", rest:75,
    why:"Schnelle Cuts ohne viel Tempoverlust.",
    steps:["Hütchen im Zickzack alle 5 m aufstellen.","Mit Tempo anlaufen, am Hütchen über den Außenfuß abdrücken.","Körper bleibt tief, Blick in die neue Richtung."]},
  {id:"cut90", cat:"cuts", where:"Feld", name:"90°-Cut (Out/In-Break)", d:"4×1/S", off:"4×1/S", ins:"3×1/S", rest:75,
    why:"Der Break für Out-, In- und Dig-Routes.",
    steps:["10 m Vollgas wie den Stem einer Route.","In 3 kurzen Schritten absenken (Breakdown), Hüfte runter.","Über den Außenfuß 90° rausdrücken, Kopf und Hände drehen sofort mit.","5 m raus sprinten. Beide Richtungen."]},
  {id:"proagility", cat:"cuts", where:"Feld", name:"5-10-5 Pro Agility", d:"5×1", off:"5×1", ins:"3×1", rest:90,
    why:"Richtungswechsel um 180°, klassischer Combine-Test.",
    steps:["Drei Linien im Abstand von 5 m, Start an der Mitte.","5 m zur Seite, Linie mit der Hand berühren.","10 m in die andere Richtung, Linie berühren.","5 m zurück durch die Mitte."]},
  {id:"threecone", cat:"cuts", where:"Feld", name:"L-Drill (3-Cone)", d:"4×1", off:"4×1", ins:"2×1", rest:90,
    why:"Cuts in beide Richtungen und um das Hütchen herum.",
    steps:["Drei Hütchen in L-Form, je 5 m Abstand.","Zum 2. Hütchen und zurück, dann um das 2. Hütchen zum 3.","Um das 3. Hütchen herum und zurück zum Start."]},
  {id:"shufflesprint", cat:"cuts", where:"Feld", name:"Shuffle → Sprint auf Signal", d:"4×1/S", off:"4×1/S", ins:"3×1/S", rest:60,
    why:"Reaktion und Übergang von seitlich zu Vollgas.",
    steps:["Seitlich shufflen, tief bleiben.","Auf Zuruf oder Handzeichen eines Partners umdrehen.","10 m Vollgas in die neue Richtung."]},

  /* ---------- Sprungkraft ---------- */
  {id:"boxjump", cat:"plyo", where:"Gym", name:"Box Jump", fig:"boxjump", d:"4×3", off:"4×3", ins:"3×3", rest:75,
    why:"Explosivität für Antritt und Sprung. Leise landen.",
    steps:["Hüftbreit vor die Box stellen.","Arme nach hinten schwingen, schnell in die Viertelkniebeuge.","Explosiv abspringen und weich auf der Box landen.","Heruntersteigen, nicht springen."]},
  {id:"broadjump", cat:"plyo", where:"Gym/Feld", name:"Broad Jump", fig:"broadjump", d:"4×3", off:"4×3", ins:"3×2", rest:75,
    why:"Horizontale Kraft wie beim Antritt.",
    steps:["Hinter einer Linie stehen.","Arme nach hinten, Hüfte zurück.","So weit wie möglich nach vorne springen.","Landung 1 s stabil halten."]},
  {id:"latbound", cat:"plyo", where:"Gym/Feld", ex:"latbound", d:"3×3/S", off:"4×3/S", ins:"3×3/S", rest:60},
  {id:"pogo", cat:"plyo", where:"Gym/Feld", name:"Pogo Hops", d:"3×15", off:"3×15", ins:"2×15", rest:45,
    why:"Steife, schnelle Sprunggelenke wie im Sprint.",
    steps:["Aufrecht stehen, Knie fast gestreckt.","Nur aus den Sprunggelenken schnell hüpfen.","Bodenkontakt so kurz wie möglich."]},
  {id:"depthjump", cat:"plyo", where:"Gym", name:"Depth Jump", d:"3×4", off:"3×4", ins:"2×3", rest:90,
    why:"Reaktivkraft: schnell vom Boden weg nach dem Landen.",
    steps:["Auf eine niedrige Box (30–40 cm) stellen.","Herunterfallen lassen, nicht springen.","Beim Landen sofort maximal hochspringen.","Erst wenn Box Jumps sauber klappen."]},
  {id:"slhop", cat:"plyo", where:"Feld", name:"Einbeinige Hops vorwärts", d:"3×3/S", off:"3×3/S", ins:"2×3/S", rest:60,
    why:"Einbeinige Kraft und Stabilität wie in jedem Sprintschritt.",
    steps:["Auf einem Bein stehen.","Drei Sprünge vorwärts hintereinander.","Knie bleibt über dem Fuß, leise landen."]},
  {id:"skater", cat:"plyo", where:"Gym/Feld", name:"Skater Jumps", d:"3×5/S", off:"3×5/S", ins:"2×4/S", rest:60,
    why:"Seitlicher Abdruck und Abbremsen auf einem Bein.",
    steps:["Seitlich von einem Bein auf das andere springen.","Landung tief, Knie über dem Fuß.","Direkt zurück auf die andere Seite."]},

  /* ---------- Release & Hände ---------- */
  {id:"medball", cat:"release", where:"Gym", ex:"medball", d:"3×5", off:"3×5", ins:"3×4", rest:45},
  {id:"mbrot", cat:"release", where:"Gym", name:"Medizinball-Rotationswurf", d:"3×5/S", off:"3×5/S", ins:"2×4/S", rest:45,
    why:"Kraft aus der Hüfte in die Hände.",
    steps:["Seitlich zur Wand stehen, Ball auf Hüfthöhe.","Ausholen, Gewicht aufs hintere Bein.","Explosiv aus der Hüfte drehen und den Ball gegen die Wand werfen.","Fangen und wiederholen, dann Seite wechseln."]},
  {id:"handfight", cat:"release", where:"Feld", name:"Hand-Fighting: Swipe & Rip", d:"4×20 s", off:"4×20 s", ins:"3×15 s", rest:45,
    why:"Release gegen Press Coverage.",
    steps:["Partner hält die Hände wie ein Cornerback hoch.","Die Hände des Partners mit einem schnellen Swipe wegschlagen.","Mit dem anderen Arm durchreißen (Rip) und vorbeigehen.","Füße bleiben aktiv."]},
  {id:"bandpunch", cat:"release", where:"Gym", name:"Band Punch (einarmig)", d:"3×8/S", off:"3×8/S", ins:"2×6/S", rest:45,
    why:"Schneller, kräftiger Stoß mit der Hand.",
    steps:["Band hinter dir befestigen, Griff auf Brusthöhe.","Athletischer Stand.","Explosiv nach vorne stoßen wie ein Punch.","Kontrolliert zurück."]},
  {id:"reactball", cat:"release", where:"Feld", name:"Reaktionsball / Tennisball-Catches", d:"3×30 s", off:"3×30 s", ins:"2×30 s", rest:30,
    why:"Schnelle Hände und Auge-Hand-Koordination.",
    steps:["Partner wirft Tennisbälle aus kurzer Distanz.","Nur mit den Händen fangen.","Variante: Reaktionsball gegen die Wand."]},
  {id:"plyopush", cat:"release", where:"Gym", ex:"plyopush", d:"3×6", off:"3×6", ins:"2×5", rest:60},

  /* ---------- Blocken ---------- */
  {id:"stalk", cat:"block", where:"Feld", name:"Stalk-Block-Drill (Partner)", d:"4×1", off:"4×1", ins:"3×1", rest:60,
    why:"WR-Blocking: auf den DB zulaufen, kontrollieren, nicht verlieren.",
    steps:["Auf den Partner zusprinten wie bei einer Route.","2–3 m vorher abbremsen, tief werden (Breakdown).","Hände innen auf die Brust, Daumen nach oben.","Füße weiter arbeiten lassen und zwischen Partner und Ball bleiben."]},
  {id:"sledpush", cat:"block", where:"Gym/Feld", name:"Schlitten schieben", d:"5×15 m", off:"5×15 m", ins:"3×10 m", rest:90,
    why:"Drückkraft aus Beinen und Rumpf wie beim Block.",
    steps:["Hände an die Griffe, Körper schräg nach vorne.","Mit kurzen, kräftigen Schritten schieben.","Rücken gerade, Bauch fest."]},
  {id:"pushpress", cat:"block", where:"Gym", name:"Push Press", d:"4×5", off:"4×4", ins:"2×3", rest:120,
    why:"Kraft von den Beinen über den Rumpf in die Arme.",
    steps:["Langhantel vorne auf den Schultern, hüftbreit stehen.","Kurz in die Knie gehen (Dip).","Aus den Beinen explosiv hochdrücken und die Stange über Kopf stoßen.","Kontrolliert zurück auf die Schultern."]},

  /* ---------- Prävention & Mobility ---------- */
  {id:"nordic", cat:"prehab", where:"Gym", ex:"nordic", d:"3×5", off:"3×4", ins:"2×3", rest:60},
  {id:"slidercurl", cat:"prehab", where:"Gym", ex:"slidercurl", d:"3×8", off:"3×6", ins:"2×5", rest:60},
  {id:"copen", cat:"prehab", where:"Gym", ex:"copen", d:"3×20 s/S", off:"3×20 s/S", ins:"2×15 s/S", rest:30},
  {id:"tib", cat:"prehab", where:"Gym", ex:"tib", d:"2×15", off:"2×15", ins:"2×15", rest:30, iso:1},
  {id:"calfB", cat:"prehab", where:"Gym", ex:"calfB", d:"2×15/S", off:"2×15/S", ins:"2×12/S", rest:30, iso:1},
  {id:"neck", cat:"prehab", where:"Gym", ex:"neck", d:"2×15 s", off:"2×15 s", ins:"1×15 s", rest:0},
  {id:"mobility", cat:"prehab", where:"Gym", ex:"mobility", d:"8 min", off:"8 min", ins:"8 min", rest:0, hold:480}
];

/* ★ Vorschläge pro Ziel */
const SUGGEST = {
  muscle:["squat","beinpresse","rdl","lunges","legcurl","beinstrecker","calfMachine","hipthrust","bbbench","dbbench","inclinedb","butterfly",
          "latpull","cablerow","pullup","bbrow","ohp","latraise","reardelt","curl","hammercurl","pushdown","plank","kneeraise","cablecrunch"],
  strength:["squat","deadlift","trapdl","frontsquat","rdl","bss","hipthrust","bbbench","dips","ohp","pushpress","pullup","bbrow","plank","farmer","abwheel"],
  ath:["sprint10","fly20","decel","cut45","proagility","boxjump","broadjump","latbound","pogo","medball","mbrot","sledpush",
       "trapdl","squat","bss","rdl","hipthrust","nordic","pullup","dbbench","pallof","copen"],
  off:["sprint10","fly20","sledsprint","decel","cut90","proagility","boxjump","broadjump","latbound","depthjump",
       "medball","handfight","stalk","pushpress","squat","trapdl","rdl","bss","hipthrust","nordic","copen","dbbench","pullup","pallof"],
  in:["sprint10","decel","cut90","pogo","latbound","medball","handfight","stalk","trapdl","bss","slrdl","nordic",
      "copen","tib","dbbench","pullup","landmine","pallof","mobility"]
};

/* Vorlagen: [Übung, Dosierung (optional), Pause (optional)] */
const TEMPLATES = [
  {id:"ppl", name:"Push / Pull / Beine", goal:"muscle", desc:"Klassischer Muskelaufbau in 3 Tagen. Ca. 60 min pro Einheit.",
    days:[
      {name:"Push (Brust, Schultern, Trizeps)", items:[["bbbench"],["inclinedb"],["ohp"],["latraise"],["butterfly"],["pushdown"]]},
      {name:"Pull (Rücken, Bizeps)", items:[["latpull"],["cablerow"],["bbrow"],["reardelt"],["curl"],["hammercurl"]]},
      {name:"Beine", items:[["squat"],["beinpresse"],["rdl"],["legcurl"],["beinstrecker"],["calfMachine"],["plank"]]}
    ]},
  {id:"upperlower", name:"Oberkörper / Unterkörper", goal:"strength", desc:"Kraft in 2 Tagen, jeder Tag 1–2× pro Woche.",
    days:[
      {name:"Oberkörper", items:[["bbbench"],["bbrow"],["ohp"],["pullup"],["dips"],["curl"]]},
      {name:"Unterkörper", items:[["squat"],["deadlift"],["lunges"],["legcurl"],["calfMachine"],["plank"]]}
    ]},
  {id:"fullbody", name:"Ganzkörper · 2 Tage", goal:"muscle", desc:"Für Einsteiger oder wenig Zeit. Tag A und B abwechseln.",
    days:[
      {name:"Ganzkörper A", items:[["squat"],["dbbench"],["latpull"],["rdl"],["latraise"],["plank"]]},
      {name:"Ganzkörper B", items:[["beinpresse"],["inclinedb"],["cablerow"],["lunges"],["ohp"],["kneeraise"]]}
    ]},
  {id:"athletik", name:"Athletik · 2 Tage", goal:"ath", desc:"Schnellkraft, Sprünge und Kraft für jede Sportart.",
    days:[
      {name:"Schnellkraft + Beine", items:[["boxjump"],["sprint10"],["trapdl"],["bss"],["nordic"],["pallof"]]},
      {name:"Sprünge + Oberkörper", items:[["latbound"],["decel"],["medball"],["dbbench"],["pullup"],["copen"]]}
    ]},
  {id:"off3", name:"Football Offseason · 3 Tage", goal:"off", desc:"Kraft und Speed aufbauen. Ca. 60 min pro Einheit.",
    days:[
      {name:"Speed + Beine", items:[["sprint10"],["boxjump"],["squat"],["rdl"],["nordic"],["pallof"]]},
      {name:"Oberkörper + Release", items:[["medball"],["dbbench"],["pullup"],["landmine"],["handfight"],["facepull"]]},
      {name:"Cuts + Einbeinig", items:[["proagility"],["latbound"],["bss"],["hipthrust"],["copen"],["calfS"]]}
    ]},
  {id:"in2", name:"Football Season · 2 Tage", goal:"in", desc:"Kraft erhalten, frisch fürs Spiel. Ca. 40 min, alles mit RIR 3.",
    days:[
      {name:"2 Tage nach dem Spiel", items:[["pogo"],["trapdl"],["nordic"],["dbbench"],["pullup"],["copen"]]},
      {name:"Spätestens 3 Tage vor dem Spiel", items:[["medball"],["bss"],["slrdl"],["landmine"],["tib"],["mobility"]]}
    ]},
  {id:"field2", name:"Football Speed & Cuts · Feld", goal:"off", desc:"Zwei Einheiten auf dem Platz für Antritt, Cuts, Release und Blocken.",
    days:[
      {name:"Antritt", items:[["wallA"],["fallstart"],["sprint10"],["fly20"],["decel"]]},
      {name:"Cuts + Release + Block", items:[["shufflesprint"],["cut45"],["cut90"],["proagility"],["handfight"],["stalk"]]}
    ]}
];
