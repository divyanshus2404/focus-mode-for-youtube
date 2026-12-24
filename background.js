// Keyboard shortcut (Alt+Shift+F) flips Focus Mode on/off.
chrome.commands.onCommand.addListener((command) => {
  if (command !== "toggle-focus") return;
  chrome.storage.sync.get({ enabled: true }, ({ enabled }) => {
    chrome.storage.sync.set({ enabled: !enabled });
  });
});
