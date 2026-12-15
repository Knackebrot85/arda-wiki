// =====================================================================
// Weitere Orte (ab Version 0.8/0.9): Gebirge, Reiche, Städte, Festungen, Flüsse
// Namen nach der deutschen Übersetzung (Carroux / Krege), Tolkien-Gateway-Titel am Schluss.
// =====================================================================
const ORT = (id, titel, za, kurz, text, info, tg) => N(id, "ort", titel, za, kurz, text, info, tg);

// ---------- Aman (Valinor und Umgebung) ----------
ORT("aman", "Aman", "v", "Der Kontinent im Westen, Heimat der Valar.", "Aman liegt jenseits des Grossen Meeres. Zu Aman gehören [[valinor]], die Berge Pelóri und die Küste Eldamar. Nach dem [[untergang-numenors|Untergang Númenors]] wird Aman aus der Welt genommen und ist nur noch über den «geraden Weg» erreichbar.", { "Lage": "ganz im Westen", "Gebiete": "[[valinor]], Eldamar, [[araman]], [[avathar]]" });
ORT("pelori", "Pelóri", "v", "Die höchsten Berge der Welt, Schutzwall von Valinor.", "Die Valar türmen die Pelóri nach der Zerstörung der Lampen auf. Der höchste Gipfel ist der [[taniquetil]]. Nur ein Pass, der Calacirya, führt hindurch.", { "Höchster Gipfel": "[[taniquetil]]", "Pass": "Calacirya" }, "Pelóri");
ORT("valimar", "Valimar", "v", "Die Stadt der Valar.", "Valimar ist die Stadt der Glocken in [[valinor]]. Vor ihren Toren liegt der Hügel Ezellohar mit den [[zwei-baeume|Zwei Bäumen]].", { "Bewohner": "[[valar]], [[maiar]]" }, "Valmar");
ORT("ezellohar", "Ezellohar", "v", "Der grüne Hügel der Zwei Bäume.", "Auf Ezellohar wuchsen [[zwei-baeume|Telperion und Laurelin]]. Hier töten [[melkor]] und [[ungoliant]] die Bäume.", { "Lage": "vor [[valimar]]" }, "Ezellohar");
ORT("mandos-hallen", "Die Hallen von Mandos", "v", "Wo die Geister der Toten warten.", "In den Hallen von [[mandos]] im Westen von Valinor warten die Geister der Elben. Die Menschen bleiben nur kurz und gehen dann an einen Ort, den niemand kennt.", { "Herr": "[[mandos]]" }, "Halls of Mandos");
ORT("lorien-valinor", "Lórien (Gärten in Valinor)", "v", "Die Gärten des Traumes.", "Die Gärten von [[irmo]] sind ein Ort der Ruhe und Heilung. Hier wohnt auch [[melian]], bevor sie nach Mittelerde geht. Nicht verwechseln mit [[lothlorien]] in Mittelerde.", { "Herr": "[[irmo]]" }, "Lórien (Valinor)");
ORT("araman", "Araman", "v", "Kalte Küste im Norden von Aman.", "Araman ist eine öde Küste zwischen den Pelóri und dem Meer. Durch Araman ziehen die [[noldor]] von [[fingolfin]] zur [[helcaraxe|Helcaraxë]].", { "Lage": "Norden von Aman" });
ORT("avathar", "Avathar", "v", "Dunkle Küste, Versteck von Ungoliant.", "In Avathar haust [[ungoliant]] im Schatten, bis [[melkor]] sie holt.", { "Bewohnerin": "[[ungoliant]]" });
ORT("helcaraxe", "Helcaraxë", "e", "Das Malmende Eis zwischen Aman und Mittelerde.", "Nachdem [[feanor]] die Schiffe verbrannt hat, führt [[fingolfin]] sein Volk über dieses gefährliche Eis nach Mittelerde. Viele sterben, darunter Elenwë, die Frau von [[turgon]].", { "Bedeutung": "Malmendes Eis" }, "Helcaraxë");

