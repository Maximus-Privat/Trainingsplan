/* Übungsbibliothek und Vorlagen für den Plan-Baukasten.
   Einträge mit "ex" nutzen Erklärung und Figur aus index.html (EX).
   tags: "off" = Vorschlag Offseason, "in" = Vorschlag In-Season.
   off / ins: Standard-Dosierung, rest: Pause in Sekunden. */
"use strict";
const CATS = [
  {id:"speed",   name:"Speed & Antritt"},
  {id:"cuts",    name:"Cuts & Richtungswechsel"},
  {id:"plyo",    name:"Sprungkraft"},
  {id:"release", name:"Release & Hände"},
  {id:"block",   name:"Blocken"},
  {id:"legs",    name:"Kraft Beine & Hüfte"},
  {id:"upper",   name:"Kraft Oberkörper"},
  {id:"core",    name:"Rumpf"},
  {id:"prehab",  name:"Prävention & Mobility"}
];

const LIB = [
  /* ---------- Speed & Antritt ---------- */
  {id:"sprint10", cat:"speed", where:"Feld", name:"10-m-Sprint aus dem Stance", off:"6×10 m", ins:"4×10 m", rest:90, tags:["off","in"],
    why:"Antritt von der Line, die ersten Schritte entscheiden die Route.",
    steps:["In deinen WR-Stance gehen, Gewicht auf dem vorderen Fuß.","Explosiv rausdrücken, die ersten 3 Schritte kraftvoll und flach nach vorne.","10 m Vollgas, dann locker auslaufen.","Volle Pause, jeder Sprint muss maximal sein."]},
  {id:"fly20", cat:"speed", where:"Feld", name:"Fliegende 20 m", off:"4×20 m", ins:"3×20 m", rest:150, tags:["off","in"],
    why:"Trainiert die Höchstgeschwindigkeit für tiefe Routes.",
    steps:["20 m locker anlaufen und dabei steigern.","Ab dem Hütchen 20 m mit voller Geschwindigkeit.","Locker auslaufen.","Volle Pause, sonst wird es Ausdauertraining."]},
  {id:"wallA", cat:"speed", where:"Feld", name:"Wall Drill (A-March)", off:"3×10/S", ins:"2×10/S", rest:45, tags:["off","in"],
    why:"Lernt die Sprintposition: Körper schräg, Knie hoch, Fuß unter der Hüfte.",
    steps:["Hände an eine Wand, Körper schräg wie beim Antritt.","Ein Knie hochziehen, Fußspitze hoch.","Fuß kraftvoll unter die Hüfte zurück in den Boden drücken.","Erst einzeln, später schnell im Wechsel."]},
  {id:"fallstart", cat:"speed", where:"Feld", name:"Falling Start", off:"4×10 m", ins:"3×10 m", rest:90, tags:["off","in"],
    why:"Bringt dir die richtige Vorlage beim Antritt bei.",
    steps:["Aufrecht stehen, Körper gerade.","Nach vorne fallen lassen, bis du fast umkippst.","Im letzten Moment rausexplodieren und 10 m sprinten.","Erste Schritte kurz und kräftig."]},
  {id:"sledsprint", cat:"speed", where:"Gym/Feld", name:"Schlitten-Sprint", off:"6×15 m", ins:"3×10 m", rest:120, tags:["off"],
    why:"Mehr Kraft im Antritt durch Widerstand.",
    steps:["Schlitten leicht beladen (ca. 20–30 % Körpergewicht).","Vorlage wie beim Antritt, Arme aktiv.","15 m kraftvoll sprinten.","Nicht so schwer, dass du nur noch läufst."]},
  {id:"hill", cat:"speed", where:"Feld", name:"Bergsprints", off:"6×15 m", ins:"4×10 m", rest:120, tags:["off"],
    why:"Antritt und Hüftstreckung, schonend für die Hamstrings.",
    steps:["Einen kurzen, steilen Hügel suchen.","Kraftvoll hochsprinten, Knie hoch, Arme aktiv.","Langsam runtergehen als Pause."]},

  /* ---------- Cuts & Richtungswechsel ---------- */
  {id:"decel", cat:"cuts", where:"Feld", name:"Abbrems-Drill", off:"5×1", ins:"3×1", rest:60, tags:["off","in"],
    why:"Schnell abbremsen ist die Grundlage jedes scharfen Cuts und schützt das Knie.",
    steps:["10 m Vollgas sprinten.","In 3 Schritten zum Stillstand kommen: tief, Hüfte nach hinten, Knie über den Füßen.","Position 2 s halten.","Später: nach dem Stopp direkt in eine andere Richtung starten."]},
  {id:"cut45", cat:"cuts", where:"Feld", name:"Speed Cuts 45° (Zickzack)", off:"4×1", ins:"3×1", rest:75, tags:["off","in"],
    why:"Schnelle Cuts ohne viel Tempoverlust, wie bei Slant oder Post.",
    steps:["Hütchen im Zickzack alle 5 m aufstellen.","Mit Tempo anlaufen, am Hütchen über den Außenfuß abdrücken.","Körper bleibt tief, Blick in die neue Richtung.","Nicht abbremsen, sondern durch den Cut laufen."]},
  {id:"cut90", cat:"cuts", where:"Feld", name:"90°-Cut (Out/In-Break)", off:"4×1/S", ins:"3×1/S", rest:75, tags:["off","in"],
    why:"Der Break für Out-, In- und Dig-Routes.",
    steps:["10 m Vollgas wie den Stem einer Route.","In 3 kurzen Schritten absenken (Breakdown), Hüfte runter.","Über den Außenfuß 90° rausdrücken, Kopf und Hände drehen sofort mit.","5 m raus sprinten. Beide Richtungen."]},
  {id:"proagility", cat:"cuts", where:"Feld", name:"5-10-5 Pro Agility", off:"5×1", ins:"3×1", rest:90, tags:["off","in"],
    why:"Richtungswechsel um 180°, klassischer Combine-Test.",
    steps:["Drei Linien im Abstand von 5 m, Start an der Mitte.","5 m zur Seite, Linie mit der Hand berühren.","10 m in die andere Richtung, Linie berühren.","5 m zurück durch die Mitte."]},
  {id:"threecone", cat:"cuts", where:"Feld", name:"L-Drill (3-Cone)", off:"4×1", ins:"2×1", rest:90, tags:["off"],
    why:"Cuts in beide Richtungen und um das Hütchen herum.",
    steps:["Drei Hütchen in L-Form, je 5 m Abstand.","Zum 2. Hütchen und zurück, dann um das 2. Hütchen zum 3.","Um das 3. Hütchen herum und zurück zum Start.","Eng an den Hütchen bleiben."]},
  {id:"shufflesprint", cat:"cuts", where:"Feld", name:"Shuffle → Sprint auf Signal", off:"4×1/S", ins:"3×1/S", rest:60, tags:["off","in"],
    why:"Reaktion und Übergang von seitlich zu Vollgas.",
    steps:["Seitlich shufflen, tief bleiben.","Auf Zuruf oder Handzeichen eines Partners umdrehen.","10 m Vollgas in die neue Richtung."]},

  /* ---------- Sprungkraft ---------- */
  {id:"boxjump", cat:"plyo", where:"Gym", name:"Box Jump", fig:"boxjump", off:"4×3", ins:"3×3", rest:75, tags:["off","in"],
    why:"Explosivität für den Antritt. Leise landen.",
    steps:["Hüftbreit vor die Box stellen.","Arme nach hinten schwingen, schnell in die Viertelkniebeuge.","Explosiv abspringen und weich auf der Box landen.","Heruntersteigen, nicht springen."]},
  {id:"broadjump", cat:"plyo", where:"Gym/Feld", name:"Broad Jump", fig:"broadjump", off:"4×3", ins:"3×2", rest:75, tags:["off","in"],
    why:"Horizontale Kraft wie beim Antritt.",
    steps:["Hinter einer Linie stehen.","Arme nach hinten, Hüfte zurück.","So weit wie möglich nach vorne springen.","Landung 1 s stabil halten."]},
  {id:"latbound", cat:"plyo", where:"Gym/Feld", ex:"latbound", off:"4×3/S", ins:"3×3/S", rest:60, tags:["off","in"]},
  {id:"pogo", cat:"plyo", where:"Gym/Feld", name:"Pogo Hops", off:"3×15", ins:"2×15", rest:45, tags:["off","in"],
    why:"Steife, schnelle Sprunggelenke wie im Sprint.",
    steps:["Aufrecht stehen, Knie fast gestreckt.","Nur aus den Sprunggelenken schnell hüpfen.","Bodenkontakt so kurz wie möglich, wie ein Flummi."]},
  {id:"depthjump", cat:"plyo", where:"Gym", name:"Depth Jump", off:"3×4", ins:"2×3", rest:90, tags:["off"],
    why:"Reaktivkraft: schnell vom Boden weg nach dem Landen.",
    steps:["Auf eine niedrige Box (30–40 cm) stellen.","Herunterfallen lassen, nicht springen.","Beim Landen sofort maximal hochspringen.","Erst wenn Box Jumps sauber klappen."]},
  {id:"slhop", cat:"plyo", where:"Feld", name:"Einbeinige Hops vorwärts", off:"3×3/S", ins:"2×3/S", rest:60, tags:["off"],
    why:"Einbeinige Kraft und Stabilität wie in jedem Sprintschritt.",
    steps:["Auf einem Bein stehen.","Drei Sprünge vorwärts hintereinander.","Knie bleibt über dem Fuß, leise landen."]},
  {id:"skater", cat:"plyo", where:"Gym/Feld", name:"Skater Jumps", off:"3×5/S", ins:"2×4/S", rest:60, tags:["off","in"],
    why:"Seitlicher Abdruck und Abbremsen auf einem Bein.",
    steps:["Seitlich von einem Bein auf das andere springen.","Landung tief, Knie über dem Fuß.","Direkt zurück auf die andere Seite."]},

  /* ---------- Release & Hände ---------- */
  {id:"medball", cat:"release", where:"Gym", ex:"medball", off:"3×5", ins:"3×4", rest:45, tags:["off","in"]},
  {id:"mbrot", cat:"release", where:"Gym", name:"Medizinball-Rotationswurf", off:"3×5/S", ins:"2×4/S", rest:45, tags:["off","in"],
    why:"Kraft aus der Hüfte in die Hände, für Release und Hand-Fighting.",
    steps:["Seitlich zur Wand stehen, Ball auf Hüfthöhe.","Ausholen, Gewicht aufs hintere Bein.","Explosiv aus der Hüfte drehen und den Ball gegen die Wand werfen.","Fangen und wiederholen, dann Seite wechseln."]},
  {id:"handfight", cat:"release", where:"Feld", name:"Hand-Fighting: Swipe & Rip", off:"4×20 s", ins:"3×15 s", rest:45, tags:["off","in"],
    why:"Release gegen Press Coverage.",
    steps:["Partner hält die Hände wie ein Cornerback hoch.","Die Hände des Partners mit einem schnellen Swipe wegschlagen.","Mit dem anderen Arm durchreißen (Rip) und vorbeigehen.","Füße bleiben aktiv, nicht stehen bleiben."]},
  {id:"bandpunch", cat:"release", where:"Gym", name:"Band Punch (einarmig)", off:"3×8/S", ins:"2×6/S", rest:45, tags:["off","in"],
    why:"Schneller, kräftiger Stoß mit der Hand.",
    steps:["Band hinter dir befestigen, Griff auf Brusthöhe.","Athletischer Stand.","Explosiv nach vorne stoßen wie ein Punch.","Kontrolliert zurück."]},
  {id:"reactball", cat:"release", where:"Feld", name:"Reaktionsball / Tennisball-Catches", off:"3×30 s", ins:"2×30 s", rest:30, tags:["off","in"],
    why:"Schnelle Hände und Auge-Hand-Koordination.",
    steps:["Partner wirft Tennisbälle aus kurzer Distanz.","Nur mit den Händen fangen, nicht mit dem Körper.","Variante: Reaktionsball gegen die Wand, Ball springt unberechenbar."]},
  {id:"plyopush", cat:"release", where:"Gym", ex:"plyopush", off:"3×6", ins:"2×5", rest:60, tags:["off"]},

  /* ---------- Blocken ---------- */
  {id:"stalk", cat:"block", where:"Feld", name:"Stalk-Block-Drill (Partner)", off:"4×1", ins:"3×1", rest:60, tags:["off","in"],
    why:"WR-Blocking: auf den DB zulaufen, kontrollieren, nicht verlieren.",
    steps:["Auf den Partner zusprinten wie bei einer Route.","2–3 m vorher abbremsen, tief werden (Breakdown).","Hände innen auf die Brust, Daumen nach oben.","Füße weiter arbeiten lassen und zwischen Partner und Ball bleiben."]},
  {id:"sledpush", cat:"block", where:"Gym/Feld", name:"Schlitten schieben", off:"5×15 m", ins:"3×10 m", rest:90, tags:["off","in"],
    why:"Drückkraft aus Beinen und Rumpf wie beim Block.",
    steps:["Hände an die Griffe, Körper schräg nach vorne.","Mit kurzen, kräftigen Schritten schieben.","Rücken gerade, Bauch fest."]},
  {id:"pushpress", cat:"block", where:"Gym", name:"Push Press", off:"4×4", ins:"2×3", rest:120, tags:["off"],
    why:"Kraft von den Beinen über den Rumpf in die Arme.",
    steps:["Langhantel vorne auf den Schultern, hüftbreit stehen.","Kurz in die Knie gehen (Dip).","Aus den Beinen explosiv hochdrücken und die Stange über Kopf stoßen.","Kontrolliert zurück auf die Schultern."]},
  {id:"landmine", cat:"block", where:"Gym", ex:"landmine", off:"3×6/S", ins:"2×5/S", rest:75, tags:["off","in"]},
  {id:"invrow", cat:"block", where:"Gym", name:"Inverted Row", off:"3×10", ins:"2×8", rest:60, tags:["off","in"],
    why:"Zugkraft für den Rücken, Gegenpart zum Drücken beim Block.",
    steps:["Unter eine Stange auf Hüfthöhe legen, Körper gerade.","Brust zur Stange ziehen.","Langsam ablassen. Schwerer: Füße erhöhen."]},

  /* ---------- Kraft Beine & Hüfte ---------- */
  {id:"squat", cat:"legs", where:"Gym", ex:"squat", off:"4×5 · RIR 2", ins:"2×3 · RIR 3", rest:150, tags:["off","in"]},
  {id:"frontsquat", cat:"legs", where:"Gym", ex:"frontsquat", off:"4×5 · RIR 2", ins:"2×3 · RIR 3", rest:150, tags:["off"]},
  {id:"goblet", cat:"legs", where:"Gym", ex:"goblet", off:"3×8 · RIR 3", ins:"2×6 · RIR 3", rest:90, tags:[]},
  {id:"trapdl", cat:"legs", where:"Gym", name:"Trap-Bar-Kreuzheben", off:"4×4 · RIR 2", ins:"2×3 · RIR 3", rest:150, tags:["off","in"],
    why:"Viel Kraft für Antritt und Sprung, rückenfreundlicher als normales Kreuzheben.",
    steps:["In die Trap Bar stellen, Griffe seitlich greifen.","Hüfte nach hinten, Brust raus, Rücken gerade.","Aus den Beinen hochdrücken, oben ganz aufrichten.","Kontrolliert absetzen."]},
  {id:"rdl", cat:"legs", where:"Gym", ex:"rdl", off:"3×6 · RIR 2", ins:"2×5 · RIR 3", rest:120, tags:["off","in"]},
  {id:"bss", cat:"legs", where:"Gym", ex:"bss", off:"3×6/S · RIR 2", ins:"2×4/S · RIR 3", rest:90, tags:["off","in"]},
  {id:"stepup", cat:"legs", where:"Gym", ex:"stepup", off:"3×6/S", ins:"2×5/S", rest:60, tags:["off"]},
  {id:"latlunge", cat:"legs", where:"Gym", ex:"latlunge", off:"3×6/S", ins:"2×5/S", rest:75, tags:["off","in"]},
  {id:"hipthrust", cat:"legs", where:"Gym", ex:"hipthrust", off:"3×8 · RIR 2", ins:"2×6", rest:75, tags:["off","in"]},
  {id:"slrdl", cat:"legs", where:"Gym", ex:"slrdl", off:"3×8/S", ins:"2×6/S", rest:60, tags:["off","in"]},
  {id:"calfS", cat:"legs", where:"Gym", ex:"calfS", off:"3×10/S", ins:"2×8/S", rest:45, tags:["off","in"]},

  /* ---------- Kraft Oberkörper ---------- */
  {id:"dbbench", cat:"upper", where:"Gym", ex:"dbbench", off:"4×6 · RIR 2", ins:"2×5 · RIR 3", rest:90, tags:["off","in"]},
  {id:"chestpress", cat:"upper", where:"Gym", ex:"chestpress", off:"4×6 · RIR 2", ins:"2×5 · RIR 3", rest:90, tags:["off","in"]},
  {id:"bbbench", cat:"upper", where:"Gym", ex:"bbbench", off:"4×5 · RIR 2", ins:"2×4 · RIR 3", rest:120, tags:["off"]},
  {id:"pullup", cat:"upper", where:"Gym", ex:"pullup", off:"4×5 · RIR 2", ins:"2×5 · RIR 3", rest:90, tags:["off","in"]},
  {id:"chinup", cat:"upper", where:"Gym", ex:"chinup", off:"3×6", ins:"2×6", rest:75, tags:["off"]},
  {id:"latpull", cat:"upper", where:"Gym", ex:"latpull", off:"3×8", ins:"2×8", rest:75, tags:["off","in"]},
  {id:"dbrow", cat:"upper", where:"Gym", ex:"dbrow", off:"3×8/S", ins:"2×8/S", rest:60, tags:["off","in"]},
  {id:"facepull", cat:"upper", where:"Gym", ex:"facepull", off:"3×15", ins:"2×15", rest:45, tags:["off","in"]},
  {id:"pushup", cat:"upper", where:"Gym", ex:"pushup", off:"3×12", ins:"2×10", rest:60, tags:["off","in"]},

  /* ---------- Rumpf ---------- */
  {id:"pallof", cat:"core", where:"Gym", ex:"pallof", off:"3×10/S", ins:"2×8/S", rest:45, tags:["off","in"]},
  {id:"deadbug", cat:"core", where:"Gym", ex:"deadbug", off:"3×10", ins:"2×10", rest:45, tags:["off","in"]},
  {id:"kneeraise", cat:"core", where:"Gym", ex:"kneeraise", off:"3×10", ins:"2×10", rest:45, tags:["off"]},
  {id:"sideplank", cat:"core", where:"Gym", name:"Seitstütz", off:"3×30 s/S", ins:"2×25 s/S", rest:30, tags:["off","in"],
    why:"Seitliche Rumpfkraft für Kontakt und Cuts.",
    steps:["Seitlage, Ellbogen unter der Schulter.","Hüfte heben, Körper bildet eine Linie.","Halten, ruhig atmen, dann Seite wechseln."]},
  {id:"abwheel", cat:"core", where:"Gym", name:"Ab Wheel Rollout", off:"3×8", ins:"2×6", rest:60, tags:["off"],
    why:"Rumpfspannung gegen Überstrecken.",
    steps:["Kniend, Rad unter den Schultern.","Langsam nach vorne rollen, Bauch fest, kein Hohlkreuz.","So weit, wie du den Rücken gerade halten kannst, dann zurück."]},
  {id:"farmer", cat:"core", where:"Gym", ex:"farmer", off:"3×30 m", ins:"2×20 m", rest:60, tags:["off","in"]},

  /* ---------- Prävention & Mobility ---------- */
  {id:"nordic", cat:"prehab", where:"Gym", ex:"nordic", off:"3×4", ins:"2×3", rest:60, tags:["off","in"]},
  {id:"slidercurl", cat:"prehab", where:"Gym", ex:"slidercurl", off:"3×6", ins:"2×5", rest:60, tags:["off","in"]},
  {id:"copen", cat:"prehab", where:"Gym", ex:"copen", off:"3×20 s/S", ins:"2×15 s/S", rest:30, tags:["off","in"]},
  {id:"tib", cat:"prehab", where:"Gym", ex:"tib", off:"2×15", ins:"2×15", rest:30, tags:["off","in"]},
  {id:"calfB", cat:"prehab", where:"Gym", ex:"calfB", off:"2×15/S", ins:"2×12/S", rest:30, tags:["off","in"]},
  {id:"neck", cat:"prehab", where:"Gym", ex:"neck", off:"2×15 s", ins:"1×15 s", rest:0, tags:["off","in"]},
  {id:"mobility", cat:"prehab", where:"Gym", ex:"mobility", off:"8 min", ins:"8 min", rest:0, tags:["off","in"], hold:480}
];

