# VOID Groq backend

## Configure Groq

1. Create a new Groq API key in the Groq console. Revoke any key that may have
   been exposed; do not share API keys in chat or commit them to source control.
2. In this folder, copy `.env.example` to `.env` and replace the
   `GROQ_API_KEY` placeholder with the new key.
3. Start the backend from this folder:

   ```powershell
   npm start
   ```

The backend loads `.env` automatically. Shell environment variables take
precedence over values in `.env`, and `.env` is ignored by Git.
The default chat model is `openai/gpt-oss-20b`. Safety guidance is included in
the chat request itself to avoid the extra sequential model call.

Start the frontend separately with `npm start` from the `front end` folder.

The local backend also serves read-only Windows system metrics and safe app
launch actions. CPU/RAM and disk usage are read locally; CPU
temperature depends on an exposed ACPI sensor, and GPU temperature/utilization
requires `nvidia-smi`. Unsupported readings are reported as unavailable rather
than estimated.

The backend binds to `127.0.0.1`. It opens user-named HTTPS websites in the
Windows default browser, launches registered apps by matching their Windows
Start Menu names, and supports fixed local targets: Chrome with the VOID
dashboard or YouTube, File Explorer, and Notepad. An explicit screenshot
command captures the primary display and saves a PNG under
`Pictures\VOID Screenshots`; the image stays on this device. Song requests
open YouTube search results, where the user chooses the result to start
playback. Supported local actions can be chained with “then”. The backend does
not execute arbitrary shell commands or model-generated actions.

Hands-free voice starts by default. Saying “turn off mic”, “stop listening”,
or clicking the voice control stops recognition and remembers that choice for
the next dashboard session. Click the voice control or say “turn on mic” to
resume.
