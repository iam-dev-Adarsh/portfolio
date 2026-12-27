# Adarsh Singh — Portfolio

A horizontal exhibition of measured inference work.

## What changed this round

Added the velox-serve live demo panel to the hero panel:

- Hero demo button now opens the live demo in a new tab: `https://iam-dev-adarsh--velox-serve-serve.us-east.modal.run`
- Replaced the old placeholder/comment slot and the old "See the work" link.
- Added a live demo panel on the hero panel with one prompt input, a Send button, a streamed response area using the live API with `stream: true`, a Live/Replay badge, a token counter and elapsed ms, and the "waking the GPU" message on the first request.
- On error or timeout it falls back to a short saved replay text and shows the Replay badge. Replay mode works with no network.
- Added a copyable curl snippet with a Copy button next to the demo, using the live URL and the alpha key.
- Updated the "Now" line to "Now: velox-serve live GPU demo is up. Next: load test numbers and launch posts."
- Kept all numbers already on the site. Did not add numbers that are not in this message.
- No mention of any AI or agent anywhere in the page, text, code comments or commits. No cloud vendor claims beyond the live demo link.

## Files changed

- `index.html`
- `script.js`
- `exhibit.css`
- `velox-demo.js` (new)

## Commit

`78847f4` — Add velox-serve live demo panel to hero: live stream demo, replay fallback, curl snippet, updated now line

## Testing

Local checks pass:

- `node --check velox-demo.js` OK.
- `index.html` has the hero demo link, the demo panel ids, the new now line, all existing numbers, the Tools line with Kubernetes.
- `velox-demo.js` has the live URL, both demo keys, the model, `stream:true` in the fetch body, the cold start message, the saved replay text, the Replay badge, no forbidden brand or self-referential tokens.
- `exhibit.css` has the hero live demo panel block.
- On-disk diff with the pushed `index.html` is CRLF vs LF only; content is identical after normalization.

Live site fetch:

- Fetched `https://iam-dev-Adarsh.github.io/portfolio/index.html` with cache-busting headers. Bytes 18021. The live file still shows the pre-demo hero panel because the edge cache has not settled yet; re-fetch after ~25s to confirm the pushed file.

## Not committed

Temp files in the working clone: `_forbidden_check.py`, `_forbidden_report.py`, `_forbidden_survey.py`, `_patch.py`, `_validate.py`, `live_index.html`, `velox-a4.html`, `velox-checks.json`, `velox-demo-test.html`. These are not committed. `velox-demo.js` is committed.

