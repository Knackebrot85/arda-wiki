// =====================================================================
// Stammbäume der Menschen: alle Häuser und die alten Königslinien (ab Version 2.7)
// Quellen: «Der Herr der Ringe», Anhang A; «Das Silmarillion»; «Nachrichten aus Mittelerde»
// (Die Linie Elros’, Die Fürsten von Andúnië); «The Peoples of Middle-earth».
//
// Schreibweise (einfach zu ergänzen): eine Zeile pro Person, 2 Leerzeichen Einzug pro Generation.
//   Name | Notiz | ♡Partner/in | @seiten-id | →anderer-stammbaum | #wappen-id
//   «⋮ » vor dem Namen = mehrere Generationen dazwischen
// =====================================================================
function baumAusText(text) {
  const wurzel = { kinder: [] }, stapel = [{ tiefe: -1, k: wurzel }];
  text.split("\n").filter(z => z.trim()).forEach(z => {
    const tiefe = z.match(/^ */)[0].length / 2;
    const [name, ...rest] = z.trim().split(" | ");
    const k = { name: name.replace(/^⋮ /, "") };
    if (/^⋮ /.test(name)) k.luecke = true;
    rest.forEach(f => {
      if (f[0] === "♡") k.partner = f.slice(1); else if (f[0] === "@") k.ref = f.slice(1);
      else if (f[0] === "→") k.weiter = f.slice(1); else if (f[0] === "#") k.wappen = f.slice(1); else k.notiz = f;
    });
    while (stapel[stapel.length - 1].tiefe >= tiefe) stapel.pop();
    const eltern = stapel[stapel.length - 1].k; (eltern.kinder = eltern.kinder || []).push(k);
    stapel.push({ tiefe, k });
  });
  return wurzel.kinder[0];
}
const menschenBaum = (id, reihe, wappen, titel, text) => ersetzeBaum({ id, gruppe: "familie", volk: "Menschen", reihe, wappen, titel, wurzel: baumAusText(text) });

// ---------- Edain: Haus Bëor ----------
menschenBaum("beor", 1, "beor", "Haus Bëor (Edain)", `
Bëor der Alte | führte das erste Volk der Menschen nach Beleriand, diente Finrod | @beor | #beor
  Baran
    Boron
      Boromir (Edain) | erhielt Ladros als Lehen
        Bregor
          Bregolas | fiel in der Dagor Bragollach
            Baragund | einer der Zwölf Getreuen Barahirs
              Morwen | ♡Húrin | @morwen | →hador
                Túrin Turambar | @turin
                Lalaith (Urwen) | starb als Kind
                Niënor | @nienor
            Belegund | einer der Zwölf Getreuen Barahirs
              Rían | ♡Huor | →hador
                Tuor | ♡Idril | @tuor
          Barahir | rettete Finrod und erhielt dafür den Ring Barahirs | ♡Emeldir die Mannherzige | @barahir
            Beren | holte einen Silmaril aus Morgoths Krone | ♡Lúthien | @beren
              Dior | Thingols Erbe | ♡Nimloth | @dior
                Elwing | ♡Eärendil | @elwing
                  Elrond | @elrond
                  Elros | erster König von Númenor | @elros | →elros
                Eluréd und Elurín | im Wald ausgesetzt, verschollen
        Andreth | die Weise Frau, sprach mit Finrod über den Tod der Menschen
`);

// ---------- Edain: Haus Haleth ----------
menschenBaum("haleth", 2, "haleth", "Haus Haleth (Haladin)", `
Haldad | fiel bei der Verteidigung seines Volkes gegen Orks
  Haleth | Herrin der Haladin, führte ihr Volk in den Wald Brethil | @haleth | #haleth
  Haldar | Zwillingsbruder der Haleth, fiel mit seinem Vater
    Haldan | Herr der Haladin nach Haleth
      Halmir | schlug mit Beleg die Orks zurück
        Haldir (Edain) | fiel in der Nirnaeth Arnoediad | ♡Glóredhel (Haus Hador)
          Handir
            Brandir der Lahme | von Túrin erschlagen
        Hareth | ♡Galdor (Haus Hador) | →hador
          Húrin | @hurin
          Huor
`);

