import { defineCollection, z } from 'astro:content';

const experience = defineCollection({
  type: 'content',
  schema: z.object({
    title: z.string(),
    company: z.string(),
    location: z.string(),
    startDate: z.string(),          // e.g. "2026-06"
    endDate: z.string().optional(), // e.g. "2026-07" or omit if present
    current: z.boolean().default(false),
    order: z.number().default(0),   // higher number = appears first
  }),
});

const foods = defineCollection({
  type: 'content',
  schema: z.object({
    title: z.string(),
    description: z.string().optional(),
    image: z.string(),              // path relative to public/ e.g. "/foods/dish-1.jpg"
    category: z.enum(['buffet', 'a-la-carte', 'dessert', 'other']).default('other'),
    date: z.string().optional(),    // when you made it
    featured: z.boolean().default(false),
  }),
});

export const collections = {
  experience,
  foods,
};