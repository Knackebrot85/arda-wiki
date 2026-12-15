// =====================================================================
// Tiere und Kreaturen mit Namen (ab Version 2.5)
// Jedes bekannte Einzelwesen bekommt eine eigene Seite. Die Arten-Seiten
// (Drachen, Adler, Pferde …) zeigen oben alle bekannten Namen als Links.
// Wird nach data-korrektur.js geladen.
// Namen nach Carroux-Übersetzung bzw. Ardapedia; wo es keinen deutschen
// Namen gibt (Film/Serie), steht der englische.
// =====================================================================

// ---------- Neue Arten-Seiten ----------
N("pferde", "tier", "Pferde und Ponys", "d", "Reit- und Lasttiere von Menschen, Elben und Hobbits.",
  "Pferde tragen in Mittelerde Boten, Krieger und Reisende. Am engsten mit ihnen verbunden sind die [[rohirrim|Rohirrim]] von [[rohan|Rohan]], die besten Reiter und Pferdezüchter. Die edelsten Pferde sind die [[mearas|Mearas]].\n\n" +
  "[[hobbits|Hobbits]] und [[zwerge|Zwerge]] reiten meist Ponys, weil sie kleiner sind. Die [[nazgul|Nazgûl]] reiten schwarze Pferde, die in [[mordor|Mordor]] gezüchtet wurden.",
  { "Volk": "Tierart", "Edelste Rasse": "[[mearas|Mearas]]", "Berühmte Reiter": "[[rohirrim|Rohirrim]]" }, "Horses");
N("hunde", "tier", "Hunde", "e", "Treue Begleiter – von Huan bis zu Bauer Maggots Wachhunden.",
  "Der berühmteste Hund ist [[huan|Huan]], der Jagdhund des Vala [[orome|Oromë]]. Im [[auenland|Auenland]] hält [[maggot|Bauer Maggot]] drei grosse, wolfsähnliche Wachhunde.",
  { "Volk": "Tierart", "Berühmtester": "[[huan|Huan]]" }, "Dogs");
N("raben", "tier", "Raben vom Erebor", "d", "Kluge, sprechende Raben am Einsamen Berg.",
  "Die grossen Raben vom [[erebor|Erebor]] leben sehr lange und sprechen die Sprache der Menschen und Zwerge. Sie waren Freunde von Thrórs Volk und bringen [[thorin|Thorin]] wichtige Nachrichten. Die gewöhnlichen Krähen, die [[krebain|Crebain]], sind dagegen Spione des Bösen.",
  { "Volk": "Tierart", "Ort": "[[erebor|Erebor]]", "Fähigkeiten": "Sprache, langes Leben, Botendienste" }, "Ravens of Erebor");

// ---------- Drachen ----------
N("scatha", "tier", "Scatha der Wurm", "d", "Kaltdrache aus den Grauen Bergen.",
  "Scatha ist ein grosser Drache in den [[graue-berge|Grauen Bergen]] im Norden. Er hortet einen riesigen Schatz, den er den [[zwerge|Zwergen]] geraubt hat.\n\n" +
  "Fram, ein Held der Éothéod (der Vorfahren der [[rohirrim|Rohirrim]]), tötet ihn. Die Zwerge verlangen den Schatz zurück. Fram schickt ihnen nur die Zähne des Drachen als Halskette – das führt zu Streit, und Fram soll später von Zwergen getötet worden sein.",
  { "Volk": "[[drachen|Drache]] (Kaltdrache)", "Ort": "[[graue-berge|Graue Berge]]", "Getötet von": "Fram, Fürst der Éothéod", "Quelle": "Der Herr der Ringe, Anhang A" }, "Scatha");
N("chrysophylax", "tier", "Chrysophylax Dives", "", "Der reiche, eitle Drache aus «Bauer Giles von Ham».",
  "Chrysophylax kommt nicht aus Mittelerde, sondern aus Tolkiens Märchen [[bauer-giles|Bauer Giles von Ham]]. Er ist schlau, gierig und ein Feigling.\n\n" +
  "Bauer Giles stellt ihn mit dem Zauberschwert Caudimordax («Schwanzbeisser»). Chrysophylax muss einen Teil seines Schatzes herausgeben und hilft Giles am Ende sogar, ein eigenes kleines Reich zu gründen.",
  { "Volk": "[[drachen|Drache]] (aus einer anderen Geschichte)", "Buch": "[[bauer-giles|Bauer Giles von Ham]]", "Gegner": "Bauer Giles" }, "Chrysophylax Dives");

