/* =========================================================
   Rezyume sahifasi — PDF sifatida saqlash
   ========================================================= */

(() => {
  "use strict";

  const printBtn = document.getElementById("printBtn");
  const yearEl = document.getElementById("resumeYear");

  if (yearEl) {
    yearEl.textContent = String(new Date().getFullYear());
  }

  if (printBtn) {
    printBtn.addEventListener("click", () => {
      window.print();
    });
  }
})();
