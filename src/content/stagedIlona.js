/**
 * Staged content for Ilona Maras (artist profile + roster news post).
 *
 * STAGED, NOT LIVE. Both records live in code only; nothing is written to
 * Redis or Blob. They are shown only on Vercel preview deployments
 * (VERCEL_ENV === 'preview'). On production, and anywhere else, the artist is
 * not added and the news post stays status 'draft', so both answer 404 and
 * stay out of /news, the roster and the sitemap.
 *
 * Go-live (needs Fuad's written EXECUTE): set ILONA_LIVE = true below (artist
 * becomes visible everywhere) and change the post's status to 'published'
 * with the publish day in date / publishedAt / updatedAt. Or do it by hand in
 * the admin, which writes to Redis instead.
 */

const ILONA_LIVE = false;

function isPreview(env = process.env) {
  return env.VERCEL_ENV === 'preview';
}

function showStaged(env = process.env) {
  return ILONA_LIVE || isPreview(env);
}

// Bio aligned with the final captions (BEA, ILONA_FINAL_CAPTIONS_2026-12-14.md):
// "Montenegrin roots" (not "Montenegrin-born"), "Resident DJ at Hive", no "15+ years".
const ILONA_BIO = [
  'Ilona Maras is a Zurich-based techno DJ and producer with Montenegrin roots. She plays raw, peak-time techno with acid and Eastern melodies, and is a Resident DJ at Hive, with releases on Get Physical, Filth on Acid, We Are The Brave, Volta and MJA the Vision.',
  'She has performed at events such as Street Parade Zurich and We Love Techno Switzerland.',
].join('\n\n');

const ILONA_ARTIST = {
  id: 'ilona-maras',
  slug: 'ilona-maras',
  name: 'Ilona Maras',
  status: 'signed',
  type: 'booking',
  genre: 'Peak-time / Raw Techno',
  city: 'Zurich',
  country: 'CH',
  bio: ILONA_BIO,
  description: 'Ilona Maras is a Zurich-based techno DJ and producer playing raw, peak-time techno. Mixxea artist profile and booking enquiries via booking@mixxea.com.',
  instagram: 'https://instagram.com/ilonamaras',
  soundcloud: 'https://soundcloud.com/ilonamaras',
  bookingEmail: 'booking@mixxea.com',
  bookable: true,
  onRoster: true,
  featured: 4,
  photo: '/img/roster/ilona-maras.webp',
  photoAlt: 'Ilona Maras, portrait',
};

// Press blurb from ILONA_ANNOUNCEMENT.md (Jack, 9 Dec 2026), laid out like the
// Wally Lopez roster post and aligned with the final captions (BEA,
// ILONA_FINAL_CAPTIONS_2026-12-14.md): "Montenegrin roots" instead of "Born in
// Montenegro", "Resident DJ at Hive" instead of "Hive Club Zurich", the
// "more than 15 years" paragraph removed, booking only. The blurb's closing
// "request availability" line is
// replaced by the Wally-style booking line with the public booking CTA.
const ILONA_NEWS_BODY = `FreqVault, the booking brand of Mixxea Records, now handles international bookings for Zurich-based techno DJ and producer Ilona Maras.

With Montenegrin roots, Ilona plays raw, peak-time techno with acid and Eastern melodies, and is a Resident DJ at Hive.

Her releases include Get Physical, Filth on Acid, We Are The Brave, Volta and MJA the Vision. She has performed at events such as Street Parade Zurich and We Love Techno Switzerland.
Event promoters, festivals, clubs, and private event organizers can now submit booking inquiries through our agency.

For bookings and availability, please contact [booking@mixxea.com](mailto:booking@mixxea.com).`;

const ILONA_NEWS_POST = {
  id: 'post-code-ilona-maras-joins-the-mixxea-artist-roster',
  slug: 'ilona-maras-joins-the-mixxea-artist-roster',
  previousSlugs: [],
  title: 'Ilona Maras Joins the Mixxea Artist Roster',
  excerpt: '',
  body: ILONA_NEWS_BODY,
  category: 'agency',
  tags: ['Ilona Maras', 'roster', 'bookings', 'techno'],
  artistIds: [],
  artist: 'Ilona Maras',
  author: 'Mixxea Team',
  // Post date: 14 Dec 2026. Status stays 'draft' (and ILONA_LIVE false) until go-live.
  date: '2026-12-14',
  status: 'draft',
  publishedAt: '2026-12-14T00:00:00.000Z',
  image: '/img/news/ilona-maras-16x9.jpg',
  imageAlt: 'Ilona Maras',
  cover: {
    url: '/img/news/ilona-maras-16x9.webp',
    thumbUrl: '',
    alt: 'Ilona Maras',
    w: 1000,
    h: 562,
  },
  seo: {
    title: 'Ilona Maras Joins the Mixxea Artist Roster | Mixxea Records',
    description: 'Zurich-based techno DJ and producer Ilona Maras joins the Mixxea artist roster for international bookings. Bookings: booking@mixxea.com.',
  },
  relatedReleaseIds: [],
  createdAt: '2026-12-14T00:00:00.000Z',
  updatedAt: '2026-12-14T00:00:00.000Z',
  rev: 1,
};

function withStagedArtists(artists, env = process.env) {
  const list = Array.isArray(artists) ? artists.slice() : [];
  if (!showStaged(env)) return list;
  const exists = list.some((a) => a && (
    String(a.slug || '').toLowerCase() === ILONA_ARTIST.slug ||
    String(a.id || '').toLowerCase() === ILONA_ARTIST.id ||
    String(a.name || '').trim().toLowerCase() === 'ilona maras'
  ));
  if (!exists) list.push({ ...ILONA_ARTIST });
  return list;
}

function stagedCodePosts(env = process.env) {
  if (showStaged(env)) {
    // Preview (or go-live): visible now.
    return [{ ...ILONA_NEWS_POST, status: 'published', publishedAt: ILONA_NEWS_POST.publishedAt || ILONA_NEWS_POST.createdAt }];
  }
  return [{ ...ILONA_NEWS_POST }];
}

module.exports = {
  ILONA_LIVE,
  ILONA_ARTIST,
  ILONA_NEWS_POST,
  ILONA_NEWS_BODY,
  isPreview,
  showStaged,
  withStagedArtists,
  stagedCodePosts,
};
