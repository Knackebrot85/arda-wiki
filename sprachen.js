// =====================================================================
// Übersetzer «Sprachen von Arda» (ab Version 0.5)
// Wörter ⇄ Deutsch/Englisch, Schrift (Tengwar, Runen) hin und zurück, Aussprache.
// Wörterbuch-Zeilen: Sprache | Wort | Deutsch | Englisch | Beleg (1 = von Tolkien, ~ = aus Fan-Quellen/unsicher)
// Mehrere Bedeutungen mit «/» trennen. Sprachen: q Quenya, s Sindarin, k Khuzdul,
// b Schwarze Sprache, a Adûnaisch, r Rohirrisch, w Westron (Gemeinsprache).
// =====================================================================
const SPRACHEN = {
  de: { name: "Deutsch" }, en: { name: "Englisch" },
  q: { wer: "Hochelben, Noldor", name: "Quenya", info: "Hochelbisch, die alte Sprache der Noldor", modus: "q" },
  s: { wer: "Grauelben, alle Elben in Mittelerde", name: "Sindarin", info: "Grauelbisch, die Alltagssprache der Elben in Mittelerde", modus: "s" },
  k: { wer: "Zwerge", name: "Khuzdul", info: "Die geheime Sprache der Zwerge – nur rund 60 Wörter bekannt", modus: "q" },
  b: { wer: "Sauron, Nazgûl, Orks", name: "Schwarze Sprache", info: "Saurons Sprache und Ork-Wörter – nur wenige Dutzend Wörter bekannt", modus: "q" },
  a: { wer: "Númenórer", name: "Adûnaisch", info: "Die Sprache von Númenor – nur Bruchstücke bekannt", modus: "q" },
  r: { wer: "Rohirrim", name: "Rohirrisch", info: "Tolkien gab Rohan altenglische Wörter; echt rohirrisch sind nur wenige", modus: "q" },
  w: { wer: "Menschen und Hobbits", name: "Westron", info: "Die Gemeinsprache – Tolkien «übersetzte» sie ins Englische, echte Wörter sind selten", modus: "q" }
};
const TOLKIEN_SPR = ["q", "s", "k", "b", "a", "r", "w"];