// ---------- Edain: Haus Hador ----------
menschenBaum("hador", 3, "hador", "Haus Hador (Edain)", `
Marach | führte das dritte Volk der Menschen nach Beleriand
  Malach Aradan | lernte die Sprache der Elben
    Magor
      Hathol
        Hador Goldschopf | Herr von Dor-lómin, fiel in der Dagor Bragollach | @hador | #hador
          Galdor der Lange | fiel bei Eithel Sirion | ♡Hareth (Haus Haleth)
            Húrin Thalion | hielt in der Nirnaeth bis zuletzt stand | ♡Morwen (Haus Bëor) | @hurin
              Túrin Turambar | tötete den Drachen Glaurung | @turin
              Lalaith (Urwen) | starb als Kind
              Niënor Níniel | @nienor
            Huor | fiel in der Nirnaeth Arnoediad | ♡Rían (Haus Bëor)
              Tuor | brachte Ulmos Botschaft nach Gondolin | ♡Idril (Elbin) | @tuor
                Eärendil | der Seefahrer, trägt den Silmaril am Himmel | ♡Elwing | @earendil
                  Elrond | wählte die Elben | @elrond
                  Elros | wählte die Menschen, erster König von Númenor | @elros | →elros
          Gundor | fiel mit seinem Vater
          Glóredhel | ♡Haldir (Haus Haleth) | →haleth
`);

// ---------- Númenor: Linie von Elros und die Fürsten von Andúnië ----------
menschenBaum("elros", 4, "numenor", "Könige und Königinnen von Númenor", `
Elros Tar-Minyatur | 1. König, Sohn Eärendils, regierte 410 Jahre | @elros | #numenor
  Vardamir Nólimon | 2. König, gab das Zepter gleich an seinen Sohn weiter
    Tar-Amandil | 3. König
      Tar-Elendil | 4. König
        Silmariën | hätte erben können, doch damals durften Frauen noch nicht herrschen | ♡Elatan von Andúnië
          Valandil | 1. Fürst von Andúnië | #andunie
            ⋮ Fürsten von Andúnië, unter ihnen Eärendur
              Lindórië | Schwester des Fürsten Eärendur
                Inzilbêth | eine Getreue, Mutter von Tar-Palantír | ♡Ar-Gimilzôr
              Númendil | 17. Fürst von Andúnië
                Amandil | letzter Fürst von Andúnië, segelte nach Westen und kehrte nie zurück | @amandil
                  Elendil | rettete sich mit seinen Söhnen nach Mittelerde | @elendil
                    Isildur | Könige von Arnor | @isildur | →elendil
                    Anárion | Könige von Gondor | @anarion | →gondor
                    Eärien (Serie) | Tochter Elendils in «Die Ringe der Macht» | @earien | →elendil-serie
        Isilmë
        Tar-Meneldur | 5. König, der Sternkundige | ♡Almarian
          Tar-Aldarion | 6. König, der Seefahrer | ♡Erendis | @aldarion
            Tar-Ancalimë | 7. Herrscherin, erste regierende Königin | ♡Hallacar
              Tar-Anárion | 8. König
                Tar-Súrion | 9. König
                  Tar-Telperiën | 10. Herrscherin, Königin ohne Kinder
                  Isilmo
                    Tar-Minastir | 11. König, half Gil-galad gegen Sauron (1700 Z.Z.)
                      Tar-Ciryatan | 12. König, presste Mittelerde Abgaben ab
                        Tar-Atanamir der Grosse | 13. König, wollte nicht sterben
                          Tar-Ancalimon | 14. König, Spaltung in Königstreue und Getreue
                            Tar-Telemmaitë | 15. König, liebte Silber
                              Tar-Vanimeldë | 16. Herrscherin, Königin | ♡Herucalmo (Tar-Anducal)
                                Tar-Alcarin | 17. König
                                  Tar-Calmacil | 18. König, eroberte Land in Mittelerde
                                    Tar-Ardamin | 19. König
                                      Ar-Adûnakhôr | 20. König, nahm als Erster einen Namen auf Adûnaïsch
                                        Ar-Zimrathôn | 21. König
                                          Ar-Sakalthôr | 22. König
                                            Ar-Gimilzôr | 23. König, verfolgte die Getreuen | ♡Inzilbêth
                                              Tar-Palantír | 24. König (Inziladûn), ehrte wieder die Elben | @tar-palantir
                                                Tar-Míriel | rechtmässige Königin, gegen ihren Willen verheiratet | ♡Ar-Pharazôn | @tar-miriel
                                              Gimilkhâd | Führer der Königstreuen
                                                Ar-Pharazôn der Goldene | 25. und letzter König, segelte gegen Valinor: Untergang Númenors | ♡Tar-Míriel | @ar-pharazon
                                                  Kemen (Serie) | Sohn Pharazôns in «Die Ringe der Macht» | @kemen
  Tindómiel | Tochter des Elros
  Manwendil
  Atanalcar
`);