// ---------- Beleriand (Erstes Zeitalter) ----------
ORT("thangorodrim", "Thangorodrim", "e", "Die drei Vulkangipfel über Angband.", "[[melkor|Morgoth]] türmt die Thangorodrim über [[angband]] auf. An einer Felswand wird [[maedhros]] aufgehängt, bis [[fingon]] ihn rettet. Im [[krieg-des-zorns|Krieg des Zorns]] stürzt [[ancalagon]] auf sie und zerbricht sie.", { "Herr": "[[melkor|Morgoth]]" }, "Thangorodrim");
ORT("ered-luin", "Ered Luin (Blaue Berge)", "e", "Gebirge im Osten Beleriands, später an der Küste Mittelerdes.", "In den Blauen Bergen liegen die Zwergenstädte Nogrod und Belegost. Nach dem Untergang Beleriands bilden sie die Westgrenze von [[eriador]]. Hier lebt [[thorin]] eine Zeit lang im Exil.", { "Zwergenstädte": "Nogrod, Belegost" }, "Blue Mountains");
ORT("nogrod-belegost", "Nogrod und Belegost", "e", "Zwergenstädte in den Blauen Bergen.", "Die Zwerge von Nogrod und Belegost handeln mit den Elben. Zwerge aus Nogrod töten [[thingol]] im Streit um den Silmaril.", { "Lage": "[[ered-luin]]", "Volk": "[[zwerge]]" }, "Nogrod");
ORT("menegroth", "Menegroth", "e", "Die Tausend Grotten, Palast Thingols.", "Menegroth ist ein Höhlenpalast in [[doriath]], gebaut mit Hilfe der [[zwerge]]. Hier herrschen [[thingol]] und [[melian]].", { "Herrscher": "[[thingol]]" }, "Menegroth");
ORT("nan-elmoth", "Nan Elmoth", "e", "Dunkler Wald, in dem Thingol Melian traf.", "Im Sternenlicht von Nan Elmoth begegnet [[thingol]] der Maia [[melian]] und bleibt viele Jahre wie verzaubert stehen. Später wohnt hier [[eol]], der Dunkelelb.", { "Bewohner": "[[eol]]" }, "Nan Elmoth");
ORT("dor-lomin", "Dor-lómin", "e", "Land im Süden von Hithlum, Heimat Húrins.", "Dor-lómin gehört dem Haus [[hador]]. Hier werden [[turin]] und [[nienor]] geboren.", { "Teil von": "[[hithlum]]", "Herr": "[[hurin]]" }, "Dor-lómin");
ORT("nevrast", "Nevrast", "e", "Küstenland, wo Turgon zuerst wohnte.", "In Nevrast steht die Halle Vinyamar. [[ulmo]] schickt [[turgon]] von hier nach [[gondolin]]. Später findet [[tuor]] hier Rüstung und Schild, die Turgon für ihn zurückliess.", { "Halle": "Vinyamar" }, "Nevrast");
ORT("dorthonion", "Dorthonion (Taur-nu-Fuin)", "e", "Hochland mit Kiefernwäldern, später Wald unter der Nacht.", "Dorthonion ist zuerst die Heimat des Hauses Bëor und der Söhne Finarfins. Nach der [[bragollach|Dagor Bragollach]] wird es zum Grauenwald Taur-nu-Fuin. Hier stirbt [[barahir]], und hier tötet [[turin]] aus Versehen [[beleg]].", { "Spätere Name": "Taur-nu-Fuin" }, "Dorthonion");
ORT("ard-galen", "Ard-galen (Anfauglith)", "e", "Grüne Ebene vor Angband, später Staubwüste.", "Ard-galen ist eine grüne Graslandschaft. In der [[bragollach|Schlacht des Jähen Feuers]] verbrennt Morgoth sie zur Wüste Anfauglith.", { "Späterer Name": "Anfauglith" }, "Ard-galen");
ORT("himring", "Himring", "e", "Hügelfestung von Maedhros.", "Auf dem kalten Hügel Himring hält [[maedhros]] die Wacht gegen Angband.", { "Herr": "[[maedhros]]" }, "Himring");
ORT("tol-sirion", "Tol Sirion (Tol-in-Gaurhoth)", "e", "Insel im Fluss Sirion mit einem Wachturm.", "[[finrod]] baut hier den Turm Minas Tirith. [[sauron]] erobert ihn und macht daraus Tol-in-Gaurhoth, die Insel der [[werwoelfe|Werwölfe]]. [[luthien]] und [[huan]] befreien [[beren]] von hier.", { "Erbauer": "[[finrod]]", "Später": "[[sauron]]" }, "Tol Sirion");
ORT("sirion", "Sirion", "e", "Der grosse Fluss von Beleriand.", "Der Sirion fliesst von Norden nach Süden durch ganz [[beleriand]]. An seiner Mündung entstehen die Anfurten des Sirion, wo [[elwing]] und [[earendil]] leben.", { "Mündung": "Anfurten des Sirion" }, "Sirion");
ORT("brethil", "Brethil", "e", "Wald des Volkes Haleth.", "Im Wald Brethil leben die Menschen des Hauses [[haleth]]. Hier endet die Geschichte von [[turin]] und [[nienor]] am Wasserfall Cabed-en-Aras.", { "Volk": "Haus [[haleth]]" }, "Brethil");
ORT("ossiriand", "Ossiriand", "e", "Land der sieben Flüsse.", "Ossiriand liegt im Osten Beleriands. Hier leben [[beren]] und [[luthien]] nach ihrer Rückkehr aus dem Tod auf der Insel Tol Galen.", { "Bewohner": "Grünelben, [[beren]] und [[luthien]]" }, "Ossiriand");
ORT("amon-rudh", "Amon Rûdh", "e", "Kahler Berg, Versteck des Zwergs Mîm.", "Auf dem Amon Rûdh haust der Kleinzwerg [[mim]]. [[turin]] versteckt sich hier mit seiner Bande.", { "Bewohner": "[[mim]]" }, "Amon Rûdh");
ORT("anfurten-sirion", "Anfurten des Sirion", "e", "Zufluchtsort an der Mündung des Sirion.", "Nach dem Fall von [[gondolin]] und [[doriath]] sammeln sich die Überlebenden hier. Die [[feanor|Söhne Feanors]] greifen die Anfurten an, um den Silmaril zu holen. [[elwing]] flieht mit dem Stein übers Meer.", { "Bewohner": "[[elwing]], [[earendil]]" }, "Havens of Sirion");

