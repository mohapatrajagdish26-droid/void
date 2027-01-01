import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import test from "node:test";
import vm from "node:vm";

const youtubeSource = await readFile(new URL("./youtube.js", import.meta.url), "utf8");

test("YouTube fallback opens the requested result from a search URL", async () => {
  let assignedUrl = "";
  const anchors = Array.from({ length: 4 }, (_, index) => ({
    href: `https://www.youtube.com/watch?v=video00000${index + 1}`,
    textContent: `Video ${index + 1}`
  }));
  class MockAnchorElement {
    constructor(anchor) {
      Object.assign(this, anchor);
    }
  }
  const videoAnchors = anchors.map(anchor => new MockAnchorElement(anchor));
  const location = {
    href: "https://www.youtube.com/results?search_query=music&void_select=4",
    origin: "https://www.youtube.com",
    assign(url) {
      assignedUrl = url;
    }
  };
  const window = {
    location,
    history: { state: null, replaceState() {} },
    setInterval(callback) {
      return setTimeout(callback, 0);
    },
    clearInterval(timer) {
      clearTimeout(timer);
    }
  };
  const chrome = {
    runtime: { onMessage: { addListener() {} } }
  };
  const document = {
    querySelectorAll(selector) {
      return selector === "ytd-video-renderer a#video-title[href]" ? videoAnchors : [];
    },
    addEventListener() {}
  };

  vm.runInNewContext(youtubeSource, {
    chrome,
    document,
    window,
    URL,
    HTMLAnchorElement: MockAnchorElement,
    setTimeout,
    clearTimeout
  });
  await new Promise(resolve => setTimeout(resolve, 10));

  const destination = new URL(assignedUrl);
  assert.equal(destination.pathname, "/watch");
  assert.equal(destination.searchParams.get("v"), "video000004");
  assert.equal(destination.searchParams.get("autoplay"), "1");
  assert.equal(destination.searchParams.get("void_play"), "1");
});
