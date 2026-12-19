# Sown Interactive website

A static single-page site for GitHub Pages. No build step, no installs.

## Where to change things

| I want to change...                          | Edit this file                          |
|----------------------------------------------|-----------------------------------------|
| Projects, photos, screenshots, trailers, links | `content/projects.js`                  |
| Headline, About text, Our story, contact text | `index.html` (plain text, easy to find) |
| Colours                                       | top of `css/style.css` (the `:root` block) |
| Email address                                 | `index.html` (search for `sowninteractive@gmail.com`) |

## Adding a project
Open `content/projects.js`. Copy one project block (from `{` to `}`), paste it after a
comma inside the group you want (Games, Software, Websites, Videos), and edit the text.
The page rebuilds itself from that file. There is a longer guide at the top of the file.

## Adding photos
1. Put the image in `images/projects/`. Landscape 16:10 (about 1600 x 1000 px) looks best.
2. In `content/projects.js`, set `"image": "images/projects/your-file.jpg"` (the card picture) and `"imageAlt"` (a short description for screen readers).
3. Add detail-window screenshots: `"screenshots": ["images/projects/shot-1.jpg", "images/projects/shot-2.jpg"]`
4. Optional trailer: `"video": "YOUTUBE_VIDEO_ID"` (the part after `v=` in the YouTube link).
5. Leave `"image": ""` to keep the plant placeholder.
6. Originals and source captures are kept in `images/projects/source/`; the site uses the optimized WebP covers beside them.
Keep photos under about 300 KB (JPG or WebP) so the page stays fast.

## Replacing the social preview image
Replace `images/og-image.png` (1200 x 630). Then, once the site address is final, make the
`og:image` line in `index.html` a full URL, e.g. `https://yourname.github.io/repo/images/og-image.png`.

## Other
- `images/sown-logo.png` is the logo shown in the hero; `images/favicon.png` is the tab icon.
- `404.html` is the "page not found" page.

## Publish
Repo Settings > Pages > deploy from the `main` branch, root folder.

## Getting found on Google (SEO)
1. **Site address:** already set to `https://sowninteractive.github.io` in `index.html`,
   `robots.txt` and `sitemap.xml`. If the address ever changes (for example a custom domain),
   find and replace it in those three files.
2. **Add the site to Google Search Console** (search.google.com/search-console): choose "URL prefix",
   enter your address, then verify once the site is pushed. Both the HTML tag in `index.html`
   and the verification file `googlec0d1e59d4a6331b4.html` in the site root are already in place,
   so you can use either the "HTML tag" or "HTML file" method.
3. **Submit the sitemap:** in Search Console open Sitemaps, enter `sitemap.xml`, Submit.
4. **Request indexing** for your home page using the URL Inspection box at the top.
5. Be patient. Indexing can take days to a few weeks.
Note: your repo must be named exactly `sowninteractive.github.io` so the site publishes at the root
of the domain. That is what lets `robots.txt` and `sitemap.xml` work.
Update `lastmod` in `sitemap.xml` when you make big changes.

### SEO already in place
- Descriptive title and meta description, canonical URL, Open Graph and Twitter cards.
- JSON-LD structured data for the Organization, WebSite, WebPage and all 8 projects.
- A `<noscript>` project list so search engines that do not run JavaScript still see every project and link.
- `sitemap.xml` includes the page and its 8 project cover images; submit it in Search Console.
- `404.html` and the old `sown-preview.html` are marked `noindex` so they cannot compete with the home page.
- After deploying, request indexing for `https://sowninteractive.github.io/` in Search Console.

## Before launch checklist
- Confirm the repo is named `sowninteractive.github.io` and Pages is turned on (Settings > Pages).
- Replace the `"#"` YouTube and Discord placeholders in `index.html`'s contact
  section with real addresses (the GitHub and itch.io links are already live).
- Optional: host the two Google Fonts yourself for speed.
