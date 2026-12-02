const enabledBox = document.getElementById("enabled");
const allowBtn = document.getElementById("allow");
const countEl = document.getElementById("count");
let host = null;

async function refresh() {
  const { enabled, allow } = await chrome.storage.sync.get({ enabled: true, allow: [] });
  const { closed } = await chrome.storage.local.get({ closed: 0 });
  enabledBox.checked = enabled;
  countEl.textContent = `${closed} tab(s) closed so far`;
  if (host) allowBtn.textContent = allow.includes(host) ? `Stop allowing ${host}` : `Allow popups on ${host}`;
}

(async () => {
  const [tab] = await chrome.tabs.query({ active: true, currentWindow: true });
  try { host = new URL(tab.url).hostname; } catch (e) { allowBtn.disabled = true; }
  refresh();
})();

enabledBox.addEventListener("change", async () => {
  await chrome.storage.sync.set({ enabled: enabledBox.checked });
});

allowBtn.addEventListener("click", async () => {
  const { allow } = await chrome.storage.sync.get({ allow: [] });
  const next = allow.includes(host) ? allow.filter((h) => h !== host) : [...allow, host];
  await chrome.storage.sync.set({ allow: next });
  refresh();
});
