# Leffer Trochez — Academic Website v3.0

Static multilingual academic website for GitHub Pages. English is the default (`index.html`), with Spanish (`es.html`) and French (`fr.html`). The three versions share the same stylesheet, scripts and media. No frameworks, external fonts, API keys, build service, database or third-party tracking are required.

## Preview

Extract the ZIP and open `index.html` in a browser. All pages, images and gallery interactions are self-contained. For a local web server, run `python3 -m http.server 8000` from this folder, then open `http://localhost:8000`.

## Deploy to the existing repository

1. Back up or create a branch of `LefferTrochez/LefferTrochez.github.io` before replacing files.
2. Copy the contents of this folder into the repository root (not into a nested directory). Keep `index.html` at the root, along with `es.html`, `fr.html`, `style.css`, `script.js`, and `assets/`. Include `.nojekyll`, `robots.txt` and `sitemap.xml`.
3. Commit and push to `main`. In GitHub Pages, use `main` and `/ (root)` as the publishing source if already configured this way.
4. Check the Pages deployment, then open https://leffertrochez.github.io/ and verify the language links, PDF download and galleries on desktop and mobile.

## Content and assets

- `assets/profile/leffer-trochez.webp`: portrait retained from previous website.
- `assets/documents/CV.pdf`: supplied final English academic CV, updated 13 December 2026. Replace this file when the CV changes.
- `assets/media/<collection>/`: organized academic photos and silent H.264 MP4 videos. Optimized WebP images and separate video posters. No original audio streams or EXIF location metadata are included in these converted media.
- `assets/media/manifest.json`: inventory used for the galleries. To add media, add a file to a collection, update the manifest, and regenerate the pages. Videos need a poster path.
- `tools/site_content.py`: shared multilingual academic information. Each localized string uses English | Spanish | French order.
- `tools/build_site.py`: optional generator (Python 3.12+; standard library). Run `python3 tools/build_site.py` to regenerate the three HTML files, favicon, robots.txt and sitemap.xml after editing the shared source. Direct HTML edits will be overwritten by regeneration; keep changes in the generator/content source if using it.
- `style.css`: shared editorial academic visual system (navy, teal and warm ivory); `script.js`: mobile menu, anchor-preserving language links, gallery modal, navigation and filters.

## Editorial notes before publishing

The website uses the confirmed December 2026 academic CV as its source. Formal publication and thesis titles remain in their original English. The downloadable CV remains the supplied English PDF in all three language versions. The news photo is labeled as an online interview about robotics and AI; the outlet name, date and link were not supplied, so none were invented. The aerial robotics media are shown as experimental research, without claims of specific results. Instagram is a contact/profile link only; there is no lifestyle or personal journey section.

All 35 supplied photos and 9 videos are included, including group-event photographs in the GIAP collection. The owner confirmed permission to publish the supplied photographs and videos. Review reference contact details before publishing. If some group-event images should remain private, remove them from the manifest and files before regenerating. Review the external profile/project/DOI URLs inherited from the CV and the privacy of the linked CvLAC profile. The FIRA placeholder external link has been removed. No personal identity number, birth date, residential address or phone number was added.

## Verification

All local references and section anchors were checked. Each translated page was rendered with the shared assets and tested at 1440, 1280, 1151, 1024, 768, 390 and 320 CSS pixels; gallery filters, image modal navigation, escape-to-close and mobile menu were tested. All nine MP4s were inspected with ffprobe and contain video streams only. Direct local navigation in the testing environment was blocked by browser policy; rendering tests used embedded local assets. Actual deployment, external link availability and Safari/iOS playback should be checked after publishing.
