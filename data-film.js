// =====================================================================
// Figuren aus Film und Serie (ab Version 2.5)
// Romans Wunsch 15.12.2026: alle bekannten Figuren aus den Hobbit- und
// Herr-der-Ringe-Filmen von Peter Jackson und aus der Serie «Die Ringe der Macht»,
// mit Volk, Eltern und Stammbaum.
// - Neue Seiten mit F(): art "person" (kommt im Buch vor) oder "film_figur" (nur Film/Serie)
// - ROLLEN: Besetzung je Film → Liste auf der Film-Seite + «Gespielt von» im Steckbrief
// - FAM_FILM: Eltern/Partner (wird in familie.js zu FAM dazugemischt)
// - Stammbäume: neue Familien direkt in STAMMBAEUME
// Texte sind eigene Zusammenfassungen. Keine Filmbilder auf GitHub.
// =====================================================================

// Hilfsfunktion: neue Seite mit Volk zuoberst (Volk wird hier direkt gesetzt,
// weil die VOLK-Liste in data-welt.js schon vorher angewendet wurde)
function F(id, art, titel, za, volk, kurz, text, info, tg) {
  if (SEITEN.some(s => s.id === id)) return; // nie doppelt anlegen
  N(id, art, titel, za, kurz, text, Object.assign({ "Volk": volk }, info || {}), tg);
}
const NUR_FILM_HDR = "nur Film ([[film-jackson-hdr]])";
const NUR_FILM_HOB = "nur Film ([[film-jackson-hobbit]])";
const NUR_SERIE = "nur Serie ([[serie-ringe-der-macht]])";
const MENSCH = "[[menschen|Mensch]]";
const ROH = "[[menschen|Mensch]] ([[rohirrim]])";
const GON = "[[menschen|Mensch]] (Gondor)";
const SEE = "[[menschen|Mensch]] ([[seestadt|Seestadt]] / [[thal|Thal]])";
const NUM = "[[menschen|Mensch]] (Númenórer)";
const ZWERG = "[[zwerge|Zwerg]] (Durins Volk)";
const HOBBIT = "[[hobbits|Hobbit]]";
const HARFUSS = "[[harfuesse|Harfuss]] (Vorfahren der Hobbits)";
const ORK = "[[orks|Ork]]";
const WALDELB = "[[elben|Elb]] ([[waldelben]])";

// ===================== Der Herr der Ringe (Filme 2001–2003) =====================
F("theodred", "person", "Théodred", "d", ROH, "Einziger Sohn von König Théoden.",
  "Théodred ist der Thronerbe von [[rohan|Rohan]] und Zweiter Marschall der Mark. Er fällt Anfang 3019 DZ in der ersten Schlacht an den Furten des [[isen|Isen]] gegen die Truppen von [[saruman|Saruman]].\n\nIm Film «Die zwei Türme» findet [[eomer|Éomer]] ihn schwer verwundet; er stirbt in [[edoras|Edoras]]. Die Trauer von Théoden an seinem Grab («Kein Vater sollte sein Kind begraben müssen») gehört zu den bekanntesten Filmszenen.",
  { "Herkunft": "Buch und Film", "Fähigkeiten": "Reiterführer, Schwertkampf", "Tod": "Furten des Isen, 3019 DZ" }, "Théodred");
F("gamling", "person", "Gamling", "d", ROH, "Alter Hauptmann der Rohirrim in Helms Klamm.",
  "Gamling führt in [[helms-klamm|Helms Klamm]] die Männer von [[westfold|Westfold]], die den Klammwall halten. Im Buch ist er ein alter Krieger; im Film wird er zum treuen Begleiter von König [[theoden|Théoden]] und reitet auch zu den Pelennor-Feldern mit.",
  { "Herkunft": "Buch, im Film grösser", "Fähigkeiten": "erfahrener Krieger" });
F("hama", "person", "Türwart Háma", "d", ROH, "Hauptmann der Leibwache Théodens.",
  "Háma bewacht die Tür der Goldenen Halle in [[edoras|Edoras]]. Er lässt [[gandalf|Gandalf]] mit seinem Stab eintreten, weil er ihm vertraut. In [[helms-klamm|Helms Klamm]] fällt er vor dem Tor.\n\nIm Film stirbt er schon vorher: Ein Warg-Reiter tötet ihn beim Angriff auf dem Weg zur Klamm. Sein Sohn Haleth kämpft danach in der Hornburg.",
  { "Herkunft": "Buch und Film", "Aufgabe": "Türwart von Meduseld" }, "Háma (Doorward of Théoden)");
F("haleth-hama", "film_figur", "Haleth, Sohn Hámas", "d", ROH, "Junge, der in Helms Klamm kämpfen muss.",
  "Haleth ist im Film «Die zwei Türme» der Sohn des Türwarts [[hama|Háma]]. Er bekommt von [[aragorn|Aragorn]] Mut zugesprochen und ein Schwert. In der Schlacht um die Hornburg fällt er. Im Buch hat Háma keinen Sohn mit diesem Namen.",
  { "Herkunft": NUR_FILM_HDR }, "Haleth (son of Háma)");
F("morwen-rohan", "film_figur", "Morwen von Westfold", "d", ROH, "Mutter, die mit ihren Kindern nach Edoras flieht.",
  "Morwen schickt im Film «Die zwei Türme» ihre Kinder Éothain und Freda auf einem Pferd nach [[edoras|Edoras]], als Wilde Menschen ihr Dorf in [[westfold|Westfold]] überfallen. Später sieht sie ihre Kinder wieder. Nicht zu verwechseln mit [[morwen|Morwen]] aus dem Ersten Zeitalter.",
  { "Herkunft": NUR_FILM_HDR, "Kinder": "[[eothain|Éothain]], [[freda|Freda]]" }, "Morwen (film character)");
F("eothain", "film_figur", "Éothain", "d", ROH, "Sohn von Morwen, flieht nach Edoras.",
  "Éothain reitet mit seiner kleinen Schwester [[freda|Freda]] nach [[edoras|Edoras]] und warnt König [[theoden|Théoden]] vor den Überfällen in [[westfold|Westfold]]. Völlig erschöpft kommen die beiden dort an.",
  { "Herkunft": NUR_FILM_HDR });
F("freda", "film_figur", "Freda", "d", ROH, "Tochter von Morwen.",
  "Freda ist das kleine Mädchen, das mit ihrem Bruder [[eothain|Éothain]] nach [[edoras|Edoras]] reitet. [[eowyn|Éowyn]] kümmert sich dort um die beiden Kinder.",
  { "Herkunft": NUR_FILM_HDR });
F("madril", "film_figur", "Madril", "d", GON, "Waldläufer von Ithilien und rechte Hand Faramirs.",
  "Madril dient im Film [[faramir|Faramir]] als Hauptmann der Waldläufer von [[ithilien|Ithilien]]. Er meldet die Lage in [[osgiliath|Osgiliath]] und fällt dort beim Angriff der Orks; [[gothmog-ork|Gothmog]] tötet ihn mit einem Speer. Im Buch heissen Faramirs Leute Mablung und Damrod.",
  { "Herkunft": NUR_FILM_HDR });
F("damrod", "person", "Damrod", "d", GON, "Waldläufer von Ithilien.",
  "Damrod gehört zu den Waldläufern von [[ithilien|Ithilien]], die [[faramir|Faramir]] dienen. Mit Mablung bewacht er [[frodo|Frodo]] und [[sam|Sam]], als sie gefangen genommen werden, und erlebt den Angriff auf die Haradrim mit ihrem Mûmak.",
  { "Herkunft": "Buch und Film" }, "Damrod");
