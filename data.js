// Inhalt des Arda-Wikis: alle Seiten, Ereignisse und Stammbäume.
// Alle Texte sind eigene Zusammenfassungen (keine Buchzitate).
// Links im Text: [[id]] oder [[id|angezeigter Text]]

// Seiten-Arten mit Symbol und Namen
const ARTEN = {
  zeitalter: { sym: "⏳", name: "Zeitalter" },
  wesen:     { sym: "✨", name: "Mächte & Wesen" },
  person:    { sym: "👤", name: "Personen" },
  volk:      { sym: "🧝", name: "Völker & Häuser" },
  ort:       { sym: "🏰", name: "Orte" },
  ereignis:  { sym: "⚔️", name: "Ereignisse" },
  ding:      { sym: "💍", name: "Gegenstände" },
  buch:      { sym: "📖", name: "Bücher" },
  tolkien:   { sym: "✒️", name: "Tolkien & Entstehung" },
  film:      { sym: "🎬", name: "Verfilmungen" }
};

// Zeitalter in der richtigen Reihenfolge (für Zeitleiste und Kacheln)
const ZEITALTER = [
  { id: "vor-der-zeit",      kurz: "VZ", name: "Vor der Zeit",      unter: "Ainur, Valar, Erschaffung" },
  { id: "erstes-zeitalter",  kurz: "EZ", name: "Erstes Zeitalter",  unter: "Silmarillion" },
  { id: "zweites-zeitalter", kurz: "ZZ", name: "Zweites Zeitalter", unter: "Númenor, Ringe" },
  { id: "drittes-zeitalter", kurz: "DZ", name: "Drittes Zeitalter", unter: "Hobbit, Herr der Ringe" },
  { id: "viertes-zeitalter", kurz: "4Z", name: "Viertes Zeitalter", unter: "Zeit der Menschen" }
];