// ---------- Arnor und Arthedain (Linie Isildurs) ----------
menschenBaum("elendil", 5, "elendil", "Könige von Arnor und Arthedain", `
Elendil der Lange | Hoher König von Arnor und Gondor, fiel 3441 Z.Z. gegen Sauron | @elendil | #elendil
  Anárion | Linie der Könige von Gondor | @anarion | →gondor
  Isildur | schnitt Sauron den Ring ab, fiel 2 D.Z. auf den Schwertelfeldern | @isildur
    Elendur, Aratan und Ciryon | fielen mit ihrem Vater auf den Schwertelfeldern
    Valandil | 3. König von Arnor, wuchs in Bruchtal auf
      Eldacar (Arnor) | 4. König
        Arantar | 5. König
          Tarcil | 6. König
            Tarondor (Arnor) | 7. König
              Valandur | 8. König, fiel 652 D.Z.
                Elendur (Arnor) | 9. König
                  Eärendur | 10. und letzter König von Arnor; nach seinem Tod (861) zerfiel das Reich in drei Teile
                    Ältere Söhne | Linien von Cardolan und Rhudaur, die bald erloschen
                    Amlaith von Fornost | 1. König von Arthedain
                      Beleg (Arthedain)
                        Mallor
                          Celepharn
                            Celebrindor
                              Malvegil | erste Angriffe aus Angmar
                                Argeleb I. | nahm als Erster «Ar-» in den Namen auf, fiel 1356 gegen Rhudaur
                                  Arveleg I. | fiel 1409, als Angmar die Wetterspitze zerstörte
                                    Araphor | hielt Fornost mit Hilfe der Elben
                                      Argeleb II. | gab den Hobbits 1601 das Auenland
                                        Arvegil
                                          Arveleg II.
                                            Araval
                                              Araphant
                                                Arvedui «Letztkönig» | letzter König von Arthedain, ertrank 1975 in der Eisbucht von Forochel | ♡Fíriel, Tochter König Ondohers | →dunedain-haeuptlinge
                                                  Aranarth | erster Häuptling der Dúnedain | →dunedain-haeuptlinge
`);

// ---------- Häuptlinge der Dúnedain bis Aragorn ----------
menschenBaum("dunedain-haeuptlinge", 6, "dunedain", "Häuptlinge der Dúnedain (Waldläufer)", `
Arvedui | letzter König von Arthedain | ♡Fíriel von Gondor | →elendil | #elendil
  Aranarth | 1. Häuptling; die Söhne der Häuptlinge wuchsen in Bruchtal auf | #dunedain
    Arahael
      Aranuir
        Aravir
          Aragorn I. | von Wölfen getötet
            Araglas
              Arahad I.
                Aragost
                  Aravorn
                    Arahad II.
                      Arassuil | Orks fielen in Eriador ein
                        Arathorn I. | von einem Wolf getötet
                          Argonui
                            Arador | von Bergtrollen getötet (2930 D.Z.)
                              Arathorn II. | von einem Orkpfeil getötet (2933) | ♡Gilraen die Schöne | @arathorn
                                Aragorn II. Elessar | 16. Häuptling, ab 3019 König von Gondor und Arnor | ♡Arwen Undómiel | @aragorn | →gondor
                                  Eldarion | König des Wiedervereinigten Königreichs, dazu mehrere Töchter
`);

