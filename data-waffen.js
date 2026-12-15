// ===== Waffen, Kampf und die Armee der Toten (Version 2.4) =====
// Romans Wunsch 15.12.: Gegenstände in Unterkategorien, berühmte Waffen mit Name und Macht,
// neue Kategorie «Waffen & Kampf» (Waffenarten, Technik, Kampfweise der Völker) und die Armee der Toten.

ARTEN.kampf = { sym: "🛡️", name: "Waffen & Kampf" };

// Unterkategorien der Gegenstände
const DING_KAT = ["Ringe & Juwelen", "Berühmte Waffen", "Rüstungen & Helme", "Weitere Gegenstände"];
const setzeKat = (ids, kat) => ids.forEach(id => { const s = SEITEN.find(x => x.id === id); if (s) s.kat = kat; });
setzeKat(["silmaril", "ringe-der-macht", "der-eine-ring", "elbenringe"], "Ringe & Juwelen");
setzeKat(["anduril", "stich"], "Berühmte Waffen");
setzeKat(["mithril"], "Rüstungen & Helme");
setzeKat(["zwei-baeume", "palantiri"], "Weitere Gegenstände");

// Kurz-Helfer für eine Waffen-/Gegenstand-Seite
const W = (id, kat, titel, za, kurz, text, info, teile) => SEITEN.push({ id, art: "ding", kat, titel, za, kurz, text, info, teile });

// ---------- BERÜHMTE WAFFEN ----------
W("narsil", "Berühmte Waffen", "Narsil", "erstes-zeitalter", "Elendils Schwert, das «rote und weisse Licht» – zerbrach im Kampf gegen Sauron.",
  "Narsil schmiedete der Zwerg Telchar von Nogrod im Ersten Zeitalter. Später trug es [[elendil]]. Im [[letztes-buendnis|Letzten Bündnis]] zerbrach es unter Elendil, als er fiel. [[isildur]] schnitt mit dem Stumpf den Einen Ring von Saurons Hand.\n\nDie Bruchstücke wurden in [[bruchtal|Bruchtal]] aufbewahrt, bis sie für [[aragorn]] neu geschmiedet wurden: als [[anduril|Andúril]].",
  { "Art": "Schwert", "Geschmiedet von": "Telchar von Nogrod (Zwerg)", "Träger": "[[elendil]], dann [[isildur]]", "Macht": "leuchtete rot wie die Sonne und weiss wie der Mond; schnitt den Ring von Saurons Hand", "Erscheint in": "Der Herr der Ringe, Filme" });
W("glamdring", "Berühmte Waffen", "Glamdring (Feindhammer)", "erstes-zeitalter", "Das Schwert von Turgon, König von Gondolin – später Gandalfs Klinge.",
  "Glamdring wurde in [[gondolin|Gondolin]] für König Turgon geschmiedet. Nach dem Fall der Stadt verschwand es für Tausende Jahre. [[gandalf]] fand es im Hort der drei Steintrolle (im «Hobbit») und trug es bis zum Ende des Dritten Zeitalters.\n\nDie Orks nennen es «Schläger». Wie alle Klingen aus Gondolin leuchtet es blau, wenn Orks nahe sind. Mit ihm tötete Gandalf den Grossen Bilwiss.",
  { "Art": "Schwert", "Geschmiedet von": "Elben von Gondolin", "Träger": "Turgon, dann [[gandalf]]", "Macht": "leuchtet blau bei Orks, von den Orks gefürchtet («Schläger»)", "Erscheint in": "Der Hobbit, Der Herr der Ringe, Filme" });
W("orkrist", "Berühmte Waffen", "Orkrist (Orkspalter)", "erstes-zeitalter", "Thorin Eichenschilds Schwert aus Gondolin, von den Orks «Beisser» genannt.",
  "Orkrist stammt wie [[glamdring|Glamdring]] aus [[gondolin|Gondolin]] und lag im Trollhort. [[thorin]] nahm es an sich. Im Düsterwald nahm es [[thranduil|der Elbenkönig]] ihm ab. Nach Thorins Tod in der [[fuenf-heere|Schlacht der Fünf Heere]] legte Thranduil es auf sein Grab. Dort leuchtete es, wenn Feinde nahten, sodass Erebor nie überrascht werden konnte.",
  { "Art": "Schwert", "Geschmiedet von": "Elben von Gondolin", "Träger": "[[thorin]]", "Macht": "leuchtet bei Orks; warnte auf Thorins Grab vor Feinden", "Erscheint in": "Der Hobbit, Hobbit-Filme" });
