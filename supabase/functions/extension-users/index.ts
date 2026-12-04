const allowedOrigin = "https://codevictorini.github.io";
const cacheMs = 6 * 60 * 60 * 1000;
// Na een mislukte poging (bv. de store toont nog geen aantal) probeert de functie het pas na dit interval opnieuw.
const retryMs = 30 * 60 * 1000;

// Vaste lijst: de functie haalt alleen deze pagina's op.
const extensions: Record<string, string> = {
  yalsify: "https://chromewebstore.google.com/detail/smartschool-yalsify/milkjfkemfcabnobbbobmimndgbfgmcp?hl=en",
  "smartschool-mod": "https://chromewebstore.google.com/detail/smartschool-mod/ljckdkmlkanjmldpecjahangpfnpaldh?hl=en",
  puntklik: "https://chromewebstore.google.com/detail/gidgeobfhgfbofcidaaolchabbibcbbj?hl=en",
  samurai: "https://chromewebstore.google.com/detail/dafdmaejjdlepjfkfdlpjfafjihhmaid?hl=en",
};

type Row = { slug: string; users: number; updated_at: string };

function jsonResponse(origin: string, status: number, body: unknown): Response {
  return new Response(JSON.stringify(body), {
    status,
    headers: {
      "Access-Control-Allow-Origin": origin,
      "Access-Control-Allow-Methods": "GET, OPTIONS",
      "Content-Type": "application/json",
      "Cache-Control": "public, max-age=300",
      "Vary": "Origin",
    },
  });
}

// Leest "48 users", "1,000 users", "10,000+ users" of "2M users" uit de pagina.
function parseUsers(html: string): number | null {
  const match = html.match(/([\d][\d.,   ]*)\s*([KkMm])?\+?\s*(?:users|gebruikers)\b/);
  if (!match) return null;
  const base = Number(match[1].replace(/[^\d]/g, ""));
  if (!Number.isSafeInteger(base)) return null;
  const suffix = (match[2] || "").toUpperCase();
  const users = suffix === "K" ? base * 1_000 : suffix === "M" ? base * 1_000_000 : base;
  return Number.isSafeInteger(users) && users >= 0 ? users : null;
}

async function fetchStoreUsers(url: string): Promise<number | null> {
  try {
    const response = await fetch(url, {
      redirect: "follow",
      signal: AbortSignal.timeout(8000),
      headers: { "Accept-Language": "en-US,en;q=0.9", "User-Agent": "Mozilla/5.0 (compatible; PortfolioCounter/1.0)" },
    });
    if (!response.ok) return null;
    return parseUsers(await response.text());
  } catch {
    return null;
  }
}

Deno.serve(async (request: Request): Promise<Response> => {
  const origin = request.headers.get("origin");
  if (origin !== allowedOrigin) return new Response("Forbidden", { status: 403 });

  if (request.method === "OPTIONS") {
    return new Response(null, {
      status: 204,
      headers: {
        "Access-Control-Allow-Origin": origin,
        "Access-Control-Allow-Methods": "GET, OPTIONS",
        "Vary": "Origin",
      },
    });
  }
  if (request.method !== "GET") return jsonResponse(origin, 405, { error: "Method not allowed." });

  const supabaseUrl = Deno.env.get("SUPABASE_URL")?.replace(/\/+$/, "");
  const secretKeys = JSON.parse(Deno.env.get("SUPABASE_SECRET_KEYS") || "{}");
  const apiKey = secretKeys.default || Deno.env.get("SUPABASE_SERVICE_ROLE_KEY");
  if (!supabaseUrl || !apiKey) {
    console.error("Extensietelling mist serverconfiguratie.");
    return jsonResponse(origin, 503, { error: "Counts unavailable." });
  }
  const headers = { apikey: apiKey, Authorization: `Bearer ${apiKey}`, "Content-Type": "application/json" };

  try {
    const read = await fetch(`${supabaseUrl}/rest/v1/extension_user_counts?select=slug,users,updated_at`, { headers });
    if (!read.ok) {
      console.error("Extensietelling kon de database niet lezen.", read.status);
      return jsonResponse(origin, 503, { error: "Counts unavailable." });
    }
    const cached = new Map<string, Row>(((await read.json()) as Row[]).map((row) => [row.slug, row]));

    const now = Date.now();
    const stale = Object.keys(extensions).filter((slug) => {
      const row = cached.get(slug);
      return !row || now - new Date(row.updated_at).getTime() > cacheMs;
    });

    await Promise.all(stale.map(async (slug) => {
      const users = await fetchStoreUsers(extensions[slug]);
      let row: Row;
      if (users === null) {
        console.error("Gebruikersaantal kon niet uit de Web Store gelezen worden.", slug);
        // Behoud het oude getal (of 0) en probeer het pas na retryMs opnieuw, zodat bezoekers niet telkens de store raken.
        row = {
          slug,
          users: cached.get(slug)?.users ?? 0,
          updated_at: new Date(Date.now() - cacheMs + retryMs).toISOString(),
        };
      } else {
        row = { slug, users, updated_at: new Date().toISOString() };
      }
      const write = await fetch(`${supabaseUrl}/rest/v1/extension_user_counts?on_conflict=slug`, {
        method: "POST",
        headers: { ...headers, Prefer: "resolution=merge-duplicates,return=minimal" },
        body: JSON.stringify(row),
      });
      if (write.ok) cached.set(slug, row);
      else console.error("Gebruikersaantal kon niet opgeslagen worden.", slug, write.status);
    }));

    const result: Record<string, { users: number; updatedAt: string }> = {};
    for (const slug of Object.keys(extensions)) {
      const row = cached.get(slug);
      if (row) result[slug] = { users: Number(row.users), updatedAt: row.updated_at };
    }
    return jsonResponse(origin, 200, { extensions: result });
  } catch {
    console.error("Extensietelling kon de database niet bereiken.");
    return jsonResponse(origin, 503, { error: "Counts unavailable." });
  }
});
