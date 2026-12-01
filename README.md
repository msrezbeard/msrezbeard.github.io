# Ms. Rez Beard website

Plain HTML/CSS/JS, no build step. Open `index.html` to preview, or host it free on GitHub Pages.

## Put it online (GitHub Pages)
1. Create a repository on github.com (name it `yourusername.github.io` for the shortest address).
2. Upload everything in this folder (drag and drop works), keeping the folders as they are.
3. Settings -> Pages -> Source: "Deploy from a branch" -> `main` / root -> Save.

## Things to fill in
- **Contact form**: already connected to your Formspree form. Confirm your email address in Formspree so messages reach you.
- **Social links**: already set. Change them in the "Worth Barking About" buttons in `index.html`.
- **Blog cards**: the links are `#`. In `index.html`, each `<article class="card">` is one card. Edit the photo, title, text, date and link, or copy one to add more. Photos go in `images/`.
- **Follower counts**: edit the `sbtn__count` text (1K, 5K, 500).

## Fonts
Sailors Condensed and Hatter are Canva fonts and aren't licensed for websites, so this uses free Google Fonts
that are close: **Amatic SC** (for Sailors Condensed) and **Fraunces** (for Hatter). To change them, edit the
two `--font-*` lines at the top of `css/style.css` and the Google Fonts link in `index.html`.

## Colors
Sky blue `#a0ced6` · Coral `#dd5050` · Deck green `#384d1e` · Ship brown `#4c1d1e` · White `#ffffff`
(set as variables at the top of `css/style.css`).
