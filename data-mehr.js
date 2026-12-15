// Erweiterung 0.3: weitere Seiten, Ereignisse und eine neue Seiten-Art «Sprachen & Schrift».
// Eigene Zusammenfassungen. Namen nach der deutschen Übersetzung von Margaret Carroux.

ARTEN.sprache = { sym: "ᚠ", name: "Sprachen & Schrift" };

SEITEN.push(
// ---------- Weitere Valar und Wesen ----------
{ id: "irmo", art: "wesen", titel: "Irmo (Lórien)", za: "vor-der-zeit",
  kurz: "Herr der Träume und Visionen.",
  text: "Irmo wird meist nach seinen Gärten Lórien genannt, dem schönsten und ruhigsten Ort in [[valinor]]. Dort finden auch die [[valar]] Erholung. Er ist der Bruder von [[mandos]] und [[nienna]]; seine Gemahlin ist Estë, die Heilerin.",
  info: { "Art": "[[valar|Vala]]", "Bereich": "Träume, Ruhe", "Gemahlin": "[[este]]" } },
{ id: "este", art: "wesen", titel: "Estë", za: "vor-der-zeit",
  kurz: "Die Sanfte, Herrin der Heilung und Ruhe.",
  text: "Estë heilt Verletzungen und Müdigkeit. Sie schläft tagsüber auf einer Insel im See von Lórien. Ihr Gemahl ist [[irmo]].",
  info: { "Art": "[[valar|Valië]]", "Bereich": "Heilung, Ruhe", "Gemahl": "[[irmo]]" } },
{ id: "vaire", art: "wesen", titel: "Vairë", za: "vor-der-zeit",
  kurz: "Die Weberin der Geschichte.",
  text: "Vairë webt alle Ereignisse der Welt in Tücher, die die Hallen ihres Gemahls [[mandos]] schmücken.",
  info: { "Art": "[[valar|Valië]]", "Bereich": "Geschichte", "Gemahl": "[[mandos]]" } },
{ id: "vana", art: "wesen", titel: "Vána", za: "vor-der-zeit",
  kurz: "Die Immerjunge, Herrin der Blüten.",
  text: "Vána ist die jüngere Schwester von [[yavanna]]. Wo sie geht, öffnen sich Blumen und singen Vögel. Ihr Gemahl ist [[orome]].",
  info: { "Art": "[[valar|Valië]]", "Gemahl": "[[orome]]" } },
{ id: "nessa", art: "wesen", titel: "Nessa", za: "vor-der-zeit",
  kurz: "Die Tänzerin, schnell wie ein Hirsch.",
  text: "Nessa ist die Schwester von [[orome]] und die Gemahlin von [[tulkas]]. Sie liebt Hirsche und tanzt auf den grünen Wiesen von [[valinor]].",
  info: { "Art": "[[valar|Valië]]", "Gemahl": "[[tulkas]]" } },
{ id: "ungoliant", art: "wesen", titel: "Ungoliant", za: "vor-der-zeit",
  kurz: "Riesenspinne, die das Licht der Bäume verschlang.",
  text: "Ungoliant ist ein dunkles Wesen in Spinnengestalt, das nach Licht hungert. Zusammen mit [[melkor]] tötet sie die [[zwei-baeume|Zwei Bäume]]. Danach streitet sie mit Melkor um die Beute und wird von Balrogs vertrieben. Kankra im Herrn der Ringe ist ihr Nachkomme.",
  info: { "Art": "dunkles Wesen", "Tat": "Tod der [[zwei-baeume]]", "Nachkomme": "[[kankra]]" } },
{ id: "balrogs", art: "wesen", titel: "Balrogs", za: "erstes-zeitalter",
  kurz: "Feuerdämonen, abgefallene Maiar.",
  text: "Balrogs sind [[maiar]], die [[melkor]] gefolgt sind. Sie sind von Schatten und Feuer umgeben und tragen Peitschen aus Flammen. Ihr Anführer ist Gothmog, der [[feanor]] tödlich verwundet. Ein Balrog überlebt in [[moria]], bis [[gandalf]] ihn besiegt.",
  info: { "Art": "abgefallene [[maiar]]", "Anführer": "Gothmog", "Bekannt": "Durins Fluch in [[moria]]" } },
{ id: "glaurung", art: "wesen", titel: "Glaurung", za: "erstes-zeitalter",
  kurz: "Vater der Drachen.",
  text: "Glaurung ist der erste Drache von [[melkor|Morgoth]]. Er kriecht noch, statt zu fliegen, und hat einen bösen, lähmenden Blick. Er zerstört Nargothrond und bringt grosses Leid über [[turin]], der ihn am Ende tötet.",
  info: { "Art": "Drache", "Herr": "[[melkor|Morgoth]]", "Getötet von": "[[turin]]" } },
{ id: "smaug", art: "wesen", titel: "Smaug", za: "drittes-zeitalter",
  kurz: "Der Drache vom Einsamen Berg.",
  text: "Smaug vertreibt im Jahr 2770 DZ die Zwerge aus dem [[erebor]] und schläft auf ihrem Schatz. In [[der-hobbit|Der Hobbit]] spricht [[bilbo]] mit ihm. Smaug greift danach die Seestadt an und wird von [[bard]] mit einem Schwarzen Pfeil getötet.",
  info: { "Art": "Drache", "Hort": "[[erebor]]", "Getötet von": "[[bard]]", "Jahr": "2941 DZ" } },
{ id: "gollum", art: "wesen", titel: "Gollum (Sméagol)", za: "drittes-zeitalter",
  kurz: "Ehemaliger Hobbit-Verwandter, vom Ring zerfressen.",
  text: "Sméagol gehört zu einem hobbitähnlichen Volk am Anduin. Er tötet seinen Freund Déagol, um den Ring zu bekommen, den dieser im Fluss gefunden hat. Über 400 Jahre lebt er versteckt im Nebelgebirge und wird zu Gollum.\n\n[[bilbo]] findet den Ring bei ihm. Später folgt Gollum [[frodo]] und [[sam]] nach [[mordor]]. Am Schicksalsberg beisst er Frodo den Ring ab und stürzt mit ihm ins Feuer.",
  info: { "Eigentlicher Name": "Sméagol", "Fand den Ring": "2463 DZ", "Ende": "Schicksalsberg, 3019 DZ" } },
{ id: "kankra", art: "wesen", titel: "Kankra", za: "drittes-zeitalter",
  kurz: "Riesenspinne am Pass von Cirith Ungol.",
  text: "Kankra (englisch Shelob) ist ein Nachkomme von [[ungoliant]]. Sie lebt in den Höhlen an der Grenze von [[mordor]]. [[gollum]] führt [[frodo]] und [[sam]] absichtlich zu ihr. Sam verwundet sie schwer mit Stich und dem Licht von Galadriels Phiole.",
  info: { "Englisch": "Shelob", "Ort": "Cirith Ungol" } },
{ id: "nazgul", art: "wesen", titel: "Nazgûl (Ringgeister)", za: "drittes-zeitalter",
  kurz: "Die neun Diener Saurons.",
  text: "Die Nazgûl waren neun Menschenkönige, die von [[sauron]] die neun [[ringe-der-macht|Ringe]] erhielten. Mit der Zeit wurden sie zu Schattenwesen, die nur noch Saurons Willen gehorchen. Im [[ringkrieg|Ringkrieg]] jagen sie [[frodo]] als Schwarze Reiter. Ihr Anführer ist der [[hexenkoenig]].",
  info: { "Anzahl": "9", "Andere Namen": "Ringgeister, Schwarze Reiter", "Anführer": "[[hexenkoenig]]" } },
{ id: "hexenkoenig", art: "wesen", titel: "Hexenkönig von Angmar", za: "drittes-zeitalter",
  kurz: "Anführer der Nazgûl.",
  text: "Der Hexenkönig zerstörte im Norden das Reich Arnor. Es hiess, kein Mann könne ihn töten. In der [[pelennor|Schlacht auf den Pelennor-Feldern]] wird er von [[eowyn]] und dem Hobbit [[merry]] besiegt.",
  info: { "Art": "[[nazgul|Nazgûl]]", "Besiegt von": "[[eowyn]], [[merry]]" } },
{ id: "radagast", art: "wesen", titel: "Radagast", za: "drittes-zeitalter",
  kurz: "Der braune Zauberer, Freund der Tiere.",
  text: "Radagast der Braune ist einer der Zauberer (Istari), ein [[maiar|Maia]] im Dienst von [[yavanna]]. Er liebt Tiere und Pflanzen und wohnt am Rand des [[duesterwald|Düsterwalds]].",
  info: { "Art": "[[maiar|Maia]], Istar", "Herrin": "[[yavanna]]" } },
{ id: "bombadil", art: "wesen", titel: "Tom Bombadil", za: "drittes-zeitalter",
  kurz: "Rätselhafter, fröhlicher Herr des Alten Waldes.",
  text: "Tom Bombadil singt, lacht und ist Herr in seinem kleinen Land beim Alten Wald. Der Ring hat keine Macht über ihn. Tolkien hat bewusst offengelassen, was für ein Wesen er ist. Er rettet die Hobbits zweimal. Seine Frau heisst Goldbeere.",
  info: { "Gemahlin": "Goldbeere", "Wohnort": "Alter Wald", "Buch": "[[der-herr-der-ringe]]" } },
{ id: "ents", art: "volk", titel: "Ents", za: "drittes-zeitalter",
  kurz: "Baumhirten, uralte Hüter der Wälder.",
  text: "Die Ents entstehen auf Bitten von [[yavanna]], damit die Bäume Beschützer haben. Sie sehen selbst aus wie Bäume und sind sehr langsam im Entscheiden. Ihr Ältester ist [[baumbart]]. Im [[ringkrieg|Ringkrieg]] zerstören sie [[isengard]].",
  info: { "Wohnort": "Wald von Fangorn", "Ältester": "[[baumbart]]" } },
{ id: "baumbart", art: "person", titel: "Baumbart", za: "drittes-zeitalter",
  kurz: "Ältester der Ents.",
  text: "Baumbart (Fangorn) ist einer der ältesten Lebewesen Mittelerdes. Er trifft [[merry]] und [[pippin]] im Wald und führt danach die [[ents]] gegen [[saruman]] nach [[isengard]].",
  info: { "Volk": "[[ents]]", "Anderer Name": "Fangorn" } },

// ---------- Personen Erstes Zeitalter ----------
{ id: "maedhros", art: "person", titel: "Maedhros", za: "erstes-zeitalter",
  kurz: "Ältester Sohn Fëanors.",
  text: "Maedhros wird von [[melkor|Morgoth]] gefangen und an einer Felswand aufgehängt. Sein Freund [[fingon]] rettet ihn mit Hilfe eines Adlers; dabei muss er ihm die rechte Hand abschlagen. Er wird ein grosser Heerführer. Am Ende des [[erstes-zeitalter|Ersten Zeitalters]] holt er einen [[silmaril]], kann das heilige Licht aber nicht ertragen und stürzt sich damit in einen Feuerschlund.",
  info: { "Vater": "[[feanor]]", "Freund": "[[fingon]]" } },
{ id: "fingon", art: "person", titel: "Fingon", za: "erstes-zeitalter",
  kurz: "Sohn Fingolfins, Retter von Maedhros.",
  text: "Fingon ist mutig und beliebt. Er rettet [[maedhros]] von der Felswand. Nach dem Tod seines Vaters [[fingolfin]] wird er Hochkönig der Noldor und fällt in der [[nirnaeth|Schlacht der Ungezählten Tränen]].",
  info: { "Vater": "[[fingolfin]]", "Fiel": "[[nirnaeth]]" } },
{ id: "turgon", art: "person", titel: "Turgon", za: "erstes-zeitalter",
  kurz: "König der verborgenen Stadt Gondolin.",
  text: "Turgon, Sohn von [[fingolfin]], baut mit Hilfe von [[ulmo]] die geheime Stadt [[gondolin]]. Lange bleibt sie unentdeckt. Seine Tochter ist [[idril]]. Beim [[fall-gondolins|Fall von Gondolin]] stirbt er.",
  info: { "Vater": "[[fingolfin]]", "Stadt": "[[gondolin]]", "Tochter": "[[idril]]" } },
{ id: "finrod", art: "person", titel: "Finrod Felagund", za: "erstes-zeitalter",
  kurz: "König von Nargothrond, Freund der Menschen.",
  text: "Finrod ist ein Bruder von [[galadriel]]. Er begegnet als erster Elb den [[menschen]] in [[beleriand]] und lehrt sie. Er gründet die Höhlenstadt Nargothrond. Um [[beren]] zu helfen, gibt er seine Krone ab und stirbt im Kampf gegen einen Werwolf in Saurons Kerker.",
  info: { "Vater": "Finarfin", "Schwester": "[[galadriel]]", "Reich": "Nargothrond" } },
{ id: "hurin", art: "person", titel: "Húrin", za: "erstes-zeitalter",
  kurz: "Menschenheld, Vater von Túrin.",
  text: "Húrin kämpft in der [[nirnaeth|Schlacht der Ungezählten Tränen]] bis zuletzt und wird gefangen. Weil er [[melkor|Morgoth]] nicht verrät, wo [[gondolin]] liegt, wird er verflucht und muss zusehen, wie seine Familie ins Unglück stürzt.",
  info: { "Volk": "[[menschen]]", "Sohn": "[[turin]]", "Buch": "[[kinder-hurins]]" } },
{ id: "tuor", art: "person", titel: "Tuor", za: "erstes-zeitalter",
  kurz: "Mensch, den Ulmo nach Gondolin schickt.",
  text: "Tuor ist ein Cousin von [[turin]]. [[ulmo]] schickt ihn als Boten nach [[gondolin]]. Dort heiratet er [[idril]]. Beim Fall der Stadt rettet er mit ihr viele Flüchtlinge. Ihr Sohn ist [[earendil]].",
  info: { "Volk": "[[menschen]]", "Gemahlin": "[[idril]]", "Sohn": "[[earendil]]" } },
{ id: "idril", art: "person", titel: "Idril", za: "erstes-zeitalter",
  kurz: "Prinzessin von Gondolin.",
  text: "Idril, Tochter von [[turgon]], ahnt die Gefahr für [[gondolin]] voraus und lässt einen geheimen Fluchtweg bauen. So kann sie mit [[tuor]] und ihrem Sohn [[earendil]] entkommen.",
  info: { "Vater": "[[turgon]]", "Gemahl": "[[tuor]]", "Sohn": "[[earendil]]" } },
{ id: "elwing", art: "person", titel: "Elwing", za: "erstes-zeitalter",
  kurz: "Hüterin eines Silmaril, Gemahlin Eärendils.",
  text: "Elwing ist die Enkelin von [[beren]] und [[luthien]]. Als die Söhne Fëanors ihren [[silmaril]] fordern, stürzt sie sich ins Meer. [[ulmo]] verwandelt sie in einen Vogel, und sie bringt den Stein zu [[earendil]].",
  info: { "Gemahl": "[[earendil]]", "Söhne": "[[elrond]], [[elros]]" } },
{ id: "celebrimbor", art: "person", titel: "Celebrimbor", za: "zweites-zeitalter",
  kurz: "Meisterschmied, Enkel Fëanors.",
  text: "Celebrimbor leitet die Elben-Schmiede von [[eregion]]. Unter dem Einfluss von [[sauron]] (als Annatar) schmieden sie die [[ringe-der-macht|Ringe der Macht]]. Die drei Elbenringe macht er allein. Als Sauron den Einen Ring anlegt, erkennt Celebrimbor den Verrat. Er wird später von Sauron getötet.",
  info: { "Grossvater": "[[feanor]]", "Reich": "[[eregion]]" } },
{ id: "gil-galad", art: "person", titel: "Gil-galad", za: "zweites-zeitalter",
  kurz: "Letzter Hochkönig der Noldor in Mittelerde.",
  text: "Gil-galad («Sternenlicht») herrscht im [[zweites-zeitalter|Zweiten Zeitalter]] über Lindon. Er misstraut Annatar ([[sauron]]) von Anfang an. Mit [[elendil]] führt er das [[letztes-buendnis|Letzte Bündnis]] und fällt im Kampf gegen Sauron.",
  info: { "Reich": "Lindon", "Ring": "Vilya (später an [[elrond]])" } },
{ id: "cirdan", art: "person", titel: "Círdan", za: "drittes-zeitalter",
  kurz: "Der Schiffbauer an den Grauen Anfurten.",
  text: "Círdan ist einer der ältesten Elben. Er baut die Schiffe, mit denen die Elben nach Westen segeln. Er besass Narya, den roten Elbenring, und gab ihn [[gandalf]].",
  info: { "Wohnort": "Graue Anfurten", "Ring": "Narya (an [[gandalf]] gegeben)" } },
{ id: "ar-pharazon", art: "person", titel: "Ar-Pharazôn", za: "zweites-zeitalter",
  kurz: "Letzter König von Númenor.",
  text: "Ar-Pharazôn ist der mächtigste und stolzeste König von [[numenor|Númenor]]. Er nimmt [[sauron]] gefangen, wird aber von ihm verführt. Er greift [[valinor]] an, um Unsterblichkeit zu erzwingen. Das führt zum [[untergang-numenors|Untergang Númenors]].",
  info: { "Reich": "[[numenor]]", "Ende": "[[untergang-numenors]]" } },

// ---------- Personen Drittes Zeitalter ----------
{ id: "celeborn", art: "person", titel: "Celeborn", za: "drittes-zeitalter",
  kurz: "Herr von Lothlórien, Gemahl Galadriels.",
  text: "Celeborn ist ein Verwandter von [[thingol]]. Mit [[galadriel]] herrscht er über [[lothlorien]]. Ihre Tochter Celebrían ist die Frau von [[elrond]].",
  info: { "Gemahlin": "[[galadriel]]", "Reich": "[[lothlorien]]" } },
{ id: "legolas", art: "person", titel: "Legolas", za: "drittes-zeitalter",
  kurz: "Elb aus dem Düsterwald, Mitglied der Gemeinschaft.",
  text: "Legolas ist der Sohn von Thranduil, dem Elbenkönig im [[duesterwald|Düsterwald]]. Als Bogenschütze gehört er zur Gemeinschaft des Rings und wird ein enger Freund von [[gimli]].",
  info: { "Vater": "[[thranduil]]", "Freund": "[[gimli]]", "Erscheint in": "[[der-herr-der-ringe]]" } },
{ id: "gimli", art: "person", titel: "Gimli", za: "drittes-zeitalter",
  kurz: "Zwerg, Mitglied der Gemeinschaft.",
  text: "Gimli, Sohn von Glóin (einem Gefährten aus [[der-hobbit|Der Hobbit]]), begleitet die Gemeinschaft. In [[lothlorien]] bittet er [[galadriel]] um ein einziges Haar und bewundert sie zeitlebens. Er soll als einziger Zwerg mit [[legolas]] in den Westen gesegelt sein.",
  info: { "Volk": "[[zwerge]]", "Vater": "Glóin", "Freund": "[[legolas]]" } },
{ id: "boromir", art: "person", titel: "Boromir", za: "drittes-zeitalter",
  kurz: "Sohn des Truchsess, fällt am Anduin.",
  text: "Boromir, ältester Sohn von [[denethor]], kommt zum Rat nach [[bruchtal]]. Er will den Ring als Waffe für [[gondor]] nutzen und versucht, ihn [[frodo]] abzunehmen. Danach bereut er es und stirbt beim Versuch, [[merry]] und [[pippin]] vor Orks zu schützen.",
  info: { "Vater": "[[denethor]]", "Bruder": "[[faramir]]" } },
{ id: "faramir", art: "person", titel: "Faramir", za: "drittes-zeitalter",
  kurz: "Jüngerer Bruder Boromirs, widersteht dem Ring.",
  text: "Faramir trifft [[frodo]] und [[sam]] in Ithilien und lässt sie mit dem Ring weiterziehen. Nach dem Krieg wird er Fürst von Ithilien und heiratet [[eowyn]].",
  info: { "Vater": "[[denethor]]", "Gemahlin": "[[eowyn]]" } },
{ id: "denethor", art: "person", titel: "Denethor II.", za: "drittes-zeitalter",
  kurz: "Truchsess von Gondor.",
  text: "Denethor regiert [[gondor]] als Truchsess. Er blickt in einen [[palantiri|Palantír]] und verzweifelt an dem, was Sauron ihm zeigt. In der [[pelennor|Schlacht auf den Pelennor-Feldern]] nimmt er sich das Leben.",
  info: { "Amt": "Truchsess von [[gondor]]", "Söhne": "[[boromir]], [[faramir]]" } },
{ id: "theoden", art: "person", titel: "Théoden", za: "drittes-zeitalter",
  kurz: "König von Rohan.",
  text: "Théoden wird lange von Gríma Schlangenzunge, einem Diener [[saruman|Sarumans]], geschwächt. [[gandalf]] befreit ihn. Er verteidigt [[helms-klamm|Helms Klamm]] und reitet seinem Volk voran in die [[pelennor|Schlacht auf den Pelennor-Feldern]], wo er fällt.",
  info: { "Reich": "[[rohan]]", "Nichte": "[[eowyn]]" } },
{ id: "eowyn", art: "person", titel: "Éowyn", za: "drittes-zeitalter",
  kurz: "Schildmaid von Rohan, besiegt den Hexenkönig.",
  text: "Éowyn ist die Nichte von [[theoden]]. Verkleidet reitet sie in die [[pelennor|Schlacht auf den Pelennor-Feldern]] und besiegt mit [[merry]] den [[hexenkoenig]]. Später heiratet sie [[faramir]].",
  info: { "Volk": "Rohirrim", "Onkel": "[[theoden]]", "Gemahl": "[[faramir]]" } },
{ id: "merry", art: "person", titel: "Meriadoc Brandybock (Merry)", za: "drittes-zeitalter",
  kurz: "Hobbit, Knappe von Rohan.",
  text: "Merry ist ein Freund und Verwandter von [[frodo]]. Er dient König [[theoden]] und hilft [[eowyn]], den [[hexenkoenig]] zu besiegen.",
  info: { "Volk": "[[hobbits]]", "Freund": "[[pippin]]" } },
{ id: "pippin", art: "person", titel: "Peregrin Tuk (Pippin)", za: "drittes-zeitalter",
  kurz: "Jüngster Hobbit der Gemeinschaft.",
  text: "Pippin ist neugierig und manchmal unvorsichtig – etwa als er in den [[palantiri|Palantír]] von Orthanc blickt. In [[gondor]] dient er [[denethor]] und rettet [[faramir]] das Leben.",
  info: { "Volk": "[[hobbits]]", "Freund": "[[merry]]" } },
{ id: "bard", art: "person", titel: "Bard der Bogenschütze", za: "drittes-zeitalter",
  kurz: "Tötet den Drachen Smaug.",
  text: "Bard ist ein Mensch aus der Seestadt. Mit seinem letzten Pfeil, dem Schwarzen Pfeil, trifft er [[smaug]] an der einzigen ungeschützten Stelle. Danach wird er König von Thal.",
  info: { "Volk": "[[menschen]]", "Tat": "Tötet [[smaug]]", "Erscheint in": "[[der-hobbit]]" } },

// ---------- Orte ----------
{ id: "taniquetil", art: "ort", titel: "Taniquetil", za: "vor-der-zeit",
  kurz: "Der höchste Berg der Welt.",
  text: "Auf dem Taniquetil in [[valinor]] stehen die Hallen von [[manwe]] und [[varda]]. Von dort sieht Manwë über die ganze Welt.",
  info: { "Lage": "[[valinor]]", "Bewohner": "[[manwe]], [[varda]]" } },
{ id: "cuivienen", art: "ort", titel: "Cuiviénen", za: "vor-der-zeit",
  kurz: "Der See, an dem die Elben erwachten.",
  text: "Cuiviénen, das «Wasser des Erwachens», liegt weit im Osten Mittelerdes. Hier erwachen die ersten [[elben]] unter den Sternen von [[varda]]. [[orome]] findet sie hier.",
  info: { "Bedeutung": "Wasser des Erwachens" } },
{ id: "gondolin", art: "ort", titel: "Gondolin", za: "erstes-zeitalter",
  kurz: "Die verborgene Stadt von Turgon.",
  text: "Gondolin liegt in einem Tal, ganz von Bergen umgeben. [[turgon]] baut sie geheim auf Rat von [[ulmo]]. Über 400 Jahre bleibt sie verborgen, bis sie verraten wird ([[fall-gondolins|Fall von Gondolin]]).",
  info: { "König": "[[turgon]]", "Ende": "[[fall-gondolins]]", "Buch": "[[fall-von-gondolin]]" } },
{ id: "eregion", art: "ort", titel: "Eregion", za: "zweites-zeitalter",
  kurz: "Land der Elben-Schmiede.",
  text: "Eregion liegt westlich von [[moria]]. Hier arbeiten Elben und Zwerge eng zusammen. Die Schmiede unter [[celebrimbor]] schaffen die [[ringe-der-macht|Ringe der Macht]]. Als Sauron angreift, wird Eregion zerstört.",
  info: { "Herr": "[[celebrimbor]]", "Bekannt für": "[[ringe-der-macht]]" } },
{ id: "lothlorien", art: "ort", titel: "Lothlórien", za: "drittes-zeitalter",
  kurz: "Der goldene Wald von Galadriel.",
  text: "Lothlórien ist ein Wald mit silbernen Stämmen und goldenen Blättern (Mallorn-Bäume). Er wird von [[galadriel]] und [[celeborn]] regiert und durch Galadriels Ring Nenya geschützt. Die Gemeinschaft rastet hier nach [[moria]].",
  info: { "Herrscher": "[[galadriel]], [[celeborn]]", "Bäume": "Mallorn" } },
{ id: "duesterwald", art: "ort", titel: "Düsterwald", za: "drittes-zeitalter",
  kurz: "Grosser Wald östlich des Nebelgebirges.",
  text: "Früher hiess er Grünwald der Grosse. Als ein dunkler Schatten in Dol Guldur einzieht, wird der Wald düster und voller Spinnen. Im Norden lebt das Waldelbenvolk von Thranduil, dem Vater von [[legolas]].",
  info: { "Bewohner": "Waldelben", "Gefahr": "Spinnen, Dol Guldur", "Erscheint in": "[[der-hobbit]]" } },
{ id: "erebor", art: "ort", titel: "Erebor (Einsamer Berg)", za: "drittes-zeitalter",
  kurz: "Zwergenkönigreich, Hort von Smaug.",
  text: "Im Erebor gründen die Zwerge aus dem Haus [[durin|Durins]] ein reiches Königreich. Dort finden sie den Arkenstein. [[smaug]] vertreibt sie; [[thorin]] holt das Reich mit [[bilbo]] zurück.",
  info: { "Volk": "[[zwerge]]", "Schatz": "Arkenstein" } },
{ id: "rohan", art: "ort", titel: "Rohan", za: "drittes-zeitalter",
  kurz: "Land der Pferdeherren.",
  text: "Rohan ist ein weites Grasland. Die Rohirrim sind berühmte Reiter und treue Verbündete von [[gondor]]. Ihr König im [[ringkrieg|Ringkrieg]] ist [[theoden]].",
  info: { "Volk": "Rohirrim", "König": "[[theoden]]", "Festung": "[[helms-klamm]]" } },
{ id: "isengard", art: "ort", titel: "Isengard", za: "drittes-zeitalter",
  kurz: "Festung mit dem Turm Orthanc.",
  text: "Isengard ist ein Ring aus Felsen mit dem schwarzen Turm Orthanc. Hier wohnt [[saruman]], der dort Orks züchtet und Bäume fällt. Die [[ents]] überfluten Isengard.",
  info: { "Herr": "[[saruman]]", "Turm": "Orthanc" } },
{ id: "minas-tirith", art: "ort", titel: "Minas Tirith", za: "drittes-zeitalter",
  kurz: "Hauptstadt von Gondor mit sieben Ringen.",
  text: "Minas Tirith ist in den Berg gebaut, mit sieben Mauerringen übereinander. Oben stehen die Zitadelle und der verdorrte Weisse Baum. Vor der Stadt findet die [[pelennor|Schlacht auf den Pelennor-Feldern]] statt.",
  info: { "Reich": "[[gondor]]", "Früherer Name": "Minas Anor" } },
{ id: "helms-klamm", art: "ort", titel: "Helms Klamm", za: "drittes-zeitalter",
  kurz: "Festung von Rohan in einer Schlucht.",
  text: "Helms Klamm mit der Hornburg ist die Zuflucht der Rohirrim. Benannt ist sie nach König Helm Hammerhand. Im [[ringkrieg|Ringkrieg]] hält sie einem Angriff von Sarumans Heer stand.",
  info: { "Reich": "[[rohan]]", "Benannt nach": "Helm Hammerhand ([[film-rohirrim]])" } },

// ---------- Ereignisse ----------
{ id: "lampen", art: "ereignis", titel: "Zerstörung der Lampen", za: "vor-der-zeit",
  kurz: "Melkor zerstört das erste Licht der Welt.",
  text: "Die ersten Lichter der Welt sind zwei riesige Lampen, Illuin und Ormal, die [[aule]] schmiedet und [[varda]] füllt. [[melkor]] wirft sie um. Ihr Sturz verändert die Form der Welt. Danach ziehen die [[valar]] nach [[valinor]].",
  info: { "Namen": "Illuin, Ormal", "Zerstört von": "[[melkor]]" } },
{ id: "bragollach", art: "ereignis", titel: "Schlacht des Jähen Feuers", za: "erstes-zeitalter",
  kurz: "Dagor Bragollach: Morgoth bricht die Belagerung.",
  text: "Nach langer Belagerung von [[angband]] bricht [[melkor|Morgoth]] im Winter mit Feuerströmen und [[glaurung]] hervor. Die Elben verlieren viel Land. Aus Verzweiflung reitet [[fingolfin]] zum Zweikampf vor Angband.",
  info: { "Elbisch": "Dagor Bragollach", "Jahr": "455 EZ" } },
{ id: "nirnaeth", art: "ereignis", titel: "Schlacht der Ungezählten Tränen", za: "erstes-zeitalter",
  kurz: "Nirnaeth Arnoediad: die grösste Niederlage der Elben.",
  text: "[[maedhros]] versammelt Elben, Zwerge und Menschen zum grossen Angriff auf [[angband]]. Doch Verräter wechseln die Seite. [[fingon]] fällt, [[hurin]] wird gefangen. Danach beherrscht Morgoth fast ganz [[beleriand]].",
  info: { "Elbisch": "Nirnaeth Arnoediad", "Jahr": "472 EZ" } },
{ id: "fall-gondolins", art: "ereignis", titel: "Fall von Gondolin", za: "erstes-zeitalter",
  kurz: "Die verborgene Stadt wird zerstört.",
  text: "Ein Verräter zeigt [[melkor|Morgoth]] den Weg nach [[gondolin]]. Drachen und [[balrogs]] greifen an. [[turgon]] stirbt, doch [[idril]] und [[tuor]] retten viele über einen geheimen Pfad.",
  info: { "Jahr": "510 EZ", "Buch": "[[fall-von-gondolin]]" } },
{ id: "fuenf-heere", art: "ereignis", titel: "Schlacht der Fünf Heere", za: "drittes-zeitalter",
  kurz: "Höhepunkt von «Der Hobbit».",
  text: "Nach Smaugs Tod streiten Zwerge, Menschen und Elben um den Schatz im [[erebor]]. Da greifen Orks und Warge an. Die drei Völker kämpfen gemeinsam, Adler und Beorn helfen. [[thorin]] wird tödlich verwundet.",
  info: { "Jahr": "2941 DZ", "Buch": "[[der-hobbit]]" } },
{ id: "pelennor", art: "ereignis", titel: "Schlacht auf den Pelennor-Feldern", za: "drittes-zeitalter",
  kurz: "Grösste Schlacht des Ringkriegs vor Minas Tirith.",
  text: "Saurons Heer belagert [[minas-tirith]]. Die Reiter von [[rohan]] kommen bei Tagesanbruch zu Hilfe; [[theoden]] fällt, [[eowyn]] und [[merry]] besiegen den [[hexenkoenig]]. [[aragorn]] kommt mit Schiffen über den Fluss und entscheidet die Schlacht.",
  info: { "Datum": "15. März 3019 DZ", "Ort": "vor [[minas-tirith]]" } },
{ id: "schlacht-helms-klamm", art: "ereignis", titel: "Schlacht um die Hornburg", za: "drittes-zeitalter",
  kurz: "Rohan verteidigt Helms Klamm gegen Saruman.",
  text: "In der Nacht greift Sarumans Heer [[helms-klamm|Helms Klamm]] an. Die Verteidiger halten bis zum Morgen. Dann kommen [[gandalf]] mit Verstärkung und ein Wald von Huorns – die Feinde werden besiegt.",
  info: { "Datum": "3./4. März 3019 DZ", "Ort": "[[helms-klamm]]" } },

// ---------- Gegenstände ----------
{ id: "palantiri", art: "ding", titel: "Palantíri", za: "drittes-zeitalter",
  kurz: "Sehende Steine aus Númenor.",
  text: "Die Palantíri sind Kristallkugeln, mit denen man weit entfernte Orte sehen und mit anderen Steinen sprechen kann. [[elendil]] brachte sie aus [[numenor|Númenor]]. Sauron besitzt einen davon und täuscht damit [[saruman]] und [[denethor]].",
  info: { "Herkunft": "[[numenor]]", "Gerettet von": "[[elendil]]" } },
{ id: "anduril", art: "ding", titel: "Narsil / Andúril", za: "drittes-zeitalter",
  kurz: "Das Schwert Elendils, neu geschmiedet für Aragorn.",
  text: "Mit dem zerbrochenen Schwert Narsil schneidet [[isildur]] dem [[sauron]] den Ring ab. Die Stücke werden aufbewahrt. In [[bruchtal]] wird es für [[aragorn]] neu geschmiedet und heisst nun Andúril, «Flamme des Westens».",
  info: { "Träger": "[[elendil]], [[isildur]], [[aragorn]]", "Neuer Name": "Andúril" } },
{ id: "mithril", art: "ding", titel: "Mithril", za: "drittes-zeitalter",
  kurz: "Das wertvollste Metall Mittelerdes.",
  text: "Mithril (auch «Wahrsilber») ist leicht, aber härter als Stahl. Es wird nur in [[moria]] gefunden. [[bilbo]] schenkt [[frodo]] ein Kettenhemd aus Mithril, das ihm das Leben rettet.",
  info: { "Fundort": "[[moria]]" } },
{ id: "stich", art: "ding", titel: "Stich", za: "drittes-zeitalter",
  kurz: "Bilbos kleines Elbenschwert.",
  text: "[[bilbo]] findet das Elbenmesser in einer Trollhöhle. Es leuchtet blau, wenn Orks in der Nähe sind. Bilbo nennt es Stich. Später gehört es [[frodo]] und [[sam]].",
  info: { "Träger": "[[bilbo]], [[frodo]], [[sam]]" } },
{ id: "elbenringe", art: "ding", titel: "Die Drei Elbenringe", za: "zweites-zeitalter",
  kurz: "Narya, Nenya und Vilya.",
  text: "[[celebrimbor]] schmiedet die drei Ringe ohne [[sauron]]. Sie dienen dem Bewahren und Heilen, nicht der Herrschaft. **Narya** (Feuer) trägt [[cirdan]], später [[gandalf]]. **Nenya** (Wasser) trägt [[galadriel]]. **Vilya** (Luft) trägt [[gil-galad]], später [[elrond]]. Mit dem Ende des Einen Rings verlieren sie ihre Kraft.",
  info: { "Schmied": "[[celebrimbor]]", "Narya": "[[gandalf]]", "Nenya": "[[galadriel]]", "Vilya": "[[elrond]]" } },

// ---------- Sprachen & Schrift ----------
{ id: "quenya", art: "sprache", titel: "Quenya",
  kurz: "Die alte, feierliche Hochsprache der Elben.",
  text: "Quenya sprechen die Elben in [[valinor]]. In Mittelerde wird es zur Sprache für Lieder und feierliche Anlässe, ähnlich wie Latein bei uns. Tolkien liess sich dabei vom Finnischen anregen.\n\nBeispiele: «Elen síla lúmenn' omentielvo» (ein Stern scheint auf die Stunde unserer Begegnung), «Namárië» (lebewohl).",
  info: { "Sprecher": "[[noldor]], Vanyar", "Vorbild": "Finnisch, Latein, Griechisch" } },
{ id: "sindarin", art: "sprache", titel: "Sindarin",
  kurz: "Die Alltagssprache der Elben in Mittelerde.",
  text: "Sindarin ist die Sprache der Elben in [[beleriand]] und später in ganz Mittelerde. Die meisten elbischen Namen im Herrn der Ringe sind Sindarin, z. B. Mithrandir ([[gandalf]]). Tolkien orientierte sich am Walisischen.\n\nBeispiele: «Mellon» (Freund) öffnet das Tor von [[moria]]; «Mae govannen» (gut getroffen).",
  info: { "Sprecher": "Sindar, [[elben]] in Mittelerde", "Vorbild": "Walisisch" } },
{ id: "tengwar", art: "sprache", titel: "Tengwar",
  kurz: "Die elbische Schrift.",
  text: "Die Tengwar wurden von [[feanor]] erfunden. Mit ihnen kann man verschiedene Sprachen schreiben, sogar Deutsch. Die Inschrift auf dem [[der-eine-ring|Einen Ring]] ist in Tengwar geschrieben, aber in der Schwarzen Sprache.",
  info: { "Erfinder": "[[feanor]]", "Für": "Quenya, Sindarin, auch andere Sprachen" } },
{ id: "cirth", art: "sprache", titel: "Cirth (Runen)",
  kurz: "Runenschrift, vor allem bei den Zwergen.",
  text: "Die Cirth sind eckige Runen, gut zum Einritzen in Stein. Die [[zwerge]] übernahmen sie. Auf Thrórs Karte in [[der-hobbit|Der Hobbit]] und auf Balins Grab in [[moria]] stehen Runen.",
  info: { "Verwendet von": "[[zwerge]]" } },
{ id: "khuzdul", art: "sprache", titel: "Khuzdul",
  kurz: "Die geheime Sprache der Zwerge.",
  text: "Die [[zwerge]] haben ihre Sprache von [[aule]] erhalten und bringen sie Fremden kaum bei. Bekannt sind nur wenige Wörter, z. B. Khazad-dûm ([[moria]]) und der Schlachtruf «Baruk Khazâd!» (Äxte der Zwerge!).",
  info: { "Sprecher": "[[zwerge]]", "Erfunden von": "[[aule]] (in der Geschichte)" } },
{ id: "schwarze-sprache", art: "sprache", titel: "Schwarze Sprache",
  kurz: "Die Sprache von Mordor.",
  text: "[[sauron]] erfand die Schwarze Sprache für seine Diener. Sie klingt hart. Die Inschrift auf dem [[der-eine-ring|Einen Ring]] ist in dieser Sprache. Später sprechen die Orks nur noch eine verdorbene Form davon.",
  info: { "Erfinder": "[[sauron]]", "Bekannt": "Ring-Inschrift" } },
{ id: "westron", art: "sprache", titel: "Westron (Gemeinsprache)",
  kurz: "Die gemeinsame Sprache der Völker im Westen.",
  text: "Die meisten Völker in Mittelerde verständigen sich in der Gemeinsprache. Tolkien tut so, als hätte er sie ins Englische «übersetzt». Deshalb sind Hobbit-Namen wie Beutlin in der Übersetzung verständliche Wörter.",
  info: { "Sprecher": "[[menschen]], [[hobbits]] u. a." } },

// ---------- Bücher ----------
{ id: "history-of-middle-earth", art: "buch", titel: "The History of Middle-earth",
  kurz: "12 Bände mit Tolkiens Entwürfen (1983–1996).",
  text: "Christopher Tolkien veröffentlichte in zwölf Bänden die Entwürfe seines Vaters: frühe Fassungen des [[silmarillion|Silmarillion]], die Entstehung des [[der-herr-der-ringe|Herrn der Ringe]] und späte Schriften. Sie zeigen, wie stark sich Mittelerde über die Jahre verändert hat. Auf Deutsch sind nur Teile erschienen.",
  info: { "Erschienen": "1983–1996", "Bände": "12", "Herausgeber": "Christopher Tolkien" } },
{ id: "nature-of-middle-earth", art: "buch", titel: "The Nature of Middle-earth",
  kurz: "Späte Aufsätze über Zeit, Körper und Welt (2021).",
  text: "Herausgegeben von Carl F. Hostetter. Es geht um Fragen wie: Wie altern Elben? Was ist mit Galadriels Haarfarbe? Wie sah die Landschaft von [[numenor|Númenor]] aus? Auf Deutsch als «Natur und Wesen von Mittelerde» erschienen.",
  info: { "Erschienen": "2021", "Herausgeber": "Carl F. Hostetter" } },
{ id: "fall-of-numenor", art: "buch", titel: "Der Fall von Númenor",
  kurz: "Alles zum Zweiten Zeitalter in einem Band (2022).",
  text: "Brian Sibley stellte Tolkiens Texte über das [[zweites-zeitalter|Zweite Zeitalter]] in zeitlicher Reihenfolge zusammen, mit Illustrationen von Alan Lee. Das Buch passt zur Serie [[serie-ringe-der-macht|Die Ringe der Macht]].",
  info: { "Erschienen": "2022", "Herausgeber": "Brian Sibley" } },
{ id: "briefe", art: "buch", titel: "Die Briefe von J. R. R. Tolkien",
  kurz: "Tolkiens Briefe, 1981, erweitert 2023.",
  text: "Die Briefe sind eine der wichtigsten Quellen dazu, was [[tolkien]] über seine Welt dachte. Die erweiterte Ausgabe von 2023 enthält rund 150 neue Briefe.",
  info: { "Erschienen": "1981, erweitert 2023", "Herausgeber": "Humphrey Carpenter, Christopher Tolkien" } },
{ id: "bombadil-buch", art: "buch", titel: "Die Abenteuer des Tom Bombadil",
  kurz: "Gedichtband, 1962.",
  text: "Eine Sammlung von Gedichten, die angeblich aus dem «Roten Buch» der Hobbits stammen, darunter zwei über [[bombadil|Tom Bombadil]].",
  info: { "Erschienen": "1962" } },

// ---------- Tolkien & Entstehung ----------
{ id: "edith", art: "tolkien", titel: "Edith Tolkien",
  kurz: "Tolkiens Frau, Vorbild für Lúthien.",
  text: "Edith Bratt und Tolkien lernen sich als Waisen in Birmingham kennen und heiraten 1916. Als sie in einem Wald für ihn tanzt, entsteht die Idee zu [[luthien]]. Auf ihrem gemeinsamen Grab in Oxford stehen die Namen Beren und Lúthien.",
  info: { "Lebte": "1889–1971", "Heirat": "1916" } },
{ id: "christopher", art: "tolkien", titel: "Christopher Tolkien",
  kurz: "Sohn und Herausgeber des Nachlasses.",
  text: "Christopher Tolkien (1924–2020) half seinem Vater schon jung, zum Beispiel beim Zeichnen der Karten. Nach dessen Tod gab er über 40 Jahre lang das [[silmarillion|Silmarillion]], die [[history-of-middle-earth|History of Middle-earth]] und weitere Bücher heraus.",
  info: { "Lebte": "1924–2020", "Werke": "[[silmarillion]], [[history-of-middle-earth]]" } },
{ id: "inklings", art: "tolkien", titel: "Die Inklings",
  kurz: "Tolkiens Freundeskreis in Oxford.",
  text: "Die Inklings waren eine Gruppe von Freunden, die sich in Oxford trafen und einander vorlasen, oft im Pub «The Eagle and Child». Dazu gehörten [[tolkien]] und C. S. Lewis (Narnia). Hier las Tolkien Teile des [[der-herr-der-ringe|Herrn der Ringe]] vor.",
  info: { "Ort": "Oxford", "Mitglieder": "Tolkien, C. S. Lewis u. a." } },
{ id: "weltkrieg", art: "tolkien", titel: "Tolkien im Ersten Weltkrieg",
  kurz: "Die Somme und der Verlust seiner Freunde.",
  text: "1916 kämpft Tolkien als Fernmeldeoffizier in der Schlacht an der Somme. Zwei seiner engsten Schulfreunde fallen. Er erkrankt am Grabenfieber und beginnt im Spital, die ersten Geschichten von Mittelerde zu schreiben ([[entstehung]]). Viele sehen darin Spuren in den Totensümpfen oder in [[sam|Sams]] Treue.",
  info: { "Jahr": "1916", "Ort": "Somme, Frankreich" } },

// ---------- Verfilmungen und Hörspiele ----------
{ id: "hoerspiel-bbc", art: "film", titel: "BBC-Hörspiel (1981)",
  kurz: "Englisches Radiohörspiel in 26 Folgen.",
  text: "Die BBC produzierte [[der-herr-der-ringe|Der Herr der Ringe]] als Hörspiel. Ian Holm sprach Frodo – später spielte er Bilbo in den Filmen von Peter Jackson.",
  info: { "Jahr": "1981", "Folgen": "26", "Sender": "BBC Radio 4" } },
{ id: "hoerspiel-wdr", art: "film", titel: "Deutsches Hörspiel (WDR 1991–1992)",
  kurz: "Das bekannte deutsche Hörspiel.",
  text: "Der WDR produzierte [[der-herr-der-ringe|Der Herr der Ringe]] als grosses Hörspiel mit Gert Westphal als Erzähler. Es gilt bis heute als eine der besten deutschen Umsetzungen.",
  info: { "Jahre": "1991–1992", "Erzähler": "Gert Westphal" } },
{ id: "film-gollum", art: "film", titel: "Die Jagd nach Gollum (2027)",
  kurz: "Neuer Kinofilm, Regie Andy Serkis.",
  text: "Ein neuer Realfilm von Warner Bros. über die Suche nach [[gollum]] zwischen [[der-hobbit|Der Hobbit]] und [[der-herr-der-ringe|Der Herr der Ringe]]. Regie führt Andy Serkis, der Gollum schon in den Jackson-Filmen spielte. Peter Jackson ist als Produzent dabei. Kinostart ist für den 17. Dezember 2027 angekündigt.",
  info: { "Kinostart": "17.12.2027 (angekündigt)", "Regie": "Andy Serkis", "Englisch": "The Hunt for Gollum" } }
);