// ---------- Númenor ----------
ORT("meneltarma", "Meneltarma", "z", "Heiliger Berg in der Mitte Númenors.", "Auf dem Gipfel des Meneltarma ehren die Númenórer [[eru]]. Beim Untergang versinkt er als Letztes.", { "Lage": "Mitte von [[numenor]]" }, "Meneltarma");
ORT("andunie", "Andúnië", "z", "Hafenstadt im Westen Númenors.", "Andúnië ist der Sitz der Fürsten, aus deren Haus [[amandil]] und [[elendil]] stammen. Von hier sieht man manchmal Tol Eressëa.", { "Fürsten": "[[amandil]]" }, "Andúnië");
ORT("romenna", "Rómenna", "z", "Hafen im Osten Númenors.", "Von Rómenna aus flieht [[elendil]] mit seinen Söhnen und den Getreuen vor dem Untergang.", { "Lage": "Osten von [[numenor]]" }, "Rómenna");

// ---------- Norden von Mittelerde ----------
ORT("gundabad", "Gundabad", "d", "Berg im Norden des Nebelgebirges, Ork-Festung.", "Am Berg Gundabad erwachte der Sage nach [[durin|Durin]], der erste der Zwergenväter. Darum ist der Ort den Zwergen heilig. Später erobern ihn die [[orks]] und machen ihn zu ihrer Hauptstadt im Norden. Im Hobbit-Film kommt von hier das zweite Ork-Heer unter [[bolg]].", { "Lage": "Nordende des [[nebelgebirge|Nebelgebirges]]", "Bewohner": "zuerst [[zwerge]], später [[orks]]", "Besonderes": "Ort, an dem Durin erwachte" }, "Mount Gundabad");
ORT("graue-berge", "Graue Berge (Ered Mithrin)", "d", "Gebirge im Norden, Heimat von Drachen.", "In den Grauen Bergen haben die Zwerge reiche Hallen, bis Drachen aus der Verdorrten Heide sie vertreiben.", { "Gefahr": "[[drachen]]" }, "Grey Mountains");
ORT("verdorrte-heide", "Verdorrte Heide", "d", "Ödland, aus dem die Drachen kommen.", "Zwischen den Grauen Bergen und den Eisenbergen liegt die Verdorrte Heide. Hier brüten die Kaltdrachen.", { "Bewohner": "[[drachen]]" }, "Withered Heath");
ORT("eisenberge", "Eisenberge", "d", "Zwergenreich im Nordosten.", "In den Eisenbergen herrscht [[dain|Dáin Eisenfuss]]. Er kommt in der [[fuenf-heere|Schlacht der Fünf Heere]] mit seinem Heer zu Hilfe.", { "Herrscher": "[[dain|Dáin]]", "Volk": "[[zwerge]]" }, "Iron Hills");
ORT("langer-see", "Der Lange See", "d", "See unterhalb des Erebor.", "Auf dem Langen See steht die [[seestadt]]. Hier stürzt [[smaug]] tot ins Wasser.", { "Stadt": "[[seestadt]]" }, "Long Lake");
ORT("carn-dum", "Carn Dûm", "d", "Hauptfestung von Angmar.", "Von Carn Dûm aus führt der [[hexenkoenig]] Krieg gegen [[arnor]].", { "Reich": "[[angmar]]" }, "Carn Dûm");
ORT("fornost", "Fornost", "d", "Königsstadt im Norden von Arnor.", "Fornost ist die letzte Hauptstadt des Nordreichs. Im Jahr 1974 DZ erobert sie der [[hexenkoenig]]. Bei Fornost wird er besiegt, und Glorfindel sagt voraus, dass ihn «kein Mann» töten wird.", { "Reich": "[[arnor]]" }, "Fornost Erain");
ORT("annuminas", "Annúminas", "d", "Erste Hauptstadt von Arnor am Abendrotsee.", "[[elendil]] gründet Annúminas am See Nenuial. Später verfällt die Stadt; [[aragorn]] baut sie wieder auf.", { "Gründer": "[[elendil]]" }, "Annúminas");
ORT("rhudaur-cardolan", "Arthedain, Cardolan und Rhudaur", "d", "Die drei Reiche, in die Arnor zerfiel.", "Nach dem Tod von König Eärendur teilen seine Söhne [[arnor]] auf. Rhudaur fällt an [[angmar]], Cardolan wird von der Pest verwüstet, nur Arthedain hält lange stand.", { "Vorher": "[[arnor]]" }, "Arthedain");
ORT("tharbad", "Tharbad", "d", "Verlassene Stadt an einer Furt.", "Tharbad war ein wichtiger Übergang über den Fluss Gwathló. Seit einer grossen Flut liegt es in Ruinen. [[boromir]] verliert hier auf dem Weg nach [[bruchtal]] sein Pferd.", { "Lage": "[[eriador]]" }, "Tharbad");

