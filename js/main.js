// Minimal vanilla JS — no build step required.

// Current year in the footer.
document.querySelectorAll('#yr').forEach(function (el) {
  el.textContent = new Date().getFullYear();
});
