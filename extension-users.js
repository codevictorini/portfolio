"use strict";

(() => {
  const targets = document.querySelectorAll("[data-extension-users]");
  if (!targets.length) return;

  fetch("https://bigrgdwgzlvjmafgodhe.supabase.co/functions/v1/extension-users", { method: "GET" })
    .then((response) => {
      if (!response.ok) throw new Error("Gebruikersaantallen niet beschikbaar.");
      return response.json();
    })
    .then((result) => {
      targets.forEach((target) => {
        const entry = result.extensions?.[target.dataset.extensionUsers];
        if (!entry || !Number.isSafeInteger(entry.users) || entry.users < 0) return;
        target.textContent = `${new Intl.NumberFormat("nl-BE").format(entry.users)} gebruikers`;
        target.hidden = false;
      });
    })
    .catch(() => {});
})();
