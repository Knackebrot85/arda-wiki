// Erweiterung 0.4: Völker, Rassen, Tiere, Kreaturen, Magie, Orte, weitere Werke.
ARTEN.magie = { sym: "🔮", name: "Magie & Mächte" };

// ===================== Völker und Rassen =====================
N("vanyar", "volk", "Vanyar", "v", "Die Hellelben, erstes Volk in Valinor.", "Die Vanyar lieben das Licht und bleiben fast alle in [[valinor]] bei [[manwe]] und [[varda]]. Ihr König ist [[ingwe]]. Sie haben goldenes Haar.", { "König": "[[ingwe]]", "Besonderes": "kehren kaum nach Mittelerde zurück" });
N("teleri", "volk", "Teleri", "v", "Die Seeelben.", "Die Teleri zögern am längsten auf dem Weg nach Westen. Ein Teil bleibt als Sindar in Mittelerde, der Rest lebt in Alqualondë und baut die schönsten Schiffe.", { "Könige": "[[olwe]], [[thingol]]", "Fähigkeiten": "Schiffbau, Gesang" });
N("sindar", "volk", "Sindar", "e", "Die Grauelben von Beleriand.", "Die Sindar sind [[teleri]], die mit [[thingol]] in Mittelerde blieben. Ihre Sprache ist [[sindarin]].", { "König": "[[thingol]]", "Sprache": "[[sindarin]]" });
N("waldelben", "volk", "Waldelben (Silvan-Elben)", "d", "Elben der Wälder, z. B. im Düsterwald.", "Die Waldelben sind [[elben]], die nie nach Westen zogen. Sie leben im [[duesterwald|Düsterwald]] und in [[lothlorien]], oft geführt von Sindar wie [[thranduil]].", { "Wohnorte": "[[duesterwald]], [[lothlorien]]" }, "Silvan Elves");
N("avari", "volk", "Avari", "v", "Die Unwilligen: Elben, die im Osten blieben.", "Die Avari lehnen die Einladung nach [[valinor]] ab. Man weiss wenig über sie.", { "Bedeutung": "die Unwilligen" });
N("halbelben", "volk", "Halbelben (Peredhil)", "e", "Nachkommen von Elben und Menschen.", "Die Halbelben dürfen wählen, ob sie als Elben oder Menschen leben. [[elrond]] wählt die Elben, [[elros]] die Menschen. Auch [[arwen]] hat diese Wahl.", { "Bekannte": "[[earendil]], [[elrond]], [[elros]], [[arwen]]" }, "Half-elven");
N("dunedain", "volk", "Dúnedain", "d", "Die Nachkommen der Númenórer.", "Die Dúnedain leben länger als andere Menschen. Im Norden ziehen sie als Waldläufer umher und schützen heimlich Länder wie das [[auenland|Auenland]]. Ihr Häuptling ist [[aragorn]].", { "Herkunft": "[[numenor]]", "Fähigkeiten": "Spurenlesen, Heilkunde, lange Lebensdauer" });
N("rohirrim", "volk", "Rohirrim", "d", "Das Reitervolk von Rohan.", "Die Rohirrim sind Nachkommen der Nordmenschen. Sie sind die besten Reiter Mittelerdes und kommen [[gondor]] mehrmals zu Hilfe.", { "Land": "[[rohan]]", "König": "[[theoden]]" });
N("haradrim", "volk", "Haradrim (Südländer)", "d", "Menschen aus dem Süden, Verbündete Saurons.", "Die Haradrim kämpfen im [[ringkrieg|Ringkrieg]] für [[sauron]], oft mit riesigen [[mumakil|Olifanten]].", { "Land": "Harad" });
N("ostlinge", "volk", "Ostlinge", "e", "Menschen aus dem Osten.", "Viele Ostlinge folgen [[sauron]] oder [[melkor|Morgoth]]. In der [[nirnaeth|Schlacht der Ungezählten Tränen]] verraten einige von ihnen die Elben.", { "Land": "Rhûn" }, "Easterlings");
N("druedain", "volk", "Drúedain (Wose)", "d", "Das alte Waldvolk.", "Die Drúedain sind klein, kräftig und leben im Wald. Sie schnitzen Wächterfiguren und kennen geheime Wege. Ihr Häuptling Ghân-buri-Ghân hilft den Rohirrim auf dem Weg nach [[minas-tirith]].", { "Fähigkeiten": "Fährtenlesen, Steinbildhauerei", "Besonderes": "Wächtersteine mit besonderer Kraft" }, "Drúedain");
N("beorninger", "volk", "Beorninger", "d", "Nachkommen Beorns.", "Die Beorninger leben im Anduintal und halten die Pässe frei. Einige von ihnen können wie [[beorn]] Bärengestalt annehmen.", { "Stammvater": "[[beorn]]" }, "Beornings");
N("harfuesse", "volk", "Harfüsse, Starren und Falbhäute", "d", "Die drei Hobbit-Stämme.", "Die Harfüsse sind die häufigsten und kleinsten [[hobbits]]. Die Starren sind kräftiger und mögen Wasser und Boote. Die Falbhäute sind grösser und schlanker und lieben Bäume. In der Serie wandern die Harfüsse als Nomaden umher.", { "Stämme": "Harfüsse, Starren, Falbhäute" }, "Harfoots");
N("orks", "volk", "Orks", "e", "Die Diener Morgoths und Saurons.", "Orks sind grausame Krieger, die das Sonnenlicht hassen. Nach den Elben-Überlieferungen hat [[melkor]] sie aus gefangenen Elben gezüchtet. Tolkien selbst war sich über ihre Herkunft nie ganz sicher.", { "Herren": "[[melkor|Morgoth]], [[sauron]], [[saruman]]", "Schwäche": "Sonnenlicht" });
N("uruk-hai", "volk", "Uruk-hai", "d", "Grosse, starke Orks.", "Uruk-hai sind grösser als gewöhnliche [[orks]] und fürchten die Sonne nicht. [[saruman]] züchtet eigene Uruks in [[isengard]] mit der Weissen Hand als Zeichen.", { "Herren": "[[sauron]], [[saruman]]" });
N("trolle", "volk", "Trolle", "e", "Riesige, dumme Wesen aus Stein.", "Trolle wurden von [[melkor|Morgoth]] geschaffen. Steintrolle werden im Sonnenlicht zu Stein – so passiert es den drei Trollen in [[der-hobbit|Der Hobbit]]. Die Olog-hai sind Trolle, die das Licht aushalten.", { "Arten": "Steintrolle, Bergtrolle, Olog-hai", "Schwäche": "Sonnenlicht (ausser Olog-hai)" });
N("menschen-wilde", "volk", "Dunländer", "d", "Wilde Menschen aus Dunland.", "Die Dunländer hassen die [[rohirrim]], weil diese ihr Land nahmen. Darum kämpfen sie für [[saruman]] bei [[helms-klamm|Helms Klamm]].", { "Land": "Dunland" }, "Dunlendings");