// ---------- Könige von Gondor (Linie Anárions) ----------
menschenBaum("gondor", 7, "gondor", "Könige von Gondor", `
Elendil | Hoher König, gründete mit seinen Söhnen Arnor und Gondor | @elendil
  Isildur | Linie der Könige von Arnor | @isildur | →elendil
  Anárion | fiel 3440 Z.Z. vor Barad-dûr | @anarion | #gondor
    Meneldil | erster alleiniger König von Gondor
      Cemendur
        Eärendil (Gondor)
          Anardil
            Ostoher | baute Minas Anor neu
              Rómendacil I. (Tarostar) | schlug die ersten Ostlinge, fiel 541
                Turambar
                  Atanatar I.
                    Siriondil
                      Tarannon Falastur | erster Schiffskönig, ohne Kinder | ♡Berúthiel
                      Tarciryan
                        Eärnil I. | eroberte Umbar, ertrank im Sturm
                          Ciryandil | fiel bei Umbar
                            Hyarmendacil I. (Ciryaher) | besiegte Harad (1050): Gondor auf dem Höhepunkt seiner Macht
                              Atanatar II. Alcarin | der Prächtige
                                Narmacil I. | ohne Kinder
                                Calmacil
                                  Rómendacil II. (Minalcar) | liess die Argonath errichten, schlug die Ostlinge
                                    Valacar | ♡Vidumavi aus dem Nordvolk
                                      Eldacar (Vinitharya) | im Sippenstreit vertrieben, gewann den Thron 1447 zurück
                                        Ornendil | von Castamir getötet
                                        Aldamir | fiel gegen Harad und die Rebellen von Umbar
                                          Hyarmendacil II. (Vinyarion)
                                            Minardil | von Korsaren getötet (1634)
                                              Telemnar | starb 1636 mit seinen Kindern an der Grossen Pest
                                              Minastan
                                                Tarondor | verlegte den Königssitz nach Minas Anor, pflanzte einen neuen Weissen Baum
                                                  Telumehtar Umbardacil | eroberte Umbar 1810 zurück
                                                    Narmacil II. | fiel 1856 gegen die Wagenfahrer
                                                      Calimehtar | siegte 1899 auf der Dagorlad
                                                        Ondoher | fiel 1944 mit seinen Söhnen
                                                          Artamir und Faramir (Gondor) | fielen 1944
                                                          Fíriel | ♡Arvedui von Arthedain | →elendil
                                                    Arciryas
                                                      Calimmacil
                                                        Siriondil (Vater Eärnils)
                                                          Eärnil II. | Heerführer, siegte 1944 und wurde König
                                                            Eärnur | letzter König; ritt 2050 nach Minas Morgul und kehrte nie zurück
                                                              ⋮ Keine Könige: fast 1000 Jahre regieren die Truchsesse | →truchsesse
                                                                Aragorn II. Elessar | Erbe Isildurs, König seit 3019 D.Z. | ♡Arwen | @aragorn | →dunedain-haeuptlinge
                                                                  Eldarion
                                  Calimehtar (Bruder Minalcars)
                                    ⋮ Nachkommen
                                      Castamir der Usurpator | riss im Sippenstreit 1437 die Krone an sich, fiel 1447
`);