F("irolas", "film_figur", "Irolas", "d", GON, "Soldat Gondors in Osgiliath.",
  "Irolas ist ein Soldat von [[gondor|Gondor]], der im Film «Die Rückkehr des Königs» an der Seite von [[faramir|Faramir]] Osgiliath verteidigt. Er meldet Faramir den Vormarsch der Orks über den Fluss.",
  { "Herkunft": NUR_FILM_HDR });
F("figwit", "film_figur", "Figwit", "d", "[[elben|Elb]]", "Elb in Bruchtal, berühmt durch die Fans.",
  "Der Elb sitzt im Film «Die Gefährten» beim Rat von [[elrond|Elrond]] und hat nur wenige Sekunden Auftritt. Fans gaben ihm den Spitznamen «Figwit» (aus einem Satz von Frodo: «Frodo is great … who is that?»). In «Die Rückkehr des Königs» bekam er einen Satz, in den Hobbit-Filmen spielt derselbe Darsteller [[lindir|Lindir]].",
  { "Herkunft": NUR_FILM_HDR, "Besonderes": "Kultfigur der Fans" }, "Figwit");
F("sharku", "film_figur", "Sharku", "d", ORK, "Anführer der Warg-Reiter.",
  "Sharku führt im Film «Die zwei Türme» die Warg-Reiter, die das Volk von [[rohan|Rohan]] auf dem Weg nach [[helms-klamm|Helms Klamm]] angreifen. Nach dem Kampf liegt er sterbend am Boden. Er verrät [[gimli|Gimli]] und [[legolas|Legolas]], dass Aragorn über die Klippe gestürzt sei, und hält dabei Arwens Abendstern in der Hand.",
  { "Herkunft": NUR_FILM_HDR, "Reittier": "[[warge|Warg]]" });
F("mauhur", "person", "Mauhúr", "d", "[[uruk-hai|Uruk-hai]]", "Ork-Hauptmann, der Uglúk zu Hilfe kommt.",
  "Mauhúr führt im Buch eine Schar Orks aus [[isengard|Isengart]], die den Uruks rund um [[ugluk|Uglúk]] am Rand des Fangornwalds helfen soll. In der erweiterten Fassung des Films «Die zwei Türme» sieht man ihn, wie er den Wald angreifen will, bevor die Rohirrim kommen.",
  { "Herkunft": "Buch, im Film nur erweiterte Fassung" });
F("koenig-der-toten", "wesen", "König der Toten", "d", "[[menschen|Mensch]] (Geist, Menschen des Gebirges)", "Herr des Eidbrecher-Heeres unter dem Dwimorberg.",
  "Der König der Menschen des Gebirges schwor einst [[isildur|Isildur]] Treue, brach den Eid aber, als Isildur Hilfe brauchte. Darum verflucht: Er und sein Volk finden keine Ruhe, bis sie den Eid erfüllen.\n\n[[aragorn|Aragorn]] ruft ihn auf den [[pfade-der-toten|Pfaden der Toten]] als Isildurs Erbe. Die Toten folgen ihm nach [[pelargir|Pelargir]] und vertreiben die Korsaren. Danach entlässt Aragorn sie in den Frieden. Im Film helfen die Toten sogar auf den Pelennor-Feldern.",
  { "Herkunft": "Buch und Film", "Fähigkeiten": "Geisterheer, Furcht verbreiten", "Besonderes": "Eidbrecher" }, "King of the Dead");
F("brego-pferd", "tier", "Aragorns Pferd Brego", "d", "Pferd aus [[rohan|Rohan]]", "Théodreds Pferd, das Aragorn rettet.",
  "Im Film gehörte Brego dem gefallenen [[theodred|Théodred]]. [[aragorn|Aragorn]] beruhigt das wilde Pferd und lässt es frei. Nach Aragorns Sturz in den Fluss findet Brego ihn und trägt ihn nach [[helms-klamm|Helms Klamm]]. Im Buch heisst so nur ein früher König von Rohan.",
  { "Herkunft": NUR_FILM_HDR });
F("ted-sandigmann", "person", "Ted Sandigmann", "d", HOBBIT, "Müllerssohn aus Hobbingen, der Sam auslacht.",
  "Ted Sandigmann lacht im Gasthaus «Grüner Drache» über Sams Geschichten von Elben und wandernden Bäumen. Im Buch hilft er später den Handlangern von Saruman im [[auenland|Auenland]]. Im Film sieht man ihn im «Grünen Drachen».",
  { "Herkunft": "Buch und Film" }, "Ted Sandyman");
F("elanor", "person", "Elanor die Schöne", "4", HOBBIT, "Älteste Tochter von Sam und Rosie.",
  "Elanor wird am 25. März 3020 DZ (ein Jahr nach der Vernichtung des Rings) geboren. Ihr Name stammt von einer goldenen Blume aus [[lothlorien|Lothlórien]]. Sie wird Hofdame von Königin [[arwen|Arwen]]. Am Ende bekommt sie von Sam das Rote Buch.\n\nIm Film läuft sie Sam am Schluss entgegen, als er nach Hause kommt.",
  { "Herkunft": "Buch und Film", "Besonderes": "Hüterin des Roten Buches" }, "Elanor Gardner");
F("eldarion", "person", "Eldarion", "4", "[[menschen|Mensch]] ([[dunedain|Dúnadan]])", "Sohn von Aragorn und Arwen.",
  "Eldarion ist der einzige Sohn von König Elessar ([[aragorn|Aragorn]]) und [[arwen|Arwen]]. Er wird nach dem Tod seines Vaters König von Gondor und Arnor. Im Film sieht Arwen den Jungen in einer Vision – darum entscheidet sie sich, in Mittelerde zu bleiben.",
  { "Herkunft": "Buch, im Film als Vision" }, "Eldarion");

// ===================== Der Hobbit (Filme 2012–2014) =====================
// Die übrigen Zwerge aus Thorins Gemeinschaft (bisher nur Sammelseite)
F("dori", "person", "Dori", "d", ZWERG, "Stärkster Zwerg der Gemeinschaft, ältester Bruder.",
  "Dori gehört zu den dreizehn Zwergen von [[thorin|Thorin]]. Er gilt als stärkster der Gruppe und trägt [[bilbo|Bilbo]] im dunklen Tunnel des Nebelgebirges oft auf dem Rücken. Im Film ist er der älteste der drei Brüder Dori, Nori und Ori und kümmert sich besorgt um den jüngsten.",
  { "Herkunft": "Buch und Film", "Fähigkeiten": "grosse Kraft", "Brüder": "[[nori-zwerg|Nori]], [[ori|Ori]] (so im Film)" }, "Dori");
F("nori-zwerg", "person", "Nori (Zwerg)", "d", ZWERG, "Zwerg mit Sternfrisur, im Film ein Dieb.",
  "Nori reist mit [[thorin|Thorin]] zum [[erebor|Erebor]]. Im Buch erfährt man wenig über ihn. Im Film ist er ein listiger Kerl, der schon mit dem Gesetz Ärger hatte, und trägt die Haare zu drei Spitzen gekämmt. Nicht zu verwechseln mit [[nori-brandyfoot|Nori Brandyfuss]] aus der Serie.",
  { "Herkunft": "Buch und Film", "Brüder": "[[dori|Dori]], [[ori|Ori]] (so im Film)" }, "Nori");
