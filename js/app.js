import {
  profile, stats, projects, archive, builds, tools, stackGroups,
  experience, education, certifications, languages,
} from './data.js';
import { brandIcons } from './icons.js';
import { visuals } from './visuals.js';
import { startBackground } from './background.js';

// ---------- Helpers ----------

const escapeHtml = (value) => String(value)
  .replaceAll('&', '&amp;').replaceAll('<', '&lt;').replaceAll('>', '&gt;')
  .replaceAll('"', '&quot;').replaceAll("'", '&#39;');

const lucide = (paths, className = 'icon') =>
  `<svg class="${className}" viewBox="0 0 24 24" aria-hidden="true">${paths}</svg>`;

const ui = {
  arrowRight: lucide('<path d="M5 12h14"/><path d="m12 5 7 7-7 7"/>'),
  arrowLeft: lucide('<path d="m12 19-7-7 7-7"/><path d="M19 12H5"/>'),
  arrowUpRight: lucide('<path d="M7 7h10v10"/><path d="M7 17 17 7"/>'),
  github: lucide('<path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4"/><path d="M9 18c-4.51 2-5-2-7-2"/>'),
  linkedin: lucide('<path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"/><rect width="4" height="12" x="2" y="9"/><circle cx="4" cy="4" r="2"/>'),
  mail: lucide('<rect width="20" height="16" x="2" y="4" rx="2"/><path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7"/>'),
  lock: lucide('<rect width="18" height="11" x="3" y="11" rx="2" ry="2"/><path d="M7 11V7a5 5 0 0 1 10 0v4"/>'),
  sun: lucide('<circle cx="12" cy="12" r="4"/><path d="M12 2v2"/><path d="M12 20v2"/><path d="m4.93 4.93 1.41 1.41"/><path d="m17.66 17.66 1.41 1.41"/><path d="M2 12h2"/><path d="M20 12h2"/><path d="m6.34 17.66-1.41 1.41"/><path d="m19.07 4.93-1.41 1.41"/>'),
  moon: lucide('<path d="M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z"/>'),
};

const email = profile.emailParts.join('@');
const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');

// Brand colours that are too dark to read on the dark theme fall back to the text colour.
const isDarkColor = (hex) => {
  const value = parseInt(hex.slice(1), 16);
  const [r, g, b] = [(value >> 16) & 255, (value >> 8) & 255, value & 255].map((c) => {
    const channel = c / 255;
    return channel <= 0.03928 ? channel / 12.92 : ((channel + 0.055) / 1.055) ** 2.4;
  });
  return 0.2126 * r + 0.7152 * g + 0.0722 * b < 0.06;
};

const toolIcon = (toolId) => {
  const [name, slug, monogram] = tools[toolId];
  const icon = slug && brandIcons[slug];
  if (!icon) {
    const letters = monogram ?? name.replace(/[^A-Za-z0-9+]/g, '').slice(0, 2).toUpperCase();
    return `<span class="monogram" aria-hidden="true">${escapeHtml(letters)}</span>`;
  }
  const fill = isDarkColor(icon.hex) ? 'currentColor' : icon.hex;
  return `<svg viewBox="0 0 24 24" aria-hidden="true"><path fill="${fill}" d="${icon.d}"/></svg>`;
};

// How many builds (internships + projects) used each tool.
const usageCounts = Object.values(builds).reduce((counts, used) => {
  for (const toolId of used) counts[toolId] = (counts[toolId] ?? 0) + 1;
  return counts;
}, {});
const totalBuilds = Object.keys(builds).length;

// ---------- Views ----------