const WB_ROH = `
s|mellon|Freund|friend|1
s|mellyn|Freunde|friends|1
s|edhel|Elb|elf|1
s|elleth|Elbin|elf-woman|1
s|ellon|Elb (Mann)|elf-man|1
s|edhellen|elbisch|elvish|1
s|adan|Mensch|man/human|1
s|edain|Menschen|men|1
s|naug|Zwerg|dwarf|1
s|perian|Halbling/Hobbit|halfling/hobbit|1
s|periannath|Halblinge/Hobbits|halflings/hobbits|1
s|orch|Ork|orc|1
s|yrch|Orks|orcs|1
s|glamhoth|Orkhorde/Lärmhorde|orc-horde/din-horde|1
s|aran|König|king|1
s|bereth|Königin|queen|1
s|hîr|Herr|lord|1
s|hiril|Herrin|lady|1
s|ada|Vater/Papa|father/dad|1
s|naneth|Mutter|mother|1
s|ion|Sohn|son|1
s|iell|Tochter|daughter|1
s|tôr|Bruder|brother|1
s|thêl|Schwester|sister|1
s|hên|Kind|child|1
s|meleth|Liebe|love|1
s|melethron|Geliebter|lover (man)|1
s|melethril|Geliebte|lover (woman)|1
s|gil|Stern/Funke|star/spark|1
s|el|Stern|star|1
s|elen|Stern|star|1
s|anor|Sonne|sun|1
s|ithil|Mond|moon|1
s|menel|Himmel|heaven/sky|1
s|galad|Licht/Glanz|light/radiance|1
s|calad|Licht|light|1
s|fuin|Dunkelheit/Finsternis|darkness/gloom|1
s|dû|Nacht/Dämmerung|night/dusk|1
s|morn|schwarz/dunkel|black/dark|1
s|gwath|Schatten|shadow|1
s|aur|Tag/Morgen|day/morning|1
s|naur|Feuer|fire|1
s|nen|Wasser|water|1
s|gaear|Meer/See|sea|1
s|aear|Meer|sea|1
s|sîr|Fluss|river|1
s|duin|Fluss/Strom|river|1
s|lond|Hafen|haven/harbour|1
s|falas|Küste/Strand|coast/beach|1
s|amon|Hügel/Berg|hill|1
s|orod|Berg|mountain|1
s|ered|Berge/Gebirge|mountains|1
s|emyn|Hügel (Mehrzahl)|hills|1
s|dol|Kopf/Kuppe|head/hill|1
s|tol|Insel|isle/island|1
s|nan|Tal|valley|1
s|imlad|Tal (tief)/Schlucht|deep valley/glen|1
s|eryn|Wald|wood/forest|1
s|taur|Wald (gross)|forest|1
s|galadh|Baum|tree|1
s|orn|Baum|tree|1
s|lass|Blatt|leaf|1
s|loth|Blume/Blüte|flower/blossom|1
s|gond|Stein|stone|1
s|sarn|Stein|stone|1
s|ost|Festung/Stadt|fortress/city|1
s|minas|Turm|tower|1
s|barad|Turm|tower|1
s|annon|Tor|gate/door|1
s|ennyn|Tore/Türen|gates/doors|1
s|ennor|Mittelerde|Middle-earth|1
s|bar|Heim/Zuhause|home|1
s|tîr|Blick/Ausblick|view/watch|1
s|nim|weiss|white|1
s|glos|schneeweiss|snow-white|1
s|mith|grau|grey|1
s|luin|blau|blue|1
s|caran|rot|red|1
s|calen|grün|green|1
s|malen|gelb|yellow|1
s|baran|braun|brown|1
s|celeb|Silber|silver|1
s|mallen|golden|golden|1
s|mîr|Juwel/Edelstein|jewel|1
s|megil|Schwert|sword|1
s|crist|Schwert/Hackmesser|sword/cleaver|1
s|sigil|Dolch|dagger|1
s|cû|Bogen|bow|1
s|pilin|Pfeil|arrow|1
s|thand|Schild|shield|1
s|ech|Speer|spear|1
s|roch|Pferd|horse|1
s|rochir|Reiter/Ritter|rider/knight|1
s|draug|Wolf|wolf|1
s|lhûg|Drache|dragon|1
s|amlug|Drache|dragon|1
s|thoron|Adler|eagle|1
s|alph|Schwan|swan|1
s|aew|Vogel|bird|1
s|gurth|Tod|death|1
s|coth|Feind|enemy|1
s|estel|Hoffnung/Vertrauen|hope/trust|1
s|amdir|Hoffnung|hope|1
s|aglar|Ruhm/Glanz|glory|1
s|gwaew|Wind|wind|1
s|ross|Regen|rain|1
s|hith|Nebel|mist|1
s|rhîw|Winter|winter|1
s|laer|Sommer|summer|1
s|ethuil|Frühling|spring|1
s|iavas|Herbst|autumn|1
s|nîr|Träne|tear|1
s|lîn|Lied/Gesang|song|~
s|glîr|Lied/Gedicht|song/poem|1
s|lam|Sprache/Zunge|tongue/language|1
s|ped|sprechen|speak|1
s|pedo|sprich|speak!|1
s|minno|tritt ein/tretet ein|enter!|1
s|tolo|komm|come!|1
s|noro|lauf/renn|run!|1
s|edro|öffne/öffne dich|open!|1
s|daro|halt/stopp|stop!/halt!|1
s|tiro|sieh/schau|look!/watch!|1
s|lasto|hör zu|listen!|1
s|avo|nicht (Befehl)|do not|1
s|drego|flieh|flee!|1
s|lacho|flamme|flame!|1
s|a|und/oh|and/O|1
s|ah|und|and|1
s|na|zu/nach/bei|to/at|1
s|o|von/aus|from/of|1
s|i|der/die/das|the|1
s|in|die (Mehrzahl)|the (plural)|1
s|an|für/zu|for/to|1
s|ammen|für uns/uns|for us/us|1
s|im|ich|I|1
s|le|dich/dir/Sie|you/thee|1
s|ni|ich (bin)|I (am)|~
s|mae|gut/wohl|well/good|1
s|govannen|getroffen|met|1
s|hannon|ich danke|I thank|1
s|aníron|ich wünsche/ich will|I desire/I want|1
s|lim|schnell|swift|1
s|tîn|Glanz/Funkeln|sparkle|1
s|mîn|eins|one|1
s|tâd|zwei|two|1
s|nêl|drei|three|1
s|canad|vier|four|1
s|leben|fünf|five|1
s|eneg|sechs|six|1
s|odog|sieben|seven|1
s|toloth|acht|eight|1
s|neder|neun|nine|1
s|pae|zehn|ten|1
q|elen|Stern|star|1
q|eleni|Sterne|stars|1
q|elda|Elb|elf|1
q|eldar|Elben|elves|1
q|quendi|Elben (alle)/Sprechende|elves/speakers|1
q|atan|Mensch|man/human|1
q|atani|Menschen|men|1
q|nauco|Zwerg|dwarf|1
q|orco|Ork|orc|1
q|lóco|Drache|dragon|1
q|aran|König|king|1
q|tári|Königin|queen|1
q|heru|Herr|lord|1
q|heri|Herrin|lady|1
q|atar|Vater|father|1
q|amil|Mutter|mother|1
q|yondo|Sohn|son|1
q|yeldë|Tochter|daughter|1
q|háno|Bruder|brother|1
q|nésa|Schwester|sister|1
q|hína|Kind|child|1
q|nér|Mann|man|1
q|nís|Frau|woman|1
q|meldo|Freund|friend|1
q|melda|lieb/geliebt|beloved/dear|1
q|nildo|Freund|friend|1
q|melmë|Liebe|love|1
q|mela|lieben|love|1
q|anar|Sonne|sun|1
q|isil|Mond|moon|1
q|menel|Himmel|heaven/sky|1
q|ilmen|Sternenraum|starry region|1
q|ëa|Welt/Schöpfung/es ist|world/creation/it is|1
q|ambar|Welt/Erde|world/earth|1
q|arda|Reich/Welt|realm/world|1
q|nórë|Land/Volk|land/people|1
q|endor|Mittelerde|Middle-earth|1
q|endorenna|nach Mittelerde|to Middle-earth|1
q|ear|Meer|sea|1
q|eärello|vom Meer|from the sea|1
q|nén|Wasser|water|1
q|sírë|Fluss|river|1
q|ondo|Stein|stone|1
q|oron|Berg|mountain|1
q|taurë|Wald|forest|1
q|nandë|Tal|valley|1
q|alda|Baum|tree|1
q|lassë|Blatt|leaf|1
q|lassi|Blätter|leaves|1
q|lótë|Blume|flower|1
q|coa|Haus|house|1
q|osto|Stadt/Festung|city/fortress|1
q|mindon|Turm|tower|1
q|ando|Tor|gate|1
q|tië|Pfad/Weg|path/way|1
q|tielyanna|auf deinen Weg|upon your path|1
q|aurë|Tag/Sonnenlicht|day/sunlight|1
q|lómë|Nacht/Dämmerung|night/dusk|1
q|lúmë|Stunde/Zeit|hour/time|1
q|lúmenn|auf die Stunde|upon the hour|1
q|ilma|Sternenlicht|starlight|1
q|calima|leuchtend|bright|1
q|ancalima|am hellsten|brightest|1
q|nár|Feuer|fire|1
q|súrë|Wind|wind|1
q|súrinen|im Wind|in the wind|1
q|vista|Luft|air|1
q|laurë|Gold (Licht)|gold (light)|1
q|laurië|golden/wie Gold|golden/like gold|1
q|telpë|Silber|silver|1
q|ninquë|weiss|white|1
q|morë|schwarz/dunkel|black/dark|1
q|carnë|rot|red|1
q|luinë|blau|blue|1
q|laica|grün|green|1
q|malina|gelb|yellow|1
q|varnë|braun|brown|1
q|sindë|grau|grey|1
q|mára|gut|good|1
q|úmëa|böse|evil|1
q|vanya|schön|fair/beautiful|1
q|vanima|schön|beautiful|1
q|alta|gross|great|1
q|pitya|klein|small|1
q|anda|lang|long|1
q|cala|Licht|light|1
q|huinë|Schatten/Dunkel|shadow/gloom|1
q|estel|Hoffnung|hope|1
q|tuo|Kraft|strength|1
q|namárië|leb wohl|farewell|1
q|aiya|sei gegrüsst/heil|hail|1
q|nai|möge/es sei|may it be|1
q|ar|und|and|1
q|i|der/die/das|the|1
q|ve|wie|like/as|1
q|sí|jetzt/nun|now|1
q|ni|ich|I|1
q|elyë|du|you|1
q|nyë|ich|I|~
q|me|wir/uns|we/us|1
q|lantar|fallen|fall|1
q|lanta|fallen|fall|1
q|síla|scheint/leuchtet|shines|1
q|sílë|scheinen/leuchten|shine|1
q|tulë|kommen|come|1
q|utúlien|ich bin gekommen|I am come|1
q|utúlië|ist gekommen|has come|1
q|auta|vergeht/geht vorüber|passes/goes away|1
q|maruvan|ich werde bleiben|I will abide|1
q|hiruvalyë|du wirst finden|thou shalt find|1
q|caluva|wird scheinen|will shine|1
q|cenë|sehen|see|1
q|hlarë|hören|hear|1
q|quetë|sprechen|speak|1
q|ista|wissen|know|1
q|harya|haben/besitzen|possess|1
q|vanta|gehen/wandern|walk|1
q|lelya|gehen/reisen|go/travel|1
q|hantalë|Dank|thanks|~
q|minë|eins|one|1
q|atta|zwei|two|1
q|neldë|drei|three|1
q|canta|vier|four|1
q|lempë|fünf|five|1
q|enquë|sechs|six|1
q|otso|sieben|seven|1
q|toldo|acht|eight|1
q|nertë|neun|nine|1
q|quain|zehn|ten|1
q|rómen|Osten|east|1
q|númen|Westen|west|1
q|hyarmen|Süden|south|1
q|formen|Norden|north|1
k|khuzd|Zwerg|dwarf|1
k|khazâd|Zwerge|dwarves|1
k|baruk|Äxte|axes|1
k|ai|auf/über|upon|1
k|mênu|euch|you|1
k|dûm|Hallen/Binge|halls/delvings|1
k|kheled|Glas|glass|1
k|zâram|See/Teich|lake/pool|1
k|kibil|Silber|silver|1
k|nâla|Flussbett/Bach|river-bed/stream|1
k|zirak|Spitze/Gipfel|peak|1
k|zigil|Silber|silver|1
k|bund|Kopf|head|1
k|bundu|Kopf (von)|head (of)|1
k|gabil|gross|great|1
k|gathol|Festung|fortress|1
k|uzbad|Herr|lord|1
k|mazarbul|Aufzeichnungen/Chronik|records|1
k|tharkûn|Stabmann (Gandalf)|staff-man (Gandalf)|1
k|felak|Stein bearbeiten|to cut stone|1
k|gamil|alt|old|1
k|mahal|Aulë (Schöpfer der Zwerge)|Aulë|1
k|sigin|lang|long|1
k|tarâg|Bart|beard|~
k|inbar|Hörner|horns|1
k|baraz|rot|red|1
k|ganad|Ebene/Tal|plain/valley|~
k|khazad-dûm|Zwergenbinge (Moria)|Dwarrowdelf (Moria)|1
b|ash|eins/ein|one|1
b|nazg|Ring|ring|1
b|durbatulûk|um sie alle zu knechten|to rule them all|1
b|gimbatul|um sie zu finden|to find them|1
b|thrakatulûk|um sie alle zu bringen|to bring them all|1
b|agh|und|and|1
b|burzum|Dunkelheit|darkness|1
b|ishi|in|in|1
b|krimpatul|um sie zu binden|to bind them|1
b|gûl|Geist/Gespenst|wraith/spirit|1
b|nazgûl|Ringgeister|ringwraiths|1
b|lug|Turm|tower|1
b|búrz|dunkel|dark|1
b|lugbúrz|Barad-dûr (Dunkler Turm)|Barad-dûr|1
b|uruk|Ork (gross)|orc (great)|1
b|olog|Troll|troll|1
b|snaga|Sklave|slave|1
b|ghâsh|Feuer|fire|1
b|sharkû|alter Mann|old man|1
b|tark|Mensch aus Gondor|man of Gondor|1
b|glob|Narr|fool|1
b|skai|(Ausdruck der Verachtung)|(expression of contempt)|1
b|búbhosh|gross|great|1
b|pushdug|Dreck|filth|1
b|bagronk|Kloake/Misthaufen|cesspool|1
a|adûn|Westen|west|1
a|adûnakhôr|Herr des Westens|lord of the west|1
a|anadûnê|Westernis (Númenor)|Westernesse (Númenor)|1
a|zigûr|Zauberer (Sauron)|wizard (Sauron)|1
a|azra|Meer|sea|1
a|bâr|Herr|lord|1
a|nimir|Elben|elves|1
a|avalôiyar|Valar|Valar|1
a|akallabêth|die Gefallene|the downfallen|1
a|attû|Vater|father|1
a|êphal|fern|far|1
a|zâir|Sehnsucht|longing|1
a|agannâlo|Todesschatten|death-shadow|1
a|minul|Himmel|heaven|1
a|azûl|Osten|east|1
r|westu|sei|be|1
r|hál|heil/gesund|hale/whole|1
r|ferthu|lebe/sei|live/be|1
r|éored|Reiterschar|troop of riders|1
r|meduseld|Methalle|mead-hall|1
r|edoras|Höfe|courts|1
r|holbytla|Höhlenbauer (Hobbit)|hole-builder (hobbit)|1
r|dwimmerlaik|Zauberwerk/Spukgestalt|work of necromancy|1
r|kûd-dûkan|Höhlenbewohner (echtes Rohirrisch)|hole-dweller|1
r|théoden|König/Volksherr|king/lord of the people|1
r|éo|Pferd|horse|1
r|mearas|edle Pferde|noble horses|1
r|dunharg|Dunharg|Dunharrow|1
w|kuduk|Hobbit|hobbit|1
w|banazîr|Samweis|Samwise|1
w|ranugad|Hamfast|Hamfast|1
w|maura|Frodo (weise)|Frodo (wise)|1
w|labingi|Beutlin|Baggins|1
w|zilib|Bilbo|Bilbo|~
w|kast|Meriadoc|Meriadoc|1
w|razar|Peregrin|Peregrin|1
w|tûk|Tuk|Took|1
`;
const WB = WB_ROH.trim().split("\n").map(z => { const [s, w, de, en, ok] = z.split("|"); return { s, w, de: de.split("/"), en: en.split("/"), ok: ok === "1" }; });

