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
  title: 'This page is not here',
  description: 'The address does not match a page on the AABA at GW site.',
  lead: 'The address may have been mistyped or changed. Every page on the site is linked in the menu above.',
  action: { href: 'index', label: 'Go to the home page' },
};

function image(asset, { className = '', alt = '', attributes = '' } = {}) {
  return `<img class="${className}" src="${esc(asset.src)}" alt="${esc(alt)}" width="${esc(asset.width)}" height="${esc(asset.height)}"${attributes}>`;
}

// The mark appears once on each page, here. On the home page it sits on a field
// of its own burgundy; on the other pages it hangs from the top edge.
function masthead(site) {
  return `<a class="masthead" href="/">
    ${image(site.logo, { className: 'mark', alt: site.shortName })}
    <span class="masthead-name">${esc(site.name)} at GW</span>
  </a>`;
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

function anchor(site, action, className) {
  const href = actionHref(site, action?.href);
  return href ? `<a class="${className}" href="${esc(href)}">${esc(action.label)}</a>` : '';
}

const paragraph = (text, className) => text
  ? `<p${className ? ` class="${className}"` : ''}>${esc(text)}</p>`
  : '';

// Section kinds. `prose` sets paragraphs from `body`. `questions` sets each item
// title as a question, with an optional program name (`meta`) and `text`. `pair`
// sets two items of equal weight side by side. `list` sets a heading and a
// sentence per row, numbered when `ordered` is true.
const kinds = {
  prose: (site, section) => `<div class="prose">${(section.body ?? []).map((text) => paragraph(text)).join('')}</div>`,
  questions: (site, section) => `<ul class="questions${
    section.items.some((item) => item.meta || item.text) ? '' : ' questions-plain'}">${section.items.map((item) => `<li>
      <h3>${esc(item.title)}</h3>${item.meta || item.text
        ? `<div>${paragraph(item.meta, 'meta')}${paragraph(item.text)}</div>` : ''}
    </li>`).join('')}</ul>`,
  pair: (site, section) => `<div class="pair">${section.items.map((item) => `<div>
      ${item.photo ? image(item.photo, { className: 'portrait', alt: item.photo.alt, attributes: ' loading="lazy"' }) : ''}
      <h3>${esc(item.title)}</h3>${paragraph(item.meta, 'meta')}${paragraph(item.text)}${
        item.action ? `<p>${anchor(site, item.action, 'more')}</p>` : ''}
    </div>`).join('')}</div>`,
  list: (site, section) => {
    const tag = section.ordered ? 'ol' : 'ul';
    return `<${tag} class="rows">${section.items.map((item) => `<li><h3>${esc(item.title)}</h3>${paragraph(item.text)}</li>`).join('')}</${tag}>`;
  },
};

function sectionBlocks(site, page) {
  return (page.sections ?? []).map((section) => {
    const kind = Object.hasOwn(kinds, section.kind) ? section.kind : 'prose';
    const button = anchor(site, section.button, 'button');
    const more = anchor(site, section.action, 'more');
    return `<section class="section section-${kind}${section.tone === 'surface' ? ' on-surface' : ''}"${section.id ? ` id="${esc(section.id)}"` : ''}>
      <div class="wrap">
        <div class="section-heading"><h2>${esc(section.title)}</h2>${paragraph(section.intro)}</div>
        <div class="section-body">
          ${kinds[kind](site, section)}
          ${paragraph(section.note, 'note')}
          ${button || more ? `<p class="action">${button}${more}</p>` : ''}
        </div>
      </div>
    </section>`;
  }).join('');
}

function footer(site) {
  const links = (site.links ?? []).map((entry) => anchor(site, entry, '')).filter(Boolean)
    .map((entry) => `<li>${entry}</li>`).join('');
  return `<footer class="footer"><div class="wrap">
    ${paragraph(`${site.name} at GW`)}
    ${links ? `<ul>${links}</ul>` : ''}
  </div></footer>`;
}

export function body(site, page) {
  const button = anchor(site, page.action, 'button');
  return `<div class="site ${page.slug === 'index' ? 'home' : 'inner'}">
    <a class="skip" href="#main">Skip to content</a>
    <header class="header"><div class="wrap">${masthead(site)}${nav(site, page)}</div></header>
    <main id="main" tabindex="-1">
      <section class="opener"><div class="wrap">
        <h1>${esc(page.title)}</h1>
        <div class="opener-copy">${paragraph(page.lead, 'lead')}${button}</div>
      </div></section>
      ${sectionBlocks(site, page)}
    </main>
    ${footer(site)}
  </div>`;
}
