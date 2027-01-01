const playParameter = "void_play";

function getVideoUrl() {
  const anchors = document.querySelectorAll("a#video-title[href]");
  for (const anchor of anchors) {
    if (!(anchor instanceof HTMLAnchorElement)) continue;
    const destination = new URL(anchor.href, window.location.origin);
    if (
      destination.origin === "https://www.youtube.com" &&
      destination.pathname === "/watch" &&
      /^[A-Za-z0-9_-]{11}$/.test(destination.searchParams.get("v") || "")
    ) {
      destination.searchParams.set("autoplay", "1");
      destination.searchParams.set(playParameter, "1");
      return destination.href;
    }
  }
  return null;
}

function getVideoUrlAt(index) {
  const anchors = document.querySelectorAll("ytd-video-renderer a#video-title[href]");
  const results = Array.from(anchors).flatMap(anchor => {
    const destination = new URL(anchor.href, window.location.origin);
    if (
      destination.origin !== "https://www.youtube.com" ||
      destination.pathname !== "/watch" ||
      !/^[A-Za-z0-9_-]{11}$/.test(destination.searchParams.get("v") || "")
    ) {
      return [];
    }
    return [{ anchor, destination }];
  });
  return results[index - 1] || null;
}

chrome.runtime.onMessage.addListener((message, _sender, sendResponse) => {
  if (!message || message.type !== "YOUTUBE_SELECT_RESULT") return false;
  if (!Number.isInteger(message.index) || message.index < 1 || message.index > 10) {
    sendResponse({ ok: false, error: "Choose a YouTube result from 1 to 10." });
    return false;
  }
  if (new URL(window.location.href).pathname !== "/results") {
    sendResponse({ ok: false, error: "Search YouTube first, then choose a result number." });
    return false;
  }

  let attempts = 0;
  const timer = window.setInterval(() => {
    const selected = getVideoUrlAt(message.index);
    if (selected) {
      window.clearInterval(timer);
      selected.destination.searchParams.set("autoplay", "1");
      selected.destination.searchParams.set(playParameter, "1");
      sendResponse({
        ok: true,
        result: { index: message.index, title: selected.anchor.textContent.trim() }
      });
      window.location.assign(selected.destination.href);
    } else if (++attempts >= 30) {
      window.clearInterval(timer);
      sendResponse({ ok: false, error: "That YouTube result is not available yet." });
    }
  }, 300);
  return true;
});

function startRequestedPlayback() {
  const currentUrl = new URL(window.location.href);
  const requestedIndex = Number(currentUrl.searchParams.get("void_select"));
  if (currentUrl.pathname === "/results" && Number.isInteger(requestedIndex) && requestedIndex >= 1 && requestedIndex <= 10) {
    currentUrl.searchParams.delete("void_select");
    window.history.replaceState(window.history.state, "", currentUrl.href);
    let attempts = 0;
    const timer = window.setInterval(() => {
      const selected = getVideoUrlAt(requestedIndex);
      if (selected) {
        window.clearInterval(timer);
        selected.destination.searchParams.set("autoplay", "1");
        selected.destination.searchParams.set(playParameter, "1");
        window.location.assign(selected.destination.href);
      } else if (++attempts >= 30) {
        window.clearInterval(timer);
      }
    }, 300);
    return;
  }
  if (currentUrl.pathname === "/watch" && currentUrl.searchParams.get(playParameter) === "1") {
    let attempts = 0;
    const timer = window.setInterval(() => {
      const video = document.querySelector("video");
      if (video instanceof HTMLVideoElement) {
        video.play().catch(() => {});
        window.clearInterval(timer);
      } else if (++attempts >= 30) {
        window.clearInterval(timer);
      }
    }, 500);
    return;
  }

  if (currentUrl.pathname !== "/results" || currentUrl.searchParams.get(playParameter) !== "1") return;

  let attempts = 0;
  const timer = window.setInterval(() => {
    const videoUrl = getVideoUrl();
    if (videoUrl) {
      window.clearInterval(timer);
      window.location.assign(videoUrl);
    } else if (++attempts >= 30) {
      window.clearInterval(timer);
    }
  }, 500);
}

startRequestedPlayback();
document.addEventListener("yt-navigate-finish", startRequestedPlayback);
