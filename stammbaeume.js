// ===== Stammbäume: Familien (Häuser) und Völker (Arten) =====
// Aufbau eines Eintrags: { name, ref (Seite), partner, notiz, kinder: [...], luecke: true = viele Generationen dazwischen }
// gruppe "familie" = Häuser und Familien, "volk" = Herkunft der Völker und Arten
// Quellen: «Der Herr der Ringe», Anhänge A und C; «Das Silmarillion»; «Nachrichten aus Mittelerde».

const ersetzeBaum = (b) => { const i = STAMMBAEUME.findIndex(x => x.id === b.id); if (i >= 0) STAMMBAEUME[i] = b; else STAMMBAEUME.push(b); };

// ---------- ELBEN: Haus Finwë ausführlich ----------
ersetzeBaum({ id: "finwe", gruppe: "familie", volk: "Elben", titel: "Haus Finwë (Noldor)", wurzel:
  { name: "Finwë", ref: "finwe", partner: "Míriel, dann Indis", notiz: "Hochkönig der Noldor", kinder: [
    { name: "Fëanor", ref: "feanor", partner: "Nerdanel", notiz: "Sohn der Míriel", kinder: [
      { name: "Maedhros" }, { name: "Maglor" }, { name: "Celegorm" }, { name: "Caranthir" },
      { name: "Curufin", kinder: [ { name: "Celebrimbor", notiz: "schmiedete die Ringe" } ] },
      { name: "Amrod und Amras", notiz: "Zwillinge" } ] },
    { name: "Fingolfin", ref: "fingolfin", partner: "Anairë", notiz: "Sohn der Indis", kinder: [
      { name: "Fingon", kinder: [ { name: "Gil-galad", notiz: "nach dem «Silmarillion»" } ] },
      { name: "Turgon", partner: "Elenwë", kinder: [ { name: "Idril", partner: "Tuor (Mensch)", kinder: [ { name: "Eärendil", ref: "earendil", partner: "Elwing" } ] } ] },
      { name: "Aredhel", partner: "Eöl (Dunkelelb)", kinder: [ { name: "Maeglin", notiz: "verriet Gondolin" } ] },
      { name: "Argon" } ] },
    { name: "Finarfin", partner: "Eärwen (Telerin)", notiz: "Sohn der Indis", kinder: [
      { name: "Finrod", notiz: "Felagund" }, { name: "Orodreth", kinder: [ { name: "Finduilas" } ] }, { name: "Angrod" }, { name: "Aegnor" },
      { name: "Galadriel", ref: "galadriel", partner: "Celeborn", kinder: [ { name: "Celebrían", partner: "Elrond" } ] } ] },
    { name: "Findis" }, { name: "Írimë (Lalwen)" }
  ] } });

// ---------- ELBEN: Haus Oropher (Düsterwald) ----------
ersetzeBaum({ id: "oropher", gruppe: "familie", volk: "Elben", titel: "Haus Oropher (Düsterwald)", wurzel:
  { name: "Oropher", notiz: "König der Waldelben, fiel im Letzten Bündnis", kinder: [
    { name: "Thranduil", ref: "thranduil", notiz: "Elbenkönig im Düsterwald", kinder: [ { name: "Legolas", ref: "legolas", notiz: "Gefährte des Rings" } ] } ] } });

// ---------- MENSCHEN: Haus Bëor ----------
ersetzeBaum({ id: "beor", gruppe: "familie", volk: "Menschen", titel: "Haus Bëor (Edain)", wurzel:
  { name: "Bëor der Alte", notiz: "führte sein Volk nach Beleriand", kinder: [
    { luecke: true, name: "Fürsten des Hauses Bëor", kinder: [
      { name: "Boromir (Edain)", kinder: [ { name: "Bregor", kinder: [
        { name: "Bregolas", kinder: [
          { name: "Baragund", kinder: [ { name: "Morwen", partner: "Húrin", kinder: [ { name: "Túrin", ref: "turin" }, { name: "Niënor" } ] } ] },
          { name: "Belegund", kinder: [ { name: "Rían", partner: "Huor", kinder: [ { name: "Tuor", ref: "tuor", partner: "Idril" } ] } ] } ] },
        { name: "Barahir", partner: "Emeldir", kinder: [ { name: "Beren", ref: "beren", partner: "Lúthien", kinder: [ { name: "Dior", partner: "Nimloth" } ] } ] } ] } ] } ] } ] } });