function renderIndex() {
  const intro = profile.intro
    .map((part) => (part.strong ? `<strong>${escapeHtml(part.text)}</strong>` : escapeHtml(part.text)))
    .join('');
  const statItems = stats.map((stat) => `
    <div>
      <div class="stat-value" data-count="${stat.value}">${stat.value}</div>
      <div class="stat-label">${escapeHtml(stat.label)}</div>
    </div>`).join('');

  return {
    title: `${profile.name} — ${profile.role}`,
    html: `
      <section class="container hero">
        <p class="badge"><span class="pulse" aria-hidden="true"></span>${escapeHtml(profile.availability)}</p>
        <h1 class="headline" tabindex="-1" data-focus>${profile.headline.map((line) => `<span>${escapeHtml(line)}</span>`).join('')}</h1>
        <p class="lede">${intro}</p>
        <div class="hero-actions">
          <a class="btn btn-primary" href="#/work">View case studies ${ui.arrowRight}</a>
          <a class="btn btn-ghost" href="${profile.github}" target="_blank" rel="noopener">${ui.github} GitHub</a>
          <a class="btn btn-ghost" href="${profile.linkedin}" target="_blank" rel="noopener">${ui.linkedin} LinkedIn</a>
        </div>
        <div class="stats">${statItems}</div>
      </section>
      <section class="container">
        <div class="contact-strip">
          <div>
            <h2>Hiring an AI or data engineering intern?</h2>
            <p>${escapeHtml(profile.location)}</p>
          </div>
          <div class="contact-actions">
            <a class="btn btn-primary" href="mailto:${email}">${ui.mail} Email me</a>
            <a class="btn btn-outline" href="#/stack">See my experience</a>
          </div>
        </div>
      </section>`,
    after: animateCounters,
  };
}

function projectCard(project, size) {
  const tint = `--tint:${project.tint}`;
  return `
    <a class="card card-${size}" href="#/work/${project.id}" style="${tint}">
      <div class="card-visual">${visuals[project.visual](project.tint)}</div>
      <div class="card-body">
        <h3 class="card-title">${escapeHtml(project.title)}</h3>
        <p class="card-text">${escapeHtml(project.short)}</p>
        <div class="card-tags">${project.tags.map((tag) => `<span class="chip">${escapeHtml(tag)}</span>`).join('')}</div>
      </div>
      <span class="card-arrow" aria-hidden="true">${ui.arrowUpRight}</span>
    </a>`;
}

function renderWork() {
  const sizes = ['lg', 'sm', 'sm', 'md', 'md', 'md'];
  const cards = projects.map((project, index) => projectCard(project, sizes[index] ?? 'md')).join('');
  const rows = archive.map((item) => `
    <li class="archive-row">
      <h3 class="archive-title">${escapeHtml(item.title)}</h3>
      <p class="archive-text">${escapeHtml(item.text)}</p>
      <div class="archive-meta">
        <span class="label">${item.stack.map(escapeHtml).join(', ')}</span>
        ${item.repo ? `<a class="archive-link" href="${item.repo}" target="_blank" rel="noopener" aria-label="${escapeHtml(item.title)} on GitHub">Code ${ui.arrowUpRight}</a>` : ''}
      </div>
    </li>`).join('');

  return {
    title: `Work — ${profile.name}`,
    html: `
      <section class="container view view-enter">
        <header class="view-head">
          <h1 class="view-title" tabindex="-1" data-focus>Selected work</h1>
          <p class="view-sub">Systems I designed, measured and shipped, from LLM assistants to banking data platforms.</p>
        </header>
        <div class="bento">${cards}</div>
        <section class="archive" aria-labelledby="archive-title">
          <div class="archive-head">
            <h2 class="label" id="archive-title">More projects</h2>
            <span class="label">${archive.length} projects</span>
          </div>
          <ul>${rows}</ul>
        </section>
      </section>`,
  };
}

