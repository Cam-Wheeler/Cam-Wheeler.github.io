// Front matter schemas. A post with a missing or mistyped field fails the build
// instead of rendering wrong.
import { defineCollection, reference } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

// Entry ids (and so URLs) come from file names, slugified the way Jekyll did it:
// `megatron_llm.md` becomes /reading/megatron-llm/.
function collectionOf(dir: string) {
  return glob({
    pattern: '**/*.{md,mdx}',
    base: `./src/content/${dir}`,
    generateId: ({ entry }) =>
      entry
        .replace(/\.mdx?$/, '')
        .toLowerCase()
        .replace(/[^a-z0-9/]+/g, '-')
        .replace(/^-+|-+$/g, ''),
  });
}

const tags = z.array(z.string()).default([]);
// `published: false` keeps an entry off the live site but shows it in `npm run dev`.
const published = z.boolean().default(true);

const projects = defineCollection({
  loader: collectionOf('projects'),
  schema: z.object({
    title: z.string(),
    description: z.string(),
    tags,
    published,
    github: z.url().optional(),
    live: z.string().optional(),
    // When set, the project card links to the series instead of this page.
    series: reference('series').optional(),
  }),
});

const papers = defineCollection({
  loader: collectionOf('papers'),
  schema: z.object({
    title: z.string(),
    authors: z.string(),
    year: z.number().int(),
    venue: z.string(),
    link: z.url().optional(),
    tags,
    published,
    // Each status has a badge colour in style.css (.status-badge.<status>).
    status: z.enum(['to-read', 'reading', 'completed']),
  }),
});

const writing = defineCollection({
  loader: collectionOf('writing'),
  schema: z
    .object({
      title: z.string(),
      description: z.string().optional(),
      type: z.string(),
      date: z.coerce.date(),
      venue: z.string().optional(),
      link: z.string().optional(),
      tags,
      published,
      status: z.enum(['accepted', 'under-construction']).optional(),
      series: reference('series').optional(),
      part: z.number().int().positive().optional(),
    })
    .refine((post) => !post.series || post.part !== undefined, {
      message: 'A post in a series needs a `part` number',
      path: ['part'],
    }),
});

const series = defineCollection({
  loader: collectionOf('series'),
  schema: z.object({
    title: z.string(),
    description: z.string(),
    github: z.url().optional(),
    tags,
    published,
  }),
});

export const collections = { projects, papers, writing, series };