// ---------- Adler ----------
N("thorondor", "tier", "Thorondor", "e", "König der Adler im Ersten Zeitalter.",
  "Thorondor ist der grösste aller Adler; seine Flügel spannen dreissig Klafter. Er dient [[manwe|Manwë]] und wohnt in den Bergen um [[gondolin|Gondolin]], das er bewacht.\n\n" +
  "Er hilft [[fingon|Fingon]], [[maedhros|Maedhros]] vom Thangorodrim zu retten. Nach dem Zweikampf von [[fingolfin|Fingolfin]] mit [[melkor|Morgoth]] zerkratzt er Morgoth das Gesicht und trägt Fingolfins Leichnam fort. Er rettet [[beren|Beren]] und [[luthien|Lúthien]] vor [[angband|Angband]] und kämpft im [[krieg-des-zorns|Krieg des Zorns]] an der Seite von [[earendil|Earendil]].",
  { "Volk": "[[adler|Adler]]", "Herr": "[[manwe|Manwë]]", "Nachkommen": "[[gwaihir|Gwaihir]], [[landroval|Landroval]]", "Fähigkeiten": "grösster aller Adler, Sprache" }, "Thorondor");
N("landroval", "tier", "Landroval", "d", "Bruder von Gwaihir, einer der grössten Adler des Nordens.",
  "Landroval und sein Bruder [[gwaihir|Gwaihir]] sind die mächtigsten Nachkommen des alten [[thorondor|Thorondor]]. In der Schlacht vor dem Schwarzen Tor greifen sie mit den Adlern die [[nazgul|Nazgûl]] an. Danach fliegen sie mit Meneldor zum [[schicksalsberg|Schicksalsberg]] und retten [[frodo|Frodo]] und [[sam|Sam]].",
  { "Volk": "[[adler|Adler]]", "Bruder": "[[gwaihir|Gwaihir]]", "Vorfahr": "[[thorondor|Thorondor]]" }, "Landroval");
N("meneldor", "tier", "Meneldor", "d", "Junger, schneller Adler.",
  "Meneldor ist «jung und schnell». Zusammen mit [[gwaihir|Gwaihir]] und [[landroval|Landroval]] fliegt er zum [[schicksalsberg|Schicksalsberg]] und hilft, [[frodo|Frodo]] und [[sam|Sam]] aus Feuer und Asche zu retten.",
  { "Volk": "[[adler|Adler]]", "Bekannt für": "Rettung vom Schicksalsberg" }, "Meneldor");

// ---------- Wölfe und Hunde ----------
N("draugluin", "tier", "Draugluin", "e", "Stammvater der Werwölfe.",
  "Draugluin ist der erste und älteste [[werwoelfe|Werwolf]]. Er lebt bei [[sauron|Sauron]] auf der Werwolfinsel Tol-in-Gaurhoth. Als [[luthien|Lúthien]] und [[huan|Huan]] dorthin kommen, tötet Huan ihn. Sterbend schleppt er sich zu Sauron und verrät ihm, dass Huan da ist.\n\n" +
  "Später zieht sich [[beren|Beren]] Draugluins Fell über, um unerkannt bis vor das Tor von [[angband|Angband]] zu kommen. Lúthien verkleidet sich dabei als [[vampire|Thuringwethil]].",
  { "Volk": "[[werwoelfe|Werwolf]]", "Herr": "[[sauron|Sauron]]", "Getötet von": "[[huan|Huan]]" }, "Draugluin");
N("garm", "tier", "Garm", "", "Der prahlerische Hund von Bauer Giles.",
  "Garm gehört [[bauer-giles|Bauer Giles von Ham]]. Er kann sprechen, ist aber eitel und feige. Er entdeckt zuerst den Riesen und später den Drachen [[chrysophylax|Chrysophylax]] und rennt jedes Mal heulend nach Hause.",
  { "Volk": "[[hunde|Hund]] (aus einer anderen Geschichte)", "Besitzer": "Bauer Giles", "Buch": "[[bauer-giles|Bauer Giles von Ham]]" }, "Garm");
