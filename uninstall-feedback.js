"use strict";

(() => {
  const form = document.querySelector("#uninstall-feedback-form");
  const status = document.querySelector("#feedback-status");
  const button = form?.querySelector('button[type="submit"]');
  const title = document.querySelector("#feedback-title");
  const intro = document.querySelector("#feedback-intro");
  const config = window.PortfolioSupabase;
  const extension = new URLSearchParams(window.location.search).get("extension");
  const names = {
    "smartschool-mod": "Smartschool Mod",
    puntklik: "PuntKlik",
    samurai: "Samurai Ad Blocker",
  };
  const source = names[extension];

  const t = (key, vars) => window.siteI18n.t(key, vars);

  if (!form || !status || !button) return;

  function renderHeading() {
    if (!source) {
      title.textContent = t("d.fb_unknown_title");
      intro.textContent = t("d.fb_unknown_intro");
      return;
    }
    document.title = t("d.fb_title", { name: source });
    intro.textContent = t("d.fb_intro", { name: source });
  }

  renderHeading();
  window.addEventListener("langchange", renderHeading);
  if (!source) {
    form.hidden = true;
    return;
  }

  if (!config?.url || !config?.publishableKey) {
    button.disabled = true;
    status.textContent = t("d.fb_unavailable");
    return;
  }

  form.addEventListener("submit", async (event) => {
    event.preventDefault();
    if (!form.reportValidity()) return;

    const data = new FormData(form);
    const reason = String(data.get("reason") || "").trim();
    const details = String(data.get("details") || "").trim();
    const company = String(data.get("company") || "").trim();
    const message = `Verwijderfeedback\nReden: ${reason}${details ? `\n\nExtra uitleg: ${details}` : ""}`;

    button.disabled = true;
    status.textContent = t("d.fb_sending");

    try {
      const response = await fetch(`${config.url}/functions/v1/contact-owner`, {
        method: "POST",
        headers: {
          apikey: config.publishableKey,
          Authorization: `Bearer ${config.publishableKey}`,
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ name: "Anoniem", message, company, source }),
      });

      const result = await response.json().catch(() => ({}));
      if (!response.ok) throw new Error(result.error || "Sending failed.");
      form.reset();
      status.textContent = t("d.fb_sent");
    } catch (error) {
      status.textContent = error.message === "Probeer het over een minuut opnieuw."
        ? t("d.fb_ratelimit")
        : t("d.failed");
    } finally {
      button.disabled = false;
    }
  });
})();