// ---------- Truchsesse von Gondor (Haus Húrin) und Fürsten von Ithilien ----------
menschenBaum("truchsesse", 8, "truchsesse", "Truchsesse von Gondor (Haus Húrin)", `
Húrin von Emyn Arnen | Truchsess König Minardils; nach ihm heisst das Haus | #truchsesse
  ⋮ Truchsesse aus dem Hause Húrin, unter ihnen Pelendur
    Vorondil der Jäger | jagte die wilden Rinder von Araw; aus einem Horn wurde das Horn Gondors
      Mardil Voronwe | 1. herrschender Truchsess ab 2050 D.Z.
        Eradan
          Herion
            Belegorn
              Húrin I.
                Túrin I.
                  Hador (Truchsess)
                    Barahir (Truchsess)
                      Dior (Truchsess) | ohne Kinder
                      Rían (Truchsess) | Schwester Diors
                        Denethor I. | Ithilien fiel an die Uruks von Mordor (2475)
                          Boromir (Truchsess) | eroberte Ithilien zurück
                            Cirion | rief Eorl zu Hilfe und gab den Rohirrim ihr Land (Eid von Cirion und Eorl, 2510) | →rohan
                              Hallas
                                Húrin II.
                                  Belecthor I.
                                    Orodreth (Truchsess)
                                      Ecthelion I. | baute den Weissen Turm neu, ohne Kinder
                                    Morwen (Truchsess) | Schwester des Orodreth
                                      ⋮ Kind Morwens | Name nicht überliefert
                                        Egalmoth | Enkel Morwens
                                          Beren (Truchsess) | im Langen Winter (2758)
                                            Beregond (Truchsess)
                                              Belecthor II. | bei seinem Tod (2852) verdorrte der Weisse Baum
                                                Thorondir
                                                  Túrin II. | baute Zufluchten in Ithilien
                                                    Turgon (Truchsess)
                                                      Ecthelion II. | Aragorn diente ihm unerkannt als Thorongil
                                                        Denethor II. | 26. und letzter herrschender Truchsess | ♡Finduilas von Dol Amroth | @denethor | →dol-amroth
                                                          Boromir | Gefährte des Rings, fiel am Amon Hen | @boromir
                                                          Faramir | Truchsess unter König Elessar und Fürst von Ithilien | ♡Éowyn von Rohan | @faramir | #ithilien
                                                            Elboron | 2. Fürst von Ithilien
                                                              Barahir (Ithilien) | schrieb die «Geschichte von Aragorn und Arwen»
`);

// ---------- Fürsten von Dol Amroth ----------
menschenBaum("dol-amroth", 9, "dol-amroth", "Fürsten von Dol Amroth", `
Imrazôr der Númenórer | nach der Überlieferung fliesst darum Elbenblut im Haus | ♡Mithrellas (Elbin aus Lórien)
  Galador | 1. Fürst von Dol Amroth | #dol-amroth
    ⋮ Fürsten von Dol Amroth
      Angelimir | 20. Fürst
        Adrahil | 21. Fürst
          Imrahil | 22. Fürst, kämpfte auf dem Pelennor | @imrahil
            Elphir
              Alphros
            Erchirion
            Amrothos
            Lothíriel | ♡Éomer, König von Rohan | →rohan
          Finduilas | starb jung | ♡Denethor II. | →truchsesse
            Boromir | @boromir
            Faramir | @faramir
          Ivriniel
  Gilmith
`);