// ===================== Tiere und Kreaturen =====================
N("drachen", "tier", "Drachen", "e", "Mächtige Geschöpfe Morgoths.", "Der erste ist [[glaurung]]. Es gibt Kaltdrachen (ohne Feuer) und Feuerdrachen; die geflügelten erscheinen erst mit [[ancalagon]]. Später bekannt: [[smaug]]. Drachen sind gierig, schlau und haben einen bannenden Blick.", { "Bekannte": "[[glaurung]], [[ancalagon]], [[smaug]]", "Fähigkeiten": "Feuer, Bannblick, List" }, "Dragons");
N("adler", "tier", "Adler", "e", "Die grossen Adler, Boten Manwës.", "Die Adler sind riesig und können sprechen. Sie retten im Lauf der Geschichte viele Helden: [[maedhros]], [[beren]] und [[luthien]], [[bilbo]] und die Zwerge, [[gandalf]], [[frodo]] und [[sam]].", { "Herr": "[[manwe]]", "Bekannte": "Thorondor, [[gwaihir]]" }, "Eagles");
N("warge", "tier", "Warge", "d", "Böse Wölfe.", "Warge sind riesige, kluge Wölfe, die mit [[orks]] zusammenarbeiten. In [[der-hobbit|Der Hobbit]] treiben sie die Zwerge auf die Bäume.", { "Verbündete": "[[orks]]" }, "Wargs");
N("werwoelfe", "tier", "Werwölfe", "e", "Wölfe mit bösen Geistern.", "Im [[erstes-zeitalter|Ersten Zeitalter]] dienen Werwölfe [[sauron]] auf der Insel Tol-in-Gaurhoth. Ihr Stammvater ist Draugluin. Einer von ihnen tötet [[finrod]].", { "Herr": "[[sauron]]", "Stammvater": "Draugluin" }, "Werewolves");
N("spinnen", "tier", "Riesenspinnen", "d", "Nachkommen Ungoliants.", "Grosse Spinnen leben im [[duesterwald|Düsterwald]] und fangen [[bilbo|Bilbos]] Zwerge ein. Die schlimmste ist [[kankra]].", { "Stammmutter": "[[ungoliant]]" }, "Giant spiders");
N("huorns", "tier", "Huorns", "d", "Halb erwachte, gefährliche Bäume.", "Huorns sind Bäume, die fast wie [[ents]] geworden sind. Sie können sich bewegen und vernichten nach [[schlacht-helms-klamm|Helms Klamm]] Sarumans Orks.", { "Hirten": "[[ents]]" });
N("mearas", "tier", "Mearas", "d", "Die edelsten Pferde Mittelerdes.", "Die Mearas lassen nur Könige von [[rohan]] reiten – und [[gandalf]], dessen Pferd [[schattenfell]] ihr Fürst ist. Sie leben ungewöhnlich lange.", { "Bekannt": "[[schattenfell]]" });
N("mumakil", "tier", "Mûmakil (Olifanten)", "d", "Riesige Kriegselefanten aus dem Süden.", "Die [[haradrim]] reiten auf ihnen in die Schlacht. [[sam]] wollte schon immer einen Olifanten sehen – in Ithilien sieht er einen.", { "Reiter": "[[haradrim]]" }, "Mûmakil");
N("fellbestien", "tier", "Geflügelte Schatten (Fellbestien)", "d", "Flugtiere der Nazgûl.", "Ab Ende des [[ringkrieg|Ringkriegs]] reiten die [[nazgul|Nazgûl]] auf grossen, nackthäutigen Flugwesen. [[eowyn]] schlägt dem Tier des [[hexenkoenig|Hexenkönigs]] den Kopf ab.", { "Reiter": "[[nazgul]]" }, "Fell beasts");
N("krebain", "tier", "Crebain", "d", "Spionage-Krähen Sarumans.", "Grosse Krähen aus Dunland suchen für [[saruman]] nach der Gemeinschaft. Darum verstecken sich die Gefährten im Gebüsch.", { "Herr": "[[saruman]]" }, "Crebain");
N("grabunholde", "tier", "Grabunholde", "d", "Böse Geister in alten Gräbern.", "In den Hügelgräberhöhen fangen Grabunholde [[frodo]] und seine Freunde. [[bombadil|Tom Bombadil]] befreit sie. Dort finden die Hobbits ihre Dolche – einer davon hilft später gegen den [[hexenkoenig]].", { "Ort": "Hügelgräberhöhen" }, "Barrow-wights");
N("waechter-im-wasser", "tier", "Der Wächter im Wasser", "d", "Krakenwesen vor dem Tor von Moria.", "Das Wesen mit vielen Armen packt [[frodo]] vor dem Westtor von [[moria]] und schlägt das Tor hinter der Gemeinschaft zu.", { "Ort": "[[moria]]" }, "Watcher in the Water");
N("vampire", "tier", "Thuringwethil", "e", "Fledermaus-Botin Saurons.", "Thuringwethil fliegt als riesige Fledermaus für [[sauron]]. [[luthien]] verkleidet sich in ihrem Fell, um nach [[angband]] zu gelangen.", { "Herr": "[[sauron]]" }, "Thuringwethil");

