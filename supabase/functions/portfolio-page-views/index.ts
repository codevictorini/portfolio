const allowedOrigin = "https://codevictorini.github.io";
// Alleen bij elke zoveelste bezoek komt er een melding in Discord (niet bij elk bezoek).
const notifyEveryVisits = 100;

function jsonResponse(origin: string, status: number, body: Record<string, string | number>): Response {
  return new Response(JSON.stringify(body), {
    status,
    headers: {
      "Access-Control-Allow-Origin": origin,
      "Access-Control-Allow-Methods": "GET, OPTIONS",
      "Content-Type": "application/json",
      "Cache-Control": "no-store",
      "Vary": "Origin",
    },
  });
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

  const supabaseUrl = Deno.env.get("SUPABASE_URL");
  const secretKeys = JSON.parse(Deno.env.get("SUPABASE_SECRET_KEYS") || "{}");
  const apiKey = secretKeys.default || Deno.env.get("SUPABASE_SERVICE_ROLE_KEY");
  // Eigen webhook voor de bezoekmeldingen; valt terug op de oude gedeelde webhook zolang die nog niet is ingesteld.
  const discordWebhookUrl = Deno.env.get("DISCORD_VIEWS_WEBHOOK_URL") || Deno.env.get("DISCORD_WEBHOOK_URL");
  if (!supabaseUrl || !apiKey) {
    console.error("Portfolio-teller mist serverconfiguratie.");
    return jsonResponse(origin, 503, { error: "Counter unavailable." });
  }

  try {
    const response = await fetch(`${supabaseUrl.replace(/\/+$/, "")}/rest/v1/rpc/increment_portfolio_page_views`, {
      method: "POST",
      headers: {
        apikey: apiKey,
        Authorization: `Bearer ${apiKey}`,
        "Content-Type": "application/json",
      },
      body: "{}",
    });
    if (!response.ok) {
      console.error("Portfolio-teller database-aanvraag faalde.", response.status);
      return jsonResponse(origin, 503, { error: "Counter unavailable." });
    }

    const totalViews = Number(await response.json());
    if (!Number.isSafeInteger(totalViews) || totalViews < 1) {
      console.error("Portfolio-teller gaf een ongeldige tellerstand terug.");
      return jsonResponse(origin, 503, { error: "Counter unavailable." });
    }

    if (totalViews % notifyEveryVisits !== 0) {
      // Geen Discord-melding voor gewone bezoeken.
    } else if (discordWebhookUrl) {
      try {
        const webhook = new URL(discordWebhookUrl);
        if (webhook.protocol !== "https:" || webhook.hostname !== "discord.com" || !webhook.pathname.startsWith("/api/webhooks/")) {
          console.error("De Discord-webhook voor de bezoekersteller is ongeldig ingesteld.");
        } else {
          const discordResponse = await fetch(discordWebhookUrl, {
            method: "POST",
            redirect: "error",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({
              embeds: [{
                author: {
                  name: "VICTORINI’S WORK  /  SITEACTIVITEIT",
                  url: "https://codevictorini.github.io/portfolio/",
                  icon_url: "https://codevictorini.github.io/portfolio/assets/favicon.png",
                },
                title: "Nieuwe mijlpaal voor je website",
                description: `## ${new Intl.NumberFormat("nl-BE").format(totalViews)} bezoeken\nJe portfolio heeft een nieuwe mijlpaal bereikt.`,
                color: 0x171717,
                fields: [
                  { name: "Totaal", value: `**${new Intl.NumberFormat("nl-BE").format(totalViews)}** bezoeken`, inline: true },
                  { name: "Type", value: "Portfolio", inline: true },
                ],
                thumbnail: { url: "https://codevictorini.github.io/portfolio/assets/favicon.png" },
                footer: { text: `Victorini’s Work · Melding bij elke ${notifyEveryVisits} bezoeken` },
                timestamp: new Date().toISOString(),
              }],
              allowed_mentions: { parse: [] },
            }),
          });
          if (!discordResponse.ok) {
            console.error("Discord heeft de bezoekmelding niet aanvaard.", discordResponse.status);
          }
        }
      } catch {
        console.error("Versturen van de bezoekmelding naar Discord is mislukt.");
      }
    } else {
      console.error("De Discord-webhook voor de bezoekersteller ontbreekt.");
    }

    return jsonResponse(origin, 200, { totalViews });
  } catch {
    console.error("Portfolio-teller kon de database niet bereiken.");
    return jsonResponse(origin, 503, { error: "Counter unavailable." });
  }
});
