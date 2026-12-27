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

function interestLink(url, label) {
  try {
    const dest = new URL(url);
    if (dest.protocol !== 'https:' || dest.username || dest.password) return '';
    return `<a class="button" href="${esc(dest.href)}">${esc(label)}</a>`;
  } catch {
    return '';
  }
}

function header(site) {
  return `<header id="top"><div class="wrap mast">
    <a class="brand" href="/">
      <img src="${esc(site.mark.src)}" alt="${esc(site.shortName)}" width="${site.mark.width}" height="${site.mark.height}">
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

// Keep names such as "Gilbert + Tobin" on one line.
const prose = (value) => esc(value).replaceAll(' + ', '&nbsp;+&nbsp;');

// `focus` centers the face in the frame and `zoom` evens out the scale between portraits.
function portrait({ src, width, height, focus = '50%', zoom = 1 }) {
  return `<div class="portrait"><img src="${esc(src)}" alt="" width="${esc(width)}" height="${esc(height)}" style="--focus:${esc(focus)};--zoom:${esc(zoom)}" loading="lazy" decoding="async"></div>`;
}

function boardSection(site, board) {
  return `<section id="leadership" class="paper tint"><div class="wrap">
    <h2>${esc(board.title)}</h2>
    <ul class="officers">
      ${board.officers.map(({ name, role, photo, bio }) => `<li class="officer">
        ${photo ? portrait(photo) : ''}
        <div class="profile">
          <h3>${esc(name)}</h3>
          <p class="role">${esc(role)}</p>
          ${bio ? `<p class="bio">${prose(bio)}</p>` : ''}
        </div>
      </li>`).join('')}
    </ul>
    <section id="open-positions" class="positions columns">
      <div class="invitation">
        <h3>${esc(board.label)}</h3>
        ${interestLink(site.form, 'Express interest in a board role')}
      </div>
      <div class="roles">
        ${board.positions.map(({ title, text }) => `<details>
          <summary>${esc(title)}</summary>
          <p>${esc(text)}</p>
        </details>`).join('')}
      </div>
    </section>
  </div></section>`;
}

function home(site, page) {
  const { programs, board, join, alumni } = page;
  return `<section id="about" class="cover cloth">
    <img class="scene" src="/images/office-towers.webp" alt="" width="1280" height="853" fetchpriority="high">
    <div class="wrap opening">
      <h1>${esc(page.title).replace('Asian American', 'Asian&nbsp;American')}</h1>
      <p class="lead">${esc(page.lead)}</p>
      <div class="actions">
        ${interestLink(site.form, 'Express interest')}
        <a class="inline" href="/#open-positions">View open roles</a>
        <p class="season">${esc(page.season)}</p>
      </div>
    </div>
  </section>
  <section id="programs" class="paper"><div class="wrap">
    <div class="columns"><h2>${esc(programs.title)}</h2><p class="lead">${esc(programs.intro)}</p></div>
    <ul class="programs">${programs.items.map(({ title, text }) =>
      `<li class="columns"><h3>${esc(title)}</h3><p>${esc(text)}</p></li>`).join('')}</ul>
  </div></section>
  ${boardSection(site, board)}
  <div class="contact cloth"><div class="wrap">
    <section id="join">
      <h2>${esc(join.title)}</h2>
      <p>${esc(join.text)}</p>
      ${interestLink(site.form, 'Open the interest form')}
    </section>
    <section id="alumni-and-employers">
      <h2>${esc(alumni.title)}</h2>
      <p>${esc(alumni.text)}</p>
      <a class="inline" href="mailto:${esc(site.email)}">${esc(site.email)}</a>
    </section>
  </div></div>`;
}

export function body(site, page) {
  return `<a class="skip" href="#main">Skip to content</a>
    ${header(site)}
    <main id="main" tabindex="-1">
      ${page.slug === '404' ? `<section class="cover cloth"><div class="wrap opening">
        <h1>${esc(page.title)}</h1>
        <div class="actions"><a class="inline" href="/">Return to AABA at GW</a></div>
      </div></section>` : home(site, page)}
    </main>
    <footer class="cloth"><div class="wrap">
      <p>${esc(site.name)} at the George Washington University</p><a href="#top">Back to top</a>
    </div></footer>`;
}
