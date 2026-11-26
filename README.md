# Taha Yassine Habbou — portfolio

Personal portfolio: AI & data engineering projects, stack and experience. Live at https://owlxx6.github.io
Static site in plain HTML, CSS and JavaScript. No build step, no dependencies.

Setting up on another computer, daily routine, how the code works and how to change it:
see [PROJECT.md](PROJECT.md).

## Structure

```
index.html          page shell (nav, footer, meta tags)
css/styles.css      all styles, dark and light themes
js/data.js          ALL CONTENT: profile, stats, projects, stack, experience
js/app.js           views and hash routing (#/, #/work, #/work/<id>, #/stack)
js/visuals.js       line illustrations for the featured projects
js/background.js    animated node background
js/icons.js         brand icons (simple-icons, CC0)
assets/favicon.svg
```

To change text, projects or numbers, edit `js/data.js` only.

- New featured project: add an object to `projects` and give it a `visual`
  (one of `rag`, `lakehouse`, `mlops`, `osint`, `kits`, `clipper`, or add one in `js/visuals.js`).
- Smaller project: add a line to `archive`.
- Stack counts come from `builds`: list the tools each internship or project used.

## Run locally

In a terminal, from this folder:

```bash
python3 -m http.server 4173
```

Then open http://localhost:4173. Opening `index.html` directly from the disk does not work,
because browsers block ES modules on `file://`.

## Deploy

Any static host works. Upload the whole folder; there is nothing to build.

**GitHub Pages** (free, URL `https://owlxx6.github.io`): create a public repository named
`owlxx6.github.io`, push this folder to `main`, then in the repository go to
Settings > Pages > Source: "Deploy from a branch", branch `main`, folder `/ (root)`.

**Netlify or Cloudflare Pages**: create a new site from the repository (or drag and drop the
folder in Netlify), leave the build command empty and set the output directory to `/`.

**Vercel**: import the repository, framework preset "Other", no build command.

## Link previews (LinkedIn, Slack…)

`assets/og.png` (1200×630) is a capture of the hero, referenced by absolute URL in the
`og:image` tag of `index.html`. If the site moves to another domain, update `og:url`,
`og:image` and `canonical` there.

To regenerate the image after changing the headline, serve the site locally and capture
`http://127.0.0.1:4173/?og` at 1200×630 (the `?og` mode hides the nav, buttons and stats).
