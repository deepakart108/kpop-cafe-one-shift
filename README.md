# K-pop Café: One Shift

A one-minute strategy game set in a fictional Hongdae café. Choose between buying seats and promoting a drink offer. Play the encore rush and the quiet afternoon, then compare your closing receipts. The shift assumptions and results are fictional, not real business data or forecasts.

Adapted from [Deepak Nair’s K-pop Café case study](https://deepaknair.com/2026/12/12/k-pop-cafe-ai-business-strategy-simulation-case-study/).

## Source and dependencies

- `docs/index.html` — page and game shell
- `docs/style.css` — layout and visuals; system fonts
- `docs/game.mjs` — shift selection, replay, comparison and receipts
- `docs/rules.mjs` — deterministic simulation and integer-won ledger
- `docs/open.webp`, `docs/close.webp` — opening and closing game art
- `test/rules.test.mjs` — four decision paths and a test that the preferred move reverses

The game needs a modern browser with JavaScript modules and WebP support and any static HTTPS host. There is no build step, package install, API key, AI model, backend, authentication, database, storage, analytics, service worker, or CDN dependency. The case study is an optional outbound link; the game does not load any assets from it. The original host’s owner-only access is not a game feature and does not carry over to GitHub Pages.

## Run locally

Use Python 3 to serve the files (for local development only):

```sh
python3 -m http.server 8000 --bind 127.0.0.1 --directory docs
```

Open http://127.0.0.1:8000/. Do not double-click the HTML file; browsers can block module imports on `file://`.

Run the tests with Node.js 22 or later; no package installation required:

```sh
node --test test/rules.test.mjs
```

## Deploy to GitHub Pages

1. Read [artwork and licensing](ASSETS.md) before redistributing files. GitHub Pages can serve this game from a public repository without any player sign-in.
2. This repository keeps the complete static game in `docs/` on `main`, including its hidden `.nojekyll` file. If setting up a separate deployment, preserve that folder structure.
3. In **Settings → Pages**, select **Deploy from a branch**, then **`main` → `/docs`**, and save. Repository admin or maintainer access is required. The included `docs/.nojekyll` bypasses Jekyll; no custom CI workflow is needed.
4. Wait for the Pages deployment and open the URL shown under **Settings → Pages**. On a standard `deepakart108` account route, expect `https://deepakart108.github.io/kpop-cafe-one-shift/`.
5. Check the browser console and Network panel for module, asset, or MIME errors. Play both shifts on desktop and iPhone and verify replay, comparison and keyboard navigation. The site deliberately requests no search indexing; that is **not** access control.
6. Future updates: edit `docs/`, run tests, merge to `main`, and verify the new Pages deployment. If needed, revert the last release commit and let Pages redeploy. Do not touch the separate playable deployment.

[Official GitHub Pages publishing-source instructions](https://docs.github.com/en/pages/getting-started-with-github-pages/configuring-a-publishing-source-for-a-github-pages-site)

## QA expectations

| Shift | Buy more seats: ending cash | Fill empty seats: ending cash |
|---|---:|---:|
| Encore rush | ₩191,000 | ₩146,000 |
| Quiet afternoon | ₩103,000 | ₩134,000 |

Operating profit includes any promotion cost. A seat purchase is deducted from ending cash, not counted twice. All amounts are simulated in Korean won.

The export was checked byte-for-byte against the six deployed runtime files. A local HTTP smoke test under the project subpath can be repeated with `python3 test/smoke.py`. Real GitHub Pages deployment and on-device Safari were not tested during packaging.
