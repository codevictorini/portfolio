"use strict";

(() => {
  const box = document.querySelector("#user-total");
  const number = document.querySelector("#user-total-number");
  if (!box || !number) return;

  let total = null;
  const render = () => {
    if (total === null) return;
    number.textContent = new Intl.NumberFormat(window.siteI18n.locale).format(total);
    box.hidden = false;
  };

  fetch("https://bigrgdwgzlvjmafgodhe.supabase.co/functions/v1/smooth-worker", { method: "GET" })
    .then((response) => {
      if (!response.ok) throw new Error("User counts unavailable.");
      return response.json();
    })
    .then((result) => {
      const counts = Object.values(result.extensions || {}).map((entry) => entry.users);
      if (!counts.length || !counts.every((count) => Number.isSafeInteger(count) && count >= 0)) return;
      total = counts.reduce((sum, count) => sum + count, 0);
      render();
    })
    .catch(() => {});

  window.addEventListener("langchange", render);
})();
