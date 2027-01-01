# Design rules for karthikvkumar.com

Read this before changing anything visual. Locked on December 29, 2026.

## The brief in five lines

1. **Type.** Geist for everything, large and tight in headlines. No second typeface.
2. **Color.** Near-black ground, warm off-white ink. Blue means "you can click this". Orange means "an AI agent works here", in diagrams and agent names only.
3. **Structure.** Avoid the numbered case-study template with tiny labels and line icons. Aim for a product page that shows the thing working.
4. **Claim.** "I lead AI product and strategy in life sciences, and I design and build software of my own."
5. **Evidence.** Clinical Trial Delta's real change history, and the 477+ people who use the medical insights platform.

## Page order

- Life sciences work comes first on the home page. Personal software follows.
- A project page opens with what it is, then a large picture of the real thing, then the problem and how it works.
- Employer work has no screenshots. Use a number, a diagram, or a redrawn sketch.

## Rules

- Every number says what it is compared with. Dates go beside any figure that changes. Targets are labeled as targets and drawn with a dashed outline.
- Screenshots show public or made-up data. A wide screenshot needs a second capture at phone width (`phone:` in the content file), because the wide one can't be read there.
- Reading text is 16 px or larger, captions 14 px, and nothing is smaller than 14 px.
- Text contrast is at least 4.5:1. Links and buttons are at least 44 px tall.
- Labels use sentence case. No all-caps, no letter-spaced labels, no tag chips, no index numbers. Steps may be numbered when order matters. (Amended Jan 1, 2027 — see below.)
- One main button per screen.
- Corners are square. No gradients, shadows, icon grids, or device frames. (Amended Jan 1, 2027 — see below.)
- Motion is under 300 ms, on hover only, and off when the visitor asks for reduced motion.
- No client JavaScript, analytics, or cookies.

## Amendment — separation treatment (Jan 1, 2027, Karthik's approval)

Karthik approved a structural layer on top of the identity above, in his words so the visuals "make more sense to a reader who has no idea about me." The identity (Geist, near-black ground, blue/orange meanings, imagery) is unchanged. The amendment:

- Major sections sit on alternating full-width background bands (`--band`) so sections stop blending into each other.
- Section headers carry a small-caps, letter-spaced eyebrow label (Work, Personal projects, and equivalents), a larger heading, and a rule under the header block. This overrides the "no all-caps / no letter-spaced labels" rule for eyebrows only; all other labels stay sentence case.
- Homepage projects are numbered in reading order (01, 02, …). This overrides the "no index numbers" rule for the homepage project sequence only.
- Project cards are bordered blocks on a card surface (`--card`); the research hub and the financial planner get larger featured cards.
- Verified numbers already stated on a page may be pulled into big-number stat strips (`stats` in the content file). Never add a number that is not already on the site.
- Screenshots get a framed treatment: strong border plus one subtle drop shadow. This overrides the "no shadows" rule for screenshot frames only; no other shadows, gradients, or rounded corners.

## Where things live

- All copy: `src/content/`. Components only lay it out.
- All styles: `src/styles/global.css`.
- After a change: `npm run build && npm run check:copy`, then look at the page at phone and desktop widths.