// ===================== Magie und Mächte =====================
N("magie", "magie", "Magie in Mittelerde", "", "Wie Zauberei bei Tolkien funktioniert.", "Bei Tolkien ist Magie keine Formel, sondern eine innere Kraft. Die [[ainur]] haben die meiste Macht. [[elben]] sehen ihre Kunst nicht als Zauberei, sondern als Handwerk – etwa die Mäntel von [[lothlorien]] oder [[mithril]]-Arbeit. Böse Magie will andere beherrschen, wie [[der-eine-ring|der Eine Ring]].", { "Starke Mächte": "[[valar]], [[maiar]], [[elben]]" }, "Magic");
N("istari", "magie", "Istari (Zauberer)", "d", "Fünf Maiar, die als alte Männer kamen.", "Um 1000 DZ schicken die [[valar]] fünf Zauberer: [[saruman]] (Weiss), [[gandalf]] (Grau), [[radagast]] (Braun) und die beiden [[blaue-zauberer|Blauen]]. Sie dürfen Sauron nicht mit Gewalt bekämpfen, sondern sollen die Völker ermutigen.", { "Anzahl": "5", "Auftrag": "Widerstand gegen [[sauron]] stärken" }, "Wizards");
N("gesang", "magie", "Macht des Gesangs", "e", "Lieder als Zauberkraft.", "In der Welt Tolkiens hat Gesang echte Kraft: Die Welt entsteht aus der [[ainulindale|Musik der Ainur]]. [[luthien]] singt [[melkor|Morgoth]] in den Schlaf. [[finrod]] und [[sauron]] kämpfen in einem Gesangsduell.", { "Beispiele": "[[luthien]], [[finrod]], [[bombadil]]" });
N("palantir-magie", "magie", "Sehen in die Ferne", "", "Palantíri, Galadriels Spiegel und mehr.", "Neben den [[palantiri|Palantíri]] gibt es den Spiegel von [[galadriel]], der Vergangenes, Gegenwärtiges und Mögliches zeigt. Auch der Eine Ring gibt Sauron Einblick in die Gedanken anderer Ringträger.", { "Beispiele": "[[palantiri]], Galadriels Spiegel" }, "Mirror of Galadriel");
N("elbenmaentel", "magie", "Elbische Gaben", "d", "Mäntel, Lembas, Phiole.", "In [[lothlorien]] bekommt die Gemeinschaft Geschenke: graue Mäntel, die fast unsichtbar machen, das Wegbrot Lembas, das lange satt macht, und [[frodo]] die Phiole mit dem Licht von [[earendil|Eärendils]] Stern.", { "Geber": "[[galadriel]]" }, "Gifts of Galadriel");
N("athelas", "magie", "Athelas (Königskraut)", "d", "Heilkraut, das in Königshänden wirkt.", "Athelas wächst wild und wird kaum beachtet. In den Händen von [[aragorn]] heilt es den Schwarzen Atem, die Krankheit durch die [[nazgul|Nazgûl]].", { "Anwender": "[[aragorn]]" });

