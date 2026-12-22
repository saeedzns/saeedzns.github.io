# saeedzns.github.io

Personal research portfolio, served by GitHub Pages from `main`. No build step.

| File | Purpose |
|---|---|
| `index.html` | Page structure and all English text |
| `script.js` | Theme switch, language switch and all Italian text |
| `styles.css` | Styles, light and dark themes |
| `_config.yml` | Files that GitHub Pages must not publish |

To change a text, edit the element with its `data-i18n` key in `index.html`, then edit the same key in `script.js`.

To preview locally, run `python3 -m http.server` and open <http://localhost:8000>.
