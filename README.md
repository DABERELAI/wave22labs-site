# wave22labs.com

The public website of **WAVE22 LABS LTD** (brand: WAVE22labs; company no. 515953354) — the Israeli AI product company behind **DaberelAI** (Hebrew-first dictation) and **DabereLIVE** (live Hebrew captions).

- Plain static HTML/CSS with inline SVG animations. There is no build step.
- After a change of css or js: `python tools/assets.py`, then `python tools/assets.py check`. Edit the file the pages point to; the live release's file is kept for one more release.
- Hosted on Cloudflare Pages. Every push to `main` deploys to https://wave22labs.com
- Pages: `/` · `/daberelai-engine` · `/dabere-live-engine` · `/privacy` · `/dabere-live-privacy` · `/terms` · `/accessibility`
- Hebrew pages: `/he/` · `/he/daberelai-engine` · `/he/dabere-live-engine` (files in `he/`, extra styles in `assets/site-he.css`). A text change on an English page needs the same change on its Hebrew page. `/privacy` and `/accessibility` hold both languages on one page.

Contact: hello@wave22labs.com

© 2026 WAVE22 LABS LTD. All rights reserved. The content, design and brand assets in this repository may not be reused without permission.
