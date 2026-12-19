# SEO and Google indexing

## Already built in

- Descriptive title, meta description, canonical URL and `robots` meta on the page.
- Open Graph and Twitter/X cards with a 1200×630 share image (`og-image.jpg`).
- JSON-LD structured data: ProfilePage, Person (with links to GitHub, X, Payhip, BusinessAIfy, Riftspinner and Cozy Corner Games), WebSite and VideoGame (Riftspinner).
- `sitemap.xml` with image entries, `robots.txt`, a `noindex` 404 page, `lang="en-GB"`.
- Semantic landmarks (`main`, `nav`, `header`, `footer`), a skip link, alt text on every image.
- Speed: self-hosted fonts (about 73 KB), lazy-loaded images with fixed sizes, no outside requests, deferred scripts.

## Steps only Julian can do (about 10 minutes)

1. Open https://search.google.com/search-console and choose **Add property → URL prefix**: `https://darkmessiah0071.github.io/julian-portfolio/`.
2. Pick **HTML tag** verification. Copy the `<meta name="google-site-verification" ...>` tag and paste it into `index.html` on the line under the "Google Search Console" comment. Commit, wait a minute, then press **Verify**.
3. In Search Console go to **Sitemaps** and submit `https://darkmessiah0071.github.io/julian-portfolio/sitemap.xml`.
4. Use **URL inspection** on the home page and press **Request indexing**.
5. Optional: at https://www.bing.com/webmasters choose **Import from Google Search Console** (covers Bing, DuckDuckGo, Yahoo and Copilot).
6. Link the site from your X bios (@RiftSpinnerGame, @freewebgame), GitHub profile, Payhip store and businessaify.com. Links from your own profiles help Google find and trust it.

## Biggest further boost: your own domain

On a `github.io/julian-portfolio` address, search engines only read `robots.txt` at `darkmessiah0071.github.io/robots.txt`, not this one, and the name doesn't appear in the domain. A domain such as **julianoosthuizen.com** fixes both. If you buy one:

1. Add a file `CNAME` containing the domain, and set it under repo **Settings → Pages → Custom domain** (tick Enforce HTTPS).
2. Replace `https://darkmessiah0071.github.io/julian-portfolio/` with the new address in `index.html`, `sitemap.xml` and `robots.txt`, and change `<base href>` in `404.html` to `/`.
3. Add the domain to `allowed_origins` in the counter API config.
