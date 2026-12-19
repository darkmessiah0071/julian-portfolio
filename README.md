# Julian Oosthuizen portfolio

The source of Julian Oosthuizen's portfolio website, served by GitHub Pages at https://darkmessiah0071.github.io/julian-portfolio/.

- **To update the content**, edit `data.json`. Every list and count on the page comes from it.
- **Bots and maintainers: read [GROK_INSTRUCTIONS.md](GROK_INSTRUCTIONS.md) first**, then [MAINTAINING.md](MAINTAINING.md) before you make changes. They explain each field and the owner's rules.
- [SEO.md](SEO.md) covers Google indexing, and [COUNTER.md](COUNTER.md) covers the visitor counter.

## Files

| Path | What it is |
|---|---|
| `index.html` | Page structure, SEO tags, structured data and security policy |
| `css/site.css` | All styles |
| `js/site.js` | Builds every section from `data.json` (and escapes it) |
| `js/counter.js`, `js/config.js` | Visitor and unique visitor counter (needs the counter API, see COUNTER.md) |
| `data.json` | All content |
| `img/` | Real screenshots and artwork |
| `fonts/` | Self-hosted Inter and Sora (SIL Open Font Licence, see `fonts/OFL-*.txt`) |
| `icons/`, `favicon.ico`, `og-image.jpg`, `site.webmanifest` | Icons and the social share image |
| `robots.txt`, `sitemap.xml`, `404.html` | Search engines and the not-found page |
