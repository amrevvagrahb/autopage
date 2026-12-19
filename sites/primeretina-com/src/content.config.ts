import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

// Text that starts with "[TODO" is a placeholder for content the hospital still has to supply.
// Placeholders show (dashed, labelled) in dev only, so they are never published by accident.

const branches = defineCollection({
  loader: glob({ pattern: '**/*.json', base: './src/content/branches' }),
  schema: z.object({
    name: z.string(),
    area: z.string(),
    phones: z.array(z.string()).min(1), // 10-digit Indian numbers, digits only
    email: z.string().email(),
    address: z.string(),
    mapQuery: z.string(), // what Google Maps searches for (name + area finds the clinic pin)
    page: z.string().url(), // branch page on the live site
    hours: z.string(),
    placeId: z.string().optional(), // Google Place ID, for reviews (later)
    order: z.number().default(0),
  }),
});

// "Why choose us" points
const features = defineCollection({
  loader: glob({ pattern: '**/*.json', base: './src/content/features' }),
  schema: z.object({
    title: z.string(),
    text: z.string(),
    icon: z.string(), // Lucide icon name
    order: z.number().default(0),
  }),
});

// Facility highlights (from the old hero slides)
const facilities = defineCollection({
  loader: glob({ pattern: '**/*.json', base: './src/content/facilities' }),
  schema: z.object({
    title: z.string(),
    detail: z.string().optional(),
    image: z.string().url(),
    alt: z.string(),
    order: z.number().default(0),
  }),
});

// Services named on the live page (10-year slide). All link to the live /services/ page.
const services = defineCollection({
  loader: glob({ pattern: '**/*.json', base: './src/content/services' }),
  schema: z.object({
    title: z.string(),
    icon: z.string(),
    description: z.string(),
    order: z.number().default(0),
  }),
});

const doctors = defineCollection({
  loader: glob({ pattern: '**/*.json', base: './src/content/doctors' }),
  schema: z.object({
    name: z.string(),
    role: z.string(),
    qualifications: z.string().optional(),
    photo: z.string().url(),
    instagram: z.string().url().optional(),
    order: z.number().default(0),
  }),
});

export const collections = { branches, features, facilities, services, doctors };
