import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

const projects = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/projects' }),
  schema: z.object({
    title: z.string(),
    kind: z.enum(['game', 'tool', 'script']),
    description: z.string().max(160),
    tags: z.array(z.string()).default([]),
    // 'wip', 'archived' ou une version libre (ex. 'V1')
    status: z.string().default('wip'),
    repo: z.url().optional(),
    demo: z.url().optional(),
    playable: z.boolean().default(false),
    date: z.coerce.date(),
    draft: z.boolean().default(false),
  }),
});

const cv = defineCollection({
  loader: glob({ pattern: '*.yaml', base: './src/data/cv' }),
  schema: z.object({
    profile: z.object({
      name: z.string(),
      role: z.string(),
      location: z.string().optional(),
      summary: z.string(),
      languages: z
        .array(z.object({ label: z.string(), level: z.string(), learning: z.boolean().default(false) }))
        .default([]),
    }),
    skills: z.array(
      z.object({
        label: z.string(),
        note: z.string().optional(),
        tags: z.array(z.string()).default([]),
        learning: z.array(z.string()).default([]),
      }),
    ),
    experiences: z
      .array(
        z.object({
          title: z.string(),
          org: z.string(),
          location: z.string().optional(),
          start: z.string().optional(),
          end: z.string().optional(),
          context: z.string().optional(),
          details: z.array(z.string()).default([]),
        }),
      )
      .default([]),
    education: z
      .array(
        z.object({
          title: z.string(),
          org: z.string(),
          location: z.string().optional(),
          start: z.string().optional(),
          end: z.string().optional(),
        }),
      )
      .default([]),
    certifications: z
      .array(
        z.object({
          title: z.string(),
          org: z.string(),
          year: z.string(),
        }),
      )
      .default([]),
  }),
});

export const collections = { projects, cv };
