// ===== Weitere Bilder aus mehreren Wikis (Version 1.1) =====
// Holt zu jeder Seite alle Bilder aus Tolkien Gateway, Ardapedia und den beiden Fandom-Wikis.
// Alles läuft nur im Browser: Auf GitHub liegt kein einziges Bild.
// Technik: Jedes dieser Wikis ist ein «MediaWiki» mit einer offenen Schnittstelle (api.php).
// Mit «origin=*» darf unsere Seite diese Schnittstelle direkt im Browser abfragen.

const GAL_QUELLEN = [
  // sprache "en" = englischer Seitentitel (wie bei Tolkien Gateway), "de" = deutscher Titel
  { id: "tg", name: "Tolkien Gateway", kurz: "TG", api: "https://tolkiengateway.net/w/api.php", wiki: "https://tolkiengateway.net/wiki/", sprache: "en" },
  { id: "ap", name: "Ardapedia", kurz: "Ardapedia", api: "https://www.ardapedia.org/w/api.php", wiki: "https://www.ardapedia.org/wiki/", sprache: "de" },
  { id: "fe", name: "Fandom (englisch)", kurz: "Fandom en", api: "https://lotr.fandom.com/api.php", wiki: "https://lotr.fandom.com/wiki/", sprache: "en" },
  { id: "fd", name: "Fandom (deutsch)", kurz: "Fandom de", api: "https://lotr.fandom.com/de/api.php", wiki: "https://lotr.fandom.com/de/wiki/", sprache: "de" }
];
const galerieAn = () => lade("galerie", true);
const galQuellenAn = () => lade("galquellen", GAL_QUELLEN.map(q => q.id));

// Zwischenspeicher: pro Wiki und Titel die gefundene Bilderliste (max. 150 Einträge, älteste fliegen raus)
let galCache = null; // wird erst beim ersten Gebrauch aus dem Gerätespeicher gelesen
const galC = () => galCache || (galCache = lade("galcache", {}));
function galMerke(schluessel, wert) {
  galC();
  galCache[schluessel] = { z: Date.now(), b: wert };
  const alle = Object.entries(galCache);
  if (alle.length > 150) alle.sort((a, b) => a[1].z - b[1].z).slice(0, alle.length - 150).forEach(([k]) => delete galCache[k]);
  try { speichere("galcache", galCache); } catch (e) { /* Speicher voll: nur ohne Zwischenspeicher weiter */ }
}

// Unpassende Dateien aussortieren: Symbole, Wappen-GIFs, Ton, PDF, Mini-Bilder
function galBrauchbar(titel, info) {
  if (!info || !/^image\/(jpeg|png|webp)$/i.test(info.mime || "")) return false;
  if ((info.width || 0) < 220 || (info.height || 0) < 160) return false;
  return !/icon|logo|banner|wappen|wiki\.png|sound|placeholder|disambig|stub|flag/i.test(titel);
}

// Dateiname in lesbare Bildunterschrift + Künstler + Art (Kunst, Film, Serie, Spiel) umwandeln
function galBeschreibe(dateititel) {
  let n = dateititel.replace(/^(File|Datei):/, "").replace(/\.[a-z0-9]+$/i, "").replace(/_/g, " ").trim();
  let kuenstler = "";
  const m = n.match(/^(.+?)\s[-–]\s(.+)$/);
  const werk = /film|series|serie|game|hobbit|rings|online|lotr|trop|shadow of|war in the north|card/i;
  if (m && !werk.test(m[1]) && !werk.test(m[2])) { kuenstler = m[1]; n = m[2]; }
  else if (m && werk.test(m[2]) && !werk.test(m[1])) n = m[1] + " (" + m[2] + ")";
  else if (m && werk.test(m[1]) && !werk.test(m[2])) n = m[2] + " (" + m[1] + ")";
  const by = n.match(/\bby\s+([A-Z][\w.]+(?:\s[A-Z][\w.]+)?)/) || n.match(/,\s*([A-Z][a-z]+(?:\s[A-Z][a-z]+)?)$/);
  if (!kuenstler && by) kuenstler = by[1];
  const t = dateititel.toLowerCase();
  let art = "Kunst";
  if (/rings of power|trop\b|tv series|serie/.test(t)) art = "Serie";
  else if (/film|hobbit|botfa|auj|lotr78|movie|blanchett|jackson|bakshi/.test(t)) art = "Film";
  else if (/game|spiel|online|shadow of|card|mordor|lego|lcg/.test(t)) art = "Spiel";
  return { text: n, kuenstler, art };
}