N("maggots-hunde", "tier", "Greif, Fang und Wolf", "d", "Die drei Wachhunde von Bauer Maggot.",
  "[[maggot|Bauer Maggot]] hält drei riesige, wolfsähnliche Hunde. Als Junge hat [[frodo|Frodo]] bei Maggot Pilze gestohlen und wurde von ihnen verjagt – seither fürchtet er sie.\n\n" +
  "Im Jahr 3018 begegnen Frodo, [[sam|Sam]] und [[pippin|Pippin]] den Hunden wieder. Diesmal ist Maggot freundlich und die Hunde müssen brav sein.",
  { "Volk": "[[hunde|Hunde]]", "Besitzer": "[[maggot|Bauer Maggot]]", "Namen": "Greif (Grip), Fang, Wolf" }, "Grip");

// ---------- Pferde der Ältesten Tage ----------
N("nahar", "tier", "Nahar", "v", "Das weisse Pferd des Vala Oromë.",
  "Nahar ist das Pferd von [[orome|Oromë]], dem grossen Jäger der [[valar|Valar]]. Es leuchtet weiss in der Sonne und silbern in der Nacht. Auf Nahar reitet Oromë nach Mittelerde und findet dort am See Cuiviénen die erwachten [[elben|Elben]].",
  { "Volk": "[[pferde|Pferd]] der Valar", "Reiter": "[[orome|Oromë]]" }, "Nahar");
N("rochallor", "tier", "Rochallor", "e", "Das grosse Pferd von Fingolfin.",
  "Nach der Schlacht des Jähen Feuers reitet [[fingolfin|Fingolfin]] auf Rochallor ganz allein zum Tor von [[angband|Angband]] und fordert [[melkor|Morgoth]] zum Zweikampf heraus.",
  { "Volk": "[[pferde|Pferd]]", "Reiter": "[[fingolfin|Fingolfin]]" }, "Rochallor");
N("arroch", "tier", "Arroch", "e", "Das Pferd von Húrin.",
  "Arroch ist das Pferd von [[hurin|Húrin]], dem Vater von [[turin|Túrin]]. Es wird in den Erzählungen über Húrins Kinder erwähnt («Nachrichten aus Mittelerde», «Die Kinder Húrins»).",
  { "Volk": "[[pferde|Pferd]]", "Reiter": "[[hurin|Húrin]]" }, "Arroch");

// ---------- Pferde Rohans ----------
N("felarof", "tier", "Felaróf", "d", "Eorls Pferd, Stammvater der Mearas.",
  "Felaróf wird als wildes Fohlen von Léod gefangen, dem Vater von Eorl dem Jungen. Er wirft Léod ab, der dabei stirbt. Eorl zähmt ihn danach; Felaróf lässt nur Eorl reiten, versteht die Sprache der Menschen und lebt so lange wie ein Mensch.\n\n" +
  "Auf Felaróf reitet Eorl 2510 DZ in die Schlacht auf dem Feld von Celebrant und rettet [[gondor|Gondor]]. Daraus entsteht das Reich [[rohan|Rohan]]. Felaróf wird mit Eorl im selben Grabhügel bestattet.",
  { "Volk": "[[mearas|Mearas-Pferd]] (der erste)", "Reiter": "Eorl der Junge", "Nachkommen": "alle [[mearas|Mearas]], auch [[schattenfell|Schattenfell]]" }, "Felaróf");
N("schneemaehne", "tier", "Schneemähne", "d", "König Théodens weisses Pferd.",
  "Schneemähne ist das Pferd von [[theoden|Théoden]], Sohn des Pferdes Lightfoot. In der [[pelennor|Schlacht auf den Pelennor-Feldern]] trifft ihn ein Pfeil; er stürzt und begräbt den König unter sich.\n\n" +
  "Die Rohirrim begraben ihn an Ort und Stelle. Auf seinen Grabhügel schreiben sie einen Vers: Er war ein treuer Diener, wurde aber seinem Herrn zum Verderben – das schnelle Fohlen von Lightfoot.",
  { "Volk": "[[pferde|Pferd]] aus [[rohan|Rohan]]", "Reiter": "[[theoden|Théoden]]", "Vater": "Lightfoot", "Tod": "Pelennor, 3019 DZ" }, "Snowmane");
