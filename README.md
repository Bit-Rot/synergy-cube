# Synergy Cube Draft Companion

Open `index.html` in a browser. All paths are relative, so the site works from a folder or a GitHub Pages project URL. No build step, API keys, database or account is needed.

## Drafting

Search for a card such as **Skullclamp**, a keyword such as **ninjutsu**, or a deck such as **Lands**. Exact card names return the decks that list that card. Other queries search the guide and associated card keywords. Choose multiple mana symbols to require all those colors. The symbols describe a common build, including splashes.

Open a row to see the two play tips and five featured cards. Swipe the strip on a phone. Tap a card to enlarge it, then swipe or use the arrows. The primer folds independently.

## Publish with GitHub Pages

1. Push the project to the GitHub repository you want to use. Keep `index.html` at the repository root. Leave `out/` untracked.
2. Under **Settings → Pages**, choose **Deploy from a branch**, select **main** and **/ (root)**, then save.
3. Use the project URL shown in Pages once the deployment completes.

The site files are `index.html`, `style.css`, `app.js`, `decks.js`, `cards.js` and `assets/`. The release ZIP contains these files and can also go directly on a static host.

## Updating the guide

The five main primer tips and six extra tips live in `index.html`. Edit the archetypes in `decks.js`. The first five names in each pipe-separated list are the featured cards. Later names are searchable support picks. Dual lands, fetch lands and triomes also match by color pair. Names must match the cube export.

Run `node tools/cards.cjs` from the project root with Node 22+ and curl to refresh the card index and download missing featured scans and art. The tool caches the export in `out/cube.json`. Rename that file before requesting a new snapshot. Review any cards that have rotated out, and update the tips and examples as needed.

For the browser regression checks, start a local server with `python -m http.server 4178 --bind 127.0.0.1`. Install the optional Playwright dependency with `npm install --no-save playwright`, run `npx playwright install chromium webkit`, then run `node tools/check.cjs` in another terminal. The checks write previews under `out/`.

## Sources and credits

The guide draws on [Caleb Gannon’s introduction and color guides](https://calebgannon.com/2022/03/08/introduction-to-my-powered-synergy-cube/#archetypes) and the [Powered Synergy Cube list](https://cubecobra.com/cube/list/synergy) last updated September 22, 2026. The 28 entries are an editorial grouping of overlapping strategies, including individual combo packages. The 540-card snapshot contains 500 distinct card names. The site uses a snapshot so a list edit will not silently change the advice during a draft.

Featured card scans and row illustrations are bundled locally. Additional support card scans load from Cube Cobra on demand. Card details and artist credits are in `cards.js`. Mana symbols come from Scryfall. The header is an original AI-generated illustration. DM Sans and Newsreader are bundled with their font licenses.

Synergy Cube Draft Companion is unofficial Fan Content permitted under the Fan Content Policy. Not approved/endorsed by Wizards. Portions of the materials used are property of Wizards of the Coast. © Wizards of the Coast LLC.
