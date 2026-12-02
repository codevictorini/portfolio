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
    title.textContent = "Feedback about an extension";
    intro.textContent = "We couldn’t tell which extension this is about. You can go back to the portfolio.";
    form.hidden = true;
    return;
  }

  document.title = `Feedback about ${source} | Victorini’s Work`;
  intro.textContent = `Would you like to tell me why you’re removing ${source}? Your answer helps me see what can be improved.`;

  if (!config?.url || !config?.publishableKey) {
    button.disabled = true;
    status.textContent = "Feedback is temporarily unavailable.";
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
    status.textContent = "Sending feedback…";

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
      status.textContent = "Thank you, your feedback has been sent.";
    } catch (error) {
      status.textContent = error.message === "Probeer het over een minuut opnieuw."
        ? "You just sent feedback. Please try again in a minute."
        : "Sending failed. Please try again later.";
    } finally {
      button.disabled = false;
    }
  });
})();