// Bilder einer Seite bei einem Wiki holen
async function galHoleWiki(q, titel) {
  const schluessel = q.id + ":" + titel;
  if (galC()[schluessel]) return galCache[schluessel].b;
  const url = q.api + "?action=query&generator=images&gimlimit=60&prop=imageinfo&iiprop=url|size|mime&iiurlwidth=900&redirects=1&format=json&origin=*&titles=" + encodeURIComponent(titel);
  try {
    const j = await (await fetch(url, { referrerPolicy: "no-referrer" })).json();
    const liste = Object.values((j.query && j.query.pages) || {})
      .map(p => ({ titel: p.title, info: (p.imageinfo || [])[0] }))
      .filter(x => galBrauchbar(x.titel, x.info))
      .map(x => ({ src: x.info.thumburl || x.info.url, gross: x.info.url, datei: x.titel, seite: x.info.descriptionurl, q: q.id, b: x.info.width, h: x.info.height }));
    galMerke(schluessel, liste);
    return liste;
  } catch (e) { return null; } // offline oder gesperrt: dieses Wiki einfach auslassen
}

// Gleiche Bilder (z. B. dasselbe Nasmith-Bild in zwei Wikis) nur einmal zeigen
const galSchluessel = (d) => d.replace(/^(File|Datei):/, "").toLowerCase().replace(/\.[a-z0-9]+$/, "").replace(/[^a-z0-9]/g, "");

let GAL = { id: null, bilder: [], filter: "alle" };

async function ladeGalerie(id) {
  const platz = document.getElementById("galerie"); if (!platz) return;
  platz.innerHTML = "";
  const s = NACH_ID[id]; if (!s || !galerieAn()) return;
  platz.innerHTML = `<div class="gal-kopf"><b>🖼️ Weitere Bilder</b><span class="gal-lade">werden gesucht …</span></div>`;
  const en = tgTitel(s), de = s.titel.replace(/\s*\(.*\)$/, "");
  const aktiv = GAL_QUELLEN.filter(q => galQuellenAn().includes(q.id));
  const [ergebnisse] = await Promise.all([
    Promise.all(aktiv.map(q => galHoleWiki(q, q.sprache === "en" ? en : de))),
    autoBilder() ? holeBilder([en]) : null // Titelbild kennen, damit es unten nicht doppelt erscheint
  ]);
  if (location.hash !== "#/s/" + id || !document.getElementById("galerie")) return;
  const gesehen = new Set(), bilder = [];
  // Hauptbild oben nicht doppelt zeigen
  const haupt = bildCache[en]; if (haupt && haupt.datei) gesehen.add(galSchluessel(haupt.datei));
  ergebnisse.forEach(liste => (liste || []).forEach(b => {
    const k = galSchluessel(b.datei); if (gesehen.has(k)) return; gesehen.add(k);
    bilder.push(Object.assign(b, galBeschreibe(b.datei)));
  }));
  GAL = { id, bilder, filter: "alle" };
  zeigeGalerie();
}

function zeigeGalerie() {
  const platz = document.getElementById("galerie"); if (!platz) return;
  const { bilder } = GAL;
  if (!bilder.length) { platz.innerHTML = `<p class="quelle">Keine weiteren Bilder in den Wikis gefunden.</p>`; return; }
  // Filter-Knöpfe: nach Art (Kunst/Film/Serie/Spiel) und nach Wiki
  const arten = ["Kunst", "Film", "Serie", "Spiel"].filter(a => bilder.some(b => b.art === a));
  const wikis = GAL_QUELLEN.filter(q => bilder.some(b => b.q === q.id));
  const knopf = (wert, text, n) => `<button class="${GAL.filter === wert ? "an" : ""}" onclick="GAL.filter='${wert}';zeigeGalerie()">${text} <small>${n}</small></button>`;
  const sichtbar = galSichtbar();
  platz.innerHTML = `
    <div class="gal-kopf"><b>🖼️ Weitere Bilder</b><span>${bilder.length} aus ${wikis.length} ${wikis.length === 1 ? "Wiki" : "Wikis"}</span></div>
    <div class="gal-filter">${knopf("alle", "Alle", bilder.length)}${arten.map(a => knopf(a, { Kunst: "🎨 Kunst", Film: "🎬 Film", Serie: "📺 Serie", Spiel: "🎲 Spiel" }[a], bilder.filter(b => b.art === a).length)).join("")}${wikis.map(q => knopf("q:" + q.id, q.kurz, bilder.filter(b => b.q === q.id).length)).join("")}</div>
    <div class="gal-leiste">${sichtbar.map((b, i) => `<button class="gal-bild" onclick="galOeffne(${i})" title="${esc(b.text)}">
      <img src="${esc(b.src)}" alt="" loading="lazy" referrerpolicy="no-referrer" onerror="this.parentNode.remove()">
      <span>${esc(b.kuenstler || b.art)}</span></button>`).join("")}</div>
    <p class="quelle" style="word-break:normal">Wischen · antippen für gross · nur zur privaten Ansicht, Rechte bei Künstlern und Studios</p>`;
  galBadge();
}
const galSichtbar = () => GAL.bilder.filter(b => GAL.filter === "alle" || b.art === GAL.filter || "q:" + b.q === GAL.filter);