// ---------- Auenland und Umgebung ----------
ORT("bockland", "Bockland", "d", "Land der Brandybocks östlich des Brandyweins.", "Im Bockland liegt Brandyschloss, das Stammhaus der Brandybocks. [[frodo]] zieht scheinbar nach Krickloch, um heimlich aufzubrechen.", { "Familie": "Brandybock ([[merry]])", "Haus": "Brandyschloss" }, "Buckland");
ORT("alter-wald", "Der Alte Wald", "d", "Unheimlicher Wald östlich des Bocklands.", "Die Bäume im Alten Wald sind wach und feindselig. Hier fängt der [[weidenmann|Alte Weidenmann]] die Hobbits, und [[bombadil|Tom Bombadil]] rettet sie.", { "Bewohner": "[[bombadil]], [[weidenmann]]" }, "Old Forest");
ORT("huegelgraeberhoehen", "Hügelgräberhöhen", "d", "Hügel mit alten Königsgräbern.", "In den Gräbern spuken [[grabunholde]]. Die Hobbits werden gefangen und von [[bombadil|Tom Bombadil]] befreit.", { "Gefahr": "[[grabunholde]]" }, "Barrow-downs");
ORT("michelbinge", "Michelbinge", "d", "Hauptort des Auenlandes.", "In Michelbinge wohnt der Bürgermeister des [[auenland|Auenlandes]]. Hier steht auch das Mathom-Haus, ein Museum für alte Dinge.", { "Lage": "[[auenland]]" }, "Michel Delving");
ORT("tukbergen", "Tukbergen", "d", "Heimat der Familie Tuk.", "In Tukbergen liegen die Grossen Smials, die riesige Wohnhöhle der Tuks. Hier wächst [[pippin]] auf.", { "Familie": "Tuk ([[pippin]])" }, "Tuckborough");
ORT("brandywein", "Brandywein", "d", "Grenzfluss im Osten des Auenlandes.", "Der Brandywein trennt das Auenland vom [[bockland]]. Die Hobbits nennen ihn Brandywein, die Elben Baranduin.", { "Elbisch": "Baranduin" }, "Brandywine");

