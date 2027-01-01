# VOID backend

## Configure live answers

1. Create API keys for [Groq](https://console.groq.com/keys) and
   [Firecrawl](https://www.firecrawl.dev/app/api-keys).
2. Copy `.env.example` to `.env` if needed and add the keys there. Keep the
   existing `GROQ_API_KEY` value if it is already configured; add
   `FIRECRAWL_API_KEY=your-key` on a separate line. Never paste keys into
   chat or commit them.
3. Start the backend from this folder:

   ```powershell
   npm start
   ```

VOID sends each question's search query to Firecrawl over HTTPS, then sends
the question and up to five bounded result snippets to the Groq chat model for
a cited summary. The search API key stays on the backend. Search queries go to
Firecrawl and question/context data plus source snippets go to Groq; avoid
sending private information you do not want those providers to receive. Live
answers require internet access and both API keys. The default chat model is
`openai/gpt-oss-20b`.

The backend loads `.env` automatically. Shell environment variables take
precedence over values in `.env`, and `.env` is ignored by Git. If a key is
missing or invalid, VOID shows a configuration/provider error instead of
pretending it searched.

## Voice and YouTube

On Windows, VOID uses the installed `System.Speech` recognizer in a local
background process while voice listening is enabled. Speech is transcribed on
the device; recognized commands and questions are then sent to the backend.
The microphone remains active while the dashboard shows listening. Click the
voice control or say “turn off mic” / “stop listening” to stop it. If the
requested language has no matching recognizer, VOID uses an installed
recognizer for the same base language, such as `en-US` for `en-IN`.

To use voice commands with YouTube and page search, reload the VOID Browser
Actions extension from `chrome://extensions` after updating the files in
`browser-extension`. The extension requests access to the local VOID
dashboard and HTTP/HTTPS websites. On a non-YouTube page, it only searches a
visible same-site GET search form when explicitly asked; it does not read page
content or submit POST forms. Say “search [query] on this page” while that
website is active. On YouTube, say “search [query] on YouTube”, then “play the
fourth one” (or another result number). “Play [title]” still attempts the
first match. YouTube autoplay may require one manual Play click.

## Supported actions and cleanup

VOID supports a fixed set of local actions (for example, opening supported
apps, saving a note, or taking a screenshot). It does not execute arbitrary
shell commands or model-generated actions. Sending, submitting, purchasing,
installing, and deletion actions are not automated.

VOIDX previews and, after a separate confirmation, clears the selected
browser profile's recent browsing data, closes tracked tabs, removes
bookmarks added in the last hour, and deletes completed downloads from the
last hour. Clearing cookies can sign you out; deleted bookmarks and download
files cannot be recovered through VOID. It does not scan or delete arbitrary
computer folders or the whole C: drive.

The backend binds to `127.0.0.1`. CPU/RAM and disk usage are read locally; CPU
temperature depends on an exposed ACPI sensor, and GPU temperature/utilization
requires `nvidia-smi`. Unsupported readings are reported as unavailable rather
than estimated.

Start the frontend separately with `npm start` from the `front end` folder.
