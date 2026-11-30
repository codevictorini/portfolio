"use strict";

(() => {
  const box = document.querySelector("#user-total");
  const number = document.querySelector("#user-total-number");
  if (!box || !number) return;

  fetch("https://bigrgdwgzlvjmafgodhe.supabase.co/functions/v1/smooth-worker", { method: "GET" })
    .then((response) => {
      if (!response.ok) throw new Error("Gebruikersaantallen niet beschikbaar.");
      return response.json();
    })
    .then((result) => {
      const counts = Object.values(result.extensions || {}).map((entry) => entry.users);
      if (!counts.length || !counts.every((count) => Number.isSafeInteger(count) && count >= 0)) return;
      const total = counts.reduce((sum, count) => sum + count, 0);
      number.textContent = new Intl.NumberFormat("nl-BE").format(total);
      box.hidden = false;
    })
    .catch(() => {});
})();
