import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

const blog = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/blog' }),
  schema: z.object({
    title: z.string(),
    excerpt: z.string(),
    category: z.string(),
    date: z.string(),
    readTime: z.string(),
    photo: z.string().optional(),
    photoAlt: z.string().optional(),
    ctaHeading: z.string().optional(),
    ctaBody: z.string().optional(),
    audience: z.enum(['residential', 'commercial']).default('residential'),
  }),
});

export const collections = { blog };