const SEITEN = [
// ---------- Zeitalter ----------
{ id: "vor-der-zeit", art: "zeitalter", titel: "Vor der Zeit", za: "vor-der-zeit",
  kurz: "Von der Musik der Ainur bis zum Erwachen der Elben.",
  text: "Am Anfang steht [[eru]] allein. Er erschafft die [[ainur]] und lässt sie die [[ainulindale|Musik der Ainur]] singen. Aus dieser Musik entsteht die Welt [[arda]]. Ein Teil der Ainur steigt als [[valar]] und [[maiar]] in die Welt hinab, um sie zu gestalten.\n\n[[melkor]] stört von Anfang an das Werk der anderen. Die Valar bauen zuerst zwei grosse Lampen als Licht der Welt; Melkor zerstört sie. Danach ziehen die Valar nach [[valinor]] im Westen, wo [[yavanna]] die [[zwei-baeume|Zwei Bäume]] wachsen lässt.\n\nIn dieser Zeit lässt [[varda]] neue Sterne leuchten, und im fernen Osten erwachen die ersten [[elben]].",
  info: { "Beginnt": "mit der Musik der Ainur", "Endet": "Rückkehr der Noldor / erster Aufgang von Sonne und Mond (je nach Zählung)", "Wichtig": "Valar, Zwei Bäume, Erwachen der Elben" } },

{ id: "erstes-zeitalter", art: "zeitalter", titel: "Erstes Zeitalter", za: "erstes-zeitalter",
  kurz: "Der Kampf der Elben und Menschen um die Silmarilli.",
  text: "Das Erste Zeitalter ist die Zeit des [[silmarillion|Silmarillion]]. Nachdem [[melkor|Morgoth]] die [[zwei-baeume|Zwei Bäume]] vergiftet und die [[silmaril|Silmarilli]] geraubt hat, folgen [[feanor]] und viele [[noldor]] ihm nach Mittelerde.\n\nIn [[beleriand]] führen Elben und Menschen jahrhundertelang Krieg gegen [[angband]]. Berühmt sind die Geschichten von [[beren]] und [[luthien]] und von [[turin]].\n\nErst als [[earendil]] nach Valinor segelt und um Hilfe bittet, ziehen die Valar in den [[krieg-des-zorns|Krieg des Zorns]]. Morgoth wird besiegt, Beleriand versinkt im Meer.",
  info: { "Schauplatz": "Beleriand", "Ende": "Krieg des Zorns", "Buch": "Das Silmarillion" } },

{ id: "zweites-zeitalter", art: "zeitalter", titel: "Zweites Zeitalter", za: "zweites-zeitalter",
  kurz: "Aufstieg und Untergang von Númenor, die Ringe der Macht.",
  text: "Zum Dank für ihre Treue erhalten die Menschen, die gegen Morgoth gekämpft haben, die Insel [[numenor|Númenor]]. Ihr erster König ist [[elros]].\n\nIn Mittelerde gibt sich [[sauron]] als Freund aus und hilft den Elben-Schmieden, die [[ringe-der-macht|Ringe der Macht]] zu schmieden. Heimlich schmiedet er [[der-eine-ring|den Einen Ring]].\n\nSpäter verführt Sauron die Könige von Númenor. Die Insel geht unter. Nur [[elendil]] und seine Söhne retten sich nach Mittelerde. Das Zeitalter endet mit dem [[letztes-buendnis|Letzten Bündnis]] und Saurons Niederlage.",
  info: { "Dauer": "3441 Jahre", "Schauplatz": "Númenor, Mittelerde", "Ende": "Sieg des Letzten Bündnisses" } },

{ id: "drittes-zeitalter", art: "zeitalter", titel: "Drittes Zeitalter", za: "drittes-zeitalter",
  kurz: "Die Zeit des Hobbits und des Herrn der Ringe.",
  text: "[[isildur]] behält den Einen Ring, statt ihn zu zerstören, und verliert ihn kurz darauf. Über 2000 Jahre später findet [[bilbo]] den Ring – das erzählt [[der-hobbit|Der Hobbit]].\n\nIm [[ringkrieg|Ringkrieg]] trägt [[frodo]] den Ring nach [[mordor]], begleitet von [[sam]]. Gleichzeitig kämpfen [[aragorn]] und die anderen gegen Saurons Heere.\n\nMit der Zerstörung des Rings und der Abreise der Ringträger über das Meer endet das Zeitalter.",
  info: { "Dauer": "3021 Jahre", "Bücher": "Der Hobbit, Der Herr der Ringe", "Ende": "Abreise der Ringträger" } },

{ id: "viertes-zeitalter", art: "zeitalter", titel: "Viertes Zeitalter", za: "viertes-zeitalter",
  kurz: "Die Elben gehen, die Zeit der Menschen beginnt.",
  text: "Nach dem Ringkrieg regiert [[aragorn]] als König Elessar das wiedervereinigte Reich von [[gondor]] und Arnor. Die meisten [[elben]] verlassen Mittelerde und segeln nach Westen.\n\nÜber dieses Zeitalter hat Tolkien nur wenig geschrieben. Es gilt als Beginn der Zeit der Menschen.",
  info: { "König": "Elessar (Aragorn)", "Wichtig": "Abschied der Elben" } },

// ---------- Mächte & Wesen ----------
{ id: "eru", art: "wesen", titel: "Eru Ilúvatar", za: "vor-der-zeit",
  kurz: "Der Eine, Schöpfer von allem.",
  text: "Eru, auch Ilúvatar («Vater von allem») genannt, ist der Schöpfer. Er erschafft die [[ainur]] aus seinen Gedanken und gibt ihnen die Themen der [[ainulindale|Musik der Ainur]].\n\nDie Elben und Menschen nennt man «Kinder Ilúvatars», weil sie nicht von den Valar, sondern von Eru selbst stammen. Eru greift nur sehr selten direkt ein, etwa beim [[untergang-numenors|Untergang Númenors]].",
  info: { "Art": "Schöpfer", "Name bedeutet": "«Der Eine» / «Vater von allem»", "Erscheint in": "[[silmarillion]]" } },

{ id: "ainur", art: "wesen", titel: "Ainur", za: "vor-der-zeit",
  kurz: "Die ersten Geister, die Eru erschuf.",
  text: "Die Ainur («Heilige») sind Geistwesen, die [[eru]] vor der Welt erschaffen hat. Gemeinsam singen sie die [[ainulindale|grosse Musik]], aus der [[arda]] entsteht.\n\nWer in die Welt hinabsteigt, gehört entweder zu den mächtigen [[valar]] oder zu ihren Helfern, den [[maiar]].",
  info: { "Art": "Geistwesen", "Gruppen": "[[valar]], [[maiar]]" } },

{ id: "valar", art: "wesen", titel: "Valar", za: "vor-der-zeit",
  kurz: "Die vierzehn Mächte, die Arda gestalten (dazu der abgefallene Melkor).",
  text: "Die Valar sind die mächtigsten [[ainur]], die in die Welt gekommen sind. Sie formen [[arda]] und wohnen später in [[valinor]].\n\n**Die Herren:** [[manwe]], [[ulmo]], [[aule]], [[orome]], [[mandos]], Irmo und [[tulkas]].\n**Die Herrinnen (Valier):** [[varda]], [[yavanna]], [[nienna]], Estë, Vairë, Vána und Nessa.\n\n[[melkor]] gehörte ursprünglich auch dazu, wurde aber zum grossen Feind.",
  info: { "Anzahl": "14 (ohne Melkor)", "König": "[[manwe]]", "Wohnort": "[[valinor]]" } },

{ id: "maiar", art: "wesen", titel: "Maiar", za: "vor-der-zeit",
  kurz: "Helfer der Valar, weniger mächtig.",
  text: "Die Maiar sind [[ainur]] wie die Valar, aber weniger mächtig. Sie dienen einem bestimmten Vala.\n\nBekannte Maiar sind [[melian]], die Königin von Doriath, [[sauron]], der zu [[melkor]] überläuft, und die Zauberer (Istari) [[gandalf]] und [[saruman]]. Auch die Balrogs sind abgefallene Maiar.",
  info: { "Art": "Geistwesen", "Beispiele": "[[gandalf]], [[sauron]], [[melian]]" } },

{ id: "manwe", art: "wesen", titel: "Manwë", za: "vor-der-zeit",
  kurz: "König der Valar, Herr der Winde.",
  text: "Manwë ist der König von [[arda]] und der höchste der [[valar]]. Er herrscht über Luft und Winde; Adler sind seine Boten.\n\nMit seiner Gemahlin [[varda]] wohnt er auf dem höchsten Berg der Welt, dem Taniquetil in [[valinor]]. In den Gedanken Ilúvatars ist er der «Bruder» von [[melkor]], doch er ist das Gegenteil von ihm: frei von Machtgier.",
  info: { "Art": "[[valar|Vala]]", "Beiname": "Súlimo", "Gemahlin": "[[varda]]", "Wohnort": "Taniquetil, [[valinor]]", "Erscheint in": "[[silmarillion]]" } },

{ id: "varda", art: "wesen", titel: "Varda", za: "vor-der-zeit",
  kurz: "Königin der Sterne, bei den Elben Elbereth.",
  text: "Varda ist die Herrin der Sterne und die Gemahlin von [[manwe]]. Die [[elben]] lieben sie mehr als alle anderen [[valar]] und rufen sie als Elbereth Gilthoniel an.\n\nKurz vor dem Erwachen der Elben entzündet sie neue, hellere Sterne. Deshalb sind die ersten Dinge, die die Elben sehen, die Sterne.",
  info: { "Art": "[[valar|Valië]]", "Elbenname": "Elbereth", "Gemahl": "[[manwe]]", "Wohnort": "Taniquetil, [[valinor]]" } },

{ id: "ulmo", art: "wesen", titel: "Ulmo", za: "vor-der-zeit",
  kurz: "Herr der Gewässer.",
  text: "Ulmo herrscht über alle Meere, Flüsse und Quellen. Anders als die übrigen [[valar]] bleibt er meist nicht in [[valinor]], sondern bleibt über das Wasser mit Mittelerde verbunden.\n\nIm [[erstes-zeitalter|Ersten Zeitalter]] hilft er den Elben und Menschen immer wieder, etwa Tuor auf dem Weg nach Gondolin.",
  info: { "Art": "[[valar|Vala]]", "Bereich": "Wasser, Meere, Flüsse" } },

{ id: "aule", art: "wesen", titel: "Aulë", za: "vor-der-zeit",
  kurz: "Der Schmied der Valar, Schöpfer der Zwerge.",
  text: "Aulë ist der Meister aller Handwerke, Steine und Metalle. Seine Gemahlin ist [[yavanna]].\n\nWeil er ungeduldig auf die Kinder Ilúvatars wartet, erschafft er heimlich die [[zwerge]]. [[eru]] verzeiht ihm und gibt den Zwergen ein eigenes Leben. Auch [[sauron]] und [[saruman]] waren einst Maiar in Aulës Dienst.",
  info: { "Art": "[[valar|Vala]]", "Bereich": "Erde, Handwerk", "Gemahlin": "[[yavanna]]", "Schuf": "[[zwerge]]" } },

{ id: "yavanna", art: "wesen", titel: "Yavanna", za: "vor-der-zeit",
  kurz: "Herrin aller Pflanzen und Tiere.",
  text: "Yavanna, die «Geberin der Früchte», sorgt für alles, was wächst. Mit ihrem Gesang lässt sie die [[zwei-baeume|Zwei Bäume]] von Valinor entstehen.\n\nSie ist die Gemahlin von [[aule]]. Auf ihre Bitte hin gibt es die Ents als Hüter der Wälder.",
  info: { "Art": "[[valar|Valië]]", "Bereich": "Pflanzen, Tiere", "Gemahl": "[[aule]]", "Schuf": "[[zwei-baeume]]" } },

{ id: "mandos", art: "wesen", titel: "Mandos", za: "vor-der-zeit",
  kurz: "Richter der Valar, Hüter der Toten.",
  text: "Mandos (eigentlich Námo) wohnt in den Hallen von Mandos, wo die Geister der verstorbenen [[elben]] warten. Er kennt das Schicksal der Welt und spricht die Urteile der [[valar]].\n\nBerühmt ist sein Fluch über die [[noldor]] nach dem [[sippenmord|Sippenmord von Alqualondë]].",
  info: { "Art": "[[valar|Vala]]", "Eigentlicher Name": "Námo", "Bereich": "Tod, Schicksal" } },

{ id: "nienna", art: "wesen", titel: "Nienna", za: "vor-der-zeit",
  kurz: "Herrin der Trauer und des Mitgefühls.",
  text: "Nienna trauert um jedes Leid der Welt. Aus ihrer Trauer wächst Mitgefühl und Hoffnung. Von ihr lernt der Maia Olórin – später [[gandalf]] – Geduld und Mitleid.",
  info: { "Art": "[[valar|Valië]]", "Bereich": "Trauer, Mitleid" } },

{ id: "orome", art: "wesen", titel: "Oromë", za: "vor-der-zeit",
  kurz: "Der grosse Jäger, Entdecker der Elben.",
  text: "Oromë jagt in den dunklen Wäldern Mittelerdes die Geschöpfe von [[melkor]]. Dabei findet er als Erster die erwachten [[elben]] und lädt sie nach [[valinor]] ein.",
  info: { "Art": "[[valar|Vala]]", "Bereich": "Jagd, Wälder, Pferde" } },

{ id: "tulkas", art: "wesen", titel: "Tulkas", za: "vor-der-zeit",
  kurz: "Der Stärkste der Valar, Kämpfer gegen Melkor.",
  text: "Tulkas kommt als Letzter der [[valar]] in die Welt, um im Kampf gegen [[melkor]] zu helfen. Er ist fröhlich, unermüdlich und braucht keine Waffen.",
  info: { "Art": "[[valar|Vala]]", "Bereich": "Kraft, Kampf" } },

{ id: "melkor", art: "wesen", titel: "Melkor (Morgoth)", za: "vor-der-zeit",
  kurz: "Der mächtigste Ainu, der zum grossen Feind wurde.",
  text: "Melkor war der mächtigste der [[ainur]]. Schon in der [[ainulindale|Musik der Ainur]] will er eigene Wege gehen. In [[arda]] zerstört er immer wieder, was die [[valar]] erschaffen.\n\nEr vergiftet mit Ungoliant die [[zwei-baeume|Zwei Bäume]], tötet [[finwe]] und raubt die [[silmaril|Silmarilli]]. Darauf nennt ihn [[feanor]] Morgoth, «der dunkle Feind». Aus seiner Festung [[angband]] führt er Krieg gegen die Elben, bis er im [[krieg-des-zorns|Krieg des Zorns]] besiegt und aus der Welt verbannt wird.",
  info: { "Art": "[[valar|Vala]] (abgefallen)", "Name": "Morgoth = «dunkler Feind»", "Festung": "[[angband]]", "Diener": "[[sauron]], Balrogs" } },

{ id: "melian", art: "wesen", titel: "Melian", za: "erstes-zeitalter",
  kurz: "Maia, Königin von Doriath, Mutter von Lúthien.",
  text: "Melian ist eine [[maiar|Maia]], deren Gesang die Nachtigallen begleiten. Sie heiratet den Elbenkönig [[thingol]] – die einzige Ehe zwischen einer Ainu und einem Elben.\n\nIhr Zauber, der Gürtel Melians, schützt das Reich [[doriath]]. Ihre Tochter ist [[luthien]].",
  info: { "Art": "[[maiar|Maia]]", "Gemahl": "[[thingol]]", "Tochter": "[[luthien]]", "Reich": "[[doriath]]" } },

{ id: "sauron", art: "wesen", titel: "Sauron", za: "zweites-zeitalter",
  kurz: "Diener Morgoths, später selbst der Dunkle Herrscher.",
  text: "Sauron war ein [[maiar|Maia]] im Dienst von [[aule]], bevor er zu [[melkor]] überlief. Nach Morgoths Sturz bleibt er in Mittelerde.\n\nIm [[zweites-zeitalter|Zweiten Zeitalter]] täuscht er die Elben-Schmiede unter dem Namen Annatar und schmiedet [[der-eine-ring|den Einen Ring]]. Er verführt [[numenor|Númenor]] und wird vom [[letztes-buendnis|Letzten Bündnis]] besiegt. Im [[drittes-zeitalter|Dritten Zeitalter]] kehrt er nach [[mordor]] zurück. Mit der Zerstörung des Rings verliert er endgültig seine Macht.",
  info: { "Art": "[[maiar|Maia]]", "Andere Namen": "Annatar, der Dunkle Herrscher", "Reich": "[[mordor]]", "Ring": "[[der-eine-ring]]" } },

{ id: "gandalf", art: "wesen", titel: "Gandalf", za: "drittes-zeitalter",
  kurz: "Zauberer, der Mittelerde gegen Sauron beisteht.",
  text: "Gandalf ist eigentlich der [[maiar|Maia]] Olórin, der viel von [[nienna]] gelernt hat. Um das Jahr 1000 des [[drittes-zeitalter|Dritten Zeitalters]] kommt er als einer der Zauberer (Istari) nach Mittelerde.\n\nEr schickt [[bilbo]] auf die Reise in [[der-hobbit|Der Hobbit]] und begleitet die Gemeinschaft im [[ringkrieg|Ringkrieg]]. In [[moria]] stürzt er im Kampf mit einem Balrog, kehrt aber als Gandalf der Weisse zurück.",
  info: { "Art": "[[maiar|Maia]], Istar", "Andere Namen": "Olórin, Mithrandir, der Graue / Weisse", "Ring": "Narya (einer der drei Elbenringe)" } },

{ id: "saruman", art: "wesen", titel: "Saruman", za: "drittes-zeitalter",
  kurz: "Oberhaupt der Zauberer, der Sauron nacheifert.",
  text: "Saruman der Weisse ist als [[maiar|Maia]] Curumo ein Diener von [[aule]] gewesen. Er ist das Oberhaupt der Istari. In Isengard studiert er die Ringe und will selbst Macht gewinnen. Im [[ringkrieg|Ringkrieg]] verrät er [[gandalf]] und stellt sich auf die Seite des Bösen.",
  info: { "Art": "[[maiar|Maia]], Istar", "Wohnort": "Isengard (Orthanc)" } },

// ---------- Völker & Häuser ----------
{ id: "elben", art: "volk", titel: "Elben", za: "vor-der-zeit",
  kurz: "Die Erstgeborenen Kinder Ilúvatars, unsterblich an die Welt gebunden.",
  text: "Die Elben erwachen am See Cuiviénen unter den Sternen von [[varda]]. [[orome]] findet sie und lädt sie nach [[valinor]] ein. Viele folgen dem Ruf, andere bleiben in Mittelerde.\n\nSo entstehen verschiedene Gruppen, etwa die Vanyar, die [[noldor]] und die Teleri; die Sindar um [[thingol]] bleiben in [[beleriand]]. Elben altern nicht und sterben nur durch Gewalt oder Kummer.",
  info: { "Erwachen": "Cuiviénen", "Gruppen": "Vanyar, [[noldor]], Teleri, Sindar", "Besonderheit": "unsterblich" } },

{ id: "noldor", art: "volk", titel: "Noldor", za: "erstes-zeitalter",
  kurz: "Das Elbenvolk der Wissenden und Schmiede.",
  text: "Die Noldor sind das zweite Elbenvolk, das nach [[valinor]] zieht. Sie lieben Wissen und Handwerk und lernen von [[aule]]. Ihr König ist [[finwe]].\n\nNach dem Raub der [[silmaril|Silmarilli]] folgen viele von ihnen [[feanor]] nach Mittelerde. Ihr Kampf gegen Morgoth ist der Kern des [[silmarillion|Silmarillion]].",
  info: { "König": "[[finwe]]", "Bekannte": "[[feanor]], [[fingolfin]], [[galadriel]]" } },

{ id: "menschen", art: "volk", titel: "Menschen", za: "erstes-zeitalter",
  kurz: "Die Zweitgeborenen, sterblich, mit der «Gabe Ilúvatars».",
  text: "Die Menschen erwachen beim ersten Aufgang der Sonne. Anders als die Elben sterben sie und verlassen die Welt – das nennt Tolkien die «Gabe Ilúvatars».\n\nDie Menschen, die den Elben gegen Morgoth helfen, heissen Edain. Ihre Nachkommen werden die Númenórer und später die Dúnedain wie [[aragorn]].",
  info: { "Erwachen": "beim ersten Sonnenaufgang", "Besonderheit": "sterblich", "Bekannte": "[[beren]], [[turin]], [[aragorn]]" } },

{ id: "zwerge", art: "volk", titel: "Zwerge", za: "vor-der-zeit",
  kurz: "Von Aulë erschaffen, Meister von Stein und Metall.",
  text: "[[aule]] schafft die sieben Väter der Zwerge. [[eru]] nimmt sie an, lässt sie aber schlafen, bis die Elben erwacht sind. Der älteste ist [[durin]].\n\nZwerge sind zäh, stolz und grossartige Baumeister, zum Beispiel von [[moria]].",
  info: { "Schöpfer": "[[aule]]", "Ältester": "[[durin]]", "Bekannte": "[[thorin]], Gimli" } },

{ id: "hobbits", art: "volk", titel: "Hobbits", za: "drittes-zeitalter",
  kurz: "Kleines, gemütliches Volk aus dem Auenland.",
  text: "Hobbits sind etwa halb so gross wie Menschen, haben haarige Füsse und lieben gutes Essen und Ruhe. Sie wohnen vor allem im [[auenland|Auenland]].\n\nGerade weil sie keine Macht suchen, spielen [[bilbo]], [[frodo]] und [[sam]] eine entscheidende Rolle in der Geschichte des Rings.",
  info: { "Heimat": "[[auenland]]", "Bekannte": "[[bilbo]], [[frodo]], [[sam]]" } },

// ---------- Personen ----------
{ id: "finwe", art: "person", titel: "Finwë", za: "vor-der-zeit",
  kurz: "Erster König der Noldor.",
  text: "Finwë führt die [[noldor]] nach [[valinor]]. Mit Míriel hat er den Sohn [[feanor]], mit Indis die Söhne [[fingolfin]] und Finarfin.\n\nAls [[melkor]] die Silmarilli raubt, wird Finwë getötet – der erste Mord in Valinor.",
  info: { "Volk": "[[noldor]]", "Söhne": "[[feanor]], [[fingolfin]], Finarfin" } },

{ id: "feanor", art: "person", titel: "Fëanor", za: "erstes-zeitalter",
  kurz: "Grösster Handwerker der Elben, Schöpfer der Silmarilli.",
  text: "Fëanor, Sohn von [[finwe]], ist der begabteste aller [[noldor]]. Er erschafft die [[silmaril|Silmarilli]], in denen das Licht der [[zwei-baeume|Zwei Bäume]] gefangen ist.\n\nAls [[melkor]] sie raubt, schwört Fëanor mit seinen sieben Söhnen einen schrecklichen Eid und führt die Noldor nach Mittelerde. Unterwegs kommt es zum [[sippenmord|Sippenmord]]. Kurz nach der Ankunft fällt er im Kampf gegen Balrogs.",
  info: { "Volk": "[[noldor]]", "Vater": "[[finwe]]", "Schuf": "[[silmaril|Silmarilli]]", "Söhne": "sieben, u. a. Maedhros und Maglor" } },

{ id: "fingolfin", art: "person", titel: "Fingolfin", za: "erstes-zeitalter",
  kurz: "Hochkönig der Noldor, kämpfte allein gegen Morgoth.",
  text: "Fingolfin, Halbbruder von [[feanor]], führt sein Volk über das Eis der Helcaraxë nach Mittelerde. Er wird Hochkönig der Noldor.\n\nNach einer grossen Niederlage reitet er allein vor die Tore von [[angband]] und fordert [[melkor|Morgoth]] zum Zweikampf. Er verwundet ihn siebenmal, bevor er fällt.",
  info: { "Volk": "[[noldor]]", "Vater": "[[finwe]]", "Söhne": "Fingon, Turgon" } },

{ id: "galadriel", art: "person", titel: "Galadriel", za: "drittes-zeitalter",
  kurz: "Mächtige Elbin, Herrin von Lothlórien.",
  text: "Galadriel ist eine Enkelin von [[finwe]] und eine der grössten Elben. Sie zieht mit den [[noldor]] nach Mittelerde und bleibt dort durch alle Zeitalter.\n\nMit ihrem Gemahl Celeborn herrscht sie im [[drittes-zeitalter|Dritten Zeitalter]] über Lothlórien und trägt Nenya, einen der drei Elbenringe. Als [[frodo]] ihr den Einen Ring anbietet, lehnt sie ab und darf danach in den Westen zurückkehren.",
  info: { "Volk": "[[noldor]]", "Vater": "Finarfin", "Gemahl": "Celeborn", "Ring": "Nenya" } },

{ id: "thingol", art: "person", titel: "Thingol", za: "erstes-zeitalter",
  kurz: "König der Sindar in Doriath.",
  text: "Thingol (Elwe) ist einer der Anführer der Elben auf dem Weg nach Westen. In [[beleriand]] verliebt er sich in die Maia [[melian]] und bleibt in Mittelerde.\n\nEr regiert das verborgene Reich [[doriath]]. Seine Tochter [[luthien]] verliebt sich in den Menschen [[beren]].",
  info: { "Volk": "Sindar", "Gemahlin": "[[melian]]", "Tochter": "[[luthien]]", "Reich": "[[doriath]]" } },

{ id: "luthien", art: "person", titel: "Lúthien", za: "erstes-zeitalter",
  kurz: "Die schönste aller Elben, Gefährtin von Beren.",
  text: "Lúthien ist die Tochter von [[thingol]] und [[melian]]. Sie liebt den Menschen [[beren]]. Gemeinsam holen sie einen [[silmaril]] aus Morgoths Krone in [[angband]].\n\nAls Beren stirbt, darf Lúthien wählen: Sie gibt ihre Unsterblichkeit auf, um mit ihm zu leben. Ihre Geschichte war Tolkien sehr wichtig.",
  info: { "Eltern": "[[thingol]], [[melian]]", "Gefährte": "[[beren]]", "Sohn": "Dior", "Buch": "[[beren-und-luthien]]" } },

{ id: "beren", art: "person", titel: "Beren", za: "erstes-zeitalter",
  kurz: "Menschenheld, der mit Lúthien einen Silmaril holte.",
  text: "Beren kommt nach [[doriath]] und verliebt sich in [[luthien]]. [[thingol]] verlangt als Brautpreis einen [[silmaril]] – eine fast unmögliche Aufgabe.\n\nMit Lúthiens Hilfe gelingt es, doch Beren verliert dabei eine Hand an den Wolf Carcharoth. Beren und Lúthien sind Vorfahren von [[elrond]] und [[aragorn]].",
  info: { "Volk": "[[menschen]]", "Gefährtin": "[[luthien]]", "Buch": "[[beren-und-luthien]]" } },

{ id: "turin", art: "person", titel: "Túrin Turambar", za: "erstes-zeitalter",
  kurz: "Tragischer Held, verfolgt von Morgoths Fluch.",
  text: "Túrin ist der Sohn von Húrin. Weil sein Vater Morgoth trotzt, verflucht dieser die ganze Familie. Túrin wird ein grosser Krieger, doch alles, was er anfasst, endet im Unglück.\n\nEr tötet den Drachen Glaurung, aber seine Geschichte endet tragisch. Sie wird in [[kinder-hurins|Die Kinder Húrins]] erzählt.",
  info: { "Volk": "[[menschen]]", "Vater": "Húrin", "Buch": "[[kinder-hurins]]" } },

{ id: "earendil", art: "person", titel: "Eärendil", za: "erstes-zeitalter",
  kurz: "Seefahrer, der die Valar um Hilfe bat.",
  text: "Eärendil ist halb Elb, halb Mensch. Mit seiner Frau Elwing und einem [[silmaril]] segelt er bis nach [[valinor]] und bittet die [[valar]] um Hilfe gegen Morgoth. Das führt zum [[krieg-des-zorns|Krieg des Zorns]].\n\nDanach segelt er mit dem Silmaril über den Himmel – als Abend- und Morgenstern. Seine Söhne sind [[elrond]] und [[elros]].",
  info: { "Eltern": "Tuor, Idril", "Gemahlin": "Elwing", "Söhne": "[[elrond]], [[elros]]" } },

{ id: "elrond", art: "person", titel: "Elrond", za: "drittes-zeitalter",
  kurz: "Halbelb, Herr von Bruchtal.",
  text: "Elrond ist der Sohn von [[earendil]]. Er wählt, zu den Elben zu gehören, sein Zwillingsbruder [[elros]] wählt die Menschen.\n\nElrond kämpft im [[letztes-buendnis|Letzten Bündnis]] und gründet [[bruchtal]]. Dort hält er im [[ringkrieg|Ringkrieg]] den Rat ab, der Frodos Reise beschliesst. Seine Tochter ist [[arwen]].",
  info: { "Vater": "[[earendil]]", "Bruder": "[[elros]]", "Wohnort": "[[bruchtal]]", "Ring": "Vilya" } },

{ id: "elros", art: "person", titel: "Elros", za: "zweites-zeitalter",
  kurz: "Erster König von Númenor.",
  text: "Elros, Zwillingsbruder von [[elrond]], wählt das Leben der Menschen. Er wird erster König von [[numenor|Númenor]] und lebt 500 Jahre. Von ihm stammen die Könige von Númenor, [[elendil]] und schliesslich [[aragorn]] ab.",
  info: { "Vater": "[[earendil]]", "Bruder": "[[elrond]]", "Reich": "[[numenor]]" } },

{ id: "elendil", art: "person", titel: "Elendil", za: "zweites-zeitalter",
  kurz: "Gründer von Arnor und Gondor.",
  text: "Elendil gehört zu den Getreuen von [[numenor|Númenor]], die den Valar treu bleiben. Beim [[untergang-numenors|Untergang]] rettet er sich mit seinen Söhnen [[isildur]] und Anárion nach Mittelerde. Dort gründet er die Reiche Arnor und [[gondor]].\n\nIm [[letztes-buendnis|Letzten Bündnis]] fällt er im Kampf gegen [[sauron]].",
  info: { "Volk": "Númenórer", "Söhne": "[[isildur]], Anárion", "Reiche": "Arnor, [[gondor]]" } },

{ id: "isildur", art: "person", titel: "Isildur", za: "zweites-zeitalter",
  kurz: "Schnitt Sauron den Ring ab – und behielt ihn.",
  text: "Isildur ist der Sohn von [[elendil]]. Am Ende des [[letztes-buendnis|Letzten Bündnisses]] schneidet er [[sauron]] den Einen Ring vom Finger. Statt ihn zu zerstören, behält er ihn.\n\nKurz darauf wird er auf den Schwertelfeldern von Orks angegriffen. Der Ring verrät ihn, und er stirbt im Anduin. Der Ring bleibt lange verschollen.",
  info: { "Vater": "[[elendil]]", "Ring": "[[der-eine-ring]]", "Erbe": "[[aragorn]] (viele Generationen später)" } },

{ id: "aragorn", art: "person", titel: "Aragorn", za: "drittes-zeitalter",
  kurz: "Erbe Isildurs, später König Elessar.",
  text: "Aragorn ist der Erbe von [[isildur]] und wächst in [[bruchtal]] bei [[elrond]] auf. Lange ist er als Waldläufer «Streicher» unterwegs.\n\nEr begleitet die Gemeinschaft des Rings und führt im [[ringkrieg|Ringkrieg]] die freien Völker an. Danach wird er König von [[gondor]] und Arnor und heiratet [[arwen]].",
  info: { "Volk": "Dúnedain", "Lebte": "2931 DZ – 120 4Z", "Vater": "Arathorn II.", "Gemahlin": "[[arwen]]", "Erscheint in": "[[der-herr-der-ringe]]" } },

{ id: "arwen", art: "person", titel: "Arwen", za: "drittes-zeitalter",
  kurz: "Tochter Elronds, wählt ein sterbliches Leben.",
  text: "Arwen Undómiel, der «Abendstern ihres Volkes», ist die Tochter von [[elrond]]. Wie einst [[luthien]] wählt sie aus Liebe zu einem Menschen – [[aragorn]] – das sterbliche Leben.",
  info: { "Vater": "[[elrond]]", "Gemahl": "[[aragorn]]", "Sohn": "Eldarion" } },

{ id: "durin", art: "person", titel: "Durin", za: "vor-der-zeit",
  kurz: "Ältester der sieben Väter der Zwerge.",
  text: "Durin der Unsterbliche ist der älteste der Zwergenväter. Er gründet Khazad-dûm, das spätere [[moria]]. Von ihm stammt das Haus Durins ab, zu dem [[thorin]] gehört.",
  info: { "Volk": "[[zwerge]]", "Gründete": "[[moria|Khazad-dûm]]" } },

{ id: "thorin", art: "person", titel: "Thorin Eichenschild", za: "drittes-zeitalter",
  kurz: "Zwergenkönig, der den Erebor zurückerobern will.",
  text: "Thorin aus dem Haus [[durin|Durins]] führt die Zwerge in [[der-hobbit|Der Hobbit]]. Er will den Einsamen Berg (Erebor) vom Drachen Smaug zurückholen und nimmt dafür [[bilbo]] als Meisterdieb mit.\n\nIn der Schlacht der Fünf Heere wird er tödlich verwundet und versöhnt sich vor seinem Tod mit Bilbo.",
  info: { "Volk": "[[zwerge]]", "Haus": "[[durin]]", "Erscheint in": "[[der-hobbit]]" } },

{ id: "bilbo", art: "person", titel: "Bilbo Beutlin", za: "drittes-zeitalter",
  kurz: "Hobbit, der den Einen Ring fand.",
  text: "Bilbo lebt gemütlich in Beutelsend im [[auenland|Auenland]], bis [[gandalf]] und [[thorin|Thorins]] Zwerge ihn auf ein Abenteuer mitnehmen. Unterwegs findet er in den Höhlen bei Gollum einen Ring – [[der-eine-ring|den Einen Ring]].\n\nJahrzehnte später übergibt er den Ring an seinen Neffen [[frodo]] und zieht nach [[bruchtal]].",
  info: { "Volk": "[[hobbits]]", "Geboren": "2890 DZ", "Wohnort": "Beutelsend, [[auenland]]", "Erscheint in": "[[der-hobbit]], [[der-herr-der-ringe]]" } },

{ id: "frodo", art: "person", titel: "Frodo Beutlin", za: "drittes-zeitalter",
  kurz: "Der Ringträger.",
  text: "Frodo erbt von [[bilbo]] den Einen Ring. Auf dem Rat von [[elrond]] übernimmt er die Aufgabe, ihn im Feuer des Schicksalsbergs in [[mordor]] zu zerstören.\n\nMit [[sam]] schafft er es fast – im letzten Moment kann er den Ring nicht hergeben. Erst Gollum sorgt dafür, dass der Ring vernichtet wird. Später segelt Frodo in den Westen.",
  info: { "Volk": "[[hobbits]]", "Geboren": "2968 DZ", "Begleiter": "[[sam]]", "Erscheint in": "[[der-herr-der-ringe]]" } },

{ id: "sam", art: "person", titel: "Samweis Gamdschie", za: "drittes-zeitalter",
  kurz: "Frodos treuer Gärtner und Begleiter.",
  text: "Sam ist Frodos Gärtner und wird sein unersetzlicher Begleiter. Ohne ihn hätte [[frodo]] den Weg durch [[mordor]] nie geschafft. Zurück im [[auenland|Auenland]] wird er Bürgermeister. Auch er trug den Ring für kurze Zeit.",
  info: { "Volk": "[[hobbits]]", "Freund": "[[frodo]]" } },

// ---------- Orte ----------
{ id: "arda", art: "ort", titel: "Arda", za: "vor-der-zeit",
  kurz: "Die ganze Welt, die aus der Musik der Ainur entstand.",
  text: "Arda ist der Name der Welt (Erde). Sie umfasst Mittelerde, das Meer und das Land der Valar im Westen. Zuerst war Arda flach; nach dem [[untergang-numenors|Untergang Númenors]] wird sie rund, und [[valinor]] wird aus der Welt genommen.",
  info: { "Entstanden": "aus der [[ainulindale]]", "Teile": "Mittelerde, [[valinor|Aman]]" } },

{ id: "valinor", art: "ort", titel: "Valinor", za: "vor-der-zeit",
  kurz: "Das Land der Valar im Westen.",
  text: "Valinor liegt auf dem Kontinent Aman, ganz im Westen. Hier wohnen die [[valar]], hier wuchsen die [[zwei-baeume|Zwei Bäume]]. Viele [[elben]] ziehen dorthin.\n\nNach dem Untergang Númenors können nur noch Elben auf dem «geraden Weg» dorthin segeln.",
  info: { "Kontinent": "Aman", "Bewohner": "[[valar]], [[elben]]", "Höchster Berg": "Taniquetil" } },

{ id: "beleriand", art: "ort", titel: "Beleriand", za: "erstes-zeitalter",
  kurz: "Land im Nordwesten Mittelerdes, Schauplatz des Silmarillion.",
  text: "Beleriand ist das Land der Elbenreiche im [[erstes-zeitalter|Ersten Zeitalter]], etwa [[doriath]], Nargothrond und Gondolin. Im [[krieg-des-zorns|Krieg des Zorns]] versinkt fast ganz Beleriand im Meer. Nur ein kleiner Rest (Lindon) bleibt.",
  info: { "Zeitalter": "[[erstes-zeitalter]]", "Reiche": "[[doriath]], Nargothrond, Gondolin" } },

{ id: "doriath", art: "ort", titel: "Doriath", za: "erstes-zeitalter",
  kurz: "Verborgenes Waldreich von Thingol und Melian.",
  text: "Doriath ist das Reich von [[thingol]] und [[melian]] in [[beleriand]]. Der Gürtel Melians schützt es lange vor allen Feinden. Hier lernt [[beren]] [[luthien]] kennen.",
  info: { "Herrscher": "[[thingol]], [[melian]]", "Schutz": "Gürtel Melians" } },

{ id: "angband", art: "ort", titel: "Angband", za: "erstes-zeitalter",
  kurz: "Morgoths Festung im Norden.",
  text: "Angband ist die riesige Festung von [[melkor|Morgoth]] unter den Bergen Thangorodrim. Dort bewahrt er die [[silmaril|Silmarilli]] in seiner Krone auf. Im [[krieg-des-zorns|Krieg des Zorns]] wird Angband zerstört.",
  info: { "Herrscher": "[[melkor|Morgoth]]", "Ende": "[[krieg-des-zorns]]" } },

{ id: "numenor", art: "ort", titel: "Númenor", za: "zweites-zeitalter",
  kurz: "Die Insel der Menschen im westlichen Meer.",
  text: "Númenor ist eine sternförmige Insel, die die [[valar]] den treuen Menschen schenken. Erster König ist [[elros]]. Die Númenórer werden mächtige Seefahrer.\n\nMit der Zeit fürchten sie den Tod und beneiden die Elben. [[sauron]] nutzt das aus. Als der König Valinor angreift, geht Númenor unter.",
  info: { "Erster König": "[[elros]]", "Ende": "[[untergang-numenors]]", "Buch": "[[nachrichten]]" } },

{ id: "auenland", art: "ort", titel: "Auenland", za: "drittes-zeitalter",
  kurz: "Die Heimat der Hobbits.",
  text: "Das Auenland ist ein friedliches, grünes Land im Nordwesten Mittelerdes. Hier wohnen die [[hobbits]], unter anderem in Hobbingen. Hier beginnen [[der-hobbit|Der Hobbit]] und [[der-herr-der-ringe|Der Herr der Ringe]].",
  info: { "Bewohner": "[[hobbits]]", "Orte": "Hobbingen, Beutelsend" } },

{ id: "bruchtal", art: "ort", titel: "Bruchtal", za: "drittes-zeitalter",
  kurz: "Elronds Haus, das «Letzte Heimelige Haus».",
  text: "Bruchtal (Imladris) ist ein verborgenes Tal, das [[elrond]] im [[zweites-zeitalter|Zweiten Zeitalter]] gründet. Es ist ein Ort der Ruhe und des Wissens. Hier wird im [[ringkrieg|Ringkrieg]] die Gemeinschaft des Rings gebildet.",
  info: { "Herr": "[[elrond]]", "Elbisch": "Imladris" } },

{ id: "moria", art: "ort", titel: "Moria (Khazad-dûm)", za: "drittes-zeitalter",
  kurz: "Die grösste Zwergenstadt unter dem Nebelgebirge.",
  text: "Khazad-dûm wurde von [[durin]] gegründet und war die prächtigste Stadt der [[zwerge]]. Als die Zwerge zu tief nach Mithril graben, wecken sie einen Balrog. Danach heisst die verlassene Stadt Moria, «schwarzer Abgrund». Hier stürzt [[gandalf]].",
  info: { "Gründer": "[[durin]]", "Gefahr": "Balrog" } },

{ id: "gondor", art: "ort", titel: "Gondor", za: "drittes-zeitalter",
  kurz: "Das südliche Reich der Dúnedain.",
  text: "Gondor wird von [[elendil]] und seinen Söhnen gegründet. Die Hauptstadt im [[drittes-zeitalter|Dritten Zeitalter]] ist Minas Tirith. Lange regieren dort Truchsesse, bis [[aragorn]] als König zurückkehrt.",
  info: { "Gründer": "[[elendil]]", "Hauptstadt": "Minas Tirith", "König": "[[aragorn]]" } },

{ id: "mordor", art: "ort", titel: "Mordor", za: "drittes-zeitalter",
  kurz: "Saurons Land mit dem Schicksalsberg.",
  text: "Mordor ist das von Bergen umschlossene Reich von [[sauron]]. Hier stehen der Dunkle Turm Barad-dûr und der Schicksalsberg (Orodruin), in dem der Eine Ring geschmiedet wurde – und der einzige Ort, wo er zerstört werden kann.",
  info: { "Herrscher": "[[sauron]]", "Wichtig": "Schicksalsberg, Barad-dûr" } },

// ---------- Gegenstände ----------
{ id: "zwei-baeume", art: "ding", titel: "Die Zwei Bäume", za: "vor-der-zeit",
  kurz: "Telperion und Laurelin, das Licht von Valinor.",
  text: "[[yavanna]] lässt in [[valinor]] zwei Bäume wachsen: den silbernen Telperion und den goldenen Laurelin. Ihr Licht erhellt Valinor abwechselnd.\n\n[[melkor]] und die Riesenspinne Ungoliant vergiften sie. Aus der letzten Blüte und der letzten Frucht entstehen Mond und Sonne. Ihr Licht lebt nur noch in den [[silmaril|Silmarilli]] weiter.",
  info: { "Namen": "Telperion (Silber), Laurelin (Gold)", "Schöpferin": "[[yavanna]]", "Zerstört von": "[[melkor]] und Ungoliant" } },

{ id: "silmaril", art: "ding", titel: "Silmarilli", za: "erstes-zeitalter",
  kurz: "Drei Juwelen mit dem Licht der Zwei Bäume.",
  text: "[[feanor]] schmiedet drei Juwelen, in denen das Licht der [[zwei-baeume|Zwei Bäume]] leuchtet. [[melkor|Morgoth]] raubt sie – das löst den Krieg des [[erstes-zeitalter|Ersten Zeitalters]] aus.\n\nAm Ende ist ein Silmaril im Himmel (bei [[earendil]]), einer in der Erde und einer im Meer.",
  info: { "Schöpfer": "[[feanor]]", "Anzahl": "3", "Buch": "[[silmarillion]]" } },

{ id: "ringe-der-macht", art: "ding", titel: "Die Ringe der Macht", za: "zweites-zeitalter",
  kurz: "Drei für die Elben, sieben für die Zwerge, neun für die Menschen.",
  text: "Die Elben-Schmiede von Eregion unter Celebrimbor schmieden mit Hilfe von [[sauron]] (als Annatar) viele Ringe. Die drei Elbenringe macht Celebrimbor allein, ohne Sauron.\n\nSauron schmiedet heimlich [[der-eine-ring|den Einen Ring]], um alle anderen zu beherrschen. Die neun Ringträger der Menschen werden zu den Nazgûl (Ringgeistern).",
  info: { "Elben": "3 (Narya, Nenya, Vilya)", "Zwerge": "7", "Menschen": "9", "Herrscher": "[[der-eine-ring]]" } },

{ id: "der-eine-ring", art: "ding", titel: "Der Eine Ring", za: "drittes-zeitalter",
  kurz: "Saurons Meisterring, der alle anderen beherrscht.",
  text: "[[sauron]] schmiedet den Ring im Feuer des Schicksalsbergs in [[mordor]] und legt einen grossen Teil seiner Macht hinein. Wer ihn trägt, wird unsichtbar, lebt lange – und wird langsam vom Ring beherrscht.\n\nÜber [[isildur]], Gollum und [[bilbo]] kommt er zu [[frodo]]. Am Ende des [[ringkrieg|Ringkriegs]] wird er im Schicksalsberg zerstört.",
  info: { "Schöpfer": "[[sauron]]", "Träger": "[[isildur]], Gollum, [[bilbo]], [[frodo]], [[sam]]", "Zerstört": "25. März 3019 DZ" } },

// ---------- Ereignisse ----------
{ id: "ainulindale", art: "ereignis", titel: "Die Musik der Ainur", za: "vor-der-zeit",
  kurz: "Der grosse Gesang, aus dem die Welt entsteht.",
  text: "[[eru]] gibt den [[ainur]] ein grosses Thema, und sie singen gemeinsam. [[melkor]] bringt eigene, laute Töne hinein und stört die Harmonie. Eru nimmt aber auch diese Störung in seinen Plan auf.\n\nDanach zeigt Eru den Ainur eine Vision der Welt und erschafft sie dann wirklich: [[arda]]. Diese Schöpfungsgeschichte heisst auf Elbisch Ainulindalë.",
  info: { "Elbisch": "Ainulindalë", "Ergebnis": "[[arda]]", "Buch": "[[silmarillion]] (1. Teil)" } },

{ id: "sippenmord", art: "ereignis", titel: "Sippenmord von Alqualondë", za: "erstes-zeitalter",
  kurz: "Elben töten Elben, um Schiffe zu bekommen.",
  text: "Auf dem Weg nach Mittelerde brauchen [[feanor]] und die [[noldor]] Schiffe. Die Teleri in Alqualondë wollen ihre Schiffe nicht hergeben. Die Noldor nehmen sie mit Gewalt – der erste Mord unter Elben. Darauf spricht [[mandos]] seinen Fluch.",
  info: { "Schuld": "[[feanor]] und Gefolge", "Folge": "Fluch von Mandos" } },

{ id: "krieg-des-zorns", art: "ereignis", titel: "Krieg des Zorns", za: "erstes-zeitalter",
  kurz: "Die Valar besiegen Morgoth endgültig.",
  text: "Auf die Bitte von [[earendil]] ziehen die Heere der [[valar]] nach Mittelerde. [[angband]] wird zerstört, [[melkor|Morgoth]] gefangen und aus der Welt verbannt.\n\nDie Kämpfe sind so gewaltig, dass [[beleriand]] im Meer versinkt. Damit endet das [[erstes-zeitalter|Erste Zeitalter]].",
  info: { "Gegner": "[[valar]] gegen [[melkor|Morgoth]]", "Ergebnis": "Ende des Ersten Zeitalters" } },

{ id: "untergang-numenors", art: "ereignis", titel: "Untergang Númenors", za: "zweites-zeitalter",
  kurz: "Die Insel versinkt, die Welt wird rund.",
  text: "Der letzte König von [[numenor|Númenor]], Ar-Pharazôn, lässt sich von [[sauron]] verführen und segelt mit einer Flotte gegen [[valinor]]. Da ruft [[eru]] eine Katastrophe hervor: Númenor versinkt, und die Welt wird rund.\n\nNur die Getreuen um [[elendil]] retten sich nach Mittelerde.",
  info: { "Jahr": "3319 ZZ", "Gerettet": "[[elendil]], [[isildur]]" } },

{ id: "letztes-buendnis", art: "ereignis", titel: "Letztes Bündnis", za: "zweites-zeitalter",
  kurz: "Elben und Menschen besiegen Sauron.",
  text: "Gil-galad, der letzte Hochkönig der Elben, und [[elendil]] verbünden sich gegen [[sauron]]. Nach langer Belagerung von Barad-dûr in [[mordor]] fallen beide im Kampf. [[isildur]] schneidet Sauron den Ring ab. Damit endet das [[zweites-zeitalter|Zweite Zeitalter]].",
  info: { "Ende": "3441 ZZ", "Anführer": "Gil-galad, [[elendil]]" } },

{ id: "ringkrieg", art: "ereignis", titel: "Ringkrieg", za: "drittes-zeitalter",
  kurz: "Der letzte Kampf gegen Sauron.",
  text: "Der Ringkrieg ist die Handlung von [[der-herr-der-ringe|Der Herr der Ringe]]. Während [[frodo]] und [[sam]] den Ring nach [[mordor]] tragen, kämpfen [[aragorn]], [[gandalf]] und die freien Völker gegen Saurons Heere.\n\nMit der Zerstörung des Rings am 25. März 3019 DZ fällt [[sauron]].",
  info: { "Jahre": "3018–3019 DZ", "Buch": "[[der-herr-der-ringe]]" } },

// ---------- Bücher ----------
{ id: "der-hobbit", art: "buch", titel: "Der Hobbit", za: "drittes-zeitalter",
  kurz: "Bilbos Abenteuer, erschienen 1937.",
  text: "Ein Kinderbuch über [[bilbo]], der mit [[gandalf]] und [[thorin|Thorins]] Zwergen zum Drachen Smaug reist. Unterwegs findet Bilbo den Ring.\n\nDas Buch war so erfolgreich, dass der Verlag eine Fortsetzung wollte – daraus wurde [[der-herr-der-ringe|Der Herr der Ringe]].",
  info: { "Erschienen": "1937", "Originaltitel": "The Hobbit, or There and Back Again", "Spielt": "2941 DZ" } },

{ id: "der-herr-der-ringe", art: "buch", titel: "Der Herr der Ringe", za: "drittes-zeitalter",
  kurz: "Tolkiens Hauptwerk, erschienen 1954–1955.",
  text: "Die Geschichte vom [[ringkrieg|Ringkrieg]] und von [[frodo|Frodos]] Reise. Tolkien schrieb rund zwölf Jahre daran. Es erschien in drei Bänden: Die Gefährten, Die zwei Türme, Die Rückkehr des Königs.\n\nTolkien selbst sah es als ein einziges Werk, nicht als Trilogie.",
  info: { "Erschienen": "1954–1955", "Bände": "3", "Spielt": "3018–3019 DZ" } },

{ id: "silmarillion", art: "buch", titel: "Das Silmarillion", za: "erstes-zeitalter",
  kurz: "Die Geschichte der Ältesten Tage, erschienen 1977.",
  text: "Das Silmarillion erzählt von der Erschaffung der Welt ([[ainulindale]]), den [[valar]], dem Kampf um die [[silmaril|Silmarilli]] und dem [[zweites-zeitalter|Zweiten Zeitalter]].\n\nTolkien arbeitete sein ganzes Leben daran, wurde aber nie fertig. Sein Sohn Christopher Tolkien stellte es nach dem Tod seines Vaters zusammen.",
  info: { "Erschienen": "1977", "Herausgeber": "Christopher Tolkien", "Teile": "Ainulindalë, Valaquenta, Quenta Silmarillion, Akallabêth, Von den Ringen der Macht" } },

{ id: "nachrichten", art: "buch", titel: "Nachrichten aus Mittelerde", za: "zweites-zeitalter",
  kurz: "Unvollendete Geschichten, erschienen 1980.",
  text: "Eine Sammlung unfertiger Texte, unter anderem über [[numenor|Númenor]], [[galadriel]], die Zauberer und die Jagd nach dem Ring. Herausgegeben von Christopher Tolkien.",
  info: { "Erschienen": "1980", "Original": "Unfinished Tales" } },

{ id: "kinder-hurins", art: "buch", titel: "Die Kinder Húrins", za: "erstes-zeitalter",
  kurz: "Túrins Geschichte als ganzes Buch, 2007.",
  text: "Christopher Tolkien setzte die Geschichte von [[turin]] aus den Entwürfen seines Vaters zu einem durchgehenden Buch zusammen.",
  info: { "Erschienen": "2007" } },

{ id: "beren-und-luthien", art: "buch", titel: "Beren und Lúthien", za: "erstes-zeitalter",
  kurz: "Die Entwicklung der Geschichte, 2017.",
  text: "Das Buch zeigt, wie sich die Geschichte von [[beren]] und [[luthien]] über die Jahrzehnte verändert hat. Auf dem Grabstein von Tolkien und seiner Frau Edith stehen die Namen Beren und Lúthien.",
  info: { "Erschienen": "2017" } },

{ id: "fall-von-gondolin", art: "buch", titel: "Der Fall von Gondolin", za: "erstes-zeitalter",
  kurz: "Die erste Mittelerde-Geschichte, 2018.",
  text: "Tolkien schrieb diese Geschichte schon 1916/17, nach seiner Zeit im Ersten Weltkrieg. Sie erzählt vom Untergang der verborgenen Elbenstadt Gondolin. Es war das letzte Buch, das Christopher Tolkien herausgab.",
  info: { "Erschienen": "2018", "Geschrieben": "ab 1916/17" } },

// ---------- Tolkien & Entstehung ----------
{ id: "tolkien", art: "tolkien", titel: "J. R. R. Tolkien",
  kurz: "Sprachwissenschaftler und Schöpfer von Mittelerde (1892–1973).",
  text: "John Ronald Reuel Tolkien wird am 3. Januar 1892 in Bloemfontein (Südafrika) geboren und wächst in England auf. Früh verliert er beide Eltern.\n\nEr wird Professor für alte englische Sprache in Oxford. Mit Freunden wie C. S. Lewis bildet er die Gruppe der «Inklings». Er stirbt am 2. September 1973 in Bournemouth.\n\nWie Mittelerde entstand, steht auf der Seite [[entstehung]].",
  info: { "Geboren": "03.01.1892, Bloemfontein", "Gestorben": "02.09.1973, Bournemouth", "Beruf": "Professor in Oxford", "Ehefrau": "Edith Bratt", "Sohn": "Christopher Tolkien" } },

{ id: "entstehung", art: "tolkien", titel: "Wie Mittelerde entstand",
  kurz: "Zuerst die Sprachen, dann die Welt dazu.",
  text: "Tolkien erfand schon als Jugendlicher eigene Sprachen. Für diese Sprachen – vor allem Quenya und Sindarin – wollte er eine Welt und eine Geschichte erschaffen, in der sie gesprochen werden.\n\n**Erster Weltkrieg:** 1916 kämpft Tolkien an der Somme. Danach schreibt er im Spital die ersten Geschichten, etwa [[fall-von-gondolin|Den Fall von Gondolin]] («Buch der verschollenen Geschichten»).\n\n**Eine Mythologie für England:** Tolkien wollte England eigene Sagen schenken, wie sie andere Länder hatten.\n\n**Der Hobbit:** Angeblich schrieb er beim Korrigieren von Prüfungen den Satz über den Hobbit, der in einer Höhle wohnt. Daraus wurde [[der-hobbit|Der Hobbit]], später [[der-herr-der-ringe|Der Herr der Ringe]].\n\n**Nach seinem Tod:** Sein Sohn Christopher gibt das [[silmarillion|Silmarillion]] und viele weitere Bände heraus.",
  info: { "Ausgangspunkt": "Erfundene Sprachen", "Erste Geschichten": "1916/17", "Vollendet von": "Christopher Tolkien" } },

// ---------- Verfilmungen ----------
{ id: "film-rankin-bass", art: "film", titel: "Der Hobbit (Zeichentrick 1977)",
  kurz: "TV-Zeichentrickfilm von Rankin/Bass.",
  text: "Ein amerikanischer Zeichentrickfilm für das Fernsehen, der [[der-hobbit|Der Hobbit]] in rund 80 Minuten erzählt.",
  info: { "Jahr": "1977", "Art": "TV-Zeichentrick", "Studio": "Rankin/Bass" } },

{ id: "film-bakshi", art: "film", titel: "Der Herr der Ringe (Bakshi 1978)",
  kurz: "Animationsfilm von Ralph Bakshi.",
  text: "Ralph Bakshis Film erzählt etwa die erste Hälfte von [[der-herr-der-ringe|Der Herr der Ringe]]. Er nutzt eine Technik, bei der echte Schauspieler nachgezeichnet werden (Rotoskopie). Eine geplante Fortsetzung kam nie.",
  info: { "Jahr": "1978", "Regie": "Ralph Bakshi", "Art": "Animation" } },

{ id: "film-jackson-hdr", art: "film", titel: "Der Herr der Ringe (Jackson 2001–2003)",
  kurz: "Die bekannte Filmtrilogie von Peter Jackson.",
  text: "Peter Jackson verfilmte [[der-herr-der-ringe|Der Herr der Ringe]] in Neuseeland als drei Filme. Der dritte Teil, «Die Rückkehr des Königs», gewann 11 Oscars.",
  info: { "Jahre": "2001, 2002, 2003", "Regie": "Peter Jackson", "Drehort": "Neuseeland", "Oscars": "17 (davon 11 für Teil 3)" } },

{ id: "film-jackson-hobbit", art: "film", titel: "Der Hobbit (Jackson 2012–2014)",
  kurz: "Drei Filme nach dem Hobbit.",
  text: "Peter Jackson machte aus [[der-hobbit|Der Hobbit]] drei Filme: «Eine unerwartete Reise», «Smaugs Einöde» und «Die Schlacht der Fünf Heere». Er ergänzte vieles aus den Anhängen des Herrn der Ringe und eigene Ideen.",
  info: { "Jahre": "2012, 2013, 2014", "Regie": "Peter Jackson" } },

{ id: "serie-ringe-der-macht", art: "film", titel: "Die Ringe der Macht (Serie, ab 2022)",
  kurz: "Amazon-Serie über das Zweite Zeitalter.",
  text: "Die Serie spielt im [[zweites-zeitalter|Zweiten Zeitalter]] und erzählt frei von [[galadriel]], [[sauron]], [[numenor|Númenor]] und den [[ringe-der-macht|Ringen der Macht]]. Die Macher durften nur die Inhalte aus dem Herrn der Ringe und seinen Anhängen nutzen, nicht das Silmarillion.",
  info: { "Start": "2022", "Anbieter": "Amazon Prime Video", "Spielt": "[[zweites-zeitalter]]" } },

{ id: "film-rohirrim", art: "film", titel: "Die Schlacht der Rohirrim (2024)",
  kurz: "Anime-Film über Helm Hammerhand.",
  text: "Ein Animationsfilm im Anime-Stil. Er spielt rund 200 Jahre vor [[der-herr-der-ringe|Der Herr der Ringe]] und erzählt von Helm Hammerhand, dem König von Rohan, nach dem Helms Klamm benannt ist.",
  info: { "Jahr": "2024", "Regie": "Kenji Kamiyama", "Art": "Anime" } }
];

