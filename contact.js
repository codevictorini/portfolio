(() => {
  const form = document.querySelector("#contact-form");
  const status = document.querySelector("#contact-status");
  const submitButton = form?.querySelector('button[type="submit"]');
  const config = window.PortfolioSupabase;

  if (!form || !status || !submitButton) return;
  if (!config?.url || !config?.publishableKey) {
    submitButton.disabled = true;
    status.textContent = "Contact is temporarily unavailable.";
    return;
  }

  form.addEventListener("submit", async (event) => {
    event.preventDefault();
    if (!form.reportValidity()) return;

    const formData = new FormData(form);
    const payload = {
      name: String(formData.get("name") || "").trim(),
      discordUsername: String(formData.get("discordUsername") || "").trim(),
      message: String(formData.get("message") || "").trim(),
      company: String(formData.get("company") || "").trim(),
      source: "Portfolio",
    };

    submitButton.disabled = true;
    status.textContent = "Sending message…";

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
        status.textContent = "You just sent a message. Please try again later.";
        return;
      }
      if (!response.ok) throw new Error(`Contact function responded with status ${response.status}.`);

      form.reset();
      status.textContent = "Thank you! Your message has been sent.";
    } catch (error) {
      console.error("The contact message could not be sent.", error);
      status.textContent = "Sending failed. Please try again later.";
    } finally {
      submitButton.disabled = false;
    }
  });
})();