// Serie: Staffeln ergänzen (Stand Dezember 2026)
(() => {
  const s = SEITEN.find(x => x.id === "serie-ringe-der-macht");
  s.text += "\n\n**Staffeln:** Staffel 1 ab September 2022, Staffel 2 ab August 2024, Staffel 3 ab 11. November 2026.";
  s.info["Staffeln"] = "3 (Stand Dez. 2026)";
})();

// Lampen kommen vor den Zwei Bäumen
EREIGNISSE.splice(EREIGNISSE.findIndex(e => e.ref === "zwei-baeume"), 0, { za: "vor-der-zeit", text: "Melkor zerstört die zwei Lampen", ref: "lampen" });
EREIGNISSE.push(
  { za: "erstes-zeitalter", jahr: 455, text: "Schlacht des Jähen Feuers", ref: "bragollach" },
  { za: "erstes-zeitalter", jahr: 472, text: "Schlacht der Ungezählten Tränen", ref: "nirnaeth" },
  { za: "erstes-zeitalter", jahr: 510, text: "Fall von Gondolin", ref: "fall-gondolins" },
  { za: "zweites-zeitalter", jahr: 1590, text: "Celebrimbor schmiedet die drei Elbenringe (um 1590)", ref: "elbenringe" },
  { za: "zweites-zeitalter", jahr: 1697, text: "Eregion wird von Sauron zerstört", ref: "eregion" },
  { za: "drittes-zeitalter", jahr: 1980, text: "Der Balrog erwacht in Moria", ref: "balrogs" },
  { za: "drittes-zeitalter", jahr: 2463, text: "Sméagol tötet Déagol und nimmt den Ring", ref: "gollum" },
  { za: "drittes-zeitalter", jahr: 2770, text: "Smaug erobert den Erebor", ref: "smaug" },
  { za: "drittes-zeitalter", jahr: 2941, text: "Smaugs Tod und Schlacht der Fünf Heere", ref: "fuenf-heere" },
  { za: "drittes-zeitalter", jahr: 3019, text: "Schlacht um die Hornburg (3./4. März)", ref: "schlacht-helms-klamm", d: 0.0303 },
  { za: "drittes-zeitalter", jahr: 3019, text: "Schlacht auf den Pelennor-Feldern (15. März)", ref: "pelennor", d: 0.0315 }
);
// Ring-Zerstörung zeitlich einordnen (25. März)
EREIGNISSE.forEach(e => { if (e.ref === "der-eine-ring" && e.jahr === 3019) e.d = 0.0325; if (e.ref === "ringkrieg") e.d = 0; });
// Ereignisse je Zeitalter ordnen: zuerst ohne Jahr (Reihenfolge behalten), dann nach Jahr
(() => {
  const neu = [];
  ZEITALTER.forEach(z => {
    const evs = EREIGNISSE.filter(e => e.za === z.id);
    neu.push(...evs.filter(e => e.jahr == null), ...evs.filter(e => e.jahr != null).sort((a, b) => (a.jahr + (a.d || 0)) - (b.jahr + (b.d || 0))));
  });
  EREIGNISSE.splice(0, EREIGNISSE.length, ...neu);
})();