// ---------- MENSCHEN: Gondor und Arnor ----------
ersetzeBaum({ id: "elendil", gruppe: "familie", volk: "Menschen", titel: "Elendil: Könige von Arnor und Gondor", wurzel:
  { name: "Elendil", ref: "elendil", notiz: "Nachkomme von Elros, Hochkönig", kinder: [
    { name: "Isildur", ref: "isildur", notiz: "Arnor", kinder: [
      { name: "Elendur, Aratan, Ciryon", notiz: "fielen auf den Schwertelfeldern" },
      { name: "Valandil", notiz: "König von Arnor", kinder: [ { luecke: true, name: "Könige von Arnor und Arthedain", kinder: [
        { name: "Arvedui", notiz: "letzter König des Nordens", kinder: [ { luecke: true, name: "Häuptlinge der Dúnedain", kinder: [
          { name: "Arathorn II.", partner: "Gilraen", kinder: [ { name: "Aragorn", ref: "aragorn", partner: "Arwen", notiz: "König Elessar", kinder: [ { name: "Eldarion", notiz: "und mehrere Töchter" } ] } ] } ] } ] } ] } ] } ] },
    { name: "Anárion", notiz: "Gondor", kinder: [ { name: "Meneldil", kinder: [ { luecke: true, name: "Könige von Gondor", kinder: [
      { name: "Eärnil II.", kinder: [ { name: "Eärnur", notiz: "letzter König von Gondor (2050 D.Z.)" } ] } ] } ] } ] }
  ] } });
ersetzeBaum({ id: "truchsesse", gruppe: "familie", volk: "Menschen", titel: "Truchsesse von Gondor", wurzel:
  { name: "Mardil Voronwe", notiz: "erster herrschender Truchsess", kinder: [ { luecke: true, name: "Herrschende Truchsesse", kinder: [
    { name: "Ecthelion II.", kinder: [ { name: "Denethor II.", ref: "denethor", partner: "Finduilas von Dol Amroth", kinder: [
      { name: "Boromir", ref: "boromir" }, { name: "Faramir", ref: "faramir", partner: "Éowyn", notiz: "Fürst von Ithilien", kinder: [ { name: "Elboron" } ] } ] } ] } ] } ] } });

// ---------- MENSCHEN: Rohan ----------
ersetzeBaum({ id: "rohan", gruppe: "familie", volk: "Menschen", titel: "Könige der Mark (Rohan)", wurzel:
  { name: "Eorl der Junge", notiz: "erster König, ritt 2510 D.Z. zum Feld von Celebrant", kinder: [
    { name: "Brego", notiz: "erbaute Meduseld", kinder: [ { name: "Aldor der Alte", kinder: [ { luecke: true, name: "Fréa, Fréawine, Goldwine, Déor", kinder: [
      { name: "Gram", kinder: [
        { name: "Helm Hammerhand", notiz: "Ende der ersten Linie", kinder: [ { name: "Haleth" }, { name: "Háma" } ] },
        { name: "Hild", notiz: "Helms Schwester", kinder: [ { name: "Fréaláf", notiz: "Beginn der zweiten Linie", kinder: [ { luecke: true, name: "Brytta, Walda, Folca, Folcwine, Fengel", kinder: [
          { name: "Thengel", partner: "Morwen von Lossarnach", kinder: [
            { name: "Théoden", ref: "theoden", partner: "Elfhild", kinder: [ { name: "Théodred", notiz: "fiel an den Furten des Isen" } ] },
            { name: "Théodwyn", partner: "Éomund", kinder: [
              { name: "Éomer", ref: "eomer", partner: "Lothíriel", kinder: [ { name: "Elfwine der Schöne" } ] },
              { name: "Éowyn", ref: "eowyn", partner: "Faramir" } ] } ] } ] } ] } ] } ] } ] } ] } ] } ] } });

