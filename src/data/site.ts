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
  title: 'Nour · SEO, AEO and GEO consultant',
  description:
    'I help businesses strengthen their organic search presence and become more visible across Google, answer engines and AI-powered discovery platforms.',

  /** Calendly link. While empty, the call buttons go to WhatsApp, or to the call section if that is empty too. */
  bookingUrl: '',
  /** International format, digits only, e.g. 201234567890 */
  whatsappNumber: '201200417308',
  whatsappMessage: "Hi Nour, I found you on your website and I'd like to talk about my site.",

  /** Used by the WhatsApp links on the private /paid-ads/ pages. */
  paidAdsMessage: "Hi Nour, I saw your paid ads case studies and I'd like to talk about my campaigns.",
  /** Shown in the footer of every page once filled in. */
  email: '',

  linkedin: 'https://www.linkedin.com/in/nour-thrwat-567a5b202/',
  upwork: 'https://www.upwork.com/freelancers/~01111fc9636d666b1f',
};

/** True once the site runs on its own domain. */
export const siteIsLive = !site.url.includes('github.io');

export const whatsappUrl = (message = '') =>
  site.whatsappNumber
    ? `https://wa.me/${site.whatsappNumber}${message ? `?text=${encodeURIComponent(message)}` : ''}`
    : '';

export const bookingHref = site.bookingUrl || whatsappUrl(site.whatsappMessage) || '/#free-call';

export function missingSettings() {
  return [
    !siteIsLive && 'url (your own domain)',
    !site.bookingUrl && 'bookingUrl',
    !site.whatsappNumber && 'whatsappNumber',
    !site.linkedin && 'linkedin',
  ].filter((item): item is string => Boolean(item));
}
