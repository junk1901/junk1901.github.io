import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';
import { caseCategories, caseStatuses, caseTypes, projectTags } from './data/taxonomy.ts';

const ids = z.array(z.string()).min(1);
const month = z.string().regex(/^\d{4}-\d{2}(-\d{2})?$/);

const projects = defineCollection({
  loader: glob({ pattern: '*.mdx', base: './src/content/projects' }),
  schema: z.strictObject({
    title: z.string(),
    headline: z.string(),
    description: z.string(),
    period: z.string(),
    start: month,
    end: month,
    type: z.enum(['team', 'personal', 'education']),
    typeLabel: z.string(),
    role: z.string(),
    tags: z.array(z.enum(projectTags)).min(1),
    tech: z.array(z.string()).min(3),
    featured: z.boolean(),
    order: z.number().int(),
    results: z.array(z.string()).min(1),
    repository: z.strictObject({
      visibility: z.enum(['public', 'private', 'none']),
      url: z.url().optional(),
      note: z.string(),
    }),
    verificationNote: z.string(),
    metricIds: ids,
    evidenceIds: ids,
    relatedCaseIds: ids,
  }),
});

const troubleshooting = defineCollection({
  loader: glob({ pattern: '*.mdx', base: './src/content/troubleshooting' }),
  schema: z.strictObject({
    caseId: z.string().regex(/^TS-\d{2}$/),
    title: z.string(),
    titleKo: z.string(),
    description: z.string(),
    projectId: z.string(),
    caseType: z.enum(caseTypes),
    categories: z.array(z.enum(caseCategories)).min(1),
    tech: z.array(z.string()).min(1),
    environment: z.string(),
    status: z.enum(caseStatuses),
    problem: z.string(),
    action: z.string(),
    result: z.string(),
    caveat: z.string(),
    featured: z.boolean().default(false),
    order: z.number().int(),
    metricIds: z.array(z.string()),
    evidenceIds: ids,
    relatedCaseIds: ids,
  }),
});

export const collections = { projects, troubleshooting };