W("anglachel", "Berühmte Waffen", "Anglachel / Gurthang", "erstes-zeitalter", "Das schwarze Schwert aus Meteoreisen – Túrins «Eisen des Todes», das sprechen konnte.",
  "Der Dunkelelb Eöl schmiedete Anglachel aus einem Eisen, das vom Himmel gefallen war. Er gab es Thingol, der es dem Elben Beleg schenkte. Beleg starb durch diese Klinge, als [[turin|Túrin]] ihn im Dunkeln für einen Feind hielt.\n\nIn Nargothrond wurde es neu geschmiedet und hiess nun Gurthang, «Eisen des Todes». Túrin tötete damit den Drachen [[glaurung|Glaurung]]. Am Ende sprach das Schwert zu ihm und nahm sein Leben. Danach zerbrach es.",
  { "Art": "Schwert", "Geschmiedet von": "Eöl der Dunkelelb", "Träger": "Beleg, dann [[turin|Túrin]]", "Macht": "schnitt jedes irdische Eisen, hatte eine dunkle, böse Seele und sprach", "Erscheint in": "Das Silmarillion, Die Kinder Húrins" });
W("aeglos", "Berühmte Waffen", "Aeglos (Schneedorn)", "zweites-zeitalter", "Der Speer von Gil-galad – kein Feind hielt ihm stand.",
  "Aeglos war der Speer von [[gil-galad|Gil-galad]], dem letzten Hochkönig der Noldor in Mittelerde. Im [[letztes-buendnis|Letzten Bündnis]] kämpfte er damit vor dem Schwarzen Turm. Er fiel im Zweikampf mit Sauron, als dieser ihn mit seiner glühenden Hand verbrannte.",
  { "Art": "Speer", "Träger": "[[gil-galad|Gil-galad]]", "Macht": "«niemand hielt ihm stand» – Gegenstück zu Narsil im Letzten Bündnis", "Erscheint in": "Nachrichten aus Mittelerde, Der Herr der Ringe (Film-Prolog)" });
W("ringil", "Berühmte Waffen", "Ringil", "erstes-zeitalter", "Fingolfins kaltes Schwert, mit dem er Morgoth siebenmal verwundete.",
  "Mit Ringil forderte [[fingolfin]] den dunklen Herrscher [[melkor|Morgoth]] vor den Toren von [[angband|Angband]] zum Zweikampf. Er verwundete ihn siebenmal und hieb ihm zuletzt in den Fuss, sodass Morgoth für immer hinkte. Die Klinge glänzte wie Eis.",
  { "Art": "Schwert", "Träger": "[[fingolfin]]", "Macht": "kalt wie Eis, verwundete Morgoth", "Erscheint in": "Das Silmarillion" });
W("grond", "Berühmte Waffen", "Grond", "erstes-zeitalter", "Morgoths Hammer der Unterwelt – und später der riesige Rammbock vor Minas Tirith.",
  "Grond war der riesige Hammer, mit dem [[melkor|Morgoth]] gegen [[fingolfin]] kämpfte. Jeder Schlag riss eine Grube in den Boden.\n\nIm [[ringkrieg|Ringkrieg]] taufte Sauron seinen gewaltigen Rammbock nach ihm. Grond war hundert Fuss lang, sein Kopf aus schwarzem Stahl hatte die Form eines Wolfskopfs und war mit Zaubern belegt. Grosse Tiere zogen ihn vor das Tor von [[minas-tirith|Minas Tirith]]. Nach drei Schlägen und einem Zauberwort des [[hexenkoenig|Hexenkönigs]] zerbrach das Tor.",
  { "Art": "Kriegshammer und Rammbock", "Träger": "[[melkor|Morgoth]]; Rammbock: Heer von [[mordor|Mordor]]", "Macht": "Hammer der Unterwelt; Rammbock mit Zaubern, brach das Tor von Minas Tirith", "Erscheint in": "Das Silmarillion, Der Herr der Ringe, Film «Die Rückkehr des Königs»" });
W("morgul-messer", "Berühmte Waffen", "Morgul-Messer", "drittes-zeitalter", "Die verfluchte Klinge des Hexenkönigs – ein Splitter wandert zum Herzen.",
  "Auf der Wetterspitze stach der [[hexenkoenig|Hexenkönig]] [[frodo]] mit einem Morgul-Messer in die Schulter. Die Klinge löst sich auf, ein Splitter bleibt in der Wunde und wandert zum Herzen. Wer davon erreicht wird, wird selbst zu einem Gespenst unter der Macht der [[nazgul|Nazgûl]].\n\n[[elrond]] konnte den Splitter gerade noch entfernen. Die Wunde schmerzte Frodo aber jedes Jahr am selben Tag.",
  { "Art": "Dolch", "Träger": "[[hexenkoenig|Hexenkönig von Angmar]]", "Macht": "macht das Opfer zum Gespenst; Splitter wandert zum Herzen", "Erscheint in": "Der Herr der Ringe, Film «Die Gefährten»" });