// ===================== Länder, Städte und Orte =====================
const O = (id, titel, za, kurz, text, info, tg) => N(id, "ort", titel, za, kurz, text, info, tg);
O("utumno", "Utumno", "v", "Melkors erste Festung im Norden.", "Utumno liegt tief unter der Erde im Norden. Die [[valar]] zerstören sie, um die [[elben]] zu schützen, und nehmen [[melkor]] gefangen.", { "Herr": "[[melkor]]" });
O("tirion", "Tirion", "v", "Die Stadt der Elben in Valinor.", "Tirion steht auf einem Hügel in Valinor. Hier wohnen [[vanyar]] und [[noldor]]. [[feanor]] wird hier verbannt, nachdem er sein Schwert gegen seinen Bruder zieht.", { "Bewohner": "[[noldor]], [[vanyar]]" });
O("alqualonde", "Alqualondë", "v", "Der Schwanenhafen der Teleri.", "Alqualondë ist die Hafenstadt der [[teleri]] mit Schiffen in Schwanenform. Hier geschieht der [[sippenmord]].", { "Volk": "[[teleri]]" }, "Alqualondë");
O("tol-eressea", "Tol Eressëa", "v", "Die Einsame Insel vor Valinor.", "Auf dieser Insel leben viele Elben. Die Schiffe aus den [[graue-anfurten|Grauen Anfurten]] landen hier.", { "Lage": "vor [[valinor]]" }, "Tol Eressëa");
O("nargothrond", "Nargothrond", "e", "Höhlenstadt von Finrod.", "[[finrod]] baut Nargothrond nach dem Vorbild der Zwergenhallen. Unter [[turin]] wird die Stadt zu offen bekannt und von [[glaurung]] zerstört.", { "Gründer": "[[finrod]]", "Ende": "495 EZ" });
O("hithlum", "Hithlum", "e", "Nebelland, Reich Fingolfins.", "Hithlum liegt im Norden von [[beleriand]], hinter hohen Bergen. Hier herrschen [[fingolfin]] und [[fingon]]; im Süden davon liegt Dor-lómin, die Heimat von [[hurin]].", { "Herrscher": "[[fingolfin]], [[fingon]]" });
O("lindon", "Lindon", "z", "Letzter Rest von Beleriand.", "Nach dem [[krieg-des-zorns|Krieg des Zorns]] bleibt nur Lindon übrig. Hier regiert [[gil-galad]], hier liegen die [[graue-anfurten|Grauen Anfurten]].", { "König": "[[gil-galad]]" });
O("graue-anfurten", "Die Grauen Anfurten", "d", "Hafen, von dem die Elben nach Westen segeln.", "In Mithlond baut [[cirdan]] die Schiffe. Am Ende des [[drittes-zeitalter|Dritten Zeitalters]] reisen [[frodo]], [[bilbo]], [[gandalf]], [[elrond]] und [[galadriel]] von hier ab.", { "Hafenmeister": "[[cirdan]]" }, "Grey Havens");
O("armenelos", "Armenelos", "z", "Hauptstadt von Númenor.", "In Armenelos stehen der Königspalast und der Weisse Baum Nimloth. Unter [[ar-pharazon]] baut [[sauron]] dort einen Tempel für Morgoth.", { "Reich": "[[numenor]]" });
O("arnor", "Arnor", "d", "Nördliches Reich der Dúnedain.", "Arnor wird von [[elendil]] gegründet und zerfällt später in drei Reiche. Der [[hexenkoenig]] zerstört es endgültig. [[aragorn]] erneuert es.", { "Gründer": "[[elendil]]", "Städte": "Annúminas, Fornost" });
O("angmar", "Angmar", "d", "Das Hexenreich im Norden.", "In Angmar herrscht der [[hexenkoenig]] und führt jahrhundertelang Krieg gegen [[arnor]].", { "Herrscher": "[[hexenkoenig]]" });
O("bree", "Bree", "d", "Dorf, wo Menschen und Hobbits zusammenleben.", "Bree liegt an einer alten Kreuzung. Im Gasthaus «Zum Tänzelnden Pony» von [[butterblume]] trifft [[frodo]] auf [[aragorn]].", { "Gasthaus": "Zum Tänzelnden Pony" });
O("wetterspitze", "Wetterspitze", "d", "Berg mit alter Wachturm-Ruine.", "Auf der Wetterspitze (Amon Sûl) stand einst ein [[palantiri|Palantír]]. Hier verwundet der [[hexenkoenig]] [[frodo]] mit einer Morgul-Klinge.", { "Elbisch": "Amon Sûl" }, "Weathertop");
O("hobbingen", "Hobbingen und Beutelsend", "d", "Bilbos und Frodos Zuhause.", "Hobbingen ist ein Dorf im [[auenland|Auenland]]. Auf dem Bühl liegt die Hobbithöhle Beutelsend mit runder grüner Tür.", { "Bewohner": "[[bilbo]], [[frodo]], [[sam]]" }, "Hobbiton");
O("fangorn", "Fangorn", "d", "Uralter Wald der Ents.", "Der Wald von Fangorn ist dunkel und alt. Hier leben die [[ents]] mit [[baumbart]].", { "Bewohner": "[[ents]]" }, "Fangorn Forest");
O("edoras", "Edoras", "d", "Hauptstadt von Rohan.", "Auf einem Hügel steht die goldene Halle Meduseld von König [[theoden]].", { "Reich": "[[rohan]]", "Halle": "Meduseld" });
O("dol-guldur", "Dol Guldur", "d", "Saurons Festung im Düsterwald.", "Sauron versteckt sich hier lange als «der Geisterbeschwörer». In [[der-hobbit|Der Hobbit]] vertreibt ihn der Weisse Rat.", { "Herr": "[[sauron]]" }, "Dol Guldur");
O("seestadt", "Seestadt (Esgaroth)", "d", "Stadt auf Pfählen im Langen See.", "Die Menschen der Seestadt nehmen [[thorin|Thorins]] Zwerge auf. [[smaug]] zerstört die Stadt, [[bard]] tötet ihn.", { "Held": "[[bard]]" }, "Esgaroth");
O("thal", "Thal", "d", "Menschenstadt am Fuss des Erebor.", "Thal wird von [[smaug]] zerstört und von [[bard]] wieder aufgebaut. Im [[ringkrieg|Ringkrieg]] wird es belagert.", { "König": "[[bard]]" }, "Dale");
O("nebelgebirge", "Nebelgebirge", "d", "Gebirge mitten durch Mittelerde.", "Das Nebelgebirge trennt Eriador vom Anduintal. Darunter liegen [[moria]] und die Höhlen der Orks, in denen [[bilbo]] den Ring findet. Der Caradhras verweigert der Gemeinschaft den Weg.", { "Berge": "Caradhras u. a." }, "Misty Mountains");
O("anduin", "Anduin", "d", "Der grosse Fluss.", "Der Anduin fliesst vom Norden bis ins Meer bei Gondor. Hier wird der Ring von [[isildur]] verloren und von [[deagol]] gefunden.", { "Wasserfall": "Rauros" });
O("osgiliath", "Osgiliath", "d", "Alte Hauptstadt Gondors am Anduin.", "Osgiliath war einst prächtig, liegt aber im Krieg in Ruinen. Die Stadt ist ein wichtiger Übergang über den [[anduin]].", { "Reich": "[[gondor]]" });
O("minas-morgul", "Minas Morgul", "d", "Turm der Zauberei, Sitz der Nazgûl.", "Früher hiess sie Minas Ithil. Der [[hexenkoenig]] erobert sie und macht sie zur Stadt des Grauens.", { "Herr": "[[hexenkoenig]]" });
O("cirith-ungol", "Cirith Ungol", "d", "Pass nach Mordor.", "Über diesen Pass führt [[gollum]] die Hobbits nach [[mordor]] – direkt in die Höhle von [[kankra]].", { "Gefahr": "[[kankra]]" });
O("schicksalsberg", "Schicksalsberg (Orodruin)", "d", "Der Vulkan, in dem der Ring geschmiedet wurde.", "Nur im Feuer des Schicksalsbergs kann der Eine Ring zerstört werden. Hier endet [[frodo|Frodos]] Reise.", { "Lage": "[[mordor]]" }, "Mount Doom");
O("barad-dur", "Barad-dûr", "d", "Saurons Dunkler Turm.", "Von hier aus sucht Saurons Auge nach dem Ring. Mit der Zerstörung des Rings stürzt der Turm ein.", { "Herr": "[[sauron]]" }, "Barad-dûr");
O("dol-amroth", "Dol Amroth", "d", "Küstenstadt von Gondor.", "Die Fürsten von Dol Amroth stammen der Sage nach von Elben ab. [[imrahil]] führt ihre Schwanenritter.", { "Fürst": "[[imrahil]]" });
O("totensuempfe", "Totensümpfe", "d", "Sumpf mit Lichtern der Toten.", "Im Sumpf liegen die Gefallenen einer alten Schlacht. [[gollum]] führt [[frodo]] und [[sam]] hindurch und warnt sie vor den Lichtern.", { "Lage": "vor [[mordor]]" }, "Dead Marshes");
O("pfade-der-toten", "Pfade der Toten", "d", "Tunnel durch die Weissen Berge.", "[[aragorn]] ruft hier das Heer der Toten, eidbrüchige Menschen, die ihm folgen müssen. So erobert er die Schiffe der Korsaren.", { "Held": "[[aragorn]]" }, "Paths of the Dead");
O("umbar", "Umbar", "d", "Hafen der Korsaren im Süden.", "Umbar war einst ein Hafen von [[numenor|Númenor]]. Im [[drittes-zeitalter|Dritten Zeitalter]] sind hier die Korsaren, Feinde von [[gondor]].", { "Bewohner": "Korsaren" });
O("harad", "Harad", "d", "Die Länder im Süden.", "Harad bedeutet einfach «Süden». Von hier kommen die [[haradrim]] mit ihren [[mumakil|Olifanten]].", { "Volk": "[[haradrim]]" });
O("rhun", "Rhûn", "d", "Die Länder im Osten.", "Rhûn bedeutet «Osten». Von hier kommen die [[ostlinge]]. Auch die [[blaue-zauberer|Blauen Zauberer]] gingen in den Osten.", { "Volk": "[[ostlinge]]" }, "Rhûn");
O("eriador", "Eriador", "d", "Das Land zwischen Nebelgebirge und Blauen Bergen.", "In Eriador liegen das [[auenland|Auenland]], [[bree]], [[bruchtal]] und die Ruinen von [[arnor]].", { "Gebiete": "[[auenland]], [[bree]], [[bruchtal]]" });
O("suedlande", "Die Südlande", "z", "Land in der Serie, später Mordor.", "In der Serie [[serie-ringe-der-macht|Die Ringe der Macht]] leben in den Südlanden Menschen wie [[bronwyn]]. Durch einen Vulkanausbruch wird daraus [[mordor]]. Das ist eine Erfindung der Serie.", { "Herkunft": "Serie" });