/* ★ Vorschläge pro Phase (Auswahl der wichtigsten Übungen für einen WR) */
const SUGGEST = {
  off:["sprint10","fly20","sledsprint","decel","cut90","proagility","boxjump","broadjump","latbound","depthjump",
       "medball","handfight","stalk","pushpress","squat","trapdl","rdl","bss","hipthrust","nordic","copen","dbbench","pullup","pallof"],
  in:["sprint10","decel","cut90","pogo","latbound","medball","handfight","stalk","trapdl","bss","slrdl","nordic",
      "copen","tib","dbbench","pullup","landmine","pallof","mobility"]
};

/* Vorlagen: [Übung, Dosierung (optional), Pause (optional)] */
const TEMPLATES = [
  {id:"off3", name:"Offseason · 3 Tage", type:"off", desc:"Kraft und Speed. Ca. 60 min pro Einheit.",
    days:[
      {name:"Speed + Beine", items:[["sprint10"],["boxjump"],["squat"],["rdl"],["nordic"],["pallof"]]},
      {name:"Oberkörper + Release", items:[["medball"],["dbbench"],["pullup"],["landmine"],["handfight"],["facepull"]]},
      {name:"Cuts + Einbeinig", items:[["proagility"],["latbound"],["bss"],["hipthrust"],["copen"],["calfS"]]}
    ]},
  {id:"in2", name:"In-Season · 2 Tage", type:"in", desc:"Kraft erhalten, frisch fürs Spiel. Ca. 40 min, alles mit RIR 3.",
    days:[
      {name:"2 Tage nach dem Spiel", items:[["pogo"],["trapdl"],["nordic"],["dbbench"],["pullup"],["copen"]]},
      {name:"Spätestens 3 Tage vor dem Spiel", items:[["medball"],["bss"],["slrdl"],["landmine"],["tib"],["mobility"]]}
    ]},
  {id:"field2", name:"Speed & Cuts · Feld", type:"off", desc:"Zwei Einheiten auf dem Platz für Antritt, Cuts, Release und Blocken.",
    days:[
      {name:"Antritt", items:[["wallA"],["fallstart"],["sprint10"],["fly20"],["decel"]]},
      {name:"Cuts + Release + Block", items:[["shufflesprint"],["cut45"],["cut90"],["proagility"],["handfight"],["stalk"]]}
    ]}
];
