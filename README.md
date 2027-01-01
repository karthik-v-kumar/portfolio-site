# portfolio-site
Personal portfolio of Karthik Kumar — AI product leader in life sciences who builds and ships.

Live at [karthikvkumar.com](https://karthikvkumar.com). Design rules: [DESIGN.md](DESIGN.md). Original build spec: [BUILD_BRIEF.md](BUILD_BRIEF.md).

## Stack

Astro (static output) and hand-written CSS. No CSS framework, no component library, no client JavaScript.

- `src/content/` — every word on the site, as content collections. Copy edits never touch components.
- `src/styles/global.css` — all styles: tokens, type, layout.
- `src/assets/fonts/` — self-hosted Geist (SIL OFL).
- `api/contact.js` — the one piece of server code. It emails what people send through the contact form.
- `scripts/check-copy.mjs` — fails if a banned phrase from the brief, or any email address, reaches the built HTML.
- `scripts/check-contact.mjs` — tests the contact form with a stand-in for the email service, so nothing is sent.

## Run

```bash
npm install
```

```bash
npm run dev
```

```bash
npm run build && npm run check:copy && npm run check:contact
```

## Contact form

The form at the foot of every page posts to `api/contact.js`, a Vercel function that sends the message on through [Resend](https://resend.com). It needs two settings in the Vercel project. This repository is public, so neither of them belongs in it.

| Setting | What it holds |
| --- | --- |
| `RESEND_API_KEY` | A Resend key with "Sending access", which can send email and do nothing else. |
| `CONTACT_TO` | The address the messages go to. It has to be the address the Resend account was opened with, because the form sends from Resend's own address, which delivers nowhere else. |

Vercel gives new settings only to new deployments, so redeploy after changing one. Until both are there, the form tells people that their message was not sent. `npm run dev` shows the form but cannot send from it.