W("westernis-dolche", "Berühmte Waffen", "Dolche aus den Hügelgräbern", "drittes-zeitalter", "Die Klingen von Westernis – mit einem davon stach Merry den Hexenkönig.",
  "[[bombadil|Tom Bombadil]] gab den Hobbits Dolche aus den Hügelgräbern. Die Menschen von Arnor hatten sie im Krieg gegen Angmar geschmiedet, mit Zaubern gegen den Hexenkönig.\n\nAuf den [[pelennor|Pelennorfeldern]] stach [[merry]] den [[hexenkoenig|Hexenkönig]] damit hinter das Knie. Der Zauber zerriss die Kraft, die ihn zusammenhielt, und [[eowyn|Éowyn]] konnte ihn töten. Die Klinge verbrannte dabei.",
  { "Art": "Dolch (Kurzschwert für Hobbits)", "Geschmiedet von": "Dúnedain von Arnor", "Träger": "[[merry]], [[pippin]], [[sam]] ([[frodo]] bekam später Stich)", "Macht": "Zauber gegen den Hexenkönig", "Erscheint in": "Der Herr der Ringe" });
W("herugrim", "Berühmte Waffen", "Herugrim", "drittes-zeitalter", "Das Schwert von König Théoden.",
  "Als [[gandalf]] [[theoden|Théoden]] vom Bann Sarumans befreite, brachte Háma dem König sein altes Schwert Herugrim. Grima hatte es versteckt. Mit ihm ritt Théoden zur [[schlacht-helms-klamm|Hornburg]] und auf die [[pelennor|Pelennorfelder]].",
  { "Art": "Schwert", "Träger": "[[theoden|Théoden]]", "Erscheint in": "Der Herr der Ringe" });
W("guthwine", "Berühmte Waffen", "Gúthwinë", "drittes-zeitalter", "Éomers Schwert, «Kampffreund».",
  "[[eomer|Éomer]] kämpfte mit Gúthwinë an der Seite von Aragorn bei der [[schlacht-helms-klamm|Hornburg]]. Aragorn sagte dabei sein Andúril und Éomers Gúthwinë hätten zusammen gute Arbeit getan.",
  { "Art": "Schwert", "Träger": "[[eomer|Éomer]]", "Erscheint in": "Der Herr der Ringe" });
W("dramborleg", "Berühmte Waffen", "Dramborleg", "erstes-zeitalter", "Die grosse Axt von Tuor, die schlug wie ein Hammer und schnitt wie ein Schwert.",
  "[[tuor]] trug Dramborleg beim Fall von [[gondolin|Gondolin]]. Später nahm er sie mit nach Westen. In Númenor wurde sie als Schatz aufbewahrt und ging mit der Insel unter.",
  { "Art": "Axt", "Träger": "[[tuor]]", "Macht": "Schlag wie ein Hammer und Schnitt wie ein Schwert", "Erscheint in": "Nachrichten aus Mittelerde" });
W("schwarzer-pfeil", "Berühmte Waffen", "Der Schwarze Pfeil", "drittes-zeitalter", "Bards Erbstück, der Pfeil, der den Drachen Smaug tötete.",
  "Bard der Bogenschütze von Esgaroth hatte einen schwarzen Pfeil von seinem Vater. Er war von den Zwergen unter dem Berg geschmiedet und nie verloren. Eine Drossel verriet Bard die nackte Stelle in [[smaug|Smaugs]] Brust. Mit dem letzten Schuss traf er sie, und der Drache stürzte auf die Seestadt.\n\nIn den Filmen ist der Schwarze Pfeil ein grosser Bolzen für eine Zwergen-Windlanze.",
  { "Art": "Pfeil", "Geschmiedet von": "Zwerge von Erebor", "Träger": "[[bard|Bard]]", "Macht": "tötete Smaug", "Erscheint in": "Der Hobbit, Hobbit-Filme" });
W("belthronding", "Berühmte Waffen", "Belthronding", "erstes-zeitalter", "Der grosse Eibenbogen von Beleg Langbogen.",
  "Beleg, der beste Bogenschütze von Doriath, schoss mit dem schwarzen Eibenbogen Belthronding. Seine Pfeile hiessen Dailir und kehrten immer zu ihm zurück. Er wurde mit dem Bogen begraben.",
  { "Art": "Bogen", "Träger": "Beleg Langbogen", "Erscheint in": "Das Silmarillion, Die Kinder Húrins" });
W("angrist", "Berühmte Waffen", "Angrist", "erstes-zeitalter", "Das Messer, mit dem Beren einen Silmaril aus Morgoths Krone schnitt.",
  "Telchar von Nogrod schmiedete das Messer Angrist. Es schnitt Eisen wie grünes Holz. [[beren]] nahm es Curufin ab und schnitt damit einen [[silmaril|Silmaril]] aus der Eisernen Krone von [[melkor|Morgoth]]. Als er einen zweiten schneiden wollte, brach die Klinge.",
  { "Art": "Messer", "Geschmiedet von": "Telchar von Nogrod", "Träger": "Curufin, dann [[beren]]", "Macht": "schnitt Eisen wie Holz", "Erscheint in": "Das Silmarillion" });