N("feuerfuss", "tier", "Feuerfuss", "d", "Éomers Pferd.",
  "Feuerfuss (englisch Firefoot) ist das Streitross von [[eomer|Éomer]]. Auf ihm reitet Éomer in die Schlachten von [[helms-klamm|Helms Klamm]] und auf den [[pelennor|Pelennor-Feldern]].",
  { "Volk": "[[pferde|Pferd]] aus [[rohan|Rohan]]", "Reiter": "[[eomer|Éomer]]" }, "Firefoot");
N("hasufel", "tier", "Hasufel", "d", "Das Pferd, das Éomer Aragorn leiht.",
  "Als [[aragorn|Aragorn]], [[legolas|Legolas]] und [[gimli|Gimli]] den Reitern von [[rohan|Rohan]] begegnen, leiht [[eomer|Éomer]] ihnen zwei Pferde, deren Reiter im Kampf gegen die Orks gefallen sind. Aragorn bekommt den grossen grauen Hasufel und reitet ihn bis nach [[helms-klamm|Helms Klamm]].",
  { "Volk": "[[pferde|Pferd]] aus [[rohan|Rohan]]", "Reiter": "[[aragorn|Aragorn]]" }, "Hasufel");
N("arod", "tier", "Arod", "d", "Das Pferd von Legolas und Gimli.",
  "Arod ist ein feuriges, helles Pferd aus [[rohan|Rohan]]. [[legolas|Legolas]] reitet es ohne Sattel und Zaum, [[gimli|Gimli]] sitzt hinter ihm. Mit Arod reiten die beiden später auch über die Pfade der Toten.",
  { "Volk": "[[pferde|Pferd]] aus [[rohan|Rohan]]", "Reiter": "[[legolas|Legolas]] und [[gimli|Gimli]]" }, "Arod");
N("windfola", "tier", "Windfola", "d", "Das Pferd, auf dem Éowyn und Merry in die Schlacht reiten.",
  "Verkleidet als «Dernhelm» reitet [[eowyn|Éowyn]] auf Windfola nach [[gondor|Gondor]]. [[merry|Merry]] sitzt vor ihr im Sattel. So kommen beide auf die [[pelennor|Pelennor-Felder]], wo sie den [[hexenkoenig|Hexenkönig]] besiegen.",
  { "Volk": "[[pferde|Pferd]] aus [[rohan|Rohan]]", "Reiter": "[[eowyn|Éowyn]] und [[merry|Merry]]" }, "Windfola");
N("stybba", "tier", "Stybba", "d", "Merrys Pony aus Rohan.",
  "[[theoden|Théoden]] schenkt [[merry|Merry]] das kleine, kräftige Pony Stybba, als Merry in seinen Dienst tritt. Darauf reitet Merry mit dem König nach [[dunharg|Dunharg]].",
  { "Volk": "[[pferde|Pony]] aus [[rohan|Rohan]]", "Reiter": "[[merry|Merry]]", "Geschenk von": "[[theoden|Théoden]]" }, "Stybba");

// ---------- Weitere Pferde ----------
N("roheryn", "tier", "Roheryn", "d", "Aragorns eigenes Pferd.",
  "Die Grauen Waldläufer, die [[dunedain|Dúnedain]] des Nordens, bringen [[aragorn|Aragorn]] sein Pferd Roheryn nach [[rohan|Rohan]]. Darauf reitet er über die Pfade der Toten und weiter nach [[gondor|Gondor]].\n\n" +
  "Der Name bedeutet wohl «Pferd der Herrin» – vielleicht ein Hinweis, dass es ein Geschenk von [[arwen|Arwen]] war.",
  { "Volk": "[[pferde|Pferd]]", "Reiter": "[[aragorn|Aragorn]]" }, "Roheryn");
N("asfaloth", "tier", "Asfaloth", "d", "Glorfindels weisses Elbenpferd.",
  "Asfaloth ist ein schnelles weisses Pferd mit Glöckchen am Zaumzeug. [[glorfindel|Glorfindel]] setzt den verwundeten [[frodo|Frodo]] darauf. Asfaloth trägt ihn vor den [[nazgul|Nazgûl]] davon über die Furt nach [[bruchtal|Bruchtal]]; dann reisst die Flut die Ringgeister mit.\n\n" +
  "Im Film reitet [[arwen|Arwen]] Asfaloth und bringt Frodo selbst über die Furt.",
  { "Volk": "[[pferde|Pferd]] der [[elben|Elben]]", "Reiter": "[[glorfindel|Glorfindel]] (Buch), [[arwen|Arwen]] (Film)" }, "Asfaloth");
