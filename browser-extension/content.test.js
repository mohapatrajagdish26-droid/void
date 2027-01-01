import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import test from "node:test";
import vm from "node:vm";

const contentSource = await readFile(new URL("./content.js", import.meta.url), "utf8");

function createBridge() {
  let messageListener;
  const replies = [];
  const requests = [];
  const frameWindow = {
    postMessage(message, targetOrigin) {
      replies.push({ message, targetOrigin });
    }
  };
  const chrome = {
    runtime: {
      lastError: null,
      onMessage: { addListener() {} },
      sendMessage(message, callback) {
        requests.push(message);
        callback({ ok: true, result: { tabId: 7 } });
      }
    }
  };
  const document = {
    querySelector(selector) {
      assert.equal(selector, 'iframe[title="VOID dashboard"]');
      return { contentWindow: frameWindow };
    }
  };
  const window = {
    location: { origin: "http://localhost:3000", href: "http://localhost:3000/" },
    addEventListener(type, listener) {
      assert.equal(type, "message");
      messageListener = listener;
    }
  };

  vm.runInNewContext(contentSource, { chrome, document, window, Boolean });
  return { frameWindow, replies, requests, dispatch: message => messageListener(message) };
}

test("dashboard extension bridge supports its opaque srcdoc origin", () => {
  const bridge = createBridge();
  bridge.dispatch({
    source: bridge.frameWindow,
    origin: "null",
    data: { source: "VOID_DASHBOARD", type: "YOUTUBE_SELECT_RESULT", requestId: "test-1", index: 4 }
  });

  assert.equal(bridge.replies.length, 1);
  assert.deepEqual(JSON.parse(JSON.stringify(bridge.requests[0])), {
    type: "YOUTUBE_SELECT_RESULT",
    requestId: "test-1",
    index: 4
  });
  assert.equal(bridge.replies[0].targetOrigin, "*");
  assert.equal(bridge.replies[0].message.source, "VOID_EXTENSION");
  assert.equal(bridge.replies[0].message.requestId, "test-1");
  assert.equal(bridge.replies[0].message.ok, true);
});

test("dashboard extension bridge rejects messages from other windows", () => {
  const bridge = createBridge();
  bridge.dispatch({
    source: {},
    origin: "null",
    data: { source: "VOID_DASHBOARD", type: "YOUTUBE_PLAY", requestId: "test-2", query: "song" }
  });

  assert.equal(bridge.replies.length, 0);
});
