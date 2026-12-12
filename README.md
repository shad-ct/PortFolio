# Shad C T — Portfolio

A minimal, dark, single-column portfolio. Plain **HTML + CSS + a little JavaScript**.
No React, no npm, no build step. Open the file and it works.

```
shad-portfolio/
├── index.html        ← home page (intro, work timeline, projects, education, links)
├── projects.html     ← "All projects" page
├── style.css         ← all styling (colors are at the top)
├── script.js         ← clock, fade-in, cursor dot, hover preview, Google Analytics ID
├── robots.txt        ← tells search engines they can crawl the site
├── sitemap.xml       ← list of pages for Google
└── assets/
    ├── profile.jpg, favicon.png, apple-touch-icon.png
    ├── og-image.png  ← image shown when your link is shared
    ├── logos/        ← altezzai, tinkerhub, devdopz
    └── projects/     ← screenshots shown on hover
```

## Run it

**Option 1: just open it**
Double-click `index.html`. That's it.

**Option 2: local server (behaves exactly like the live site)**

```bash
cd shad-portfolio

# with Python
python -m http.server 5500
# then open http://localhost:5500

# or with Node
npx serve .
```

In VS Code you can also install the **Live Server** extension, right-click `index.html` and choose **Open with Live Server**.

## Edit it

- **Work & Education timelines:** each entry in `index.html` is an `<li class="tl-item">`. Add the class `now`
  (`<li class="tl-item now">`) to get the filled, pulsing dot and the "now" badge for a current role.

- **Text / jobs / projects:** edit `index.html` and `projects.html` directly. Every row looks like this:

  ```html
  <a class="row" href="https://link" target="_blank" rel="noopener" data-img="assets/projects/name.jpg">
    <span class="row-main"><span class="title">Name</span><span class="sub">short description</span></span>
    <span class="meta">Right side text</span>
  </a>
  ```
  `data-img` is optional. With it, the screenshot floats next to the cursor when someone hovers the row.
- **New project image:** drop a ~640px wide `.jpg` into `assets/projects/` and point `data-img` at it.
- **Colors / width / font size:** change the variables at the top of `style.css`.
- **Clock timezone:** change `timeZone: 'Asia/Kolkata'` in `script.js` and the text in the footer.

## SEO and Google

Already set up on both pages: title, description, canonical URL, link previews (Open Graph / X),
structured data (schema.org `Person` on home, project list on projects page), `robots.txt` and `sitemap.xml`.

**The site address is `https://shad-ct.netlify.app`.** If you deploy to a different domain, use find & replace
in `index.html`, `projects.html`, `robots.txt` and `sitemap.xml`.

**Google Search Console (get your site on Google)**
1. Go to https://search.google.com/search-console → Add property → URL prefix → your site URL.
2. Choose **HTML tag**. Copy only the code inside `content="..."`.
3. In `index.html`, find `PASTE_YOUR_GOOGLE_CODE_HERE`, paste your code there and remove the
   `<!--` and `-->` around that line. Deploy, then press **Verify**.
4. In Search Console → Sitemaps, submit `sitemap.xml`.

(Google also offers "HTML file" verification: just drop the `googleXXXX.html` file they give you into this folder.)

**Bing:** same idea, paste into `PASTE_YOUR_BING_CODE_HERE`.

**Google Analytics (optional):** open `script.js` and put your GA4 ID in `const GA_ID = '';`
(e.g. `'G-ABC123XYZ'`). It turns on for every page. Leave it empty to load nothing.

**Test it:** https://search.google.com/test/rich-results (structured data) and
https://www.opengraph.xyz (link preview image).

When you add projects or change content, update `<lastmod>` in `sitemap.xml`.

## Deploy (free)

**Netlify (your current host)**
1. Go to https://app.netlify.com/drop
2. Drag the `shad-portfolio` folder onto the page. Done.
   To replace `shad-ct.netlify.app`, open that site in Netlify → **Deploys** → drag the folder there.

**GitHub Pages**
1. Push this folder to a repo (e.g. `shad-ct.github.io`)
2. Repo → Settings → Pages → Deploy from branch → `main` / root.

## Notes

- The IOTRICS logo couldn't be downloaded, so a small "I" badge is shown instead. Add
  `assets/logos/iotrics.png` and swap `<span class="logo-letter">I</span>` in `index.html` for
  `<img class="logo" src="assets/logos/iotrics.png" alt="" />`.
- Double-check these project links before publishing, they didn't look like live URLs:
  `icard-system.edu`, `aurora-journal.app`, `sagavazhvu.com`.
