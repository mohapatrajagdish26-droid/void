window.addEventListener("message", event => {
  if (!/^http:\/\/(?:localhost|127\.0\.0\.1):3000\//i.test(window.location.href)) return;
  const frame = document.querySelector('iframe[title="VOID dashboard"]');
  const message = event.data;
  const hasOpaqueOrigin = event.origin === "null";
  if (
    !frame ||
    event.source !== frame.contentWindow ||
    (!hasOpaqueOrigin && event.origin !== window.location.origin) ||
    !message ||
    message.source !== "VOID_DASHBOARD" ||
    typeof message.requestId !== "string"
  ) {
    return;
  }

  chrome.runtime.sendMessage(
    { type: message.type, requestId: message.requestId, url: message.url, query: message.query, index: message.index },
    response => {
      const error = chrome.runtime.lastError;
      frame.contentWindow.postMessage({
        source: "VOID_EXTENSION",
        requestId: message.requestId,
        ok: Boolean(response && response.ok && !error),
        result: response && response.result,
        error: error ? error.message : response && response.error
      }, hasOpaqueOrigin ? "*" : event.origin);
    }
  );
});

chrome.runtime.onMessage.addListener((message, _sender, sendResponse) => {
  if (!message || message.type !== "VOID_PAGE_SEARCH") return false;
  if (typeof message.query !== "string" || !message.query.trim() || message.query.trim().length > 200) {
    sendResponse({ ok: false, error: "Enter a page search query up to 200 characters." });
    return false;
  }

  const candidates = Array.from(document.querySelectorAll(
    'input[type="search"], input[name="q"], input[name="query"], input[aria-label*="search" i], input[placeholder*="search" i]'
  ));
  const input = candidates.find(candidate =>
    candidate instanceof HTMLInputElement &&
    !candidate.disabled &&
    !candidate.readOnly &&
    candidate.getClientRects().length > 0
  );
  if (!input || !input.form || input.form.method.toLowerCase() !== "get") {
    sendResponse({ ok: false, error: "No safe GET search form was found on this page." });
    return false;
  }

  let action;
  try {
    action = new URL(input.form.action || window.location.href, window.location.href);
  } catch {
    sendResponse({ ok: false, error: "The page search form has an invalid destination." });
    return false;
  }
  if (action.origin !== window.location.origin) {
    sendResponse({ ok: false, error: "The page search form points to another website; VOID did not submit it." });
    return false;
  }

  input.focus();
  const valueSetter = Object.getOwnPropertyDescriptor(HTMLInputElement.prototype, "value")?.set;
  if (valueSetter) valueSetter.call(input, message.query.trim());
  else input.value = message.query.trim();
  input.dispatchEvent(new Event("input", { bubbles: true }));
  input.dispatchEvent(new Event("change", { bubbles: true }));
  input.form.requestSubmit();
  sendResponse({ ok: true, result: { searched: true, hostname: window.location.hostname } });
  return false;
});
