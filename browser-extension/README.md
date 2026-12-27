# VOID browser integration

This Manifest V3 extension connects the local VOID dashboard to Chrome or Edge
tabs and the browser's time-limited browsing-data cleanup API. Install it
separately in each browser profile you want VOID to control; a cleanup launched
in one browser does not affect the other browsers.

## Install in Chrome or Edge

1. Open the browser's extensions page and enable Developer mode.
2. Choose **Load unpacked** and select this `browser-extension` folder.
3. Keep the extension enabled while using VOID at `http://localhost:3000`.

## Cleanup limits

VOIDX previews the action and asks for confirmation before removing the last
60 minutes of browser history, download-list entries, cache, cookies, and site
storage. Removing cookies/site storage can sign you out of websites. It does
not delete downloaded files, saved passwords, license/activation files, or
other applications' caches.

The extension records tab-open times only while installed. VOIDX closes only
non-dashboard tabs whose creation time it can verify is within the selected
hour; tabs already open when the extension is installed, or with unknown age,
are left open.

Natural-language website actions open explicit HTTPS URLs through the Windows
default browser. The extension is needed for browser cleanup, not for opening
websites. Local apps launch by matching a registered Windows Start Menu app
name or a fixed backend action; VOID does not execute arbitrary commands.
