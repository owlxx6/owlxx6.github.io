# Project handbook

Everything needed to pick this site up on any computer: setup, daily routine, how the code
works, how to change content, how to deploy, and the rules the site follows.
For a short overview, see [README.md](README.md).

- Live site: https://owlxx6.github.io
- Repository: https://github.com/owlxx6/owlxx6.github.io (public, branch `main`)
- Hosting: GitHub Pages, "Deploy from a branch", `main`, folder `/ (root)`
- Purpose: portfolio for the final-year internship search (from April 2027), read by
  recruiters and engineering leads.

---

## 1. Working from two laptops

GitHub is the single source of truth. Each laptop holds a clone; you move work between them
with `git push` and `git pull`. Nothing else needs to be copied.

### One-time setup on a new laptop

All commands run in a terminal (Terminal app on macOS).

1. Install Git. On macOS, this installs Git and Python 3 together:

   ```bash
   xcode-select --install
   ```

2. Set your identity. Use the GitHub "noreply" address so your personal email never appears
   in public commits (GitHub > Settings > Emails shows it):

   ```bash
   git config --global user.name "owlxx6"
   ```

   ```bash
   git config --global user.email "170201820+owlxx6@users.noreply.github.com"
   ```

3. Sign in to GitHub so you can push. With the GitHub CLI (`brew install gh`):

   ```bash
   gh auth login
   ```

   Choose GitHub.com, HTTPS, and "Login with a web browser". Without the CLI, Git asks for a
   username and a personal access token on the first push.

4. Clone the site where you keep projects:

   ```bash
   git clone https://github.com/owlxx6/owlxx6.github.io.git ~/Documents/portfolio
   ```

5. Check it runs (section 3).

### Daily routine

Start of a session, from the project folder:

```bash
git pull --rebase
```

End of a session:

```bash
git add -A
```

```bash
git commit -m "Describe the change in one line"
```

```bash
git push
```

Golden rule: **pull before you start, push before you switch laptops.** Work left unpushed on
one laptop is invisible on the other, and editing the same lines on both creates a conflict.

### If something goes wrong

- **Push rejected ("fetch first" / "non-fast-forward")**: the other laptop pushed first.
  Run `git pull --rebase`, then `git push`.
- **Conflict during the pull**: Git lists the conflicting files. Open each one, keep the right
  version between the `<<<<<<<`, `=======` and `>>>>>>>` markers, delete the markers, then run
  `git add <file>` and `git rebase --continue`. To give up and return to the state before the
  pull: `git rebase --abort`.
- **Forgot to pull and already committed**: `git pull --rebase` still works; it replays your
  commits on top of the other laptop's.
- **See what changed on the other laptop**: `git log --oneline -10`.

### Working without publishing

Every push to `main` goes live within about a minute. For a larger change you want to keep
private until it is ready, work on a branch: Pages only builds `main`.

```bash
git switch -c draft-french-version
```

Push it with `git push -u origin draft-french-version`, continue it on the other laptop with
`git switch draft-french-version`, and when it is ready:

```bash
git switch main && git pull --rebase && git merge draft-french-version && git push
```

---

## 2. What the site is

A one-page application in plain HTML, CSS and JavaScript (ES modules). No framework, no build
step, no dependencies to install. The layout follows a dark "AI engineer portfolio" style:
a pill-shaped navigation, a large two-line headline, a bento grid of projects, case-study
pages, and a stack page with an `experience.log` timeline.

Four views, all generated from `js/data.js`:

| Route | View | What it shows |
|---|---|---|
| `#/` | Index | Availability badge, headline, intro, CTA buttons, 4 stats (count-up), contact strip |
| `#/work` | Work | Bento grid of the 6 featured projects, then a "More projects" list |
| `#/work/<id>` | Case study | Visual, intro, problem, solution, findings, sticky aside (repo, stack, metrics), previous/next |
| `#/stack` | Stack | Tools in 6 groups with usage bars, experience timeline, education, certifications, languages |

Any other hash shows a "not found" view with a link back to the index.

Content comes from the master CV and the public READMEs of the GitHub repositories. When a
fact changes in the CV, update `js/data.js` the same day so both say the same thing.

---

## 3. Run it locally

From the project folder:

```bash
python3 -m http.server 4173
```

Open http://localhost:4173 and stop the server with Ctrl+C. Opening `index.html` by
double-click does not work: browsers block ES modules on `file://`.

Before pushing, check:

- the four views and one case study, in dark and light themes (button at the right of the nav);
- a narrow window (about 375 px wide): no horizontal scrolling;
- the browser console (Cmd+Option+J in Chrome): no red errors.

---

## 4. Files