// Bekannte Sätze (alle von Tolkien belegt, ausser mit ~)
const SAETZE = [
  { s: "s", t: "Mae govannen", de: "Gut getroffen! / Willkommen!", en: "Well met!" },
  { s: "s", t: "Le hannon", de: "Ich danke dir", en: "I thank you" },
  { s: "s", t: "Pedo mellon a minno", de: "Sprich «Freund» und tritt ein", en: "Speak, friend, and enter" },
  { s: "s", t: "Ennyn Durin Aran Moria", de: "Die Türen Durins, des Königs von Moria", en: "The Doors of Durin, Lord of Moria" },
  { s: "s", t: "Im Narvi hain echant", de: "Ich, Narvi, machte sie", en: "I, Narvi, made them" },
  { s: "s", t: "Annon edhellen, edro hi ammen", de: "Elbentor, öffne dich nun für uns", en: "Elvish gate, open now for us" },
  { s: "s", t: "A Elbereth Gilthoniel", de: "O Elbereth, Sternentzünderin", en: "O Elbereth Star-kindler" },
  { s: "s", t: "Ai na vedui Dúnadan! Mae govannen", de: "Endlich, Dúnadan! Willkommen!", en: "At last, Dúnadan! Well met!" },
  { s: "s", t: "Noro lim, Asfaloth", de: "Lauf schnell, Asfaloth", en: "Run swift, Asfaloth" },
  { s: "s", t: "Naur an edraith ammen", de: "Feuer zu unserer Rettung", en: "Fire for our saving" },
  { s: "s", t: "Gurth an glamhoth", de: "Tod den Orks!", en: "Death to the din-horde!" },
  { s: "s", t: "Lacho calad! Drego morn", de: "Flamme, Licht! Flieh, Nacht!", en: "Flame light! Flee night!" },
  { s: "q", t: "Elen síla lúmenn' omentielvo", de: "Ein Stern scheint auf die Stunde unserer Begegnung", en: "A star shines on the hour of our meeting" },
  { s: "q", t: "Namárië", de: "Lebe wohl", en: "Farewell" },
  { s: "q", t: "Nai hiruvalyë Valimar", de: "Mögest du Valimar finden", en: "Maybe thou shalt find Valimar" },
  { s: "q", t: "Aiya Eärendil elenion ancalima", de: "Heil Eärendil, hellster der Sterne", en: "Hail Eärendil, brightest of stars" },
  { s: "q", t: "Ai! laurië lantar lassi súrinen", de: "Ach! Wie Gold fallen die Blätter im Wind", en: "Ah! like gold fall the leaves in the wind" },
  { s: "q", t: "Anar caluva tielyanna", de: "Die Sonne wird auf deinen Weg scheinen", en: "The sun shall shine upon your path" },
  { s: "q", t: "Utúlie'n aurë", de: "Der Tag ist gekommen", en: "The day has come" },
  { s: "q", t: "Auta i lómë", de: "Die Nacht vergeht", en: "The night is passing" },
  { s: "q", t: "Et Eärello Endorenna utúlien", de: "Aus dem Grossen Meer bin ich nach Mittelerde gekommen", en: "Out of the Great Sea to Middle-earth I am come" },
  { s: "q", t: "Sinomë maruvan ar Hildinyar tenn' Ambar-metta", de: "Hier will ich bleiben mit meinen Erben bis ans Ende der Welt", en: "In this place will I abide, and my heirs, unto the ending of the world" },
  { s: "k", t: "Baruk Khazâd! Khazâd ai-mênu", de: "Äxte der Zwerge! Die Zwerge über euch!", en: "Axes of the Dwarves! The Dwarves are upon you!" },
  { s: "b", t: "Ash nazg durbatulûk, ash nazg gimbatul, ash nazg thrakatulûk, agh burzum-ishi krimpatul", de: "Ein Ring, sie zu knechten, sie alle zu finden, ins Dunkel zu treiben und ewig zu binden", en: "One Ring to rule them all, One Ring to find them, One Ring to bring them all and in the darkness bind them" },
  { s: "r", t: "Westu Théoden hál", de: "Heil dir, Théoden", en: "Be thou well, Théoden" },
  { s: "r", t: "Ferthu Théoden hál", de: "Lebe hoch, Théoden", en: "Live long, Théoden" }
];

