// Once the extension is approved, paste its Chrome Web Store link here.
// Every "Get it" button then points to the store, and the "coming soon" note disappears.
const STORE_URL = "";

if (STORE_URL) {
  document.querySelectorAll("[data-install]").forEach((a) => {
    a.href = STORE_URL;
    a.target = "_blank";
    a.rel = "noopener";
  });
  document.querySelectorAll("[data-install-label]").forEach((s) => (s.textContent = "Add to Chrome, it's free"));
  document.querySelectorAll("[data-store-note]").forEach((n) => n.remove());
}