// Zeitleiste: Ereignisse der Geschichte Ardas (za = Zeitalter, jahr = Jahreszahl im Zeitalter, falls bekannt)
const EREIGNISSE = [
  { za: "vor-der-zeit", text: "Musik der Ainur, Erschaffung der Welt", ref: "ainulindale" },
  { za: "vor-der-zeit", text: "Die Valar steigen nach Arda hinab", ref: "valar" },
  { za: "vor-der-zeit", text: "Die Zwei Bäume beginnen zu leuchten", ref: "zwei-baeume" },
  { za: "vor-der-zeit", text: "Varda entzündet neue Sterne, die Elben erwachen", ref: "elben" },
  { za: "vor-der-zeit", text: "Fëanor schmiedet die Silmarilli", ref: "silmaril" },
  { za: "vor-der-zeit", text: "Melkor und Ungoliant vergiften die Zwei Bäume", ref: "melkor" },
  { za: "erstes-zeitalter", text: "Sippenmord von Alqualondë, Auszug der Noldor", ref: "sippenmord" },
  { za: "erstes-zeitalter", text: "Erster Aufgang von Mond und Sonne, die Menschen erwachen", ref: "menschen" },
  { za: "erstes-zeitalter", text: "Beren und Lúthien holen einen Silmaril", ref: "beren" },
  { za: "erstes-zeitalter", text: "Fingolfins Zweikampf mit Morgoth", ref: "fingolfin" },
  { za: "erstes-zeitalter", text: "Túrin tötet den Drachen Glaurung", ref: "turin" },
  { za: "erstes-zeitalter", text: "Eärendil segelt nach Valinor", ref: "earendil" },
  { za: "erstes-zeitalter", text: "Krieg des Zorns, Beleriand versinkt", ref: "krieg-des-zorns" },
  { za: "zweites-zeitalter", jahr: 32, text: "Gründung von Númenor, Elros wird König", ref: "numenor" },
  { za: "zweites-zeitalter", jahr: 1600, text: "Sauron schmiedet den Einen Ring (um 1600)", ref: "der-eine-ring" },
  { za: "zweites-zeitalter", jahr: 3319, text: "Untergang Númenors", ref: "untergang-numenors" },
  { za: "zweites-zeitalter", jahr: 3441, text: "Sieg des Letzten Bündnisses, Isildur nimmt den Ring", ref: "letztes-buendnis" },
  { za: "drittes-zeitalter", jahr: 2, text: "Isildur stirbt, der Ring geht verloren", ref: "isildur" },
  { za: "drittes-zeitalter", jahr: 1000, text: "Die Zauberer kommen nach Mittelerde (um 1000)", ref: "gandalf" },
  { za: "drittes-zeitalter", jahr: 2890, text: "Bilbo wird geboren", ref: "bilbo" },
  { za: "drittes-zeitalter", jahr: 2931, text: "Aragorn wird geboren", ref: "aragorn" },
  { za: "drittes-zeitalter", jahr: 2941, text: "Bilbos Reise, Bilbo findet den Ring", ref: "der-hobbit" },
  { za: "drittes-zeitalter", jahr: 2968, text: "Frodo wird geboren", ref: "frodo" },
  { za: "drittes-zeitalter", jahr: 3018, text: "Frodo verlässt das Auenland, Rat von Elrond", ref: "ringkrieg" },
  { za: "drittes-zeitalter", jahr: 3019, text: "Der Eine Ring wird zerstört (25. März)", ref: "der-eine-ring" },
  { za: "drittes-zeitalter", jahr: 3021, text: "Die Ringträger segeln in den Westen", ref: "frodo" },
  { za: "viertes-zeitalter", jahr: 120, text: "Tod von König Elessar (Aragorn)", ref: "aragorn" }
];