// ===================== Weitere Werke Tolkiens =====================
const B = (id, titel, kurz, text, info, tg) => N(id, "buch", titel, "", kurz, text, info, tg);
B("verschollene-geschichten", "Das Buch der verschollenen Geschichten", "Die ersten Mittelerde-Geschichten (1983–84).", "Hier stehen Tolkiens früheste Fassungen der Legenden, die er ab 1916 schrieb. Es sind die ersten zwei Bände der [[history-of-middle-earth|History of Middle-earth]].", { "Erschienen": "1983–1984 (englisch)" }, "The Book of Lost Tales Part One");
B("bauer-giles", "Bauer Giles von Ham", "Humorvolle Drachengeschichte (1949).", "Ein Bauer besiegt aus Versehen einen Drachen. Spielt nicht in Mittelerde.", { "Erschienen": "1949" }, "Farmer Giles of Ham");
B("blatt-tuefftler", "Blatt von Tüftler", "Kurzgeschichte über einen Maler (1945).", "Ein Maler will ein riesiges Bild von einem Baum malen und wird nie fertig – oft als Spiegel von Tolkiens eigener Arbeit gelesen.", { "Erschienen": "1945" }, "Leaf by Niggle");
B("schmied-grossholzingen", "Der Schmied von Großholzingen", "Märchen über eine Feenwelt (1967).", "Ein Junge bekommt einen Feenstern und darf in das Reich der Feen reisen.", { "Erschienen": "1967" }, "Smith of Wootton Major");
B("roverandom", "Roverandom", "Kindergeschichte über einen verzauberten Hund (1998).", "Tolkien erfand die Geschichte 1925 für seinen Sohn Michael, der ein Spielzeughündchen verloren hatte.", { "Geschrieben": "1925", "Erschienen": "1998" });
B("weihnachtsmann", "Briefe vom Weihnachtsmann", "Briefe, die Tolkien seinen Kindern schrieb.", "Jedes Jahr schrieb Tolkien als Weihnachtsmann illustrierte Briefe an seine Kinder, mit Eisbär und Elfen.", { "Erschienen": "1976" }, "The Father Christmas Letters");
B("beowulf", "Beowulf-Übersetzung", "Tolkiens Fachgebiet: altenglische Dichtung.", "Tolkiens Vortrag «Die Ungeheuer und ihre Kritiker» (1936) veränderte die Forschung zu Beowulf. Seine eigene Übersetzung erschien erst 2014.", { "Vortrag": "1936", "Übersetzung erschienen": "2014" }, "Beowulf: A Translation and Commentary");

// ===================== Quellen & Nachschlagewerke =====================
N("quellen", "tolkien", "Quellen & Nachschlagewerke", "", "Alle wichtigen Wikis, Karten und Bücher zu Mittelerde.", "Auf jeder Seite findest du unten «Mehr lesen» mit Links zu den grossen Wikis. Hier ist die ganze Sammlung.\n\n**Tolkien-Wikis (Buch-Fokus):** [https://ardapedia.org|Ardapedia (deutsch)] · [https://tolkiengateway.net/wiki/Main_Page|Tolkien Gateway] (englisch, sehr genau – von hier kommen die Bilder) · [https://www.glyphweb.com/arda/|Encyclopedia of Arda] · [https://www.tolkiengesellschaft.de|Deutsche Tolkien Gesellschaft]\n\n**Fandom-Wikis (Bücher, Filme, Serien, Spiele):** [https://lotr.fandom.com/de/wiki/Der_Herr_der_Ringe_Wiki|Der Herr der Ringe Wiki (deutsch)] · [https://lotr.fandom.com/wiki/Main_Page|The One Wiki to Rule Them All] · [https://the-rings-of-power.fandom.com/wiki/The_Rings_of_Power_Wiki|Rings of Power Wiki] · [https://lotr.fandom.com/wiki/List_of_writings|Liste aller Tolkien-Schriften]\n\n**Spiele:** [https://shadowofwar.fandom.com/wiki/Middle-earth:_Shadow_of_War_Wiki|Mordors Schatten / Schatten des Krieges] · [https://lotro-wiki.com|Der Herr der Ringe Online (LOTRO-Wiki)]\n\n**Bücher-Übersichten:** [https://ardapedia.org/wiki/Der_Hobbit|Der Hobbit] · [https://ardapedia.org/wiki/Der_Herr_der_Ringe|Der Herr der Ringe] · [https://ardapedia.org/wiki/Das_Silmarillion|Das Silmarillion] · [https://ardapedia.org/wiki/Nachrichten_aus_Mittelerde|Nachrichten aus Mittelerde] · [https://tolkiengateway.net/wiki/The_History_of_Middle-earth|History of Middle-earth] · [https://ardapedia.org/wiki/Zeittafel|Chronologie von Arda]\n\n**Filme:** [https://lotr.fandom.com/de/wiki/Der_Herr_der_Ringe:_Die_Gef%C3%A4hrten_(Film)|Die Gefährten (2001)] · [https://lotr.fandom.com/de/wiki/Der_Herr_der_Ringe:_Die_zwei_T%C3%BCrme_(Film)|Die zwei Türme (2002)] · [https://lotr.fandom.com/de/wiki/Der_Herr_der_Ringe:_Die_R%C3%BCckkehr_des_K%C3%B6nigs_(Film)|Die Rückkehr des Königs (2003)] · [https://lotr.fandom.com/de/wiki/Der_Hobbit:_Eine_unerwartete_Reise|Eine unerwartete Reise (2012)] · [https://lotr.fandom.com/de/wiki/Der_Hobbit:_Smaugs_Ein%C3%B6de|Smaugs Einöde (2013)] · [https://lotr.fandom.com/de/wiki/Der_Hobbit:_Die_Schlacht_der_F%C3%BCnf_Heere|Die Schlacht der Fünf Heere (2014)] · [https://tolkiengateway.net/wiki/The_Lord_of_the_Rings:_The_War_of_the_Rohirrim|Die Schlacht der Rohirrim (2024)] · [https://tolkiengateway.net/wiki/The_Lord_of_the_Rings:_The_Hunt_for_Gollum|The Hunt for Gollum (17.12.2027)] · [https://elbenwald.de/blogs/filme-serien/herr-der-ringe-reihenfolge|Reihenfolge aller Filme]\n\n**Serie Die Ringe der Macht:** [https://de.wikipedia.org/wiki/Der_Herr_der_Ringe:_Die_Ringe_der_Macht|Wikipedia (deutsch)] · [https://lotr.fandom.com/wiki/The_Lord_of_the_Rings:_The_Rings_of_Power|Fandom (englisch)] · [https://tolkiengateway.net/wiki/The_Lord_of_the_Rings:_The_Rings_of_Power|Tolkien Gateway]\n\n**Karten:** [http://lotrproject.com/map/|LotrProject – interaktive Karte mit Reisewegen] · [http://arda-maps.org/|Arda Maps – Karten aller Zeitalter]\n\n**Sprachen:** [https://www.sindarin.de/|Sindarin.de – Elbisch-Wörterbuch] · [https://glaemscrafu.jrrvf.com/german/introduction.html|Glǽmscrafu – Sprachen & Schriften] · [https://www.ardapedia.org/wiki/Quenya|Quenya auf Ardapedia]\n\n**Gedruckte Nachschlagewerke:** Das grosse Tolkien-Lexikon (Friedhelm Schneidewind) · Handbuch der Weisen von Mittelerde (Wolfgang Krege) · Historischer Atlas von Mittelerde (Karen Wynn Fonstad).", { "Am genauesten": "Tolkien Gateway, Ardapedia", "Für Filme/Serie": "Fandom-Wikis", "Karten": "LotrProject, Arda Maps" });