```
index.html          page shell: meta and link-preview tags, nav, empty <main>, footer
css/styles.css      all styles: tokens, both themes, components, breakpoints
js/data.js          ALL CONTENT (the only file to edit for text, numbers, projects)
js/app.js           views, hash router, theme toggle, footer, counters
js/visuals.js       line illustrations for the featured projects (inline SVG)
js/background.js    animated node network behind the page (canvas)
js/icons.js         brand icons (simple-icons v16.38.1, CC0), generated, do not hand-format
assets/favicon.svg  tab icon
assets/og.png       1200x630 image shown when the link is shared (LinkedIn, Slack…)
.nojekyll           tells GitHub Pages to serve files as they are
README.md           short overview
PROJECT.md          this handbook
```

---

## 5. How the code works

### Rendering and routing (`js/app.js`)

- `parseRoute()` reads `location.hash` and returns `{ name, id }`.
- `render()` picks the view function, writes its HTML into `<main id="view">`, sets
  `document.title`, marks the active nav link with `aria-current="page"`, scrolls to the top
  and moves keyboard focus to the view's `<h1>` (the element with `data-focus`).
- Each view function (`renderIndex`, `renderWork`, `renderProject`, `renderStack`,
  `renderNotFound`) returns `{ title, html, after }`. `after(view)` runs once the HTML is in
  the page (used for the count-up animation).
- Every value taken from `data.js` goes through `escapeHtml()` before it is inserted.
- The router listens to `hashchange`, so links are plain `<a href="#/work">`.

### Stack bars

There are no self-rated percentages. `builds` in `data.js` lists, for each internship and
project, the tools it used. A tool's bar shows how many builds used it, scaled against the
most-used tool of its group; the number on the right is that count.

### Icons

`tools` maps an id to `[display name, simple-icons slug, optional monogram]`.

- With a slug present in `js/icons.js`, the brand logo is drawn in its brand colour. Colours
  too dark to read on the dark theme fall back to the text colour (`isDarkColor`).
- With `null` as slug, or a slug missing from `icons.js`, a two-letter monogram is shown
  (the third value, or the first two letters of the name).

### Theme

`data-theme="dark"` or `"light"` on `<html>`. The choice is saved in `localStorage` under the
key `theme`. A small inline script in `index.html` applies it before the first paint, so the
page never flashes the wrong theme. Every access to storage is wrapped in `try/catch`.

### Background (`js/background.js`)

Drifting nodes joined by lines when closer than 130 px. It pauses when the tab is hidden,
draws a single still frame when the visitor asks for reduced motion, and reads its colour
from the `--particle` token so it follows the theme.

### Accessibility built in

Skip link, focus moved to the heading on each route change, `aria-current` on the nav,
visible keyboard focus, `aria-hidden` on decorative layers, and `prefers-reduced-motion`
removes animations and delays.

### Email address

The address is stored as `emailParts` and joined in the browser, so it never appears whole
in the page source (fewer spam scrapers). Keep it that way.

---

## 6. Design system

Fonts: **Inter** 300 to 600 for text, **JetBrains Mono** 400/500 for labels and numbers
(Google Fonts, loaded in `index.html`).

Colour tokens (defined on `:root` in `css/styles.css`, light values under
`:root[data-theme='light']`):

| Token | Dark | Light | Used for |
|---|---|---|---|
| `--bg` | `#06060a` | `#f7f7f8` | page background |
| `--text` | `#f4f4f5` | `#09090b` | main text |
| `--text-2` | `#a1a1aa` | `#52525b` | secondary text |
| `--text-3` | `#7d7d88` | `#6b6b74` | labels, meta |
| `--accent` | `#818cf8` | `#4f46e5` | links, highlights, keyboard focus ring |
| `--line` | white 8% | black 8% | borders |

Each featured project also has its own `tint` colour (set in `data.js`) used by its card and
case study.

Layout: content width 1000 px (`--container`), card radius 20 px, panel radius 14 px.
The bento grid has 6 columns: the first project spans 4x2, then two small cards (2 columns),
then medium cards (2 columns, three per row). Projects beyond the sixth are medium.

Breakpoints: 900 px (case study in one column, aside no longer sticky), 760 px (bento and
stats in 2 columns, stack groups and archive rows stacked), 560 px (phone: everything in one
column, 16 px side margins, brand text hidden in the nav).

---

## 7. Changing content (recipes)

All in `js/data.js`. Save, refresh the browser, check, then commit and push.

**Headline, intro, availability, location, links**: edit `profile`. `intro` is a list of
segments; a segment with `strong: true` renders brighter.

**Numbers on the home page**: edit `stats` (`value` must be a number for the count-up).

**New featured project**: add an object to `projects`. Order matters: the first one gets the
large tile. Fields:

| Field | Content |
|---|---|
| `id` | short slug, becomes the URL `#/work/<id>` |
| `title`, `short` | card title and one-sentence summary |
| `tags` | 2 or 3 chips on the card |
| `tint` | hex colour for the card and the case study |
| `visual` | one of `rag`, `lakehouse`, `mlops`, `osint`, `kits`, `clipper` (see below to add one) |
| `intro`, `problem`, `solution` | case-study paragraphs |
| `findingsTitle`, `findings` | heading and numbered list (optional) |
| `metricsTitle`, `metrics` | heading and `[label, value]` pairs for the aside |
| `stack` | technology chips in the aside |
| `repo` or `repoNote` | GitHub link, or a short note when the code is not public |

**Smaller project**: add `{ title, text, stack, repo? }` to `archive`.

**New tool on the stack page**:

1. Add it to `tools`: `mytool: ['My Tool', 'simpleiconsslug']`, or
   `mytool: ['My Tool', null, 'MT']` for a monogram.
2. Put its id in one of the `stackGroups`.
3. Add the id to every entry of `builds` that used it (add a new build entry for a new
   project or internship). The counts and bars update on their own.

**Brand icon for a new slug**: `icons.js` only contains the logos in use. Find the slug on
https://simpleicons.org, then open
`https://cdn.jsdelivr.net/npm/simple-icons@16.38.1/icons/<slug>.svg`, copy the value of the
`d` attribute, and add `"<slug>":{"hex":"#RRGGBB","d":"<path>"}` inside the `brandIcons`
object (the hex is shown on simpleicons.org). Without it, the monogram appears, which is fine.

**New illustration**: add a function to `visuals` in `js/visuals.js`. It receives the tint
colour and returns an `svg(viewBox, content)` built from strokes, like the existing ones.

**Experience, education, certifications, languages**: edit the matching lists.
`caseStudy: '<project id>'` on an experience entry adds a link to that case study.

---

## 8. Deploy

Deploying is pushing to `main`. GitHub Pages rebuilds in about a minute. Follow it in the
repository's **Actions** tab ("pages build and deployment"), or from a terminal:

```bash
gh api repos/owlxx6/owlxx6.github.io/pages/builds/latest --jq .status
```

`built` means the new version is live. If the browser still shows the old one, force a
refresh with Cmd+Shift+R.

**Undo a bad deploy**: find the commit with `git log --oneline`, then:

```bash
git revert <commit-hash> && git push
```

This publishes a new commit that cancels the bad one, without rewriting history.

**Moving to another host** (Netlify, Cloudflare Pages, Vercel): no build command, output
directory `/`. Then update `og:url`, `og:image` and `canonical` in `index.html` to the new
domain.

---

## 9. Link-preview image (`assets/og.png`)

Regenerate it after changing the headline. `?og` in the URL hides the nav, buttons, stats and
footer to leave a clean hero.

1. Start the local server (section 3) in one terminal.
2. In a second terminal, from the project folder (macOS with Google Chrome installed):

   ```bash
   "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome" --headless=new --disable-gpu --hide-scrollbars --force-prefers-reduced-motion --window-size=1200,717 --force-device-scale-factor=1 --timeout=5000 --user-data-dir="$(mktemp -d)" --screenshot="$PWD/og-raw.png" "http://127.0.0.1:4173/?og#/"
   ```

   Headless Chrome may not exit on its own: once `og-raw.png` exists, stop it with Ctrl+C.
   The window is 717 px high because headless Chrome loses 87 px of viewport.

3. Crop to 1200x630 into the assets folder, then delete `og-raw.png`:

   ```bash
   sips --cropOffset 0 0 -c 630 1200 og-raw.png --out assets/og.png
   ```

LinkedIn caches previews: after a change, refresh it with the LinkedIn Post Inspector
(https://www.linkedin.com/post-inspector/).

---

## 10. Rules

- **Facts only.** Every number and claim must be traceable to the CV or to a repository.
  Measurements are reported as measured, including the unflattering ones.
- **No phone number** anywhere on the site. The email stays split in `emailParts`.
- **Never link company or private code.** The banking lakehouse was built for an employer: no
  repository link, only `repoNote`. The OSINT repository is private and stays unlinked.
- **No secrets** (API keys, tokens, `.env` files) in this repository. It is public.
- **Only site files are committed.** Keep editor or tool configuration out of the repository:
  list such folders in `.git/info/exclude` on each laptop (local, never pushed), not in
  `.gitignore`.
- **English** for all site content. A French version would be a separate project (branch first).
- **Keep the style**: plain JavaScript, no framework, no build step, no new dependencies unless
  there is a clear need.