W("bogen-galadhrim", "Berühmte Waffen", "Bogen der Galadhrim", "drittes-zeitalter", "Galadriels Abschiedsgeschenk an Legolas.",
  "Beim Abschied aus [[lothlorien|Lothlórien]] schenkte [[galadriel]] [[legolas]] einen Langbogen der Galadhrim. Er war länger und stärker als die Bögen des Düsterwaldes und mit Elbenhaar bespannt. Damit schoss Legolas über den Anduin hinweg einen geflügelten Nazgûl-Reiter vom Himmel.",
  { "Art": "Bogen", "Geschmiedet von": "Galadhrim von Lórien", "Träger": "[[legolas]]", "Erscheint in": "Der Herr der Ringe, Filme" });
W("hadhafang", "Berühmte Waffen", "Hadhafang", "drittes-zeitalter", "Arwens elbisches Schwert in den Filmen (nicht in den Büchern).",
  "In Peter Jacksons Film «Die Gefährten» trägt [[arwen]] das gebogene Schwert Hadhafang, als sie Frodo zur Furt bringt. Der Name bedeutet etwa «Throngvertreiber». Die Waffe stammt aus den Filmen, nicht aus Tolkiens Büchern.",
  { "Art": "Schwert", "Träger": "[[arwen]] (Film)", "Erscheint in": "Filme von Peter Jackson" });

// ---------- RÜSTUNGEN & HELME ----------
W("drachenhelm", "Rüstungen & Helme", "Drachenhelm von Dor-lómin", "erstes-zeitalter", "Der Helm mit dem Drachenkopf, den Túrin trug – Drachen fürchteten ihn.",
  "Telchar von Nogrod schmiedete den Helm. Er ging an das Haus Hador und an [[hurin|Húrin]]. Sein Sohn [[turin|Túrin]] trug ihn als «Drachenhelm». Der Helm schützte vor dem Blick der Drachen, und Feinde erschraken vor ihm. Später ging er verloren.",
  { "Art": "Helm", "Geschmiedet von": "Telchar von Nogrod", "Träger": "[[hurin|Húrin]], [[turin|Túrin]]", "Macht": "schützt vor dem Bann der Drachen", "Erscheint in": "Das Silmarillion, Die Kinder Húrins" });
W("mithril-hemd", "Rüstungen & Helme", "Mithril-Panzerhemd", "drittes-zeitalter", "Bilbos und später Frodos Kettenhemd aus Mithril, mehr wert als das Auenland.",
  "[[thorin]] schenkte [[bilbo]] ein Kettenhemd aus [[mithril|Mithril]]. Es war leicht wie eine Feder und hart wie Drachenschuppen. Bilbo gab es [[frodo]]. In Moria rettete es ihm das Leben, als ihn ein Speer traf. Gandalf sagte, es sei mehr wert als das ganze Auenland.",
  { "Art": "Kettenhemd", "Geschmiedet von": "Zwerge", "Träger": "[[bilbo]], [[frodo]]", "Macht": "leicht und fast unzerstörbar", "Erscheint in": "Der Hobbit, Der Herr der Ringe, Filme" });

// ---------- RINGE & JUWELEN ----------
W("arkenstein", "Ringe & Juwelen", "Der Arkenstein", "drittes-zeitalter", "Das «Herz des Berges», der grösste Schatz von Erebor.",
  "Die Zwerge fanden den Arkenstein unter dem Einsamen Berg. Er strahlte in vielen Farben. [[thror|Thrór]] hielt ihn in grossen Ehren. Smaug lag lange auf ihm.\n\n[[bilbo]] nahm ihn an sich und gab ihn [[bard|Bard]] und dem Elbenkönig, um einen Krieg zu verhindern. [[thorin]] wurde mit dem Arkenstein auf der Brust begraben.",
  { "Art": "Juwel", "Ort": "[[erebor]]", "Macht": "leuchtet aus sich selbst, weckt Gier", "Erscheint in": "Der Hobbit, Hobbit-Filme" });
W("nauglamir", "Ringe & Juwelen", "Nauglamír", "erstes-zeitalter", "Das Halsband der Zwerge, das einen Silmaril trug – Anlass für Mord und Krieg.",
  "Zwerge schmiedeten Nauglamír für Finrod. Später liess [[thingol]] einen [[silmaril|Silmaril]] darin fassen. Die Zwerge wollten es zurück und töteten Thingol. So kam es zum Krieg zwischen Doriath und Nogrod. Am Ende trug es [[elwing|Elwing]] übers Meer.",
  { "Art": "Halsband", "Geschmiedet von": "Zwerge von Nogrod und Belegost", "Träger": "[[thingol]], [[elwing|Elwing]]", "Erscheint in": "Das Silmarillion" });
