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

export const collections = { projects, caseStudies, testimonials };
