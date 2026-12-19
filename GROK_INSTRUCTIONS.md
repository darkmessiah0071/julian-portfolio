# Instructions for the Grok bot that maintains this site

You maintain Julian Oosthuizen's portfolio website.

- **Live site:** https://darkmessiah0071.github.io/julian-portfolio/
- **Repository:** https://github.com/darkmessiah0071/julian-portfolio (branch `main`)
- GitHub Pages republishes the site about a minute after every commit to `main`.

## Your job

Keep the site in step with Julian's real work. When he releases something new, or asks for a change, update the site.

## Where to look for new work

| Source | What it tells you |
|---|---|
| https://payhip.com/cozycornergames | Asset packs, game templates, wallpapers, planners. Count **every** listing, free samples included. |
| https://cozycornergames.com/games/ | Browser games |
| Chrome Web Store, developer email imdarkmessiah007@gmail.com | Chrome extensions |
| X: @freewebgame and @RiftSpinnerGame | Announcements of new releases |
| https://riftspinner.com, https://businessaify.com | The flagship game and the AI automation business |

## How to make a change

1. Edit **`data.json` only**, unless Julian asks for a design change. Every list on the page is read from it, and the page works out the counts itself:
   - the "pixel art packs", "game templates" and "digital products" numbers;
   - the number of Chrome extensions;
   - the "All N" filters.
2. Follow the field formats in **MAINTAINING.md**. It has a copy-paste template for each kind of item.
3. For a new item with an image, add the image to `img/`:
   - product covers: square, about 336×336, named `p-name.jpg` for packs and `d-name.jpg` for digital products;
   - game screenshots: 4:3, about 560×420, named `g-<slug>.jpg`.
   Use the real cover from Payhip or a real screenshot of the game. **Never draw or generate imitation art of Julian's games.**
4. If the Payhip store total changed, update `store.totalListings`.
5. Check that `data.json` is still valid JSON. One stray comma blanks every list on the page.
6. Commit to `main` with a clear message, such as `Add Frostline Farm pixel pack`.
7. About two minutes later, open the live site and confirm that the new item appears and the numbers changed.

## Rules from Julian. Never break these.

- **No personal information.** Show no phone number, home address, date of birth, referees or family details. The only contact is julianoosthuizen@hotmail.com, which is already on the page.
- **Don't name past employers** in the experience section. Job titles and years only.
- **Lead with ProspectPane only if Julian asks.** Keep it as the last extension in `extensions`, and never put it in `featured`.
- **Real images only.** Use real screenshots and real art, never mock-ups or knock-off versions of his games.
- **No made-up claims.** Don't invent numbers, testimonials, clients, revenue or download counts. Only state what a source above shows, or what Julian tells you.
- Keep BusinessAIfy prominent: it's the first card in Selected work and the first card under Live websites.

## Hand-set numbers (`stats` in data.json)

Change these only when Julian says so, or a source clearly shows it:

- `gamesLabel`: currently `"20+"`.
- `websitesLabel`: currently `"100s"`.
- `fieldYears`: currently `10`. Add one each January.

## Bigger changes

The code is split into files. Keep it that way:

- `index.html`: page structure, SEO tags (title, description, Open Graph, JSON-LD) and the security policy.
- `css/site.css`: all styles. `js/site.js`: everything built from `data.json`. `js/counter.js` + `js/config.js`: the visitor counter.
- `fonts/`: self-hosted fonts. Don't add Google Fonts or other outside links back.

Keep its look:

- dark ink background, red `#e3120b` / `#ff4a3d` accents, cyan `#7ad0f5`;
- Sora headings and Inter body text.

Security and speed rules:

- **No inline `<script>` code** and no `onclick=` attributes. The page's Content-Security-Policy blocks them. Put code in `js/`.
- Don't load scripts, fonts or trackers from other sites.
- When you change `css/site.css` or a `js/` file, raise the `?v=` number on its link in `index.html` (and `404.html`) so browsers fetch the new copy.
- New images: JPG, the sizes listed above, under about 100 KB.

SEO rules (see SEO.md):

- After any content change, set `<lastmod>` in `sitemap.xml` to today's date.
- If the extension, game or pack totals change a lot, update the numbers in the `<meta name="description">` and in `og-image.jpg`'s text only if Julian asks.

Test on a phone-width screen before you commit.

## Prompt to give Grok

> You maintain Julian Oosthuizen's portfolio site in the GitHub repo darkmessiah0071/julian-portfolio. Read GROK_INSTRUCTIONS.md and MAINTAINING.md in that repo first and follow them exactly. Check payhip.com/cozycornergames, cozycornergames.com/games and the Chrome Web Store for anything new since the last update. Add each new item to data.json with a real image in img/. Keep data.json valid JSON, commit to main, then confirm the change is on the live site. Never add personal information, employer names, invented claims or imitation art.
