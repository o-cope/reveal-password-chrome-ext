// Remember the element under the last right click.
// composedPath()[0] reaches inputs inside open shadow roots.
let lastTarget = null;

document.addEventListener(
  "contextmenu",
  (event) => {
    lastTarget = event.composedPath()[0] || event.target;
  },
  true
);

chrome.runtime.onMessage.addListener((message) => {
  if (message?.type !== "toggle-password") return;

  const el = lastTarget;
  if (!(el instanceof HTMLInputElement)) return;

  if (el.type === "password") {
    el.type = "text";
    el.dataset.revealPassword = "1";
  } else if (el.dataset.revealPassword === "1") {
    el.type = "password";
    delete el.dataset.revealPassword;
  }
  // Any other field: do nothing.
});
