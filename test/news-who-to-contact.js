/**
 * MX-NEWS-EVG-01 /news/who-to-contact-at-mixxea (SEO Desk FINAL copy, 8 Dec 2026).
 * Local only: temporary KV dir, no Redis, no Blob, no Resend.
 * Run: node test/news-who-to-contact.js
 */
const assert = require('assert');
const fs = require('fs');
const http = require('http');
const os = require('os');
const path = require('path');

const tmp = fs.mkdtempSync(path.join(os.tmpdir(), 'mixxea-who-'));
process.env.KV_LOCAL_DIR = tmp;
process.env.CANONICAL_BASE_URL = 'https://www.mixxea.com';
for (const key of ['KV_REST_API_URL', 'KV_REST_API_TOKEN', 'UPSTASH_REDIS_REST_URL', 'UPSTASH_REDIS_REST_TOKEN', 'BLOB_READ_WRITE_TOKEN', 'RESEND_API_KEY']) {
  delete process.env[key];
}

const app = require('../server');
const { renderMarkdown } = require('../src/lib/markdown');

function get(port, urlPath) {
  return new Promise((resolve, reject) => {
    http.get({ host: '127.0.0.1', port, path: urlPath }, (res) => {
      let text = '';
      res.on('data', (chunk) => { text += chunk; });
      res.on('end', () => resolve({ status: res.statusCode, text }));
    }).on('error', reject);
  });
}

const URL = 'https://www.mixxea.com/news/who-to-contact-at-mixxea';

(async () => {
  const server = await new Promise((resolve) => {
    const handle = app.listen(0, '127.0.0.1', () => resolve(handle));
  });
  const port = server.address().port;
  try {
    const res = await get(port, '/news/who-to-contact-at-mixxea');
    assert.strictEqual(res.status, 200, 'post status');
    const html = res.text;
    assert.ok(html.includes('<title>Demos, Bookings, Press: Who to Contact at Mixxea</title>'), 'seo.title');
    assert.ok(html.includes('<meta name="description" content="Sending a demo, booking an artist or writing about Mixxea? Here is where each request goes: the demo form, booking@mixxea.com or press@mixxea.com.">'), 'meta description');
    assert.ok(html.includes(`<link rel="canonical" href="${URL}">`), 'self canonical');
    assert.ok(html.includes('<meta name="robots" content="index,follow">'), 'index,follow');
    assert.ok(html.includes('<meta property="og:image" content="https://www.mixxea.com/og/mixxea-og-r2.jpg">'), 'default og image');
    const h1s = html.match(/<h1[\s>]/g) || [];
    assert.strictEqual(h1s.length, 1, 'one H1');
    assert.ok(html.includes('<h1 class="a-h1 article-title">Demos, bookings and press: who to contact at Mixxea</h1>'), 'H1 = copy H1');
    assert.ok(!html.includes('article-hero'), 'no in-post hero or NEWS placeholder');
    assert.ok(!/FAQPage/.test(html), 'no FAQPage schema');
    const body = html.slice(html.indexOf('article-body'));
    assert.ok(!/<h2[^>]*>FAQ<\/h2>/.test(body), 'no FAQ section');
    for (const h2 of ['Sending music to the label', 'Booking an artist', 'Press and media', 'General label enquiries', 'Listening and following']) {
      assert.ok(body.includes(`<h2>${h2}</h2>`), 'h2 ' + h2);
    }
    for (const mail of ['ar', 'booking', 'press', 'info']) {
      assert.ok(body.includes(`<a href="mailto:${mail}@mixxea.com">${mail}@mixxea.com</a>`), 'mailto ' + mail);
    }
    const ld = [...html.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g)].map((m) => JSON.parse(m[1]));
    const graph = ld.flatMap((d) => d['@graph'] || [d]);
    const post = graph.find((n) => n['@type'] === 'BlogPosting');
    assert.ok(post, 'BlogPosting');
    assert.strictEqual(post.headline, 'Demos, bookings and press: who to contact at Mixxea');
    assert.strictEqual(post.image, 'https://www.mixxea.com/og/mixxea-og-r2.jpg');
    assert.strictEqual(post.datePublished, '2026-12-09');
    assert.strictEqual(post.articleSection, 'Label');
    assert.strictEqual(post.keywords, 'contact, demos, bookings, press, Mixxea Records');
    const crumbs = graph.find((n) => n['@type'] === 'BreadcrumbList');
    assert.deepStrictEqual(crumbs.itemListElement.map((i) => i.name), ['Home', 'News', 'Demos, bookings and press: who to contact at Mixxea']);

    const sitemap = await get(port, '/sitemap.xml');
    assert.ok(sitemap.text.includes(`<loc>${URL}</loc>`), 'sitemap entry');
    const news = await get(port, '/news');
    assert.ok(news.text.includes('href="/news/who-to-contact-at-mixxea"'), 'listed on /news');
    const label = await get(port, '/news/category/label');
    assert.ok(label.text.includes('href="/news/who-to-contact-at-mixxea"'), 'listed on /news/category/label');

    // Existing posts keep their hero.
    const afterglow = await get(port, '/news/afterglow-by-fuad-vol-1');
    assert.ok(afterglow.text.includes('article-hero'), 'AFTERGLOW hero unchanged');

    // mailto allowlist is strict.
    assert.ok(!renderMarkdown('[x](mailto:javascript:alert(1))').includes('href='), 'no javascript mailto');
    assert.ok(!renderMarkdown('[x](javascript:alert(1))').includes('href='), 'no javascript href');
    assert.ok(!renderMarkdown('[x](mailto:)').includes('href='), 'no empty mailto');
    console.log('ok  who-to-contact news post');
  } finally {
    server.close();
    fs.rmSync(tmp, { recursive: true, force: true });
  }
})().catch((e) => {
  console.error(e);
  process.exit(1);
});