// ---------- Hilfen ----------
const normWort = (w) => w.toLowerCase().normalize("NFC").replace(/[.,!?;:«»"()]/g, "").trim();
const ohneAkzent = (w) => w.normalize("NFD").replace(/[̀-ͯ]/g, "").replace(/ä/g, "a");
// Einfache Grundform fürs Deutsche/Englische (Endungen weglassen)
function grundformen(w) {
  const f = new Set([w]);
  [["en", ""], ["e", ""], ["n", ""], ["s", ""], ["es", ""], ["er", ""], ["st", ""], ["t", ""]].forEach(([e, r]) => { if (w.length > e.length + 2 && w.endsWith(e)) f.add(w.slice(0, -e.length) + r); });
  return [...f];
}
function sucheWort(wort, von, nach) {
  const w = normWort(wort); if (!w) return null;
  if (TOLKIEN_SPR.includes(von)) {
    const t = WB.find(e => e.s === von && (e.w === w || ohneAkzent(e.w) === ohneAkzent(w)));
    return t ? { aus: t, text: (nach === "en" ? t.en : t.de)[0] } : null;
  }
  // von Deutsch/Englisch in eine Tolkien-Sprache
  const feld = von === "en" ? "en" : "de";
  for (const g of grundformen(w)) {
    const t = WB.find(e => e.s === nach && e[feld].some(b => normWort(b.replace(/\s*\(.*\)/, "")) === g));
    if (t) return { aus: t, text: t.w };
  }
  for (const g of grundformen(w)) {
    const t = WB.find(e => e.s === nach && e[feld].some(b => normWort(b).split(" ").includes(g)));
    if (t) return { aus: t, text: t.w };
  }
  return null;
}
function uebersetze(text, von, nach) {
  const roh = text.trim(); if (!roh) return { ergebnis: "", teile: [] };
  // 1. Ganzer Satz bekannt?
  const satzNorm = (t) => ohneAkzent(normWort(t.replace(/[-']/g, " "))).replace(/\s+/g, " ");
  const st = satzNorm(roh);
  const satz = SAETZE.find(x => TOLKIEN_SPR.includes(von)
    ? x.s === von && satzNorm(x.t) === st
    : x.s === nach && [x[von === "en" ? "en" : "de"]].flat().some(v => v.split(" / ").some(u => satzNorm(u) === st)));
  if (satz) return { satz, ergebnis: TOLKIEN_SPR.includes(von) ? satz[nach === "en" ? "en" : "de"] : satz.t, teile: [] };
  // 2. Wort für Wort (zuerst Wortgruppen wie «tritt ein» versuchen)
  const roheTeile = roh.split(/(\s+|[.,!?;:])/).filter(x => x && x.trim());
  const teile = [];
  for (let i = 0; i < roheTeile.length; i++) {
    const w = roheTeile[i];
    if (/^[.,!?;:]$/.test(w)) { teile.push({ satzz: w }); continue; }
    let gefunden = null;
    if (!TOLKIEN_SPR.includes(von)) for (const n of [3, 2]) {
      const gruppe = roheTeile.slice(i, i + n); if (gruppe.length < n || gruppe.some(x => /^[.,!?;:]$/.test(x))) continue;
      const g = normWort(gruppe.join(" ")); const feld = von === "en" ? "en" : "de";
      const t = WB.find(e => e.s === nach && e[feld].some(b => normWort(b.replace(/\s*\(.*\)/, "")) === g));
      if (t) { gefunden = { w: gruppe.join(" "), treffer: { aus: t, text: t.w } }; i += n - 1; break; }
    }
    teile.push(gefunden || { w, treffer: sucheWort(w, von, nach) });
  }
  const ergebnis = teile.map(t => t.satzz || (t.treffer ? t.treffer.text : "‹" + t.w + "›")).join(" ").replace(/ ([.,!?;:])/g, "$1");
  return { ergebnis, teile };
}

// ---------- Tengwar (Schrift: Alcarin Tengwar, Zeichen im CSUR-Bereich U+E000) ----------
// Regeln nach dem Tengwar-Handbuch von Tecendil (tecendil.com/tengwar-handbook).
// Drei Schreibweisen («Modi»):
//   q = Quenya (klassisch): Vokal steht über dem Zeichen DAVOR, Spalte 3 = k-Laute
//   s = Sindarin (Modus von Gondor): Vokal steht über dem Zeichen DANACH, Spalte 4 = k-Laute
//   a = Allgemein für Deutsch und Englisch: wie Sindarin, mit eigenen Zeichen für sch, ch, tsch
const TN = { tinco: 0xE000, parma: 0xE001, calma: 0xE002, quesse: 0xE003, ando: 0xE004, umbar: 0xE005, anga: 0xE006, ungwe: 0xE007,
  sule: 0xE008, formen: 0xE009, harma: 0xE00A, hwesta: 0xE00B, anto: 0xE00C, ampa: 0xE00D, anca: 0xE00E, unque: 0xE00F,
  numen: 0xE010, malta: 0xE011, noldo: 0xE012, nwalme: 0xE013, ore: 0xE014, vala: 0xE015, anna: 0xE016, vilya: 0xE017,
  romen: 0xE018, arda: 0xE019, lambe: 0xE01A, alda: 0xE01B, silme: 0xE01C, silmeN: 0xE01D, esse: 0xE01E, esseN: 0xE01F,
  hyarmen: 0xE020, hwestaS: 0xE021, yanta: 0xE022, ure: 0xE023, lang: 0xE02C, kurz: 0xE02E };
const TW = TN; // alter Name, falls noch irgendwo gebraucht
const TEHTA = { a: 0xE040, e: 0xE046, i: 0xE044, o: 0xE04A, u: 0xE04C, y: 0xE042 };
const DOPPEL = 0xE051, NASAL = 0xE050;
const chr = (c) => String.fromCodePoint(c);

// Buchstaben-Gruppen je Modus (längste zuerst) → Name des Zeichens (oder Liste von Zeichen)
const TMODI = {
  q: { name: "Quenya (klassisch)", vokalDavor: true,
    k: { nqu: "unque", ngw: "ungwe", qu: "quesse", kw: "quesse", nc: "anca", nk: "anca", nt: "anto", mp: "ampa", nd: "ando", mb: "umbar",
      ng: "anga", "ñw": "nwalme", nw: "nwalme", hw: "hwesta", th: "sule", ll: "alda", ss: "esse", t: "tinco", p: "parma", c: "calma", k: "calma",
      d: "ando", b: "umbar", g: "anga", f: "formen", n: "numen", m: "malta", "ñ": "noldo", v: "vala", w: "vilya", y: "anna", l: "lambe",
      s: "silme", z: "esse", x: ["calma", "silme"], j: "anna" },
    rueck: { tinco: "t", parma: "p", calma: "c", quesse: "qu", ando: "nd", umbar: "mb", anga: "ng", ungwe: "ngw", sule: "th", formen: "f", harma: "h",
      hwesta: "hw", anto: "nt", ampa: "mp", anca: "nc", unque: "nqu", numen: "n", malta: "m", noldo: "ñ", nwalme: "ñw", ore: "r", romen: "r",
      vala: "v", anna: "y", vilya: "w", lambe: "l", alda: "ll", silme: "s", silmeN: "s", esse: "ss", esseN: "ss", hyarmen: "h", yanta: "y", ure: "u", arda: "rd" },
    diph: { ai: "yanta", oi: "yanta", ui: "yanta", au: "ure", eu: "ure", iu: "ure" } },
  s: { name: "Sindarin (Gondor)", vokalDavor: false,
    k: { ch: "hwesta", dh: "anto", th: "sule", ph: "formen", rh: "arda", lh: "alda", hw: "hwestaS", ng: "nwalme", ss: "esse",
      t: "tinco", p: "parma", c: "quesse", k: "quesse", d: "ando", b: "umbar", g: "ungwe", f: "formen", v: "ampa", n: "numen", m: "malta",
      l: "lambe", s: "silme", h: "hyarmen", w: "vala", z: "esse", j: "yanta", x: ["quesse", "silme"] },
    rueck: { tinco: "t", parma: "p", calma: "c", quesse: "c", ando: "d", umbar: "b", anga: "g", ungwe: "g", sule: "th", formen: "ph", harma: "ch",
      hwesta: "ch", anto: "dh", ampa: "v", numen: "n", malta: "m", nwalme: "ng", noldo: "ng", ore: "r", romen: "r", arda: "rh", lambe: "l", alda: "lh",
      silme: "s", silmeN: "s", esse: "ss", esseN: "ss", hyarmen: "h", hwestaS: "hw", vala: "w", yanta: "i", ure: "u", anna: "i", vilya: "w" },
    diph: { ai: "yanta", ei: "yanta", ui: "yanta", au: "vala", aw: "vala" } },
  a: { name: "Allgemein (Deutsch/Englisch)", vokalDavor: false,
    k: { tsch: "calma", dsch: "anga", sch: "harma", sh: "harma", ch: "hwesta", th: "sule", dh: "anto", ph: "formen", ng: "nwalme", ck: "quesse",
      qu: ["quesse", "vala"], ss: "esse", t: "tinco", p: "parma", k: "quesse", c: "quesse", d: "ando", b: "umbar", g: "ungwe", f: "formen",
      v: "ampa", w: "vala", n: "numen", m: "malta", l: "lambe", s: "silme", z: ["tinco", "silme"], x: ["quesse", "silme"], h: "hyarmen", j: "yanta" },
    rueck: { tinco: "t", parma: "p", calma: "tsch", quesse: "k", ando: "d", umbar: "b", anga: "dsch", ungwe: "g", sule: "th", formen: "f",
      harma: "sch", hwesta: "ch", anto: "dh", ampa: "v", numen: "n", malta: "m", nwalme: "ng", ore: "r", romen: "r", lambe: "l", alda: "ll",
      silme: "s", silmeN: "s", esse: "ss", esseN: "ss", hyarmen: "h", vala: "w", yanta: "j", ure: "u", anna: "j", vilya: "w", hwestaS: "hw", arda: "rh" },
    diph: {} },
};
const VOKALE = "aeiouyáéíóúý";
const LANG_ZU_KURZ = { á: "a", é: "e", í: "i", ó: "o", ú: "u", ý: "y" };
let T_MODUS = "s";
const istVokal = (x) => !!x && x.length === 1 && VOKALE.includes(x) && !(T_MODUS === "q" && x === "y");

// Wort in Buchstaben-Gruppen zerlegen (nach der Liste des Modus)
function tZerlege(wort, modus) {
  const M = TMODI[modus]; T_MODUS = modus;
  let w = wort.toLowerCase().normalize("NFC").replace(/[âäëïöüû]/g, (c) => ({ â: "á", ê: "é", î: "í", ô: "ó", û: "ú", ä: modus === "a" ? "e" : "a", ë: "e", ï: "i", ö: "o", ü: modus === "a" ? "u" : "y" }[c]))
    .replace(/ê/g, "é").replace(/ß/g, "ss").replace(/['’]/g, "");
  if (modus === "a") w = w.replace(/y/g, "i").replace(/ie/g, "i");
  if (modus === "q") w = w.replace(/^h(?=[lr])/, "");
  const gruppen = Object.keys(M.k).sort((x, y) => y.length - x.length);
  const out = [];
  for (let i = 0; i < w.length;) {
    if (istVokal(w[i])) { out.push(w[i]); i++; continue; }
    if (w[i] === "r") { out.push("r"); i++; continue; }
    if (w[i] === "h" && modus === "q") { out.push("h"); i++; continue; }
    const g = gruppen.find(x => w.startsWith(x, i));
    if (g) { out.push(g); i += g.length; continue; }
    out.push(w[i]); i++;
  }
  return out;
}

// Ein Konsonant als Zeichen (mit Strichen für doppelt und n/m davor)
function tKons(L, i, modus, wortAnfang) {
  const M = TMODI[modus]; const x = L[i]; const nach = L[i + 1];
  let name;
  if (x === "r") name = modus === "s" ? (i === L.length - 1 ? "ore" : "romen") : (istVokal(nach) ? "romen" : "ore");
  else if (x === "h" && modus === "q") name = wortAnfang ? "hyarmen" : "harma";
  else if (x === "f" && modus === "s" && i === L.length - 1) name = "ampa"; // Sindarin: f am Wortende klingt wie v
  else name = M.k[x];
  if (!name) return null;
  const namen = Array.isArray(name) ? name : [name];
  let txt = namen.map(n => chr(TN[n])).join(""); let len = 1; let letzter = namen[namen.length - 1];
  // gleicher Konsonant zweimal: Strich darunter (Sindarin: nn/mm Strich darüber)
  if (nach === x && !Array.isArray(name)) {
    txt += chr(modus !== "q" && (x === "n" || x === "m") ? NASAL : DOPPEL); len = 2;
  }
  return { txt, len, letzter };
}
// Nasal davor (nur Sindarin/Allgemein): n oder m vor t, d, p, b, c, k, g → Strich über dem Zeichen
function tNasal(L, i, modus) {
  if (modus === "q") return null;
  const x = L[i], n = L[i + 1];
  if ((x === "n" && ["t", "d", "c", "k", "g", "ch", "th", "dh", "tsch", "dsch"].includes(n)) || (x === "m" && ["p", "b", "ph", "f", "v"].includes(n))) {
    const k = tKons(L, i + 1, modus, false); if (!k) return null;
    return { txt: k.txt + chr(NASAL), len: 1 + k.len, letzter: k.letzter };
  }
  return null;
}
// Vokalzeichen auf einem Träger
const tTraeger = (v) => LANG_ZU_KURZ[v] ? chr(TN.lang) + chr(TEHTA[LANG_ZU_KURZ[v]]) : chr(TN.kurz) + chr(TEHTA[v]);
// Silme/Esse mit Vokal darüber: gespiegelte Form
const tSpiegel = (txt) => txt.replace(chr(TN.silme), chr(TN.silmeN)).replace(chr(TN.esse), chr(TN.esseN));

function tengwarWort(wort, modus) {
  if (!TMODI[modus]) modus = "s";
  T_MODUS = modus;
  const M = TMODI[modus]; const L = tZerlege(wort, modus); let erg = "";
  if (M.vokalDavor) {
    // QUENYA: der Vokal kommt über das Zeichen davor
    let offen = false; // letztes Zeichen ist ein Konsonant ohne Vokal
    for (let i = 0; i < L.length; i++) {
      const x = L[i];
      if (istVokal(x)) {
        const d = M.diph[x + L[i + 1]];
        if (d && !istVokal(L[i + 2])) {
          // Doppellaut (ai, au …): Vokal über Yanta bzw. Úre – aber zuerst über offenen Konsonanten
          if (offen) erg += chr(TEHTA[x]) + chr(TN[d]); else erg += chr(TN[d]) + chr(TEHTA[x]);
          i++; offen = false; continue;
        }
        if (offen && !LANG_ZU_KURZ[x]) { erg = erg.replace(/[]$/, (c) => tSpiegel(c)) + chr(TEHTA[x]); }
        else erg += tTraeger(x);
        offen = false;
      } else {
        const k = tKons(L, i, modus, i === 0);
        if (k) { erg += k.txt; i += k.len - 1; offen = true; } else { erg += x; offen = false; }
      }
    }
    return erg;
  }
  // SINDARIN / ALLGEMEIN: der Vokal kommt über das Zeichen danach
  for (let i = 0; i < L.length; i++) {
    const x = L[i];
    if (istVokal(x)) {
      // i am Wortanfang vor Vokal = j-Laut (Sindarin: Ioreth, Iarwain)
      if (modus === "s" && x === "i" && i === 0 && istVokal(L[1])) { erg += chr(TN.yanta); continue; }
      const d = M.diph[x + L[i + 1]];
      if (d && !istVokal(L[i + 2])) { erg += chr(TN[d]) + chr(TEHTA[x]); i++; continue; }
      const n = L[i + 1];
      if (!LANG_ZU_KURZ[x] && n && !istVokal(n)) {
        const k = tNasal(L, i + 1, modus) || tKons(L, i + 1, modus, false);
        if (k) { erg += (/^[]/.test(k.txt) ? tSpiegel(k.txt) : k.txt) + chr(TEHTA[x]); i += k.len; continue; }
      }
      erg += tTraeger(x);
    } else {
      const k = tNasal(L, i, modus) || tKons(L, i, modus, i === 0);
      if (k) { erg += k.txt; i += k.len - 1; } else erg += x;
    }
  }
  return erg;
}
const tengwar = (text, modus) => text.split(/(\s+|[.,!?;:«»"-])/).map(t => /^\s+$/.test(t) || !t ? t : /^[.,!?;:«»"-]$/.test(t) ? t.replace(/[,;:]/g, "⁘").replace(/[.!?]/g, " ⁘⁘") : tengwarWort(t, modus)).join("");

// Rückweg: Tengwar-Zeichen → lateinische Buchstaben (je nach Modus)
const TEHTA_RUECK = Object.fromEntries(Object.entries(TEHTA).map(([k, v]) => [v, k]));
const TN_NAME = Object.fromEntries(Object.entries(TN).map(([k, v]) => [v, k]));
const LANG_VOKAL = { a: "á", e: "é", i: "í", o: "ó", u: "ú", y: "ý" };
function tengwarLesen(text, modus) {
  if (!TMODI[modus]) modus = "s";
  const M = TMODI[modus]; const cs = [...text].map(c => c.codePointAt(0)); let erg = "";
  for (let i = 0; i < cs.length; i++) {
    const name = TN_NAME[cs[i]];
    if (!name) { erg += TEHTA_RUECK[cs[i]] || String.fromCodePoint(cs[i]); continue; }
    let b = name === "kurz" || name === "lang" ? "" : (M.rueck[name] ?? ""); let vok = "", doppel = false, nasal = false;
    while (i + 1 < cs.length && (TEHTA_RUECK[cs[i + 1]] || cs[i + 1] === DOPPEL || cs[i + 1] === NASAL)) {
      const n = cs[++i];
      if (TEHTA_RUECK[n]) vok = TEHTA_RUECK[n]; else if (n === DOPPEL) doppel = true; else nasal = true;
    }
    if (name === "lang" && vok) { erg += LANG_VOKAL[vok]; continue; }
    if (name === "kurz") { erg += vok; continue; }
    if (doppel) b = b.length === 1 ? b + b : b;
    if (nasal) b = (name === "numen" || name === "malta") ? b + b : (/^(p|b|ph|f|v)/.test(b) ? "m" : "n") + b;
    // Doppellaute: Vokal auf Yanta/Úre (Sindarin auch Vala)
    if (vok && (name === "yanta" || name === "ure" || (modus === "s" && name === "vala"))) { erg += vok + (name === "yanta" ? "i" : "u"); continue; }
    erg += M.vokalDavor ? b + vok : vok + b;
  }
  return erg.replace(/⁘⁘/g, ".").replace(/⁘/g, ",");
}
// Kurze Erklärung je Modus und Regel-Übersicht (nach Tecendil)
const T_HINWEIS = {
  q: "Quenya: Der Vokal steht über dem Zeichen davor (wie auf dem Einen Ring). nd, mb, nt, mp haben eigene Zeichen. ",
  s: "Sindarin (Modus von Gondor): Der Vokal steht über dem Zeichen danach (wie am Tor von Moria). ",
  a: "Allgemein: Für Deutsch und Englisch, Vokal über dem Zeichen danach. Umlaute werden vereinfacht (ä→e, ü→u). ",
};
function tRegeln() {
  const z = (t) => `<span class="teng" style="font-size:24px">${tengwar(t, UE.sMod)}</span>`;
  const R = {
    q: [["Vokal über dem Zeichen davor", "Elen " + "→ " + z("elen")], ["Langer Vokal: langer Träger", "á, é, í, ó, ú " + z("á")], ["nd, mb, ng, nt, mp, nc: eigene Zeichen", z("nd") + " " + z("mb") + " " + z("nt") + " " + z("mp")],
      ["k/c = Calma, qu = Quesse", z("c") + " " + z("qu")], ["r vor Vokal = Rómen, sonst Óre", z("ra") + " " + z("ar")], ["ai, oi, ui auf Yanta · au, eu, iu auf Úre", z("ai") + " " + z("au")],
      ["Doppelt: Strich darunter, ll = Alda, ss = Esse", z("tt") + " " + z("ll") + " " + z("ss")], ["h am Anfang = Hyarmen, sonst Harma", z("h") + " " + z("aha")]],
    s: [["Vokal über dem Zeichen danach", "Ered " + "→ " + z("ered")], ["Langer Vokal: langer Träger", z("á")], ["n/m vor t, d, c, g, p, b: Strich darüber", z("nd") + " " + z("mb")],
      ["c/k = Quesse, g = Ungwe, ch = Hwesta", z("c") + " " + z("g") + " " + z("ch")], ["dh = Anto, v und f am Ende = Ampa", z("dh") + " " + z("v")], ["ng = Ñwalme, rh = Arda, lh = Alda", z("ng") + " " + z("rh") + " " + z("lh")],
      ["ai, ei, ui auf Yanta · au auf Vala", z("ai") + " " + z("au")], ["y hat zwei Punkte", z("ny")], ["i am Wortanfang vor Vokal = Yanta", "Ioreth " + z("ioreth")]],
    a: [["Vokal über dem Zeichen danach", z("rom")], ["sch, ch, tsch, th: eigene Zeichen", z("sch") + " " + z("ch") + " " + z("tsch") + " " + z("th")],
      ["r vor Vokal = Rómen, sonst Óre", z("ra") + " " + z("ar")], ["z = t + s, x = k + s", z("z") + " " + z("x")], ["n/m vor Konsonant: Strich darüber", z("nd")]],
  };
  return `<details class="klapp"><summary>Schreibregeln dieses Modus</summary>${(R[UE.sMod] || []).map(([a, b]) => `<div class="ue-regel"><b>${a}</b><span>${b}</span></div>`).join("")}
    <p class="hinweis">Nach dem <a href="https://www.tecendil.com/tengwar-handbook/" target="_blank" rel="noopener">Tengwar-Handbuch von Tecendil</a>. Für schwierige Fälle: <a href="https://www.tecendil.com/" target="_blank" rel="noopener">Tecendil-Umschreiber</a>.</p></details>`;
}
// Tasten für den Rückweg (je nach Modus)
function tengwarTasten(modus) {
  const M = TMODI[modus] || TMODI.s; const gesehen = new Set(); const t = [];
  for (const [name, l] of Object.entries(M.rueck)) { if (["silmeN", "esseN"].includes(name) || gesehen.has(name)) continue; gesehen.add(name); t.push([chr(TN[name]), l]); }
  t.push([chr(TN.kurz), "Träger"], [chr(TN.lang), "lang"]);
  for (const [k, v] of Object.entries(TEHTA)) t.push([chr(TN.kurz) + chr(v), k, chr(v)]);
  t.push([chr(TN.kurz) + chr(DOPPEL), "doppelt", chr(DOPPEL)], [chr(TN.kurz) + chr(NASAL), "n davor", chr(NASAL)]);
  return t;
}

// ---------- Zwergen-Runen wie in «Der Hobbit» (altenglische Runen, Unicode) ----------
const RUNEN = { th: "ᚦ", ng: "ᛝ", ea: "ᛠ", st: "ᛥ", ee: "ᛇ", oo: "ᛟ", a: "ᚪ", b: "ᛒ", c: "ᚳ", d: "ᛞ", e: "ᛖ", f: "ᚠ", g: "ᚷ", h: "ᚻ", i: "ᛁ", j: "ᛄ", k: "ᚳ", l: "ᛚ", m: "ᛗ", n: "ᚾ", o: "ᚩ", p: "ᛈ", q: "ᚳᚹ", r: "ᚱ", s: "ᛋ", t: "ᛏ", u: "ᚢ", v: "ᚠ", w: "ᚹ", x: "ᛉ", y: "ᚣ", z: "ᛋ" };
function runen(text) {
  const w = ohneAkzent(text.toLowerCase()).replace(/ä/g, "ae").replace(/ö/g, "oe").replace(/ü/g, "ue").replace(/ß/g, "ss");
  let erg = "";
  for (let i = 0; i < w.length;) {
    const zw = w.slice(i, i + 2);
    if (["th", "ng", "ea", "st", "ee", "oo"].includes(zw)) { erg += RUNEN[zw]; i += 2; continue; }
    const c = w[i]; erg += RUNEN[c] ?? (c === " " ? "᛫" : c); i++;
  }
  return erg;
}
const RUNEN_RUECK = Object.fromEntries(Object.entries(RUNEN).filter(([k]) => !["c", "v", "z", "q"].includes(k)).map(([k, v]) => [v, k]));
const runenLesen = (t) => [...t].map(c => RUNEN_RUECK[c] ?? (c === "᛫" ? " " : c)).join("");


// ---------- Cirth (Angerthas): die echten Runen der Zwerge und Elben ----------
// Schrift: Constructium von Kreative Software (OFL), Zeichen im CSUR-Bereich U+E080–E0FF
const CIRTH = { tsch: 0xE08C, dsch: 0xE08D, sch: 0xE08E, ng: 0xE0A0, nd: 0xE0A5, th: 0xE089, dh: 0xE08A, ch: 0xE093, kh: 0xE093, gh: 0xE094, kw: 0xE096, qu: 0xE096,
  ai: 0xE0D0, au: 0xE0D1, ae: 0xE0D3, ei: 0xE0A6, eu: 0xE0DA, ou: 0xE0DB,
  á: 0xE0B2, â: 0xE0B2, é: 0xE0B0, ê: 0xE0B0, ó: 0xE0B4, ô: 0xE0B4, ú: 0xE0AB, û: 0xE0AB, ü: 0xE0AD, ö: 0xE0B6,
  p: 0xE080, b: 0xE081, f: 0xE082, v: 0xE083, m: 0xE085, t: 0xE087, d: 0xE088, n: 0xE08B, k: 0xE091, c: 0xE091, g: 0xE092,
  r: 0xE09C, l: 0xE09E, s: 0xE0A1, z: 0xE0A3, i: 0xE0A7, í: 0xE0A7, î: 0xE0A7, j: 0xE0E1, y: 0xE0E1, u: 0xE0AA, w: 0xE0AC, e: 0xE0AF, ë: 0xE0AF, ä: 0xE0AF, a: 0xE0B1, o: 0xE0B3, h: 0xE0B9 };
const CIRTH_TRENN = 0xE0E7; // Punkt zwischen Wörtern
function cirth(text) {
  const w = text.toLowerCase().normalize("NFC").replace(/ß/g, "ss").replace(/x/g, "ks");
  const schluessel = Object.keys(CIRTH).sort((a, b) => b.length - a.length);
  let erg = "";
  for (let i = 0; i < w.length;) {
    if (w[i] === " ") { erg += " " + chr(CIRTH_TRENN) + " "; i++; continue; }
    const k = schluessel.find(x => w.startsWith(x, i));
    if (k) { erg += chr(CIRTH[k]); i += k.length; } else { erg += w[i]; i++; }
  }
  return erg;
}
const CIRTH_RUECK = {}; Object.entries(CIRTH).forEach(([k, v]) => { if (!(v in CIRTH_RUECK) && !["c", "qu", "kh", "í", "î", "â", "ê", "ô", "û", "ë", "ä", "y"].includes(k)) CIRTH_RUECK[v] = k; });
const cirthLesen = (t) => [...t].map(c => { const n = c.codePointAt(0); return n === CIRTH_TRENN ? "" : CIRTH_RUECK[n] ?? c; }).join("").replace(/\s+/g, " ");

// ---------- Aussprache (Lautschrift für Deutschsprachige) ----------
const DIPH = ["ai", "au", "ae", "ei", "oi", "ui", "oe", "eu", "iu"];
function silben(wort) {
  const w = wort.toLowerCase().normalize("NFC");
  const teile = []; let i = 0;
  // in Vokalgruppen und Konsonantengruppen zerlegen
  while (i < w.length) {
    let j = i; const v = /[aeiouyáéíóúâêîôûëïäöü]/.test(w[i]);
    if (v) { j = i + 1; if (DIPH.includes(ohneAkzent(w.slice(i, i + 2)))) j = i + 2; }
    else while (j < w.length && !/[aeiouyáéíóúâêîôûëïäöü]/.test(w[j])) j++;
    teile.push({ t: w.slice(i, j), v }); i = j;
  }
  // Silben bilden: Konsonanten zwischen Vokalen – letzter geht zur nächsten Silbe
  const sil = []; let akt = "";
  teile.forEach((p, n) => {
    if (!p.v) {
      if (!sil.length && !akt) { akt = p.t; return; }
      if (n === teile.length - 1) { akt += p.t; return; }
      const mehrfach = ["th", "dh", "ch", "ph", "qu", "hw", "ng", "kh", "gh", "sh"];
      let wahr = p.t.length > 1 ? (mehrfach.includes(p.t.slice(-2)) ? 2 : 1) : 1;
      if (p.t.length === wahr) { sil.push(akt); akt = p.t; } else { sil.push(akt + p.t.slice(0, p.t.length - wahr)); akt = p.t.slice(-wahr); }
    } else {
      // zwei Vokale hintereinander (kein Doppellaut): neue Silbe beginnen
      if (/[aeiouyáéíóúâêîôûëïäöü]/.test(akt)) { sil.push(akt); akt = ""; }
      akt += p.t;
    }
  });
  if (akt) sil.push(akt);
  return sil.filter(Boolean);
}
function betonung(sil) {
  if (sil.length < 2) return 0;
  const lang = (s) => /[áéíóúâêîôû]/.test(s) || DIPH.some(d => ohneAkzent(s).includes(d));
  // Silbe mit ^ (Khuzdul, Adûnaisch) trägt oft den Ton
  const dach = sil.findIndex(s => /[âêîôû]/.test(s)); if (dach >= 0 && sil.length > 2) return dach;
  if (sil.length === 2) return 0;
  const vor = sil[sil.length - 2];
  // Vorletzte Silbe betont, wenn lang oder auf zwei Konsonanten endend (Tolkiens Regel)
  const naechste = sil[sil.length - 1];
  if (lang(vor) || (!/[aeiouyáéíóúâêîôûë]$/.test(vor))) return sil.length - 2;
  return sil.length - 3;
}
function lautSilbe(s, spr) {
  let t = s.normalize("NFC");
  t = t.replace(/ë/g, "e").replace(/c/g, "k").replace(/qu/g, "kw").replace(/hw/g, "chw");
  if (spr === "s" || spr === "q") t = t.replace(/y/g, "ü").replace(/(?<![dt])h(?=[^aeiouáéíóú]|$)/g, "ch");
  t = t.replace(/á|â/g, "aa").replace(/é|ê/g, "ee").replace(/í|î/g, "ii").replace(/ó|ô/g, "oo").replace(/ú|û/g, "uu");
  t = t.replace(/ä/g, "a").replace(/ae/g, "ai").replace(/sh/g, "sch").replace(/([aeiouü])s(?=[aeiouü])/g, "$1ss").replace(/v/g, "w");
  return t;
}
function aussprache(text, spr) {
  return text.split(/(\s+|[.,!?;:'-])/).filter(x => x && !/^\s+$/.test(x)).map(w => {
    if (/^[.,!?;:'-]$/.test(w)) return w;
    // Im Quenya ist y ein Mitlaut (wie deutsches j), im Sindarin ein Vokal (ü)
    const sil = silben(spr === "s" ? w : w.replace(/y/g, "j")); const b = betonung(sil);
    return sil.map((s, i) => { const l = lautSilbe(s, spr); return i === b && sil.length > 1 ? l.toUpperCase() : l; }).join("-");
  }).join(" ").replace(/ ([.,!?;:])/g, "$1").replace(/ - /g, " · ").replace(/ ' /g, "' ");
}
const LAUTHINWEISE = [
  ["th", "wie englisch «think»"], ["dh", "wie englisch «this»"], ["ch", "wie in «Bach», nie wie in «ich»"],
  ["c", "immer wie k"], ["s", "immer scharf, nie wie in «Sonne»"], ["r", "gerollt, mit der Zungenspitze"],
  ["y", "(Sindarin) wie ü"], ["ë", "Punkte zeigen nur: e wird gesprochen (Namárië = na-MAA-ri-e)"],
  ["á é í ó ú", "Strich = langer Vokal"], ["â ê î ô û", "Dach = sehr langer Vokal (oft betont)"], ["z (Khuzdul)", "weiches s wie in «Sonne»"], ["gh", "rauer Laut hinten im Hals"]
];

// ---------- Ansicht ----------
let UE = { tab: "woerter", von: "de", nach: "s", text: "", schrift: "tengwar", sMod: "s", rueck: false, aSpr: "q", texte: {} };
// Reiter wechseln: jeder Reiter behält seinen Text. Aus «Wörter» wird der Satz in Tolkiens Sprache mitgenommen.
function ueTab(neu) {
  UE.texte[UE.tab] = UE.text;
  let tolkien = "", spr = "";
  if (UE.tab === "woerter" && UE.text.trim()) {
    if (TOLKIEN_SPR.includes(UE.von)) { tolkien = UE.text; spr = UE.von; }
    else { tolkien = uebersetze(UE.text, UE.von, UE.nach).ergebnis.replace(/[‹›]/g, ""); spr = UE.nach; }
  } else if (UE.tab === "laut" && UE.text.trim()) { tolkien = UE.text; spr = UE.aSpr; }
  else if (UE.tab === "schrift" && !UE.rueck && UE.text.trim()) { tolkien = UE.text; spr = ""; }
  UE.tab = neu;
  if (tolkien && neu === "laut") { UE.text = tolkien; if (spr) UE.aSpr = spr; }
  else if (tolkien && neu === "schrift") { UE.text = tolkien; UE.rueck = false; if (spr === "q") UE.sMod = "q"; else if (spr === "s") UE.sMod = "s"; }
  else UE.text = UE.texte[neu] || "";
  zeige();
}
function uebersetzer() {
  // Bei jeder Tolkien-Sprache steht in Klammern, wer sie spricht
  const opt = (sel, nur) => Object.entries(SPRACHEN).filter(([k]) => !nur || nur.includes(k)).map(([k, v]) => `<option value="${k}" ${k === sel ? "selected" : ""}>${v.name}${v.wer ? " (" + v.wer + ")" : ""}</option>`).join("");
  const tabs = [["woerter", "Wörter"], ["schrift", "Schrift"], ["laut", "Aussprache"], ["liste", "Wörterbuch"]];
  let inhalt = "";
  if (UE.tab === "woerter") {
    const r = uebersetze(UE.text, UE.von, UE.nach);
    const ziel = TOLKIEN_SPR.includes(UE.nach) ? UE.nach : UE.von;
    const fehlen = r.teile.filter(t => t.w && !t.treffer).length;
    inhalt = `
    <div class="ue-zeile"><select onchange="UE.von=this.value;ueRichtung();zeige()">${opt(UE.von)}</select>
      <button class="ue-tausch" onclick="[UE.von,UE.nach]=[UE.nach,UE.von];UE.text=uebersetze(UE.text,UE.nach,UE.von).ergebnis.replace(/[‹›]/g,'');zeige()" title="Richtung tauschen">⇄</button>
      <select onchange="UE.nach=this.value;ueRichtung();zeige()">${opt(UE.nach)}</select></div>
    ${SPRACHEN[ziel].info ? `<p class="hinweis"><b>${SPRACHEN[ziel].name}</b> (gesprochen von: ${SPRACHEN[ziel].wer}): ${SPRACHEN[ziel].info}</p>` : ""}
    <div class="ue-box"><div class="ue-lab">Dein Text</div><textarea id="ue-ein" rows="4" placeholder="Wort oder ganzer Satz, z. B. Freund, tritt ein" oninput="UE.text=this.value;ueAktualisiere()">${esc(UE.text)}</textarea></div>
    <div class="ue-box" id="ue-aus">${ueAusgabe(r, fehlen)}</div>
    <div class="titelzeile">Berühmte Sätze</div>
    <div class="liste">${SAETZE.map((x, i) => `<a href="javascript:void 0" onclick="ueSatz(${i})"><span style="flex:1"><b>${esc(x.t)}</b><br><small>${esc(x.de)}</small></span><small>${SPRACHEN[x.s].name}<br>(${SPRACHEN[x.s].wer})</small></a>`).join("")}</div>`;
  } else if (UE.tab === "schrift") {
    const ein = UE.text || "Mellon";
    const S = SCHRIFTEN[UE.schrift] || SCHRIFTEN.tengwar; const istT = UE.schrift === "tengwar";
    const fertig = UE.rueck ? S.rueck(ein) : S.hin(ein);
    inhalt = `
    <div class="ue-zeile"><select onchange="UE.schrift=this.value;UE.rueck=false;UE.text='';zeige()">${Object.entries(SCHRIFTEN).map(([k, x]) => `<option value="${k}" ${k === UE.schrift ? "selected" : ""}>${x.name}</option>`).join("")}</select>
    ${istT ? `<select onchange="UE.sMod=this.value;zeige()">${Object.entries(TMODI).map(([k, m]) => `<option value="${k}" ${UE.sMod === k ? "selected" : ""}>${m.name}</option>`).join("")}</select>` : ""}</div>
    <div class="ue-zeile"><button class="knopf ${!UE.rueck ? "gold" : ""}" onclick="UE.rueck=false;UE.text='';zeige()">Unsere Schrift → ${S.kurz}</button><button class="knopf ${UE.rueck ? "gold" : ""}" onclick="UE.rueck=true;UE.text='';zeige()">${S.kurz} → unsere Schrift</button></div>
    <div class="ue-box"><div class="ue-lab">${UE.rueck ? "Zeichen antippen" : "Dein Text (z. B. dein Name)"}</div>
      ${UE.rueck ? `<div class="${S.klasse} ue-gross" id="ue-ein-z">${esc(UE.text) || "&nbsp;"}</div>${tastatur()}` : `<textarea id="ue-ein" rows="4" placeholder="Wort, Name oder ganzer Satz" oninput="UE.text=this.value;ueAktualisiere()">${esc(UE.text)}</textarea>`}</div>
    <div class="ue-box"><div class="ue-lab">${UE.rueck ? "In unserer Schrift" : "In " + S.kurz}</div><div id="ue-aus" class="${UE.rueck ? "" : S.klasse} ue-gross">${esc(fertig)}</div></div>
    <p class="hinweis">${istT ? T_HINWEIS[UE.sMod] || "" : ""}${S.hinweis}</p>
    ${istT ? tRegeln() : ""}
    <div class="box"><h2>Weitere Schriften aus Tolkiens Welt</h2>${WEITERE_SCHRIFTEN.map(([n, t]) => `<div class="ue-regel"><b>${n}</b><span>${t}</span></div>`).join("")}</div>`;
  } else if (UE.tab === "laut") {
    const ein = UE.text || "Elen síla lúmenn' omentielvo";
    inhalt = `
    <div class="ue-zeile"><select onchange="UE.aSpr=this.value;zeige()">${opt(UE.aSpr, TOLKIEN_SPR)}</select></div>
    <div class="ue-box"><div class="ue-lab">Wort oder Satz in ${SPRACHEN[UE.aSpr].name}</div><textarea id="ue-ein" rows="4" placeholder="Wort oder ganzer Satz" oninput="UE.text=this.value;ueAktualisiere()">${esc(UE.text || ein)}</textarea>
      ${SAETZE.filter(x => x.s === UE.aSpr).length ? `<div class="ue-chips">${SAETZE.filter(x => x.s === UE.aSpr).map(x => `<button onclick="UE.text=${esc(JSON.stringify(x.t))};zeige()">${esc(x.t.length > 34 ? x.t.slice(0, 32) + "…" : x.t)}</button>`).join("")}</div>` : ""}</div>
    <div class="ue-box"><div class="ue-lab">So spricht man es (betonte Silbe gross)</div><div id="ue-aus" class="ue-gross">${esc(aussprache(UE.text || ein, UE.aSpr))}</div>
      <button class="knopf" style="margin-top:10px" onclick="vorlesen()">🔊 Vorlesen</button></div>
    <div class="box"><h2>Regeln zur Aussprache</h2>${LAUTHINWEISE.map(([a, b]) => `<div class="ue-regel"><b>${a}</b><span>${b}</span></div>`).join("")}
    <p class="hinweis">Die Vorlese-Stimme ist deutsch. Sie liest die Lautschrift, klingt also nur ungefähr elbisch.</p></div>`;
  } else {
    const nach = {}; WB.forEach(e => (nach[e.s] = nach[e.s] || []).push(e));
    inhalt = `<p class="hinweis">${WB.length} Wörter und ${SAETZE.length} Sätze. ✓ = von Tolkien belegt, ~ = unsicher oder aus späteren Quellen.</p>
    ${TOLKIEN_SPR.map(s => `<div class="titelzeile">${SPRACHEN[s].name} – gesprochen von ${SPRACHEN[s].wer} (${(nach[s] || []).length} Wörter)</div>
      <div class="ue-woerter">${(nach[s] || []).slice().sort((x, y) => x.w.localeCompare(y.w, "de")).map(e => `<div><b>${esc(e.w)}</b> <span>${esc(e.de.join(", "))}</span> <small>${e.ok ? "✓" : "~"}</small></div>`).join("")}</div>`).join("")}`;
  }
  return `<h1 class="kopfz serif">🗣️ Sprachen von Arda</h1>
  <div class="ue-tabs">${tabs.map(([k, n]) => `<button class="${UE.tab === k ? "an" : ""}" onclick="ueTab('${k}')">${n}</button>`).join("")}</div>${inhalt}`;
}
function ueAusgabe(r, fehlen) {
  const zielName = SPRACHEN[UE.nach].name;
  if (!UE.text.trim()) return `<div class="ue-lab">${zielName}</div><div class="leer">Schreib oben etwas hinein.</div>`;
  const tw = TOLKIEN_SPR.includes(UE.nach) ? r.ergebnis.replace(/[‹›]/g, "") : "";
  return `<div class="ue-lab">${zielName}</div><div class="ue-gross"><b>${esc(r.ergebnis)}</b></div>
  ${r.satz ? `<div class="ue-wort">✓ Bekannter Satz von Tolkien${r.satz.s !== UE.nach && TOLKIEN_SPR.includes(UE.von) ? "" : ""}</div>` :
    `<div class="ue-wort">${r.teile.filter(t => t.w).map(t => t.treffer ? `<span><b>${esc(t.treffer.aus.w)}</b> = ${esc(t.treffer.aus.de.join(", "))} ${t.treffer.aus.ok ? "✓" : "~"}</span>` : `<span class="fehlt">«${esc(t.w)}» unbekannt</span>`).join(" · ")}</div>
    ${fehlen ? `<div class="ue-wort">‹…› = kein Wort bekannt. Tolkien hat nicht für alles ein Wort erfunden.</div>` : ""}`}
  ${tw ? `<div class="ue-wort"><div class="teng" style="font-size:28px;margin-top:6px">${esc(tengwar(tw, UE.nach === "q" ? "q" : "s"))}</div>Aussprache: <b>${esc(aussprache(tw, UE.nach))}</b></div>` : ""}
  ${tw ? `<div class="ue-zeile" style="margin-top:10px"><button class="knopf" onclick="ueTab('laut')">🔊 Aussprache dieses Satzes</button><button class="knopf" onclick="ueTab('schrift')">✍️ In Schrift umwandeln</button></div>` : ""}
  ${zweiteElbensprache()}
  ${kiVergleich()}`;
}
// Idee von learningelvish: Quenya und Sindarin nebeneinander zeigen
function zweiteElbensprache() {
  if (TOLKIEN_SPR.includes(UE.von) || !["q", "s"].includes(UE.nach)) return "";
  const andere = UE.nach === "q" ? "s" : "q";
  const r2 = uebersetze(UE.text, UE.von, andere);
  return `<div class="ue-wort"><span class="ue-lab">Zum Vergleich auf ${SPRACHEN[andere].name} (${SPRACHEN[andere].wer})</span><br><b>${esc(r2.ergebnis)}</b>
    <span class="teng" style="font-size:22px;margin-left:8px">${esc(tengwar(r2.ergebnis.replace(/[‹›]/g, ""), andere))}</span></div>`;
}
// Knöpfe zu KI-Übersetzern (Text wird bei Polytranslator direkt mitgegeben)
function kiVergleich() {
  const quelle = { de: "deu_Latn", en: "eng_Latn" }[UE.von];
  const ziel = { q: "qya_Latn", s: "sjn_Latn" }[UE.nach];
  const links = [];
  if (quelle && ziel) links.push(["Polytranslator (KI, gratis)", `https://www.polytranslator.com/de/elvish/#src=${quelle}&tgt=${ziel}&q=${encodeURIComponent(UE.text)}`]);
  else links.push(["Polytranslator (KI, gratis)", "https://www.polytranslator.com/de/elvish/"]);
  links.push(["Mr. Dialect " + (UE.nach === "s" ? "Sindarin" : "Quenya") + " (KI, gratis)", UE.nach === "s" ? "https://mr-dialect.com/deutsch-sindarin-uebersetzer/" : "https://mr-dialect.com/deutsch-quenya-uebersetzer/"]);
  links.push(["Learningelvish (KI, nur Premium)", "https://learningelvish.com/de/translate"]);
  return `<div class="ue-wort"><span class="ue-lab">Mit KI-Übersetzern vergleichen</span><br>${links.map(([n, u]) => `<a class="l" href="${u}" target="_blank" rel="noopener">${n} ↗</a>`).join("<br>")}
  <br><small>KI bildet fehlende Wörter nach Tolkiens Grammatik neu. Das ist eine Rekonstruktion, kein echtes Tolkien-Elbisch. Für ein Tattoo oder eine Gravur lieber von Fachleuten prüfen lassen.</small></div>`;
}
// Nur das Ergebnis neu zeichnen, damit das Eingabefeld den Fokus behält
function ueAktualisiere() {
  const aus = document.getElementById("ue-aus"); if (!aus) return;
  if (UE.tab === "woerter") { const r = uebersetze(UE.text, UE.von, UE.nach); aus.innerHTML = ueAusgabe(r, r.teile.filter(t => t.w && !t.treffer).length); }
  else if (UE.tab === "schrift") aus.textContent = (SCHRIFTEN[UE.schrift] || SCHRIFTEN.tengwar).hin(UE.text);
  else if (UE.tab === "laut") aus.textContent = aussprache(UE.text, UE.aSpr);
}
// Eine Seite muss immer Deutsch/Englisch sein, die andere eine Tolkien-Sprache
function ueRichtung() {
  const t = (x) => TOLKIEN_SPR.includes(x);
  if (t(UE.von) && t(UE.nach)) UE.nach = "de";
  if (!t(UE.von) && !t(UE.nach)) UE.nach = "s";
}
function ueSatz(i) { const x = SAETZE[i]; UE.von = x.s; UE.nach = "de"; UE.text = x.t; zeige(); }
// Alle Schriften: Name, CSS-Klasse, Umwandlung hin und zurück, Tasten für den Rückweg
const SCHRIFTEN = {
  tengwar: { name: "Tengwar (Elbenschrift – Elben, Dúnedain)", kurz: "Tengwar", klasse: "teng", hin: (t) => tengwar(t, UE.sMod), rueck: (t) => tengwarLesen(t, UE.sMod),
    hinweis: "Schrift: Alcarin Tengwar von Toshi Omagari (freie Lizenz OFL).",
    tasten: () => tengwarTasten(UE.sMod) },
  cirth: { name: "Cirth (Zwergenrunen – Angerthas Moria)", kurz: "Cirth", klasse: "cirth", hin: cirth, rueck: cirthLesen,
    hinweis: "Die Cirth erfand der Elb Daeron. Die Zwerge übernahmen sie als Angerthas Moria – so steht es im Buch von Mazarbul und auf Balins Grab. Schrift: Constructium von Kreative Software (freie Lizenz OFL).",
    tasten: () => Object.entries(CIRTH_RUECK).map(([c, l]) => [chr(+c), l]) },
  runen: { name: "Hobbit-Runen (Thrórs Karte – altenglisch)", kurz: "Hobbit-Runen", klasse: "rune", hin: runen, rueck: runenLesen,
    hinweis: "Für die Karte im «Hobbit» nahm Tolkien altenglische Runen statt der Cirth. Schrift: Noto Sans Runic (freie Lizenz OFL).",
    tasten: () => Object.entries(RUNEN_RUECK).map(([r, l]) => [r, l]) }
};
const WEITERE_SCHRIFTEN = [
  ["Sarati", "Die erste Schrift überhaupt, erfunden vom Elben Rúmil in Valinor. Fëanor entwickelte daraus die Tengwar. Keine freie Computerschrift vorhanden."],
  ["Tengwar-Modi", "Dieselben Zeichen werden je nach Sprache anders benutzt: Quenya-Art, Sindarin-Art (Beleriand-Modus mit eigenen Vokal-Zeichen), Englisch, Schwarze Sprache (Ring-Inschrift)."],
  ["Angerthas Daeron / Erebor", "Ältere und spätere Formen der Cirth. Die Zwerge vom Erebor änderten einige Zeichen."],
  ["Khuzdul-Zeichen", "Die Zwerge schrieben ihre geheime Sprache nur selten. Bekannt sind nur Inschriften wie auf Balins Grab."]
];
function tastatur() {
  const S = SCHRIFTEN[UE.schrift] || SCHRIFTEN.tengwar;
  return `<div class="ue-tasten">${S.tasten().map(([z, n, ein]) => `<button class="${S.klasse}" onclick="ueTaste('${ein || z}')"><span>${z}</span><small>${n}</small></button>`).join("")}
  <button onclick="ueTaste(' ')"><span>␣</span><small>Abstand</small></button><button onclick="ueTaste('⌫')"><span>⌫</span><small>löschen</small></button></div>`;
}
function ueTaste(z) {
  UE.text = z === "⌫" ? [...UE.text].slice(0, -1).join("") : UE.text + z;
  document.getElementById("ue-ein-z").textContent = UE.text || "\u00a0";
  document.getElementById("ue-aus").textContent = (SCHRIFTEN[UE.schrift] || SCHRIFTEN.tengwar).rueck(UE.text);
}
function vorlesen() {
  const t = document.getElementById("ue-aus")?.textContent || ""; if (!("speechSynthesis" in window) || !t) return;
  speechSynthesis.cancel();
  const u = new SpeechSynthesisUtterance(t.toLowerCase().replace(/-/g, "")); u.lang = "de-DE"; u.rate = 0.8; speechSynthesis.speak(u);
}
