# V2.6 verification and portable tests

## Verified release

The V2.6 release passed eight QA suites locally and against https://pragati-school-six.vercel.app/. Each target completed **51 automated axe scans**, with zero reported violations or JavaScript page errors in the completed runs. All **77** publicly deployed files matched the tested production build.

Coverage included responsive layouts from 320–1920px, the authentic logo, the outlined admissions action, sage contrast, learning tabs, route navigation, gallery/story viewers, keyboard/focus behavior, simulated touch, mobile contacts, FAQ/download interactions, opt-in map/fallback behavior, portrait/circle/square framing and public HTTP 404 responses.

These are Chromium/automated checks, not comprehensive accessibility certification or a claim of testing every browser and physical device. Earlier isolated verification-run failures were investigated and recorded; the final suites passed. A test-harness focus wait was added for an article-photo click without changing application navigation. A separate homepage navigation failure did not reproduce across 12 repeats and the unchanged full-suite rerun.

## Optional test setup

The website itself needs only Node.js/npm. Browser QA additionally needs Python and these packages:

```sh
python -m venv .venv
```

Activate the environment using your operating system's command, then:

```sh
python -m pip install -r requirements-qa.txt
python -m playwright install chromium
npm ci
npm run build
npm run preview -- --port 5174
```

On Linux, Playwright may also require browser system dependencies; follow the installer output. Leave the preview server running and use a second terminal in the repository with the Python environment activated.

Run the included portable suites:

```sh
python scripts/qa_functional.py
python scripts/qa_launch_identity.py
python scripts/qa_polish.py
python scripts/qa_welcome_circle.py
python scripts/qa_gallery_alignment.py
```

Their default target is `http://127.0.0.1:5174`. To use a different server, set `SITE_BASE_URL` in your shell. `QA_PREFIX` controls report names and `QA_SCREENSHOT_DIR` can send generated screenshots to a temporary directory. Tests do not place real calls, send WhatsApp messages or submit enquiries.

Use a production build for the identity suite's indexing/sitemap checks. Vite's local SPA fallback is not a substitute for testing the real HTTP status behavior of the production host.

The other three historical release suites compare against previous source snapshots and, in one case, an archived sibling project. Those archive-dependent scripts and backups remain in the original project workspace; they are intentionally not exported into this clean repository. The eight-suite release counts above describe the completed V2.6 release verification, not the count of portable scripts included here.

## Logo processing

`scripts/prepare_logo_transparency.py` reproduces the transparent header derivatives from the preserved white-backed master. It requires Pillow and writes the derivative files plus preservation evidence. Do not run it casually as a formatting step; source artwork and approved assets must stay unchanged unless an asset update is intentional.

See `research/logo/transparency.json` and `LOGO-SOURCE.md` for the protected-pixel and white-recomposition checks. The saved source-metadata path in the logo provenance refers to the original research workspace; it is historical provenance, not a build dependency.