// ---------- Rhovanion und das Anduintal ----------
ORT("rhovanion", "Rhovanion (Wilderland)", "d", "Das weite Land östlich des Nebelgebirges.", "Zu Rhovanion gehören der [[duesterwald|Düsterwald]], der [[erebor]], die [[seestadt]] und das Anduintal.", { "Gebiete": "[[duesterwald]], [[erebor]], [[thal]]" }, "Rhovanion");
ORT("carrock", "Der Carrock", "d", "Felsinsel im Anduin.", "Die Adler setzen [[bilbo]] und die Zwerge auf dem Carrock ab. [[beorn]] hat dort Stufen in den Stein gehauen.", { "Bezug": "[[beorn]]" }, "Carrock");
ORT("beorns-haus", "Beorns Haus", "d", "Holzhaus mit Bienen und Tieren.", "[[beorn]] bewirtet hier [[bilbo]] und die Zwerge. Seine Tiere bedienen am Tisch.", { "Bewohner": "[[beorn]]" }, "Beorn's Hall");
ORT("schwertelfelder", "Schwertelfelder", "d", "Sumpfland, wo der Ring verloren ging.", "Hier wird [[isildur]] von Orks getötet, und der Eine Ring geht im [[anduin]] verloren. Viel später findet ihn [[deagol]] hier.", { "Ereignis": "Isildurs Tod 2 DZ" }, "Gladden Fields");
ORT("orkstadt", "Orkstadt im Nebelgebirge", "d", "Höhlen der Bilwisse unter dem Pass.", "[[bilbo]] und die Zwerge werden hierher verschleppt. In den tiefen Gängen findet Bilbo den Ring und trifft [[gollum]].", { "Lage": "[[nebelgebirge]]" }, "Goblin-town");
ORT("braune-lande", "Die Braunen Lande", "d", "Ödes Land östlich des Anduin.", "Einst waren hier die Gärten der Entfrauen. Sie verschwanden, und das Land wurde öde.", { "Bezug": "[[ents|Entfrauen]]" }, "Brown Lands");

// ---------- Lothlórien und Moria ----------
ORT("caras-galadhon", "Caras Galadhon", "d", "Die Stadt der Bäume in Lothlórien.", "In Caras Galadhon leben die Elben auf Plattformen in riesigen Mallorn-Bäumen. Hier wohnen [[galadriel]] und [[celeborn]].", { "Bewohner": "[[galadriel]], [[celeborn]]" }, "Caras Galadhon");
ORT("cerin-amroth", "Cerin Amroth", "d", "Hügel der Liebenden in Lothlórien.", "Hier verloben sich [[aragorn]] und [[arwen]]. Am Ende stirbt Arwen hier.", { "Bezug": "[[aragorn]], [[arwen]]" }, "Cerin Amroth");
ORT("schattenbachtal", "Schattenbachtal und Spiegelsee", "d", "Tal am Osttor von Moria.", "Im Schattenbachtal liegt der Spiegelsee Kheled-zâram, in dem [[durin]] die Sternenkrone sah. Hier fand 2799 DZ die grosse Schlacht von Azanulbizar statt.", { "Khuzdul": "Azanulbizar, Kheled-zâram" }, "Dimrill Dale");
ORT("silberlauf", "Silberlauf und Nimrodel", "d", "Flüsse nach Lothlórien.", "Die Nimrodel ist ein heller Bach, benannt nach einer Elbin. Sie mündet in den Silberlauf (Celebrant), der durch Lothlórien fliesst.", { "Elbisch": "Celebrant" }, "Celebrant");

