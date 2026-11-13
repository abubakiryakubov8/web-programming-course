# Web Programming Course Archive

A collection of my coursework from a web programming course — HTML, CSS, JavaScript and
browser APIs — organised week by week, with a single index page that links every exercise.

**Author:** Abubakir Yakubov · [github.com/abubakiryakubov8](https://github.com/abubakiryakubov8)

## What's inside

| Week | Topic | Folder |
| --- | --- | --- |
| 1 | HTML basics — headings, images, links, a first profile page | `week1/` |
| 2 | Semantic HTML — document structure, grouping, figures, ARIA | `week2/` |
| 3.1 | CSS basics — selectors, the box model, a small portfolio page | `week3.1/` |
| 3.2 | Advanced CSS — layout, positioning, components | `week3.2/` |
| 4 | JavaScript and the DOM — counters, dark mode, to-do list, live search | `week4/` |
| 5 | JavaScript fundamentals — types, functions, events | `week5/` |
| 6 | Working with APIs — fetch, JSON, loading and error states | `week6/` |
| 7 | Project: book search over a public API | `week7/` |
| 8.1 | Forms and native validation | `week8.1/` |
| 8.2 | Form handling with the Validity API and custom messages | `week8.2/` |
| 9 | Accessibility audit — before/after report with screenshots | `week9/` |
| 9.2 | Performance audit — before/after report | `week9.2/` |

`index.html` in the root is the course archive: one page listing every module with links to
the individual exercises.

## Running it

Everything is static — no build step, no dependencies.

- Open `index.html` directly in a browser, or
- serve the folder locally so relative paths behave exactly like a real site:

```powershell
python -m http.server 8000
# then visit http://localhost:8000
```

## Notes

- The week 6 exercises call public APIs (`jsonplaceholder`, `open-meteo`, `pokeapi`,
  `randomuser`, `restcountries`, a joke API), so they need an internet connection.
- Week 9 and 9.2 keep the original page under `before/` next to the fixed version so the
  audit screenshots stay verifiable.

## License

MIT — see `LICENSE`.
