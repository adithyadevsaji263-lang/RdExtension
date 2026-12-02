const GRACE_MS = 1500; // a new tab is only considered "wanted" if it follows a gesture this recently
const SETTLE_MS = 80;  // let the gesture message arrive before we decide

const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

function sameSite(a, b) {
  try {
    return new URL(a).origin === new URL(b).origin;
  } catch (e) {
    return false;
  }
}

chrome.runtime.onMessage.addListener((msg, sender) => {
  if (msg && msg.type === "gesture" && sender.tab) {
    chrome.storage.session.set({
      ["g" + sender.tab.id]: { t: Date.now(), onLink: msg.onLink, href: msg.href },
    });
  }
});

chrome.webNavigation.onCreatedNavigationTarget.addListener(async (d) => {
  const { enabled, allow } = await chrome.storage.sync.get({ enabled: true, allow: [] });
  if (!enabled) return;

  // Skip sites the user has allowed
  try {
    const src = await chrome.tabs.get(d.sourceTabId);
    const host = new URL(src.url).hostname;
    if (allow.includes(host)) return;
  } catch (e) {
    return; // source tab gone or unreadable: do nothing
  }

  await sleep(SETTLE_MS);

  const key = "g" + d.sourceTabId;
  const stored = await chrome.storage.session.get(key);
  const g = stored[key];

  // Keep the tab only if the user clicked a real link AND the new tab opened that link's site.
  // Anything else (no gesture, click on empty space, click on link A but tab B opened) is closed.
  const recent = g && Date.now() - g.t < GRACE_MS;
  const wanted = recent && g.onLink && g.href && sameSite(d.url, g.href);
  if (wanted) return;

  try {
    await chrome.tabs.remove(d.tabId);
    const { closed } = await chrome.storage.local.get({ closed: 0 });
    await chrome.storage.local.set({ closed: closed + 1 });
    chrome.action.setBadgeText({ text: String(closed + 1) });
  } catch (e) {
    // tab already closed
  }
});
