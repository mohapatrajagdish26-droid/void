import assert from "node:assert/strict";
import test from "node:test";
import { searchFirecrawl } from "./web-search.js";

test("searchFirecrawl sends a bounded query and filters unsafe results", async () => {
  let requestUrl;
  let requestOptions;
  const fetchImpl = async (url, options) => {
    requestUrl = url;
    requestOptions = options;
    return new Response(JSON.stringify({
      success: true,
      data: {
        web: [
          { title: "First result", url: "https://example.com/a", description: "Useful summary." },
          { title: "Insecure", url: "http://example.com/", description: "Must be filtered." },
          { title: "Credential URL", url: "https://user:pass@example.com/", description: "Must be filtered." }
        ]
      }
    }), { status: 200, headers: { "Content-Type": "application/json" } });
  };

  const results = await searchFirecrawl(" VOID search ", "test-token", fetchImpl);

  assert.equal(requestUrl, "https://api.firecrawl.dev/v2/search");
  assert.equal(requestOptions.method, "POST");
  assert.equal(requestOptions.headers.Authorization, "Bearer test-token");
  assert.equal(requestOptions.headers.Accept, "application/json");
  assert.deepEqual(JSON.parse(requestOptions.body), {
    query: "VOID search",
    limit: 5,
    sources: [{ type: "web" }],
    safe: true
  });
  assert.deepEqual(results, [{
    title: "First result",
    url: "https://example.com/a",
    description: "Useful summary."
  }]);
});

test("searchFirecrawl rejects invalid queries and missing keys", async () => {
  await assert.rejects(searchFirecrawl("", "test-token"), { statusCode: 400 });
  await assert.rejects(searchFirecrawl("query", ""), { statusCode: 503 });
  await assert.rejects(searchFirecrawl("query", "replace-with-key"), { statusCode: 503 });
});

test("searchFirecrawl reports provider rate limits clearly", async () => {
  const fetchImpl = async () => new Response("{}", { status: 429 });
  await assert.rejects(searchFirecrawl("query", "test-token", fetchImpl), {
    statusCode: 429,
    message: "Firecrawl credits or rate limit reached. Check your plan and try again later."
  });
});

test("searchFirecrawl handles API errors returned with an OK status", async () => {
  const fetchImpl = async () => new Response(JSON.stringify({
    success: false,
    error: "Invalid API key"
  }), { status: 200 });
  await assert.rejects(searchFirecrawl("query", "test-token", fetchImpl), {
    statusCode: 502,
    message: "Firecrawl rejected the API key. Check FIRECRAWL_API_KEY."
  });
});
