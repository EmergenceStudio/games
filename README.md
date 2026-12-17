# Games by Emergence Studio

[emergence.studio](https://emergence.studio/) is the public game catalog. Each entry links to a separately hosted game. The homepage uses plain HTML, CSS and a small script for the About dialog.

## Add a game

1. Put a 3:2 cover in `assets/`. Use a compressed image and a descriptive filename.
2. Copy an `<article class="game">` in `index.html` and update the artwork, alt text, category, name, description and public play URL. Give the description a unique ID and match it in the link’s `aria-describedby`. Update the link label too. Only the first cover needs high fetch priority.
3. Run `python3 -m http.server 8000 --bind 127.0.0.1` from this folder. Check the layout on mobile and desktop and open each destination while signed out.
4. Publish the reviewed changes to `main`. GitHub Pages serves the repository root. Keep `CNAME` set to `emergence.studio`.

All site assets are served locally. Bricolage Grotesque and DM Sans are distributed under their respective SIL Open Font Licenses in `assets/fonts/`.
