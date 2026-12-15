// =====================================================================
// Korrekturen und Ergänzungen (ab Version 2.2)
// Wird nach allen anderen Daten geladen und darf darum Texte ersetzen
// oder ergänzen. Fehler, die beim Profi-Check gefunden wurden.
// =====================================================================

// Hilfsfunktion: einen Absatz an den Text einer Seite anhängen
function ERGAENZE(id, absatz) {
  const s = SEITEN.find(x => x.id === id); if (!s) return;
  s.text = (s.text || "") + "\n\n" + absatz;
}

// ---------- Sachfehler Bombur ----------
// Vorher stand: «sechs Zwerge tragen ihn im Düsterwald». Das ist so falsch.
(() => {
  const s = SEITEN.find(x => x.id === "bombur"); if (!s) return;
  s.text = "Bombur ist der dickste und langsamste Zwerg in [[thorin|Thorins]] Gemeinschaft. Im [[duesterwald|Düsterwald]] fällt er in den verzauberten Fluss und schläft danach tagelang tief; die anderen Zwerge müssen ihn tragen.\n\n" +
    "Viele Jahre später erzählt Glóin in [[bruchtal|Bruchtal]], Bombur sei inzwischen so dick geworden, dass sechs junge Zwerge ihn vom Bett an den Tisch heben müssen (Der Herr der Ringe, «Viele Begegnungen»).";
})();

// ---------- Seiten, auf die bisher kein Link zeigte ----------
ERGAENZE("tolkien", "**Weitere Werke** ausserhalb von Mittelerde: [[bauer-giles|Bauer Giles von Ham]], [[blatt-tuefftler|Blatt von Tüftler]], [[schmied-grossholzingen|Der Schmied von Großholzingen]], [[roverandom|Roverandom]], die [[weihnachtsmann|Briefe vom Weihnachtsmann]] und seine Arbeit zu [[beowulf|Beowulf]].");
ERGAENZE("lothlorien", "Durch den Wald fliessen [[silberlauf|Silberlauf und Nimrodel]].");
ERGAENZE("ostlinge", "Südöstlich von [[mordor|Mordor]] liegt [[khand|Khand]]; von dort kommen die Variags, die ebenfalls für Sauron kämpfen.");