// ===================== Tolkien-Gateway-Titel für ältere Seiten =====================
Object.assign(TG, {
  "vor-der-zeit": "Years of the Lamps", "erstes-zeitalter": "First Age", "zweites-zeitalter": "Second Age", "drittes-zeitalter": "Third Age", "viertes-zeitalter": "Fourth Age",
  "eru": "Eru Ilúvatar", "melkor": "Morgoth", "mandos": "Mandos", "elben": "Elves", "menschen": "Men", "zwerge": "Dwarves", "noldor": "Noldor",
  "turin": "Túrin", "bilbo": "Bilbo Baggins", "frodo": "Frodo Baggins", "sam": "Samwise Gamgee", "thorin": "Thorin II Oakenshield",
  "auenland": "Shire", "bruchtal": "Rivendell", "moria": "Moria", "zwei-baeume": "Two Trees of Valinor", "silmaril": "Silmarils",
  "ringe-der-macht": "Rings of Power", "der-eine-ring": "One Ring", "ainulindale": "Ainulindalë", "sippenmord": "First Kinslaying",
  "krieg-des-zorns": "War of Wrath", "untergang-numenors": "Downfall of Númenor", "letztes-buendnis": "War of the Last Alliance", "ringkrieg": "War of the Ring",
  "der-hobbit": "The Hobbit", "der-herr-der-ringe": "The Lord of the Rings", "silmarillion": "The Silmarillion", "nachrichten": "Unfinished Tales",
  "kinder-hurins": "The Children of Húrin", "beren-und-luthien": "Beren and Lúthien (book)", "fall-von-gondolin": "The Fall of Gondolin (book)",
  "tolkien": "J.R.R. Tolkien", "entstehung": "J.R.R. Tolkien", "film-rankin-bass": "The Hobbit (1977 film)", "film-bakshi": "The Lord of the Rings (1978 film)",
  "film-jackson-hdr": "The Lord of the Rings (film series)", "film-jackson-hobbit": "The Hobbit (film series)", "serie-ringe-der-macht": "The Lord of the Rings: The Rings of Power",
  "film-rohirrim": "The Lord of the Rings: The War of the Rohirrim", "aragorn": "Aragorn II", "denethor": "Denethor II", "durin": "Durin I",
  "gandalf": "Gandalf", "isengard": "Isengard", "gondolin": "Gondolin", "lothlorien": "Lothlórien", "duesterwald": "Mirkwood", "erebor": "Erebor",
  "helms-klamm": "Helm's Deep", "lampen": "Two Lamps", "bragollach": "Dagor Bragollach", "nirnaeth": "Nirnaeth Arnoediad", "fall-gondolins": "Fall of Gondolin",
  "fuenf-heere": "Battle of Five Armies", "pelennor": "Battle of the Pelennor Fields", "schlacht-helms-klamm": "Battle of the Hornburg",
  "palantiri": "Palantíri", "anduril": "Andúril", "mithril": "Mithril", "stich": "Sting", "elbenringe": "Three Rings", "cirth": "Cirth",
  "schwarze-sprache": "Black Speech", "westron": "Westron", "history-of-middle-earth": "The History of Middle-earth", "nature-of-middle-earth": "The Nature of Middle-earth",
  "fall-of-numenor": "The Fall of Númenor", "briefe": "The Letters of J.R.R. Tolkien", "bombadil-buch": "The Adventures of Tom Bombadil (book)",
  "edith": "Edith Tolkien", "christopher": "Christopher Tolkien", "inklings": "Inklings", "weltkrieg": "J.R.R. Tolkien", "hoerspiel-bbc": "The Lord of the Rings (1981 radio series)",
  "film-gollum": "The Lord of the Rings: The Hunt for Gollum", "bombadil": "Tom Bombadil", "kankra": "Shelob", "nazgul": "Nazgûl", "hexenkoenig": "Witch-king of Angmar",
  "gollum": "Gollum", "ents": "Ents", "baumbart": "Treebeard", "balrogs": "Balrogs", "merry": "Meriadoc Brandybuck", "pippin": "Peregrin Took",
  "bard": "Bard", "theoden": "Théoden", "eowyn": "Éowyn", "finrod": "Finrod", "hurin": "Húrin", "ar-pharazon": "Ar-Pharazôn", "cirdan": "Círdan",
  "taniquetil": "Taniquetil", "cuivienen": "Cuiviénen", "minas-tirith": "Minas Tirith", "eregion": "Eregion", "rohan": "Rohan", "quenya": "Quenya",
  "sindarin": "Sindarin", "tengwar": "Tengwar", "khuzdul": "Khuzdul", "vaire": "Vairë", "vana": "Vána", "este": "Estë", "irmo": "Irmo",
  "ainur": "Ainur", "valar": "Valar", "maiar": "Maiar", "hobbits": "Hobbits", "arda": "Arda", "manwe": "Manwë", "varda": "Varda", "aule": "Aulë",
  "orome": "Oromë", "feanor": "Fëanor", "finwe": "Finwë", "thingol": "Thingol", "luthien": "Lúthien", "earendil": "Eärendil", "isildur": "Isildur",
  "numenor": "Númenor", "mordor": "Mordor", "gondor": "Gondor", "valinor": "Valinor"
});

