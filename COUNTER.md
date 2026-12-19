# Visitor counter

The footer of every page shows **total visits** and **unique visitors**. GitHub Pages can't run server code, so the numbers are kept by a tiny PHP API that runs on your IONOS hosting (the same kind of hosting as businessaify.com).

- Cookie-free. A unique visitor is a salted one-way hash of IP + browser, so raw IP addresses are never stored.
- Bots and crawlers are not counted, and one visitor can't inflate the numbers (rate limited).
- Only this portfolio's address may call the API (origin check).
- If the API is down or not set up, the counter simply hides. Nothing else on the page breaks.

## Turn it on

1. Upload the `api` folder (it is kept next to this site in `Documents\Diane\Websites\julian-portfolio\api`, not in this repo) to your IONOS web space, for example as `businessaify.com/jo-api/`. Include the hidden `.htaccess` files.
2. Make sure `api/private/data` is writable by PHP (IONOS default is normally fine; else set 755).
3. Open `js/config.js` in this repo and set:
   `window.JO_API = 'https://businessaify.com/jo-api';`
4. Commit. Within a minute the counter appears in the footer.

If you later give the portfolio its own domain, add it to `allowed_origins` in `api/private/config.php`.
