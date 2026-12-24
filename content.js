// Focus Mode for YouTube — toggles classes on <html> (styling lives in focus.css)
// and turns off autoplay-next so the next video doesn't start on its own.

const DEFAULTS = {
  enabled: true,
  related: true,     // recommended videos + chips (All / From the series / Related ...)
  comments: true,
  endscreen: true,   // end-of-video wall, end cards, "More videos" on pause
  autoplay: true,    // true = stop autoplay-next
  description: false,
  home: false,       // hide the home page feed
  shorts: false
};
const CLASS_KEYS = ["related", "comments", "endscreen", "description", "home", "shorts"];

let settings = { ...DEFAULTS };

function applyClasses() {
  const root = document.documentElement;
  root.classList.toggle("ytf-on", !!settings.enabled);
  for (const key of CLASS_KEYS) root.classList.toggle("ytf-" + key, !!settings[key]);
}

// --- Autoplay-next: keep YouTube's own toggle switched off.
// The player ignores clicks until it's ready, so retry (at most every 1.5s) until it reads "off".
// If YOU click the autoplay button yourself, we leave it alone for that video.
let lastClick = 0;
let userOverrode = false;
function disableAutoplay() {
  if (!settings.enabled || !settings.autoplay || userOverrode) return;
  if (!location.pathname.startsWith("/watch")) return;
  const toggle = document.querySelector(".ytp-autonav-toggle-button");
  if (!toggle || toggle.getAttribute("aria-checked") !== "true") return;
  const now = Date.now();
  if (now - lastClick < 1500) return;
  lastClick = now;
  (toggle.closest("button") || toggle).click();
}
document.addEventListener("click", (e) => {
  if (e.isTrusted && e.target.closest?.(".ytp-autonav-toggle-button, .ytp-autonav-toggle, [data-tooltip-target-id='ytp-autonav-toggle-button']")) {
    userOverrode = true;
  }
}, true);

function load() {
  chrome.storage.sync.get(DEFAULTS, (stored) => {
    settings = { ...DEFAULTS, ...stored };
    applyClasses();
    disableAutoplay();
  });
}

chrome.storage.onChanged.addListener((changes, area) => {
  if (area !== "sync") return;
  for (const [key, { newValue }] of Object.entries(changes)) settings[key] = newValue;
  if (changes.autoplay || changes.enabled) userOverrode = false;
  applyClasses();
  disableAutoplay();
});

// YouTube is a single-page app: re-check after each in-app navigation and as the player loads.
document.addEventListener("yt-navigate-finish", () => { userOverrode = false; disableAutoplay(); });
new MutationObserver(disableAutoplay).observe(document.documentElement, {
  childList: true, subtree: true, attributes: true, attributeFilter: ["aria-checked"]
});
setInterval(disableAutoplay, 2000);

applyClasses();  // apply defaults immediately so nothing flashes before storage loads
load();
