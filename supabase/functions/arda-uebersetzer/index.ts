// Supabase Edge Function «arda-uebersetzer»
// Übersetzt kurze Texte Deutsch/Englisch ⇄ Tolkiens Sprachen mit Claude.
// Der Anthropic-Schlüssel liegt nur als Secret ANTHROPIC_API_KEY auf dem Server, nie im Wiki.
const ERLAUBT = ["https://knackebrot85.github.io", "http://localhost:8765"];
const SPRACHEN: Record<string, string> = { de: "Deutsch", en: "Englisch", q: "Quenya", s: "Sindarin", k: "Khuzdul", b: "Schwarze Sprache", a: "Adûnaisch", r: "Rohirrisch", w: "Westron" };

function cors(origin: string | null) {
  const o = origin && ERLAUBT.includes(origin) ? origin : ERLAUBT[0];
  return { "Access-Control-Allow-Origin": o, "Access-Control-Allow-Headers": "content-type, authorization, apikey", "Access-Control-Allow-Methods": "POST, OPTIONS" };
}

Deno.serve(async (req) => {
  const h = cors(req.headers.get("origin"));
  if (req.method === "OPTIONS") return new Response("ok", { headers: h });
  try {
    const { text, von, nach, woerter } = await req.json();
    // Schutz: nur kurze Texte und bekannte Sprachen
    if (typeof text !== "string" || !text.trim() || text.length > 300 || !SPRACHEN[von] || !SPRACHEN[nach]) {
      return new Response(JSON.stringify({ fehler: "Ungültige Anfrage" }), { status: 400, headers: { ...h, "content-type": "application/json" } });
    }
    const liste = Array.isArray(woerter) ? woerter.slice(0, 120).map((w: string) => String(w).slice(0, 120)).join("\n") : "";
    const system = `Du bist ein sorgfältiger Übersetzer für J.R.R. Tolkiens Sprachen.
Übersetze von ${SPRACHEN[von]} nach ${SPRACHEN[nach]}.
Nutze zuerst die belegten Wörter aus dieser Liste (Format: Sprache|Wort|Deutsch|Englisch|Beleg):
${liste}
Regeln:
- Verwende belegte Tolkien-Wörter, wo es sie gibt. Bilde fehlende Wörter nur nach Tolkiens Grammatik und markiere sie.
- Erfinde nichts, ohne es zu kennzeichnen.
- Antworte NUR als JSON: {"uebersetzung": "...", "woerter": [{"wort": "...", "bedeutung": "...", "status": "belegt|rekonstruiert"}], "hinweis": "ein kurzer Satz auf Deutsch zur Grammatik oder Unsicherheit"}`;
    const antwort = await fetch("https://api.anthropic.com/v1/messages", {
      method: "POST",
      headers: { "x-api-key": Deno.env.get("ANTHROPIC_API_KEY") ?? "", "anthropic-version": "2023-06-01", "content-type": "application/json" },
      body: JSON.stringify({ model: "claude-haiku-5-5", max_tokens: 800, system, messages: [{ role: "user", content: text }] })
    });
    const daten = await antwort.json();
    if (!antwort.ok) throw new Error(daten?.error?.message ?? "KI-Fehler");
    const roh = (daten.content?.[0]?.text ?? "").replace(/^```json\s*|\s*```$/g, "");
    let ergebnis; try { ergebnis = JSON.parse(roh); } catch { ergebnis = { uebersetzung: roh, woerter: [], hinweis: "" }; }
    return new Response(JSON.stringify(ergebnis), { headers: { ...h, "content-type": "application/json" } });
  } catch (e) {
    return new Response(JSON.stringify({ fehler: String(e instanceof Error ? e.message : e) }), { status: 500, headers: { ...h, "content-type": "application/json" } });
  }
});
