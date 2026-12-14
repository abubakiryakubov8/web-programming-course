# Web Programming Archive

**Live:** https://abubakiryakubov8.github.io/web-programming-course/

A retro-terminal archive of my web programming coursework — twenty-one modules of hand-written
HTML, CSS, JavaScript and React, from the first heading tag to accessibility and performance
audits, components, routing, and a small Node/JSON API. Every static exercise opens straight
from the archive; the React modules ship as prebuilt pages so there is still nothing to install.

**Author:** ABUBAKIR YAKUBOV · ID 202537291 · [github.com/abubakiryakubov8](https://github.com/abubakiryakubov8)

## Structure

```
/
├── index.html          landing page — hero, selected work, module index
├── archive.html        complete index: all 108 artifacts, with live filtering
├── assets/
│   ├── css/retro.css   the whole design system (tokens, chrome, layout)
│   ├── js/retro.js     theme switcher, live clock, archive filter
│   └── avatar.svg      neutral profile avatar used by the portfolio pages
├── week1/ … week9.2/   the original exercise pages
├── week10.2/ … week14.2/  Git/portfolio, React and Node/JSON modules
├── README.md
└── LICENSE             MIT
```

The exercise pages are deliberately left close to how they were submitted. Only the shell around
them — the two index pages, the shared assets folder and the identity details (name, student ID,
email, links, avatar) — is mine, so nothing I was graded on has been rewritten.

## The design

A CRT/phosphor skin: VT323 for display type, Space Mono for everything else, scanlines,
window chrome, dashed rules and a blinking cursor. Three colour schemes are switchable from
the top bar and remembered in `localStorage`:

| Scheme | Mood |
| --- | --- |
| `green` | terminal phosphor (default) |
| `amber` | amber monitor |
| `paper` | cream 90s zine |

Nothing is loaded from a CDN except Google Fonts; the fallback stack is monospace, so the site
still works offline.

## Archive

`archive.html` indexes every artifact and filters as you type. Press <kbd>/</kbd> to jump to the
filter, <kbd>esc</kbd> to clear it. Links open in a new tab so you keep the index.

| Week | Topic | Artifacts |
| --- | --- | --- |
| 01 | HTML basics | 5 |
| 02 | Semantic HTML | 8 |
| 03.1 | CSS basics | 8 |
| 03.2 | Advanced CSS | 8 |
| 04 | JavaScript & the DOM | 4 |
| 05 | JavaScript basics | 2 |
| 06 | Working with APIs | 6 |
| 07 | Project: book search | 1 |
| 08.1 | Forms | 4 |
| 08.2 | Validation API | 7 |
| 09 | Accessibility audit | 4 |
| 09.2 | Performance audit | 4 |
| 10 | Git & GitHub Pages | 2 |
| 11.1 | React components I | 3 |
| 11.2 | React components II | 6 |
| 12.1 | React state | 7 |
| 12.2 | React effects | 7 |
| 13.1 | React forms | 6 |
| 13.2 | React routing | 6 |
| 14.1 | Fetch & APIs | 6 |
| 14.2 | Node & JSON | 4 |

## Running it

Everything static opens directly — open `index.html`, or serve the folder:

```powershell
python -m http.server 8000
# http://localhost:8000
```

The React modules (`week11.1` onward) are prebuilt bundles: their `assets/` folders are checked
in beside each page, so they run from GitHub Pages or a local server without `npm install`.

Fully accessible through the DOM: the site uses a skip link, landmarks, visible focus styles and
honours `prefers-reduced-motion`.

## Deployment

GitHub Pages serves `main` from the repository root; every push republishes the site within about
a minute. No workflow or build step is involved.

## License

MIT — see `LICENSE`.
