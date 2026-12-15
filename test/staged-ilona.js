/**
 * Staged Ilona Maras content: visible on preview deployments only, hidden on
 * production (and anywhere VERCEL_ENV is not 'preview') until go-live.
 * DB_MODE=memory, no Redis, no Blob.
 */
const { spawn } = require('child_process');
const path = require('path');
const assert = require('assert');

const ROOT = path.join(__dirname, '..');
const ARTIST = '/artists/ilona-maras';
const POST = '/news/ilona-maras-joins-the-mixxea-artist-roster';

function start(port, vercelEnv) {
  const env = { ...process.env, PORT: String(port), DB_MODE: 'memory', NODE_ENV: 'test' };
  delete env.KV_REST_API_URL; delete env.KV_REST_API_TOKEN;
  delete env.UPSTASH_REDIS_REST_URL; delete env.UPSTASH_REDIS_REST_TOKEN;
  if (vercelEnv) env.VERCEL_ENV = vercelEnv; else delete env.VERCEL_ENV;
  const child = spawn(process.execPath, ['server.js'], { cwd: ROOT, env, stdio: ['ignore', 'pipe', 'pipe'] });
  return new Promise((resolve, reject) => {
    const timer = setTimeout(() => reject(new Error('server did not start')), 15000);
    child.stdout.on('data', (d) => { if (/running|listening|started|http/i.test(String(d))) { clearTimeout(timer); resolve(child); } });
    child.on('exit', (code) => { clearTimeout(timer); reject(new Error('server exited ' + code)); });
    setTimeout(() => { clearTimeout(timer); resolve(child); }, 2500);
  });
}

async function get(port, p) {
  const res = await fetch('http://127.0.0.1:' + port + p);
  return { status: res.status, text: await res.text() };
}

async function main() {
  const staged = require('../src/content/stagedIlona');
  assert.strictEqual(staged.ILONA_LIVE, false, 'ILONA_LIVE must stay false until Fuad EXECUTE');
  const text = staged.ILONA_NEWS_BODY + ' ' + staged.ILONA_ARTIST.bio + ' ' + staged.ILONA_ARTIST.description;
  for (const bad of [/manage/i, /exclusiv/i, /represent/i, /licen[cs]/i, /collecting societ/i, /PRO\b/, /UCMR|UPFR/]) {
    assert.ok(!bad.test(text), 'forbidden wording ' + bad);
  }
  assert.ok(staged.ILONA_NEWS_BODY.includes('mailto:booking@mixxea.com'), 'booking CTA');
  // Aligned with ILONA_FINAL_CAPTIONS_2026-12-14.md
  for (const bad of [/Montenegrin-born/i, /Born in Montenegro/i, /15\+? ?years/i, /Hive Club/i, /Reload/]) {
    assert.ok(!bad.test(text), 'caption rule ' + bad);
  }
  assert.ok(/Montenegrin roots/.test(staged.ILONA_ARTIST.bio) && /Montenegrin roots/.test(staged.ILONA_NEWS_BODY), 'Montenegrin roots');
  assert.ok(/Resident DJ at Hive/.test(staged.ILONA_ARTIST.bio) && /Resident DJ at Hive/.test(staged.ILONA_NEWS_BODY), 'Resident DJ at Hive');
  assert.strictEqual(staged.ILONA_NEWS_POST.date, '2026-12-15', 'post date');
  assert.strictEqual(staged.ILONA_NEWS_POST.publishedAt, '2026-12-15T00:00:00.000Z', 'publishedAt');
  assert.strictEqual(staged.ILONA_NEWS_POST.updatedAt, '2026-12-15T00:00:00.000Z', 'updatedAt');
  assert.strictEqual(staged.ILONA_NEWS_POST.status, 'draft', 'post stays draft');

  let checks = 0;
  const ok = (c, m) => { assert.ok(c, m); checks++; };

  // Production-like (no VERCEL_ENV) and explicit production: hidden.
  for (const [port, envName] of [[3911, ''], [3912, 'production']]) {
    const srv = await start(port, envName);
    try {
      ok((await get(port, ARTIST)).status === 404, envName + ' artist hidden');
      ok((await get(port, POST)).status === 404, envName + ' post hidden');
      const news = await get(port, '/news');
      ok(!news.text.includes('ilona-maras'), envName + ' /news lists no Ilona');
      const roster = await get(port, '/electronic-music-artists');
      ok(!/ilona/i.test(roster.text), envName + ' roster lists no Ilona');
      const home = await get(port, '/');
      ok(!/ilona/i.test(home.text), envName + ' home lists no Ilona');
      const map = await get(port, '/sitemap.xml');
      ok(!/ilona/i.test(map.text), envName + ' sitemap lists no Ilona');
      ok((await get(port, '/api/news')).text.indexOf('ilona-maras') === -1, envName + ' api news no Ilona');
      ok((await get(port, '/artists/wally-lopez')).status === 200, envName + ' wally still 200');
    } finally { srv.kill(); }
  }

  // Preview: visible.
  {
    const port = 3913;
    const srv = await start(port, 'preview');
    try {
      const a = await get(port, ARTIST);
      ok(a.status === 200, 'preview artist 200');
      ok(a.text.includes('Ilona Maras') && a.text.includes('Zurich, CH') && a.text.includes('Peak-time / Raw Techno'), 'preview artist facts');
      ok(a.text.includes('/img/roster/ilona-maras.webp'), 'preview artist photo');
      ok(a.text.includes('https://instagram.com/ilonamaras') && a.text.includes('https://soundcloud.com/ilonamaras'), 'preview artist links');
      ok(a.text.includes('Book this artist'), 'preview artist bookable');
      const p = await get(port, POST);
      ok(p.status === 200, 'preview post 200');
      ok(p.text.includes('Ilona Maras Joins the Mixxea Artist Roster'), 'preview post title');
      ok(p.text.includes('mailto:booking@mixxea.com'), 'preview post CTA');
      ok(a.text.includes('with Montenegrin roots') && a.text.includes('Resident DJ at Hive'), 'preview artist copy');
      ok(p.text.includes('now handles international bookings') && p.text.includes('Montenegrin roots') && p.text.includes('Resident DJ at Hive'), 'preview post copy');
      ok(!/Born in Montenegro|15 years|Hive Club/i.test(a.text + p.text), 'preview copy rules');
      ok(p.text.includes('15 Dec 2026') && !p.text.includes('14 Dec 2026'), 'preview post date 15 Dec 2026');
      ok((await get(port, '/news')).text.includes('ilona-maras-joins'), 'preview /news lists post');
      ok(/ilona/i.test((await get(port, '/electronic-music-artists')).text), 'preview roster lists Ilona');
      for (const img of ['/img/roster/ilona-maras.webp', '/img/roster/ilona-maras-400.webp', '/img/news/ilona-maras-16x9.webp', '/img/news/ilona-maras-16x9.jpg']) {
        ok((await get(port, img)).status === 200, 'image ' + img);
      }
    } finally { srv.kill(); }
  }
  console.log('staged-ilona: ' + checks + ' checks passed');
}

main().then(() => process.exit(0)).catch((e) => { console.error(e); process.exit(1); });
