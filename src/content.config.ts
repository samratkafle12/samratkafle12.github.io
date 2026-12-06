// src/content.config.ts
import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

const experience = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/experience' }),
  schema: z.object({
    title: z.string(),
    company: z.string(),
    location: z.string(),
    startDate: z.string(),
    endDate: z.string().optional(),
    order: z.number(),
  }),
});

const foods = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/foods' }),
  schema: z.object({
    title: z.string(),
    description: z.string().optional(),
    image: z.string(),
    category: z.string().optional(),
    featured: z.boolean().optional(),
    date: z.string().optional(),
  }),
});

export const collections = { experience, foods };