F("ori", "person", "Ori", "d", ZWERG, "Junger Zwerg, Schreiber der Gemeinschaft.",
  "Ori ist im Film der jüngste der Brüder, schüchtern und zeichnet alles in sein Tagebuch. Er kämpft mit einer Steinschleuder. Später zieht er mit [[balin|Balin]] nach [[moria|Moria]]. Dort schreibt er bis zuletzt ins Buch von Mazarbul, das die Gefährten Jahrzehnte später finden.",
  { "Herkunft": "Buch und Film", "Fähigkeiten": "Schreiben, Steinschleuder (Film)", "Tod": "in Moria, um 2994 DZ" }, "Ori");
F("oin", "person", "Óin", "d", ZWERG, "Bruder von Glóin, Heiler mit Hörrohr.",
  "Óin, Sohn von Gróin, ist der ältere Bruder von [[gloin|Glóin]]. Im Buch sind die beiden für das Feuer zuständig. Im Film ist Óin schwerhörig, benutzt ein Hörrohr und versteht sich aufs Heilen. Er stirbt später in [[moria|Moria]] am Westtor, wo ihn der [[waechter-im-wasser|Wächter im Wasser]] packt.",
  { "Herkunft": "Buch und Film", "Fähigkeiten": "Feuer machen, Heilen (Film)", "Tod": "Westtor von Moria, 2994 DZ" }, "Óin");
F("bifur", "person", "Bifur", "d", ZWERG, "Zwerg mit Axtklinge im Kopf (Film).",
  "Bifur ist ein Vetter von [[bofur|Bofur]] und [[bombur|Bombur]]. Er stammt nicht aus dem Haus Durin. Im Film steckt seit einer Schlacht ein Stück einer Ork-Axt in seinem Kopf; darum spricht er nur Khuzdul (die Zwergensprache) und Zeichensprache.",
  { "Herkunft": "Buch und Film", "Besonderes": "nicht aus Durins Haus", "Verwandte": "Vetter von [[bofur|Bofur]] und [[bombur|Bombur]]" }, "Bifur");
F("bofur", "person", "Bofur", "d", ZWERG, "Fröhlicher Zwerg mit Ohrenmütze.",
  "Bofur ist der Bruder von [[bombur|Bombur]] und ein Vetter von [[bifur|Bifur]]. Im Film ist er der Spassvogel der Gruppe, freundlich zu [[bilbo|Bilbo]] und Bergarbeiter von Beruf. Er bleibt mit Kíli in der Seestadt zurück, als die anderen zum Berg ziehen.",
  { "Herkunft": "Buch und Film", "Bruder": "[[bombur|Bombur]]" }, "Bofur");
F("bain", "person", "Bain", "d", SEE, "Sohn von Bard, später König von Thal.",
  "Bain ist der Sohn von [[bard|Bard dem Bogenschützen]]. Nach seinem Vater wird er König von [[thal|Thal]]. Sein Sohn Brand fällt im [[ringkrieg|Ringkrieg]] vor dem Tor des Erebor.\n\nIm Film bringt Bain seinem Vater den letzten Schwarzen Pfeil. Bard legt den Pfeil auf die Schulter des Jungen und schiesst damit [[smaug|Smaug]] ab.",
  { "Herkunft": "Buch (Anhang) und Film", "Kinder": "Brand" }, "Bain");
F("sigrid", "film_figur", "Sigrid", "d", SEE, "Ältere Tochter von Bard.",
  "Sigrid ist im Film die ältere Tochter von [[bard|Bard]]. Sie hilft beim Verstecken der Zwerge im Haus in der [[seestadt|Seestadt]] und kämpft mutig gegen die Orks, die Kíli suchen. Im Buch hat Bard keine Töchter.",
  { "Herkunft": NUR_FILM_HOB });
F("tilda", "film_figur", "Tilda", "d", SEE, "Jüngste Tochter von Bard.",
  "Tilda ist das jüngste Kind von [[bard|Bard]]. Sie zählt beim Abendessen die Zwerge und fragt, ob sie Glück bringen. In der Schlacht der Fünf Heere sucht Bard verzweifelt nach ihr in den Ruinen von [[thal|Thal]].",
  { "Herkunft": NUR_FILM_HOB });
F("girion", "person", "Girion", "d", SEE, "Letzter Herr von Thal vor Smaug.",
  "Girion herrscht in [[thal|Thal]], als der Drache [[smaug|Smaug]] 2770 DZ den [[erebor|Erebor]] überfällt. Er stirbt beim Angriff. [[bard|Bard]] ist sein Nachfahre. Im Film versucht Girion, Smaug mit der grossen Windlanze und Schwarzen Pfeilen zu treffen – einer löst eine Schuppe.",
  { "Herkunft": "Buch und Film" }, "Girion");
F("meister-seestadt", "person", "Meister der Seestadt", "d", SEE, "Gieriger Bürgermeister von Esgaroth.",
  "Der Meister regiert die [[seestadt|Seestadt]] und denkt vor allem an Gold. Im Buch flieht er nach Smaugs Tod mit dem Gold, das Bard ihm anvertraut, und stirbt allein in der Wildnis. Im Film flieht er mit einem Boot voller Schätze und wird von [[smaug|Smaugs]] Sturz erschlagen. Sein Diener ist [[alfrid|Alfrid]].",
  { "Herkunft": "Buch und Film", "Diener": "[[alfrid|Alfrid]]" }, "Master of Lake-town");
F("braga", "film_figur", "Braga", "d", SEE, "Hauptmann der Wache der Seestadt.",
  "Braga führt im Film die Wache der [[seestadt|Seestadt]]. Er hält wie der Meister wenig vom einfachen Volk und will [[bard|Bard]] verhaften. Im Buch ist der Hauptmann namenlos.",
  { "Herkunft": NUR_FILM_HOB });
F("percy", "film_figur", "Percy", "d", SEE, "Torwächter der Seestadt, Freund von Bard.",
  "Percy bewacht im Film das Tor der [[seestadt|Seestadt]]. Er ist ein Freund von [[bard|Bard]] und hilft ihm, Gerüchte über die Rückkehr der Zwerge zu verbreiten.",
  { "Herkunft": NUR_FILM_HOB });
F("hilda-bianca", "film_figur", "Hilda Bianca", "d", SEE, "Frau aus der Seestadt.",
  "Hilda Bianca sieht als Erste, dass Bard die Zwerge in die Stadt bringt. Nach Smaugs Angriff hilft sie den Überlebenden in den Ruinen von [[thal|Thal]] und kämpft in der Schlacht der Fünf Heere mit.",
  { "Herkunft": NUR_FILM_HOB });
F("feren", "film_figur", "Feren", "d", WALDELB, "Offizier von Thranduil.",
  "Feren ist im Film einer der wichtigsten Hauptleute von [[thranduil|Thranduil]]. Er befehligt Elben in der Schlacht der Fünf Heere.",
  { "Herkunft": NUR_FILM_HOB });
F("elros-waldelb", "film_figur", "Elros (Waldelb)", "d", WALDELB, "Hüter der Schlüssel im Waldlandreich (Film).",
  "Ein Hauptmann der Wache im Palast von [[thranduil|Thranduil]], der im Film «Smaugs Einöde» die Schlüssel verwahrt. Nicht zu verwechseln mit [[elros|Elros]], dem Bruder von Elrond und ersten König von Númenor.",
  { "Herkunft": NUR_FILM_HOB });
