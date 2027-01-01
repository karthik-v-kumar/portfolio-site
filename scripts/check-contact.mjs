// Runs the contact form's function with a stand-in for the email service, so
// nothing is sent. It reads the built site: run `npm run build` first.
import { test, beforeEach } from 'node:test';
import assert from 'node:assert/strict';
import { POST, GET } from '../api/contact.js';

const PRIVATE = 'private-inbox@example.com';
const person = { name: 'Jane Doe', email: 'jane@example.org', message: 'Hello.\r\n\r\nCould we talk?', subject: '' };

let emails; // what the stand-in was asked to send
let answers; // what it says each time, a success once these run out
let log;
beforeEach(() => {
  [emails, answers, log] = [[], [], []];
  process.env.RESEND_API_KEY = 'test-key';
  process.env.CONTACT_TO = PRIVATE;
  globalThis.fetch = async (url, { headers, body }) => {
    emails.push({ url, headers, ...JSON.parse(body) });
    const [status, json] = answers.shift() ?? [200, { id: '1' }];
    return Response.json(json, { status });
  };
  console.error = (...words) => log.push(words.join(' '));
});

const post = (fields) =>
  POST(new Request('https://site.test/api/contact', { method: 'POST', body: new URLSearchParams({ ...person, ...fields }) }));

// The message came back in the form, with this reason and no other
async function returned(res, status, reason) {
  assert.equal(res.status, status);
  const page = await res.text();
  const shown = [...page.matchAll(/data-reason="(\w+)"( hidden)?/g)].filter((m) => !m[2]).map((m) => m[1]);
  assert.deepEqual(shown, [reason]);
  assert.ok(!page.includes(PRIVATE));
  return page;
}

test('a message is emailed once, and a reply goes to the person who wrote it', async () => {
  const res = await post();
  assert.deepEqual([res.status, res.headers.get('location')], [303, '/message-sent']);
  assert.equal(emails.length, 1);
  const [{ url, headers, to, reply_to, subject, text }] = emails;
  assert.deepEqual([url, to, reply_to], ['https://api.resend.com/emails', PRIVATE, 'jane@example.org']);
  assert.equal(headers.Authorization, 'Bearer test-key');
  assert.equal(subject, 'Message from Jane Doe on karthikvkumar.com');
  assert.equal(text, 'Name: Jane Doe\nEmail: jane@example.org\n\nHello.\n\nCould we talk?\n');
});

test('the same message has the same key, and another message has another', async () => {
  await post();
  await post();
  await post({ message: 'Something else' });
  const keys = emails.map((e) => e.headers['Idempotency-Key']);
  assert.equal(keys[0], keys[1]);
  assert.notEqual(keys[0], keys[2]);
});

test('a double click waits for the first one instead of failing', async () => {
  answers = [[409, { name: 'concurrent_idempotent_requests' }]];
  assert.equal((await post()).headers.get('location'), '/message-sent');
  assert.equal(emails.length, 2);
});

test('a message as long as the form allows is accepted, line breaks included', async () => {
  assert.equal((await post({ message: 'a\r\n'.repeat(2499) + 'ab' })).status, 303);
  await returned(await post({ message: 'a'.repeat(5001) }), 400, 'check');
});

test('a missing or mistyped field is asked for, and nothing is sent', async () => {
  for (const wrong of [{ name: ' ' }, { email: '' }, { message: '\r\n' }, { email: 'jane' }, { email: 'jane@example' }, { email: 'a@b.co, c@d.co' }])
    await returned(await post(wrong), 400, 'check');
  const notAForm = new Request('https://site.test/api/contact', { method: 'POST', body: '{}', headers: { 'Content-Type': 'application/json' } });
  await returned(await POST(notAForm), 400, 'check');
  assert.equal(emails.length, 0);
});

test('a name cannot add lines to the subject', async () => {
  await post({ name: 'Jane\r\nBcc: someone@example.net' });
  assert.equal(emails[0].subject, 'Message from Jane Bcc: someone@example.net on karthikvkumar.com');
});

test('the hidden field stops a message, and the person can send it again', async () => {
  const page = await returned(await post({ subject: 'SEO offer' }), 400, 'spam');
  assert.equal(emails.length, 0);
  assert.ok(page.includes('value="Jane Doe"') && page.includes('Could we talk?</textarea>'));
  assert.ok(!page.includes('SEO offer'));
});

test('what a person typed comes back as text, never as markup', async () => {
  const page = await returned(
    await post({ name: '"><img src=x>', email: 'no', message: "</textarea><script>alert(1)</script> $& $' &amp;" }),
    400,
    'check',
  );
  assert.ok(page.includes('name="name" value="&#34;&#62;&#60;img src=x&#62;"'));
  assert.ok(page.includes(">&#60;/textarea&#62;&#60;script&#62;alert(1)&#60;/script&#62; $&#38; $' &#38;amp;</textarea>"));
  assert.ok(!page.includes('<script'));
});

test('if the email service refuses, the person is told and the private address stays private', async () => {
  answers = [[403, { name: 'validation_error', message: `You can only send testing emails to your own address (${PRIVATE}).` }]];
  const page = await returned(await post(), 502, 'failed');
  assert.ok(page.includes('value="jane@example.org"'));
  assert.deepEqual(log, ['Contact form: Resend answered 403 validation_error']);
});

test('without its settings it says the message was not sent', async () => {
  delete process.env.CONTACT_TO;
  await returned(await post(), 502, 'failed');
  assert.equal(emails.length, 0);
});

test('opening the address itself leads to the form', () => {
  assert.equal(GET().headers.get('location'), '/#contact');
});
