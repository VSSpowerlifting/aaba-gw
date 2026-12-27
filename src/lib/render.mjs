// Adapted from the StaticLaunch™ Origin starter. See public/origin-license.txt.
export const esc = (value) => String(value ?? '').replace(/[&<>"']/g, (character) => ({
  '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;',
})[character]);

function origin(value) {
  try {
    const url = new URL(value);
    return url.protocol === 'https:' && !url.username && !url.password &&
      !url.search && !url.hash && url.pathname === '/' ? url.origin : '';
  } catch {
    return '';
  }
}

export function metadata(site, page) {
  const canonicalOrigin = origin(site.url);
  const indexable = site.readyToIndex === true && canonicalOrigin && page.slug !== '404';
  return {
    title: page.slug === 'index' ? `${site.name} at GW` : `${page.label} | ${site.shortName} at GW`,
    description: page.description,
    canonical: indexable ? canonicalOrigin + '/' : '',
    noindex: !indexable,
  };
}

export function theme(site) {
  return ['accent', 'ink', 'bg', 'surface'].map((key) => {
    const color = /^#[0-9a-f]{6}$/i.test(site[key]) ? site[key] : '#777777';
    return `--${key}:${color}`;
  }).join(';');
}

export const notFound = {
  slug: '404',
  label: 'Page not found',
  title: 'Page not found',
  description: 'This address does not match a page on the AABA website.',
};

function external(url, label, button = false) {
  try {
    const dest = new URL(url);
    if (dest.protocol !== 'https:' || dest.username || dest.password) return '';
    return `<a class="${button ? 'button' : 'inline'}" href="${esc(dest.href)}">${esc(label)}<svg aria-hidden="true" viewBox="0 0 16 16" width="16" height="16"><path d="M2 14 14 2M3 2h11v11" fill="none" stroke="currentColor" stroke-width="1.6"/></svg></a>`;
  } catch {
    return '';
  }
}

function header(site) {
  return `<header id="top"><div class="wrap mast">
    <a class="brand" href="/">
      <img src="${esc(site.logo.src)}" alt="${esc(site.shortName)}" width="${site.logo.width}" height="${site.logo.height}">
      <span>${esc(site.name)} at GW</span>
    </a>
    <nav aria-label="Main navigation">
      <a href="/#programs">Programs</a>
      <a href="/#leadership">Leadership</a>
      <a href="/#alumni-and-employers">Alumni</a>
      <a href="/#join">Join AABA</a>
    </nav>
  </div></header>`;
}

function boardSection(site, board) {
  return `<section id="leadership" class="tint"><div class="wrap">
    <h2>${esc(board.title)}</h2>
    <ul class="officers">
      ${board.officers.map(({ name, role, photo, bio }) => `<li class="officer">
        ${photo ? `<img class="officer-photo" src="${esc(photo.src)}" alt="" width="${esc(photo.width)}" height="${esc(photo.height)}" loading="lazy" decoding="async">` : ''}
        <h3>${esc(name)}</h3>
        <p class="officer-role">${esc(role)}</p>
        ${bio ? `<p class="officer-bio">${esc(bio)}</p>` : ''}
      </li>`).join('')}
    </ul>
    <div class="positions">
      <h3 class="caption">${esc(board.label)} (${board.positions.length})</h3>
      <div class="position-list">
        ${board.positions.map(({ title, text }) => `<details>
          <summary>${esc(title)}</summary>
          <p>${esc(text)}</p>
        </details>`).join('')}
      </div>
      ${external(site.form, 'Express interest in a board role')}
    </div>
  </div></section>`;
}

function home(site, page) {
  const { programs, board, join, alumni } = page;
  return `<section id="about" class="hero"><div class="wrap">
    <div class="intro">
      <p class="caption">${esc(page.season)}</p>
      <h1>${esc(page.title).replace('Asian American', 'Asian&nbsp;American')}</h1>
      <p class="lead">${esc(page.lead)}</p>
      <div class="actions">
        ${external(site.form, 'Express interest', true)}
        <a class="inline" href="/#leadership">View open roles</a>
      </div>
    </div>
    <img class="scene" src="/images/office-towers.webp" alt="" width="1280" height="853" fetchpriority="high">
  </div></section>
  <section id="programs" class="wrap">
    <div class="split"><h2>${esc(programs.title)}</h2><p>${esc(programs.intro)}</p></div>
    <ul class="programs">${programs.items.map(({title, text}) =>
      `<li><h3>${esc(title)}</h3><p>${esc(text)}</p></li>`).join('')}</ul>
  </section>
  ${boardSection(site, board)}
  <div class="wrap contact">
    <section id="join">
      <h2>${esc(join.title)}</h2>
      <p>${esc(join.text)}</p>
      ${external(site.form, 'Open the interest form', true)}
    </section>
    <section id="alumni-and-employers">
      <h2>${esc(alumni.title)}</h2>
      <p>${esc(alumni.text)}</p>
      <a class="inline" href="mailto:${esc(site.email)}">${esc(site.email)}</a>
    </section>
  </div>`;
}

export function body(site, page) {
  return `<a class="skip" href="#main">Skip to content</a>
    ${header(site)}
    <main id="main" tabindex="-1">
      ${page.slug === '404' ? `<section class="wrap missing">
        <h1>${esc(page.title)}</h1><a href="/">Return to AABA at GW</a>
      </section>` : home(site, page)}
    </main>
    <footer><div class="wrap">
      <p>${esc(site.name)} at the George Washington University</p><a href="#top">Back to top</a>
    </div></footer>`;
}