F("galion", "person", "Galion", "d", WALDELB, "Kellermeister des Elbenkönigs.",
  "Galion ist der Kellermeister und Mundschenk von [[thranduil|Thranduil]]. Er trinkt mit dem Wachhauptmann zu viel vom starken Wein aus Dorwinion und schläft ein. So kann [[bilbo|Bilbo]] die Schlüssel stehlen und die Zwerge in Fässern befreien.",
  { "Herkunft": "Buch und Film" }, "Galion");
F("trolle-hobbit", "film_figur", "Die drei Trolle (Bert, Tom, William)", "d", "[[trolle|Steintrolle]]", "Drei Trolle, die die Zwerge braten wollen.",
  "Bert, Tom und William (William heisst mit Nachnamen Huggins) fangen [[bilbo|Bilbo]] und die Zwerge in den Trollhöhen. Sie streiten, wie man die Zwerge kochen soll. [[gandalf|Gandalf]] hält sie mit nachgeahmten Stimmen hin, bis die Sonne aufgeht und sie zu Stein werden. In ihrer Höhle finden die Gefährten Glamdring, Orkrist und [[stich|Stich]].",
  { "Herkunft": "Buch und Film", "Schwäche": "werden im Sonnenlicht zu Stein" }, "Bert, Tom, and William");
F("yazneg", "film_figur", "Yazneg", "d", ORK, "Ork-Leutnant von Azog.",
  "Yazneg führt im Film «Eine unerwartete Reise» die Jäger von [[azog|Azog]], die Thorins Gemeinschaft verfolgen. Weil er versagt, lässt Azog ihn an die Warge verfüttern.",
  { "Herkunft": NUR_FILM_HOB, "Reittier": "[[warge|Warg]]" });
F("fimbul", "film_figur", "Fimbul", "d", ORK, "Warg-Reiter in Azogs Jagdtrupp.",
  "Fimbul jagt im Film mit [[azog|Azog]] die Zwerge bis zum Rand des Düsterwalds.",
  { "Herkunft": NUR_FILM_HOB, "Reittier": "[[warge|Warg]]" });
F("narzug", "film_figur", "Narzug", "d", ORK, "Ork, der von Thranduil verhört wird.",
  "Narzug greift im Film «Smaugs Einöde» mit [[bolg|Bolg]] die Zwerge am Waldfluss an. [[legolas|Legolas]] und [[tauriel|Tauriel]] nehmen ihn gefangen. Im Verhör verrät er Pläne zum Krieg; danach tötet ihn [[thranduil|Thranduil]].",
  { "Herkunft": NUR_FILM_HOB });

// ===================== Die Ringe der Macht (Serie ab 2022) =====================
F("theo", "film_figur", "Theo", "z", "[[menschen|Mensch]] ([[suedlande|Südlande]])", "Sohn von Bronwyn.",
  "Theo findet in Staffel 1 ein zerbrochenes Schwertheft, das sich als Schlüssel von [[sauron|Sauron]] entpuppt. Er schliesst Freundschaft mit [[arondir|Arondir]]. In Staffel 2 muss er nach dem Verlust seiner Mutter [[bronwyn|Bronwyn]] erwachsen werden.",
  { "Herkunft": NUR_SERIE });
F("waldreg", "film_figur", "Waldreg", "z", "[[menschen|Mensch]] ([[suedlande|Südlande]])", "Mann aus den Südlanden, der Sauron folgt.",
  "Waldreg ist ein älterer Mann aus dem Dorf Tirharad. Er verehrt [[sauron|Sauron]] heimlich und läuft zu [[adar|Adar]] über. Theos Schwertheft hält er für ein heiliges Zeichen.",
  { "Herkunft": NUR_SERIE });
F("estrid", "film_figur", "Estrid", "z", "[[menschen|Mensch]]", "Junge Frau, die Isildur kennenlernt.",
  "Estrid lernt in Staffel 2 [[isildur|Isildur]] kennen, der nach Mittelerde verschlagen wurde, und die beiden kommen sich näher. Sie verbirgt, dass sie früher einem Volk angehörte, das Sauron diente.",
  { "Herkunft": NUR_SERIE });
F("earien", "film_figur", "Eärien", "z", NUM, "Tochter von Elendil in der Serie.",
  "Eärien ist in der Serie die Schwester von [[isildur|Isildur]] und [[anarion|Anárion]]. Sie will in die Gilde der Baumeister von [[numenor|Númenor]] aufgenommen werden. Später unterstützt sie die Seite von [[ar-pharazon|Pharazôn]]. Im Buch hat Elendil keine Tochter.",
  { "Herkunft": NUR_SERIE });
F("kemen", "film_figur", "Kemen", "z", NUM, "Sohn von Pharazôn in der Serie.",
  "Kemen ist der Sohn von [[ar-pharazon|Ar-Pharazôn]]. Er will sich bei seinem Vater beweisen, sabotiert in Staffel 1 die Schiffe nach Mittelerde und hilft in Staffel 2 seinem Vater bei dessen Machtspielen.",
  { "Herkunft": NUR_SERIE });
F("valandil-serie", "film_figur", "Valandil (Serie)", "z", NUM, "Freund von Elendil aus der Marine.",
  "Valandil ist in der Serie ein Freund und Kamerad von [[elendil|Elendil]] und ein Mentor von [[isildur|Isildur]] bei der Marine von Númenor. Im Buch heisst so Isildurs jüngster Sohn, der König von Arnor wird.",
  { "Herkunft": NUR_SERIE });
F("tar-palantir", "person", "Tar-Palantír", "z", NUM, "König von Númenor, Vater von Míriel.",
  "Tar-Palantír ist der vorletzte König von [[numenor|Númenor]]. Er bereut die Abkehr vom Westen und ehrt wieder die Elben und den Weissen Baum. Nach seinem Tod reisst [[ar-pharazon|Ar-Pharazôn]] die Macht an sich und heiratet seine Tochter [[tar-miriel|Míriel]] gegen ihren Willen. In der Serie liegt er krank im Bett und sieht den Untergang voraus.",
  { "Herkunft": "Buch und Serie" }, "Tar-Palantír");
F("durin-iii", "film_figur", "Durin III. (Serie)", "z", ZWERG, "König von Khazad-dûm in der Serie.",
  "Durin III. ist der König der Zwerge von [[moria|Khazad-dûm]]. Er misstraut den Elben und streitet oft mit seinem Sohn [[durin-iv|Durin IV.]]. In Staffel 2 erliegt er der Gier seines Zwergenrings und stirbt, als er tiefer nach [[mithril|Mithril]] graben lässt und den [[balrogs|Balrog]] weckt. Im Buch wird Durin III. nur als Träger eines Zwergenrings genannt.",
  { "Herkunft": "Name im Buch, Figur aus der Serie", "Besonderes": "erhält einen der Sieben Ringe" }, "Durin III");
F("thrain-serie", "film_figur", "Thráin (Serie)", "z", ZWERG, "Bruder von Durin IV. in Staffel 3.",
  "In Staffel 3 will Thráin, der Bruder von [[durin-iv|Durin IV.]], ihm den Thron von Khazad-dûm streitig machen. Nicht zu verwechseln mit [[thrain|Thráin II.]], dem Vater von Thorin, aus dem Dritten Zeitalter.",
  { "Herkunft": NUR_SERIE + ", Staffel 3" });