N("dickes-plumpel", "tier", "Dickes Plumpel", "d", "Tom Bombadils Pony.",
  "Dickes Plumpel (englisch Fatty Lumpkin) ist das Pony von [[bombadil|Tom Bombadil]]. Tom sieht es als Freund und reitet es nur selten. Nach dem Abenteuer bei den Hügelgräbern holt er damit die entlaufenen Ponys der Hobbits zurück und gibt ihnen eigene Namen (englisch Sharp-ears, Wise-nose, Swish-tail, Bumpkin und White-socks).",
  { "Volk": "[[pferde|Pony]]", "Besitzer": "[[bombadil|Tom Bombadil]]" }, "Fatty Lumpkin");

// ---------- Raben ----------
N("carc", "tier", "Carc", "d", "Alter Rabe vom Erebor, Vater von Roäc.",
  "Carc war ein Freund von Thrór, dem Zwergenkönig unter dem Berg. Er wurde sehr alt. Zur Zeit von [[der-hobbit|Der Hobbit]] ist er schon tot; sein Sohn [[roac|Roäc]] erinnert [[thorin|Thorin]] an ihn.",
  { "Volk": "[[raben|Rabe]] vom [[erebor|Erebor]]", "Sohn": "[[roac|Roäc]]" }, "Carc");
N("roac", "tier", "Roäc", "d", "Häuptling der Raben vom Erebor.",
  "Roäc, Sohn von [[carc|Carc]], ist 153 Jahre alt und fast kahl. Er bringt [[thorin|Thorin]] die Nachricht, dass [[smaug|Smaug]] tot ist und viele Heere zum Berg ziehen. Er rät zum Frieden mit [[bard|Bard]] – doch Thorin hört nicht auf ihn. Roäc schickt Boten zu [[dain|Dáin]] in die Eisenberge.",
  { "Volk": "[[raben|Rabe]] vom [[erebor|Erebor]]", "Vater": "[[carc|Carc]]", "Alter": "153 Jahre (2941 DZ)" }, "Roäc");

// ---------- Trolle ----------
N("bert", "tier", "Bert", "d", "Einer der drei Steintrolle aus «Der Hobbit».",
  "Bert, [[tom-troll|Tom]] und [[bill-huggins|Bill Huggins]] sind drei Trollbrüder, die bei den Trollhöhen Ponys und Menschen fressen. Sie fangen [[bilbo|Bilbo]] und die Zwerge. [[gandalf|Gandalf]] ahmt ihre Stimmen nach, bis sie sich streiten und die Sonne aufgeht – da werden sie zu Stein.\n\n" +
  "In ihrer Höhle finden die Gefährten die Schwerter [[glamdring|Glamdring]] und Orcrist und den Dolch [[stich|Stich]]. Im «Herrn der Ringe» rasten Frodo und seine Freunde bei den steinernen Trollen.",
  { "Volk": "[[trolle|Steintroll]]", "Brüder": "[[tom-troll|Tom]], [[bill-huggins|Bill Huggins]]", "Ende": "zu Stein geworden, 2941 DZ" }, "Bert");
N("tom-troll", "tier", "Tom (Troll)", "d", "Einer der drei Steintrolle aus «Der Hobbit».",
  "Tom ist der Troll, der am liebsten gleich alles am Spiess braten will. Zusammen mit [[bert|Bert]] und [[bill-huggins|Bill Huggins]] wird er im Morgengrauen zu Stein, weil [[gandalf|Gandalf]] sie in einen langen Streit verwickelt.",
  { "Volk": "[[trolle|Steintroll]]", "Brüder": "[[bert|Bert]], [[bill-huggins|Bill Huggins]]" }, "Tom (troll)");
