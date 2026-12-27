const TAB_TIMES_KEY = "voidTabOpenedAt";
const CLEANUP_WINDOW_MS = 60 * 60 * 1000;

function getStoredTabTimes() {
  return new Promise((resolve, reject) => {
    chrome.storage.local.get(TAB_TIMES_KEY, result => {
      const error = chrome.runtime.lastError;
      if (error) {
        reject(new Error(error.message));
        return;
      }
      resolve(result[TAB_TIMES_KEY] || {});
    });
  });
}

function storeTabTimes(tabTimes) {
  return new Promise((resolve, reject) => {
    chrome.storage.local.set({ [TAB_TIMES_KEY]: tabTimes }, () => {
      const error = chrome.runtime.lastError;
      if (error) {
        reject(new Error(error.message));
        return;
      }
      resolve();
    });
  });
}

async function recordTabOpened(tabId) {
  const tabTimes = await getStoredTabTimes();
  tabTimes[String(tabId)] = Date.now();
  await storeTabTimes(tabTimes);
}

async function forgetTab(tabId) {
  const tabTimes = await getStoredTabTimes();
  delete tabTimes[String(tabId)];
  await storeTabTimes(tabTimes);
}

chrome.tabs.onCreated.addListener(tab => {
  if (tab.id === undefined) return;
  recordTabOpened(tab.id).catch(error => console.error("VOID tab tracking failed:", error.message));
});

chrome.tabs.onRemoved.addListener(tabId => {
  forgetTab(tabId).catch(error => console.error("VOID tab tracking cleanup failed:", error.message));
});

function isDashboardTab(tab) {
  return /^https?:\/\/(?:localhost|127\.0\.0\.1)(?::\d+)?(?:\/|$)/i.test(tab.url || "");
}

function isCleanupEligibleTab(tab) {
  return /^https?:\/\//i.test(tab.url || "") && !isDashboardTab(tab);
}

async function getCleanupPreview() {
  const cutoff = Date.now() - CLEANUP_WINDOW_MS;
  const [tabTimes, tabs] = await Promise.all([
    getStoredTabTimes(),
    new Promise((resolve, reject) => {
      chrome.tabs.query({}, result => {
        const error = chrome.runtime.lastError;
        if (error) {
          reject(new Error(error.message));
          return;
        }
        resolve(result);
      });
    })
  ]);
  const tabIds = tabs
    .filter(tab =>
      tab.id !== undefined &&
      Number(tabTimes[String(tab.id)]) >= cutoff &&
      isCleanupEligibleTab(tab)
    )
    .map(tab => tab.id);
  return { windowMinutes: 60, tabsToClose: tabIds.length, tabIds };
}

function removeRecentBrowsingData(cutoff) {
  return new Promise((resolve, reject) => {
    chrome.browsingData.remove(
      {
        since: cutoff,
        originTypes: { unprotectedWeb: true },
        excludeOrigins: ["http://localhost:3000", "http://127.0.0.1:3000"]
      },
      {
        cache: true,
        cacheStorage: true,
        cookies: true,
        downloads: true,
        fileSystems: true,
        formData: true,
        history: true,
        indexedDB: true,
        localStorage: true,
        serviceWorkers: true
      },
      () => {
        const error = chrome.runtime.lastError;
        if (error) {
          reject(new Error(error.message));
          return;
        }
        resolve();
      }
    );
  });
}

function closeTabs(tabIds) {
  if (!tabIds.length) return Promise.resolve();
  return new Promise((resolve, reject) => {
    chrome.tabs.remove(tabIds, () => {
      const error = chrome.runtime.lastError;
      if (error) {
        reject(new Error(error.message));
        return;
      }
      resolve();
    });
  });
}

async function runCleanup() {
  const cutoff = Date.now() - CLEANUP_WINDOW_MS;
  const preview = await getCleanupPreview();
  await removeRecentBrowsingData(cutoff);
  await closeTabs(preview.tabIds);
  return { closedTabs: preview.tabIds.length, windowMinutes: 60 };
}

function validateSender(sender) {
  return /^http:\/\/(?:localhost|127\.0\.0\.1):3000\//i.test(sender.url || "");
}

function handleRequest(message) {
  if (message.type === "PREVIEW_CLEANUP") return getCleanupPreview();
  if (message.type === "RUN_CLEANUP") return runCleanup();
  if (message.type === "OPEN_URL") {
    const destination = new URL(message.url);
    if (destination.protocol !== "https:") {
      throw new Error("VOID can only open HTTPS websites.");
    }
    return new Promise((resolve, reject) => {
      chrome.tabs.create({ url: destination.href }, tab => {
        const error = chrome.runtime.lastError;
        if (error) {
          reject(new Error(error.message));
          return;
        }
        resolve({ opened: true, tabId: tab.id, hostname: destination.hostname });
      });
    });
  }
  throw new Error("Unsupported VOID browser action.");
}

chrome.runtime.onMessage.addListener((message, sender, sendResponse) => {
  if (!validateSender(sender) || typeof message.requestId !== "string") {
    sendResponse({ ok: false, error: "Request is not from the local VOID dashboard." });
    return false;
  }
  Promise.resolve()
    .then(() => handleRequest(message))
    .then(result => sendResponse({ ok: true, result }))
    .catch(error => sendResponse({ ok: false, error: error.message || "Browser action failed." }));
  return true;
});
