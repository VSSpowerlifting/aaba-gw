// Adapted from the StaticLaunch™ Origin starter. See public/origin-license.txt.
export const esc = (value) => String(value ?? '').replace(/[&<>"']/g, (character) => ({
  '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;',
})[character]);

const link = (slug) => slug === 'index' ? '/' : `/${slug}/`;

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
    canonical: indexable ? canonicalOrigin + link(page.slug) : '',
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
  description: 'The page you requested could not be found.',
  lead: 'The page you requested could not be found.',
  action: { href: 'index', label: 'Back to home' },
};

function image(asset, { className = '', alt = '', attributes = '' } = {}) {
  return `<img class="${className}" src="${esc(asset.src)}" alt="${esc(alt)}" width="${esc(asset.width)}" height="${esc(asset.height)}"${attributes}>`;
}

function wordmark(site) {
  return `<a class="wordmark" href="/" aria-label="${esc(site.shortName)} home">
    ${image(site.logo, { className: 'brand-logo' })}
    <span>${esc(site.shortName)}</span>
  </a>`;
}

function art(site, page) {
  if (page.photo) {
    return `<div class="art hero-art">${image(page.photo, {
      className: 'hero-photo', alt: page.photo.alt, attributes: ' fetchpriority="high"',
    })}</div>`;
  }
  if (!page.showLogo) return '';
  return `<div class="art hero-art hero-art--brand" aria-hidden="true">
    ${image(site.logo, { className: 'hero-logo' })}
  </div>`;
}

function nav(site, page) {
  const items = site.pages.map((entry) => `<li><a href="${link(entry.slug)}"${
    entry.slug === page.slug ? ' aria-current="page"' : ''
  }>${esc(entry.label)}</a></li>`).join('');
  return `<nav aria-label="Main navigation"><ul>${items}</ul></nav>`;
}

function actionHref(site, href) {
  if (site.pages.some((entry) => entry.slug === href)) return link(href);
  if (typeof href !== 'string') return '';
  if (/^mailto:[^\s@<>?]+@[^\s@<>?]+\.[^\s@<>?]+$/i.test(href)) return href;
  try {
    const url = new URL(href);
    return url.protocol === 'https:' && !url.username && !url.password ? url.href : '';
  } catch {
    return '';
  }
}

function button(site, action) {
  const href = actionHref(site, action?.href);
  return href ? `<a class="button" href="${esc(href)}">${esc(action.label)}</a>` : '';
}

// Section kinds. `gallery` keeps the template's three-column layout; the others
// share the editorial two-column layout: `prose` sets paragraphs from `body`,
// `ledger` sets short entries in two columns, and `notes` sets compact entries.
const kinds = ['gallery', 'editorial', 'prose', 'ledger', 'notes'];

function textLink(site, action) {
  const href = actionHref(site, action?.href);
  return href ? `<p class="feature-more"><a class="more" href="${esc(href)}">${esc(action.label)}</a></p>` : '';
}

function sectionBlocks(site, page) {
  return (page.sections ?? []).filter((section) => section.items?.length || section.body?.length).map((section) => {
    const kind = kinds.includes(section.kind) ? section.kind : 'editorial';
    const items = (section.items ?? []).map((item) => {
      const href = actionHref(site, item.href);
      const title = esc(item.title);
      const heading = href ? `<a href="${esc(href)}">${title}</a>` : title;
      const photo = item.photo ? `<div class="feature-art"><div class="art">${image(item.photo, {
        className: 'feature-photo', alt: item.photo.alt, attributes: ' loading="lazy"',
      })}</div></div>` : '';
      const meta = item.meta ? `<p class="feature-meta">${esc(item.meta)}</p>` : '';
      return `<article class="feature-item">${photo}${meta}<h3>${heading}</h3>${item.text ? `<p>${esc(item.text)}</p>` : ''}</article>`;
    }).join('');
    const prose = (section.body ?? []).map((paragraph) => `<p>${esc(paragraph)}</p>`).join('');
    const content = `${prose ? `<div class="feature-text">${prose}</div>` : ''}${
      items ? `<div class="feature-items">${items}</div>` : ''}${
      section.note ? `<p class="feature-note">${esc(section.note)}</p>` : ''}${textLink(site, section.action)}`;
    return `<section class="section wrap feature${kind === 'gallery' ? '' : ' feature-editorial'} feature-${kind}">
      <div class="feature-heading">${section.eyebrow ? `<p class="eyebrow">${esc(section.eyebrow)}</p>` : ''}<h2>${esc(section.title)}</h2>${section.intro ? `<p>${esc(section.intro)}</p>` : ''}</div>
      <div class="feature-body">${content}</div>
    </section>`;
  }).join('');
}

export function body(site, page) {
  const home = page.slug === 'index';
  const sections = sectionBlocks(site, page);
  const title = home ? site.name : page.title;
  const lead = page.lead || (!sections && page.empty);
  const artwork = art(site, page);
  return `<div class="site design-${esc(site.id)} ${home ? 'home' : 'inner'}" style="${theme(site)}">
    <a class="skip" href="#main">Skip to content</a>
    <header class="header wrap">${wordmark(site)}${nav(site, page)}</header>
    <main id="main" tabindex="-1">
      <section class="hero wrap${artwork ? ' has-art' : ''}">
        <div class="hero-copy">
          ${home ? `<p class="eyebrow">${esc(site.university)}</p>` : ''}
          <h1>${esc(title)}</h1>
          ${lead ? `<p class="lead">${esc(lead)}</p>` : ''}
          ${button(site, page.action)}
        </div>
        ${artwork}
      </section>
      ${sections}
      ${page.callout ? `<section class="cta wrap"><h2>${esc(page.callout.title)}</h2>${page.callout.text ? `<p>${esc(page.callout.text)}</p>` : ''}${button(site, page.callout.action)}</section>` : ''}
    </main>
    <footer class="footer wrap">${wordmark(site)}<p>${esc(site.university)}</p><a href="/join/">Join</a>${site.status ? `<p class="footer-status">${esc(site.status)}</p>` : ''}</footer>
  </div>`;
}
