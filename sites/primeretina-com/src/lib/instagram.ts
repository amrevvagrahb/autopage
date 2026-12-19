// Instagram posts, fetched once at build time from a Behold.so JSON feed.
// Needs BEHOLD_FEED_ID in .env.local. Without it, or if the request fails,
// the sample posts in src/data/samples/instagram.json are used.
import sample from '../data/samples/instagram.json';

export type Post = { permalink: string; image: string; alt: string; type: 'image' | 'video' | 'carousel' };
export type Feed = { source: 'behold' | 'sample'; profileUrl: string; posts: Post[] };

const LIMIT = 4;

const typeOf = (t?: string): Post['type'] =>
  t === 'VIDEO' ? 'video' : t === 'CAROUSEL_ALBUM' ? 'carousel' : 'image';

// Captions are often only emojis or very long; use a short, readable start as alt text.
const altFrom = (caption?: string) => {
  const text = (caption ?? '').replace(/[^\p{L}\p{N}\s.,:;!?'’&()-]/gu, '').replace(/\s+/g, ' ').trim();
  if (text.length < 8) return 'Instagram post from Prime Retina Eye Care Centre';
  return text.length > 120 ? `${text.slice(0, 117).trimEnd()}…` : text;
};

let cached: Promise<Feed> | undefined;

export function getInstagram(): Promise<Feed> {
  cached ??= (async () => {
    const id = import.meta.env.BEHOLD_FEED_ID;
    const fallback: Feed = { source: 'sample', profileUrl: sample.profileUrl, posts: sample.posts as Post[] };
    if (!id) return fallback;
    try {
      const res = await fetch(`https://feeds.behold.so/${encodeURIComponent(id)}`);
      if (!res.ok) throw new Error(`Behold ${res.status}`);
      const json = await res.json();
      // Behold v2 returns { username, posts: [...] }; the older format is a bare array.
      const raw: any[] = Array.isArray(json) ? json : json.posts ?? [];
      const posts = raw.slice(0, LIMIT).map((p) => ({
        permalink: p.permalink,
        image: p.sizes?.medium?.mediaUrl ?? p.thumbnailUrl ?? p.mediaUrl,
        alt: p.altText || altFrom(p.prunedCaption ?? p.caption),
        type: typeOf(p.mediaType),
      }));
      if (!posts.length) throw new Error('Behold feed is empty');
      const profileUrl = json.username ? `https://www.instagram.com/${json.username}/` : sample.profileUrl;
      return { source: 'behold', profileUrl, posts };
    } catch (err) {
      console.warn(`[instagram] ${(err as Error).message}. Using sample posts.`);
      return fallback;
    }
  })();
  return cached;
}
