# Maintaining the Julian Oosthuizen portfolio site

All lists and numbers on the site come from **`data.json`**. To update the site, edit that file only. `js/site.js` does the layout and works the counts out for itself, so you never edit numbers in the HTML.

## Counts that update themselves

| Number on the page | Worked out from |
|---|---|
| Chrome extensions (hero) | items in `extensions`, plus names in `alsoBuiltExtensions` |
| Pixel art packs | `products` where `kind` is `"pack"` |
| Game templates | `products` where `kind` is `"template"` |
| Digital products | `products` where `kind` is `"digital"` |
| "All N" filter on extensions | items in `extensions` |

## Numbers you set by hand

- `stats.gamesLabel`: the text for the games count, such as `"20+"`.
- `stats.websitesLabel`: such as `"100s"`.
- `stats.fieldYears`: years of field engineering.
- `store.totalListings`: every listing on the Payhip store, free samples included.

## How to add things

**A new asset pack or digital product**: add it to `products`:
```json
{ "kind": "pack", "name": "Pack name", "desc": "One short line", "image": "p-packname", "payhipId": "AbC12" }
```
- `kind` is `"pack"`, `"template"` or `"digital"`.
- `payhipId` is the code at the end of the product URL: `payhip.com/b/AbC12`.
- Put a square cover image at `img/p-packname.jpg`, about 336×336 px. `image` is that file name without the folder or `.jpg`.
- Raise `store.totalListings` by one, or by two if the product also has a free sample listing.

**A new Chrome extension**: add it to `extensions`:
```json
{ "name": "Name", "desc": "One short line", "category": "ai", "storeUrl": "https://chromewebstore.google.com/detail/..." }
```
- `category` is `ai`, `life`, `game` or `career`.
- Keep ProspectPane as the **last** item. The owner does not want it featured.
- If an extension in `alsoBuiltExtensions` gets published, move it into `extensions` and delete its name from `alsoBuiltExtensions`.

**A new game**: add it to `games`:
```json
{ "slug": "game-slug", "name": "Name", "desc": "One short line", "genre": "action", "comingSoon": false }
```
- `genre` is `action`, `rogue`, `strategy` or `idle`.
- The card links to `cozycornergames.com/games/<slug>/`.
- Add a 4:3 screenshot at `img/g-<slug>.jpg`, about 560×420 px.

**A new website**: add it to `websites` with `domain`, `desc` and `image`, the name of a 4:3 screenshot in `img/`. The first website shows as a large card.

**Skills**: edit `skills`. Each group has `group`, `color` and `items`.

**Featured work**: edit `featured`. `thumb` names a built-in drawing (`craft`, `cable`, `flash`, `tarot`, `resume`) or `rift`, which uses `img/rs-banner.jpg`.

## Rules from the owner

- Use real screenshots and real art only. Never use imitation or mock-up images of the owner's games.
- No personal details: no phone number, home address or referees. The only contact shown is the email address already on the page.
- Do not name past employers in the experience section.
- Check that `data.json` is still valid JSON after every edit. One stray comma blanks every list on the page.
