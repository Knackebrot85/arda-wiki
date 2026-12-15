// =====================================================================
// Familie: Eltern und Partner jeder Person (ab Version 0.7)
// Romans Wunsch: bei Personen immer die Eltern nennen und den Stammbaum anklicken können.
// Werte: Seiten-id (wird verlinkt) oder Name ohne eigene Seite.
// e = Eltern [Vater, Mutter], p = Partner/in, h = Hinweis statt Eltern (z. B. «von Eru erschaffen»)
// Kinder werden automatisch aus den Eltern der anderen Personen berechnet.
// =====================================================================
const AINUR_H = "keine – ein Geist, aus den Gedanken [[eru|Erus]] erschaffen";
const FAM = {
  // Ainur
  eru: { h: "keine – Eru war vor allem anderen da" }, manwe: { h: AINUR_H, p: "varda" }, varda: { h: AINUR_H, p: "manwe" }, ulmo: { h: AINUR_H },
  aule: { h: AINUR_H, p: "yavanna" }, yavanna: { h: AINUR_H, p: "aule" }, mandos: { h: AINUR_H, p: "vaire" }, nienna: { h: AINUR_H },
  orome: { h: AINUR_H, p: "vana" }, tulkas: { h: AINUR_H, p: "nessa" }, melkor: { h: AINUR_H }, irmo: { h: AINUR_H, p: "este" }, este: { h: AINUR_H, p: "irmo" },
  vaire: { h: AINUR_H, p: "mandos" }, vana: { h: AINUR_H, p: "orome" }, nessa: { h: AINUR_H, p: "tulkas" }, melian: { h: AINUR_H, p: "thingol" },
  sauron: { h: AINUR_H }, gandalf: { h: AINUR_H }, saruman: { h: AINUR_H }, radagast: { h: AINUR_H }, "blaue-zauberer": { h: AINUR_H },
  osse: { h: AINUR_H, p: "uinen" }, uinen: { h: AINUR_H, p: "osse" }, eonwe: { h: AINUR_H }, arien: { h: AINUR_H }, tilion: { h: AINUR_H },
  gothmog: { h: AINUR_H }, balrogs: { h: AINUR_H }, halbrand: { h: "keine – in Wahrheit [[sauron]], ein Maia" }, fremder: { h: AINUR_H },
  ungoliant: { h: "nicht bekannt – sie kam «aus der Dunkelheit um Arda»" }, bombadil: { h: "nicht bekannt – «der Älteste»", p: "Goldbeere" },
  // Elben – Haus Finwë
  ingwe: { h: "keine – erwachte am See Cuiviénen" }, finwe: { h: "keine – erwachte am See Cuiviénen", p: "miriel" }, miriel: { h: "nicht überliefert", p: "finwe" },
  feanor: { e: ["finwe", "miriel"], p: "Nerdanel" }, fingolfin: { e: ["finwe", "Indis"], p: "Anairë" }, finarfin: { e: ["finwe", "Indis"], p: "Eärwen" },
  maedhros: { e: ["feanor", "Nerdanel"] }, maglor: { e: ["feanor", "Nerdanel"] }, celegorm: { e: ["feanor", "Nerdanel"] }, curufin: { e: ["feanor", "Nerdanel"] }, caranthir: { e: ["feanor", "Nerdanel"] },
  celebrimbor: { e: ["curufin", "nicht überliefert"] },
  fingon: { e: ["fingolfin", "Anairë"] }, turgon: { e: ["fingolfin", "Anairë"], p: "Elenwë" }, aredhel: { e: ["fingolfin", "Anairë"], p: "eol" },
  idril: { e: ["turgon", "Elenwë"], p: "tuor" }, maeglin: { e: ["eol", "aredhel"] }, eol: { h: "nicht überliefert (Verwandter von [[thingol]])", p: "aredhel" },
  finrod: { e: ["finarfin", "Eärwen"] }, orodreth: { e: ["finarfin", "Eärwen"], h2: "In späteren Texten ein Enkel Finarfins" }, galadriel: { e: ["finarfin", "Eärwen"], p: "celeborn" },
  "gil-galad": { e: ["fingon", "nicht überliefert"], h2: "So im «Silmarillion»; in späteren Texten Sohn von [[orodreth]]" },
  // Elben – Sindar, Teleri, Waldelben
  olwe: { h: "nicht überliefert (Bruder von [[thingol]])" }, thingol: { h: "nicht überliefert (Bruder von [[olwe]])", p: "melian" },
  luthien: { e: ["thingol", "melian"], p: "beren" }, dior: { e: ["beren", "luthien"], p: "Nimloth" }, elwing: { e: ["dior", "Nimloth"], p: "earendil" },
  earendil: { e: ["tuor", "idril"], p: "elwing" }, elrond: { e: ["earendil", "elwing"], p: "celebrian" }, elros: { e: ["earendil", "elwing"] },
  celeborn: { e: ["Galathil", "nicht überliefert"], p: "galadriel", h2: "Herkunft je nach Text verschieden" }, celebrian: { e: ["celeborn", "galadriel"], p: "elrond" },
  arwen: { e: ["elrond", "celebrian"], p: "aragorn" }, "elladan-elrohir": { e: ["elrond", "celebrian"] },
  thranduil: { e: ["Oropher", "nicht überliefert"] }, legolas: { e: ["thranduil", "nicht überliefert"] }, gwindor: { e: ["Guilin", "nicht überliefert"] },
  cirdan: { h: "nicht überliefert" }, ecthelion: { h: "nicht überliefert" }, glorfindel: { h: "nicht überliefert" }, beleg: { h: "nicht überliefert" },
  mablung: { h: "nicht überliefert" }, daeron: { h: "nicht überliefert" }, haldir: { h: "nicht überliefert" }, lindir: { h: "nicht überliefert" },
  tauriel: { h: "nicht bekannt (Figur aus dem Film)" }, arondir: { h: "nicht bekannt (Figur aus der Serie)" },
  // Menschen – Erstes Zeitalter
  beor: { h: "nicht überliefert (erster Anführer seines Volkes)" }, hador: { e: ["Hathol", "nicht überliefert"] }, haleth: { e: ["Haldad", "nicht überliefert"] },
  barahir: { e: ["Bregor", "nicht überliefert"], p: "Emeldir" }, beren: { e: ["barahir", "Emeldir"], p: "luthien" },
  hurin: { e: ["Galdor", "Hareth"], p: "morwen" }, morwen: { e: ["Baragund", "nicht überliefert"], p: "hurin" },
  turin: { e: ["hurin", "morwen"] }, nienor: { e: ["hurin", "morwen"] }, tuor: { e: ["Huor", "Rían"], p: "idril" },
  // Númenor und Dúnedain
  aldarion: { e: ["Tar-Meneldur", "Almarian"], p: "Erendis" }, "tar-miriel": { e: ["Tar-Palantir", "nicht überliefert"], p: "ar-pharazon" },
  "ar-pharazon": { e: ["Gimilkhâd", "nicht überliefert"], p: "tar-miriel" }, amandil: { e: ["Númendil", "nicht überliefert"] },
  elendil: { e: ["amandil", "nicht überliefert"] }, isildur: { e: ["elendil", "nicht überliefert"] }, anarion: { e: ["elendil", "nicht überliefert"] },
  arathorn: { e: ["Arador", "nicht überliefert"], p: "gilraen" }, gilraen: { e: ["Dírhael", "Ivorwen"], p: "arathorn" }, aragorn: { e: ["arathorn", "gilraen"], p: "arwen" },
  halbarad: { h: "nicht überliefert" }, "mund-saurons": { h: "nicht überliefert" },
  // Gondor und Rohan
  denethor: { e: ["Ecthelion II.", "nicht überliefert"], p: "Finduilas" }, boromir: { e: ["denethor", "Finduilas"] }, faramir: { e: ["denethor", "Finduilas"], p: "eowyn" },
  imrahil: { e: ["Adrahil", "nicht überliefert"] }, beregond: { e: ["Baranor", "nicht überliefert"] }, ioreth: { h: "nicht überliefert" },
  helm: { e: ["Gram", "nicht überliefert"] }, hera: { e: ["helm", "nicht bekannt"], h2: "Figur aus dem Film «Die Schlacht der Rohirrim»" }, wulf: { e: ["Freca", "nicht überliefert"] },
  theoden: { e: ["Thengel", "Morwen von Lossarnach"], p: "Elfhild" }, eomer: { e: ["Éomund", "Théodwyn"] }, eowyn: { e: ["Éomund", "Théodwyn"], p: "faramir" },
  grima: { e: ["Gálmód", "nicht überliefert"] },
  // Menschen im Norden
  bard: { h: "nicht überliefert (Nachfahre von Girion, dem Herrn von Thal)" }, butterblume: { h: "nicht überliefert" }, "lutz-farnrich": { h: "nicht überliefert" },
  beorn: { h: "nicht überliefert" }, alfrid: { h: "nicht bekannt (Figur aus dem Film)" }, bronwyn: { h: "nicht bekannt (Figur aus der Serie)" },
  // Hobbits
  bilbo: { e: ["Bungo Beutlin", "Belladonna Tuk"] }, frodo: { e: ["Drogo Beutlin", "Primula Brandybock"] },
  sam: { e: ["hamfast", "Glöckchen Gutleib"], p: "rosie" }, hamfast: { e: ["Hobson Gamdschie", "nicht überliefert"], p: "Glöckchen Gutleib" },
  rosie: { e: ["Tom Hüttinger", "Lily Braun"], p: "sam" }, merry: { e: ["Saradoc Brandybock", "Esmeralda Tuk"] }, pippin: { e: ["Paladin Tuk", "Eglantine Banks"] },
  fredegar: { e: ["Odovacar Bolger", "Rosamunda Tuk"] }, bandobras: { e: ["Isumbras Tuk", "nicht überliefert"] }, lobelia: { h: "nicht überliefert (geborene Straffgürtel)", p: "Otho Sackheim-Beutlin" },
  maggot: { h: "nicht überliefert" }, deagol: { h: "nicht überliefert" }, gollum: { h: "nicht überliefert (seine Grossmutter führte die Familie)" },
  "nori-brandyfoot": { e: ["Largo Brandyfoot", "Marigold Brandyfoot"], h2: "Figuren aus der Serie" },
  // Zwerge
  durin: { h: "keine – einer der sieben Väter, von [[aule|Aulë]] geschaffen" }, thror: { e: ["Dáin I.", "nicht überliefert"] }, thrain: { e: ["thror", "nicht überliefert"] },
  thorin: { e: ["thrain", "nicht überliefert"] }, "fili-kili": { e: ["nicht überliefert", "Dís (Thorins Schwester)"] }, dain: { e: ["Náin", "nicht überliefert"] },
  balin: { e: ["Fundin", "nicht überliefert"] }, dwalin: { e: ["Fundin", "nicht überliefert"] }, gloin: { e: ["Gróin", "nicht überliefert"] },
  gimli: { e: ["gloin", "nicht überliefert"] }, bombur: { h: "nicht überliefert" }, "weitere-zwerge": { h: "verschieden" }, mim: { h: "nicht überliefert" },
  azaghal: { h: "nicht überliefert" }, "durin-iv": { e: ["Durin III. (Serie)", "nicht bekannt"], p: "disa", h2: "Figur aus der Serie" }, disa: { h: "nicht bekannt (Figur aus der Serie)", p: "durin-iv" },
  // Orks und andere
  azog: { h: "nicht überliefert" }, bolg: { e: ["azog", "nicht überliefert"] }, lurtz: { h: "keine – von [[saruman]] gezüchtet (Film)" }, adar: { h: "nicht bekannt (Serie: früher ein Elb)" },
  "dunkler-zauberer": { h: "nicht bekannt (Figur aus der Serie)" }
};

