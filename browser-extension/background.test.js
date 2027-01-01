import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import test from "node:test";
import vm from "node:vm";

const backgroundSource = await readFile(new URL("./background.js", import.meta.url), "utf8");

function createExtension(
  tabs,
  tabMessageResponse = { ok: true, result: { index: 4, title: "Selected video" } },
  cleanupData = {}
) {
  let messageListener;
  const actions = [];
  const storedValues = { ...(cleanupData.storage || {}) };
  const chrome = {
    runtime: {
      lastError: null,
      onMessage: { addListener(listener) { messageListener = listener; } }
    },
    tabs: {
      onCreated: { addListener() {} },
      onRemoved: { addListener() {} },
      query(_filters, callback) { callback(tabs); },
      update(tabId, properties, callback) {
        actions.push({ type: "update", tabId, properties });
        callback({ id: tabId, ...properties });
      },
      create(properties, callback) {
        actions.push({ type: "create", properties });
        callback({ id: 12, ...properties });
      },
      remove(tabIds, callback) {
        actions.push({ type: "removeTabs", tabIds });
        callback();
      },
      sendMessage(tabId, message, callback) {
        actions.push({ type: "sendMessage", tabId, message });
        callback(tabMessageResponse);
      }
    },
    storage: {
      local: {
        get(key, callback) { callback(typeof key === "string" ? { [key]: storedValues[key] } : storedValues); },
        set(value, callback) { Object.assign(storedValues, value); callback(); },
        remove(key, callback) { delete storedValues[key]; callback(); }
      }
    },
    bookmarks: {
      getTree(callback) { callback(cleanupData.bookmarksTree || []); },
      remove(id, callback) { actions.push({ type: "removeBookmark", id }); callback(); }
    },
    downloads: {
      search(query, callback) {
        const cutoff = Date.parse(query.startedAfter);
        callback((cleanupData.downloads || []).filter(item => Date.parse(item.startTime) >= cutoff));
      },
      removeFile(id, callback) { actions.push({ type: "removeDownloadedFile", id }); callback(); }
    },
    browsingData: {
      remove(options, dataTypes, callback) {
        actions.push({ type: "removeBrowsingData", options, dataTypes });
        callback();
      }
    }
  };
  vm.runInNewContext(backgroundSource, { chrome, URL, Date, Promise, Error, console });

  return {
    actions,
    send(message, sender = { url: "http://localhost:3000/" }) {
      return new Promise(resolve => {
        const keepChannelOpen = messageListener(message, sender, resolve);
        if (!keepChannelOpen) resolve(null);
      });
    }
  };
}

test("YouTube play reuses the active YouTube tab and encodes the requested search", async () => {
  const extension = createExtension([{ id: 7, active: true, lastAccessed: 10 }]);
  const response = await extension.send({
    type: "YOUTUBE_PLAY",
    requestId: "test-1",
    query: " crazy4U & live "
  });

  assert.equal(response.ok, true);
  assert.equal(response.result.playingFirstResult, true);
  assert.equal(extension.actions.length, 1);
  const destination = new URL(extension.actions[0].properties.url);
  assert.equal(extension.actions[0].type, "update");
  assert.equal(destination.origin, "https://www.youtube.com");
  assert.equal(destination.pathname, "/results");
  assert.equal(destination.searchParams.get("search_query"), "crazy4U & live");
  assert.equal(destination.searchParams.get("void_play"), "1");
});

test("YouTube play opens a tab when no YouTube tab is open", async () => {
  const extension = createExtension([]);
  const response = await extension.send({
    type: "YOUTUBE_PLAY",
    requestId: "test-2",
    query: "instrumental music"
  });

  assert.equal(response.ok, true);
  assert.equal(extension.actions[0].type, "create");
  assert.equal(new URL(extension.actions[0].properties.url).hostname, "www.youtube.com");
});

test("YouTube search opens results without auto-playing the first result", async () => {
  const extension = createExtension([]);
  const response = await extension.send({
    type: "YOUTUBE_SEARCH",
    requestId: "test-search",
    query: "ambient & focus"
  });

  assert.equal(response.ok, true);
  const destination = new URL(extension.actions[0].properties.url);
  assert.equal(destination.pathname, "/results");
  assert.equal(destination.searchParams.get("search_query"), "ambient & focus");
  assert.equal(destination.searchParams.get("void_search"), "1");
  assert.equal(destination.searchParams.has("void_play"), false);
});

