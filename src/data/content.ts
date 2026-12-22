import { getCollection } from 'astro:content';

/** Published entries, sorted by their `order`. Drafts never reach the site. */
export const getCaseStudies = async () =>
  (await getCollection('caseStudies', ({ data }) => !data.draft)).sort((a, b) => a.data.order - b.data.order);

export const getSeoCaseStudies = async () =>
  (await getCollection('seoCaseStudies', ({ data }) => !data.draft)).sort((a, b) => a.data.order - b.data.order);

export const getPaidAds = async () =>
  (await getCollection('paidAds', ({ data }) => !data.draft)).sort((a, b) => a.data.order - b.data.order);

export const getTestimonials = async () =>
  (await getCollection('testimonials', ({ data }) => !data.draft)).sort((a, b) => a.data.order - b.data.order);
