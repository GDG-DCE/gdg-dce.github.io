import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

const events = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/events' }),
  schema: z.object({
    title: z.string(),
    date: z.string(),
    time: z.string().optional(),
    location: z.string().optional(),
    image: z.string().optional(),
    rsvpLink: z.string().optional(),
    status: z.enum(['upcoming', 'past']),
    description: z.string().optional(),
  }),
});

const codelabs = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/codelabs' }),
  schema: z.object({
    title: z.string(),
    description: z.string(),
    image: z.string(),
    link: z.string(),
  }),
});

const archives = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/archives' }),
  schema: z.object({
    title: z.string(),
    date: z.string(),
    speaker: z.string(),
    image: z.string(),
    deckLink: z.string(),
  }),
});

export const collections = { events, codelabs, archives };
