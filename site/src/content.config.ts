import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';
import { SECTIONS } from './nav';

const blog = defineCollection({
  loader: glob({ pattern: '**/*.{md,mdx}', base: './src/content/blog' }),
  schema: z.object({
    title: z.string(),
    description: z.string(),
    date: z.coerce.date(),
    tags: z.array(z.string()).default([]),
    draft: z.boolean().default(false),
  }),
});

// Repository Markdown the site renders (Workflows, Tools, library notes). Paths come from nav.ts.
const docPaths = SECTIONS.flatMap((s) => s.pages.flatMap((p) => p.tabs.map((t) => t.doc))).filter(Boolean) as string[];
const docs = defineCollection({
  loader: glob({ pattern: docPaths, base: '..', generateId: ({ entry }) => entry }),
});

const projects = defineCollection({
  loader: glob({ pattern: '*.md', base: './src/content/projects' }),
  schema: z.object({ title: z.string(), status: z.string().optional() }),
});

export const collections = { blog, docs, projects };