// ---------- ZWERGE: Durins Haus bis ins letzte Glied ----------
ersetzeBaum({ id: "durin", gruppe: "familie", volk: "Zwerge", titel: "Durins Haus (Zwerge)", wurzel:
  { name: "Durin I.", ref: "durin", notiz: "der Unsterbliche, ältester der Sieben Väter", kinder: [ { luecke: true, name: "Durin II. bis Durin V.", kinder: [
    { name: "Durin VI.", notiz: "vom Balrog erschlagen (1980 D.Z.)", kinder: [ { name: "Náin I.", notiz: "fiel 1981 in Moria", kinder: [
      { name: "Thráin I.", notiz: "gründete Erebor, fand den Arkenstein", kinder: [ { name: "Thorin I.", notiz: "zog ins Graue Gebirge", kinder: [
        { name: "Glóin", kinder: [ { name: "Óin", kinder: [ { name: "Náin II.", kinder: [
          { name: "Dáin I.", notiz: "von einem Kaltdrachen getötet (2589)", kinder: [
            { name: "Thrór", ref: "thror", notiz: "König unter dem Berg, von Azog getötet", kinder: [
              { name: "Thráin II.", ref: "thrain", kinder: [
                { name: "Thorin II. Eichenschild", ref: "thorin", notiz: "fiel in der Schlacht der Fünf Heere" },
                { name: "Frerin", notiz: "fiel in Azanulbizar" },
                { name: "Dís", notiz: "eine der wenigen bekannten Zwergenfrauen", kinder: [ { name: "Fíli", ref: "fili-kili" }, { name: "Kíli", ref: "fili-kili" } ] } ] } ] },
            { name: "Frór", notiz: "von einem Drachen getötet" },
            { name: "Grór", notiz: "Herr der Eisenberge", kinder: [ { name: "Náin", notiz: "fiel in Azanulbizar", kinder: [
              { name: "Dáin II. Eisenfuss", ref: "dain", notiz: "König unter dem Berg nach Thorin", kinder: [
                { name: "Thorin III. Steinhelm", kinder: [ { luecke: true, name: "Nachfahren", kinder: [ { name: "Durin VII.", notiz: "der Letzte, führte die Zwerge zurück nach Moria" } ] } ] } ] } ] } ] } ] },
          { name: "Borin", kinder: [ { name: "Farin", kinder: [
            { name: "Fundin", notiz: "fiel in Azanulbizar", kinder: [ { name: "Balin", ref: "balin", notiz: "Herr von Moria" }, { name: "Dwalin", ref: "dwalin" } ] },
            { name: "Gróin", kinder: [ { name: "Óin", ref: "oin" }, { name: "Glóin", ref: "gloin", kinder: [ { name: "Gimli", ref: "gimli", notiz: "Elbenfreund, Gefährte des Rings" } ] } ] } ] } ] } ] } ] } ] } ] } ] } ] } ] } ] } ] } });

