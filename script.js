// Paste your Google Play listing URL between the quotes
const PLAY_URL = "";
document.querySelectorAll("[data-play]").forEach(a => {
  if (PLAY_URL) a.href = PLAY_URL; else a.hidden = true;
});
document.querySelectorAll("[data-year]").forEach(e => e.textContent = new Date().getFullYear());
