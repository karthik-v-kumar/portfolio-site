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
- Labels use sentence case. No all-caps, no letter-spaced labels, no tag chips, no index numbers. Steps may be numbered when order matters.
- One main button per screen.
- Corners are square. No gradients, shadows, icon grids, or device frames.
- Motion is under 300 ms, on hover only, and off when the visitor asks for reduced motion.
- No client JavaScript, analytics, or cookies.

## Where things live

- All copy: `src/content/`. Components only lay it out.
- All styles: `src/styles/global.css`.
- After a change: `npm run build && npm run check:copy`, then look at the page at phone and desktop widths.
