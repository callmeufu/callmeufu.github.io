# itsufuoma.com

Plain HTML and CSS, served by GitHub Pages. No build step.

## Pages
- `index.html` (about + recent news)
- `research.html` (Geohealth and Critical Geography)
- `publications.html`, `teaching.html`, `service.html`, `press.html`
- Styles: `assets/css/site.css` (colors are at the top)

## Common edits
- **Add a news item:** in `index.html`, find "Recent news" and copy one `<li>` line to the top of the list.
- **Add press:** same pattern in `press.html`.
- **Add a paper:** copy one `<li class="pub">` block in `publications.html`.
- **Sidebar (name, title, links, icons):** it's repeated at the top of each page, so change it in all six files.
- **Research themes:** edit the two `<section class="theme">` blocks in `research.html`. The bubbles are buttons just above them.
- **Accent color and fonts:** change `--accent`, `--highlight` and `--serif` at the top of `assets/css/site.css`.
- **New CV:** put the PDF in `assets/` and update the `cv` link in each page's sidebar.

## Uploading this version (GitHub website, no command line)
1. Open the repo on github.com, click **Add file > Upload files**, and drag in everything from this zip (keep the `assets` folder structure). Commit.
2. Delete the old pages the new menu no longer uses: `art.html`, `blog-single.html`, and every `portfolio-details*.html`.
3. Optional cleanup: `assets/vendor`, `assets/scss`, `assets/css/style.css` and `assets/js/main.js` belonged to the old template and are no longer used.
4. GitHub Pages republishes in a minute or two. Check www.itsufuoma.com.