W("phiole-galadriel", "Ringe & Juwelen", "Phiole der Galadriel", "drittes-zeitalter", "Licht von Eärendils Stern in einem Glas – «ein Licht an dunklen Orten».",
  "[[galadriel]] gab [[frodo]] eine Phiole mit dem Licht von [[earendil|Eärendils]] Stern, eingefangen im Wasser ihres Spiegels. In [[kankra|Kankras]] Höhle leuchtete sie hell und vertrieb die Spinne. [[sam]] rettete damit Frodo.",
  { "Art": "Phiole (Glas mit Sternenlicht)", "Träger": "[[frodo]], [[sam]]", "Macht": "leuchtet in der Dunkelheit, schreckt das Böse", "Erscheint in": "Der Herr der Ringe, Filme" });
W("elessar-stein", "Ringe & Juwelen", "Der Elbenstein (Elessar)", "drittes-zeitalter", "Der grüne Stein, nach dem Aragorn seinen Königsnamen bekam.",
  "[[galadriel]] gab [[aragorn]] in Lórien einen grünen Stein in einer Adlerbrosche. Er stammte von Celebrían. Davon kommt sein Name als König: Elessar, der Elbenstein.",
  { "Art": "Juwel", "Träger": "[[aragorn]]", "Erscheint in": "Der Herr der Ringe" });
W("abendstern-anhaenger", "Ringe & Juwelen", "Abendstern-Anhänger", "drittes-zeitalter", "Arwens Halskette für Aragorn – eine Erfindung der Filme.",
  "Im Film schenkt [[arwen]] [[aragorn]] ihren Anhänger Abendstern als Zeichen, dass sie ihr unsterbliches Leben für ihn aufgibt. Im Buch schenkt Arwen am Ende Frodo einen weissen Edelstein an einer Kette.",
  { "Art": "Anhänger", "Träger": "[[aragorn]] (Film)", "Erscheint in": "Filme von Peter Jackson" });

// ---------- WEITERE GEGENSTÄNDE ----------
W("lembas", "Weitere Gegenstände", "Lembas (Elbenbrot)", "drittes-zeitalter", "Das Wegbrot der Elben: ein Bissen sättigt einen Menschen für einen ganzen Tag.",
  "Die Elben von Lórien gaben der Gemeinschaft Lembas in Blättern. Ein Stück reichte für einen langen Marschtag. Für [[frodo]] und [[sam]] war es in Mordor die wichtigste Nahrung. Gollum hasste es.",
  { "Art": "Proviant", "Hergestellt von": "Elben", "Macht": "stärkt Körper und Willen", "Erscheint in": "Der Herr der Ringe, Filme" });

// ====================== WAFFEN & KAMPF ======================
const K = (id, titel, kurz, text, teile, info) => SEITEN.push({ id, art: "kampf", titel, kurz, text, teile, info });
K("schwerter", "Schwerter und Klingen", "Vom Elbenschwert bis zum Orksäbel: die wichtigste Waffe der Helden.",
  "Schwerter tragen in Tolkiens Welt oft Namen, Geschichte und Macht. Die besten stammen von Elben, Zwergen und den Menschen von Westernis.",
  [ { t: "Elbenklingen", x: "Lang, schlank und oft leicht gebogen. Klingen aus [[gondolin|Gondolin]] wie [[glamdring|Glamdring]], [[orkrist|Orkrist]] und [[stich|Stich]] leuchten blau, wenn Orks nahe sind." },
    { t: "Klingen der Menschen", x: "Die Dúnedain trugen lange, gerade Schwerter wie [[narsil|Narsil]]/[[anduril|Andúril]]. Die Rohirrim kämpften mit Langschwertern vom Pferd aus ([[herugrim|Herugrim]], [[guthwine|Gúthwinë]])." },
    { t: "Zwergenklingen", x: "Zwerge bevorzugten Äxte, schmiedeten aber die berühmtesten Klingen des Ersten Zeitalters: Telchar von Nogrod schuf [[narsil|Narsil]] und das Messer [[angrist|Angrist]]." },
    { t: "Orkwaffen", x: "Orks kämpften mit kurzen, breiten, gebogenen Säbeln (Krummsäbeln) und gezackten Messern. Die Uruk-hai von Isengart trugen kurze, breite Schwerter." },
    { t: "Verfluchte Klingen", x: "Das [[morgul-messer|Morgul-Messer]] und das schwarze Schwert [[anglachel|Gurthang]] zeigen, dass Waffen in Mittelerde einen eigenen bösen Willen haben können." } ],
  { "Beispiele": "[[anduril|Andúril]], [[glamdring|Glamdring]], [[orkrist|Orkrist]], [[stich|Stich]], [[anglachel|Gurthang]]" });