// ---------- HOBBITS ----------
ersetzeBaum({ id: "tuk", gruppe: "familie", volk: "Hobbits", titel: "Tuk, Beutlin und Brandybock (Hobbits)", wurzel:
  { name: "Gerontius Tuk", partner: "Adamanta Dickbauch", notiz: "der Alte Tuk, wurde 130 Jahre alt", kinder: [
    { name: "Isengrim III." },
    { name: "Hildigrim", kinder: [ { name: "Adalgrim", kinder: [
      { name: "Paladin II.", partner: "Eglantine Banks", kinder: [ { name: "Perle, Pimpernel, Pervinca" }, { name: "Peregrin (Pippin)", ref: "pippin", partner: "Diamant von Langcleeve", notiz: "Thain des Auenlandes", kinder: [ { name: "Faramir Tuk" } ] } ] },
      { name: "Esmeralda", partner: "Saradoc Brandybock", kinder: [ { name: "Meriadoc (Merry)", ref: "merry", partner: "Estella Bolger", notiz: "Herr von Bockland" } ] } ] } ] },
    { name: "Belladonna", partner: "Bungo Beutlin", kinder: [ { name: "Bilbo Beutlin", ref: "bilbo", notiz: "fand den Einen Ring" } ] },
    { name: "Mirabella", partner: "Gorbadoc Brandybock", kinder: [
      { name: "Rorimac", kinder: [ { name: "Saradoc", partner: "Esmeralda Tuk", kinder: [ { name: "Meriadoc (Merry)", ref: "merry" } ] } ] },
      { name: "Primula", partner: "Drogo Beutlin", notiz: "ertranken im Brandywein", kinder: [ { name: "Frodo Beutlin", ref: "frodo", notiz: "Ringträger" } ] } ] },
    { name: "Donnamira, Isembold, Isumbras, Isembard, Hildifons" }
  ] } });
ersetzeBaum({ id: "gamdschie", gruppe: "familie", volk: "Hobbits", titel: "Familie Gamdschie (Hobbits)", wurzel:
  { name: "Hob Gammidge", notiz: "der Seiler", kinder: [ { luecke: true, name: "Seiler-Familie aus Dachsbau", kinder: [
    { name: "Hobson Gamdschie", notiz: "«Seil-Hob»", kinder: [
      { name: "Hamfast «Ohm» Gamdschie", ref: "hamfast", partner: "Glöckchen Gutleib", notiz: "Gärtner in Beutelsend", kinder: [
        { name: "Hamson" }, { name: "Halfred" }, { name: "Daisy" }, { name: "May" }, { name: "Marigold", partner: "Tolman Hüttinger" },
        { name: "Samweis", ref: "sam", partner: "Rosie Hüttinger", notiz: "Bürgermeister, Ringträger", kinder: [
          { name: "Elanor die Schöne", notiz: "erhielt das Rote Buch" }, { name: "Frodo" }, { name: "Rosie" }, { name: "Merry" }, { name: "Pippin" },
          { name: "Goldlöckchen" }, { name: "Hamfast" }, { name: "Daisy" }, { name: "Primrose" }, { name: "Bilbo" }, { name: "Rubinie" }, { name: "Robin" }, { name: "Tolman" } ] } ] } ] } ] } ] } });

// ---------- ORKS (Familie) ----------
ersetzeBaum({ id: "azog", gruppe: "familie", volk: "Orks", titel: "Azogs Sippe (Orks)", wurzel:
  { name: "Azog", ref: "azog", notiz: "Ork von Moria, tötete Thrór; fiel 2799 D.Z. durch Dáin", kinder: [
    { name: "Bolg", ref: "bolg", notiz: "führte die Orks in der Schlacht der Fünf Heere" } ] } });

// ====================== VÖLKER UND ARTEN ======================
ersetzeBaum({ id: "v-elben", gruppe: "volk", titel: "Die Völker der Elben", wurzel:
  { name: "Quendi", ref: "elben", notiz: "erwachten am See Cuiviénen", kinder: [
    { name: "Eldar", notiz: "folgten dem Ruf der Valar nach Westen", kinder: [
      { name: "Vanyar", ref: "vanyar", notiz: "König Ingwë · Lichtelben, blieben in Valinor" },
      { name: "Noldor", ref: "noldor", notiz: "König Finwë · Tiefelben, die Kundigen", kinder: [ { name: "Noldor in Mittelerde", notiz: "Exil: Fëanor, Fingolfin, Galadriel" } ] },
      { name: "Teleri", ref: "teleri", notiz: "die Letzten, Elwë und Olwë", kinder: [
        { name: "Falmari", notiz: "Seeelben von Alqualonde (König Olwë)" },
        { name: "Sindar", ref: "sindar", notiz: "Grauelben, blieben bei Elwë (Thingol)", kinder: [ { name: "Falathrim", notiz: "Küstenelben, Círdan" } ] },
        { name: "Nandor", notiz: "verliessen den Zug unter Lenwë", kinder: [ { name: "Laiquendi", notiz: "Grünelben von Ossiriand" }, { name: "Waldelben (Silvan)", ref: "waldelben", notiz: "Düsterwald, Lórien" } ] } ] } ] },
    { name: "Avari", ref: "avari", notiz: "die Unwilligen, blieben im Osten", kinder: [ { name: "Waldelben (Silvan)", ref: "waldelben", notiz: "teilweise" } ] },
    { name: "Halbelben", ref: "halbelben", notiz: "Kinder von Elben und Menschen: Elrond, Elros, Arwen" },
    { name: "Orks", ref: "orks", notiz: "nach einer Überlieferung von Morgoth verdorbene Elben" }
  ] } });
