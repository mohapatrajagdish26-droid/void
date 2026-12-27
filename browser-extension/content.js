window.addEventListener("message", event => {
  const frame = document.querySelector('iframe[title="VOID dashboard"]');
  const message = event.data;
  if (
    !frame ||
    event.source !== frame.contentWindow ||
    event.origin !== window.location.origin ||
    !message ||
    message.source !== "VOID_DASHBOARD" ||
    typeof message.requestId !== "string"
  ) {
    return;
  }

  chrome.runtime.sendMessage(
    { type: message.type, requestId: message.requestId, url: message.url },
    response => {
      const error = chrome.runtime.lastError;
      frame.contentWindow.postMessage({
        source: "VOID_EXTENSION",
        requestId: message.requestId,
        ok: Boolean(response && response.ok && !error),
        result: response && response.result,
        error: error ? error.message : response && response.error
      }, event.origin);
    }
  );
});
