"use strict";

(() => {
  const display = document.querySelector("#portfolio-page-views");

  fetch("https://bigrgdwgzlvjmafgodhe.supabase.co/functions/v1/portfolio-page-views", {
    method: "GET",
    cache: "no-store",
  })
    .then((response) => {
      if (!response.ok) throw new Error("Teller niet beschikbaar.");
      return response.json();
    })
    .then((result) => {
      if (!Number.isSafeInteger(result.totalViews) || result.totalViews < 0) {
        throw new Error("Ongeldige tellerstand.");
      }
      if (display) {
        display.textContent = `${new Intl.NumberFormat("nl-BE").format(result.totalViews)} bezoeken`;
      }
    })
    .catch(() => {
      if (display) display.textContent = "Websitebezoeken";
    });
})();
