import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

const projects = defineCollection({
  loader: glob({ pattern: '**/*.{md,mdx}', base: './src/content/projects' }),
  schema: z.object({
    title: z.string(),
    text: z.string(),
    img: z.string(),
    showOnIndex: z.boolean()
  }),
});

const blog = defineCollection({
  loader: glob({ pattern: '**/*.{md,mdx}', base: './src/content/blog' }),
  schema: z.object({
    title: z.string(),
    excerpt: z.string(),
    img: z.string().optional(),
    url: z.string().optional(),
    date: z.coerce.date().optional(),
  }),
});

export const collections = {
  projects,
  blog,
};

