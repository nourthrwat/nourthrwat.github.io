import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

const projects = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/projects' }),
  schema: ({ image }) =>
    z.object({
      title: z.string(),
      description: z.string(),
      image: image(),
      /** Live site. Leave out and the card shows without a link. */
      url: z.url().optional(),
      industry: z.string(),
      country: z.string().optional(),
      /** Lower numbers come first. */
      order: z.number(),
      /** Show on the homepage. */
      featured: z.boolean().default(false),
      draft: z.boolean().default(false),
    }),
});

const caseStudies = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/case-studies' }),
  schema: z.object({
    title: z.string(),
    client: z.string(),
    summary: z.string(),
    channel: z.string(),
    metric: z.object({
      from: z.string().optional(),
      prefix: z.string().default(''),
      value: z.string(),
      suffix: z.string().default(''),
    }),
    order: z.number(),
    /** File name of the full study in seo-case-studies, if there is one. */
    study: z.string().optional(),
    /** Show in "Selected results" near the top of the homepage. */
    showInResults: z.boolean().default(false),
    /** Show in "Results from real projects" on the homepage. */
    featured: z.boolean().default(false),
    draft: z.boolean().default(false),
  }),
});

const testimonials = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/testimonials' }),
  schema: z.object({
    quote: z.string(),
    /** What the project was. */
    project: z.string(),
    /** Month and year the project ended. */
    date: z.string(),
    rating: z.number().int().min(1).max(5).default(5),
    order: z.number(),
    draft: z.boolean().default(false),
  }),
});

const bars = z.object({
  type: z.literal('bars'),
  title: z.string(),
  source: z.string(),
  note: z.string().optional(),
  /** Names for the grey and green bars. */
  legend: z.tuple([z.string(), z.string()]).optional(),
  points: z.array(
    z.object({
      label: z.string(),
      value: z.number(),
      /** Number printed on the bar. */
      show: z.string().optional(),
      /** Grey bar beside this one, for a comparison. */
      previous: z.number().optional(),
      previousShow: z.string().optional(),
      /** Draws the bar in grey. */
      muted: z.boolean().default(false),
    }),
  ),
});
const horizontal = z.object({
  type: z.literal('horizontal'),
  title: z.string(),
  source: z.string(),
  note: z.string().optional(),
  points: z.array(z.object({ label: z.string(), value: z.number(), show: z.string() })),
});
const compare = z.object({
  type: z.literal('compare'),
  title: z.string(),
  source: z.string(),
  note: z.string().optional(),
  labels: z.tuple([z.string(), z.string()]),
  rows: z.array(z.object({ label: z.string(), before: z.string(), after: z.string(), hint: z.string().optional() })),
});
const chart = z.discriminatedUnion('type', [bars, horizontal, compare]);

const seoCaseStudies = defineCollection({
  loader: glob({ pattern: '**/*.yaml', base: './src/content/seo-case-studies' }),
  schema: z.object({
    order: z.number(),
    category: z.enum(['Content SEO', 'Technical SEO', 'E-commerce SEO', 'Local SEO']),
    /** Page heading. */
    title: z.string(),
    /** Short result line for cards and the browser tab. */
    line: z.string(),
    description: z.string(),
    number: z.string(),
    numberLabel: z.string(),
    /** Two or three words under the number on cards. */
    cardLabel: z.string(),
    industry: z.string(),
    country: z.string(),
    service: z.string(),
    timeline: z.string(),
    role: z.string(),
    problem: z.string(),
    leaking: z.string(),
    approach: z.string(),
    work: z.array(z.string()),
    kept: z.string(),
    metrics: z.array(z.object({ value: z.string(), label: z.string() })),
    resultsNote: z.string().optional(),
    differently: z.string(),
    heroChart: chart,
    heroCaption: z.string(),
    resultsChart: chart.optional(),
    resultsCaption: z.string().optional(),
    draft: z.boolean().default(false),
  }),
});

/** Campaigns on the private page /paid-ads/. */
const paidAds = defineCollection({
  loader: glob({ pattern: '**/*.yaml', base: './src/content/paid-ads' }),
  schema: ({ image }) =>
    z.object({
      order: z.number(),
      title: z.string(),
      line: z.string(),
      number: z.string(),
      numberLabel: z.string(),
      cardLabel: z.string(),
      industry: z.string(),
      country: z.string(),
      platform: z.string(),
      timeline: z.string(),
      challenge: z.string(),
      work: z.string(),
      result: z.string(),
      metrics: z.array(z.object({ value: z.string(), label: z.string() })),
      note: z.string().optional(),
      chart,
      caption: z.string(),
      /** Optional screenshot, shown under the chart. */
      image: image().optional(),
      imageAlt: z.string().optional(),
      imageCaption: z.string().optional(),
      draft: z.boolean().default(false),
    }),
});

export const collections = { projects, caseStudies, seoCaseStudies, paidAds, testimonials };