F("narvi", "person", "Narvi", "z", ZWERG, "Zwergenbaumeister, der das Westtor von Moria baute.",
  "Narvi baut mit [[celebrimbor|Celebrimbor]] das Westtor von [[moria|Moria]], das nur mit dem Wort «Freund» aufgeht. Sein Name steht auf dem Tor. In der Serie ist er ein Berater und Freund von König Durin III.",
  { "Herkunft": "Buch und Serie", "Fähigkeiten": "Baumeister" }, "Narvi");
F("poppy", "film_figur", "Poppy Stolzbecher", "z", HARFUSS, "Beste Freundin von Nori.",
  "Poppy Proudfellow ist die treue Freundin von [[nori-brandyfoot|Nori]]. Sie singt das Wanderlied der Harfüsse und reist in Staffel 2 mit Nori und dem [[fremder|Fremden]] nach Rhûn.",
  { "Herkunft": NUR_SERIE, "Englisch": "Poppy Proudfellow" }, "Poppy Proudfellow");
F("largo", "film_figur", "Largo Brandyfuss", "z", HARFUSS, "Vater von Nori.",
  "Largo ist ein Koch und Vater von [[nori-brandyfoot|Nori]]. In Staffel 1 verletzt er sich am Fuss, was für eine Harfuss-Familie gefährlich ist, weil die Wanderung niemanden zurücklässt.",
  { "Herkunft": NUR_SERIE });
F("marigold", "film_figur", "Marigold Brandyfuss", "z", HARFUSS, "Mutter von Nori.",
  "Marigold ist die Mutter von [[nori-brandyfoot|Nori]] und Dilly. Sie sorgt sich um die Familie auf der langen Wanderung der Harfüsse.",
  { "Herkunft": NUR_SERIE });
F("dilly", "film_figur", "Dilly Brandyfuss", "z", HARFUSS, "Kleine Schwester von Nori.",
  "Dilly ist die freche jüngere Schwester von [[nori-brandyfoot|Nori]].",
  { "Herkunft": NUR_SERIE });
F("sadoc", "film_figur", "Sadoc Burrows", "z", HARFUSS, "Ältester der Harfüsse.",
  "Sadoc führt die Wanderung der Harfüsse an und hütet das Buch mit ihrem Wissen über die Sterne. Er gibt Nori und Poppy seine Karte und hilft dem [[fremder|Fremden]]. Er stirbt in Staffel 1 an einer Wunde.",
  { "Herkunft": NUR_SERIE });
F("malva", "film_figur", "Malva", "z", HARFUSS, "Älteste der Harfüsse.",
  "Malva gehört zu den Ältesten der Harfuss-Gruppe und ist streng mit den Regeln des Zuges.",
  { "Herkunft": NUR_SERIE });
F("merimac", "film_figur", "Merimac", "z", "[[harfuesse|Starre]]", "Starre (Stoor) aus der Wüste von Rhûn.",
  "Merimac führt in Staffel 2 eine Gruppe von Starren, Verwandten der Harfüsse, die in der Steppe von [[rhun|Rhûn]] leben. Er hilft [[nori-brandyfoot|Nori]] und [[poppy|Poppy]] bei der Suche nach dem [[fremder|Fremden]].",
  { "Herkunft": NUR_SERIE });
F("bewohnerin", "film_figur", "Die Bewohnerin (Dweller)", "z", "[[menschen|Mensch]] ([[nazgul|Ringgeist]])", "Mystische Frau, die später ein Ringgeist ist.",
  "In Staffel 1 jagt die «Dweller» mit zwei Gefährtinnen den [[fremder|Fremden]], weil sie ihn für Sauron halten. In Staffel 2 zeigt sich, dass sie einen der Neun Ringe trägt und eine der [[nazgul|Nazgûl]] ist.",
  { "Herkunft": NUR_SERIE, "Englisch": "The Dweller" }, "The Dweller");
F("khamul", "person", "Khamûl", "z", "[[menschen|Mensch]] ([[ostlinge|Ostling]], Ringgeist)", "Der «Schatten des Ostens», zweiter der Nazgûl.",
  "Khamûl ist ein Ostling, der einen der Neun Ringe bekommt und zum [[nazgul|Ringgeist]] wird. Er ist nach dem [[hexenkoenig|Hexenkönig]] der Mächtigste. Im Ringkrieg führt er die Schwarzen Reiter im Auenland an und herrscht später in [[dol-guldur|Dol Guldur]]. Sein Name steht nur in den «Nachrichten aus Mittelerde». In Staffel 3 der Serie wird er als Mensch gezeigt.",
  { "Herkunft": "Buch (Nachrichten aus Mittelerde) und Serie Staffel 3" }, "Khamûl");
F("glug", "film_figur", "Glüg", "z", ORK, "Ork-Hauptmann in Adars Heer.",
  "Glüg ist in Staffel 2 einer der Ork-Anführer, die [[adar|Adar]] folgen.",
  { "Herkunft": NUR_SERIE });
F("marnukh", "film_figur", "Marnûkh", "z", ORK, "Ork in Staffel 3.",
  "Marnûkh ist ein Ork aus Staffel 3. Die Serie zeigt an ihm, dass auch Orks Familie und eigene Ziele haben.",
  { "Herkunft": NUR_SERIE + ", Staffel 3" });
F("damrod-troll", "film_figur", "Damrod (Bergtroll)", "z", "[[trolle|Bergtroll]]", "Riesiger Bergtroll in Staffel 2.",
  "Damrod ist ein riesiger Bergtroll in Staffel 2. Er kämpft auf der Seite von [[adar|Adar]] beim Angriff auf [[eregion|Eregion]]. Nicht zu verwechseln mit dem Waldläufer [[damrod|Damrod]] aus Ithilien.",
  { "Herkunft": NUR_SERIE });
F("mirdania", "film_figur", "Mirdania", "z", "[[elben|Elbin]] ([[noldor]])", "Schmiedin in Eregion.",
  "Mirdania ist in Staffel 2 eine Elbenschmiedin in [[eregion|Eregion]] und arbeitet in der Schmiede von [[celebrimbor|Celebrimbor]]. Sie vertraut Annatar, hinter dem sich [[sauron|Sauron]] versteckt.",
  { "Herkunft": NUR_SERIE });

