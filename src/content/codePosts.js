/**
 * News posts kept in code (not in Redis) so they ship only with a merge.
 * They are scheduled: production shows them from publishedAt onward.
 * Preview deployments show them right away for review.
 * Copy source: ARIA, MIXXEA_WEB_CONTENT_30Oct_2026 (Google Doc 1NJ91GFSmg62WDXZcPYQx7KLG8TMe0C1nlV496SFClB0).
 */

const AFTERGLOW_BODY = `AFTERGLOW by FUAD Vol. 1 is on the Mixxea Records YouTube channel.

The one-hour DJ mix moves through organic house, Afro house, indie dance and tech house. It opens with Paulor — Gerlach and closes with Soulfeed — Like You.

Tracks along the way include Kasmet, Calior — Higher; Trilucid, Thysma — Strings Of Light; Jerome Robins — Yeke Yeke; Italo Deviance — Purple Galaxy (Red Axes Remix); Craig Leo — After The Drum; and Andrea Govoni — RAW. The full tracklist with timestamps is in the YouTube description.

**Watch:** https://youtu.be/Q-rlLHOY9xQ

Credit: Mixxea Records.

Producers can send music through [mixxea.com/submit-demo](https://www.mixxea.com/submit-demo). For bookings, email [booking@mixxea.com](mailto:booking@mixxea.com).`;

const BODY = `Mixxea Records is open for demos.

Our A&R team listens for electronic club music: techno, house, ambient, bass and leftfield, the same ground as the Mixxea catalogue. Unreleased, exclusive music is preferred.

**How to send a demo**

Use the submission form at [www.mixxea.com/submit-demo](https://www.mixxea.com/submit-demo). It takes a few minutes:

1. Your artist name, email, country and a Spotify, SoundCloud or other profile link.
2. The track: title, genre, BPM and a private download link (WeTransfer, Dropbox or Google Drive). The form does not take file uploads.
3. Writers, samples and your confirmation, plus a short note on the track: the mood, where it sits, and what you want a listener to hear.

**What happens next**

Every submission goes to Mixxea A&R. Sending a demo does not promise a release, and no track is released or distributed without a signed agreement.

While you're here, browse the catalogue on our [Releases page](https://www.mixxea.com/releases).

Bookings, holds and management inquiries go through the agency, not the demo form: [booking@mixxea.com](mailto:booking@mixxea.com)

[**Submit a demo →**](https://www.mixxea.com/submit-demo)`;

const WHO_TO_CONTACT_BODY = `Mixxea works on two fronts. Mixxea Records is the electronic music label, and the agency side looks after artist bookings and artist management. Each kind of request has its own inbox or form, so it lands with the right people the first time.

## Sending music to the label

Producers send demos through the form at [mixxea.com/submit-demo](https://www.mixxea.com/submit-demo). Add a private download link from WeTransfer, Dropbox or Google Drive; the form does not accept file uploads. For what A&R listens for and what happens after you submit, read [Demo submissions are open](/news/mixxea-records-demo-submissions-open). Questions about a submission go to [ar@mixxea.com](mailto:ar@mixxea.com).

A demo is a first listen, not a release offer.

## Booking an artist

Promoters, venues and event teams email [booking@mixxea.com](mailto:booking@mixxea.com). Holds and management questions go to the same address, not to the demo form.

A good first message names the date, city and venue, plus your offer details. You can also start from the [artist roster](/electronic-music-artists): each artist profile has a Book this artist button that opens an enquiry with that artist already selected.

To see how the agency works, visit [Booking agency](/booking-agency) and [Artist management](/artist-management).

## Press and media

Journalists, editors and media teams write to [press@mixxea.com](mailto:press@mixxea.com).

## General label enquiries

For anything else about Mixxea Records, write to [info@mixxea.com](mailto:info@mixxea.com).

## Listening and following

New and catalogue music sits on the [Releases](/releases) page. Mixxea Records is also on Beatport, Spotify, SoundCloud and YouTube; the links are in the site footer. Label and agency updates appear here in [News](/news).`;