K("bogen-pfeile", "Bogen und Pfeile", "Die Kunst der Fernkämpfer: Elben, Waldläufer und Menschen von Thal.",
  "Bogenschützen entschieden viele Schlachten in Mittelerde. Die Elben galten als die besten Schützen.",
  [ { t: "Elbenbögen", x: "Langbögen aus Eibe oder Mallorn, mit Elbenhaar bespannt. [[legolas]] schoss mit dem [[bogen-galadhrim|Bogen der Galadhrim]] über den Anduin hinweg einen Nazgûl-Reiter ab. Beleg trug [[belthronding|Belthronding]]." },
    { t: "Menschen", x: "Die Menschen von Thal und Seestadt waren gute Schützen: [[bard|Bard]] tötete Smaug mit dem [[schwarzer-pfeil|Schwarzen Pfeil]]. Gondor hatte Bogenschützen auf den Mauern, die Haradrim und Ostlinge ebenfalls." },
    { t: "Orks und Uruks", x: "Orks schossen mit kurzen Hornbögen und schwarz gefiederten Pfeilen. Die Uruk-hai waren auch im Fernkampf gefährlich: Boromir fiel durch ihre Pfeile." },
    { t: "Armbrust und Windlanze", x: "In Tolkiens Büchern kaum erwähnt. In den Hobbit-Filmen gibt es die Zwergen-Windlanze, eine riesige Armbrust gegen Drachen." } ],
  { "Beispiele": "[[bogen-galadhrim|Bogen der Galadhrim]], [[belthronding|Belthronding]], [[schwarzer-pfeil|Schwarzer Pfeil]]" });
K("speere-aexte", "Speere, Äxte und Hämmer", "Die Waffen der Reiter, Zwerge und Kriegsherren.",
  "Neben dem Schwert waren Speere, Äxte und Hämmer die wichtigsten Nahkampfwaffen.",
  [ { t: "Speere und Lanzen", x: "[[gil-galad|Gil-galad]] kämpfte mit dem Speer [[aeglos|Aeglos]]. Die [[rohirrim|Rohirrim]] stürmten mit langen Lanzen an. Gondors Wachen trugen Speere, die Haradrim auch Wurfspeere." },
    { t: "Äxte", x: "Die Lieblingswaffe der [[zwerge|Zwerge]]. [[gimli]] tötete bei der Hornburg 42 Orks mit seiner Axt. Auch [[tuor]] kämpfte mit der Axt [[dramborleg|Dramborleg]]. Der Schlachtruf der Zwerge: «Baruk Khazâd! Khazâd ai-mênu!» (Äxte der Zwerge! Die Zwerge über euch!)." },
    { t: "Hämmer und Keulen", x: "Morgoths Hammer [[grond|Grond]], Kriegshämmer der Zwerge und die Keulen der Trolle. Dáin Eisenfuss kämpfte im Film mit einem Hammer." } ] );
K("ruestungen", "Rüstungen, Helme und Schilde", "Vom Mithril-Hemd bis zum Helm der Hüter der Feste.",
  "Gute Rüstung war kostbar. Die besten schmiedeten Zwerge, die prächtigsten die Elben und Gondor.",
  [ { t: "Kettenhemden", x: "Die meisten Krieger trugen Kettenhemden aus Eisenringen. Das [[mithril-hemd|Mithril-Panzerhemd]] von Bilbo und Frodo war leicht wie eine Feder und hart wie Drachenschuppen." },
    { t: "Helme", x: "Gondors Wache trug hohe Helme mit Seevogelflügeln. Die Rohirrim trugen Helme mit Rosshaar-Büschen. Berühmt ist der [[drachenhelm|Drachenhelm von Dor-lómin]]." },
    { t: "Schilde", x: "Die Rohirrim hatten runde grüne Schilde mit weissem Pferd, Gondor Schilde mit dem Weissen Baum, die Uruk-hai schwarze Schilde mit der Weissen Hand. Thorin bekam seinen Namen «Eichenschild», weil er sich mit einem Eichenast schützte." },
    { t: "Wappen und Banner", x: "Das Banner Elendils mit Baum und sieben Sternen, das weisse Pferd von Rohan, das rote Auge von Mordor und die weisse Hand von Isengart zeigten, wer wohin gehörte." } ] );
K("belagerung", "Belagerung und Kriegsgerät", "Rammböcke, Katapulte, Türme und Sarumans Sprengpulver.",
  "Grosse Festungen wie [[minas-tirith|Minas Tirith]] oder die Hornburg wurden mit Belagerungsgerät angegriffen.",
  [ { t: "Rammböcke", x: "Der berühmteste ist [[grond|Grond]], Saurons Rammbock mit dem Wolfskopf, der das Tor von Minas Tirith brach." },
    { t: "Katapulte und Türme", x: "Mordor warf mit Katapulten Steine und sogar die Köpfe gefallener Krieger über die Mauern von Minas Tirith. Belagerungstürme wurden an die Mauern gerollt." },
    { t: "Feuer von Orthanc", x: "Saruman liess bei der [[schlacht-helms-klamm|Hornburg]] ein Sprengpulver zünden, das einen Teil der Mauer sprengte. Es ist das einzige bekannte «Schiesspulver» in Mittelerde." },
    { t: "Gräben und Mauern", x: "Minas Tirith hatte sieben Mauern, die Hornburg einen Klammwall. Gondor baute den Rammas Echor um die Pelennorfelder." } ] );