// Zeitleiste «Tolkien & Werke» (echte Jahre)
const TOLKIEN_ZEIT = [
  { jahr: 1892, text: "Tolkien wird in Bloemfontein geboren", ref: "tolkien" },
  { jahr: 1916, text: "Schlacht an der Somme, danach erste Geschichten", ref: "entstehung" },
  { jahr: 1937, text: "«Der Hobbit» erscheint", ref: "der-hobbit" },
  { jahr: 1954, text: "«Der Herr der Ringe» erscheint (bis 1955)", ref: "der-herr-der-ringe" },
  { jahr: 1973, text: "Tolkien stirbt in Bournemouth", ref: "tolkien" },
  { jahr: 1977, text: "«Das Silmarillion» erscheint; Zeichentrick-Hobbit", ref: "silmarillion" },
  { jahr: 1978, text: "Bakshis Zeichentrickfilm", ref: "film-bakshi" },
  { jahr: 1980, text: "«Nachrichten aus Mittelerde»", ref: "nachrichten" },
  { jahr: 2001, text: "Jacksons «Die Gefährten» im Kino", ref: "film-jackson-hdr" },
  { jahr: 2007, text: "«Die Kinder Húrins»", ref: "kinder-hurins" },
  { jahr: 2012, text: "Jacksons erster Hobbit-Film", ref: "film-jackson-hobbit" },
  { jahr: 2017, text: "«Beren und Lúthien»", ref: "beren-und-luthien" },
  { jahr: 2018, text: "«Der Fall von Gondolin»", ref: "fall-von-gondolin" },
  { jahr: 2022, text: "Serie «Die Ringe der Macht» startet", ref: "serie-ringe-der-macht" },
  { jahr: 2024, text: "Anime «Die Schlacht der Rohirrim»", ref: "film-rohirrim" }
];

