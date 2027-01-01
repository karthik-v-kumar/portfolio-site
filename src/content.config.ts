import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

// All words on the site live in src/content. Components only lay them out.

const figure = (image: any) =>
  z.object({
    src: image(),
    alt: z.string(),
    caption: z.string(),
    // A capture of the same screen at phone width, shown on narrow screens.
    phone: image().optional(),
  });

const named = z.object({ name: z.string(), text: z.string() });
const link = z.object({ label: z.string(), href: z.string().url() });

// Which heading a project sits under on the home page.
const group = z.enum(['health', 'own']);

// Two bars drawn to the same scale. "planned" marks a target, not a result.
const compare = z.object({
  title: z.string(),
  rows: z.array(
    z.object({ label: z.string(), value: z.string(), size: z.number(), planned: z.boolean().default(false) }),
  ),
});

const work = defineCollection({
  loader: glob({ pattern: '*.md', base: './src/content/work' }),
  schema: ({ image }) =>
    z.object({
      order: z.number(),
      group,
      // lead: full width. split: image beside text. half: text and a diagram,
      // two to a row. phone: a phone screenshot, two to a row.
      size: z.enum(['lead', 'split', 'half', 'phone']),
      title: z.string(),
      meta: z.string(),
      claim: z.string(),
      links: z.array(link).default([]),
      image: figure(image).optional(),
      // Shown on the home page instead of `image`, where another screen says more.
      cardImage: figure(image).optional(),
      points: z.object({ title: z.string(), items: z.array(z.string()) }).optional(),
      // Why the thing exists, before the problem it solves.
      why: z
        .object({
          title: z.string(),
          paragraphs: z.array(z.string()),
          table: z
            .object({
              columns: z.tuple([z.string(), z.string()]),
              rows: z.array(z.tuple([z.string(), z.string()])),
            })
            .optional(),
          list: z.object({ title: z.string(), items: z.array(named) }).optional(),
        })
        .optional(),
      problem: z.string(),
      howItWorks: z.array(z.string()),
      // A closing line, such as an invitation to talk.
      note: z.string().optional(),
      detail: z
        .object({
          title: z.string(),
          lede: z.string(),
          items: z.array(named).optional(),
          table: z
            .object({
              columns: z.tuple([z.string(), z.string(), z.string()]),
              rows: z.array(z.tuple([z.string(), z.string(), z.string()])),
            })
            .optional(),
          note: z.string(),
          shot: figure(image),
        })
        .optional(),
      // A redrawn layout sketch, used where a screenshot is not allowed.
      sketch: z.object({ alt: z.string(), caption: z.string() }).optional(),
      // A text-box flow diagram, for employer work with no screenshots.
      flow: z
        .object({
          alt: z.string(),
          caption: z.string(),
          steps: z.array(
            z.object({
              label: z.string(),
              items: z.array(z.string()),
              agent: named.optional(),
            }),
          ),
          loop: z
            .object({ from: z.number().int(), to: z.number().int(), short: z.string(), label: z.string() })
            .optional(),
        })
        .optional(),
      featuresTitle: z.string().optional(),
      features: z.array(named).default([]),
      shots: z.array(figure(image)).default([]),
      // How the thing runs on its own, and how AI agents connect to it.
      autonomy: z.object({ title: z.string(), paragraphs: z.array(z.string()) }).optional(),
      // Verified headline numbers, shown as a stat strip. Every value must
      // already be stated on the project's own page.
      stats: z
        .array(z.object({ value: z.string(), label: z.string() }))
        .optional(),
    }),
});

// Employer case studies. No screenshots, no employer name.
const cases = defineCollection({
  loader: glob({ pattern: '*.md', base: './src/content/cases' }),
  schema: z.object({
    order: z.number(),
    title: z.string(),
    summary: z.string(),
    role: z.string(),
    timeframe: z.string(),
    meta: z.string(),
    // Set when the numbers are targets, so they never read as results.
    metricsLabel: z.string().optional(),
    // Every number carries what it is compared with.
    metrics: z.array(z.object({ value: z.string(), label: z.string(), note: z.string() })),
    why: z.array(z.string()),
    builtIntro: z.string(),
    built: z.array(named),
    flow: z.object({
      alt: z.string(),
      caption: z.string(),
      steps: z.array(
        z.object({
          label: z.string(),
          items: z.array(z.string()),
          // An AI agent that works at this step; drawn highlighted.
          agent: named.optional(),
        }),
      ),
      // A dashed arrow from a later step back to an earlier one (1-based).
      loop: z
        .object({ from: z.number().int(), to: z.number().int(), short: z.string(), label: z.string() })
        .optional(),
    }),
    helps: z.array(named),
    drove: z.array(named),
    resultsTitle: z.string().optional(),
    resultsCols: z.tuple([z.string(), z.string()]).optional(),
    results: z.array(z.tuple([z.string(), z.string()])).default([]),
    card: z.object({
      claim: z.string(),
      agents: z.array(named).default([]),
      compare,
      facts: z.array(z.object({ value: z.string(), label: z.string() })).default([]),
    }),
    seo: z.object({ title: z.string(), description: z.string().max(160) }),
  }),
});

const site = defineCollection({
  loader: glob({ pattern: '*.yaml', base: './src/content/site' }),
  schema: z.object({
    name: z.string(),
    positioning: z.string(),
    line: z.string(),
    proof: z.array(z.object({ fact: z.string(), text: z.string(), slug: z.string() })),
    cta: z.object({ work: z.string(), profile: z.string(), linkedin: z.string() }),
    links: z.object({ linkedin: z.string().url(), github: z.string().url() }),
    groups: z.object({
      health: z.object({ title: z.string(), lede: z.string() }),
      own: z.object({ title: z.string(), lede: z.string() }),
    }),
    build: z.object({
      lede: z.string(),
      steps: z.array(named.extend({ link: link.optional() })),
      rulesTitle: z.string(),
      rules: z.array(z.string()),
    }),
    autonomy: z.object({
      title: z.string(),
      lede: z.string(),
      blocks: z.array(
        named.extend({
          text: z.string().optional(),
          bullets: z.array(z.string()).optional(),
        }),
      ),
    }),
    career: z.array(
      z.object({
        role: z.string(),
        company: z.string(),
        dates: z.string(),
        line: z.string(),
        href: z.string().url().optional(),
      }),
    ),
    education: z.string(),
    contact: z.object({
      line: z.string(),
      intro: z.string(),
      form: z.object({
        name: z.string(),
        email: z.string(),
        message: z.string(),
        trap: z.string(),
        send: z.string(),
      }),
      sent: z.object({ title: z.string(), line: z.string(), cta: z.string() }),
      // The reasons api/contact.js can give.
      notSent: z.object({
        title: z.string(),
        reasons: z.object({ check: z.string(), spam: z.string(), failed: z.string() }),
      }),
    }),
    notFound: z.object({ title: z.string(), line: z.string(), cta: z.string() }),
  }),
});

export const collections = { work, cases, site };