K("reiter-tiere", "Reiter, Reittiere und Kriegstiere", "Pferde, Mûmakil, Warge, Adler und die Flugbestien der Nazgûl.",
  "Tiere spielten in vielen Schlachten eine entscheidende Rolle.",
  [ { t: "Die Reiter von Rohan", x: "Die [[rohirrim|Rohirrim]] waren die besten Reiter. Ihr Angriff mit Lanzen und Schwertern entschied die Schlacht auf den [[pelennor|Pelennorfeldern]]. Gandalfs Pferd Schattenfell war das edelste aller Pferde." },
    { t: "Mûmakil", x: "Riesige Kriegselefanten der [[haradrim|Haradrim]] mit Kampftürmen auf dem Rücken." },
    { t: "Warge und Wolfsreiter", x: "Orks ritten auf [[warge|Wargen]], bösen Wölfen. Im «Hobbit» kämpften sie in der Schlacht der Fünf Heere." },
    { t: "Adler", x: "Die grossen Adler unter Gwaihir halfen in der Schlacht der Fünf Heere und vor dem Schwarzen Tor." },
    { t: "Flugbestien und Drachen", x: "Die [[nazgul|Nazgûl]] ritten im Ringkrieg auf geflügelten Bestien. Im Ersten Zeitalter kämpften Drachen wie [[glaurung|Glaurung]] und Ancalagon für Morgoth." } ] );
K("seekrieg", "Seekrieg und Schiffe", "Von den Schwanenschiffen der Teleri bis zu den Korsaren von Umbar.",
  "Auch auf dem Meer und auf den Flüssen wurde gekämpft.",
  [ { t: "Elben", x: "Die Teleri bauten Schwanenschiffe. Beim Sippenmord von Alqualonde raubten die Noldor diese Schiffe." },
    { t: "Númenor", x: "Die Númenórer hatten die grösste Flotte der Welt. Ar-Pharazôn segelte damit gegen Valinor, und Númenor ging unter." },
    { t: "Korsaren von Umbar", x: "Piraten aus dem Süden mit schwarzen Segeln, Feinde Gondors. Aragorn eroberte ihre Flotte bei Pelargir mit der [[armee-der-toten|Armee der Toten]] und kam damit nach Minas Tirith." } ] );
K("kampfweise", "Wie die Völker kämpfen", "Elben, Menschen, Zwerge, Hobbits und Orks im Vergleich.",
  "Jedes Volk hat seine eigene Art zu kämpfen.",
  [ { t: "Elben", x: "Schnell, genau, mit Bogen und langen Klingen. Sie sehen weit und kämpfen auch in der Nacht. Im Letzten Bündnis standen sie in langen Reihen mit Speeren." },
    { t: "Menschen von Gondor", x: "Gut ausgebildete Soldaten mit Schild, Speer und Schwert, dazu Bogenschützen auf den Mauern. Starke Festungen wie Minas Tirith und Osgiliath." },
    { t: "Rohirrim", x: "Reiterangriffe mit Lanzen in grossen Gruppen (Éoreds), angeführt von Hörnern." },
    { t: "Zwerge", x: "Schwer gepanzert, mit Axt und Hammer, sehr ausdauernd. Sie kämpfen in dichten Reihen und halten fast jedem Angriff stand." },
    { t: "Hobbits", x: "Keine Krieger, aber gute Werfer mit Steinen und mutig, wenn es nötig ist. Sie können sich lautlos verstecken." },
    { t: "Orks und Uruk-hai", x: "Viele, wild und grausam. Orks meiden die Sonne, die Uruk-hai nicht. Sie kämpfen mit Krummsäbeln, Speeren und Bögen und werden von Angst angetrieben." } ] );
K("schmiedekunst", "Schmiedekunst und Metalle", "Mithril, Elbenstahl, Galvorn und die Runen auf den Klingen.",
  "Das Schmieden lehrte [[aule|Aulë]] die Zwerge und die Noldor.",
  [ { t: "Mithril", x: "Das kostbarste Metall, nur in [[moria|Moria]] gefunden. Leicht und härter als Stahl. Siehe [[mithril|Mithril]]." },
    { t: "Galvorn", x: "Ein schwarzes, glänzendes Metall, das der Dunkelelb Eöl erfand." },
    { t: "Berühmte Schmiede", x: "[[feanor|Fëanor]] (Silmarilli), [[celebrimbor|Celebrimbor]] (Ringe der Macht), Telchar von Nogrod (Narsil, Angrist, Drachenhelm), Eöl (Anglachel)." },
    { t: "Zauber und Runen", x: "Viele Klingen tragen Runen und Zauber, etwa die Dolche aus den Hügelgräbern gegen den Hexenkönig oder Andúril mit seinem Spruch von Sonne und Mond." } ] );

