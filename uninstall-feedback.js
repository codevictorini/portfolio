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
  };
  const source = names[extension];

  if (!form || !status || !button) return;
  if (!source) {
    title.textContent = "Feedback over een extensie";
    intro.textContent = "We konden niet zien over welke extensie het gaat. Je kunt terug naar de portfolio.";
    form.hidden = true;
    return;
  }

  document.title = `Feedback over ${source} | Victorini’s Work`;
  intro.textContent = `Wil je vertellen waarom je ${source} verwijdert? Je antwoord helpt om te zien wat beter kan.`;

  if (!config?.url || !config?.publishableKey) {
    button.disabled = true;
    status.textContent = "Feedback is tijdelijk niet beschikbaar.";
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
    status.textContent = "Feedback wordt verstuurd…";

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
      if (!response.ok) throw new Error(result.error || "Versturen is niet gelukt.");
      form.reset();
      status.textContent = "Bedankt, je feedback is verstuurd.";
    } catch (error) {
      status.textContent = error.message === "Probeer het over een minuut opnieuw."
        ? "Je hebt net al feedback verstuurd. Probeer het over een minuut opnieuw."
        : "Versturen is niet gelukt. Probeer het later opnieuw.";
    } finally {
      button.disabled = false;
    }
  });
})();