ersetzeBaum({ id: "v-menschen", gruppe: "volk", titel: "Die Völker der Menschen", wurzel:
  { name: "Menschen (Atani)", ref: "menschen", notiz: "erwachten in Hildórien beim ersten Sonnenaufgang", kinder: [
    { name: "Edain", notiz: "Elbenfreunde des Ersten Zeitalters", kinder: [
      { name: "Haus Bëor", notiz: "Beren, Barahir" }, { name: "Haladin (Haus Haleth)" }, { name: "Haus Hador", notiz: "Húrin, Tuor" },
      { name: "Númenórer", notiz: "Menschen von Westernis, Zweites Zeitalter", kinder: [
        { name: "Getreue", notiz: "Elendil", kinder: [ { name: "Dúnedain", ref: "dunedain", notiz: "Gondor und Arnor", kinder: [ { name: "Waldläufer des Nordens", notiz: "Aragorn" }, { name: "Gondorianer", notiz: "Boromir, Faramir" } ] } ] },
        { name: "Schwarze Númenórer", notiz: "dienten Sauron", kinder: [ { name: "Korsaren von Umbar" }, { name: "Mund Saurons" } ] } ] } ] },
    { name: "Mittlere Menschen", notiz: "mit den Edain verwandt", kinder: [
      { name: "Éothéod", kinder: [ { name: "Rohirrim", ref: "rohirrim", notiz: "Reitervolk von Rohan" } ] },
      { name: "Menschen von Thal und Seestadt", notiz: "Bard" }, { name: "Beorninger", ref: "beorninger" }, { name: "Waldmenschen" }, { name: "Breeländer" } ] },
    { name: "Drúedain", ref: "druedain", notiz: "Woses, Wilde Menschen" },
    { name: "Dunländer", notiz: "Feinde Rohans" },
    { name: "Menschen der Berge", notiz: "brachen ihren Eid an Isildur", kinder: [ { name: "Die Armee der Toten", ref: "armee-der-toten" } ] },
    { name: "Menschen der Finsternis", notiz: "dienten Morgoth oder Sauron", kinder: [ { name: "Ostlinge", ref: "ostlinge", notiz: "Balchoth, Wagenfahrer" }, { name: "Haradrim", ref: "haradrim", notiz: "Südländer mit Mûmakil" }, { name: "Variags von Khand" } ] }
  ] } });
ersetzeBaum({ id: "v-zwerge", gruppe: "volk", titel: "Die Völker der Zwerge", wurzel:
  { name: "Die Sieben Väter", ref: "zwerge", notiz: "von Aulë geschaffen, schliefen bis nach dem Erwachen der Elben", kinder: [
    { name: "Langbärte", notiz: "Durins Volk: Khazad-dûm, Erebor, Eisenberge", kinder: [ { name: "Durins Haus", notiz: "Thorin, Balin, Gimli" } ] },
    { name: "Feuerbärte", notiz: "Nogrod in den Blauen Bergen" },
    { name: "Breitbeine", notiz: "Belegost in den Blauen Bergen" },
    { name: "Eisenfäuste", notiz: "im fernen Osten" }, { name: "Steifbärte", notiz: "im fernen Osten" },
    { name: "Schwarzlocken", notiz: "im fernen Osten" }, { name: "Steinfüsse", notiz: "im fernen Osten" },
    { name: "Kleinzwerge", notiz: "Ausgestossene, Mîm und seine Söhne" }
  ] } });