const CODE_POSTS = [
  {
    id: 'post-code-mixxea-records-demo-submissions-open',
    slug: 'mixxea-records-demo-submissions-open',
    previousSlugs: [],
    title: 'Mixxea Records Is Listening: Demo Submissions Are Open',
    excerpt: '',
    body: BODY,
    category: 'label',
    tags: ['demos', 'A&R', 'Mixxea Records'],
    artistIds: [],
    artist: '',
    author: 'Mixxea Records',
    date: '2026-10-30',
    status: 'scheduled',
    publishedAt: '2026-10-30T10:00:00.000Z', // Fri 30 Oct 2026, 12:00 EET
    image: '/img/news/mixxea-demo-submissions-16x9.jpg',
    imageAlt: 'Mixxea Records Is Listening: Demo Submissions Are Open',
    cover: {
      url: '/img/news/mixxea-demo-submissions-16x9.webp',
      thumbUrl: '',
      alt: 'Mixxea Records Is Listening: Demo Submissions Are Open',
      w: 1920,
      h: 1080,
    },
    ogImage: 'https://www.mixxea.com/og/og-news-demo-submissions.jpg',
    seo: {
      ogImage: 'https://www.mixxea.com/og/og-news-demo-submissions.jpg',
      title: 'Mixxea Records Is Listening: Demo Submissions Are Open',
      description: 'Mixxea Records A&R is open for demos. Send electronic club music as a private download link with a short note through the submission form.',
    },
    relatedReleaseIds: [],
    createdAt: '2026-10-28T00:00:00.000Z',
    updatedAt: '2026-10-30T10:00:00.000Z',
    rev: 1,
  },
  {
    // Published on Fuad's written EXECUTE (8 Dec 2026).
    id: 'post-code-afterglow-by-fuad-vol-1',
    slug: 'afterglow-by-fuad-vol-1',
    previousSlugs: [],
    title: 'AFTERGLOW by FUAD Vol. 1: a one-hour DJ mix on YouTube',
    excerpt: '',
    body: AFTERGLOW_BODY,
    category: 'label',
    tags: ['DJ mix', 'YouTube', 'Mixxea Records', 'FUAD'],
    artistIds: [],
    artist: '',
    author: 'Mixxea Records',
    date: '2026-12-08',
    status: 'published',
    publishedAt: '2026-12-08T20:00:00.000Z',
    image: '/img/news/afterglow-by-fuad-vol-1.jpg',
    imageAlt: 'AFTERGLOW by FUAD Vol. 1',
    cover: {
      url: '/img/news/afterglow-by-fuad-vol-1.webp',
      thumbUrl: '',
      alt: 'AFTERGLOW by FUAD Vol. 1',
      w: 1600,
      h: 1600,
    },
    ogImage: '/og/og-news-afterglow-by-fuad-vol-1.jpg',
    seo: {
      ogImage: '/og/og-news-afterglow-by-fuad-vol-1.jpg',
      title: 'AFTERGLOW by FUAD Vol. 1: a one-hour DJ mix on YouTube',
      description: 'AFTERGLOW by FUAD Vol. 1 is a one-hour DJ mix of organic house, Afro house, indie dance and tech house on the Mixxea Records YouTube channel.',
    },
    relatedReleaseIds: [],
    createdAt: '2026-11-09T00:00:00.000Z',
    updatedAt: '2026-12-08T20:00:00.000Z',
    rev: 2,
  },
  {
    // MX-NEWS-EVG-01. Copy: SEO Desk FINAL 8 Dec 2026
    // (/workspace/seo-aeo-desk/copy/2026-12-08-mixxea-news-who-to-contact-at-mixxea-final.md).
    // Date = actual publish day. Set to 2026-12-08 for the draft; UPDATE date, publishedAt and
    // updatedAt to the merge day if it goes live later. The FAQ section and FAQPage are left off
    // (SIA to decide). No hero image; default OG image.
    id: 'post-code-who-to-contact-at-mixxea',
    slug: 'who-to-contact-at-mixxea',
    previousSlugs: [],
    title: 'Demos, bookings and press: who to contact at Mixxea',
    excerpt: '',
    body: WHO_TO_CONTACT_BODY,
    category: 'label',
    tags: ['contact', 'demos', 'bookings', 'press', 'Mixxea Records'],
    artistIds: [],
    artist: '',
    author: 'Mixxea Records',
    date: '2026-12-09',
    status: 'published',
    publishedAt: '2026-12-09T00:00:00.000Z',
    hideHero: true,
    ogImage: 'https://www.mixxea.com/og/mixxea-og-r2.jpg',
    seo: {
      ogImage: 'https://www.mixxea.com/og/mixxea-og-r2.jpg',
      title: 'Demos, Bookings, Press: Who to Contact at Mixxea',
      description: 'Sending a demo, booking an artist or writing about Mixxea? Here is where each request goes: the demo form, booking@mixxea.com or press@mixxea.com.',
    },
    relatedReleaseIds: [],
    createdAt: '2026-12-08T00:00:00.000Z',
    updatedAt: '2026-12-09T00:00:00.000Z',
    rev: 1,
  },
];

function withCodePosts(news) {
  const list = Array.isArray(news) ? news.slice() : [];
  const preview = process.env.VERCEL_ENV === 'preview';
  for (const post of CODE_POSTS) {
    if (list.some((item) => item && (item.slug === post.slug || item.id === post.id))) continue;
    list.push(preview ? { ...post, status: 'published', publishedAt: '2026-10-28T00:00:00.000Z' } : { ...post });
  }
  for (const post of require('./stagedIlona').stagedCodePosts()) {
    if (list.some((item) => item && (item.slug === post.slug || item.id === post.id))) continue;
    list.push(post);
  }
  return list;
}

module.exports = { CODE_POSTS, withCodePosts };