// Eltern und Partner (wird in familie.js zu FAM dazugemischt)
const FAM_FILM = {
  // Rohan und Gondor
  theodred: { e: ["theoden", "Elfhild"] }, gamling: { h: "nicht überliefert" }, hama: { h: "nicht überliefert" },
  "haleth-hama": { e: ["hama", "nicht bekannt"], h2: "Figur aus dem Film" }, "morwen-rohan": { h: "nicht bekannt (Figur aus dem Film)" },
  eothain: { e: ["nicht bekannt", "morwen-rohan"] }, freda: { e: ["nicht bekannt", "morwen-rohan"] },
  madril: { h: "nicht bekannt (Figur aus dem Film)" }, damrod: { h: "nicht überliefert" }, irolas: { h: "nicht bekannt (Figur aus dem Film)" },
  figwit: { h: "nicht bekannt (Figur aus dem Film)" }, sharku: { h: "nicht bekannt (Figur aus dem Film)" }, mauhur: { h: "nicht überliefert" },
  "koenig-der-toten": { h: "nicht überliefert" }, eldarion: { e: ["aragorn", "arwen"] },
  // Hobbits
  "ted-sandigmann": { e: ["Müller Sandigmann", "nicht überliefert"] }, elanor: { e: ["sam", "rosie"] },
  // Thal und Seestadt
  bain: { e: ["bard", "nicht überliefert"] }, sigrid: { e: ["bard", "nicht bekannt"] }, tilda: { e: ["bard", "nicht bekannt"] },
  girion: { h: "nicht überliefert" }, "meister-seestadt": { h: "nicht überliefert" }, braga: { h: "nicht bekannt (Figur aus dem Film)" },
  percy: { h: "nicht bekannt (Figur aus dem Film)" }, "hilda-bianca": { h: "nicht bekannt (Figur aus dem Film)" },
  // Elben
  feren: { h: "nicht bekannt (Figur aus dem Film)" }, "elros-waldelb": { h: "nicht bekannt (Figur aus dem Film)" }, galion: { h: "nicht überliefert" },
  // Zwerge
  dori: { h: "nicht überliefert (im Film Brüder: Dori, Nori, Ori)" }, "nori-zwerg": { h: "nicht überliefert (im Film Bruder von Dori und Ori)" },
  ori: { h: "nicht überliefert (im Film Bruder von Dori und Nori)" }, oin: { e: ["Gróin", "nicht überliefert"] },
  bifur: { h: "nicht überliefert (Vetter von Bofur und Bombur)" }, bofur: { h: "nicht überliefert (Bruder von Bombur)" },
  bombur: { h: "nicht überliefert (Bruder von Bofur)" },
  // Orks, Trolle
  yazneg: { h: "nicht bekannt (Figur aus dem Film)" }, fimbul: { h: "nicht bekannt (Figur aus dem Film)" }, narzug: { h: "nicht bekannt (Figur aus dem Film)" },
  "trolle-hobbit": { h: "nicht überliefert" },
  // Serie
  theo: { e: ["nicht bekannt", "bronwyn"] }, waldreg: { h: "nicht bekannt (Figur aus der Serie)" }, estrid: { h: "nicht bekannt (Figur aus der Serie)" },
  earien: { e: ["elendil", "nicht bekannt"], h2: "Tochter nur in der Serie" }, kemen: { e: ["ar-pharazon", "nicht bekannt"], h2: "Sohn nur in der Serie" },
  "valandil-serie": { h: "nicht bekannt (Figur aus der Serie)" }, "tar-palantir": { e: ["Ar-Gimilzôr", "Inzilbêth"] },
  "tar-miriel": { e: ["tar-palantir", "nicht überliefert"], p: "ar-pharazon" }, "ar-pharazon": { e: ["Gimilkhâd", "nicht überliefert"], p: "tar-miriel" },
  "durin-iii": { h: "nicht bekannt (Figur aus der Serie)" }, "durin-iv": { e: ["durin-iii", "nicht bekannt"], p: "disa", h2: "Figur aus der Serie" },
  "thrain-serie": { e: ["durin-iii", "nicht bekannt"], h2: "Figur aus der Serie" }, narvi: { h: "nicht überliefert" },
  "nori-brandyfoot": { e: ["largo", "marigold"], h2: "Figuren aus der Serie" }, dilly: { e: ["largo", "marigold"] },
  largo: { h: "nicht bekannt (Figur aus der Serie)", p: "marigold" }, marigold: { h: "nicht bekannt (Figur aus der Serie)", p: "largo" },
  poppy: { h: "nicht bekannt (Figur aus der Serie)" }, sadoc: { h: "nicht bekannt (Figur aus der Serie)" }, malva: { h: "nicht bekannt (Figur aus der Serie)" },
  merimac: { h: "nicht bekannt (Figur aus der Serie)" }, bewohnerin: { h: "nicht bekannt (Figur aus der Serie)" }, khamul: { h: "nicht überliefert" },
  glug: { h: "nicht bekannt (Figur aus der Serie)" }, marnukh: { h: "nicht bekannt (Figur aus der Serie)" },
  "damrod-troll": { h: "nicht bekannt (Figur aus der Serie)" }, mirdania: { h: "nicht bekannt (Figur aus der Serie)" }
};

