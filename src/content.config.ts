import { defineCollection } from 'astro:content';
import { glob, file } from 'astro/loaders';
import { z } from 'astro/zod';
import { readFileSync, readdirSync } from 'node:fs';
import { PROJECT_CATEGORIES } from './site.config';
import { parseSong } from './lib/song';

const evidenceType = z.enum(['experience', 'project', 'learning']);

/** Four capability areas. Every evidence item must link somewhere on the site. */
const capabilities = defineCollection({
  loader: file('src/data/capabilities.json'),
  schema: z.object({
    order: z.number(),
    name: z.string(),
    /** Self-reported skills; evidence below shows where they come from. */
    skills: z.array(z.string()).min(1),
    evidence: z
      .array(
        z.object({
          type: evidenceType,
          label: z.string(),
          href: z.string().startsWith('/'),
          placeholder: z.boolean().default(false),
        }),
      )
      .min(1),
  }),
});

/** Professional experience. Placeholders until Amir provides his CV. */
const experience = defineCollection({
  loader: file('src/data/experience.json'),
  schema: z.object({
    order: z.number(),
    role: z.string(),
    organisation: z.string(),
    dates: z.string(),
    achievements: z.array(z.string()).default([]),
    placeholder: z.boolean().default(false),
  }),
});

const certifications = defineCollection({
  loader: file('src/data/certifications.json'),
  schema: z.object({
    name: z.string(),
    issuer: z.string(),
    year: z.string().nullable(),
    verifyUrl: z.url().nullable(),
    placeholder: z.boolean().default(false),
  }),
});

const projects = defineCollection({
  loader: glob({ base: './src/content/projects', pattern: '**/*.md' }),
  schema: z.object({
    title: z.string(),
    summary: z.string().max(200),
    categories: z.array(z.enum(PROJECT_CATEGORIES)).min(1),
    status: z.enum(['Professional project', 'Lab', 'Active development', 'Building', 'Prototype', 'Completed', 'Status to confirm']),
    stack: z.array(z.string()).default([]),
    proves: z.string(),
    order: z.number().default(100),
    featured: z.boolean().default(false),
    /** false = card only, no case-study page yet. */
    hasCaseStudy: z.boolean().default(true),
    placeholder: z.boolean().default(false),
    repo: z.url().optional(),
    url: z.url().optional(),
    updated: z.coerce.date(),
  }),
});

const knowledge = defineCollection({
  loader: glob({ base: './src/content/knowledge', pattern: '**/*.md' }),
  schema: z.object({
    title: z.string(),
    summary: z.string().max(200),
    kind: z.enum(['Article', 'Lab', 'Architecture', 'Academy']),
    tags: z.array(z.string()).default([]),
    published: z.coerce.date(),
    /** Written as a draft for Amir to review; shows a badge until he approves. */
    reviewed: z.boolean().default(false),
  }),
});

const pair = z.object({ chord: z.string(), lyric: z.string(), midWord: z.boolean() });

/** Songs are ChordPro (.cho) files, parsed at build time. */
const songs = defineCollection({
  loader: async () => {
    const dir = 'src/content/songs';
    return readdirSync(dir)
      .filter((f) => f.endsWith('.cho'))
      .map((f) => ({ id: f.replace(/\.cho$/, ''), ...parseSong(readFileSync(`${dir}/${f}`, 'utf8')) }));
  },
  schema: z.object({
    title: z.string().min(1),
    subtitle: z.string(),
    artist: z.string(),
    language: z.enum(['fa', 'tr', 'en']),
    key: z.string().min(1),
    tempo: z.string(),
    time: z.string(),
    capo: z.string(),
    // Publication gate: a song without a rights value fails the build.
    rights: z.enum(['own', 'licensed', 'public-domain']),
    rightsNote: z.string(),
    arrangementPlaceholder: z.boolean(),
    sections: z.array(
      z.object({ kind: z.string(), label: z.string(), lines: z.array(z.array(z.array(pair))) }),
    ),
  }),
});

export const collections = { capabilities, experience, certifications, projects, knowledge, songs };
