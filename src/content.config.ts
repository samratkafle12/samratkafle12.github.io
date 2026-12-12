import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

// PROFESSIONAL EXPERIENCE

const experience = defineCollection({
  loader: glob({
    pattern: '**/*.md',
    base: './src/content/experience',
  }),

  schema: z.object({
    title: z.string(),
    company: z.string(),
    location: z.string(),
    startDate: z.string(),
    endDate: z.string().optional(),
    order: z.number(),

    images: z.array(z.string()).optional(),
    summary: z.string().optional(),
  }),
});

// CULINARY FOOD GALLERY

const foods = defineCollection({
  loader: glob({
    pattern: '**/*.md',
    base: './src/content/foods',
  }),

  schema: z.object({
    title: z.string(),
    description: z.string().optional(),

    // Main photograph
    image: z.string(),

    // Additional photographs
    images: z.array(z.string()).optional(),

    // Gallery category
    category: z.string().optional(),

    // Featured dish
    featured: z.boolean().optional(),

    // Date prepared
    date: z.string().optional(),
  }),
});

export const collections = {
  experience,
  foods,
};