// ===== Grossansicht zum Durchblättern (Wischen, Pfeile, Tastatur) =====
function galOeffne(nr) {
  const liste = galSichtbar(); let i = nr;
  const hg = document.createElement("div"); hg.className = "gal-gross";
  document.body.appendChild(hg); document.body.style.overflow = "hidden";
  const zu = () => { hg.remove(); document.body.style.overflow = ""; document.removeEventListener("keydown", taste); };
  const zeig = () => {
    const b = liste[i], q = GAL_QUELLEN.find(x => x.id === b.q);
    hg.innerHTML = `
      <button class="gal-zu" aria-label="Schliessen">✕</button>
      <div class="gal-zahl">${i + 1} / ${liste.length}</div>
      <img src="${esc(b.src)}" alt="" referrerpolicy="no-referrer">
      ${liste.length > 1 ? `<button class="gal-pfeil links" aria-label="Zurück">‹</button><button class="gal-pfeil rechts" aria-label="Weiter">›</button>` : ""}
      <div class="gal-info">
        <div class="serif" style="font-size:17px">${esc(b.text)}</div>
        <div style="color:#cfc4a8;font-size:13.5px">${b.kuenstler ? "🎨 " + esc(b.kuenstler) + " · " : ""}${esc(b.art)} · <a href="${esc(b.seite)}" target="_blank" rel="noreferrer" style="text-decoration:underline">${esc(q.name)}</a></div>
        <div class="zeile-knoepfe" style="justify-content:flex-start;margin-top:8px"><button class="ja" id="galHaupt">⭐ Als Hauptbild verwenden</button></div>
      </div>`;
    hg.querySelector(".gal-zu").onclick = zu;
    const l = hg.querySelector(".links"), r = hg.querySelector(".rechts");
    if (l) l.onclick = (e) => { e.stopPropagation(); blaettern(-1); };
    if (r) r.onclick = (e) => { e.stopPropagation(); blaettern(1); };
    hg.querySelector("#galHaupt").onclick = async () => {
      await BildDB.setze(GAL.id, { src: b.src, quelle: (b.kuenstler ? b.kuenstler + " · " : "") + q.name });
      zu(); ladeBild(GAL.id);
    };
  };
  const blaettern = (d) => { i = (i + d + liste.length) % liste.length; zeig(); };
  const taste = (e) => { if (e.key === "Escape") zu(); if (e.key === "ArrowLeft") blaettern(-1); if (e.key === "ArrowRight") blaettern(1); };
  document.addEventListener("keydown", taste);
  // Wischen auf dem Handy: links/rechts blättert, nach unten schliesst
  let x0 = null, y0 = null;
  hg.addEventListener("touchstart", e => { x0 = e.touches[0].clientX; y0 = e.touches[0].clientY; }, { passive: true });
  hg.addEventListener("touchend", e => {
    if (x0 === null) return;
    const dx = e.changedTouches[0].clientX - x0, dy = e.changedTouches[0].clientY - y0; x0 = null;
    if (Math.abs(dx) > 50 && Math.abs(dx) > Math.abs(dy)) blaettern(dx < 0 ? 1 : -1);
    else if (dy > 90) zu();
  });
  zeig();
}

