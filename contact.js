(() => {
  const form = document.querySelector("#contact-form");
  const status = document.querySelector("#contact-status");
  const submitButton = form?.querySelector('button[type="submit"]');
  const config = window.PortfolioSupabase;
  const t = (key) => window.siteI18n.t(key);

  if (!form || !status || !submitButton) return;
  if (!config?.url || !config?.publishableKey) {
    submitButton.disabled = true;
    status.textContent = t("d.contact_unavailable");
    return;
  }

  form.addEventListener("submit", async (event) => {
    event.preventDefault();
    if (!form.reportValidity()) return;

    const formData = new FormData(form);
    const payload = {
      name: String(formData.get("name") || "").trim(),
      discordUsername: String(formData.get("discordUsername") || "").trim(),
      message: `[Onderwerp: ${String(formData.get("topic") || "").trim()}]\n${String(formData.get("message") || "").trim()}`,
      company: String(formData.get("company") || "").trim(),
      source: "Portfolio",
    };

    submitButton.disabled = true;
    status.textContent = t("d.sending");

    try {
      const response = await fetch(`${config.url}/functions/v1/contact-owner`, {
        method: "POST",
        headers: {
          apikey: config.publishableKey,
          Authorization: `Bearer ${config.publishableKey}`,
          "Content-Type": "application/json",
        },
        body: JSON.stringify(payload),
      });

      if (response.status === 429) {
        status.textContent = t("d.ratelimit");
        return;
      }
      if (!response.ok) throw new Error(`Contact function responded with status ${response.status}.`);

      form.reset();
      status.textContent = t("d.sent");
    } catch (error) {
      console.error("The contact message could not be sent.", error);
      status.textContent = t("d.failed");
    } finally {
      submitButton.disabled = false;
    }
  });
})();