ersetzeBaum({ id: "v-orks", gruppe: "volk", titel: "Orks, Trolle und Kreaturen des Feindes", wurzel:
  { name: "Morgoth", ref: "morgoth", notiz: "konnte nichts Eigenes erschaffen, nur verderben", kinder: [
    { name: "Orks", ref: "orks", notiz: "aus gefangenen Elben gezüchtet (eine von Tolkiens Erklärungen)", kinder: [
      { name: "Orks des Nebelgebirges", notiz: "Bilwisse: Gundabad, Moria, Goblinstadt", kinder: [ { name: "Azog und Bolg" }, { name: "Der Grosse Bilwiss" }, { name: "Golfimbul" } ] },
      { name: "Orks von Mordor", notiz: "Snagas, Kriegsorks", kinder: [ { name: "Shagrat, Gorbag" }, { name: "Gothmog (Film)", ref: "gothmog-ork" } ] },
      { name: "Uruk-hai", ref: "uruk-hai", notiz: "grosse schwarze Orks, ab 2475 D.Z. aus Mordor", kinder: [
        { name: "Uruk-hai von Isengart", notiz: "Sarumans Weisse Hand", kinder: [ { name: "Uglúk" }, { name: "Lurtz (Film)", ref: "lurtz" } ] } ] },
      { name: "Halb-Orks", notiz: "Saruman kreuzte Orks und Menschen" },
      { name: "Adar (Serie)", ref: "adar", notiz: "«Ringe der Macht»: ein verdorbener Elb, Vater der Uruks" } ] },
    { name: "Trolle", ref: "trolle", notiz: "nach den Ents gebildet", kinder: [
      { name: "Steintrolle", notiz: "Bert, Tom und Bill im «Hobbit»" }, { name: "Höhlentrolle" }, { name: "Bergtrolle" }, { name: "Olog-hai", notiz: "von Sauron, ertragen die Sonne" } ] },
    { name: "Drachen", notiz: "Glaurung, Ancalagon, später Smaug" },
    { name: "Werwölfe und Wargs", notiz: "Draugluin, Carcharoth" },
    { name: "Balrogs", notiz: "verdorbene Maiar, Gothmog, Durins Fluch" }
  ] } });
ersetzeBaum({ id: "v-hobbits", gruppe: "volk", titel: "Die Hobbits und ihre Stämme", wurzel:
  { name: "Hobbits", ref: "hobbits", notiz: "Halblinge, mit den Menschen verwandt, aus dem Anduin-Tal", kinder: [
    { name: "Harfüsse", ref: "harfuesse", notiz: "die häufigsten, braunhäutig, lebten in Höhlen", kinder: [ { name: "Gamdschies" } ] },
    { name: "Starren", notiz: "kräftiger, mochten Flüsse und Boote", kinder: [ { name: "Brandybocks (teilweise)" }, { name: "Sméagol (Gollum) und Déagol", ref: "gollum" } ] },
    { name: "Falbhäute", notiz: "hellhäutig, abenteuerlustig, mochten Bäume", kinder: [ { name: "Tuks" }, { name: "Brandybocks" } ] }
  ] } });

// Bestehende alte Bäume einer Gruppe zuordnen
STAMMBAEUME.forEach(b => {
  if (!b.gruppe) b.gruppe = "familie";
  if (!b.volk) b.volk = { thingol: "Elben", elros: "Menschen", hador: "Menschen" }[b.id] || "Elben";
});
// Reihenfolge: zuerst Familien (nach Volk), dann Völker
const VOLK_REIHE = ["Elben", "Menschen", "Zwerge", "Hobbits", "Orks"];
STAMMBAEUME.sort((a, b) => (a.gruppe === "volk") - (b.gruppe === "volk") || VOLK_REIHE.indexOf(a.volk) - VOLK_REIHE.indexOf(b.volk));
