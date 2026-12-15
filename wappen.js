// =====================================================================
// Wappen der Häuser (ab Version 2.7)
// Alle Wappen sind eigene, selbst gezeichnete Grafiken (SVG), keine Filmbilder.
// quelle "buch" = Tolkien beschreibt das Zeichen im Buch, «eigen» = kein Wappen überliefert,
// darum eine eigene Gestaltung, angelehnt an das, wofür das Haus bekannt ist.
// =====================================================================

// Schildform (Rahmen) im Bereich 100 x 120
const SCHILD = "M6 6 H94 V56 C94 88 72 106 50 115 C28 106 6 88 6 56 Z";

// Stern mit n Zacken: Mittelpunkt, Aussen- und Innenradius
function wStern(cx, cy, R, r, n = 5, farbe = "#fff") {
  const p = [];
  for (let i = 0; i < n * 2; i++) { const w = Math.PI / n * i - Math.PI / 2, rr = i % 2 ? r : R; p.push((cx + rr * Math.cos(w)).toFixed(1) + "," + (cy + rr * Math.sin(w)).toFixed(1)); }
  return `<polygon points="${p.join(" ")}" fill="${farbe}"/>`;
}

// Weisser Baum (Gondor): Stamm, Äste, Blüten
const W_BAUM = `<g stroke="#f4f1e8" stroke-linecap="round" fill="none">
  <path d="M50 104 V60" stroke-width="5"/>
  <path d="M50 102 q-8 2 -14 0 M50 102 q8 2 14 0" stroke-width="2.5"/>
  <path d="M50 84 q-10 -4 -18 -14 M50 84 q10 -4 18 -14" stroke-width="3"/>
  <path d="M50 74 q-12 -6 -24 -6 M50 74 q12 -6 24 -6" stroke-width="2.5"/>
  <path d="M50 66 q-8 -8 -14 -16 M50 66 q8 -8 14 -16" stroke-width="2.5"/>
  <path d="M50 62 V48" stroke-width="2.5"/>
  <path d="M32 70 q-4 -6 -2 -11 M68 70 q4 -6 2 -11 M26 68 q-5 -1 -8 2 M74 68 q5 -1 8 2" stroke-width="1.6"/></g>
  <g fill="#fff">${[[50, 46], [36, 49], [64, 49], [29, 58], [71, 58], [18, 70], [82, 70], [24, 67], [76, 67], [42, 52], [58, 52], [32, 66], [68, 66]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="2.1"/>`).join("")}</g>`;

// Sieben Sterne im Bogen
const sieben = (cy, farbe = "#fff", r = 3.6) => [-3, -2, -1, 0, 1, 2, 3].map(i => wStern(50 + i * 10.5, cy + Math.abs(i) * Math.abs(i) * 0.9, r, r * 0.45, 5, farbe)).join("");

// Geflügelte Krone
const W_KRONE = `<g fill="#f4f1e8"><path d="M41 28 C41 20 44 14 50 9 C56 14 59 20 59 28 Z"/>
  <path d="M41 27 C35 25 31 21 29 15 C33 18 37 19 41 20 Z"/><path d="M59 27 C65 25 69 21 71 15 C67 18 63 19 59 20 Z"/>
  <rect x="40" y="26" width="20" height="3.2" rx="1"/></g><circle cx="50" cy="20" r="1.8" fill="#141414"/>`;

// Laufendes Pferd (Rohan), eigene Silhouette
const W_PFERD = `<path fill="#fff" d="M29 57 C33 50 40 47 48 47 C55 47 60 46 64 42 C66 38 67 33 70 30 L69 25 L73 29 C76 29 80 31 83 35 C84 37 83 39 81 39 C78 38 76 38 74 40 C72 44 71 48 70 53
  C70 57 72 60 76 63 L82 66 L81 69 L74 66 C69 63 65 61 63 60 C59 63 55 64 52 63 L45 70 L40 78 L37 77 L41 69 L45 62 C40 61 36 62 33 64 L26 72 L22 79 L19 78 L22 70 L27 63
  C24 62 21 60 18 61 C15 62 12 66 10 69 C11 63 14 58 19 56 C22 55 26 56 29 57 Z"/>
  <path fill="#fff" d="M70 30 C66 31 63 34 60 38 C64 36 67 35 70 34 Z M68 35 C64 37 61 40 59 43 C63 41 66 40 69 39 Z"/>`;

// Schwanenschiff (Dol Amroth)
const W_SCHWAN = `<g fill="#f4f1e8">
  <path d="M18 76 C30 88 66 90 84 78 L80 74 C62 82 36 82 24 72 Z"/>
  <path d="M24 73 C20 66 18 56 20 46 C21 40 26 37 30 39 C33 41 32 45 29 46 C26 47 25 52 26 58 C27 64 29 69 31 73 Z"/>
  <path d="M21 41 L13 43 L21 45 Z"/>
  <path d="M36 72 C40 58 52 42 74 34 C66 46 64 60 70 74 C58 76 46 76 36 72 Z"/></g>
  <circle cx="26" cy="42" r="1" fill="#1d3a6b"/>
  <path d="M14 94 q6 -4 12 0 t12 0 t12 0 t12 0 t12 0 t12 0" stroke="#cfd9ea" stroke-width="2" fill="none"/>`;

// Drachenhelm (Hador)
const W_HELM = `<g fill="#e8c062" stroke="#7a5a12" stroke-width="1">
  <path d="M30 70 C30 46 40 36 50 36 C60 36 70 46 70 70 L70 86 L58 86 L58 72 L54 72 L54 92 L46 92 L46 72 L42 72 L42 86 L30 86 Z"/>
  <path d="M50 36 C46 26 40 22 34 24 C40 26 44 30 46 36 Z"/>
  <path d="M44 36 C48 24 58 16 70 20 C62 20 58 24 56 30 C60 28 64 28 66 30 C60 31 57 34 56 38 Z"/></g>
  <rect x="33" y="58" width="34" height="5" fill="#7a5a12"/><circle cx="66" cy="21" r="1.2" fill="#7a5a12"/>`;

// Ring Barahirs (Haus Bëor): zwei Schlangen mit grünen Augen, Krone aus Blumen
const W_RING = `<circle cx="50" cy="64" r="24" fill="none" stroke="#e8c062" stroke-width="6"/>
  <circle cx="50" cy="64" r="24" fill="none" stroke="#8a6a1a" stroke-width="1" stroke-dasharray="3 3"/>
  <path d="M38 40 C42 34 46 34 50 38 C54 34 58 34 62 40" fill="#e8c062" stroke="#8a6a1a"/>
  <circle cx="50" cy="40" r="4.2" fill="#3fbf6b" stroke="#e8c062" stroke-width="1.5"/>
  <circle cx="41" cy="38" r="1.3" fill="#3fbf6b"/><circle cx="59" cy="38" r="1.3" fill="#3fbf6b"/>
  <g fill="#e8c062">${[40, 45, 50, 55, 60].map((x, i) => `<circle cx="${x}" cy="${29 - (i % 2) * 3}" r="2.4"/>`).join("")}</g>`;

// Birken des Waldes Brethil (Haus Haleth)
const birke = (x, y, h) => `<rect x="${x - 1.6}" y="${y - h}" width="3.2" height="${h}" fill="#f4f1e8"/><path d="M${x - 1.6} ${y - h * .6} h2 M${x + 1.6} ${y - h * .35} h-2" stroke="#333" stroke-width="1"/>
  <ellipse cx="${x}" cy="${y - h - 6}" rx="9" ry="13" fill="#e8c062"/>`;
const W_BIRKEN = birke(32, 96, 34) + birke(68, 96, 34) + birke(50, 100, 44) + `<path d="M14 98 H86" stroke="#e8c062" stroke-width="2"/>`;

// Schwarzer Pfeil über dem Einsamen Berg (Thal)
const W_PFEIL = `<path d="M12 100 L40 58 L50 66 L62 44 L88 100 Z" fill="#6c7480"/><path d="M58 52 L62 44 L67 54 Z" fill="#fff"/>
  <g transform="rotate(-38 50 60)"><rect x="48.5" y="18" width="3" height="78" fill="#111"/><path d="M50 10 L56 24 L44 24 Z" fill="#111"/>
  <path d="M50 88 l-6 10 h4 l2 -4 l2 4 h4 Z" fill="#111"/></g>`;

// Bärentatze (Beorn)
const W_TATZE = `<g fill="#3a2615"><ellipse cx="50" cy="74" rx="17" ry="14"/>
  ${[[31, 52, -25], [42, 45, -8], [58, 45, 8], [69, 52, 25]].map(([x, y, w]) => `<ellipse cx="${x}" cy="${y}" rx="6" ry="8" transform="rotate(${w} ${x} ${y})"/><path d="M${x - 2} ${y - 7} L${x + w / 10} ${y - 15} L${x + 2} ${y - 7} Z"/>`).join("")}</g>`;

// Mondsichel (Ithilien)
const W_MOND = `<circle cx="46" cy="62" r="28" fill="#f4f1e8"/><circle cx="58" cy="56" r="25" fill="#2e5a3a"/>` + wStern(70, 42, 6, 2.6, 5);

// Stern Eärendils über dem Meneltarma (Númenor)
const W_NUMENOR = wStern(50, 30, 15, 5, 8) + `<path d="M22 92 L42 54 L50 46 L58 54 L78 92 Z" fill="#dfe8f2"/><path d="M46 50 L50 46 L54 50 L50 52 Z" fill="#fff"/>
  <path d="M10 96 q6 -4 12 0 t12 0 t12 0 t12 0 t12 0 t12 0 t12 0" stroke="#fff" stroke-width="2.4" fill="none"/>
  <path d="M14 104 q6 -4 12 0 t12 0 t12 0 t12 0 t12 0 t12 0" stroke="#9fc0e6" stroke-width="2" fill="none"/>`;

// Untergehende Sonne über dem Meer (Andúnië)
const W_ANDUNIE = `<circle cx="50" cy="70" r="22" fill="#f0b040"/><rect x="6" y="70" width="88" height="50" fill="#1d3a6b"/>
  <path d="M14 78 q6 -3 12 0 t12 0 t12 0 t12 0 t12 0 t12 0 M20 88 q6 -3 12 0 t12 0 t12 0 t12 0 t12 0" stroke="#f0b040" stroke-width="2" fill="none"/>
  <path d="M38 64 L50 40 L50 64 Z M52 64 L52 46 L62 64 Z" fill="#fff"/><path d="M34 66 H66 L62 70 H38 Z" fill="#fff"/>`;

// Strahlenstern der Waldläufer (Dúnedain)
const W_WALDLAEUFER = wStern(50, 60, 32, 8, 8, "#e6e9ee") + wStern(50, 60, 14, 6, 8, "#fff") + `<circle cx="50" cy="60" r="4" fill="#9fb3c8"/>`;

// Elendilmir mit sieben Sternen (Arnor)
const W_ARNOR = sieben(30, "#fff", 4) + `<path d="M18 70 C30 62 70 62 82 70" stroke="#d9dde3" stroke-width="3" fill="none"/>` + wStern(50, 66, 16, 4, 4, "#fff") + `<circle cx="50" cy="66" r="4" fill="#cfe2ff"/>`;

// Liste aller Wappen
// baum = Stammbaum-id, seiten = Wiki-Seiten, auf denen das Wappen angezeigt wird
const WAPPEN = [
  { id: "gondor", name: "Könige von Gondor", feld: "#141414", bild: W_KRONE + sieben(37) + W_BAUM, quelle: "buch",
    text: "Weisser Baum in Blüte auf schwarzem Grund, darüber sieben Sterne und eine hohe Krone. So beschreibt Tolkien das Banner, das Arwen für Aragorn gemacht hat. Der Baum steht für Nimloth und Telperion, die Sterne für die sieben Schiffe der Getreuen mit den Palantíri, die Krone für das Königtum.",
    baum: "gondor", seiten: ["gondor", "aragorn", "anarion", "minas-tirith", "elendil"] },
  { id: "elendil", name: "Arnor und Elendils Haus", feld: "#0f2448", bild: W_ARNOR, quelle: "eigen",
    text: "Eigene Gestaltung: die sieben Sterne Elendils über dem Elendilmir, dem weissen Stern-Edelstein, den die Könige von Arnor auf der Stirn trugen. Ein eigenes Wappen Arnors ist nicht überliefert.",
    baum: "elendil", seiten: ["arnor", "isildur", "fornost", "annuminas"] },
  { id: "dunedain", name: "Dúnedain des Nordens (Waldläufer)", feld: "#3c4a44", bild: W_WALDLAEUFER, quelle: "buch",
    text: "Silberner Strahlenstern auf grauem Grund. Im Buch tragen die Waldläufer ihre grauen Mäntel mit einer Brosche aus Silber, «geformt wie ein Stern mit Strahlen». Ein Wappen im eigentlichen Sinn ist das nicht, aber ihr Erkennungszeichen.",
    baum: "dunedain-haeuptlinge", seiten: ["dunedain", "arathorn", "halbarad", "gilraen"] },
  { id: "numenor", name: "Könige von Númenor (Haus Elros)", feld: "#1d3a6b", bild: W_NUMENOR, quelle: "eigen",
    text: "Eigene Gestaltung: der Stern Eärendils, der den Edain den Weg nach Númenor zeigte, über dem heiligen Berg Meneltarma und dem Meer. Ein Wappen der Könige von Númenor ist nicht überliefert.",
    baum: "elros", seiten: ["numenor", "elros", "aldarion", "tar-miriel", "ar-pharazon"] },
  { id: "andunie", name: "Fürsten von Andúnië", feld: "#5a2a50", bild: W_ANDUNIE, quelle: "eigen",
    text: "Eigene Gestaltung: Andúnië heisst «Sonnenuntergang». Die Fürsten waren Getreue, blickten nach Westen und wurden die Vorfahren Elendils. Darum die sinkende Sonne über dem Meer und ein Schiff.",
    baum: "elros", seiten: ["amandil", "andunie"] },
  { id: "truchsesse", name: "Truchsesse von Gondor (Haus Húrin)", feld: "#f7f5ee", bild: "", quelle: "buch",
    text: "Weiss und ohne Zeichen. Im Buch ist das Banner der Truchsesse ganz weiss: Sie regierten nur stellvertretend «bis der König zurückkehrt» und führten darum kein eigenes Zeichen.",
    baum: "truchsesse", seiten: ["denethor", "boromir", "faramir", "beregond"] },
  { id: "ithilien", name: "Fürsten von Ithilien", feld: "#2e5a3a", bild: W_MOND, quelle: "eigen",
    text: "Eigene Gestaltung: Ithilien heisst «Mondland». Faramir wurde nach dem Ringkrieg Fürst von Ithilien; seine Nachkommen lebten in Emyn Arnen.",
    baum: "truchsesse", seiten: ["ithilien"] },
  { id: "dol-amroth", name: "Fürsten von Dol Amroth", feld: "#1d3a6b", bild: W_SCHWAN, quelle: "buch",
    text: "Ein silbernes Schiff wie ein Schwan auf blauem Grund. So beschreibt Tolkien das Banner Imrahils bei der Schlacht auf dem Pelennor. Im Haus floss nach der Überlieferung auch Elbenblut (Mithrellas).",
    baum: "dol-amroth", seiten: ["imrahil", "dol-amroth"] },
  { id: "rohan", name: "Könige der Mark (Rohan)", feld: "#2f6b34", bild: W_PFERD, quelle: "buch",
    text: "Ein weisses, laufendes Pferd auf grünem Grund. Mit diesem Banner ritten die Rohirrim zum Pelennor. Das Pferd erinnert an Felaróf, das Pferd Eorls, und an die Mearas.",
    baum: "rohan", seiten: ["rohan", "rohirrim", "theoden", "eomer", "eowyn", "helm", "edoras", "hera"] },
  { id: "hador", name: "Haus Hador (Dor-lómin)", feld: "#6b1d1d", bild: W_HELM, quelle: "eigen",
    text: "Eigene Gestaltung: der Drachenhelm von Dor-lómin, das Erbstück des Hauses, das Húrin und später Túrin trugen. Ein Wappen ist nicht überliefert; Haus Hador war für goldenes Haar bekannt, darum Gold auf Rot.",
    baum: "hador", seiten: ["hador", "hurin", "turin", "tuor", "nienor"] },
  { id: "beor", name: "Haus Bëor", feld: "#163a63", bild: W_RING, quelle: "eigen",
    text: "Eigene Gestaltung: der Ring Barahirs, zwei Schlangen mit grünen Augen unter einer Krone aus goldenen Blumen. Finrod schenkte ihn Barahir; später kam er über Elros und die Fürsten von Andúnië zu Aragorn.",
    baum: "beor", seiten: ["beor", "barahir", "beren", "morwen"] },
  { id: "haleth", name: "Haus Haleth (Haladin)", feld: "#2a4a2a", bild: W_BIRKEN, quelle: "eigen",
    text: "Eigene Gestaltung: die Birken des Waldes Brethil, in dem das Volk der Haladin lebte. Ein Wappen ist nicht überliefert.",
    baum: "haleth", seiten: ["haleth"] },
  { id: "thal", name: "Könige von Thal (Haus Girion)", feld: "#8fb3d6", bild: W_PFEIL, quelle: "eigen",
    text: "Eigene Gestaltung: der Schwarze Pfeil, mit dem Bard den Drachen Smaug tötete, vor dem Einsamen Berg. Ein Wappen von Thal ist im Buch nicht beschrieben.",
    baum: "girion", seiten: ["bard", "thal", "girion", "bain"] },
  { id: "beorn", name: "Beorns Haus (Beorninger)", feld: "#d9a441", bild: W_TATZE, quelle: "eigen",
    text: "Eigene Gestaltung: eine Bärentatze, denn Beorn konnte die Gestalt eines grossen schwarzen Bären annehmen.",
    baum: "beorn", seiten: ["beorn", "beorninger"] }
];
const WAPPEN_ID = Object.fromEntries(WAPPEN.map(w => [w.id, w]));

// Ein Wappen als Grafik; gross = Darstellung in der Übersicht
function wappenSvg(id, gross) {
  const w = WAPPEN_ID[id]; if (!w) return "";
  const k = "wc" + id.replace(/\W/g, "") + (gross ? "g" : "k");
  return `<svg class="wappen-svg${gross ? " wgross" : ""}" viewBox="0 0 100 120" role="img" aria-label="Wappen: ${esc(w.name)}">
    <defs><clipPath id="${k}"><path d="${SCHILD}"/></clipPath>
    <linearGradient id="${k}l" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#fff" stop-opacity=".22"/><stop offset=".55" stop-color="#fff" stop-opacity="0"/><stop offset="1" stop-color="#000" stop-opacity=".22"/></linearGradient></defs>
    <g clip-path="url(#${k})"><rect width="100" height="120" fill="${w.feld}"/>${w.bild}<rect width="100" height="120" fill="url(#${k}l)"/></g>
    <path d="${SCHILD}" fill="none" stroke="#c9a44c" stroke-width="3.2"/><path d="${SCHILD}" fill="none" stroke="#7a5a12" stroke-width=".8" transform="translate(50 60) scale(.93) translate(-50 -60)"/></svg>`;
}
const quelleText = (w) => w.quelle === "buch" ? `<span class="wq buch">📖 nach dem Buch</span>` : `<span class="wq eigen">✏️ eigene Gestaltung</span>`;

// Kasten über einem Stammbaum
function wappenKasten(id) {
  const w = WAPPEN_ID[id]; if (!w) return "";
  return `<div class="wappen-kasten">${wappenSvg(id, true)}<div><b class="serif">${esc(w.name)}</b> ${quelleText(w)}<p>${esc(w.text)}</p>
    <a class="wappen-link" href="#/wappen">🛡️ Alle Wappen ansehen</a></div></div>`;
}

// Abschnitt «Wappen» auf einer Wiki-Seite
function wappenFuerSeite(s) {
  const l = WAPPEN.filter(w => (w.seiten || []).includes(s.id));
  if (!l.length) return "";
  return l.map(w => `<div class="wappen-kasten klein">${wappenSvg(w.id, true)}<div><b class="serif">${esc(w.name)}</b> ${quelleText(w)}<p>${esc(w.text)}</p>
    ${w.baum ? `<a class="l" href="#/baum/${w.baum}">🌳 Zum Stammbaum</a>` : ""}</div></div>`).join("");
}

// Übersichtsseite #/wappen
function wappenSeite() {
  return `<h1 class="kopfz serif">🛡️ Wappen der Häuser</h1>
  <p class="hinweis">Alle Wappen sind eigene Zeichnungen für dieses Wiki. «📖 nach dem Buch» heisst: Tolkien beschreibt dieses Zeichen. «✏️ eigene Gestaltung» heisst: Es ist kein Wappen überliefert, die Zeichnung zeigt, wofür das Haus bekannt ist.</p>
  <div class="wappen-raster">${WAPPEN.map(w => `<a class="wappen-karte" href="#/baum/${w.baum}">${wappenSvg(w.id, true)}<b>${esc(w.name)}</b>${quelleText(w)}</a>`).join("")}</div>`;
}
