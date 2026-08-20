import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

const projects = defineCollection({
  loader: glob({
    pattern: '**/*.mdx',
    base: './src/content/projects',
  }),
  schema: z.object({
    title: z.string().min(1),
    slug: z.string().min(1),
    year: z.number().int(),
    summary: z.string().min(1),
    context: z.string().min(1),
    role: z.string().min(1),
    company: z.string().min(1).optional(),
    team: z.string().min(1).optional(),
    responsibilities: z.array(z.string().min(1)).min(1),
    technologies: z.array(z.string().min(1)),
    featured: z.boolean(),
    status: z.string().min(1).optional(),
    githubUrl: z.url().optional(),
    externalUrl: z.url().optional(),
  }),
});

export const collections = { projects };
