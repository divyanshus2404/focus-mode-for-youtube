const DEFAULTS = {
  enabled: true, related: true, comments: true, endscreen: true,
  autoplay: true, description: false, home: false, shorts: false
};

function render(s) {
  for (const key of Object.keys(DEFAULTS)) document.getElementById(key).checked = !!s[key];
  document.body.classList.toggle("off", !s.enabled);
  document.getElementById("status").textContent = s.enabled ? "On — distractions hidden" : "Off — YouTube as normal";
}

chrome.storage.sync.get(DEFAULTS, render);

for (const key of Object.keys(DEFAULTS)) {
  document.getElementById(key).addEventListener("change", (e) => {
    chrome.storage.sync.set({ [key]: e.target.checked });
    chrome.storage.sync.get(DEFAULTS, render);
  });
}
