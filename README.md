# Synergy Cube Draft Companion

Use the [live site](https://bit-rot.github.io/synergy-cube/) or serve the project locally with `python -m http.server 4178 --bind 127.0.0.1` and open http://127.0.0.1:4178/. No build step, API keys, database or account is needed. Typed search also works by opening `index.html` directly.

## Drafting

Search for a card such as **Skullclamp**, a keyword such as **ninjutsu**, or a deck such as **Lands**. Exact card names return the decks that list that card. Other queries search the guide and associated card keywords. Mana symbols describe a common build, including splashes.

Open a row to see the two play tips and five featured cards. Swipe the strip on a phone. Tap a card to enlarge it, then swipe or use the arrows. The primer folds independently.

## Scanning

Tap the camera next to search. Center one upright English card inside the outline. Keep its name sharp and avoid reflections on the sleeve. The first scan loads about 7 MB of recognition files. Processing runs on the device. Camera frames and selected photos are never uploaded.

Two consistent high-confidence live readings start a search. You can also tap a suggested name, use **Scan now** for a more thorough read of the current frame, or use **Choose photo** without camera access. The scanner closes the video stream when dismissed or when the page goes into the background. Live camera access requires HTTPS or localhost.

The scanner reads the title in the upper part of the image and matches it against the cube list. Different art is fine. Glare, foil treatments, very short names, split cards, rotated cards and titles outside the usual position can need a retry or typed search.

## Publish with GitHub Pages

1. Push the project to the GitHub repository you want to use. Keep `index.html` at the repository root. Leave `out/` untracked.
2. Under **Settings → Pages**, choose **Deploy from a branch**, select **main** and **/ (root)**, then save.
3. Use the project URL shown in Pages once the deployment completes.

Deploy `index.html`, `style.css`, `app.js`, `scanner.js`, `reader.js`, `decks.js`, `cards.js` and `assets/`. The release ZIP contains these files and can also go directly on a static host.

## Updating the guide

The 11 primer tips live in `index.html`. Edit the archetypes in `decks.js`. The first five names in each pipe-separated list are the featured cards. Later names are searchable support picks. Dual lands, fetch lands and triomes also match by color pair. Names must match the cube export.

Run `node tools/cards.cjs` from the project root with Node 22+ and curl to refresh the card index and download missing featured scans and art. The tool caches the export in `out/cube.json`. Rename that file before requesting a new snapshot. Review any cards that have rotated out, and update the tips and examples as needed.

For the browser regression checks, start a local server with `python -m http.server 4178 --bind 127.0.0.1`. Install the optional Playwright dependency with `npm install --no-save playwright`, run `npx playwright install chromium webkit`, then run `node tools/check.cjs` in another terminal. The checks write previews under `out/`.

Run `node tools/scan-check.cjs` for OCR on the bundled card images and simulated tilt and blur. Add a local photo set with `node tools/scan-check.cjs out/photos.json`. Each JSON key is a relative path such as `out/photos/bolt.jpg`, and its value is the exact expected card name or `null` for an out-of-cube example. Keep photos and results under the ignored `out/` directory.

## Sources and credits

The guide draws on [Caleb Gannon’s introduction and color guides](https://calebgannon.com/2022/03/08/introduction-to-my-powered-synergy-cube/#archetypes) and the [Powered Synergy Cube list](https://cubecobra.com/cube/list/synergy) last updated September 22, 2026. The 28 entries are an editorial grouping of overlapping strategies, including individual combo packages. The 540-card snapshot contains 500 distinct card names. The site uses a snapshot so a list edit will not silently change the advice during a draft.

Featured card scans and row illustrations are bundled locally. Additional support card scans load from Cube Cobra on demand. Card details and artist credits are in `cards.js`. Mana symbols come from Scryfall. The header is an original AI-generated illustration. DM Sans and Newsreader are bundled with their font licenses.

The scanner uses [Tesseract.js](https://github.com/naptha/tesseract.js) and tesseract.js-core 7.0.0 with the compact English model from @tesseract.js-data/eng 1.0.0 (4.0.0_best_int). See `assets/ocr/` for the self-hosted worker, model, WebAssembly cores and license notices.

Synergy Cube Draft Companion is unofficial Fan Content permitted under the Fan Content Policy. Not approved/endorsed by Wizards. Portions of the materials used are property of Wizards of the Coast. © Wizards of the Coast LLC.
