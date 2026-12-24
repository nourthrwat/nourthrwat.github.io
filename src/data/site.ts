/**
 * Settings for the whole site. Anything left as '' is hidden on the site
 * instead of showing a broken link.
 */
export const site = {
  /**
   * Address of the site, with https:// and no slash at the end.
   * Change it to your own domain once that is connected. Google is told not to index the github.io address.
   */
  url: 'https://nourthrwat.github.io',
  name: 'nur.',
  person: 'Nour Eldin Yahia Kamal',
  title: 'Nour · Paid ads, SEO, AEO and GEO',
  description:
    'I help businesses get more customers from Meta and Google Ads, Google search and AI answers, in Arabic and English.',

  /** Calendly link. While empty, the call buttons go to the form on /contact/. */
  bookingUrl: '',
  /** International format, digits only, e.g. 201234567890 */
  whatsappNumber: '201200417308',
  phoneLabel: '+20 120 041 7308',
  whatsappMessage: "Hi Nour, I found you on your website and I'd like to talk about growing my business.",

  /** Used by the WhatsApp links on the /paid-ads/ pages. */
  paidAdsMessage: "Hi Nour, I saw your paid ads case studies and I'd like to talk about my campaigns.",
  /** Adds "Email me" to the menu and footer of every page once filled in. */
  email: 'noureldiny0@gmail.com',

  /** Web3Forms key. It is public by design: it only lets the form on /contact/ send you an email. */
  formKey: '1f2798fa-d18e-426f-8ede-45978d1742c9',

  linkedin: 'https://www.linkedin.com/in/nour-thrwat-567a5b202/',
};

/** True once the site runs on its own domain. */
export const siteIsLive = !site.url.includes('github.io');

export const whatsappUrl = (message = '') =>
  site.whatsappNumber
    ? `https://wa.me/${site.whatsappNumber}${message ? `?text=${encodeURIComponent(message)}` : ''}`
    : '';

export const bookingHref = site.bookingUrl || '/contact/';

export function missingSettings() {
  return [
    !siteIsLive && 'url (your own domain)',
    !site.bookingUrl && 'bookingUrl',
    !site.whatsappNumber && 'whatsappNumber',
    !site.linkedin && 'linkedin',
  ].filter((item): item is string => Boolean(item));
}
