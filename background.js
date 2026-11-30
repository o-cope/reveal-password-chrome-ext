const MENU_ID = "reveal-password-toggle";

chrome.runtime.onInstalled.addListener(() => {
  chrome.contextMenus.create({
    id: MENU_ID,
    // Starts with "V" so that pressing V in the open menu selects it.
    // Chrome does not let extensions set a real access key (the & mnemonic).
    title: "View / Hide Password",
    contexts: ["editable"]
  });
});

chrome.contextMenus.onClicked.addListener((info, tab) => {
  if (info.menuItemId !== MENU_ID || !tab?.id) return;

  // Send only to the frame where the right click happened (handles iframes).
  chrome.tabs
    .sendMessage(tab.id, { type: "toggle-password" }, { frameId: info.frameId ?? 0 })
    .catch(() => {
      // Content script not present (page opened before install, or a restricted page).
    });
});