N("bill-huggins", "tier", "Bill Huggins", "d", "Der Troll, dem Bilbo den Geldbeutel stehlen will.",
  "[[bilbo|Bilbo]] versucht als «Meisterdieb», Bill Huggins den Geldbeutel aus der Tasche zu ziehen. Der sprechende Beutel verrät ihn. Im Film heisst der Troll William. Er wird mit [[bert|Bert]] und [[tom-troll|Tom]] zu Stein.",
  { "Volk": "[[trolle|Steintroll]]", "Brüder": "[[bert|Bert]], [[tom-troll|Tom]]", "Film-Name": "William" }, "William");
// ---------- Ents ----------
N("fimbrethil", "person", "Fimbrethil", "z", "Die verlorene Entfrau, die Baumbart liebte.",
  "Fimbrethil (englisch Wandlimb, deutsch auch Schlankbuche) ist eine Entfrau. [[baumbart|Baumbart]] liebte sie. Die Entfrauen zogen in die Gärten östlich des Anduin, die im [[zweites-zeitalter|Zweiten Zeitalter]] verwüstet wurden. Seitdem sind sie verschwunden, und Baumbart sucht sie bis heute.",
  { "Volk": "[[ents|Ent]] (Entfrau)", "Geliebter": "[[baumbart|Baumbart]]" }, "Fimbrethil");
N("lockenblatt", "person", "Lockenblatt (Finglas)", "d", "Ein Ent, der fast zum Baum geworden ist.",
  "Lockenblatt ist einer der drei ältesten [[ents|Ents]] neben [[baumbart|Baumbart]] und [[borkenhaut|Borkenhaut]]. Er ist schläfrig und «baumisch» geworden: Den ganzen Sommer steht er halb schlafend auf einer Wiese, mit Blättern als Haar.",
  { "Volk": "[[ents|Ent]]", "Englisch": "Leaflock" }, "Finglas");
N("borkenhaut", "person", "Borkenhaut (Fladrif)", "d", "Ein alter Ent, den Sarumans Orks verwundet haben.",
  "Borkenhaut lebte an den Hängen westlich von [[isengard|Isengart]]. [[saruman|Sarumans]] Orks fällten seine Bäume und verletzten ihn. Seither lebt er zurückgezogen hoch oben in den Birkenwäldern und will nicht mehr herunterkommen.",
  { "Volk": "[[ents|Ent]]", "Englisch": "Skinbark" }, "Fladrif");
N("buchenbein", "person", "Buchenbein", "d", "Ent, der beim Angriff auf Isengart verbrannte.",
  "Buchenbein zieht mit den [[ents|Ents]] gegen [[isengard|Isengart]]. Er kommt Sarumans Feuern zu nahe und verbrennt – einer der wenigen Ents, die in diesem Kampf sterben.",
  { "Volk": "[[ents|Ent]]", "Englisch": "Beechbone", "Tod": "Isengart, 3019 DZ" }, "Beechbone");
N("snaggleroot", "person", "Snaggleroot und Winterbloom (Serie)", "z", "Ein Ent-Paar aus «Die Ringe der Macht».",
  "Snaggleroot und Winterbloom sind ein [[ents|Ent]]-Paar aus der zweiten Staffel der Serie (englische Stimmen: Jim Broadbent und Olivia Williams). Sie hüten ihren Wald und gehen gegen alle vor, die ihm schaden.",
  { "Volk": "[[ents|Ents]]", "Herkunft": NUR_SERIE }, "Snaggleroot");

// ---------- Balrog, Katzenfürst, Film ----------
N("durins-fluch", "wesen", "Durins Fluch (Balrog von Moria)", "d", "Der Balrog, der Moria verwüstete und gegen Gandalf kämpfte.",
  "Der Balrog überlebt den Untergang [[angband|Angbands]] und versteckt sich tief unter dem Nebelgebirge. Im Jahr 1980 DZ graben die Zwerge von [[moria|Moria]] auf der Suche nach [[mithril|Mithril]] zu tief und wecken ihn. Er tötet König Durin VI. und dessen Sohn Náin. Die Zwerge fliehen; seitdem heisst er «Durins Fluch».\n\n" +
  "3019 DZ stellt sich [[gandalf|Gandalf]] ihm auf der Brücke von Khazad-dûm: «Du kannst nicht vorbei!» Beide stürzen in die Tiefe. Gandalf verfolgt ihn bis auf den Gipfel des Zirakzigil und besiegt ihn dort nach zehn Tagen Kampf.",
  { "Volk": "[[balrogs|Balrog]] ([[maiar|Maia]])", "Ort": "[[moria|Moria]]", "Getötet von": "[[gandalf|Gandalf]]", "Erweckt": "1980 DZ" }, "Durin's Bane");