// ===================== Volk / Rasse bei jeder Figur =====================
// Romans Wunsch: bei Personen und Wesen immer angeben, was für ein Volk / eine Rasse es ist.
const VOLK = {
  // Ainur
  eru: "Schöpfer (kein Volk)", ainur: "Ainur (Geistwesen)", valar: "[[ainur]]", maiar: "[[ainur]]",
  manwe: "[[valar|Vala]]", varda: "[[valar|Valië]]", ulmo: "[[valar|Vala]]", aule: "[[valar|Vala]]", yavanna: "[[valar|Valië]]",
  mandos: "[[valar|Vala]]", nienna: "[[valar|Valië]]", orome: "[[valar|Vala]]", tulkas: "[[valar|Vala]]", melkor: "[[valar|Vala]] (gefallen)",
  irmo: "[[valar|Vala]]", este: "[[valar|Valië]]", vaire: "[[valar|Valië]]", vana: "[[valar|Valië]]", nessa: "[[valar|Valië]]",
  melian: "[[maiar|Maia]]", sauron: "[[maiar|Maia]] (gefallen)", gandalf: "[[maiar|Maia]], einer der [[istari]]", saruman: "[[maiar|Maia]], einer der [[istari]]",
  radagast: "[[maiar|Maia]], einer der [[istari]]", "blaue-zauberer": "[[maiar|Maiar]], [[istari]]", osse: "[[maiar|Maia]]", uinen: "[[maiar|Maia]]",
  eonwe: "[[maiar|Maia]]", arien: "[[maiar|Maia]]", tilion: "[[maiar|Maia]]", balrogs: "[[maiar|Maiar]] (gefallen)", gothmog: "[[balrogs|Balrog]] ([[maiar|Maia]])",
  ungoliant: "Unbekannt, Geist in Spinnengestalt", bombadil: "Unbekannt (Rätsel)", glaurung: "[[drachen|Drache]]", smaug: "[[drachen|Drache]]",
  ancalagon: "[[drachen|Drache]]", kankra: "[[spinnen|Riesenspinne]]", gollum: "[[hobbits|Hobbit]] (Starre)", nazgul: "[[menschen]] (Ringgeister)",
  hexenkoenig: "[[menschen|Mensch]] (Ringgeist)", "mund-saurons": "[[dunedain|Schwarzer Númenórer]]",
  // Elben
  luthien: "[[halbelben|Elbin und Maia]] ([[sindar]])", earendil: "[[halbelben|Halbelb]]", elrond: "[[halbelben|Halbelb]]", elros: "[[halbelben|Halbelb]], dann [[menschen|Mensch]]",
  arwen: "[[halbelben|Halbelbin]]", elwing: "[[halbelben|Halbelbin]]", dior: "[[halbelben|Halbelb]] (Mensch, Elb, Maia)", "elladan-elrohir": "[[halbelben|Halbelben]]",
  maedhros: "[[elben|Elb]] ([[noldor]])", maglor: "[[elben|Elb]] ([[noldor]])", celegorm: "[[elben|Elb]] ([[noldor]])", curufin: "[[elben|Elb]] ([[noldor]])",
  caranthir: "[[elben|Elb]] ([[noldor]])", fingon: "[[elben|Elb]] ([[noldor]])", turgon: "[[elben|Elb]] ([[noldor]])", finrod: "[[elben|Elb]] ([[noldor]])",
  idril: "[[elben|Elbin]] ([[noldor]])", celebrimbor: "[[elben|Elb]] ([[noldor]])", "gil-galad": "[[elben|Elb]] ([[noldor]])", miriel: "[[elben|Elbin]] ([[noldor]])",
  finarfin: "[[elben|Elb]] ([[noldor]])", aredhel: "[[elben|Elbin]] ([[noldor]])", maeglin: "[[elben|Elb]] ([[noldor]] und [[sindar]])", ecthelion: "[[elben|Elb]] ([[noldor]])",
  glorfindel: "[[elben|Elb]] ([[noldor]])", gwindor: "[[elben|Elb]] ([[noldor]])", orodreth: "[[elben|Elb]] ([[noldor]])", celebrian: "[[elben|Elbin]] ([[noldor]] und [[sindar]])",
  cirdan: "[[elben|Elb]] ([[teleri]])", celeborn: "[[elben|Elb]] ([[sindar]])", eol: "[[elben|Elb]] ([[sindar]], Dunkelelb)", beleg: "[[elben|Elb]] ([[sindar]])",
  mablung: "[[elben|Elb]] ([[sindar]])", daeron: "[[elben|Elb]] ([[sindar]])", legolas: "[[elben|Elb]] ([[sindar]] / [[waldelben]])", haldir: "[[elben|Elb]] ([[waldelben]])",
  lindir: "[[elben|Elb]]", tauriel: "[[elben|Elbin]] ([[waldelben]])", arondir: "[[elben|Elb]] ([[waldelben]])",
  // Menschen
  isildur: "[[menschen|Mensch]] ([[dunedain|Dúnadan]])", "ar-pharazon": "[[menschen|Mensch]] (Númenórer)", aldarion: "[[menschen|Mensch]] (Númenórer)",
  "tar-miriel": "[[menschen|Mensch]] (Númenórerin)", amandil: "[[menschen|Mensch]] (Númenórer)", anarion: "[[menschen|Mensch]] ([[dunedain|Dúnadan]])",
  arathorn: "[[menschen|Mensch]] ([[dunedain|Dúnadan]])", gilraen: "[[menschen|Mensch]] ([[dunedain|Dúnadan]])", boromir: "[[menschen|Mensch]] (Gondor, [[dunedain|Dúnedain]]-Blut)",
  faramir: "[[menschen|Mensch]] (Gondor, [[dunedain|Dúnedain]]-Blut)", denethor: "[[menschen|Mensch]] (Gondor, [[dunedain|Dúnedain]]-Blut)", imrahil: "[[menschen|Mensch]] (Gondor, Dol Amroth)",
  beregond: "[[menschen|Mensch]] (Gondor)", ioreth: "[[menschen|Mensch]] (Gondor)", theoden: "[[menschen|Mensch]] ([[rohirrim]])", eomer: "[[menschen|Mensch]] ([[rohirrim]])",
  grima: "[[menschen|Mensch]] ([[rohirrim]])", helm: "[[menschen|Mensch]] ([[rohirrim]])", hera: "[[menschen|Mensch]] ([[rohirrim]])", wulf: "[[menschen|Mensch]] ([[menschen-wilde|Dunländer]])",
  butterblume: "[[menschen|Mensch]] (Bree)", "lutz-farnrich": "[[menschen|Mensch]] (Bree)", alfrid: "[[menschen|Mensch]] (Seestadt)", beor: "[[menschen|Mensch]] (Edain, Haus Bëor)",
  barahir: "[[menschen|Mensch]] (Edain, Haus Bëor)", hador: "[[menschen|Mensch]] (Edain, Haus Hador)", morwen: "[[menschen|Mensch]] (Edain, Haus Bëor)",
  nienor: "[[menschen|Mensch]] (Edain)", bronwyn: "[[menschen|Mensch]] ([[suedlande|Südlande]])", halbrand: "[[maiar|Maia]] – in Wahrheit [[sauron]]",
  // Hobbits
  hamfast: "[[hobbits|Hobbit]]", deagol: "[[hobbits|Hobbit]] (Starre)", "nori-brandyfoot": "[[harfuesse|Harfuss]] (Vorfahren der Hobbits)",
  // Zwerge
  dwalin: "[[zwerge|Zwerg]] (Durins Volk)", "fili-kili": "[[zwerge|Zwerge]] (Durins Volk)", gloin: "[[zwerge|Zwerg]] (Durins Volk)", "weitere-zwerge": "[[zwerge]] (Durins Volk)",
  dain: "[[zwerge|Zwerg]] (Durins Volk)", thror: "[[zwerge|Zwerg]] (Durins Volk)", thrain: "[[zwerge|Zwerg]] (Durins Volk)", "durin-iv": "[[zwerge|Zwerg]] (Durins Volk)", disa: "[[zwerge|Zwergin]]",
  // Orks und Dunkles
  bolg: "[[orks|Ork]]", lurtz: "[[uruk-hai|Uruk-hai]]", "gothmog-ork": "[[orks|Ork]]", adar: "[[orks|Uruk]] – früher ein [[elben|Elb]]",
  fremder: "[[maiar|Maia]], einer der [[istari]] (Serie)", "dunkler-zauberer": "[[istari|Istar]] (Serie)",
  // Tiere
  carcharoth: "[[werwoelfe|Wolf]]", huan: "Wolfshund aus [[valinor]]", gwaihir: "[[adler|Adler]]", schattenfell: "[[mearas|Mearas-Pferd]]", "bill-pony": "Pony",
  weidenmann: "Baum (vielleicht [[huorns|Huorn]])"
};
SEITEN.forEach(s => {
  if (!["person", "film_figur", "wesen", "tier"].includes(s.art)) return;
  const info = s.info || {};
  if (info.Volk) { const { Volk, ...rest } = info; s.info = { Volk, ...rest }; return; }
  const v = VOLK[s.id] || (s.art === "tier" ? "Tierart / Kreatur" : info.Art);
  if (!v) return;
  const { Art, ...rest } = info;
  s.info = { "Volk": v, ...(Art && Art !== v ? { "Art": Art } : {}), ...rest };
});