function renderProject(id) {
  const index = projects.findIndex((project) => project.id === id);
  if (index === -1) return renderNotFound();
  const project = projects[index];
  const previous = projects[(index - 1 + projects.length) % projects.length];
  const next = projects[(index + 1) % projects.length];

  const findings = project.findings?.length ? `
    <section class="findings">
      <h2>${escapeHtml(project.findingsTitle)}</h2>
      <ol>${project.findings.map((item) => `<li>${escapeHtml(item)}</li>`).join('')}</ol>
    </section>` : '';

  const repoBlock = project.repo
    ? `<a class="btn btn-primary btn-block" href="${project.repo}" target="_blank" rel="noopener">${ui.github} View source on GitHub</a>`
    : `<p class="repo-note">${ui.lock} ${escapeHtml(project.repoNote)}</p>`;

  return {
    title: `${project.title} — ${profile.name}`,
    html: `
      <section class="container view view-enter" style="--tint:${project.tint}">
        <a class="back" href="#/work"><span class="back-icon">${ui.arrowLeft}</span> Back to work</a>
        <div class="detail">
          <article>
            <div class="detail-visual">${visuals[project.visual](project.tint)}</div>
            <h1 class="detail-title" tabindex="-1" data-focus>${escapeHtml(project.title)}</h1>
            <p class="detail-intro">${escapeHtml(project.intro)}</p>
            <div class="detail-cols">
              <section><h2>The problem</h2><p>${escapeHtml(project.problem)}</p></section>
              <section><h2>The solution</h2><p>${escapeHtml(project.solution)}</p></section>
            </div>
            ${findings}
          </article>
          <aside class="aside">
            <section class="aside-block">
              <h2 class="label">Technologies</h2>
              <div class="chips">${project.stack.map((name) => `<span class="chip chip-round">${escapeHtml(name)}</span>`).join('')}</div>
            </section>
            <section class="aside-block">
              <h2 class="label">${escapeHtml(project.metricsTitle)}</h2>
              <dl class="kv">${project.metrics.map(([key, value]) => `<div><dt>${escapeHtml(key)}</dt><dd>${escapeHtml(value)}</dd></div>`).join('')}</dl>
            </section>
            ${repoBlock}
          </aside>
        </div>
        <nav class="pager" aria-label="More case studies">
          <a href="#/work/${previous.id}"><span class="label">Previous</span><span class="pager-title">${escapeHtml(previous.title)}</span></a>
          <a href="#/work/${next.id}"><span class="label">Next</span><span class="pager-title">${escapeHtml(next.title)}</span></a>
        </nav>
      </section>`,
  };
}

function renderStack() {
  const groups = stackGroups.map((group) => {
    // Bars compare tools within their group; the number beside each bar is the true count.
    const groupMax = Math.max(...group.items.map((toolId) => usageCounts[toolId] ?? 0), 1);
    const items = [...group.items]
      .sort((a, b) => (usageCounts[b] ?? 0) - (usageCounts[a] ?? 0))
      .map((toolId) => {
        const count = usageCounts[toolId] ?? 0;
        const width = Math.max(8, Math.round((count / groupMax) * 100));
        const [name] = tools[toolId];
        const unit = count === 1 ? 'build' : 'builds';
        return `
          <li class="tool">
            <span class="tool-icon">${toolIcon(toolId)}</span>
            <span>${escapeHtml(name)}</span>
            <span class="bar" aria-hidden="true"><span style="width:${width}%"></span></span>
            <span class="tool-count" title="Used in ${count} ${unit}"><span aria-hidden="true">${count}</span><span class="sr-only">used in ${count} ${unit}</span></span>
          </li>`;
      }).join('');
    return `<section class="stack-group"><h2 class="label">${escapeHtml(group.label)}</h2><ul>${items}</ul></section>`;
  }).join('');

  const entries = experience.map((item) => `
    <li class="entry">
      <p class="entry-dates">${escapeHtml(item.dates)}</p>
      <h3 class="entry-role">${escapeHtml(item.role)}</h3>
      <p class="entry-company">${escapeHtml(item.company)} <span>/ ${escapeHtml(item.place)}</span></p>
      <p class="entry-text">${escapeHtml(item.text)}</p>
      ${item.caseStudy ? `<a class="entry-link" href="#/work/${item.caseStudy}">Read the case study ${ui.arrowRight}</a>` : ''}
    </li>`).join('');

  return {
    title: `Stack — ${profile.name}`,
    html: `
      <section class="container view view-enter">
        <header class="view-head">
          <h1 class="view-title" tabindex="-1" data-focus>Technical stack</h1>
          <p class="view-sub">Tools from my internships and projects. The number beside each tool counts how many of my ${totalBuilds} builds used it.</p>
        </header>
        <div class="stack-grid">${groups}</div>
        <section class="log" aria-labelledby="log-title">
          <h2 class="label" id="log-title">experience.log</h2>
          <ol class="timeline">${entries}</ol>
        </section>
        <div class="facts">
          <section>
            <h2 class="label">Education</h2>
            <ul>${education.map((item) => `<li class="fact"><p class="fact-dates">${escapeHtml(item.dates)}</p><p class="fact-title">${escapeHtml(item.title)}</p><p class="fact-sub">${escapeHtml(item.school)}</p></li>`).join('')}</ul>
          </section>
          <section>
            <h2 class="label">Certifications</h2>
            <ul>${certifications.map((item) => `<li class="simple">${escapeHtml(item)}</li>`).join('')}</ul>
          </section>
          <section>
            <h2 class="label">Languages</h2>
            <ul>${languages.map(([name, level]) => `<li class="lang"><span>${escapeHtml(name)}</span><span>${escapeHtml(level)}</span></li>`).join('')}</ul>
          </section>
        </div>
      </section>`,
  };
}