N("tevildo", "tier", "Tevildo, Fürst der Katzen", "e", "Riesenkater aus einer frühen Fassung der Beren-Sage.",
  "Tevildo kommt in Tolkiens früher Fassung der Geschichte von [[beren|Beren]] und [[luthien|Lúthien]] vor («Das Buch der Verschollenen Geschichten»). Er ist ein böser, riesiger Kater im Dienst [[melkor|Melkors]]. [[huan|Huan]] besiegt ihn und nimmt ihm sein goldenes Halsband ab.\n\n" +
  "In späteren Fassungen ersetzt Tolkien ihn durch [[sauron|Sauron]] und seine [[werwoelfe|Werwölfe]].",
  { "Volk": "Katze (frühe Fassung)", "Herr": "[[melkor|Melkor]]", "Besiegt von": "[[huan|Huan]]" }, "Tevildo");
N("sebastian", "tier", "Sebastian (Film)", "d", "Radagasts kranker Igel aus dem Hobbit-Film.",
  "Im Film «Der Hobbit – Eine unerwartete Reise» wird der kleine Igel Sebastian krank, weil dunkle Zauberei aus Dol Guldur den Wald vergiftet. [[radagast|Radagast]] heilt ihn. Radagast fährt in einem Schlitten, den die schnellen Rhosgobel-Kaninchen ziehen.",
  { "Volk": "Igel", "Freund": "[[radagast|Radagast]]", "Herkunft": NUR_FILM_HOB });

// ---------- Bekannte Seiten als Kreaturen einordnen und «Volk» ergänzen ----------
(() => {
  const setze = (id, volk, art) => {
    const s = SEITEN.find(x => x.id === id); if (!s) return;
    if (art) s.art = art;
    const { Volk, ...rest } = s.info || {};
    s.info = { Volk: volk, ...rest };
  };
  setze("glaurung", "[[drachen|Drache]] (Vater der Drachen)", "tier");
  setze("smaug", "[[drachen|Drache]] (Feuerdrache)", "tier");
  setze("ancalagon", "[[drachen|Drache]] (geflügelter Feuerdrache)");
  setze("kankra", "[[spinnen|Riesenspinne]]", "tier");
  setze("carcharoth", "[[werwoelfe|Wolf]] (grösster aller Wölfe)");
  setze("huan", "[[hunde|Hund]] aus [[valinor|Valinor]]");
  setze("bill-pony", "[[pferde|Pony]]");
  setze("vampire", "Riesenfledermaus (Vampir)");
})();

