# Farah Adam: portfolio

Personal portfolio of Farah Adam, penetration tester and security researcher.

Live site: https://farah-adam.github.io/Portfolio-project/

## What is here

- A single static page: no framework, no build step, no third-party requests.
- A simulated API console on the home page. Visitors can request the profile, then try to break in. Every request is answered in the browser; nothing is sent anywhere.
- A strict Content Security Policy, set in the page itself because GitHub Pages cannot send custom headers.
- Light and dark themes. The choice is saved in `localStorage`; with nothing saved, the page follows the system setting.
- Icons are one inline SVG sprite at the top of `index.html`; use one with `<svg class="icon"><use href="#i-name"/></svg>`.
- Self-hosted fonts, so the page makes no calls to font or icon CDNs.

## Structure

| Path | Purpose |
| --- | --- |
| `index.html` | The page and all its content |
| `404.html` | Not-found page |
| `assets/css/site.css` | Styles |
| `assets/js/site.js` | The API console, navigation, theme toggle, and certificate viewer |
| `assets/js/theme.js` | Applies the saved or system theme (light or dark) before first paint |
| `assets/fonts/` | Archivo and JetBrains Mono (variable, Latin subset) |
| `assets/Farah-Adam_CV.pdf` | CV |
| `images/` | Portrait, certificates, and the social sharing card |

## Editing

- Page text lives in `index.html`.
- The console's answers live at the top of `assets/js/site.js`, in the `routes` object. Keep them in step with the page text.
- To replace the CV, overwrite `assets/Farah-Adam_CV.pdf` and keep the file name.

## Running locally

```bash
python3 -m http.server 8000
```

Then open http://localhost:8000/.

## Security notes

- Text typed into the console is written to the page with `textContent`, never as HTML, so it cannot run as markup.
- The policy is `default-src 'none'` with only same-origin scripts, styles, images, and fonts allowed.

## Credits

Fonts: [Archivo](https://github.com/Omnibus-Type/Archivo) and [JetBrains Mono](https://github.com/JetBrains/JetBrainsMono), both under the SIL Open Font License 1.1.

## Contact

farahdam446@gmail.com
