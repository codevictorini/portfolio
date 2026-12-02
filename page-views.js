"use strict";

(() => {
  const display = document.querySelector("#portfolio-page-views");
  const t = (key, vars) => window.siteI18n.t(key, vars);
  let total = null;

  function render() {
    if (!display) return;
    if (total === null) {
      display.textContent = "—";
      display.parentElement?.setAttribute("aria-label", t("d.visits_na"));
      return;
    }
    const formatted = new Intl.NumberFormat(window.siteI18n.locale).format(total);
    display.textContent = formatted;
    display.parentElement?.setAttribute("aria-label", t("d.visits", { n: formatted }));
  }

  fetch("https://bigrgdwgzlvjmafgodhe.supabase.co/functions/v1/portfolio-page-views", {
    method: "GET",
    cache: "no-store",
  })
    .then((response) => {
      if (!response.ok) throw new Error("Counter unavailable.");
      return response.json();
    })
    .then((result) => {
      if (!Number.isSafeInteger(result.totalViews) || result.totalViews < 0) {
        throw new Error("Invalid counter value.");
      }
      total = result.totalViews;
      render();
    })
    .catch(() => {
      total = null;
      render();
    });

  window.addEventListener("langchange", () => {
    if (total !== null) render();
  });
})();
