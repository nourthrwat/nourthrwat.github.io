/**
 * Menu and footer links.
 *
 * A link to a page shows up only once that page exists in src/pages.
 * Create src/pages/about.astro and "About" appears in the menu and footer.
 */
type Link = { label: string; href: string };

const files = Object.keys(import.meta.glob('../pages/**/*.astro'));
const routes = new Set(
  files
    .filter((file) => !file.split('/').some((part) => part.startsWith('_')))
    .map((file) => file.replace('../pages', '').replace(/(\/index)?\.astro$/, '') + '/'),
);

/** True for section links (/#services) and for pages that exist. */
export const isReady = (href: string) => href.includes('#') || routes.has(href);

const ready = (links: Link[]) => links.filter((link) => isReady(link.href));

export const mainNav = ready([
  { label: 'Services', href: '/#services' },
  { label: 'Paid ads', href: '/paid-ads/' },
  { label: 'SEO, AEO & GEO', href: '/seo-case-studies/' },
  { label: 'About', href: '/about/' },
]);

export const footerNav = ready([
  { label: 'Services', href: '/#services' },
  { label: 'Paid ads case studies', href: '/paid-ads/' },
  { label: 'SEO case studies', href: '/seo-case-studies/' },
  { label: 'About', href: '/about/' },
]);