// Figuren aus Film und Serie (data-film.js) dazumischen
if (typeof FAM_FILM !== "undefined") Object.assign(FAM, FAM_FILM);

// Hilfen: id oder Name → Link-Text in Wiki-Schreibweise
const famLink = (x) => (typeof NACH_ID !== "undefined" ? NACH_ID : Object.fromEntries(SEITEN.map(s => [s.id, s])))[x] ? `[[${x}]]` : x;
const famKinder = (id) => Object.entries(FAM).filter(([, f]) => f.e && f.e.includes(id)).map(([k]) => k);

// Steckbrief: «Eltern» immer gleich nach «Volk» einfügen
SEITEN.forEach(s => {
  if (!["person", "film_figur", "wesen"].includes(s.art)) return;
  const f = FAM[s.id]; const info = s.info || {};
  let eltern;
  if (f && f.e) {
    const [v, m] = f.e; const un = (x) => /^nicht/.test(x);
    eltern = un(m) ? `${famLink(v)} (Mutter ${m})` : un(v) ? `${famLink(m)} (Vater ${v})` : `${famLink(v)} und ${famLink(m)}`;
  }
  else if (f && f.h) eltern = f.h;
  else if (info.Eltern || info.Vater || info.Mutter) eltern = info.Eltern || [info.Vater, info.Mutter].filter(Boolean).join(" und ");
  else if (s.art === "wesen") return; // z. B. Drachen oder Gruppen ohne Eltern-Angabe
  else eltern = "nicht überliefert";
  const { Volk, Eltern, Vater, Mutter, ...rest } = info;
  s.info = Object.assign(Volk ? { Volk } : {}, { Eltern: eltern }, rest);
  if (f && f.p && !rest.Gemahl && !rest.Gemahlin && !rest["Gefährte"] && !rest["Gefährtin"]) s.info["Partner/in"] = famLink(f.p);
});