function renderNotFound() {
  return {
    title: `Page not found — ${profile.name}`,
    html: `
      <section class="container view view-enter notfound">
        <h1 class="view-title" tabindex="-1" data-focus>This page does not exist.</h1>
        <p class="view-sub">The link may be outdated. Go back to the index to find my work.</p>
        <p><a class="btn btn-primary" href="#/">Back to index ${ui.arrowRight}</a></p>
      </section>`,
  };
}

// ---------- Behaviour ----------

function animateCounters(root) {
  const counters = root.querySelectorAll('[data-count]');
  if (prefersReducedMotion.matches) return;
  const duration = 1400;
  const start = performance.now() + 450; // starts with the stats row entrance
  counters.forEach((element) => { element.textContent = '0'; });
  const tick = (now) => {
    const progress = Math.min(1, Math.max(0, (now - start) / duration));
    const eased = 1 - (1 - progress) ** 4;
    counters.forEach((element) => {
      element.textContent = Math.round(Number(element.dataset.count) * eased).toLocaleString('en-US');
    });
    if (progress < 1) requestAnimationFrame(tick);
  };
  requestAnimationFrame(tick);
}

function parseRoute() {
  const path = location.hash.replace(/^#/, '').replace(/\/+$/, '') || '/';
  const parts = path.split('/').filter(Boolean);
  if (parts.length === 0) return { name: 'index' };
  if (parts[0] === 'work' && parts.length === 1) return { name: 'work' };
  if (parts[0] === 'work' && parts.length === 2) return { name: 'project', id: parts[1] };
  if (parts[0] === 'stack' && parts.length === 1) return { name: 'stack' };
  return { name: 'notfound' };
}

const view = document.getElementById('view');
let firstRender = true;

function render() {
  const route = parseRoute();
  const page = {
    index: renderIndex,
    work: renderWork,
    project: () => renderProject(route.id),
    stack: renderStack,
    notfound: renderNotFound,
  }[route.name]();

  view.innerHTML = page.html;
  document.title = page.title;
  page.after?.(view);

  const activeSection = route.name === 'project' ? 'work' : route.name;
  document.querySelectorAll('.nav-link').forEach((link) => {
    if (link.dataset.route === activeSection) link.setAttribute('aria-current', 'page');
    else link.removeAttribute('aria-current');
  });

  if (!firstRender) {
    window.scrollTo({ top: 0, behavior: 'instant' });
    view.querySelector('[data-focus]')?.focus({ preventScroll: true });
  }
  firstRender = false;
}

function setupTheme() {
  const button = document.querySelector('.theme-toggle');
  const sync = () => {
    const isDark = document.documentElement.dataset.theme !== 'light';
    button.innerHTML = isDark ? ui.sun : ui.moon;
    button.setAttribute('aria-label', isDark ? 'Switch to light theme' : 'Switch to dark theme');
    document.querySelector('meta[name="theme-color"]').content = isDark ? '#06060a' : '#f7f7f8';
  };
  button.addEventListener('click', () => {
    const next = document.documentElement.dataset.theme === 'light' ? 'dark' : 'light';
    document.documentElement.dataset.theme = next;
    try { localStorage.setItem('theme', next); } catch (error) { /* storage unavailable: theme lasts for this visit */ }
    sync();
  });
  sync();
}

function setupFooter() {
  document.querySelector('[data-year]').textContent = String(new Date().getFullYear());
  document.querySelector('[data-socials]').innerHTML = `
    <a href="${profile.github}" target="_blank" rel="noopener" aria-label="GitHub">${ui.github}</a>
    <a href="${profile.linkedin}" target="_blank" rel="noopener" aria-label="LinkedIn">${ui.linkedin}</a>
    <a href="mailto:${email}" aria-label="Email">${ui.mail}</a>`;
}

setupTheme();
setupFooter();
render();
window.addEventListener('hashchange', render);
startBackground(document.getElementById('neural-bg'), prefersReducedMotion);