// Aussehen der Galerie (passt sich den drei Stilen an)
(function () {
  const css = document.createElement("style");
  css.textContent = `
  #galerie { margin: 2px 0 10px; }
  .gal-kopf { display: flex; justify-content: space-between; align-items: baseline; gap: 10px; margin: 6px 0; font-size: 15px; }
  .gal-kopf span { color: var(--seite-text2); font-size: 13px; }
  .gal-lade { animation: galBlink 1.2s infinite; }
  @keyframes galBlink { 50% { opacity: .4; } }
  .gal-filter { display: flex; gap: 6px; overflow-x: auto; padding-bottom: 6px; scrollbar-width: none; }
  .gal-filter button { flex-shrink: 0; border: 1px solid var(--seite-rand); background: var(--seite-box); color: var(--seite-text); border-radius: 18px; padding: 6px 12px; font-size: 13.5px; min-height: 36px; white-space: nowrap; }
  .gal-filter button small { color: var(--seite-text2); }
  .gal-filter button.an { background: var(--akzent); border-color: var(--akzent); color: #2a2110; }
  .gal-filter button.an small { color: inherit; }
  [data-stil="B"] .gal-filter button.an { color: #0c1024; } [data-stil="C"] .gal-filter button.an { color: #fff; }
  .gal-leiste { display: flex; gap: 8px; overflow-x: auto; scroll-snap-type: x mandatory; padding: 2px 0 8px; }
  .gal-bild { flex-shrink: 0; scroll-snap-align: start; position: relative; width: 116px; height: 150px; padding: 0; border: 1px solid var(--seite-rand); border-radius: 10px; overflow: hidden; background: var(--seite-box); }
  .gal-bild { display: flex; flex-direction: column; }
  .gal-bild img { width: 100%; flex: 1; min-height: 0; object-fit: contain; display: block; background: #0002; } /* ganzes Bild zeigen, nicht abschneiden */
  .gal-bild span { padding: 3px 6px; font-size: 11px; color: var(--seite-text); text-align: left; background: var(--seite-box); white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
  @media (min-width: 900px) { .gal-bild { width: 140px; height: 180px; } }
  .gal-gross { position: fixed; inset: 0; z-index: 60; background: #0b0906f2; display: flex; align-items: center; justify-content: center; }
  .gal-gross img { max-width: 100vw; max-height: calc(100vh - 170px); object-fit: contain; }
  .gal-zu { position: absolute; top: calc(10px + env(safe-area-inset-top)); right: 12px; width: 46px; height: 46px; border-radius: 50%; border: 0; background: #fff2; color: #fff; font-size: 20px; }
  .gal-zahl { position: absolute; top: calc(22px + env(safe-area-inset-top)); left: 16px; color: #cfc4a8; font-size: 14px; }
  .gal-pfeil { position: absolute; top: 50%; transform: translateY(-50%); width: 48px; height: 64px; border: 0; border-radius: 12px; background: #fff1; color: #fff; font-size: 34px; }
  .gal-pfeil.links { left: 6px; } .gal-pfeil.rechts { right: 6px; }
  .gal-info { position: absolute; left: 0; right: 0; bottom: 0; padding: 12px 16px calc(14px + env(safe-area-inset-bottom)); background: linear-gradient(transparent, #000d 30%); color: #fff; }
  .gal-info a { color: #f0d68e; }`;
  document.head.appendChild(css);
})();

// Einstellungen: einzelnes Wiki für die Galerie ein- oder ausschalten
function galQuelleUmschalten(id) {
  const an = galQuellenAn();
  speichere("galquellen", an.includes(id) ? an.filter(x => x !== id) : [...an, id]);
  zeige();
}

// Kleiner Knopf «🖼️ N Bilder» oben im Titelbild: springt zur Galerie
function galBadge() {
  const bild = document.querySelector(".blatt .hero");
  const n = GAL.bilder.length;
  if (!bild || !n || GAL.id === null || location.hash !== "#/s/" + GAL.id) return;
  let k = bild.querySelector(".gal-badge");
  if (!k) { k = document.createElement("button"); k.className = "gal-badge"; bild.appendChild(k);
    k.onclick = () => document.getElementById("galerie").scrollIntoView({ behavior: "smooth", block: "start" }); }
  const text = "🖼️ " + n + " Bilder";
  if (k.textContent !== text) k.textContent = text; // nur bei Änderung, sonst Endlosschleife mit dem Beobachter
}
// Das Hauptbild wird manchmal erst später geladen: dann den Knopf nachträglich setzen
document.addEventListener("DOMContentLoaded", () => new MutationObserver(() => galBadge()).observe(document.body, { childList: true, subtree: true }));
(function () {
  const css = document.createElement("style");
  css.textContent = `.gal-badge { position: absolute; top: 10px; right: 10px; z-index: 3; border: 0; border-radius: 16px; padding: 6px 11px; font-size: 13px; background: #000b; color: #fff; }`;
  document.head.appendChild(css);
})();