// ===================== Fähigkeiten und Besonderes der Hauptfiguren =====================
const EXTRA = {
  gandalf: { "Fähigkeiten": "Feuer und Licht, Weisheit, Mut machen, Narya (Ring des Feuers)", "Besonderes": "stirbt gegen den Balrog und kehrt als Gandalf der Weisse zurück" },
  aragorn: { "Fähigkeiten": "Schwertkampf, Spurenlesen, Heilen mit [[athelas]], lange Lebensdauer", "Besonderes": "Erbe [[isildur|Isildurs]], trägt [[anduril|Andúril]]" },
  frodo: { "Fähigkeiten": "Ausdauer, Mitgefühl, Widerstand gegen den Ring", "Besonderes": "Ringträger; segelt am Ende nach Westen" },
  sam: { "Fähigkeiten": "Treue, Gärtnern, Kochen, Mut", "Besonderes": "trägt den Ring kurz als Einziger freiwillig zurück" },
  bilbo: { "Fähigkeiten": "Schleichen, Rätsel, Glück", "Besonderes": "findet den Ring und gibt ihn freiwillig ab" },
  sauron: { "Fähigkeiten": "Gestaltwandel, Täuschung, Ringschmiedekunst", "Besonderes": "seine Macht steckt im Einen Ring" },
  melkor: { "Fähigkeiten": "grösste Macht aller Ainur, Zerstörung, Verführung", "Besonderes": "erster Dunkler Herrscher, später Morgoth genannt" },
  galadriel: { "Fähigkeiten": "Gedankenlesen, Seherspiegel, Nenya (Ring des Wassers)", "Besonderes": "eine der ältesten und mächtigsten Elben in Mittelerde" },
  elrond: { "Fähigkeiten": "Heilkunst, Wissen, Vilya (Ring der Luft)", "Besonderes": "durfte zwischen Elben und Menschen wählen" },
  legolas: { "Fähigkeiten": "Bogenschiessen, scharfe Augen, leichtes Gehen über Schnee", "Besonderes": "Freundschaft mit [[gimli]]" },
  gimli: { "Fähigkeiten": "Axtkampf, Steinkunde, Ausdauer", "Besonderes": "einziger Zwerg, der nach Valinor segeln durfte" },
  saruman: { "Fähigkeiten": "Stimme, die überredet, Wissen über Ringe", "Besonderes": "verrät den Weissen Rat und dient Sauron" },
  feanor: { "Fähigkeiten": "grösster Handwerker der Elben, erfand Tengwar", "Besonderes": "schuf die [[silmaril|Silmaril]]" },
  luthien: { "Fähigkeiten": "Gesang mit Zauberkraft, Tanz", "Besonderes": "schönstes Wesen der Kinder Ilúvatars" },
  turin: { "Fähigkeiten": "Schwertkampf (Gurthang)", "Besonderes": "verfolgt vom Fluch Morgoths" },
  beren: { "Fähigkeiten": "Mut, Waldläufer", "Besonderes": "holte mit Lúthien einen Silmaril" },
  gollum: { "Fähigkeiten": "Schleichen, im Dunkeln sehen, schwimmen", "Besonderes": "trug den Ring rund 500 Jahre" },
  eowyn: { "Fähigkeiten": "Schwertkampf, Reiten", "Besonderes": "besiegt den [[hexenkoenig|Hexenkönig]]" },
  thorin: { "Fähigkeiten": "Kampf, Führung", "Besonderes": "Erbe des Königs unter dem Berge" },
  smaug: { "Fähigkeiten": "Feuer, Bannblick, Gier", "Besonderes": "Schwachstelle an der Brust" },
  bombadil: { "Fähigkeiten": "Gesang, Macht über seinen Wald", "Besonderes": "der Ring hat keine Macht über ihn" }
};
Object.entries(EXTRA).forEach(([id, e]) => { const s = SEITEN.find(x => x.id === id); if (s) s.info = Object.assign({}, s.info, Object.fromEntries(Object.entries(e).filter(([k]) => !(s.info || {})[k]))); });