// ---------- Rohan: Éothéod und alle Könige der Mark ----------
menschenBaum("rohan", 10, "rohan", "Könige der Mark (Rohan)", `
Frumgar | führte die Éothéod (1977 D.Z.) in den Norden
  Fram | erschlug den Drachen Scatha
    ⋮ Fürsten der Éothéod
      Léod | starb beim Zähmen des Pferdes Felaróf
        Eorl der Junge | 1. König; ritt 2510 zum Feld von Celebrant und erhielt Calenardhon | →truchsesse | #rohan
          Brego | 2. König, erbaute Meduseld
            Baldor | betrat die Pfade der Toten und kehrte nie zurück
            Aldor der Alte | 3. König
              Fréa | 4. König
                Fréawine | 5. König
                  Goldwine | 6. König
                    Déor | 7. König
                      Gram | 8. König
                        Helm Hammerhand | 9. König, Ende der ersten Linie (2759); nach ihm heisst Helms Klamm | @helm
                          Haleth (Rohan) | fiel vor Edoras
                          Háma (Rohan) | verschwand bei der Belagerung der Hornburg
                          Héra (Film) | «Die Schlacht der Rohirrim» | @hera
                        Hild | Helms Schwester
                          Fréaláf Hildeson | 10. König, Beginn der zweiten Linie
                            Brytta Léofa | 11. König, der Geliebte
                              Walda | 12. König, von Orks erschlagen
                                Folca | 13. König, der Jäger
                                  Folcwine | 14. König
                                    Folcred und Fastred | Zwillinge, fielen am Poros für Gondor
                                    Fengel | 15. König
                                      Thengel | 16. König, lebte lange in Gondor | ♡Morwen von Lossarnach
                                        Théoden | 17. König, fiel auf dem Pelennor | ♡Elfhild | @theoden
                                          Théodred | fiel an den Furten des Isen
                                        Théodwyn | ♡Éomund
                                          Éomer | 18. König, Beginn der dritten Linie | ♡Lothíriel von Dol Amroth | @eomer
                                            Elfwine der Schöne | 19. König
                                          Éowyn | besiegte den Hexenkönig | ♡Faramir | @eowyn | →truchsesse
`);

// ---------- Thal: Haus Girion ----------
menschenBaum("girion", 11, "thal", "Haus Girion: Herren und Könige von Thal", `
Girion | Herr von Thal, fiel 2770, als Smaug kam | @girion | #thal
  ⋮ Nachfahren in Esgaroth
    Bard der Bogenschütze | erschoss Smaug (2941) und baute Thal wieder auf | @bard
      Bain | König von Thal | @bain
        Brand | fiel 3019 vor dem Erebor
          Bard II. | König von Thal
      Sigrid (Film) | Bards Tochter im «Hobbit»-Film | @sigrid
      Tilda (Film) | Bards Tochter im «Hobbit»-Film | @tilda
`);

// ---------- Beorns Haus ----------
menschenBaum("beorn", 12, "beorn", "Beorns Haus (Beorninger)", `
Beorn | Hautwechsler, kämpfte als Bär in der Schlacht der Fünf Heere | @beorn | #beorn
  Grimbeorn der Alte | Herr der Beorninger zur Zeit des Ringkriegs
    ⋮ Nachkommen | konnten sich zum Teil ebenfalls in Bären verwandeln
`);

// Der kurze Baum «Die letzten Könige von Númenor» (Version 2.5) steckt jetzt vollständig im Baum «elros»
(() => { const i = STAMMBAEUME.findIndex(b => b.id === "numenor-ende"); if (i >= 0) STAMMBAEUME.splice(i, 1); })();

// ---------- Ordnung: Menschen-Häuser in sinnvoller Reihenfolge ----------
STAMMBAEUME.sort((a, b) => (a.gruppe === "volk") - (b.gruppe === "volk") || VOLK_REIHE.indexOf(a.volk) - VOLK_REIHE.indexOf(b.volk) || (a.reihe || 99) - (b.reihe || 99));

// ---------- Völker-Baum der Menschen mit den Häusern verbinden ----------
(() => {
  const v = STAMMBAEUME.find(b => b.id === "v-menschen"); if (!v) return;
  const ziel = { "Haus Bëor": "beor", "Haladin (Haus Haleth)": "haleth", "Haus Hador": "hador", "Númenórer": "elros", "Waldläufer des Nordens": "dunedain-haeuptlinge",
    "Gondorianer": "gondor", "Rohirrim": "rohan", "Menschen von Thal und Seestadt": "girion", "Beorninger": "beorn" };
  const geh = (k) => { if (ziel[k.name] && !k.weiter) k.weiter = ziel[k.name]; (k.kinder || []).forEach(geh); };
  geh(v.wurzel);
})();