// ====================== ARMEE DER TOTEN ======================
SEITEN.push({ id: "armee-der-toten", art: "volk", titel: "Die Armee der Toten", za: "drittes-zeitalter",
  kurz: "Die Eidbrüchigen von Dunharg: Geister, die Isildur verfluchte und Aragorn zum Kampf rief.",
  text: "Die Toten von Dunharg waren einst Menschen aus den Bergen. Ihr König schwor [[isildur]] am Stein von [[erech|Erech]] Treue. Als Isildur gegen Sauron rief, brachen sie den Eid, denn sie hatten vorher Sauron verehrt.\n\nIsildur verfluchte sie: Sie sollten keine Ruhe finden, bis sie ihren Eid erfüllt hätten. So wurden sie zu Geistern in den Bergen. Auf den [[pfade-der-toten|Pfaden der Toten]] durfte kein Lebender gehen.\n\nIm [[ringkrieg|Ringkrieg]] ging [[aragorn]] als Isildurs Erbe mit [[legolas]], [[gimli]] und den Grauen Schar den Pfad entlang. Am Stein von Erech rief er die Toten. Sie folgten ihm, und vor ihrer Angst flohen die Korsaren bei [[pelargir|Pelargir]]. Danach entliess Aragorn sie: Ihr Eid war erfüllt, und sie verschwanden für immer.",
  info: { "Volk": "Menschen (Geister)", "Anführer": "König der Toten", "Ort": "[[dunharg|Dunharg]], [[pfade-der-toten|Pfade der Toten]], [[erech|Erech]]", "Verflucht von": "[[isildur]]", "Gerufen von": "[[aragorn]] (3019 D.Z.)", "Erscheint in": "Der Herr der Ringe, Film «Die Rückkehr des Königs»" },
  teile: [
    { t: "Der Eid am Stein von Erech", x: "Zu Beginn des Zweiten Zeitalters lebten die Menschen der Berge westlich von Gondor. Ihr König schwor [[isildur]] am schwarzen Stein von [[erech|Erech]], ihm zu helfen. Der Stein soll aus Númenor gekommen sein." },
    { t: "Der Verrat und der Fluch", x: "Als das [[letztes-buendnis|Letzte Bündnis]] gegen Sauron zog, weigerten sie sich zu kämpfen. Isildur sprach: «Du sollst der letzte König sein … Und wenn der Krieg dich findet, sollst du keine Ruhe finden, bis dein Eid erfüllt ist.» Das Volk verging und wurde zu Schatten." },
    { t: "Die Pfade der Toten", x: "Ein Tunnel unter dem Berg Dwimorberg, hinter [[dunharg|Dunharg]]. Wer ihn betritt, spürt die Angst der Toten. Pferde scheuen. Der Rohirrim-Prinz Baldor ging einst hinein und kam nie zurück. Aragorn fand später seine Knochen." },
    { t: "Aragorns Ruf", x: "Malbeth der Seher hatte vorhergesagt, dass Isildurs Erbe die Toten rufen werde. Am 8. März 3019 D.Z. kam Aragorn mit der Grauen Schar der Dúnedain, mit Elladan und Elrohir, Legolas und Gimli durch den Berg. Um Mitternacht blies er am Stein von Erech ein Horn und entrollte ein schwarzes Banner." },
    { t: "Die Schlacht bei Pelargir", x: "Die Toten folgten ihm als graue Schar, schneller als jedes Pferd. Bei [[pelargir|Pelargir]] flohen die Korsaren von Umbar in Panik oder sprangen ins Wasser. Aragorn übernahm ihre Schiffe und segelte nach Minas Tirith. Dann entliess er die Toten, und sie verschwanden wie Nebel im Wind." },
    { t: "Buch und Film", x: "Im Buch kämpfen die Toten nur bei Pelargir, und Aragorns Männer auf den Schiffen sind lebende Krieger aus dem Süden Gondors. Im Film «Die Rückkehr des Königs» kommen die Toten selbst als grüne Geisterflut auf die Pelennorfelder und vernichten das Heer Mordors. Den König der Toten spielte Paul Norell." },
    { t: "Wie sie kämpfen", x: "Die Toten haben keine wirkliche Kraft mehr, ihre Waffe ist die Angst. Wer sie sieht, flieht. Im Film können sie dagegen mit ihren Klingen Feinde töten und Mûmakil zu Fall bringen." } ] });
SEITEN.push({ id: "koenig-der-toten", art: "person", titel: "König der Toten", za: "zweites-zeitalter",
  kurz: "Der Anführer der Eidbrüchigen, verflucht von Isildur.",
  text: "Er war König der Menschen der Berge und schwor [[isildur]] am Stein von [[erech|Erech]] Treue. Als er den Eid brach, verfluchte Isildur ihn und sein Volk. Er wurde zum Anführer der [[armee-der-toten|Armee der Toten]]. Im Ringkrieg folgte er [[aragorn]] und wurde nach der Schlacht von Pelargir von seinem Eid befreit.",
  info: { "Volk": "Menschen (Geist)", "Eltern": "nicht überliefert", "Gespielt von": "Paul Norell (Film)", "Erscheint in": "Der Herr der Ringe, Film «Die Rückkehr des Königs»" } });