TOLKIEN_ZEIT.push(
  { jahr: 1916, text: "Heirat mit Edith Bratt", ref: "edith" },
  { jahr: 1962, text: "«Die Abenteuer des Tom Bombadil»", ref: "bombadil-buch" },
  { jahr: 1981, text: "Briefe erscheinen; BBC-Hörspiel", ref: "briefe" },
  { jahr: 1983, text: "«The History of Middle-earth» beginnt (bis 1996)", ref: "history-of-middle-earth" },
  { jahr: 1991, text: "Deutsches WDR-Hörspiel", ref: "hoerspiel-wdr" },
  { jahr: 2020, text: "Christopher Tolkien stirbt", ref: "christopher" },
  { jahr: 2021, text: "«The Nature of Middle-earth»", ref: "nature-of-middle-earth" },
  { jahr: 2022, text: "«Der Fall von Númenor»", ref: "fall-of-numenor" },
  { jahr: 2026, text: "Staffel 3 von «Die Ringe der Macht»", ref: "serie-ringe-der-macht" },
  { jahr: 2027, text: "«Die Jagd nach Gollum» im Kino (angekündigt)", ref: "film-gollum" }
);
TOLKIEN_ZEIT.sort((a, b) => a.jahr - b.jahr);

// Stammbaum Haus Húrin / Hador ergänzen
STAMMBAEUME.push({ id: "hador", titel: "Haus Hador (Menschen)", wurzel:
  { name: "Galdor", kinder: [
    { name: "Húrin", ref: "hurin", partner: "Morwen", kinder: [ { name: "Túrin", ref: "turin" }, { name: "Niënor" } ] },
    { name: "Huor", partner: "Rían", kinder: [ { name: "Tuor", ref: "tuor", partner: "Idril", kinder: [ { name: "Eärendil", ref: "earendil", partner: "Elwing" } ] } ] }
  ] } });