// ---------- Rohan ----------
ORT("dunharg", "Dunharg", "d", "Bergfestung von Rohan.", "Dunharg liegt hoch im Gebirge. Hier sammelt sich das Heer von Rohan vor dem Ritt nach Gondor. Hinter Dunharg beginnen die [[pfade-der-toten|Pfade der Toten]].", { "Reich": "[[rohan]]" }, "Dunharrow");
ORT("westfold", "Westfold", "d", "Fruchtbares Tal in Rohan.", "Im Westfold liegt [[helms-klamm|Helms Klamm]]. Sarumans Orks verwüsten es im Krieg.", { "Reich": "[[rohan]]" }, "Westfold");
ORT("isen", "Die Isen und die Furten", "d", "Fluss zwischen Isengard und Rohan.", "An den Furten des Isen fällt Théodred, der Sohn von [[theoden]], gegen Sarumans Heer.", { "Lage": "bei [[isengard]]" }, "Fords of Isen");
ORT("orthanc", "Orthanc", "d", "Der schwarze Turm in Isengard.", "Orthanc ist aus hartem schwarzem Stein gebaut und kann nicht zerstört werden. Hier wohnt [[saruman]] mit einem der [[palantiri|Palantíri]].", { "Bewohner": "[[saruman]]", "Lage": "[[isengard]]" }, "Orthanc");
ORT("dunland", "Dunland", "d", "Hügelland der Dunländer.", "In Dunland leben die [[menschen-wilde|Dunländer]], alte Feinde der [[rohirrim]].", { "Volk": "[[menschen-wilde|Dunländer]]" }, "Dunland");

// ---------- Gondor ----------
ORT("weisse-berge", "Weisse Berge (Ered Nimrais)", "d", "Gebirge zwischen Rohan und Gondor.", "Entlang der Weissen Berge stehen die Leuchtfeuer, mit denen Gondor Rohan um Hilfe ruft.", { "Elbisch": "Ered Nimrais" }, "White Mountains");
ORT("leuchtfeuer", "Die Leuchtfeuer von Gondor", "d", "Signalfeuer auf den Bergen.", "Sieben Feuer verbinden [[minas-tirith]] mit [[rohan]]. Wenn sie brennen, ist Gondor in Not.", { "Lage": "[[weisse-berge]]" }, "Beacon-hills");
ORT("ithilien", "Ithilien", "d", "Grünes Land zwischen Anduin und Mordor.", "In Ithilien treffen [[frodo]] und [[sam]] auf [[faramir]]. Nach dem Krieg wird Faramir Fürst von Ithilien.", { "Fürst": "[[faramir]]" }, "Ithilien");
ORT("henneth-annun", "Henneth Annûn", "d", "Versteck hinter einem Wasserfall.", "Das «Fenster des Sonnenuntergangs» ist ein geheimes Lager von [[faramir|Faramirs]] Waldläufern.", { "Bewohner": "[[faramir]]" }, "Henneth Annûn");
ORT("pelargir", "Pelargir", "d", "Grosser Hafen Gondors am Anduin.", "In Pelargir erobert [[aragorn]] mit dem Heer der Toten die Schiffe der Korsaren. In der Serie kommen die Südländer hierher.", { "Reich": "[[gondor]]" }, "Pelargir");
ORT("erech", "Erech", "d", "Hügel mit dem schwarzen Stein Isildurs.", "Am Stein von Erech schworen die Menschen der Berge [[isildur]] Treue und brachen den Eid. [[aragorn]] ruft sie hier.", { "Bezug": "[[pfade-der-toten]]" }, "Erech");
ORT("cair-andros", "Cair Andros", "d", "Befestigte Insel im Anduin.", "Die Insel schützt Anórien vor Angriffen aus Mordor.", { "Reich": "[[gondor]]" }, "Cair Andros");
ORT("rauros", "Rauros und Argonath", "d", "Riesenstatuen und grosser Wasserfall.", "Die Argonath sind zwei riesige Steinbilder von [[isildur]] und [[anarion]]. Danach folgt der Wasserfall Rauros. Am Amon Hen dort zerbricht die Gemeinschaft.", { "Bezug": "[[boromir]] stirbt hier" }, "Argonath");
ORT("rath-dinen", "Rath Dínen", "d", "Die Stille Strasse mit den Königsgräbern.", "In den Häusern der Toten von Minas Tirith will [[denethor]] sich und [[faramir]] verbrennen.", { "Lage": "[[minas-tirith]]" }, "Rath Dínen");
ORT("belfalas", "Belfalas und Lebennin", "d", "Küstenland im Süden Gondors.", "Hier liegt [[dol-amroth]]. Aus diesen Ländern kommen viele Krieger zur Schlacht auf dem Pelennor.", { "Reich": "[[gondor]]" }, "Belfalas");

