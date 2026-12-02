// Reports what the user just did (click, key, touch) and whether it was on a real link.
// The background worker uses this to tell "I clicked a link" apart from
// "I clicked empty space and the page opened a tab anyway".
function describeTarget(e) {
  let el = e.target;
  if (e.type === "keydown") {
    if (e.key !== "Enter") return { onLink: false, href: null };
    el = document.activeElement;
  }
  const a = el && el.closest ? el.closest("a[href]") : null;
  return a ? { onLink: true, href: a.href } : { onLink: false, href: null };
}

function report(e) {
  if (!e.isTrusted) return;
  const { onLink, href } = describeTarget(e);
  try {
    chrome.runtime.sendMessage({ type: "gesture", onLink, href });
  } catch (err) {
    // extension was reloaded; ignore
  }
}

// Capture phase so we report before the page's own handlers can call window.open
for (const evt of ["pointerdown", "mousedown", "mouseup", "click", "auxclick", "touchstart", "keydown"]) {
  window.addEventListener(evt, report, true);
}