// ---------- Arten-Seiten: alle bekannten Namen anzeigen ----------
// Je Art: Liste der Einzelwesen. Ergibt einen kurzen Satz im Text und
// einen «+»-Abschnitt «Bekannte mit Namen» mit je einer Zeile pro Wesen.
const MIT_NAMEN = {
  drachen: ["glaurung", "ancalagon", "scatha", "smaug", "chrysophylax"],
  adler: ["thorondor", "gwaihir", "landroval", "meneldor"],
  werwoelfe: ["draugluin", "carcharoth"],
  hunde: ["huan", "maggots-hunde", "garm"],
  spinnen: ["ungoliant", "kankra"],
  mearas: ["felarof", "schattenfell"],
  pferde: ["nahar", "rochallor", "arroch", "felarof", "schattenfell", "schneemaehne", "feuerfuss", "hasufel", "arod", "windfola", "roheryn", "asfaloth", "stybba", "bill-pony", "dickes-plumpel", "brego-pferd"],
  raben: ["carc", "roac"],
  trolle: ["bert", "tom-troll", "bill-huggins", "damrod-troll"],
  ents: ["baumbart", "flinkbaum", "lockenblatt", "borkenhaut", "buchenbein", "fimbrethil", "snaggleroot"],
  balrogs: ["gothmog", "durins-fluch"],
  huorns: ["weidenmann"],
  warge: [], fellbestien: [], mumakil: [], krebain: [], grabunholde: []
};
// Arten ohne bekannte Namen: ehrlich sagen
const OHNE_NAMEN = {
  warge: "In den Büchern trägt kein Warg einen Namen. Im Hobbit-Film reitet [[azog|Azog]] einen weissen Warg, der ebenfalls namenlos bleibt.",
  fellbestien: "Keines dieser Flugwesen hat einen Namen – auch nicht das Tier des [[hexenkoenig|Hexenkönigs]].",
  mumakil: "Kein Olifant hat bei Tolkien einen Namen.",
  krebain: "Einzelne Crebain haben keine Namen.",
  grabunholde: "Kein Grabunhold wird mit Namen genannt."
};
(() => {
  const nach = Object.fromEntries(SEITEN.map(s => [s.id, s]));
  for (const [art, ids] of Object.entries(MIT_NAMEN)) {
    const s = nach[art]; if (!s) continue;
    const da = ids.filter(id => nach[id]);
    let zeilen, satz;
    if (da.length) {
      satz = "**Mit Namen bekannt:** " + da.map(id => `[[${id}|${nach[id].titel}]]`).join(", ") + ".";
      zeilen = da.map(id => `**[[${id}|${nach[id].titel}]]** – ${nach[id].kurz}`).join("\n");
      // Steckbrief: alte «Bekannte»-Felder durch die vollständige Liste ersetzen
      const info = { ...(s.info || {}) }; delete info.Bekannte; delete info.Bekannt;
      s.info = { ...info, "Mit Namen": da.map(id => `[[${id}|${nach[id].titel.replace(/ \((Film|Serie|Troll)\)$/, "")}]]`).join(", ") };
    } else if (OHNE_NAMEN[art]) {
      satz = zeilen = OHNE_NAMEN[art];
    } else continue;
    s.text = (s.text || "") + "\n\n" + satz;
    s.teile = [{ t: "🐾 Bekannte mit Namen", x: zeilen }, ...(s.teile || [])];
  }
})();

// ---------- Tiere bei ihren Besitzern und Reitern eintragen ----------
(() => {
  const TIER_BEI = {
    gandalf: "[[schattenfell|Schattenfell]]", aragorn: "[[hasufel|Hasufel]], [[roheryn|Roheryn]]; im Film [[brego-pferd|Brego]]",
    legolas: "[[arod|Arod]]", gimli: "[[arod|Arod]] (mit Legolas)", theoden: "[[schneemaehne|Schneemähne]]", eomer: "[[feuerfuss|Feuerfuss]]",
    eowyn: "[[windfola|Windfola]]", merry: "[[stybba|Stybba]], [[windfola|Windfola]] (mit Éowyn)", glorfindel: "[[asfaloth|Asfaloth]]",
    arwen: "[[asfaloth|Asfaloth]] (nur Film)", fingolfin: "[[rochallor|Rochallor]]", hurin: "[[arroch|Arroch]]", orome: "[[nahar|Nahar]], der Hund [[huan|Huan]]",
    sam: "[[bill-pony|Lutz (Bill das Pony)]]", bombadil: "[[dickes-plumpel|Dickes Plumpel]]", maggot: "[[maggots-hunde|Greif, Fang und Wolf]]",
    radagast: "[[sebastian|Sebastian]] (Film)", "bauer-giles": "Hund [[garm|Garm]], Drache [[chrysophylax|Chrysophylax]]", adar: "Troll [[damrod-troll|Damrod]] (Serie)",
    thorin: "Raben [[roac|Roäc]] und [[carc|Carc]]", baumbart: "geliebte Entfrau [[fimbrethil|Fimbrethil]]"
  };
  for (const [id, wert] of Object.entries(TIER_BEI)) {
    const s = SEITEN.find(x => x.id === id); if (!s) continue;
    const schl = id === "baumbart" ? "Entfrau" : id === "thorin" ? "Raben" : "Tiere";
    if (id === "baumbart") s.info = { ...(s.info || {}), [schl]: "[[fimbrethil|Fimbrethil]]" };
    else s.info = { ...(s.info || {}), [schl]: wert.replace(/^Raben /, "") };
  }
})();

// Film-Seite der drei Trolle mit den Einzelseiten verbinden
ERGAENZE("trolle-hobbit", "Jeder der drei hat eine eigene Seite: [[bert|Bert]], [[tom-troll|Tom]] und [[bill-huggins|Bill Huggins]] (im Film William).");