// ---------- Mordor ----------
ORT("morannon", "Morannon (Schwarzes Tor)", "d", "Das Haupttor nach Mordor.", "Vor dem Morannon kämpft das letzte Heer des Westens, um Sauron abzulenken, während [[frodo]] den Ring zum [[schicksalsberg]] trägt.", { "Lage": "Nordwesten von [[mordor]]" }, "Black Gate");
ORT("gorgoroth", "Gorgoroth", "d", "Die Hochebene im Herzen Mordors.", "Gorgoroth ist eine Wüste aus Asche und Gestein. [[frodo]] und [[sam]] durchqueren sie mit letzter Kraft.", { "Lage": "[[mordor]]" }, "Gorgoroth");
ORT("aschengebirge", "Schattengebirge und Aschengebirge", "d", "Die Grenzgebirge von Mordor.", "Im Westen liegt das Schattengebirge (Ephel Dúath), im Norden das Aschengebirge (Ered Lithui).", { "Elbisch": "Ephel Dúath, Ered Lithui" }, "Ephel Dúath");
ORT("nurn", "Nurn", "d", "Fruchtbarer Süden Mordors.", "Rund um den See Núrnen arbeiten Sklaven auf Feldern, die Saurons Heere ernähren. Nach dem Krieg schenkt [[aragorn]] ihnen das Land.", { "Lage": "Süden von [[mordor]]" }, "Nurn");
ORT("udun", "Udûn", "d", "Kessel hinter dem Schwarzen Tor.", "Udûn ist ein Tal voller Lager und Waffenschmieden. Gandalf nennt den Balrog «Flamme von Udûn».", { "Lage": "[[mordor]]" }, "Udûn");

// ---------- Süden und Osten ----------
ORT("khand", "Khand", "d", "Land südöstlich von Mordor.", "Aus Khand kommen die Variags, die für [[sauron]] auf dem Pelennor kämpfen.", { "Volk": "Variags" }, "Khand");
ORT("tirharad", "Tirharad", "z", "Dorf in den Südlanden (Serie).", "In der Serie [[serie-ringe-der-macht|Die Ringe der Macht]] lebt hier [[bronwyn]]. Den Ort gibt es bei Tolkien nicht.", { "Herkunft": "Serie" });

// ---------- Tolkien-Gateway-Titel (für Bilder und «Mehr lesen») ----------
Object.assign(TG, { "dorthonion": "Dorthonion", "ard-galen": "Ard-galen", "tol-sirion": "Tol Sirion", "lorien-valinor": "Lórien (Valinor)", "mandos-hallen": "Halls of Mandos",
  "huegelgraeberhoehen": "Barrow-downs", "schattenbachtal": "Dimrill Dale", "silberlauf": "Celebrant", "rauros": "Argonath", "aschengebirge": "Ephel Dúath",
  "araman": "Araman", "avathar": "Avathar", "romenna": "Rómenna", "andunie": "Andúnië", "rhudaur-cardolan": "Arthedain", "nogrod-belegost": "Nogrod" });
