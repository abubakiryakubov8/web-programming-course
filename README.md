# Web Programming Archive

**Live:** https://abubakiryakubov8.github.io/web-programming-course/

A retro-terminal archive of my web programming coursework — twelve modules of hand-written
HTML, CSS and JavaScript, from the first heading tag to a full accessibility and performance
audit. No frameworks, no build step, no dependencies.

**Author:** Abubakir Yakubov · ID 202537291 · [github.com/abubakiryakubov8](https://github.com/abubakiryakubov8)

## Structure

```
/
├── index.html          landing page — hero, selected work, module index
├── archive.html        complete index: all 61 artifacts, with live filtering
├── assets/
│   ├── css/retro.css   the whole design system (tokens, chrome, layout)
│   └── js/retro.js     theme switcher, live clock, archive filter
├── week1/ … week9.2/   the original exercise pages, untouched
├── README.md
└── LICENSE             MIT
```

The exercise pages are deliberately left as they were submitted. Only the shell around them —
the two index pages and the shared assets folder — is new, so nothing I was graded on has been
rewritten.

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

## Running it

Everything is static — open `index.html`, or serve the folder:

```powershell
python -m http.server 8000
# http://localhost:8000
```

Fully accessible through the DOM: the site uses a skip link, landmarks, visible focus styles and
honours `prefers-reduced-motion`.

## Deployment

GitHub Pages serves `main` from the repository root; every push republishes the site within about
a minute. No workflow or build step is involved.

## License

MIT — see `LICENSE`.