test("YouTube result selection sends the requested result number to the active results page", async () => {
  const extension = createExtension([
    { id: 7, active: true, lastAccessed: 10, url: "https://www.youtube.com/results?search_query=music" }
  ]);
  const response = await extension.send({
    type: "YOUTUBE_SELECT_RESULT",
    requestId: "test-select",
    index: 4
  });

  assert.equal(response.ok, true);
  assert.deepEqual(JSON.parse(JSON.stringify(extension.actions[0].message)), {
    type: "YOUTUBE_SELECT_RESULT",
    index: 4
  });
});

test("page search routes only to the active non-dashboard page", async () => {
  const extension = createExtension([
    { id: 9, active: true, url: "https://example.com/search" }
  ]);
  const response = await extension.send({
    type: "VOID_PAGE_SEARCH",
    requestId: "page-search",
    query: "weather"
  });

  assert.equal(response.ok, true);
  assert.deepEqual(JSON.parse(JSON.stringify(extension.actions[0].message)), {
    type: "VOID_PAGE_SEARCH",
    query: "weather"
  });
});

test("YouTube play rejects invalid queries and non-dashboard senders", async () => {
  const extension = createExtension([]);
  const invalidQuery = await extension.send({
    type: "YOUTUBE_PLAY",
    requestId: "test-3",
    query: " ".repeat(201)
  });

  assert.equal(invalidQuery.ok, false);
  assert.match(invalidQuery.error, /up to 200 characters/);

  const invalidSender = await extension.send({
    type: "YOUTUBE_PLAY",
    requestId: "test-4",
    query: "hello"
  }, { url: "https://www.youtube.com/" });
  assert.equal(invalidSender.ok, false);
  assert.equal(extension.actions.length, 0);
});

test("YouTube result selection rejects indices outside the visible results range", async () => {
  const extension = createExtension([]);
  const response = await extension.send({
    type: "YOUTUBE_SELECT_RESULT",
    requestId: "test-select-invalid",
    index: 11
  });

  assert.equal(response.ok, false);
  assert.match(response.error, /from 1 to 10/);
});

test("cleanup previews recent bookmarks and downloaded files, then deletes only the previewed items", async () => {
  const recentTime = Date.now() - 5 * 60 * 1000;
  const oldTime = Date.now() - 2 * 60 * 60 * 1000;
  const extension = createExtension([], undefined, {
    bookmarksTree: [{
      id: "root",
      children: [
        { id: "recent-bookmark", title: "Recent bookmark", url: "https://example.com/recent", dateAdded: recentTime },
        { id: "old-bookmark", title: "Old bookmark", url: "https://example.com/old", dateAdded: oldTime }
      ]
    }],
    downloads: [
      { id: 12, state: "complete", exists: true, filename: "C:\\Downloads\\recent.zip", startTime: new Date(recentTime).toISOString(), totalBytes: 10 },
      { id: 13, state: "complete", exists: true, filename: "C:\\Downloads\\old.zip", startTime: new Date(oldTime).toISOString(), totalBytes: 10 }
    ]
  });

  const preview = await extension.send({ type: "PREVIEW_CLEANUP", requestId: "preview" });
  assert.equal(preview.ok, true);
  assert.deepEqual(
    JSON.parse(JSON.stringify(preview.result.bookmarksToDelete.map(item => item.id))),
    ["recent-bookmark"]
  );
  assert.deepEqual(
    JSON.parse(JSON.stringify(preview.result.downloadedFilesToDelete.map(item => item.id))),
    [12]
  );

  const result = await extension.send({
    type: "RUN_CLEANUP",
    requestId: "run",
    confirmed: true,
    previewToken: preview.result.token
  });
  assert.equal(result.ok, true);
  assert.equal(result.result.removedBookmarks, 1);
  assert.equal(result.result.deletedFiles, 1);
  assert.equal(extension.actions.some(action => action.type === "removeBookmark" && action.id === "old-bookmark"), false);
  assert.equal(extension.actions.some(action => action.type === "removeDownloadedFile" && action.id === 13), false);
});

test("cleanup refuses to run without explicit confirmation", async () => {
  const extension = createExtension([]);
  const response = await extension.send({
    type: "RUN_CLEANUP",
    requestId: "run-unconfirmed",
    previewToken: "missing"
  });

  assert.equal(response.ok, false);
  assert.match(response.error, /explicit confirmation/);
});
