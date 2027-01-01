// Emails a message from the contact form to Karthik.
//
// This repository is public, so nothing private is in it. Two settings in the
// Vercel project hold that: CONTACT_TO, the address the messages go to, and
// RESEND_API_KEY, a key that can only send email.
//
// The site has no scripts, so every answer is a page: /message-sent, or
// /message-not-sent with the reason and the person's own words still in the form.
import { createHash } from 'node:crypto';
import { readFile } from 'node:fs/promises';
import { setTimeout as wait } from 'node:timers/promises';
import { LIMITS } from '../src/lib/contact.js';

// Resend's own sending address. It delivers only to the address the Resend
// account was opened with, so CONTACT_TO has to be that one.
const FROM = 'karthikvkumar.com <onboarding@resend.dev>';

const EMAIL = /^[^\s@,;:<>()"]+@[^\s@,;:<>()"]+\.[^\s@,;:<>()"]+$/;

export async function POST(request) {
  const form = await request.formData().catch(() => new FormData());
  const field = (name) => String(form.get(name) ?? '').trim();
  const fields = {
    // One line, because the name goes in the email's subject
    name: field('name').replace(/[\s\p{Cc}]+/gu, ' '),
    email: field('email'),
    // Browsers send a line break as two characters, but count it as one
    message: field('message').replaceAll('\r\n', '\n'),
  };

  if (field('subject')) return notSent('spam', 400, fields);
  const filledIn = Object.keys(LIMITS).every((k) => fields[k] && fields[k].length <= LIMITS[k]);
  if (!filledIn || !EMAIL.test(fields.email)) return notSent('check', 400, fields);

  try {
    await send(fields);
  } catch (error) {
    console.error('Contact form:', error.message);
    return notSent('failed', 502, fields);
  }
  return goTo('/message-sent');
}

// Someone who opens this address itself wants the form
export const GET = () => goTo('/#contact');

const goTo = (path) => new Response(null, { status: 303, headers: { Location: path } });

async function send({ name, email, message }) {
  const { RESEND_API_KEY, CONTACT_TO } = process.env;
  if (!RESEND_API_KEY || !CONTACT_TO) throw new Error('RESEND_API_KEY and CONTACT_TO are not both set in Vercel');

  const body = JSON.stringify({
    from: FROM,
    to: CONTACT_TO,
    reply_to: email,
    subject: `Message from ${name} on karthikvkumar.com`,
    text: `Name: ${name}\nEmail: ${email}\n\n${message}\n`,
  });

  for (let tries = 1; ; tries++) {
    const res = await fetch('https://api.resend.com/emails', {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${RESEND_API_KEY}`,
        'Content-Type': 'application/json',
        // The same message again, from a reload, is not emailed twice
        'Idempotency-Key': createHash('sha256').update(body).digest('hex'),
      },
      body,
      signal: AbortSignal.timeout(10_000),
    });
    if (res.ok) return;

    const { name: problem } = await res.json().catch(() => ({}));
    // A double click sends it twice at once. The second is turned away until the
    // first is done, and then gets the first one's answer.
    if (problem !== 'concurrent_idempotent_requests' || tries === 5) {
      // Only the error's name: its full text can include the private address
      throw new Error(`Resend answered ${res.status} ${problem}`);
    }
    await wait(1000);
  }
}

const esc = (text) => text.replace(/[&<>"]/g, (c) => `&#${c.charCodeAt(0)};`);

async function notSent(reason, status, { name, email, message }) {
  const page = await readFile(new URL('../dist/message-not-sent.html', import.meta.url), 'utf8');
  const html = [
    [`data-reason="${reason}" hidden`, `data-reason="${reason}"`],
    ['name="name"', `name="name" value="${esc(name)}"`],
    ['name="email"', `name="email" value="${esc(email)}"`],
    ['</textarea>', `${esc(message)}</textarea>`],
  ].reduce((text, [from, to]) => text.replace(from, () => to), page);
  return new Response(html, {
    status,
    headers: { 'Content-Type': 'text/html; charset=utf-8', 'Cache-Control': 'no-store' },
  });
}
