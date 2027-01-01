const firecrawlSearchUrl = "https://api.firecrawl.dev/v2/search";
const maxResults = 5;

function searchError(message, statusCode) {
  const error = new Error(message);
  error.statusCode = statusCode;
  return error;
}

export async function searchFirecrawl(query, apiKey, fetchImpl = fetch) {
  const normalizedQuery = typeof query === "string" ? query.trim() : "";
  if (!normalizedQuery || normalizedQuery.length > 200) {
    throw searchError("Enter a web search query up to 200 characters.", 400);
  }
  if (typeof apiKey !== "string" || !apiKey.trim() || apiKey.includes("replace-with")) {
    throw searchError("Configure FIRECRAWL_API_KEY in backend/.env to enable live web answers.", 503);
  }

  let response;
  try {
    response = await fetchImpl(firecrawlSearchUrl, {
      method: "POST",
      headers: {
        Accept: "application/json",
        "Content-Type": "application/json",
        Authorization: `Bearer ${apiKey.trim()}`
      },
      body: JSON.stringify({
        query: normalizedQuery,
        limit: maxResults,
        sources: [{ type: "web" }],
        safe: true
      }),
      signal: AbortSignal.timeout(20000)
    });
  } catch (error) {
    if (error?.name === "TimeoutError" || error?.name === "AbortError") {
      throw searchError("Firecrawl search timed out. Try again.", 504);
    }
    throw searchError("Could not connect to Firecrawl.", 502);
  }

  let payload;
  try {
    payload = await response.json();
  } catch {
    throw searchError("Firecrawl returned an invalid response.", 502);
  }

  if (!response.ok) {
    if (response.status === 401 || response.status === 403) {
      throw searchError("Firecrawl rejected the API key. Check FIRECRAWL_API_KEY.", 502);
    }
    if (response.status === 402 || response.status === 429) {
      throw searchError("Firecrawl credits or rate limit reached. Check your plan and try again later.", 429);
    }
    throw searchError(`Firecrawl search failed with HTTP ${response.status}.`, 502);
  }

  if (!payload || typeof payload !== "object" || Array.isArray(payload)) {
    throw searchError("Firecrawl returned an invalid response.", 502);
  }

  if (payload.success === false) {
    const providerError = typeof payload.error === "string" ? payload.error : "";
    if (/api.?key|auth|unauthorized/i.test(providerError)) {
      throw searchError("Firecrawl rejected the API key. Check FIRECRAWL_API_KEY.", 502);
    }
    if (/credit|quota|rate.?limit/i.test(providerError)) {
      throw searchError("Firecrawl credits or rate limit reached. Check your plan and try again later.", 429);
    }
    throw searchError("Firecrawl could not complete the search request.", 502);
  }

  if (!Array.isArray(payload.data?.web)) {
    throw searchError("Firecrawl returned no usable web results.", 502);
  }

  return payload.data.web.slice(0, maxResults).flatMap(result => {
    if (
      !result ||
      typeof result.title !== "string" ||
      typeof result.url !== "string" ||
      typeof result.description !== "string"
    ) {
      return [];
    }
    let resultUrl;
    try {
      resultUrl = new URL(result.url);
    } catch {
      return [];
    }
    if (
      resultUrl.protocol !== "https:" ||
      resultUrl.username ||
      resultUrl.password ||
      resultUrl.href.length > 2048
    ) {
      return [];
    }

    const title = result.title.trim();
    if (!title) return [];
    return [{
      title: title.slice(0, 240),
      url: resultUrl.href,
      description: result.description.trim().slice(0, 1000)
    }];
  });
}