// Stammbäume: name, ref (Seite, falls vorhanden), partner, kinder. «luecke» = viele Generationen dazwischen
const STAMMBAEUME = [
  { id: "finwe", titel: "Haus Finwë (Noldor)", wurzel:
    { name: "Finwë", ref: "finwe", partner: "Míriel / Indis", kinder: [
      { name: "Fëanor", ref: "feanor", kinder: [ { name: "Maedhros, Maglor und fünf weitere Söhne" } ] },
      { name: "Fingolfin", ref: "fingolfin", kinder: [
        { name: "Fingon" },
        { name: "Turgon", kinder: [ { name: "Idril", partner: "Tuor (Mensch)", kinder: [ { name: "Eärendil", ref: "earendil", partner: "Elwing" } ] } ] } ] },
      { name: "Finarfin", kinder: [ { name: "Finrod" }, { name: "Galadriel", ref: "galadriel", partner: "Celeborn", kinder: [ { name: "Celebrían", partner: "Elrond" } ] } ] }
    ] } },
  { id: "thingol", titel: "Haus Thingol (Doriath)", wurzel:
    { name: "Thingol", ref: "thingol", partner: "Melian (Maia)", kinder: [
      { name: "Lúthien", ref: "luthien", partner: "Beren (Mensch)", kinder: [
        { name: "Dior", kinder: [ { name: "Elwing", partner: "Eärendil", kinder: [
          { name: "Elrond", ref: "elrond", partner: "Celebrían", kinder: [ { name: "Elladan und Elrohir" }, { name: "Arwen", ref: "arwen", partner: "Aragorn" } ] },
          { name: "Elros", ref: "elros" } ] } ] } ] } ] } },
  { id: "elros", titel: "Linie von Elros bis Aragorn", wurzel:
    { name: "Elros", ref: "elros", notiz: "erster König von Númenor", kinder: [
      { luecke: true, name: "Könige und Fürsten von Númenor", kinder: [
        { name: "Elendil", ref: "elendil", kinder: [ { name: "Anárion" }, { name: "Isildur", ref: "isildur", kinder: [
          { luecke: true, name: "Könige von Arnor, dann Häuptlinge der Dúnedain", kinder: [
            { name: "Arathorn II.", partner: "Gilraen", kinder: [ { name: "Aragorn", ref: "aragorn", partner: "Arwen", kinder: [ { name: "Eldarion" } ] } ] } ] } ] } ] } ] } ] } }
];
