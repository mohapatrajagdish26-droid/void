const TAB_TIMES_KEY = "voidTabOpenedAt";
const CLEANUP_PREVIEW_KEY = "voidCleanupPreview";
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

function removeBookmark(id) {
  return new Promise((resolve, reject) => {
    chrome.bookmarks.remove(id, () => {
      const error = chrome.runtime.lastError;
      if (error) {
        reject(new Error(error.message));
        return;
      }
      resolve();
    });
  });
}

function removeDownloadedFile(id) {
  return new Promise((resolve, reject) => {
    chrome.downloads.removeFile(id, () => {
      const error = chrome.runtime.lastError;
      if (error) {
        reject(new Error(error.message));
        return;
      }
      resolve();
    });
  });
}

function removeCleanupSnapshot() {
  return new Promise((resolve, reject) => {
    chrome.storage.local.remove(CLEANUP_PREVIEW_KEY, () => {
      const error = chrome.runtime.lastError;
      if (error) {
        reject(new Error(error.message));
        return;
      }
      resolve();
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

function getRecentBookmarks(cutoff) {
  return new Promise((resolve, reject) => {
    chrome.bookmarks.getTree(tree => {
      const error = chrome.runtime.lastError;
      if (error) {
        reject(new Error(error.message));
        return;
      }
      const bookmarks = [];
      const visit = nodes => {
        for (const node of nodes || []) {
          if (node.url && Number(node.dateAdded) >= cutoff) {
            bookmarks.push({
              id: node.id,
              title: node.title || node.url,
              url: node.url,
              dateAdded: node.dateAdded
            });
          }
          visit(node.children);
        }
      };
      visit(tree);
      resolve(bookmarks);
    });
  });
}

function getRecentDownloads(cutoff) {
  return new Promise((resolve, reject) => {
    chrome.downloads.search({ startedAfter: new Date(cutoff).toISOString() }, items => {
      const error = chrome.runtime.lastError;
      if (error) {
        reject(new Error(error.message));
        return;
      }
      resolve(items
        .filter(item => item.state === "complete" && item.exists && item.filename)
        .map(item => ({
          id: item.id,
          filename: item.filename,
          totalBytes: item.totalBytes,
          startTime: item.startTime
        })));
    });
  });
}

async function buildCleanupPreview(cutoff) {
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
  const tabsToClose = tabs
    .filter(tab =>
      tab.id !== undefined &&
      Number(tabTimes[String(tab.id)]) >= cutoff &&
      isCleanupEligibleTab(tab)
    )
    .map(tab => ({
      id: tab.id,
      title: (tab.title || tab.url || "Untitled tab").slice(0, 240),
      url: tab.url
    }));
  const [bookmarksToDelete, downloadedFilesToDelete] = await Promise.all([
    getRecentBookmarks(cutoff),
    getRecentDownloads(cutoff)
  ]);
  return {
    cutoff,
    windowMinutes: 60,
    tabsToClose,
    bookmarksToDelete,
    downloadedFilesToDelete
  };
}

async function getCleanupPreview() {
  const preview = await buildCleanupPreview(Date.now() - CLEANUP_WINDOW_MS);
  const token = `${Date.now()}-${Math.random().toString(36).slice(2)}`;
  const snapshot = { ...preview, token, createdAt: Date.now() };
  await new Promise((resolve, reject) => {
    chrome.storage.local.set({ [CLEANUP_PREVIEW_KEY]: snapshot }, () => {
      const error = chrome.runtime.lastError;
      if (error) {
        reject(new Error(error.message));
        return;
      }
      resolve();
    });
  });
  return { ...preview, token };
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

function playYouTubeSearch(query) {
  if (typeof query !== "string" || !query.trim() || query.trim().length > 200) {
    return Promise.reject(new Error("Enter a YouTube search query up to 200 characters."));
  }
  const searchUrl = new URL("https://www.youtube.com/results");
  searchUrl.searchParams.set("search_query", query.trim());
  searchUrl.searchParams.set("void_play", "1");
  return new Promise((resolve, reject) => {
    chrome.tabs.query({ url: "https://www.youtube.com/*" }, tabs => {
      const queryError = chrome.runtime.lastError;
      if (queryError) {
        reject(new Error(queryError.message));
        return;
      }
      const tab = tabs.find(candidate => candidate.active) || tabs.sort((a, b) => (b.lastAccessed || 0) - (a.lastAccessed || 0))[0];
      if (!tab || tab.id === undefined) {
        chrome.tabs.create({ url: searchUrl.href, active: true }, createdTab => {
          const error = chrome.runtime.lastError;
          if (error) {
            reject(new Error(error.message));
            return;
          }
          resolve({ opened: true, playingFirstResult: true, tabId: createdTab.id });
        });
        return;
      }
      chrome.tabs.update(tab.id, { url: searchUrl.href, active: true }, updatedTab => {
        const error = chrome.runtime.lastError;
        if (error) {
          reject(new Error(error.message));
          return;
        }
        resolve({ opened: true, playingFirstResult: true, tabId: updatedTab.id });
      });
    });
  });
}

async function runConfirmedCleanup(token) {
  if (typeof token !== "string" || !token) {
    throw new Error("Cleanup requires a fresh preview and confirmation.");
  }
  const stored = await new Promise((resolve, reject) => {
    chrome.storage.local.get(CLEANUP_PREVIEW_KEY, result => {
      const error = chrome.runtime.lastError;
      if (error) {
        reject(new Error(error.message));
        return;
      }
      resolve(result[CLEANUP_PREVIEW_KEY]);
    });
  });
  if (!stored || stored.token !== token || Date.now() - stored.createdAt > 5 * 60 * 1000) {
    throw new Error("Cleanup preview expired. Preview the selected data again.");
  }

  const current = await buildCleanupPreview(stored.cutoff);
  const sameItems = (left, right, key) =>
    JSON.stringify(left.map(item => key(item)).sort()) ===
    JSON.stringify(right.map(item => key(item)).sort());
  if (
    !sameItems(stored.tabsToClose, current.tabsToClose, item => item.id) ||
    !sameItems(stored.bookmarksToDelete, current.bookmarksToDelete, item => `${item.id}:${item.url}:${item.dateAdded}`) ||
    !sameItems(stored.downloadedFilesToDelete, current.downloadedFilesToDelete, item => `${item.id}:${item.filename}:${item.startTime}`)
  ) {
    throw new Error("Browser items changed after preview. Nothing was deleted; preview again.");
  }

  let browserDataCleared = false;
  let closedTabs = 0;
  let removedBookmarks = 0;
  let deletedFiles = 0;
  try {
    await removeRecentBrowsingData(stored.cutoff);
    browserDataCleared = true;
    await closeTabs(stored.tabsToClose.map(tab => tab.id));
    closedTabs = stored.tabsToClose.length;
    for (const bookmark of stored.bookmarksToDelete) {
      await removeBookmark(bookmark.id);
      removedBookmarks++;
    }
    for (const file of stored.downloadedFilesToDelete) {
      await removeDownloadedFile(file.id);
      deletedFiles++;
    }
  } catch (error) {
    await removeCleanupSnapshot();
    throw new Error(
      `Cleanup stopped after partial completion (browser data cleared: ${browserDataCleared}; ` +
      `tabs closed: ${closedTabs}; bookmarks removed: ${removedBookmarks}; files deleted: ${deletedFiles}). ${error.message}`
    );
  }
  await removeCleanupSnapshot();
  return { closedTabs, removedBookmarks, deletedFiles, windowMinutes: 60 };
}

function validateSender(sender) {
  return /^http:\/\/(?:localhost|127\.0\.0\.1):3000\//i.test(sender.url || "");
}

function searchYouTube(query) {
  if (typeof query !== "string" || !query.trim() || query.trim().length > 200) {
    return Promise.reject(new Error("Enter a YouTube search query up to 200 characters."));
  }
  const searchUrl = new URL("https://www.youtube.com/results");
  searchUrl.searchParams.set("search_query", query.trim());
  searchUrl.searchParams.set("void_search", "1");
  return new Promise((resolve, reject) => {
    chrome.tabs.query({ url: "https://www.youtube.com/*" }, tabs => {
      const queryError = chrome.runtime.lastError;
      if (queryError) {
        reject(new Error(queryError.message));
        return;
      }
      const tab = tabs.find(candidate => candidate.active) || tabs.sort((a, b) => (b.lastAccessed || 0) - (a.lastAccessed || 0))[0];
      const callback = updatedTab => {
        const error = chrome.runtime.lastError;
        if (error) {
          reject(new Error(error.message));
          return;
        }
        resolve({ opened: true, waitingForSelection: true, tabId: updatedTab.id });
      };
      if (!tab || tab.id === undefined) {
        chrome.tabs.create({ url: searchUrl.href, active: true }, callback);
      } else {
        chrome.tabs.update(tab.id, { url: searchUrl.href, active: true }, callback);
      }
    });
  });
}

function selectYouTubeResult(index) {
  if (!Number.isInteger(index) || index < 1 || index > 10) {
    return Promise.reject(new Error("Choose a YouTube result from 1 to 10."));
  }
  return new Promise((resolve, reject) => {
    chrome.tabs.query({ url: "https://www.youtube.com/*" }, tabs => {
      const queryError = chrome.runtime.lastError;
      if (queryError) {
        reject(new Error(queryError.message));
        return;
      }
      const tab = tabs.find(candidate => candidate.active) || tabs.sort((a, b) => (b.lastAccessed || 0) - (a.lastAccessed || 0))[0];
      let isResultsPage = false;
      try {
        isResultsPage = Boolean(tab && new URL(tab.url).pathname.startsWith("/results"));
      } catch {
        isResultsPage = false;
      }
      if (!tab || tab.id === undefined || !isResultsPage) {
        reject(new Error("Search YouTube first, then say “play the fourth one” (or another result number)."));
        return;
      }
      chrome.tabs.sendMessage(tab.id, { type: "YOUTUBE_SELECT_RESULT", index }, response => {
        const error = chrome.runtime.lastError;
        if (error) {
          reject(new Error("The YouTube results page is not ready yet. Try the result number again."));
          return;
        }
        if (!response || !response.ok) {
          reject(new Error(response?.error || "That YouTube result could not be selected."));
          return;
        }
        resolve(response.result);
      });
    });
  });
}

function searchActivePage(query) {
  if (typeof query !== "string" || !query.trim() || query.trim().length > 200) {
    return Promise.reject(new Error("Enter a page search query up to 200 characters."));
  }
  return new Promise((resolve, reject) => {
    chrome.tabs.query({ active: true, lastFocusedWindow: true }, tabs => {
      const error = chrome.runtime.lastError;
      if (error) {
        reject(new Error(error.message));
        return;
      }
      const tab = tabs[0];
      if (!tab || tab.id === undefined || isDashboardTab(tab) || !/^https?:\/\//i.test(tab.url || "")) {
        reject(new Error("Open the website you want to search, then say “search for … on this page”."));
        return;
      }
      chrome.tabs.sendMessage(tab.id, { type: "VOID_PAGE_SEARCH", query: query.trim() }, response => {
        const messageError = chrome.runtime.lastError;
        if (messageError) {
          reject(new Error("This page is not ready for search. Reload it and try again."));
          return;
        }
        if (!response || !response.ok) {
          reject(new Error(response?.error || "Could not find a safe search box on this page."));
          return;
        }
        resolve(response.result);
      });
    });
  });
}

function handleRequest(message) {
  if (message.type === "PREVIEW_CLEANUP") return getCleanupPreview();
  if (message.type === "RUN_CLEANUP") {
    if (message.confirmed !== true) {
      throw new Error("Cleanup requires explicit confirmation after preview.");
    }
    return runConfirmedCleanup(message.previewToken);
  }
  if (message.type === "YOUTUBE_PLAY") return playYouTubeSearch(message.query);
  if (message.type === "YOUTUBE_SEARCH") return searchYouTube(message.query);
  if (message.type === "YOUTUBE_SELECT_RESULT") return selectYouTubeResult(message.index);
  if (message.type === "VOID_PAGE_SEARCH") return searchActivePage(message.query);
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