// ===================== Besetzung: wer spielt wen? =====================
// Einträge: [Seiten-id, Darsteller] – «~Name» = Figur ohne eigene Seite
const ROLLEN = {
  "film-jackson-hdr": [
    ["Die Gefährten", [["frodo", "Elijah Wood"], ["sam", "Sean Astin"], ["merry", "Dominic Monaghan"], ["pippin", "Billy Boyd"],
      ["gandalf", "Ian McKellen"], ["aragorn", "Viggo Mortensen"], ["legolas", "Orlando Bloom"], ["gimli", "John Rhys-Davies"], ["boromir", "Sean Bean"]]],
    ["Auenland und Bree", [["bilbo", "Ian Holm"], ["rosie", "Sarah McLeod"], ["hamfast", "Norman Forsey"], ["maggot", "Cameron Rhodes"],
      ["lobelia", "Elizabeth Moody"], ["~Otho Sackheim-Beutlin", "Peter Corrigan"], ["~Everard Stolzfuss", "Noel Appleby"], ["ted-sandigmann", "Brian Sergent"],
      ["elanor", "Alexandra Astin"], ["butterblume", "David Weatherley"], ["lutz-farnrich", "Martyn Sanderson"], ["bill-pony", "Pony"]]],
    ["Elben", [["elrond", "Hugo Weaving"], ["arwen", "Liv Tyler"], ["galadriel", "Cate Blanchett"], ["celeborn", "Marton Csokas"],
      ["haldir", "Craig Parker"], ["figwit", "Bret McKenzie"], ["gil-galad", "Mark Ferguson"]]],
    ["Rohan", [["theoden", "Bernard Hill"], ["eowyn", "Miranda Otto"], ["eomer", "Karl Urban"], ["theodred", "Paris Howe Strewe"],
      ["grima", "Brad Dourif"], ["gamling", "Bruce Hopkins"], ["hama", "John Leigh"], ["haleth-hama", "Calum Gittins"],
      ["morwen-rohan", "Robyn Malcolm"], ["eothain", "Sam Comery"], ["freda", "Olivia Tennet"], ["brego-pferd", "Pferd"], ["schattenfell", "Pferd"]]],
    ["Gondor und Dúnedain", [["denethor", "John Noble"], ["faramir", "David Wenham"], ["madril", "John Bach"], ["damrod", "Alistair Browning"],
      ["irolas", "Ian Hughes"], ["isildur", "Harry Sinclair"], ["elendil", "Peter McKenzie"], ["eldarion", "Sadwyn Brophy"], ["koenig-der-toten", "Paul Norell"]]],
    ["Ents, Tiere und andere Wesen", [["baumbart", "John Rhys-Davies (Stimme)"], ["gwaihir", "computeranimiert"], ["kankra", "computeranimiert"],
      ["balrogs", "computeranimiert (der Balrog von Moria)"], ["waechter-im-wasser", "computeranimiert"], ["mumakil", "computeranimiert"]]],
    ["Gollum und Sméagol", [["gollum", "Andy Serkis"], ["deagol", "Thomas Robins"]]],
    ["Feinde", [["sauron", "Sala Baker (Gestalt), Alan Howard (Stimme)"], ["saruman", "Christopher Lee"], ["hexenkoenig", "Lawrence Makoare, Brent McIntyre"],
      ["mund-saurons", "Bruce Spence"], ["lurtz", "Lawrence Makoare"], ["gothmog-ork", "Lawrence Makoare, Craig Parker (Stimme)"],
      ["ugluk", "Nathaniel Lees"], ["grishnakh", "Stephen Ure"], ["mauhur", "Robbie Magasiva"], ["shagrat-gorbag", "Peter Tait (Shagrat), Stephen Ure (Gorbag)"],
      ["sharku", "Jed Brophy"], ["nazgul", "verschiedene Darsteller"]]]
  ],
  "film-jackson-hobbit": [
    ["Thorin und Gesellschaft", [["bilbo", "Martin Freeman (jung), Ian Holm (alt)"], ["gandalf", "Ian McKellen"], ["thorin", "Richard Armitage"],
      ["balin", "Ken Stott"], ["dwalin", "Graham McTavish"], ["fili-kili", "Dean O'Gorman (Fíli), Aidan Turner (Kíli)"],
      ["dori", "Mark Hadlow"], ["nori-zwerg", "Jed Brophy"], ["ori", "Adam Brown"], ["oin", "John Callen"], ["gloin", "Peter Hambleton"],
      ["bifur", "William Kircher"], ["bofur", "James Nesbitt"], ["bombur", "Stephen Hunter"]]],
    ["Zwerge vom Erebor und den Eisenbergen", [["thror", "Jeffrey Thomas"], ["thrain", "Michael Mizrahi, Thomas Robins (jung)"], ["dain", "Billy Connolly"]]],
    ["Elben", [["elrond", "Hugo Weaving"], ["galadriel", "Cate Blanchett"], ["lindir", "Bret McKenzie"], ["thranduil", "Lee Pace"],
      ["legolas", "Orlando Bloom"], ["tauriel", "Evangeline Lilly"], ["feren", "Simon London"], ["elros-waldelb", "Robin Kerr"], ["galion", "Craig Hall"]]],
    ["Seestadt und Thal", [["bard", "Luke Evans"], ["girion", "Luke Evans"], ["bain", "John Bell"], ["sigrid", "Peggy Nesbitt"], ["tilda", "Mary Nesbitt"],
      ["meister-seestadt", "Stephen Fry"], ["alfrid", "Ryan Gage"], ["braga", "Michael Mitchinson"], ["percy", "Nick Blake"], ["hilda-bianca", "Sarah Peirse"]]],
    ["Bree und Auenland", [["frodo", "Elijah Wood"], ["lobelia", "Erin Banks"], ["~Betsy Butterblume (Schankmädchen)", "Katie Jackson"],
      ["~Bill Farnrich senior", "Dallas Barnett"], ["~Meister Worrywort (Nachbar)", "Timothy Bartlett"], ["~Fredegar Chubb (Fischhändler)", "Eric Vespe"]]],
    ["Zauberer, Beorn und Tiere", [["saruman", "Christopher Lee"], ["radagast", "Sylvester McCoy"], ["beorn", "Mikael Persbrandt"],
      ["gwaihir", "computeranimiert"], ["~Die Drossel und die Raben vom Erebor", "computeranimiert"]]],
    ["Drache und Feinde", [["smaug", "Benedict Cumberbatch (Stimme und Bewegung)"], ["sauron", "Benedict Cumberbatch (als «Nekromant»)"],
      ["gollum", "Andy Serkis"], ["azog", "Manu Bennett"], ["bolg", "Lawrence Makoare, John Tui"], ["grosser-ork", "Barry Humphries"],
      ["yazneg", "John Rawls"], ["fimbul", "Stephen Ure"], ["narzug", "Ben Mitchell"], ["~Grinnah (Bilwiss)", "Stephen Ure"],
      ["~Ragash (Ork-Bote)", "Allan Smith"], ["~Kerkermeister von Dol Guldur", "Conan Stevens"], ["~Bilwiss-Schreiber", "Kiran Shah"],
      ["trolle-hobbit", "Mark Hadlow (Bert), William Kircher (Tom), Peter Hambleton (William) – Stimmen"], ["nazgul", "Geister in Dol Guldur"]]]
  ],
  "serie-ringe-der-macht": [
    ["Elben", [["galadriel", "Morfydd Clark"], ["elrond", "Robert Aramayo"], ["gil-galad", "Benjamin Walker"], ["celebrimbor", "Charles Edwards"],
      ["cirdan", "Ben Daniels (ab Staffel 2)"], ["arondir", "Ismael Cruz Córdova"], ["finrod", "Will Fletcher"], ["mirdania", "Amelia Kenworthy"],
      ["celeborn", "Jamie Campbell Bower (Staffel 3)"]]],
    ["Númenor", [["elendil", "Lloyd Owen"], ["isildur", "Maxim Baldry"], ["anarion", "Andrew Richardson (Staffel 3)"], ["earien", "Ema Horvath"],
      ["tar-miriel", "Cynthia Addai-Robinson"], ["ar-pharazon", "Trystan Gravelle"], ["kemen", "Leon Wadham"], ["valandil-serie", "Alex Tarrant"],
      ["tar-palantir", "Anthony Crum"]]],
    ["Südlande und Menschen", [["bronwyn", "Nazanin Boniadi (Staffel 1)"], ["theo", "Tyroe Muhafidin"], ["waldreg", "Geoff Morrell"], ["estrid", "Nia Towle"]]],
    ["Zwerge von Khazad-dûm", [["durin-iv", "Owain Arthur"], ["disa", "Sophia Nomvete"], ["durin-iii", "Peter Mullan"], ["narvi", "Kevin Eldon"],
      ["thrain-serie", "Eddie Marsan (Staffel 3)"]]],
    ["Harfüsse und Starren", [["nori-brandyfoot", "Markella Kavenagh"], ["poppy", "Megan Richards"], ["largo", "Dylan Smith"], ["marigold", "Sara Zwangobani"],
      ["dilly", "Beau Cassidy"], ["sadoc", "Lenny Henry"], ["malva", "Thusitha Jayasundera"], ["merimac", ""]]],
    ["Zauberer und Rätselhafte", [["fremder", "Daniel Weyman"], ["dunkler-zauberer", "Ciarán Hinds"], ["bombadil", "Rory Kinnear"], ["bewohnerin", ""]]],
    ["Sauron und seine Diener", [["sauron", "Charlie Vickers (als Halbrand und Annatar), Jack Lowden (im Norden, Staffel 2)"], ["halbrand", "Charlie Vickers"],
      ["adar", "Joseph Mawle (Staffel 1), Sam Hazeldine (ab Staffel 2)"], ["khamul", "Zubin Varla (Staffel 3)"], ["glug", ""], ["marnukh", "Adam Young (Staffel 3)"],
      ["damrod-troll", ""], ["balrogs", "computeranimiert"]]]
  ]
};
const FILM_KURZ = { "film-jackson-hdr": "HdR-Filme", "film-jackson-hobbit": "Hobbit-Filme", "serie-ringe-der-macht": "Ringe der Macht" };