// Links in bestehenden Stammbäumen ergänzen
(() => {
  const setze = (k) => {
    const map = { "Fingon": "fingon", "Turgon": "turgon", "Finrod": "finrod", "Idril": "idril", "Elwing": "elwing" };
    if (!k.ref && map[k.name]) k.ref = map[k.name];
    (k.kinder || []).forEach(setze);
  };
  STAMMBAEUME.forEach(b => setze(b.wurzel));
})();

// Steckbriefe ergänzen
SEITEN.find(x => x.id === "galadriel").info["Gemahl"] = "[[celeborn]]";
SEITEN.find(x => x.id === "galadriel").info["Reich"] = "[[lothlorien]]";

// Namen in älteren Texten automatisch verlinken (nur erstes Vorkommen, nicht in bestehenden Links)
(() => {
  const namen = [["Celeborn", "celeborn"], ["Gollum", "gollum"], ["Smaug", "smaug"], ["Balrogs", "balrogs"], ["Balrog", "balrogs"],
    ["Ungoliant", "ungoliant"], ["Glaurung", "glaurung"], ["Gil-galad", "gil-galad"], ["Celebrimbor", "celebrimbor"], ["Gondolin", "gondolin"],
    ["Tuor", "tuor"], ["Idril", "idril"], ["Elwing", "elwing"], ["Húrin", "hurin"], ["Lothlórien", "lothlorien"], ["Taniquetil", "taniquetil"],
    ["Cuiviénen", "cuivienen"], ["Minas Tirith", "minas-tirith"], ["Isengard", "isengard"], ["Ents", "ents"], ["Gimli", "gimli"],
    ["Quenya", "quenya"], ["Sindarin", "sindarin"], ["Nazgûl", "nazgul"], ["Eregion", "eregion"], ["Ar-Pharazôn", "ar-pharazon"],
    ["Helms Klamm", "helms-klamm"], ["Rohan", "rohan"], ["Edith Bratt", "edith"], ["Christopher Tolkien", "christopher"], ["Inklings", "inklings"]];
  SEITEN.forEach(seite => namen.forEach(([name, id]) => {
    if (seite.id === id) return;
    const teile = seite.text.split(/(\[\[[^\]]*\]\])/);
    if (teile.some(t => t.startsWith("[[" + id))) return;
    const re = new RegExp("(^|[^\\wäöüÄÖÜéû-])" + name.replace(/[-]/g, "\\-") + "(?![\\wäöüéû])");
    for (let i = 0; i < teile.length; i++) {
      if (teile[i].startsWith("[[")) continue;
      if (re.test(teile[i])) { teile[i] = teile[i].replace(re, (m, vor) => vor + "[[" + id + "|" + name + "]]"); break; }
    }
    seite.text = teile.join("");
  }));
})();