// Besetzung auf den Film-Seiten (als «+»-Abschnitte) und «Gespielt von» im Steckbrief
(() => {
  const NACH = Object.fromEntries(SEITEN.map(s => [s.id, s]));
  const gespielt = {}; // id → { Darsteller: [Filme] }
  for (const [film, gruppen] of Object.entries(ROLLEN)) {
    const fs = NACH[film]; if (!fs) continue;
    let anzahl = 0;
    const teile = gruppen.map(([titel, liste]) => {
      const zeilen = liste.map(([id, wer]) => {
        anzahl++;
        const name = id.startsWith("~") ? id.slice(1) : NACH[id] ? `[[${id}]]` : id;
        if (!id.startsWith("~") && NACH[id] && wer && !/^(Pferd|Pony|computeranimiert|verschiedene|Geister)/.test(wer)) {
          const g = gespielt[id] = gespielt[id] || {};
          (g[wer] = g[wer] || []).push(FILM_KURZ[film]);
        }
        return `• ${name}${wer ? " – " + wer : ""}`;
      });
      return { t: `🎭 ${titel}`, x: zeilen.join("\n") };
    });
    fs.text += `\n\n**Figuren:** Unten bei «🎭» findest du alle ${anzahl} bekannten Figuren, nach Gruppen. Tippe auf einen Namen, um die Seite zu öffnen. Hinter dem Strich steht, wer die Rolle spielt.`;
    fs.teile = [...teile, ...(fs.teile || [])];
    fs.info["Figuren im Wiki"] = String(anzahl);
  }
  for (const [id, g] of Object.entries(gespielt)) {
    const s = NACH[id]; s.info = s.info || {};
    // gleicher Darsteller in mehreren Filmen → nur einmal nennen
    s.info["Gespielt von"] = Object.entries(g).map(([wer, filme]) => `${wer} (${filme.join(", ")})`).join(" · ");
  }
})();

// Sammelseite der Zwerge: jetzt mit Links auf die neuen Einzelseiten
(() => {
  const s = SEITEN.find(x => x.id === "weitere-zwerge"); if (!s) return;
  s.text = "Zur Gemeinschaft von [[thorin]] gehören 13 Zwerge. Neben [[balin]], [[dwalin]], [[fili-kili|Fíli, Kíli]], [[gloin]] und [[bombur]] sind das [[dori|Dori]], [[nori-zwerg|Nori]], [[ori|Ori]], [[oin|Óin]], [[bifur|Bifur]] und [[bofur|Bofur]]. Ori und Óin sterben später mit [[balin]] in [[moria]].";
})();

// ===================== Stammbäume der neuen Familien =====================
(() => {
  const setze = (b) => { const i = STAMMBAEUME.findIndex(x => x.id === b.id); if (i >= 0) STAMMBAEUME[i] = b; else STAMMBAEUME.push(b); };
  setze({ id: "girion", gruppe: "familie", volk: "Menschen", titel: "Haus Girion: Herren und Könige von Thal", wurzel:
    { name: "Girion", ref: "girion", notiz: "Herr von Thal, starb 2770 DZ durch Smaug", kinder: [
      { luecke: true, name: "Nachfahren in der Seestadt", kinder: [
        { name: "Bard der Bogenschütze", ref: "bard", notiz: "tötete Smaug, König von Thal", kinder: [
          { name: "Bain", ref: "bain", notiz: "König von Thal", kinder: [ { name: "Brand", notiz: "fiel 3019 DZ vor dem Erebor", kinder: [ { name: "Bard II." } ] } ] },
          { name: "Sigrid", ref: "sigrid", notiz: "nur im Film" }, { name: "Tilda", ref: "tilda", notiz: "nur im Film" } ] } ] } ] } });
  setze({ id: "numenor-ende", gruppe: "familie", volk: "Menschen", titel: "Die letzten Könige von Númenor", wurzel:
    { name: "Ar-Gimilzôr", partner: "Inzilbêth", notiz: "König von Númenor", kinder: [
      { name: "Tar-Palantír", ref: "tar-palantir", notiz: "vorletzter König, ehrte wieder die Elben", kinder: [
        { name: "Míriel", ref: "tar-miriel", partner: "Ar-Pharazôn", notiz: "rechtmässige Königin" } ] },
      { name: "Gimilkhâd", kinder: [ { name: "Ar-Pharazôn", ref: "ar-pharazon", partner: "Míriel", notiz: "letzter König, riss die Macht an sich", kinder: [
        { name: "Kemen", ref: "kemen", notiz: "nur in der Serie" } ] } ] } ] } });
  setze({ id: "elendil-serie", gruppe: "familie", volk: "Menschen", titel: "Elendils Familie in der Serie", wurzel:
    { name: "Elendil", ref: "elendil", notiz: "Kapitän der Marine, Witwer (Serie)", kinder: [
      { name: "Isildur", ref: "isildur" }, { name: "Anárion", ref: "anarion", notiz: "ab Staffel 3" },
      { name: "Eärien", ref: "earien", notiz: "nur in der Serie" } ] } });
  setze({ id: "durin-serie", gruppe: "familie", volk: "Zwerge", titel: "Königshaus von Khazad-dûm (Serie)", wurzel:
    { name: "Durin III.", ref: "durin-iii", notiz: "König von Khazad-dûm", kinder: [
      { name: "Durin IV.", ref: "durin-iv", partner: "Disa", notiz: "Freund von Elrond", kinder: [ { name: "Kinder", notiz: "Namen nicht genannt" } ] },
      { name: "Thráin", ref: "thrain-serie", notiz: "Bruder, will den Thron (Staffel 3)" } ] } });
  setze({ id: "brandyfoot", gruppe: "familie", volk: "Hobbits", titel: "Familie Brandyfuss (Harfüsse, Serie)", wurzel:
    { name: "Largo Brandyfuss", ref: "largo", partner: "Marigold", kinder: [
      { name: "Nori", ref: "nori-brandyfoot", notiz: "reist mit dem Fremden" }, { name: "Dilly", ref: "dilly" } ] } });
  setze({ id: "ri-fur", gruppe: "familie", volk: "Zwerge", titel: "Verwandte in Thorins Gemeinschaft", wurzel:
    { name: "Thorins Gemeinschaft", notiz: "13 Zwerge, nicht alle aus Durins Haus", kinder: [
      { name: "Brüder (so im Film)", kinder: [ { name: "Dori", ref: "dori" }, { name: "Nori", ref: "nori-zwerg" }, { name: "Ori", ref: "ori" } ] },
      { name: "Bofur und Bombur", notiz: "Brüder", kinder: [ { name: "Bofur", ref: "bofur" }, { name: "Bombur", ref: "bombur" }, { name: "Bifur", ref: "bifur", notiz: "ihr Vetter" } ] },
      { name: "Söhne Fundins", kinder: [ { name: "Balin", ref: "balin" }, { name: "Dwalin", ref: "dwalin" } ] },
      { name: "Söhne Gróins", kinder: [ { name: "Óin", ref: "oin" }, { name: "Glóin", ref: "gloin", notiz: "Vater von Gimli" } ] },
      { name: "Thorin", ref: "thorin", notiz: "Anführer", kinder: [ { name: "Fíli und Kíli", ref: "fili-kili", notiz: "Söhne seiner Schwester Dís" } ] } ] } });
  setze({ id: "westfold-film", gruppe: "familie", volk: "Menschen", titel: "Familien aus Rohan im Film", wurzel:
    { name: "Rohan im Film", notiz: "Figuren, die es nur im Film gibt", kinder: [
      { name: "Türwart Háma", ref: "hama", kinder: [ { name: "Haleth", ref: "haleth-hama", notiz: "fiel in Helms Klamm" } ] },
      { name: "Morwen von Westfold", ref: "morwen-rohan", kinder: [ { name: "Éothain", ref: "eothain" }, { name: "Freda", ref: "freda" } ] } ] } });
})();
